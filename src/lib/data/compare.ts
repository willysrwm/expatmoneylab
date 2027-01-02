/**
 * FILE LOCATION: src/lib/data/compare.ts — data behind the two comparison pages
 * (/credit-cards and /savings-accounts) and their interactive tools.
 *
 * EDITING RULES (important):
 * - Every number here is a REPRESENTATIVE headline figure, verified against the
 *   provider's public pages at LAST_RATE_CHECK. Providers change fees and rates
 *   often — both pages display that date and a "confirm live" notice.
 * - To update a figure: change the number, bump LAST_RATE_CHECK, done. The
 *   tables, filters, simulators and stat chips all read from this one file.
 * - officialUrl always points to the provider's official page (never an
 *   affiliate redirect) until a program is approved; see affiliates.ts.
 */

export type Region = "us" | "uk" | "eu";

export const REGION_LABELS: Record<Region, string> = {
  us: "US",
  uk: "UK",
  eu: "Europe (€)",
};

export const LAST_RATE_CHECK = "January 2027";

/* ────────────────────────────── Credit cards ────────────────────────────── */

export type CreditHistory = "none" | "limited" | "fair" | "good";

export const CREDIT_HISTORY_LABELS: Record<CreditHistory, string> = {
  none: "None needed",
  limited: "Limited OK",
  fair: "Fair",
  good: "Good",
};

export type CreditCard = {
  id: string;
  name: string;
  issuer: string;
  region: Region;
  currency: "$" | "£" | "€";
  /** Annual fee in the card's currency (0 = $0). */
  annualFee: number;
  annualFeeNote?: string;
  /** Foreign transaction fee, % of each foreign-currency purchase. */
  foreignFee: number;
  foreignFeeNote?: string;
  creditHistory: CreditHistory;
  rewards: string;
  /** Representative purchase APR used by the cost simulator (your real rate depends on credit). */
  aprRep: number;
  aprNote?: string;
  officialUrl: string;
  bestFor: string;
  /** Lower = higher in the default "Recommended" sort. */
  rank: number;
};

