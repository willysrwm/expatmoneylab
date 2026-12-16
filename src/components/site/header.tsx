"use client";

// FILE LOCATION: src/components/site/header.tsx — sticky header for the homepage.
// "How We Test" links to the standalone page /how-we-test instead of scrolling.
import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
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

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
        <button
          onClick={() => go("home")}
          className="flex items-center gap-2 font-bold tracking-tight"
          aria-label={`${SITE.name} — go to top`}
        >
          <img src="/logo.svg" alt="" aria-hidden className="size-8 shrink-0" />
          <span className="text-sm sm:text-base">{SITE.name}</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) =>
            item.id === "trust" ? (
              <Link
                key={item.id}
                href="/how-we-test"
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </Link>
            ) : item.id === "finder" ? (
              <Link
                key={item.id}
                href="/finder"
                className="rounded-md bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground ${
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
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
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
    </header>
  );
}
