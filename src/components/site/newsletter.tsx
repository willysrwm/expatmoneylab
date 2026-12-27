"use client";

import { useState, type FormEvent } from "react";
import { Gift, Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useSubscribe } from "./use-subscribe";
import { Reveal } from "./reveal";

export function NewsletterSection() {
  const { subscribe, loading } = useSubscribe();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot — hidden from humans
  const [done, setDone] = useState(false);

  const trackDownload = () => {
    if (typeof window !== "undefined") {
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      gtag?.("event", "starter_kit_download", { location: "newsletter-section" });
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (await subscribe(email, "newsletter-section", website)) {
      setDone(true);
      // Signals CtaSpotlight to end the attention loop (spotlight + bip).
      window.dispatchEvent(new Event("starter-kit:claimed"));
    }
  };

  return (
    <section id="newsletter" className="scroll-mt-20 px-4 py-14">
      <div className="mx-auto max-w-2xl">
        <Reveal>
        <Card className="card-lift border-primary/30 bg-gradient-to-br from-primary/10 via-background to-background">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 grid size-12 place-items-center rounded-full bg-primary/15 text-primary">
              <Gift className="size-6" aria-hidden />
            </div>
            <CardTitle className="text-xl sm:text-2xl">The Expat Money Starter Kit</CardTitle>
            <CardDescription className="text-base">
              One free email when you join, then one short update per month: new guides, fee
              changes that matter, and eligibility rules worth knowing. No spam, unsubscribe anytime.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {done ? (
              <div className="flex flex-col items-center gap-3 py-4 text-center">
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <MailCheck className="size-5" aria-hidden />
                  You are in — your Starter Kit is ready.
                </div>
                <Button asChild className="w-full sm:w-auto">
                  <a href="/Expat_Money_Starter_Kit.pdf" download onClick={trackDownload}>
                    Download the Starter Kit (PDF)
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground">
                  A copy is on its way to your inbox — if it does not appear within a few minutes,
                  please check your spam folder.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row" aria-label="Newsletter signup">
                <label htmlFor="newsletter-email" className="sr-only">
                  Your email address
                </label>
                <Input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 flex-1"
                />
                {/* Honeypot: invisible to humans, bots tend to fill every input. */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="newsletter-website">Website</label>
                  <input
                    id="newsletter-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <Button type="submit" disabled={loading} className="h-11">
                  {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : "Get the free kit"}
                </Button>
              </form>
            )}
            {!done && (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Join readers who landed in the US, UK and EU and set up their money in the right order.
                By subscribing you agree to receive our monthly email — your address is stored
                securely, never sold or shared, and you can unsubscribe anytime.
              </p>
            )}
          </CardContent>
        </Card>
        </Reveal>
      </div>
    </section>
  );
}
