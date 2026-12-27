"use client";

// FILE LOCATION: src/components/site/hero-signup.tsx — Credit Karma-style
// signup card shown in the homepage hero: the visitor's very first action is
// joining the list and receiving the free Starter Kit email. Mirrors the
// promise microcopy of the bottom NewsletterSection ("One free email when you
// join, then one short update per month. No spam, unsubscribe anytime.").

import { useState, type FormEvent } from "react";
import { Loader2, MailCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useSubscribe } from "./use-subscribe";

const KIT_CONTENT = [
  "The money checklist, in the right order",
  "How to avoid the biggest transfer & card fees",
  "What to open first: bank, multi-currency, investing",
];

export function HeroSignup() {
  const { subscribe, loading } = useSubscribe();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot — hidden from humans
  const [done, setDone] = useState(false);

  const trackDownload = () => {
    if (typeof window !== "undefined") {
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      gtag?.("event", "starter_kit_download", { location: "hero-signup" });
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (await subscribe(email, "hero-signup", website)) setDone(true);
  };

  return (
    <Card
      id="starter-kit"
      className="card-lift scroll-mt-24 relative overflow-hidden border-primary/30 shadow-xl shadow-primary/10"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FFB900] via-[#00AE78] to-[#007A4C] opacity-90"
      />
      <CardHeader className="pb-4 pt-6 text-center sm:pt-7">
        <div className="mx-auto mb-2 grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 ring-1 ring-primary/25">
          <img src="/logo.svg" alt="" aria-hidden className="size-7" />
        </div>
        <CardTitle className="text-xl sm:text-[1.35rem]">Get your free Starter Kit</CardTitle>
        <CardDescription className="text-sm leading-6">
          One free email when you join, then one short update per month. No spam, unsubscribe
          anytime.
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        {done ? (
          <div className="flex flex-col items-center gap-3 py-2 text-center">
            <div className="flex items-center gap-2 text-sm font-medium text-primary">
              <MailCheck className="size-5" aria-hidden />
              You are in — your Starter Kit is on its way.
            </div>
            <Button asChild className="w-full">
              <a href="/Expat_Money_Starter_Kit.pdf" download onClick={trackDownload}>
                Download the Starter Kit (PDF)
              </a>
            </Button>
            <p className="text-xs text-muted-foreground">
              Nothing after a few minutes? Check your spam folder, or use the button above.
            </p>
          </div>
        ) : (
          <>
            <form onSubmit={onSubmit} className="flex flex-col gap-2" aria-label="Starter Kit signup">
              <label htmlFor="starter-kit-email" className="sr-only">
                Your email address
              </label>
              <Input
                id="starter-kit-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-base"
              />
              {/* Honeypot: invisible to humans, bots tend to fill every input. */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="starter-kit-website">Website</label>
                <input
                  id="starter-kit-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="btn-shine h-12 bg-gradient-to-r from-[#00AE78] to-[#007A4C] text-base shadow-md shadow-primary/25 transition-transform hover:scale-[1.02]"
              >
                {loading ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <Send className="mr-1.5 size-4" aria-hidden />
                )}
                {loading ? "Sending…" : "Send my free kit"}
              </Button>
            </form>
            <ul className="mt-4 space-y-1.5">
              {KIT_CONTENT.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MailCheck className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              By subscribing you agree to receive our monthly email — your address is stored
              securely, never sold or shared, and you can unsubscribe anytime.
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
