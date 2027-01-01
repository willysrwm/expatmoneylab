"use client";

// FILE LOCATION: src/components/site/compare/savings-tool.tsx — interactive part
// of /savings-accounts: region-filtered sortable rate table + the compound
// growth calculator. Numbers are big, readable, and computed client-side.

import { useMemo, useState } from "react";
import { ArrowRight, Calculator, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FilterBar, RegionChip } from "./credit-cards-tool";
import {
  SAVINGS_ACCESS_LABELS,
  SAVINGS_ACCOUNTS,
  formatFee,
  type Region,
  type SavingsAccess,
  type SavingsAccount,
} from "@/lib/data/compare";

type SavingsSort = "apy-desc" | "min-asc" | "access" | "name-asc";

const SAVINGS_SORTS: { id: SavingsSort; label: string }[] = [
  { id: "apy-desc", label: "Highest APY" },
  { id: "min-asc", label: "Lowest minimum" },
  { id: "access", label: "Instant access first" },
  { id: "name-asc", label: "A–Z" },
];

const ACCESS_RANK: Record<SavingsAccess, number> = { instant: 0, "instant-limits": 1, notice: 2 };

function sortAccounts(accounts: SavingsAccount[], sort: SavingsSort): SavingsAccount[] {
  const copy = [...accounts];
  switch (sort) {
    case "apy-desc":
      return copy.sort((a, b) => b.apy - a.apy || a.rank - b.rank);
    case "min-asc":
      return copy.sort((a, b) => a.minDeposit - b.minDeposit || b.apy - a.apy);
    case "access":
      return copy.sort((a, b) => ACCESS_RANK[a.access] - ACCESS_RANK[b.access] || b.apy - a.apy);
    default:
      return copy.sort((a, b) => a.provider.localeCompare(b.provider) || a.rank - b.rank);
  }
}

