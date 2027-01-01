// FILE LOCATION: src/app/stats/page.tsx — "Data & Stats" hub: verified global
// money-transfer statistics, professionally charted (area, columns, donut, horizontal
// bars) with the source of every figure printed on the page. The homepage summary
// section links here by chart anchor (/stats#trend, /stats#recipients, /stats#costs).
import type { Metadata } from "next";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { NewsletterSection } from "@/components/site/newsletter";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";
import { CostChannelChart, RecipientsChart, RecipientsDonut, TrendChart } from "@/components/site/stats-charts";
import { REMITTANCE_TREND_LMIC, STATS_SOURCES, STAT_CALLOUTS } from "@/lib/data/stats";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Global Money Transfer Statistics (2027): Volumes, Costs & Top Countries",
  description:
    "Verified global remittance statistics from the World Bank, IFAD and IOM: $728.6 billion flowing into low- and middle-income countries in 2025, the top 10 recipient countries, and what a $200 transfer really costs (6.36% average vs the 3% UN target) — in clear charts.",
  keywords: [
    "global remittance statistics",
    "money transfer statistics 2027",
    "cost of sending money home",
    "top remittance recipient countries",
    "world bank remittances",
  ],
  alternates: { canonical: "/stats" },
  openGraph: {
    title: "Global Money Transfer Statistics (2027)",
    description:
      "$728.6 billion reached low- and middle-income countries in 2025. See the trend, the top recipients and the real cost of a $200 transfer — in charts, with sources.",
    url: "/stats",
    siteName: SITE.name,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
};

const CALLOUTS = [
  STAT_CALLOUTS.lmicRecord,
  STAT_CALLOUTS.migrants,
  STAT_CALLOUTS.fourTimesAid,
  STAT_CALLOUTS.migrantShare,
  STAT_CALLOUTS.savings,
  STAT_CALLOUTS.africaCost,
];

const FAQS = [
  {
    q: "How much money do migrants send home every year?",
    a: "Remittance flows into low- and middle-income countries reached a record $728.6 billion in 2025 (IFAD, Sending Money Home 2026, citing World Bank data) — nearly double the level of a decade earlier, and more than four times global foreign aid. Worldwide, including transfers between high-income countries, the total is larger still. The World Bank's briefs recorded $685 billion in 2024 and $656 billion in 2023 — remittances have grown through every crisis of the last decade.",
  },
  {
    q: "What does it cost to send money home today?",
    a: "The global average cost of sending $200 was 6.36% in the third quarter of 2025 (World Bank, Remittance Prices Worldwide, Issue 54). That is $12.72 gone from every $200 sent — and more than double the UN Sustainable Development Goal 10.c target of 3% by 2030. Traditional banks are the most expensive rail at 14.99% on average, while digital remittance providers average 4.59%. Always compare the final amount your recipient receives, not the advertised fee.",
  },
  {
    q: "Which countries receive the most remittances?",
    a: "In 2025, India led the world with $150.7 billion, followed by Mexico ($65.1B), France ($44.5B), the Philippines ($41.6B) and Egypt ($41.5B) — World Bank estimates. France and Germany rank high because of intra-European transfers between workers and their families. Pakistan ($40.5B), Bangladesh ($33.9B), China ($30.0B), Germany ($23.9B) and Nigeria ($22.8B) complete the top 10.",
  },
  {
    q: "Why are traditional bank transfers so expensive?",
    a: "A bank wire typically stacks three costs: a fixed wire fee ($15–$40), a hidden exchange-rate margin of roughly 2–4% above the mid-market rate, and correspondent-bank charges when several intermediaries touch the payment. On our own conservative fee model, a $2,000 bank transfer costs about $77 all-in — roughly $67 more than a transparent, mid-market-rate provider for the same transfer. That is why our guides recommend comparing the final received amount before you send.",
  },
];

