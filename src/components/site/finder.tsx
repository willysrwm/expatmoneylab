"use client";

// FILE LOCATION: src/components/site/finder.tsx — the Expat Money Finder quiz.
// 4 questions -> a personalized "money stack" with affiliate buttons, matched
// guides and an email capture tagged with the visitor's profile. The profile
// travels inside the existing `source` field (format: finder|d=..|p=..|g=..|a=..,
// server-side limit is 60 chars — the longest combination is 49).
import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  CreditCard,
  Loader2,
  Mail,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AffiliateButton } from "./affiliate-button";
import { FlagText } from "./country-flag";
import { useSubscribe } from "./use-subscribe";
import { articleBySlug, type Article } from "@/lib/data/articles";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";

type Dest = "us" | "uk" | "eu" | "other";
type Profile = "new-arrival" | "student" | "freelancer" | "family";
type Goal = "account" | "payments" | "remittance" | "investing" | "card";
type Amount = "lt1k" | "1k5k" | "gt5k";

type Answers = { dest: Dest; profile: Profile; goal: Goal; amount: Amount };

type Option = { value: string; label: string; hint?: string };
type Question = {
  key: keyof Answers;
  eyebrow: string;
  title: string;
  subtitle: string;
  options: Option[];
};

const QUESTIONS: Question[] = [
  {
    key: "dest",
    eyebrow: "Question 1 of 4",
    title: "Where are you building your money life?",
    subtitle: "Banking rules and available providers depend on the country.",
    options: [
      { value: "us", label: "United States", hint: "Starting fresh, no US credit history yet" },
      { value: "uk", label: "United Kingdom", hint: "New to UK banking" },
      { value: "eu", label: "European Union (Eurozone)", hint: "Euro account, SEPA rails" },
      { value: "other", label: "Somewhere else / still deciding", hint: "Global options only" },
    ],
  },
  {
    key: "profile",
    eyebrow: "Question 2 of 4",
    title: "Which one sounds most like you?",
    subtitle: "Your situation changes what the first move should be.",
    options: [
      { value: "new-arrival", label: "New arrival", hint: "Just moved, setting up from zero" },
      { value: "student", label: "International student", hint: "Limited income, needs to stay simple" },
      { value: "freelancer", label: "Remote worker or freelancer", hint: "Paid by clients in other countries" },
      { value: "family", label: "Working and sending money home", hint: "Regular family remittances" },
    ],
  },
  {
    key: "goal",
    eyebrow: "Question 3 of 4",
    title: "What do you need to get working first?",
    subtitle: "Pick the one that unblocks everything else.",
    options: [
      { value: "account", label: "My first bank account", hint: "Receive money, pay rent, exist locally" },
      { value: "card", label: "My first credit card", hint: "Build credit from zero — the card type decides everything" },
      { value: "payments", label: "Receiving my salary or client payments", hint: "Getting paid from abroad" },
      { value: "remittance", label: "Sending money home", hint: "The cheapest reliable route" },
      { value: "investing", label: "Starting to invest small amounts", hint: "Make savings grow" },
    ],
  },
  {
    key: "amount",
    eyebrow: "Question 4 of 4",
    title: "Roughly how much moves through your hands monthly?",
    subtitle: "This decides whether fees or exchange rates hurt more.",
    options: [
      { value: "lt1k", label: "Under 1,000", hint: "Fixed fees hurt most at this size" },
      { value: "1k5k", label: "1,000 – 5,000", hint: "Watch both fees and rate margin" },
      { value: "gt5k", label: "Over 5,000", hint: "The rate margin is the big lever" },
    ],
  },
];

const DEST_LABEL: Record<Dest, string> = {
  us: "the United States",
  uk: "the United Kingdom",
  eu: "the Eurozone",
  other: "your new country",
};

const PROFILE_LABEL: Record<Profile, string> = {
  "new-arrival": "a new arrival",
  student: "an international student",
  freelancer: "a remote worker or freelancer",
  family: "a working expat sending money home",
};

const GOAL_LABEL: Record<Goal, string> = {
  account: "get your first account working",
  card: "get your first credit card in the right order",
  payments: "receive your salary or client payments",
  remittance: "send money home without losing fees",
  investing: "start investing small amounts",
};

