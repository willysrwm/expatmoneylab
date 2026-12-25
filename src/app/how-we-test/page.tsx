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
        <TrustSection />
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
