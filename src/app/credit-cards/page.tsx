// FILE LOCATION: src/app/credit-cards/page.tsx — the dedicated, data-first
// comparison page for credit cards (the explanations stay in the guides).
// Inspired by sortable comparison tables + SoFi-style big numbers: every figure
// comes from src/lib/data/compare.ts so tables, filters and the simulator agree.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeDollarSign, CreditCard, Globe2, ShieldCheck } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/site/reveal";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/site-footer";
import { NewsletterSection } from "@/components/site/newsletter";
import { CardCostSimulator, CreditCardsTable } from "@/components/site/compare/credit-cards-tool";
import {
  CREDIT_CARDS,
  DEBIT_CARDS,
  LAST_RATE_CHECK,
  formatFee,
  formatPct,
} from "@/lib/data/compare";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Credit Cards for Expats (US, UK & EU) — Fees Compared",
  description:
    "All the expat-friendly credit cards we track in one sortable table: annual fee, foreign transaction fee, credit history needed — plus a simulator that computes each card's real first-year cost on your own numbers.",
  keywords: ["credit cards for expats", "no foreign transaction fee card", "credit builder card US", "UK credit builder", "expat credit card comparison"],
  alternates: { canonical: "/credit-cards" },
  openGraph: {
    title: "Credit Cards for Expats — Fees Compared",
    description:
      "Sortable comparison: annual fee, foreign fee, approval odds. Run the simulator on your own numbers.",
    url: "/credit-cards",
    siteName: SITE.name,
    type: "article",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — credit cards compared` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Credit Cards for Expats — Fees Compared",
    description: "Sortable comparison + a first-year cost simulator you control.",
    images: ["/og-image.png"],
  },
};

const FAQS = [
  {
    q: "Can I get a credit card with no credit history?",
    a: "Yes — three realistic routes. In the US: a secured card (Discover it® Secured, refundable deposit from $200) or Chime Credit Builder, which needs no credit check at all. In the UK: credit-builder cards like Barclaycard Forward or Capital One Classic. In the eurozone: a bunq Credit Card or ICS Visa World Card attached to your bank relationship works while you build a local file.",
  },
  {
    q: "Which fee actually costs expats the most?",
    a: "The foreign transaction fee — it applies to every foreign-currency purchase, all year. On $5,000 of travel and online spending, a 2.99% fee is about $149; a 0% card keeps all of it. That is why our table sorts by foreign fee, not just by annual fee.",
  },
  {
    q: "Are 0% FX cards really free?",
    a: "The foreign fee is free, but check the rest of the row: some cards charge an annual fee, ATM withdrawal fees, a weekend currency markup (Revolut) or a conversion spread (Wise from ≈0.4%). Use the simulator below — it adds annual fee, FX cost and interest into one first-year figure.",
  },
  {
    q: "Should I close my first card once I'm established?",
    a: "Usually not. Your oldest card anchors your average account age, which supports your score. Keep it open with one small subscription, pay in full every month, and keep utilization under about 30% of the limit. Closing old cards can shorten your history and drop your score.",
  },
];

const JSON_LD = {
  webpage: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/credit-cards/#webpage`,
    name: "Credit Cards for Expats (US, UK & EU) — Fees Compared",
    description:
      "Sortable comparison of expat-friendly credit cards: annual fee, foreign transaction fee, credit history needed, plus an interactive first-year cost simulator.",
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "en",
  },
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE.url}/credit-cards` },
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

const PICKS = CREDIT_CARDS.filter((c) => c.rank <= 3);

export default function CreditCardsPage() {
  const zeroFeeCount = CREDIT_CARDS.filter((c) => c.annualFee === 0).length;
  const zeroFxCount = CREDIT_CARDS.filter((c) => c.foreignFee === 0).length;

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
                <Globe2 className="mr-1 size-3" aria-hidden />
                Comparison · Rates checked {LAST_RATE_CHECK}
              </Badge>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
                Credit cards for expats,{" "}
                <span className="text-primary">compared on the numbers</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-8">
                Every card we track in the US, UK and eurozone — ordered by the figure you care about.
                Sort the table, run the simulator on your own spending, then apply on the official page.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-xl">
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="text-2xl font-extrabold tabular-nums sm:text-3xl">{CREDIT_CARDS.length}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">cards tracked</p>
                </div>
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="text-2xl font-extrabold tabular-nums text-primary sm:text-3xl">{zeroFeeCount}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">$0 annual fee</p>
                </div>
                <div className="rounded-2xl border bg-background p-3 text-center shadow-sm sm:p-4">
                  <p className="text-2xl font-extrabold tabular-nums text-primary sm:text-3xl">{zeroFxCount}</p>
                  <p className="mt-0.5 text-xs leading-4 text-muted-foreground">0% foreign fee</p>
                </div>
              </div>
            </div>
            <div className="anim-fade-in mx-auto w-full max-w-md lg:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-3.jpg"
                alt="Illustration of multi-currency cards, coins and a growing plant"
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
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Where most expats start</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
              Three picks, three situations. Everything else is in the table below — sorted your way.
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {PICKS.map((card) => (
                <Card key={card.id} className="card-lift overflow-hidden pt-0">
                  <div className="h-1.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" aria-hidden />
                  <CardContent className="pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{card.bestFor}</p>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug">{card.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{card.issuer}</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-muted/60 p-3 text-center">
                        <p className="text-2xl font-extrabold tabular-nums">{formatFee(card.annualFee, card.currency)}</p>
                        <p className="text-[11px] leading-4 text-muted-foreground">annual fee</p>
                      </div>
                      <div className="rounded-xl bg-muted/60 p-3 text-center">
                        <p className={`text-2xl font-extrabold tabular-nums ${card.foreignFee === 0 ? "text-primary" : "text-destructive"}`}>
                          {formatPct(card.foreignFee)}
                        </p>
                        <p className="text-[11px] leading-4 text-muted-foreground">foreign fee</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{card.rewards}</p>
                    <Button asChild className="btn-shine mt-4 h-11 w-full bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-white">
                      <a href={card.officialUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">
                        See card on official site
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
            <section id="all-cards" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                All {CREDIT_CARDS.length} credit cards, sorted your way
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
                Pick a region, order by the fee that matters to you, and tap a card for its full terms.
                Figures are headline values at our last check ({LAST_RATE_CHECK}) — the official page always
                wins if they differ.
              </p>
              <div className="mt-6">
                <CreditCardsTable />
              </div>
            </section>
          </Reveal>

          {/* ── Interactive simulator ───────────────────────────────────────── */}
          <Reveal className="mt-14">
            <section id="simulator" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Run your own numbers</h2>
              <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
                Tables show each fee separately. The simulator adds them up for <em>your</em> spending and
                balance — the fastest way to see which card genuinely costs you less.
              </p>
              <div className="mt-6">
                <CardCostSimulator />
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
                    <ShieldCheck className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">No credit history at all</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      Chime Credit Builder (no credit check, no interest) or Discover it® Secured
                      (deposit-backed, real rewards). UK: Barclaycard Forward.
                    </p>
                  </CardContent>
                </Card>
                <Card className="card-lift border-primary/25 bg-primary/5">
                  <CardContent className="pt-5">
                    <BadgeDollarSign className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">0% foreign fee on US spending</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      All six US cards in our table charge 0% FX — pick on rewards instead:
                      Quicksilver for simplicity, Discover for rotating 5%.
                    </p>
                  </CardContent>
                </Card>
                <Card className="card-lift border-primary/25 bg-primary/5">
                  <CardContent className="pt-5">
                    <CreditCard className="size-6 text-primary" aria-hidden />
                    <h3 className="mt-2.5 font-bold">A card in the eurozone this month</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      bunq Credit Card (with a paid plan, no FX markup) or ICS Visa World Card
                      ({formatFee(0, "€")} annual fee, ≈1.2% FX) — no US-style credit file needed.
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
                This page is deliberately numbers-first: no long explanations, just the table and the
                simulator. For the step-by-step reasoning — which product to open first, in what order,
                and why — read your country&apos;s Money Stack, then come back and pick from the table.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild variant="outline" className="h-11">
                  <Link href="/money-stack">
                    Browse Money Stacks
                    <ArrowRight className="ml-1.5 size-4" aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <Link href="/savings-accounts">
                    Compare savings accounts too
                    <ArrowRight className="ml-1.5 size-4" aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* ── FAQ ─────────────────────────────────────────────────────────── */}
          <Reveal className="mt-14">
            <section id="faq">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Questions about credit cards</h2>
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
            Card names and trademarks belong to their issuers. We track {CREDIT_CARDS.length} credit cards and{" "}
            {DEBIT_CARDS.length} debit cards. Rates and fees checked {LAST_RATE_CHECK}; issuers change them
            without notice — confirm on the official page before applying.
          </p>
        </div>
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
