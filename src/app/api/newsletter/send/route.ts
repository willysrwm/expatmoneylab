import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { readLeads } from "@/lib/leads";
import { SITE } from "@/lib/data/site";
import { ARTICLES } from "@/lib/data/articles";
import { brevoSender, emailLogoHeader, unsubscribeLink } from "@/lib/email";
import { safeEqual } from "@/lib/security";

// ── Monthly newsletter sender ────────────────────────────────────────────────
// The site promises "one short update per month: new guides, fee changes that
// matter, and eligibility rules worth knowing. No spam, unsubscribe anytime."
// This endpoint delivers exactly that, to every address in the email database.
//
//   GET  /api/newsletter/send?key=LEADS_ADMIN_KEY
//        → PREVIEW: recipients count + rendered email (nothing is sent)
//   GET  /api/newsletter/send?key=LEADS_ADMIN_KEY&confirm=yes
//        → SEND with the automatic monthly content (3 guides + browse-all)
//   POST { key, confirm?, subject?, intro?, items?: [{title, text, url}] }
//        → SEND with custom content (used by the /admin dashboard); missing
//          fields fall back to the automatic content, so an issue is never
//          thinner than the promise: THREE article cards per issue.
//
// Each recipient gets a personal unsubscribe link (HMAC token) and a
// List-Unsubscribe header. Sending goes through Brevo Transactional
// (BREVO_API_KEY) — free plan ≈ 300 emails/day, so a young list fits easily.

type NewsletterItem = { title: string; text?: string; url?: string };

type Content = {
  subject: string;
  title: string;
  intro: string;
  items: NewsletterItem[];
};

// (No static default object anymore: every default send uses buildAutoContent()
// below — 3 real guides in monthly rotation + the permanent browse-all link —
// so the "3 articles per issue" promise always holds, even on manual sends.)

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function unsubscribeLinkFor(email: string): string | null {
  // The shared helper needs an origin; the monthly email links always point to
  // the canonical site URL, so pass SITE.url as the base.
  return unsubscribeLink(email, SITE.url);
}

