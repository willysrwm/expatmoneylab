"use client";

// FILE LOCATION: src/components/site/solution-finder.tsx — the Solution Finder
// engine ("Your Challenges. Our Solutions."). Two complementary ways in:
//
// 1. THE QUIZ — three questions (challenge / where you live / how soon) and a
//    rule-based plan builder: a "do today" first step, two follow-up steps, the
//    matched guides and the partner that fits the situation. Pure rules, no AI,
//    no invented numbers — every link points to a real guide on the site.
// 2. ASK ANYTHING — a free-text box matched against a curated Q&A index
//    (keywords → short answer + the guide that covers it). When nothing
//    matches, the question is handed to a human: a prefilled email to
//    contact@expatmoneylab.com, answered personally — the "we take your
//    question" promise from the extension plan.
//
// The homepage section deep-links here with ?c=<challenge>&p=<place>&t=<pace>;
// the component reads window.location.search on mount and preselects.
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Info, LifeBuoy, Mail, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AffiliateButton } from "./affiliate-button";
import { CountryFlag } from "./country-flag";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";

// ---------------------------------------------------------------- types

type ChallengeId =
  | "just-arrived" | "bank-account" | "receive" | "send-home" | "cut-fees"
  | "first-card" | "credit-score" | "insurance" | "get-paid" | "invest";
type PlaceId = "us" | "uk" | "de" | "fr" | "nl" | "es" | "ie" | "eu" | "other";
type PaceId = "week" | "month" | "exploring";

type Step = { title: string; detail: string };
type GuideLink = { label: string; href: string };
type Plan = {
  intro: string;
  steps: Step[];
  guides: GuideLink[];
  partner?: string;
  partnerNote?: string;
  note?: string;
};

// ---------------------------------------------------------------- data

const CHALLENGES: { id: ChallengeId; label: string }[] = [
  { id: "just-arrived", label: "I just arrived — where do I start?" },
  { id: "bank-account", label: "Open a bank account without local history" },
  { id: "receive", label: "Receive money from abroad" },
  { id: "send-home", label: "Send money home cheaper" },
  { id: "cut-fees", label: "Stop losing money on fees" },
  { id: "first-card", label: "Get my first bank card" },
  { id: "credit-score", label: "Build or check my credit score" },
  { id: "insurance", label: "Get health or travel insurance" },
  { id: "get-paid", label: "Get paid as a remote worker" },
  { id: "invest", label: "Start investing small amounts" },
];

const PLACES: { id: PlaceId; label: string; flag: string }[] = [
  { id: "us", label: "United States", flag: "us" },
  { id: "uk", label: "United Kingdom", flag: "gb" },
  { id: "de", label: "Germany", flag: "de" },
  { id: "fr", label: "France", flag: "fr" },
  { id: "nl", label: "Netherlands", flag: "nl" },
  { id: "es", label: "Spain", flag: "es" },
  { id: "ie", label: "Ireland", flag: "ie" },
  { id: "eu", label: "Another EU country", flag: "eu" },
  { id: "other", label: "Somewhere else in the world", flag: "" },
];

const PACES: { id: PaceId; label: string }[] = [
  { id: "week", label: "I need it this week" },
  { id: "month", label: "Within the next month" },
  { id: "exploring", label: "Just exploring for now" },
];

/** Country group behind a place id — drives the plan variants. */
function groupOf(place: PlaceId): "us" | "uk" | "eu" | "other" {
  if (place === "us" || place === "uk") return place;
  if (place === "other") return "other";
  return "eu";
}

const CONTACT_EMAIL = "contact@expatmoneylab.com";

// ---------------------------------------------------------------- plan builder