const AMOUNT_NOTE: Record<Amount, string> = {
  lt1k: "At this volume, fixed wire fees can quietly eat 5–10% of every transfer — low flat fees and free local rails beat everything else.",
  "1k5k": "At this volume, both the fixed fee and the exchange-rate margin matter — always compare the final amount received, not the advertised fee.",
  gt5k: "At this volume, every 0.5% of hidden rate markup is real money — compare against the mid-market rate and check large-amount pricing tiers.",
};

// Deep link from the result to the matching country Money Stack page (or the hub).
const DEST_STACK_HREF: Record<Dest, string> = {
  us: "/money-stack/usa",
  uk: "/money-stack/uk",
  eu: "/money-stack",
  other: "/money-stack",
};

type StackItem = { partnerId: string; stepLabel: string; label: string; why: string };

// ── First-card orientation (goal = "card") ──────────────────────────────────
// Pedagogical "approval odds": category-level guidance computed from public
// issuer rules (secured = deposit-backed ⇒ near-automatic approval; UK credit
// builder cards exist precisely for thin files; EU banks want a few months of
// account history first). These are NOT credit decisions and no applicant data
// is involved — the site deliberately stays issuer-neutral (no card offers
// without a real partnership). Figures mirror the two credit guides.
type CardPlan = {
  eyebrow: string;
  headline: string;
  odds: string;
  oddsNote: string;
  steps: string[];
  watch: string;
};

function buildCardPlan(dest: Dest): CardPlan {
  switch (dest) {
    case "us":
      return {
        eyebrow: "Your first-card route in the US",
        headline: "Start with a secured credit card",
        odds: "Approval odds: HIGH — if you can fund the refundable deposit",
        oddsNote:
          "A secured card uses your own refundable deposit as the credit line (typically $200–$300), so the issuer carries almost no risk — approval is close to automatic once the deposit clears and your identity is verified. Pick one that reports to all three bureaus (Experian, Equifax and TransUnion): that reporting is what actually builds your score.",
        steps: [
          "Fund a refundable deposit (typically $200–$300) — it becomes your credit limit.",
          "Spend small each month and keep the balance under 30% of the limit (under 10% is even better).",
          "Pay the statement in full every month — interest is optional, score-building is not.",
          "After 6–12 months of on-time payments, ask the issuer to graduate you to a normal card and refund the deposit.",
        ],
        watch:
          "Do not apply for several unsecured cards in your first months — each denial leaves a hard inquiry on a file that is still empty. Meanwhile, your money-guide ladder: bank account first, card second (see the credit guides below).",
      };
    case "uk":
      return {
        eyebrow: "Your first-card route in the UK",
        headline: "Start with a credit builder card",
        odds: "Approval odds: GOOD — these cards are built for thin files",
        oddsNote:
          "Credit builder cards exist precisely for people with little or no UK history. Limits are small (roughly £200–£1,200) and APR runs high (about 25–35%+), which makes them score-building tools, not borrowing tools. Your approval chances improve sharply once you are on the electoral roll at your current address.",
        steps: [
          "Register on the electoral roll at your current address — the single biggest eligibility lever in the UK.",
          "Report your rent through a service like CreditLadder or Canopy so on-time payments feed your file.",
          "Use the card for small spending, keep utilization low, and pay the statement in full every month.",
          "After 6–12 months, check your free Experian / Equifax / TransUnion score and move to a standard card.",
        ],
        watch:
          "The APR is the trap: a credit builder card paid late costs more than any score gain is worth. Set a direct debit for the full statement balance.",
      };
    case "eu":
      return {
        eyebrow: "Your first-card route in the Eurozone",
        headline: "Debit first, credit card after 3–6 months of history",
        odds: "Approval odds: HIGH — at your own bank, after a short clean history",
        oddsNote:
          "Most eurozone banks hand you a debit card with the account from day one and reserve credit cards for customers with a few months of account history and visible income. Germany builds a SCHUFA record from normal banking activity; France has no everyday score (banks look at how your account runs); the Netherlands registers credits above roughly €250 with BKR — a clean record helps, not hurts.",
        steps: [
          "Open the local (or SEPA) account and let the debit card become your daily rail.",
          "Keep the account clean: no overdraft incidents, income arriving regularly.",
          "After 3–6 months, request your own bank's credit card — it is the easiest approval you will get.",
          "In Germany, pull your free annual SCHUFA Eigenauskunft before applying anywhere.",
        ],
        watch:
          "Avoid stacking applications across banks: in Germany every SCHUFA inquiry is visible to the next lender.",
      };
    default:
      return {
        eyebrow: "Your first-card route elsewhere",
        headline: "Bank account first, local card second",
        odds: "Approval odds: depends on local rules — account history usually counts most",
        oddsNote:
          "Where no formal credit registry exists, approval usually depends on residency proof and a few months of account history rather than a score. Open the local account, run it cleanly, then ask your bank about entry-level or secured card options.",
        steps: [
          "Use a multi-currency account as the landing rail while your paperwork settles.",
          "Open the local account as soon as you have proof of address.",
          "After a few months of clean history, ask your bank about a secured or entry-level credit card.",
        ],
        watch:
          "Skip store cards and fintech \u201ccredit\u201d lines that do not report anywhere — they charge fees without building anything.",
      };
  }
}