export const CREDIT_CARDS: CreditCard[] = [
  {
    id: "discover-it-secured",
    name: "Discover it® Secured",
    issuer: "Discover",
    region: "us",
    currency: "$",
    annualFee: 0,
    foreignFee: 0,
    foreignFeeNote: "No foreign transaction fee on every purchase",
    creditHistory: "none",
    rewards: "2% cash back at gas stations & restaurants, 1% everywhere else; all year-1 cash back matched",
    aprRep: 27.4,
    aprNote: "≈26.99–27.99% variable — a refundable security deposit (from $200) sets your limit",
    officialUrl: "https://www.discover.com/credit-cards/secured-credit-card/",
    bestFor: "First US card with zero credit history",
    rank: 1,
  },
  {
    id: "chime-credit-builder",
    name: "Chime Credit Builder",
    issuer: "Chime",
    region: "us",
    currency: "$",
    annualFee: 0,
    foreignFee: 0,
    creditHistory: "none",
    rewards: "None — a pure credit-builder that spends only what you move into the card",
    aprRep: 0,
    aprNote: "No interest at all: you can only spend the balance you moved in",
    officialUrl: "https://www.chime.com/credit-builder/",
    bestFor: "Building credit with no interest risk",
    rank: 2,
  },
  {
    id: "capital-one-quicksilver",
    name: "Capital One Quicksilver",
    issuer: "Capital One",
    region: "us",
    currency: "$",
    annualFee: 0,
    foreignFee: 0,
    creditHistory: "fair",
    rewards: "1.5% unlimited cash back on everything",
    aprRep: 27.2,
    aprNote: "≈24.49–29.94% variable depending on credit",
    officialUrl: "https://www.capitalone.com/credit-cards/quicksilver/",
    bestFor: "One simple flat cash-back card",
    rank: 3,
  },
  {
    id: "discover-it-cash-back",
    name: "Discover it® Cash Back",
    issuer: "Discover",
    region: "us",
    currency: "$",
    annualFee: 0,
    foreignFee: 0,
    creditHistory: "fair",
    rewards: "5% in rotating quarterly categories (activate each quarter), 1% elsewhere; year-1 match",
    aprRep: 27.4,
    aprNote: "≈26.99–27.99% variable depending on credit",
    officialUrl: "https://www.discover.com/credit-cards/cash-back/it-card.html",
    bestFor: "Maximizing cash back without an annual fee",
    rank: 4,
  },
  {
    id: "sofi-credit-card",
    name: "SoFi Credit Card",
    issuer: "SoFi",
    region: "us",
    currency: "$",
    annualFee: 0,
    foreignFee: 0,
    creditHistory: "good",
    rewards: "2% unlimited cash back (3% with SoFi Plus), redeemable straight into SoFi invest or loan payments",
    aprRep: 24.9,
    aprNote: "≈18.73–29.40% variable depending on credit",
    officialUrl: "https://www.sofi.com/credit-card/",
    bestFor: "SoFi members paying in full every month",
    rank: 5,
  },
  {
    id: "capital-one-platinum",
    name: "Capital One Platinum",
    issuer: "Capital One",
    region: "us",
    currency: "$",
    annualFee: 0,
    foreignFee: 0,
    creditHistory: "fair",
    rewards: "None — unsecured credit-building card (no deposit needed)",
    aprRep: 29.0,
    aprNote: "≈27.99–29.99% variable depending on credit",
    officialUrl: "https://www.capitalone.com/credit-cards/platinum/",
    bestFor: "Credit building without a security deposit",
    rank: 6,
  },
  {
    id: "barclaycard-forward",
    name: "Barclaycard Forward",
    issuer: "Barclays",
    region: "uk",
    currency: "£",
    annualFee: 0,
    foreignFee: 2.99,
    foreignFeeNote: "Typical non-sterling transaction fee",
    creditHistory: "limited",
    rewards: "Credit-builder card; promotional 0% on purchases for new cardholders (check live terms)",
    aprRep: 29.9,
    aprNote: "Representative ≈29.9% APR — expats usually start here before upgrading",
    officialUrl: "https://www.barclaycard.co.uk/personal/credit-cards/forward-credit-card",
    bestFor: "UK credit history from scratch",
    rank: 7,
  },
  {
    id: "capital-one-classic-uk",
    name: "Capital One Classic",
    issuer: "Capital One (UK)",
    region: "uk",
    currency: "£",
    annualFee: 0,
    foreignFee: 2.99,
    foreignFeeNote: "Typical non-sterling purchase fee",
    creditHistory: "limited",
    rewards: "Credit-builder card with modest starting limit that grows on time",
    aprRep: 31.9,
    aprNote: "Representative ≈31.9% APR",
    officialUrl: "https://www.capitalone.co.uk/credit-cards/classic",
    bestFor: "A second UK credit-builder option",
    rank: 8,
  },
  {
    id: "ics-visa-world-card",
    name: "Visa World Card",
    issuer: "ICS (NL/EU)",
    region: "eu",
    currency: "€",
    annualFee: 0,
    foreignFee: 1.2,
    foreignFeeNote: "Typical fee on non-euro payments",
    creditHistory: "limited",
    rewards: "Unsecured euro credit card, widely accepted across the eurozone",
    aprRep: 14.5,
    aprNote: "Representative ≈13–15% APR — much lower than UK credit-builders",
    officialUrl: "https://www.icscards.nl/visa-world-card",
    bestFor: "A real credit card in the eurozone as a newcomer",
    rank: 9,
  },
  {
    id: "bunq-credit-card",
    name: "bunq Credit Card",
    issuer: "bunq",
    region: "eu",
    currency: "€",
    annualFee: 0,
    annualFeeNote: "Card included with a paid bunq plan (from ≈€3/month)",
    foreignFee: 0,
    foreignFeeNote: "No FX markup on card payments on most plans — verify your plan",
    creditHistory: "limited",
    rewards: "Instant-issue card tied to your bunq account; no long credit file required",
    aprRep: 14.9,
    aprNote: "Representative ≈14.9% APR on used credit",
    officialUrl: "https://www.bunq.com/credit-card",
    bestFor: "Expats already banking with bunq",
    rank: 10,
  },
];

