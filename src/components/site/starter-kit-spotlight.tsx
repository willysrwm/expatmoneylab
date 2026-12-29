// FILE LOCATION: src/components/site/starter-kit-spotlight.tsx — homepage
// attention helper for the Starter Kit signup.
//
// Replaces the former spoken voice invitation with two subtler cues:
//   1. a soft "bip" (pure Web Audio sine — no audio file, no download)
//   2. a golden spotlight flash + gift-badge wiggle on the green
//      "Free Starter Kit" button in the header (CSS in globals.css,
//      activated by the <html> class "kit-spotlight").
//
// Rules (as requested):
// - As soon as the visitor opens the site, the spotlight turns on and the
//   bip starts. Browsers block audio before the first interaction, and on
//   phones they only grant it when the gesture COMPLETES (touchend /
//   pointerup / click — the finger lift), never on touchstart — so the
//   bip arms itself on both halves of the first gesture.
// - Neither cue stops until the visitor clicks the green Starter Kit
//   button (or the gift badge next to it, or starts interacting with the
//   signup card directly). Once stopped, both stay off for the whole
//   browser session (sessionStorage).
// - The bip pauses while the tab is in the background, and the light
//   respects prefers-reduced-motion (calm glow instead of a flash).
//
// This component renders nothing — it only drives the class and the sound.
"use client";

import { useEffect } from "react";

/** sessionStorage flag: the visitor already engaged, don't nag again. */
const STOP_KEY = "kit-spot-stopped";
/** One soft bip every N ms while waiting. */
const BIP_INTERVAL_MS = 2_600;
/** Peak volume of the bip (0–1) — deliberately quiet. */
const BIP_VOLUME = 0.09;

export function StarterKitSpotlight() {
  useEffect(() => {
    // Already engaged earlier in this session? Keep everything quiet.
    try {
      if (sessionStorage.getItem(STOP_KEY) === "1") return;
    } catch {
      /* private mode — run normally */
    }

    let stopped = false;
    document.documentElement.classList.add("kit-spotlight");

    // ── The soft bip — Web Audio sine with a gentle envelope ───────────────
    type AudioCtor = typeof AudioContext;
    const AC: AudioCtor | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;

    let ctx: AudioContext | null = null;
    let timer: ReturnType<typeof setInterval> | null = null;
    let armCleanup: (() => void) | null = null;

    const playBip = () => {
      if (stopped || !ctx || ctx.state !== "running") return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, t);
      // soft attack then a smooth fade — a gentle "bip", not a harsh beep
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(BIP_VOLUME, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.55);
    };

    const startLoop = () => {
      if (stopped || timer || !ctx) return;
      document.documentElement.dataset.kitBip = "playing";
      playBip();
      timer = setInterval(playBip, BIP_INTERVAL_MS);
    };

    if (AC) {
      try {
        ctx = new AC();
      } catch {
        ctx = null;
      }
      if (ctx && ctx.state !== "running") {
        // Autoplay blocked (no user gesture yet): arm on the first real
        // interaction anywhere on the page. Mobile browsers grant audio
        // permission only on the SECOND half of a gesture — touchend /
        // pointerup / click (the finger lift) — never on touchstart or a
        // finger pointerdown, which is exactly why the bip stayed silent
        // on phones before. Desktop mice grant it on pointerdown, so we
        // listen to both halves of every gesture.
        let armSucceeded = false;
        const markPlaying = () => {
          armSucceeded = true;
          armCleanup?.();
          armCleanup = null;
          startLoop();
        };
        const arm = () => {
          const c = ctx;
          if (!c || stopped || armSucceeded) return;
          void c
            .resume()
            .then(() => {
              if (c.state === "running" && !stopped) markPlaying();
            })
            .catch(() => {
              // Some iOS versions never resume a context that was created
              // before the first gesture — rebuild it inside this very
              // gesture instead (the classic iOS unlock recipe).
              try {
                c.close().catch(() => {});
              } catch {
                /* ignore */
              }
              if (stopped) return;
              try {
                const fresh = new AC();
                ctx = fresh;
                void fresh
                  .resume()
                  .then(() => {
                    if (fresh.state === "running" && !stopped) markPlaying();
                  })
                  .catch(() => {});
              } catch {
                /* stay silent — audio unavailable */
              }
            });
        };
        const events: (keyof WindowEventMap)[] = [
          "pointerdown",
          "pointerup",
          "touchstart",
          "touchend",
          "click",
          "keydown",
          "wheel",
        ];
        for (const ev of events) window.addEventListener(ev, arm, { passive: true });
        document.documentElement.dataset.kitBip = "waiting";
        armCleanup = () => {
          for (const ev of events) window.removeEventListener(ev, arm);
        };
      } else if (ctx) {
        startLoop();
      }
    }

    // ── Stop conditions ────────────────────────────────────────────────────
    // The green Starter Kit button(s) and the gift badge carry
    // [data-starter-kit-cta]; the signup card is #starter-kit. CLICKING
    // the button (pointer press, or Enter/Space on the keyboard) or
    // starting to fill the signup card means the visitor is heading to the
    // signup box → stop both cues immediately and remember it for the
    // session. Focus alone does NOT count: the 3-bar drawer auto-focuses
    // its Starter Kit button when it opens (Radix Sheet behaviour) — merely
    // opening the menu must not kill the spotlight.
    const isCta = (t: EventTarget | null) =>
      t instanceof Element && t.closest("[data-starter-kit-cta]") !== null;
    const isInsideSignup = (t: EventTarget | null) => {
      const kit = document.getElementById("starter-kit");
      return !!kit && t instanceof Node && kit.contains(t);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isCta(e.target) || isInsideSignup(e.target)) stop();
    };
    const onFocusIn = (e: FocusEvent) => {
      if (isInsideSignup(e.target)) stop();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === "Enter" || e.key === " ") &&
        e.target instanceof Element &&
        isCta(e.target)
      ) {
        stop();
      }
    };

    function stop() {
      stopped = true;
      try {
        sessionStorage.setItem(STOP_KEY, "1");
      } catch {
        /* ignore */
      }
      document.documentElement.classList.remove("kit-spotlight");
      document.documentElement.dataset.kitBip = "stopped";
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      armCleanup?.();
      armCleanup = null;
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
      const c = ctx;
      ctx = null;
      c?.close().catch(() => {});
    }

    // Be polite in the background: keep the page silent while the tab is
    // hidden, resume the soft bip when the visitor comes back (unless they
    // already engaged).
    const onVisibility = () => {
      if (stopped) return;
      if (document.hidden) {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      } else {
        startLoop();
      }
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibility);

    // Leaving the homepage (client-side navigation): clean everything up
    // without marking the session — coming back without having engaged
    // still shows the spotlight.
    return () => {
      stopped = true; // prevent any pending async start
      document.documentElement.classList.remove("kit-spotlight");
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      armCleanup?.();
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
      const c = ctx;
      ctx = null;
      c?.close().catch(() => {});
    };
  }, []);

  return null;
}