function buildStack(a: Answers): StackItem[] {
  // Wise Partnerize campaign follows the destination's main currency:
  // UK → wise-gbp, Eurozone → wise-eur, everything else → wise (USD).
  const wiseId = a.dest === "uk" ? "wise-gbp" : a.dest === "eu" ? "wise-eur" : "wise";
  if (a.goal === "investing") {
    return [
      {
        partnerId: a.dest === "us" ? "m1" : "etoro",
        stepLabel: "Step 1 — the investing account",
        label: "Open a beginner-friendly brokerage account",
        why:
          a.dest === "us"
            ? "Automated US investing: set a monthly deposit, let it run — a calm way for newcomers to build wealth without watching screens."
            : "Beginner-friendly broker with a free demo account — practice first, then invest small real amounts when you are ready.",
      },
      {
        partnerId: wiseId,
        stepLabel: "Step 2 — the banking rail",
        label: "Fund it from a multi-currency account",
        why: "Moving money through a bank that marks up the exchange rate quietly taxes every deposit — a transparent provider does not.",
      },
    ];
  }

  const items: StackItem[] = [
    {
      partnerId: wiseId,
      stepLabel: "Step 1 — the account that receives",
      label:
        a.goal === "payments"
          ? "Get local account details to receive payments"
          : a.goal === "remittance"
            ? "Open a low-cost transfer account"
            : "Open a multi-currency account",
      why:
        a.goal === "payments"
          ? "A US account number for American clients, an IBAN for European ones, a UK sort code for British ones — clients pay you with a domestic transfer, you convert when the rate suits you."
          : a.goal === "remittance"
            ? "The mid-market rate with a small transparent fee — typically the cheapest reliable rail for routine monthly transfers."
            : "Local account details let you receive like a local from day one — no local credit history required, mid-market rate on every conversion.",
    },
    {
      partnerId: "revolut",
      stepLabel: "Step 2 — the daily spending rail",
      label: "Add a global spending account and card",
      why: "A second rail for daily spending and ATM use while your main account settles — useful in the first months abroad.",
    },
  ];
  return items;
}

function buildWatchOuts(a: Answers): string[] {
  const notes: string[] = [];
  if (a.dest === "us" && (a.profile === "new-arrival" || a.profile === "student")) {
    notes.push(
      "US reality check: fintech accounts work without a credit history — traditional banks often require an SSN and a credit file."
    );
  }
  if (a.dest === "uk" && (a.profile === "new-arrival" || a.profile === "student")) {
    notes.push("UK reality check: proof of address and ID are the two things that unblock everything — sort them first.");
  }
  if (a.dest === "eu") {
    notes.push("Eurozone reality check: SEPA transfers between IBANs are free or near-free — never pay to receive your own salary.");
  }
  if (a.goal === "remittance") {
    notes.push("For regular remittances, compare the amount your recipient actually receives — not the advertised fee.");
  }
  if (a.goal === "card") {
    notes.push(
      "First-card reality check: one card, small spending, paid in full — score-building is a 6–12 month game, not a shopping spree."
    );
  }
  if (a.goal === "investing") {
    notes.push("Start with money you can leave invested for years — short-term trading is where newcomers lose it.");
  }
  return notes.slice(0, 2);
}

