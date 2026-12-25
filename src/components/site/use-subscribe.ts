"use client";

import { useCallback, useState } from "react";

// All email captures on the site (newsletter section, calculators, money
// finder) go through /api/subscribe. The server stores each lead in every
// provider configured via Vercel environment variables (Brevo contacts,
// Vercel Blob, generic webhook) and always logs it as a backup.

export type SubscribeResult = {
  ok: boolean;
  /** Set when ok is false — shown inline, inside the form that triggered the call. */
  error?: string;
};

export function useSubscribe() {
  const [loading, setLoading] = useState(false);

  const subscribe = useCallback(
    async (email: string, source: string, website = ""): Promise<SubscribeResult> => {
      setLoading(true);
      try {
        const res = await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, source, website }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || (data && data.ok === false)) {
          return { ok: false, error: data?.error ?? "Please try again in a moment." };
        }
        return { ok: true };
      } catch {
        return { ok: false, error: "Could not reach the server. Please check your connection and try again." };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { subscribe, loading };
}
