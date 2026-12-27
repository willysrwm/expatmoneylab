import { NextRequest } from "next/server";
import { del } from "@vercel/blob";
import { db } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isValidEmail, unsubscribeToken } from "@/lib/email";
import { safeEqual } from "@/lib/security";

// ── One-click unsubscribe (GDPR / CAN-SPAM friendly) ─────────────────────────
// Every email the site sends (welcome + monthly newsletter) ends with a link:
//   /api/unsubscribe?email=<address>&token=<HMAC>
// The token is an HMAC-SHA256 of the address (32 hex chars) computed with
// UNSUBSCRIBE_SECRET, falling back to LEADS_ADMIN_KEY then BREVO_API_KEY —
// so nobody can unsubscribe someone else's address by guessing the URL.
//
// What it does on success:
//   1. Brevo  → marks the contact "emailBlacklisted" and removes it from the
//               newsletter list (stops campaigns and keeps history clean)
//   2. Blob   → deletes leads/<sha256>.json (address removed from export)
//   3. SQLite → deletes the local row
// Then it shows a small confirmation page.

function page(title: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${title} — Expat Money Lab</title>
</head>
<body style="margin:0;background:#f4f6f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:48px 12px;">
    <tr><td align="center">
      <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#ffffff;border-radius:12px;border:1px solid #e5e7eb;overflow:hidden;">
        <tr><td style="background:#0f766e;padding:18px 28px;">
          <span style="color:#ffffff;font-size:14px;font-weight:bold;letter-spacing:2px;">EXPAT&nbsp;MONEY&nbsp;LAB</span>
        </td></tr>
        <tr><td style="padding:32px 28px;">
          <h1 style="margin:0 0 12px;font-size:20px;color:#0f172a;">${title}</h1>
          <p style="margin:0;font-size:15px;line-height:1.7;color:#334155;">${body}</p>
          <p style="margin:24px 0 0;">
            <a href="/" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;padding:11px 22px;border-radius:8px;">Back to the site</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function GET(req: NextRequest) {
  // Rate limit: 10 unsubscribe attempts per minute per IP (stops token fishing).
  const rl = rateLimit(`unsubscribe:${clientIp(req)}`, 10, 60_000);
  if (!rl.ok) {
    return new Response(
      page("Slow down", "Too many attempts. Please wait a minute and use the exact link from your email again."),
      { status: 429, headers: { "Content-Type": "text/html; charset=utf-8", "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const params = req.nextUrl.searchParams;
  const email = (params.get("email") ?? "").trim().toLowerCase();
  const token = params.get("token") ?? "";

  if (!isValidEmail(email)) {
    return new Response(page("Invalid link", "This unsubscribe link is incomplete. Please use the exact link from your email."), { status: 400, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }

  const expected = unsubscribeToken(email);
  if (!expected) {
    return new Response(
      page("Service unavailable", "Unsubscribe is not configured yet. Set UNSUBSCRIBE_SECRET (or LEADS_ADMIN_KEY) in Vercel → Settings → Environment Variables and redeploy."),
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
    );
  }
  if (token === "" || !safeEqual(token, expected)) {
    return new Response(page("Invalid link", "This unsubscribe link is not valid. Please use the exact link from your email, or contact us."), { status: 403, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }

  const steps: string[] = [];
  let allOk = true;

  // 1. Brevo — blacklist + unlink from the newsletter list
  const key = process.env.BREVO_API_KEY;
  if (key) {
    try {
      const listId = Number(process.env.BREVO_LIST_ID ?? "");
      const res = await fetch(`https://api.brevo.com/v3/contacts/${encodeURIComponent(email)}`, {
        method: "PUT",
        headers: { "api-key": key, "Content-Type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          emailBlacklisted: true,
          ...(Number.isFinite(listId) && listId > 0 ? { unlinkListIds: [listId] } : {}),
        }),
      });
      steps.push(`Brevo: ${res.ok || res.status === 404 ? "done" : `HTTP ${res.status}`}`);
      if (!res.ok && res.status !== 404) allOk = false;
    } catch (error) {
      steps.push(`Brevo: error ${String(error).slice(0, 80)}`);
      allOk = false;
    }
  }

  // 2. Vercel Blob — delete the stored JSON record
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
      const hash = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      await del(`leads/${hash}.json`).catch(() => null); // absent file = fine
      steps.push("Blob: done");
    } catch (error) {
      steps.push(`Blob: error ${String(error).slice(0, 80)}`);
      allOk = false;
    }
  }

  // 3. SQLite — delete the local row (best effort)
  try {
    await db.$executeRawUnsafe(`DELETE FROM "Subscriber" WHERE email = ?`, email);
    steps.push("SQLite: done");
  } catch (error) {
    steps.push(`SQLite: ${String(error).slice(0, 80)}`);
  }

  console.log("[UNSUBSCRIBE]", JSON.stringify({ email, allOk, steps, at: new Date().toISOString() }));

  const detail = allOk
    ? "You have been removed from our mailing list. You will not receive any further email from Expat Money Lab. If you change your mind, you can subscribe again at any time on the site."
    : "Your unsubscribe request has been recorded, but a technical step reported a problem. If you still receive emails in the coming days, reply to any of them and we will remove you manually.";
  return new Response(page("You are unsubscribed", detail), {
    status: allOk ? 200 : 207,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
