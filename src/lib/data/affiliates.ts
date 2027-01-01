/**
 * Affiliate partners configuration.
 *
 * HOW TO ACTIVATE YOUR LINKS (see README-DEPLOY.md for the full checklist):
 * 1. Join the program (Wise / Revolut via their official partner pages, or
 *    eToro / M1 Finance / SoFi through FlexOffers or CJ — see your 12-month plan).
 * 2. Replace the YOUR_..._ID placeholders below with your real tracking IDs.
 * 3. Until you replace them, every button simply points to the provider's
 *    official website — safe to publish, it just earns nothing yet.
 */

export type Partner = {
  id: string;
  name: string;
  officialUrl: string;
  affiliateUrl: string;
  category:
    | "neobank"
    | "broker"
    | "money-transfer"
    | "payments"
    | "insurance"
    | "credit-builder"
    | "savings"
    | "tax";
  highlight: string;
};

export const PARTNERS: Record<string, Partner> = {
  wise: {
    id: "wise",
    name: "Wise",
    officialUrl: "https://wise.com",
    // LIVE: Wise USD campaign on Partnerize — camref 1100l6B77e.
    // Default entry: US/global pages, USD routes, Finder "other" destination.
    affiliateUrl: "https://wise.prf.hn/click/camref:1100l6B77e",
    category: "money-transfer",
    highlight: "Multi-currency account, mid-market rate, transparent fees",
  },
  "wise-eur": {
    id: "wise-eur",
    name: "Wise",
    officialUrl: "https://wise.com",
    // LIVE: Wise EUR campaign on Partnerize — camref 1100l6B77f
    // (tracking link created in Partnerize > Wise EUR > Tracking).
    // Used by: the 5 eurozone Money Stack pages (Germany, France, Netherlands, Spain,
    // Ireland), the calculators when the selected route starts from EUR, and the
    // Finder when the destination is the Eurozone.
    affiliateUrl: "https://wise.prf.hn/click/camref:1100l6B77f",
    category: "money-transfer",
    highlight: "Multi-currency account, mid-market rate, transparent fees",
  },
  "wise-gbp": {
    id: "wise-gbp",
    name: "Wise",
    officialUrl: "https://wise.com",
    // LIVE: Wise GBP campaign on Partnerize — camref 1100l6B775
    // (tracking link created in Partnerize > Wise GBP > Tracking).
    // Used by: the UK Money Stack page, the UK banking guide's Wise CTA, the
    // calculators when the selected route starts from GBP, and the Finder when
    // the destination is the UK.
    affiliateUrl: "https://wise.prf.hn/click/camref:1100l6B775",
    category: "money-transfer",
    highlight: "Multi-currency account, mid-market rate, transparent fees",
  },
  revolut: {
    id: "revolut",
    name: "Revolut",
    officialUrl: "https://www.revolut.com",
    // TODO: replace YOUR_REVOLUT_ID after joining the Revolut affiliate program
    affiliateUrl: "https://www.revolut.com/?ref=YOUR_REVOLUT_ID",
    category: "neobank",
    highlight: "Global spending account, up to £500 per activated customer",
  },
  etoro: {
    id: "etoro",
    name: "eToro",
    officialUrl: "https://www.etoro.com",
    // TODO: replace YOUR_ETORO_ID after joining via FlexOffers / CJ
    affiliateUrl: "https://www.etoro.com/?ref=YOUR_ETORO_ID",
    category: "broker",
    highlight: "Beginner-friendly broker, copy trading, demo account",
  },
  m1: {
    id: "m1",
    name: "M1 Finance",
    officialUrl: "https://www.m1.com",
    // TODO: replace YOUR_M1_ID after joining their program
    affiliateUrl: "https://www.m1.com/?ref=YOUR_M1_ID",
    category: "broker",
    highlight: "Automated investing, good for US newcomers building wealth",
  },
  sofi: {
    id: "sofi",
    name: "SoFi",
    officialUrl: "https://www.sofi.com",
    // TODO: replace YOUR_SOFI_ID after joining their program
    affiliateUrl: "https://www.sofi.com/?ref=YOUR_SOFI_ID",
    category: "neobank",
    highlight: "Full US banking suite, no account fees, referral bonuses",
  },
  raisin: {
    id: "raisin",
    name: "Raisin",
    officialUrl: "https://www.raisin.com",
    // TODO: replace YOUR_RAISIN_ID after joining the Raisin affiliate program
    // (savings marketplace US/UK/EU — direct application at
    // raisin.com/en/corporate/become-an-affiliate-partner; the US program also
    // runs via FlexOffers as "SaveBetter", ~$80 per opened account, 30-day cookie).
    affiliateUrl: "https://www.raisin.com/?ref=YOUR_RAISIN_ID",
    category: "savings",
    highlight: "One login to savings offers from many protected banks in the US, UK and EU",
  },
  safetywing: {
    id: "safetywing",
    name: "SafetyWing",
    officialUrl: "https://www.safetywing.com",
    // TODO: replace YOUR_SAFETYWING_ID after joining the SafetyWing
    // affiliate program (subscription travel medical insurance for nomads).
    affiliateUrl: "https://www.safetywing.com/?ref=YOUR_SAFETYWING_ID",
    category: "insurance",
    highlight: "Subscription travel medical insurance built for nomads — buy while abroad, renew monthly",
  },
  worldnomads: {
    id: "worldnomads",
    name: "World Nomads",
    officialUrl: "https://www.worldnomads.com",
    // TODO: replace YOUR_WORLDNOMADS_ID after joining via
    // worldnomads.com/partnerships/affiliates (direct program, open to new sites).
    affiliateUrl: "https://www.worldnomads.com/?ref=YOUR_WORLDNOMADS_ID",
    category: "insurance",
    highlight: "Travel insurance built by travelers, long adventure-activity coverage list",
  },
  self: {
    id: "self",
    name: "Self",
    officialUrl: "https://www.self.inc",
    // TODO: replace YOUR_SELF_ID after joining the Self affiliate program
    // (credit-builder account, typically no hard credit pull to open).
    affiliateUrl: "https://www.self.inc/?ref=YOUR_SELF_ID",
    category: "credit-builder",
    highlight: "Credit-builder account: small monthly payments reported to all three US bureaus",
  },
  greenback: {
    id: "greenback",
    name: "Greenback Expat Tax Services",
    officialUrl: "https://www.greenbacktaxservices.com",
    // TODO: replace YOUR_GREENBACK_ID after joining their affiliate program
    // (US expat tax preparation, flat-fee pricing).
    affiliateUrl: "https://www.greenbacktaxservices.com/?ref=YOUR_GREENBACK_ID",
    category: "tax",
    highlight: "US expat tax specialists for complex first-year and dual-status filings",
  },
  remitly: {
    id: "remitly",
    name: "Remitly",
    officialUrl: "https://www.remitly.com",
    // TODO: replace YOUR_REMITLY_ID after joining via Impact or the Remitly
    // partners page — remittance corridors, fast delivery options.
    affiliateUrl: "https://www.remitly.com/?ref=YOUR_REMITLY_ID",
    category: "money-transfer",
    highlight: "Remittance-focused transfers with economy and express delivery",
  },
  worldremit: {
    id: "worldremit",
    name: "WorldRemit",
    officialUrl: "https://www.worldremit.com",
    // TODO: replace YOUR_WORLDREMIT_ID once the Impact.com application is
    // approved (submitted 31 Dec 2026; Impact validates new profiles within
    // ~72h) — then join the WorldRemit program inside Impact and replace.
    affiliateUrl: "https://www.worldremit.com/?ref=YOUR_WORLDREMIT_ID",
    category: "money-transfer",
    highlight: "Mobile-first remittances: bank deposit, airtime top-up and cash pickup in 130+ countries",
  },
  payoneer: {
    id: "payoneer",
    name: "Payoneer",
    officialUrl: "https://www.payoneer.com",
    // TODO: replace YOUR_PAYONEER_ID after joining the Payoneer partner
    // program — freelancer payouts, multi-currency receiving accounts.
    affiliateUrl: "https://www.payoneer.com/?ref=YOUR_PAYONEER_ID",
    category: "payments",
    highlight: "Receive international client payments, multi-currency account for freelancers",
  },
};

/**
 * Returns the Wise partner entry matching a currency context.
 *
 * Wise runs three separate Partnerize campaigns (USD / EUR / GBP payout) — the
 * customer always lands on wise.com, but the commission is booked on the
 * campaign whose tracking link was used. Use the currency the visitor is
 * actually dealing in:
 * - "EUR" → wise-eur (eurozone Money Stacks, EUR routes, Finder EU destination)
 * - "GBP" → wise-gbp (UK Money Stack, UK guide, GBP routes, Finder UK destination)
 * - anything else (default) → wise (USD campaign)
 */
export function wisePartnerForCurrency(currency?: string): Partner {
  const id = currency === "EUR" ? "wise-eur" : currency === "GBP" ? "wise-gbp" : "wise";
  return PARTNERS[id] ?? PARTNERS.wise;
}

export const FTC_DISCLOSURE =
  "Affiliate Disclosure: some links on this page are affiliate links. If you open an account through them, we may earn a commission at no extra cost to you. We only recommend services we have tested and would use ourselves. This does not influence our rankings or opinions.";

export const NO_ADVICE_NOTICE =
  "Content is for information only and is not personalized financial, legal or tax advice. Eligibility, fees and features change often — always confirm on the provider's official website before applying.";
