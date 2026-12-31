// FILE LOCATION: src/components/site/stats-summary.tsx — homepage summary of the
// /stats "Data & Stats" page. Three headline figures + a compact sparkline, each
// linking deep into the full charts (/stats#trend, #recipients, #costs).
import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";
import { REMITTANCE_TREND_LMIC } from "@/lib/data/stats";
import { Reveal } from "./reveal";

const HEADLINES = [
  {
    value: "$728.6B",
    label: "sent home to low- & middle-income countries in 2025 — a record",
    href: "/stats#trend",
    stat: "IFAD / World Bank",
  },
  {
    value: "6.36%",
    label: "average cost of a $200 transfer — vs the UN 3% target",
    href: "/stats#costs",
    stat: "World Bank RPW, Q3 2025",
  },
  {
    value: "304M",
    label: "people live outside their birth country and move money home",
    href: "/stats#recipients",
    stat: "IOM, 2026 report",
  },
];

/** Compact sparkline of the 2019–2025 trend — the same data as /stats#trend. */
function TrendSpark() {
  const W = 320, H = 130, L = 8, R = 8, T = 18, B = 24;
  const vals = REMITTANCE_TREND_LMIC;
  const min = Math.min(...vals.map((v) => v.usd)) - 30;
  const max = Math.max(...vals.map((v) => v.usd)) + 12;
  const x = (i: number) => L + (i * (W - L - R)) / (vals.length - 1);
  const y = (v: number) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  const pts = vals.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.usd).toFixed(1)}`).join(" ");
  const area = `${pts} L${x(vals.length - 1).toFixed(1)},${H - B} L${x(0).toFixed(1)},${H - B} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Sparkline: remittances to low- and middle-income countries rising from 551 billion dollars in 2019 to a record 728.6 billion in 2025">
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00AE78" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#00AE78" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sparkFill)" />
      <path d={pts} fill="none" stroke="#00AE78" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={x(vals.length - 1)} cy={y(vals[vals.length - 1].usd)} r="4" fill="#00AE78" stroke="white" strokeWidth="1.5" />
      <text x={x(0)} y={y(vals[0].usd) - 8} fontSize="11" fontWeight="700" fill="currentColor" className="text-muted-foreground">
        $551B
      </text>
      <text x={x(vals.length - 1)} y={y(vals[vals.length - 1].usd) - 8} textAnchor="end" fontSize="12.5" fontWeight="800" fill="currentColor" className="text-primary">
        $728.6B
      </text>
      <text x={x(0)} y={H - 6} fontSize="10" fill="currentColor" className="text-muted-foreground">
        2019
      </text>
      <text x={x(vals.length - 1)} y={H - 6} textAnchor="end" fontSize="10" fill="currentColor" className="text-muted-foreground">
        2025
      </text>
    </svg>
  );
}

export function StatsSummary() {
  return (
    <section id="stats" className="scroll-mt-20 bg-muted/40 px-4 py-14">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
            <BarChart3 className="size-4" aria-hidden />
            Data &amp; Stats
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            The global money map, in numbers
          </h2>
          <p className="mt-3 text-[17px] leading-[1.85] text-muted-foreground">
            How much do migrants send home? What does a $200 transfer really cost? We chart the verified
            figures — from the World Bank, IFAD and IOM — so you can see exactly where you stand before you
            send your next transfer.
          </p>
          <div className="mt-6 space-y-3">
            {HEADLINES.map((h) => (
              <Link
                key={h.value}
                href={h.href}
                className="group flex items-center gap-4 rounded-xl border bg-background p-3.5 transition-colors hover:border-primary/40 hover:bg-accent/40"
              >
                <span className="w-24 shrink-0 text-xl font-extrabold tracking-tight text-primary sm:w-28 sm:text-2xl">
                  {h.value}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm leading-6 text-foreground/90">{h.label}</span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">{h.stat}</span>
                </span>
                <ArrowRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
              </Link>
            ))}
          </div>
          <Link
            href="/stats"
            className="btn-shine mt-6 inline-flex h-11 items-center justify-center rounded-md bg-gradient-to-r from-[#00AE78] to-[#007A4C] px-6 text-sm font-medium text-white shadow-md shadow-primary/25 transition-transform hover:scale-[1.03]"
          >
            See all the charts &amp; data
          </Link>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-xl border bg-background p-5">
            <p className="text-sm font-semibold">Money flowing home, 2019–2025</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Remittances to low- &amp; middle-income countries, USD billions per year
            </p>
            <div className="mt-4">
              <TrendSpark />
            </div>
            <Link
              href="/stats#trend"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              Explore the full trend chart
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
