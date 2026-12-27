import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { readLeads, toCsv } from "@/lib/leads";
import { brevoSender } from "@/lib/email";
import { safeEqual } from "@/lib/security";
import { SITE } from "@/lib/data/site";

// ── Monthly subscriber-list backup (anti "lose everything in one shot") ─────
// Once a month, the full email list (the site's most valuable data) is
// emailed as a CSV attachment to the owner's mailbox — a third durable copy,
// independent of Vercel Blob and of the Brevo contacts.
//
//   GET /api/leads/backup?key=LEADS_ADMIN_KEY&preview=1
//        → inspect what would be sent (count, recipient, file name)
//   GET /api/leads/backup?key=LEADS_ADMIN_KEY&confirm=yes
//        → send the backup email NOW (manual, from /admin or the browser)
//   GET /api/leads/backup            + `Authorization: Bearer CRON_SECRET`
//        → scheduled send (Vercel Cron — see vercel.json, day 1 at 08:00 UTC)
//
// Recipient resolution order:
//   LEADS_BACKUP_EMAIL  →  BREVO_SENDER_EMAIL  →  Brevo account email.
// Without Brevo (BREVO_API_KEY) no email can leave, so the route reports
// not-configured instead of failing silently. A backup with zero
// subscribers is still sent — it proves the cron works.
//
// The attachment contains PII (subscriber addresses). It only ever goes to
// the owner's own mailbox — never to subscribers, never to a third party.

function authorize(req: NextRequest, params: URLSearchParams): "key" | "cron" | null {
  const adminKey = process.env.LEADS_ADMIN_KEY;
  const cronSecret = process.env.CRON_SECRET;
  const bearer = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  if (adminKey && bearer !== "" && safeEqual(bearer, adminKey)) return "key";
  if (cronSecret && bearer !== "" && safeEqual(bearer, cronSecret)) return "cron";
  if (adminKey && safeEqual(params.get("key") ?? "", adminKey)) return "key";
  return null;
}

function csvFileName(): string {
  const iso = new Date().toISOString().slice(0, 10);
  return `expat-money-lab-subscribers-${iso}.csv`;
}

