// FILE LOCATION: src/app/money-stack/page.tsx — hub for the "Money Stack by country" series.
import type { Metadata } from "next";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { NewsletterSection } from "@/components/site/newsletter";
import { SiteFooter } from "@/components/site/site-footer";
import { MONEY_STACKS } from "@/lib/data/money-stacks";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";
import { FlagText } from "@/components/site/country-flag";

export const metadata: Metadata = {
  title: "The Expat Money Stack by Country (2027): Your Four-Layer Setup, Built Locally",
  description:
    "What is the expat money stack? The four layers — receive like a local, the daily-life account, insurance that fits your status, and sending money home — built country by country for the US, UK, Germany, France, the Netherlands, Spain and Ireland.",
  keywords: [
    "expat money stack",
    "banking setup for expats",
    "money guide for new arrivals",
    "send money home cheap",
  ],
  alternates: { canonical: "/money-stack" },
  openGraph: {
    title: "The Expat Money Stack by Country (2027)",
    description:
      "The four layers of a working money setup — receive, daily life, insurance, remittances — built country by country.",
    url: "/money-stack",
    siteName: SITE.name,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
};

const LAYERS = [
  {
    title: "1. Receive like a local",
    text: "A multi-currency account with local account details (US account number, UK sort code, IBAN) — salary and client payments arrive by domestic transfer, without an SSN, NI number or local address proof.",
  },
  {
    title: "2. Daily life, locally",
    text: "The local account and documents that unlock everything else: Anmeldung in Germany, BSN in the Netherlands, PPS in Ireland, empadronamiento in Spain — with the fintech-first order that avoids the chicken-and-egg trap.",
  },
  {
    title: "3. Insurance that fits your status",
    text: "Health cover matched to your visa route and country rules — university requirements, statutory schemes, arrival-window gaps. The layer newcomers skip, and pay for later.",
  },
  {
    title: "4. Send money home without losing 2–4%",
    text: "The mid-market rail: compare the final amount received, not the advertised fee. Our country pages show the estimated cost by corridor, computed from our own conservative fee model.",
  },
];

export default function MoneyStackHubPage() {
  // JSON-LD: WebPage + BreadcrumbList + ItemList (the country pages).
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/money-stack/#webpage`,
    name: "The Expat Money Stack by Country (2027)",
    description:
      "The four layers of a working money setup — receive, daily life, insurance, remittances — built country by country.",
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "en",
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Money Stacks", item: `${SITE.url}/money-stack` },
    ],
  };
  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Expat Money Stacks by country",
    itemListElement: MONEY_STACKS.map((stack, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: stack.title,
      url: `${SITE.url}/money-stack/${stack.slug}`,
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }} />
      <SiteHeader />

      <main className="flex-1">
        <article className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6">
          <Reveal>
          <Badge variant="secondary" className="mb-3 max-w-full whitespace-normal">
            Money Stacks · 7 countries · Updated January 2027
          </Badge>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
            The Expat Money Stack by Country (2027)
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            By {SITE.author} · A country-by-country blueprint for your first months of money life abroad
          </p>
          </Reveal>

          <Alert className="mt-6">
            <AlertDescription className="text-[13px] leading-relaxed text-muted-foreground">
              {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
            </AlertDescription>
          </Alert>

          <p className="mt-9 text-lg font-medium leading-[1.9] text-foreground">
            The expat money stack is the four-layer setup that makes money work in a new country:
            an account that receives payments like a local, a local account for daily life, insurance
            that fits your visa or status, and the cheapest rail for sending money home. Build the
            layers in that order and each one makes the next easier. Below, each page applies the same
            four layers to one country — local documents, local banking realities, local remittance
            corridors, and the mistakes that cost new arrivals the most.
          </p>

          <section className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">The four layers, always in this order</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {LAYERS.map((layer) => (
                <Card key={layer.title} className="card-lift border-primary/25">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{layer.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <CardDescription className="text-[15px] leading-7">{layer.text}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Pick your country</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {MONEY_STACKS.map((stack) => (
                <Link key={stack.slug} href={`/money-stack/${stack.slug}`} className="group">
                  <Card className="card-lift h-full pt-0">
                    <img
                      src={stack.photo}
                      alt={stack.photoAlt}
                      className="aspect-[16/9] w-full rounded-t-xl object-cover"
                      loading="lazy"
                    />
                    <CardHeader className="pb-2">
                      <Badge
                        variant="outline"
                        className="w-fit border-primary/30 bg-primary/5 text-[10px] font-semibold uppercase tracking-wide text-primary"
                      >
                        {stack.region}
                      </Badge>
                      <CardTitle className="text-lg leading-snug group-hover:text-primary">
                        <FlagText text={`The Expat Money Stack in ${stack.country}`} />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-5">
                      <CardDescription className="line-clamp-3 text-sm">{stack.metaDescription}</CardDescription>
                      <p className="mt-3 text-[13px] text-muted-foreground">Updated {stack.updated}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Not sure where to start?</h2>
            <p className="mt-3 text-lg leading-[1.9] text-foreground/90">
              The Money Finder asks four quick questions — country, situation, first priority, monthly
              volume — and builds your personal starting order from the same layers, with the matched
              guides. It takes about a minute.
            </p>
            <Button asChild className="mt-4">
              <Link href="/finder">Take the 60-second Money Finder</Link>
            </Button>
            <p className="mt-4 text-sm text-muted-foreground">
              Prefer reading first?{" "}
              <Link href="/guides" className="font-medium text-primary underline underline-offset-4">
                Browse all guides on one page
              </Link>
              .
            </p>
          </section>

          <div className="mt-10 rounded-xl border bg-muted/40 p-5">
            <p className="text-sm font-semibold">New countries are coming</p>
            <p className="mt-1 text-sm text-muted-foreground">
              <FlagText text="Canada, Australia and the UAE are next in the series." /> Subscribers vote on the order —
              join the newsletter below to get the next stack the day it is published.
            </p>
          </div>
        </article>
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
