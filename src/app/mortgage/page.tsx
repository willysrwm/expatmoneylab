// FILE LOCATION: src/app/mortgage/page.tsx — the dedicated, data-first
// comparison page for newcomer mortgage routes (explanations stay in the
// guide). Same double-page model as /loans: structural rules table + payment
// simulator — every figure from src/lib/data/compare.ts. This page carries
// no affiliate links: mortgage partners are not configured, so there is
// nothing to sell — only rules and math.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Coins, FileCheck2, KeyRound, Landmark } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/site/reveal";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/site-footer";
import { NewsletterSection } from "@/components/site/newsletter";
import { MortgagePaymentCalculator, MortgageTable } from "@/components/site/compare/mortgage-tool";
import {
  LAST_RATE_CHECK,
  MORTGAGE_ROUTES,
} from "@/lib/data/compare";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Expat Mortgages: Country Rules, Deposits & Payment Calculator (US, UK & EU)",
  description:
    "Can a newcomer get a mortgage? Every realistic route in the US, UK and eurozone with typical deposits, what underwriting actually reads and the honest wait — plus a payment calculator on your own numbers.",
  keywords: [
    "expat mortgage",
    "mortgage payment calculator",
    "can a non citizen get a mortgage in the us",
    "itin mortgage lenders",
    "uk mortgage for new arrivals",
    "foreign national mortgage europe",
  ],
  alternates: { canonical: "/mortgage" },
  openGraph: {
    title: "Expat Mortgages — Country Rules & Payment Calculator",
    description:
      "Realistic newcomer routes in the US, UK and eurozone: deposits, credit gates, honest waits — then price any quote with the payment calculator.",
    url: "/mortgage",
    siteName: SITE.name,
    type: "article",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — expat mortgages compared` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Expat Mortgages — Country Rules & Payment Calculator",
    description: "Every newcomer route, the real deposits, and a payment calculator on your own numbers.",
    images: ["/og-image.png"],
  },
};

const FAQS = [
  {
    q: "Can a non-citizen get a mortgage in the US?",
    a: "Yes — no law forbids it. Permanent residents apply like citizens; without an SSN, ITIN loan programs at some banks and credit unions lend with 20–30% down and a rate premium; foreign-national programs at specialist lenders work even without US residency, typically at 25–30% down.",
  },
  {
    q: "How long before a mainstream mortgage is realistic?",
    a: "Plan on 12–24 months: enough local credit history, provable local income and a down payment saved inside the country. The specialist routes (ITIN, foreign-national, UK expat) open earlier but cost more — run both numbers before choosing.",
  },
  {
    q: "What deposit do newcomers usually need?",
    a: "Between 10% and 40% depending on the route: FHA allows 3.5% with an SSN and 580+ score; ITIN and foreign-national programs run 20–30%; UK specialist routes 25–40%; Spain finances non-residents up to about 60–70% of the value.",
  },
  {
    q: "What does the payment calculator include?",
    a: "Principal and interest on the amount you borrow — the same amortization schedule your lender prints. Property tax, insurance and fees are excluded, because they vary too much by property and country to model honestly here.",
  },
];

const JSON_LD = {
  webpage: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/mortgage/#webpage`,
    name: "Expat Mortgages: Country Rules, Deposits & Payment Calculator (US, UK & EU)",
    description:
      "Filtered comparison of newcomer-reachable mortgage routes across the US, UK and eurozone: typical deposits, what underwriting reads, realistic waits — plus an interactive payment calculator.",
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "en",
  },
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Mortgage rules & calculator", item: `${SITE.url}/mortgage` },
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

const US_ROUTES = MORTGAGE_ROUTES.filter((r) => r.area === "us").length;
const MARKETS = new Set(MORTGAGE_ROUTES.map((r) => r.area)).size;

