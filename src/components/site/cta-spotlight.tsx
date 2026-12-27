"use client";

import { useEffect } from "react";

// FILE LOCATION: src/components/site/cta-spotlight.tsx — attention loop on the
// green "Free Starter Kit" header CTA, site-wide.
//
// Behavior (per owner request, replaces the old female-voice player):
//   • A soft spotlight flash (CSS animation, brand emerald) starts on page load
//     around the CTA and its gift icon wiggles — it never stops on its own.
//   • A soft "bip" tone (Web Audio API, no audio file needed) accompanies it.
//   • Both loop until the visitor clicks the green CTA, i.e. starts the
//     newsletter signup — then everything stops for the rest of the session.
//
// Technical notes:
//   • Browsers block sound until the first user interaction (autoplay policy).
//     The spotlight runs immediately; the bip starts as soon as the visitor
//     touches/clicks/presses anything (that first gesture is not "the click"
//     that stops the loop — only clicking the green CTA does).
//   • The loop pauses while the tab is hidden (politeness + battery) and
//     resumes when the tab becomes visible again.
//   • Volume is deliberately low (~3.5% gain, short sine sweep) to stay gentle.
//   • prefers-reduced-motion: the flashing is replaced by a static glow (CSS);
//     the bip still plays, since that preference governs motion, not sound.

const STOP_KEY = "cta-attention-stopped"; // sessionStorage flag, per visit

export function CtaSpotlight() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Once the visitor has claimed the kit this session, never loop again.
    try {
      if (window.sessionStorage.getItem(STOP_KEY)) return;
    } catch {
      /* private browsing: just run normally */
    }

    const cta = document.querySelector<HTMLElement>("[data-attention-cta]");
    if (!cta) return;

    let stopped = false;
    let interval: number | null = null;
    let ctx: AudioContext | null = null;
    let soundAllowed = false; // false until first user gesture (autoplay policy)

    const cleanup = () => {
      if (interval !== null) {
        window.clearInterval(interval);
        interval = null;
      }
    };

    const stopEverything = () => {
      if (stopped) return;
      stopped = true;
      cta.classList.remove("spotlight-flash");
      cleanup();
      try {
        window.sessionStorage.setItem(STOP_KEY, "1");
      } catch {
        /* ignore */
      }
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointerdown", onFirstGesture, true);
      window.removeEventListener("keydown", onFirstGesture, true);
      window.removeEventListener("starter-kit:claimed", onClaimed);
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
      }
    };

    // Soft bip: short sine sweep 660 → 520 Hz, ~160 ms, low gain.
    const playBip = () => {
      if (!ctx || !soundAllowed || stopped || document.hidden) return;
      try {
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(660, t);
        osc.frequency.exponentialRampToValueAtTime(520, t + 0.14);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.035, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.2);
      } catch {
        /* audio is best-effort */
      }
    };

    const startLoop = () => {
      if (stopped || interval !== null) return;
      interval = window.setInterval(playBip, 2800);
    };

    const onFirstGesture = () => {
      if (stopped || soundAllowed) return;
      soundAllowed = true;
      try {
        ctx ??= new (window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        void ctx.resume().then(() => {
          playBip(); // one bip right away, then the interval takes over
          startLoop();
        });
      } catch {
        soundAllowed = false;
      }
      window.removeEventListener("pointerdown", onFirstGesture, true);
      window.removeEventListener("keydown", onFirstGesture, true);
    };

    const onVisibility = () => {
      if (stopped) return;
      if (document.hidden) {
        cleanup(); // silence while the tab is in the background
      } else {
        startLoop(); // resume the loop when back
      }
    };

    // The ONLY thing that ends the loop: clicking the green Starter Kit CTA
    // (which opens the newsletter signup). Capture phase → also catches the
    // button's own React handler without depending on event order.
    const onClickCapture = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest?.("[data-attention-cta]")) stopEverything();
    };

    const onClaimed = () => stopEverything();

    // Spotlight ON from page load (sound follows the first gesture).
    cta.classList.add("spotlight-flash");
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("click", onClickCapture, true);
    window.addEventListener("pointerdown", onFirstGesture, true);
    window.addEventListener("keydown", onFirstGesture, true);
    window.addEventListener("starter-kit:claimed", onClaimed);

    return () => {
      cta.classList.remove("spotlight-flash");
      cleanup();
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointerdown", onFirstGesture, true);
      window.removeEventListener("keydown", onFirstGesture, true);
      window.removeEventListener("starter-kit:claimed", onClaimed);
      if (ctx) ctx.close().catch(() => {});
    };
  }, []);

  return null;
}
