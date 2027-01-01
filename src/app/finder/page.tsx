// FILE LOCATION: src/app/finder/page.tsx — the Expat Money Finder page.
// Static page hosting the 4-question quiz (client component in
// src/components/site/finder.tsx). The quiz result recommends providers by fit,
// links to matched guides and captures an email tagged with the visitor's
// profile — the conversion layer of the site (see the extension plan, Phase 1).
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { FinderQuiz } from "@/components/site/finder";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";

const FINDER_TITLE = "Expat Money Finder — Your Money Setup in 60 Seconds";
const FINDER_DESCRIPTION =
  "Answer 4 quick questions and get a personalized money stack for your life abroad: the right multi-currency account, the first-card route with approval odds, the cheapest way to receive or send money, beginner-friendly investing and the guides that match your exact situation.";

export const metadata: Metadata = {
  title: FINDER_TITLE,
  description: FINDER_DESCRIPTION,
  alternates: { canonical: "/finder" },
  openGraph: {
    title: FINDER_TITLE,
    description: FINDER_DESCRIPTION,
    url: "/finder",
    siteName: SITE.name,
    type: "website",
    locale: SITE.locale,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: FINDER_TITLE,
    description: FINDER_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const finderJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/finder#webpage`,
      name: FINDER_TITLE,
      url: `${SITE.url}/finder`,
      description: FINDER_DESCRIPTION,
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Money Finder", item: `${SITE.url}/finder` },
      ],
    },
  ],
};

const HOW_IT_WORKS = [
  {
    title: "Recommendations by fit, not by sponsorship",
    text: "Your answers select providers with a rule-based model: your country, your profile, your priority and your monthly volume. No provider can pay to appear in a result that does not fit.",
  },
  {
    title: "Only providers we have documented",
    text: "Everything recommended here is covered by one of our step-by-step guides and tested against official provider documentation — see How We Test.",
  },
  {
    title: "Free for you, transparent for us",
    text: "Some links are affiliate links: you pay nothing extra, we may earn a commission if you open an account. That is what keeps the guides free.",
  },
];

export default function FinderPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(finderJsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 pb-4 pt-10">
          <Reveal><div className="mx-auto max-w-2xl text-center">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Find your money setup in 60 seconds
            </h1>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Four quick questions about your country, your situation, your priority and your
              monthly volume. You get a personalized money stack — the account to open first, the
              first-card route with pedagogical approval odds, the cheapest way to receive or send
              money, beginner-friendly investing options — plus the guides that match your answers.
            </p>
          </div></Reveal>
        </section>
        <section className="px-4 pb-4">
          <Reveal>
            <figure className="mx-auto max-w-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/finder-hero.png"
                alt="Hands holding a smartphone with colorful quiz cards, a passport and bank cards on a cafe table"
                className="w-full rounded-lg border"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                Four questions, one plan — the Money Finder turns your situation into a starting
                stack, no sign-up needed.
              </figcaption>
            </figure>
          </Reveal>
        </section>
        <section className="px-4 pb-12">
          <Reveal><FinderQuiz /></Reveal>
        </section>
        <section className="px-4 pb-12">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-extrabold tracking-tight">How these recommendations work</h2>
            {HOW_IT_WORKS.map((item, i) => (
              <div key={item.title} className="rounded-xl border border-border p-5">
                <p className="text-base font-semibold">
                  {i + 1}. {item.title}
                </p>
                <p className="mt-1.5 text-[15px] leading-7 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
