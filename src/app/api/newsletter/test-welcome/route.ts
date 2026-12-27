import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isValidEmail, sendWelcomeEmail } from "@/lib/email";
import { safeEqual } from "@/lib/security";

// ── Welcome-email diagnostic / resend tool (admin only) ──────────────────────
// Sends the Starter Kit welcome email to ONE address and returns Brevo's exact
// answer, so a configuration problem (sender not validated, quota reached,
// key without SMTP rights…) is visible directly in the /admin dashboard
// instead of living in the Vercel logs.
//
//   POST { key: LEADS_ADMIN_KEY, email: "someone@example.com" }
//   GET  /api/newsletter/test-welcome?key=…&email=…
//
// Also used by /admin as the per-lead "Renvoyer le kit" action.

export async function POST(req: NextRequest) {
  // Rate limit: 3 test sends per minute per IP (this route triggers real emails).
  const rl = rateLimit(`test-welcome:${clientIp(req)}`, 3, 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "Trop d’envois de test — patientez une minute." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const body = (await req.json().catch(() => null)) as { key?: string; email?: string } | null;
  const params = req.nextUrl.searchParams;
  const adminKey = process.env.LEADS_ADMIN_KEY;
  if (!adminKey) {
    return NextResponse.json(
      { ok: false, error: "LEADS_ADMIN_KEY not configured on the server." },
      { status: 403 }
    );
  }
  const key = body?.key ?? params.get("key") ?? "";
  if (!safeEqual(key, adminKey)) {
    return NextResponse.json({ ok: false, error: "Invalid admin key." }, { status: 403 });
  }

  const email = (body?.email ?? params.get("email") ?? "").trim().toLowerCase();
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Adresse email invalide." }, { status: 400 });
  }
  if (!process.env.BREVO_API_KEY) {
    return NextResponse.json(
      { ok: false, error: "BREVO_API_KEY non configurée sur le serveur." },
      { status: 503 }
    );
  }

  const result = await sendWelcomeEmail(email, req.nextUrl.origin);
  console.log("[WELCOME-TEST]", JSON.stringify({ email, ok: result.ok, detail: result.detail, at: new Date().toISOString() }));

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Échec de l'envoi — cause exacte renvoyée par Brevo :",
        detail: result.detail,
      },
      { status: 502 }
    );
  }
  return NextResponse.json({
    ok: true,
    message: `Email envoyé à ${email}.${result.detail ? ` Note : ${result.detail}.` : ""} Vérifiez la boîte de réception (et les spams) dans les 1-2 minutes.`,
  });
}

export async function GET(req: NextRequest) {
  return POST(req);
}
