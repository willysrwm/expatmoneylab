"use client";

// FILE LOCATION: src/components/site/compare/credit-cards-tool.tsx — interactive
// part of /credit-cards: region-filtered, sortable comparison table + the
// "what does a card really cost" simulator. SoFi-style big numbers, our palette.

import { useMemo, useState } from "react";
import { ArrowRight, Calculator, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  CREDIT_CARDS,
  CREDIT_HISTORY_LABELS,
  DEBIT_CARDS,
  REGION_LABELS,
  formatFee,
  formatPct,
  type CreditCard,
  type Region,
} from "@/lib/data/compare";

type CardSort = "recommended" | "fee-asc" | "fx-asc" | "easiest";

const CARD_SORTS: { id: CardSort; label: string }[] = [
  { id: "recommended", label: "Recommended" },
  { id: "fee-asc", label: "Lowest annual fee" },
  { id: "fx-asc", label: "Lowest foreign fee" },
  { id: "easiest", label: "Easiest approval" },
];

const CREDIT_HISTORY_RANK: Record<string, number> = { none: 0, limited: 1, fair: 2, good: 3 };

const REGION_CHIP: Record<Region, string> = {
  us: "bg-[#FFB900]/15 text-[#8a6a00] dark:text-[#FFD45C]",
  uk: "bg-[#00AE78]/15 text-[#00573b] dark:text-[#7EE0B0]",
  eu: "bg-[#007A4C]/15 text-[#00452b] dark:text-[#9BE3C4]",
};

function sortCards(cards: CreditCard[], sort: CardSort): CreditCard[] {
  const copy = [...cards];
  switch (sort) {
    case "fee-asc":
      return copy.sort((a, b) => a.annualFee - b.annualFee || a.rank - b.rank);
    case "fx-asc":
      return copy.sort((a, b) => a.foreignFee - b.foreignFee || a.rank - b.rank);
    case "easiest":
      return copy.sort(
        (a, b) => CREDIT_HISTORY_RANK[a.creditHistory] - CREDIT_HISTORY_RANK[b.creditHistory] || a.rank - b.rank,
      );
    default:
      return copy.sort((a, b) => a.rank - b.rank);
  }
}

