import { NextRequest, NextResponse } from "next/server";
import { del, get, head, put } from "@vercel/blob";
import { db } from "@/lib/db";
import { isValidEmail, sendWelcomeEmail } from "@/lib/email";
import { clientIp, rateLimit, safeEqual } from "@/lib/security";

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
// Plus, the promised "free email" (Starter Kit download) is sent via Brevo
// Transactional to every subscriber who has not received it yet. The durable
// Blob record carries a `welcomeSent` timestamp, so:
//   - brand-new subscribers get the kit immediately,
//   - subscribers recorded before the email feature existed get it on their
//     next signup (or via the "Kit" button in /admin),
//   - nobody receives it twice.
//
// With none configured, every lead is still printed to the function logs
// (Vercel → Logs → "[LEAD] …") so nothing is silently dropped.

type StoreResult = { provider: string; ok: boolean; detail?: string };

type BlobRecord = { email: string; source: string; createdAt: string; welcomeSent?: string };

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

// ── Blob helpers ─────────────────────────────────────────────────────────────

async function emailHash(email: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function leadPath(email: string): Promise<string> {
  return `leads/${await emailHash(email)}.json`;
}

/** Reads the durable record for an address. null = blob unconfigured or no
 *  record yet (never exposes which of the two happened). */
async function readBlobRecord(email: string): Promise<BlobRecord | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const res = await get(await leadPath(email), { access: "private", useCache: false });
    if (!res) return null;
    const text = await new Response(res.stream).text();
    const parsed = JSON.parse(text) as BlobRecord;
    return parsed && typeof parsed.email === "string" ? parsed : null;
  } catch {
    return null;
  }
}

/** Upserts the durable record (the store refuses plain overwrites, so the
 *  previous version is deleted first — safe: we hold all its fields). */
async function writeBlobRecord(record: BlobRecord): Promise<void> {
  const path = await leadPath(record.email);
  try {
    await del(path);
  } catch {
    // absent file → nothing to delete
  }
  await put(path, JSON.stringify(record, null, 2), {
    access: "private",
    addRandomSuffix: false,
    contentType: "application/json",
  });
}

// ── Storage providers ────────────────────────────────────────────────────────

function brevoHeaders(key: string) {
  return { "api-key": key, "Content-Type": "application/json", accept: "application/json" };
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
        // Fresh form signup = explicit new consent. If the contact was
        // blacklisted before (unsubscribed, bounced…), clear the flag here so
        // Brevo does not silently block the welcome email that follows
        // ("blocked: due to blacklist user").
        emailBlacklisted: false,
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
    const path = await leadPath(email);
    // The store rejects overwriting an existing pathname, so check first: if
    // the address is already saved we are done (a later step updates the
    // record when the welcome email needs marking); only genuinely new
    // addresses are written.
    try {
      await head(path);
      return { provider: "vercel-blob", ok: true, detail: "already-stored" };
    } catch {
      // not found → first signup for this address, write it now
    }
    await put(path, JSON.stringify({ email, source, createdAt: new Date().toISOString() }, null, 2), {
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

    // Per-IP throttle: 5 signups per 10 minutes. A human never hits this; it
    // stops scripts from using the endpoint as an email-bombing cannon (each
    // signup triggers a real welcome email) or from flooding Brevo.
    if (!rateLimit(clientIp(req))) {
      return NextResponse.json(
        { ok: false, error: "Too many signup attempts. Please try again later." },
        { status: 429 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    // Hidden "website" honeypot — real visitors never fill it in. Bots do.
    // Pretend success and store nothing.
    if (honeypot !== "") {
      return NextResponse.json({ ok: true, stored: [] });
    }

    // Has this address already received its welcome email? The durable Blob
    // record answers (records written before the feature existed carry no
    // flag, so those subscribers still get their kit on the next signup).
    const existingRecord = await readBlobRecord(email);

    const results: StoreResult[] = [];
    results.push(await storeBrevo(email));
    results.push(await storeBlob(email, source));
    results.push(await storeWebhook(email, source));
    results.push(await storeSqlite(email, source));

    // Send the promised free email to everyone who has not received it yet.
    let welcome: string = "not-configured";
    if (process.env.BREVO_API_KEY) {
      if (existingRecord?.welcomeSent) {
        welcome = "skipped-already-sent";
      } else {
        const sent = await sendWelcomeEmail(email, req.nextUrl.origin);
        welcome = sent.ok ? "sent" : `failed: ${sent.detail}`;
        if (!sent.ok) {
          console.error("[WELCOME] send failed:", sent.detail);
        } else if (process.env.BLOB_READ_WRITE_TOKEN) {
          // Mark as sent so the kit is never delivered twice to this address.
          try {
            await writeBlobRecord({
              email,
              source,
              createdAt: existingRecord?.createdAt ?? new Date().toISOString(),
              welcomeSent: new Date().toISOString(),
            });
          } catch (error) {
            console.error("[WELCOME] could not mark welcomeSent:", String(error).slice(0, 120));
          }
        }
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

export async function GET(req: NextRequest) {
  // The subscriber count is not public information — admin key required
  // (same key as /api/leads; the /admin dashboard uses /api/leads).
  const adminKey = process.env.LEADS_ADMIN_KEY;
  if (!adminKey) {
    return NextResponse.json({ ok: false, error: "Admin key not configured." }, { status: 403 });
  }
  if (!safeEqual(req.nextUrl.searchParams.get("key") ?? "", adminKey)) {
    return NextResponse.json({ ok: false, error: "Invalid admin key." }, { status: 403 });
  }
  try {
    const count = await db.$queryRaw`SELECT COUNT(*) as c FROM "Subscriber"`;
    const total = Array.isArray(count) && count.length > 0 ? Number((count[0] as { c: number }).c) : 0;
    return NextResponse.json({ ok: true, count: total });
  } catch {
    return NextResponse.json({ ok: true, count: 0 });
  }
}
