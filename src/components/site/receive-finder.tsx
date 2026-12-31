"use client";

// FILE LOCATION: src/components/site/receive-finder.tsx — interactive "which
// bank details do I give?" finder. Answers the single most practical receiving
// question per corridor: the exact detail formats each country's payment rails
// expect (ABA routing, sort code, IBAN, IFSC, CLABE, wallet numbers), what
// converts on arrival, and a context-aware route suggestion that follows the
// same advice the corridor guides give. Instant answer — no email gate —
// because the tool's value IS the answer; CTAs point to the partners that
// match the selected situation (Wise for local receiving details, Remitly for
// family support into cash/wallet corridors).
import { useState } from "react";
import { Compass, Info, Landmark, MapPin } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AffiliateButton } from "./affiliate-button";
import { CountryFlag } from "./country-flag";

type PurposeId = "employer" | "client" | "family" | "savings";

/** receive-finder country id → flag code (public/images/flags/*.svg). */
const FLAG_BY_ID: Record<string, string> = {
  us: "us",
  uk: "gb",
  euro: "eu",
  india: "in",
  mexico: "mx",
  philippines: "ph",
  egypt: "eg",
  pakistan: "pk",
};

const PURPOSES: { id: PurposeId; label: string }[] = [
  { id: "employer", label: "A salaried employer abroad" },
  { id: "client", label: "A client paying an invoice" },
  { id: "family", label: "Family sending support" },
  { id: "savings", label: "Me — moving my own savings" },
];

type CountryInfo = {
  id: string;
  label: string;
  arrival: string;
  details: { label: string; hint: string }[];
  routes: Record<PurposeId, string>;
};