/** Debit cards that act like credit cards abroad — the reference page lists these apart. */
export type DebitCard = {
  id: string;
  name: string;
  provider: string;
  region: Region;
  currency: "$" | "£" | "€";
  monthlyFee: number;
  monthlyFeeNote?: string;
  foreignFee: number;
  foreignFeeNote?: string;
  officialUrl: string;
  whereStrong: string;
};

export const DEBIT_CARDS: DebitCard[] = [
  {
    id: "wise-card",
    name: "Wise card",
    provider: "Wise",
    region: "eu",
    currency: "€",
    monthlyFee: 0,
    monthlyFeeNote: "One-time order fee (≈$5, varies by country)",
    foreignFee: 0.45,
    foreignFeeNote: "Mid-market rate; conversion fee from ≈0.4% when converting currencies",
    officialUrl: "https://wise.com/us/multi-currency-account/debit-card",
    whereStrong: "Hold 40+ currencies, spend at the mid-market rate",
  },
  {
    id: "revolut-standard",
    name: "Revolut Standard",
    provider: "Revolut",
    region: "eu",
    currency: "€",
    monthlyFee: 0,
    foreignFee: 0,
    foreignFeeNote: "0% up to plan's monthly FX allowance; ≈1% weekend markup on some currencies",
    officialUrl: "https://www.revolut.com/plans/",
    whereStrong: "Spending in 150+ currencies, instant top-ups",
  },
  {
    id: "n26-standard",
    name: "N26 Mastercard",
    provider: "N26",
    region: "eu",
    currency: "€",
    monthlyFee: 0,
    foreignFee: 1.7,
    foreignFeeNote: "Standard plan fee on non-euro payments",
    officialUrl: "https://n26.com/en-eu/mastercard",
    whereStrong: "Fully licensed EU bank account, German deposit guarantee",
  },
  {
    id: "starling-card",
    name: "Starling current account card",
    provider: "Starling Bank",
    region: "uk",
    currency: "£",
    monthlyFee: 0,
    foreignFee: 0,
    foreignFeeNote: "0% FX markup on card payments worldwide",
    officialUrl: "https://www.starlingbank.com/current-accounts/",
    whereStrong: "UK account with genuinely fee-free foreign spending",
  },
];

/* ──────────────────────────── Savings accounts ──────────────────────────── */

export type SavingsAccess = "instant" | "instant-limits" | "notice";

export const SAVINGS_ACCESS_LABELS: Record<SavingsAccess, string> = {
  instant: "Instant access",
  "instant-limits": "Instant (limits)",
  notice: "Short notice",
};

export type SavingsAccount = {
  id: string;
  name: string;
  provider: string;
  region: Region;
  currency: "$" | "£" | "€";
  /** Headline APY at LAST_RATE_CHECK (≈ = representative figure, confirm live). */
  apy: number;
  apyNote?: string;
  /** Minimum opening deposit in the account's currency (0 = none). */
  minDeposit: number;
  access: SavingsAccess;
  /** Deposit protection, kept short. */
  insurance: string;
  officialUrl: string;
  bestFor: string;
  rank: number;
};

