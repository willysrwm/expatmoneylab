// FILE LOCATION: src/lib/data/articles.ts — all 11 guides' content lives here.
// To add a new guide: copy the shape of an existing entry and append it to ARTICLES.
import { PARTNERS } from "./affiliates";

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "cta"; partnerId: string; heading: string; text: string; buttonLabel: string; visual?: string }
  | { type: "tip"; text: string }
  | { type: "calculator" }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "faq"; items: { q: string; a: string }[] };

export type Article = {
  slug: string;
  title: string;
  metaDescription: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  /** Short human-readable label shown on guide cards (e.g. "US banking"). */
  category: string;
  readMinutes: number;
  updated: string;
  blocks: ArticleBlock[];
};

export const ARTICLES: Article[] = [
  {
    slug: "us-bank-account-new-arrivals-no-credit-history",
    title: "No Credit Check Bank Account (US): 7 Realistic Options for New Arrivals (2026)",
    metaDescription:
      "Can you open a US bank account with no credit check? Yes — here is what banks actually verify, 7 options that approve newcomers, and the documents to prepare.",
    targetKeyword: "bank account no credit check",
    secondaryKeywords: [
      "bank accounts with no credit check",
      "us bank account for new arrivals no credit history",
      "open us bank account without ssn",
      "no credit history bank account usa",
      "best bank account for expats in the us",
    ],
    category: "US banking",
    readMinutes: 9,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Yes — you can open a US bank account with no credit check. For a checking account, banks verify identity and address, not your credit score; credit history only matters for credit cards, loans and overdrafts. The real gate for newcomers is paperwork: an SSN or ITIN helps at some institutions, but several strong options work without one. Here are the 7 realistic options, in the order most newcomers actually use them.",
      },
      {
        type: "image",
        src: "/images/guides/us-bank-account.png",
        alt: "A bank advisor helping a newcomer open her first US bank account at a branch counter, passport and documents on the desk",
        caption: "No credit history needed: a passport, a local address and one appointment are usually enough for a first checking account.",
      },
      { type: "h2", text: "Do US banks run credit checks?" },
      {
        type: "p",
        text: "For a standard checking or savings account, no credit check is involved. Banks run identity verification (KYC) — legal name, date of birth, address, ID number — and screen for account fraud. What newcomers actually run into is a different kind of check:",
      },
      {
        type: "list",
        items: [
          "ChexSystems: the US banking-history registry. It tracks closed accounts and unpaid fees — not credit. A blank record (your case, as a newcomer) is fine; only a negative history causes refusals.",
          "Overdraft protection and credit lines: these are credit products and can involve a hard inquiry. Skip them in your first months.",
          "SSN or ITIN: required by full US institutions, but not by all providers — a paperwork question, not a credit one.",
        ],
      },
      {
        type: "p",
        text: "And if a US bank has refused you before, \"second chance checking\" accounts exist precisely for that case — simplified accounts with no credit check. As a newcomer with no US banking history, you are on the clean side of the ledger: your challenge is documents, not scores.",
      },
      { type: "h2", text: "Why it feels hard (and why it is not)" },
      {
        type: "p",
        text: "US banks traditionally screen applicants using two layers: identity verification (KYC), which is mandatory for everyone, and credit checks, which only matter for credit products. A checking or savings account normally requires the first layer only. The friction you feel comes from documents: providers each define \"US resident\" slightly differently, and some ask for an SSN or ITIN as part of their onboarding, while others accept a passport and a local address. None of this is about your creditworthiness.",
      },
      { type: "h2", text: "What documents you should prepare first" },
      {
        type: "list",
        items: [
          "Passport (and visa or entry stamp if applicable) — the universal identity document.",
          "Proof of US address: lease, utility bill, or an employer letter. This is the document newcomers miss most often.",
          "A second form of ID if you have one (national ID, driver's license from your home country).",
          "Your SSN or ITIN if you already have one — it removes most friction, but it is not always required.",
          "An initial deposit method: money already in a multi-currency account beats carrying cash.",
        ],
      },
      {
        type: "tip",
        text: "Practical order of operations: open a multi-currency account first (option 1 below), use it to fund everything else, and only then apply to US institutions that require more paperwork.",
      },
      { type: "h2", text: "The 7 options, from fastest to most complete" },
      { type: "h3", text: "1. A multi-currency account (Wise) as your landing account" },
      {
        type: "p",
        text: "A Wise account is not a US bank account, but it solves the first-week problem: hold USD alongside 40+ currencies, receive payments, and convert at the mid-market rate with transparent fees. Identity checks are digital and, in most cases, a passport plus proof of address is enough — Wise is widely used by people who do not yet have an SSN. It is our default first recommendation because it keeps your money usable while you handle US paperwork.",
      },
      {
        type: "cta",
        partnerId: "wise",
        visual: "/images/wise/globe-web.png",
        heading: "Our pick for the first-week account",
        text: "Wise lets you hold and convert USD and 40+ currencies at the mid-market rate, with fees shown upfront.",
        buttonLabel: "Check Wise eligibility",
      },
      { type: "h3", text: "2. A global neobank (Revolut) for everyday spending" },
      {
        type: "p",
        text: "Revolut offers a US account with card, budgeting and transfers. US onboarding asks for a US address and identity verification, and — depending on the features you activate — a Social Security Number or ITIN may be requested. If yours is still in process, start with option 1 and apply here once your documents are ready. Full eligibility details and current requirements are in our dedicated Revolut guide below.",
      },
      { type: "h3", text: "3–4. US neobanks built for simplicity (SoFi and similar)" },
      {
        type: "p",
        text: "App-based US institutions such as SoFi bundle checking, savings and investing with no monthly account fees, and a checking account involves no credit check. They are full US financial institutions though: expect to provide an SSN or ITIN during signup. Once your number arrives, they become one of the smoothest accounts to run day to day.",
      },
      {
        type: "tip",
        text: "Once your SSN or ITIN is in hand, app-based US institutions that bundle checking, savings and investing with no monthly account fees (SoFi and similar) become smooth everyday accounts — and a clean checking history strengthens your card applications.",
      },
      { type: "h3", text: "5–6. Traditional banks with newcomer-friendly branches" },
      {
        type: "p",
        text: "Large retail banks (the names everyone knows) still have one advantage: you can walk into a branch with your passport and lease and let a human handle the paperwork. Several major banks offer accounts specifically marketed to international customers or students, sometimes with a local-address requirement and a monthly fee that is waived under simple conditions (direct deposit, minimum balance). The checking account itself involves no credit check — the screen is identity and banking history. Call ahead and ask exactly which documents their branch accepts for newcomers: policies differ from state to state.",
      },
      { type: "h3", text: "7. A credit-union account for the long run" },
      {
        type: "p",
        text: "Credit unions are member-owned, often accept alternative identification more flexibly than big banks, and charge fewer fees. Membership is usually tied to where you live or work, which makes them a good second account once your address is stable. They rarely appear in \"best bank\" lists because they do not advertise — which is exactly why locals like them.",
      },
      { type: "h2", text: "Comparison at a glance" },
      {
        type: "table",
        head: ["Option", "SSN/ITIN often required?", "Credit check?", "Best for", "Speed"],
        rows: [
          ["Wise (multi-currency)", "Usually not for the base account", "No", "First weeks, receiving money from abroad", "Same day"],
          ["Revolut (US)", "Sometimes, per feature", "No", "Everyday card spending", "1–3 days"],
          ["SoFi and similar neobanks", "Yes", "No for checking", "Long-term US banking", "1–3 days"],
          ["Traditional bank (branch)", "Varies", "No — ChexSystems instead", "Cash deposits, in-person help", "Same week"],
          ["Credit union", "Varies", "Usually no", "Low-fee everyday banking", "Same week"],
        ],
      },
      { type: "h2", text: "Mistakes that cost newcomers money" },
      {
        type: "list",
        items: [
          "Letting a salary arrive in cash because \"no bank would take me\" — a landing account fixes this in days, not months.",
          "Converting large amounts at airport rates or via unregulated exchangers — the FX margin alone is often 2–4%.",
          "Applying for credit cards before building 6 months of account history — rejections also leave traces on your file.",
          "Adding overdraft protection to a first checking account — it is a small credit line and can trigger a hard inquiry. You do not need it in month one.",
          "Ignoring the monthly fee conditions — a $12/month fee is $144/year for nothing.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Can I open a US bank account with no credit check?",
            a: "Yes. A standard checking or savings account involves identity verification, not a credit check — banks may look at ChexSystems (banking history) instead of your credit score. Credit checks start with credit products: overdraft lines, credit cards and loans.",
          },
          {
            q: "What checking account options help newcomers?",
            a: "Three layers work in sequence: a multi-currency landing account (Wise) opened before arrival and usable immediately; a neobank checking account (SoFi and similar) once your SSN or ITIN exists; and a traditional bank branch for cash deposits and in-person help. None of the three requires a credit check for the checking account itself.",
          },
          {
            q: "Can I open a US account before I physically arrive?",
            a: "Traditional banks usually require in-person identity verification. Digital providers like Wise are designed exactly for this phase: you can open and fund the account from abroad, then use it immediately on arrival.",
          },
          {
            q: "Is my money safe in a neobank?",
            a: "Check two things on the provider's official site: FDIC insurance through partner banks (standard for US neobanks) and the legal entity operating your account. Both Wise and established US neobanks publish this information clearly.",
          },
          {
            q: "Will opening these accounts build my credit score?",
            a: "No — account activity is not reported to credit bureaus. Credit building starts with products like secured cards or credit-builder loans once your SSN/ITIN exists.",
          },
        ],
      },
    ],
  },
  {
    slug: "wise-vs-traditional-bank-transfer-fees",
    title: "Wise vs Bank Transfer: Real Fees, Exchange Rates and Hidden Costs (2026)",
    metaDescription:
      "Wise vs bank transfer compared: wire fees, hidden exchange-rate margins and correspondent charges, with worked examples from $500 to $20,000. See the real cost before you send.",
    targetKeyword: "wise vs traditional bank transfer fees",
    secondaryKeywords: [
      "wise vs bank transfer",
      "wise vs bank exchange rates",
      "international transfer hidden fees",
      "bank wire vs wise cost",
      "cheapest way to send money abroad",
    ],
    category: "Money transfers",
    readMinutes: 7,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Wise vs bank transfer — which one actually costs less when you send money abroad? The most expensive part of an international transfer is usually not the fee you are shown — it is the one you are not. Traditional banks make money on the exchange rate margin, a percentage quietly added on top of the \"free\" or low-fee wire. Multiply that by every transfer you make as an expat and the difference becomes a monthly budget line. Here is how to see it, measure it, and avoid it.",
      },
      {
        type: "image",
        src: "/images/guides/wise-vs-bank-transfer.png",
        alt: "A man comparing two international transfer options side by side on a laptop and smartphone, calculator and notebook on the desk",
        caption: "Same money, two routes: the fee table and the exchange-rate margin decide everything — see the worked example below.",
      },
      { type: "h2", text: "The three layers of a bank transfer cost" },
      {
        type: "list",
        items: [
          "The wire fee: the visible cost, typically $15–$35 per international transfer, sometimes free for premium accounts.",
          "The FX margin: the hidden cost — most banks add 1–3% on top of the mid-market exchange rate. On $10,000, that is $100–$300.",
          "Correspondent bank fees: intermediary banks may take $10–$25 along the way, often deducted from what the recipient actually receives.",
        ],
      },
      {
        type: "p",
        text: "Modern multi-currency providers like Wise attack all three layers: transfers are priced as a small fixed fee plus a transparent percentage (typically well under 1% on major corridors), the exchange rate is the mid-market rate you can verify on any currency site, and there are no surprise intermediary deductions.",
      },
      { type: "h2", text: "A worked example: from $500 to $20,000" },
      {
        type: "table",
        head: ["Amount sent", "Traditional bank (estimate)", "Wise (estimate)", "What you save"],
        rows: [
          ["$500", "≈ $50", "≈ $3", "≈ $47"],
          ["$5,000", "≈ $125–140", "≈ $23", "≈ $100+"],
          ["$20,000", "≈ $425–440", "≈ $91", "≈ $335+"],
        ],
      },
      {
        type: "p",
        text: "Assumptions for this estimate: a typical bank wire ($25 fee, a 2% exchange-rate margin, up to $15 in correspondent charges) versus Wise priced as its small fixed fee plus roughly 0.45% on a major corridor such as USD to EUR. Exact figures vary by corridor and payment method — always check the live quote before sending. On a single $5,000 transfer the traditional route costs about five times more, and a family sending one transfer a month loses a new phone every year without ever seeing a fee on a statement. Use the calculator below to run your own amount and corridor: the headline is free, and the full breakdown unlocks with the free newsletter.",
      },
      { type: "calculator" },
      {
        type: "cta",
        partnerId: "wise",
        visual: "/images/wise/globe-web.png",
        heading: "See your real quote before sending",
        text: "Wise shows the exact fee and the guaranteed mid-market rate before you confirm any transfer — no estimate games.",
        buttonLabel: "Get a live quote on Wise",
      },
      { type: "h2", text: "Wise vs bank exchange rates: where the real damage happens" },
      {
        type: "p",
        text: "Fees are only half the story — the exchange rate is the other half. Wise converts at the mid-market rate, the midpoint between the buy and sell prices you can verify on any live currency site or on Google. Banks quote their own rate with their margin already baked in, often 1–3% on major pairs. The margin never appears as a line item: it is simply a worse rate than the real one.",
      },
      {
        type: "p",
        text: "Illustrative example: you send €5,000 to a US account. If the mid-market rate is 1.08 dollars per euro and your bank offers 1.05, you receive $150 less than the real rate — before any wire fee. Wise would apply the 1.08 rate and show its small fee separately, in dollars, before you confirm.",
      },
      {
        type: "tip",
        text: "The rate gap is invisible on statements — it shows up only as fewer dollars received. Compare the bank's quoted rate to the mid-market rate the same minute, and treat any difference as a hidden fee.",
      },
      { type: "h2", text: "When a traditional bank is still the right choice" },
      {
        type: "p",
        text: "Fairness matters: for very large, regulated transfers (property purchases, business settlements), a bank gives you a named contact, same-day SWIFT tracking and a paper trail your lawyer may require. For cash deposits and local banking, you need a bank account anyway. The rational setup most expats land on: keep the bank for local banking, and route international conversions through a transparent provider.",
      },
      { type: "h2", text: "How to turn one comparison into a yearly savings figure" },
      {
        type: "list",
        items: [
          "Take the rate gap you just measured (or the table above) as the cost of one transfer.",
          "Multiply it by how often you send: monthly expat transfers turn a $100 gap into $1,200 a year.",
          "Add the visible wire fees to get your true annual cost of banking the old way.",
          "Ask the bank for the \"all-in rate\" in writing before your next transfer; vague answers are themselves informative.",
        ],
      },
      {
        type: "tip",
        text: "Banks sometimes waive wire fees for premium accounts but keep the FX margin. Always compare total cost, not the advertised line item.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Is Wise cheaper than a bank transfer?",
            a: "For international transfers, almost always. Banks typically charge a flat wire fee plus a 1–3% exchange-rate margin, while Wise charges a small fixed fee plus a transparent percentage — usually well under 1% on major corridors. For tiny transfers inside the same currency area (for example SEPA in euros), a bank can be effectively free, so check per case.",
          },
          {
            q: "Does Wise really use the real exchange rate?",
            a: "Yes — Wise converts at the mid-market rate, the midpoint between buy and sell prices you can verify on any live currency site, and shows its fee separately. Banks quote a rate that already includes their margin, which is why the same transfer receives less money.",
          },
          {
            q: "Is Wise safe for large amounts?",
            a: "Wise is a regulated financial institution in each market it operates in and safeguards client funds per local rules. For very large one-off transfers, some users split amounts across providers; always check the official safeguarding page.",
          },
          {
            q: "Why do fees differ by corridor?",
            a: "Pricing reflects local payment rails: a transfer inside SEPA Europe costs cents, while corridors relying on SWIFT cost more. The provider's calculator shows the exact figure per corridor before you commit.",
          },
        ],
      },
    ],
  },
  {
    slug: "revolut-without-credit-history-newcomer-guide",
    title: "Can You Get Revolut Without a Credit History? A Newcomer's Eligibility Guide",
    metaDescription:
      "Does Revolut require a credit history or SSN? What newcomers to the US and UK actually need to sign up, plus the common reasons applications stall.",
    targetKeyword: "can i get revolut without credit history",
    secondaryKeywords: [
      "revolut eligibility newcomers",
      "revolut without ssn",
      "revolut for expats requirements",
    ],
    category: "Neo-banking",
    readMinutes: 5,
    updated: "November 2026",
    blocks: [
      {
        type: "p",
        text: "\"Do I need a credit score to open Revolut?\" is one of the first questions every newcomer asks — and the short answer is no. Revolut is a spending account, not a lender: opening it is an identity-verification process (KYC), not a credit decision. What trips people up is not the credit check that does not exist, but the identity and residency requirements that do. Here is exactly what to expect.",
      },
      {
        type: "image",
        src: "/images/guides/revolut-newcomer.png",
        alt: "A young professional setting up a mobile banking account on her smartphone in a bright city cafe, laptop beside her",
        caption: "A phone, an ID document and a legal address: that is all a newcomer needs to start a proper account history.",
      },
      { type: "h2", text: "KYC vs credit check: the distinction that matters" },
      {
        type: "p",
        text: "A credit check asks: how have you handled debt? A KYC check asks: who are you and where do you live? Payment accounts like Revolut, Wise or a standard checking account run the second, not the first. Your empty credit file is irrelevant here. What must be real: your identity document, your address, and (for some US features) your tax identification number.",
      },
      { type: "h2", text: "What Revolut asks for, country by country" },
      {
        type: "table",
        head: ["Residence", "Core requirements", "Credit history needed?"],
        rows: [
          ["United States", "US address, government ID, SSN or ITIN may be requested for full features", "No"],
          ["United Kingdom", "UK address, passport or BRP", "No"],
          ["European Union", "EU address, national ID or passport", "No"],
          ["Other supported countries", "Local ID + address per Revolut's country list", "No"],
        ],
      },
      {
        type: "p",
        text: "Note the pattern: identity and address everywhere; tax ID mostly for the US. Availability of the product itself varies by country — Revolut's official site lists supported countries, and features differ between regions.",
      },
      { type: "h2", text: "Step-by-step: signing up as a newcomer" },
      {
        type: "list",
        items: [
          "Download the app and start registration with your legal name exactly as on your ID.",
          "Verify identity with a valid passport or national ID — photos must be uncropped and glare-free.",
          "Enter your current address; a hotel address will usually fail, a lease or employer letter address passes.",
          "If prompted for SSN/ITIN and you do not have one yet, check which features remain available; you can complete verification later once the number arrives.",
          "Order the physical card only after the digital card works — it ships only to your verified address.",
        ],
      },
      {
        type: "cta",
        partnerId: "revolut",
        heading: "Ready to try?",
        text: "Check eligibility and current sign-up requirements directly on Revolut's official site — takes about 10 minutes.",
        buttonLabel: "Open Revolut's official page",
      },
      { type: "h2", text: "The 4 common reasons applications stall" },
      {
        type: "list",
        items: [
          "Name mismatch: nickname on the app vs full legal name on the passport.",
          "Address proof that cannot be verified (temporary accommodation).",
          "Blurred or cropped ID photos — the automated check rejects them instantly.",
          "Applying from outside the service area, e.g. registering with a US app while still living abroad without US residency.",
        ],
      },
      {
        type: "tip",
        text: "If your US paperwork is not ready yet, open a multi-currency account first and add Revolut later. Our guide to US accounts for new arrivals covers the order of operations.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Does Revolut check my credit score?",
            a: "Not for the standard account. Only certain credit products (like credit features or loans where offered) involve credit checks.",
          },
          {
            q: "Can I open Revolut before moving?",
            a: "You can register only in countries where Revolut operates and with a verifiable address there. Most newcomers open their first multi-currency account internationally, then add local options after arrival.",
          },
          {
            q: "Is Revolut a bank?",
            a: "It depends on the region: in the EU it operates under a banking licence; in the US, money features are provided with partner banks and eligibility is disclosed on their official site. Either way, opening the account is a KYC process, not a credit one.",
          },
        ],
      },
    ],
  },
  {
    slug: "open-wise-account-before-moving-abroad",
    title: "Can You Open a Wise Account Before Moving Abroad? Documents, Limits & Setup (2026)",
    metaDescription:
      "Yes — you can open and fund a Wise account from abroad before you move. What documents you need, what limits apply, and how to use it for rent, tuition and your first salary.",
    targetKeyword: "open wise account before moving abroad",
    secondaryKeywords: [
      "wise account requirements documents",
      "wise account for expats",
      "open wise account without proof of address",
    ],
    category: "Neo-banking",
    readMinutes: 6,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Moving abroad has a chicken-and-egg problem: banks in your new country want local documents you can only get after arriving, while landlords, universities and employers want to be paid before that. A Wise account breaks the loop — you can open it from your current country, while you still live abroad, and use it from day one. The short answer to the question in the title is yes: opening a Wise account from abroad is normal usage, not a workaround. It is an identity-verification process (KYC), not a credit decision, so your empty credit file plays no role.",
      },
      {
        type: "image",
        src: "/images/guides/wise-before-moving.png",
        alt: "A person opening an online bank account on a laptop at home, surrounded by moving boxes, passport and boarding pass on the desk",
        caption: "The best time to open your first account is before you move — while your home documents are still at hand.",
      },
      { type: "h2", text: "Why Wise works when local banks cannot" },
      {
        type: "p",
        text: "Wise verifies who you are and where you actually live today — not your future country. That single difference is why newcomers use it as their landing account: you open it weeks before the move, fund it from your home bank, and arrive with working money infrastructure instead of a suitcase full of cash. Once you are settled, you keep it as your multi-currency hub and add local accounts on top of it.",
      },
      { type: "h2", text: "What you need to open the account" },
      {
        type: "list",
        items: [
          "A valid passport or national ID — the name you enter must match it exactly.",
          "Proof of your current address: a recent bank statement or utility bill usually works.",
          "A phone number and email you can verify on the spot.",
          "A way to fund the account: a transfer from your home bank, or a card.",
          "A few minutes for the identity check — do it in good light with uncropped documents.",
        ],
      },
      { type: "h2", text: "The address rule that trips people up" },
      {
        type: "p",
        text: "Enter the address where you genuinely live right now. Two frequent failures: using the future foreign address before you actually reside there, and using a hotel or temporary address. Both get rejected, because verification is about your real, current residence. Also check the supported-countries list on Wise's official site before starting — availability and exact document requirements depend on where you live.",
      },
      {
        type: "table",
        head: ["What is checked", "What passes easily", "What gets rejected"],
        rows: [
          ["Your identity", "Passport or national ID, full name, uncropped photos", "Nicknames, glare, cropped corners"],
          ["Your address", "Recent bank statement or utility bill with your name", "Hotel bookings, future addresses, screenshots"],
          ["Your funding", "Bank transfer from an account in your own name", "Third-party accounts, anonymous cash top-ups"],
        ],
      },
      {
        type: "cta",
        partnerId: "wise",
        visual: "/images/wise/globe-web.png",
        heading: "Open your landing account before you fly",
        text: "Wise lets you hold and convert 40+ currencies at the mid-market rate, with the fee shown before you confirm anything.",
        buttonLabel: "Check Wise eligibility",
      },
      { type: "h2", text: "What you can already do before arrival" },
      {
        type: "list",
        items: [
          "Hold and convert between 40+ currencies at the mid-market rate.",
          "Receive account details in several major currencies (like USD, EUR or GBP) once eligible — enough to receive a salary or refunds.",
          "Pay your first deposits: rent holds, tuition, agency fees.",
          "Order the physical card to your verified address, or pay with the digital card immediately.",
        ],
      },
      {
        type: "image",
        src: "/images/wise/smoney-article-review.png",
        alt: "The Wise debit card — explanation page from wise.com",
        caption: "The Wise debit card ships with the multi-currency account. Screenshot: wise.com.",
      },
      { type: "h2", text: "Limits, timing and honest caveats" },
      {
        type: "p",
        text: "New accounts start with lower limits until full verification completes, and some features unlock progressively — the app shows exactly what applies to you. Opening often takes minutes to a same-day result when documents are clean, but allow a few days of margin before your move. And be precise about what Wise is: a regulated electronic-money institution that safeguards your funds — not a bank with deposit insurance. For large long-term savings, a local bank account remains the right home; for the moving period and multi-currency transfers, Wise is the sharper tool.",
      },
      {
        type: "tip",
        text: "Order of operations for a smooth arrival: open Wise 2–3 weeks before the move, fund it, use it for deposits and first costs, then open local accounts once you have proof of address. Our US and UK guides for new arrivals follow exactly this sequence.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Do I need a Social Security Number or local tax ID?",
            a: "Not for the core account in most countries. Some currency features — particularly US account details — can involve country-specific requirements. The app tells you exactly what is needed for each feature; the base account works with your passport and address.",
          },
          {
            q: "Can I open it while still living in my home country?",
            a: "Yes — that is the normal case for future expats. You register with your current address and documents, then update your details when your residence changes.",
          },
          {
            q: "Is my money safe while it sits there?",
            a: "Wise is regulated in each market it operates in and safeguards customer funds per local rules. The official site publishes the exact licensing and safeguarding pages for your country — they are worth reading before you move serious money.",
          },
        ],
      },
    ],
  },
  {
    slug: "uk-bank-account-new-arrival-no-credit-history",
    title: "No Credit Check Bank Account UK: 7 Realistic Options for New Arrivals (2026)",
    metaDescription:
      "Can you open a UK bank account with no credit check? Yes — here is what banks actually verify, the 7 options that approve newcomers, and the documents to prepare.",
    targetKeyword: "no credit check bank account uk",
    secondaryKeywords: [
      "uk bank account for new arrivals",
      "open uk bank account without credit history",
      "basic bank account no credit check",
      "new to uk bank account requirements",
      "best bank account for expats uk",
    ],
    category: "UK banking",
    readMinutes: 8,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Yes — you can open a UK bank account with no credit check. For a standard current account, banks verify identity (passport or eVisa) and address, not credit history. Credit only matters when you apply for an overdraft, and every major UK bank must offer a fee-free basic bank account with no credit check at all. What you actually need to solve is paperwork: who you are and where you live.",
      },
      {
        type: "image",
        src: "/images/guides/uk-bank-account.png",
        alt: "A newcomer handing documents to a bank clerk across the counter of a classic UK high street branch",
        caption: "UK banks still like a face-to-face start: proof of address and your passport open the door to a current account.",
      },
      { type: "h2", text: "Do UK banks actually run credit checks?" },
      {
        type: "p",
        text: "For a current account, no hard credit check is involved. Banks run an identity verification (KYC) and, at some providers, a soft search of your credit file — it leaves no trace visible to lenders and does not affect your score. What they screen for is identity fraud, not creditworthiness. Two exceptions to know:",
      },
      {
        type: "list",
        items: [
          "Overdrafts: requesting one is a credit application, and that is where a hard check can happen. Skip the overdraft in your first months and you skip the check entirely.",
          "Paid or packaged accounts with bundled perks: some are underwritten like credit products. Choose a free standard account and this never comes up.",
        ],
      },
      {
        type: "p",
        text: "There is also a guaranteed fallback: the basic bank account. All major UK banks committed to offering one — no monthly fee, no overdraft, no credit check, even with a poor or missing credit history. It is a legitimate starting point, not a downgrade, and you can upgrade to a full current account once you are settled.",
      },
      { type: "h2", text: "Why it feels like a catch-22 (and how to break it)" },
      {
        type: "p",
        text: "The classic newcomer loop: banks want proof of address, utility bills come after you rent, and renting often wants a bank. The exit is a landing account opened with lighter requirements, used to receive money and pay your first costs while the standard paperwork catches up. In the UK this loop breaks faster than in the US — fully digital onboarding is the norm, not the exception.",
      },
      { type: "h2", text: "What UK banks actually ask for" },
      {
        type: "list",
        items: [
          "Proof of identity: a valid passport, plus proof of your UK immigration status — most newcomers now use the eVisa share code (BRP cards were phased out at the end of 2024).",
          "Proof of UK address: tenancy agreement, utility bill or UK bank statement; many providers also accept an employer letter, and universities issue enrollment letters for students.",
          "Your current visa or immigration status, checked digitally in most cases.",
          "A UK phone number helps for verification codes — get a UK SIM early, it costs almost nothing.",
        ],
      },
      { type: "h2", text: "The 7 options, from fastest to most established" },
      { type: "h3", text: "1. A Wise account as your landing account" },
      {
        type: "p",
        text: "Before you have UK paperwork, Wise gives you GBP account details to receive payments, plus multi-currency holding for your savings in other currencies. Open it from abroad, arrive operational, then add UK-specific accounts. It is the bridge that makes every other option easier.",
      },
      {
        type: "cta",
        partnerId: "wise-gbp",
        visual: "/images/wise/globe-web.png",
        heading: "Arrive with working money",
        text: "Hold and convert GBP alongside 40+ currencies at the mid-market rate, with fees shown upfront.",
        buttonLabel: "Check Wise eligibility",
      },
      { type: "h3", text: "2. Revolut for day-to-day spending" },
      {
        type: "p",
        text: "Revolut's UK onboarding runs fully in-app: identity document and a verifiable UK address. As with all providers, exact requirements evolve — check the official page for current rules. It pairs well with a landing account: one for conversions and transfers, one for daily card spending.",
      },
      {
        type: "cta",
        partnerId: "revolut",
        heading: "Everyday spending, in-app onboarding",
        text: "Check eligibility and current sign-up requirements directly on Revolut's official site — it takes about 10 minutes.",
        buttonLabel: "Open Revolut's official page",
      },
      { type: "h3", text: "3. App-based challenger banks (Monzo, Starling, Chase UK)" },
      {
        type: "p",
        text: "The UK is the world capital of app-first banking: challengers like Monzo, Starling and Chase UK built their reputation on fast, fully digital onboarding — a passport photo, a selfie and a UK address — and many newcomers get their first real UK account this way. None of the three runs a hard credit check for a standard current account. Eligibility rules change regularly, so verify current requirements on their official sites before applying.",
      },
      { type: "h3", text: "4. The basic bank account: the official no-credit-check option" },
      {
        type: "p",
        text: "Every major high-street bank (Barclays, HSBC, Lloyds, NatWest, Santander and others) offers a basic bank account: no monthly fee, a debit card, direct debits and online payments — and no credit check by design. It has no overdraft, which is exactly why approval does not depend on your credit history. You can apply online or in branch; bring your passport and proof of address. For newcomers with unusual documents or no credit file at all, it is the most certain yes in UK banking.",
      },
      { type: "h3", text: "5. High-street banks with newcomer-friendly branches" },
      {
        type: "p",
        text: "The big retail names offer in-branch onboarding, which helps when your documents are unusual — older passports, complex names, first-time UK visa statuses. Several run accounts marketed to international customers or students, sometimes with a monthly fee waived under simple conditions. Call ahead and ask exactly which documents your local branch accepts: policies differ between banks and even between branches.",
      },
      { type: "h3", text: "6. Credit unions for low-fee everyday banking" },
      {
        type: "p",
        text: "Member-owned and community-based, credit unions are a calm, low-fee second account once your address is stable. They rarely advertise, which is why they are missing from most 'best bank' lists — locals like them exactly for that.",
      },
      { type: "h3", text: "7. Your home bank's UK arm" },
      {
        type: "p",
        text: "If your bank at home has UK operations, ask about transferring your customer file or opening an international account before you move. It is rarely the cheapest option long-term, but it can be the fastest when your file already exists.",
      },
      { type: "h2", text: "Comparison at a glance" },
      {
        type: "table",
        head: ["Option", "UK address needed?", "Credit history needed?", "Best for"],
        rows: [
          ["Wise (landing account)", "Not at first — your current address", "No", "Arriving with working money"],
          ["Revolut (UK)", "Yes, verifiable", "No", "Everyday card spending"],
          ["Challenger banks (Monzo, Starling, Chase UK)", "Yes", "No hard check", "First full UK account"],
          ["Basic bank account (high-street)", "Yes", "No — no check at all", "Maximum certainty, no overdraft"],
          ["High-street bank (branch)", "Yes", "No", "Complex documents, cash deposits"],
          ["Credit union", "Yes, local", "No", "Low-fee everyday banking"],
          ["Home bank's UK arm", "Varies", "No", "Speed via existing relationship"],
        ],
      },
      { type: "h2", text: "Mistakes that cost newcomers money" },
      {
        type: "list",
        items: [
          "Registering with a hotel or Airbnb address — automatic rejection, and a flag on your file.",
          "Converting your savings at airport bureaus — the margin alone is often several percent.",
          "Paying a monthly account fee without checking the waiver conditions (minimum balance, direct deposit).",
          "Applying for credit products before 6 months of account history — rejections leave traces on your file.",
          "Requesting an overdraft with your first account — it is a credit application and the only place a hard check typically hides. Decline it politely for now.",
        ],
      },
      {
        type: "tip",
        text: "Get a UK SIM card on day one: verification codes, banking apps and appointments all depend on a working UK number.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Can I open a UK bank account with no credit check?",
            a: "Yes. Standard current accounts rely on identity and address verification; some banks add a soft search that does not affect your credit file. Overdrafts are the exception — they are credit products. And every major UK bank must offer a fee-free basic bank account with no credit check at all.",
          },
          {
            q: "Will opening a UK bank account affect my credit score?",
            a: "Not the account itself. Most current-account applications involve no hard search, and account activity is not reported to credit reference agencies — it neither helps nor hurts your score. UK credit building starts later, with products like a credit-builder credit card used responsibly.",
          },
          {
            q: "What is a basic bank account?",
            a: "A no-frills current account the major UK banks committed to offering: no monthly fee, no overdraft, no credit check — just a debit card, direct debits and payments. It is designed for people with poor or no credit history, and new arrivals use it as a legitimate stepping stone.",
          },
          {
            q: "Can I open a UK account before arriving?",
            a: "Full UK banks generally require you to be resident and verifiable at a UK address. The standard pattern is a landing account (Wise) opened from abroad, then UK accounts after arrival — exactly the order our guides recommend.",
          },
          {
            q: "What counts as proof of address?",
            a: "Tenancy agreement, utility bill or UK bank statement usually; employer letters and university enrollment letters are widely accepted too. Ask the provider's support for their current list — it varies and changes.",
          },
        ],
      },
    ],
  },
  {
    slug: "start-investing-small-amounts-newcomer-broker",
    title: "How to Start Investing With Little Money as a Newcomer (US, UK & EU)",
    metaDescription:
      "Investing with a small budget as an expat: what to check in a beginner broker, realistic minimums, the costs that eat small portfolios, and a safe first setup.",
    targetKeyword: "start investing with little money",
    secondaryKeywords: [
      "best broker for beginners small amounts",
      "investing as an expat beginner",
      "etoro demo account for beginners",
    ],
    category: "Investing",
    readMinutes: 7,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Once your banking is stable and you have a small buffer, the third pillar is making your money work. The barrier is lower than most newcomers think: broker accounts are opened through identity verification, not credit checks, and today's platforms accept starting amounts that would have been impossible a decade ago. What separates beginners who succeed from those who quit is not the amount — it is the setup.",
      },
      {
        type: "image",
        src: "/images/guides/investing-small-amounts.png",
        alt: "Hands holding a smartphone showing a simple upward-trending investment chart at a kitchen table",
        caption: "Small and regular beats big and rare: the habit matters more than the amount when you start investing.",
      },
      { type: "h2", text: "First, respect the order of operations" },
      {
        type: "p",
        text: "Investing while your money life is unstable creates forced mistakes — selling at the worst moment because rent is due. Before your first deposit, make sure of three things: a working account that receives your salary, one to three months of essential expenses set aside, and no high-interest debt. With that base, even a tiny, regular investment habit compounds calmly.",
      },
      { type: "h2", text: "What a beginner broker must get right" },
      {
        type: "list",
        items: [
          "Regulation in your region (FCA in the UK, CySEC and EU regulators in Europe, SEC/FINRA in the US) — non-negotiable.",
          "Low or no minimum deposit, and fractional shares so small amounts still buy diversified assets.",
          "Transparent pricing: commissions, spreads and currency conversion shown before you trade.",
          "A practice mode — a demo account lets you learn the interface without risking money.",
          "Easy funding from the accounts you already have, including a multi-currency landing account.",
        ],
      },
      { type: "h2", text: "Two beginner-friendly options we looked at closely" },
      { type: "h3", text: "eToro — practice first, invest with small amounts" },
      {
        type: "p",
        text: "eToro's appeal for newcomers is the free demo account: you practice with virtual funds until the mechanics feel boring, then switch to real money. The real-money minimum deposit is low (check the current amount for your country on the official site), fractional investing is supported, and the platform is regulated in several jurisdictions. Two honest warnings: funding from a foreign-currency account triggers a conversion cost, and the platform also offers leveraged CFD products — high-risk instruments where the majority of retail accounts lose money. Beginners should stay on unleveraged investing.",
      },
      {
        type: "cta",
        partnerId: "etoro",
        heading: "Practice free, then start small",
        text: "eToro's demo account lets you learn with virtual funds before investing real money — regulated and beginner-oriented, available in many countries.",
        buttonLabel: "Open the free eToro demo",
      },
      { type: "h3", text: "M1 Finance — automated investing for US residents" },
      {
        type: "p",
        text: "Once you are settled in the US with your SSN, M1 Finance automates the boring part: you build 'pies' — custom mixes of stocks and funds — and every deposit is invested automatically. The minimum to start is low (check the official site) and the core service carries no commissions. It is less international than eToro: a strong second step rather than a first one for newcomers still in transition.",
      },
      {
        type: "cta",
        partnerId: "m1",
        heading: "Automate your US investing",
        text: "M1 Finance turns a small recurring deposit into an automated, diversified portfolio once you are US-based.",
        buttonLabel: "See M1 Finance",
      },
      { type: "h2", text: "Comparison at a glance" },
      {
        type: "table",
        head: ["Broker", "Best for", "Minimum to start", "Practice mode"],
        rows: [
          ["eToro", "Beginners in many countries (where available)", "Low — check current amount", "Yes — free demo account"],
          ["M1 Finance", "US residents automating long-term investing", "Low — check current amount", "No — automated pies instead"],
        ],
      },
      { type: "h2", text: "The costs that quietly eat small portfolios" },
      {
        type: "list",
        items: [
          "Currency conversion when you fund in a different currency than your account — route money through a low-fee provider first.",
          "Inactivity fees on small accounts you forget — check the fee schedule before opening.",
          "Spreads on frequent small trades — trading often costs more than the commission you avoided.",
          "Leverage: it amplifies losses faster than gains feel good. For beginners: off.",
        ],
      },
      {
        type: "tip",
        text: "Automate a small recurring deposit — even a modest monthly amount invested consistently beats sporadic 'perfect timing' decisions you will agonize over.",
      },
      { type: "h2", text: "A sensible first setup" },
      {
        type: "p",
        text: "For most beginners: one broad, diversified product (a large index fund or ETF) rather than a hand-picked portfolio, a small automatic monthly deposit, and a demo-account phase to learn the tools without stress. Individual stock picks can come later, with money you can afford to see fluctuate. The goal in year one is not maximum return — it is building the habit and the account history without expensive lessons.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "How much do I really need to start?",
            a: "Less than you think: with fractional shares and low minimums, many platforms let you start with a small budget. The right first number is one you can add every month without touching it — consistency matters more than size.",
          },
          {
            q: "Do brokers check my credit history?",
            a: "No — opening a brokerage account is identity verification (KYC), not a credit decision. Credit checks only appear with credit products like margin borrowing, which beginners should avoid anyway.",
          },
          {
            q: "Is my money protected if the broker fails?",
            a: "Regulated brokers segregate client funds and participate in investor-compensation schemes per region (SIPC in the US, FSCS in the UK, similar EU schemes). That protection covers broker failure — not market losses. Confirm the exact scheme on the official site before funding.",
          },
        ],
      },
    ],
  },
  {
    slug: "send-money-home-low-fees-any-country",
    title: "Cheapest Way to Send Money Home: Real Costs by Corridor (2026)",
    metaDescription:
      "What is the cheapest way to send money home? Real costs on four major corridors, the three fee layers, and how to keep 2–4% more of every paycheck.",
    targetKeyword: "cheapest way to send money home",
    secondaryKeywords: [
      "send money home low fees",
      "cheap international money transfer",
      "international money transfer fees",
      "remittance fees by country",
      "send money abroad low fees",
      "wise vs western union fees",
    ],
    category: "Global remittances",
    readMinutes: 9,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "The cheapest way to send money home is almost never your bank: on a typical $300 remittance, a multi-currency provider such as Wise charges a small fixed fee plus roughly 0.5% and uses the real mid-market rate, while a bank wire stacks a $25–45 fee, a hidden 2% margin and intermediary deductions. Real corridor examples below.",
      },
      {
        type: "image",
        src: "/images/guides/send-money-home.png",
        alt: "A worker sending money home on his smartphone at a home desk, a framed family photo beside him",
        caption: "Every percentage point you save on fees is money that actually reaches the family — compare before each transfer.",
      },
      {
        type: "p",
        text: "This matters because remittance fees are a silent tax: the World Bank has tracked a global average cost stuck around 6% for years, and on a $300 transfer that is a phone bill plus groceries — gone. Here is exactly where that money goes, corridor by corridor, and how to get it back.",
      },
      { type: "h2", text: "Where the money actually goes" },
      {
        type: "p",
        text: "Every international transfer has up to three separate costs, and the advertised \"fee\" is usually only the first one:",
      },
      {
        type: "list",
        items: [
          "The fixed transfer fee — what you see upfront, typically $0–10 depending on method and amount.",
          "The exchange-rate margin — the hidden one: the provider gives you a worse rate than the real mid-market rate you can see on Google. This is often 1–4%, and it is where banks make most of their money.",
          "Intermediary and receiving charges — SWIFT wires hop through correspondent banks that can each deduct a fee, and some receiving banks charge an incoming fee too.",
        ],
      },
      { type: "h2", text: "The four main ways to send money home" },
      {
        type: "table",
        head: ["Method", "Typical total cost", "Speed", "What the recipient needs"],
        rows: [
          ["Bank wire (SWIFT)", "Often the most expensive — fixed fee + FX margin + intermediary deductions", "1–5 business days", "A bank account, sometimes in a specific currency"],
          ["Cash transfer agents (storefront networks)", "Commonly 3–10% depending on corridor and payout method", "Minutes to same day", "ID for cash pickup, or a bank account"],
          ["Multi-currency providers (Wise and similar)", "Close to the mid-market rate + small transparent fee", "Minutes to 1–2 days", "A bank account, or a mobile wallet where supported"],
          ["Peer-to-peer and crypto", "Highly variable — sometimes cheap, always riskier", "Minutes to hours", "Technical setup; check your country's rules first"],
        ],
      },
      {
        type: "tip",
        text: "Compare your exact corridor before every large transfer, not once a year: pricing differs enormously by country pair and changes often. A live quote on the provider's website takes two minutes.",
      },
      { type: "h2", text: "Why the country pair changes everything" },
      {
        type: "p",
        text: "The same provider can be excellent on one corridor and mediocre on another, because local payout networks, currency pairs and regulation differ. A transfer from the US to Mexico is one of the most competitive corridors in the world, with many options under 3%; a route involving a thinly traded currency or a country with capital controls can cost far more. The rule is simple: never assume — check your exact pair.",
      },
      { type: "h3", text: "High-competition corridors (US, UK, EU → Mexico, India, Philippines, Nigeria and similar)" },
      {
        type: "p",
        text: "Where volume is high, providers fight on price: multi-currency providers usually sit at or near the top of comparisons, and cash agents discount aggressively too. You can realistically keep the total cost around 2–3% or less if you avoid bank wires.",
      },
      { type: "h3", text: "Thin or restricted corridors" },
      {
        type: "p",
        text: "For currencies with capital controls or low liquidity, options shrink. There, priorities change: confirm the recipient can actually receive the money (some platforms do not deliver to local banks), check whether a mobile-wallet payout is supported, and be extra careful with informal channels — \"cheap\" is not worth the risk when there is no recourse if something goes wrong.",
      },
      { type: "h2", text: "Real examples: what a $300 transfer costs on four major corridors" },
      {
        type: "p",
        text: "Illustrative totals for a $300 (or £250 / €280) transfer, built from typical published pricing ranges for each corridor — always confirm with a live quote for your exact pair and amount:",
      },
      {
        type: "table",
        head: ["Corridor", "Bank wire (SWIFT)", "Cash agent", "Wise-style provider"],
        rows: [
          ["US → Philippines", "$30–45", "$9–30 (3–10%)", "≈ $2–4"],
          ["UK → India", "£25–40", "£8–20 (3–8%)", "≈ £2–3"],
          ["EU → Morocco", "€24–40", "€8–25 (3–9%)", "≈ €2–4"],
          ["US → Mexico", "$30–45", "$9–18 (3–6%)", "≈ $2–3"],
        ],
      },
      {
        type: "p",
        text: "On a $300 monthly remittance, the spread between the most expensive and the cheapest option is typically $25–40 per transfer — $300–480 a year, enough to fund a flight home. Use the calculator below to run your own amount and corridor: the headline is free, and the full breakdown unlocks with the free newsletter.",
      },
      { type: "calculator" },
      {
        type: "cta",
        partnerId: "wise",
        visual: "/images/wise/globe-web.png",
        heading: "The transparent option we use ourselves",
        text: "Wise shows the exact fee and uses the real mid-market rate before you confirm — on many corridors it is the cheapest or second-cheapest option, and the price you see is the price you pay.",
        buttonLabel: "Check the rate for your corridor",
      },
      { type: "h2", text: "Four questions to answer before every transfer" },
      {
        type: "list",
        items: [
          "What is the TOTAL cost including the exchange rate — not just the fee? Enter the amount in the provider's calculator and compare the amount your recipient will actually receive.",
          "How will the recipient get the money — bank deposit, cash pickup, mobile wallet? A cheap transfer to a payout method they cannot use is not cheap.",
          "How fast do they need it? Emergencies justify a premium; monthly remittances do not.",
          "What happens if something goes wrong? Regulated providers with trackable transfers beat informal channels, every single time.",
        ],
      },
      { type: "h2", text: "Small habits that compound" },
      {
        type: "list",
        items: [
          "Send larger amounts less often: a $0–5 fixed fee hurts far more on a $100 transfer than on a $400 one.",
          "Send on weekdays when possible: many providers apply a small FX weekend markup because markets are closed.",
          "Keep money in the original currency until it reaches the provider's conversion — letting your card or bank convert \"for convenience\" usually costs extra.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Why do banks cost so much more than apps?",
            a: "Banks run transfers through the SWIFT correspondent network, apply a retail exchange-rate margin, and often add receiving fees on the other side. Modern providers use local payment rails and price the FX separately — competition and transparency, not magic.",
          },
          {
            q: "Is the exchange rate the same on weekends?",
            a: "Usually not: currency markets close over the weekend, so many providers apply a weekend markup. If your transfer is not urgent, send it on a weekday.",
          },
          {
            q: "What does my recipient need?",
            a: "For bank deposits: their account details and, in some countries, ID matching the account name. For cash pickup: a reference number and ID. For mobile wallets: a registered wallet in their name. The provider shows the exact requirements before you pay.",
          },
          {
            q: "Are there limits on how much I can send?",
            a: "Yes, but they are usually generous for verified accounts: identity verification unlocks higher limits, and large transfers are perfectly normal. Expect extra questions about the source of funds on very large amounts — that is anti-fraud regulation, not hostility.",
          },
          {
            q: "What is the cheapest way to send money home?",
            a: "For most corridors: a multi-currency provider that pays out to local banks or mobile wallets at the mid-market rate with a small transparent fee — not a bank wire, and not a storefront cash agent for routine monthly transfers. Compare two or three providers on your exact corridor, and batch smaller transfers into larger, less frequent ones to dilute fixed fees.",
          },
          {
            q: "How do I avoid hidden fees when sending money abroad?",
            a: "Check all three cost layers, not just the advertised fee: the fixed fee, the exchange-rate margin (compare the rate you are offered against the mid-market rate on Google), and receiving-side charges. The number that matters is how much your recipient actually receives — compare that, and send on weekdays to avoid weekend markups.",
          },
        ],
      },
    ],
  },
  {
    slug: "multi-currency-account-digital-nomads",
    title: "The Multi-Currency Money Setup Digital Nomads Actually Use",
    metaDescription:
      "Paid in USD, renting in EUR, spending in baht? Here is the three-layer multi-currency account stack nomads use to cut conversion fees, keep cards working, and stay safe anywhere.",
    targetKeyword: "best multi currency account for digital nomads",
    secondaryKeywords: [
      "wise vs revolut digital nomads",
      "multi currency card travel fees",
      "banking without fixed address",
    ],
    category: "Digital nomads",
    readMinutes: 8,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Your salary lands in dollars, your rent is in euros, this month's country uses baht, and your home-country bank still texts you about suspicious foreign activity. Every border you cross without adjusting your money setup costs real money — in conversion fees, ATM charges and declined cards. Here is the setup long-term nomads converge on, layer by layer.",
      },
      {
        type: "image",
        src: "/images/guides/multi-currency-nomad.png",
        alt: "A digital nomad working on a laptop in a bright coworking space abroad, travel backpack beside the desk",
        caption: "One account, many currencies: the nomad way to get paid, hold and spend without losing margin on every border.",
      },
      { type: "h2", text: "The three-layer nomad money stack" },
      {
        type: "list",
        items: [
          "Layer 1 — Receive: an account that can receive like a local in your main income currencies (USD, EUR, GBP and more), so clients and employers pay domestic transfers instead of expensive international ones.",
          "Layer 2 — Spend: a card with low foreign-transaction fees and honest exchange rates, usable in as many countries as possible, with instant freeze/unfreeze from your phone.",
          "Layer 3 — Backup: a second provider and a home bank you keep alive but quiet — for the week one provider has \"temporary security checks\" right when you land somewhere new.",
        ],
      },
      { type: "h2", text: "Layer 1: receiving money like a local" },
      {
        type: "p",
        text: "The multi-currency account changed nomad life more than any other fintech product. A Wise account gives you local account details in several major currencies — a US account number and routing number, a European IBAN, a UK sort code — so you can invoice clients in their currency and receive the money as a domestic transfer. You then convert only what you need, at the mid-market rate, when you need it. That combination — receive local, convert on demand — is what saves remote workers the 2–4% they used to lose on every payment.",
      },
      {
        type: "cta",
        partnerId: "wise",
        visual: "/images/wise/globe-web.png",
        heading: "The receiving layer we recommend",
        text: "Wise gives you local account details in multiple currencies and converts at the mid-market rate with the fee shown upfront — built for people paid across borders.",
        buttonLabel: "Open a Wise account",
      },
      { type: "h2", text: "Layer 2: the card you actually travel with" },
      {
        type: "p",
        text: "Revolut is the nomad favorite for the spending layer: multi-currency balances, a card that spends the local currency without the usual foreign-transaction markup, in-app exchange, budgeting, and features like disposable virtual cards for sketchy Wi-Fi zones. Its weekend FX markup and some ATM limits are the honest costs to know about; plan larger conversions for weekdays. Used together — Wise to receive and hold, Revolut to spend day to day — the two cover most nomad needs.",
      },
      {
        type: "cta",
        partnerId: "revolut",
        heading: "The spending layer",
        text: "Revolut combines multi-currency exchange, a low-fee travel card and instant card controls in one app — popular with people who change countries often.",
        buttonLabel: "See Revolut's offer",
      },
      { type: "h2", text: "Layer 3: what to do with your home bank" },
      {
        type: "p",
        text: "Do not close it. Your home bank is your anchor: it receives official documents, it can receive emergency transfers, and it proves financial continuity if you ever need to show history. The mistakes to avoid are different: never let it die from inactivity (one small recurring transfer keeps it open), and never use it for travel spending — its foreign-transaction fees are exactly what you are escaping.",
      },
      {
        type: "table",
        head: ["Layer", "Wise", "Revolut", "Home bank"],
        rows: [
          ["Receive client payments", "Local account details in several currencies", "Account details vary by region", "Full bank credentials — slow and expensive internationally"],
          ["Card spending", "Card available in many regions, honest FX", "Strong travel card, instant controls", "Foreign-transaction fees, often blocked abroad"],
          ["ATM withdrawals", "Fair allowances, fees shown upfront", "Allowances depend on plan", "Worst option abroad"],
          ["Fixed address required", "No", "No", "Yes"],
          ["Best for", "Getting paid and holding currencies", "Daily spending on the move", "Documents, backups, staying alive"],
        ],
      },
      { type: "h2", text: "The fees that surprise nomads (and how to dodge them)" },
      {
        type: "list",
        items: [
          "Dynamic currency conversion: when a terminal offers to charge you in your home currency \"for convenience\" — always refuse and pay in the local currency. DCC margins can reach 3–7%.",
          "Weekend FX markups on conversion apps: markets close Saturday–Sunday; convert on weekdays when it can wait.",
          "ATM operator fees independent of your provider's allowance: use bank-affiliated machines and withdraw less often, larger amounts.",
          "Card freeze drama: travel notices and instant freeze exist in most apps — a 10-second tap prevents a 3-day headache.",
        ],
      },
      {
        type: "tip",
        text: "Split your money across two providers from day one. Card declined, account under review, app down in a new country — the nomads who never panic are the ones who can always pay from the other account.",
      },
      { type: "h2", text: "Safety and paperwork basics" },
      {
        type: "p",
        text: "Keep records of your income sources (invoices, contracts) — banks and regulators ask when amounts grow, and visa applications increasingly ask for proof of income too. None of this is tax advice: residency rules are country-specific and genuinely consequential, so a consultation with a tax professional beats any blog, including this one. What you can control cheaply: two providers, cards frozen when unused, and no more than a week's spending in cash.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Can I open these accounts without a fixed address?",
            a: "Yes — that is largely their point. Wise and Revolut accept applicants in many countries and do not require a local address the way traditional banks do. You will still pass standard identity verification (passport, sometimes proof of address somewhere).",
          },
          {
            q: "Wise or Revolut — do I need both?",
            a: "Most long-term nomads end up with both, used for different layers: Wise for receiving and converting larger amounts, Revolut for the card and daily spending. Starting with the one that fixes your biggest current leak is the pragmatic answer.",
          },
          {
            q: "What about taxes when I am paid across borders?",
            a: "Receiving money is the easy part; where you legally owe tax depends on residency rules that differ by country and change over time. Keep clean records of what you received and where you were — and get a professional opinion before making residency decisions. This guide is not tax advice.",
          },
          {
            q: "Do these accounts replace a bank?",
            a: "For day-to-day money life, largely yes. But they are e-money or non-bank institutions in most jurisdictions, not licensed banks — protection schemes differ from deposit insurance. That is one more reason the home bank stays open as your anchor.",
          },
        ],
      },
    ],
  },
  {
    slug: "get-paid-remote-work-anywhere",
    title: "How to Receive International Payments as a Freelancer (2026)",
    metaDescription:
      "How to receive international payments as a freelancer without losing 2–4% — local account details for USD, EUR and GBP clients, compared to SWIFT wires.",
    targetKeyword: "how to receive international payments as a freelancer",
    secondaryKeywords: [
      "get paid in usd as a freelancer abroad",
      "wise account details for clients",
      "receive money from foreign clients",
      "how to get paid from abroad",
      "get paid in usd while living abroad",
      "receive international payments without fees",
    ],
    category: "Freelance income",
    readMinutes: 8,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "The fastest way to receive international payments as a freelancer is a multi-currency account with local account details: your US client pays a domestic transfer into your USD account number, your EU client into your IBAN — and you convert at the mid-market rate with a small transparent fee, instead of losing $15–50 in wire fees plus a hidden 2% margin on every invoice.",
      },
      {
        type: "image",
        src: "/images/guides/get-paid-remote-work.png",
        alt: "A freelancer with headphones at a clean home office desk, laptop showing a payment received notification",
        caption: "Getting paid across borders is a routing problem: the right account setup turns it into a non-event.",
      },
      {
        type: "p",
        text: "The contract is signed, the invoice sent, and then reality: the client in New York pays $2,000, and $60 disappears in wire fees, correspondent charges and a bad exchange rate before the money reaches you. Getting paid internationally is a solved problem — most freelancers just have not been shown the solved version. Here are the four rails, honestly compared, and the setup that keeps 2–4% more of every invoice.",
      },
      { type: "h2", text: "The four ways money crosses borders (and what each really costs)" },
      {
        type: "table",
        head: ["Rail", "Typical cost to you", "Speed", "Best for"],
        rows: [
          ["SWIFT bank wire", "Fixed fee ($15–50) + FX margin + possible intermediary deductions", "1–5 business days", "Large one-off payments; clients who insist on banks"],
          ["Work platforms (Upwork and similar)", "Platform commission + withdrawal fees", "Varies by platform", "Finding clients — accept the fee as rent"],
          ["Multi-currency account details (Wise)", "Near zero to receive; small transparent fee to convert", "Same day to 1–2 days", "Recurring clients in USD, EUR, GBP — the freelancer default"],
          ["Stablecoins / crypto", "Network fees, highly variable", "Minutes to hours", "Specific niches; check your country's rules and tax treatment first"],
        ],
      },
      { type: "h2", text: "The setup that works for most remote workers" },
      {
        type: "p",
        text: "Open a multi-currency account and request local account details in your clients' currencies. With Wise, that means a US account number and ACH routing number for American clients, an IBAN for European ones, a UK sort code for British ones. You then invoice those clients exactly like a local vendor: they make a domestic transfer (free or nearly), and the money arrives in your multi-currency balance. You convert to your home currency when the rate and your needs align — not at invoice time, when the provider picks the rate for you.",
      },
      {
        type: "p",
        text: "Run the math on a real invoice below: choose the route your client pays from, enter the invoice amount, and see what a traditional bank wire quietly deducts versus a transparent provider — the headline result is free, and the full fee-by-fee breakdown unlocks with the free newsletter.",
      },
      { type: "calculator" },
      {
        type: "cta",
        partnerId: "wise",
        visual: "/images/wise/globe-web.png",
        heading: "Receive like a local in multiple currencies",
        text: "Wise account details let clients pay you with a simple local transfer in USD, EUR, GBP and more — you keep the mid-market rate and see every fee upfront.",
        buttonLabel: "Get your account details",
      },
      { type: "h2", text: "Invoicing in the client's currency: the rules that matter" },
      {
        type: "list",
        items: [
          "Quote and invoice in the client's currency — it removes their objection and moves your conversion decision to later, when you control it.",
          "State the account details for their currency explicitly on the invoice: a local transfer only costs the client nothing if it runs on the local rail.",
          "Add the sentence that saves relationships: \"Bank fees on your side are covered — please send the full invoice amount.\" Receiving fees are the client's side to configure, not yours to absorb.",
          "Date your conversion: converting monthly in batches beats converting every payment — fewer fixed fees, better average rate, cleaner books.",
        ],
      },
      { type: "h2", text: "The paperwork your clients may ask for" },
      {
        type: "p",
        text: "Two documents come up constantly. First, the invoice itself: your name or business, a clear service description, amount and currency, payment details, and the country you operate from. Second, for US clients, a W-8BEN: a one-page form confirming you are not a US person, which typically exempts your service income from US withholding. It looks official and intimidating; it takes ten minutes, and your client's finance team will thank you for sending it before the first payment instead of after.",
      },
      {
        type: "tip",
        text: "Send the W-8BEN with your first invoice, unprompted. It signals you have done this before, and it removes the most common excuse for delayed first payments.",
      },
      { type: "h2", text: "What about taxes?" },
      {
        type: "p",
        text: "This guide is about moving money, not about where you owe tax. Residency rules determine your obligations, they differ by country, and they change — a local accountant in your country of residence is worth more than any article on this topic. What you can do right now, for free: keep every invoice, every contract and a simple ledger of what arrived, from where, in which currency. Future you — and your accountant, and any visa officer asking for proof of income — will be grateful.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "My client insists on a bank wire. What should I do?",
            a: "Accept it for large payments, and check who pays which fee before sending details: wires have three cost layers (sending fee, intermediary deductions, receiving fee). For recurring smaller payments, show them the math — a Wise transfer or paying into your local account details is faster and cheaper for both of you.",
          },
          {
            q: "Do platforms like Upwork make all this obsolete?",
            a: "No — they solve client-finding, and their fees buy trust and dispute protection. But once you find direct clients, moving payment to your own account details (when the platform allows it) is typically the single biggest fee saving available to you.",
          },
          {
            q: "Which currency should I invoice in?",
            a: "The client's currency, almost always. Invoicing in your home currency forces the client to absorb conversion risk — or to refuse. When you convert becomes your decision, on your schedule, at rates you choose.",
          },
          {
            q: "How do I prove my income for visas or loans?",
            a: "Keep a paper trail: contracts, invoices, and account statements showing the deposits. Multi-currency accounts generate proper statements; ask support for them. Consistency (same name on contracts and account) matters more than the amount.",
          },
          {
            q: "How do I receive international payments as a freelancer?",
            a: "Set up local account details in your client's currency — a US account number and routing number for American clients, an IBAN for European ones, a UK sort code for British ones. Invoice in the client's currency, let them pay you with a domestic transfer, and convert to your home currency when the rate suits you. That one setup typically keeps 2–4% more of every invoice than accepting a SWIFT wire.",
          },
        ],
      },
    ],
  },
  {
    slug: "us-credit-score-from-zero-newcomer-guide",
    title: "Build a US Credit Score From Zero: The Newcomer's 5-Step Ladder (2026)",
    metaDescription:
      "How to build a US credit score from zero as a newcomer — secured cards, credit-builder loans, Experian Go and rent reporting, in the order that actually works. No SSN needed to start.",
    targetKeyword: "build credit from zero us newcomer",
    secondaryKeywords: [
      "how to build credit with no credit history",
      "us credit score for expats",
      "secured credit card for newcomers",
      "credit building without ssn",
      "itin credit card application",
      "rent reporting credit bureaus",
    ],
    category: "US credit",
    readMinutes: 10,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Yes — you can build a US credit score from zero, even before your Social Security Number arrives. The score itself is almost boring: open a couple of credit products, always pay on time, keep usage low, wait. What is genuinely hard for a newcomer is opening the first credit accounts when no US lender has ever heard of you — and that is a solvable paperwork problem with a known order of operations. This guide is that ladder, checked against the official pages of every product mentioned.",
      },
      {
        type: "image",
        src: "/images/credit/credit-score-desk.jpg",
        alt: "A newcomer checking her credit score dashboard on her smartphone at a home desk, a credit card and a checklist notebook beside her",
        caption: "The whole system in one habit: small charges, automatic full payments, six months of patience.",
      },
      { type: "h2", text: "What a US credit score actually is" },
      {
        type: "p",
        text: "Three credit bureaus — Experian, Equifax and TransUnion — collect records of how you repay borrowed money. From those records, scoring models compute a number, most famously the FICO Score (the score used by 90% of top lenders, per FICO itself) and its main competitor VantageScore. Both run from 300 to 850; higher is better and cheaper. FICO publishes the five ingredients of its score and their approximate weights:",
      },
      {
        type: "list",
        items: [
          "Payment history — 35%: whether you paid past accounts on time. The single biggest factor.",
          "Amounts owed — 30%: how much of your available credit you are using (utilization).",
          "Length of credit history — 15%: how old your accounts are, on average.",
          "New credit — 10%: recent applications and inquiries.",
          "Credit mix — 10%: having both revolving (cards) and installment (loans) accounts.",
        ],
      },
      {
        type: "p",
        text: "As a newcomer you have no bad history — you have no file at all. Lenders call that credit invisible. That is actually the easier starting position: nothing to repair, everything to build. FICO's published minimum for a score is one account open for six months or more and one account reported to a bureau within the past six months — so your goal in month one is simple: get one or two accounts reporting, then let time do its work.",
      },
      {
        type: "tip",
        text: "A blank file is a clean file. The worst mistakes on this path are the ones people make while trying to rush it — not the ones left behind by the past.",
      },
      { type: "h2", text: "Step 0: sort your identifiers (SSN, ITIN, or neither)" },
      {
        type: "p",
        text: "Before the ladder, one practical checkpoint. If you are work-authorized in the US, you have (or will receive) a Social Security Number — that is your main key. If you are not eligible for an SSN, the IRS issues an Individual Taxpayer Identification Number (ITIN, applied for with Form W-7) — and an ITIN opens more doors than newcomers expect: American Express publishes that many issuers accept an ITIN instead of an SSN on card applications, and Capital One and Citi state the same on their own sites. Policies change and vary by issuer, so always check the application page of the specific card. If you have neither number yet, you can still start — rent and bill reporting (step 4) does not need one — and add the cards once your number exists.",
      },
      {
        type: "tip",
        text: "Order of operations for most newcomers: bank account first (see our US banking guide), credit file second. A card needs a working US account to draw its payment from.",
      },
      { type: "h2", text: "The 5-step ladder, in order" },
      { type: "h3", text: "1. A secured credit card — your first credit line" },
      {
        type: "p",
        text: "A secured card works like a normal credit card except you leave a refundable deposit with the issuer as collateral — say $200 — and your credit line equals it. Because the issuer holds your money, approval does not depend on your history: Capital One's Platinum Secured requires no credit score at all, and both it and the Discover it Secured open with a deposit of $49, $99 or $200 depending on your profile, with a starting credit line of at least $200. Both have a $0 annual fee — the two products newcomers should compare first. The Discover card adds 5% cash back on rotating everyday categories (1% elsewhere), and Discover reviews your account automatically as you build a positive track record, returning your deposit when you graduate to an unsecured card.",
      },
      {
        type: "p",
        text: "How to use it so it actually builds the score: put one small recurring charge on it — a phone plan, a streaming subscription — set up automatic payment in full, and put the card away. The card reports your on-time payments to the bureaus every month; nothing else is required of you. Keep the balance far under your limit (more on the 30% rule below), and never carry interest — a secured card is a score-building tool, not a borrowing tool.",
      },
      {
        type: "tip",
        text: "The deposit is not a fee. It sits with the issuer and comes back to you — by graduation to an unsecured card, or at closing. Think of it as forced savings that pays you back in score points.",
      },
      { type: "h3", text: "2. A credit-builder loan — an installment account on autopilot" },
      {
        type: "p",
        text: "FICO's formula rewards a mix of credit types, and the cleanest way to add an installment account without real debt is a credit-builder loan. The best-known version, the Self Credit Builder Account, works in reverse of a normal loan: the borrowed amount is held in a bank certificate of deposit while you repay it in monthly installments — commonly over 24 months — and each payment is reported to all three credit bureaus. At the end you receive the money you paid in, minus the one-time administrative fee and interest published on Self's pricing page. Many credit unions offer an equivalent product (a share-secured or credit-builder loan) at local rates. One credit-builder loan plus one secured card gives the bureaus exactly the mix the formula likes to see.",
      },
      { type: "h3", text: "3. Become an authorized user — only with the right person" },
      {
        type: "p",
        text: "If a partner or family member in the US has a card with a spotless payment history, ask to be added as an authorized user. Their account's history typically lands on your credit file too, and you do not even need to hold or use the card. It is the cheapest boost available — free, and fast. The obvious caveat cuts both ways: if that person later pays late or maxes the card, the same records stain your file. Choose the account (and the person) accordingly, and treat this as a complement to your own accounts, never the whole plan.",
      },
      { type: "h3", text: "4. Make the rent and bills you already pay count" },
      {
        type: "p",
        text: "You are already paying rent, a phone plan and utilities — money that normally builds nothing. Two mechanisms change that, and neither requires an SSN:",
      },
      {
        type: "list",
        items: [
          "Experian Go — a free Experian service for the credit invisible: it creates an Experian credit file for you, and pairs with Experian Boost to add eligible bills you already pay — phone, utilities, streaming, insurance, rent where applicable.",
          "Rent reporting via Self — free reporting of your rent payments to all three major credit bureaus (Self also reports utilities and cell-phone payments for a small monthly add-on). Credit unions and services like Esusu or Boom offer similar arrangements.",
        ],
      },
      {
        type: "p",
        text: "Know the limit before you rely on it: bill-based history mostly strengthens the Experian side of your file, while a lender pulling TransUnion or Equifax may see nothing. That is why this is step 4 and not step 1 — it amplifies a ladder built on cards and loans; it does not replace one.",
      },
      { type: "h3", text: "5. Graduate to an unsecured card — and keep everything open" },
      {
        type: "p",
        text: "After roughly six months of clean reporting, you stop being invisible and start being scorable — and issuers begin to want you. The Chase Freedom Rise is built exactly for this moment: it requires no prior credit history, has a $0 annual fee, pays 1.5% cash back on everything, and gives a $25 statement credit just for turning on automatic payments within the first three months. Chase notes that keeping at least $250 in a Chase checking account within three days of applying may improve your odds — a rare card that rewards exactly the banking-plus-basics setup a newcomer already has. When you graduate, do not close the old accounts: the age of your oldest card is part of the 15% length-of-history factor, and the best first card is the one you keep forever.",
      },
      {
        type: "tip",
        text: "Expats with a strong credit history back home: American Express partners with Nova Credit so newcomers from supported countries can apply using their foreign credit history (the Credit Passport). If you held an Amex abroad, also ask about their global card transfer — a US file is still worth building independently.",
      },
      { type: "h2", text: "The four rules that do the actual building" },
      {
        type: "list",
        items: [
          "Never miss a payment. Payment history is 35% of the score — set every card to automatic full-balance payment on day one, and calendar-check it monthly.",
          "Keep utilization under 30% — the CFPB's rule of thumb — and lower is better. On a $200 line that means under $60 on the statement date; a single small subscription keeps you in single digits without thinking about it.",
          "Start earlier than feels useful. FICO's minimum criteria mean your first real score needs about six months of reported history — the ladder's most expensive input is time, so step 1 should happen in your first weeks.",
          "Apply rarely and deliberately. Each card application can add a hard inquiry (part of the 10% new-credit factor), and a burst of rejections signals desperation to the bureaus. Two accounts, opened deliberately, beat five applications.",
        ],
      },
      { type: "h2", text: "The ladder at a glance" },
      {
        type: "table",
        head: ["Step", "Upfront money", "Number needed?", "What it gives the bureaus"],
        rows: [
          ["Secured card (Discover/Capital One)", "$49–$200 refundable deposit", "SSN or ITIN (issuer-dependent)", "Monthly revolving payment history — the core"],
          ["Credit-builder loan (Self, credit unions)", "$0 down; fees + interest built into payments", "Usually SSN or ITIN", "An installment account, paid on time"],
          ["Authorized user", "$0", "Varies by issuer", "Instant age + history of the main account"],
          ["Experian Go + Boost / Self rent reporting", "$0 (Self rent free)", "No SSN required", "Bills you already pay, mostly Experian-side"],
          ["Unsecured card (e.g. Chase Freedom Rise)", "$0", "SSN or ITIN (issuer-dependent)", "A real card with rewards, once you graduate"],
        ],
      },
      { type: "h2", text: "Mistakes that set newcomers back" },
      {
        type: "list",
        items: [
          "Paying interest on purpose to \"build credit\". The score rewards on-time payments reported monthly; it never rewards carrying a balance. Pay in full.",
          "Applying for premium travel cards on arrival day. Every rejection still adds an inquiry — earn your way up from the ladder instead.",
          "Closing the first card after graduating. Its age is feeding your score; graduating means upgrading, not replacing.",
          "Paying annual fees for credit-building. The good starter products above all cost $0 per year; a fee-based builder is usually a worse product wearing a suit.",
          "Hiring a credit-repair company that promises to erase accurate records. Nothing legal erases accurate history — only time and on-time payments do.",
          "Skipping the bank account first. A US account funds the card, proves address stability, and catches the salary — our US banking guide covers it.",
        ],
      },
      {
        type: "tip",
        text: "Track your progress free: the bureaus' official annualcreditreport.com gives you your full reports, and most card apps (including Discover's) show you a FICO score monthly. A rising score with zero dollars of interest paid is the system working exactly as intended.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "How long does it take to get a credit score from zero?",
            a: "FICO's published minimum criteria require one account open for six months or more and one account reported within the past six months — so a first FICO score typically exists about six months after your first card or loan starts reporting. Bill-based records (Experian Go, Boost, rent reporting) can make you visible to Experian sooner, and the score keeps improving as months of clean history stack up.",
          },
          {
            q: "Can I build US credit without an SSN?",
            a: "Yes, partially: rent and bill reporting (Experian Go, Boost, Self rent) does not require one, and many major issuers — American Express, Capital One and Citi among them, per their own sites — accept an ITIN on card applications. If you have neither number yet, start with the bill-based steps, then add a secured card once your ITIN or SSN arrives.",
          },
          {
            q: "Does my debit card or my Wise/Revolut account build credit?",
            a: "No. Debit cards, checking accounts and multi-currency balances are not credit products — nothing about them is reported to the bureaus. They are still the right first accounts to open (see our US banking guide), but the credit score only starts once a credit product or reported bill exists.",
          },
          {
            q: "How much should I spend on my secured card?",
            a: "One small recurring charge — a phone plan or streaming service — with automatic full payment is the ideal pattern: it keeps utilization in the single digits, guarantees an on-time record every month, and removes every opportunity to forget. Under the CFPB's 30% rule of thumb, a $200 line should never show more than $60 at statement time.",
          },
          {
            q: "When do I get my security deposit back?",
            a: "When the issuer graduates you to an unsecured card after a positive track record — Discover reviews secured accounts automatically as history builds — or when you close the account. The deposit is collateral, not a fee; both flagship secured cards above charge $0 annual fee.",
          },
          {
            q: "Does my credit history from my home country transfer to the US?",
            a: "Generally no — US bureaus do not see foreign files. The main exception is Nova Credit's Credit Passport, which converts the foreign history of newcomers from supported countries for participating US lenders (American Express being the classic partner). Even when it works, keep building the US file independently: landlords, utilities and most lenders will only ever look at your US score.",
          },
        ],
      },
    ],
  },
  {
    slug: "first-credit-card-newcomer-no-credit-history",
    title: "Your First Credit Card as a Newcomer: Build Credit From Zero (US, UK & EU, 2026)",
    metaDescription:
      "No credit history? Here is how newcomers actually get a first card — secured cards in the US, credit builder cards in the UK, the bank-first path in the EU — and the rules that make a score move.",
    targetKeyword: "first credit card no credit history",
    secondaryKeywords: [
      "secured credit card for newcomers",
      "credit builder card uk",
      "first credit card for immigrants",
      "how to build credit from zero",
      "credit card without ssn",
      "no credit history credit card",
    ],
    category: "Credit building",
    readMinutes: 10,
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Every newcomer meets the same paradox: you need credit history to get credit, and you need credit to build history. The paradox is real but temporary. Each country on this site has starter products that are deliberately built for an empty file — deposit-secured cards in the US, credit builder cards in the UK, and a bank-relationship path across the EU — and each of them can put a real, clean history behind your name within six to twelve months. What decides success is not luck, it is sequence: account first, address registered, then exactly one starter card, used small and repaid in full. This guide walks through the options per region and the rules that make a score actually move.",
      },
      {
        type: "image",
        src: "/images/guides/first-credit-card-newcomer.png",
        alt: "A newcomer holding their first credit card at a kitchen table, laptop showing a banking dashboard",
        caption: "A first card is a tool for building history, not a source of rewards: small spend, full repayment, every month.",
      },
      { type: "h2", text: "Why issuers hesitate — and why a blank file is not a bad file" },
      {
        type: "p",
        text: "Credit bureaus are national. Experian US does not know what your bank in São Paulo, Casablanca or Manila thinks of you, so a fresh arrival reads as \"no file\" — not as a bad file. Issuers know the difference: many have products that underwrite without a score at all, either against a refundable deposit you control or against your real banking behavior once you have a local account. That is why the first weeks in a new country are not wasted time — the account you open and the salary that lands in it are themselves your underwriting file.",
      },
      { type: "h2", text: "The US: secured cards are the default starter" },
      {
        type: "p",
        text: "The classic American starter is the secured card: you place a refundable deposit (typically 200 dollars) and that deposit becomes your credit limit. The card works like any Visa or Mastercard, and — this is the part that matters — the issuer reports your payments to the three US bureaus (Experian, Equifax and TransUnion), which is what actually builds the file. Handle it well and you either graduate to a normal card or close it and get the deposit back. Realistic paths for someone with no SSN and no history:",
      },
      {
        type: "list",
        items: [
          "Secured cards from mainstream issuers: the standard route. Most require an SSN or ITIN — if you work in the US without an SSN, filing the W-7 for an ITIN early removes the biggest paperwork block.",
          "Bank-history underwriting: some fintech cards approve on your account activity instead of a score — no deposit, and the better-known ones carry no annual fee. You link your bank; they evaluate cash flow.",
          "Credit-builder loans: a small amount held in savings while you make fixed monthly payments, reported like any installment loan. Pairing one with a secured card builds both account types at once.",
          "The home-country bridge: if you held a card with a global issuer abroad, ask before applying anywhere — American Express runs a Global Card Transfer program for existing cardmembers moving between countries, and some US issuers evaluate foreign history through services like Nova Credit.",
        ],
      },
      {
        type: "tip",
        text: "Before you apply anywhere, confirm the card reports to all three bureaus. A starter product that does not report to Experian, Equifax and TransUnion builds convenience, not credit.",
      },
      {
        type: "cta",
        partnerId: "wise",
        visual: "/images/wise/globe-web.png",
        heading: "Fund your deposit without losing 2–4% on the way",
        text: "The hidden first step of a secured card is moving your own money over cheaply. A multi-currency account lets you bring the deposit and your first months of spending at the mid-market rate.",
        buttonLabel: "Set up Wise before you apply",
      },
      { type: "h2", text: "The UK: credit builder cards and the electoral roll" },
      {
        type: "p",
        text: "The UK has the most developed starter market of the three regions: cards explicitly designed for thin or empty files. Expect a low starting limit (typically a few hundred to around 1,500 pounds) and a high APR — often 25–35% — which is exactly why this only works as a paid-in-full tool. Managed that way, three to six months of on-time usage is usually enough for a first score to appear across Experian, Equifax and TransUnion. The playbook:",
      },
      {
        type: "list",
        items: [
          "Credit builder cards from mainstream and specialist lenders — Barclaycard Forward, Capital One Classic, or builder cards from lenders such as Aqua and Vanquis — are designed to approve where standard cards refuse.",
          "Run a soft-search eligibility check first. Every major lender and comparison site shows your approval odds without a hard search — never apply blind.",
          "Register on the electoral roll at your new address if your visa status allows it. For UK credit checks, this is the single fastest credibility upgrade most newcomers can make.",
          "Report your rent: services such as CreditLadder or Canopy add your monthly rent payments to your UK file, turning your biggest regular payment into history.",
          "One card, one small recurring charge, autopay in full — the UK model rewards exactly the same boring rhythm as the US one.",
        ],
      },
      { type: "h2", text: "The EU: you often don't need to build credit the American way" },
      {
        type: "p",
        text: "Continental Europe mostly does not run US-style score marketplaces, and the honest advice is different: in most EU countries you build standing through ordinary, registered financial life rather than through a dedicated starter card. In Germany, your SCHUFA score forms from regular activity — a local bank account, a phone contract in your name, utility payments — and you can check it with one free self-inquiry per year. France has no everyday consumer score at all: the FICP register only lists payment incidents, so banks decide largely on income proof and account behavior. The Netherlands registers most consumer credit in the BKR database — card facilities above a small threshold included — which cuts both ways: the account builds your record, late payments mark it. Spain and Ireland lean on lighter registry checks and the bank's own judgment.",
      },
      {
        type: "p",
        text: "The local sequence is therefore: residence registration, local bank account, three to six months of salary and activity, then ask your own bank about their credit card or a deferred-debit card — decisions there lean on the account relationship you already have, more than on any score you must deliberately build. Until that day, a multi-currency debit card covers arrival spending without the 2–3% foreign transaction fee most local cards add.",
      },
      { type: "h2", text: "The rules that actually move a score" },
      {
        type: "table",
        head: ["What is measured (US FICO model)", "Weight", "The newcomer's play"],
        rows: [
          ["Payment history", "35%", "Autopay the statement in full, every month, from day one"],
          ["Amounts owed (utilization)", "30%", "Keep the balance under 30% of the limit — under 10% is even better"],
          ["Length of history", "15%", "Keep your first card open; it becomes your oldest account"],
          ["Credit mix", "10%", "Ignore it — one card is enough"],
          ["New credit", "10%", "One application every few months, never a same-week spree"],
        ],
      },
      {
        type: "p",
        text: "UK agencies weight these factors in broadly similar proportions, with model differences between Experian, Equifax and TransUnion. The strategy transfers unchanged to every region on this site: pay on time, use a little, stay patient. Nothing else you can do moves a file faster than those three habits.",
      },
      { type: "h2", text: "Your first 90 days, step by step" },
      {
        type: "list",
        items: [
          "Days 1–14: open the local account (plus a multi-currency account for cheap funding), register your address, and put a phone contract in your name — small registered contracts feed files like SCHUFA and anchor your address history.",
          "Days 15–45: run one soft-search eligibility check, then apply to exactly ONE starter product. Put a small recurring cost on it — a streaming plan or the phone bill — so the activity is automatic.",
          "Days 46–90: let autopay repay it in full, keep total spending under 30% of the limit, and verify the account actually appears on your reports — the free weekly reports at AnnualCreditReport.com in the US, free score services from the three UK agencies, or the annual SCHUFA self-inquiry in Germany.",
          "After 6–12 months: request a product change to a no-fee unsecured card, or apply for a better one with your new history — and keep the old line open unless it charges an annual fee.",
        ],
      },
      { type: "h2", text: "Five mistakes that cost newcomers real money" },
      {
        type: "list",
        items: [
          "Carrying a balance \"to build credit\". Myth: interest never helps a score. Payment history counts whether you pay in full or not — pay in full and pay zero interest.",
          "Paying only the minimum. Starter-card APRs run high (often 25–35%); a carried balance costs more than any benefit the card will ever give you.",
          "Applying to several cards in one week. Each application can leave a hard inquiry, and a spree reads as distress. Soft-search first, then one application at a time.",
          "Paying an annual fee on your first card. Fee-free starter products are the norm at every bank on this page — rewards come with your second card, not your first.",
          "Using the card for foreign-currency spending. Many first cards add a 2–3% foreign transaction fee. Keep FX spending on a multi-currency debit card and give the credit card your local-currency life.",
        ],
      },
      {
        type: "tip",
        text: "A first card is for history, not for rewards. A 200-dollar-limit card used for one small subscription and repaid in full builds exactly the same history as a rewards card — without the risk.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Can I get a credit card without an SSN?",
            a: "Some issuers accept an ITIN instead — you can file Form W-7 to request one — and some fintech cards underwrite on banking history with just a passport and US address. Traditional banks usually want the SSN. For a checking account it is rarely required at all; it is a paperwork question more than a credit one.",
          },
          {
            q: "How long until I have a real score?",
            a: "In the US, a FICO score needs roughly six months of reported history. UK scores often appear after one to three months of data. The EU does not always produce a score at all — registries like SCHUFA or BKR build entries from your ordinary activity, which is why the account-first sequence matters there.",
          },
          {
            q: "Do I get my secured deposit back?",
            a: "Yes. The deposit is collateral, not a fee: close the account or upgrade in good standing and it is refunded in full. Miss payments and the issuer uses it to cover the debt — that is its job.",
          },
          {
            q: "Will one application hurt my (future) score?",
            a: "A hard inquiry shaves a few points temporarily and stops mattering within months. Real damage comes from repeated applications in a short window — not from your one careful starter application.",
          },
          {
            q: "Do I even need a credit card as a newcomer?",
            a: "Not on day one — a multi-currency debit card covers arrival spending. But a credit line matters for car rentals and hotel holds, purchase protection, and above all for the day you apply for housing or a loan: a twelve-month-old clean file pays off exactly then.",
          },
        ],
      },
      {
        type: "p",
        text: "Sequence beats luck: account, address, one starter card, small spend, full repayment, patience. Six months of that rhythm does more for your file than any quick-score hack ever will — and when the better card arrives, you will already have the oldest account a future file needs.",
      },
    ],
  },
];

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