const COUNTRIES: CountryInfo[] = [
  {
    id: "us",
    label: "United States (USD)",
    arrival: "Money arrives in dollars — no conversion happens inside a US account.",
    details: [
      { label: "Bank name + account number", hint: "The account the employer or payer credits" },
      { label: "ABA routing number (9 digits)", hint: "For ACH salary payments — the everyday rail" },
      { label: "Bank's SWIFT/BIC (for wires)", hint: "International senders may ask for it on top" },
    ],
    routes: {
      employer: "Give the employer the routing + account above — salary lands like a domestic payment. If you bank with a multi-currency provider, its USD receiving details work exactly the same way.",
      client: "Invoice in the client's currency and hand over the US details; convert when you choose, not when they pay.",
      family: "For support flowing into a US account, plain bank deposit is the cheap door — batch small sends to cut fixed fees.",
      savings: "Move savings in bigger, less frequent batches, and consider a multi-currency account that holds dollars until you convert.",
    },
  },
  {
    id: "uk",
    label: "United Kingdom (GBP)",
    arrival: "Money arrives in pounds — international senders convert before the credit.",
    details: [
      { label: "Sort code (6 digits) + account number", hint: "The standard UK pairing for payments" },
      { label: "IBAN starting GB", hint: "For senders coming from outside the UK" },
      { label: "Bank's SWIFT/BIC if asked", hint: "Non-UK wires often want it" },
    ],
    routes: {
      employer: "Give the employer the sort code + account number — a domestic UK salary. A multi-currency provider's GBP details work identically.",
      client: "Invoice in pounds and give the sort code + account; hold the pounds if your next big spend is UK-side.",
      family: "Bank deposit into the sort-code account is the cheap door; compare two providers on the pound number.",
      savings: "Batch transfers and consider holding GBP in a multi-currency account between conversions.",
    },
  },
  {
    id: "euro",
    label: "Eurozone (EUR)",
    arrival: "Money arrives in euros — SEPA credits from inside Europe are usually free.",
    details: [
      { label: "IBAN starting with the country code", hint: "DE…, FR…, NL…, ES…, IE… — every eurozone account has one" },
      { label: "Bank's BIC/SWIFT", hint: "Only senders outside SEPA typically need it" },
    ],
    routes: {
      employer: "Give the employer the IBAN — a SEPA salary credit is domestic-grade and usually free. Multi-currency providers issue their own EUR IBAN that works the same way.",
      client: "Invoice in euros with the IBAN; SEPA is the cheapest rail in the world for this exact job.",
      family: "SEPA bank deposit is the cheap door; from outside Europe, compare two providers on the euro figure.",
      savings: "Batch into bigger SEPA transfers and hold EUR in a multi-currency account if your spending is eurozone-side.",
    },
  },
  {
    id: "india",
    label: "India (INR)",
    arrival: "Converts to rupees on arrival (FEMA) — a normal savings account cannot hold foreign currency.",
    details: [
      { label: "Bank account number", hint: "The recipient's regular savings account" },
      { label: "IFSC code (11 characters)", hint: "The branch identifier — transfers stall without it" },
      { label: "Account type (NRE / NRO / regular)", hint: "Changes taxation and repatriation, not the transfer itself" },
    ],
    routes: {
      employer: "Salary from abroad lands as INR in the account — no special product needed; keep the remittance certificate the bank issues for each credit.",
      client: "Freelance income arrives as INR; larger or recurring client payments may trigger source questions — keep invoices and the bank's remittance certificate.",
      family: "INR bank deposit with the IFSC collected once; compare two providers on the rupee number, not the fee.",
      savings: "Regular savings arrive as INR; NRI-specific deposits (like FCNR(B)) exist if the recipient wants to hold foreign currency — a conversation with their bank.",
    },
  },
  {
    id: "mexico",
    label: "Mexico (MXN)",
    arrival: "Arrives as pesos — the provider converts before the SPEI push.",
    details: [
      { label: "CLABE (18 digits)", hint: "The SPEI account key — shown in the recipient's banking app" },
      { label: "Debit card number (16 digits)", hint: "For direct-to-card deposits; the card must accept them" },
      { label: "Pickup: reference + matching ID", hint: "For cash-first recipients at agent counters" },
    ],
    routes: {
      employer: "Payroll works best as a SPEI deposit to the CLABE — instant, 24/7; wallets are the wrong rail for salary.",
      client: "Invoice in the payer's currency and receive via SPEI to the CLABE; keep each receipt for your records.",
      family: "Cash pickup and card deposits are fast — but if the family has any account, compare the deposit quote; it is usually cheaper.",
      savings: "Batch bigger SPEI transfers to cut the fee share, and keep receipts — regular large credits invite bank questions.",
    },
  },
  {
    id: "philippines",
    label: "Philippines (PHP)",
    arrival: "Arrives as pesos — wallet or bank, always converted on arrival.",
    details: [
      { label: "GCash / Maya registered mobile number", hint: "Wallet deposits credit the mobile number — confirm the brand" },
      { label: "Bank name + account number", hint: "For banked recipients (BDO, BPI and the rest)" },
      { label: "Pickup: reference + matching ID", hint: "Palawan, Cebuana Lhuillier, M Lhuillier counters" },
    ],
    routes: {
      employer: "Payroll should go to a bank account, not a wallet — wallets have verification-tier limits; give the bank + account number.",
      client: "Invoice in the payer's currency and receive via bank deposit; upgrade the wallet's verification if you also spend from one.",
      family: "Wallet deposits (GCash/Maya) often land in minutes and beat pickup on price — confirm the wallet brand before sending.",
      savings: "Split the flow: wallet for daily spending, bank for saving; wallet limits depend on verification level.",
    },
  },
  {
    id: "egypt",
    label: "Egypt (EGP)",
    arrival: "Converts to pounds at the official rate on arrival — the rate is the main cost driver on this corridor.",
    details: [
      { label: "Bank name + account number", hint: "The receiving account for EGP credits" },
      { label: "IBAN starting EG", hint: "Egyptian accounts identify with an EG-prefixed IBAN" },
      { label: "Pickup: reference + matching ID", hint: "Licensed exchange companies and bank counters" },
    ],
    routes: {
      employer: "Salary lands as EGP in the account — keep the bank's remittance documentation; official-rate conversion applies.",
      client: "Invoice in the payer's currency and receive EGP via bank deposit; watch the pound for a few days on large invoices.",
      family: "Bank deposit through a remittance app is the default; cash counters work where bank coverage is thin.",
      savings: "On a volatile currency, batch large sends when the rate is favorable — consistency beats timing for routine amounts.",
    },
  },
  {
    id: "pakistan",
    label: "Pakistan (PKR)",
    arrival: "Arrives as rupees through SBP-regulated channels — Raast moves it onward instantly and free.",
    details: [
      { label: "IBAN starting PK (24 characters)", hint: "The standard identifier for Pakistani accounts" },
      { label: "Bank name + account number", hint: "Backup detail for wires and some providers" },
      { label: "Pickup: reference + matching ID", hint: "Licensed exchange counters and bank branches" },
    ],
    routes: {
      employer: "Salary arrives as PKR in the account; keep the provider's receipt — larger credits attract standard documentation.",
      client: "Invoice in the payer's currency and receive via bank deposit; the receipt answers the bank's source questions.",
      family: "App-based bank deposits often land within a day; pickup counters cover cash-first families in major cities.",
      savings: "Overseas Pakistani? The Roshan Digital Account is the structural answer — a Pakistani account opened from abroad, with investment options.",
    },
  },
];