/** Region + sort control bar shared by both comparison pages. */
export function FilterBar({
  region,
  onRegion,
  sort,
  onSort,
  sorts,
}: {
  region: Region | "all";
  onRegion: (r: Region | "all") => void;
  sort: string;
  onSort: (s: string) => void;
  sorts: { id: string; label: string }[];
}) {
  const pill =
    "h-10 rounded-full px-4 text-sm font-semibold transition-colors hover:scale-[1.03]";
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by region">
        {(["all", "us", "uk", "eu"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => onRegion(r)}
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
      </div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sort the table">
        {sorts.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onSort(s.id)}
            aria-pressed={sort === s.id}
            className={`h-9 rounded-full border px-3.5 text-sm transition-colors ${
              sort === s.id
                ? "border-primary/60 bg-primary/10 font-semibold text-primary"
                : "border-border bg-background text-muted-foreground hover:text-primary"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function RegionChip({ region }: { region: Region }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${REGION_CHIP[region]}`}>
      {REGION_LABELS[region]}
    </span>
  );
}

export function CreditCardsTable() {
  const [region, setRegion] = useState<Region | "all">("all");
  const [sort, setSort] = useState<CardSort>("recommended");

  const rows = useMemo(() => {
    const filtered = region === "all" ? CREDIT_CARDS : CREDIT_CARDS.filter((c) => c.region === region);
    return sortCards(filtered, sort);
  }, [region, sort]);

  const debitRows = useMemo(
    () => (region === "all" ? DEBIT_CARDS : DEBIT_CARDS.filter((c) => c.region === region)),
    [region],
  );

  return (
    <div className="space-y-8">
      <FilterBar region={region} onRegion={setRegion} sort={sort} onSort={(s) => setSort(s as CardSort)} sorts={CARD_SORTS} />

      <div className="overflow-x-auto rounded-2xl border shadow-sm">
        <table className="w-full min-w-[760px] text-[15px]">
          <caption className="sr-only">Credit cards compared: annual fee, foreign fee, credit history needed</caption>
          <thead>
            <tr className="border-b bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-semibold">Card</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Annual fee</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Foreign fee</th>
              <th scope="col" className="px-4 py-3 font-semibold">Credit history</th>
              <th scope="col" className="px-4 py-3 font-semibold">Best for</th>
              <th scope="col" className="px-4 py-3 text-center font-semibold">Apply</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id} className="border-b transition-colors last:border-0 hover:bg-muted/40">
                <td className="px-4 py-3.5">
                  <p className="font-semibold leading-6">{c.name}</p>
                  <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                    <RegionChip region={c.region} />
                    {c.issuer}
                  </p>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <span className="font-bold tabular-nums">{formatFee(c.annualFee, c.currency)}</span>
                  {c.annualFeeNote && <p className="mt-0.5 max-w-[10rem] text-xs leading-4 text-muted-foreground">{c.annualFeeNote}</p>}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <span className={`font-bold tabular-nums ${c.foreignFee === 0 ? "text-primary" : "text-destructive"}`}>
                    {formatPct(c.foreignFee)}
                  </span>
                  {c.foreignFeeNote && <p className="mt-0.5 max-w-[11rem] text-xs leading-4 text-muted-foreground">{c.foreignFeeNote}</p>}
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={c.creditHistory === "none" ? "default" : "secondary"} className="text-xs">
                    {CREDIT_HISTORY_LABELS[c.creditHistory]}
                  </Badge>
                </td>
                <td className="max-w-[12rem] px-4 py-3.5 leading-6 text-muted-foreground">{c.bestFor}</td>
                <td className="px-4 py-3.5 text-center">
                  <Button asChild size="sm" className="btn-shine h-9 bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-white">
                    <a href={c.officialUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">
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

      {debitRows.length > 0 && (
        <div>
          <h3 className="text-xl font-bold tracking-tight">Debit cards that behave like credit cards abroad</h3>
          <p className="mt-1.5 text-[15px] leading-7 text-muted-foreground">
            Before your first real credit card arrives, these spend worldwide with little or no FX markup —
            listed apart, because they are not credit products.
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border shadow-sm">
            <table className="w-full min-w-[640px] text-[15px]">
              <thead>
                <tr className="border-b bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-semibold">Card</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Monthly fee</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Foreign fee</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Where it shines</th>
                  <th scope="col" className="px-4 py-3 text-center font-semibold">Apply</th>
                </tr>
              </thead>
              <tbody>
                {debitRows.map((d) => (
                  <tr key={d.id} className="border-b transition-colors last:border-0 hover:bg-muted/40">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold leading-6">{d.name}</p>
                      <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                        <RegionChip region={d.region} />
                        {d.provider}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold tabular-nums">
                      {formatFee(d.monthlyFee, d.currency)}
                      {d.monthlyFeeNote && (
                        <p className="mt-0.5 max-w-[10rem] text-xs font-normal leading-4 text-muted-foreground">{d.monthlyFeeNote}</p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className={`font-bold tabular-nums ${d.foreignFee === 0 ? "text-primary" : "text-destructive"}`}>
                        {formatPct(d.foreignFee)}
                      </span>
                      {d.foreignFeeNote && <p className="mt-0.5 max-w-[11rem] text-xs leading-4 text-muted-foreground">{d.foreignFeeNote}</p>}
                    </td>
                    <td className="max-w-[13rem] px-4 py-3.5 leading-6 text-muted-foreground">{d.whereStrong}</td>
                    <td className="px-4 py-3.5 text-center">
                      <Button asChild variant="outline" size="sm" className="h-9">
                        <a href={d.officialUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">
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
      )}
    </div>
  );
}

/* ─────────────────────────── Cost simulator ─────────────────────────────── */

function fmt(n: number, currency: "$" | "£" | "€"): string {
  return `${currency}${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

type Cost = { fee: number; fx: number; interest: number; total: number };

/** Representative FX rates used ONLY to compare two cards priced in different
 *  currencies (Card B's cost is converted into Card A's currency). Users can
 *  override the rate — real quotes always win. */
const CROSS_RATES: Record<"$" | "£" | "€", Record<"$" | "£" | "€", number>> = {
  // rows = from, cols = to. 1 unit of the row currency = that many of the column currency.
  "£": { $: 1.27, "£": 1, "€": 1.15 },
  "€": { $: 1.08, "£": 0.87, "€": 1 },
  $: { $: 1, "£": 0.79, "€": 0.93 },
};

export function CardCostSimulator() {
  const [cardAId, setCardAId] = useState("discover-it-secured");
  const [cardBId, setCardBId] = useState("barclaycard-forward");
  const [foreignSpend, setForeignSpend] = useState("3000");
  const [carriedBalance, setCarriedBalance] = useState("400");
  const [months, setMonths] = useState("6");

  const spend = Math.max(0, Number.parseFloat(foreignSpend.replace(/[^0-9.]/g, "")) || 0);
  const balance = Math.max(0, Number.parseFloat(carriedBalance.replace(/[^0-9.]/g, "")) || 0);
  const monthsNum = Math.min(12, Math.max(0, Number.parseFloat(months.replace(/[^0-9.]/g, "")) || 0));

  const compute = (card: CreditCard): Cost => {
    const fx = spend * (card.foreignFee / 100);
    const interest = card.aprRep > 0 ? (balance * (card.aprRep / 100) * monthsNum) / 12 : 0;
    return { fee: card.annualFee, fx, interest, total: card.annualFee + fx + interest };
  };

  const cardA = CREDIT_CARDS.find((c) => c.id === cardAId) ?? CREDIT_CARDS[0];
  const cardB = CREDIT_CARDS.find((c) => c.id === cardBId) ?? CREDIT_CARDS[1];
  const costA = compute(cardA);
  const costB = compute(cardB);
  const sameCurrency = cardA.currency === cardB.currency;
  const rateBtoA = CROSS_RATES[cardB.currency][cardA.currency];
  const costBInA = costB.total * rateBtoA;
  const diff = Math.abs(costA.total - costBInA);
  const aWins = costA.total <= costBInA;
  const cheaper = aWins ? cardA : cardB;
  const currency = cardA.currency;

  const cardSelect = (value: string, onChange: (v: string) => void, label: string, id: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="h-11">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {CREDIT_CARDS.map((c) => (
            <SelectItem key={c.id} value={c.id}>
              {c.name} · {REGION_LABELS[c.region]} · {formatFee(c.annualFee, c.currency)} fee
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  const numberInput = (value: string, onChange: (v: string) => void, label: string, id: string, hint: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        inputMode="decimal"
        className="h-11 text-base"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={`${id}-hint`}
      />
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">
        {hint}
      </p>
    </div>
  );

  const resultCard = (card: CreditCard, cost: Cost, winner: boolean) => (
    <div
      className={`rounded-2xl border-2 p-4 sm:p-5 ${
        winner ? "border-primary bg-primary/5 shadow-md shadow-primary/10" : "border-border bg-background"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="font-bold leading-6">{card.name}</p>
        {winner && (
          <Badge className="bg-primary text-primary-foreground">
            <Scale className="mr-1 size-3" aria-hidden /> Cheaper
          </Badge>
        )}
      </div>
      <p className="mt-3 text-xs uppercase tracking-wide text-muted-foreground">Estimated first-year cost</p>
      <p className={`mt-1 text-3xl font-extrabold tabular-nums sm:text-4xl ${winner ? "text-primary" : "text-foreground"}`}>
        {fmt(cost.total, card.currency)}
      </p>
      <ul className="mt-4 space-y-1.5 text-sm leading-6 text-muted-foreground">
        <li className="flex justify-between gap-2">
          <span>Annual fee</span>
          <span className="font-semibold tabular-nums text-foreground">{fmt(cost.fee, card.currency)}</span>
        </li>
        <li className="flex justify-between gap-2">
          <span>
            FX fee · {formatPct(card.foreignFee)} on {fmt(spend, card.currency)}
          </span>
          <span className="font-semibold tabular-nums text-foreground">{fmt(cost.fx, card.currency)}</span>
        </li>
        <li className="flex justify-between gap-2">
          <span>
            Interest · ≈{formatPct(card.aprRep)} APR on {fmt(balance, card.currency)} × {monthsNum} mo
          </span>
          <span className="font-semibold tabular-nums text-foreground">{fmt(cost.interest, card.currency)}</span>
        </li>
      </ul>
    </div>
  );

  return (
    <Card className="border-primary/30 shadow-md">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <Calculator className="size-5 text-primary" aria-hidden />
          Compare two cards on YOUR numbers
        </CardTitle>
        <CardDescription className="text-[15px]">
          Pick two cards, type what you spend abroad and how much balance you carry — see each card&apos;s
          real first-year cost. No email needed.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {cardSelect(cardAId, setCardAId, "Card A", "sim-card-a")}
          {cardSelect(cardBId, setCardBId, "Card B", "sim-card-b")}
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {numberInput(foreignSpend, setForeignSpend, "Foreign spend / year", "sim-spend", "Purchases in another currency")}
          {numberInput(carriedBalance, setCarriedBalance, "Balance you carry", "sim-balance", "Average amount not paid in full")}
          {numberInput(months, setMonths, "Months carrying it", "sim-months", "0 if you always pay in full")}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {resultCard(cardA, costA, aWins)}
          {resultCard(cardB, costB, !aWins)}
        </div>

        <div className="rounded-2xl bg-primary/10 p-4 text-center sm:p-5">
          <p className="text-sm text-muted-foreground">
            On your numbers, <strong className="text-foreground">{cheaper.name}</strong> is cheaper by
          </p>
          <p className="mt-1 text-3xl font-extrabold tabular-nums text-primary sm:text-4xl">
            {fmt(diff, currency)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">in the first year</p>
          {!sameCurrency && (
            <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-muted-foreground">
              Card B is priced in {cardB.currency === "$" ? "dollars" : cardB.currency === "£" ? "pounds" : "euros"} —
              converted at 1 {cardB.currency} = {rateBtoA.toFixed(2)} {cardA.currency} (representative rate,
              not a live quote). Pick two cards from the same region for a pure fee comparison.
            </p>
          )}
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Estimates for comparison, not quotes: FX fees apply to foreign-currency purchases (estimates use
          each card&apos;s published rate at our last check), interest uses representative APRs — your real
          rate depends on credit, and rewards are not included. Always confirm pricing on the official page
          before applying.
        </p>
      </CardContent>
    </Card>
  );
}
