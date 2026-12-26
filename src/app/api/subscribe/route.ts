import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "node:crypto";
import { head, put } from "@vercel/blob";
import { db } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// ── Email storage: redundant provider chain ──────────────────────────────────
// Each lead is written to EVERY provider configured via Vercel environment
// variables (Project → Settings → Environment Variables), so the email list
// stays safe even if one provider fails:
//
//   1. BREVO_API_KEY          → Brevo contacts (recommended: free database
//                               + email campaigns for the monthly newsletter)
//   2. BLOB_READ_WRITE_TOKEN  → Vercel Blob (durable private JSON files)
//   3. LEADS_WEBHOOK_URL      → any webhook (Google Sheets / Make / Zapier…)
//   4. (always) SQLite /tmp   → best-effort local cache, EPHEMERAL on Vercel
//
// Plus, for every NEW subscriber the site immediately sends the promised
// "free email" (the Starter Kit download) via Brevo Transactional:
//   - BREVO_SENDER_EMAIL      → validated sender address (Brevo → Senders)
//                               fallback: the Brevo account owner email
//   - BREVO_SENDER_NAME       → display name (default "Expat Money Lab")
//
// With none configured, every lead is still printed to the function logs
// (Vercel → Logs → "[LEAD] …") so nothing is silently dropped.

type StoreResult = { provider: string; ok: boolean; detail?: string };

// On Vercel the database file lives in ephemeral /tmp, so the table may not
// exist yet on a fresh server instance — create it on first use.
let tableReady: Promise<unknown> | null = null;
function ensureSubscriberTable() {
  tableReady ??= db.$executeRawUnsafe(
    `CREATE TABLE IF NOT EXISTS "Subscriber" (
       "id" TEXT PRIMARY KEY NOT NULL,
       "email" TEXT NOT NULL UNIQUE,
       "source" TEXT NOT NULL DEFAULT 'website',
       "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
     )`
  );
  return tableReady;
}

// ── Shared helpers ───────────────────────────────────────────────────────────

/** Public site origin used in email links (fallback: the request origin). */
function siteUrl(origin: string): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || origin).replace(/\/+$/, "");
}

/** HMAC token that protects /api/unsubscribe links against forgery. */
function unsubscribeToken(email: string): string | null {
  const secret =
    process.env.UNSUBSCRIBE_SECRET || process.env.LEADS_ADMIN_KEY || process.env.BREVO_API_KEY;
  if (!secret) return null;
  return createHmac("sha256", secret).update(email.toLowerCase()).digest("hex").slice(0, 32);
}

function unsubscribeLink(email: string, origin: string): string | null {
  const token = unsubscribeToken(email);
  if (!token) return null;
  return `${siteUrl(origin)}/api/unsubscribe?email=${encodeURIComponent(email)}&token=${token}`;
}

// ── Brevo helpers ────────────────────────────────────────────────────────────

function brevoHeaders(key: string) {
  return { "api-key": key, "Content-Type": "application/json", accept: "application/json" };
}

/** Resolves the "from" identity: env first, then the Brevo account email
 *  (Brevo auto-validates the account owner address as a sender). Cached. */
let senderCache: Promise<{ name: string; email: string } | null> | null = null;
function brevoSender(): Promise<{ name: string; email: string } | null> {
  senderCache ??= (async () => {
    const key = process.env.BREVO_API_KEY;
    if (!key) return null;
    const envEmail = process.env.BREVO_SENDER_EMAIL?.trim();
    if (envEmail) {
      return { name: process.env.BREVO_SENDER_NAME?.trim() || "Expat Money Lab", email: envEmail };
    }
    try {
      const res = await fetch("https://api.brevo.com/v3/account", { headers: brevoHeaders(key) });
      if (res.ok) {
        const data = (await res.json()) as { email?: string };
        if (data.email) {
          console.log("[WELCOME] sender fallback → Brevo account email");
          return { name: process.env.BREVO_SENDER_NAME?.trim() || "Expat Money Lab", email: data.email };
        }
      }
    } catch {
      // fall through
    }
    return null;
  })();
  return senderCache;
}

/** true = contact already exists, false = unknown contact, null = check failed. */
async function brevoContactExists(email: string): Promise<boolean | null> {
  const key = process.env.BREVO_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch(
      `https://api.brevo.com/v3/contacts/${encodeURIComponent(email)}`,
      { headers: brevoHeaders(key) }
    );
    if (res.status === 200) return true;
    if (res.status === 404) return false;
    return null;
  } catch {
    return null;
  }
}