function buildPlan(challenge: ChallengeId, place: PlaceId, pace: PaceId): Plan {
  const g = groupOf(place);
  let plan: Plan;

  switch (challenge) {
    case "just-arrived": {
      const localGuide: GuideLink =
        g === "us"
          ? { label: "Open a US bank account, no credit history", href: "/guides/us-bank-account-new-arrivals-no-credit-history" }
          : g === "uk"
            ? { label: "Open a UK bank account, no credit history", href: "/guides/uk-bank-account-new-arrival-no-credit-history" }
            : g === "eu"
              ? { label: "Revolut without credit history", href: "/guides/revolut-without-credit-history-newcomer-guide" }
              : { label: "Multi-currency accounts for digital nomads", href: "/guides/multi-currency-account-digital-nomads" };
      plan = {
        intro: "Here is the settling-in order — banking before transfers, transfers before everything else.",
        steps: [
          {
            title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (30 minutes)",
            detail: "Open one multi-currency account — it accepts just your passport and gives you local details to receive money before any bank account exists.",
          },
          { title: "Step 2", detail: "Open a real local bank account where you settled — the guides below list the newcomer-friendly banks and their exact document lists." },
          { title: "Step 3", detail: "Set up one cheap remittance route to the people you support — price your corridor in the fee calculator before the first real transfer." },
        ],
        guides: [
          { label: "Open Wise before moving abroad", href: "/guides/open-wise-account-before-moving-abroad" },
          localGuide,
          { label: "Send money home for less, any corridor", href: "/guides/send-money-home-low-fees-any-country" },
        ],
        partner: "wise",
        partnerNote: "The multi-currency account most newcomers open first.",
      };
      break;
    }
    case "bank-account": {
      if (g === "us") {
        plan = {
          intro: "US banks are strict on identity but several accept brand-new arrivals — the order matters more than the bank.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (30 minutes)", detail: "Shortlist from the US guide — those banks accept passports and handle ITIN cases; book a branch visit or start the online form." },
            { title: "Step 2", detail: "Gather the documents: passport, proof of address (lease, utility bill, employer or university letter), and your visa or immigration papers." },
            { title: "Step 3", detail: "At the branch, open the account AND ask for the ITIN support letter if you have no SSN yet — you need both to stay in the system." },
          ],
          guides: [
            { label: "US bank account, no credit history (2026)", href: "/guides/us-bank-account-new-arrivals-no-credit-history" },
            { label: "Open Wise before moving abroad", href: "/guides/open-wise-account-before-moving-abroad" },
          ],
          partner: "wise",
          partnerNote: "Receives USD with local details while your bank application runs.",
        };
      } else if (g === "uk") {
        plan = {
          intro: "UK banks decide fast — most applications are online and answered within days, not weeks.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (30 minutes)", detail: "Start with the UK guide's shortlist — those banks accept new arrivals and let you begin online today." },
            { title: "Step 2", detail: "Prepare your passport and a proof of address — some banks also accept an employer or university letter when you just moved." },
            { title: "Step 3", detail: "Apply online; if the first bank declines (it happens with brand-new addresses), the guide lists the usual second choice." },
          ],
          guides: [
            { label: "UK bank account, no credit history (2026)", href: "/guides/uk-bank-account-new-arrival-no-credit-history" },
            { label: "Open Wise before moving abroad", href: "/guides/open-wise-account-before-moving-abroad" },
          ],
          partner: "wise",
          partnerNote: "GBP account details from day one — salary-ready before the bank replies.",
        };
      } else if (g === "eu") {
        plan = {
          intro: "In most of the EU, registration unlocks banking — get the paperwork in the right order and it flows.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (30 minutes)", detail: "Open a multi-currency account (Wise or Revolut) — day-one payments and salary reception while the local paperwork goes through." },
            { title: "Step 2", detail: "Complete your local registration first (city-hall record, Anmeldung, BSN — whatever your country requires): it unlocks most banks." },
            { title: "Step 3", detail: "Bring passport + registration + proof of address to a branch, and ask specifically for accounts open to new residents." },
          ],
          guides: [
            { label: "Revolut without credit history", href: "/guides/revolut-without-credit-history-newcomer-guide" },
            { label: "Open Wise before moving abroad", href: "/guides/open-wise-account-before-moving-abroad" },
            { label: "Multi-currency accounts for digital nomads", href: "/guides/multi-currency-account-digital-nomads" },
          ],
          partner: "wise",
          partnerNote: "Local IBAN details for several EU currencies, from your passport alone.",
        };
      } else {
        plan = {
          intro: "Outside the classic destinations, the reliable path is a portable account first, local bank second.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (30 minutes)", detail: "Open a multi-currency account with your passport — it receives money in many currencies while you learn the local banking rules." },
            { title: "Step 2", detail: "Ask two or three local banks what a new resident needs exactly — requirements vary more between cities than between banks." },
            { title: "Step 3", detail: "Keep every official document you receive (registration, residence card): each one unlocks the next financial step." },
          ],
          guides: [
            { label: "Open Wise before moving abroad", href: "/guides/open-wise-account-before-moving-abroad" },
            { label: "Multi-currency accounts for digital nomads", href: "/guides/multi-currency-account-digital-nomads" },
          ],
          partner: "wise",
        };
      }
      break;
    }
    case "receive": {
      plan = {
        intro: "Receiving money internationally is about giving payers local details — then the money arrives like a domestic payment.",
        steps: [
          { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (30 minutes)", detail: "Get local receiving details — a multi-currency account gives you US routing, UK sort code and EU IBAN instantly, with just your passport." },
          { title: "Step 2", detail: "Send payers the exact details with the receiving details finder: routing number, sort code, IBAN, IFSC or wallet number, per country." },
          { title: "Step 3", detail: "Check what converts on arrival: transfers land in your local currency at the provider's rate — compare it before your first invoice." },
        ],
        guides: [
          { label: "Which bank details do I give? (free tool)", href: "/receive" },
          { label: "Get paid as a remote worker, anywhere", href: "/guides/get-paid-remote-work-anywhere" },
          { label: "Multi-currency accounts for digital nomads", href: "/guides/multi-currency-account-digital-nomads" },
        ],
        partner: "wise",
        partnerNote: "Local account details in several currencies — the receiving workhorse.",
      };
      break;
    }
    case "send-home": {
      plan = {
        intro: "Every corridor has three fee layers — see them once and you never go back to the default route.",
        steps: [
          { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Price your corridor in the fee calculator — bank wire vs transparent provider, FX margin included. Know the real number before moving anything." },
          { title: "Step 2", detail: "Pick the delivery door your family actually uses: bank deposit, cash pickup or mobile wallet — the cheapest route is useless if the money lands where they can't reach it." },
          { title: "Step 3", detail: "Test with one small transfer and check the arrival amount against the quote — then move your regular amounts." },
        ],
        guides: [
          { label: "Send money home for less, any corridor", href: "/guides/send-money-home-low-fees-any-country" },
          { label: "Best ways to send money abroad (6 compared)", href: "/guides/best-money-transfer-services-expats" },
          { label: "Bank vs Wise, real fees", href: "/guides/wise-vs-traditional-bank-transfer-fees" },
        ],
        partner: "wise",
        partnerNote: "Transparent pricing with the mid-market rate — no hidden margin.",
      };
      break;
    }
    case "cut-fees": {
      plan = {
        intro: "The fee is rarely the line item — it's the exchange-rate margin hidden on top. Find it once, save on every transfer.",
        steps: [
          { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Find the three layers on your last transfer: the upfront fee, the FX margin, and the correspondent charges taken on arrival." },
          { title: "Step 2", detail: "Route recurring transfers through a transparent provider — published pricing, mid-market rate, no hidden margin." },
          { title: "Step 3", detail: "Keep the bank for what it does well (large local payments, mortgages) and use the cheaper rail for international money." },
        ],
        guides: [
          { label: "Bank vs Wise, real fees", href: "/guides/wise-vs-traditional-bank-transfer-fees" },
          { label: "Send money home for less, any corridor", href: "/guides/send-money-home-low-fees-any-country" },
          { label: "Best ways to send money abroad (6 compared)", href: "/guides/best-money-transfer-services-expats" },
        ],
        partner: "wise",
      };
      break;
    }
    case "first-card": {
      if (g === "us") {
        plan = {
          intro: "No credit history? The US system has a designed entry point — the secured card — and a clear graduation path.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Use your bank's debit card for now; order a free virtual card from a neo-bank for online payments while you build history." },
            { title: "Step 2", detail: "Apply for a secured credit card — a refundable deposit (typically $200–300) sets your limit, so approval odds are high by design." },
            { title: "Step 3", detail: "After 6–12 months of on-time payments, ask about graduating to an unsecured card — the first-card guide details the path." },
          ],
          guides: [
            { label: "First credit card as a newcomer (US, UK & EU)", href: "/guides/first-credit-card-newcomer-no-credit-history" },
            { label: "Build a US credit score from zero", href: "/guides/us-credit-score-from-zero-newcomer-guide" },
            { label: "Revolut without credit history", href: "/guides/revolut-without-credit-history-newcomer-guide" },
          ],
          partner: "revolut",
          partnerNote: "A working card from day one, before any credit history exists.",
        };
      } else if (g === "uk") {
        plan = {
          intro: "In the UK the card is easy — the credit file is what you start building deliberately.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Use the debit card from your UK account; register on the electoral roll if eligible — it anchors your credit file." },
            { title: "Step 2", detail: "Add a small credit-builder card (low limit) and pay it in full monthly — usage without debt." },
            { title: "Step 3", detail: "Report your rent through a reporting service to thicken the file — details in the guides below." },
          ],
          guides: [
            { label: "First credit card as a newcomer (US, UK & EU)", href: "/guides/first-credit-card-newcomer-no-credit-history" },
            { label: "Credit-builder loans for newcomers (US & UK)", href: "/guides/credit-builder-loan-newcomer-us-uk" },
            { label: "Free credit reports, US / UK / EU", href: "/guides/free-credit-report-us-uk-eu-newcomer" },
          ],
          partner: "revolut",
        };
      } else {
        plan = {
          intro: "In most of the EU, day-to-day cards don't build a US-style score — get a working card, skip the score chase.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Use your local account's card or a neo-bank card — in most of the EU this covers everything a newcomer needs." },
            { title: "Step 2", detail: "If renting requires credit history, look at rent-reporting services and your local registry extract (SCHUFA, BKR) — see the score page." },
            { title: "Step 3", detail: "Pay in full, always: interest on revolving balances is the fastest way to lose the card's benefit." },
          ],
          guides: [
            { label: "First credit card as a newcomer (US, UK & EU)", href: "/guides/first-credit-card-newcomer-no-credit-history" },
            { label: "Revolut without credit history", href: "/guides/revolut-without-credit-history-newcomer-guide" },
            { label: "Credit score, country by country", href: "/credit-score" },
          ],
          partner: "revolut",
        };
      }
      break;
    }
    case "credit-score": {
      if (g === "us") {
        plan = {
          intro: "A US score is built, not born — and the official free routes are the right routes.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Pull your free reports at AnnualCreditReport.com — the official, genuinely free route — and see what exists on you already." },
            { title: "Step 2", detail: "Seed history: a secured card, rent reporting, or becoming an authorized user — the US guide ranks them by speed." },
            { title: "Step 3", detail: "Protect it: on-time payments and low utilization matter more than anything else you'll read." },
          ],
          guides: [
            { label: "Build a US credit score from zero (5-step ladder)", href: "/guides/us-credit-score-from-zero-newcomer-guide" },
            { label: "Free credit reports, US / UK / EU", href: "/guides/free-credit-report-us-uk-eu-newcomer" },
            { label: "Credit-builder loans for newcomers", href: "/guides/credit-builder-loan-newcomer-us-uk" },
          ],
          partner: "self",
          partnerNote: "Credit-builder loans designed for thin files (US).",
        };
      } else if (g === "uk") {
        plan = {
          intro: "The UK file is built on public records — electoral roll and rent reporting do more than any paid product.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Request your free statutory report from Experian, Equifax or TransUnion — it's your legal right, no paid monitoring needed." },
            { title: "Step 2", detail: "Register on the electoral roll if eligible, and report rent through a reporting service." },
            { title: "Step 3", detail: "Add a small credit-builder product only if the file is too thin — otherwise time + on-time payments do the work." },
          ],
          guides: [
            { label: "Free credit reports, US / UK / EU", href: "/guides/free-credit-report-us-uk-eu-newcomer" },
            { label: "Credit-builder loans for newcomers (US & UK)", href: "/guides/credit-builder-loan-newcomer-us-uk" },
            { label: "First credit card as a newcomer", href: "/guides/first-credit-card-newcomer-no-credit-history" },
          ],
        };
      } else {
        plan = {
          intro: "Each EU country keeps your score somewhere different — the first step is knowing where yours lives.",
          steps: [
            { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Find your registry on the country-by-country page: SCHUFA (Germany), FICP at Banque de France (France), BKR (Netherlands)." },
            { title: "Step 2", detail: "Pull your free official extract (SCHUFA Eigenauskunft and equivalents) and correct any error — errors are common for newcomers." },
            { title: "Step 3", detail: "Build visible, reportable payment history (rent, utilities) where your country allows it." },
          ],
          guides: [
            { label: "Credit score, country by country (US, UK, DE, FR, NL)", href: "/credit-score" },
            { label: "Free credit reports, US / UK / EU", href: "/guides/free-credit-report-us-uk-eu-newcomer" },
          ],
        };
      }
      break;
    }
    case "insurance": {
      plan = {
        intro: "Insurance starts with the category, not the brand — living abroad and traveling are two different products.",
        steps: [
          { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (20 minutes)", detail: "Decide your category first: living abroad (expat health) vs traveling (per-trip policy) — the wrong category is the most common newcomer mistake." },
          { title: "Step 2", detail: "List your reality: duration, activities, pre-existing conditions, and the deductible you could actually pay." },
          { title: "Step 3", detail: "Compare subscription-style coverage (SafetyWing) against per-trip policies (World Nomads), then read the exclusions — that's where claims die." },
        ],
        guides: [
          { label: "First expat health insurance policy", href: "/guides/expat-health-insurance-first-policy-newcomer" },
          { label: "SafetyWing vs World Nomads (2026)", href: "/guides/safetywing-vs-worldnomads-newcomer-insurance" },
        ],
        partner: "safetywing",
        partnerNote: "Subscription-style coverage built for people living abroad.",
      };
      break;
    }
    case "get-paid": {
      plan = {
        intro: "Getting paid across borders is a receiving-details problem — solve it once and every invoice gets cheaper.",
        steps: [
          { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (30 minutes)", detail: "Ask your client or platform which rails they support — then open local receiving details (multi-currency account) or a freelance account to be paid like a local." },
          { title: "Step 2", detail: "Invoice in the currency you spend, not the one you earn: one known-rate conversion beats several hidden ones." },
          { title: "Step 3", detail: "Track the true cost per invoice: platform fee + withdrawal fee + FX margin — then compare the total across providers." },
        ],
        guides: [
          { label: "Get paid as a remote worker, anywhere", href: "/guides/get-paid-remote-work-anywhere" },
          { label: "Multi-currency accounts for digital nomads", href: "/guides/multi-currency-account-digital-nomads" },
          { label: "Which bank details do I give? (free tool)", href: "/receive" },
        ],
        partner: "payoneer",
        partnerNote: "Built for freelance and platform payments across borders.",
      };
      break;
    }
    case "invest": {
      plan = {
        intro: "Investing is the third step, not the first — banking and a small buffer come before any broker account.",
        steps: [
          { title: pace === "exploring" ? "Step 1 — when you're ready" : "Do today (15 minutes)", detail: "Only if banking and a small emergency buffer are done — otherwise park this tab and start with the bank-account plan above." },
          { title: "Step 2", detail: "Confirm eligibility (brokers differ by residency and tax ID) and check safety: regulator, investor-protection scheme, custody of your assets." },
          { title: "Step 3", detail: "Start boring: one broad index fund, a small automated monthly amount, no leverage, no tips." },
        ],
        guides: [
          { label: "Start investing small amounts as a newcomer", href: "/guides/start-investing-small-amounts-newcomer-broker" },
          { label: "How we test — and how we make money", href: "/how-we-test" },
        ],
        partner: place === "us" ? "sofi" : "etoro",
        partnerNote: "Beginner-friendly broker — check eligibility for your residency.",
        note: "Investments can fall as well as rise. This is orientation, not a stock tip.",
      };
      break;
    }
  }

  // Pace flavour on the intro — the steps already carry the timing titles.
  if (pace === "month") plan.intro = `${plan.intro} One month is enough to finish all three steps.`;
  if (pace === "exploring") plan.intro = `You're exploring — no action needed today. ${plan.intro}`;
  return plan;
}

