// FILE LOCATION: src/app/how-we-test/page.tsx — standalone "How We Test" page.
// The TrustSection component is imported from src/components/site/sections.tsx.
// This page is statically rendered and listed in the sitemap.
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { TrustSection } from "@/components/site/sections";
import { NewsletterSection } from "@/components/site/newsletter";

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
        <TrustSection />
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
