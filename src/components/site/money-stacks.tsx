// FILE LOCATION: src/components/site/money-stacks.tsx — homepage section for the
// "Money Stack by country" series (data-driven from src/lib/data/money-stacks.ts).
// No hooks — safe to render inside the client homepage composition.
import Link from "next/link";
import { MapPin, Clock3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MONEY_STACKS } from "@/lib/data/money-stacks";
import { FlagText } from "./country-flag";
import { Reveal } from "./reveal";

export function MoneyStacksSection() {
  return (
    <section id="money-stacks" className="scroll-mt-20 px-4 py-14">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-8 text-center">
          <h2 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
            <MapPin className="size-6 text-primary" aria-hidden />
            Money stacks by country
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            One page per country: the four layers of a working money setup — receive like a local,
            the daily-life account, insurance that fits your status, and sending money home — with
            local documents, local banking realities and local remittance corridors.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {MONEY_STACKS.map((stack, i) => (
            <Reveal key={stack.slug} delay={(i % 3) * 90}>
            <Link
              key={stack.slug}
              href={`/money-stack/${stack.slug}`}
              className="group"
              aria-label={`Read the money stack for ${stack.countryShort}`}
            >
              <Card className="card-lift h-full pt-0">
                <img
                  src={stack.photo}
                  alt={stack.photoAlt}
                  className="aspect-[16/9] w-full rounded-t-xl object-cover"
                  loading="lazy"
                />
                <CardHeader className="pb-3">
                  <Badge
                    variant="outline"
                    className="w-fit border-primary/30 bg-primary/5 text-[10px] font-semibold uppercase tracking-wide text-primary"
                  >
                    {stack.region}
                  </Badge>
                  <CardTitle className="text-base leading-snug group-hover:text-primary">
                    <FlagText text={`The Expat Money Stack in ${stack.countryShort}`} />
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-5">
                  <CardDescription className="line-clamp-3">{stack.metaDescription}</CardDescription>
                  <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock3 className="size-3" aria-hidden />
                    Updated {stack.updated}
                  </p>
                </CardContent>
              </Card>
            </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <FlagText text="Canada, Australia and the UAE are next in the series." />{" "}
          <Link
            href="/money-stack"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            See all money stacks on one page
          </Link>
        </p>
      </div>
    </section>
  );
}
