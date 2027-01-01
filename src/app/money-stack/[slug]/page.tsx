// FILE LOCATION: src/app/money-stack/[slug]/page.tsx — country "Money Stack" template.
// One page per country (data in src/lib/data/money-stacks.ts). The cost table is
// computed at build time from the SAME fee model as the calculator (src/lib/fees.ts),
// so the numbers in the table, the copy and the calculator always match.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { GuideCalculator } from "@/components/site/guide-calculator";
import { NewsletterSection } from "@/components/site/newsletter";
import { SiteFooter } from "@/components/site/site-footer";
import { articleBySlug } from "@/lib/data/articles";
import { FlagText } from "@/components/site/country-flag";
import { moneyStackBySlug, MONEY_STACKS } from "@/lib/data/money-stacks";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";
import { estimateFees, corridorById, formatMoney } from "@/lib/fees";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";

type Params = { slug: string };

// All country pages are pre-rendered as static HTML — fully indexable by Google.
export function generateStaticParams(): Params[] {
  return MONEY_STACKS.map((stack) => ({ slug: stack.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const stack = moneyStackBySlug(slug);
  if (!stack) return { title: "Money stack not found" };

  return {
    title: stack.title,
    description: stack.metaDescription,
    keywords: [stack.targetKeyword, ...stack.secondaryKeywords],
    alternates: { canonical: `/money-stack/${stack.slug}` },
    openGraph: {
      title: stack.title,
      description: stack.metaDescription,
      url: `/money-stack/${stack.slug}`,
      siteName: SITE.name,
      type: "article",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: stack.title,
      description: stack.metaDescription,
      images: ["/og-image.png"],
    },
  };
}

export default async function MoneyStackPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const stack = moneyStackBySlug(slug);
  if (!stack) notFound();

  // Build-time cost table — same model as the calculator on this page.
  const tableRows = stack.corridors.map((id) => {
    const r = estimateFees(id, stack.demoAmount);
    return {
      corridor: `${r.corridor.from} → ${r.corridor.to}`,
      bank: r.bank.total,
      bankPct: r.bank.totalPct.toFixed(2),
      provider: r.wise.total,
      providerPct: r.wise.totalPct.toFixed(2),
      savings: r.savings,
      savingsPct: Math.round(r.savingsPct),
    };
  });
  const demoCurrency = corridorById(stack.defaultCorridor).from;
  // SoFi-style headline figures for this country — computed from the SAME fee
  // model as the table below, so chips, copy and calculator always agree.
  const demo = estimateFees(stack.defaultCorridor, stack.demoAmount);

  // JSON-LD: WebPage + BreadcrumbList + FAQPage (eligible for rich results).
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/money-stack/${stack.slug}/#webpage`,
    name: stack.title,
    description: stack.metaDescription,
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "en",
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Money Stacks", item: `${SITE.url}/money-stack` },
      { "@type": "ListItem", position: 3, name: stack.countryShort },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: stack.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const related = stack.relatedSlugs
    .map((s) => articleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SiteHeader />

      <main className="flex-1">
        <article className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6">
          <Reveal>
          <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground">
            <Link href="/money-stack">
              All money stacks
            </Link>
          </Button>

          <Badge variant="secondary" className="mb-3 max-w-full whitespace-normal">
            Money Stack · {stack.region} · Updated {stack.updated}
          </Badge>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
            <FlagText text={`The Expat Money Stack in ${stack.country}`} />
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            By {SITE.author} · Updated {stack.updated} · Transfer figures from our own conservative fee model
          </p>
          </Reveal>

          <Alert className="mt-6">
            <AlertDescription className="text-[13px] leading-relaxed text-muted-foreground">
              {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
            </AlertDescription>
          </Alert>

          {/* Direct answer (featured-snippet style) */}
          <p className="mt-9 text-lg font-medium leading-[1.9] text-foreground">{stack.answer}</p>

          {/* Hero photo — photorealistic AI illustration of this country's money life */}
          <figure className="mt-8 overflow-hidden rounded-2xl border">
            <img
              src={stack.photo}
              alt={stack.photoAlt}
              className="aspect-[1344/768] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="border-t bg-muted/40 px-4 py-2.5 text-sm text-muted-foreground">
              {stack.photoAlt}. AI-generated illustration for {SITE.name}.
            </figcaption>
          </figure>

          {/* SoFi-style big numbers — the cost of one typical transfer, this country */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border bg-background p-4 text-center shadow-sm">
              <p className="text-2xl font-extrabold tabular-nums text-destructive sm:text-3xl">
                ≈ {formatMoney(demo.bank.total, demoCurrency)}
              </p>
              <p className="mt-1 text-xs leading-4 text-muted-foreground sm:text-[13px] sm:leading-4">
                all-in bank cost on {formatMoney(stack.demoAmount, demoCurrency)}
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-4 text-center shadow-sm">
              <p className="text-2xl font-extrabold tabular-nums text-primary sm:text-3xl">
                ≈ {formatMoney(demo.wise.total, demoCurrency)}
              </p>
              <p className="mt-1 text-xs leading-4 text-muted-foreground sm:text-[13px] sm:leading-4">
                same transfer via a transparent provider
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-4 text-center shadow-sm">
              <p className="text-2xl font-extrabold tabular-nums sm:text-3xl">
                +{Math.round(demo.savingsPct)}%
              </p>
              <p className="mt-1 text-xs leading-4 text-muted-foreground sm:text-[13px] sm:leading-4">
                kept by skipping the bank
              </p>
            </div>
          </div>

          {/* The series concept */}
          <section className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">What is a &ldquo;money stack&rdquo;?</h2>
            <p className="mt-4 text-lg leading-[1.9] text-foreground/90">
              A money stack is the four-layer setup that makes money work in a new country: the account
              that receives payments like a local, the local account for daily life, insurance that fits
              your visa or status, and the cheapest rail for sending money home. Get the layers in this
              order and each one makes the next easier — skip a layer and you pay for it in fees, fines
              or paperwork. This page is the country-specific version for <FlagText text={stack.country} />: same four
              layers, local realities, local corridors.
            </p>
          </section>

          {/* The four layers */}
          {stack.layers.map((layer) => (
            <section key={layer.title} className="mt-12">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{layer.title}</h2>
              <p className="mt-4 text-lg leading-[1.9] text-foreground/90">{layer.intro}</p>
              <ul className="mt-5 space-y-3.5">
                {layer.bullets.map((item, i) => (
                  <li key={i} className="flex gap-3 text-lg leading-[1.9] text-foreground/90">
                    <span className="mt-[13px] size-2.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* Build-time cost table — numbers come from src/lib/fees.ts, same as the calculator */}
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              What it costs to send money home from <FlagText text={stack.country} />
            </h2>
            <p className="mt-4 text-lg leading-[1.9] text-foreground/90">
              Estimated all-in cost of a {formatMoney(stack.demoAmount, demoCurrency)} transfer, computed
              with our own conservative model (bank: wire fee + ~2% exchange-rate margin + correspondent
              charges; transparent provider: small fixed fee + ~0.4–0.5% at the mid-market rate). Real
              quotes vary — always confirm on the provider&apos;s live calculator before sending.
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border md:overflow-x-visible">
              <table className="w-full min-w-[560px] text-base">
                <thead>
                  <tr className="border-b bg-muted/50 text-left">
                    <th className="px-4 py-3 font-semibold">Corridor</th>
                    <th className="px-4 py-3 text-right font-semibold">Traditional bank</th>
                    <th className="px-4 py-3 text-right font-semibold">Mid-market provider</th>
                    <th className="px-4 py-3 text-right font-semibold">You keep</th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row) => (
                    <tr key={row.corridor} className="border-b last:border-0">
                      <td className="px-4 py-3 font-medium">{row.corridor}</td>
                      <td className="px-4 py-3 text-right text-destructive">
                        ≈ {formatMoney(row.bank, demoCurrency)}{" "}
                        <span className="text-xs text-muted-foreground">({row.bankPct}%)</span>
                      </td>
                      <td className="px-4 py-3 text-right text-primary">
                        ≈ {formatMoney(row.provider, demoCurrency)}{" "}
                        <span className="text-xs text-muted-foreground">({row.providerPct}%)</span>
                      </td>
                      <td className="px-4 py-3 text-right font-medium">
                        + {formatMoney(row.savings, demoCurrency)}{" "}
                        <span className="text-xs text-muted-foreground">({row.savingsPct}%)</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Phones: the fee table scrolls sideways inside its box — say so. */}
            <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground sm:hidden">
              <span aria-hidden>←</span> Slide the table sideways to see every column{" "}
              <span aria-hidden>→</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Estimates for illustration, not quotes. Corridors not listed above follow the same pattern
              — check the live quote on the provider&apos;s website for your exact route.
            </p>
          </section>

          {/* Calculator with the country's corridors preloaded */}
          <GuideCalculator defaultCorridor={stack.defaultCorridor} corridors={stack.corridors} />

          {/* Mistakes */}
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Five mistakes that cost new arrivals in <FlagText text={stack.country} /> the most
            </h2>
            <ul className="mt-5 space-y-3.5">
              {stack.mistakes.map((item, i) => (
                <li key={i} className="flex gap-3 text-lg leading-[1.9] text-foreground/90">
                  <span className="mt-[13px] size-2.5 shrink-0 rounded-full bg-destructive/70" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="mt-3">
              {stack.faqs.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-[17px] font-medium sm:text-lg">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-lg leading-[1.9] text-foreground/90">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Related guides */}
          {related.length > 0 && (
            <section className="mt-12" aria-label="Related guides">
              <h2 className="text-2xl font-extrabold tracking-tight">Go deeper with these guides</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link key={r.slug} href={`/guides/${r.slug}`} className="group">
                    <Card className="card-lift h-full pt-0">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base leading-snug group-hover:text-primary">{r.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="pb-4">
                        <CardDescription className="line-clamp-2 text-sm">{r.metaDescription}</CardDescription>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-[15px] text-muted-foreground">
                Not sure which layer to build first?{" "}
                <Link href="/finder" className="font-medium text-primary underline underline-offset-4">
                  Take the 60-second Money Finder
                </Link>{" "}
                — it matches your situation to a starting order.
              </p>
            </section>
          )}

          <div className="mt-14 rounded-2xl border bg-muted/40 p-7">
            <p className="text-lg font-bold">Found this useful?</p>
            <p className="mt-2 text-base leading-7 text-muted-foreground">
              Join the free newsletter: one short email per month with fee changes, eligibility updates
              and new country stacks — written for people starting their money life abroad.
            </p>
            <Button asChild className="mt-4">
              <Link href="/#newsletter">Get the Expat Money Starter Kit</Link>
            </Button>
          </div>
        </article>
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
