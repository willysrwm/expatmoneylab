"use client";

// FILE LOCATION: src/components/site/sections.tsx — homepage sections (Hero, Pillars, Footer).
// TrustSection is still defined and exported from THIS file, but it renders on its own
// page /how-we-test (src/app/how-we-test/page.tsx) — the homepage stays spacious.

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Gauge,
  Globe2,
  Landmark,
  PiggyBank,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";
import { HeroSignup } from "./hero-signup";
import { HeroCarousel } from "./hero-carousel";
import { StarterKitSpotlight } from "./starter-kit-spotlight";
import { SiteFooter } from "./site-footer";
import { Reveal } from "./reveal";

export function Hero({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden border-b bg-gradient-to-b from-primary/10 via-primary/5 to-background pb-12"
    >
      {/* Decorative brand glows (echo of the footer) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(45%_60%_at_12%_0%,rgba(0,174,120,0.14),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40%_55%_at_88%_18%,rgba(255,185,0,0.10),transparent_60%)]" />
      </div>

      {/* Intro text — centered above the full-width showcase */}
      <div className="relative mx-auto max-w-3xl px-4 pt-10 text-center sm:pt-12">
        <Badge variant="outline" className="anim-fade-up max-w-full whitespace-normal border-primary/40 bg-primary/10 text-primary">
          <Globe2 className="mr-1 size-3" aria-hidden />
          For expats, students &amp; remote workers — anywhere in the world
        </Badge>
        <h1
          className="anim-fade-up mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15] xl:text-5xl"
          style={{ animationDelay: "90ms" }}
        >
          Set up your money life abroad,{" "}
          <span className="text-primary">without the trial and error</span>
        </h1>
        <p
          className="anim-fade-up mt-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
          style={{ animationDelay: "180ms" }}
        >
          Clear, tested guides for people starting from zero — whether you are settling in the US,
          the UK, the EU or anywhere else: open a bank account with no credit history, stop
          overpaying on international transfers, and choose your first broker confidently. Every
          recommendation is checked against official provider documentation.
        </p>
        <div
          className="anim-fade-up mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "270ms" }}
        >
          <Button size="lg" variant="outline" className="h-12 px-6 text-base transition-transform hover:scale-[1.03] hover:border-primary/50 hover:text-primary" onClick={() => onNavigate("calculator")}>
            <Send className="mr-2 size-4" aria-hidden />
            Check my transfer fees
          </Button>
          <Button size="lg" variant="outline" className="h-12 px-6 text-base transition-transform hover:scale-[1.03] hover:border-primary/50 hover:text-primary" onClick={() => onNavigate("guides")}>
            <BookOpen className="mr-2 size-4" aria-hidden />
            Read the guides
          </Button>
        </div>
        <ul
          className="anim-fade-up mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          style={{ animationDelay: "360ms" }}
        >
          {["100% free content", "Tested method, published openly", "No hidden promotions"].map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-primary" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Full-width photo showcase (GeniVexa-style: edge-to-edge, dots + pause) */}
      <div className="anim-fade-in relative mt-8 sm:mt-10" style={{ animationDelay: "450ms" }}>
        <HeroCarousel onNavigate={onNavigate} />
      </div>

      {/* Starter Kit signup box — right below the showcase. StarterKitSpotlight
          renders nothing visible: it drives the soft bip + the golden flash on
          the header's green "Free Starter Kit" button until the visitor clicks
          it and starts signing up. */}
      <div className="relative mx-auto mt-10 w-full max-w-xl px-4 sm:mt-12">
        <div className="anim-fade-in relative" style={{ animationDelay: "550ms" }}>
          <StarterKitSpotlight />
          <HeroSignup />
        </div>
      </div>
    </section>
  );
}

// Six activity areas (Credit-Karma-style breadth, expat focus). Every link
// points to a real guide or tool; the "coming next" card collects the
// verticals currently in production and converts that interest into
// newsletter signups instead of a dead end.
const PILLARS: {
  icon: typeof Building2;
  title: string;
  period: string;
  description: string;
  items: { label: string; href: string }[];
  cta: { label: string; href: string };
}[] = [
  {
    icon: Building2,
    title: "Bank accounts",
    period: "2 guides",
    description:
      "Open a real bank account without a credit history — US and UK paths, the exact documents to prepare, and the order to follow.",
    items: [
      { label: "US accounts, no credit check", href: "/guides/us-bank-account-new-arrivals-no-credit-history" },
      { label: "UK accounts, no credit check", href: "/guides/uk-bank-account-new-arrival-no-credit-history" },
    ],
    cta: { label: "All banking guides", href: "/guides" },
  },
  {
    icon: CreditCard,
    title: "Cards & neo-banking",
    period: "3 guides",
    description:
      "Wise, Revolut and multi-currency setups: who accepts newcomers without local history, what it costs day to day, and what to avoid.",
    items: [
      { label: "Revolut without credit history", href: "/guides/revolut-without-credit-history-newcomer-guide" },
      { label: "Open Wise before moving", href: "/guides/open-wise-account-before-moving-abroad" },
      { label: "Multi-currency for nomads", href: "/guides/multi-currency-account-digital-nomads" },
    ],
    cta: { label: "Compare card options", href: "/guides" },
  },
  {
    icon: Send,
    title: "Send money home",
    period: "Calculator + 2 guides",
    description:
      "The real cost of moving money between countries — wire fees, FX margins, correspondent charges — and the transparent alternative.",
    items: [
      { label: "Fee calculator", href: "/#calculator" },
      { label: "Bank vs Wise, real fees", href: "/guides/wise-vs-traditional-bank-transfer-fees" },
      { label: "Cheapest way, any corridor", href: "/guides/send-money-home-low-fees-any-country" },
    ],
    cta: { label: "Open the fee calculator", href: "/#calculator" },
  },
  {
    icon: Briefcase,
    title: "Work & getting paid",
    period: "1 guide",
    description:
      "Freelancing or working remotely across borders: receive international payments without losing 5–10% on every invoice.",
    items: [
      { label: "Receive payments as a freelancer", href: "/guides/get-paid-remote-work-anywhere" },
    ],
    cta: { label: "Read the payments guide", href: "/guides/get-paid-remote-work-anywhere" },
  },
  {
    icon: TrendingUp,
    title: "Beginner investing",
    period: "1 guide",
    description:
      "Your first broker as a newcomer: eligibility, safety checks, and simple setups — no day-trading fantasies, just the boring path that works.",
    items: [
      { label: "Investing with small amounts", href: "/guides/start-investing-small-amounts-newcomer-broker" },
      { label: "Safety & regulation checks", href: "/how-we-test" },
    ],
    cta: { label: "Read the investing guide", href: "/guides/start-investing-small-amounts-newcomer-broker" },
  },
  {
    icon: Gauge,
    title: "Credit, loans & insurance",
    period: "Guides + comparison hubs",
    description:
      "Build a US credit score from zero, pick the right first card (US, UK & EU), borrow through newcomer-friendly routes, and check where your score lives country by country.",
    items: [
      { label: "Compare cards & savings rates", href: "/credit-cards" },
      { label: "Compare personal loans", href: "/loans" },
      { label: "Expat mortgage rules", href: "/mortgage" },
      { label: "Build credit from zero (US)", href: "/guides/us-credit-score-from-zero-newcomer-guide" },
      { label: "First credit card (US, UK & EU)", href: "/guides/first-credit-card-newcomer-no-credit-history" },
      { label: "Deposit insurance explained", href: "/guides/deposit-insurance-expats-fdic-fscs-eu" },
      { label: "Check your score, country by country", href: "/credit-score" },
    ],
    cta: { label: "Compare cards, savings & loans", href: "/credit-cards" },
  },
];

export function Pillars() {
  return (
    <section id="pillars" className="scroll-mt-20 px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Six activities, one order of operations</h2>
          <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
            Banking first, transfers second, investing third — and the same discipline as we grow
            into credit, insurance and taxes. Most newcomers do these in the wrong order and pay
            for it for years.
          </p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 130}>
              <Card className="card-lift relative h-full overflow-hidden p-6">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C] opacity-80" />
                <div className="mb-3 grid size-10 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/25">
                  <p.icon className="size-5" aria-hidden />
                </div>
                <div className="flex items-center gap-2">
                  <CardTitle className="text-base">{p.title}</CardTitle>
                  <Badge variant="secondary" className="text-[10px]">
                    {p.period}
                  </Badge>
                </div>
                <CardDescription className="mt-2 leading-6">{p.description}</CardDescription>
                <Separator className="my-4" />
                <ul className="space-y-1.5">
                  {p.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group flex items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <PiggyBank
                          className="size-3.5 shrink-0 text-primary transition-transform duration-200 group-hover:scale-110"
                          aria-hidden
                        />
                        <span className="underline-offset-4 group-hover:underline">{item.label}</span>
                        <ArrowRight
                          className="ml-auto size-3.5 -translate-x-1 text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={p.cta.href}
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  {p.cta.label}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section id="trust" className="scroll-mt-20 bg-muted/40 px-4 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <h2 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
            <ShieldCheck className="size-6 text-primary" aria-hidden />
            How We Test — and how we make money
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Trust is our only durable asset, so the method is public. Here is exactly how every
            guide is produced and how affiliate links work.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Reveal><Card className="card-lift h-full p-6">
            <div className="mb-3 grid size-10 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/25">
              <ClipboardCheck className="size-5" aria-hidden />
            </div>
            <CardTitle className="text-lg">Our testing method</CardTitle>
            <CardContent className="px-0 pt-3">
              <ol className="list-decimal space-y-2.5 pl-4 text-[15px] leading-7 text-muted-foreground">
                <li>We read the provider&apos;s official eligibility and pricing pages before writing a word.</li>
                <li>We open or simulate the account path ourselves, documenting each required document.</li>
                <li>Claims that change over time are dated, hedged, and re-checked every quarter.</li>
                <li>Corrections are published at the top of the affected guide, never silently.</li>
              </ol>
            </CardContent>
          </Card></Reveal>

          <Reveal delay={130}><Card className="card-lift h-full p-6">
            <div className="mb-3 grid size-10 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/25">
              <Landmark className="size-5" aria-hidden />
            </div>
            <CardTitle className="text-lg">Affiliate disclosure</CardTitle>
            <CardContent className="px-0 pt-3">
              <p className="text-[15px] leading-7 text-muted-foreground">{FTC_DISCLOSURE}</p>
            </CardContent>
          </Card></Reveal>

          <Reveal delay={260}><Card className="card-lift h-full p-6">
            <div className="mb-3 grid size-10 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/25">
              <BookOpen className="size-5" aria-hidden />
            </div>
            <CardTitle className="text-lg">Editorial policy</CardTitle>
            <CardContent className="px-0 pt-3">
              <p className="text-[15px] leading-7 text-muted-foreground">
                Rankings are driven by eligibility clarity, total cost and newcomer-friendliness —
                never by commission size. We do not publish paid placements, and we do not give
                personalized financial advice. {NO_ADVICE_NOTICE}
              </p>
            </CardContent>
          </Card></Reveal>
        </div>

        <Reveal><Card className="card-lift mt-4 p-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
              {SITE.author.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold">{SITE.author}</p>
              <p className="mt-0.5 text-[15px] leading-7 text-muted-foreground">
                {SITE.name} is an independent publisher built by people who went through the
                &quot;no credit history, no local bank, no idea where to start&quot; phase themselves.
                Everything published here follows the method above — and readers can challenge any
                guide by replying to the newsletter.
              </p>
            </div>
          </div>
        </Card></Reveal>
      </div>
    </section>
  );
}

export function Footer({ onNavigate }: { onNavigate: (id: string) => void }) {
  // Bi-color footer shared by every page — see ./site-footer.tsx
  return <SiteFooter onNavigate={onNavigate} />;
}

// ------------------------------------------------------------------
// Solution Finder homepage section ("Your Challenges. Our Solutions.")
// The beginner front door: a photo summary of everything the tool solves,
// each chip deep-linking /solution-finder?c=<challenge> so the quiz opens
// with that challenge preselected (read in useEffect on the finder page).
// ------------------------------------------------------------------
const SF_CHALLENGES: { id: string; label: string }[] = [
  { id: "just-arrived", label: "I just arrived" },
  { id: "bank-account", label: "Open a bank account" },
  { id: "receive", label: "Receive money from abroad" },
  { id: "send-home", label: "Send money home" },
  { id: "cut-fees", label: "Cut my transfer fees" },
  { id: "first-card", label: "Get my first card" },
  { id: "credit-score", label: "Build my credit score" },
  { id: "insurance", label: "Health & travel insurance" },
  { id: "get-paid", label: "Get paid remotely" },
  { id: "invest", label: "Start investing small" },
];

export function SolutionFinderSection() {
  return (
    <section id="solutions" className="scroll-mt-20 border-t bg-muted/30 px-4 py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/pages/solution-finder-hero.png"
              alt="Two people smiling together at a bright desk, solving a money question on a laptop"
              className="w-full rounded-xl border shadow-md"
              loading="lazy"
            />
            <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
              A real person reads every question that the instant matcher can&apos;t answer — no chatbot dead ends.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={130} className="order-1 lg:order-2">
          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary">
            <Sparkles className="mr-1 size-3" aria-hidden />
            New — for beginners &amp; busy readers
          </Badge>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Your Challenges. <span className="text-primary">Our Solutions.</span>
          </h2>
          <p className="mt-3 max-w-xl text-lg leading-[1.9] text-muted-foreground">
            One page that answers everything the guides solve — for beginners and for anyone who
            doesn&apos;t have time to read. Answer three questions and get a concrete starting plan;
            or ask your question in your own words: instant answer if we cover it, a human reply
            within two business days if we don&apos;t.
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            What can we solve for you?
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {SF_CHALLENGES.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/solution-finder?c=${c.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {c.label}
                  <ArrowRight className="size-3 text-primary" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/solution-finder"
            className="btn-shine mt-6 inline-flex h-12 items-center justify-center rounded-md bg-gradient-to-r from-[#00AE78] to-[#007A4C] px-7 text-sm font-medium text-white shadow-md shadow-primary/25 transition-transform hover:scale-[1.03]"
          >
            <Sparkles className="mr-2 size-4" aria-hidden />
            Open the Solution Finder
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
