"use client";

// FILE LOCATION: src/components/site/header.tsx — shared sticky header for ALL pages.
// Single sticky bar: gradient hairline on top, animated underlines on desktop links,
// emerald "Free Starter Kit" CTA (→ email signup, never a direct file download),
// dark-mode toggle, and the 3-bar hidden menu on EVERY viewport (drawer with the
// full sitemap: sections, country stacks, legal).
// Homepage mode (onNavigate + activeSection): smooth-scrolls to sections.
// Page mode (no props): plain links.
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Compass,
  FileText,
  Gift,
  MapPin,
  Menu,
  Moon,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "next-themes";
import { NAV_ITEMS, SITE } from "@/lib/data/site";

type Props = {
  onNavigate?: (sectionId: string) => void;
  activeSection?: string;
};

/** Page-mode hrefs for the main nav items (homepage mode uses onNavigate instead). */
const NAV_HREFS: Record<string, string> = {
  home: "/",
  finder: "/finder",
  calculator: "/#calculator",
  guides: "/guides",
  "money-stacks": "/money-stack",
  trust: "/how-we-test",
  newsletter: "/#newsletter",
};

const COUNTRY_LINKS = [
  { label: "United States", href: "/money-stack/usa" },
  { label: "United Kingdom", href: "/money-stack/uk" },
  { label: "Germany", href: "/money-stack/germany" },
  { label: "France", href: "/money-stack/france" },
  { label: "Netherlands", href: "/money-stack/netherlands" },
  { label: "Spain", href: "/money-stack/spain" },
  { label: "Ireland", href: "/money-stack/ireland" },
];

