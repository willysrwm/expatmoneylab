import { createHmac } from "node:crypto";

// ── Shared email helpers (welcome kit + unsubscribe links + Brevo sender) ────
// Used by /api/subscribe, /api/newsletter/send, /api/newsletter/test-welcome
// and /api/unsubscribe so branding, links and the sender identity stay
// consistent everywhere.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email);
}

/** Public site origin used in email links (fallback: the request origin). */
export function siteUrl(origin: string): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || origin).replace(/\/+$/, "");
}

function linkSecret(): string | null {
  return (
    process.env.UNSUBSCRIBE_SECRET || process.env.LEADS_ADMIN_KEY || process.env.BREVO_API_KEY || null
  );
}

/** HMAC token that protects /api/unsubscribe links against forgery. */
export function unsubscribeToken(email: string): string | null {
  const secret = linkSecret();
  if (!secret) return null;
  return createHmac("sha256", secret).update(email.toLowerCase()).digest("hex").slice(0, 32);
}

export function unsubscribeLink(email: string, origin: string): string | null {
  const token = unsubscribeToken(email);
  if (!token) return null;
  return `${siteUrl(origin)}/api/unsubscribe?email=${encodeURIComponent(email)}&token=${token}`;
}

function brevoHeaders(key: string) {
  return { "api-key": key, "Content-Type": "application/json", accept: "application/json" };
}

/** Resolves the "from" identity: BREVO_SENDER_EMAIL first, then the Brevo
 *  account email (Brevo auto-validates the account owner as a sender). Cached. */
let senderCache: Promise<{ name: string; email: string } | null> | null = null;
export function brevoSender(): Promise<{ name: string; email: string } | null> {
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

// ── Brevo blocklists ─────────────────────────────────────────────────────────
// Brevo silently accepts a transactional send to a blacklisted recipient
// (HTTP 201, messageId…) and then blocks delivery with the event
// "blocked: due to blacklist user" — the inbox never receives anything while
// our API believes the send succeeded. Two separate lists can cause it:
//   1. the CRM contact flag "emailBlacklisted" (set by /api/unsubscribe),
//   2. the SMTP "blocked contacts" list (hard bounces, spam complaints…).
// A fresh signup through the website form is explicit new consent, so the
// WELCOME flow clears both before sending. The monthly campaign route must
// NEVER call this: people who unsubscribed have to stay blacklisted.

/** Removes the address from every Brevo blocklist. Returns a short note of
 *  what was actually cleared, or null when nothing was blocked (also null
 *  when Brevo is not configured). Idempotent and harmless when clean. */
export async function clearBrevoBlocks(email: string): Promise<string | null> {
  const key = process.env.BREVO_API_KEY;
  if (!key) return null;
  const cleared: string[] = [];
  try {
    // 1. CRM contact flag (404 = contact not created yet — nothing to clear)
    const contact = await fetch(`https://api.brevo.com/v3/contacts/${encodeURIComponent(email)}`, {
      method: "PUT",
      headers: brevoHeaders(key),
      body: JSON.stringify({ emailBlacklisted: false }),
    });
    if (contact.ok) cleared.push("contact-blacklist");
  } catch {
    // network error — the send attempt below will surface it if it matters
  }
  try {
    // 2. SMTP blocked contacts (404 = not on that list — fine)
    const smtp = await fetch(
      `https://api.brevo.com/v3/smtp/blockedContacts?email=${encodeURIComponent(email)}`,
      { method: "DELETE", headers: brevoHeaders(key) }
    );
    if (smtp.ok) cleared.push("smtp-blocked-list");
  } catch {
    // same as above
  }
  return cleared.length > 0 ? cleared.join("+") : null;
}

// ── Email brand header (shared by every outgoing email) ─────────────────────
// Horizontal logo on a white band with a thin teal rule — email-client-safe
// table rows, meant to sit at the top of the 600px content table. The logo is
// a real PNG hosted on the site (Gmail does not render SVG or data-URIs), and
// the whole block links back to the site.

export const EMAIL_LOGO_PATH = "/logo-email.png";

export function emailLogoHeader(base: string): string {
  const root = base.replace(/\/+$/, "");
  return `<tr>
        <td align="center" style="background:#ffffff;padding:28px 32px 20px;">
          <a href="${root}" style="text-decoration:none;" target="_blank">
            <img src="${root}${EMAIL_LOGO_PATH}" alt="Expat Money Lab" width="240" height="70" style="display:block;width:240px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;">
          </a>
        </td>
      </tr>
      <tr><td bgcolor="#0f766e" style="background:#0f766e;height:4px;line-height:4px;font-size:0;">&nbsp;</td></tr>`;
}

// ── Welcome email ("One free email when you join") ───────────────────────────

export function welcomeEmailHtml(name: string, kitUrl: string, unsubUrl: string | null, siteBase: string): string {
  const year = new Date().getFullYear();
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f6f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f5;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
        ${emailLogoHeader(siteBase)}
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

export function welcomeEmailText(kitUrl: string, unsubUrl: string | null): string {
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

export type WelcomeSendResult = { ok: boolean; detail?: string };

/** Sends the Starter Kit welcome email through Brevo Transactional. */
export async function sendWelcomeEmail(email: string, origin: string): Promise<WelcomeSendResult> {
  const key = process.env.BREVO_API_KEY;
  if (!key) return { ok: false, detail: "not-configured: BREVO_API_KEY missing" };
  const sender = await brevoSender();
  if (!sender) {
    return {
      ok: false,
      detail:
        "no sender available: add BREVO_SENDER_EMAIL (validated in Brevo → Senders) in Vercel → Environment Variables",
    };
  }
  // Fresh signup = explicit consent → clear any previous unsubscribe/bounce
  // block, otherwise Brevo accepts the send and silently blocks it
  // ("blocked: due to blacklist user" on the contact's event history).
  const cleared = await clearBrevoBlocks(email);
  if (cleared) {
    console.log(`[WELCOME] Brevo blocklist cleared for ${email}: ${cleared}`);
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
        htmlContent: welcomeEmailHtml(sender.name, kitUrl, unsubUrl, url),
        textContent: welcomeEmailText(kitUrl, unsubUrl),
        headers: unsubUrl ? { "List-Unsubscribe": `<${unsubUrl}>` } : undefined,
      }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return { ok: false, detail: `Brevo HTTP ${res.status}: ${text.slice(0, 200)}` };
    }
    return {
      ok: true,
      ...(cleared
        ? { detail: `contact was blocked in Brevo (${cleared}) — unblocked before sending` }
        : {}),
    };
  } catch (error) {
    return { ok: false, detail: String(error).slice(0, 160) };
  }
}
