"use client";

// FILE LOCATION: src/components/site/header.tsx — homepage header.
// Two stacked parts: a non-sticky emerald announcement bar (free Starter Kit PDF)
// and the sticky navigation bar below it (it stays pinned once you scroll past
// the announcement). "How We Test" links to /how-we-test instead of scrolling.
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Gift, Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "next-themes";
import { NAV_ITEMS, SITE } from "@/lib/data/site";

type Props = {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
};

export function Header({ onNavigate, activeSection }: Props) {
  const [open, setOpen] = useState(false);
  const { setTheme } = useTheme();

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  const navClass = "whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground xl:px-3";

  return (
    <>
      {/* ── Announcement bar (scrolls away) ─────────────────────────────── */}
      <div className="bg-[#00AE78] px-4 text-[#042518]">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-center gap-2 text-xs font-semibold sm:text-[13px]">
          <Gift className="size-3.5 shrink-0" aria-hidden />
          <p className="truncate">
            Free 2026 Starter Kit — the exact order to set up your money abroad
          </p>
          <Link
            href="/Expat_Money_Starter_Kit.pdf"
            className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#042518] px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#0A3D2A]"
          >
            Download
            <ArrowRight className="size-3" aria-hidden />
          </Link>
        </div>
      </div>

      {/* ── Sticky navigation bar ───────────────────────────────────────── */}
      <div className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <button
            onClick={() => go("home")}
            className="flex items-center gap-2 font-bold tracking-tight"
            aria-label={`${SITE.name} — go to top`}
          >
            <img src="/logo.svg" alt="" aria-hidden className="size-9 shrink-0" />
            <span className="whitespace-nowrap text-base sm:text-lg">{SITE.name}</span>
          </button>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) =>
              item.id === "trust" ? (
                <Link
                  key={item.id}
                  href="/how-we-test"
                  className={navClass + " text-muted-foreground"}
                >
                  {item.label}
                </Link>
              ) : item.id === "finder" ? (
                <Link
                  key={item.id}
                  href="/finder"
                  className="whitespace-nowrap rounded-md bg-primary/10 px-2.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20 xl:px-3"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground xl:px-3 ${
                    activeSection === item.id ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground"
                  }`}
                  aria-current={activeSection === item.id ? "true" : undefined}
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle dark mode"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            >
              <Sun className="size-4 dark:hidden" aria-hidden />
              <Moon className="size-4 hidden dark:block" aria-hidden />
            </Button>
            <Button
              size="sm"
              className="hidden h-9 gap-1.5 px-3.5 sm:inline-flex"
              onClick={() => go("newsletter")}
            >
              <Gift className="size-4" aria-hidden />
              Free Starter Kit
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile navigation">
                  {NAV_ITEMS.map((item) =>
                    item.id === "trust" ? (
                      <Link
                        key={item.id}
                        href="/how-we-test"
                        onClick={() => setOpen(false)}
                        className="rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent"
                      >
                        {item.label}
                      </Link>
                    ) : item.id === "finder" ? (
                      <Link
                        key={item.id}
                        href="/finder"
                        onClick={() => setOpen(false)}
                        className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-primary transition-colors hover:bg-accent"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        key={item.id}
                        onClick={() => go(item.id)}
                        className={`rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent ${
                          activeSection === item.id ? "bg-accent font-medium" : ""
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </>
  );
}
