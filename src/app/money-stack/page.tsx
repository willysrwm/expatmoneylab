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

export const metadata: Metadata = {
  title: "The Expat Money Stack by Country (2026): Your Four-Layer Setup, Built Locally",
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
    title: "The Expat Money Stack by Country (2026)",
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
    name: "The Expat Money Stack by Country (2026)",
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

      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight" aria-label={`${SITE.name} — home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" aria-hidden className="size-8 shrink-0" />
            <span className="text-sm sm:text-base">{SITE.name}</span>
          </Link>
          <Link href="/guides" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            All guides
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 pb-10 pt-6">
          <Badge variant="secondary" className="mb-3">
            Money Stacks · 7 countries · Updated December 2026
          </Badge>
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            The Expat Money Stack by Country (2026)
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            By {SITE.author} · A country-by-country blueprint for your first months of money life abroad
          </p>

          <Alert className="mt-5">
            <AlertDescription className="text-xs leading-relaxed text-muted-foreground">
              {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
            </AlertDescription>
          </Alert>

          <p className="mt-6 text-[15px] font-medium leading-7 text-foreground">
            The expat money stack is the four-layer setup that makes money work in a new country:
            an account that receives payments like a local, a local account for daily life, insurance
            that fits your visa or status, and the cheapest rail for sending money home. Build the
            layers in that order and each one makes the next easier. Below, each page applies the same
            four layers to one country — local documents, local banking realities, local remittance
            corridors, and the mistakes that cost new arrivals the most.
          </p>

          <section className="mt-10">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">The four layers, always in this order</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {LAYERS.map((layer) => (
                <Card key={layer.title} className="border-primary/25">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">{layer.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <CardDescription className="text-xs leading-6">{layer.text}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Pick your country</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {MONEY_STACKS.map((stack) => (
                <Link key={stack.slug} href={`/money-stack/${stack.slug}`} className="group">
                  <Card className="h-full pt-0 transition-shadow group-hover:shadow-md">
                    <CardHeader className="pb-2">
                      <Badge
                        variant="outline"
                        className="w-fit border-primary/30 bg-primary/5 text-[10px] font-semibold uppercase tracking-wide text-primary"
                      >
                        {stack.region}
                      </Badge>
                      <CardTitle className="text-base leading-snug group-hover:text-primary">
                        The Expat Money Stack in {stack.country}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-5">
                      <CardDescription className="line-clamp-3 text-xs">{stack.metaDescription}</CardDescription>
                      <p className="mt-3 text-xs text-muted-foreground">Updated {stack.updated}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Not sure where to start?</h2>
            <p className="mt-3 text-[15px] leading-7 text-foreground/90">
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
              Canada, Australia and the UAE are next in the series. Subscribers vote on the order —
              join the newsletter below to get the next stack the day it is published.
            </p>
          </div>
        </article>
        <NewsletterSection />
      </main>

      <footer className="border-t border-border/60 px-4 py-8">
        <div className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" aria-hidden className="mx-auto mb-3 size-8" />
          <p>{FTC_DISCLOSURE} {NO_ADVICE_NOTICE}</p>
          <p className="mt-2">
            © {SITE.foundedYear} {SITE.name} · Independent guides for people starting their money life abroad. ·{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
              Privacy Policy
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
