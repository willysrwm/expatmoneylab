// FILE LOCATION: src/components/site/country-flag.tsx — inline country flag
// images (public/images/flags/*.svg from flagcdn.com, public-domain designs)
// and FlagText, which decorates any plain string with inline flags at country
// mentions. Used by the article renderer (lists + tables), the Money Stacks
// cards, the header country menu, /receive and /finder so every country list is
// visually illustrated. Emoji flags are deliberately avoided: Windows renders
// them as plain letter pairs ("IN", "MX") instead of images.
//
// Hovering a flag reveals the full country name in a small dark tooltip
// (pure CSS via .cflag/.cflag-tip in globals.css — no JS state, no native
// `title` attribute which would duplicate the tooltip). The img alt carries
// the country name for screen readers, since the visible name is replaced
// by the flag in some contexts.
import type { ReactNode } from "react";
import { countryNameFor, findFlags } from "@/lib/flags";

export function CountryFlag({
  code,
  size = 15,
  className = "",
}: {
  code: string;
  /** Rendered height in px; width follows the 3:2 flag ratio. */
  size?: number;
  className?: string;
}) {
  return (
    <span className="cflag">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/flags/${code}.svg`}
        alt={countryNameFor(code)}
        loading="lazy"
        style={{ height: size, aspectRatio: "3 / 2" }}
        className={`inline-block shrink-0 rounded-[2px] align-[-2px] ring-1 ring-black/15 mx-[2px] ${className}`}
      />
      <span className="cflag-tip" aria-hidden>
        {countryNameFor(code)}
      </span>
    </span>
  );
}

/** Renders `text` with a small flag inline at every country mention. */
export function FlagText({ text }: { text: string }) {
  const matches = findFlags(text);
  if (matches.length === 0) return <>{text}</>;
  const out: ReactNode[] = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.index > cursor) out.push(text.slice(cursor, m.index));
    out.push(<CountryFlag key={`${m.code}-${m.index}`} code={m.code} />);
    cursor = m.index + m.length;
  }
  if (cursor < text.length) out.push(text.slice(cursor));
  return <>{out}</>;
}
