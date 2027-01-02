// FILE LOCATION: src/app/loans/page.tsx — the dedicated, data-first comparison
// page for personal loans & credit-builder products (explanations stay in the
// guides). Same double-page model as /credit-cards: big numbers, sortable
// table, simulator — every figure from src/lib/data/compare.ts.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Banknote, Building2, PiggyBank } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/site/reveal";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/site-footer";
import { NewsletterSection } from "@/components/site/newsletter";
import { LoanCostSimulator, LoansTable } from "@/components/site/compare/loans-tool";
import {
  LAST_RATE_CHECK,
  LOAN_KIND_LABELS,
  PERSONAL_LOANS,
} from "@/lib/data/compare";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Personal Loans for Newcomers (US, UK & EU) — APR Bands Compared",
  description:
    "Every lender we track for borrowers with thin or no credit history in one filtered table: credit-check type, headline APR band, amounts, funding speed — plus a loan-cost simulator on your own numbers.",
  keywords: [
    "personal loan no credit history",
    "credit builder loan",
    "loans for expats",
    "personal loans for newcomers",
    "payday alternative loan",
  ],
  alternates: { canonical: "/loans" },
  openGraph: {
    title: "Personal Loans for Newcomers — APR Bands Compared",
    description:
      "No-credit-check routes, thin-file lenders and safe emergency options. Run the loan simulator on your own numbers.",
    url: "/loans",
    siteName: SITE.name,
    type: "article",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — loans compared` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Loans for Newcomers — APR Bands Compared",
    description: "Credit-builder routes, thin-file lenders, real cost simulator.",
    images: ["/og-image.png"],
  },
};

const FAQS = [
  {
    q: "Can I get a personal loan with no credit history?",
    a: "Not from a mainstream lender — but three routes exist. First, a credit-builder loan (Self in the US, Loqbox in the UK): no credit check, small monthly payments, every payment reported to the bureaus. Second, thin-file lenders like Upstart, whose underwriting weighs education and employment alongside the score. Third, a US federal credit union's Payday Alternative Loan, capped at 18% APR, for small emergency amounts.",
  },
  {
    q: "What does the credit check actually mean for my application?",
    a: "No check: anyone can open it, and it builds your file (credit-builder products). Soft check: you can see a real quote without harming your score — always do this first. Hard check: the application itself temporarily dents your score, and multiple hard marks in a short window look risky. Space hard applications 3–6 months apart.",
  },
  {
    q: "Why compare APR bands instead of exact rates?",
    a: "Because lenders price to your profile — one borrower at 9%, another at 30%, same product. A single advertised 'representative APR' often applies to just half of approved borrowers. We publish the full band at our last check so you can see the honest range, then the simulator prices your actual numbers.",
  },
  {
    q: "How much does a $10,000 loan over 3 years really cost?",
    a: "At 14% APR: about $342 a month and roughly $2,300 in total interest. At 36% APR — the top of the fair-credit band — the same loan costs about $458 a month and $6,500 in interest. The rate, not the amount borrowed, is what makes borrowing expensive. Run the simulator above with your real offer.",
  },
];

const JSON_LD = {
  webpage: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/loans/#webpage`,
    name: "Personal Loans for Newcomers (US, UK & EU) — APR Bands Compared",
    description:
      "Filtered comparison of newcomer-friendly personal loans and credit-builder products: credit-check type, headline APR band, amounts, funding speed, plus an interactive loan-cost simulator.",
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "en",
  },
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Compare loans", item: `${SITE.url}/loans` },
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

const PICKS = PERSONAL_LOANS.filter((l) => l.rank <= 3);

