// FILE LOCATION: src/app/guides/page.tsx — hub page listing every guide.
// The sitemap already advertises /guides (priority 0.9); this page makes the
// URL real, gives crawlers a clean section landing page and strengthens
// internal linking. Reuses GuidesSection so the card design always matches
// the homepage guide grid.
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { GuidesSection } from "@/components/site/guides";
import { NewsletterSection } from "@/components/site/newsletter";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";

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
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 pb-4 pt-10">
          <Reveal><div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
              Every guide, on one page
            </h1>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              This is the complete guide library of {SITE.name}. Each guide answers one specific
              question that comes up when you start your money life abroad — opening a US or UK
              bank account without credit history, sending money home without hidden fees, choosing
              a multi-currency account, getting paid as a remote freelancer or investing your first
              dollars. Every page is tested against official provider documentation and updated as
              rules change.
            </p>
            <p className="mt-4 text-base text-muted-foreground">
              New here?{" "}
              <Link
                href="/finder"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                Take the 60-second Money Finder
              </Link>{" "}
              and get a personalized money stack before you dive into the guides.
            </p>
          </div></Reveal>
        </section>
        <section className="px-4 pb-2">
          <Reveal>
            <figure className="mx-auto max-w-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/guides-hero.png"
                alt="A bright desk with an open laptop, a neat stack of guide notebooks, a passport and a cup of coffee"
                className="w-full rounded-2xl border shadow-md"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                23 guides, one question each: banking, transfers, cards, credit, insurance, taxes
                and investing — written for your first months abroad.
              </figcaption>
            </figure>
          </Reveal>
        </section>
        <GuidesSection />
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
