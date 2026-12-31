// FILE LOCATION: src/lib/data/stats.ts — verified global money-transfer statistics.
// HONESTY RULE: every number below comes from a named public source (World Bank–KNOMAD,
// World Bank Remittance Prices Worldwide, IFAD, IOM) and is rendered on /stats with its
// citation. Never add a figure here without a source line.

export type TrendPoint = { year: number; usd: number };

/** Remittance flows into low- and middle-income countries, USD billions. */
export const REMITTANCE_TREND_LMIC: TrendPoint[] = [
  { year: 2019, usd: 551 }, // World Bank data release (KNOMAD)
  { year: 2020, usd: 542 }, // KNOMAD Brief 35 (COVID resilience)
  { year: 2021, usd: 597 }, // KNOMAD Brief 38
  { year: 2022, usd: 647 }, // KNOMAD Brief 39
  { year: 2023, usd: 656 }, // KNOMAD Brief 40
  { year: 2024, usd: 685 }, // KNOMAD Brief 41 (estimate)
  { year: 2025, usd: 728.6 }, // IFAD, Sending Money Home 2026, citing World Bank
];

/** ISO 3166-1 alpha-2 codes → SVG files in public/images/flags/ (flagcdn.com). */
export type Recipient = { country: string; usd: number; flag: string };

/** Top remittance recipients 2025, USD billions — World Bank estimates. */
export const TOP_RECIPIENTS_2025: Recipient[] = [
  { country: "India", usd: 150.7, flag: "in" },
  { country: "Mexico", usd: 65.1, flag: "mx" },
  { country: "France", usd: 44.5, flag: "fr" },
  { country: "Philippines", usd: 41.6, flag: "ph" },
  { country: "Egypt", usd: 41.5, flag: "eg" },
  { country: "Pakistan", usd: 40.5, flag: "pk" },
  { country: "Bangladesh", usd: 33.9, flag: "bd" },
  { country: "China", usd: 30.0, flag: "cn" },
  { country: "Germany", usd: 23.9, flag: "de" },
  { country: "Nigeria", usd: 22.8, flag: "ng" },
];

export type CostChannel = { channel: string; pct: number; note?: string };

/** Global average cost of sending $200, by provider type — Q3 2025. */
export const COST_BY_CHANNEL_Q3_2025: CostChannel[] = [
  { channel: "Traditional banks", pct: 14.99, note: "the most expensive rail" },
  { channel: "Global average (all channels)", pct: 6.36, note: "every channel combined" },
  { channel: "Post offices", pct: 5.58 },
  { channel: "Money transfer operators", pct: 4.72, note: "cash-pickup networks" },
  { channel: "Digital remittances", pct: 4.59, note: "app-first providers" },
];

/** The UN SDG 10.c target: ≤ 3% by 2030. */
export const SDG_COST_TARGET = 3;

/** Big-number callouts, each with its source. */
export const STAT_CALLOUTS = {
  migrants: { value: "304M", label: "international migrants worldwide (mid-2024)", source: "IOM World Migration Report 2026" },
  migrantShare: { value: "3.7%", label: "of the world's population lives outside their birth country", source: "IOM World Migration Report 2026" },
  lmicRecord: { value: "$728.6B", label: "flowed into low- & middle-income countries in 2025 — a record", source: "IFAD / World Bank" },
  fourTimesAid: { value: ">4×", label: "remittances now exceed global foreign aid (ODA) more than fourfold", source: "IFAD, Sending Money Home 2026" },
  savings: { value: "$16B/yr", label: "could be saved by cutting transfer prices by 5 percentage points", source: "World Bank RPW" },
  africaCost: { value: "8.46%", label: "Sub-Saharan Africa — the most expensive region to send money to", source: "World Bank RPW, Q3 2025" },
};

export const STATS_SOURCES = {
  volumes:
    "World Bank–KNOMAD Migration & Development Briefs (2019–2024); 2025 figure: IFAD, Sending Money Home (2026), citing World Bank data.",
  recipients: "World Bank estimates for 2025 (retrieved December 2026).",
  costs:
    "World Bank, Remittance Prices Worldwide, Issue 54 (September 2025), Q3 2025 data: global average 6.36% for a $200 transfer; banks 14.99%, post offices 5.58%, money transfer operators 4.72%, digital remittances 4.59%; Sub-Saharan Africa 8.46% (most expensive region); G20 receiving markets 5.68%. UN SDG target 10.c: reduce to under 3% by 2030.",
  migrants: "IOM World Migration Report 2026 (304 million international migrants, 3.7% of world population, mid-2024).",
};
