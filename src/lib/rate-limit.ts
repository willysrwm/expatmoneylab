// FILE LOCATION: src/lib/rate-limit.ts — best-effort in-memory rate limiting
// for the public API routes (subscribe, unsubscribe, admin endpoints).
//
// Every route imports rateLimit() with a small per-IP budget; requests over
// the budget get a 429. This blocks burst abuse (bots hammering the signup,
// key guessing on admin endpoints) at the application layer.
//
// NOTE: on Vercel serverless, each function instance keeps its own memory, so
// this is a FIRST layer, not a hard guarantee — for a platform-level limit
// also enable Vercel Firewall rules (Protection → Rate Limiting), see
// README-DEPLOY §10.
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
/** Soft cap on tracked keys — stale entries are pruned long before this. */
const MAX_BUCKETS = 10_000;

/** Best-effort client IP behind Vercel's proxy (first hop of x-forwarded-for). */
export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) {
    const first = fwd.split(",")[0].trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

/**
 * Fixed-window rate limit for one key (e.g. `subscribe:${ip}`).
 * Returns ok=false with a Retry-After hint once the budget is exhausted.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();

  // Housekeeping: prune expired entries (and hard-reset if the map grew huge).
  if (buckets.size > MAX_BUCKETS) {
    for (const [k, b] of buckets) {
      if (b.resetAt <= now) buckets.delete(k);
    }
    if (buckets.size > MAX_BUCKETS) buckets.clear();
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfterSec: 0 };
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    return { ok: false, retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfterSec: 0 };
}
