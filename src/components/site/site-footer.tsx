"use client";

// FILE LOCATION: src/components/site/site-footer.tsx
// Bi-color site-wide footer, used by the homepage AND every other page.
// Block 1 — deep forest green: brand column (logo, tagline, trust line, CTA)
//           + three link columns, then a FULL-WIDTH legal strip (no dead space),
//           decorative globe watermark echoing the logo.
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
  { label: "Home", href: "/", sectionId: "home" },
  { label: "Money Finder", href: "/finder" },
  { label: "Fee calculator", href: "/#calculator", sectionId: "calculator" },
  { label: "Guides", href: "/guides", sectionId: "guides" },
  { label: "Money Stacks", href: "/money-stack", sectionId: "money-stacks" },
];

const COMPANY_LINKS: FooterLinkDef[] = [
  { label: "How we test", href: "/how-we-test" },
  { label: "Newsletter — free Starter Kit", href: "/#newsletter", sectionId: "newsletter" },
  { label: "Privacy Policy", href: "/privacy" },
];

const LEGAL_LINKS: FooterLinkDef[] = [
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
    "text-sm text-[#C9E5D6] underline-offset-4 transition-colors hover:text-white hover:underline";
  if (onNavigate && link.sectionId) {
    return (
      <button onClick={() => onNavigate(link.sectionId)} className={`${cls} text-left`}>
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
    <nav aria-label={`${title} — footer`} className="space-y-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7EE0B0]">{title}</p>
      <ul className="space-y-2">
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
  "mt-5 inline-flex h-10 items-center gap-2 rounded-md border border-[#7EE0B0]/50 bg-white/5 px-4 text-sm font-semibold text-[#7EE0B0] transition-colors hover:bg-white/10 hover:text-white";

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
      <div className="relative overflow-hidden bg-[#062B1D] px-4 pb-12 pt-12 sm:pt-14">
        {/* Decorations: soft brand glows + globe watermark (echo of the logo mark) */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(55%_70%_at_88%_8%,rgba(0,174,120,0.22),transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(40%_55%_at_5%_95%,rgba(255,185,0,0.10),transparent_60%)]" />
          <svg
            className="absolute -bottom-24 -right-20 h-[440px] w-[440px]"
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
            className="absolute -bottom-4 right-40 h-24 w-24"
            viewBox="0 0 72 72"
            fill="#FFB900"
            fillOpacity="0.14"
          >
            <circle cx="36" cy="36" r="34" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.55fr_1fr_1fr_1fr]">
            {/* Brand column */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 lg:pr-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-horizontal-dark.svg"
                alt="Expat Money Lab"
                className="h-auto w-64 max-w-full"
              />
              <p className="mt-4 text-sm leading-6 text-[#C9E5D6]">{SITE.tagline}.</p>
              <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#FFD45C]">
                <span aria-hidden className="inline-block size-2 shrink-0 rounded-full bg-[#FFB900]" />
                Trusted by readers landing in the US, UK &amp; EU
              </p>
              <StarterKitCta onNavigate={onNavigate} />
            </div>

            <LinkColumn title="Explore" links={EXPLORE_LINKS} onNavigate={onNavigate} />
            <LinkColumn title="Company" links={COMPANY_LINKS} onNavigate={onNavigate} />
            <div className="col-span-2 sm:col-span-1">
              <LinkColumn title="Legal" links={LEGAL_LINKS} />
            </div>
          </div>

          {/* Full-width legal strip — fills the space below the columns */}
          <div className="mt-10 border-t border-white/10 pt-5">
            <p className="text-xs leading-5 text-[#8FC7AC]">
              {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
            </p>
          </div>
        </div>
      </div>

      {/* ── Block 2 : bright emerald strip ──────────────────────────── */}
      <div className="bg-[#00AE78] px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-[#042518]">
        <div className="mx-auto flex max-w-5xl flex-col gap-1.5 text-xs font-semibold sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. Independent publisher — not a bank, broker or financial adviser.
          </p>
          <p className="sm:text-right">
            Content is for information only. · Made for people starting fresh abroad.
          </p>
        </div>
      </div>
    </footer>
  );
}