export const SAVINGS_ACCOUNTS: SavingsAccount[] = [
  {
    id: "newtek-savings",
    name: "Personal Savings",
    provider: "Newtek Bank",
    region: "us",
    currency: "$",
    apy: 4.6,
    apyNote: "Top headline APY we found at last check",
    minDeposit: 0,
    access: "instant",
    insurance: "FDIC up to $250,000",
    officialUrl: "https://newtekbank.com/personal-banking/savings/",
    bestFor: "The highest listed US rate",
    rank: 1,
  },
  {
    id: "axos-one-savings",
    name: "ONE Savings",
    provider: "Axos Bank",
    region: "us",
    currency: "$",
    apy: 4.21,
    apyNote: "Up to 4.21% with qualifying direct deposit; base rate lower",
    minDeposit: 0,
    access: "instant",
    insurance: "FDIC up to $250,000",
    officialUrl: "https://www.axosbank.com/personal-banking/one-savings",
    bestFor: "Salaried newcomers setting up payroll",
    rank: 2,
  },
  {
    id: "forbright-savings",
    name: "Growth Savings",
    provider: "Forbright Bank",
    region: "us",
    currency: "$",
    apy: 4.05,
    apyNote: "Standard rate, no conditions",
    minDeposit: 0,
    access: "instant",
    insurance: "FDIC up to $250,000",
    officialUrl: "https://www.forbrightbank.com/deposits/growth-savings",
    bestFor: "High rate with no hoops",
    rank: 3,
  },
  {
    id: "sofi-savings",
    name: "Checking & Savings",
    provider: "SoFi",
    region: "us",
    currency: "$",
    apy: 4.1,
    apyNote: "Up to ≈4.1% with qualifying activity; lower base without",
    minDeposit: 0,
    access: "instant",
    insurance: "FDIC up to $250,000",
    officialUrl: "https://www.sofi.com/savings/",
    bestFor: "Banking + savings in one app",
    rank: 4,
  },
  {
    id: "marcus-us",
    name: "High-Yield Savings",
    provider: "Marcus by Goldman Sachs",
    region: "us",
    currency: "$",
    apy: 3.9,
    apyNote: "Representative headline rate — confirm live",
    minDeposit: 0,
    access: "instant",
    insurance: "FDIC up to $250,000",
    officialUrl: "https://www.marcus.com/us/en/savings/high-yield-savings",
    bestFor: "A big, boring, safe household name",
    rank: 5,
  },
  {
    id: "capital-one-360",
    name: "360 Performance Savings",
    provider: "Capital One",
    region: "us",
    currency: "$",
    apy: 3.6,
    apyNote: "Representative headline rate — confirm live",
    minDeposit: 0,
    access: "instant",
    insurance: "FDIC up to $250,000",
    officialUrl: "https://www.capitalone.com/bank/savings-accounts/online-performance-savings-account/",
    bestFor: "Branch-free banking you already use",
    rank: 6,
  },
  {
    id: "marcus-uk",
    name: "Online Savings",
    provider: "Marcus by Goldman Sachs (UK)",
    region: "uk",
    currency: "£",
    apy: 4.0,
    apyNote: "Representative headline rate — confirm live",
    minDeposit: 0,
    access: "instant",
    insurance: "FSCS up to £85,000",
    officialUrl: "https://www.marcus.co.uk/uk/en/savings",
    bestFor: "Simple UK instant-access savings",
    rank: 7,
  },
  {
    id: "raisin-uk",
    name: "Savings marketplace",
    provider: "Raisin UK",
    region: "uk",
    currency: "£",
    apy: 4.25,
    apyNote: "Top partner-bank rate at last check; rates vary by bank and term",
    minDeposit: 0,
    access: "instant-limits",
    insurance: "FSCS per partner bank (up to £85,000 each)",
    officialUrl: "https://www.raisin.co.uk/",
    bestFor: "Shopping the whole UK rate table at once",
    rank: 8,
  },
  {
    id: "trade-republic-interest",
    name: "Interest on cash",
    provider: "Trade Republic",
    region: "eu",
    currency: "€",
    apy: 2.0,
    apyNote: "Moves with the ECB policy rate — falls as the ECB cuts",
    minDeposit: 0,
    access: "instant",
    insurance: "German statutory scheme €100,000",
    officialUrl: "https://www.traderepublic.com/",
    bestFor: "Euro cash that follows the policy rate",
    rank: 9,
  },
  {
    id: "raisin-eu",
    name: "Savings marketplace",
    provider: "Raisin (EU)",
    region: "eu",
    currency: "€",
    apy: 3.0,
    apyNote: "Top partner-bank rate at last check; varies by country and term",
    minDeposit: 0,
    access: "notice",
    insurance: "EU deposit guarantee €100,000 per bank",
    officialUrl: "https://www.raisin.com/",
    bestFor: "Chasing the best euro rate across banks",
    rank: 10,
  },
  {
    id: "revolut-savings",
    name: "Savings pockets",
    provider: "Revolut",
    region: "eu",
    currency: "€",
    apy: 2.5,
    apyNote: "Higher with paid tiers; protection depends on your Revolut entity and plan",
    minDeposit: 0,
    access: "instant",
    insurance: "Held at partner banks — check coverage before large balances",
    officialUrl: "https://www.revolut.com/savings/",
    bestFor: "Instant mini-pots inside your spending app",
    rank: 11,
  },
  {
    id: "n26-savings",
    name: "Instant Savings",
    provider: "N26",
    region: "eu",
    currency: "€",
    apy: 0.3,
    apyNote: "Standard rate; up to ≈1.5% with premium tiers",
    minDeposit: 0,
    access: "instant",
    insurance: "German statutory scheme €100,000 (via partner bank)",
    officialUrl: "https://n26.com/en-eu/instant-savings",
    bestFor: "Keeping everything in your main bank app",
    rank: 12,
  },
];