export default function LoansPage() {
  const noCheckCount = PERSONAL_LOANS.filter((l) => l.creditCheck === "none").length;
  const softCount = PERSONAL_LOANS.filter((l) => l.creditCheck === "soft").length;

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
                <Banknote className="mr-1 size-3" aria-hidden />
                Comparison · Rates checked {LAST_RATE_CHECK}
              </Badge>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
                Loans for newcomers,{" "}
                <span className="text-primary">compared on the honest numbers</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-8">
                Credit-builder routes that never check your file, thin-file lenders that look beyond the
                score, and the safe emergency option — with the APR bands lenders actually quote.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-xl">
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="eml-num text-2xl font-extrabold sm:text-3xl">{PERSONAL_LOANS.length}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">products tracked</p>
                </div>
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="eml-num text-2xl font-extrabold text-primary sm:text-3xl">{noCheckCount}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">no credit check</p>
                </div>
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="eml-num text-2xl font-extrabold text-primary sm:text-3xl">{softCount}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">soft-pull quotes</p>
                </div>
              </div>
            </div>
            <div className="anim-fade-in mx-auto w-full max-w-md lg:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/loans-hero.png"
                alt="Illustration of a newcomer reviewing a personal loan offer with APR symbols and a calculator"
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

          {/* ── Top picks — three big cards, SoFi-style ─────────────────────── */}
          <Reveal>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Where most newcomers start</h2>
            <p className="mt-2 max-w-2xl text-base leading-8 text-muted-foreground">
              Three routes, three situations. Everything else is in the table below — filtered your way.
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {PICKS.map((loan) => (
                <Card key={loan.id} className="card-lift overflow-hidden pt-0">
                  <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
                  <CardContent className="pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{loan.bestFor}</p>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug">{loan.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{loan.provider}</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-muted/60 p-3 text-center">
                        <p className="eml-num text-base font-extrabold leading-6">{loan.aprBand}</p>
                        <p className="text-[11px] leading-4 text-muted-foreground">headline APR band</p>
                      </div>
                      <div className="rounded-xl bg-muted/60 p-3 text-center">
                        <p className="eml-num text-base font-extrabold leading-6">{loan.timeToFunds}</p>
                        <p className="text-[11px] leading-4 text-muted-foreground">funding speed</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{loan.notes}</p>
                    {loan.officialUrl && (
                      <Button asChild className="btn-shine mt-4 h-11 w-full bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-white">
                        <a href={loan.officialUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">
                          See {LOAN_KIND_LABELS[loan.kind].toLowerCase()} on official site
                          <ArrowRight className="ml-1.5 size-4" aria-hidden />
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>

          {/* ── Full filtered table ─────────────────────────────────────────── */}
          <Reveal className="mt-16">
            <section id="all-loans" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                All {PERSONAL_LOANS.length} loan routes, filtered your way
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-8 text-muted-foreground">
                Pick a region and a product type, order matters less here than the credit-check column —
                it tells you whether applying costs your score anything.
              </p>
              <div className="mt-6">
                <LoansTable />
              </div>
            </section>
          </Reveal>

          {/* ── Interactive simulator ───────────────────────────────────────── */}
          <Reveal className="mt-16">
            <section id="simulator" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Price your real offer</h2>
              <p className="mt-2 max-w-2xl text-base leading-8 text-muted-foreground">
                A quoted APR means nothing until you see the monthly payment and the total interest on{" "}
                <em>your</em> amount and term. Type in the offer you received and see what it really costs.
              </p>
              <div className="mt-6">
                <LoanCostSimulator />
              </div>
            </section>
          </Reveal>

          {/* ── Ranked for one need ─────────────────────────────────────────── */}
          <Reveal className="mt-16">
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Ranked for one need</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <Card className="card-lift border-primary/25 bg-primary/5">
                  <CardContent className="pt-5">
                    <PiggyBank className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">Build the file first — no debt</h3>
                    <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                      Self (US) or Loqbox (UK): small monthly payments reported to every bureau, your money
                      returned at the end. Six months of this beats any loan hunt today.
                    </p>
                  </CardContent>
                </Card>
                <Card className="card-lift border-primary/25 bg-primary/5">
                  <CardContent className="pt-5">
                    <Banknote className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">Emergency cash, safely</h3>
                    <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                      A federal credit union PAL caps at 18% APR — the regulated escape from payday lenders
                      charging 300%+. UK: consider a credit-union loan before any high-cost credit.
                    </p>
                  </CardContent>
                </Card>
                <Card className="card-lift border-primary/25 bg-primary/5">
                  <CardContent className="pt-5">
                    <Building2 className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">The eurozone is different</h3>
                    <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                      No US-style score: banks read registered residence, local payslips (3–6 months) and
                      national credit registries. Rates are often lower — patience pays.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </Reveal>

          {/* ── Guide cross-link (explanations live there, numbers live here) ─ */}
          <Reveal className="mt-16">
            <div className="rounded-2xl border bg-muted/40 p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Want the full walkthrough instead?</h2>
              <p className="mt-2 max-w-2xl text-base leading-8 text-muted-foreground">
                This page is deliberately numbers-first. For the step-by-step reasoning — what to do in your
                first six months, why your first refusal is normal, and how to get a &ldquo;yes&rdquo; — read the
                guide, then come back and pick from the table.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild variant="outline" className="h-11">
                  <Link href="/guides/personal-loans-newcomer-us-uk">
                    Read the loans guide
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
          <Reveal className="mt-16">
            <section id="faq">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Questions about borrowing as a newcomer</h2>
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
            Lender names and trademarks belong to their owners. We track {PERSONAL_LOANS.length} loan routes
            across the US, UK and eurozone. APR bands checked {LAST_RATE_CHECK}; lenders reprice constantly —
            confirm on the official page before applying, and never borrow more than the repayment fits your budget.
          </p>
        </div>
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
