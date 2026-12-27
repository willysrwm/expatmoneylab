// FILE LOCATION: src/lib/security.ts — timing-safe secret comparison shared by
// every admin-key / HMAC-token check in the API routes, so an attacker cannot
// measure response times to recover a secret byte by byte.
// (Rate limiting lives in src/lib/rate-limit.ts.)
import { timingSafeEqual } from "node:crypto";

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
