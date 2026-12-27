// FILE LOCATION: src/lib/security.ts — small shared security helpers for the
// public/admin API routes (rate limiting + timing-safe key comparisons).
import { timingSafeEqual } from "node:crypto";

// ── Timing-safe string comparison ────────────────────────────────────────────
// Used for every admin-key / HMAC-token check so an attacker cannot measure
// response times to recover a secret byte by byte.
export function safeEqual(a: string, b: string): boolean {
  const ba = new TextEncoder().encode(a);
  const bb = new TextEncoder().encode(b);
  if (ba.length !== bb.length) {
    // Lengths differ → the answer is already "no", but burn comparable time
    // anyway so failure speed does not leak the expected length.
    timingSafeEqual(ba, ba);
    return false;
  }
  return timingSafeEqual(ba, bb);
}

// ── Best-effort per-IP rate limiter for public POST endpoints ────────────────
// Serverless instances are short-lived and memory is per-instance, so this is
// a throttle, not a hard guarantee: it blunts bursts and scripted abuse. The
// structural limits remain the honeypot field, Brevo-side quotas and email
// validation.
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

export function rateLimit(key: string, max = MAX_PER_WINDOW, windowMs = WINDOW_MS): boolean {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (list.length >= max) {
    hits.set(key, list);
    return false;
  }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) {
    // keep memory bounded on long-lived instances
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return true;
}

/** First forwarded IP (Vercel sets x-forwarded-for); "unknown" when absent. */
export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for") ?? "";
  return fwd.split(",")[0]?.trim() || "unknown";
}
