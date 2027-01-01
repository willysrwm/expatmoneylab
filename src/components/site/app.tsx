// FILE LOCATION: src/components/site/app.tsx — homepage composition only.
// The "How We Test" section now lives on its own page (/how-we-test) — do NOT
// re-add TrustSection here; the homepage stays spacious by design.
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "./header";
import { Hero, Pillars, Footer, SolutionFinderSection } from "./sections";
import { Reveal } from "./reveal";
import { CalculatorSection } from "./calculator";
import { CompareHub } from "./compare/compare-hub";
import { GuidesSection } from "./guides";
import { MoneyStacksSection } from "./money-stacks";
import { StatsSummary } from "./stats-summary";
import { NewsletterSection } from "./newsletter";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  }, []);

  // Track which section is in view (scroll spy) — these ids match the homepage
  // section elements AND the "Home" dropdown children in NAV_MENUS (site.ts).
  useEffect(() => {
    const ids = ["home", "pillars", "calculator", "compare", "solutions", "guides", "money-stacks", "stats", "newsletter"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onNavigate={scrollToSection} activeSection={activeSection} />
      <main className="flex-1">
        <Hero onNavigate={scrollToSection} />
        <Pillars />
        <CalculatorSection />
        <CompareHub />
        <div className="px-4 pb-10">
          <Reveal>
          <div className="card-lift relative mx-auto max-w-3xl overflow-hidden rounded-xl border border-primary/30 bg-primary/5 p-6 text-center sm:p-8">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C] opacity-80" />
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">New</p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">
              Not sure where to start?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Answer 4 quick questions and get a personalized money stack: the account to open
              first, the cheapest way to receive or send money, and the guides that match your
              situation.
            </p>
            <Link
              href="/finder"
              className="btn-shine mt-4 inline-flex h-11 items-center justify-center rounded-md bg-gradient-to-r from-[#00AE78] to-[#007A4C] px-6 text-sm font-medium text-white shadow-md shadow-primary/25 transition-transform hover:scale-[1.03]"
            >
              Take the 60-second Money Finder
            </Link>
          </div>
          </Reveal>
        </div>
        <SolutionFinderSection />
        <GuidesSection />
        <div className="px-4 pb-10 text-center">
          <Link
            href="/guides"
            className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Browse all guides on one page
          </Link>
        </div>
        <MoneyStacksSection />
        <StatsSummary />
        <NewsletterSection />
      </main>
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
