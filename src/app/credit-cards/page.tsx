// FILE LOCATION: src/app/credit-cards/page.tsx — "Credit cards & savings
// accounts for newcomers" comparison hub (owner request, Jan 2027): a special
// guide that compares card types and savings rates (taux) for people starting
// fresh abroad, with the partner CTAs wired through AffiliateButton (official
// URLs until each program ID is replaced — see src/lib/data/affiliates.ts).
// Figures are deliberately conservative: rates are quoted as "checked
// January 2027" ranges and every CTA sends the reader to the provider's
// official page before any application.
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { AffiliateButton } from "@/components/site/affiliate-button";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";

const CARDS_TITLE =
  "Credit Cards & Savings Accounts for Newcomers — Compare Cards, Rates and Fees (2027)";
const CARDS_DESCRIPTION =
  "A newcomer-first comparison of credit cards and savings accounts in the US, UK and EU: which card type fits your first year, what the top savings accounts pay as of January 2027, and the fees that quietly eat your money.";

export const metadata: Metadata = {
  title: CARDS_TITLE,
  description: CARDS_DESCRIPTION,
  alternates: { canonical: "/credit-cards" },
  openGraph: {
    title: CARDS_TITLE,
    description: CARDS_DESCRIPTION,
    url: "/credit-cards",
    siteName: SITE.name,
    type: "website",
    locale: SITE.locale,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: CARDS_TITLE,
    description: CARDS_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const cardsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/credit-cards#webpage`,
      name: CARDS_TITLE,
      url: `${SITE.url}/credit-cards`,
      description: CARDS_DESCRIPTION,
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Credit cards & savings for newcomers", item: `${SITE.url}/credit-cards` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do credit cards build credit if I always pay in full?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Your file grows from on-time payments and low utilization, not from paying interest. Paying the full statement balance every month avoids interest while still reporting a positive history to the bureaus.",
          },
        },
        {
          "@type": "Question",
          name: "Can I get a US credit card without a Social Security number?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some issuers accept an ITIN or a passport instead, and secured cards or credit unions are the usual entry point for applicants without an SSN. Always confirm the current document requirements on the issuer's official eligibility page before applying.",
          },
        },
        {
          "@type": "Question",
          name: "How much should my savings earn in 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "In the US, the top of the online market paid around 4% to 5% APY in January 2027 while the FDIC national average sat near 0.43% — more than ten times less. UK and EU rates follow the same logic: compare easy-access offers on protected marketplaces rather than accepting your current bank's default rate.",
          },
        },
        {
          "@type": "Question",
          name: "Is my money protected if the bank fails?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Deposit insurance covers you per bank, per person: up to $250,000 in the US (FDIC), £85,000 in the UK (FSCS) and €100,000 in the EU (DGSD). Accounts opened through a savings marketplace keep the protection of the underlying bank holding your money.",
          },
        },
        {
          "@type": "Question",
          name: "Do you earn money from this page?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some links are partner links: if you open an account through them we may earn a commission at no extra cost to you. Until a partnership is active, our buttons simply point to the provider's official website. Rankings and opinions stay editorial — see How we test.",
          },
        },
      ],
    },
  ],
};

type CardRow = {
  cardType: string;
  bestFor: string;
  whatItNeeds: string;
  watchOut: string;
};

const CARD_TABLE: CardRow[] = [
  {
    cardType: "Secured card (US)",
    bestFor: "Your very first US credit file — a refundable deposit (often $200+) becomes your limit",
    whatItNeeds: "A deposit, an ID and often an ITIN or SSN; most issuers check little else",
    watchOut: "Some charge annual or program fees — pick a no-fee card with a stated upgrade-review path",
  },
  {
    cardType: "Builder card (UK)",
    bestFor: "A first UK credit file when mainstream banks decline you for having no history",
    whatItNeeds: "UK address, bank account and being on the electoral roll — limits start small",
    watchOut: "Higher APRs and monthly fees on some specialist cards; never carry a balance on one",
  },
  {
    cardType: "Multi-currency debit card (global)",
    bestFor: "Spending in several currencies at once without FX mark-ups, from day one",
    whatItNeeds: "No local credit history — identity verification only; this is a spending card, not credit",
    watchOut: "It does not build credit; weekend FX surcharges and ATM caps vary by provider",
  },
  {
    cardType: "Rewards / travel card (later)",
    bestFor: "Year two: cash back or miles on spending you already do, once a file exists",
    whatItNeeds: "Roughly 6–12 months of clean history in the US/UK; income proof in the EU",
    watchOut: "Annual fees, foreign-transaction fees of 0–3% on non-travel cards, and teaser rewards",
  },
];

