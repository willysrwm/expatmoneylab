"use client";

// FILE LOCATION: src/components/site/sections.tsx — homepage sections (Hero, Pillars, Footer).
// TrustSection is still defined and exported from THIS file, but it renders on its own
// page /how-we-test (src/app/how-we-test/page.tsx) — the homepage stays spacious.

import Link from "next/link";
import {
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Globe2,
  Landmark,
  PiggyBank,
  Send,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";
import { HeroCarousel } from "./hero-carousel";

export function Hero({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section id="home" className="scroll-mt-20 border-b bg-gradient-to-b from-primary/10 via-primary/5 to-background px-4 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div className="text-center lg:text-left">
          <Badge variant="outline" className="mb-4 max-w-full shrink whitespace-normal border-primary/40 bg-primary/10 text-primary">
            <Globe2 className="mr-1 size-3" aria-hidden />
            For expats, students &amp; remote workers — anywhere in the world
          </Badge>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Set up your money life abroad,{" "}
            <span className="text-primary">without the trial and error</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg lg:mx-0">
            Clear, tested guides for people starting from zero — whether you are settling in the US,
            the UK, the EU or anywhere else: open a bank account with no credit history, stop
            overpaying on international transfers, and choose your first broker confidently. Every
            recommendation is checked against official provider documentation.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Button size="lg" className="h-12 px-6 text-base" onClick={() => onNavigate("calculator")}>
              <Send className="mr-2 size-4" aria-hidden />
              Check my transfer fees
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-6 text-base" onClick={() => onNavigate("guides")}>
              <BookOpen className="mr-2 size-4" aria-hidden />
              Read the guides
            </Button>
          </div>
          <ul className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground lg:justify-start">
            {["100% free content", "Tested method, published openly", "No hidden promotions"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-xl lg:max-w-none">
          <HeroCarousel />
        </div>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    icon: Building2,
    title: "Neo-banking",
    period: "Guides live now",
    description:
      "Wise, Revolut and newcomer-friendly accounts: who accepts you without credit history, what documents you need, and in what order to apply.",
    items: ["No-credit-history accounts", "Multi-currency setups", "Cards & everyday spending"],
  },
  {
    icon: Landmark,
    title: "Money transfers",
    period: "Calculator + global guide",
    description:
      "The real cost of moving money between countries — wire fees, FX margins, correspondent charges — and the transparent alternative.",
    items: ["Fee calculator", "Bank vs Wise comparisons", "Global remittances guide"],
  },
  {
    icon: TrendingUp,
    title: "Beginner investing",
    period: "Guide live now",
    description:
      "Your first broker as a newcomer: eligibility, safety checks, and simple setups — no day-trading fantasies, just the boring path that works.",
    items: ["Broker eligibility guides", "First portfolio basics", "Safety & regulation checks"],
  },
];

export function Pillars() {
  return (
    <section className="px-4 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Three pillars, one order of operations</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Most newcomers do these in the wrong order and pay for it for years. Banking first,
            transfers second, investing third.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map((p) => (
            <Card key={p.title} className="p-6">
              <div className="mb-3 grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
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
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <PiggyBank className="size-3.5 text-primary" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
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
          <Card className="p-6">
            <div className="mb-3 grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <ClipboardCheck className="size-5" aria-hidden />
            </div>
            <CardTitle className="text-base">Our testing method</CardTitle>
            <CardContent className="px-0 pt-3">
              <ol className="list-decimal space-y-2 pl-4 text-sm leading-6 text-muted-foreground">
                <li>We read the provider&apos;s official eligibility and pricing pages before writing a word.</li>
                <li>We open or simulate the account path ourselves, documenting each required document.</li>
                <li>Claims that change over time are dated, hedged, and re-checked every quarter.</li>
                <li>Corrections are published at the top of the affected guide, never silently.</li>
              </ol>
            </CardContent>
          </Card>

          <Card className="p-6">
            <div className="mb-3 grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <Landmark className="size-5" aria-hidden />
            </div>
            <CardTitle className="text-base">Affiliate disclosure</CardTitle>
            <CardContent className="px-0 pt-3">
              <p className="text-sm leading-6 text-muted-foreground">{FTC_DISCLOSURE}</p>
            </CardContent>
          </Card>

          <Card className="p-6">
            <div className="mb-3 grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <BookOpen className="size-5" aria-hidden />
            </div>
            <CardTitle className="text-base">Editorial policy</CardTitle>
            <CardContent className="px-0 pt-3">
              <p className="text-sm leading-6 text-muted-foreground">
                Rankings are driven by eligibility clarity, total cost and newcomer-friendliness —
                never by commission size. We do not publish paid placements, and we do not give
                personalized financial advice. {NO_ADVICE_NOTICE}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-4 p-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
              {SITE.author.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold">{SITE.author}</p>
              <p className="mt-0.5 text-sm leading-6 text-muted-foreground">
                {SITE.name} is an independent publisher built by people who went through the
                &quot;no credit history, no local bank, no idea where to start&quot; phase themselves.
                Everything published here follows the method above — and readers can challenge any
                guide by replying to the newsletter.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

export function Footer({ onNavigate }: { onNavigate: (id: string) => void }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t bg-background px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="" aria-hidden className="size-8 shrink-0" />
              <p className="font-bold">{SITE.name}</p>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{SITE.tagline}.</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {FTC_DISCLOSURE}
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-1.5 text-sm" aria-label="Footer navigation">
            {SITE && NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => onNavigate(l.id)}
                className="text-left text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </button>
            ))}
            <Link
              href="/how-we-test"
              className="text-left text-muted-foreground transition-colors hover:text-foreground"
            >
              Editorial policy
            </Link>
            <Link
              href="/how-we-test"
              className="text-left text-muted-foreground transition-colors hover:text-foreground"
            >
              Affiliate disclosure
            </Link>
            <a
              href="/privacy"
              className="text-left text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy Policy
            </a>
          </nav>
        </div>
        <Separator className="my-5" />
        <p className="text-center text-xs text-muted-foreground">
          © {year} {SITE.name}. Independent publisher — not a bank, broker or financial adviser.
          Content is for information only.
        </p>
      </div>
    </footer>
  );
}

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "calculator", label: "Fee calculator" },
  { id: "guides", label: "Guides" },
  { id: "newsletter", label: "Newsletter" },
];
