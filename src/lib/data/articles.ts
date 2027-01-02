// FILE LOCATION: src/lib/data/articles.ts — all 26 guides' content lives here.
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
  | { type: "receive-finder"; country?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "faq"; items: { q: string; a: string }[] };

export type Article = {
  slug: string;
  /** Three headline figures shown as big stat chips under the title (values that
   *  appear in the article itself — never invented). Optional; 2 also renders. */
  keyStats?: { value: string; label: string }[];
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
    keyStats: [
      { value: "0", label: "credit checks for a checking account" },
      { value: "7", label: "realistic options compared" },
      { value: "6 months", label: "of history before card applications" },
    ],
    title: "No Credit Check Bank Account (US): 7 Realistic Options for New Arrivals (2027)",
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
    updated: "January 2027",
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
    keyStats: [
      { value: "$15–35", label: "typical bank wire fee" },
      { value: "1–3%", label: "hidden bank exchange-rate margin" },
      { value: "$335+", label: "saved on a $20,000 transfer" },
    ],
    title: "Wise vs Bank Transfer: Real Fees, Exchange Rates and Hidden Costs (2027)",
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
    updated: "January 2027",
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
    keyStats: [
      { value: "≈10 min", label: "to open the account" },
      { value: "4", label: "common reasons applications stall" },
    ],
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
    updated: "January 2027",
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
    keyStats: [
      { value: "40+", label: "currencies at the mid-market rate" },
      { value: "2–3 weeks", label: "open it before you move" },
      { value: "Same day", label: "verification with clean documents" },
    ],
    title: "Can You Open a Wise Account Before Moving Abroad? Documents, Limits & Setup (2027)",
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
    updated: "January 2027",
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
    keyStats: [
      { value: "0", label: "credit checks for a current account" },
      { value: "10 min", label: "digital neobank sign-up" },
      { value: "6 months", label: "of history before credit products" },
    ],
    title: "No Credit Check Bank Account UK: 7 Realistic Options for New Arrivals (2027)",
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
    updated: "January 2027",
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
    keyStats: [
      { value: "1–3 months", label: "emergency buffer before investing" },
      { value: "3", label: "checks before your first deposit" },
      { value: "2", label: "beginner-friendly brokers compared" },
    ],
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
    updated: "January 2027",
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
    keyStats: [
      { value: "6%", label: "global average cost of sending $200" },
      { value: "$300–480", label: "lost per year on $300/month" },
      { value: "0.5%", label: "typical transparent-provider fee" },
    ],
    title: "Cheapest Way to Send Money Home: Real Costs by Corridor (2027)",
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
    updated: "January 2027",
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
    keyStats: [
      { value: "2–4%", label: "lost per payment without local details" },
      { value: "3–7%", label: "DCC terminal markup to decline" },
      { value: "10 sec", label: "to freeze a lost card instantly" },
    ],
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
    updated: "January 2027",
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
    keyStats: [
      { value: "$60", label: "lost on a $2,000 invoice" },
      { value: "$15–50", label: "per-invoice SWIFT wire fee" },
      { value: "2–4%", label: "kept more on every payment" },
    ],
    title: "How to Receive International Payments as a Freelancer (2027)",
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
    updated: "January 2027",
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
    keyStats: [
      { value: "300–850", label: "the FICO score range" },
      { value: "$49–200", label: "secured card deposit" },
      { value: "6 months", label: "to a first FICO score" },
    ],
    title: "Build a US Credit Score From Zero: The Newcomer's 5-Step Ladder (2027)",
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
    updated: "January 2027",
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
    keyStats: [
      { value: "25–35%", label: "starter card APR to avoid carrying" },
      { value: "$200", label: "refundable secured deposit" },
      { value: "£1,500", label: "typical UK starter card limit" },
    ],
    title: "Your First Credit Card as a Newcomer: Build Credit From Zero (US, UK & EU, 2027)",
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
    updated: "January 2027",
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
  {
    slug: "expat-health-insurance-first-policy-newcomer",
    keyStats: [
      { value: "€30,000", label: "Schengen visa coverage minimum" },
      { value: "$100,000", label: "J-1 visa medical minimum" },
      { value: "7", label: "checks before you sign" },
    ],
    title: "Expat & Nomad Health Insurance: How to Pick Your First Policy (2027)",
    metaDescription:
      "Travel insurance is not health insurance. How newcomers and digital nomads pick a first international policy: visa requirements, coverage types, the 7 checks before signing and the traps that cost money.",
    targetKeyword: "expat health insurance",
    secondaryKeywords: [
      "digital nomad health insurance",
      "international health insurance for expats",
      "travel medical insurance vs health insurance",
      "schengen visa insurance requirements",
      "first health insurance after moving abroad",
    ],
    category: "Insurance",
    readMinutes: 9,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "The first weeks abroad are exactly when one ambulance ride can cost more than a year of premiums — and exactly when people buy the wrong kind of policy, because two products wear confusingly similar names. Travel insurance is built for short trips and emergencies; international health insurance is built for living somewhere; and on top of both, your visa may legally require specific coverage minimums. This guide separates the three layers, gives the seven checks to run before signing anything, and points to two providers designed for the newcomer phase specifically.",
      },
      {
        type: "image",
        src: "/images/guides/expat-health-insurance.png",
        alt: "A young couple with backpacks comparing insurance plans on a tablet at an airport departure lounge",
        caption: "The cheapest policy that satisfies a consulate is rarely the one that pays a hospital bill — check what is covered, not just what is required.",
      },
      { type: "h2", text: "Travel insurance, health insurance, public systems: three different jobs" },
      {
        type: "p",
        text: "The confusion starts with vocabulary. Each layer covers a different period of your move, and using one where another belongs is how newcomers end up paying hospital bills out of pocket:",
      },
      {
        type: "list",
        items: [
          "Travel insurance: covers short trips from your home country — emergencies, evacuation, lost luggage. It assumes you still have a home system behind you and will not cover a life fully based abroad.",
          "Travel medical / nomad insurance: renewable while you are already abroad, built for people without a fixed home country. Strong on emergencies, usually limited on ongoing care.",
          "Public or local private systems: the real long-term answer, but they usually require legal residence first — registration, contributions, paperwork. There is always a gap between landing and eligibility.",
        ],
      },
      {
        type: "p",
        text: "The dangerous moment is that gap: newly landed, not yet enrolled anywhere, with a home-country policy that stopped applying the day you moved. Almost every horror story you have heard from expat friends is a gap story — the month without any layer at all.",
      },
      { type: "h2", text: "What your visa actually requires" },
      {
        type: "p",
        text: "Some visas mandate insurance with specific minimums, and consulates reject certificates that fall short — a real, common rejection reason. Before comparing brands, check the official requirement of your exact visa type:",
      },
      {
        type: "list",
        items: [
          "Schengen short-stay visa: travel medical and repatriation coverage of at least €30,000, valid in every Schengen state, for the entire stay.",
          "US J-1 exchange visitor visas: coverage meeting US State Department minimums — medical benefits of roughly $100,000 per accident or illness, plus medical evacuation and repatriation minimums.",
          "Long-term work and study visas: most require proof of private coverage or public-system enrollment — the exact documents are on the official checklist of your visa, not on comparison sites.",
        ],
      },
      {
        type: "tip",
        text: "Buy to the requirement, then check the real coverage: a certificate that satisfies a consulate can still leave you paying thousands out of pocket for anything it does not list.",
      },
      { type: "h2", text: "Two providers built for exactly this phase" },
      {
        type: "p",
        text: "SafetyWing is a Norwegian company that made subscription-style travel medical insurance famous among nomads: you can buy it after you have already left home, renew it monthly while abroad, and cancel anytime. That buy-while-abroad model is precisely the newcomer gap problem solved — no waiting for a residency document, no annual lock-in while your plans are still forming.",
      },
      {
        type: "cta",
        partnerId: "safetywing",
        heading: "Subscription-style cover you can start mid-trip",
        text: "SafetyWing's travel medical insurance is built for people already abroad: buy after you land, renew monthly, cancel anytime.",
        buttonLabel: "Check SafetyWing plans",
      },
      {
        type: "p",
        text: "World Nomads is the long-standing traveler option: built by travelers, backed by large global underwriters, with a very long list of adventure activities covered and the ability to quote, buy or extend online mid-trip. Where SafetyWing behaves like a subscription, World Nomads behaves like serious trip cover with sport depth — the fit depends on what your first months actually look like.",
      },
      {
        type: "cta",
        partnerId: "worldnomads",
        heading: "Travel insurance with adventure-sports depth",
        text: "World Nomads covers a long list of adventure activities and lets you quote, buy or extend online while traveling.",
        buttonLabel: "Get a World Nomads quote",
      },
      { type: "h2", text: "The 7 checks before you sign anything" },
      {
        type: "list",
        items: [
          "Coverage limit vs deductible: a €30,000 limit with a high deductible is weaker than it sounds — check both numbers and any coinsurance percentage.",
          "Pre-existing conditions: most travel-medical products exclude them outright; some add stable-condition waivers. Your asthma or diabetes is pre-existing, whatever you feel about it.",
          "US, Canada and Switzerland: frequently surcharged or excluded in nomad-style products. Heading there? Price it explicitly before buying.",
          "Activities: hiking is fine; climbing, diving and motorbikes often need add-ons. Check the list, not the brochure.",
          "Claims process: app-based claims with direct hospital billing versus pay-first-reimburse-later. The second requires a cash buffer you may not have yet.",
          "Renewal rules while abroad: some products cap total days or impose renewal checkpoints — fine if you know, expensive if you don't.",
          "The exclusions page, not the highlights page: mental health, pregnancy, dental, electronics — the exclusions decide what the policy really is.",
        ],
      },
      { type: "h2", text: "Which kind of policy fits which situation" },
      {
        type: "table",
        head: ["Your situation", "What fits", "Why"],
        rows: [
          ["Two-week vacation from home", "Standard travel insurance", "Cheap, emergency-focused, luggage extras included"],
          ["First months abroad, no residence yet", "Subscription travel medical (SafetyWing-style)", "Starts immediately, renewable monthly, no residency needed"],
          ["Long-term nomad, no fixed home", "Subscription travel medical + local checkups", "Emergency cover follows you across borders"],
          ["Settled with residence permit", "Public system or local private plan", "Ongoing care, not only emergencies"],
          ["Family relocating long-term", "International private health insurance", "Portability, maternity, chronic care"],
        ],
      },
      { type: "h2", text: "Mistakes that cost newcomers real money" },
      {
        type: "list",
        items: [
          "Buying the consulate-minimum certificate and treating it as real coverage — the minimum is a floor for the visa, not for your health.",
          "Assuming travel insurance pays for ongoing treatment: it covers emergencies on trips, not a life abroad.",
          "Waiting for public-system enrollment with no bridge cover — the gap months are the expensive ones.",
          "Ignoring the deductible and coinsurance — the number you compare should be 'what would this cost me if I am hospitalized', not the monthly premium.",
          "Losing claims to paperwork: save every invoice, prescription, police report and boarding pass from day one — reimbursement claims are document hunts.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Is travel insurance enough after moving abroad?",
            a: "For a holiday, yes. For a move, no: travel insurance assumes a home system behind you and a defined trip. Living abroad needs either subscription-style travel medical cover as a bridge or, once you have residence, the public or local private system.",
          },
          {
            q: "Can I buy insurance after I have already left home?",
            a: "Yes — that is the whole niche of subscription-style nomad products like SafetyWing: designed to start mid-trip, with no requirement that you buy before departure. Traditional annual travel policies usually must be bought from your home country.",
          },
          {
            q: "What insurance do I need for a Schengen visa?",
            a: "Travel medical and repatriation coverage of at least €30,000, valid in every Schengen member state, covering your entire stay. Many providers sell a 'Schengen visa' product that issues the exact certificate consulates want — verify the amount on the certificate matches the requirement.",
          },
          {
            q: "Do nomad insurance products cover the United States?",
            a: "Often yes, but at a higher price or with limits — the US is the most expensive medical market in the world and most nomad products treat it specially. If your plans include the US, filter product options by US coverage and compare the surcharge honestly.",
          },
          {
            q: "What happens when I finally get residence?",
            a: "You switch layers: enroll in the public system or a local private plan, and let the travel-medical subscription become a backup for travel outside your new country. Keep the bridge policy active until the local one is confirmed — overlap costs a month of premium, a gap costs a hospital bill.",
          },
        ],
      },
      {
        type: "p",
        text: "One policy decision, made once, removes the biggest financial landmine of a first year abroad. Cover the visa requirement, bridge the gap to residence, read the exclusions page — and the rest of your settling-in can be spent on the fun problems, like which neighborhood has the best coffee.",
      },
    ],
  },
  {
    slug: "free-credit-report-us-uk-eu-newcomer",
    keyStats: [
      { value: "10 min", label: "to read your credit report" },
      { value: "2 months", label: "before new activity reports" },
      { value: "1/year", label: "free SCHUFA self-inquiry" },
    ],
    title: "Your Free Credit Report in a New Country: US, UK & EU Sources That Never Charge (2027)",
    metaDescription:
      "Where to get a genuinely free credit report in the US, UK and EU — official sources only, no card required — and how to read it before you apply for any credit.",
    targetKeyword: "free credit report no credit card",
    secondaryKeywords: [
      "annual credit report free weekly",
      "free statutory credit report uk",
      "check credit report newcomer",
      "schufa free self inquiry",
      "read credit report before applying",
    ],
    category: "Credit reports",
    readMinutes: 8,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Before you apply for any card, loan, or even some rentals, read your credit file. In every country on this site there is at least one source that is genuinely free — by law or by regulator design — and none of them requires a credit card. Newcomers have an extra reason to check: your new file is nearly empty, which makes it vulnerable to errors and to someone else's debt appearing on it, and every rejection you could have prevented costs you a hard inquiry and a month of waiting.",
      },
      {
        type: "image",
        src: "/images/guides/free-credit-report.png",
        alt: "A man reviewing his credit report on a laptop at a home office desk, notebook and coffee beside him",
        caption: "The report is free by design; the score is a commercial layer around it. Start with the report itself.",
      },
      { type: "h2", text: "Why check before you apply for anything" },
      {
        type: "p",
        text: "Every credit application is graded against your file, and files contain mistakes: wrong addresses that never cleared, paid-off debts marked late, accounts that belong to someone with a similar name. Checking is routine hygiene in your home country and should be the same abroad — the difference is that abroad, you also want to confirm your new activity is actually being reported at all.",
      },
      {
        type: "list",
        items: [
          "Fix errors before applications: a dispute takes weeks; a rejection takes seconds.",
          "Spot identity fraud early: an account you never opened is a report you must make immediately.",
          "Confirm reporting works: after two months of local activity, your file should start to show it. If it doesn't, that is a problem to fix now, not at card-application time.",
          "Time your applications: knowing what is already on the file tells you whether to apply today or in three months.",
        ],
      },
      { type: "h2", text: "United States: AnnualCreditReport.com — free weekly, all three bureaus" },
      {
        type: "p",
        text: "The US source is annualcreditreport.com — the one site authorized by federal law to provide your free reports from Equifax, Experian and TransUnion, available free weekly. No card, no trial, no upsell. Lookalike sites selling subscriptions exist and rank well in search, so type the domain carefully.",
      },
      {
        type: "p",
        text: "Scores are a separate product layer: FICO and VantageScore are commercial numbers computed from the reports, and many US card issuers and banks show you a free score inside their apps anyway. The report is what you read and correct — that is where errors live.",
      },
      { type: "h2", text: "United Kingdom: the statutory report, free forever" },
      {
        type: "p",
        text: "UK law entitles you to a free statutory credit report from each of the three agencies — Experian, Equifax and TransUnion — forever, not as a trial. Free agent services repackage the same data with friendlier dashboards: ClearScore shows Equifax data, Credit Karma shows TransUnion, MoneySavingExpert's Credit Club shows Experian. Use the agent apps for monitoring and the statutory report when you formally dispute something.",
      },
      { type: "h2", text: "European Union: one right, many registries" },
      {
        type: "p",
        text: "The EU has no single credit system — it runs country by country — but every registry operates under the GDPR, which gives you a right of access to the data held about you. In practice that means at least one free self-inquiry per year almost everywhere. Common examples:",
      },
      {
        type: "list",
        items: [
          "Germany: SCHUFA — one free self-inquiry (Eigenauskunft) per year.",
          "Netherlands: BKR — free online access to your credit registration.",
          "France: no broad consumer score bureau — payment incidents are listed by the Banque de France (the FICP), which you can check for free.",
          "Spain and others: Equifax and Experian subsidiaries — your GDPR access request gets you the file.",
        ],
      },
      {
        type: "tip",
        text: "Wherever you are, request the report, not the score. The score is a snapshot marketing number; the report is the source data — and only the report can be corrected.",
      },
      { type: "h2", text: "How to read the report in 10 minutes" },
      {
        type: "list",
        items: [
          "Identity block: names, addresses, employers. Old wrong entries persist for years and quietly lower applications — correct them.",
          "Accounts list: anything you do not recognize is either fraud or a reporting error — act the same week, in writing.",
          "Payment marks: one late mark from a forgotten starter-card subscription is the most common newcomer blemish there is.",
          "Hard inquiries: applications you never made are the loudest fraud signal on the file.",
          "Closed accounts: they should read 'closed', not 'defaulted' — status words matter more than balances.",
        ],
      },
      { type: "h2", text: "US, UK and EU at a glance" },
      {
        type: "table",
        head: ["Region", "Official free source", "Cadence", "Score included?"],
        rows: [
          ["US", "annualcreditreport.com (Equifax, Experian, TransUnion)", "Free weekly", "No — scores come separately"],
          ["UK", "Statutory report from Experian / Equifax / TransUnion", "Free, whenever you ask", "Usually not on the statutory copy"],
          ["Germany", "SCHUFA self-inquiry (Eigenauskunft)", "Once a year free", "Varies by product"],
          ["Netherlands", "BKR online access", "Free, ongoing", "No"],
          ["France", "Banque de France (FICP) incident listing", "Free", "No score system — incidents only"],
        ],
      },
      { type: "h2", text: "If something is wrong" },
      {
        type: "p",
        text: "Dispute it with the bureau, in writing or online, and it is free in every jurisdiction on this page. The US and UK regimes have set investigation windows of roughly a month, and the GDPR gives you a right to rectification across the EU. What you should never do is pay a 'credit repair' service: everything they do — dispute letters, follow-ups, escalations — you can do yourself for the cost of a stamp, and doing it yourself teaches you the system you are about to live in.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Does checking my own report hurt my score?",
            a: "No. Your own pulls are soft checks and are invisible to lenders. Only applications you initiate with lenders create hard inquiries — and even those are small, temporary dips, not damage.",
          },
          {
            q: "Why do so many sites ask for a card if the report is free?",
            a: "Because they are selling score subscriptions with a free-trial funnel, not the statutory report. The genuinely free sources on this page — the US annual report site, UK statutory reports, GDPR self-inquiries — never ask for payment details.",
          },
          {
            q: "I just arrived — will there be anything on my file?",
            a: "Probably almost nothing, and that is normal. The point of an early check is different: confirm the file is clean, confirm your address is registered correctly, and then start the activity sequence (account, small contract, starter card) knowing the reporting works.",
          },
          {
            q: "Does my credit history transfer between countries?",
            a: "Generally no — files are national. A few products check international data for their own customers, but you should plan around a clean start in each country, which is exactly what the credit-building guides on this site walk through.",
          },
          {
            q: "What is the difference between a report and a score?",
            a: "The report is the underlying record: accounts, payments, inquiries, addresses. The score is a computed number from that record, and different models produce different numbers from the same data. Correct the report and the scores follow.",
          },
        ],
      },
      {
        type: "p",
        text: "One evening with your file — before the first application, not after the first rejection — is the cheapest credit-building step there is. It is free, it is fast, and it is the difference between applying on facts and applying on hope.",
      },
    ],
  },
  {
    slug: "credit-builder-loan-newcomer-us-uk",
    keyStats: [
      { value: "12–24 mo", label: "typical credit-builder term" },
      { value: "$25/mo", label: "builds the same history as $150/mo" },
      { value: "$200+", label: "secured card deposit alternative" },
    ],
    title: "Credit Builder Loans: Build US Credit Without a Credit Card (2027)",
    metaDescription:
      "How credit-builder loans work: locked savings, monthly payments reported to all three bureaus, what they cost — and when one beats a secured card for a newcomer with no credit history.",
    targetKeyword: "credit builder loan",
    secondaryKeywords: [
      "credit builder loans for immigrants",
      "build credit without a credit card",
      "credit builder vs secured card",
      "self credit builder account",
      "no hard credit check credit building",
    ],
    category: "Credit building",
    readMinutes: 8,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "A credit card is the standard credit-building tool, but not everyone can — or wants to — start with one. Some newcomers fail the identity and address checks in their first months, some simply refuse to carry any card debt while everything else is still unsettled. A credit-builder loan is the other door into the same room: a small installment loan engineered to create a payment history, usually opened without a hard credit check. Here is exactly how the mechanics work, what the product costs, and when it beats a secured card.",
      },
      {
        type: "image",
        src: "/images/guides/credit-builder-loan.png",
        alt: "A woman studying a savings and credit progress chart on her laptop at a kitchen table",
        caption: "You do not receive the money upfront — it waits in a locked account while your payments build the history month after month.",
      },
      { type: "h2", text: "How a credit-builder loan actually works" },
      {
        type: "p",
        text: "The product is an inverted loan, and once you see the inversion everything else follows. Instead of handing you money to repay, the lender places the full amount into a locked account and lets YOU repay it to yourself:",
      },
      {
        type: "list",
        items: [
          "1. You open the account — approval is based on identity and a linked bank account, typically with no hard credit pull, because the lender holds the money.",
          "2. The lender places the amount (commonly a few hundred to about a thousand dollars) into a locked savings account or certificate of deposit.",
          "3. You pay a fixed, small monthly amount for a term that usually runs 12 to 24 months.",
          "4. Each on-time payment is reported to the credit bureaus — that reporting is the entire product.",
          "5. At the end of the term, the money unlocks and becomes yours, minus fees — a forced savings account with a credit history attached.",
        ],
      },
      {
        type: "p",
        text: "That structure is why the product exists at all: the lender takes almost no risk (the money is theirs until the last payment), so an empty credit file is not a problem. Two things build at once — a clean installment line on your report, and a small emergency cushion you only discover the value of later.",
      },
      { type: "h2", text: "What it costs (and what it should cost)" },
      {
        type: "p",
        text: "You pay finance charges and fees on money you never hold, so the product is never free — the honest question is whether the price is proportionate. Reputable credit-builder products cost a modest amount over the term; if a quote shows total costs that approach or exceed a meaningful share of the loan amount, walk away. The one absolute rule: every payment must be on time, which means autopay from day one. A credit-builder loan paid late is the worst of both worlds — you paid fees AND built a negative line.",
      },
      {
        type: "cta",
        partnerId: "self",
        heading: "A credit-builder account with no hard credit check",
        text: "Self's Credit Builder Account locks a small amount in a CD while your monthly payments are reported to all three US bureaus.",
        buttonLabel: "See Self credit-builder plans",
      },
      { type: "h2", text: "Credit-builder loan vs secured card" },
      {
        type: "table",
        head: ["Dimension", "Credit-builder loan", "Secured card"],
        rows: [
          ["Approval", "Usually no hard pull; identity + bank account", "Soft check mostly; deposit required"],
          ["Money upfront", "None", "Refundable deposit (commonly $200+)"],
          ["What gets reported", "Installment payments, monthly", "Card usage and payments, monthly"],
          ["Debt risk", "Very low — you cannot spend the loan", "Small — it is real spending on a real card"],
          ["Extra benefit", "Ends as unlocked savings", "Can graduate to an unsecured card"],
          ["Best for", "No deposit cash; pure history building", "Everyday reporting plus purchase needs"],
        ],
      },
      {
        type: "p",
        text: "The two products are complements, not rivals. The pair covers both major account types — installment and revolving — which some scoring models reward modestly; but either one alone already does the real work, which is on-time payments reported month after month. Many newcomers run the loan first (no deposit needed) and add the secured card once cash flow stabilizes.",
      },
      { type: "h2", text: "UK and EU equivalents" },
      {
        type: "p",
        text: "The credit-builder loan is a US product, but the strategy transfers. In the UK the standard route is a credit-builder card — small limit, higher APR, used for one small subscription and repaid in full — plus rent-reporting schemes that add your housing payments to the file. Across the EU the registries work differently: systems like SCHUFA or BKR build your profile from ordinary registered activity, so a phone contract in your name and a properly registered address do much of what a loan would do. The universal principle survives translation: one small credit commitment, paid perfectly, every month.",
      },
      { type: "h2", text: "Mistakes that waste the product" },
      {
        type: "list",
        items: [
          "Missing one payment — the product only works if every month is on time; autopay is not optional.",
          "Paying 24 months of fees when 12 would do the job — compare total cost, not the monthly amount.",
          "Opening it while also maxing a card — utilization still matters more than one clean installment line.",
          "Expecting a real score in three months — the realistic window is six to twelve months of history before scores and approvals move.",
          "Confusing this with a payday loan — credit-builder products do not hand you cash upfront and do not carry triple-digit APRs. If a product does, it is something else entirely.",
        ],
      },
      {
        type: "tip",
        text: "Choose a monthly amount so small you could pay it while unemployed. The history matters, not the size — a $25/month plan builds exactly the same payment history as a $150/month plan.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Does a credit-builder loan require a credit check?",
            a: "Reputable US products typically open with no hard credit pull — approval is identity-based because the lender holds the funds. Confirm on the provider's official page before applying; any product running a hard pull for this structure is adding cost without adding benefit.",
          },
          {
            q: "Where does the money actually go?",
            a: "Into a locked savings account or CD in your name, released to you at the end of the term minus fees. You never touch it during the term — which is precisely why the lender can approve an empty file.",
          },
          {
            q: "How fast does it move a score?",
            a: "Payments start reporting after the first cycle, but a FICO score needs roughly six months of reported history to exist at all. Expect meaningful movement in the 6–12 month band — the same timeline as any credit-building route.",
          },
          {
            q: "Can I take the money out early?",
            a: "Most products allow early payoff, but closing early shortens the history the product exists to build. Check the provider's rules before committing, and only pick a term you are certain you can complete.",
          },
          {
            q: "Do I need an SSN to open one?",
            a: "US credit-builder products generally require an SSN or ITIN — so this is a step-two product for many newcomers, after the number arrives. Before that, focus on the account-and-address sequence; the credit guides on this site walk both phases in order.",
          },
        ],
      },
      {
        type: "p",
        text: "A credit-builder loan is the calmest possible entry into a credit system: no spending temptation, no deposit to gather, no debt you could accidentally grow. Small monthly payments, perfect autopay, and a little unlocked savings at the finish line — six to twelve months of that, and your file exists.",
      },
    ],
  },
  {
    slug: "first-year-us-taxes-newcomer-checklist",
    keyStats: [
      { value: "183 days", label: "substantial presence threshold" },
      { value: "$10,000", label: "FBAR reporting trigger" },
      { value: "15%", label: "self-employment contributions" },
    ],
    title: "US Taxes Your First Year as a Newcomer: A Calm, Correct Checklist (2027)",
    metaDescription:
      "Resident or nonresident? 1040 or 1040-NR? ITIN, Form 8843, FBAR — what a first-year newcomer actually needs to file, in the right order, with the official source for every step.",
    targetKeyword: "us taxes for new immigrants",
    secondaryKeywords: [
      "substantial presence test first year",
      "1040-nr vs 1040 newcomer",
      "itin w-7 application first return",
      "form 8843 f-1 student",
      "fbar foreign account reporting newcomer",
    ],
    category: "US taxes",
    readMinutes: 10,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "The US tax system feels hostile to newcomers mostly because it is unfamiliar, not because it is unfair to your situation. Your first year really has one hard question — were you a resident or a nonresident for tax purposes — and everything else follows mechanically from the answer: which form, which income counts, which special forms attach. This checklist walks the four steps in order, keeps every claim anchored to what the IRS itself publishes, and flags the two forms first-year filers most often miss.",
      },
      {
        type: "image",
        src: "/images/guides/us-taxes-first-year.png",
        alt: "A man with glasses reviewing tax documents and a passport at a home desk with a laptop",
        caption: "One decision drives the whole first return: resident or nonresident for tax purposes — a calendar question, not a paperwork feeling.",
      },
      { type: "h2", text: "Step 1: Resident or nonresident? The question everything hangs on" },
      {
        type: "p",
        text: "Tax residency in the US is not about your visa — it is about days and green cards. You are a resident for tax purposes if either test is met:",
      },
      {
        type: "list",
        items: [
          "Green card test: you were a lawful permanent resident at any point in the year. That alone makes you a tax resident.",
          "Substantial presence test: you were physically present at least 31 days in the current year, AND a weighted count reaches 183 days. The weighting: all days this year, plus one third of last year's days, plus one sixth of the year before.",
        ],
      },
      {
        type: "p",
        text: "A worked example makes it concrete: you arrived June 1, 2026 and stayed. You count 214 days in 2026, zero before. Weighted count = 214 + 0 + 0 = 214, which is above 183 — resident for 2026. The formula is mechanical: count your days, apply the fractions, done. Keep an arrival stamp or entry records — the count is the evidence.",
      },
      { type: "h3", text: "Students and exchange visitors: the exempt-individual exception" },
      {
        type: "p",
        text: "F-1 students are \"exempt individuals\" for five calendar years, and most J-1 non-students (teachers, researchers, trainees) for two of the last six years. Exempt means your days do not count toward the substantial presence test — it does NOT mean you are exempt from filing. Students still file, usually Form 8843 plus an income return if they had US income. The exempt years are exactly the window a newcomer uses to settle in before worldwide reporting begins.",
      },
      { type: "h2", text: "Step 2: The right form follows the answer" },
      {
        type: "p",
        text: "Residents file Form 1040 and report worldwide income — US salary, foreign interest, that apartment you still rent out back home. Treaties and the foreign tax credit exist precisely so the same money is not taxed twice; they are standard parts of a resident return. Nonresidents file Form 1040-NR and report US-source income only. And a first year can be a \"dual-status\" year — resident for part of it, nonresident for the rest — when the tests flip mid-year; the IRS publishes a dedicated dual-status section, and if that is your case, it is the one scenario where a specialist earns their fee.",
      },
      { type: "h2", text: "Step 3: The ID number — the usual newcomer bottleneck" },
      {
        type: "p",
        text: "If you are work-authorized, your SSN is in progress or arrived, and it serves both work and taxes. If you have a filing obligation but no SSN, the ITIN exists for exactly this: Form W-7, submitted together with your first return unless an exception applies. An ITIN authorizes filing, not employment — and processing takes weeks, which is the practical reason to file early rather than in the final days. The IRS publishes the W-7 instructions with a list of certified acceptance agents who can verify documents without surrendering your passport.",
      },
      { type: "h2", text: "Step 4: The special forms first-year filers miss" },
      {
        type: "list",
        items: [
          "Form 8843: every F or J exempt individual files it — even with zero income, even with no return otherwise due. It is short and free.",
          "FBAR (FinCEN Form 114): if your foreign financial accounts together exceeded $10,000 at any moment in the year, you file it — separately from the tax return, online, directly with FinCEN. The form is quick; the penalties for ignoring it are not. This is the single most-missed first-year form.",
          "Schedule C and Schedule SE: freelancing in the US means reporting business income and, above thresholds, self-employment contributions of roughly 15% on top of income tax — and moving to quarterly estimated payments in year two.",
          "Form 8938 (FATCA): residents with sizeable foreign assets above official thresholds report them here. Mostly relevant in later years, listed here so you know it exists.",
        ],
      },
      { type: "h2", text: "Filing for free (or nearly)" },
      {
        type: "p",
        text: "Before paying anyone, check the free paths the IRS itself runs: IRS Free File (partner software with an income cap — the current threshold is on irs.gov), IRS Direct File (availability depends on your state and situation, and it keeps expanding), and the VITA program's in-person help if you qualify. Every form, instruction and publication referenced in this guide is free on irs.gov — the official pages, not PDF copies floating on other sites that may be last year's version.",
      },
      {
        type: "cta",
        partnerId: "greenback",
        heading: "Complicated first year? Specialists exist",
        text: "Dual-status years, foreign income, missed prior filings — that is where Greenback Expat Tax Services earns its fee: flat-quoted, US-expat specialists.",
        buttonLabel: "Talk to a US expat tax specialist",
      },
      { type: "h2", text: "The calendar, kept simple" },
      {
        type: "p",
        text: "Residents file by the mid-April deadline; Form 4868 extends the filing, not the payment — money owed is still due in April. Nonresident deadlines differ from the resident calendar, and students on exempt years follow their own dates, so the safe habit is the same for everyone: confirm the exact date on the IRS page for your form each year. Deadlines move; the sequence does not.",
      },
      {
        type: "tip",
        text: "Start the folder on day one: every paycheck stub, bank statement, tuition letter and entry stamp. First-year returns are document hunts, and the people who file calmly in April are the ones who collected calmly all year.",
      },
      { type: "h2", text: "Mistakes that turn a simple year into a mess" },
      {
        type: "list",
        items: [
          "Guessing residency instead of computing it — the day-count formula is mechanical, and a wrong guess means the wrong form entirely.",
          "Filing 1040 when 1040-NR applies, or the reverse — fixable with an amended return, but annoying and slow.",
          "Skipping the FBAR because 'the return does not ask about it' — it lives outside the return, and its penalties are the sharpest in the first-year toolbox.",
          "Paying a preparer before checking IRS Free File, Direct File or VITA — the free paths cover more newcomers than people assume.",
          "Ignoring state returns — many states file separately with different rules and different deadlines. Federal settled does not mean state settled.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "I arrived in October with no US income. Do I file anything?",
            a: "Possibly yes: F and J students file Form 8843 regardless of income, and your other obligations depend on residency status and income sources. Compute the substantial presence test first — that answer tells you which rules apply to a zero-income year.",
          },
          {
            q: "Do I pay US tax on money sitting in my home country?",
            a: "If you are a tax resident, worldwide income is reportable — salaries, interest, property income abroad included. Tax treaties and the foreign tax credit prevent most double taxation. If you are a nonresident, only US-source income matters.",
          },
          {
            q: "What if I filed the wrong form last year?",
            a: "Fix it with an amended return (Form 1040-X for resident years). Wrong-form first years are common enough that the process is routine — the IRS page on amended returns walks it. Do not simply ignore it; small problems compound.",
          },
          {
            q: "Is my scholarship taxable?",
            a: "It depends on what it pays for and your status — degree versus non-degree, tuition versus living stipend all change the answer. The IRS publishes a dedicated scholarship page; read it against your specific award letter before assuming anything.",
          },
          {
            q: "Do I need an accountant for a first-year return?",
            a: "Most straightforward first years do not — the free paths above cover them. The cases that genuinely warrant a specialist are dual-status years, foreign business income, missed prior filings and anything with unreported foreign accounts. Price a specialist against the cost of one wrong filing, not against zero.",
          },
        ],
      },
      {
        type: "p",
        text: "Compute your days, pick the form, get the ID number moving, attach the special forms — four steps, in that order, with the folder of documents you kept from day one. Your first US return will be the hardest one you ever file here; every year after it, the same skeleton repeats with less to learn.",
      },
    ],
  },
  {
    slug: "wise-vs-revolut-multi-currency-account-comparison",
    keyStats: [
      { value: "2 min", label: "to verify who protects your money" },
      { value: "90%", label: "of users skip that check" },
      { value: "Month 1", label: "when to add the second account" },
    ],
    title: "Wise vs Revolut for Newcomers: Which Multi-Currency Account First? (2027)",
    metaDescription:
      "Wise and Revolut compared for people starting out abroad: exchange rates, fee structure, receiving account details, cards and safety — and the sequence most newcomers end up happy with.",
    targetKeyword: "wise vs revolut",
    secondaryKeywords: [
      "wise vs revolut fees",
      "best multi currency account for expats",
      "revolut weekend markup explained",
      "wise mid market rate account",
      "which account first wise or revolut",
    ],
    category: "Account comparison",
    readMinutes: 9,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Ask ten newcomers which account to open first and you will hear \"Wise\" and \"Revolut\" in equal measure — and both answers are right, for different jobs. The two products overlap far less than their marketing suggests: one is built to move and hold money across currencies at the real exchange rate; the other is built to run your daily spending life with a card and a very good app. Here is the honest comparison for your first weeks abroad — rates, receiving details, cards, safety — and the sequence most newcomers end up genuinely happy with.",
      },
      {
        type: "image",
        src: "/images/guides/wise-vs-revolut.png",
        alt: "A woman comparing two banking apps side by side on her smartphone at a cafe table",
        caption: "Different jobs: one app for moving money, one for spending it — many newcomers end up with both, in that order.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Open Wise first if your priority is receiving money from abroad — a salary from a former employer, family support, freelance invoices — and converting at the mid-market rate with the fee shown before you commit. Open Revolut first if your priority is everyday card spending with strong app controls from the day you land. Both onboard in most countries with just a passport and an address, both are licensed e-money institutions, and — the part the ads never say — they stack. The question is not which one, it is which one first.",
      },
      { type: "h2", text: "Exchange rates and fees: the real structural difference" },
      {
        type: "p",
        text: "Wise converts every exchange at the mid-market rate — the one you see on Google — and charges an explicit fee quoted before you confirm. You always know the total cost. Revolut works with plan-based allowances: weekday exchanges within your plan's allowance are effectively free, beyond it a small fair-use fee applies, and weekend exchanges carry a markup because the currency markets are closed. That weekend markup is Revolut's most-documented quirk — real money on large conversions, invisible on small ones. Neither approach is hidden: the difference is structure, and the right one depends on the size and rhythm of your conversions.",
      },
      {
        type: "list",
        items: [
          "Wise: mid-market rate on every exchange, fee quoted upfront — large transfers cost predictably.",
          "Revolut: plan allowance on weekday exchanges, fair-use fees above it, weekend markup — small daily exchanges feel free.",
          "Both show the cost before you commit; run both quotes on the same amount once and you will feel the difference immediately.",
        ],
      },
      { type: "h2", text: "Receiving money: account details decide this round" },
      {
        type: "p",
        text: "Wise provides local account details in several major currencies — US routing and account numbers, a European IBAN, a UK sort code and more — which means an American employer pays you like a domestic vendor and a European client sends a normal SEPA transfer. For the \"get paid from abroad\" problem, that feature is the industry standard answer. Revolut provides receiving details too, with availability that varies by country and plan. If receiving money across borders is your number-one job — and for newcomers it usually is — this round goes to Wise, and it is not particularly close.",
      },
      { type: "h2", text: "Cards and daily spending: the other round" },
      {
        type: "p",
        text: "Revolut's card plus app is the strongest spending layer of the two: instant notifications, budgets and vaults, disposable virtual cards, travel extras on paid plans. The Wise card spends your held balances across many currencies with low conversion cost — deliberately fewer features, deliberately simpler. As a daily-spending instrument, Revolut wins on depth; as a \"spend what I already converted\" card, Wise wins on clarity.",
      },
      {
        type: "table",
        head: ["Dimension", "Wise", "Revolut"],
        rows: [
          ["Core strength", "Moving and holding money at the mid-market rate", "Daily spending with app-first controls"],
          ["Exchange rate", "Mid-market rate + upfront fee, always quoted", "Plan allowances; weekend markup outside terms"],
          ["Receiving details", "Local details in several major currencies", "Varies by country and plan"],
          ["Card", "Spends held currencies, low conversion cost", "Feature-rich, virtual cards, travel extras"],
          ["Best first use", "Salary, invoices, family transfers", "Everyday card life from day one"],
          ["Safety model", "E-money institution — check your country's entity", "Check your country's licensing entity"],
        ],
      },
      { type: "h2", text: "Safety and licensing: read the fine print of YOUR entity" },
      {
        type: "p",
        text: "Both are regulated financial institutions, but the protection model depends on which legal entity serves your country — and that is the sentence most comparison posts skip. E-money arrangements typically safeguard funds in segregated accounts rather than guaranteeing deposit insurance; some Revolut entities are licensed banks with deposit insurance in some regions; partner-bank arrangements cover others. None of this makes either product unsafe — it means the honest answer to \"is my money insured?\" is: open the legal or about page inside YOUR app, find the entity serving your country, and read its one-paragraph protection description. Two minutes, once, and you will know more than ninety percent of users.",
      },
      { type: "h2", text: "The sequence that works for almost everyone" },
      {
        type: "list",
        items: [
          "Before the move: open Wise, get your receiving details, and fund it from your home account at the mid-market rate — money is usable from your first hour on the ground.",
          "Week one: spend on the Wise card while paperwork settles; start the address registration that everything else needs.",
          "Month one: add Revolut once your documents and address allow — it becomes the daily-spending layer with budgets and virtual cards.",
          "Later: as local bank accounts open, move salary and rent to them — the multi-currency pair keeps its job as the cheap FX and cross-border layer.",
        ],
      },
      {
        type: "cta",
        partnerId: "wise",
        heading: "Our pick for the first account",
        text: "Mid-market rate, fees shown upfront, and local receiving details in several currencies — the first-month account for most newcomers.",
        buttonLabel: "Open a Wise account",
      },
      {
        type: "cta",
        partnerId: "revolut",
        heading: "Then add the spending layer",
        text: "Revolut's card and app controls take over daily spending once you are on the ground — allowances and extras depend on the plan you pick.",
        buttonLabel: "Set up Revolut",
      },
      { type: "h2", text: "Mistakes people make with both" },
      {
        type: "list",
        items: [
          "Treating either one as a full bank replacement — protection models differ from deposit insurance, so real banking moves to a local bank when it opens.",
          "Making large weekend conversions on a Revolut free plan — the markup is real on big amounts; split the exchange or wait for Monday.",
          "Reading \"is it insured\" threads about a different country's entity than yours — licensing answers are per-entity, not per-brand.",
          "Parking long-term savings in e-money accounts — these products are for moving and spending, not for storing the money you are not using.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Which is cheaper for one large transfer?",
            a: "For a single large conversion, Wise's mid-market rate with an upfront fee is typically the more predictable choice. The habit that settles it forever: run the same amount through both apps and compare the recipient-gets number, not the advertised fee.",
          },
          {
            q: "Do I really need both accounts?",
            a: "No — one covers the basics. But the pair maps cleanly onto two different jobs: Wise for receiving and converting, Revolut for spending. Most long-term expats end up with both precisely because neither is trying to be the other.",
          },
          {
            q: "Can my employer pay my salary into either?",
            a: "With Wise's local account details, a domestic-style payment in USD, EUR or GBP works like a local transfer — this is the standard newcomer salary setup. Revolut's receiving options depend on your country and plan; check inside the app before promising your employer an account number.",
          },
          {
            q: "Is my money safe there?",
            a: "Both are regulated, and the exact protection depends on the legal entity serving your country: safeguarded e-money funds in some places, licensed-bank deposit insurance in others. Open the legal section of your app and read your entity's paragraph — then you know, instead of trusting forum threads.",
          },
          {
            q: "Do these accounts build my credit score?",
            a: "No — neither reports to credit bureaus. They solve the money-movement problem; the credit problem needs its own sequence, which the credit-building guides on this site cover for the US, UK and EU.",
          },
        ],
      },
      {
        type: "p",
        text: "The Wise-versus-Revolut debate dissolves the moment you stop asking which brand is better and start asking which job comes first in your first weeks. Receive and convert cheaply, spend with control, and keep both apps inside their strengths — that is the whole answer, and it fits on the back of a boarding pass.",
      },
    ],
  },
  {
    slug: "best-money-transfer-services-expats",
    keyStats: [
      { value: "6.4%", label: "global average cost of $200" },
      { value: "15%", label: "what banks charge on $200" },
      { value: "4.6%", label: "what digital channels charge" },
    ],
    title: "Best Ways to Send Money Abroad in 2027: 6 Options for Newcomers, Compared",
    metaDescription:
      "Wise, Revolut, Remitly, WorldRemit, bank wires and cash pickup compared for newcomers sending money abroad — real costs, speed, coverage and which option fits which situation.",
    targetKeyword: "best ways to send money abroad",
    secondaryKeywords: [
      "best money transfer services for expats",
      "best international money transfer 2027",
      "cheapest way to send money to family abroad",
      "wise vs remitly vs worldremit",
      "send money home as a newcomer",
    ],
    category: "Money transfer",
    readMinutes: 10,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Six ways exist to send money across a border in 2027, and the price gap between them is enormous: the World Bank's quarterly pricing study puts the global average at about 6.4% of the amount sent, while banks charging wire fees plus exchange-rate margins can quietly take 15% of a $200 transfer. On a typical newcomer's remittance budget, that difference is a monthly phone bill. Here are the six options — what each costs, how fast each arrives, where each covers — and the matching rule that most senders end up following.",
      },
      {
        type: "image",
        src: "/images/guides/best-money-transfer.png",
        alt: "A diverse group of four international newcomers comparing money transfer apps on their phones around a wooden table",
        caption: "The six options are not equal: the same $200 can arrive with 3% or 15% missing, depending only on which door you use.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "For bank-to-bank transfers in major currencies, a multi-currency account like Wise is usually the cheapest door, because it charges an explicit fee at the mid-market exchange rate instead of hiding a margin inside the rate. For family remittances to Africa, Asia and Latin America — including recipients without bank accounts — specialist services such as Remitly and WorldRemit are built exactly for that corridor, with cash pickup and mobile-wallet delivery. For everyday spending conversions and smaller amounts, Revolut's plan allowances work well. Your own bank's international wire is the last resort: familiar, but almost always the most expensive and slowest of the six.",
      },
      {
        type: "table",
        head: ["Option", "Typical cost", "Speed", "Best for"],
        rows: [
          ["Wise (multi-currency account)", "Explicit fee, mid-market rate — often the cheapest for bank deposits", "Minutes to 1–2 business days", "Larger amounts, salaries, bank-to-bank"],
          ["Revolut (plan allowances)", "Low within plan; weekend markup outside terms", "Mostly instant between Revolut users", "Small frequent amounts, spending money"],
          ["Remitly", "Tiered economy/express fees on remittance corridors", "Minutes (express) to 3–5 days (economy)", "First-generation remittances to home countries"],
          ["WorldRemit", "Corridor-based fees, strong mobile-wallet and cash-pickup network", "Often minutes; varies by country", "Recipients without bank accounts, airtime top-ups"],
          ["Bank international wire", "Wire fee + FX margin — commonly the worst total cost", "1–5 business days", "Only when the bank is the only door"],
          ["Cash transfer agents", "High fixed fees, counter rates vary", "Minutes at the counter", "No-internet, no-bank emergencies"],
        ],
      },
      { type: "h2", text: "How the cost actually hides — and how to see it" },
      {
        type: "p",
        text: "Every provider quotes two numbers: a fee and a rate. The fee is small and honest; the rate is where the money hides. A provider can advertise \"zero fees\" and still take 4% by giving you an exchange rate 4% worse than the mid-market rate you see on Google. The only comparison that never lies is the recipient-gets number: enter the same amount into two services and compare what lands on the other side. The calculator below runs that logic on the route most senders use first.",
      },
      { type: "calculator" },
      { type: "h2", text: "The six options in detail" },
      { type: "h3", text: "1. Wise — the rate is the product" },
      {
        type: "p",
        text: "Wise converts at the mid-market rate and charges an explicit fee shown before you commit, which makes it the reference point the others should be compared against. Local account details in several major currencies mean you can also receive salary-style payments like a local — the reason it is the usual first account for newcomers, not just a transfer tool. Coverage is strongest between major currencies and bank accounts; for corridors ending in cash pickup or mobile wallets, the specialists below often match or beat it.",
      },
      {
        type: "cta",
        partnerId: "wise",
        heading: "Best for bank-to-bank and large amounts",
        text: "Mid-market rate with the fee shown upfront — and local receiving details that make salary payments land like local transfers.",
        buttonLabel: "Open a Wise account",
      },
      { type: "h3", text: "2. Revolut — small amounts and spending money" },
      {
        type: "p",
        text: "Revolut is at its best on small, frequent conversions inside your plan's allowance — sending pocket money, topping up your own travel card, splitting costs with friends. Instant transfers between Revolut users make it popular among young expat circles. The two cautions from our account comparison still apply: weekend exchanges carry a markup because markets are closed, and plan allowances reset monthly — a corridor decision for small amounts, not a tool for a family's rent.",
      },
      { type: "h3", text: "3. Remitly — built for the home-country corridor" },
      {
        type: "p",
        text: "Remitly focuses on remittances: one sender country, one receiver country, with economy and express tiers where express often delivers in minutes. Bank deposit, mobile money and cash pickup options cover recipients who never open a banking app. Its pricing is tiered by speed — if the family can wait three to five days, the economy tier is usually the cheapest of the six doors on supported corridors. Newcomers sending their first months' support home should quote both tiers before choosing.",
      },
      {
        type: "cta",
        partnerId: "remitly",
        heading: "Best for remittance corridors with cash options",
        text: "Economy and express tiers on major remittance corridors — bank deposit, mobile money or cash pickup on the other side.",
        buttonLabel: "Check Remitly rates",
      },
      { type: "h3", text: "4. WorldRemit — the mobile-first network" },
      {
        type: "p",
        text: "WorldRemit's strength is the last mile: airtime top-ups, mobile-money wallets and a large cash-pickup network across more than a hundred countries — doors that matter when the recipient's bank is not part of the picture. Sending is app-first and often instant on popular corridors. As with Remitly, the total cost moves with the corridor and payment method, so the recipient-gets quote is the only number to trust.",
      },
      {
        type: "cta",
        partnerId: "worldremit",
        heading: "Best for recipients without bank accounts",
        text: "Mobile wallets, airtime top-up and cash pickup across a very wide country network — the last mile where bank transfers stop.",
        buttonLabel: "Check WorldRemit rates",
      },
      { type: "h3", text: "5. Your bank's international wire — the familiar door" },
      {
        type: "p",
        text: "The wire your bank offers is the option most newcomers try first and use least afterward. Between the flat wire fee, correspondent-bank deductions, and an exchange-rate margin that is rarely shown until after you commit, the total cost on a $200 transfer routinely reaches the double digits in percent — the World Bank's pricing study consistently finds banks the most expensive channel, near 15% at the time our data hub was built. Use it when the paperwork demands a specific bank (some rent deposits, for instance), not because it is the default.",
      },
      { type: "h3", text: "6. Cash transfer agents — the emergency door" },
      {
        type: "p",
        text: "Counter-based cash transfer still exists for good reasons: no internet needed, money in hand within minutes, and no bank account on either side. It is also typically the priciest per dollar after bank wires, because branches and staff cost more than code. Keep it in your pocket for genuine emergencies — a family member needs cash today and nobody has a smartphone — and let the app-based options handle the routine months.",
      },
      { type: "h2", text: "The habit that saves the most money" },
      {
        type: "list",
        items: [
          "Quote two services on the same amount once a month — corridors and promos move, and five minutes of comparison is worth more than any fixed loyalty.",
          "Compare the recipient-gets number, never the advertised fee — the rate margin lives between those two numbers.",
          "Batch small transfers into bigger, less frequent ones — fixed fees hurt proportionally more on $50 than on $500.",
          "Send on weekdays when using plan-based apps — weekend markups are a structural, avoidable cost.",
          "Register the recipient's details carefully once — failed transfers lose fees twice, and name mismatches are the top fixable cause.",
        ],
      },
      { type: "h2", text: "Mistakes newcomers make when sending money home" },
      {
        type: "list",
        items: [
          "Using the bank wire out of habit for the first six months — on average remittance budgets that habit can cost hundreds of dollars a year.",
          "Chasing 'zero fee' offers without checking the rate — the margin moved, not disappeared.",
          "Ignoring the receiving side entirely — a cheap transfer into an expensive cash-out step can end up net-negative.",
          "Sending in the wrong currency direction — letting the provider convert twice when one conversion at the mid-market rate would do.",
          "Skipping the small print on promo rates — first-transfer discounts are real, but they are for the first transfer, not the habit.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is the cheapest way to send money abroad in 2027?",
            a: "There is no single cheapest — the answer moves with corridor, amount and speed. As a rule of thumb: multi-currency accounts (like Wise) win on bank-to-bank transfers in major currencies, remittance specialists (Remitly, WorldRemit) win on corridors with cash pickup or mobile wallets, and bank wires are consistently the most expensive channel in the World Bank's quarterly pricing study.",
          },
          {
            q: "How much do international transfers actually cost?",
            a: "The World Bank's Remittance Prices Worldwide database put the global average near 6.4% of a $200 transfer in late 2025, with banks near 15%, money transfer operators near 4.7% and digital channels near 4.6% — our Data & Statistics page charts the full breakdown with sources.",
          },
          {
            q: "Can I send money to someone who has no bank account?",
            a: "Yes — that is exactly what Remitly and WorldRemit are built for: cash pickup at agents, mobile-money wallet deposits, and in some corridors airtime top-ups. The sender pays from their side; the recipient collects cash or spends from their wallet.",
          },
          {
            q: "Is it safe to use an app instead of my bank?",
            a: "Licensed digital providers are regulated as e-money institutions or banks depending on the country — funds are safeguarded or insured per the entity serving your region. Check the licensing paragraph inside the app for your country, keep transfers inside the app, and never send to someone you have not verified — provider safety and recipient verification are two separate questions.",
          },
          {
            q: "How do I know the real exchange rate I am getting?",
            a: "Search the currency pair on any search engine — the top result is the mid-market rate. Divide what your provider actually gives you by it: the gap is the hidden margin. Anything above ~1–2% combined with fees deserves a second quote from another provider.",
          },
        ],
      },
      {
        type: "p",
        text: "None of the six doors is wrong — each is the cheapest for a different shape of transfer. The expensive mistake is not picking the wrong brand once; it is using one door for every job without ever comparing the recipient-gets number. Run the calculator, quote two providers on your real corridor, and let the numbers — not habit — pick the door.",
      },
    ],
  },
  {
    slug: "safetywing-vs-worldnomads-newcomer-insurance",
    keyStats: [
      { value: "150+", label: "adventure activities covered" },
      { value: "28 days", label: "SafetyWing renewal cycle" },
      { value: "Week 1", label: "when to buy your policy" },
    ],
    title: "SafetyWing vs World Nomads (2027): Travel Insurance for Your First Year Abroad",
    metaDescription:
      "SafetyWing and World Nomads compared for newcomers: subscription vs per-trip coverage, adventure activities, home-country visits, pricing structure — and which traveler each one is really built for.",
    targetKeyword: "safetywing vs world nomads",
    secondaryKeywords: [
      "safetywing nomad insurance review",
      "world nomads travel insurance review",
      "best travel insurance for expats and digital nomads",
      "travel medical insurance for newcomers abroad",
      "long term travel insurance subscription",
    ],
    category: "Insurance comparison",
    readMinutes: 9,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Two names dominate the insurance conversation among people who move abroad young and without a fixed address: SafetyWing and World Nomads. They are often compared as if they were the same product with different logos — they are not. One is a subscription that renews monthly and follows you across trips; the other is classic per-trip travel insurance with one of the widest adventure-activity lists in the market. The right pick depends less on price and more on the shape of your first year: one long move, or several moves and border hops.",
      },
      {
        type: "image",
        src: "/images/guides/insurance-comparison.png",
        alt: "Three international travelers with backpacks checking travel insurance on a smartphone in an airport terminal",
        caption: "Same airport, different lives: a subscription for the open-ended stay, per-trip policies for the planned circuit.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Choose SafetyWing if you cannot name your end date: its Nomad Insurance works like a subscription — buy it while already abroad, renew month by month, and stop whenever you settle. Choose World Nomads if your first year is a series of defined trips — it prices per journey, covers a very long list of adventure activities, and bundles the classic travel-insurance extras (baggage, delay, some electronics). For a newcomer settling into one country while paperwork completes, the subscription shape usually wins; for a working-holiday circuit, per-trip usually wins.",
      },
      {
        type: "table",
        head: ["Dimension", "SafetyWing (Nomad Insurance)", "World Nomads"],
        rows: [
          ["Model", "Subscription — monthly renewal, cancel anytime", "Per-trip policies (and some multi-trip plans)"],
          ["Buy while already traveling", "Yes — a core feature", "Usually must buy before departure (rules vary by residence)"],
          ["Adventure activities", "Leaner list, focused on nomad life", "One of the longest activity lists in the market (150+ activities)"],
          ["Home-country visits", "Limited short visits covered under conditions", "Depends on policy — home country usually excluded"],
          ["US coverage", "Special terms; dedicated US pricing tier", "Options exist; check your residence country's product"],
          ["Extras (baggage, delays)", "Minimal — it is medical-first cover", "Broad classic travel-insurance bundle"],
          ["Best fit", "Open-ended stays, month-to-month life abroad", "Defined trips, adventure-heavy itineraries"],
        ],
      },
      { type: "h2", text: "SafetyWing: the subscription that follows your life, not a trip" },
      {
        type: "p",
        text: "SafetyWing built Nomad Insurance around the exact problem newcomers describe: you landed, you are between statuses, and traditional insurers want a return date. The policy is bought online in minutes, can start while you are already abroad (with a short waiting period), and renews in 28-day or monthly cycles until you cancel. Coverage is medical-first — emergencies, hospital visits, evacuation — deliberately lighter on the baggage-and-delay extras. Two structural details to know before buying: home-country visits are covered only for short windows within each period, and US-based care has special terms with its own pricing tier. For a first year abroad with an uncertain end date, that subscription shape is why many newcomers pick it.",
      },
      { type: "h2", text: "World Nomads: the per-trip veteran with the long activity list" },
      {
        type: "p",
        text: "World Nomads is the classic model executed at scale: you insure a defined trip, and in exchange you get the full traditional bundle — medical, baggage, trip delays, plus an adventure-activity list that spans everything from diving to winter sports, which is precisely why gap-year travelers and working-holiday crowds keep choosing it. Pricing scales with trip length and destinations, so an unpredictable year can mean repeated quote-and-buy cycles. The partnership model is also worth knowing: World Nomads was created by a travel company and sells through travelers' sites, which is why it appears on so many blogs — and why checking the policy wording for your residence country matters more than any listicle's verdict.",
      },
      { type: "h2", text: "The questions that decide it for you" },
      {
        type: "list",
        items: [
          "Can you name your end date? No → subscription (SafetyWing). Yes, and it is one trip → per-trip (World Nomads).",
          "Will you do adventure sports that define the trip? Long list → World Nomads; casual hiking and city life → either.",
          "Do you need baggage and delay cover? Business-trip style cover → World Nomads; medical-first minimalism → SafetyWing.",
          "Are you already abroad without cover? Buy-while-traveling → SafetyWing is the natural door.",
          "Will you spend time in the US? Both have special US terms — read them before buying, not after the first claim.",
        ],
      },
      { type: "h2", text: "What to check before you buy either one" },
      {
        type: "p",
        text: "Insurance is a contract of exclusions, and two minutes with the policy wording beats a hundred reviews. Verify four things for your own situation: the deductible per claim and whether you pay first; how pre-existing conditions are treated (both products restrict them — definitions matter); whether your planned activities are on the covered list, including gear-specific clauses like altitude or depth limits; and which legal entity covers your residence country, because the product name is the same while terms can differ by region. Price quotes change with age, trip length and destination mix — always take the live quote on the official site as the only real number.",
      },
      { type: "h2", text: "How this fits the newcomer money sequence" },
      {
        type: "p",
        text: "Insurance is the third pillar of the first-month stack on this site: the banking layer (a multi-currency account that receives money), the health layer (a policy that keeps one hospital visit from becoming a debt story), and the credit layer (starting your history the right way, which insurance never builds). If you are assembling the stack in order, the health insurance guide walks the full first-policy decision, and the account comparison covers the first two doors. Whichever insurer you pick here, buy it in week one — the days you are uninsured are precisely the days new arrivals get sick.",
      },
      {
        type: "cta",
        partnerId: "safetywing",
        heading: "The subscription shape",
        text: "Nomad Insurance renews month to month, starts while you are abroad, and stops when you settle — medical-first cover for open-ended stays.",
        buttonLabel: "Get a SafetyWing quote",
      },
      {
        type: "cta",
        partnerId: "worldnomads",
        heading: "The per-trip shape",
        text: "Defined trips, a very long adventure-activity list, and the classic baggage-and-delay bundle — built for planned itineraries.",
        buttonLabel: "Get a World Nomads quote",
      },
      { type: "h2", text: "Mistakes people make with travel insurance" },
      {
        type: "list",
        items: [
          "Buying on price alone and reading the exclusions after a claim — the deductible and activity clauses are where expectations break.",
          "Assuming 'travel insurance' includes routine care — most products are emergency-first; routine and dental are limited or excluded.",
          "Letting a subscription lapse between renewals during a border move — coverage gaps are exactly where claims get denied.",
          "Skipping the US terms — care costs there dwarf every other destination, and both products handle US coverage specially.",
          "Covering a trip with a product meant for residents of another country — residence country determines which policy wording applies to you.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Is SafetyWing cheaper than World Nomads?",
            a: "It depends on the shape of the year, not just the price tag: SafetyWing's subscription is typically cheaper for long, open-ended stays, while World Nomads per-trip pricing is often cheaper for a couple of short, defined trips — and adventure activities push World Nomads' value up because they are included in its core list. Take live quotes for your real itinerary before deciding.",
          },
          {
            q: "Can I buy either one after I have already left home?",
            a: "SafetyWing's Nomad Insurance is explicitly designed to be purchased while already traveling, with a short waiting period for non-accident conditions. World Nomads generally requires buying before the trip starts, with rules that vary by residence country — check the eligibility wording for your nationality and residence.",
          },
          {
            q: "Do these policies cover adventure sports?",
            a: "World Nomads is known for one of the longest covered-activity lists in travel insurance (150+ activities, with tiered limits for higher-risk ones). SafetyWing covers a leaner, nomad-lifestyle-oriented list. If your trip is defined by a specific sport — diving, climbing, skiing — search that activity in the policy wording before buying either.",
          },
          {
            q: "Will insurance cover my pre-existing condition?",
            a: "Both products restrict pre-existing conditions, with specific definitions and limited exceptions (sometimes acute-onset clauses). This is one of the top claim-denial causes in travel insurance — read the pre-existing clause for your situation and, if it is complex, ask the insurer's support directly before purchase and keep the answer in writing.",
          },
          {
            q: "Which one should a newcomer settling in one country pick?",
            a: "If your first year is one long stay with an unknown end date — a job search, paperwork queue, or probation period abroad — the subscription shape (SafetyWing) usually fits better than quoting per-trip policies repeatedly. If your year is a sequence of defined trips, per-trip pricing usually wins. The structure question comes before the price question.",
          },
        ],
      },
      {
        type: "p",
        text: "The SafetyWing-versus-World-Nomads question is really a life-shape question: an open-ended month-to-month abroad, or a circuit of defined trips. Match the insurance model to that shape, read the exclusions for your own country's wording, and buy in week one — then the policy disappears from your mental load, which is exactly what good insurance should do.",
      },
    ],
  },
  {
    slug: "send-money-to-india",
    keyStats: [
      { value: "$150.7B", label: "sent home to India in 2025" },
      { value: "14.99%", label: "bank cost on a $200 transfer" },
      { value: "4.59%", label: "digital channel cost on $200" },
    ],
    title: "Send Money to India (2027): Cheapest Ways, Bank Deposit Rules and NRI Accounts",
    metaDescription:
      "How to send money to India cheaply in 2027: why the corridor is bank-deposit only, how INR conversion and NRE/NRO accounts work, and the costs to expect per channel.",
    targetKeyword: "send money to india",
    secondaryKeywords: [
      "best way to send money to india from usa",
      "send money to india from uk",
      "wise india transfer inr",
      "remitly india bank deposit",
      "nre vs nro account remittance",
    ],
    category: "Remittance corridor",
    readMinutes: 8,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "India receives more remittances than any other country on Earth — an estimated $150.7 billion in 2025, mostly from the United States, the Gulf states and the United Kingdom, according to the World Bank figures charted on our Data & Statistics hub. But India is also structurally different from almost every other corridor: there is no meaningful cash-pickup network for international senders, and money must arrive in rupees. Those two facts decide everything — the providers worth using, the details you need from the recipient, and the rules your family should know about their own account.",
      },
      {
        type: "image",
        src: "/images/guides/send-money-to-india.png",
        alt: "An Indian family in a Mumbai living room looking at a money transfer confirmation on a smartphone",
        caption: "The India corridor has one door: a rupee deposit into a bank account — choosing the right provider is about total cost.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "For India, use a digital provider that deposits rupees straight into the recipient's bank account — the two names most senders compare are Wise and Remitly — and always compare the recipient-gets number on your exact amount before committing. Avoid your bank's SWIFT wire as a default: the World Bank's pricing study (Issue 54, September 2025) put traditional banks at 14.99% on a $200 transfer, the most expensive channel it tracks. And do not look for cash pickup in India: the corridor simply does not work that way, which is why the receiving details matter more here than anywhere else.",
      },
      { type: "h2", text: "How the money actually arrives" },
      {
        type: "list",
        items: [
          "Digital providers (Wise, Remitly and similar) convert your dollars, pounds or dirhams to INR and deposit into the recipient's account through India's domestic rails — often landing the same day or within two business days.",
          "Bank SWIFT wires reach the same account but pass through correspondent banks, adding days and stacked fees before the rupee conversion.",
          "Domestic rails (NEFT, IMPS, UPI) move money inside India once it has landed — a UPI ID alone is not something international senders can push money to directly.",
          "Recipient accounts: most families receive into a regular savings account; NRI-specific account types exist (see below) and change how the money is treated.",
        ],
      },
      {
        type: "table",
        head: ["Route", "How it lands", "Typical speed", "Best for"],
        rows: [
          ["Digital provider (Wise, Remitly)", "INR bank deposit via domestic rails", "Same day to ~2 business days", "The default for most senders"],
          ["Bank SWIFT wire", "INR bank deposit via correspondent chain", "1–5 business days", "Only when paperwork demands the bank"],
          ["Informal channels (hawala-style)", "Off-book handover", "Varies", "We do not list them: no legal protection, no receipt, legal risk on both sides"],
        ],
      },
      { type: "h2", text: "What it costs — and how to compare honestly" },
      {
        type: "p",
        text: "The global average cost of a $200 transfer was 6.36% in Q3 2025 (World Bank, Remittance Prices Worldwide), with digital channels at 4.59% and banks at 14.99%. India sits among the cheaper major corridors because competition between digital providers is intense — but the spread between two providers on the same day can still be several percent, which is real money on a monthly habit. The only comparison that never lies: enter your exact amount into two providers and compare what the recipient receives in rupees. The finder below tells you exactly which details to collect from the Indian account first.",
      },
      { type: "receive-finder", country: "india" },
      { type: "h2", text: "The rules and quirks that surprise senders" },
      {
        type: "list",
        items: [
          "Rupees only: under India's FEMA rules, inward remittances convert to INR at the official rate — a normal savings account cannot hold your dollars.",
          "FCNR(B) deposits are the exception: some banks let non-resident Indians hold foreign-currency term deposits — a conversation for the recipient to have with their bank, not a sender-side option.",
          "NRE vs NRO: an NRE account holds money earned abroad (freely repatriable), while an NRO account holds India-based income (rent, dividends) with its own limits — if your family is unsure which they hold, the transfer still works, but the account type matters for taxation and moving money back out.",
          "Documentation: large credits can trigger source-of-funds questions at the Indian bank — a proper receipt from a licensed provider solves this in one message; an informal channel creates it forever.",
        ],
      },
      { type: "h2", text: "Mistakes people make on this corridor" },
      {
        type: "list",
        items: [
          "Sending through the bank out of habit — the SWIFT margin is the single most expensive default in the corridor.",
          "Collecting only the account number and not the IFSC code — the deposit stalls until the branch code is supplied.",
          "Chasing 'zero fee' offers without checking the rupee rate — the margin moved, not disappeared.",
          "Sending many small transfers instead of batching — fixed fees hurt proportionally more at $50 than at $500.",
          "Trusting a hand-carry informal handover — no receipt, no protection, and a documentation problem your family inherits.",
        ],
      },
      {
        type: "cta",
        partnerId: "wise",
        heading: "Bank-to-bank rupee deposits at the mid-market rate",
        text: "Wise converts at the real exchange rate with the fee shown upfront and deposits INR into the recipient's account — the reference point on this corridor.",
        buttonLabel: "Send to India with Wise",
      },
      {
        type: "cta",
        partnerId: "remitly",
        heading: "The remittance specialist's India lane",
        text: "Remitly deposits into Indian bank accounts with economy and express tiers — quote both against your Wise quote before you send.",
        buttonLabel: "Check Remitly for India",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Can I send US dollars to an Indian bank account?",
            a: "No — a normal Indian savings account receives rupees: your dollars convert at the official rate on arrival. The exceptions are NRI-specific products like FCNR(B) foreign-currency deposits, which the recipient must arrange with their own bank first.",
          },
          {
            q: "Can I send money directly to a UPI ID from abroad?",
            a: "A UPI ID works inside India's domestic rails; international senders generally cannot push to it directly. Digital providers deposit into the bank account, and the family can move money onward via UPI once it has landed.",
          },
          {
            q: "How long does a transfer to India take?",
            a: "Digital providers often land funds the same day or within two business days; bank SWIFT wires typically take longer because correspondent banks sit between the two sides. Same-amount, same-day quotes from two providers are the only honest comparison.",
          },
          {
            q: "Is there a limit on how much I can send to family in India?",
            a: "There is no fixed cap on inward remittances for family maintenance, but large credits attract documentation requests at the receiving bank — keep the provider's receipt and be ready to describe the purpose. Rules and thresholds change, so confirm with the bank for unusually large amounts.",
          },
          {
            q: "Is the money my family receives taxable in India?",
            a: "Money sent to close relatives as family maintenance is generally treated as a remittance, not the recipient's income — but tax treatment depends on the account type (NRE/NRO), the purpose and the amounts involved. For large or regular flows, a one-time consultation with a tax professional in India is worth more than any forum thread.",
          },
        ],
      },
      {
        type: "p",
        text: "The India corridor rewards one habit above all others: compare the rupee number, not the marketing. Two quotes on your exact amount, the IFSC code collected once, and the bank wire demoted to the paperwork-only door — that is the whole playbook, and it saves money every single month.",
      },
    ],
  },
  {
    slug: "send-money-to-mexico",
    keyStats: [
      { value: "$65.1B", label: "sent home to Mexico in 2025" },
      { value: "14.99%", label: "bank wire cost on $200" },
      { value: "18 digits", label: "in every Mexican CLABE" },
    ],
    title: "Send Money to Mexico (2027): SPEI, CLABE, Card Deposits and Cash Pickup Compared",
    metaDescription:
      "The cheapest ways to send money to Mexico in 2027: how SPEI and 18-digit CLABE deposits work, direct-to-debit-card options, cash pickup networks and what a $200 transfer really costs.",
    targetKeyword: "send money to mexico",
    secondaryKeywords: [
      "send money to mexico from usa",
      "best way to send money to mexico 2027",
      "spei transfer clabe remittance",
      "remitly mexico cash pickup",
      "cheapest us to mexico money transfer",
    ],
    category: "Remittance corridor",
    readMinutes: 8,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Mexico received an estimated $65.1 billion in remittances in 2025 — second only to India worldwide — and the United States to Mexico is the largest single-country corridor on the planet, per the World Bank figures on our Data & Statistics hub. It is also the corridor with the most delivery options: instant bank transfers through SPEI, deposits straight onto a debit card, and one of the densest cash-pickup networks anywhere. More doors means more ways to overpay — and one comparison habit that fixes all of them.",
      },
      {
        type: "image",
        src: "/images/guides/send-money-to-mexico.png",
        alt: "A Mexican mother collecting cash at a small neighborhood money transfer counter in Guadalajara",
        caption: "Bank deposit, card deposit or cash pickup — the same dollars can arrive three different ways at three different prices.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "For a bank account in Mexico, remittance specialists (Remitly, WorldRemit) and multi-currency providers like Wise all compete hard — quote two and compare the peso number. For recipients who prefer cash or use a debit card without full banking, the specialists' cash-pickup and card-deposit options are exactly what they are built for, often in minutes. What you should almost never do on US→Mexico is default to a traditional bank wire: the World Bank's Q3 2025 pricing data put banks at 14.99% on a $200 transfer — the worst channel in the study.",
      },
      { type: "h2", text: "How the money arrives: three doors" },
      {
        type: "list",
        items: [
          "Bank deposit via SPEI: Mexico's instant payment system moves pesos 24/7 between banks — your provider converts USD to MXN and pushes it to the recipient's CLABE, the 18-digit account key every Mexican bank account has.",
          "Direct-to-card deposit: several providers can push money straight onto a Mexican Visa/Mastercard debit card — useful when the recipient banks lightly; the card must accept incoming deposits, which the recipient can confirm in their app.",
          "Cash pickup: agent networks inside pharmacies, supermarkets and dedicated transfer shops hand over pesos in minutes — the default for recipients who live cash-first, with an identification document and the transfer reference.",
        ],
      },
      {
        type: "table",
        head: ["Door", "Speed", "Best for", "Watch out"],
        rows: [
          ["SPEI bank deposit (CLABE)", "Often minutes to hours, 24/7", "Recipients with a Mexican bank account", "Wrong CLABE digit = return and re-fee"],
          ["Debit-card deposit", "Often minutes", "Card-first recipients, thin banking", "Card must accept deposits; check limits"],
          ["Cash pickup", "Minutes at the counter", "Cash-first recipients, no bank needed", "Fees are usually the highest of the three"],
          ["Bank wire from your bank", "1–3 business days", "Only when paperwork demands it", "Wire fee + FX margin — worst total cost"],
        ],
      },
      { type: "h2", text: "What it costs" },
      {
        type: "p",
        text: "US→Mexico is the most competitive remittance corridor on Earth, which drapes prices down: digital providers sit far below the 6.36% global average the World Bank measured in Q3 2025, and promotional first transfers can be close to free. The trap is the daily rate: two providers quoting the same peso figure can differ by a visible margin, and cash pickup typically costs more than bank deposit for the same money. Get the recipient's CLABE once (the finder below shows you exactly what to ask for), then let the recipient-gets number decide every month.",
      },
      { type: "receive-finder", country: "mexico" },
      { type: "h2", text: "Rules and quirks worth knowing" },
      {
        type: "list",
        items: [
          "Pesos on arrival: like India, Mexican accounts receive local currency — your dollars convert at the provider's rate before the SPEI push.",
          "SPEI runs 24/7, but your sending side may not: US bank cutoffs and weekends can delay the start of the journey, not the Mexican leg.",
          "Name matching matters: for cash pickup, the recipient's ID must match the sender's registered name — one typo at registration costs a second trip.",
          "Large or business-shaped flows change the paperwork: regular high-value transfers can invite questions at the receiving bank — keep provider receipts.",
        ],
      },
      { type: "h2", text: "Mistakes people make on this corridor" },
      {
        type: "list",
        items: [
          "Paying for cash pickup while the recipient actually has a bank account — bank deposit is usually cheaper for the same dollars.",
          "Reading the fee and ignoring the peso rate — the margin lives between the two numbers.",
          "Sending to a CLABE typed from a screenshot without confirmation — one wrong digit sends the money back into a re-fee loop.",
          "Letting the family collect at an agent far from home because it is the sender's brand — pickup location is the recipient's choice at booking time.",
          "Using a bank wire for rent-sized amounts out of 'safety' instinct — licensed digital providers are the regulated, receipted way.",
        ],
      },
      {
        type: "cta",
        partnerId: "remitly",
        heading: "Cash pickup, card deposit and bank deposit in one app",
        text: "Remitly is built for this corridor: economy and express tiers, pickup networks and card deposits — quote it against your bank's wire once and the decision makes itself.",
        buttonLabel: "Check Remitly for Mexico",
      },
      {
        type: "cta",
        partnerId: "worldremit",
        heading: "The other strong Mexico lane",
        text: "WorldRemit's mobile-first app covers bank deposits and pickup across Mexico — the second quote that keeps the first one honest.",
        buttonLabel: "Check WorldRemit for Mexico",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is a CLABE and where does my family find it?",
            a: "The CLABE is the 18-digit key that identifies a Mexican bank account for SPEI transfers — it appears in the recipient's banking app next to the account, usually labelled 'CLABE interbancaria'. It is the single detail you need for a bank deposit.",
          },
          {
            q: "Can I send dollars and let them keep dollars?",
            a: "Generally no — standard Mexican accounts receive pesos converted at the provider's rate. A few banks offer dollar accounts for specific cases, but the remittance rails you will actually use deliver MXN.",
          },
          {
            q: "How fast does money reach Mexico?",
            a: "SPEI deposits often land within minutes to hours once the provider has processed your side, and cash pickup is usually ready in minutes; the sending-side cutoffs (US evenings, weekends) are the common delay. The provider's own estimate at checkout is the accurate number for your route.",
          },
          {
            q: "Is cash pickup more expensive than bank deposit?",
            a: "Typically yes — maintaining agent counters costs more than pushing through SPEI, and the pricing reflects it. If your recipient has any bank account or card, compare the deposit quote before defaulting to pickup.",
          },
          {
            q: "Which is cheaper, Remitly or WorldRemit, for Mexico?",
            a: "It moves with the day, the amount and the delivery option — there is no permanent winner. Run your exact amount through both once a month and compare the peso figure the recipient receives; the five minutes is worth real money over a year.",
          },
        ],
      },
      {
        type: "p",
        text: "Mexico gives senders more doors than any other corridor — the winning habit is simply to walk through the cheapest one each month: collect the CLABE once, compare two providers on the same amount, and let cash pickup be a choice rather than a default.",
      },
    ],
  },
  {
    slug: "send-money-to-philippines",
    keyStats: [
      { value: "$41.6B", label: "sent home in 2025" },
      { value: "14.99%", label: "bank wire channel average" },
      { value: "4.59%", label: "digital channel average" },
    ],
    title: "Send Money to the Philippines (2027): GCash, Maya, Cash Pickup and Bank Deposit",
    metaDescription:
      "How to send money to the Philippines cheaply in 2027: GCash and Maya wallet deposits, pickup networks like Palawan and Cebuana, bank options and the real cost of a $200 transfer.",
    targetKeyword: "send money to philippines",
    secondaryKeywords: [
      "send money to philippines from usa",
      "gcash remittance from abroad",
      "remitly philippines gcash",
      "worldremit philippines cash pickup",
      "cheapest way to send money to philippines 2027",
    ],
    category: "Remittance corridor",
    readMinutes: 8,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "The Philippines received an estimated $41.6 billion in remittances in 2025 — money sent home by overseas Filipino workers from the United States, the Gulf, Singapore and Japan — and it is the corridor where mobile wallets genuinely matter. Unlike India's bank-only shape, a transfer to the Philippines can land as a GCash or Maya wallet balance in minutes, as pesos at a pickup counter, or as a bank deposit. Each door has a different price, and the difference compounds on an OFW's monthly schedule.",
      },
      {
        type: "image",
        src: "/images/guides/send-money-to-philippines.png",
        alt: "A young Filipina woman showing a mobile wallet transfer on her smartphone to her mother outside a neighborhood store in Manila",
        caption: "Wallet-first corridor: for many families the money never touches a bank — it lands straight in GCash or Maya.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "For wallet-first families, use a provider that deposits straight into GCash or Maya — Remitly and WorldRemit both serve the corridor and often deliver in minutes — and compare their peso numbers on your amount. For banked recipients, bank deposit through the same apps is usually the cheaper door than cash pickup. Traditional bank wires from the US are the expensive default: the World Bank's Q3 2025 study put banks at 14.99% on a $200 transfer versus 4.59% for digital channels. And always collect the receiving detail exactly — a wallet number and a bank account are different doors.",
      },
      { type: "h2", text: "How the money arrives: four doors" },
      {
        type: "list",
        items: [
          "Mobile wallets (GCash, Maya): the provider converts to pesos and credits the wallet's mobile number — often minutes, spendable immediately or withdrawable at partner outlets and ATMs.",
          "Cash pickup: the Philippines has one of the world's densest counter networks — Palawan Pawnshop, Cebuana Lhuillier and M Lhuillier are household names — with collection against an ID and reference number.",
          "Bank deposit: pesos pushed to a bank account (BDO, BPI and the rest) via the provider — the workhorse door for salaried recipients.",
          "Bank wire from your own bank: arrives eventually, costs visibly more — reserve it for when paperwork demands a specific bank.",
        ],
      },
      {
        type: "table",
        head: ["Door", "Speed", "Best for", "Watch out"],
        rows: [
          ["GCash / Maya deposit", "Often minutes", "Wallet-first families", "Wallet limits depend on verification level"],
          ["Cash pickup (Palawan, Cebuana, M Lhuillier)", "Minutes at the counter", "Cash-first recipients", "Usually the priciest door; ID must match"],
          ["Bank deposit", "Minutes to a day", "Banked recipients", "Account number + exact name required"],
          ["Your bank's wire", "1–5 business days", "Paperwork cases only", "Fee + margin — worst total cost (14.99% channel avg)"],
        ],
      },
      { type: "h2", text: "What it costs" },
      {
        type: "p",
        text: "The corridor is fiercely competitive, so digital providers sit below the 6.36% global average the World Bank measured in Q3 2025 — and promos for first-time senders are common enough to plan around. The variables that move the price are the door (wallet and bank deposit usually beat pickup), the speed tier (economy versus express) and the exchange-rate margin, which is the number the marketing does not put on the banner. Quote two providers on your exact amount, compare pesos received, and keep the cheaper one until it stops being cheaper.",
      },
      { type: "receive-finder", country: "philippines" },
      { type: "h2", text: "Rules and quirks worth knowing" },
      {
        type: "list",
        items: [
          "Wallet verification limits: GCash and Maya tie holding and withdrawal capacity to the wallet's verification level — a family receiving large monthly support should upgrade their wallet KYC or split the money into a bank account.",
          "Exact name matching: pickup counters match the ID to the transfer's registered name — send with the full legal name as it appears on the ID, every time.",
          "Pesos, not dollars: wallets and peso accounts receive converted pesos; the provider's rate is part of the price even when the fee banner says zero.",
          "Typhoon and holiday rhythms: counter networks and banking hours compress around storms and holidays — schedule recurring support a few days early in those months.",
        ],
      },
      { type: "h2", text: "Mistakes people make on this corridor" },
      {
        type: "list",
        items: [
          "Sending to a wallet number without confirming the wallet is GCash versus Maya — they are different networks and a misdirected deposit costs a support ticket.",
          "Using cash pickup for a family that actually has a wallet — the wallet door is usually cheaper and faster.",
          "Ignoring wallet verification limits until the family cannot withdraw a large month's support.",
          "Chasing a 'zero fee' banner while the peso rate quietly widens — compare pesos received, always.",
          "Sending through a bank wire because it feels safer — licensed providers are regulated and receipted; the wire is just slower and dearer.",
        ],
      },
      {
        type: "cta",
        partnerId: "remitly",
        heading: "GCash, Maya and pickup in one app",
        text: "Remitly delivers to wallets, banks and the big pickup networks across the Philippines — economy and express tiers on the same screen.",
        buttonLabel: "Check Remitly for the Philippines",
      },
      {
        type: "cta",
        partnerId: "worldremit",
        heading: "The second quote that keeps the first honest",
        text: "WorldRemit covers wallet deposits, bank accounts and pickup counters across the country — run your amount through both and compare pesos.",
        buttonLabel: "Check WorldRemit for the Philippines",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Can I send money directly to a GCash account from abroad?",
            a: "Yes — providers like Remitly and WorldRemit let you credit a GCash (or Maya) wallet directly using the recipient's registered mobile number, often within minutes. Confirm the wallet brand with the family before you send; they are separate networks.",
          },
          {
            q: "What does my family need to collect cash?",
            a: "A government-issued ID matching the name on the transfer and the reference number the provider issues at booking. Pickup location is chosen at send time — pick the counter nearest them, not the brand you recognize.",
          },
          {
            q: "How much does a $200 transfer to the Philippines cost?",
            a: "It moves with the provider, door and day: digital channels averaged 4.59% globally in Q3 2025 (World Bank) and this corridor often beats that, while cash pickup and bank wires cost more. Two same-amount quotes give you the real number for your route.",
          },
          {
            q: "Is GCash safe for receiving remittances?",
            a: "GCash and Maya are licensed, regulated Philippine e-wallets used by tens of millions of people — the safety question is operational, not institutional: verify the mobile number with the family, keep the app's SIM on their phone, and treat wallet verification limits as part of the plan for larger amounts.",
          },
          {
            q: "Wallet or bank deposit — which should my family choose?",
            a: "Wallet for speed and daily spending, bank for saving and larger amounts; many families use both, with the wallet as the everyday layer. The cost difference between doors is usually small next to the rate margin — compare pesos received first, door second.",
          },
        ],
      },
      {
        type: "p",
        text: "The Philippines rewards precision over brand loyalty: the right wallet number, the right legal name, two quotes a month — and the same support money arrives minutes faster and percent cheaper, every single time.",
      },
    ],
  },
  {
    slug: "send-money-to-egypt",
    keyStats: [
      { value: "$41.5B", label: "sent home in 2025" },
      { value: "2024", label: "pound rate unification" },
      { value: "14.99%", label: "bank cost on $200" },
    ],
    title: "Send Money to Egypt (2027): Official Rates, InstaPay and the Cheapest EGP Routes",
    metaDescription:
      "How to send money to Egypt in 2027: why the exchange-rate rule dominates this corridor, how InstaPay and bank deposits work, and why informal channels cost more than they save.",
    targetKeyword: "send money to egypt",
    secondaryKeywords: [
      "send money to egypt from usa",
      "best way to send money to egypt 2027",
      "egypt remittance instapay",
      "send pounds to egypt bank deposit",
      "egyptian pound official rate remittance",
    ],
    category: "Remittance corridor",
    readMinutes: 8,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Egypt received an estimated $41.5 billion in remittances in 2025 — fifth-highest in the world, sent mainly from Saudi Arabia, the UAE, Kuwait, Europe and the United States, per the World Bank figures on our Data & Statistics hub. But Egypt is the corridor where the exchange rate itself is the main character: after years of a wide gap between the official and market pound, the Central Bank of Egypt unified the rate in March 2024 — and that single event reshaped which sending routes make sense. Understanding that rule matters more here than any single provider's fee table.",
      },
      {
        type: "image",
        src: "/images/guides/send-money-to-egypt.png",
        alt: "An Egyptian father receiving a money transfer on his smartphone inside a modern bank branch in Cairo",
        caption: "The rate rule decided the corridor: with the pound unified in March 2024, official channels became the sensible default again.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Send through formal, licensed channels — remittance apps that deposit Egyptian pounds into a bank account, or licensed banks and exchange companies — and compare the EGP figure your family actually receives. The historical reason is the rate gap: when the official pound sat far above the street rate, informal handovers looked tempting; since the March 2024 unification, the arithmetic that favored them mostly collapsed, while the risks did not — no receipt, no protection, and documentation problems at the receiving bank. Formal channels also occasionally carry official incentives: the central bank has at times paid a cash bonus on remittances routed through banks, so check what is currently on offer before you send.",
      },
      { type: "h2", text: "How the money arrives" },
      {
        type: "list",
        items: [
          "Bank deposit in EGP: the provider or bank converts your dollars, euros or dirhams at the official rate and credits the family's account — the workhorse door for this corridor.",
          "InstaPay onward: Egypt's instant payment app moves money between Egyptian accounts in seconds once your transfer has landed — it is the domestic rail, not an international receiving route.",
          "Cash options: licensed exchange companies and bank counters pay out pounds against a reference and ID — useful for cash-first families in a corridor where bank coverage varies by governorate.",
          "Your own bank's SWIFT wire: the expensive default again — the World Bank's Q3 2025 study put traditional banks at 14.99% on a $200 transfer, the worst channel tracked.",
        ],
      },
      {
        type: "table",
        head: ["Door", "Speed", "Best for", "Watch out"],
        rows: [
          ["Remittance app → bank deposit (EGP)", "Hours to ~2 business days", "The default for most families", "Compare the EGP number, not the fee"],
          ["Cash via licensed exchange or bank counter", "Same day at the counter", "Cash-first recipients", "Bring the reference and an ID that matches"],
          ["Your bank's SWIFT wire", "1–5 business days", "Paperwork cases only", "Fee + margin — worst total cost"],
          ["Informal handover", "Varies", "We do not list it", "No receipt, no protection, legal risk on both sides"],
        ],
      },
      { type: "h2", text: "What it costs — and the rate rule that dominates" },
      {
        type: "p",
        text: "Channel fees on this corridor follow the global pattern the World Bank measured in Q3 2025: digital channels around 4.59% on average, banks near 14.99%, cash-heavy options in between. What makes Egypt different is that the pound-to-dollar rate itself is volatile — a transfer sent at the wrong moment can 'cost' several percent more in conversion than any fee you were shown. Two habits manage that: quote two providers on the same day (their EGP numbers differ), and for large one-off amounts, watch the rate for a few days before committing. The finder below lists the exact details to collect from the Egyptian account first.",
      },
      { type: "receive-finder", country: "egypt" },
      { type: "h2", text: "Rules and quirks worth knowing" },
      {
        type: "list",
        items: [
          "Official rate, by design: banks and licensed providers convert at the official rate — that is the whole point of the formal system, and since March 2024 it tracks the market far more closely than it used to.",
          "Incentives come and go: the central bank has run programs paying a bonus on remittances sent through banks; the current offer changes, so ask the receiving bank what applies this month.",
          "Documentation is normal: Egyptian banks may ask about the purpose and source of larger credits — a provider's receipt answers it instantly.",
          "Pound volatility is real: families who budget in dollars sometimes ask senders to batch large amounts when the rate is favorable — a decision worth making explicitly, not by accident.",
        ],
      },
      { type: "h2", text: "Mistakes people make on this corridor" },
      {
        type: "list",
        items: [
          "Comparing only fees and ignoring the EGP rate — on a volatile currency, the rate is the bigger half of the price.",
          "Treating an informal handover as harmless — no receipt, no legal protection, and a source-of-funds story your family tells alone.",
          "Sending a large one-off the same hour the rate spiked — for big amounts, a few days of patience is worth more than any promo.",
          "Forgetting the reference number at the counter — cash collection stalls without it.",
          "Assuming InstaPay receives international money — it moves pounds inside Egypt after your transfer has landed.",
        ],
      },
      {
        type: "cta",
        partnerId: "remitly",
        heading: "The specialist's Egypt lane",
        text: "Remitly serves the Egypt corridor with bank deposits and cash options — quote its EGP number against your bank's wire once and you will see the gap.",
        buttonLabel: "Check Remitly for Egypt",
      },
      {
        type: "cta",
        partnerId: "worldremit",
        heading: "The second quote that keeps the first honest",
        text: "WorldRemit covers Egyptian bank deposits and pickup options — two same-amount quotes are the only comparison that never lies.",
        buttonLabel: "Check WorldRemit for Egypt",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Why did the exchange rate matter so much for Egypt?",
            a: "For years Egypt ran an official pound rate far above the market rate, which made informal channels look cheaper and starved the formal system. The Central Bank of Egypt unified the rate in March 2024, closing most of that gap — formal channels became the arithmetically sensible default, not just the legal one.",
          },
          {
            q: "Can I send dollars and have them stay dollars in Egypt?",
            a: "Standard Egyptian accounts receive pounds converted at the official rate. Foreign-currency accounts exist at Egyptian banks for specific cases — the recipient would need to arrange one with their bank; the remittance apps you will use deliver EGP.",
          },
          {
            q: "How much does a $200 transfer to Egypt cost?",
            a: "Digital channels averaged 4.59% globally in Q3 2025 (World Bank), and corridor pricing varies by provider and door — but on a volatile currency, the conversion rate moves the total more than the fee. Compare the EGP your family receives on the same day from two providers.",
          },
          {
            q: "What does my family need to collect cash in Egypt?",
            a: "The transfer reference number and an ID matching the registered name, at the licensed bank branch or exchange outlet chosen when you booked. Keep the provider's receipt — it doubles as the documentation banks ask for on larger credits.",
          },
          {
            q: "Is there a good time to send money to Egypt?",
            a: "For routine monthly support, consistency beats timing. For large one-off amounts, watching the pound for a few days and batching when the rate is favorable is a legitimate, honest strategy — the volatility is real, and pretending otherwise helps nobody.",
          },
        ],
      },
      {
        type: "p",
        text: "Egypt's corridor lesson is older than any app: send through the formal system, compare pounds received, and respect the rate. Since the 2024 unification, the legal route and the cheap route finally point the same direction — all that is left is the comparison habit.",
      },
    ],
  },
  {
    slug: "send-money-to-pakistan",
    keyStats: [
      { value: "$40.5B", label: "sent home in 2025" },
      { value: "4.59%", label: "digital channel average" },
      { value: "14.99%", label: "bank channel average" },
    ],
    title: "Send Money to Pakistan (2027): Raast, Roshan Digital Accounts and Cash Pickup",
    metaDescription:
      "The cheapest ways to send money to Pakistan in 2027: formal SBP channels, the Raast instant system, cash pickup networks and the Roshan Digital Account that changes the game for diaspora families.",
    targetKeyword: "send money to pakistan",
    secondaryKeywords: [
      "send money to pakistan from uk",
      "best way to send money to pakistan 2027",
      "roshan digital account remittance",
      "worldremit pakistan cash pickup",
      "remitly pakistan bank transfer",
    ],
    category: "Remittance corridor",
    readMinutes: 8,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Pakistan received an estimated $40.5 billion in remittances in 2025 — sent overwhelmingly from Saudi Arabia, the UAE, the United Kingdom and the United States — and it is the corridor where the state has pushed hardest to formalize the flow, per the World Bank figures on our Data & Statistics hub. Two Pakistan-specific products matter to every sender: the Raast instant payment system, and the Roshan Digital Account that lets overseas Pakistanis bank and invest from abroad. Both change the default answer for this corridor.",
      },
      {
        type: "image",
        src: "/images/guides/send-money-to-pakistan.png",
        alt: "A Pakistani family at the counter of a small exchange shop in Lahore collecting a money transfer",
        caption: "A corridor built on formal channels: licensed banks and exchange companies, with instant rails waiting on the receiving side.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Send through State Bank–regulated channels only — remittance apps and licensed banks or exchange companies that deliver rupees to a bank account or cash over a counter — and compare the PKR number your family receives. Pakistan's regulators have spent years steering flows into formal channels, which means the formal options are now genuinely good: app-based bank deposits often land within a day, pickup counters are dense in major cities, and once the money is in a Pakistani account, Raast moves it onward instantly and free between individuals. Informal handovers are the one door to never use: no receipt, no protection, and they are precisely what the formalization drive exists to replace.",
      },
      { type: "h2", text: "How the money arrives" },
      {
        type: "list",
        items: [
          "Bank deposit in PKR: the provider or bank converts and credits the family's account — often within a day through the licensed apps; large banks are all reachable this way.",
          "Cash pickup: exchange-company counters and bank branches across the country pay rupees against a reference and ID — the workhorse for cash-first families.",
          "Raast onward: Pakistan's instant payment system moves money between Pakistani accounts immediately at no cost for individuals — the receiving family's own tool for splitting or forwarding what you sent.",
          "Roshan Digital Account (RDA): an SBP product that lets overseas Pakistanis open a Pakistani account from abroad — including foreign-currency options — and invest; for senders who are themselves Pakistani nationals abroad, this is the structural answer, not just a remittance door.",
        ],
      },
      {
        type: "table",
        head: ["Door", "Speed", "Best for", "Watch out"],
        rows: [
          ["Remittance app → bank deposit (PKR)", "Often within a day", "The default for banked families", "Collect the IBAN (starts PK) once"],
          ["Cash pickup at licensed counters", "Same day, often minutes", "Cash-first recipients", "Reference number + matching ID"],
          ["Raast (onward, inside Pakistan)", "Instant, free for individuals", "Splitting funds between family", "Domestic rail — not an international receiving route"],
          ["Your bank's SWIFT wire", "1–5 business days", "Paperwork cases only", "Fee + margin — worst total cost"],
        ],
      },
      { type: "h2", text: "What it costs" },
      {
        type: "p",
        text: "Pricing follows the global pattern the World Bank measured in Q3 2025 — digital channels near 4.59% on a $200 transfer, banks near 14.99%, pickup options between — with competition between apps keeping the digital end sharp. The comparison habit is the same as everywhere: two providers, your exact amount, the rupee figure received. One Pakistan-specific note: exchange-rate movement on the rupee adds or subtracts a percent on larger amounts, so for one-off big sends, checking the rate for a few days is worth more than any fee discount.",
      },
      { type: "receive-finder", country: "pakistan" },
      { type: "h2", text: "Rules and quirks worth knowing" },
      {
        type: "list",
        items: [
          "Formal channels only: remittances into Pakistan run through SBP-regulated banks and exchange companies — receipts from those channels are also what families show banks when larger credits raise questions.",
          "Roshan Digital Account details: opened fully online from abroad against overseas residency proof, it can hold PKR — and in some variants foreign currency — with investment options attached; rules and eligibility evolve, so the SBP page and the bank's RDA desk are the sources to check.",
          "IBAN is standard: Pakistani accounts identify with an IBAN starting PK (24 characters) — collect it once, correctly, and bank deposits stop being a recurring risk.",
          "Documentation on big credits is normal: purpose and source questions at the receiving bank are answered by the provider's receipt, not by a story.",
        ],
      },
      { type: "h2", text: "Mistakes people make on this corridor" },
      {
        type: "list",
        items: [
          "Using an informal handover because 'everyone does it' — the formal system is now faster, cheaper and receipted; the informal one is just risk.",
          "Sending to an account number without the IBAN — the PK-format IBAN is what the deposit rails actually want.",
          "Paying pickup fees for a family that has a bank account — deposit is usually cheaper for the same rupees.",
          "Ignoring the rupee rate on large transfers — the rate moves the total more than the fee on a volatile currency.",
          "Assuming Raast receives international money — it is the domestic onward rail; your provider lands the money first.",
        ],
      },
      {
        type: "cta",
        partnerId: "worldremit",
        heading: "Bank deposit and pickup across Pakistan",
        text: "WorldRemit serves Pakistani bank deposits and cash pickup with a mobile-first app — the first quote on your exact amount.",
        buttonLabel: "Check WorldRemit for Pakistan",
      },
      {
        type: "cta",
        partnerId: "remitly",
        heading: "The second quote that keeps the first honest",
        text: "Remitly's Pakistan lane covers bank deposits with economy and express tiers — run the same amount through both apps and compare rupees.",
        buttonLabel: "Check Remitly for Pakistan",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "What is the Roshan Digital Account and does my family need one?",
            a: "The RDA is for overseas Pakistanis themselves — a Pakistani account opened online from abroad, with foreign-currency options in some variants and investment access attached. Your family in Pakistan does not need one; you, as a Pakistani national abroad, might — it turns the receiving relationship around and makes long-term banking and investing in Pakistan possible without flying home.",
          },
          {
            q: "Can I send money directly through Raast from abroad?",
            a: "No — Raast is Pakistan's domestic instant rail. International money arrives through a regulated provider or bank first, and the family can then move it onward via Raast instantly and free.",
          },
          {
            q: "How much does a $200 transfer to Pakistan cost?",
            a: "Digital channels averaged 4.59% globally in Q3 2025 (World Bank), and competition keeps corridor pricing near that for app-based sends, while pickup and bank wires cost more. Two same-amount quotes on the same day are the only honest number.",
          },
          {
            q: "What does my family need to collect cash in Pakistan?",
            a: "The transfer reference and an ID matching the registered name, at the licensed bank branch or exchange counter chosen at booking. Name mismatches are the top fixable delay — register the recipient's full legal name exactly once, correctly.",
          },
          {
            q: "Is there a limit on remittances to Pakistan?",
            a: "There is no fixed cap on legitimate family remittances through formal channels, but larger credits attract standard documentation at the receiving bank — the provider's receipt plus a simple purpose statement handles it. Thresholds and rules evolve, so confirm with the bank for unusually large amounts.",
          },
        ],
      },
      {
        type: "p",
        text: "Pakistan's corridor is the proof that formalization can win on convenience, not just compliance: instant domestic rails, dense counters, and a diaspora account that banks from abroad. Collect the IBAN once, compare two apps a month, and let the formal system do what it was rebuilt to do.",
      },
    ],
  },
  {
    slug: "personal-loans-newcomer-us-uk",
    keyStats: [
      { value: "3", label: "realistic routes without local credit history" },
      { value: "0", label: "hard checks with a credit-builder loan" },
      { value: "18% APR", label: "federal ceiling on credit-union emergency loans" },
    ],
    title: "Personal Loans for Newcomers With No Credit History: What You Can Actually Get (US, UK & EU)",
    metaDescription:
      "Can you get a personal loan as a new arrival? Yes — through three routes: credit-builder loans, thin-file lenders and capped credit-union loans. What works in the US, UK and EU, and what each route costs.",
    targetKeyword: "personal loan no credit history",
    secondaryKeywords: [
      "personal loans for newcomers",
      "credit builder loan us",
      "loan without credit history uk",
      "loans for expats",
      "payday alternative loan credit union",
    ],
    category: "Borrowing",
    readMinutes: 10,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "You can borrow money as a brand-new arrival — but almost never through the front door. Mainstream personal-loan underwriting runs on two inputs a newcomer does not have: a local credit file and a local income history. The realistic paths are a credit-builder loan that needs no file at all, a thin-file lender that reads more than your score, or a capped emergency product that skips the score entirely. This guide walks each route in the US, UK and eurozone, then shows what the money actually costs so you can judge the trade before signing anything.",
      },
      {
        type: "image",
        src: "/images/guides/personal-loans-newcomer.png",
        alt: "A newcomer with a passport filling in a personal loan application on a smartphone, bank building in the background",
        caption: "No local credit file? The route exists — it just starts with products that never check one.",
      },
      { type: "h2", text: "Why \"just apply for a loan\" fails for newcomers" },
      {
        type: "p",
        text: "A personal loan is an unsecured bet: the lender gets no collateral, so the decision leans almost entirely on evidence that you repay borrowed money. Your home-country credit record does not transfer — Experian, Equifax, TransUnion, Experian UK and the EU's national registries each start you at zero. Add the other screens (US lenders often want a minimum length of US credit history plus debt-to-income headroom; UK lenders commonly want three years of address history) and the standard application is designed to refuse exactly the person you are right now. That refusal is not a judgment of you — it is a data gap, and every route below is a way around it.",
      },
      { type: "h2", text: "The credit-check map: what each check costs you" },
      {
        type: "table",
        head: ["Check type", "What happens", "Score impact", "Use it when"],
        rows: [
          ["No check", "Approval runs on identity and the product's own logic — your money is even locked until you've paid it", "None — and every payment builds the file", "You are starting from zero (credit-builder loans)"],
          ["Soft check", "The lender reads your file but no one else sees the search", "None, no matter how many you trigger", "Collecting real quotes before committing"],
          ["Hard check", "A visible search is recorded on your file; several in a short window reads as distress", "A few points, fading over months", "Only after comparing soft-pull quotes and expecting approval"],
        ],
      },
      {
        type: "tip",
        text: "The universal rule: soft-check first, hard-check last, and space hard applications 3–6 months apart. Half the score damage newcomers cause themselves comes from applying to five lenders in one weekend.",
      },
      { type: "h2", text: "United States: the three routes that actually work" },
      { type: "h3", text: "1. A credit-builder loan (no file, no debt risk)" },
      {
        type: "p",
        text: "A credit-builder loan inverts a normal loan: you make fixed monthly payments into a locked account, the lender reports every payment to all three bureaus, and you receive the money at the end — meaning the lender takes almost no risk and can skip the credit check entirely. Self's Credit Builder Account is the best-known version (plans from about $25 to $150 a month over 12–24 months, with plan fees instead of an APR). Six months of clean reporting materially changes what other lenders will offer you next.",
      },
      {
        type: "stats",
        items: [
          { value: "3", label: "US bureaus every payment is reported to" },
          { value: "12–24", label: "months on typical credit-builder plans" },
          { value: "$25–$150", label: "typical monthly plan range" },
        ],
      },
      { type: "h3", text: "2. A thin-file lender (the file you have is enough)" },
      {
        type: "p",
        text: "Some lenders price the file you actually have instead of refusing thin ones. Upstart's underwriting model weighs education and employment alongside the score, prequalifies with a soft pull and funds in 1–3 business days; Avant focuses on fair-credit profiles most mainstream banks turn away. Expect the middle and upper end of the APR band as a newcomer — the win is approval plus file-building, not a cheap rate. One fee to watch: administration or origination fees (often 1–10%) are deducted from the loan before payout, so borrow slightly more than the number you need.",
      },
      { type: "h3", text: "3. A credit-union Payday Alternative Loan (emergencies only)" },
      {
        type: "p",
        text: "Federal credit unions may offer Payday Alternative Loans — small amounts ($200–$2,000, or up to $2,500 under PAL II), 1–12 month terms, with a federally capped 18% APR ceiling. It requires membership, but it is the regulated answer to payday lenders whose annualized rates run past 300%. If an emergency hits in your first months, this is the product to search for — not the storefront on the corner.",
      },
      {
        type: "cta",
        partnerId: "self",
        heading: "Our pick for starting from zero",
        text: "Self reports every payment to Experian, Equifax and TransUnion, needs no hard credit pull, and returns your money when the plan ends.",
        buttonLabel: "Check Self credit-builder plans",
      },
      { type: "h2", text: "United Kingdom: the file-first system" },
      {
        type: "p",
        text: "UK high-street lenders lean on three years of address history as much as on scores, so the first-year strategy is the same shape: build, then borrow. Loqbox reports a monthly payment to all three UK credit reference agencies (Experian, Equifax, TransUnion) while your money actually grows in a savings account — the cleanest file-builder. Once your file has roughly 6–12 months of history and you have UK payslips, lenders like Zopa give exact quotes via soft search before any hard mark, and Novuna Personal Finance offers longer repayment windows. Credit-union loans serve the same emergency role as US PALs.",
      },
      { type: "h2", text: "Eurozone: no score, a different gate" },
      {
        type: "p",
        text: "Europe does not run a US-style three-digit score. Banks read registered residence, a local bank account, 3–6 months of local payslips and the national credit registry (Schufa in Germany, for example). The reward for clearing that gate is real: national legal caps keep eurozone consumer-loan rates far below typical US or UK bands. Online lenders such as Younited operate across several EU countries with fast soft-check decisions — but the same local-income evidence applies. The practical order: register, bank locally, collect payslips, then borrow at rates the anglophone world rarely offers.",
      },
      { type: "h2", text: "What the money actually costs — run your real numbers" },
      {
        type: "p",
        text: "The rate is what makes borrowing expensive, not the amount borrowed. A $10,000 loan over 36 months costs about $342 a month at 14% APR — roughly $2,300 in total interest. The same loan at 36% APR, the top of the fair-credit band, costs about $458 a month and $6,500 in interest. Same amount, same term, nearly triple the price. Our loan-cost simulator on the comparison page prices any offer you receive in seconds.",
      },
      { type: "calculator" },
      { type: "h2", text: "Mistakes newcomers make when borrowing" },
      {
        type: "list",
        items: [
          "Chasing the biggest amount instead of the smallest useful one — every extra $1,000 at 30% APR is real money.",
          "Stacking hard applications across lenders in one week — spread them 3–6 months apart or use soft-search quotes.",
          "Ignoring origination fees — a 5% fee on a $10,000 loan means you receive $9,500 and repay on the full $10,000.",
          "Using payday or storefront lenders for small gaps — a credit-union PAL or an overdraft negotiation is always cheaper.",
          "Borrowing to build credit — a credit-builder product does that job with no debt risk; a real loan is for real needs.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "How long before I can get a normal personal loan in the US?",
            a: "Most newcomers who run a credit-builder product and one starter card from month one can approach mainstream personal-loan lenders after about 6–12 months, with better rates after 12–24 months of clean history. There is no fixed rule — lenders read the file you have, so the file is the timeline.",
          },
          {
            q: "Does being refused hurt my credit score?",
            a: "A refusal itself is invisible to your file — but the hard check that usually precedes a full application is recorded. Soft-check quote tools let you test your odds without any record, which is why every route in this guide starts there.",
          },
          {
            q: "Can a co-signer or co-applicant help a newcomer?",
            a: "Yes — dramatically, when they have US or UK history. SoFi, for example, allows co-applicants on personal loans; a co-signer's file can carry the rate down. The trade is real, though: their credit is on the line for the full amount if you stop paying.",
          },
          {
            q: "Is a credit-builder loan worth the fees?",
            a: "Compare it to the alternative: months of thin-file refusals and high-cost borrowing. Plan fees of roughly $90–$150 over two years to build a file that later saves thousands in interest is usually cheap — as long as you never miss the monthly payment, which would damage the very file you are building.",
          },
          {
            q: "What should I do with the money once I get a loan?",
            a: "One purpose, written down before you apply: a course, a certification, a work tool, a deposit. Loans taken 'just in case' drift into consumption; loans with a single named job tend to get repaid — and repayment is the entire point.",
          },
        ],
      },
      {
        type: "p",
        text: "Borrowing as a newcomer is a sequencing problem, not a permission problem. Build the file with products that cannot refuse you, borrow small through soft-checked routes when you must, and let the expensive emergency products stay on the shelf. Do that for a year and the mainstream lenders' front door opens on its own.",
      },
    ],
  },
  {
    slug: "deposit-insurance-expats-fdic-fscs-eu",
    keyStats: [
      { value: "$250,000", label: "FDIC limit — per depositor, per bank, US" },
      { value: "£85,000", label: "FSCS limit — per person, per firm, UK" },
      { value: "€100,000", label: "EU-harmonized limit per depositor, per bank" },
    ],
    title: "Deposit Insurance Explained for Expats: FDIC, FSCS and the EU Guarantee — How Your Money Is Protected",
    metaDescription:
      "How deposit insurance really works for expats: the $250,000 FDIC cap, the £85,000 FSCS cap, the €100,000 EU minimum, joint accounts, e-money apps, and how to structure large balances safely.",
    targetKeyword: "deposit insurance expats",
    secondaryKeywords: [
      "fdic insurance limit",
      "fscs protection 85000",
      "eu deposit guarantee 100000",
      "is my money safe in a foreign bank",
      "deposit insurance joint account",
    ],
    category: "Savings",
    readMinutes: 9,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Deposit insurance is the reason ordinary savers stop worrying about bank failure — and it is also the rule expats most often misunderstand. The guarantee is not per account and not per person-with-one-bank: it is per depositor, per licensed institution, and the caps differ by country ($250,000 in the US, £85,000 in the UK, a €100,000 minimum across the EU). Get the structure wrong and six figures of savings can sit outside the protection you assumed you had. This guide gives you the actual caps, the five rules newcomers get wrong, and a layout for large balances that keeps every euro, dollar and pound inside the shield.",
      },
      {
        type: "image",
        src: "/images/guides/deposit-insurance.png",
        alt: "Illustration of coins and banknotes protected under a large shield dome next to a bank building and piggy bank",
        caption: "The guarantee attaches to the licensed bank, not to the account — structure decides your coverage.",
      },
      { type: "h2", text: "What deposit insurance actually is" },
      {
        type: "p",
        text: "Every licensed bank pays premiums into a national compensation fund. If the bank fails, the fund reimburses each depositor up to the national cap — usually within days, without you filing anything. Two conditions do all the work: the institution must hold a banking licence covered by the scheme (an e-money licence, a broker or an offshore entity is a different animal), and your total deposits at that institution must sit under the cap. Insurance follows the licence and the person, which is why moving money between accounts at the same bank changes nothing — and why moving it to a second licensed bank doubles your coverage.",
      },
      { type: "h2", text: "The three limits that matter" },
      {
        type: "table",
        head: ["Scheme", "Where it applies", "Cap per person", "Details newcomers miss"],
        rows: [
          ["FDIC", "US banks (members) — savings, checking, CDs", "$250,000", "Per depositor, per bank, per ownership category; credit unions mirror it via NCUA"],
          ["FSCS", "UK-authorised banks, building societies", "£85,000", "Temporary high-balance protection up to £1,000,000 for 6 months after events like a house sale"],
          ["EU national DGS", "Eurozone and EU member states", "€100,000", "EU-harmonised minimum; some countries add voluntary schemes on top"],
        ],
      },
      {
        type: "stats",
        items: [
          { value: "6 months", label: "UK temporary protection for £1M after a life event" },
          { value: "$500,000", label: "FDIC cap on a properly structured joint account" },
          { value: "100%", label: "of your deposit covered — if every bank stays under its cap" },
        ],
      },
      { type: "h2", text: "The five rules newcomers get wrong" },
      {
        type: "list",
        items: [
          "It is per bank, not per account. Four accounts at one bank share one cap. Two banks = two caps.",
          "Joint accounts do not double the cap everywhere — in the US they do (each co-owner counts $250,000); in the UK and EU each co-owner holds a separate £85,000 / €100,000 entitlement.",
          "App money is not automatically deposit-insured. E-money institutions (Wise, and Revolut where it operates as e-money) safeguard funds — segregated from the company's own money, but not a government guarantee. Revolut's Lithuanian bank licence covers accounts held with that licensed entity.",
          "Your home-country deposit scheme does not travel. An account opened with a US bank's foreign branch can fall outside FDIC cover — check the licence behind the account, not the logo above the door.",
          "Currency does not matter — the licence does. A euro deposit at a UK-authorised bank is FSCS-protected; a dollar deposit at an uncovered institution is protected by nothing.",
        ],
      },
      {
        type: "tip",
        text: "The 60-second check: find the licence holder in the app's legal footer, then search that exact entity on the scheme's member list (FDIC BankFind, FSCS protected firms, your country's DGS). If the entity is not on the list, the cap does not apply to it.",
      },
      { type: "h2", text: "Term deposits vs instant savings: the expat trade-off" },
      {
        type: "p",
        text: "Instant-access savings pay less and protect flexibility; term deposits pay more and lock the money for 6–24 months. The expat-specific trap is the early-exit penalty: a term deposit broken mid-term can forfeit weeks or months of interest, and as a newcomer your plans change more often than anyone's. The balanced first-year layout: keep 3–6 months of expenses instantly accessible, and only term-deposit money you are certain will not be needed — migration paperwork, housing deposits and job starts all cost more than the extra yield pays.",
      },
      { type: "h2", text: "Structuring large balances safely" },
      {
        type: "p",
        text: "Above the caps, the structure is simple: one licensed bank per cap, ownership categories used deliberately (individual vs joint), and a written note of which entity holds what. Savings marketplaces such as Raisin exist precisely for this — one login that distributes your money across multiple protected partner banks, each position staying inside its own national guarantee. Whatever you use, the audit is the same: for each bank, add up every balance you hold there, and confirm it sits under the scheme's cap. That single habit is what 'my money is insured' actually means in practice.",
      },
      {
        type: "cta",
        partnerId: "raisin",
        heading: "One login, several protected banks",
        text: "Raisin spreads your savings across licensed partner banks — each position stays inside its own national deposit guarantee, and the caps stop stacking up at one institution.",
        buttonLabel: "See Raisin savings offers",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Are Wise and Revolut covered by deposit insurance?",
            a: "Not automatically. Wise is an e-money institution: customer funds are safeguarded in segregated accounts at tier-1 banks — protected from Wise's own insolvency, but not covered by a government deposit-guarantee scheme. Revolut holds a full Lithuanian banking licence, so deposits held with that licensed entity enjoy the Lithuanian (EU) €100,000 scheme. The licence behind the app decides, every time.",
          },
          {
            q: "What happens to my protection when I move countries?",
            a: "Nothing automatic — protection follows the bank's licence, not your address. A US bank account stays FDIC-covered while you live abroad; a euro account at a German bank stays in the German scheme. What changes is access and paperwork, not coverage. The one watch-out: accounts you move to a foreign branch of your bank can drop out of the home scheme.",
          },
          {
            q: "Is a joint account covered for the full amount twice?",
            a: "In the US, yes for FDIC: each co-owner's $250,000 entitlement applies, so a joint account can hold $500,000 fully covered. In the UK and EU, each co-owner holds their own £85,000 / €100,000 entitlement against the total held — effectively the same doubling, provided no other deposits at that bank eat into either person's cap.",
          },
          {
            q: "Do I need to file a claim if my bank fails?",
            a: "Normally no. The failing bank hands the scheme its depositor file, and payouts start automatically — typically within days in the US and UK, and under EU rules within 7 working days. This is exactly why the scheme's member list is the check that matters: unlisted entities pay nothing at all.",
          },
        ],
      },
      {
        type: "p",
        text: "Deposit insurance rewards structure, not luck. One bank per cap, ownership categories used on purpose, a licence check before any large transfer, and instant-access money kept out of term locks. Do the 60-second licence check once and the guarantee does its job quietly for the rest of your expat life.",
      },
    ],
  },
  {
    slug: "expat-mortgage-us-uk-eu-new-arrivals",
    keyStats: [
      { value: "6–12 months", label: "of credit history before a mainstream approval" },
      { value: "20–30%", label: "typical deposit on newcomer & foreign-national routes" },
      { value: "3 years", label: "visa validity many UK lenders want to see" },
    ],
    title: "Can an Expat Get a Mortgage? US, UK & EU Rules for New Arrivals (2027)",
    metaDescription:
      "How newcomers actually get a mortgage: US ITIN and foreign-national loans, UK lender requirements, EU residence rules — realistic timelines, deposit sizes and what to build before you apply.",
    targetKeyword: "expat mortgage",
    secondaryKeywords: [
      "can a non citizen get a mortgage in the us",
      "itin mortgage lenders",
      "uk mortgage for new arrivals",
      "foreign national mortgage europe",
      "mortgage without credit history",
    ],
    category: "Borrowing",
    readMinutes: 11,
    updated: "January 2027",
    blocks: [
      {
        type: "p",
        text: "Yes, newcomers can get mortgages — no law in the US, UK or EU forbids it. What stops most new arrivals is not eligibility but sequence: lenders price two things a fresh arrival lacks (a local credit file and a provable local income), and the products that skip those checks compensate with bigger deposits and higher rates. This guide maps the realistic routes country by country, with honest timelines, so you can plan the two-year path instead of burning hard checks on applications that were never going to pass.",
      },
      {
        type: "image",
        src: "/images/guides/expat-mortgage.png",
        alt: "An expat couple holding house keys in front of a modern home, mortgage documents and percent symbols floating above",
        caption: "The front door exists in every country — it just opens in month 12 to 24, not month 2.",
      },
      { type: "h2", text: "The honest timeline" },
      {
        type: "stats",
        items: [
          { value: "0–6 months", label: "land: banking, income proof, credit file seeded" },
          { value: "6–12 months", label: "first mainstream credit products become realistic" },
          { value: "12–24 months", label: "normal mortgage rates come within reach" },
        ],
      },
      {
        type: "p",
        text: "Mortgage underwriting is the most conservative credit decision you will ever request: 20–30 years of exposure means lenders look for stability across years, not months. Every country below runs the same shape — prove identity and residence, prove income, prove you repay borrowed money, then talk rates. The fastest realistic paths compress that to roughly a year; trying to compress it further usually means paying foreign-national premiums that dwarf the interest saved by waiting.",
      },
      { type: "h2", text: "United States: no citizenship rule, a credit-and-DTI gate" },
      {
        type: "p",
        text: "The US has no law requiring citizenship for a mortgage — permanent residents apply exactly like citizens, and even non-resident foreign nationals can qualify with specialist lenders. The real gates are the standard ones. FHA loans (3.5% down) require an SSN and a credit score from 500–580 depending on down payment. Without an SSN, some banks and credit unions offer ITIN mortgages: expect 20–30% down and a rate premium over mainstream pricing. Foreign-national programs exist for buyers without US residency at all — 25–30% down is typical, sometimes with US-entity or US-banking requirements attached. For the best rates, the path is unchanged: 6–12 months of US credit history (a secured card and a credit-builder loan start the clock), two years of US tax returns helps, and a debt-to-income ratio under about 36%.",
      },
      { type: "h2", text: "United Kingdom: the visa-validity screen" },
      {
        type: "p",
        text: "UK lenders screen immigration status harder than any other gate: most want your visa or leave to remain to outlast the mortgage's initial period — commonly at least 2–3 years of validity — plus a UK credit history and UK payslips. New arrivals with Indefinite Leave to Remain have a materially easier path; those on shorter visas meet the foreign-national rules, where mainstream lenders often decline and specialist lenders step in with 25–40% deposits. The preparation is the same file-first strategy as everywhere: electoral-roll registration, a credit-builder product from month one, and a full UK bank account with salary flow. Expats working abroad who want to buy UK property face the separate 'expat mortgage' niche — fewer lenders, bigger deposits, proof of foreign income in a form UK underwriters accept.",
      },
      { type: "h2", text: "Eurozone: registry-driven, country by country" },
      {
        type: "p",
        text: "The EU has no single mortgage rule — each country runs its own registry and affordability logic. Germany wants a residence permit plus Schufa history (which needs months of German credit activity to build). France lends to non-residents at 20–30% deposits with strict debt-service caps. The Netherlands ties affordability to a permanent contract and registered residence. Spain runs a genuine non-resident market — expect financing up to roughly 60–70% of the property value as a non-resident, less as a registered resident. The pattern to remember: registration unlocks the cheap domestic rates, and non-resident lending is a premium product everywhere.",
      },
      {
        type: "tip",
        text: "Before any application, order your own file: Experian/Equifax/TransUnion in the US, all three UK agencies, or the local registry (Schufa, Banque de France, BKR). Fixing a stale address or an inherited error costs nothing before a hard check — and everything after one.",
      },
      { type: "h2", text: "What strengthens your file while you wait" },
      {
        type: "list",
        items: [
          "Twelve months of clean rent payments — documented, ideally reporting to your credit file where a product allows it.",
          "One starter credit product used lightly and repaid in full — the account's age matters as much as the limit.",
          "Two years of local tax returns in the US (or consistent payslips in the UK/EU) — underwriters reward boring consistency.",
          "A down payment saved inside the country you will buy in — cross-border transfers of large sums trigger source-of-funds reviews that take months.",
          "A stable address history registered everywhere: bank, employer, electoral roll (UK), city hall (EU) — mismatches read as instability.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Can I get a US mortgage without an SSN?",
            a: "Yes — through ITIN mortgage programs at some banks and credit unions, or foreign-national programs at specialist lenders. The trade is a bigger deposit (commonly 20–30%) and a higher rate than mainstream pricing. If you are eligible for an SSN, getting one is the single biggest rate-saver available.",
          },
          {
            q: "How long do I need to live in the UK before a mainstream mortgage?",
            a: "There is no fixed rule, but most high-street lenders want a UK credit history with some depth, UK income, and visa validity covering the mortgage period — realistically 12–24 months of built file for mainstream rates, with specialist lenders bridging the gap before that at higher deposits.",
          },
          {
            q: "Is it cheaper to wait or to use a foreign-national loan now?",
            a: "Run both numbers. A foreign-national premium on 25–30 years of interest is often several percentage points of the property price; if your file can reach mainstream rates within 12–18 months, waiting usually wins unless prices or rates are climbing faster than your file is building.",
          },
          {
            q: "Does my home-country mortgage history help?",
            a: "Indirectly. It does not transfer to US or UK bureaus, but some underwriters accept foreign credit references or rent-payment evidence as supporting documents — and lenders with international desks (specialist brokers) know how to present them. It strengthens a manual-underwriting case; it never replaces the local file.",
          },
        ],
      },
      {
        type: "p",
        text: "The mortgage question is really a sequencing question: residency registered, income documented, file built, deposit saved locally — then the same lenders who refuse you at month two compete for your business at month eighteen. Plan the two-year path deliberately and the keys arrive on schedule.",
      },
    ],
  },
];

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