export default function MortgagePage() {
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
                <Landmark className="mr-1 size-3" aria-hidden />
                Comparison · Rules checked {LAST_RATE_CHECK}
              </Badge>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
                Mortgages for newcomers,{" "}
                <span className="text-primary">mapped rule by rule</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-8">
                No law in the US, UK or eurozone forbids a newcomer from buying — the gates are credit files,
                visas and deposits. Every realistic route, what underwriting actually reads, and a calculator
                that prices the quote you receive.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-xl">
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="eml-num text-2xl font-extrabold sm:text-3xl">{MORTGAGE_ROUTES.length}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">routes mapped</p>
                </div>
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="eml-num text-2xl font-extrabold text-primary sm:text-3xl">{MARKETS}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">markets covered</p>
                </div>
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="eml-num text-2xl font-extrabold text-primary sm:text-3xl">12–24</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">months to mainstream rates</p>
                </div>
              </div>
            </div>
            <div className="anim-fade-in mx-auto w-full max-w-md lg:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/guides/expat-mortgage.png"
                alt="An expat couple holding house keys in front of a modern home"
                className="aspect-[4/3] w-full rounded-3xl border object-cover shadow-lg"
                loading="eager"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 pb-16 pt-8">
          <Alert className="mb-10">
            <AlertDescription className="text-xs leading-relaxed text-muted-foreground">
              {FTC_DISCLOSURE} {NO_ADVICE_NOTICE} This page carries no affiliate links at all — mortgage
              rules and math only, so nothing here is being sold.
            </AlertDescription>
          </Alert>

          {/* ── The three gates — three big cards, SoFi-style ───────────────── */}
          <Reveal>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">The three gates every lender checks</h2>
            <p className="mt-2 max-w-2xl text-base leading-8 text-muted-foreground">
              Country by country, underwriting reads the same three things. The routes in the table below are
              simply different ways past them.
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <Card className="card-lift overflow-hidden pt-0">
                <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
                <CardContent className="pt-5">
                  <Coins className="size-6 text-primary" aria-hidden />
                  <h3 className="mt-2.5 text-lg font-bold leading-snug">Bigger deposit, earlier</h3>
                  <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                    Newcomer routes trade equity for file: 20–40% down opens doors that mainstream pricing
                    reaches only after a year or two of built history.
                  </p>
                </CardContent>
              </Card>
              <Card className="card-lift overflow-hidden pt-0">
                <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
                <CardContent className="pt-5">
                  <FileCheck2 className="size-6 text-primary" aria-hidden />
                  <h3 className="mt-2.5 text-lg font-bold leading-snug">A local file that says &ldquo;repays&rdquo;</h3>
                  <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                    US bureaus, UK agencies, Schufa, BKR — each country reads its own registry. Home-country
                    history supports a manual case; it never replaces the local file.
                  </p>
                </CardContent>
              </Card>
              <Card className="card-lift overflow-hidden pt-0">
                <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
                <CardContent className="pt-5">
                  <KeyRound className="size-6 text-primary" aria-hidden />
                  <h3 className="mt-2.5 text-lg font-bold leading-snug">Status that outlasts the loan</h3>
                  <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                    Visas must cover the mortgage&rsquo;s initial period; registrations (residence, city hall,
                    electoral roll) and stable local income do the rest.
                  </p>
                </CardContent>
              </Card>
            </div>
          </Reveal>

          {/* ── Full filtered table ─────────────────────────────────────────── */}
          <Reveal className="mt-16">
            <section id="routes" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                All {MORTGAGE_ROUTES.length} newcomer routes, market by market
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-8 text-muted-foreground">
                {US_ROUTES} US routes, UK high-street vs specialist, and four eurozone regimes. The deposit
                column is what buys the shortcut; the wait column is what buys the rate.
              </p>
              <div className="mt-6">
                <MortgageTable />
              </div>
            </section>
          </Reveal>

          {/* ── Interactive calculator ──────────────────────────────────────── */}
          <Reveal className="mt-16">
            <section id="calculator" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Price the home you&rsquo;re eyeing</h2>
              <p className="mt-2 max-w-2xl text-base leading-8 text-muted-foreground">
                A rate sheet means nothing until you see the monthly payment on{" "}
                <em>your</em> price, deposit and term. Move the sliders, or jump to a market&rsquo;s typical
                mid-band and adjust from there.
              </p>
              <div className="mt-6">
                <MortgagePaymentCalculator />
              </div>
            </section>
          </Reveal>

          {/* ── Guide cross-link (explanations live there, numbers live here) ─ */}
          <Reveal className="mt-16">
            <div className="rounded-2xl border bg-muted/40 p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Want the full walkthrough instead?</h2>
              <p className="mt-2 max-w-2xl text-base leading-8 text-muted-foreground">
                This page is deliberately numbers-first. For the sequencing — what to build in months 0–6,
                which registry to seed first, and how to run &ldquo;wait vs specialist loan&rdquo; honestly — read the
                guide, then come back and price your plan.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild variant="outline" className="h-11">
                  <Link href="/guides/expat-mortgage-us-uk-eu-new-arrivals">
                    Read the mortgage guide
                    <ArrowRight className="ml-1.5 size-4" aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <Link href="/loans">
                    Compare personal loans too
                    <ArrowRight className="ml-1.5 size-4" aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <Link href="/savings-accounts">
                    Start the deposit fund
                    <ArrowRight className="ml-1.5 size-4" aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* ── FAQ ─────────────────────────────────────────────────────────── */}
          <Reveal className="mt-16">
            <section id="faq">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Questions about buying as a newcomer</h2>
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
            Rules checked {LAST_RATE_CHECK} against public lender criteria; mortgage criteria change with
            policy and rate cycles — confirm on the lender&rsquo;s official page and, for visa-linked rules,
            your residence authority before committing. Nothing on this page is financial advice.
          </p>
        </div>
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
