// FILE LOCATION: src/app/finder/page.tsx — the Expat Money Finder page.
// Static page hosting the 4-question quiz (client component in
// src/components/site/finder.tsx). The quiz result recommends providers by fit,
// links to matched guides and captures an email tagged with the visitor's
// profile — the conversion layer of the site (see the extension plan, Phase 1).
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { FinderQuiz } from "@/components/site/finder";

const FINDER_TITLE = "Expat Money Finder — Your Money Setup in 60 Seconds";
const FINDER_DESCRIPTION =
  "Answer 4 quick questions and get a personalized money stack for your life abroad: the right multi-currency account, the cheapest way to receive or send money, beginner-friendly investing and the guides that match your exact situation.";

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
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight" aria-label={`${SITE.name} — home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" aria-hidden className="size-8 shrink-0" />
            <span className="text-sm sm:text-base">{SITE.name}</span>
          </Link>
          <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Home
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="px-4 pb-4 pt-10">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Find your money setup in 60 seconds
            </h1>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Four quick questions about your country, your situation, your priority and your
              monthly volume. You get a personalized money stack — the account to open first, the
              cheapest way to receive or send money, beginner-friendly investing options — plus the
              guides that match your answers.
            </p>
          </div>
        </section>
        <section className="px-4 pb-12">
          <FinderQuiz />
        </section>
        <section className="px-4 pb-12">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-lg font-bold tracking-tight">How these recommendations work</h2>
            {HOW_IT_WORKS.map((item, i) => (
              <div key={item.title} className="rounded-lg border border-border p-4">
                <p className="text-sm font-semibold">
                  {i + 1}. {item.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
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
