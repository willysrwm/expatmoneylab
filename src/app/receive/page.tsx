// FILE LOCATION: src/app/receive/page.tsx — "Which bank details do you give?"
// interactive resource page. Complements the Money Finder and fee calculator:
// where those tools answer "which provider and how much", this one answers the
// receiving-side question every sender and receiver hits first — the exact
// detail formats each country's payment rails expect (ABA routing, sort code,
// IBAN, IFSC, CLABE, wallet numbers), what converts on arrival, and the route
// that fits the payer type. Same honesty rules as the rest of the site: no
// invented rates, formats only (they are public and stable), live quotes stay
// on the providers.
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/header";
import { Reveal } from "@/components/site/reveal";
import { ReceiveFinder } from "@/components/site/receive-finder";
import { FlagText } from "@/components/site/country-flag";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const RECEIVE_TITLE = "Which Bank Details Do You Give for International Payments? (2027)";
const RECEIVE_DESCRIPTION =
  "The exact bank details to give for receiving money from abroad — US routing numbers, UK sort codes, IBANs, India's IFSC, Mexico's CLABE, GCash and Maya wallet numbers — plus what converts on arrival and the route that fits your payer.";

export const metadata: Metadata = {
  title: RECEIVE_TITLE,
  description: RECEIVE_DESCRIPTION,
  alternates: { canonical: "/receive" },
  openGraph: {
    title: RECEIVE_TITLE,
    description: RECEIVE_DESCRIPTION,
    url: "/receive",
    siteName: SITE.name,
    type: "website",
    locale: SITE.locale,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: RECEIVE_TITLE,
    description: RECEIVE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const faqItems = [
  {
    q: "What details do I give to receive an international payment?",
    a: "It depends on the destination country's rails: a US account needs the bank name, account number and 9-digit ABA routing number; a UK account needs the 6-digit sort code plus account number; a eurozone account needs its IBAN; India needs the account number plus the 11-character IFSC code; Mexico uses the 18-digit CLABE; Pakistan uses an IBAN starting PK. The finder above lists them for each country, with what converts on arrival.",
  },
  {
    q: "Does the US use IBANs?",
    a: "No — the United States has no IBAN system. International senders to a US account need the routing number (ABA) and account number, and for wires, the bank's SWIFT/BIC. If a foreign form insists on an IBAN field, the bank's SWIFT code plus account details is the standard substitute.",
  },
  {
    q: "Will the money arrive in my currency or the sender's?",
    a: "In almost every destination on this page, it arrives in the local currency: dollars in the US, pounds in the UK, rupees in India (FEMA rules), pesos in Mexico and the Philippines, pounds in Egypt, rupees in Pakistan. The conversion — and its margin — happens on the provider's side before the credit, which is why comparing the local-currency amount received is the only honest comparison.",
  },
  {
    q: "Can a mobile wallet receive international transfers directly?",
    a: "In wallet-first corridors, yes: providers like Remitly and WorldRemit credit GCash and Maya wallets in the Philippines directly from abroad using the registered mobile number. Wallets are receiving doors, though — not international rails themselves; a wallet number alone does not work as a global account identifier.",
  },
  {
    q: "What details should a freelancer or remote worker give a foreign client?",
    a: "Invoice in the client's currency and give them local-grade details for your side: a multi-currency provider's receiving details (US routing, UK sort code, EUR IBAN) let a foreign employer pay you like a domestic vendor. Hold the currency and convert when you choose — that timing decision is worth more than any fee discount.",
  },
];

const receiveJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/receive#webpage`,
      name: RECEIVE_TITLE,
      url: `${SITE.url}/receive`,
      description: RECEIVE_DESCRIPTION,
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Receiving details finder", item: `${SITE.url}/receive` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

const QUICK_TABLE = [
  {
    country: "United States",
    format: "Bank name + account number + ABA routing (9 digits); SWIFT/BIC for wires",
    check: "The US has no IBAN — routing + account is the full answer",
  },
  {
    country: "United Kingdom",
    format: "Sort code (6 digits) + account number; IBAN starting GB for international senders",
    check: "The electoral-roll address must match the account",
  },
  {
    country: "Eurozone",
    format: "IBAN starting with the country code (DE, FR, NL, ES, IE…); BIC for non-SEPA",
    check: "SEPA credits inside Europe are usually free — do not pay 'international' fees for them",
  },
  {
    country: "India",
    format: "Account number + IFSC code (11 characters)",
    check: "Arrives as INR — a normal account cannot hold foreign currency (FEMA)",
  },
  {
    country: "Mexico",
    format: "CLABE (18 digits) for SPEI; debit card number for card deposits",
    check: "One wrong CLABE digit = returned transfer and a second fee",
  },
  {
    country: "Philippines",
    format: "GCash / Maya registered mobile number, or bank + account number, or pickup reference",
    check: "GCash and Maya are separate networks — confirm the brand before sending",
  },
  {
    country: "Egypt",
    format: "Bank + account number; IBAN starting EG",
    check: "Converts at the official rate — the rate moves the total more than the fee",
  },
  {
    country: "Pakistan",
    format: "IBAN starting PK (24 characters), or bank + account number",
    check: "Raast moves money onward inside Pakistan — it does not receive internationally",
  },
];

export default function ReceivePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(receiveJsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 pb-6 pt-10">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Receiving money · Free tool
              </p>
              <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                Which bank details do you give for international payments?
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                <FlagText text="Every country's payment system asks for different details — a routing number in the US, a sort code in the UK, an IBAN in Europe, an IFSC in India, a CLABE in Mexico, a mobile number for GCash." />{" "}
                Pick your country
                and your payer below: you get the exact list, what converts on arrival,
                and the route that fits your situation.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-2">
          <Reveal>
            <figure className="mx-auto max-w-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pages/receive-hero.png"
                alt="A passport and a debit card on a cozy home-office desk beside an open laptop"
                className="w-full rounded-lg border"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                The bank details you hand out — a routing number, a sort code, an IBAN — are the
                easy part. What they trigger on arrival, and what it costs you, is what this page
                explains.
              </figcaption>
            </figure>
          </Reveal>
        </section>

        <section className="px-4 pb-10">
          <Reveal delay={90}>
            <div className="mx-auto max-w-3xl">
              <ReceiveFinder />
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-10">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <h2 className="text-2xl font-extrabold tracking-tight">
                Quick reference: the eight most common destinations
              </h2>
              <div className="mt-4 overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[640px] text-left text-base">
                  <thead className="bg-muted/60 text-sm uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Country</th>
                      <th className="px-4 py-3 font-semibold">Details to give</th>
                      <th className="px-4 py-3 font-semibold">What to double-check</th>
                    </tr>
                  </thead>
                  <tbody>
                    {QUICK_TABLE.map((row) => (
                      <tr key={row.country} className="border-t align-top">
                        <td className="px-4 py-3 font-semibold text-foreground"><FlagText text={row.country} /></td>
                        <td className="px-4 py-3.5 leading-7 text-muted-foreground">{row.format}</td>
                        <td className="px-4 py-3.5 leading-7 text-muted-foreground">{row.check}</td>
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
            <div className="mx-auto max-w-3xl rounded-2xl border bg-card p-6 sm:p-7">
              <h2 className="text-2xl font-extrabold tracking-tight">Receiving details FAQ</h2>
              <Accordion type="single" collapsible className="mt-3">
                {faqItems.map((item, i) => (
                  <AccordionItem key={i} value={`rfaq-${i}`}>
                    <AccordionTrigger className="text-left text-[17px] font-medium sm:text-lg">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-lg leading-[1.9] text-foreground/90">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-14">
          <Reveal>
            <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
              <Link
                href="/guides/send-money-to-india"
                className="rounded-2xl border p-5 transition-colors hover:border-primary/50"
              >
                <span className="block text-base font-semibold">
                  <FlagText text="Corridor guides: India, Mexico, Philippines, Egypt, Pakistan & more" />
                </span>
                <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">
                  The five largest receiving countries — costs, local rails and provider picks, corridor by corridor.
                </span>
              </Link>
              <Link
                href="/guides/best-money-transfer-services-expats"
                className="rounded-2xl border p-5 transition-colors hover:border-primary/50"
              >
                <span className="block text-base font-semibold">Best ways to send money abroad (2027)</span>
                <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">
                  The six options compared — real costs, speed and which door fits which transfer.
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
