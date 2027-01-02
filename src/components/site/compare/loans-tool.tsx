"use client";

// FILE LOCATION: src/components/site/compare/loans-tool.tsx — interactive part
// of /loans: region+kind-filtered comparison table plus the "what will this
// loan actually cost" amortization simulator. Same SoFi-style patterns as
// credit-cards-tool.tsx, tuned for loans: APR bands instead of fake precision.

import { useMemo, useState } from "react";
import { Calculator, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  CREDIT_CHECK_LABELS,
  LOAN_KIND_LABELS,
  PERSONAL_LOANS,
  REGION_LABELS,
  type CreditCheck,
  type LoanKind,
  type PersonalLoan,
  type Region,
} from "@/lib/data/compare";

const REGION_CHIP: Record<Region, string> = {
  us: "bg-[#FFB900]/15 text-[#8a6a00] dark:text-[#FFD45C]",
  uk: "bg-[#00AE78]/15 text-[#00573b] dark:text-[#7EE0B0]",
  eu: "bg-[#007A4C]/15 text-[#00452b] dark:text-[#9BE3C4]",
};

const CHECK_CHIP: Record<CreditCheck, string> = {
  none: "bg-primary/15 text-primary",
  soft: "bg-muted text-foreground/80",
  hard: "bg-destructive/10 text-destructive dark:text-destructive",
};

function regionChip(region: Region) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${REGION_CHIP[region]}`}>
      {REGION_LABELS[region]}
    </span>
  );
}

function checkChip(check: CreditCheck) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${CHECK_CHIP[check]}`}>
      {CREDIT_CHECK_LABELS[check]}
    </span>
  );
}