export function SavingsTable() {
  const [region, setRegion] = useState<Region | "all">("all");
  const [sort, setSort] = useState<SavingsSort>("apy-desc");

  const rows = useMemo(() => {
    const filtered = region === "all" ? SAVINGS_ACCOUNTS : SAVINGS_ACCOUNTS.filter((a) => a.region === region);
    return sortAccounts(filtered, sort);
  }, [region, sort]);

  return (
    <div className="space-y-6">
      <FilterBar region={region} onRegion={setRegion} sort={sort} onSort={(s) => setSort(s as SavingsSort)} sorts={SAVINGS_SORTS} />

      <div className="overflow-x-auto rounded-2xl border shadow-sm">
        <table className="w-full min-w-[720px] text-[15px]">
          <caption className="sr-only">Savings accounts compared: APY, minimum deposit, access, protection</caption>
          <thead>
            <tr className="border-b bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-semibold">Account</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">APY</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Minimum</th>
              <th scope="col" className="px-4 py-3 font-semibold">Access</th>
              <th scope="col" className="px-4 py-3 font-semibold">Protection</th>
              <th scope="col" className="px-4 py-3 text-center font-semibold">Apply</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a, idx) => (
              <tr key={a.id} className="border-b transition-colors last:border-0 hover:bg-muted/40">
                <td className="px-4 py-3.5">
                  <p className="font-semibold leading-6">
                    {a.provider}
                    {sort === "apy-desc" && idx === 0 && region !== "uk" && (
                      <Badge className="ml-2 bg-primary text-primary-foreground">Top rate</Badge>
                    )}
                  </p>
                  <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                    <RegionChip region={a.region} />
                    {a.name}
                  </p>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <span className="text-lg font-extrabold tabular-nums text-primary">{a.apy.toFixed(2).replace(/\.?0+$/, "")}%</span>
                  {a.apyNote && <p className="mt-0.5 max-w-[11rem] text-xs leading-4 text-muted-foreground">{a.apyNote}</p>}
                </td>
                <td className="px-4 py-3.5 text-right font-bold tabular-nums">
                  {formatFee(a.minDeposit, a.currency)}
                  <span className="sr-only"> {a.currency}</span>
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant="secondary" className="text-xs">
                    {SAVINGS_ACCESS_LABELS[a.access]}
                  </Badge>
                </td>
                <td className="max-w-[12rem] px-4 py-3.5 leading-6 text-muted-foreground">{a.insurance}</td>
                <td className="px-4 py-3.5 text-center">
                  <Button asChild size="sm" className="btn-shine h-9 bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-white">
                    <a href={a.officialUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">
                      Official site
                      <ArrowRight className="ml-1 size-3.5" aria-hidden />
                    </a>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─────────────────────── Growth calculator ─────────────────────── */

/** Monthly-compounded future value with end-of-month deposits. */
function futureValue(initial: number, monthly: number, apy: number, years: number): number {
  const r = apy / 100 / 12;
  const n = Math.round(years * 12);
  if (n === 0) return initial;
  if (r === 0) return initial + monthly * n;
  const growth = Math.pow(1 + r, n);
  return initial * growth + monthly * ((growth - 1) / r);
}

function money(n: number, currency: "$" | "£" | "€"): string {
  return `${currency}${Math.round(n).toLocaleString("en-US")}`;
}

const APY_PICKS = [
  { label: "Newtek · 4.60%", value: 4.6 },
  { label: "Forbright · 4.05%", value: 4.05 },
  { label: "SoFi · ≈4.10%", value: 4.1 },
  { label: "Marcus UK · ≈4.00%", value: 4.0 },
  { label: "Trade Republic · ≈2.00%", value: 2.0 },
  { label: "Big-bank checking · 0.10%", value: 0.1 },
];

export function SavingsGrowthCalculator() {
  const [initial, setInitial] = useState("5000");
  const [monthly, setMonthly] = useState("200");
  const [apy, setApy] = useState("4.05");
  const [years, setYears] = useState("5");

  const initialNum = Math.max(0, Number.parseFloat(initial.replace(/[^0-9.]/g, "")) || 0);
  const monthlyNum = Math.max(0, Number.parseFloat(monthly.replace(/[^0-9.]/g, "")) || 0);
  const apyNum = Math.min(15, Math.max(0, Number.parseFloat(apy.replace(/[^0-9.]/g, "")) || 0));
  const yearsNum = Math.min(30, Math.max(0.5, Number.parseFloat(years.replace(/[^0-9.]/g, "")) || 1));

  const final = futureValue(initialNum, monthlyNum, apyNum, yearsNum);
  const baseline = futureValue(initialNum, monthlyNum, 0.1, yearsNum);
  const deposited = initialNum + monthlyNum * Math.round(yearsNum * 12);
  const interest = final - deposited;
  const vsChecking = final - baseline;

  const field = (value: string, onChange: (v: string) => void, label: string, id: string, suffix?: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          inputMode="decimal"
          className="h-12 text-base"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <Card className="border-primary/30 shadow-md">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <Calculator className="size-5 text-primary" aria-hidden />
          What your savings grow to
        </CardTitle>
        <CardDescription className="text-[15px]">
          Type your deposit, monthly additions and a rate from the table — see the balance you finish with.
          Monthly compounding, no email needed.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-4">
          {field(initial, setInitial, "Starting deposit", "sav-initial", "$")}
          {field(monthly, setMonthly, "Added every month", "sav-monthly", "$")}
          {field(apy, setApy, "APY", "sav-apy", "%")}
          {field(years, setYears, "Years", "sav-years")}
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Quick APY picks">
          {APY_PICKS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setApy(String(p.value))}
              aria-pressed={apy === String(p.value)}
              className={`h-9 rounded-full border px-3.5 text-sm transition-colors ${
                apy === String(p.value)
                  ? "border-primary/60 bg-primary/10 font-semibold text-primary"
                  : "border-border bg-background text-muted-foreground hover:text-primary"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-primary/40 bg-primary/5 p-4 text-center sm:p-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Final balance</p>
            <p className="mt-1 text-3xl font-extrabold tabular-nums text-primary sm:text-4xl">
              {money(final, "$")}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">after {yearsNum} years at {apyNum}% APY</p>
          </div>
          <div className="rounded-2xl border p-4 text-center sm:p-5">
            <p className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
              <TrendingUp className="size-3.5" aria-hidden /> Interest earned
            </p>
            <p className="mt-1 text-3xl font-extrabold tabular-nums sm:text-4xl">{money(interest, "$")}</p>
            <p className="mt-1 text-xs text-muted-foreground">on {money(deposited, "$")} you put in</p>
          </div>
          <div className="rounded-2xl border p-4 text-center sm:p-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">vs big-bank 0.10%</p>
            <p className="mt-1 text-3xl font-extrabold tabular-nums sm:text-4xl">+{money(vsChecking, "$")}</p>
            <p className="mt-1 text-xs text-muted-foreground">the price of leaving it in checking</p>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Estimates for comparison: monthly compounding, deposits at end of month, no taxes or fees
          included. Rates change — use the live APY from the provider&apos;s page before deciding. Not
          financial advice.
        </p>
      </CardContent>
    </Card>
  );
}
