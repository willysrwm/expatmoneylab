import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { SiteFooter } from "@/components/site/site-footer";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";

// TODO: replace with your real contact email before going live (or ask me to insert it).
const CONTACT_EMAIL = "contact@expatmoneylab.com";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE.name}`,
  description:
    "What information this site collects (newsletter emails, anonymous analytics), why, how long it is kept, and how to exercise your rights under GDPR.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy Policy — ${SITE.name}`,
    description: "What we collect, why, and your rights. Plain English, no legalese traps.",
    url: "/privacy",
    siteName: SITE.name,
    type: "website",
  },
};

const SECTIONS: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        {SITE.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is an independent publishing website that
        reviews banking, money-transfer and investing options for people starting their financial
        life abroad. This page explains what personal information we collect, why, and the rights
        you have over it. By using this site you agree to the practices described here.
      </p>
    ),
  },
  {
    heading: "What we collect",
    body: (
      <>
        <p>
          <strong>Newsletter emails.</strong> If you subscribe, we collect the email address you
          type into the signup form, plus the page you subscribed from. Nothing else is required,
          and no account is created.
        </p>
        <p>
          <strong>Anonymous usage data.</strong> We use Google Analytics 4 to count visits and
          understand which guides are useful (pages viewed, approximate country, device type,
          referring site). This data is aggregated and does not identify you by name.
        </p>
        <p>
          That is the complete list. We do not collect names, phone numbers, payment details, or
          identity documents. We never ask for them.
        </p>
      </>
    ),
  },
  {
    heading: "Why we use it (legal bases)",
    body: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          <strong>Consent</strong> — to send you the free Starter Kit and the monthly newsletter
          you explicitly requested. You can withdraw consent at any time with one click.
        </li>
        <li>
          <strong>Legitimate interest</strong> — anonymous analytics, so we know which guides to
          improve and which fees to re-check.
        </li>
      </ul>
    ),
  },
  {
    heading: "Cookies",
    body: (
      <p>
        We set no advertising or tracking cookies of our own. Google Analytics sets its own
        cookies (_ga and related) to distinguish visits; you can block them in any browser, or use
        Google&rsquo;s official opt-out. If you only read the guides without subscribing, the site
        works fully with analytics cookies blocked.
      </p>
    ),
  },
  {
    heading: "Newsletter — storage and unsubscribe",
    body: (
      <p>
        Newsletter addresses are stored with our email service provider and used solely to deliver
        the Starter Kit and the updates you signed up for. Every email contains an unsubscribe
        link; unsubscribing removes you from future sends. We do not sell, rent or trade email
        addresses — to anyone, ever.
      </p>
    ),
  },
  {
    heading: "Affiliate links",
    body: (
      <p>
        Some links on this site are affiliate links (for example to Wise, Revolut, eToro or M1
        Finance). If you click one, you leave our site: from that moment, the partner&rsquo;s own
        privacy policy and cookies apply. {FTC_DISCLOSURE}
      </p>
    ),
  },
  {
    heading: "Data sharing",
    body: (
      <p>
        We share data only with the processors needed to run this site: our hosting provider
        (Vercel), our analytics provider (Google), and our newsletter/email service provider.
        None of them may use your data for their own marketing. We will never disclose your data
        to authorities except where the law strictly requires it.
      </p>
    ),
  },
  {
    heading: "Retention",
    body: (
      <p>
        Newsletter emails are kept until you unsubscribe (then deleted within 30 days). Anonymous
        analytics are retained according to Google Analytics default settings. We keep no other
        personal data, so there is nothing else to delete.
      </p>
    ),
  },
  {
    heading: "Your rights",
    body: (
      <p>
        You have the right to access, correct, export or erase your personal data, and to object
        to or restrict its processing (GDPR for EU/EEA visitors; similar rights apply elsewhere).
        To exercise any of them, email{" "}
        <a className="font-medium text-primary underline underline-offset-2" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>{" "}
        — or simply reply to any newsletter email. We answer within 30 days at the latest.
      </p>
    ),
  },
  {
    heading: "Children",
    body: (
      <p>
        This site is aimed at adults moving abroad and is not directed at children under 16. We
        do not knowingly collect data from minors.
      </p>
    ),
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        If we change this policy, the updated version will be published on this page with a new
        date. Material changes (for example a new email provider) will also be announced in the
        newsletter.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: (
      <p>
        Questions about this policy or your data: email{" "}
        <a className="font-medium text-primary underline underline-offset-2" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
        . {NO_ADVICE_NOTICE}
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight" aria-label={`${SITE.name} — home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" aria-hidden className="size-8 shrink-0" />
            <span className="text-sm sm:text-base">{SITE.name}</span>
          </Link>
          <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Back to home
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Plain-English summary of what this site collects and what you can do about it. Last
            updated: December 2026.
          </p>

          <div className="mt-10 space-y-8">
            {SECTIONS.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold tracking-tight">{section.heading}</h2>
                <div className="mt-2 space-y-2 text-sm leading-6 text-muted-foreground">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-border/60 px-4 py-8">
        <div className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" aria-hidden className="mx-auto mb-3 size-8" />
          <p>
            {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
          </p>
          <p className="mt-2">
            © {SITE.foundedYear} {SITE.name} · Independent guides for people starting their money
            life abroad.
          </p>
        </div>
      </footer>
    </div>
  );
}