async function resolveRecipient(): Promise<string | null> {
  const explicit = process.env.LEADS_BACKUP_EMAIL?.trim();
  if (explicit) return explicit;
  const envSender = process.env.BREVO_SENDER_EMAIL?.trim();
  if (envSender) return envSender;
  const sender = await brevoSender();
  return sender?.email ?? null;
}

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function backupEmailHtml(count: number, provider: string, fileName: string): string {
  const year = new Date().getFullYear();
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f6f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f5;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
        <tr><td bgcolor="#0f766e" style="background:#0f766e;padding:20px 32px;">
          <p style="margin:0;font-size:16px;font-weight:bold;color:#ffffff;">Monthly backup — subscriber list</p>
        </td></tr>
        <tr><td style="padding:32px;">
          <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#334155;">
            Automatic monthly backup of the ${escHtml(SITE.name)} email list.
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px;font-size:14px;color:#334155;">
            <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Subscribers</td><td style="padding:4px 0;"><strong>${count}</strong></td></tr>
            <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Read from</td><td style="padding:4px 0;"><strong>${escHtml(provider)}</strong></td></tr>
            <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Attachment</td><td style="padding:4px 0;"><strong>${escHtml(fileName)}</strong></td></tr>
          </table>
          <p style="margin:0 0 8px;font-size:15px;line-height:1.6;color:#334155;">Keep this email (or save the CSV) — it is the independent third copy of your list, outside Vercel Blob and outside Brevo.</p>
          <p style="margin:0;font-size:13px;line-height:1.6;color:#64748b;">
            Manual export anytime: /admin → Export CSV. Restore: import the CSV into Brevo
            (Contacts → Import) and/or re-upload each record to Vercel Blob via the subscribe API.
          </p>
        </td></tr>
        <tr><td style="padding:16px 32px 24px;border-top:1px solid #e5e7eb;">
          <p style="margin:0;font-size:12px;color:#64748b;">Automatic message from ${escHtml(SITE.url)} — no action needed. &copy; ${year} ${escHtml(SITE.name)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function GET(req: NextRequest) {
  // Rate limit: 3 calls per minute per IP (key guessing gets 403 + 429 fast).
  const rl = rateLimit(`leads-backup:${clientIp(req)}`, 3, 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a moment." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  if (!process.env.LEADS_ADMIN_KEY && !process.env.CRON_SECRET) {
    return NextResponse.json(
      { ok: false, error: "LEADS_ADMIN_KEY (or CRON_SECRET) not configured on the server." },
      { status: 403 }
    );
  }
  const params = req.nextUrl.searchParams;
  const via = authorize(req, params);
  if (!via) {
    return NextResponse.json({ ok: false, error: "Invalid admin key." }, { status: 403 });
  }

  const key = process.env.BREVO_API_KEY;
  if (!key) {
    return NextResponse.json(
      { ok: false, error: "BREVO_API_KEY not configured — the backup cannot be emailed." },
      { status: 503 }
    );
  }

  const recipient = await resolveRecipient();
  if (!recipient) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "No recipient configured — set LEADS_BACKUP_EMAIL (or BREVO_SENDER_EMAIL) in Vercel → Environment Variables.",
      },
      { status: 503 }
    );
  }

  const { leads, provider } = await readLeads();
  // Deduplicate by address (same rule as the senders).
  const byEmail = new Map(leads.map((l) => [l.email, l]));
  const uniqueLeads = Array.from(byEmail.values());
  const fileName = csvFileName();
  const count = uniqueLeads.length;

  // Manual (?key=) calls stay dry-run until confirm=yes; the cron secret
  // sends directly (that is the whole point of the schedule).
  if (via === "key" && params.get("confirm") !== "yes") {
    return NextResponse.json({
      ok: true,
      preview: true,
      subscribers: count,
      readFrom: provider,
      recipient,
      attachment: fileName,
      note: "Add ?confirm=yes to send this backup now (cron calls send directly).",
    });
  }

  const csv = toCsv(uniqueLeads);
  try {
    const sender = await brevoSender();
    if (!sender) {
      return NextResponse.json(
        { ok: false, error: "No sender available — add BREVO_SENDER_EMAIL in Vercel." },
        { status: 503 }
      );
    }
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": key, "Content-Type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender,
        to: [{ email: recipient }],
        subject: `[Backup] ${count} subscriber${count === 1 ? "" : "s"} — ${SITE.name}`,
        htmlContent: backupEmailHtml(count, provider, fileName),
        textContent: `Automatic monthly backup of the ${SITE.name} subscriber list.\n\nSubscribers: ${count}\nRead from: ${provider}\nAttachment: ${fileName}\n\nKeep this email — it is the independent third copy of your list.\nManual export: /admin. Restore: Brevo Contacts -> Import, or re-upload via the subscribe API.\n\n${SITE.name}`,
        attachment: [{ name: fileName, content: Buffer.from(csv, "utf-8").toString("base64") }],
      }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return NextResponse.json(
        { ok: false, error: `Brevo HTTP ${res.status}: ${text.slice(0, 180)}` },
        { status: 502 }
      );
    }
    const data = (await res.json().catch(() => ({}))) as { messageId?: string };
    console.log(
      `[BACKUP] leads CSV emailed to ${recipient}: ${count} subscribers (${provider}), ${fileName}`
    );
    return NextResponse.json({
      ok: true,
      sent: true,
      via,
      subscribers: count,
      readFrom: provider,
      recipient,
      attachment: fileName,
      ...(data.messageId ? { messageId: data.messageId } : {}),
    });
  } catch (error) {
    return NextResponse.json({ ok: false, error: String(error).slice(0, 180) }, { status: 502 });
  }
}
