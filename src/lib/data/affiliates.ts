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
  category: "neobank" | "broker" | "money-transfer";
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