type ReceiveFinderProps = {
  /** Preselected country (corridor guides pass their own corridor). */
  defaultCountry?: string;
};

export function ReceiveFinder({ defaultCountry }: ReceiveFinderProps) {
  const initial =
    defaultCountry && COUNTRIES.some((c) => c.id === defaultCountry)
      ? defaultCountry
      : "us";
  const [countryId, setCountryId] = useState(initial);
  const [purpose, setPurpose] = useState<PurposeId>("employer");

  const country = COUNTRIES.find((c) => c.id === countryId) ?? COUNTRIES[0];
  // Contextual partner: family support into cash/wallet corridors → the
  // remittance specialists; everything else → local receiving details (Wise).
  const familyCashCorridor =
    purpose === "family" &&
    ["mexico", "philippines", "egypt", "pakistan"].includes(country.id);

  return (
    <Card className="my-6 border-primary/30">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Compass className="size-4 text-primary" aria-hidden />
          Which details should you give? — the 20-second finder
        </CardTitle>
        <CardDescription>
          Pick where the money arrives and who is paying: you get the exact details
          to request, what converts on arrival, and the route that fits.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="rf-country">Where does the money arrive?</Label>
            <Select value={countryId} onValueChange={setCountryId}>
              <SelectTrigger id="rf-country" aria-label="Destination country">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {COUNTRIES.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    <span className="flex items-center">
                      <CountryFlag code={FLAG_BY_ID[c.id] ?? "us"} />
                      {c.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="rf-purpose">Who is paying you?</Label>
            <Select value={purpose} onValueChange={(v) => setPurpose(v as PurposeId)}>
              <SelectTrigger id="rf-purpose" aria-label="Payer type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PURPOSES.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-lg border bg-muted/40 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Landmark className="size-4 shrink-0 text-primary" aria-hidden />
            Ask for these details
          </p>
          <ul className="mt-2 space-y-2">
            {country.details.map((d) => (
              <li key={d.label} className="flex gap-2 text-sm leading-6">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>
                  <span className="font-medium">{d.label}</span>
                  <span className="text-muted-foreground"> — {d.hint}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            {country.arrival}
          </p>
        </div>

        <div className="rounded-lg border-l-4 border-primary bg-primary/10 p-4">
          <p className="flex items-start gap-2 text-sm leading-6">
            <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
            <span>
              <span className="font-semibold">Smart route — </span>
              {country.routes[purpose]}
            </span>
          </p>
        </div>

        <div>
          <AffiliateButton
            partnerId={familyCashCorridor ? "remitly" : "wise"}
            label={familyCashCorridor ? "Compare remittance rates" : "Open a multi-currency account"}
          />
        </div>

        <p className="text-xs leading-5 text-muted-foreground">
          Detail formats follow each country's payment system (ABA, sort code, IBAN,
          IFSC, CLABE, wallet numbers) and change rarely — but confirm the exact
          details with the recipient's bank or app before the first transfer.
          Information only, not financial advice.
        </p>
      </CardContent>
    </Card>
  );
}
