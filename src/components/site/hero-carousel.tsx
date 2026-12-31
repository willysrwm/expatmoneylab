// FILE LOCATION: src/components/site/hero-carousel.tsx — homepage full-width
// showcase carousel (GeniVexa-style: edge-to-edge photorealistic AI photos,
// dark gradient caption bottom-left, clickable dots bottom-center, and a
// "Pause slideshow" toggle bottom-right).
// Five auto-rotating photos (public/showcase/showcase-1..5.jpg), ~6 s each.
// Navigation: clickable dots + touch swipe + pause toggle; pauses on hover;
// disabled when the visitor prefers reduced motion.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";

type HeroSlide = {
  src: string;
  alt: string;
  kicker: string;
  caption: string;
  cta: string;
  /** Homepage section to smooth-scroll to (used when onNavigate is provided). */
  targetId?: string;
  /** Fallback page link when there is no scroll handler. */
  href: string;
};

const SLIDES: HeroSlide[] = [
  {
    src: "/showcase/showcase-1.jpg",
    alt: "A newcomer arriving at an international airport with a suitcase, passport and banking app on their phone",
    kicker: "Start from zero",
    caption: "Open real bank accounts abroad — no credit history needed",
    cta: "Find my money stack",
    targetId: "money-stacks",
    href: "/money-stack",
  },
  {
    src: "/showcase/showcase-2.jpg",
    alt: "A remote worker with a laptop in a cafe abroad, passport on the table",
    kicker: "Work from anywhere",
    caption: "Get paid across borders without losing 5–10% in fees",
    cta: "Read the payments guide",
    targetId: "guides",
    href: "/guides/get-paid-remote-work-anywhere",
  },
  {
    src: "/showcase/showcase-3.jpg",
    alt: "An international student with a backpack walking on a university campus, checking a smartphone",
    kicker: "Student life abroad",
    caption: "Make your budget go further in a new country",
    cta: "Open the fee calculator",
    targetId: "calculator",
    href: "/#calculator",
  },
  {
    src: "/showcase/showcase-4.jpg",
    alt: "Hands holding a smartphone sending money to family back home",
    kicker: "Send money home",
    caption: "See the real cost of every corridor before you send",
    cta: "Check my transfer fees",
    targetId: "calculator",
    href: "/#calculator",
  },
  {
    src: "/showcase/showcase-5.jpg",
    alt: "A calm home desk with a laptop showing simple investment charts and a small plant",
    kicker: "Grow it, slowly",
    caption: "Your first broker, safety-checked for beginners",
    cta: "Investing guides",
    targetId: "guides",
    href: "/guides/start-investing-small-amounts-newcomer-broker",
  },
  {
    src: "/showcase/showcase-6.jpg",
    alt: "A newcomer shaking hands with a bank advisor across a desk with account documents",
    kicker: "Banking, face to face",
    caption: "The exact documents to open your first account",
    cta: "Banking guides",
    targetId: "guides",
    href: "/guides/us-bank-account-new-arrivals-no-credit-history",
  },
  {
    src: "/showcase/showcase-7.jpg",
    alt: "A traveler paying with a contactless bank card at a colorful street market abroad",
    kicker: "Pay like a local",
    caption: "One multi-currency card, far fewer fees",
    cta: "Compare card setups",
    targetId: "guides",
    href: "/guides/multi-currency-account-digital-nomads",
  },
  {
    src: "/showcase/showcase-8.jpg",
    alt: "A relaxed visitor answering a short quiz on her smartphone on a sofa",
    kicker: "Find your path",
    caption: "Your personal money stack, in 60 seconds",
    cta: "Take the Money Finder",
    href: "/finder",
  },
];

const ROTATE_MS = 6000;
/** Minimum horizontal swipe distance (px) that triggers prev/next on touch devices. */
const SWIPE_THRESHOLD_PX = 48;

export function HeroCarousel({ onNavigate }: { onNavigate?: (id: string) => void }) {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const reduceMotion = useRef(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.current = mq.matches;
  }, []);

  const next = useCallback(() => setIndex((i) => (i + 1) % SLIDES.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length), []);
  const goTo = useCallback((i: number) => setIndex(i), []);

  const paused = userPaused || hoverPaused;

  // Auto-rotation — restarting on every manual navigation (index in deps) so the
  // timer feels fair: after tapping a dot or swiping, the next auto-slide comes
  // 6 s later.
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
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-[#062B1D] sm:px-3.5 sm:py-1.5 sm:text-sm"
    >
      {slide.cta}
      <ArrowRight className="size-3.5 sm:size-4" aria-hidden />
    </button>
  ) : (
    <Link
      href={slide.href}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-[#062B1D] sm:px-3.5 sm:py-1.5 sm:text-sm"
    >
      {slide.cta}
      <ArrowRight className="size-3.5 sm:size-4" aria-hidden />
    </Link>
  );

  return (
    <div
      className="group relative w-full overflow-hidden bg-[#062B1D]"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        if (start === null) return;
        const dx = e.changedTouches[0].clientX - start;
        if (Math.abs(dx) >= SWIPE_THRESHOLD_PX) {
          if (dx < 0) next();
          else prev();
        }
      }}
      role="region"
      aria-label="Featured topics slideshow"
      aria-roledescription="carousel"
    >
      {/* Full-bleed photo: taller on desktop like the GeniVexa hero band */}
      <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[540px]">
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

        {/* Caption + call-to-action for the CURRENT slide only (bottom-left) */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-16 pb-12 text-white sm:p-6 sm:pt-20 sm:pb-14 lg:px-10 lg:pb-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7EE0B0] sm:text-xs">
            {slide.kicker}
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="max-w-2xl text-base font-semibold sm:text-lg sm:text-xl lg:text-2xl">
              {slide.caption}
            </p>
            {slideCta}
          </div>
        </div>

        {/* Clickable dots — bottom center (GeniVexa-style). Each dot sits inside
            a 40px tap target (comfortable thumb zone) while the visible dot
            stays 8–10px, so thumbs never miss on phones. */}
        <div className="absolute inset-x-0 bottom-2 z-10 flex items-center justify-center gap-0.5 sm:bottom-4 sm:gap-1">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show slide ${i + 1}: ${s.kicker}`}
              aria-current={i === index ? "true" : undefined}
              className="flex size-10 items-center justify-center rounded-full"
            >
              <span
                className={`rounded-full transition-all duration-200 ${
                  i === index
                    ? "h-2.5 w-2.5 bg-[#FFB900]"
                    : "size-2 bg-white/45 group-hover:bg-white/80"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Pause slideshow — bottom right (GeniVexa-style toggle) */}
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-pressed={userPaused}
          className="absolute bottom-3 right-3 z-10 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-black/45 px-3 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur transition-colors hover:bg-black/65 hover:text-white sm:bottom-4 sm:right-4 sm:text-xs"
        >
          {userPaused ? (
            <Play className="size-3.5" aria-hidden />
          ) : (
            <Pause className="size-3.5" aria-hidden />
          )}
          {userPaused ? "Play slideshow" : "Pause slideshow"}
        </button>
      </div>
    </div>
  );
}
