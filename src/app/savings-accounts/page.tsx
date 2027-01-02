// FILE LOCATION: src/app/savings-accounts/page.tsx — the dedicated, data-first
// comparison page for savings accounts: sortable rate table + compound growth
// calculator. All figures come from src/lib/data/compare.ts (one source of truth).
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Landmark, PiggyBank, TrendingUp } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/site/reveal";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/site-footer";
import { NewsletterSection } from "@/components/site/newsletter";
import { SavingsGrowthCalculator, SavingsTable } from "@/components/site/compare/savings-tool";
import { LAST_RATE_CHECK, SAVINGS_ACCOUNTS } from "@/lib/data/compare";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Savings Accounts for Expats (US, UK & EU) — Rates Compared",
  description:
    "High-yield savings accounts for expats in one sortable table: APY, minimum deposit, access speed and deposit protection — plus a calculator that shows what your balance actually grows to.",
  keywords: ["high yield savings expats", "savings account comparison", "best APY for expats", "expat savings US UK EU", "deposit protection"],
  alternates: { canonical: "/savings-accounts" },
  openGraph: {
    title: "Savings Accounts for Expats — Rates Compared",
    description:
      "Sortable rate table: APY, minimums, access, deposit protection. Project your balance with the growth calculator.",
    url: "/savings-accounts",
    siteName: SITE.name,
    type: "article",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — savings accounts compared` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Savings Accounts for Expats — Rates Compared",
    description: "Sortable rates + a growth calculator you control.",
    images: ["/og-image.png"],
  },
};

const FAQS = [
  {
    q: "Is my money protected?",
    a: "In the US, FDIC insurance covers up to $250,000 per depositor per bank. In the UK, FSCS covers up to £85,000. Across the EU, the statutory scheme covers €100,000 per person per bank. Fintechs may hold your money at partner banks instead of on their own licence — check the Protection column before parking a large balance.",
  },
  {
    q: "Why are US rates so much higher than euro rates?",
    a: "Rates track the central bank. The Federal Reserve has kept policy rates well above the European Central Bank's, so dollar cash earns roughly twice what euro cash does. Money follows the policy rate — if you hold dollars, earn US rates; euro cash earns euro rates.",
  },
  {
    q: "What is a promotional rate?",
    a: "A higher introductory APY that drops after a few months to attract new deposits. Judge an account by its standard rate and your balance, not the banner number. Our table flags promotional figures in the APY notes so you can see what you are really signing up for.",
  },
  {
    q: "Do I pay tax on the interest?",
    a: "In almost every case, yes — where you are tax resident. US banks may withhold up to 30% on interest paid to non-US residents unless your country has a treaty and you file a W-8BEN. The calculator shows gross growth; subtract your local tax to see the net result.",
  },
];

const JSON_LD = {
  webpage: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/savings-accounts/#webpage`,
    name: "Savings Accounts for Expats (US, UK & EU) — Rates Compared",
    description:
      "Sortable comparison of expat-friendly savings accounts: APY, minimum deposit, access and deposit protection, plus a compound growth calculator.",
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "en",
  },
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE.url}/savings-accounts` },
    ],
  },
  faq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
};

const PICKS = SAVINGS_ACCOUNTS.filter((a) => a.rank <= 3);
const topApy = Math.max(...SAVINGS_ACCOUNTS.map((a) => a.apy));
const zeroMinCount = SAVINGS_ACCOUNTS.filter((a) => a.minDeposit === 0).length;

export default function SavingsAccountsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD.webpage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD.breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD.faq) }} />
      <SiteHeader />

      <main className="flex-1">
        {/* ── Hero — SoFi-style: bold headline, big stat chips, photo right ── */}
        <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/10 via-primary/5 to-background px-4 pb-10 pt-8">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(45%_60%_at_12%_0%,rgba(0,174,120,0.14),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(40%_55%_at_88%_18%,rgba(255,185,0,0.10),transparent_60%)]" />
          </div>
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Button asChild variant="ghost" size="sm" className="-ml-2 mb-4 text-muted-foreground">
                <Link href="/">
                  <ArrowLeft className="mr-1 size-4" aria-hidden />
                  Back to home
                </Link>
              </Button>
              <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary">
                <TrendingUp className="mr-1 size-3" aria-hidden />
                Comparison · Rates checked {LAST_RATE_CHECK}
              </Badge>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
                Savings accounts for expats,{" "}
                <span className="text-primary">compared on the rate</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-8">
                Every account we track in the US, UK and eurozone — ordered by the figure that matters.
                Sort the table, project your balance in the calculator, then open the account on the
                official page.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-xl">
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="text-2xl font-extrabold tabular-nums text-primary sm:text-3xl">{topApy.toFixed(2).replace(/\.?0+$/, "")}%</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">top listed APY</p>
                </div>
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="text-2xl font-extrabold tabular-nums sm:text-3xl">{SAVINGS_ACCOUNTS.length}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">accounts tracked</p>
                </div>
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="text-2xl font-extrabold tabular-nums text-primary sm:text-3xl">{zeroMinCount}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">with $0 minimum</p>
                </div>
              </div>
            </div>
            <div className="anim-fade-in mx-auto w-full max-w-md lg:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-6.jpg"
                alt="Illustration of a beginner investor growing savings with a piggy bank and rising chart"
                className="aspect-[4/3] w-full rounded-3xl border object-cover shadow-lg"
                loading="eager"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 pb-16 pt-8">
          <Alert className="mb-10">
            <AlertDescription className="text-xs leading-relaxed text-muted-foreground">
              {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
            </AlertDescription>
          </Alert>

          {/* ── Top picks ───────────────────────────────────────────────────── */}
          <Reveal>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Where most expats park their cash</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
              Three picks from the current rate table. Everything else is below — sorted your way.
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {PICKS.map((account) => (
                <Card key={account.id} className="card-lift overflow-hidden pt-0">
                  <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
                  <CardContent className="pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{account.bestFor}</p>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug">{account.provider}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{account.name}</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-muted/60 p-3 text-center">
                        <p className="text-2xl font-extrabold tabular-nums text-primary">
                          {account.apy.toFixed(2).replace(/\.?0+$/, "")}%
                        </p>
                        <p className="text-[11px] leading-4 text-muted-foreground">APY</p>
                      </div>
                      <div className="rounded-xl bg-muted/60 p-3 text-center">
                        <p className="text-2xl font-extrabold tabular-nums">{account.currency}0</p>
                        <p className="text-[11px] leading-4 text-muted-foreground">minimum</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{account.apyNote}</p>
                    <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{account.insurance}</p>
                    <Button asChild className="btn-shine mt-4 h-11 w-full bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-white">
                      <a href={account.officialUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">
                        See account on official site
                        <ArrowRight className="ml-1.5 size-4" aria-hidden />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>

          {/* ── Full sortable table ─────────────────────────────────────────── */}
          <Reveal className="mt-14">
            <section id="all-accounts" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                All {SAVINGS_ACCOUNTS.length} accounts, sorted your way
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
                Pick a region, order by APY or minimum, and check the Protection column before large
                balances. Headline rates at our last check ({LAST_RATE_CHECK}) — the official page always
                wins if they differ.
              </p>
              <div className="mt-6">
                <SavingsTable />
              </div>
            </section>
          </Reveal>

          {/* ── Interactive growth calculator ───────────────────────────────── */}
          <Reveal className="mt-14">
            <section id="calculator" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Project your own balance</h2>
              <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
                A 4% rate on $10,000 is roughly $400 a year — numbers make it real. Type your deposit and
                monthly additions, pick a rate from the table, and see what you finish with.
              </p>
              <div className="mt-6">
                <SavingsGrowthCalculator />
              </div>
            </section>
          </Reveal>

          {/* ── Ranked for one need ─────────────────────────────────────────── */}
          <Reveal className="mt-14">
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Ranked for one need</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <Card className="card-lift border-primary/25 bg-primary/5">
                  <CardContent className="pt-5">
                    <TrendingUp className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">Chase the top dollar rate</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      Newtek (4.60%) and Axos ONE (up to 4.21% with payroll) lead our current US table —
                      both FDIC-insured with $0 minimum.
                    </p>
                  </CardContent>
                </Card>
                <Card className="card-lift border-primary/25 bg-primary/5">
                  <CardContent className="pt-5">
                    <Landmark className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">No conditions, big-bank safety</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      Forbright Growth Savings (4.05%) and Marcus (≈3.90%) pay a standard rate with no
                      direct-deposit hoops — simple accounts to park six months of expenses.
                    </p>
                  </CardContent>
                </Card>
                <Card className="card-lift border-primary/25 bg-primary/5">
                  <CardContent className="pt-5">
                    <PiggyBank className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">Squeeze more from euro cash</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      The ECB policy rate caps euro yields — Trade Republic pays ≈2.00% and Raisin
                      partner banks reach ≈3.0% for fixed terms. Anything above that: read the small print.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </Reveal>

          {/* ── Guide cross-link (explanations live there, numbers live here) ─ */}
          <Reveal className="mt-14">
            <div className="rounded-2xl border bg-muted/40 p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Want the full walkthrough instead?</h2>
              <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
                This page stays numbers-first on purpose. For the surrounding system — emergency fund
                sizing, which currency to save in, tax residency traps — read your country&apos;s Money
                Stack, then come back and pick from the table.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild variant="outline" className="h-11">
                  <Link href="/money-stack">
                    Browse Money Stacks
                    <ArrowRight className="ml-1.5 size-4" aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <Link href="/guides/deposit-insurance-expats-fdic-fscs-eu">
                    Is your money actually insured?
                    <ArrowRight className="ml-1.5 size-4" aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <Link href="/credit-cards">
                    Compare credit cards too
                    <ArrowRight className="ml-1.5 size-4" aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* ── FAQ ─────────────────────────────────────────────────────────── */}
          <Reveal className="mt-14">
            <section id="faq">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Questions about savings accounts</h2>
              <Accordion type="single" collapsible className="mt-4">
                {FAQS.map((item, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left text-base font-medium sm:text-[17px]">{item.q}</AccordionTrigger>
                    <AccordionContent className="text-[15px] leading-7 text-foreground/90 sm:text-base">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </Reveal>

          <p className="mt-10 text-xs leading-relaxed text-muted-foreground">
            We track {SAVINGS_ACCOUNTS.length} savings accounts across the US, UK and eurozone. Rates checked{" "}
            {LAST_RATE_CHECK}; providers change them frequently — confirm the live APY on the official page
            before opening anything.
          </p>
        </div>
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
