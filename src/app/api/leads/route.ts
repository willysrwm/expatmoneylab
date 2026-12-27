import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { readBlobLeads, readSqliteLeads, toCsv, type Lead } from "@/lib/leads";
import { safeEqual } from "@/lib/security";

// ── Admin export of the newsletter email database ────────────────────────────
//   GET /api/leads?key=LEADS_ADMIN_KEY            → JSON  { count, leads }
//   GET /api/leads?key=LEADS_ADMIN_KEY&format=csv → CSV download
//
// LEADS_ADMIN_KEY is set in Vercel → Settings → Environment Variables.
// The friendly way to browse the database is the /admin page (same key):
// table of addresses, dates, sources, CSV export and one-click monthly send.
// Contacts also live in Brevo (BREVO_API_KEY); if only the ephemeral SQLite
// cache exists, it is used as a fallback so the endpoint still answers locally.

export async function GET(req: NextRequest) {
  // Rate limit: 30 requests per minute per IP, even with a valid admin key.
  const rl = rateLimit(`leads:${clientIp(req)}`, 30, 60_000);
  if (!rl.ok) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please wait a moment." }, { status: 429 });
  }

  const params = req.nextUrl.searchParams;
  const adminKey = process.env.LEADS_ADMIN_KEY;
  if (!adminKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Admin key not configured. Add LEADS_ADMIN_KEY in Vercel → Settings → Environment Variables, then redeploy.",
      },
      { status: 403 }
    );
  }
  if (!safeEqual(params.get("key") ?? "", adminKey)) {
    return NextResponse.json({ ok: false, error: "Invalid admin key." }, { status: 403 });
  }

  let leads: Lead[] | null = await readBlobLeads();
  let provider = "vercel-blob";
  if (leads === null) {
    leads = await readSqliteLeads();
    provider = "sqlite-tmp";
  }
  leads.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));

  const brevoConfigured = Boolean(process.env.BREVO_API_KEY);
  if (brevoConfigured) provider += " + brevo";

  if (params.get("format") === "csv") {
    return new NextResponse(toCsv(leads), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="expat-money-lab-leads.csv"',
      },
    });
  }

  return NextResponse.json({
    ok: true,
    provider,
    count: leads.length,
    brevo: brevoConfigured
      ? "Brevo is configured — your full contact database with campaign tools lives at app.brevo.com → Contacts."
      : null,
    leads,
  });
}
