"use client";

// FILE LOCATION: src/components/site/header.tsx — shared sticky header for ALL pages.
// Five top-level dropdown menus (Home / Tools / Guides / Money Stacks / About) so the
// bar stays light while every page remains one click away — see NAV_MENUS in
// src/lib/data/site.ts. "Home" lists every homepage section: on the homepage these
// smooth-scroll (onNavigate); on other pages they are plain /#section links.
// The 3-bar drawer mirrors the same five groups on every viewport. Emerald
// "Free Starter Kit" CTA (→ email signup), dark-mode toggle, golden gift badge.
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Gift, Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "next-themes";
import { NAV_MENUS, SITE, type NavChild } from "@/lib/data/site";
import { CountryFlag } from "./country-flag";

type Props = {
  onNavigate?: (sectionId: string) => void;
  activeSection?: string;
};

/** In page mode, homepage sections become /#section anchor links. */
function childHref(child: NavChild): string {
  if (child.href) return child.href;
  return `/#${child.sectionId ?? "home"}`;
}

export function SiteHeader({ onNavigate, activeSection }: Props) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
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

  const closeAll = () => {
    setOpenMenu(null);
    setOpen(false);
  };

  const go = (id: string) => {
    closeAll();
    onNavigate?.(id);
  };

  /** Homepage: scroll to the Starter Kit signup card and focus the email field. */
  const goToSignup = () => {
    closeAll();
    document
      .getElementById("starter-kit")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      (document.getElementById("starter-kit-email") as HTMLInputElement | null)?.focus({
        preventScroll: true,
      });
    }, 500);
  };

  /** Is one of this menu's homepage sections currently in view? (scroll-spy glow) */
  const menuActive = (menuId: string) =>
    homeMode &&
    (NAV_MENUS.find((m) => m.id === menuId)?.children.some((c) => c.sectionId === activeSection) ??
      false);

  /** Country menu children carry a flag; homepage sections keep the simple dot. */
  const childDot = (child: NavChild) =>
    child.flag ? (
      <CountryFlag code={child.flag} size={14} />
    ) : (
      <span className="size-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden />
    );

  const renderChild = (menuId: string, child: NavChild) => {
    const base =
      "flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";
    if (homeMode && child.sectionId) {
      return (
        <button
          key={`${menuId}-${child.label}`}
          type="button"
          onClick={() => go(child.sectionId as string)}
          className={base}
        >
          {childDot(child)}
          {child.label}
        </button>
      );
    }
    return (
      <Link
        key={`${menuId}-${child.label}`}
        href={childHref(child)}
        onClick={closeAll}
        className={base}
      >
        <span className="size-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden />
        {child.label}
      </Link>
    );
  };

  const renderTopMenu = (menu: (typeof NAV_MENUS)[number]) => {
    const isOpen = openMenu === menu.id;
    const isActive = menuActive(menu.id);
    return (
      <div
        key={menu.id}
        className="relative"
        onMouseEnter={() => setOpenMenu(menu.id)}
        onMouseLeave={() => setOpenMenu((cur) => (cur === menu.id ? null : cur))}
      >
        <button
          type="button"
          onClick={() => setOpenMenu(isOpen ? null : menu.id)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpenMenu(null);
          }}
          aria-haspopup="true"
          aria-expanded={isOpen}
          className={`flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors lg:px-3 ${
            isActive
              ? "bg-accent font-medium text-accent-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          {menu.label}
          <ChevronDown
            className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>
        <div
          className={`absolute left-0 top-full z-50 mt-1 w-60 rounded-xl border bg-popover p-1.5 shadow-xl transition-all duration-150 ${
            isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
          }`}
        >
          {menu.children.map((child) => renderChild(menu.id, child))}
        </div>
      </div>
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
        <div
          className={`mx-auto flex h-16 ${
            homeMode ? "max-w-7xl" : "max-w-6xl"
          } items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4`}
        >
          <button
            onClick={() => (homeMode ? go("home") : undefined)}
            className="group -my-1.5 flex min-w-0 items-center gap-2.5 py-1.5 font-bold tracking-tight"
            aria-label={`${SITE.name} — go to top`}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/25 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 sm:size-10">
              <img src="/logo.svg" alt="" aria-hidden className="size-6 shrink-0 sm:size-8" />
            </span>
            <span className="min-w-0 whitespace-nowrap text-[15px] sm:text-lg">{SITE.name}</span>
          </button>

          {/* Desktop dropdown menus (md+): five light top-level items. */}
          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 md:flex"
            aria-label="Main navigation"
          >
            {NAV_MENUS.map(renderTopMenu)}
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

                {/* The drawer mirrors the five desktop dropdown groups. */}
                <nav className="flex flex-col gap-1 px-3 py-4" aria-label="Site menu">
                  {NAV_MENUS.map((menu, mi) => (
                    <div key={menu.id}>
                      <p
                        className="drawer-item px-3 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground first:pt-1"
                        style={{ animationDelay: `${100 + mi * 60}ms` }}
                      >
                        {menu.label}
                      </p>
                      {menu.children.map((child, ci) => {
                        const delay = `${180 + mi * 60 + ci * 30}ms`;
                        if (homeMode && child.sectionId) {
                          return (
                            <button
                              key={`${menu.id}-${child.label}`}
                              type="button"
                              onClick={() => go(child.sectionId as string)}
                              className="drawer-item flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                              style={{ animationDelay: delay }}
                            >
                              {childDot(child)}
                              {child.label}
                            </button>
                          );
                        }
                        return (
                          <Link
                            key={`${menu.id}-${child.label}`}
                            href={childHref(child)}
                            onClick={closeAll}
                            className="drawer-item flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            style={{ animationDelay: delay }}
                          >
                            {childDot(child)}
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  ))}

                  <div className="drawer-item mt-4 border-t pt-4" style={{ animationDelay: "700ms" }}>
                    {homeMode ? (
                      <Button
                        data-starter-kit-cta
                        className="kit-spot-target btn-shine h-11 w-full gap-1.5 rounded-lg bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-white shadow-md shadow-primary/25"
                        onClick={goToSignup}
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
                        <Link href="/#starter-kit" onClick={closeAll} data-starter-kit-cta>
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
