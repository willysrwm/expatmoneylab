import { NextRequest, NextResponse } from "next/server";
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

async function storeBrevo(email: string): Promise<StoreResult> {
  const key = process.env.BREVO_API_KEY;
  if (!key) return { provider: "brevo", ok: false, detail: "not-configured" };
  try {
    const listId = Number(process.env.BREVO_LIST_ID ?? "");
    const res = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "api-key": key,
        "Content-Type": "application/json",
        accept: "application/json",
      },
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

    const results: StoreResult[] = [];
    results.push(await storeBrevo(email));
    results.push(await storeBlob(email, source));
    results.push(await storeWebhook(email, source));
    results.push(await storeSqlite(email, source));

    const stored = results.filter((r) => r.ok).map((r) => r.provider);
    const failures = results
      .filter((r) => !r.ok && r.detail && r.detail !== "not-configured")
      .map((r) => `${r.provider}: ${r.detail}`);
    if (failures.length > 0) console.error("subscribe provider failures:", failures.join(" | "));

    // Permanent trace in the function logs (Vercel → Logs), even when no
    // durable provider is configured yet.
    console.log("[LEAD]", JSON.stringify({ email, source, stored, at: new Date().toISOString() }));

    return NextResponse.json({ ok: true, stored });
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