export function SiteHeader({ onNavigate, activeSection }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setTheme } = useTheme();

  // Distinguished "lifted" shadow once the visitor starts scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const homeMode = typeof onNavigate === "function";

  const go = (id: string) => {
    setOpen(false);
    onNavigate?.(id);
  };

  /** Homepage: scroll to the Starter Kit signup card and focus the email
   *  field — this is what the green header CTA and the gift badge do. */
  const goToSignup = () => {
    setOpen(false);
    document
      .getElementById("starter-kit")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      (document.getElementById("starter-kit-email") as HTMLInputElement | null)?.focus({
        preventScroll: true,
      });
    }, 500);
  };

  const navLinkClass =
    "nav-link whitespace-nowrap rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground lg:px-2.5 xl:px-3";

  const renderNavItem = (item: (typeof NAV_ITEMS)[number], isDrawer: boolean, idx: number) => {
    const delay = { animationDelay: `${120 + idx * 40}ms` };
    const itemClass = isDrawer
      ? "drawer-item flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent"
      : navLinkClass;

    if (item.id === "trust") {
      return (
        <Link key={item.id} href="/how-we-test" onClick={() => setOpen(false)} className={itemClass} style={isDrawer ? delay : undefined}>
          {item.label}
        </Link>
      );
    }
    if (item.id === "finder") {
      // Same neutral, theme-aware styling as every other nav item (text +
      // muted color that flips correctly in dark mode, and a plain
      // translatable label — see site.ts) so the menu stays consistent;
      // only the href differs (Money Finder is its own page, not a homepage
      // section).
      return (
        <Link key={item.id} href="/finder" onClick={() => setOpen(false)} className={itemClass} style={isDrawer ? delay : undefined}>
          {item.label}
        </Link>
      );
    }
    if (homeMode && !isDrawer) {
      return (
        <button
          key={item.id}
          onClick={() => go(item.id)}
          className={`${navLinkClass} ${activeSection === item.id ? "bg-accent font-medium text-accent-foreground" : ""}`}
          data-active={activeSection === item.id ? "true" : undefined}
          aria-current={activeSection === item.id ? "true" : undefined}
        >
          {item.label}
        </button>
      );
    }
    return (
      <Link key={item.id} href={NAV_HREFS[item.id]} onClick={() => setOpen(false)} className={itemClass} style={isDrawer ? delay : undefined}>
        {item.label}
      </Link>
    );
  };

  return (
    <>
      {/* ── Sticky navigation bar — always at the top of every page ───────── */}
      <div
        className={`sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-15px_rgba(6,43,29,0.35)]" : ""
        }`}
      >
        {/* Brand gradient hairline (echo of the footer emerald strip) */}
        <div aria-hidden className="h-0.5 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]" />
        {/* Homepage: slightly wider bar (max-w-7xl) so the full horizontal menu
            fits without clipping; other pages keep the classic max-w-6xl. */}
        <div
          className={`mx-auto flex h-16 ${
            homeMode ? "max-w-7xl" : "max-w-6xl"
          } items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4`}
        >
          <button
            onClick={() => (homeMode ? go("home") : undefined)}
            className="group flex min-w-0 items-center gap-2.5 font-bold tracking-tight"
            aria-label={`${SITE.name} — go to top`}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/25 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 sm:size-10">
              <img src="/logo.svg" alt="" aria-hidden className="size-6 shrink-0 sm:size-8" />
            </span>
            <span className="min-w-0 whitespace-nowrap text-[15px] sm:text-lg">{SITE.name}</span>
          </button>

          {/* Homepage: the horizontal menu stays visible (md+) for easy access,
              horizontally scrollable below xl so every item remains reachable.
              Other pages keep the xl-only menu with the 3-bar drawer. */}
          <nav
            className={
              homeMode
                ? "no-scrollbar hidden min-w-0 flex-1 items-center gap-0.5 overflow-x-auto md:flex xl:justify-center"
                : "hidden items-center gap-0.5 xl:flex"
            }
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => renderNavItem(item, false, 0))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              className="size-10 sm:size-9"
              aria-label="Toggle dark mode"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            >
              <Sun className="size-4 dark:hidden" aria-hidden />
              <Moon className="size-4 hidden dark:block" aria-hidden />
            </Button>
            {/* Mobile-only compact gift badge: below sm the green CTA is hidden,
                so phones had no visible spotlight target — the bip played with
                nothing to point at. This badge carries the same golden halo +
                wiggle cue (kit-spot classes, see starter-kit-spotlight) and a
                one-tap route to the signup card. Desktop keeps the full CTA. */}
            <div className="kit-spot-target relative flex rounded-full sm:hidden">
              {homeMode ? (
                <button
                  type="button"
                  data-starter-kit-cta
                  onClick={goToSignup}
                  aria-label="Open the free Starter Kit signup"
                  title="Free Starter Kit"
                  className="kit-spot-gift grid size-10 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-[#FFB900] text-[#7A3E00] shadow-md ring-2 ring-amber-200/80 transition-transform active:scale-95"
                >
                  <Gift className="size-5" aria-hidden />
                </button>
              ) : (
                <Link
                  href="/#newsletter"
                  data-starter-kit-cta
                  aria-label="Open the free Starter Kit signup"
                  title="Free Starter Kit"
                  className="kit-spot-gift grid size-10 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-[#FFB900] text-[#7A3E00] shadow-md ring-2 ring-amber-200/80 transition-transform active:scale-95"
                >
                  <Gift className="size-5" aria-hidden />
                </Link>
              )}
            </div>
            {homeMode ? (
              <div className="kit-spot-target relative hidden items-center gap-1.5 rounded-lg sm:flex">
                <Button
                  size="sm"
                  data-starter-kit-cta
                  className="btn-shine h-9 px-3.5 text-white shadow-md shadow-primary/25 transition-transform hover:scale-[1.03] bg-gradient-to-r from-[#00AE78] to-[#007A4C]"
                  onClick={goToSignup}
                >
                  Free Starter Kit
                </Button>
                {/* Gift badge right next to the green button — the golden cue
                    that wiggles under the spotlight (see starter-kit-spotlight).
                    Same action as the button, bigger click target. */}
                <button
                  type="button"
                  data-starter-kit-cta
                  onClick={goToSignup}
                  aria-label="Open the free Starter Kit signup"
                  title="Free Starter Kit"
                  className="kit-spot-gift grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-[#FFB900] text-[#7A3E00] shadow-md ring-2 ring-amber-200/80 transition-transform hover:scale-110"
                >
                  <Gift className="size-4" aria-hidden />
                </button>
              </div>
            ) : (
              <div className="kit-spot-target relative hidden items-center gap-1.5 rounded-lg sm:flex">
                <Button
                  size="sm"
                  className="btn-shine h-9 px-3.5 text-white shadow-md shadow-primary/25 transition-transform hover:scale-[1.03] bg-gradient-to-r from-[#00AE78] to-[#007A4C]"
                  asChild
                >
                  <Link href="/#starter-kit" data-starter-kit-cta>
                    Free Starter Kit
                  </Link>
                </Button>
                <Link
                  href="/#starter-kit"
                  data-starter-kit-cta
                  aria-label="Open the free Starter Kit signup"
                  title="Free Starter Kit"
                  className="kit-spot-gift grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-[#FFB900] text-[#7A3E00] shadow-md ring-2 ring-amber-200/80 transition-transform hover:scale-110"
                >
                  <Gift className="size-4" aria-hidden />
                </Link>
              </div>
            )}
            {/* 3-bar hidden menu — present on EVERY page, EVERY viewport */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-10 transition-transform hover:scale-110"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 overflow-y-auto p-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation menu</SheetDescription>
                <div className="bg-gradient-to-br from-[#062B1D] via-[#0A3D2A] to-[#062B1D] px-5 py-6 text-white">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/25">
                      <img src="/logo.svg" alt="" aria-hidden className="size-8" />
                    </span>
                    <div>
                      <p className="text-sm font-bold">{SITE.name}</p>
                      <p className="text-[11px] text-[#C9E5D6]">Your money life, in the right order</p>
                    </div>
                  </div>
                </div>

                <nav className="flex flex-col gap-1 px-3 py-4" aria-label="Site menu">
                  <p className="drawer-item px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" style={{ animationDelay: "80ms" }}>
                    <Compass className="mr-1.5 inline size-3.5 text-primary" aria-hidden />
                    Explore
                  </p>
                  {NAV_ITEMS.map((item, i) => renderNavItem(item, true, i))}

                  <p className="drawer-item mt-3 px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" style={{ animationDelay: "420ms" }}>
                    <MapPin className="mr-1.5 inline size-3.5 text-primary" aria-hidden />
                    Money stacks by country
                  </p>
                  {COUNTRY_LINKS.map((c, i) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      onClick={() => setOpen(false)}
                      className="drawer-item flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      style={{ animationDelay: `${460 + i * 35}ms` }}
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden />
                      {c.label}
                    </Link>
                  ))}

                  <p className="drawer-item mt-3 px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground" style={{ animationDelay: "740ms" }}>
                    <FileText className="mr-1.5 inline size-3.5 text-primary" aria-hidden />
                    More
                  </p>
                  <Link
                    href="/privacy"
                    onClick={() => setOpen(false)}
                    className="drawer-item flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    style={{ animationDelay: "780ms" }}
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden />
                    Privacy policy
                  </Link>

                  <div className="drawer-item mt-4 border-t pt-4" style={{ animationDelay: "840ms" }}>
                    {homeMode ? (
                      <Button
                        data-starter-kit-cta
                        className="kit-spot-target btn-shine h-11 w-full gap-1.5 rounded-lg bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-white shadow-md shadow-primary/25"
                        onClick={() => {
                          setOpen(false);
                          document
                            .getElementById("starter-kit")
                            ?.scrollIntoView({ behavior: "smooth", block: "center" });
                          window.setTimeout(() => {
                            (document.getElementById("starter-kit-email") as HTMLInputElement | null)?.focus({
                              preventScroll: true,
                            });
                          }, 500);
                        }}
                      >
                        <Gift className="size-4" aria-hidden />
                        Get the free Starter Kit
                        <ArrowRight className="size-4" aria-hidden />
                      </Button>
                    ) : (
                      <Button
                        className="kit-spot-target btn-shine h-11 w-full gap-1.5 rounded-lg bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-white shadow-md shadow-primary/25"
                        asChild
                      >
                        <Link href="/#starter-kit" onClick={() => setOpen(false)} data-starter-kit-cta>
                          <Gift className="size-4" aria-hidden />
                          Get the free Starter Kit
                          <ArrowRight className="size-4" aria-hidden />
                        </Link>
                      </Button>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </>
  );
}

// Backwards-compatible name used by the homepage composition.
export { SiteHeader as Header };
