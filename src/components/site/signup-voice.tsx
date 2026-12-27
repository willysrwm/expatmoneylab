// FILE LOCATION: src/components/site/signup-voice.tsx — multilingual voice
// invitation for the homepage Starter Kit signup. A gentle female voice
// (AI-generated once, stored under /audio/) invites the visitor to sign up
// for the free Starter Kit.
//
// Languages available (small pill switcher on the signup card):
//   EN  /audio/starter-kit-voice.mp3        (~23 s, default)
//   FR  /audio/starter-kit-voice-fr.mp3     (~29 s)
//   ZH  /audio/starter-kit-voice-zh.mp3     (~24 s)
//
// The language is picked automatically from the visitor's browser language
// (navigator.languages: fr* → FR, zh* → ZH, otherwise EN) unless they have
// made a manual choice, which is remembered (localStorage "expat-voice-lang").
// Google Translate cannot be detected from page JavaScript — it rewrites the
// visible text without any API — so browser-language detection is the
// practical equivalent, and the manual switcher covers the rest.
//
// Behaviour rules:
// - Tries to play on arrival; browsers block autoplay until the visitor
//   interacts, so playback also arms itself on the first interaction.
// - STOPS the moment the visitor starts signing up: any focus or pointer
//   press inside the #starter-kit card kills the voice immediately (the
//   language/mute buttons carry [data-voice-control] and do NOT count as
//   starting the signup).
// - Auto-plays at most once per browser session (sessionStorage); switching
//   language manually replays the invitation in the chosen language.
// - The mute toggle choice is remembered (localStorage "expat-voice").
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const LANGS = [
  { code: "en", label: "EN", src: "/audio/starter-kit-voice.mp3" },
  { code: "fr", label: "FR", src: "/audio/starter-kit-voice-fr.mp3" },
  { code: "zh", label: "中文", src: "/audio/starter-kit-voice-zh.mp3" },
] as const;

type LangCode = (typeof LANGS)[number]["code"];

const VOICE_PREF_KEY = "expat-voice"; // localStorage: "on" | "off"
const VOICE_LANG_KEY = "expat-voice-lang"; // localStorage: "en" | "fr" | "zh"
const VOICE_SESSION_KEY = "expat-voice-played"; // sessionStorage: "1"
const VOICE_VOLUME = 0.85;

function srcFor(code: LangCode): string {
  return LANGS.find((l) => l.code === code)?.src ?? LANGS[0].src;
}

/** Browser language → default voice language (fr* → fr, zh* → zh, else en). */
function detectLang(): LangCode {
  if (typeof navigator === "undefined") return "en";
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const l of langs) {
    const ll = (l ?? "").toLowerCase();
    if (ll.startsWith("fr")) return "fr";
    if (ll.startsWith("zh")) return "zh";
  }
  return "en";
}

function readStoredLang(): LangCode | null {
  try {
    const v = localStorage.getItem(VOICE_LANG_KEY);
    if (v === "en" || v === "fr" || v === "zh") return v;
  } catch {
    /* ignore */
  }
  return null;
}

export function SignupVoice() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stoppedRef = useRef(false);
  const cleanupInteractRef = useRef<() => void>(() => {});
  const onEndedRef = useRef<() => void>(() => {});
  const langRef = useRef<LangCode>("en");
  const enabledRef = useRef(true);
  const [lang, setLang] = useState<LangCode>("en");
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

  const markSessionPlayed = useCallback(() => {
    try {
      sessionStorage.setItem(VOICE_SESSION_KEY, "1");
    } catch {
      /* private mode — the voice simply plays again next visit */
    }
  }, []);

  /** Resolves true when playback actually started (autoplay allowed). */
  const tryPlay = useCallback(async (): Promise<boolean> => {
    if (stoppedRef.current) return false;
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      await audio.play();
      setPlaying(true);
      markSessionPlayed();
      return true;
    } catch {
      return false; // autoplay blocked — interaction listeners keep retrying
    }
  }, [markSessionPlayed]);

  /** Builds the <audio> element for a language, replacing any previous one. */
  const buildAudio = useCallback((code: LangCode): HTMLAudioElement => {
    const previous = audioRef.current;
    if (previous) {
      previous.pause();
      previous.removeEventListener("ended", onEndedRef.current);
    }
    const audio = new Audio(srcFor(code));
    audio.volume = VOICE_VOLUME;
    audio.preload = "auto";
    onEndedRef.current = () => setPlaying(false);
    audio.addEventListener("ended", onEndedRef.current);
    audioRef.current = audio;
    return audio;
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
    enabledRef.current = prefOn;

    const chosen = readStoredLang() ?? detectLang();
    setLang(chosen);
    langRef.current = chosen;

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

    buildAudio(chosen);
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
    // The voice's own control buttons never count as "starting the signup".
    const isVoiceControl = (target: EventTarget | null) =>
      target instanceof Element && target.closest("[data-voice-control]") !== null;
    const startedSigningUp = (target: EventTarget | null) => {
      if (isVoiceControl(target)) return false;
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
      const audio = audioRef.current;
      if (audio) audio.removeEventListener("ended", onEndedRef.current);
      audio?.pause();
      audioRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Manual language switch — replays the invitation in the chosen language. */
  const changeLang = (code: LangCode) => {
    if (code === langRef.current) return;
    setLang(code);
    langRef.current = code;
    try {
      localStorage.setItem(VOICE_LANG_KEY, code);
    } catch {
      /* ignore */
    }
    const audio = buildAudio(code);
    if (!enabledRef.current) return; // muted: just remember the choice
    stoppedRef.current = false;
    void audio
      .play()
      .then(() => {
        setPlaying(true);
        markSessionPlayed();
      })
      .catch(() => setPlaying(false));
  };

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    enabledRef.current = next;
    try {
      localStorage.setItem(VOICE_PREF_KEY, next ? "on" : "off");
    } catch {
      /* ignore */
    }
    if (!next) {
      stopVoice();
      markSessionPlayed();
    } else {
      // Explicit re-enable: replay the invitation in the current language.
      stoppedRef.current = false;
      const audio = audioRef.current ?? buildAudio(langRef.current);
      void audio
        .play()
        .then(() => {
          setPlaying(true);
          markSessionPlayed();
        })
        .catch(() => setPlaying(false));
    }
  };

  return (
    <div
      data-voice-control
      className="absolute -top-4 right-3 z-20 flex items-center gap-1 rounded-full border border-primary/25 bg-background/95 py-1 pl-1.5 pr-1 shadow-md backdrop-blur sm:right-4"
      role="group"
      aria-label="Welcome voice language and sound"
    >
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => changeLang(l.code)}
          aria-pressed={lang === l.code}
          aria-label={`Welcome voice: ${l.code === "zh" ? "Chinese" : l.code === "fr" ? "French" : "English"}`}
          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors ${
            lang === l.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
          }`}
        >
          {l.label}
        </button>
      ))}
      <span aria-hidden className="mx-0.5 h-4 w-px bg-border" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={enabled ? "Mute the welcome voice" : "Play the welcome voice"}
        title={enabled ? "Mute the welcome voice" : "Play the welcome voice"}
        className="grid size-7 place-items-center rounded-full text-primary transition-colors hover:bg-accent"
      >
        {enabled ? (
          <Volume2 className={`size-3.5 ${playing ? "animate-pulse" : ""}`} aria-hidden />
        ) : (
          <VolumeX className="size-3.5" aria-hidden />
        )}
      </button>
    </div>
  );
}
