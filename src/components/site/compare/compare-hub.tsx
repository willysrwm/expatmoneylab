"use client";

// FILE LOCATION: src/components/site/compare/compare-hub.tsx — the homepage
// "Compare" sommaire: four big product cards linking to the dedicated data-first
// comparison pages (/credit-cards, /savings-accounts, /loans and /mortgage).
// Stats read straight from the same data file, so the homepage can never
// disagree with the tables.

import Link from "next/link";
import { ArrowRight, Banknote, CreditCard, Landmark, PiggyBank } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CREDIT_CARDS, MORTGAGE_ROUTES, PERSONAL_LOANS, SAVINGS_ACCOUNTS } from "@/lib/data/compare";
import { Reveal } from "../reveal";

export function CompareHub() {
  const zeroFeeCards = CREDIT_CARDS.filter((c) => c.annualFee === 0).length;
  const topApy = Math.max(...SAVINGS_ACCOUNTS.map((a) => a.apy));
  const noCheckLoans = PERSONAL_LOANS.filter((l) => l.creditCheck === "none").length;
  const markets = new Set(MORTGAGE_ROUTES.map((r) => r.area)).size;

  const pages = [
    {
      href: "/credit-cards",
      icon: CreditCard,
      eyebrow: "Comparison tool",
      title: "Credit cards",
      description:
        "Every expat-friendly card we track in the US, UK and eurozone — sortable by annual fee, foreign fee and approval odds, with a first-year cost simulator.",
      stats: [
        { value: String(CREDIT_CARDS.length), label: "cards tracked" },
        { value: String(zeroFeeCards), label: "$0 annual fee" },
        { value: "0%", label: "FX options" },
      ],
      cta: "Compare credit cards",
    },
    {
      href: "/savings-accounts",
      icon: PiggyBank,
      eyebrow: "Comparison tool",
      title: "Savings accounts",
      description:
        "High-yield accounts across the US, UK and eurozone — sortable by APY and minimum deposit, with a growth calculator for your own balance.",
      stats: [
        { value: `${topApy.toFixed(2).replace(/\.?0+$/, "")}%`, label: "top listed APY" },
        { value: String(SAVINGS_ACCOUNTS.length), label: "accounts tracked" },
        { value: "$0", label: "minimums available" },
      ],
      cta: "Compare savings accounts",
    },
    {
      href: "/loans",
      icon: Banknote,
      eyebrow: "Comparison tool",
      title: "Personal loans",
      description:
        "Credit-builder routes that never check your file, thin-file lenders and safe emergency options — with the APR bands lenders actually quote, plus a loan-cost simulator.",
      stats: [
        { value: String(PERSONAL_LOANS.length), label: "routes tracked" },
        { value: String(noCheckLoans), label: "no credit check" },
        { value: "0", label: "score damage to compare" },
      ],
      cta: "Compare personal loans",
    },
    {
      href: "/mortgage",
      icon: Landmark,
      eyebrow: "Rules & calculator",
      title: "Mortgages",
      description:
        "Every newcomer-reachable route in the US, UK and eurozone — typical deposits, what underwriting reads, the honest wait — with a payment calculator on your own numbers.",
      stats: [
        { value: String(MORTGAGE_ROUTES.length), label: "routes mapped" },
        { value: String(markets), label: "markets covered" },
        { value: "12–24", label: "months to mainstream" },
      ],
      cta: "See mortgage rules",
    },
  ] as const;

  return (
    <section id="compare" className="scroll-mt-20 border-b bg-gradient-to-b from-background via-primary/5 to-background px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Compare</p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Numbers first, then decide
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-base leading-7 text-muted-foreground">
              Four interactive comparison pages: sortable tables, real figures with a checked date, and a
              tool that runs on your own numbers — no long reading required.
            </p>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {pages.map((page, i) => (
            <Reveal key={page.href} delay={i * 120}>
              <Link href={page.href} className="group block h-full">
                <Card className="card-lift relative h-full overflow-hidden pt-0">
                  <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
                  <CardHeader className="pb-2">
                    <CardDescription className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                      <span className="grid size-9 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/25 transition-transform duration-300 group-hover:scale-105">
                        <page.icon className="size-5 text-primary" aria-hidden />
                      </span>
                      {page.eyebrow}
                    </CardDescription>
                    <CardTitle className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">
                      {page.title}
                    </CardTitle>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground sm:text-[15px]">
                      {page.description}
                    </p>
                  </CardHeader>
                  <CardContent className="pb-5">
                    <div className="grid grid-cols-3 gap-2.5">
                      {page.stats.map((stat) => (
                        <div key={stat.label} className="rounded-xl bg-muted/60 p-2.5 text-center">
                          <p className="text-lg font-extrabold tabular-nums text-primary sm:text-xl">{stat.value}</p>
                          <p className="text-[11px] leading-4 text-muted-foreground">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      {page.cta}
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