/* ──────────────────────────── Shared helpers ─────────────────────────────── */

export function formatFee(amount: number, currency: "$" | "£" | "€"): string {
  if (amount === 0) return `${currency}0`;
  return `${currency}${amount % 1 === 0 ? amount.toFixed(0) : amount.toFixed(2)}`;
}

export function formatMoney(amount: number, currency: "$" | "£" | "€"): string {
  return `${currency}${amount.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

export function formatPct(value: number): string {
  return `${value === 0 ? "0" : value.toFixed(2).replace(/\.?0+$/, "")}%`;
}

/* ─────────────────────────── Personal loans ──────────────────────────────── */

export type LoanKind = "credit-builder" | "personal";

export const LOAN_KIND_LABELS: Record<LoanKind, string> = {
  "credit-builder": "Credit builder",
  personal: "Personal loan",
};

export type CreditCheck = "none" | "soft" | "hard";

export const CREDIT_CHECK_LABELS: Record<CreditCheck, string> = {
  none: "No credit check",
  soft: "Soft check",
  hard: "Hard check",
};

export type PersonalLoan = {
  id: string;
  name: string;
  provider: string;
  region: Region;
  kind: LoanKind;
  /** What the lender actually pulls when you apply (or prequalify). */
  creditCheck: CreditCheck;
  /** Headline APR band at LAST_RATE_CHECK — deliberately a wide string band,
   *  never a fake single number: actual APR depends on credit profile. */
  aprBand: string;
  /** Borrowing range, short human string. */
  amounts: string;
  /** Typical repayment window, short human string. */
  terms: string;
  /** Time from application to funds, short human string. */
  timeToFunds: string;
  /** What the money actually does for a newcomer, kept short. */
  bestFor: string;
  notes: string;
  officialUrl: string;
  rank: number;
};

export const PERSONAL_LOANS: PersonalLoan[] = [
  {
    id: "self-credit-builder",
    name: "Credit Builder Account",
    provider: "Self",
    region: "us",
    kind: "credit-builder",
    creditCheck: "none",
    aprBand: "No APR — fixed plan fees",
    amounts: "$25–$150 per month",
    terms: "12–24 months",
    timeToFunds: "Funds unlock at maturity",
    bestFor: "Building credit from zero without debt risk",
    notes:
      "You pay a small monthly amount into a locked CD; Self reports every payment to all three US bureaus and you get the money back at the end. No hard pull to open.",
    officialUrl: "https://www.self.inc/",
    rank: 1,
  },
  {
    id: "upstart-personal",
    name: "Personal Loans",
    provider: "Upstart",
    region: "us",
    kind: "personal",
    creditCheck: "soft",
    aprBand: "≈6.6%–36% APR band",
    amounts: "$1,000–$50,000",
    terms: "3–5 years",
    timeToFunds: "1–3 business days",
    bestFor: "Thin files — the model reads education and employment too",
    notes:
      "Soft-pull prequalification with rates shown first; a thin credit file is not an automatic refusal because underwriting weighs more than the score alone. Funding is fast once approved.",
    officialUrl: "https://www.upstart.com/personal-loans",
    rank: 2,
  },
  {
    id: "avant-personal",
    name: "Personal Loans",
    provider: "Avant",
    region: "us",
    kind: "personal",
    creditCheck: "soft",
    aprBand: "≈10%–36% APR band",
    amounts: "$2,000–$35,000",
    terms: "2–5 years",
    timeToFunds: "As soon as the next business day",
    bestFor: "Fair-credit borrowers most lenders turn away",
    notes:
      "Designed for mid-band credit profiles rather than pristine ones. Check the administration fee on your offer — it comes out of the loan before payout.",
    officialUrl: "https://www.avant.com/personal-loans/",
    rank: 3,
  },
  {
    id: "discover-personal",
    name: "Personal Loans",
    provider: "Discover",
    region: "us",
    kind: "personal",
    creditCheck: "hard",
    aprBand: "≈8%–25% APR band",
    amounts: "$2,500–$40,000",
    terms: "3–7 years",
    timeToFunds: "Next-business-day funding possible",
    bestFor: "Established borrowers who want no origination fee",
    notes:
      "No origination fee is the standout — most US lenders take 1–10% off the top. Realistic only after 6–12 months of built credit history.",
    officialUrl: "https://www.discover.com/personal-loans/",
    rank: 4,
  },
  {
    id: "sofi-personal",
    name: "Personal Loans",
    provider: "SoFi",
    region: "us",
    kind: "personal",
    creditCheck: "hard",
    aprBand: "≈9%–30% APR band (with autopay)",
    amounts: "$5,000–$100,000",
    terms: "2–7 years",
    timeToFunds: "Same-day funding possible",
    bestFor: "Higher amounts, zero fees, unemployment protection",
    notes:
      "No fees at all (no origination, no late-change tricks) and a co-applicant option — a co-signer with US history can unlock a far better rate for a newcomer.",
    officialUrl: "https://www.sofi.com/personal-loans/",
    rank: 5,
  },
  {
    id: "onemain-personal",
    name: "Personal Loans",
    provider: "OneMain Financial",
    region: "us",
    kind: "personal",
    creditCheck: "hard",
    aprBand: "≈18%–36% APR band",
    amounts: "$1,500–$20,000",
    terms: "2–5 years",
    timeToFunds: "Same-day funding possible in branch",
    bestFor: "Branch help and a secured-collateral option",
    notes:
      "In-person underwriting at 1,300+ branches, and you can pledge a vehicle to improve approval odds. Rates sit at the high end — compare before signing.",
    officialUrl: "https://www.onemainfinancial.com/personal-loans",
    rank: 6,
  },
  {
    id: "zopa-personal",
    name: "Bank Loan",
    provider: "Zopa",
    region: "uk",
    kind: "personal",
    creditCheck: "soft",
    aprBand: "≈7%–30% rep. APR band",
    amounts: "£1,000–£35,000",
    terms: "1–5 years",
    timeToFunds: "Money can arrive within 2 hours",
    bestFor: "UK borrowers with an established credit file",
    notes:
      "Soft search for an exact quote before any hard mark. Needs a UK credit file and address history — realistic roughly 6–12 months after arrival.",
    officialUrl: "https://www.zopa.com/loans",
    rank: 7,
  },
  {
    id: "novuna-personal",
    name: "Personal Loan",
    provider: "Novuna Personal Finance",
    region: "uk",
    kind: "personal",
    creditCheck: "soft",
    aprBand: "≈8%–30% rep. APR band",
    amounts: "£1,000–£35,000",
    terms: "2–7 years",
    timeToFunds: "Next working day after approval",
    bestFor: "Longer UK repayment windows, quick decisions",
    notes:
      "Long-established UK lender (formerly Hitachi Capital). Same rule as every UK high-street lender: they want UK credit history and stable UK income first.",
    officialUrl: "https://www.novunapersonalfinance.co.uk/personal-loans",
    rank: 8,
  },
  {
    id: "loqbox-credit-builder",
    name: "Credit Building",
    provider: "Loqbox",
    region: "uk",
    kind: "credit-builder",
    creditCheck: "none",
    aprBand: "No APR — free tier + paid plans",
    amounts: "£20–£250 per month",
    terms: "6 or 12 months",
    timeToFunds: "Savings returned at the end",
    bestFor: "Building a UK file before any loan at all",
    notes:
      "Your monthly payment is reported as a repaid instalment to all three UK credit reference agencies while your money grows in a savings account. The clean first step for newcomers.",
    officialUrl: "https://www.loqbox.com/en_gb",
    rank: 9,
  },
  {
    id: "younited-personal",
    name: "Instant Credit",
    provider: "Younited",
    region: "eu",
    kind: "personal",
    creditCheck: "soft",
    aprBand: "Varies by country — low single digits to ≈20%",
    amounts: "€1,000–€50,000",
    terms: "6–72 months",
    timeToFunds: "Funds possible within days of signature",
    bestFor: "Eurozone newcomers with local income proof",
    notes:
      "Operates across France, Italy, Spain, Portugal, Germany and more. Expect to show 3–6 months of local payslips — a European file, not a US-style score, drives the decision.",
    officialUrl: "https://www.younited.com/",
    rank: 10,
  },
  {
    id: "eu-bank-personal",
    name: "Local bank personal loan",
    provider: "Your resident bank",
    region: "eu",
    kind: "personal",
    creditCheck: "hard",
    aprBand: "Country-set legal caps — often far below UK/US rates",
    amounts: "Typically €1,000–€75,000",
    terms: "1–7 years",
    timeToFunds: "Days to weeks, branch-dependent",
    bestFor: "Cheap borrowing once you have local payslips",
    notes:
      "Eurozone rates are capped nationally and can be much lower than anglophone lenders — but banks want registered residence, a local account and 3–6 months of local income history first.",
    officialUrl: "",
    rank: 11,
  },
  {
    id: "us-credit-union-personal",
    name: "Payday Alternative Loan (PAL)",
    provider: "US federal credit unions",
    region: "us",
    kind: "personal",
    creditCheck: "soft",
    aprBand: "Capped at 18% APR federal ceiling — the safe escape hatch",
    amounts: "$200–$2,000 (PAL I) / up to $2,500 (PAL II)",
    terms: "1–12 months",
    timeToFunds: "Same week, branch-dependent",
    bestFor: "Emergency cash without the payday trap",
    notes:
      "Federal credit unions may offer small-dollar PALs with a federally capped 18% APR ceiling — the regulated answer to payday lenders' 300%+ products. Membership required.",
    officialUrl: "",
    rank: 12,
  },
];

/* ─────────────────────────── Expat mortgages ─────────────────────────────── */

export type MortgageArea = "us" | "uk" | "eu";

export const MORTGAGE_AREA_LABELS: Record<MortgageArea, string> = {
  us: "United States",
  uk: "United Kingdom",
  eu: "Eurozone",
};

/** One newcomer-reachable mortgage route. Every figure is a structural rule or
 *  a wide honest range — mortgage pricing is too individual for fake precision.
 *  The calculator below prices whatever rate the buyer was actually quoted. */
export type MortgageRoute = {
  id: string;
  area: MortgageArea;
  country: string;
  route: string;
  /** Typical down payment / equity on this route, short honest string. */
  deposit: string;
  /** What underwriting actually reads for a newcomer. */
  creditGate: string;
  /** Realistic wait before this route opens, short string. */
  wait: string;
  notes: string;
  rank: number;
};

export const MORTGAGE_ROUTES: MortgageRoute[] = [
  {
    id: "us-mainstream-file",
    area: "us",
    country: "United States",
    route: "Mainstream loan (citizens & permanent residents)",
    deposit: "3.5%–20% down (FHA 3.5% with a 580+ score)",
    creditGate: "SSN + US credit file + debt-to-income under ~36%",
    wait: "12–24 months",
    notes:
      "The cheapest US path. FHA allows 3.5% down with an SSN; conventional pricing improves sharply after 12–24 months of built history and two tax returns.",
    rank: 1,
  },
  {
    id: "us-itin",
    area: "us",
    country: "United States",
    route: "ITIN loan (no SSN)",
    deposit: "20–30% down typical",
    creditGate: "ITIN + income docs + US banking relationship",
    wait: "6–12 months",
    notes:
      "Some banks and credit unions lend to ITIN holders. Expect a rate premium over mainstream pricing — compare it against waiting to build SSN-eligible history.",
    rank: 2,
  },
  {
    id: "us-foreign-national",
    area: "us",
    country: "United States",
    route: "Foreign-national program (no US residency)",
    deposit: "25–30% down typical",
    creditGate: "Passport + foreign income proof; US entity or US account sometimes required",
    wait: "0–3 months",
    notes:
      "Specialist lenders only, and the premium is real — but it exists, which is why 'impossible' is the wrong word for US mortgages as a foreigner.",
    rank: 3,
  },
  {
    id: "uk-mainstream",
    area: "uk",
    country: "United Kingdom",
    route: "High-street mortgage (visa covers the term)",
    deposit: "10–25% deposit",
    creditGate: "Visa validity outlasting the initial period (often 2–3+ years) + UK file + UK payslips",
    wait: "12–24 months",
    notes:
      "Indefinite Leave to Remain makes this materially easier. Electoral-roll registration and a credit-builder from month one shorten the path.",
    rank: 4,
  },
  {
    id: "uk-specialist",
    area: "uk",
    country: "United Kingdom",
    route: "Specialist / expat mortgage (short visa or overseas income)",
    deposit: "25–40% deposit",
    creditGate: "Specialist lenders only; foreign income must be provable in UK underwriting terms",
    wait: "0–6 months",
    notes:
      "Fewer lenders, bigger deposits, higher rates — the price of buying before the file is built. Run it against the cost of waiting 12–18 months.",
    rank: 5,
  },
  {
    id: "eu-germany",
    area: "eu",
    country: "Germany",
    route: "Bank mortgage (residence permit + Schufa)",
    deposit: "10–20% plus ~5–10% purchase costs",
    creditGate: "Residence permit + Schufa history (needs months of local activity)",
    wait: "6–12 months",
    notes:
      "German rates are among Europe's lowest once the gate is cleared — the Schufa file is the bottleneck, so seed it from month one.",
    rank: 6,
  },
  {
    id: "eu-france",
    area: "eu",
    country: "France",
    route: "Mortgage with the 35% debt-service cap",
    deposit: "10–20% (non-residents often 20–30%)",
    creditGate: "Debt service capped at ~35% of income (HCSF rule) + French account",
    wait: "6–12 months",
    notes:
      "The national cap applies to everyone — residents get the cheap rates; non-resident lending is a premium niche with stricter equity demands.",
    rank: 7,
  },
  {
    id: "eu-netherlands",
    area: "eu",
    country: "Netherlands",
    route: "Mortgage with registered residence",
    deposit: "Financing to ~100% possible for residents; costs buyer ~2–5% extra",
    creditGate: "Permanent contract + registered residence + BKR registration check",
    wait: "12–24 months",
    notes:
      "High loan-to-value is normal, but affordability runs through a permanent contract and the national BKR lending registry — both take time to establish.",
    rank: 8,
  },
  {
    id: "eu-spain",
    area: "eu",
    country: "Spain",
    route: "Non-resident mortgage (genuine market)",
    deposit: "30–40% (financing up to ~60–70% of value)",
    creditGate: "NIE number + Spanish banking; registered residents get better terms",
    wait: "3–6 months",
    notes:
      "Spain runs a real non-resident market with published limits. Resident status (registration + local income) is what unlocks more financing.",
    rank: 9,
  },
];

/** Indicative mid-band rates used as calculator DEFAULTS only — the slider is
 *  there so buyers replace them with the actual quote they received. */
export const MORTGAGE_RATE_HINTS: { id: string; label: string; rate: number }[] = [
  { id: "us", label: "US ≈6.5%", rate: 6.5 },
  { id: "uk", label: "UK ≈4.5%", rate: 4.5 },
  { id: "eu", label: "Eurozone ≈3.5%", rate: 3.5 },
];
