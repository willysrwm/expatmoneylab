import { NextRequest, NextResponse } from "next/server";
import { get, list } from "@vercel/blob";
import { db } from "@/lib/db";

// ── Admin export of the newsletter email database ────────────────────────────
//   GET /api/leads?key=LEADS_ADMIN_KEY            → JSON  { count, leads }
//   GET /api/leads?key=LEADS_ADMIN_KEY&format=csv → CSV download
//
// LEADS_ADMIN_KEY is set in Vercel → Settings → Environment Variables.
// Contacts live in Brevo (BREVO_API_KEY) and/or Vercel Blob
// (BLOB_READ_WRITE_TOKEN); if only the ephemeral SQLite cache exists, it is
// used as a fallback so the endpoint still answers locally.

type Lead = { email: string; source: string; createdAt: string };

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS "Subscriber" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "source" TEXT NOT NULL DEFAULT 'website',
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
)`;

async function readBlobLeads(): Promise<Lead[] | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const { blobs } = await list({ prefix: "leads/" });
    const leads: Lead[] = [];
    for (const blob of blobs) {
      const res = await get(blob.pathname, { access: "private", useCache: false });
      if (!res) continue;
      const text = await new Response(res.stream).text();
      try {
        const parsed = JSON.parse(text) as Lead;
        if (parsed && typeof parsed.email === "string") leads.push(parsed);
      } catch {
        // skip malformed records
      }
    }
    return leads;
  } catch (error) {
    console.error("leads blob read error:", error);
    return null;
  }
}

async function readSqliteLeads(): Promise<Lead[]> {
  try {
    await db.$executeRawUnsafe(CREATE_TABLE);
    const rows = await db.$queryRawUnsafe<Record<string, unknown>>(
      `SELECT email, source, createdAt FROM "Subscriber" ORDER BY createdAt DESC LIMIT 10000`
    );
    return (Array.isArray(rows) ? rows : []).map((r) => ({
      email: String(r.email ?? ""),
      source: String(r.source ?? "website"),
      createdAt: String(r.createdAt ?? ""),
    }));
  } catch (error) {
    console.error("leads sqlite read error:", error);
    return [];
  }
}

function toCsv(leads: Lead[]): string {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = leads.map((l) => [esc(l.email), esc(l.source), esc(l.createdAt)].join(","));
  return ["email,source,createdAt", ...rows].join("\n");
}

export async function GET(req: NextRequest) {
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
  if ((params.get("key") ?? "") !== adminKey) {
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
