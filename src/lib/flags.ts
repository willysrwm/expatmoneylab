// FILE LOCATION: src/lib/flags.ts — country name → ISO 3166-1 alpha-2 code map
// for the CountryFlag component. SVG files live in public/images/flags/ (source:
// flagcdn.com — flag designs are public domain). findFlags() powers FlagText(),
// which decorates the plain strings stored in articles.ts / money-stacks.ts with
// inline flag images in country lists and tables — no data changes needed when a
// new guide mentions a new country, as long as its code is listed here and the
// SVG exists in public/images/flags/.

export const COUNTRY_FLAG_CODES: Record<string, string> = {
  "united states": "us",
  usa: "us",
  us: "us",
  "united kingdom": "gb",
  uk: "gb",
  britain: "gb",
  england: "gb",
  canada: "ca",
  australia: "au",
  "united arab emirates": "ae",
  uae: "ae",
  dubai: "ae",
  "abu dhabi": "ae",
  germany: "de",
  france: "fr",
  netherlands: "nl",
  holland: "nl",
  spain: "es",
  ireland: "ie",
  italy: "it",
  portugal: "pt",
  poland: "pl",
  greece: "gr",
  romania: "ro",
  "czech republic": "cz",
  czechia: "cz",
  austria: "at",
  belgium: "be",
  sweden: "se",
  norway: "no",
  denmark: "dk",
  finland: "fi",
  "european union": "eu",
  eurozone: "eu",
  eu: "eu",
  india: "in",
  mexico: "mx",
  philippines: "ph",
  egypt: "eg",
  pakistan: "pk",
  bangladesh: "bd",
  china: "cn",
  nigeria: "ng",
  morocco: "ma",
  turkey: "tr",
  "saudi arabia": "sa",
  israel: "il",
  japan: "jp",
  "south korea": "kr",
  malaysia: "my",
  singapore: "sg",
  indonesia: "id",
  vietnam: "vn",
  "viet nam": "vn",
  thailand: "th",
  brazil: "br",
  argentina: "ar",
  chile: "cl",
  colombia: "co",
  peru: "pe",
  "south africa": "za",
  kenya: "ke",
  ghana: "gh",
  "sri lanka": "lk",
  "hong kong": "hk",
  "new zealand": "nz",
  ukraine: "ua",
};

// All-caps abbreviations are matched only when written in uppercase — a
// case-insensitive match would fire on the ordinary English words "us" and
// "uk" (lowercase), which never mean the country.
const UPPERCASE_ONLY = new Set(["us", "usa", "uk", "eu", "uae"]);

// Longest names first so "united kingdom" always wins over "uk" at the same
// position; \b prevents "us" matching inside "USD".
const SORTED_NAMES = Object.keys(COUNTRY_FLAG_CODES).sort((a, b) => b.length - a.length);
const FLAG_PATTERN = new RegExp(
  SORTED_NAMES.map((n) => `\\b${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).join("|"),
  "gi",
);

export type FlagMatch = { code: string; index: number; length: number };

/** Every country mention in `text`, in order (empty array = nothing to flag). */
export function findFlags(text: string): FlagMatch[] {
  const out: FlagMatch[] = [];
  for (const m of text.matchAll(FLAG_PATTERN)) {
    const raw = m[0];
    const key = raw.toLowerCase();
    if (UPPERCASE_ONLY.has(key) && raw !== raw.toUpperCase()) continue;
    const code = COUNTRY_FLAG_CODES[key];
    if (code) out.push({ code, index: m.index ?? 0, length: raw.length });
  }
  return out;
}

/** ISO code for a standalone country name ("United States" → "us"), else null. */
export function flagFor(country: string): string | null {
  const code = COUNTRY_FLAG_CODES[country.trim().toLowerCase()];
  return code ?? null;
}

// Canonical English display name per ISO code (longest alias wins —
// "united states" beats "usa" and "us") used by the hover tooltip.
const CODE_DISPLAY_NAMES: Record<string, string> = (() => {
  const best: Record<string, string> = {};
  for (const [name, code] of Object.entries(COUNTRY_FLAG_CODES)) {
    const prev = best[code];
    if (!prev || name.length > prev.length) best[code] = name;
  }
  return best;
})();

/** "us" → "United States", "gb" → "United Kingdom" — tooltip label for a flag. */
export function countryNameFor(code: string): string {
  const name = CODE_DISPLAY_NAMES[code];
  return name ? name.replace(/\b\w/g, (c) => c.toUpperCase()) : code.toUpperCase();
}
