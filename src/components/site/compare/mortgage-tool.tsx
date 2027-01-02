"use client";

// FILE LOCATION: src/components/site/compare/mortgage-tool.tsx — interactive
// part of /mortgage: area-filtered newcomer-route table plus the "what will
// this home actually cost per month" payment simulator. The simulator prices
// the rate the buyer was actually quoted — the table's ranges stay structural
// (rules and deposits), never fake precision on pricing.

import { useMemo, useState } from "react";
import { Calculator, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { monthlyPayment } from "@/components/site/compare/loans-tool";
import {
  LAST_RATE_CHECK,
  MORTGAGE_AREA_LABELS,
  MORTGAGE_RATE_HINTS,
  MORTGAGE_ROUTES,
  type MortgageArea,
  type MortgageRoute,
} from "@/lib/data/compare";

const AREA_CHIP: Record<MortgageArea, string> = {
  us: "bg-[#FFB900]/15 text-[#8a6a00] dark:text-[#FFD45C]",
  uk: "bg-[#00AE78]/15 text-[#00573b] dark:text-[#7EE0B0]",
  eu: "bg-[#007A4C]/15 text-[#00452b] dark:text-[#9BE3C4]",
};

function areaChip(area: MortgageArea) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${AREA_CHIP[area]}`}>
      {MORTGAGE_AREA_LABELS[area]}
    </span>
  );
}

export function MortgageTable() {
  const [area, setArea] = useState<MortgageArea | "all">("all");

  const rows = useMemo(
    () => MORTGAGE_ROUTES.filter((r) => area === "all" || r.area === area).sort((a, b) => a.rank - b.rank),
    [area],
  );

  const pill =
    "h-9 rounded-full px-4 text-sm font-semibold transition-colors hover:scale-[1.03]";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter mortgage routes">
        {(["all", "us", "uk", "eu"] as const).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setArea(a)}
            aria-pressed={area === a}
            className={`${pill} ${
              area === a
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                : "border border-border bg-background text-foreground hover:border-primary/50 hover:text-primary"
            }`}
          >
            {a === "all" ? "All markets" : MORTGAGE_AREA_LABELS[a]}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border md:overflow-x-visible">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b bg-muted/50 text-left">
              <th className="px-4 py-3.5 font-semibold">Market · route</th>
              <th className="px-4 py-3.5 font-semibold">Typical deposit</th>
              <th className="px-4 py-3.5 font-semibold">What underwriting reads</th>
              <th className="px-4 py-3.5 font-semibold">Realistic wait</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((route: MortgageRoute) => (
              <tr key={route.id} className="border-b align-top last:border-0">
                <td className="px-4 py-4">
                  <span className="block">{areaChip(route.area)}</span>
                  <p className="mt-1.5 font-semibold">{route.country}</p>
                  <p className="mt-0.5 max-w-[240px] text-[13px] leading-5 text-muted-foreground">{route.route}</p>
                </td>
                <td className="px-4 py-4">
                  <span className="eml-num font-bold">{route.deposit}</span>
                </td>
                <td className="px-4 py-4 max-w-[260px] text-[13px] leading-5">
                  {route.creditGate}
                  <span className="mt-1.5 block text-[12px] leading-5 text-muted-foreground">{route.notes}</span>
                </td>
                <td className="px-4 py-4">
                  <span className="eml-num font-bold">{route.wait}</span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                  No routes in this market — clear a filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        Deposit and wait figures are honest structural ranges, not offers — each lender prices individually.
        Rules checked {LAST_RATE_CHECK} against public lender criteria; always confirm with the lender and,
        for visa-linked rules, your residence authority.
      </p>
    </div>
  );
}

export function MortgagePaymentCalculator() {
  const [price, setPrice] = useState(300000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);

  const months = years * 12;
  const down = Math.round((price * downPct) / 100);
  const loan = Math.max(price - down, 0);
  const payment = useMemo(() => monthlyPayment(loan, rate, months), [loan, rate, months]);
  const totalPaid = payment * months;
  const totalInterest = Math.max(totalPaid - loan, 0);

  const fmt = (v: number) => `${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border">
        <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
        <div className="grid gap-8 p-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="home-price" className="text-sm font-semibold">
                Property price
              </Label>
              <Input
                id="home-price"
                type="number"
                min={50000}
                max={2000000}
                step={10000}
                value={price}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (!Number.isNaN(v)) setPrice(Math.min(2000000, Math.max(50000, v)));
                }}
                className="h-12 text-lg"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="home-down" className="flex justify-between text-sm font-semibold">
                <span>Down payment</span>
                <span className="eml-num text-primary">
                  {downPct}% · {fmt(down)}
                </span>
              </Label>
              <Slider
                id="home-down"
                min={5}
                max={50}
                step={1}
                value={[downPct]}
                onValueChange={(v) => setDownPct(v[0])}
              />
              <p className="text-xs text-muted-foreground">
                Newcomer routes usually start at 20–30% — the table above shows each market&rsquo;s range.
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="home-rate" className="flex justify-between text-sm font-semibold">
                <span>Rate you were quoted</span>
                <span className="eml-num text-primary">{rate.toFixed(2)}%</span>
              </Label>
              <Slider
                id="home-rate"
                min={1}
                max={12}
                step={0.05}
                value={[rate]}
                onValueChange={(v) => setRate(v[0])}
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-muted-foreground">Typical mid-band at our last check:</span>
                {MORTGAGE_RATE_HINTS.map((hint) => (
                  <button
                    key={hint.id}
                    type="button"
                    onClick={() => setRate(hint.rate)}
                    className="h-7 rounded-full border border-border px-2.5 text-xs font-semibold text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    {hint.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-2">
              <Label className="text-sm font-semibold">Term</Label>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Mortgage term">
                {[10, 15, 20, 25, 30].map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => setYears(y)}
                    aria-pressed={years === y}
                    className={`h-9 rounded-full px-4 text-sm font-semibold transition-colors ${
                      years === y
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                        : "border border-border bg-background text-foreground hover:border-primary/50 hover:text-primary"
                    }`}
                  >
                    {y} yr
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-muted/60 p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Monthly payment</p>
            <p className="eml-num mt-1 text-4xl font-extrabold text-primary sm:text-5xl">{fmt(payment)}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-background p-4 text-center shadow-sm">
                <p className="eml-num text-2xl font-extrabold">{fmt(loan)}</p>
                <p className="mt-0.5 text-xs leading-4 text-muted-foreground">borrowed</p>
              </div>
              <div className="rounded-xl bg-background p-4 text-center shadow-sm">
                <p className="eml-num text-2xl font-extrabold">{fmt(totalInterest)}</p>
                <p className="mt-0.5 text-xs leading-4 text-muted-foreground">total interest</p>
              </div>
            </div>
            <p className="mt-4 flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
              <Calculator className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              Principal &amp; interest only — it excludes property tax, insurance and fees. The math is
              currency-agnostic: it works the same in dollars, pounds and euros.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