type SavingsRow = {
  provider: string;
  apy: string;
  minimum: string;
  protection: string;
};

// Rates checked January 2027 from public market rankings (Investopedia's
// December 24, 2026 survey and the banks' own pages). They move with the Fed —
// the copy always sends the reader to the provider's official page to confirm.
const SAVINGS_TABLE: SavingsRow[] = [
  {
    provider: "Axos Bank",
    apy: "Up to 5.00% APY — limited-time offer for qualifying new customers",
    minimum: "Low; some tiers need recurring deposits",
    protection: "FDIC up to $250,000",
  },
  {
    provider: "Chime",
    apy: "Up to 5.00% APY — limited-time, on eligible balances",
    minimum: "$0; works through the Chime app",
    protection: "FDIC up to $250,000 via partner banks",
  },
  {
    provider: "SoFi",
    apy: "Up to 5.00% on the first $20,000 with qualifying activity; 3.50% on the rest",
    minimum: "$0",
    protection: "FDIC up to $250,000 via partner banks",
  },
  {
    provider: "Synchrony Bank",
    apy: "About 4.00% APY, no qualifying activity required",
    minimum: "$0",
    protection: "FDIC up to $250,000",
  },
];

const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "Do credit cards build credit if I always pay in full?",
    a: "Yes — that is exactly how you should use one. Your file grows from on-time payments and keeping utilization low, not from paying interest. Paying the full statement balance every month costs you nothing extra while still reporting a clean history.",
  },
  {
    q: "Can I get a US credit card without a Social Security number?",
    a: "Some issuers accept an ITIN or even a passport, and secured cards plus credit unions are the usual entry point when you have no SSN yet. Requirements change often, so confirm on the issuer's official eligibility page before you apply — and apply to one issuer at a time.",
  },
  {
    q: "How much should my savings actually earn in 2027?",
    a: "In the US, the top of the online market paid roughly 4–5% APY in January 2027, while the FDIC national average sat near 0.43% — more than ten times less. The gap is the whole point of this page: park your buffer where it is both high-yield and protected, and re-check the rate every few months.",
  },
  {
    q: "Is my money protected if the bank fails?",
    a: "Deposit insurance applies per bank, per person: up to $250,000 in the US (FDIC), £85,000 in the UK (FSCS) and €100,000 in the EU (DGSD). If you open savings through a marketplace, the money sits at the partner bank and keeps that bank's protection.",
  },
  {
    q: "Do you earn money from this page?",
    a: "Some links are partner links — if you open an account through them, we may earn a commission at no extra cost to you. While a partnership is not active yet, our buttons simply point to the provider's official website. That never influences what we recommend; the method is public on How we test.",
  },
];