function buildGuides(a: Answers) {
  const slugs: string[] = [];
  if (a.goal === "card") {
    slugs.push("first-credit-card-newcomer-no-credit-history");
    if (a.dest === "us") slugs.push("us-credit-score-from-zero-newcomer-guide");
  }
  if (a.goal === "account") {
    if (a.dest === "uk") slugs.push("uk-bank-account-new-arrival-no-credit-history");
    else if (a.dest === "us") slugs.push("us-bank-account-new-arrivals-no-credit-history");
    else slugs.push("revolut-without-credit-history-newcomer-guide");
  }
  if (a.goal === "payments") slugs.push("get-paid-remote-work-anywhere");
  if (a.goal === "remittance") slugs.push("send-money-home-low-fees-any-country");
  if (a.goal === "investing") slugs.push("start-investing-small-amounts-newcomer-broker");
  if (a.profile === "freelancer" && !slugs.includes("get-paid-remote-work-anywhere")) {
    slugs.push("get-paid-remote-work-anywhere");
  }
  if (a.dest === "eu" && !slugs.includes("revolut-without-credit-history-newcomer-guide")) {
    slugs.push("revolut-without-credit-history-newcomer-guide");
  }
  return slugs
    .slice(0, 2)
    .map((slug) => articleBySlug(slug))
    .filter((article): article is Article => Boolean(article));
}

