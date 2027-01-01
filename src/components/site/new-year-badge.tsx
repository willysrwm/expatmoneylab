"use client";

// FILE LOCATION: src/components/site/new-year-badge.tsx
// Seasonal "Happy New Year 2027" greeting, mounted ONCE in the root layout
// (src/app/layout.tsx) so it shows on every page. Owner brief (Jan 2027):
// petit objet animé et décoré (flash doré + flottement doux + étoiles qui
// scintillent + texte doré animé), visible partout sans prendre de place,
// puis disparu après quelques jours.
//
// The display window is decided HERE in the browser at mount time — NOT at
// build time — so the takedown needs no redeploy: shown Jan 1–7 2027
// inclusive, automatically gone from Jan 8 2027 (dates in UTC; a few hours
// of slack on either side of the local midnight is harmless for a greeting).
// The × hides it for the rest of the browser session (sessionStorage).
// Renders null during SSR and outside the window → no hydration mismatch,
// zero cost on every page after Jan 8.

import { useEffect, useState } from "react";

const SHOW_FROM = Date.UTC(2027, 0, 1); // Jan 1, 2027 00:00 UTC
const SHOW_UNTIL = Date.UTC(2027, 0, 8); // hidden from Jan 8, 2027 00:00 UTC
const DISMISS_KEY = "eml-ny27-dismissed";

export function NewYearBadge() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Decide after first paint (requestAnimationFrame keeps the setState out of
    // the synchronous effect body — the repo's anti-cascading-render pattern)
    // and bail out entirely once the seasonal window has passed.
    const raf = requestAnimationFrame(() => {
      const now = Date.now();
      if (now < SHOW_FROM || now >= SHOW_UNTIL) return;
      try {
        if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return;
      } catch {
        // Storage unavailable (private mode etc.) — show the greeting anyway.
      }
      setShown(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!shown) return null;

  return (
    <div className="ny-badge" role="note" aria-label="Happy New Year 2027">
      <svg className="ny-spark ny-spark-1" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
          fill="#ffd76a"
        />
      </svg>
      <svg className="ny-spark ny-spark-2" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
          fill="#fff6d8"
        />
      </svg>
      <p className="ny-badge-text">
        Happy New Year <span className="ny-badge-year">2027</span>
      </p>
      <button
        type="button"
        className="ny-badge-x"
        aria-label="Hide the new year greeting"
        onClick={() => {
          try {
            window.sessionStorage.setItem(DISMISS_KEY, "1");
          } catch {
            // Ignore storage failures — hiding the node is enough.
          }
          setShown(false);
        }}
      >
        ×
      </button>
    </div>
  );
}