async function storeBrevo(email: string): Promise<StoreResult> {
  const key = process.env.BREVO_API_KEY;
  if (!key) return { provider: "brevo", ok: false, detail: "not-configured" };
  try {
    const listId = Number(process.env.BREVO_LIST_ID ?? "");
    const res = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: brevoHeaders(key),
      body: JSON.stringify({
        email,
        updateEnabled: true, // existing contact → update instead of an error
        ...(Number.isFinite(listId) && listId > 0 ? { listIds: [listId] } : {}),
      }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return { provider: "brevo", ok: false, detail: `HTTP ${res.status} ${text.slice(0, 140)}` };
    }
    return { provider: "brevo", ok: true };
  } catch (error) {
    return { provider: "brevo", ok: false, detail: String(error).slice(0, 140) };
  }
}

// ── Welcome email ("One free email when you join") ───────────────────────────

function welcomeEmailHtml(name: string, kitUrl: string, unsubUrl: string | null): string {
  const year = new Date().getFullYear();
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f6f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f5;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
        <tr><td style="background:#0f766e;padding:20px 32px;">
          <span style="color:#ffffff;font-size:15px;font-weight:bold;letter-spacing:2px;">EXPAT&nbsp;MONEY&nbsp;LAB</span>
        </td></tr>
        <tr><td style="padding:32px;">
          <h1 style="margin:0 0 12px;font-size:22px;color:#0f172a;">Welcome aboard — your Starter Kit is ready</h1>
          <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#334155;">
            Thank you for joining. Below is your free copy of the
            <strong>Expat Money Starter Kit</strong> — the simple, step-by-step
            order for setting up your money in a new country.
          </p>
          <p style="margin:0 0 24px;">
            <a href="${kitUrl}" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;font-size:15px;font-weight:bold;padding:13px 28px;border-radius:8px;">
              Download the Starter Kit (PDF)
            </a>
          </p>
          <p style="margin:0 0 8px;font-size:15px;line-height:1.6;color:#334155;">Inside the kit:</p>
          <ul style="margin:0 0 20px;padding-left:20px;font-size:14px;line-height:1.7;color:#334155;">
            <li>The money checklist, in the right order</li>
            <li>How to avoid the biggest transfer &amp; card fees</li>
            <li>What to open first: bank, multi-currency account, investing</li>
          </ul>
          <p style="margin:0 0 4px;font-size:15px;line-height:1.6;color:#334155;">Then, once a month, you will receive one short email with:</p>
          <p style="margin:0;font-size:14px;line-height:1.7;color:#334155;">
            new guides &nbsp;·&nbsp; fee changes that matter &nbsp;·&nbsp; eligibility rules worth knowing.<br>
            No spam, and you can unsubscribe at any time.
          </p>
        </td></tr>
        <tr><td style="padding:20px 32px 28px;border-top:1px solid #e5e7eb;">
          <p style="margin:0;font-size:12px;line-height:1.6;color:#64748b;">
            You are receiving this email because you subscribed at Expat Money Lab.<br>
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

function welcomeEmailText(kitUrl: string, unsubUrl: string | null): string {
  return `Welcome aboard — your Starter Kit is ready

Thank you for joining Expat Money Lab. Download your free copy of the Expat Money Starter Kit here:
${kitUrl}

Inside the kit:
- The money checklist, in the right order
- How to avoid the biggest transfer & card fees
- What to open first: bank, multi-currency account, investing

Then, once a month, you will receive one short email with new guides, fee changes that matter and eligibility rules worth knowing. No spam, unsubscribe anytime.
${unsubUrl ? `\nUnsubscribe: ${unsubUrl}` : ""}
Expat Money Lab`;
}

async function sendWelcomeEmail(email: string, origin: string): Promise<StoreResult> {
  const key = process.env.BREVO_API_KEY;
  if (!key) return { provider: "welcome-email", ok: false, detail: "not-configured" };
  const sender = await brevoSender();
  if (!sender) {
    return {
      provider: "welcome-email",
      ok: false,
      detail: "no sender: set BREVO_SENDER_EMAIL (a validated sender in Brevo → Senders)",
    };
  }
  try {
    const url = siteUrl(origin);
    const kitUrl = `${url}/Expat_Money_Starter_Kit.pdf`;
    const unsubUrl = unsubscribeLink(email, origin);
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: brevoHeaders(key),
      body: JSON.stringify({
        sender,
        to: [{ email }],
        subject: "Welcome to Expat Money Lab — your free Starter Kit",
        htmlContent: welcomeEmailHtml(sender.name, kitUrl, unsubUrl),
        textContent: welcomeEmailText(kitUrl, unsubUrl),
        headers: unsubUrl
          ? { "List-Unsubscribe": `<${unsubUrl}>` }
          : undefined,
      }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return { provider: "welcome-email", ok: false, detail: `HTTP ${res.status} ${text.slice(0, 160)}` };
    }
    return { provider: "welcome-email", ok: true };
  } catch (error) {
    return { provider: "welcome-email", ok: false, detail: String(error).slice(0, 140) };
  }
}

// ── Other storage providers ──────────────────────────────────────────────────

async function storeBlob(email: string, source: string): Promise<StoreResult> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return { provider: "vercel-blob", ok: false, detail: "not-configured" };
  }
  try {
    // Filename = SHA-256 of the email (never expose raw emails in pathnames);
    // addRandomSuffix:false makes the write an upsert per address.
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
    const hash = Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    const payload = JSON.stringify({ email, source, createdAt: new Date().toISOString() }, null, 2);
    // The store rejects overwriting an existing pathname, so check first: if the
    // address is already saved we are done (Brevo keeps its profile up to date
    // via updateEnabled); only genuinely new addresses are written.
    try {
      await head(`leads/${hash}.json`);
      return { provider: "vercel-blob", ok: true, detail: "already-stored" };
    } catch {
      // not found → first signup for this address, write it now
    }
    await put(`leads/${hash}.json`, payload, {
      access: "private",
      addRandomSuffix: false,
      contentType: "application/json",
    });
    return { provider: "vercel-blob", ok: true };
  } catch (error) {
    return { provider: "vercel-blob", ok: false, detail: String(error).slice(0, 140) };
  }
}

