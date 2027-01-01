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
