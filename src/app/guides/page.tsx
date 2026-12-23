// FILE LOCATION: src/app/guides/page.tsx — hub page listing every guide.
// The sitemap already advertises /guides (priority 0.9); this page makes the
// URL real, gives crawlers a clean section landing page and strengthens
// internal linking. Reuses GuidesSection so the card design always matches
// the homepage guide grid.
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { GuidesSection } from "@/components/site/guides";
import { NewsletterSection } from "@/components/site/newsletter";

const HUB_TITLE = "All Guides — Banking, Transfers & Investing for New Arrivals";
const HUB_DESCRIPTION =
  "The complete Expat Money Lab guide library in one place: no-credit-history bank accounts in the US and UK, hidden transfer fees vs Wise, cheap remittances, multi-currency accounts for nomads, getting paid as a remote freelancer and investing your first dollars.";

export const metadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    url: "/guides",
    siteName: SITE.name,
    type: "website",
    locale: SITE.locale,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const hubJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE.url}/guides#webpage`,
      name: HUB_TITLE,
      url: `${SITE.url}/guides`,
      description: HUB_DESCRIPTION,
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/guides` },
      ],
    },
  ],
};

export default function GuidesHubPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd) }}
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
        <section className="px-4 pb-2 pt-10">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Every guide, on one page
            </h1>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              This is the complete guide library of {SITE.name}. Each guide answers one specific
              question that comes up when you start your money life abroad — opening a US or UK
              bank account without credit history, sending money home without hidden fees, choosing
              a multi-currency account, getting paid as a remote freelancer or investing your first
              dollars. Every page is tested against official provider documentation and updated as
              rules change.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              New here?{" "}
              <Link
                href="/finder"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                Take the 60-second Money Finder
              </Link>{" "}
              and get a personalized money stack before you dive into the guides.
            </p>
          </div>
        </section>
        <GuidesSection />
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