export function FinderQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const { subscribe, loading } = useSubscribe();

  const choose = (key: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
    setEmail("");
    setDone(false);
    setErrMsg(null);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const a = answers as Answers;
    const source = `finder|d=${a.dest}|p=${a.profile}|g=${a.goal}|a=${a.amount}`;
    const res = await subscribe(email, source);
    if (res.ok) {
      setDone(true);
      setErrMsg(null);
    } else {
      setErrMsg(res.error ?? "Please try again in a moment.");
    }
  };

  if (step < QUESTIONS.length) {
    const q = QUESTIONS[step];
    return (
      <Card className="mx-auto max-w-2xl border-primary/30">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base text-muted-foreground">
            <Compass className="size-4 text-primary" aria-hidden />
            {q.eyebrow}
          </CardTitle>
          <CardDescription className="text-base font-semibold text-foreground sm:text-lg">
            {q.title}
          </CardDescription>
          <CardDescription>{q.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {q.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => choose(q.key, opt.value)}
              className="w-full rounded-lg border border-border bg-background p-3 text-left transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <span className="block text-sm font-medium"><FlagText text={opt.label} /></span>
              {opt.hint ? (
                <span className="mt-0.5 block text-xs text-muted-foreground">{opt.hint}</span>
              ) : null}
            </button>
          ))}
          {step > 0 ? (
            <Button variant="ghost" size="sm" onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft className="mr-1 size-4" aria-hidden />
              Back
            </Button>
          ) : null}
        </CardContent>
      </Card>
    );
  }

  const a = answers as Answers;
  const stack = buildStack(a);
  const watchOuts = buildWatchOuts(a);
  const guides = buildGuides(a);
  const cardPlan = a.goal === "card" ? buildCardPlan(a.dest) : null;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Card className="border-primary/40">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <CheckCircle2 className="size-5 text-primary" aria-hidden />
            <FlagText text={`Your Money Stack for ${DEST_LABEL[a.dest]}`} />
          </CardTitle>
          <CardDescription className="text-sm">
            Built for {PROFILE_LABEL[a.profile]} whose first priority is to {GOAL_LABEL[a.goal]}. Two
            steps, in this order — each one makes the next easier.
          </CardDescription>
        </CardHeader>
      </Card>

      {stack.map((item) => (
        <Card key={item.partnerId + item.stepLabel} className="border-primary/25">
          <CardContent className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {item.stepLabel}
              </p>
              <h3 className="text-base font-semibold leading-snug">{item.label}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{item.why}</p>
            </div>
            <AffiliateButton partnerId={item.partnerId} label={item.label} className="shrink-0" />
          </CardContent>
        </Card>
      ))}

      {watchOuts.length > 0 ? (
        <Card>
          <CardContent className="space-y-2 pt-6">
            <p className="text-sm font-semibold">Reality checks for your situation</p>
            {watchOuts.map((note) => (
              <p key={note} className="flex gap-2 text-sm leading-6 text-muted-foreground">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                {note}
              </p>
            ))}
          </CardContent>
        </Card>
      ) : null}

      {cardPlan ? (
        <Card className="border-primary/40">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <CreditCard className="size-4 text-primary" aria-hidden />
              {cardPlan.eyebrow}
            </CardTitle>
            <CardDescription className="text-base font-semibold text-foreground">
              {cardPlan.headline}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="rounded-lg bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">
              {cardPlan.odds}
            </p>
            <p className="text-sm leading-6 text-muted-foreground">{cardPlan.oddsNote}</p>
            <ol className="space-y-2">
              {cardPlan.steps.map((s, i) => (
                <li key={s} className="flex gap-2 text-sm leading-6 text-muted-foreground">
                  <span
                    aria-hidden
                    className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/10 text-[11px] font-bold text-primary"
                  >
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <p className="flex gap-2 text-sm leading-6 text-muted-foreground">
              <CheckCircle2 className="mt-1 size-4 shrink-0 text-amber-500" aria-hidden />
              {cardPlan.watch}
            </p>
            <p className="text-xs leading-5 text-muted-foreground">
              Approval odds are pedagogical estimates based on public issuer rules — not a credit decision.
              We do not take card applications here; the guides below link to official issuer pages.
            </p>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardContent className="pt-6">
          <p className="text-sm">{AMOUNT_NOTE[a.amount]}</p>
        </CardContent>
      </Card>

      {guides.length > 0 ? (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <BookOpen className="size-4 text-primary" aria-hidden />
              Read this next — matched to your answers
            </CardTitle>
            <CardDescription>
              The full step-by-step versions of the recommendations above, free.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {guides.map((article) => (
              <Link
                key={article.slug}
                href={`/guides/${article.slug}`}
                className="block rounded-lg border border-border p-3 transition-colors hover:border-primary/50 hover:bg-accent"
              >
                <span className="block text-sm font-medium leading-snug">{article.title}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {article.category} · {article.readMinutes} min read · updated {article.updated}
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>
      ) : null}

      <Link
        href={DEST_STACK_HREF[a.dest]}
        className="block rounded-lg border border-primary/30 bg-primary/5 p-3 transition-colors hover:border-primary/60"
      >
        <span className="block text-sm font-medium text-primary">
          <FlagText text={`Read the full Money Stack for ${DEST_LABEL[a.dest]}`} />
        </span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          The four layers in detail — receiving account, daily-life account, insurance and sending
          money home, with local documents and corridors.
        </span>
      </Link>

      <Card className="border-dashed">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Mail className="size-4 text-primary" aria-hidden />
            Email me this plan
          </CardTitle>
          <CardDescription>
            Get the Expat Money Starter Kit and the follow-up checklist for your exact situation.
            One email at a time, no spam, unsubscribe anytime.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {done ? (
            <div className="space-y-3">
              <p className="flex items-center gap-2 text-sm font-medium text-primary">
                <CheckCircle2 className="size-4" aria-hidden />
                You are in — your answers are saved to tailor what we send you.
              </p>
              <a
                href="/Expat_Money_Starter_Kit.pdf"
                download
                className="inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Download the Starter Kit (PDF)
              </a>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row" aria-label="Email me this plan">
              <Label htmlFor="finder-email" className="sr-only">
                Email address
              </Label>
              <Input
                id="finder-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 flex-1"
              />
              <Button type="submit" disabled={loading} className="h-11">
                {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : "Email me this plan"}
              </Button>
            </form>
          )}
          {errMsg && !done ? <p className="mt-2 text-sm text-destructive">{errMsg}</p> : null}
        </CardContent>
      </Card>

      <div className="flex flex-col items-center gap-3 pb-2 text-center">
        <Button variant="ghost" size="sm" onClick={reset}>
          <RotateCcw className="mr-1 size-4" aria-hidden />
          Start over
        </Button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
        </p>
      </div>
    </div>
  );
}
