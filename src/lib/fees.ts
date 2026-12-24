/**
 * Transfer fee estimation model — the engine behind the lead-magnet calculator.
 *
 * IMPORTANT (honesty rule from your editorial method):
 * These parameters are CONSERVATIVE ESTIMATES used for illustration only.
 * Real Wise pricing is published per corridor on wise.com and changes often;
 * traditional bank pricing varies hugely between institutions.
 * The UI always shows a disclaimer and links to the live Wise quote.
 */

export type CorridorId =
  | "usd-eur"
  | "eur-usd"
  | "usd-gbp"
  | "gbp-usd"
  | "eur-gbp"
  | "usd-php"
  | "usd-inr"
  | "eur-mad"
  | "usd-mxn"
  | "gbp-inr"
  | "gbp-php"
  | "eur-inr";

export type Corridor = {
  id: CorridorId;
  label: string;
  from: string;
  to: string;
  /** Wise-style: fixed fee + percentage of the amount */
  wiseFixed: number;
  wisePct: number;
  /** Typical traditional bank international wire */
  bankWireFee: number;
  /** Hidden FX margin added on top of the mid-market rate */
  bankFxMargin: number;
  /** Flat cost of intermediary/correspondent bank fees (often charged to the receiver) */
  intermediaryFee: number;
};

export const CORRIDORS: Corridor[] = [
  {
    id: "usd-eur",
    label: "USD → EUR (US to Europe)",
    from: "USD",
    to: "EUR",
    wiseFixed: 0.6,
    wisePct: 0.0045,
    bankWireFee: 25,
    bankFxMargin: 0.02,
    intermediaryFee: 15,
  },
  {
    id: "eur-usd",
    label: "EUR → USD (Europe to US)",
    from: "EUR",
    to: "USD",
    wiseFixed: 0.5,
    wisePct: 0.0045,
    bankWireFee: 20,
    bankFxMargin: 0.02,
    intermediaryFee: 15,
  },
  {
    id: "usd-gbp",
    label: "USD → GBP (US to UK)",
    from: "USD",
    to: "GBP",
    wiseFixed: 0.55,
    wisePct: 0.0045,
    bankWireFee: 25,
    bankFxMargin: 0.02,
    intermediaryFee: 10,
  },
  {
    id: "gbp-usd",
    label: "GBP → USD (UK to US)",
    from: "GBP",
    to: "USD",
    wiseFixed: 0.5,
    wisePct: 0.0045,
    bankWireFee: 20,
    bankFxMargin: 0.02,
    intermediaryFee: 10,
  },
  {
    id: "eur-gbp",
    label: "EUR → GBP (Europe to UK)",
    from: "EUR",
    to: "GBP",
    wiseFixed: 0.45,
    wisePct: 0.004,
    bankWireFee: 18,
    bankFxMargin: 0.018,
    intermediaryFee: 10,
  },
  // Remittance corridors — same conservative model, tuned to typical
  // published pricing on high-volume family-remittance routes.
  {
    id: "usd-php",
    label: "USD → PHP (US to Philippines)",
    from: "USD",
    to: "PHP",
    wiseFixed: 0.9,
    wisePct: 0.005,
    bankWireFee: 25,
    bankFxMargin: 0.02,
    intermediaryFee: 12,
  },
  {
    id: "usd-inr",
    label: "USD → INR (US to India)",
    from: "USD",
    to: "INR",
    wiseFixed: 1.1,
    wisePct: 0.005,
    bankWireFee: 25,
    bankFxMargin: 0.02,
    intermediaryFee: 12,
  },
  {
    id: "eur-mad",
    label: "EUR → MAD (Europe to Morocco)",
    from: "EUR",
    to: "MAD",
    wiseFixed: 1.0,
    wisePct: 0.005,
    bankWireFee: 18,
    bankFxMargin: 0.02,
    intermediaryFee: 12,
  },
  {
    id: "usd-mxn",
    label: "USD → MXN (US to Mexico)",
    from: "USD",
    to: "MXN",
    wiseFixed: 0.8,
    wisePct: 0.0045,
    bankWireFee: 25,
    bankFxMargin: 0.02,
    intermediaryFee: 12,
  },
  {
    id: "gbp-inr",
    label: "GBP → INR (UK to India)",
    from: "GBP",
    to: "INR",
    wiseFixed: 1.0,
    wisePct: 0.005,
    bankWireFee: 20,
    bankFxMargin: 0.02,
    intermediaryFee: 10,
  },
  {
    id: "gbp-php",
    label: "GBP → PHP (UK to Philippines)",
    from: "GBP",
    to: "PHP",
    wiseFixed: 0.9,
    wisePct: 0.005,
    bankWireFee: 20,
    bankFxMargin: 0.02,
    intermediaryFee: 10,
  },
  {
    id: "eur-inr",
    label: "EUR → INR (Europe to India)",
    from: "EUR",
    to: "INR",
    wiseFixed: 1.0,
    wisePct: 0.005,
    bankWireFee: 20,
    bankFxMargin: 0.02,
    intermediaryFee: 12,
  },
];

export type FeeResult = {
  corridor: Corridor;
  amount: number;
  wise: { fixed: number; variable: number; total: number; totalPct: number };
  bank: { wire: number; margin: number; intermediary: number; total: number; totalPct: number };
  savings: number;
  savingsPct: number;
};

export function corridorById(id: CorridorId): Corridor {
  return CORRIDORS.find((c) => c.id === id) ?? CORRIDORS[0];
}

export function estimateFees(corridorId: CorridorId, amount: number): FeeResult {
  const corridor = corridorById(corridorId);
  const amt = Math.max(0, amount);

  const wiseVariable = amt * corridor.wisePct;
  const wiseTotal = corridor.wiseFixed + wiseVariable;

  const bankMargin = amt * corridor.bankFxMargin;
  const bankTotal = corridor.bankWireFee + bankMargin + corridor.intermediaryFee;

  const savings = bankTotal - wiseTotal;
  const savingsPct = bankTotal > 0 ? (savings / bankTotal) * 100 : 0;

  return {
    corridor,
    amount: amt,
    wise: {
      fixed: corridor.wiseFixed,
      variable: wiseVariable,
      total: wiseTotal,
      totalPct: amt > 0 ? (wiseTotal / amt) * 100 : 0,
    },
    bank: {
      wire: corridor.bankWireFee,
      margin: bankMargin,
      intermediary: corridor.intermediaryFee,
      total: bankTotal,
      totalPct: amt > 0 ? (bankTotal / amt) * 100 : 0,
    },
    savings,
    savingsPct,
  };
}

export function formatMoney(value: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}
