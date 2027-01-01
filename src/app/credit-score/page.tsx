// FILE LOCATION: src/app/credit-score/page.tsx — "Your credit score, country
// by country" resource page (Crédit Karma P1 transposition from the roadmap).
// Answers the single most-searched newcomer question ("check credit score")
// per country: the local registries, how to check for free, and how long the
// first score realistically takes. Every figure is deliberately conservative
// and cross-checked against the two credit guides; no issuer offers, no
// partnership links — official sources only.
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";

const SCORE_TITLE = "Your Credit Score, Country by Country — US, UK, DE, FR, NL (2027)";
const SCORE_DESCRIPTION =
  "How credit scores work for newcomers in the US, UK, Germany, France and the Netherlands: the local registries, how to check your score for free, and how long your first score really takes to appear.";

export const metadata: Metadata = {
  title: SCORE_TITLE,
  description: SCORE_DESCRIPTION,
  alternates: { canonical: "/credit-score" },
  openGraph: {
    title: SCORE_TITLE,
    description: SCORE_DESCRIPTION,
    url: "/credit-score",
    siteName: SITE.name,
    type: "website",
    locale: SITE.locale,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: SCORE_TITLE,
    description: SCORE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const scoreJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/credit-score#webpage`,
      name: SCORE_TITLE,
      url: `${SITE.url}/credit-score`,
      description: SCORE_DESCRIPTION,
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Your credit score, country by country", item: `${SITE.url}/credit-score` },
      ],
    },
  ],
};

type CountryRow = {
  country: string;
  registries: string;
  checkFree: string;
  timing: string;
};

const COUNTRY_TABLE: CountryRow[] = [
  {
    country: "United States",
    registries: "Equifax · Experian · TransUnion (FICO and VantageScore models)",
    checkFree: "Free weekly reports from all three bureaus at AnnualCreditReport.com — the official, no-card-needed source. Many banks and card issuers also display a FICO or VantageScore free in their app.",
    timing: "About 6 months after your first reported account (a secured card or credit-builder loan) for a FICO score; some VantageScore models can score earlier.",
  },
  {
    country: "United Kingdom",
    registries: "Experian UK · Equifax UK · TransUnion UK — each with its own scale",
    checkFree: "The statutory report is free from each agency, and the big free score apps cover all three (ClearScore, Credit Karma UK, MoneySavingExpert Credit Club).",
    timing: "Weeks to about 3 months after your first account — being on the electoral roll at your current address is what unlocks the strongest file.",
  },
  {
    country: "Germany",
    registries: "SCHUFA (its internal scale runs 100 = best to 500 = worst, shown as a probability)",
    checkFree: "One free Eigenauskunft (self-disclosure) per year from SCHUFA — your data disclosure right. Many banks also show the SCHUFA Basisscore in their portal.",
    timing: "A few months of normal banking activity (account, debit card, phone contract) builds the record; there is no 'zero' panic — clean behavior is what counts.",
  },
  {
    country: "France",
    registries: "No everyday credit score — Banque de France keeps the FICP, which lists payment incidents only",
    checkFree: "You can ask the Banque de France whether you are listed (FICP) — it is free. French banks judge by how your account actually runs.",
    timing: "Not applicable in the score sense: keep the account clean (no overdraft incidents) and banks see a healthy customer, not a number.",
  },
  {
    country: "Netherlands",
    registries: "BKR (Bureau Krediet Registratie) — credits of roughly €250 or more running 3+ months are registered",
    checkFree: "You have the right to see your own BKR data; the first inspection each year is free via the BKR website.",
    timing: "Registrations start as soon as a qualifying credit begins — and since positive data is also recorded, a well-managed credit helps you, it does not punish you.",
  },
];