// ---------------------------------------------------------------- Q&A index

type QAEntry = {
  kw: string[];
  answer: string;
  link: GuideLink;
  partner?: string;
};

const QA_ENTRIES: QAEntry[] = [
  { kw: ["routing number", "routing", "aba"], answer: "A US routing number (also called ABA) is the 9-digit code identifying the US bank that receives the money. It always travels with the account number of that same bank.", link: { label: "Receiving details finder", href: "/receive" } },
  { kw: ["sort code"], answer: "A UK sort code is the 6-digit code identifying the British bank and branch — same idea as a US routing number, format is 00-00-00.", link: { label: "Receiving details finder", href: "/receive" } },
  { kw: ["iban"], answer: "An IBAN is the standardized international account number used across Europe and many other countries — it starts with a country prefix (DE, FR, NL…) and can be up to 34 characters.", link: { label: "Receiving details finder", href: "/receive" } },
  { kw: ["ifsc"], answer: "India uses IFSC codes: an 11-character code identifying the exact bank branch receiving INR deposits.", link: { label: "Receiving details finder", href: "/receive" } },
  { kw: ["clabe"], answer: "Mexico uses the CLABE: an 18-digit number required for SPEI transfers into Mexican bank accounts.", link: { label: "Receiving details finder", href: "/receive" } },
  { kw: ["gcash", "maya", "mobile wallet", "wallet number"], answer: "In the Philippines, transfers can land straight in GCash or Maya wallets — wallet numbers work differently from bank accounts and carry KYC limits.", link: { label: "Send money to the Philippines", href: "/guides/send-money-to-philippines" } },
  { kw: ["raast", "roshan"], answer: "Pakistan: Raast is the free instant domestic rail, and the Roshan Digital Account lets overseas Pakistanis open PKR/USD accounts remotely.", link: { label: "Send money to Pakistan", href: "/guides/send-money-to-pakistan" } },
  { kw: ["instapay"], answer: "Egypt: InstaPay is the domestic onward rail that money arrives into after an international transfer.", link: { label: "Send money to Egypt", href: "/guides/send-money-to-egypt" } },
  { kw: ["swift", "bic code", "wire transfer"], answer: "SWIFT/BIC is the bank-network code on international wires. Wires are slow and layered with correspondent fees — compare against a digital provider before your next one.", link: { label: "Bank vs Wise, real fees", href: "/guides/wise-vs-traditional-bank-transfer-fees" }, partner: "wise" },
  { kw: ["wise"], answer: "Wise is the multi-currency account most newcomers open first: local details in several currencies, the mid-market rate, no hidden margin — and you can open it with just your passport before you move.", link: { label: "Open Wise before moving abroad", href: "/guides/open-wise-account-before-moving-abroad" }, partner: "wise" },
  { kw: ["revolut"], answer: "Revolut accepts newcomers without local credit history — a working account and card from day one, useful while your bank application runs.", link: { label: "Revolut without credit history", href: "/guides/revolut-without-credit-history-newcomer-guide" }, partner: "revolut" },
  { kw: ["remitly", "worldremit"], answer: "Remitly and WorldRemit are strong on cash pickup and mobile-wallet delivery — often the right fit for family-support corridors.", link: { label: "Best ways to send money abroad (6 compared)", href: "/guides/best-money-transfer-services-expats" }, partner: "remitly" },
  { kw: ["fee", "fees", "hidden fee", "expensive", "too much"], answer: "There are three fee layers on every transfer: the upfront fee, the FX margin, and the correspondent charges taken on arrival. The calculator and the comparison guide show all three.", link: { label: "Bank vs Wise, real fees", href: "/guides/wise-vs-traditional-bank-transfer-fees" }, partner: "wise" },
  { kw: ["exchange rate", "mid-market", "fx margin", "conversion rate"], answer: "The mid-market rate is the real rate between two currencies — banks rarely give it to you; they add a margin of a few percent. Transparent providers pass the mid-market rate and charge an explicit fee instead.", link: { label: "Send money home for less, any corridor", href: "/guides/send-money-home-low-fees-any-country" } },
  { kw: ["credit score", "credit history", "no credit"], answer: "Where your score lives depends on the country: bureaus in the US and UK, registries like SCHUFA, FICP and BKR in the EU. The country-by-country page lists the free official routes.", link: { label: "Credit score, country by country", href: "/credit-score" } },
  { kw: ["schufa"], answer: "Germany: your score lives at SCHUFA. You are entitled to a free Eigenauskunft (own request) once a year — corrections are common and worth doing.", link: { label: "Credit score, country by country", href: "/credit-score" } },
  { kw: ["ficp", "banque de france"], answer: "France: the Bank of France keeps the FICP registry. You can consult it free of charge — newcomers rarely have an entry, which is normal.", link: { label: "Credit score, country by country", href: "/credit-score" } },
  { kw: ["bkr"], answer: "The Netherlands: your credit history lives at BKR. Registration starts with loans and payment plans of €250 and above within three months.", link: { label: "Credit score, country by country", href: "/credit-score" } },
  { kw: ["itin", "ssn", "social security number"], answer: "In the US, banks can open accounts without an SSN — banks issue an ITIN support letter and the IRS issues the ITIN itself. The guide walks the exact order.", link: { label: "US bank account, no credit history", href: "/guides/us-bank-account-new-arrivals-no-credit-history" } },
  { kw: ["tax", "taxes", "irs", "1040"], answer: "US first-year taxes are a checklist problem: which forms, which deadlines, which credits newcomers miss. The guide keeps it concrete.", link: { label: "First-year US taxes checklist", href: "/guides/first-year-us-taxes-newcomer-checklist" }, partner: "greenback" },
  { kw: ["insurance", "health insurance", "travel insurance", "safetywing", "world nomads"], answer: "Living abroad = expat health insurance; traveling = per-trip insurance. The comparison guide breaks the two models down before you pay.", link: { label: "SafetyWing vs World Nomads (2026)", href: "/guides/safetywing-vs-worldnomads-newcomer-insurance" }, partner: "safetywing" },
  { kw: ["bank account", "open a bank", "account without", "proof of address", "documents needed"], answer: "Both the US and UK guides list newcomer-friendly banks and the exact document lists — passport, proof of address, immigration papers; some banks accept employer or university letters.", link: { label: "US bank account, no credit history", href: "/guides/us-bank-account-new-arrivals-no-credit-history" } },
  { kw: ["credit card", "first card", "card declined", "debit card"], answer: "The designed entry point in the US is the secured card (refundable deposit, high approval odds by design); in the UK it's a small credit-builder card; in most of the EU a neo-bank card covers day one.", link: { label: "First credit card as a newcomer", href: "/guides/first-credit-card-newcomer-no-credit-history" }, partner: "revolut" },
  { kw: ["invest", "broker", "stocks", "etf", "index fund"], answer: "Only after banking and a small buffer. Then: broker licensed where you live, regulator + investor-protection checked, one broad index fund, small automated amounts.", link: { label: "Start investing small amounts", href: "/guides/start-investing-small-amounts-newcomer-broker" }, partner: "etoro" },
  { kw: ["freelance", "invoice", "remote work", "get paid", "payoneer", "employer"], answer: "Receiving as a freelancer is a details problem: local receiving details (routing/sort/IBAN) so clients pay domestically, then one known-rate conversion.", link: { label: "Get paid as a remote worker, anywhere", href: "/guides/get-paid-remote-work-anywhere" }, partner: "payoneer" },
  { kw: ["kyc", "verification", "identity", "passport scan"], answer: "Regulated providers must verify your identity — it's the law, not distrust. Have your passport and a proof of address ready; the Wise guide lists what to prepare.", link: { label: "Open Wise before moving abroad", href: "/guides/open-wise-account-before-moving-abroad" } },
  { kw: ["starter kit", "newsletter", "free pdf"], answer: "The free Starter Kit bundles the first-month money checklist — and the monthly newsletter covers one topic at a time, no spam.", link: { label: "Get the free Starter Kit", href: "/#newsletter" } },
  { kw: ["best bank", "which bank"], answer: "There is no single best bank — there is the best stack for your country: account, card, transfer route. The Money Stacks pages give the per-country combo.", link: { label: "Money stacks by country", href: "/money-stack" } },
];