function renderHtml(c: Content, unsubUrl: string | null): string {
  const year = new Date().getFullYear();
  const itemsHtml = c.items
    .map(
      (item) => `
        <tr><td style="padding:0 0 18px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;">
            <tr><td style="padding:16px 20px;">
              <p style="margin:0 0 4px;font-size:15px;font-weight:bold;color:#0f172a;">${esc(item.title)}</p>
              ${item.text ? `<p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#334155;">${esc(item.text)}</p>` : ""}
              ${item.url ? `<p style="margin:0;"><a href="${esc(item.url)}" style="color:#0f766e;font-size:14px;font-weight:bold;text-decoration:none;">Read it here &rarr;</a></p>` : ""}
            </td></tr>
          </table>
        </td></tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f6f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f5;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
        ${emailLogoHeader(SITE.url)}
        <tr><td style="padding:32px;">
          <h1 style="margin:0 0 12px;font-size:22px;color:#0f172a;">${esc(c.title)}</h1>
          <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#334155;">${esc(c.intro)}</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${itemsHtml}</table>
        </td></tr>
        <tr><td style="padding:20px 32px 28px;border-top:1px solid #e5e7eb;">
          <p style="margin:0;font-size:12px;line-height:1.6;color:#64748b;">
            You are receiving this one email per month because you subscribed at Expat Money Lab.<br>
            ${unsubUrl ? `<a href="${unsubUrl}" style="color:#64748b;text-decoration:underline;">Unsubscribe</a> — one click, effective immediately.` : "Unsubscribe: reply to this email and we will remove you."}<br>
            &copy; ${year} Expat Money Lab
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function renderText(c: Content, unsubUrl: string | null): string {
  const items = c.items
    .map((i) => `- ${i.title}${i.text ? `: ${i.text}` : ""}${i.url ? `\n  ${i.url}` : ""}`)
    .join("\n");
  return `${c.title}

${c.intro}

${items}
${unsubUrl ? `\nUnsubscribe: ${unsubUrl}` : "\nUnsubscribe: reply to this email and we will remove you."}

Expat Money Lab`;
}

async function sendOne(
  key: string,
  sender: { name: string; email: string },
  to: string,
  content: Content
): Promise<string | null> {
  const unsubUrl = unsubscribeLinkFor(to);
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": key, "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender,
      to: [{ email: to }],
      subject: content.subject,
      htmlContent: renderHtml(content, unsubUrl),
      textContent: renderText(content, unsubUrl),
      headers: unsubUrl ? { "List-Unsubscribe": `<${unsubUrl}>` } : undefined,
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    return `HTTP ${res.status} ${text.slice(0, 120)}`;
  }
  return null;
}

function mergeContent(body: Partial<Content> | null): Content {
  // The automatic issue is the fallback for EVERY field: an issue built by
  // the API is never thinner than the promise.
  const auto = buildAutoContent();
  const provided =
    Array.isArray(body?.items) && body.items.length > 0
      ? (body.items as NewsletterItem[])
          .filter((i) => i && typeof i.title === "string" && i.title.trim())
          .map((i) => ({
            title: String(i.title).slice(0, 120),
            text: typeof i.text === "string" ? i.text.slice(0, 300) : undefined,
            url: typeof i.url === "string" && /^https?:\/\//.test(i.url) ? i.url : undefined,
          }))
      : null;

  // Promise guard (server-side, enforced on every send): subscribers were
  // promised 3 articles per issue. A manual send that provides fewer — e.g.
  // an older cached /admin form that still posts 2 fields — is topped up
  // from this month's rotation, skipping anything already listed. The
  // permanent "Browse all guides" link is always appended last.
  const isBrowseAll = (i: NewsletterItem) => /browse all guides/i.test(i.title);
  let items = provided ?? [];
  if (items.length < 3) {
    const seen = new Set(items.map((i) => (i.url || i.title).toLowerCase()));
    for (const guide of auto.items) {
      if (items.length >= 3) break;
      if (isBrowseAll(guide)) continue;
      const id = (guide.url || guide.title).toLowerCase();
      if (seen.has(id)) continue;
      seen.add(id);
      items = [...items, guide];
    }
  }
  if (items.length > 0 && !items.some(isBrowseAll)) {
    items = [...items, auto.items[auto.items.length - 1]];
  }

  return {
    subject: (typeof body?.subject === "string" && body.subject.trim() ? body.subject : auto.subject).slice(0, 150),
    title: (typeof body?.title === "string" && body.title.trim() ? body.title : auto.title).slice(0, 120),
    intro: (typeof body?.intro === "string" && body.intro.trim() ? body.intro : auto.intro).slice(0, 600),
    items: items.length > 0 ? items : auto.items,
  };
}

// ── Automatic monthly content (Vercel Cron, mode=auto) ──────────────────────
// Builds the promised "brief monthly update" straight from the guide catalog:
// 3 guides picked by absolute month index (deterministic rotation — the whole
// catalog cycles every few months, so subscribers never get the same trio
// two months in a row), plus the permanent "browse all" link.
// Hand-written monthly content via /admin keeps working exactly as before.
function buildAutoContent(): Content {
  const now = new Date();
  const monthAbs = now.getUTCFullYear() * 12 + now.getUTCMonth();
  const guides = ARTICLES;
  const perMonth = 3;
  const start = guides.length > 0 ? (monthAbs * perMonth) % guides.length : 0;
  const picked = Array.from(
    { length: Math.min(perMonth, guides.length) },
    (_, i) => guides[(start + i) % guides.length]
  );
  const monthName = now.toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  return {
    subject: `Your monthly Expat Money update — ${monthName} ${now.getUTCFullYear()}`,
    title: "This month at Expat Money Lab",
    intro:
      "Here is your short monthly update — new guides, fee changes that matter, and eligibility rules worth knowing. No spam, unsubscribe anytime.",
    items: [
      ...picked.map((g) => ({
        title: `Guide — ${g.title}`,
        text: g.metaDescription.slice(0, 220),
        url: `${SITE.url}/guides/${g.slug}`,
      })),
      {
        title: "Browse all guides",
        text: "Banking, cards and investing for newcomers — updated regularly.",
        url: `${SITE.url}/guides`,
      },
    ],
  };
}

// ── Auth: /admin sends use ?key=LEADS_ADMIN_KEY (or the same key as Bearer);
// Vercel Cron calls arrive with `Authorization: Bearer <CRON_SECRET>` when the
// CRON_SECRET environment variable is set. No valid credential → 403, so an
// unconfigured or missing secret can never trigger a real send.
function authorize(req: NextRequest, params: URLSearchParams): "key" | "cron" | null {
  const adminKey = process.env.LEADS_ADMIN_KEY;
  const cronSecret = process.env.CRON_SECRET;
  const bearer = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  if (adminKey && bearer !== "" && safeEqual(bearer, adminKey)) return "key";
  if (cronSecret && bearer !== "" && safeEqual(bearer, cronSecret)) return "cron";
  if (adminKey && safeEqual(params.get("key") ?? "", adminKey)) return "key";
  return null;
}

export async function GET(req: NextRequest) {
  // Rate limit: 5 calls per minute per IP (this route can trigger real sends).
  const rl = rateLimit(`newsletter-send:${clientIp(req)}`, 5, 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a moment." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const params = req.nextUrl.searchParams;
  if (!process.env.LEADS_ADMIN_KEY && !process.env.CRON_SECRET) {
    return NextResponse.json(
      { ok: false, error: "LEADS_ADMIN_KEY (or CRON_SECRET) not configured on the server." },
      { status: 403 }
    );
  }
  const via = authorize(req, params);
  if (!via) {
    return NextResponse.json({ ok: false, error: "Invalid admin key." }, { status: 403 });
  }

  // mode=auto → the scheduled monthly update (Vercel Cron calls this without
  // preview; humans can add &preview=1 to inspect what would be sent).
  if (params.get("mode") === "auto") {
    const content = buildAutoContent();
    const { leads, provider } = await readLeads();
    const emails = Array.from(new Set(leads.map((l) => l.email).filter(Boolean)));
    return deliver({ content, emails, provider, confirm: params.get("preview") !== "1" });
  }

  const content = mergeContent({
    subject: params.get("subject") ?? undefined,
    title: params.get("title") ?? undefined,
    intro: params.get("intro") ?? undefined,
  });
  const { leads, provider } = await readLeads();
  const emails = Array.from(new Set(leads.map((l) => l.email).filter(Boolean)));
  const confirm = params.get("confirm") === "yes";
  return deliver({ content, emails, provider, confirm });
}

export async function POST(req: NextRequest) {
  // Rate limit: 5 calls per minute per IP (this route can trigger real sends).
  const rl = rateLimit(`newsletter-send:${clientIp(req)}`, 5, 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a moment." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const body = (await req.json().catch(() => null)) as (Partial<Content> & { key?: string; confirm?: boolean }) | null;
  const adminKey = process.env.LEADS_ADMIN_KEY;
  if (!adminKey) {
    return NextResponse.json({ ok: false, error: "LEADS_ADMIN_KEY not configured on the server." }, { status: 403 });
  }
  if (body?.key === undefined || !safeEqual(String(body.key), adminKey)) {
    return NextResponse.json({ ok: false, error: "Invalid admin key." }, { status: 403 });
  }
  const content = mergeContent(body);
  const { leads, provider } = await readLeads();
  const emails = Array.from(new Set(leads.map((l) => l.email).filter(Boolean)));
  return deliver({ content, emails, provider, confirm: body?.confirm === true });
}

async function deliver({
  content,
  emails,
  provider,
  confirm,
}: {
  content: Content;
  emails: string[];
  provider: string;
  confirm: boolean;
}) {
  if (emails.length === 0) {
    return NextResponse.json({ ok: true, sent: 0, failed: 0, note: "No subscribers in the email database yet." });
  }

  if (!confirm) {
    return NextResponse.json({
      ok: true,
      mode: "preview",
      recipients: emails.length,
      provider,
      subject: content.subject,
      preview: renderHtml(content, unsubscribeLinkFor(emails[0])),
    });
  }

  const key = process.env.BREVO_API_KEY;
  if (!key) {
    return NextResponse.json(
      { ok: false, error: "BREVO_API_KEY not configured — cannot send emails." },
      { status: 503 }
    );
  }
  const sender = await brevoSender();
  if (!sender) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "No sender address. Add BREVO_SENDER_EMAIL (a sender validated in Brevo → Senders) in Vercel → Settings → Environment Variables, then redeploy.",
      },
      { status: 503 }
    );
  }

  let sent = 0;
  const errors: { email: string; error: string }[] = [];
  for (const email of emails) {
    try {
      const error = await sendOne(key, sender, email, content);
      if (error) errors.push({ email, error });
      else sent += 1;
    } catch (error) {
      errors.push({ email, error: String(error).slice(0, 140) });
    }
  }

  console.log("[NEWSLETTER]", JSON.stringify({ subject: content.subject, sent, failed: errors.length, at: new Date().toISOString() }));

  return NextResponse.json({
    ok: errors.length === 0,
    mode: "sent",
    recipients: emails.length,
    sent,
    failed: errors.length,
    errors: errors.slice(0, 20),
    note:
      emails.length > 290
        ? "Brevo free plan allows about 300 emails/day — some sends may have been refused."
        : undefined,
  });
}
