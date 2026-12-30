// FILE LOCATION: src/lib/data/money-stacks.ts — the "Money Stack by country" series.
// One page per country = the four layers of a working money setup for newcomers:
// ① receive like a local ② the local daily-life account ③ insurance that fits the visa/status
// ④ sending money home without losing 2–4%.
//
// Honesty rules (same as fees.ts and articles.ts):
// - Transfer figures quoted in the copy come from OUR OWN conservative model in
//   src/lib/fees.ts for a 2,000-unit transfer — the page renders the same table,
//   so the numbers always match. Never invent provider pricing.
// - Country rules are described qualitatively ("check the official amount with the
//   embassy") — visa and insurance rules change; we never hardcode regulatory figures.

import type { CorridorId } from "@/lib/fees";

export type StackLayer = {
  title: string;
  intro: string;
  bullets: string[];
};

export type MoneyStack = {
  slug: string;
  /** Used inside sentences: "expats in the United States" */
  country: string;
  /** Short label for cards and headers: "United States" */
  countryShort: string;
  region: string;
  title: string;
  metaDescription: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  updated: string;
  /** Amount used by the rendered cost table (in the country's main currency). */
  demoAmount: number;
  /** Corridor the calculator starts on for this country. */
  defaultCorridor: CorridorId;
  /** Corridors offered in this page's calculator dropdown (remittance routes first). */
  corridors: CorridorId[];
  /** Direct answer paragraph right under the H1 (featured-snippet style). */
  answer: string;
  /** Photorealistic AI hero photo (public/images/money-stack/<slug>.png). */
  photo: string;
  photoAlt: string;
  layers: StackLayer[];
  mistakes: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
};