export default function CreditCardsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cardsJsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 pb-6 pt-10">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Credit, cards &amp; savings
              </p>
              <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                Credit cards &amp; savings accounts for newcomers
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                One page, two decisions every newcomer gets wrong: which card actually fits your
                first year, and where your savings should sit while you build a life abroad. Rates
                below were checked in January 2027 — every button sends you to the provider&apos;s
                official page to confirm today&apos;s numbers before you apply.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-2">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-xl border border-primary/30 bg-primary/5 p-4 text-xs leading-6 text-muted-foreground">
              <p>{FTC_DISCLOSURE}</p>
              <p className="mt-2">{NO_ADVICE_NOTICE}</p>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-2">
          <Reveal>
            <figure className="mx-auto max-w-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/credit-cards-hero.png"
                alt="Two credit cards standing next to a glass jar of coins and a small green plant on a wooden desk in warm sunlight"
                className="w-full rounded-lg border"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                A first card and a protected savings buffer are the two quiet moves that make the
                rest of your money life abroad easier. Here is how to pick both.
              </figcaption>
            </figure>
          </Reveal>
        </section>

        <section className="px-4 pb-10">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-xl border bg-card p-6">
              <h2 className="text-lg font-bold tracking-tight">The 60-second version</h2>
              <ul className="mt-3 space-y-3">
                <li className="flex gap-2 text-sm leading-7 text-muted-foreground">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    <strong className="font-semibold text-foreground">One starter card</strong> —
                    secured (US) or builder (UK) — is enough to start a credit file. Rewards cards
                    come later, and multi-currency debit cards solve spending, not credit.
                  </span>
                </li>
                <li className="flex gap-2 text-sm leading-7 text-muted-foreground">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    <strong className="font-semibold text-foreground">Your buffer belongs in a
                    high-yield, deposit-protected account.</strong> The US market top paid about
                    4–5% APY in January 2027 versus a 0.43% national average — on $5,000 that gap
                    is roughly $180 a year doing nothing.
                  </span>
                </li>
                <li className="flex gap-2 text-sm leading-7 text-muted-foreground">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    <strong className="font-semibold text-foreground">Fees beat features.</strong>{" "}
                    An annual fee, a 3% foreign-transaction fee or a &quot;free&quot; account
                    paying 0.1% will quietly outcost any welcome bonus you are chasing.
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-8">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <h2 className="text-xl font-bold tracking-tight">
                Which credit card fits your first year?
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Newcomers do not get &quot;better or worse&quot; cards — they get a different
                starting line. In the US you have no file at all, so the secured route is the
                mechanical fix. In the UK the file exists but is thin, so specialist builder cards
                plus the electoral roll do the work. In much of the EU, everyday banking is
                debit-first and &quot;credit building&quot; simply means running a clean account
                for a few months.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Card type</th>
                      <th className="px-4 py-3 font-semibold">Best for</th>
                      <th className="px-4 py-3 font-semibold">What it needs</th>
                      <th className="px-4 py-3 font-semibold">Watch out for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CARD_TABLE.map((row) => (
                      <tr key={row.cardType} className="border-t align-top">
                        <td className="px-4 py-3 font-semibold text-foreground">{row.cardType}</td>
                        <td className="px-4 py-3 leading-6 text-muted-foreground">{row.bestFor}</td>
                        <td className="px-4 py-3 leading-6 text-muted-foreground">{row.whatItNeeds}</td>
                        <td className="px-4 py-3 leading-6 text-muted-foreground">{row.watchOut}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground sm:hidden">
                <span aria-hidden>←</span> Slide the table sideways to see every column{" "}
                <span aria-hidden>→</span>
              </p>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-10">
          <Reveal>
            <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
                <p className="text-sm font-semibold text-foreground">
                  Building a US file? Pair the card with a credit-builder loan
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  A small installment account reported to all three bureaus adds the second
                  ingredient (a mix of credit types) that a card alone cannot give.
                </p>
                <AffiliateButton
                  partnerId="self"
                  label="See credit-builder accounts"
                  variant="outline"
                  className="mt-3"
                />
              </div>
              <div className="rounded-xl border p-4">
                <p className="text-sm font-semibold text-foreground">
                  Spending in several currencies? Start with a multi-currency card
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Wise gives you local account details and mid-market-rate spending from day one —
                  no credit history involved, no FX mark-up on card payments.
                </p>
                <AffiliateButton
                  partnerId="wise"
                  label="Open a multi-currency account"
                  variant="outline"
                  className="mt-3"
                />
              </div>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-2">
          <Reveal>
            <figure className="mx-auto max-w-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/credit-cards-savings.png"
                alt="Stacks of coins next to a calculator and a notebook on a wooden table in warm morning light"
                className="w-full rounded-lg border"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                Savings rates checked January 2027. The spread between the market top and the
                national average is the easiest money a newcomer will ever make or miss.
              </figcaption>
            </figure>
          </Reveal>
        </section>

        <section className="px-4 pb-8">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <h2 className="text-xl font-bold tracking-tight">
                Savings accounts: what your first buffer should earn
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                A savings account is not about loyalty — it is about the rate, the access rules and
                the deposit protection. The US online market paid up to about 5.00% APY at the very
                top in January 2027 (limited-time offers with conditions), solid no-strings
                accounts sat near 4%, and the FDIC national average was 0.43%. Whatever the
                country: never leave a real buffer in the default account your bank opened for you.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">US account (examples)</th>
                      <th className="px-4 py-3 font-semibold">Rate, January 2027</th>
                      <th className="px-4 py-3 font-semibold">Minimum</th>
                      <th className="px-4 py-3 font-semibold">Protection</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SAVINGS_TABLE.map((row) => (
                      <tr key={row.provider} className="border-t align-top">
                        <td className="px-4 py-3 font-semibold text-foreground">{row.provider}</td>
                        <td className="px-4 py-3 leading-6 text-muted-foreground">{row.apy}</td>
                        <td className="px-4 py-3 leading-6 text-muted-foreground">{row.minimum}</td>
                        <td className="px-4 py-3 leading-6 text-muted-foreground">{row.protection}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground sm:hidden">
                <span aria-hidden>←</span> Slide the table sideways to see every column{" "}
                <span aria-hidden>→</span>
              </p>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                Rates move with the central bank and with each offer&apos;s small print. Before
                applying, confirm today&apos;s rate on the bank&apos;s official page:{" "}
                <a
                  href="https://www.axosbank.com"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Axos Bank
                </a>
                ,{" "}
                <a
                  href="https://www.chime.com"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Chime
                </a>
                ,{" "}
                <a
                  href="https://www.synchrony.com"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Synchrony
                </a>{" "}
                — and the{" "}
                <a
                  href="https://www.fdic.gov"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  FDIC
                </a>{" "}
                national averages for context.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-10">
          <Reveal>
            <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
                <p className="text-sm font-semibold text-foreground">
                  US buffer? SoFi pays a boosted rate with qualifying activity
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  One app for savings, spending and the boost conditions — check the current APY
                  and what triggers it before you move money.
                </p>
                <AffiliateButton
                  partnerId="sofi"
                  label="Check SoFi's current rate"
                  variant="outline"
                  className="mt-3"
                />
              </div>
              <div className="rounded-xl border p-4">
                <p className="text-sm font-semibold text-foreground">
                  UK or EU? Compare protected banks in one place
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Raisin lists savings offers from many protected banks across the US, UK and EU —
                  your money keeps the underlying bank&apos;s deposit guarantee.
                </p>
                <AffiliateButton
                  partnerId="raisin"
                  label="Compare savings offers"
                  variant="outline"
                  className="mt-3"
                />
              </div>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-10">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-xl border bg-card p-6">
              <h2 className="text-lg font-bold tracking-tight">
                The order that works: cards and savings together
              </h2>
              <ol className="mt-3 space-y-3">
                <li className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    1
                  </span>
                  <span>
                    <strong className="font-semibold text-foreground">Open the starter card
                    first</strong> — secured in the US, builder in the UK — and put one small
                    recurring payment on it. This is what starts the file; nothing else matters
                    until this exists.
                  </span>
                </li>
                <li className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    2
                  </span>
                  <span>
                    <strong className="font-semibold text-foreground">Move the buffer to a
                    high-yield, protected account</strong> in the same week. Emergency money that
                    earns 0.4% instead of 4–5% is a silent monthly loss you pay for nothing.
                  </span>
                </li>
                <li className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    3
                  </span>
                  <span>
                    <strong className="font-semibold text-foreground">Keep spending
                    multi-currency and fee-flat</strong> while the file matures. After 6–12 months,
                    graduate to a rewards or travel card and keep the first account open — its age
                    is now part of your score.
                  </span>
                </li>
              </ol>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-10">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-xl border bg-card p-6">
              <h2 className="text-lg font-bold tracking-tight">Questions newcomers actually ask</h2>
              <div className="mt-4 space-y-5">
                {FAQ_ITEMS.map((item) => (
                  <div key={item.q}>
                    <h3 className="text-sm font-semibold text-foreground">{item.q}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-14">
          <Reveal>
            <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
              <Link
                href="/guides/first-credit-card-newcomer-no-credit-history"
                className="rounded-xl border border-primary/30 bg-primary/5 p-4 transition-colors hover:border-primary/60"
              >
                <span className="block text-sm font-semibold text-primary">
                  Your first credit card as a newcomer — the full guide
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                  The right card type per region, the 90-day plan, and the five costly mistakes.
                </span>
              </Link>
              <Link
                href="/credit-score"
                className="rounded-xl border border-primary/30 bg-primary/5 p-4 transition-colors hover:border-primary/60"
              >
                <span className="block text-sm font-semibold text-primary">
                  Where your credit score lives, country by country
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                  The registries behind US, UK, DE, FR and NL scores — and how to check yours free.
                </span>
              </Link>
              <Link
                href="/guides/credit-builder-loan-newcomer-us-uk"
                className="rounded-xl border p-4 transition-colors hover:border-primary/50"
              >
                <span className="block text-sm font-semibold">
                  Credit-builder loans: credit without a card
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                  How small installment accounts feed a US or UK file when a card is out of reach.
                </span>
              </Link>
              <Link
                href="/guides/us-credit-score-from-zero-newcomer-guide"
                className="rounded-xl border p-4 transition-colors hover:border-primary/50"
              >
                <span className="block text-sm font-semibold">
                  Build a US credit score from zero
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                  The 5-step ladder: secured card, credit-builder loan, authorized user, rent
                  reporting — in order.
                </span>
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
