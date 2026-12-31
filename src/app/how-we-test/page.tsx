// FILE LOCATION: src/app/how-we-test/page.tsx — standalone "How We Test" page.
// The TrustSection component is imported from src/components/site/sections.tsx.
// This page is statically rendered and listed in the sitemap.
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { TrustSection } from "@/components/site/sections";
import { NewsletterSection } from "@/components/site/newsletter";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = {
  title: "How We Test — and how we make money",
  description:
    "Our public testing method, affiliate disclosure and editorial policy: how every guide on this site is produced, verified and monetized.",
  alternates: { canonical: "/how-we-test" },
  openGraph: {
    title: `How We Test — ${SITE.name}`,
    description:
      "Our public testing method, affiliate disclosure and editorial policy: how every guide is produced, verified and monetized.",
    url: "/how-we-test",
    siteName: SITE.name,
    type: "website",
    locale: SITE.locale,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `How We Test — ${SITE.name}`,
    description:
      "Our public testing method, affiliate disclosure and editorial policy: how every guide is produced, verified and monetized.",
    images: ["/og-image.png"],
  },
};

export default function HowWeTestPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 pb-2 pt-10">
          <Reveal>
            <figure className="mx-auto max-w-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/how-we-test-hero.png"
                alt="Two smartphones side by side on a desk with debit cards, a magnifying glass and a notebook"
                className="w-full rounded-lg border"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                Same amount, two providers, real quotes — every claim on this site is checked
                against the provider&apos;s official pages before we publish it.
              </figcaption>
            </figure>
          </Reveal>
        </section>
        <TrustSection />
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