export function LoansTable() {
  const [region, setRegion] = useState<Region | "all">("all");
  const [kind, setKind] = useState<LoanKind | "all">("all");

  const rows = useMemo(
    () =>
      PERSONAL_LOANS.filter(
        (l) => (region === "all" || l.region === region) && (kind === "all" || l.kind === kind),
      ).sort((a, b) => a.rank - b.rank),
    [region, kind],
  );

  const pill =
    "h-9 rounded-full px-4 text-sm font-semibold transition-colors hover:scale-[1.03]";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter loans">
        {(["all", "us", "uk", "eu"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegion(r)}
            aria-pressed={region === r}
            className={`${pill} ${
              region === r
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                : "border border-border bg-background text-foreground hover:border-primary/50 hover:text-primary"
            }`}
          >
            {r === "all" ? "All regions" : REGION_LABELS[r]}
          </button>
        ))}
        <span className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden />
        {(["all", "credit-builder", "personal"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={`${pill} ${
              kind === k
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                : "border border-border bg-background text-foreground hover:border-primary/50 hover:text-primary"
            }`}
          >
            {k === "all" ? "All types" : LOAN_KIND_LABELS[k]}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border md:overflow-x-visible">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b bg-muted/50 text-left">
              <th className="px-4 py-3.5 font-semibold">Lender · product</th>
              <th className="px-4 py-3.5 font-semibold">Type</th>
              <th className="px-4 py-3.5 font-semibold">Credit check</th>
              <th className="px-4 py-3.5 font-semibold">Headline APR band</th>
              <th className="px-4 py-3.5 font-semibold">Amounts</th>
              <th className="px-4 py-3.5 font-semibold">Funding</th>
              <th className="px-4 py-3.5 text-right font-semibold">Apply</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((loan) => (
              <tr key={loan.id} className="border-b align-top last:border-0">
                <td className="px-4 py-4">
                  <p className="font-semibold">{loan.provider}</p>
                  <p className="text-[13px] text-muted-foreground">{loan.name}</p>
                  <p className="mt-1.5 max-w-[260px] text-[13px] leading-5 text-muted-foreground">{loan.bestFor}</p>
                </td>
                <td className="px-4 py-4">
                  <span className="block">{LOAN_KIND_LABELS[loan.kind]}</span>
                  <span className="mt-1.5 block">{regionChip(loan.region)}</span>
                </td>
                <td className="px-4 py-4">{checkChip(loan.creditCheck)}</td>
                <td className="px-4 py-4">
                  <span className="eml-num font-bold">{loan.aprBand}</span>
                  <span className="mt-1.5 block max-w-[220px] text-[12px] leading-5 text-muted-foreground">
                    {loan.terms}
                  </span>
                </td>
                <td className="px-4 py-4 text-[13px] leading-5">{loan.amounts}</td>
                <td className="px-4 py-4 text-[13px] leading-5">{loan.timeToFunds}</td>
                <td className="px-4 py-4 text-right">
                  {loan.officialUrl ? (
                    <a
                      href={loan.officialUrl}
                      target="_blank"
                      rel="sponsored nofollow noopener noreferrer"
                      className="inline-flex h-9 items-center rounded-full bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Official site
                    </a>
                  ) : (
                    <span className="text-[12px] italic text-muted-foreground">Via your local bank</span>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  No products in this combination — clear a filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        APR bands are headline ranges at our last check, not personalized offers — your rate depends on
        credit profile, income and term. The lender&apos;s official page always wins if figures differ.
        Tap a lender to read the fine print before applying.
      </p>
    </div>
  );
}

/** Standard amortization: identical math to any bank's repayment schedule. */
export function monthlyPayment(amount: number, aprPct: number, months: number): number {
  const r = aprPct / 100 / 12;
  if (months <= 0) return 0;
  if (r === 0) return amount / months;
  return (amount * r) / (1 - Math.pow(1 + r, -months));
}

export function LoanCostSimulator() {
  const [amount, setAmount] = useState(10000);
  const [apr, setApr] = useState(14);
  const [months, setMonths] = useState(36);

  const payment = useMemo(() => monthlyPayment(amount, apr, months), [amount, apr, months]);
  const totalPaid = payment * months;
  const totalInterest = totalPaid - amount;
  const currency = "$";

  const fmt = (v: number) =>
    `${currency}${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

  return (
    <Card className="overflow-hidden pt-0">
      <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
      <CardContent className="grid gap-8 pt-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="loan-amount" className="text-sm font-semibold">
              How much do you want to borrow?
            </Label>
            <Input
              id="loan-amount"
              type="number"
              min={500}
              max={50000}
              step={500}
              value={amount}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (!Number.isNaN(v)) setAmount(Math.min(50000, Math.max(500, v)));
              }}
              className="h-12 text-lg"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="loan-apr" className="flex justify-between text-sm font-semibold">
              <span>APR the lender offers you</span>
              <span className="eml-num text-primary">{apr.toFixed(1)}%</span>
            </Label>
            <Slider
              id="loan-apr"
              min={3}
              max={36}
              step={0.5}
              value={[apr]}
              onValueChange={(v) => setApr(v[0])}
            />
            <p className="text-xs text-muted-foreground">3% (best credit) → 36% (fair credit). Newcomers usually land mid-band.</p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="loan-term" className="text-sm font-semibold">
              Repayment window
            </Label>
            <Select value={String(months)} onValueChange={(v) => setMonths(Number(v))}>
              <SelectTrigger id="loan-term" className="h-12 text-lg">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[12, 24, 36, 48, 60, 84].map((m) => (
                  <SelectItem key={m} value={String(m)}>
                    {m} months ({(m / 12).toString().replace(".0", "")} yr)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-2xl bg-muted/60 p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Your monthly payment</p>
          <p className="eml-num mt-1 text-4xl font-extrabold text-primary sm:text-5xl">{fmt(payment)}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-background p-4 text-center shadow-sm">
              <p className="eml-num text-2xl font-extrabold">{fmt(totalInterest)}</p>
              <p className="mt-0.5 text-xs leading-4 text-muted-foreground">total interest</p>
            </div>
            <div className="rounded-xl bg-background p-4 text-center shadow-sm">
              <p className="eml-num text-2xl font-extrabold">{fmt(totalPaid)}</p>
              <p className="mt-0.5 text-xs leading-4 text-muted-foreground">total repaid</p>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
            <Calculator className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            Standard amortization — the same schedule your lender prints. Watch the total interest, not just
            the monthly payment: stretching the term lowers the month but raises the cost.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