const COUNTRY_SECTIONS: { id: string; title: string; paragraphs: string[] }[] = [
  {
    id: "us",
    title: "United States — three bureaus, one 6-month runway",
    paragraphs: [
      "The US runs on two scoring families — FICO (used in the vast majority of lending decisions) and VantageScore — computed from files held by three bureaus: Equifax, Experian and TransUnion. As a newcomer you do not have a bad score; you have no file at all, which lenders read as 'unknown'. The fix is mechanical, not financial gymnastics: get one account that reports to all three bureaus (a secured card is the classic route) and run it cleanly.",
      "Check your reports free, forever, at AnnualCreditReport.com — the only federally authorized source, with weekly access since reports became permanently free. The score itself is displayed free inside many banking apps. Expect your first FICO score roughly 6 months after your first reported account; until then, focus on the inputs (on-time payments, low utilization) rather than the number.",
    ],
  },
  {
    id: "uk",
    title: "United Kingdom — the electoral roll is the master switch",
    paragraphs: [
      "Three agencies hold UK files — Experian, Equifax and TransUnion — and each scores on its own scale, so comparing numbers across apps is meaningless; track your trend within one app instead. The statutory report from each agency is free by law, and the free score apps (ClearScore for Equifax, Credit Karma UK for TransUnion, MSE Credit Club for Experian) make weekly checks effortless.",
      "Two newcomer-specific levers matter more than anything else: registering on the electoral roll at your current address (the single biggest file-strengthener), and reporting your rent through a service such as CreditLadder or Canopy so the biggest monthly payment you make actually feeds your file. First usable file: weeks to about 3 months.",
    ],
  },
  {
    id: "de",
    title: "Germany — SCHUFA, the record that starts with your bank account",
    paragraphs: [
      "Germany's SCHUFA is less a 'score you chase' and more a payment-probability record that starts quietly building the moment you open a bank account, take a phone contract or use a card. Its internal scale runs from 100 (best) to 500 (worst), expressed as a percentage probability. Newcomers usually start neutral-to-good — the danger is not inexperience, it is application stacking (every SCHUFA inquiry is visible to the next lender).",
      "You are entitled to one free Eigenauskunft (self-disclosure) per year — request it directly from SCHUFA, check every entry, and dispute anything wrong in writing. A few months of normal, clean banking activity is all the runway your file needs before your own bank will consider a credit card.",
    ],
  },
  {
    id: "fr",
    title: "France — no everyday score, but a watchlist you must stay off",
    paragraphs: [
      "France is the outlier: there is no consumer credit score consulted in daily banking. What exists is the FICP, the Banque de France's register of payment incidents — being listed there is the French equivalent of a very bad score, and it is what actually blocks credit. You can ask the Banque de France whether you are listed, free, at any time.",
      "Practically, French banks decide on account behavior: income arriving, no overdraft incidents, reasonable card use. A newcomer with a clean account for a few months is in a stronger position than the word 'no score' suggests — just never let the account slip into unmanaged overdraft.",
    ],
  },
  {
    id: "nl",
    title: "Netherlands — BKR, where a registered credit is also a good credit",
    paragraphs: [
      "The Dutch BKR register (in Tiel) records credits of roughly €250 or more that run for 3 months or longer — from a phone subscription plan to a mortgage. Registration itself is not a problem: since positive lending data is also recorded, a well-managed credit improves your standing. What hurts is arrears — those are flagged and stay visible for years after settlement.",
      "You have the right to inspect your own BKR data, with the first access each year free through the BKR website. Check it once after your first Dutch credit is registered: confirm the amounts, the dates, and that the status codes are correct — errors happen, and you can have them corrected.",
    ],
  },
];

const MISTAKES = [
  "Applying everywhere at once — in the US and Germany each application leaves a visible trace on an empty file; in the UK repeated refusals push your score down.",
  "Maxing the small limit on a secured or credit-builder card — utilization above 30% is read as stress; small spending paid in full builds faster than big spending carried over.",
  "Closing the first card once you 'graduate' — the account's age is part of your file; keep it open with a tiny recurring payment.",
  "Confusing reports with scores — the free report is the source of truth (errors live there); the score is just a weather forecast of it.",
  "Assuming one country's number means anything in another — scores are national; moving countries means starting the ladder again, on purpose and in order.",
];

