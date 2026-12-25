"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, AlertCircle, Calculator, CheckCircle2, Loader2, Lock, PiggyBank } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Reveal } from "./reveal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CORRIDORS, estimateFees, formatMoney, type CorridorId, type FeeResult } from "@/lib/fees";
import { wisePartnerForCurrency } from "@/lib/data/affiliates";
import { AffiliateButton } from "./affiliate-button";
import { useSubscribe } from "./use-subscribe";

export function CalculatorSection() {
  const [corridorId, setCorridorId] = useState<CorridorId>("usd-eur");
  const [amount, setAmount] = useState("5000");
  const [result, setResult] = useState<FeeResult | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const { subscribe, loading } = useSubscribe();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);

  // Wise Partnerize campaign follows the currency the visitor converts FROM:
  // EUR routes → wise-eur, GBP routes → wise-gbp, everything else → wise (USD).
  const selectedCorridor = CORRIDORS.find((c) => c.id === corridorId) ?? CORRIDORS[0];
  const wisePartnerId = selectedCorridor ? wisePartnerForCurrency(selectedCorridor.from).id : "wise";

  const numericAmount = useMemo(() => {
    const n = Number.parseFloat(amount.replace(/[^0-9.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [amount]);

  const calculate = () => {
    if (numericAmount <= 0) return;
    setResult(estimateFees(corridorId, numericAmount));
    setUnlocked(sessionStorage.getItem("emh-subscribed") === "1");
    // scroll to results
    setTimeout(() => document.getElementById("calc-result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    const result = await subscribe(email, "fee-calculator");
    if (result.ok) {
      sessionStorage.setItem("emh-subscribed", "1");
      setUnlocked(true);
    } else {
      setEmailError(result.error ?? "Please try again in a moment.");
    }
  };

  return (
    <section id="calculator" className="scroll-mt-20 bg-muted/40 px-4 py-14">
      <Reveal className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h2 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
            <Calculator className="size-6 text-primary" aria-hidden />
            Transfer Fee Calculator
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            See what an international transfer really costs through a traditional bank vs a
            transparent provider. Free headline result — detailed breakdown in the newsletter.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your transfer</CardTitle>
            <CardDescription>Estimates for illustration — always confirm with the live provider quote.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]">
            <div className="space-y-1.5">
              <Label htmlFor="calc-corridor">Route</Label>
              <Select value={corridorId} onValueChange={(v) => setCorridorId(v as CorridorId)}>
                <SelectTrigger id="calc-corridor" className="h-11" aria-label="Transfer route">
                  <SelectValue placeholder="Select a route" />
                </SelectTrigger>
                <SelectContent>
                  {CORRIDORS.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="calc-amount">Amount</Label>
              <Input
                id="calc-amount"
                inputMode="decimal"
                placeholder="5000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-11"
                onKeyDown={(e) => e.key === "Enter" && calculate()}
              />
            </div>
            <div className="flex items-end">
              <Button size="lg" className="h-11 w-full sm:w-auto" onClick={calculate}>
                Calculate
              </Button>
            </div>
          </CardContent>
        </Card>

        {result && (
          <div id="calc-result" className="mt-6 space-y-6 scroll-mt-20">
            {/* Headline result — always visible */}
            <Card className="border-primary/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  Sending {formatMoney(result.amount, result.corridor.from)} — {result.corridor.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border bg-background p-4 text-center">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Traditional bank</p>
                  <p className="mt-1 text-xl font-bold text-destructive sm:text-2xl">
                    ≈ {formatMoney(result.bank.total, result.corridor.from)}
                  </p>
                  <p className="text-xs text-muted-foreground">{result.bank.totalPct.toFixed(2)}% of the amount</p>
                </div>
                <div className="rounded-lg border border-primary/40 bg-background p-4 text-center">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Transparent provider</p>
                  <p className="mt-1 text-xl font-bold text-primary sm:text-2xl">
                    ≈ {formatMoney(result.wise.total, result.corridor.from)}
                  </p>
                  <p className="text-xs text-muted-foreground">{result.wise.totalPct.toFixed(2)}% of the amount</p>
                </div>
                <div className="rounded-lg bg-primary/10 p-4 text-center">
                  <p className="flex items-center justify-center gap-1 text-xs uppercase tracking-wide text-muted-foreground">
                    <PiggyBank className="size-3.5" aria-hidden /> You keep
                  </p>
                  <p className="mt-1 text-xl font-bold text-primary sm:text-2xl">
                    + {formatMoney(result.savings, result.corridor.from)}
                  </p>
                  <p className="text-xs text-muted-foreground">{Math.round(result.savingsPct)}% saved vs the bank</p>
                </div>
              </CardContent>
            </Card>

            {/* Detailed breakdown — gated by email (lead magnet) */}
            {unlocked ? (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <CheckCircle2 className="size-4 text-primary" aria-hidden />
                    Detailed breakdown (unlocked)
                  </CardTitle>
                  <CardDescription>
                    Where every dollar goes on a {formatMoney(result.amount, result.corridor.from)} transfer.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Cost layer</TableHead>
                        <TableHead className="text-right">Traditional bank</TableHead>
                        <TableHead className="text-right">Wise-style provider</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Fixed / wire fee</TableCell>
                        <TableCell className="text-right">{formatMoney(result.bank.wire, result.corridor.from)}</TableCell>
                        <TableCell className="text-right">{formatMoney(result.wise.fixed, result.corridor.from)}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Exchange-rate margin</TableCell>
                        <TableCell className="text-right">{formatMoney(result.bank.margin, result.corridor.from)}</TableCell>
                        <TableCell className="text-right">
                          {formatMoney(result.wise.variable, result.corridor.from)}{" "}
                          <span className="text-xs text-muted-foreground">(transparent fee)</span>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Correspondent bank fees</TableCell>
                        <TableCell className="text-right">{formatMoney(result.bank.intermediary, result.corridor.from)}</TableCell>
                        <TableCell className="text-right">{formatMoney(0, result.corridor.from)}</TableCell>
                      </TableRow>
                      <TableRow className="font-medium">
                        <TableCell>Total</TableCell>
                        <TableCell className="text-right">{formatMoney(result.bank.total, result.corridor.from)}</TableCell>
                        <TableCell className="text-right text-primary">{formatMoney(result.wise.total, result.corridor.from)}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/wise/globe-web.png"
                        alt="Wise — official illustration"
                        width={48}
                        height={48}
                        className="size-12 shrink-0"
                        aria-hidden
                      />
                      <p className="text-sm text-muted-foreground">
                        Get the exact, guaranteed quote for your corridor — it takes 30 seconds on Wise.
                      </p>
                    </div>
                    <AffiliateButton
                      partnerId={wisePartnerId}
                      label={`Check the live quote on Wise`}
                    />
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-dashed">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Lock className="size-4 text-primary" aria-hidden />
                    Unlock the full breakdown — free
                  </CardTitle>
                  <CardDescription>
                    Line-by-line costs (wire fee, hidden margin, correspondent fees) plus the Expat
                    Money Starter Kit. One email, no spam.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {emailError && (
                      <Alert variant="destructive" role="alert">
                        <AlertCircle className="size-4" aria-hidden />
                        <AlertDescription>{emailError}</AlertDescription>
                      </Alert>
                    )}
                    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row" aria-label="Unlock detailed breakdown">
                      <label htmlFor="calc-email" className="sr-only">
                        Email address
                      </label>
                      <Input
                        id="calc-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={emailError ? true : undefined}
                        className="h-11 flex-1"
                      />
                      <Button type="submit" disabled={loading} className="h-11">
                        {loading ? (
                          <Loader2 className="size-4 animate-spin" aria-hidden />
                        ) : (
                          <>
                            Unlock my breakdown
                            <ArrowRight className="ml-1 size-4" aria-hidden />
                          </>
                        )}
                      </Button>
                    </form>
                  </div>
                </CardContent>
              </Card>
            )}

            <Alert>
              <AlertDescription className="text-xs leading-relaxed text-muted-foreground">
                Estimates only, based on conservative corridor averages (bank: wire fee + 1.8–2% FX
                margin + possible correspondent fees; Wise-style provider: small fixed fee + ~0.4–0.5%
                variable fee, mid-market rate). Real pricing varies per provider, corridor and
                account type. Always confirm with the live calculator on the provider&apos;s website
                before sending money. Not financial advice.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </Reveal>
    </section>
  );
}
