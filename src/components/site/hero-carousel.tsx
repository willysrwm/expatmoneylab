// FILE LOCATION: src/components/site/hero-carousel.tsx — homepage hero image carousel.
// Seven auto-rotating illustrations (public/hero-1..7.jpg). Mobile: full-bleed,
// 4/3 photos for maximum image size. Desktop: sits beside the headline at the
// native 7/4 ratio of the illustrations (no crop), vertically centered so the
// whole carousel stays visible on 14" laptop screens.
// Navigation: clickable dots at the bottom (no arrows, no counter) + touch swipe.
// Pauses on hover; disables auto-rotation when the user prefers reduced motion.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type HeroSlide = {
  src: string;
  alt: string;
  kicker: string;
  caption: string;
  cta: string;
  /** Homepage section to smooth-scroll to (used when onNavigate is provided). */
  targetId?: string;
  /** Fallback page link when there is no scroll handler (kept for reuse on other pages). */
  href: string;
};

const SLIDES: HeroSlide[] = [
  {
    src: "/hero-1.jpg",
    alt: "Illustration of a newcomer arriving in a new city with a banking app on their phone",
    kicker: "Start from zero",
    caption: "Open accounts without a credit history",
    cta: "Find my money stack",
    targetId: "money-stacks",
    href: "/money-stack",
  },
  {
    src: "/hero-4.jpg",
    alt: "Illustration of a newcomer setting up an account on a laptop, suitcase beside the desk",
    kicker: "Banking first",
    caption: "Newcomer-friendly accounts, in the right order",
    cta: "Read the guides",
    targetId: "guides",
    href: "/guides",
  },
  {
    src: "/hero-2.jpg",
    alt: "Illustration of money being sent across the globe to family",
    kicker: "Send money home",
    caption: "See the real cost of every corridor",
    cta: "Check my fees",
    targetId: "calculator",
    href: "/#calculator",
  },
  {
    src: "/hero-5.jpg",
    alt: "Illustration of two phones transferring money across a globe with a paper plane",
    kicker: "Stop overpaying",
    caption: "Compare the full cost before you send",
    cta: "Open the calculator",
    targetId: "calculator",
    href: "/#calculator",
  },
  {
    src: "/hero-3.jpg",
    alt: "Illustration of multi-currency cards, coins and a growing plant",
    kicker: "Grow it, slowly",
    caption: "Beginner-safe investing setups",
    cta: "Investing guides",
    targetId: "guides",
    href: "/guides",
  },
  {
    src: "/hero-6.jpg",
    alt: "Illustration of a beginner investor growing savings with a piggy bank and rising chart",
    kicker: "Invest for real",
    caption: "Your first broker, safety-checked",
    cta: "How we choose",
    href: "/how-we-test",
  },
  {
    src: "/hero-7.jpg",
    alt: "Illustration of a world map with guidebooks and cards for the US, UK and EU",
    kicker: "Your country stack",
    caption: "The exact order for your country",
    cta: "Get my plan",
    targetId: "money-stacks",
    href: "/money-stack",
  },
];

const ROTATE_MS = 5500;
/** Minimum horizontal swipe distance (px) that triggers prev/next on touch devices. */
const SWIPE_THRESHOLD_PX = 48;

export function HeroCarousel({ onNavigate }: { onNavigate?: (id: string) => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useRef(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.current = mq.matches;
  }, []);

  const next = useCallback(() => setIndex((i) => (i + 1) % SLIDES.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length), []);
  const goTo = useCallback((i: number) => setIndex(i), []);

  // Auto-rotation — restarting on every manual navigation (index in deps) so the
  // timer feels fair: after tapping a dot or swiping, the next auto-slide comes
  // 5.5 s later.
  useEffect(() => {
    if (paused || reduceMotion.current) return;
    const id = setInterval(next, ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, next, index]);

  const slide = SLIDES[index];
  const slideCta = slide.targetId && onNavigate ? (
    <button
      type="button"
      onClick={() => onNavigate(slide.targetId as string)}
      className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-[#062B1D] sm:px-3.5 sm:py-1.5 sm:text-sm"
    >
      {slide.cta}
      <ArrowRight className="size-3.5 sm:size-4" aria-hidden />
    </button>
  ) : (
    <Link
      href={slide.href}
      className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-[#062B1D] sm:px-3.5 sm:py-1.5 sm:text-sm"
    >
      {slide.cta}
      <ArrowRight className="size-3.5 sm:size-4" aria-hidden />
    </Link>
  );

  return (
    <div
      className="group relative w-full overflow-hidden rounded-none bg-card shadow-none ring-0 sm:rounded-2xl sm:border sm:shadow-xl sm:ring-1 sm:ring-black/5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        setPaused(false);
        if (start === null) return;
        const dx = e.changedTouches[0].clientX - start;
        if (Math.abs(dx) >= SWIPE_THRESHOLD_PX) {
          if (dx < 0) next();
          else prev();
        }
      }}
      role="region"
      aria-label="Featured topics carousel"
      aria-roledescription="carousel"
    >
      {/* Mobile: 4/3 full-bleed (bigger photos). Desktop: native 7/4, beside the headline. */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[7/4]">
        {SLIDES.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading={i === 0 ? "eager" : "lazy"}
            aria-hidden={i !== index}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Caption + call-to-action for the CURRENT slide only */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-12 pb-11 text-white sm:p-6 sm:pt-16 sm:pb-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7EE0B0] sm:text-xs">
            {slide.kicker}
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="text-sm font-semibold sm:text-lg sm:text-xl">{slide.caption}</p>
            {slideCta}
          </div>
        </div>

        {/* Clickable dots — bottom center, no arrows, no numeric counter */}
        <div className="absolute inset-x-0 bottom-2.5 z-10 flex items-center justify-center gap-2 sm:bottom-3">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show slide ${i + 1}: ${s.kicker}`}
              aria-current={i === index ? "true" : undefined}
              className={`rounded-full transition-all duration-200 ${
                i === index
                  ? "h-2.5 w-2.5 bg-[#FFB900]"
                  : "size-2 bg-white/45 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