export default function CreditScorePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scoreJsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 pb-6 pt-10">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Credit score basics
              </p>
              <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Your credit score, country by country
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                Where your score lives in the US, UK, Germany, France and the Netherlands, how to
                check it for free (official sources only), and how long the first score really
                takes to appear. No sign-ups, no card details, no paid monitoring — the free
                routes are the right routes.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-2">
          <Reveal>
            <figure className="mx-auto max-w-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/credit-score-hero.png"
                alt="A credit card standing upright against a staircase of ascending wooden blocks in the sunlight"
                className="w-full rounded-lg border"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                A credit score is just a history that grows block by block. Here is where each
                country keeps it — and how to start yours for free.
              </figcaption>
            </figure>
          </Reveal>
        </section>

        <section className="px-4 pb-10">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <div className="overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[640px] text-left text-base">
                  <thead className="bg-muted/60 text-sm uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Country</th>
                      <th className="px-4 py-3 font-semibold">Where it lives</th>
                      <th className="px-4 py-3 font-semibold">Check it free</th>
                      <th className="px-4 py-3 font-semibold">First score timing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COUNTRY_TABLE.map((row) => (
                      <tr key={row.country} className="border-t align-top">
                        <td className="px-4 py-3 font-semibold text-foreground">{row.country}</td>
                        <td className="px-4 py-3.5 leading-7 text-muted-foreground">{row.registries}</td>
                        <td className="px-4 py-3.5 leading-7 text-muted-foreground">{row.checkFree}</td>
                        <td className="px-4 py-3.5 leading-7 text-muted-foreground">{row.timing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Phones: the table is wider than the screen and scrolls inside
                  its box — say so, or the last columns stay undiscovered. */}
              <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground sm:hidden">
                <span aria-hidden>←</span> Slide the table sideways to see every column{" "}
                <span aria-hidden>→</span>
              </p>
            </div>
          </Reveal>
          <p className="mx-auto mt-3 max-w-3xl text-[13px] leading-5 text-muted-foreground">
            Scales, thresholds and free-access rules are public and stable, but agencies update
            their websites — the official links in each section below always beat any third-party
            summary, including ours.
          </p>
        </section>

        {COUNTRY_SECTIONS.map((section, i) => (
          <section key={section.id} className="px-4 pb-8">
            <Reveal delay={i * 90}>
              <div className="mx-auto max-w-3xl rounded-2xl border bg-card p-6 sm:p-7">
                <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">{section.title}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-3.5 text-base leading-[1.8] text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          </section>
        ))}

        <section className="px-4 pb-10">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-2xl border bg-card p-6 sm:p-7">
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Five mistakes that slow a first score down
              </h2>
              <ul className="mt-4 space-y-3.5">
                {MISTAKES.map((m) => (
                  <li key={m.slice(0, 32)} className="flex gap-3 text-base leading-7 text-muted-foreground">
                    <span aria-hidden className="mt-3 size-2 shrink-0 rounded-full bg-primary" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-14">
          <Reveal>
            <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
              <Link
                href="/guides/us-credit-score-from-zero-newcomer-guide"
                className="rounded-2xl border border-primary/30 bg-primary/5 p-5 transition-colors hover:border-primary/60"
              >
                <span className="block text-base font-semibold text-primary">
                  Build a US credit score from zero — the 5-step ladder
                </span>
                <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">
                  Secured cards, credit-builder loans, authorized user, rent reporting — in the
                  order that works, with checked figures.
                </span>
              </Link>
              <Link
                href="/guides/first-credit-card-newcomer-no-credit-history"
                className="rounded-2xl border border-primary/30 bg-primary/5 p-5 transition-colors hover:border-primary/60"
              >
                <span className="block text-base font-semibold text-primary">
                  Your first credit card as a newcomer (US, UK &amp; EU)
                </span>
                <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">
                  The right card type per region, the 90-day plan, and the five costly mistakes.
                </span>
              </Link>
              <Link
                href="/finder"
                className="rounded-2xl border p-5 transition-colors hover:border-primary/50"
              >
                <span className="block text-base font-semibold">Find my first-card route</span>
                <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">
                  Four questions — your country, your situation — and you get the card category
                  with the realistic approval odds for your case.
                </span>
              </Link>
              <Link
                href="/guides"
                className="rounded-2xl border p-5 transition-colors hover:border-primary/50"
              >
                <span className="block text-base font-semibold">Browse all guides</span>
                <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">
                  Banking, cards, transfers and investing for newcomers — updated regularly.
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
