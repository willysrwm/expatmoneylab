// FILE LOCATION: src/app/solution-finder/page.tsx — the Solution Finder page
// ("Your Challenges. Our Solutions."). A beginner-friendly front door: three
// questions produce a rule-based starting plan, and a free-text box either
// answers instantly (curated Q&A index) or hands the question to a human via a
// prefilled email. The interactive engine lives in
// src/components/site/solution-finder.tsx; this page adds metadata, JSON-LD,
// the FAQ and the newsletter capture.
import type { Metadata } from "next";
import { SITE } from "@/lib/data/site";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SolutionFinder } from "@/components/site/solution-finder";
import { NewsletterSection } from "@/components/site/newsletter";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SF_TITLE = "Solution Finder — Your Challenges. Our Solutions. (2027)";
const SF_DESCRIPTION =
  "Answer three questions or ask anything about money abroad — bank accounts, transfers, cards, credit, insurance — and get a concrete next step plus the guides that match. Free, rule-based, no sign-up.";

export const metadata: Metadata = {
  title: SF_TITLE,
  description: SF_DESCRIPTION,
  alternates: { canonical: "/solution-finder" },
  openGraph: {
    title: SF_TITLE,
    description: SF_DESCRIPTION,
    url: "/solution-finder",
    siteName: SITE.name,
    type: "website",
    locale: SITE.locale,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: SF_TITLE,
    description: SF_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const FAQ_ITEMS = [
  {
    q: "Is this financial advice?",
    a: `No. The Solution Finder matches your answers against a fixed rule table written by our editors — it is orientation, not a personalized recommendation. ${NO_ADVICE_NOTICE}`,
  },
  {
    q: "What happens if my question doesn't match anything?",
    a: "It goes to our contact email with your question already prefilled — a human reads it and answers, usually within two business days. Nothing is stored on the site.",
  },
  {
    q: "Is it really free?",
    a: "Yes — no account, no email, no card details to see a plan. Some links to providers are partner links and may earn us a commission at no extra cost to you.",
  },
  {
    q: "Where do the recommendations come from?",
    a: "The same method as every guide on this site: provider official pages checked by hand and re-checked quarterly. The method is public on the How We Test page.",
  },
];

const sfJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/solution-finder#webpage`,
      url: `${SITE.url}/solution-finder`,
      name: SF_TITLE,
      description: SF_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE.url}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Solution Finder" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function SolutionFinderPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sfJsonLd) }}
      />

      <main className="flex-1">
        <section className="px-4 pb-4 pt-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Your Challenges. Our Solutions.
            </p>
            <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Find your next money step
            </h1>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              Tell us the problem — transfers, bank account, first card, credit score, insurance —
              and we turn it into a concrete plan: what to do today, in which order, and the guides
              that match. Don&apos;t know where to start? Ask your question in your own words below.
            </p>
          </div>
        </section>

        <section className="px-4 pb-6">
          <figure className="mx-auto max-w-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/pages/solution-finder-hero.png"
              alt="Two people smiling together at a bright desk, solving a money question on a laptop"
              className="w-full rounded-2xl border shadow-md"
              loading="lazy"
            />
            <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
              A concrete plan for your situation — instant answer if we cover it, a human reply
              within two business days if we don&apos;t.
            </figcaption>
          </figure>
        </section>

        <section className="px-4 pb-6">
          <SolutionFinder />
        </section>

        <section className="px-4 pb-12">
          <div className="mx-auto max-w-2xl space-y-3">
            <h2 className="text-2xl font-extrabold tracking-tight">Questions people ask us</h2>
            <Accordion type="single" collapsible>
              {FAQ_ITEMS.map((f, i) => (
                <AccordionItem key={i} value={`sf-faq-${i}`}>
                  <AccordionTrigger className="text-left text-[17px] font-medium sm:text-lg">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-lg leading-[1.9] text-foreground/90">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="pt-2 text-[13px] leading-5 text-muted-foreground">{FTC_DISCLOSURE}</p>
          </div>
        </section>

        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