export const MONEY_STACKS: MoneyStack[] = [
  {
    slug: "usa",
    country: "the United States",
    countryShort: "United States",
    region: "North America",
    photo: "/images/money-stack/usa.png",
    photoAlt:
      "Three newcomers — a Nigerian woman, a Colombian man and an East Asian woman — leaving a New York bank branch together after opening their first US account",
    title: "The Expat Money Stack in the United States (2026): Accounts, Cards, Insurance & Sending Money Home",
    metaDescription:
      "The expat money stack for the US in 2026: a multi-currency account that receives USD without an SSN, a checking account with no credit history, insurance that fits your visa, and the cheapest ways to send money to Mexico, India or the Philippines.",
    targetKeyword: "expat money stack usa",
    secondaryKeywords: [
      "bank account for expats in the us",
      "us bank account without ssn",
      "best way to send money from usa to mexico",
      "best way to send money from usa to india",
      "receive usd payments as a freelancer",
      "health insurance for expats in the us",
    ],
    updated: "December 2026",
    demoAmount: 2000,
    defaultCorridor: "usd-mxn",
    corridors: ["usd-mxn", "usd-inr", "usd-php", "usd-eur", "usd-gbp"],
    answer:
      "The expat money stack in the United States in 2026 has four layers: a multi-currency account that receives USD like a local before you have an SSN, a checking account that works without a credit history, insurance that matches your visa status, and a mid-market-rate provider for sending money home — on our model, a $2,000 transfer to Mexico costs about $10 through a transparent provider versus roughly $77 through a traditional bank wire.",
    layers: [
      {
        title: "Layer 1 — the account that receives USD like a local",
        intro:
          "Most US friction for newcomers comes from being paid like a foreigner: employers and clients send domestic transfers (ACH), not international wires, and those transfers need a US routing and account number. A multi-currency account gives you exactly that before you have a Social Security Number — your US client pays a domestic transfer, and money you earn in USD stays in USD until you choose to convert.",
        bullets: [
          "US routing and account numbers from day one — get paid by ACH like anyone else, even before an SSN or ITIN.",
          "Keep USD in the account and pay US bills directly — no forced conversion every time money arrives.",
          "Convert incoming EUR or GBP at the mid-market rate with a small transparent fee, instead of the 2–4% banks charge.",
          "This account is your landing rail: it funds the checking account in layer 2 without carrying cash around.",
        ],
      },
      {
        title: "Layer 2 — the US checking account that works without a credit history",
        intro:
          "For a checking account, US banks verify your identity, not your credit score. The real gate is paperwork: an SSN or ITIN helps at large banks, but several strong options open with just a passport, visa documents and a US address. Open the fintech option first so rent and salary have somewhere to live, then add a full-service bank once your documents are settled.",
        bullets: [
          "Prepare first: passport, visa or entry stamp, and proof of US address (lease, utility bill or employer letter) — the address proof is the document newcomers miss most often.",
          "Fintech accounts work without a credit history; traditional banks more often require an SSN and a credit file.",
          "A blank ChexSystems record (your case as a newcomer) is fine — only negative banking history causes refusals.",
          "Skip overdraft lines and credit products for the first months — those are the only 'credit checks' that actually apply.",
        ],
      },
      {
        title: "Layer 3 — insurance that matches your visa status",
        intro:
          "US healthcare is the most expensive in the developed world, so this layer is not optional — one uninsured incident can cost more than a year of rent. The right policy depends on your status: students are usually governed by their university's requirements, workers by their employer's plan, and arrival windows and OPT transitions are where gaps appear.",
        bullets: [
          "Students (F-1/J-1): check your university's insurance requirements and waiver rules before buying anything — some schools mandate their own plan.",
          "Exchange visitors: J-1 status carries minimum insurance requirements set by the program rules — confirm your plan meets them.",
          "Freelancers and early-stage hires: bridge the gap before employer coverage starts with a short-term or expat plan, and check the exact coverage start date.",
          "Never let a university or visa deadline pass while you 'compare later' — retroactive coverage does not exist.",
        ],
      },
      {
        title: "Layer 4 — sending money home: the rail that keeps the margin in your pocket",
        intro:
          "The wire fee is not what hurts — the exchange-rate margin is. A traditional US wire typically stacks a $25 fee, a ~2% hidden margin and correspondent charges, which on our model is about $77 all-in on a $2,000 transfer. A mid-market-rate provider does the same transfer for roughly $10. On monthly remittances, that difference compounds into a vacation's worth of money every year.",
        bullets: [
          "Always compare the final amount your recipient receives, never the advertised fee.",
          "Fixed fees hurt small transfers most; the hidden margin hurts large ones — a mid-market provider fixes both.",
          "Schedule transfers when the rate suits you — holding USD in layer 1 gives you that choice.",
          "Check that the recipient's side deposits locally (bank or mobile wallet) without extra receiving fees.",
        ],
      },
    ],
    mistakes: [
      "Running your first weeks on your home-country debit card — every ATM withdrawal and card payment quietly pays a conversion markup twice.",
      "Applying for a credit card before a checking account — cards need credit history, checking accounts do not; the order matters.",
      "Sending money home by SWIFT wire 'because it feels safer' — it is the same banks, plus $60–70 of avoidable cost on a $2,000 transfer.",
      "Missing a university or visa insurance deadline and buying the first plan you see the day after.",
      "Leaving savings idle in a 0% account while paying a hidden 2% margin every time you convert — your stack should not tax you for existing.",
    ],
    faqs: [
      {
        q: "Can an international student open a US bank account without an SSN?",
        a: "Yes. Several fintech providers and some regional banks open accounts with a passport, visa documents (such as an I-20 for F-1 students) and a US address. Large national banks more often ask for an SSN or ITIN. Check the provider's identity requirements before you apply, and open a multi-currency account first so you can fund the new account immediately.",
      },
      {
        q: "What is the cheapest way to send money from the US to Mexico, India or the Philippines?",
        a: "A transparent, mid-market-rate provider is usually the cheapest reliable rail. On our conservative model, a $2,000 transfer costs about $10 to Mexico, $11 to India and $11 to the Philippines — versus roughly $77 through a traditional bank wire once you add the wire fee, a ~2% margin and correspondent charges. Always compare the final amount received and confirm the live quote before sending.",
      },
      {
        q: "How do I receive USD payments from US clients as a newcomer?",
        a: "Get US local account details (routing and account number) through a multi-currency account, invoice your clients in USD, and let them pay by domestic transfer like any US vendor. Clients see a normal US account, you avoid international wire fees entirely, and you convert only when the exchange rate suits you.",
      },
      {
        q: "Do I need health insurance as an expat in the US?",
        a: "Treat it as mandatory, whatever your status. Without a university or employer plan, a single ambulance ride or ER visit can cost thousands of dollars. Students are usually subject to school requirements, J-1 exchange visitors have program minimums, and workers are typically covered by employer plans — check which case applies to you and close any gap before your arrival window.",
      },
      {
        q: "Should I keep my home-country bank account while living in the US?",
        a: "Keep it for emergencies and occasional transfers, but do not run daily life through it: home cards pay conversion markups on every US transaction and foreign ATM fees on every withdrawal. Your stack should be US rails for US life, with the home account as a backup you can reach online.",
      },
    ],
    relatedSlugs: [
      "us-bank-account-new-arrivals-no-credit-history",
      "open-wise-account-before-moving-abroad",
      "get-paid-remote-work-anywhere",
      "send-money-home-low-fees-any-country",
    ],
  },
  {
    slug: "uk",
    country: "the United Kingdom",
    countryShort: "United Kingdom",
    region: "Europe",
    photo: "/images/money-stack/uk.png",
    photoAlt:
      "Three newcomers — a Middle Eastern man, a Black British woman and a Polish man — chatting on a London high street near a bank branch",
    title: "The Expat Money Stack in the UK (2026): Accounts, Cards, Insurance & Sending Money Home",
    metaDescription:
      "The expat money stack for the UK in 2026: GBP account details before you have proof of address, a current account for daily life, insurance that fits your visa, and the cheapest ways to send money to India or the Philippines from the UK.",
    targetKeyword: "expat money stack uk",
    secondaryKeywords: [
      "bank account for new arrivals uk",
      "open uk bank account as an expat",
      "best way to send money from uk to india",
      "best way to send money from uk to philippines",
      "receive gbp payments as a freelancer",
      "uk student bank account documents",
    ],
    updated: "December 2026",
    demoAmount: 2000,
    defaultCorridor: "gbp-inr",
    corridors: ["gbp-inr", "gbp-php", "gbp-usd", "eur-gbp"],
    answer:
      "The expat money stack in the UK in 2026 has four layers: a multi-currency account that receives GBP with a UK sort code and account number, a current account once you have proof of address, insurance that fits your visa, and a mid-market-rate provider for sending money home — on our model, a £2,000 transfer to India costs about £11 through a transparent provider versus £70 through a traditional bank wire.",
    layers: [
      {
        title: "Layer 1 — the account that receives GBP like a local",
        intro:
          "UK employers and clients pay by Faster Payments or Bacs into a sort code and account number — not by international transfer. A multi-currency account gives you UK local details before you have a tenancy agreement or a National Insurance number, so your first salary has somewhere to land while the paperwork catches up.",
        bullets: [
          "UK sort code and account number from day one — get paid by domestic transfer like any UK worker.",
          "Hold GBP and pay UK bills directly; convert other currencies at the mid-market rate when you choose.",
          "Bypass the chicken-and-egg trap: banks want proof of address, proof of address often wants a bank account.",
          "Pair it with layer 2 once your documents are ready — the two accounts cover receiving and daily life.",
        ],
      },
      {
        title: "Layer 2 — the current account for daily life",
        intro:
          "UK banks verify two things above all: identity and address. Passport and visa status are straightforward; proof of address (tenancy agreement, utility bill, or a letter from your university) is where newcomers stall. Digital-first banks and some high-street student accounts accept alternative proofs — and immigration status is increasingly shown digitally through the eVisa system, so keep your share code handy.",
        bullets: [
          "Documents that unblock everything: passport, visa or eVisa share code, and proof of address.",
          "Students: universities often provide letters accepted as proof of address — ask before applying.",
          "A UK current account unlocks Direct Debits, cheaper bills and the credit-building path later.",
          "If a high-street bank refuses you for paperwork, a digital-first provider usually opens the same week.",
        ],
      },
      {
        title: "Layer 3 — insurance that fits your visa and your gaps",
        intro:
          "Visa routes that pay the Immigration Health Surcharge include NHS access — but NHS access is not the same as full coverage, and not every status pays the surcharge. The practical move is to map your actual gaps: dental, optical, prescriptions, travel, and the weeks before your first NHS registration.",
        bullets: [
          "Check whether your visa route includes the Immigration Health Surcharge and NHS access before buying cover.",
          "Cover the classic gaps: dental and optical, physiotherapy, and fast access while you wait for GP registration.",
          "Students: your university health centre registration is a first-week task, not a someday task.",
          "Confirm any policy is valid from the day you arrive — the arrival window is the most common gap.",
        ],
      },
      {
        title: "Layer 4 — sending money home from the UK",
        intro:
          "The UK is one of the world's largest remittance senders, and the cost gap between rails is huge. On our model, a £2,000 transfer to India costs about £11 through a mid-market provider versus £70 through a bank wire — wire fee, ~2% margin and correspondent charges stacked. Monthly remitters lose hundreds of pounds a year to that margin without ever seeing it on a receipt.",
        bullets: [
          "Compare the final amount received in INR or PHP — the rate hides the real fee.",
          "Mid-market providers charge a small fixed fee plus ~0.5% transparent variable cost — dramatically less than wires.",
          "Hold GBP in layer 1 and time your conversions — the rate can move more than the fee in a week.",
          "For corridors not in our table below, run the live quote on the provider's site before deciding.",
        ],
      },
    ],
    mistakes: [
      "Waiting for a tenancy agreement before opening any account — the multi-currency account needs neither.",
      "Paying first-month setup costs (deposit, rent, transport) from a home-country card — double conversion on every transaction.",
      "Sending family remittances by SWIFT wire out of habit — the hidden margin costs more than the fee.",
      "Assuming the Immigration Health Surcharge covers everything and skipping gap coverage for dental and arrival weeks.",
      "Not keeping copies of your eVisa share code and university letters — every application goes faster with them ready.",
    ],
    faqs: [
      {
        q: "Can I open a UK bank account as a new arrival?",
        a: "Yes — the two requirements are identity (passport, plus visa or eVisa share code) and address proof. The address proof is the usual blocker for newcomers, so open a multi-currency account first for your salary, then apply to a bank using a tenancy agreement, utility bill or university letter. Digital-first banks are typically the fastest path in your first weeks.",
      },
      {
        q: "What is the cheapest way to send money from the UK to India?",
        a: "A mid-market-rate provider is usually the cheapest reliable route. On our conservative model, a £2,000 transfer to India costs about £11 all-in (small fixed fee plus ~0.5%) versus £70 through a traditional bank wire — wire fee, ~2% exchange-rate margin and correspondent charges. Compare the INR amount your recipient actually receives, and check the live quote before you send.",
      },
      {
        q: "How do I receive GBP payments as a freelancer in the UK?",
        a: "Get a UK sort code and account number from a multi-currency account, invoice clients in GBP, and let them pay by Faster Payments like a domestic vendor. You avoid international transfer fees, and you convert other currencies at the mid-market rate only when you need to.",
      },
      {
        q: "Do I need private health insurance in the UK?",
        a: "If your visa includes the Immigration Health Surcharge, you get NHS access — but many expats still take a small policy for dental, optical and faster private access, and some visa routes without the surcharge need proper cover. Map your actual gaps first: GP registration, arrival window, dental — then buy for the gaps, not out of fear.",
      },
      {
        q: "What documents do I need for a UK student bank account?",
        a: "Typically: passport, your university offer or enrolment confirmation, visa or eVisa share code, and proof of address — many universities issue a bank letter exactly for this. Book the appointment early in the term; student accounts with fee-free banking are widely available once documents are in order.",
      },
    ],
    relatedSlugs: [
      "uk-bank-account-new-arrival-no-credit-history",
      "revolut-without-credit-history-newcomer-guide",
      "get-paid-remote-work-anywhere",
      "send-money-home-low-fees-any-country",
    ],
  },
  {
    slug: "germany",
    country: "Germany",
    countryShort: "Germany",
    region: "Europe",
    photo: "/images/money-stack/germany.png",
    photoAlt:
      "Three young professionals — a Turkish-German woman, a South Asian man and a German man — doing online banking together in a Berlin cafe",
    title: "The Expat Money Stack in Germany (2026): Accounts, Cards, Insurance & Sending Money Home",
    metaDescription:
      "The expat money stack for Germany in 2026: EUR account details before your Anmeldung, a Girokonto for daily life, insurance and the blocked account question for students, and the cheapest ways to send money to India or Morocco.",
    targetKeyword: "expat money stack germany",
    secondaryKeywords: [
      "open german bank account without anmeldung",
      "bank account for expats in germany",
      "german blocked account for students",
      "best way to send money from germany to india",
      "receive eur payments as a freelancer",
      "health insurance for expats in germany",
    ],
    updated: "December 2026",
    demoAmount: 2000,
    defaultCorridor: "eur-inr",
    corridors: ["eur-inr", "eur-mad", "eur-usd", "eur-gbp"],
    answer:
      "The expat money stack in Germany in 2026 has four layers: a multi-currency account that receives EUR with an IBAN before your Anmeldung, a German current account for daily life, insurance that satisfies your visa or university, and a mid-market provider for sending money home — on our model, a €2,000 transfer to India costs about €11 through a transparent provider versus €72 through a traditional bank wire.",
    layers: [
      {
        title: "Layer 1 — the account that receives EUR like a local",
        intro:
          "German employers pay by SEPA transfer to an IBAN — and any eurozone IBAN works, wherever it is registered. A multi-currency account gives you an IBAN before you have an address registration (Anmeldung), so your salary can land while the bureaucracy catches up. SEPA transfers within the eurozone are free or near-free, so receiving is never the expensive part.",
        bullets: [
          "An IBAN from a multi-currency account works for German salary SEPA transfers — no Anmeldung needed for this layer.",
          "Hold EUR, pay German bills directly, and convert home currencies at the mid-market rate when you choose.",
          "SEPA is free or near-free — if anyone charges you to receive your own salary, that is a red flag, not a rule.",
          "Use this account to fund everything else while your German paperwork is in progress.",
        ],
      },
      {
        title: "Layer 2 — the Girokonto for daily German life",
        intro:
          "The Anmeldung (address registration) is the key that unlocks the German banking world: it produces your tax ID by post and satisfies most traditional banks. Many online banks open accounts without it, though — so the practical order is fintech first, branch bank once your papers are settled. Expect card culture to differ: Girocard and debit cards are standard, credit cards less universal.",
        bullets: [
          "Book your Anmeldung appointment immediately — city offices fill up weeks ahead in big cities.",
          "Many online banks and fintechs open accounts without Anmeldung; traditional branch banks usually want the registration certificate.",
          "Your Steuer-ID (tax ID) arrives by post after registration — your employer needs it for payroll; do not lose the letter.",
          "Check whether a Girokonto carries monthly fees — free basic options exist; pay nothing to exist locally.",
        ],
      },
      {
        title: "Layer 3 — insurance that satisfies your status",
        intro:
          "Germany takes insurance seriously: health insurance is mandatory for residents, and your category matters. Employees are enrolled through their employer in statutory or private insurance; students usually join statutory student insurance within income limits; and many student visa applications require proof of funds through a blocked account at a government-approved provider. The rule of thumb: confirm your required category before signing anything private.",
        bullets: [
          "Employees: your employer handles statutory enrollment — confirm the health insurance card (Gesundheitskarte) arrives in your first weeks.",
          "Students: check whether your enrolment requires statutory student health insurance, and whether your visa needs a blocked account at an approved provider — amounts change, so verify with the official source.",
          "Freelancers: health insurance is your own paperwork — check statutory eligibility and contributions before your first invoice, not after.",
          "Never sign a private policy while your status actually requires statutory insurance — switching back is hard.",
        ],
      },
      {
        title: "Layer 4 — sending money home from Germany",
        intro:
          "Germany hosts huge Indian, Turkish and Moroccan communities, and remittances follow the same rule as everywhere: the hidden margin is the real cost. On our model, a €2,000 transfer to India costs about €11 through a mid-market provider versus €72 through a bank wire — and to Morocco about €11 versus €70. Our table below covers the corridors in our model; for others, run the live quote.",
        bullets: [
          "Compare the final amount received — the advertised 'free' transfer often hides its cost in the rate.",
          "Mid-market providers: small fixed fee plus ~0.5% transparent variable cost, versus wire fee + ~2% margin + correspondent fees at banks.",
          "Hold EUR in layer 1 and time your conversions — rates move more than fees.",
          "Recipient side: confirm local deposit (bank, mobile wallet or cash pickup) with no receiving fee.",
        ],
      },
    ],
    mistakes: [
      "Putting your whole life on hold until the Anmeldung — the EUR receiving layer works from day one without it.",
      "Losing the Steuer-ID letter and scrambling during your first payroll cycle.",
      "Signing a private health policy while your status requires statutory insurance — or vice versa.",
      "Sending remittances by international wire because the bank counter feels official — the margin is what is unofficial.",
      "Carrying the first month on a home card: double conversion plus ATM fees on everything, including rent.",
    ],
    faqs: [
      {
        q: "Can I open a German bank account without an Anmeldung?",
        a: "Often yes. Many online banks and fintechs open accounts without the registration certificate, while traditional branch banks usually ask for it. Register your address as soon as an appointment is available — it unlocks the tax ID and most branch banking — but use the online route first so salary and rent have somewhere to live.",
      },
      {
        q: "Do international students need a blocked account in Germany?",
        a: "Many German student visa applications require proof of sufficient funds, most commonly through a blocked account (Sperrkonto) at a provider approved by the German government — the funds are released monthly once you arrive. Some students instead show a scholarship or a financial guarantee. The required amount changes regularly, so verify the current figure with the German embassy or the official visa portal, not with older blog posts.",
      },
      {
        q: "What is the cheapest way to send money from Germany to India or Morocco?",
        a: "A mid-market-rate provider is usually the cheapest reliable rail. On our conservative model, a €2,000 transfer costs about €11 all-in to India (versus €72 by bank wire) and about €11 to Morocco (versus €70) — wire fee, ~2% margin and correspondent charges at the bank. Always compare the amount your recipient receives, and confirm the live quote before sending.",
      },
      {
        q: "Is health insurance really mandatory in Germany?",
        a: "Yes — health insurance is compulsory for residents, and your situation decides the path: employees enroll through employers in statutory (or qualifying private) insurance, students typically take statutory student insurance within income limits, and freelancers arrange their own coverage. Confirm your required category with the insurer and your status documents before signing any policy.",
      },
      {
        q: "How do I receive EUR payments as a freelancer in Germany?",
        a: "Any eurozone IBAN works for SEPA — clients pay a domestic transfer, free or near-free. A multi-currency account gives you an IBAN immediately, and you add local currency details for USD or GBP clients elsewhere. Invoice in EUR, keep the money in EUR until you need another currency, and convert at the mid-market rate when you do.",
      },
    ],
    relatedSlugs: [
      "revolut-without-credit-history-newcomer-guide",
      "open-wise-account-before-moving-abroad",
      "multi-currency-account-digital-nomads",
      "send-money-home-low-fees-any-country",
    ],
  },
  {
    slug: "france",
    country: "France",
    countryShort: "France",
    region: "Europe",
    photo: "/images/money-stack/france.png",
    photoAlt:
      "Three newcomers — a North African woman, an East Asian man and a French woman — leaving a Parisian bank agency on a Haussmann street",
    title: "The Expat Money Stack in France (2026): Accounts, Cards, Insurance & Sending Money Home",
    metaDescription:
      "The expat money stack for France in 2026: an IBAN that receives salary before your local paperwork, a compte courant for daily life, health coverage through the French system, and the cheapest ways to send money to Morocco or India.",
    targetKeyword: "expat money stack france",
    secondaryKeywords: [
      "open french bank account as an expat",
      "bank account for new arrivals france",
      "best way to send money from france to morocco",
      "receive eur payments as a freelancer",
      "health insurance for students in france",
      "french student bank account",
    ],
    updated: "December 2026",
    demoAmount: 2000,
    defaultCorridor: "eur-mad",
    corridors: ["eur-mad", "eur-inr", "eur-usd", "eur-gbp"],
    answer:
      "The expat money stack in France in 2026 has four layers: a multi-currency account that receives EUR with an IBAN while your local paperwork settles, a compte courant for daily life, health coverage that fits your visa route, and a mid-market provider for sending money home — on our model, a €2,000 transfer to Morocco costs about €11 through a transparent provider versus €70 through a traditional bank wire.",
    layers: [
      {
        title: "Layer 1 — the account that receives EUR like a local",
        intro:
          "French employers ask for a RIB (your bank details slip) and pay by SEPA transfer — and any eurozone IBAN works, not just a French one. A multi-currency account hands you an IBAN on day one, before you have a lease or a utilities bill, so salary or freelance income lands while your residence file progresses.",
        bullets: [
          "Your IBAN works for French payroll SEPA transfers from day one — employers cannot require a French bank.",
          "Hold EUR and pay French bills directly; convert at the mid-market rate when you actually need to.",
          "SEPA transfers are free or near-free — receiving your salary should never cost you anything.",
          "Fund the layer-2 account from here, without carrying cash to a branch.",
        ],
      },
      {
        title: "Layer 2 — the compte courant for daily life",
        intro:
          "French banks run on documents: proof of identity, proof of residence (justificatif de domicile — lease, energy bill, or a residence certificate), and proof of status (work contract, school certificate). Branch appointments are the norm, so arrive with the full file. Students get dedicated packages with waived fees and card benefits — ask specifically for the student offer.",
        bullets: [
          "Bring the full file to the appointment: passport, visa, proof of address, and your contract or school certificate.",
          "Students: ask for the student package — fees waived and better card terms are standard for enrolled students.",
          "A RIB from your compte courant unlocks rent payments, utilities and subscriptions.",
          "If a branch refuses you as a newcomer, online banks and fintechs are the faster path while your file matures.",
        ],
      },
      {
        title: "Layer 3 — health coverage that fits your route",
        intro:
          "France's health system is strong, but access depends on your route. Long-stay visa holders validate their visa online after arrival, which connects them to the French system; employees are enrolled through payroll; students register with student social security and commonly add a complementary 'mutuelle' for the gaps. The timing matters — register early so coverage starts when you need it.",
        bullets: [
          "Validate your long-stay visa (VLS-TS) online in the first months — it is the step that connects you to health coverage.",
          "Employees: coverage flows from payroll registration — confirm your carte Vitale application is underway.",
          "Students: register with student social security and add a mutuelle for dental, optical and hospital top-ups.",
          "Check coverage start dates against your arrival — the first weeks are where gaps hide.",
        ],
      },
      {
        title: "Layer 4 — sending money home from France",
        intro:
          "France is one of the world's largest remittance senders, with Morocco and the wider Maghreb among the biggest corridors. The cost pattern is the same everywhere: the bank's hidden margin dwarfs the visible fee. On our model, a €2,000 transfer to Morocco costs about €11 through a mid-market provider versus €70 through a bank wire — wire fee, ~2% margin and correspondent charges stacked.",
        bullets: [
          "Compare the final MAD or INR amount received — the rate is where the real fee hides.",
          "Mid-market providers: small fixed fee plus ~0.5% transparent cost, versus the bank's stacked total.",
          "Hold EUR in layer 1 and choose your conversion moment — monthly remitters gain real money here.",
          "For corridors outside our table (Senegal, Côte d'Ivoire, Algeria...), run the live provider quote before sending.",
        ],
      },
    ],
    mistakes: [
      "Showing up to a French bank appointment without the full document file — one missing justificatif means a second trip.",
      "Paying your first month from a home card: conversion markup on rent, deposit and groceries, all at once.",
      "Sending remittances by wire out of habit — the margin costs more than the fee it hides behind.",
      "Skipping the visa validation or student social security step and discovering the gap the day you need a doctor.",
      "Not asking for the student package — many newcomers pay branch fees that students get waived.",
    ],
    faqs: [
      {
        q: "Can I open a French bank account as a new arrival?",
        a: "Yes — with a passport, visa, proof of address and proof of status (contract or school certificate). If a branch refuses you, online banks are the faster route, and residents who are refused everywhere can request the legal 'right to account' (droit au compte) basic account through the Banque de France procedure. Open a multi-currency account first so income lands while this proceeds.",
      },
      {
        q: "What is the cheapest way to send money from France to Morocco?",
        a: "A mid-market-rate provider is usually the cheapest reliable rail. On our conservative model, a €2,000 transfer to Morocco costs about €11 all-in (small fixed fee plus ~0.5%) versus €70 through a traditional bank wire — wire fee, ~2% exchange-rate margin and correspondent charges. Compare the MAD amount your family actually receives, and confirm the live quote before sending.",
      },
      {
        q: "Do I need a French bank account to be paid in France?",
        a: "No — SEPA rules mean any eurozone IBAN works for euro salary payments. A multi-currency account gives you an IBAN immediately. A French compte courant is still useful for daily banking habits (Direct Debits, cheque culture, local services), so add it once your proof of address is ready.",
      },
      {
        q: "What health coverage do I need as a student in France?",
        a: "Students register with the French student social security system (free), which covers most medical care, and many add a complementary mutuelle for dental, optical and hospital charges. Long-stay visitors validate their visa online to connect to the system. Check coverage start dates — the first weeks after arrival are the common gap.",
      },
      {
        q: "What documents do I need to open a compte courant in France?",
        a: "Standard file: passport, visa or residence permit, proof of French address (lease, energy bill or residence certificate) and proof of status — work contract, school certificate or enrolment letter. Students should explicitly ask for the student package. Bring originals; branches routinely keep copies for the file.",
      },
    ],
    relatedSlugs: [
      "revolut-without-credit-history-newcomer-guide",
      "open-wise-account-before-moving-abroad",
      "send-money-home-low-fees-any-country",
      "get-paid-remote-work-anywhere",
    ],
  },
  {
    slug: "netherlands",
    country: "the Netherlands",
    countryShort: "Netherlands",
    region: "Europe",
    photo: "/images/money-stack/netherlands.png",
    photoAlt:
      "Three newcomers — a South Asian woman, an Eastern European man and a Dutch man — walking on an Amsterdam canal street after sorting their banking",
    title: "The Expat Money Stack in the Netherlands (2026): Accounts, Cards, Insurance & Sending Money Home",
    metaDescription:
      "The expat money stack for the Netherlands in 2026: EUR account details before your BSN, a Dutch bank account for daily life, health insurance that meets the Dutch requirement, and the cheapest ways to send money to India or Morocco.",
    targetKeyword: "expat money stack netherlands",
    secondaryKeywords: [
      "open dutch bank account as an expat",
      "dutch bank account without bsn",
      "best way to send money from netherlands to india",
      "receive eur payments as a freelancer",
      "health insurance for expats netherlands",
      "bsn number banking",
    ],
    updated: "December 2026",
    demoAmount: 2000,
    defaultCorridor: "eur-inr",
    corridors: ["eur-inr", "eur-mad", "eur-usd", "eur-gbp"],
    answer:
      "The expat money stack in the Netherlands in 2026 has four layers: a multi-currency account that receives EUR with an IBAN before your BSN number, a Dutch bank account for daily life once registered, health insurance that meets the Dutch requirement, and a mid-market provider for sending money home — on our model, a €2,000 transfer to India costs about €11 through a transparent provider versus €72 through a traditional bank wire.",
    layers: [
      {
        title: "Layer 1 — the account that receives EUR like a local",
        intro:
          "Dutch employers pay by SEPA to an IBAN — and SEPA rules mean any eurozone IBAN is valid, wherever it is registered. A multi-currency account gives you an IBAN before you have your BSN (citizen service number), so your first salary and your deposit have somewhere to land while the municipal registration catches up.",
        bullets: [
          "An IBAN from a multi-currency account works for Dutch payroll from day one — no BSN needed for this layer.",
          "Hold EUR, pay bills directly, and convert at the mid-market rate only when you need another currency.",
          "SEPA transfers are free or near-free — never accept a fee to receive your own salary.",
          "This is the bridge account: it funds rent and setup costs while your Dutch paperwork proceeds.",
        ],
      },
      {
        title: "Layer 2 — the Dutch account for daily life",
        intro:
          "The BSN is the Dutch keystone: banks, employers, insurers and the healthcare system all hang off it. You get it at your municipal registration (and via your employer if you start work first). With a BSN, Dutch banks open accounts quickly; without it, most will refuse — so the practical order is IBAN-first fintech, then the Dutch account once registered. You will also create a DigiD, the national login for government and health services.",
        bullets: [
          "Register at the municipality as early as possible — the BSN unblocks banking, salary, insurance and healthcare.",
          "Most Dutch banks require a BSN; multi-currency accounts work in EUR without one — use them in the meantime.",
          "Create your DigiD early — you will need it for healthcare, tax and government portals.",
          "Expect iDEAL (the Dutch payment system) and Direct Debits to run through the Dutch account — daily life is smoother with it.",
        ],
      },
      {
        title: "Layer 3 — health insurance that meets the Dutch requirement",
        intro:
          "The Netherlands runs a statutory basic health insurance scheme, and residents are required to hold it — with a deadline after registration. Some students (typically EU students who do not work) are exempt and rely on EU arrangements instead; working students and employees generally must take the Dutch basic insurance. The category depends on your status, so verify your case rather than copying a friend's setup.",
        bullets: [
          "Check your category: student not working, student with a part-time job, or employee — the requirement differs for each.",
          "If the Dutch basic insurance applies, enroll within the window after registration — late enrollment carries penalties.",
          "Compare the basic policy plus any additional dental or physiotherapy cover you actually need.",
          "Keep proof of coverage with your documents — employers and universities sometimes ask for it.",
        ],
      },
      {
        title: "Layer 4 — sending money home from the Netherlands",
        intro:
          "The Netherlands is a major remittance sender, with big Indian, Turkish, Moroccan and Indonesian communities. The economics are familiar: the bank's hidden margin dwarfs its visible fee. On our model, a €2,000 transfer to India costs about €11 through a mid-market provider versus €72 through a bank wire — and to Morocco about €11 versus €70. Monthly remitters recover hundreds of euros a year by switching rails.",
        bullets: [
          "Compare the final amount received in INR, MAD or your home currency — the rate hides the real cost.",
          "Mid-market providers charge a small fixed fee plus ~0.5% transparent variable cost.",
          "Hold EUR in layer 1 and time your conversions — rates move more than fees.",
          "For corridors outside our table (Turkey, Indonesia...), run the live provider quote before sending.",
        ],
      },
    ],
    mistakes: [
      "Postponing municipal registration — the BSN blocks banking, insurance and payroll, so everything queues behind it.",
      "Missing the health-insurance enrollment window after registration — penalties exist for late enrollment.",
      "Sending remittances by bank wire — the ~2% margin is the most expensive invisible thing in your life.",
      "Assuming an IBAN alone covers everything: some Dutch services (utilities, phone, iDEAL checkout) behave better with a Dutch account.",
      "Running the first month on a home card — double conversion plus ATM fees on every transaction.",
    ],
    faqs: [
      {
        q: "Can I open a Dutch bank account without a BSN?",
        a: "Most Dutch banks require a BSN, so newcomers usually open a multi-currency account first — it gives you an IBAN, receives SEPA salary payments and works for daily spending without a BSN. Register at your municipality as early as possible; once you have the BSN, opening the Dutch account takes minutes.",
      },
      {
        q: "Do international students need Dutch health insurance?",
        a: "It depends on your situation: EU students who only study are often exempt and rely on EU coverage arrangements, while students who take a part-time job or internship generally must hold the Dutch basic insurance. The official government tool can determine your case — check it before your first payslip, and mind the enrollment deadline.",
      },
      {
        q: "What is the cheapest way to send money from the Netherlands to India?",
        a: "A mid-market-rate provider is usually the cheapest reliable rail. On our conservative model, a €2,000 transfer to India costs about €11 all-in (small fixed fee plus ~0.5%) versus €72 through a traditional bank wire — wire fee, ~2% exchange-rate margin and correspondent charges. Compare the INR amount received and confirm the live quote before sending.",
      },
      {
        q: "What is a BSN and how do I get one?",
        a: "The BSN (burgerservicenummer) is the Dutch citizen service number — banks, employers, insurers and healthcare all use it. You receive it when you register at your municipality (or through your employer if you start work first). Bring your passport, residence documents and birth certificate if requested — and use the multi-currency account bridge until it arrives.",
      },
      {
        q: "How do I receive EUR payments as a freelancer in the Netherlands?",
        a: "Any eurozone IBAN works for SEPA — Dutch and EU clients pay a domestic transfer, free or near-free. A multi-currency account gives you an IBAN immediately plus local details for USD or GBP clients. Invoice in EUR, keep balances in EUR until needed, and convert at the mid-market rate when you do.",
      },
    ],
    relatedSlugs: [
      "revolut-without-credit-history-newcomer-guide",
      "open-wise-account-before-moving-abroad",
      "multi-currency-account-digital-nomads",
      "send-money-home-low-fees-any-country",
    ],
  },
  {
    slug: "spain",
    country: "Spain",
    countryShort: "Spain",
    region: "Europe",
    photo: "/images/money-stack/spain.png",
    photoAlt:
      "Three newcomers — an Ecuadorian woman, a North African man and a Spanish woman — celebrating together on a sunny Madrid plaza near a bank office",
    title: "The Expat Money Stack in Spain (2026): Accounts, Cards, Insurance & Sending Money Home",
    metaDescription:
      "The expat money stack for Spain in 2026: an IBAN that receives salary before your NIE, a Spanish account for rent and payroll, insurance that fits your visa route, and the cheapest ways to send money to Morocco, India or Latin America.",
    targetKeyword: "expat money stack spain",
    secondaryKeywords: [
      "open spanish bank account as an expat",
      "spanish bank account without nie",
      "best way to send money from spain to morocco",
      "spain student visa health insurance",
      "receive eur payments as a freelancer",
      "empadronamiento banking",
    ],
    updated: "December 2026",
    demoAmount: 2000,
    defaultCorridor: "eur-mad",
    corridors: ["eur-mad", "eur-inr", "eur-usd", "eur-gbp"],
    answer:
      "The expat money stack in Spain in 2026 has four layers: a multi-currency account that receives EUR with an IBAN while your NIE and empadronamiento progress, a Spanish account for rent and payroll, insurance that matches your visa route, and a mid-market provider for sending money home — on our model, a €2,000 transfer to Morocco costs about €11 through a transparent provider versus €70 through a traditional bank wire.",
    layers: [
      {
        title: "Layer 1 — the account that receives EUR like a local",
        intro:
          "Spanish employers and landlords work with a Spanish IBAN — but SEPA rules mean any eurozone IBAN is valid for euro payments. A multi-currency account gives you an IBAN on day one, before your NIE (foreigner identity number) or empadronamiento (municipal registration) are done, so salary, freelance income and deposits have somewhere to land immediately.",
        bullets: [
          "Your IBAN works for Spanish payroll and rent SEPA transfers from day one — no NIE needed for this layer.",
          "Hold EUR, pay Spanish bills directly, and convert at the mid-market rate when you choose.",
          "SEPA transfers are free or near-free — receiving your salary should never cost you anything.",
          "Use it to fund the layer-2 Spanish account once your documents are ready.",
        ],
      },
      {
        title: "Layer 2 — the Spanish account for daily life",
        intro:
          "Traditional Spanish banks typically ask for the NIE or TIE card plus empadronamiento; digital banks and fintechs are usually faster and accept a passport with proof of status. Empadronamiento — registering at your town hall — is worth doing immediately: it is cheap, fast, and serves as proof of address for banking, healthcare and school enrollment.",
        bullets: [
          "Get your empadronamiento first — it doubles as proof of address almost everywhere.",
          "Digital banks open with a passport while traditional banks want the NIE/TIE — use the fast route first.",
          "Bring to any branch: passport, NIE or visa documents, empadronamiento certificate, and your contract or school certificate.",
          "Check the account's monthly fee — fee-free online options exist; Spanish banking is competitive if you ask.",
        ],
      },
      {
        title: "Layer 3 — insurance that matches your visa route",
        intro:
          "Spain ties health access to status and contributions: employees get public coverage through payroll, long-term residents through the social system, and many student and non-lucrative visa routes explicitly require private insurance with full coverage in Spain, often from an insurer authorized in Spain. Your consulate's checklist is the authority — match it exactly, then close the remaining gaps.",
        bullets: [
          "Check your visa route's insurance requirement — many Spanish student and non-lucrative visas require a full-coverage private policy.",
          "Employees: public coverage flows from payroll registration — confirm your health card (tarjeta sanitaria) is underway.",
          "Students: verify whether your school offers a plan that satisfies the visa, or buy a compliant private policy.",
          "Mind coverage start dates — the arrival window before your first registration is the classic gap.",
        ],
      },
      {
        title: "Layer 4 — sending money home from Spain",
        intro:
          "Spain is one of Europe's largest remittance senders — to Morocco and across Latin America. Whatever the corridor, the pattern holds: the bank's hidden margin dwarfs its visible fee. On our model, a €2,000 transfer to Morocco costs about €11 through a mid-market provider versus €70 through a bank wire. For Latin American corridors outside our table, run the live provider quote — the savings pattern is the same.",
        bullets: [
          "Compare the final amount received in MAD or your home currency — the rate is the real fee.",
          "Mid-market providers: small fixed fee plus ~0.5% transparent cost, versus wire fee + ~2% margin + correspondent fees.",
          "Hold EUR in layer 1 and choose your conversion moment — monthly remitters gain real money.",
          "Confirm the recipient side deposits locally (bank, mobile wallet or cash pickup) with no receiving fee.",
        ],
      },
    ],
    mistakes: [
      "Queuing at a traditional bank without a NIE when a digital bank would open the same week with a passport.",
      "Skipping empadronamiento because rent 'already proves the address' — it is the cheapest document you will ever need.",
      "Sending remittances by bank wire — the ~2% margin is the most expensive invisible thing in your life.",
      "Buying the consulate-listed insurance without comparing coverage — the list is a floor, not a recommendation.",
      "Running the first month on a home card: conversion markup on rent, deposit and every coffee.",
    ],
    faqs: [
      {
        q: "Can I open a Spanish bank account without a NIE?",
        a: "Often yes — several digital banks and fintechs open accounts with just a passport and proof of status, while traditional Spanish banks typically want the NIE or TIE card. Apply for your NIE as early as your route allows, register for empadronamiento in parallel, and use the multi-currency account as your bridge for salary and rent in the meantime.",
      },
      {
        q: "What is the cheapest way to send money from Spain to Morocco?",
        a: "A mid-market-rate provider is usually the cheapest reliable rail. On our conservative model, a €2,000 transfer to Morocco costs about €11 all-in (small fixed fee plus ~0.5%) versus €70 through a traditional bank wire — wire fee, ~2% exchange-rate margin and correspondent charges. Compare the MAD amount your family actually receives, and confirm the live quote before sending.",
      },
      {
        q: "What is empadronamiento and why does it matter for banking?",
        a: "Empadronamiento is the municipal registration of your address — a short appointment at the town hall with your passport and rental agreement. The certificate it produces is the standard proof of address for banks, healthcare, schools and visa procedures. It costs nothing and is usually issued the same day, so do it in your first week.",
      },
      {
        q: "Do I need private health insurance for a Spanish student visa?",
        a: "Many Spanish student and non-lucrative visa routes require a private policy with full coverage in Spain from an authorized insurer — the consulate checklist defines the minimums. Employees get public coverage through payroll instead. Verify the exact requirement for your route before buying, and make sure the policy starts on your arrival date.",
      },
      {
        q: "How do I receive EUR payments as a freelancer in Spain?",
        a: "Any eurozone IBAN works for SEPA — clients pay a domestic transfer, free or near-free. A multi-currency account gives you an IBAN immediately plus USD and GBP details for international clients. For working legally as a freelancer, register as autónomo with the social system — insurance and contributions follow your registration, so sort it before invoicing regularly.",
      },
    ],
    relatedSlugs: [
      "revolut-without-credit-history-newcomer-guide",
      "open-wise-account-before-moving-abroad",
      "send-money-home-low-fees-any-country",
      "get-paid-remote-work-anywhere",
    ],
  },
  {
    slug: "ireland",
    country: "Ireland",
    countryShort: "Ireland",
    region: "Europe",
    photo: "/images/money-stack/ireland.png",
    photoAlt:
      "Three newcomers — a Nigerian woman, an Eastern European man and an Irish woman — walking together on a Dublin street near a Georgian bank building",
    title: "The Expat Money Stack in Ireland (2026): Accounts, Cards, Insurance & Sending Money Home",
    metaDescription:
      "The expat money stack for Ireland in 2026: EUR account details before your PPS number, an Irish current account for daily life, health cover that fits your situation, and the cheapest ways to send money to India or Morocco.",
    targetKeyword: "expat money stack ireland",
    secondaryKeywords: [
      "open irish bank account as an expat",
      "irish bank account pps number",
      "best way to send money from ireland to india",
      "do i need an irish iban to be paid",
      "receive eur payments as a freelancer",
      "health insurance for expats ireland",
    ],
    updated: "December 2026",
    demoAmount: 2000,
    defaultCorridor: "eur-inr",
    corridors: ["eur-inr", "eur-mad", "eur-usd", "eur-gbp"],
    answer:
      "The expat money stack in Ireland in 2026 has four layers: a multi-currency account that receives EUR with an IBAN before your PPS number, an Irish current account for daily life, health cover that fits your situation, and a mid-market provider for sending money home — on our model, a €2,000 transfer to India costs about €11 through a transparent provider versus €72 through a traditional bank wire.",
    layers: [
      {
        title: "Layer 1 — the account that receives EUR like a local",
        intro:
          "Irish employers pay by SEPA to an IBAN — and SEPA rules prohibit requiring an Irish IBAN for euro payments, so any eurozone IBAN is valid for your salary. A multi-currency account gives you one on day one, before your PPS number or Irish address proofs exist, so your first salary lands while the local paperwork catches up.",
        bullets: [
          "Employers legally cannot insist on an Irish IBAN for euro payments — SEPA rules protect you; your IBAN works from day one.",
          "Hold EUR, pay Irish bills directly, and convert at the mid-market rate when you choose.",
          "SEPA transfers are free or near-free — receiving your salary costs nothing if your rail is right.",
          "Use this bridge to fund deposits and rent while your PPS number and Irish account progress.",
        ],
      },
      {
        title: "Layer 2 — the Irish current account for daily life",
        intro:
          "Irish banks ask for three things: photo ID, your PPS number (the personal public service number) and proof of address. The PPS comes through your employer or the government offices — get it moving immediately, because banks, payroll and revenue all hang off it. Digital-first banks are typically faster than branch appointments in your first weeks.",
        bullets: [
          "Get your PPS number moving in week one — banks, payroll and revenue all depend on it.",
          "Bring to the bank: passport, PPS number, and proof of address (tenancy agreement, utility bill or employer letter).",
          "Online-first banks usually open faster than branch queues for newcomers.",
          "Watch account maintenance fees — Irish banks charge them; fee-free options exist, so compare before you commit.",
        ],
      },
      {
        title: "Layer 3 — health cover that fits your situation",
        intro:
          "Ireland's system mixes public and private access: residents qualify for public healthcare, with GP visits typically paid per visit unless covered by arrangements, and private insurance is widespread for speed and choice. EU arrivals can often use their EHIC initially; students should check their institution's arrangements. Map your actual gaps — GP access and the first weeks before registration are where surprises happen.",
        bullets: [
          "Check your public coverage status through your residence and employment situation first.",
          "EU newcomers: your EHIC often covers the transition period — confirm its scope before relying on it.",
          "Students: check the college's medical arrangements and any insurance it requires or provides.",
          "If you take private cover, match it to the real gaps (GP visits, urgent care speed) — not to the brochure.",
        ],
      },
      {
        title: "Layer 4 — sending money home from Ireland",
        intro:
          "Ireland's diaspora is famous, but today's remitters include the Polish, Indian, Brazilian, Nigerian and Filipino communities — and the economics are universal: the bank's hidden margin dwarfs its visible fee. On our model, a €2,000 transfer to India costs about €11 through a mid-market provider versus €72 through a bank wire. For corridors outside our table, the live provider quote shows the same pattern.",
        bullets: [
          "Compare the final amount received in your home currency — the rate hides the real fee.",
          "Mid-market providers: small fixed fee plus ~0.5% transparent cost, versus the bank's stacked total.",
          "Hold EUR in layer 1 and time your conversions — rates move more than fees.",
          "Confirm the recipient side deposits locally with no receiving fee.",
        ],
      },
    ],
    mistakes: [
      "Postponing the PPS number application — everything (bank, payroll, revenue) queues behind it.",
      "Assuming your UK or US card setup works cheaply in EUR — every payment pays a conversion markup.",
      "Sending remittances by bank wire — the ~2% margin is the most expensive invisible thing in your life.",
      "Underestimating the cash buffer for Irish rentals — deposits plus first month in advance is standard.",
      "Waiting for a branch appointment when online-first banks open in days with the same documents.",
    ],
    faqs: [
      {
        q: "Can I open an Irish bank account as a newcomer?",
        a: "Yes — the requirements are photo ID (passport), your PPS number and proof of Irish address. Start the PPS application in your first week, and use a multi-currency account as your bridge for salary and rent until the Irish account opens. Online-first banks are typically the fastest route for newcomers.",
      },
      {
        q: "Do I need an Irish IBAN to be paid in Ireland?",
        a: "No. Under SEPA rules, euro payments cannot require an Irish IBAN — any eurozone IBAN must be accepted for euro transfers. A multi-currency account gives you an IBAN immediately. An Irish current account is still useful for daily life (fees, Direct Debits, cash handling), so add it once your PPS and address proofs are ready.",
      },
      {
        q: "What is the cheapest way to send money from Ireland to India?",
        a: "A mid-market-rate provider is usually the cheapest reliable rail. On our conservative model, a €2,000 transfer to India costs about €11 all-in (small fixed fee plus ~0.5%) versus €72 through a traditional bank wire — wire fee, ~2% exchange-rate margin and correspondent charges. Compare the INR amount received and confirm the live quote before sending.",
      },
      {
        q: "What is a PPS number and how do I get one?",
        a: "The Personal Public Service Number is Ireland's identity number for banks, payroll, revenue and public services. Newcomers usually get it through their employer's payroll registration or directly from the government offices handling your situation, with photo ID and proof of why you need it. Start early — several parts of your money stack wait for it.",
      },
      {
        q: "Do I need health insurance in Ireland?",
        a: "Residents qualify for public healthcare, but GP visits are typically paid per visit, and private insurance is common for speed and choice. EU arrivals can often use their EHIC during the transition, and students should check their college's arrangements. Assess your real gaps — GP access and arrival weeks — then cover those, rather than buying the biggest brochure.",
      },
    ],
    relatedSlugs: [
      "revolut-without-credit-history-newcomer-guide",
      "open-wise-account-before-moving-abroad",
      "send-money-home-low-fees-any-country",
      "get-paid-remote-work-anywhere",
    ],
  },
];

export function moneyStackBySlug(slug: string): MoneyStack | undefined {
  return MONEY_STACKS.find((stack) => stack.slug === slug);
}