export default function StatsPage() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/stats/#webpage`,
    name: "Global Money Transfer Statistics (2027)",
    description: metadata.description,
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "en",
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const first = REMITTANCE_TREND_LMIC[0].usd;
  const last = REMITTANCE_TREND_LMIC[REMITTANCE_TREND_LMIC.length - 1].usd;
  const growth = Math.round(((last - first) / first) * 100);

  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SiteHeader />

      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
          <Reveal>
            <Badge variant="secondary" className="mb-3 max-w-full whitespace-normal">
              Data &amp; Stats · Updated January 2027 · Sources: World Bank, IFAD, IOM
            </Badge>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
              Global Money Transfer Statistics (2027)
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              By {SITE.author} · Every figure on this page names its source — World Bank–KNOMAD briefs, World Bank
              Remittance Prices Worldwide, IFAD and IOM reports.
            </p>
          </Reveal>

          <Alert className="mt-5">
            <AlertDescription className="text-xs leading-relaxed text-muted-foreground">
              {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
            </AlertDescription>
          </Alert>

          <p className="mt-9 text-lg font-medium leading-[1.9] text-foreground">
            Money sent home by migrants is one of the largest financial flows on Earth — and one of the least
            understood. On this page we put the verified numbers in one place: how much flows, where it goes,
            and what it costs to send. If you have ever wondered whether you are paying too much to send money
            home, these charts give you the global benchmark.
          </p>

          <Reveal>
            <figure className="mt-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/stats-hero.png"
                alt="A world globe beside stacks of coins and banknotes on a bright desk"
                className="w-full rounded-lg border"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                Behind every chart below: the money migrants send home — counted in hundreds of
                billions of dollars every year, and cheaper when you know the numbers. Sources:
                World Bank–KNOMAD, IFAD, IOM.
              </figcaption>
            </figure>
          </Reveal>

          {/* Big-number callouts */}
          <section className="mt-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {CALLOUTS.map((c) => (
                <Card key={c.value} className="card-lift border-primary/20">
                  <CardContent className="p-4 pb-4">
                    <p className="text-3xl font-extrabold tracking-tight text-primary">{c.value}</p>
                    <p className="mt-1 text-base leading-7 text-foreground/90">{c.label}</p>
                    <p className="mt-1.5 text-[11px] text-muted-foreground">Source: {c.source}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Chart 1 — trend */}
          <section id="trend" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              1 · Money flowing home keeps setting records
            </h2>
            <p className="mt-3 text-lg leading-[1.9] text-foreground/90">
              Remittances into low- and middle-income countries have grown every year since 2020 — from $551
              billion in 2019 to a record $728.6 billion in 2025, up {growth}% in six years. Unlike foreign
              investment or aid, which swing with politics and markets, migrant money moves steadily: through
              COVID, through inflation, through recessions, families kept sending money home.
            </p>
            <div className="mt-4 rounded-xl border p-4 sm:p-5">
              <TrendChart />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{STATS_SOURCES.volumes}</p>
          </section>

          {/* Chart 2 — top recipients */}
          <section id="recipients" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">2 · Where the money goes</h2>
            <p className="mt-3 text-lg leading-[1.9] text-foreground/90">
              India is the world&apos;s remittance superpower: $150.7 billion in 2025 — more than twice Mexico,
              the number two. Europe is more present on this list than most people expect: France ($44.5B) and
              Germany ($23.9B) rank high largely because of intra-European transfers between workers and
              families across borders. The United States, the Gulf states and Western Europe dominate the
              sending side.
            </p>
            <div className="mt-4 rounded-xl border p-4 sm:p-5">
              <RecipientsChart />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{STATS_SOURCES.recipients}</p>
          </section>

          {/* Chart 3 — donut */}
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">3 · How the top-10 money is split</h2>
            <p className="mt-3 text-lg leading-[1.9] text-foreground/90">
              Of the $494 billion received by the ten largest recipients in 2025, India alone takes about 30%.
              If your family is in India, Mexico, the Philippines or Nigeria, the transfer market around you is
              huge and competitive — which is exactly why comparing providers pays off.
            </p>
            <div className="mt-4 rounded-xl border p-4 sm:p-5">
              <RecipientsDonut />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{STATS_SOURCES.recipients}</p>
          </section>

          {/* Chart 4 — cost by channel */}
          <section id="costs" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">4 · What a $200 transfer really costs</h2>
            <p className="mt-3 text-lg leading-[1.9] text-foreground/90">
              This is the chart the money-transfer industry would rather you did not study. The global average
              cost of sending $200 is 6.36% — more than double the UN target of 3% by 2030 (SDG 10.c). At a
              traditional bank you lose nearly 15 cents of every dollar; with a digital provider, about 4.6
              cents. The World Bank estimates that cutting prices by 5 percentage points would save senders up
              to $16 billion a year. Every dollar of that difference is a choice: comparing the final amount
              received before you send is the single cheapest financial move a migrant family can make.
            </p>
            <div className="mt-4 rounded-xl border p-4 sm:p-5">
              <CostChannelChart />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{STATS_SOURCES.costs}</p>
            <ul className="mt-4 space-y-2 text-lg leading-[1.9] text-foreground/90">
              <li className="flex gap-2">
                <span className="mt-3 size-2 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>
                  Sub-Saharan Africa is the most expensive region to send money to: 8.46% average (Q3 2025) —
                  and sending money <em>from</em> South Africa costs 15.65%, the highest of any market tracked.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-3 size-2 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>
                  Transfers within the same bank (or its partners) average 13.91% — the &ldquo;safe &amp;
                  familiar&rdquo; option is often the costliest.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-3 size-2 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>
                  Receiving G20 markets average 5.68% — cheaper than the global average, still far above the
                  3% goal.
                </span>
              </li>
            </ul>
          </section>

          {/* What this means for you */}
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Turn the data into your own savings</h2>
            <p className="mt-3 text-lg leading-[1.9] text-foreground/90">
              Global averages are one thing — your corridor is what matters. Our tools apply the same
              conservative model to the routes our readers actually use:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link href="/#calculator" className="group">
                <Card className="card-lift h-full">
                  <CardContent className="p-5 pb-5">
                    <p className="text-base font-semibold group-hover:text-primary">Fee Calculator</p>
                    <p className="mt-1.5 text-[15px] leading-7 text-muted-foreground">
                      Compare the estimated bank cost against a mid-market provider on your corridor, in your
                      currency.
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/guides/send-money-home-low-fees-any-country" className="group">
                <Card className="card-lift h-full">
                  <CardContent className="p-5 pb-5">
                    <p className="text-base font-semibold group-hover:text-primary">Guide: send money home for less</p>
                    <p className="mt-1.5 text-[15px] leading-7 text-muted-foreground">
                      The four-step routine that keeps the margin in your pocket, whatever country you send to.
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/money-stack" className="group">
                <Card className="card-lift h-full">
                  <CardContent className="p-5 pb-5">
                    <p className="text-base font-semibold group-hover:text-primary">Money Stacks by country</p>
                    <p className="mt-1.5 text-[15px] leading-7 text-muted-foreground">
                      Country pages with local corridors, costs and the four-layer money setup for newcomers.
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/finder" className="group">
                <Card className="card-lift h-full">
                  <CardContent className="p-5 pb-5">
                    <p className="text-base font-semibold group-hover:text-primary">Money Finder</p>
                    <p className="mt-1.5 text-[15px] leading-7 text-muted-foreground">
                      Four questions, a personalized starting order — matched to the guides that fit your case.
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </section>

          {/* FAQ */}
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="mt-3">
              {FAQS.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-[17px] font-medium sm:text-lg">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-lg leading-[1.9] text-foreground/90">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Sources */}
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Sources &amp; methodology notes</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">Volumes ({REMITTANCE_TREND_LMIC[0].year}–{REMITTANCE_TREND_LMIC[REMITTANCE_TREND_LMIC.length - 1].year}):</span>{" "}
                {STATS_SOURCES.volumes} The 2024 World Bank figure is an estimate; the 2025 figure is IFAD&apos;s
                estimate citing World Bank data.
              </li>
              <li>
                <span className="font-semibold text-foreground">Top recipients:</span> {STATS_SOURCES.recipients}
              </li>
              <li>
                <span className="font-semibold text-foreground">Costs:</span> {STATS_SOURCES.costs} Our own fee
                comparisons (the &ldquo;bank vs mid-market provider&rdquo; figures elsewhere on this site) come
                from a conservative internal model — they are estimates for illustration, not quotes.
              </li>
              <li>
                <span className="font-semibold text-foreground">Migrant population:</span> {STATS_SOURCES.migrants}
              </li>
            </ul>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Figures are updated periodically as the source institutions publish new briefs. Send corrections
              with a link to the official publication and we will fix them promptly.
            </p>
          </section>

          <div className="mt-14 rounded-2xl border bg-muted/40 p-7">
            <p className="text-lg font-bold">Want the next data drop?</p>
            <p className="mt-2 text-base leading-7 text-muted-foreground">
              Subscribers get one short email per month: updated figures, fee changes on major corridors and the
              new guides worth reading.
            </p>
            <Button asChild className="mt-3">
              <Link href="/#newsletter">Get the monthly update</Link>
            </Button>
          </div>
        </article>
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