async function storeWebhook(email: string, source: string): Promise<StoreResult> {
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return { provider: "webhook", ok: false, detail: "not-configured" };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source, createdAt: new Date().toISOString() }),
    });
    return res.ok
      ? { provider: "webhook", ok: true }
      : { provider: "webhook", ok: false, detail: `HTTP ${res.status}` };
  } catch (error) {
    return { provider: "webhook", ok: false, detail: String(error).slice(0, 140) };
  }
}

async function storeSqlite(email: string, source: string): Promise<StoreResult> {
  try {
    await ensureSubscriberTable();
    await db.subscriber.upsert({
      where: { email },
      create: { email, source },
      update: { source },
    });
    return { provider: "sqlite-tmp", ok: true };
  } catch (error) {
    return { provider: "sqlite-tmp", ok: false, detail: String(error).slice(0, 140) };
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const source = typeof body?.source === "string" ? body.source.slice(0, 60) : "website";
    const honeypot = typeof body?.website === "string" ? body.website.trim() : "";

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    // Hidden "website" honeypot — real visitors never fill it in. Bots do.
    // Pretend success and store nothing.
    if (honeypot !== "") {
      return NextResponse.json({ ok: true, stored: [] });
    }

    // Was this address already known? Asked BEFORE storing so a brand-new
    // visitor reliably gets the promised welcome email (and repeat signups
    // do not receive it twice).
    const contactExisted = await brevoContactExists(email);

    const results: StoreResult[] = [];
    results.push(await storeBrevo(email));
    results.push(await storeBlob(email, source));
    results.push(await storeWebhook(email, source));
    results.push(await storeSqlite(email, source));

    // Send the promised free email ONLY to genuinely new subscribers.
    // If the existence check failed, we still try to send — better one rare
    // duplicate than a new visitor left without their Starter Kit.
    let welcome: string = "not-configured";
    if (process.env.BREVO_API_KEY) {
      if (contactExisted === true) {
        welcome = "skipped-existing";
      } else {
        const sent = await sendWelcomeEmail(email, req.nextUrl.origin);
        welcome = sent.ok ? "sent" : `failed: ${sent.detail}`;
        if (!sent.ok) console.error("[WELCOME] send failed:", sent.detail);
      }
    }

    const stored = results.filter((r) => r.ok).map((r) => r.provider);
    const failures = results
      .filter((r) => !r.ok && r.detail && r.detail !== "not-configured")
      .map((r) => `${r.provider}: ${r.detail}`);
    if (failures.length > 0) console.error("subscribe provider failures:", failures.join(" | "));

    // Permanent trace in the function logs (Vercel → Logs), even when no
    // durable provider is configured yet.
    console.log("[LEAD]", JSON.stringify({ email, source, stored, welcome, at: new Date().toISOString() }));

    return NextResponse.json({ ok: true, stored, welcomeEmail: welcome });
  } catch (error) {
    console.error("subscribe error:", error);
    return NextResponse.json(
      { ok: false, error: "Subscription service temporarily unavailable." },
      { status: 503 }
    );
  }
}

export async function GET() {
  try {
    const count = await db.$queryRaw`SELECT COUNT(*) as c FROM "Subscriber"`;
    const total = Array.isArray(count) && count.length > 0 ? Number((count[0] as { c: number }).c) : 0;
    return NextResponse.json({ ok: true, count: total });
  } catch {
    return NextResponse.json({ ok: true, count: 0 });
  }
}