function matchQA(text: string): QAEntry | null {
  const t = text.toLowerCase().trim();
  if (t.length < 3) return null;
  let best: QAEntry | null = null;
  let bestScore = 0;
  for (const e of QA_ENTRIES) {
    let score = 0;
    for (const k of e.kw) {
      if (t.includes(k)) score += k.length >= 4 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = e;
    }
  }
  return bestScore >= 2 ? best : null;
}

// ---------------------------------------------------------------- component

type AskState =
  | { kind: "idle" }
  | { kind: "matched"; entry: QAEntry; question: string }
  | { kind: "human"; question: string };

export function SolutionFinder() {
  const [challenge, setChallenge] = useState<ChallengeId | "">("");
  const [place, setPlace] = useState<PlaceId | "">("");
  const [pace, setPace] = useState<PaceId>("month");
  const [plan, setPlan] = useState<Plan | null>(null);

  const [question, setQuestion] = useState("");
  const [ask, setAsk] = useState<AskState>({ kind: "idle" });

  // Deep links from the homepage section: /solution-finder?c=...&p=...&t=...
  // Deferred one frame so the state update happens after paint (SSR renders
  // the neutral form first — no hydration mismatch, no synchronous setState
  // inside the effect body).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const c = params.get("c") as ChallengeId | null;
    const p = params.get("p") as PlaceId | null;
    const t = params.get("t") as PaceId | null;
    const cOk = c && CHALLENGES.some((x) => x.id === c) ? c : null;
    const pOk = p && PLACES.some((x) => x.id === p) ? p : null;
    const tOk = t && PACES.some((x) => x.id === t) ? t : null;
    if (!cOk && !pOk && !tOk) return;
    const raf = requestAnimationFrame(() => {
      if (cOk) setChallenge(cOk);
      if (pOk) setPlace(pOk);
      if (tOk) setPace(tOk);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const ready = challenge !== "" && place !== "";
  const mailtoHref = useMemo(() => {
    if (ask.kind !== "human") return "#";
    const subject = encodeURIComponent("Question for the Solution Finder");
    const body = encodeURIComponent(
      `Question: ${ask.question}\n\n— Sent from the Solution Finder page on ${SITE.name}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }, [ask]);

  function build() {
    if (!ready) return;
    setPlan(buildPlan(challenge as ChallengeId, place as PlaceId, pace));
    // Bring the result into view for keyboard/screen-reader users.
    requestAnimationFrame(() => {
      document.getElementById("sf-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function submitQuestion() {
    const q = question.trim();
    if (!q) return;
    const m = matchQA(q);
    if (m) setAsk({ kind: "matched", entry: m, question: q });
    else setAsk({ kind: "human", question: q });
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* -------- The quiz card -------- */}
      <Card className="card-lift relative overflow-hidden">
        <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C] opacity-80" />
        <CardHeader className="pb-2">
          <CardDescription className="text-xs font-bold uppercase tracking-widest text-primary">
            Your situation
          </CardDescription>
          <CardTitle className="text-xl font-extrabold tracking-tight">
            What would you like to solve?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="sf-challenge" className="text-sm font-semibold">1. Your main challenge</Label>
            <Select value={challenge} onValueChange={(v) => setChallenge(v as ChallengeId)}>
              <SelectTrigger id="sf-challenge" aria-label="Your main challenge">
                <SelectValue placeholder="Pick the problem to solve" />
              </SelectTrigger>
              <SelectContent>
                {CHALLENGES.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sf-place" className="text-sm font-semibold">2. Where do you live now?</Label>
            <Select value={place} onValueChange={(v) => setPlace(v as PlaceId)}>
              <SelectTrigger id="sf-place" aria-label="Where you live now">
                <SelectValue placeholder="Pick your country" />
              </SelectTrigger>
              <SelectContent>
                {PLACES.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    <span className="inline-flex items-center gap-2">
                      {p.flag ? <CountryFlag code={p.flag} className="inline" /> : null}
                      {p.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sf-pace" className="text-sm font-semibold">3. How soon do you need it?</Label>
            <Select value={pace} onValueChange={(v) => setPace(v as PaceId)}>
              <SelectTrigger id="sf-pace" aria-label="How soon you need it">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PACES.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <button
            type="button"
            onClick={build}
            disabled={!ready}
            className="btn-shine mt-1 inline-flex h-12 w-full items-center justify-center rounded-md bg-gradient-to-r from-[#00AE78] to-[#007A4C] px-6 text-sm font-medium text-white shadow-md shadow-primary/25 transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            <Sparkles className="mr-2 size-4" aria-hidden />
            Build my plan
          </button>
          {!ready && (
            <p className="text-xs text-muted-foreground">Answer questions 1 and 2 — the plan adapts to both.</p>
          )}
        </CardContent>
      </Card>

      {/* -------- The result -------- */}
      {plan && (
        <Card id="sf-result" className="scroll-mt-24 border-primary/40">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-widest text-primary">
              Your starting plan
            </CardDescription>
            <CardTitle className="text-lg font-bold tracking-tight">{plan.intro}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="space-y-3">
              {plan.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{s.title}</p>
                    <p className="mt-0.5 text-sm leading-[1.7] text-muted-foreground">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            {plan.note && (
              <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs leading-5 text-foreground/90">
                {plan.note}
              </p>
            )}

            <div className="rounded-lg border bg-muted/40 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Read next — matched to your answers</p>
              <ul className="mt-2 space-y-2">
                {plan.guides.map((gd) => (
                  <li key={gd.href}>
                    <Link href={gd.href} className="group flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary">
                      <Compass className="size-3.5 shrink-0 text-primary" aria-hidden />
                      <span className="underline-offset-4 group-hover:underline">{gd.label}</span>
                      <ArrowRight className="ml-auto size-3.5 -translate-x-1 text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {plan.partner && (
              <div>
                <AffiliateButton partnerId={plan.partner} label="Open the recommended provider" />
                {plan.partnerNote && (
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{plan.partnerNote}</p>
                )}
              </div>
            )}

            <div className="flex gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-xs leading-5 text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <p>
                <span className="font-semibold text-foreground">How to read this result:</span> this plan is
                rule-based — a fixed matching table, not an AI diagnosis and not financial advice.{" "}
                {NO_ADVICE_NOTICE} {FTC_DISCLOSURE}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* -------- Ask anything -------- */}
      <Card>
        <CardHeader className="pb-2">
          <CardDescription className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary">
            <LifeBuoy className="size-3.5" aria-hidden />
            Still stuck?
          </CardDescription>
          <CardTitle className="text-lg font-bold tracking-tight">Ask us anything</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">
            Transfer terms, bank details, a card that got declined, insurance fine print — type it in
            your own words. Instant answers for the questions we cover; anything else goes straight
            to a human.
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") submitQuestion(); }}
              placeholder="e.g. what is a routing number? or: my card got declined abroad"
              aria-label="Your question"
              className="h-11 sm:flex-1"
            />
            <button
              type="button"
              onClick={submitQuestion}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-md border border-primary/50 bg-primary/10 px-5 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
            >
              Get my answer
            </button>
          </div>

          {ask.kind === "matched" && (
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Instant answer</p>
              <p className="mt-1 text-sm leading-[1.7]">{ask.entry.answer}</p>
              <Link href={ask.entry.link.href} className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80">
                {ask.entry.link.label}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
              {ask.entry.partner && (
                <div className="mt-3">
                  <AffiliateButton partnerId={ask.entry.partner} label="See the provider" variant="outline" />
                </div>
              )}
            </div>
          )}

          {ask.kind === "human" && (
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
              <p className="text-sm font-semibold">Got it — a human takes it from here.</p>
              <p className="mt-1 text-sm leading-[1.7] text-muted-foreground">
                We read every question ourselves and answer personally, usually within two business
                days. Click below to send it — your email app opens with the question prefilled, and
                you keep a copy.
              </p>
              <a
                href={mailtoHref}
                className="btn-shine mt-3 inline-flex h-11 items-center justify-center rounded-md bg-gradient-to-r from-[#00AE78] to-[#007A4C] px-5 text-sm font-medium text-white shadow-md shadow-primary/25 transition-transform hover:scale-[1.02]"
              >
                <Mail className="mr-2 size-4" aria-hidden />
                Send my question to {CONTACT_EMAIL}
              </a>
              <p className="mt-2 text-xs text-muted-foreground">
                While you wait: the{" "}
                <Link href="/guides" className="text-primary underline underline-offset-4">23 guides</Link>{" "}
                and the{" "}
                <Link href="/#calculator" className="text-primary underline underline-offset-4">fee calculator</Link>{" "}
                already answer the most common cases.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
