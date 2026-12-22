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
  Loader2,
  Mail,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AffiliateButton } from "./affiliate-button";
import { useSubscribe } from "./use-subscribe";
import { articleBySlug, type Article } from "@/lib/data/articles";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";

type Dest = "us" | "uk" | "eu" | "other";
type Profile = "new-arrival" | "student" | "freelancer" | "family";
type Goal = "account" | "payments" | "remittance" | "investing";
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
  if (a.goal === "investing") {
    notes.push("Start with money you can leave invested for years — short-term trading is where newcomers lose it.");
  }
  return notes.slice(0, 2);
}

function buildGuides(a: Answers) {
  const slugs: string[] = [];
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
              <span className="block text-sm font-medium">{opt.label}</span>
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

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Card className="border-primary/40">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <CheckCircle2 className="size-5 text-primary" aria-hidden />
            Your Money Stack for {DEST_LABEL[a.dest]}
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
          Read the full Money Stack for {DEST_LABEL[a.dest]}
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
