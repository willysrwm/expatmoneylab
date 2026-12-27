// FILE LOCATION: src/components/site/signup-voice.tsx — soft voice invitation
// for the homepage Starter Kit signup. A gentle female voice (generated once,
// stored at /audio/starter-kit-voice.mp3) invites the visitor to sign up for
// the free Starter Kit.
//
// Rules:
// - Tries to play on arrival; browsers block autoplay until the visitor
//   interacts, so playback also arms itself on the first interaction.
// - STOPS the moment the visitor starts signing up: any focus or pointer
//   press inside the #starter-kit card kills the voice immediately.
// - Plays at most once per browser session (sessionStorage).
// - A small always-visible toggle lets the visitor mute the voice; the
//   choice is remembered (localStorage "expat-voice"). Turning the voice
//   back on replays the invitation on request.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const VOICE_SRC = "/audio/starter-kit-voice.mp3";
const VOICE_PREF_KEY = "expat-voice"; // localStorage: "on" | "off"
const VOICE_SESSION_KEY = "expat-voice-played"; // sessionStorage: "1"
const VOICE_VOLUME = 0.85;

export function SignupVoice() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stoppedRef = useRef(false);
  const cleanupInteractRef = useRef<() => void>(() => {});
  const [enabled, setEnabled] = useState(true); // user preference (persisted)
  const [playing, setPlaying] = useState(false);

  const stopVoice = useCallback(() => {
    stoppedRef.current = true;
    cleanupInteractRef.current();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setPlaying(false);
  }, []);

  /** Resolves true when playback actually started (autoplay allowed). */
  const tryPlay = useCallback(async (): Promise<boolean> => {
    if (stoppedRef.current) return false;
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      await audio.play();
      setPlaying(true);
      try {
        sessionStorage.setItem(VOICE_SESSION_KEY, "1");
      } catch {
        /* private mode — the voice simply plays again next visit */
      }
      return true;
    } catch {
      return false; // autoplay blocked — interaction listeners keep retrying
    }
  }, []);

  useEffect(() => {
    // Read persisted preferences (client only, after hydration).
    let prefOn = true;
    try {
      prefOn = localStorage.getItem(VOICE_PREF_KEY) !== "off";
    } catch {
      /* storage unavailable — default to on */
    }
    setEnabled(prefOn);

    let sessionPlayed = false;
    try {
      sessionPlayed = sessionStorage.getItem(VOICE_SESSION_KEY) === "1";
    } catch {
      /* ignore */
    }

    if (!prefOn || sessionPlayed) {
      if (!prefOn) stoppedRef.current = true; // preference off = never play
      return;
    }

    const audio = new Audio(VOICE_SRC);
    audio.volume = VOICE_VOLUME;
    audio.preload = "auto";
    audioRef.current = audio;
    const onEnded = () => setPlaying(false);
    audio.addEventListener("ended", onEnded);

    // First attempt right away (works when the browser allows autoplay).
    void tryPlay();

    // Autoplay policy: if the first attempt was blocked, retry on the first
    // real interaction anywhere on the page.
    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"];
    const onInteract = () => {
      void tryPlay().then((started) => {
        if (started || stoppedRef.current) cleanupInteractRef.current();
      });
    };
    for (const ev of events) window.addEventListener(ev, onInteract, { passive: true });
    cleanupInteractRef.current = () => {
      for (const ev of events) window.removeEventListener(ev, onInteract);
    };

    // The visitor starts signing up → stop the voice immediately.
    const startedSigningUp = (target: EventTarget | null) => {
      const kit = document.getElementById("starter-kit");
      return !!(kit && target instanceof Node && kit.contains(target));
    };
    const onFocusIn = (e: FocusEvent) => {
      if (startedSigningUp(e.target)) stopVoice();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (startedSigningUp(e.target)) stopVoice();
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      cleanupInteractRef.current();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("pointerdown", onPointerDown);
      audio.removeEventListener("ended", onEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, [stopVoice, tryPlay]);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem(VOICE_PREF_KEY, next ? "on" : "off");
    } catch {
      /* ignore */
    }
    if (!next) {
      stopVoice();
      try {
        sessionStorage.setItem(VOICE_SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
    } else {
      // Explicit re-enable: replay the invitation from the start.
      stoppedRef.current = false;
      void tryPlay();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute the welcome voice" : "Play the welcome voice"}
      title={enabled ? "Mute the welcome voice" : "Play the welcome voice"}
      className="absolute -top-3 right-3 z-10 inline-flex size-9 items-center justify-center rounded-full border border-primary/30 bg-background text-primary shadow-md transition-transform hover:scale-105 sm:right-4"
    >
      {enabled ? (
        <Volume2 className={`size-4 ${playing ? "animate-pulse" : ""}`} aria-hidden />
      ) : (
        <VolumeX className="size-4" aria-hidden />
      )}
    </button>
  );
}
