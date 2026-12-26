import { get, list } from "@vercel/blob";
import { db } from "@/lib/db";

// ── Shared readers for the newsletter email database ─────────────────────────
// The durable store is Vercel Blob (one private JSON file per address).
// Brevo holds the same contacts for campaigns, and SQLite (/tmp) is only an
// ephemeral local cache. Readers here power /api/leads and /api/newsletter/send.

export type Lead = { email: string; source: string; createdAt: string; welcomeSent?: string };

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS "Subscriber" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "source" TEXT NOT NULL DEFAULT 'website',
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
)`;

export async function readBlobLeads(): Promise<Lead[] | null> {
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
        if (parsed && typeof parsed.email === "string") {
          leads.push({
            email: parsed.email,
            source: typeof parsed.source === "string" ? parsed.source : "website",
            createdAt: typeof parsed.createdAt === "string" ? parsed.createdAt : "",
            welcomeSent: typeof parsed.welcomeSent === "string" ? parsed.welcomeSent : undefined,
          });
        }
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

export async function readSqliteLeads(): Promise<Lead[]> {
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

/** Blob first (durable); falls back to the ephemeral SQLite cache. */
export async function readLeads(): Promise<{ leads: Lead[]; provider: string }> {
  const blobLeads = await readBlobLeads();
  if (blobLeads !== null) return { leads: blobLeads, provider: "vercel-blob" };
  return { leads: await readSqliteLeads(), provider: "sqlite-tmp" };
}

export function toCsv(leads: Lead[]): string {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = leads.map((l) => [esc(l.email), esc(l.source), esc(l.createdAt)].join(","));
  return ["email,source,createdAt", ...rows].join("\n");
}
