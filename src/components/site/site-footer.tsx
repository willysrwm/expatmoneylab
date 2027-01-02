"use client";

// FILE LOCATION: src/components/site/site-footer.tsx
// Bi-color site-wide footer, used by the homepage AND every other page.
// Block 1 — deep forest green, three compact full-width rows (no dead space):
//   Row A — horizontal brand band: logo · tagline + trust line · CTA button
//   Row B — three balanced link columns (Explore / Company / Legal)
//   Row C — full-width legal strip
//   + decorative globe watermark echoing the logo.
// Block 2 — bright emerald strip: copyright + no-advice line.
// A thin yellow→emerald hairline sits on top of the whole footer.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/data/site";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";

type FooterLinkDef = {
  label: string;
  href: string;
  /** When set AND onNavigate is provided (homepage), smooth-scroll to the section instead of navigating. */
  sectionId?: string;
};

const EXPLORE_LINKS: FooterLinkDef[] = [
  // Same translatable wording as the header nav (Google Translate leaves the
  // Title-Case product name "Money Finder" in English; see site.ts).
  { label: "Solution Finder", href: "/solution-finder" },
  { label: "Find my setup", href: "/finder" },
  { label: "Receiving details finder", href: "/receive" },
  { label: "Fee calculator", href: "/#calculator", sectionId: "calculator" },
  { label: "Compare credit cards", href: "/credit-cards" },
  { label: "Compare savings accounts", href: "/savings-accounts" },
  { label: "Compare personal loans", href: "/loans" },
  { label: "Mortgage rules & calculator", href: "/mortgage" },
  { label: "Guides", href: "/guides", sectionId: "guides" },
  { label: "Money Stacks", href: "/money-stack", sectionId: "money-stacks" },
  { label: "Data & Stats", href: "/stats", sectionId: "stats" },
];

const COMPANY_LINKS: FooterLinkDef[] = [
  { label: "How we test", href: "/how-we-test" },
  // The big green "Get the free Starter Kit" CTA (next to the brand) and this
  // Newsletter link are the only kit entry points — both go through the email
  // signup, never a direct file download (PDF offered after subscribing).
  { label: "Newsletter", href: "/#newsletter", sectionId: "newsletter" },
];

const LEGAL_LINKS: FooterLinkDef[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Affiliate disclosure", href: "/how-we-test" },
  { label: "Editorial policy", href: "/how-we-test" },
];

function FooterLink({
  link,
  onNavigate,
}: {
  link: FooterLinkDef;
  onNavigate?: (id: string) => void;
}) {
  const cls =
    "inline-block -my-2 py-2 text-sm text-[#C9E5D6] underline-offset-4 transition-colors hover:text-white hover:underline";
  if (onNavigate && link.sectionId) {
    const sectionId: string = link.sectionId;
    return (
      <button onClick={() => onNavigate(sectionId)} className={`${cls} text-left`}>
        {link.label}
      </button>
    );
  }
  return (
    <Link href={link.href} className={cls}>
      {link.label}
    </Link>
  );
}

function LinkColumn({
  title,
  links,
  onNavigate,
}: {
  title: string;
  links: FooterLinkDef[];
  onNavigate?: (id: string) => void;
}) {
  return (
    <nav aria-label={`${title} — footer`} className="space-y-2.5">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7EE0B0]">{title}</p>
      <ul className="space-y-1.5">
        {links.map((l) => (
          <li key={l.label}>
            <FooterLink link={l} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

const CTA_CLASS =
  "inline-flex h-10 shrink-0 items-center gap-2 rounded-md border border-[#7EE0B0]/50 bg-white/5 px-4 text-sm font-semibold text-[#7EE0B0] transition-colors hover:bg-white/10 hover:text-white";

function StarterKitCta({ onNavigate }: { onNavigate?: (id: string) => void }) {
  const label = (
    <>
      Get the free Starter Kit
      <ArrowRight className="size-4" aria-hidden />
    </>
  );
  if (onNavigate) {
    return (
      <button onClick={() => onNavigate("newsletter")} className={CTA_CLASS}>
        {label}
      </button>
    );
  }
  return (
    <Link href="/#newsletter" className={CTA_CLASS}>
      {label}
    </Link>
  );
}

export function SiteFooter({ onNavigate }: { onNavigate?: (id: string) => void }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto">
      {/* Brand hairline: yellow coin → emerald gradient */}
      <div
        aria-hidden
        className="h-1 w-full bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C]"
      />

      {/* ── Block 1 : deep forest green ─────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#062B1D] px-4 py-8">
        {/* Decorations: soft brand glows + globe watermark (echo of the logo mark) */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(55%_70%_at_88%_8%,rgba(0,174,120,0.22),transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(40%_55%_at_5%_95%,rgba(255,185,0,0.10),transparent_60%)]" />
          <svg
            className="absolute -bottom-14 -right-16 h-[340px] w-[340px]"
            viewBox="0 0 512 512"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.07"
            strokeWidth="13"
          >
            <circle cx="256" cy="248" r="138" />
            <ellipse cx="256" cy="248" rx="60" ry="138" />
            <ellipse cx="256" cy="248" rx="138" ry="60" />
          </svg>
          <svg
            className="absolute bottom-6 right-40 h-20 w-20"
            viewBox="0 0 72 72"
            fill="#FFB900"
            fillOpacity="0.14"
          >
            <circle cx="36" cy="36" r="34" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-6xl">
          {/* Row A — horizontal brand band: logo · tagline + trust · CTA */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-horizontal-dark.svg"
                alt="Expat Money Lab"
                className="h-auto w-52 max-w-full shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm leading-6 text-[#C9E5D6]">{SITE.tagline}.</p>
                <p className="mt-1.5 flex items-center gap-2 text-xs font-semibold text-[#FFD45C]">
                  <span
                    aria-hidden
                    className="inline-block size-2 shrink-0 rounded-full bg-[#FFB900]"
                  />
                  Trusted by readers landing in the US, UK &amp; EU
                </p>
              </div>
            </div>
            <StarterKitCta onNavigate={onNavigate} />
          </div>

          {/* Row B — three balanced link columns */}
          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
            <LinkColumn title="Explore" links={EXPLORE_LINKS} onNavigate={onNavigate} />
            <LinkColumn title="Company" links={COMPANY_LINKS} onNavigate={onNavigate} />
            <div className="col-span-2 sm:col-span-1">
              <LinkColumn title="Legal" links={LEGAL_LINKS} />
            </div>
          </div>

          {/* Row C — full-width legal strip */}
          <div className="mt-6 border-t border-white/10 pt-3.5">
            <p className="text-xs leading-[18px] text-[#8FC7AC]">
              {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
            </p>
          </div>
        </div>
      </div>

      {/* ── Block 2 : bright emerald strip ──────────────────────────── */}
      <div className="bg-[#00AE78] px-4 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] text-[#042518]">
        <div className="mx-auto flex max-w-6xl flex-col gap-1.5 text-xs font-semibold sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. Independent publisher — not a bank or financial adviser.
          </p>
          <p className="sm:text-right">
            Content is for information only. · Made for people starting fresh abroad.
          </p>
        </div>
      </div>
    </footer>
  );
}
