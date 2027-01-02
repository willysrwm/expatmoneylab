"use client";

// FILE LOCATION: src/components/site/guides.tsx — guide cards grid + article renderer.
// New guides are added in src/lib/data/articles.ts — nothing to change here for content.
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock3, Search } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "./reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ARTICLES, type Article, type ArticleBlock } from "@/lib/data/articles";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE, PARTNERS } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";
import { AffiliateButton } from "./affiliate-button";
import { FlagText } from "./country-flag";
import { GuideCalculator } from "./guide-calculator";
import { ReceiveFinder } from "./receive-finder";

export function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-lg leading-[1.9] text-foreground/90">{block.text}</p>;
    case "h2":
      return <h2 className="mt-14 text-2xl font-extrabold tracking-tight sm:text-3xl">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-12 text-xl font-bold tracking-tight sm:text-2xl">{block.text}</h3>;
    case "list":
      return (
        <ul className="my-3 space-y-3.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-lg leading-[1.9] text-foreground/90">
              <span className="mt-[13px] size-2.5 shrink-0 rounded-full bg-primary" aria-hidden />
              <span className="min-w-0 break-words"><FlagText text={item} /></span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="my-7">
          <div className="overflow-x-auto rounded-xl border md:overflow-x-visible">
            <table className="w-full min-w-[460px] text-base">
              <thead>
                <tr className="border-b bg-muted/50 text-left">
                  {block.head.map((h, i) => (
                    <th key={i} className="px-4 py-3.5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, i) => (
                  <tr key={i} className="border-b last:border-0">
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-3.5 leading-[1.75] text-foreground/90">
                        <FlagText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Phones: the table scrolls sideways inside its rounded box — say so,
              otherwise visitors don't realize columns continue off-screen. */}
          <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground sm:hidden">
            <span aria-hidden>←</span> Slide the table sideways to see every column{" "}
            <span aria-hidden>→</span>
          </p>
        </div>
      );
    case "cta": {
      const partnerName = PARTNERS[block.partnerId]?.name ?? block.partnerId;
      if (block.visual) {
        return (
          <Card className="my-7 border-primary/30 bg-primary/5">
            <div className="flex flex-col items-center gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={block.visual}
                alt={`${partnerName} — official illustration`}
                width={80}
                height={80}
                className="size-20 shrink-0 object-contain"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold tracking-tight">{block.heading}</p>
                <p className="mt-1.5 text-[15px] leading-7 text-muted-foreground">{block.text}</p>
                <div className="mt-3">
                  <AffiliateButton partnerId={block.partnerId} label={block.buttonLabel} />
                </div>
              </div>
            </div>
          </Card>
        );
      }
      return (
        <Card className="my-7 border-primary/30 bg-primary/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{block.heading}</CardTitle>
            <CardDescription>{block.text}</CardDescription>
          </CardHeader>
          <CardContent>
            <AffiliateButton partnerId={block.partnerId} label={block.buttonLabel} />
          </CardContent>
        </Card>
      );
    }
    case "tip":
      return (
        <div className="my-7 rounded-2xl border-l-4 border-primary bg-primary/10 p-6 text-lg leading-[1.9]">
          {block.text}
        </div>
      );
    case "calculator":
      return <GuideCalculator />;
    case "receive-finder":
      return <ReceiveFinder defaultCountry={block.country} />;
    case "stats":
      return (
        <div className="my-9 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {block.items.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border bg-background p-4 text-center shadow-sm"
            >
              <p className="eml-num text-2xl font-extrabold text-primary sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs leading-4 text-muted-foreground sm:text-[13px] sm:leading-4">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      );
    case "image":
      return (
        <figure className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt}
            className="w-full rounded-2xl border"
            loading="lazy"
          />
          {block.caption && (
            <figcaption className="mt-2.5 text-sm leading-6 text-muted-foreground">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    case "faq":
      return (
        <Accordion type="single" collapsible className="mt-3">
          {block.items.map((item, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left text-[17px] font-medium sm:text-lg">{item.q}</AccordionTrigger>
              <AccordionContent className="text-lg leading-[1.9] text-foreground/90">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      );
    default:
      return null;
  }
}

type ArticleViewProps = {
  article: Article;
  related?: Article[];
};

export function ArticleView({ article, related = [] }: ArticleViewProps) {
  const stats = article.keyStats ?? [];
  return (
    <article className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6">
      <Reveal>
      <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground">
        <Link href="/guides">
          <ArrowLeft className="mr-1 size-4" aria-hidden />
          All guides
        </Link>
      </Button>

      <Badge variant="secondary" className="mb-3">
        <BookOpen className="mr-1 size-3" aria-hidden />
        {article.category} · {article.readMinutes} min read
      </Badge>
      <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">{article.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        By {SITE.author} · Updated {article.updated} · Fact-checked against official provider pages
      </p>
      </Reveal>

      {/* SoFi-style big numbers — the three figures this guide turns on */}
      {stats.length > 0 && (
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border bg-background p-4 text-center shadow-sm"
            >
              <p className="eml-num text-2xl font-extrabold sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs leading-4 text-muted-foreground sm:text-[13px] sm:leading-4">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      )}

      <Alert className="mt-7">
        <AlertDescription className="text-[13px] leading-relaxed text-muted-foreground">
          {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
        </AlertDescription>
      </Alert>

      <div className="mt-9 space-y-7">
        {article.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>

      {related.length > 0 && (
        <section className="mt-14" aria-label="Related guides">
          <h2 className="text-2xl font-extrabold tracking-tight">Keep reading</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/guides/${r.slug}`} className="group">
                <Card className="card-lift h-full pt-0">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base leading-snug group-hover:text-primary">{r.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <CardDescription className="line-clamp-2 text-sm">{r.metaDescription}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-14 rounded-2xl border bg-muted/40 p-7">
        <p className="text-lg font-bold">Found this useful?</p>
        <p className="mt-2 text-base leading-7 text-muted-foreground">
          Join the free newsletter: one short email per month with fee changes, eligibility updates
          and new guides — written for people starting their money life abroad.
        </p>
        <Button asChild className="mt-4">
          <Link href="/#newsletter">Get the Expat Money Starter Kit</Link>
        </Button>
      </div>
    </article>
  );
}

export function GuidesSection() {
  return (
    <section id="guides" className="scroll-mt-20 px-4 py-14">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-8 text-center">
          <h2 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
            <Search className="size-6 text-primary" aria-hidden />
            Guides for newcomers, nomads &amp; freelancers
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Every guide answers one specific question people actually Google — tested against
            official provider documentation, no fluff. From no-credit-history banking to worldwide
            remittances, the US, UK, EU and beyond.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {ARTICLES.map((article, i) => (
            <Reveal key={article.slug} delay={(i % 3) * 90}>
            <Link href={`/guides/${article.slug}`} className="group" aria-label={`Read guide: ${article.title}`}>
              <Card className="card-lift h-full pt-0">
                <CardHeader className="pb-3">
                  <Badge
                    variant="outline"
                    className="w-fit border-primary/30 bg-primary/5 text-[10px] font-semibold uppercase tracking-wide text-primary"
                  >
                    {article.category}
                  </Badge>
                  <CardTitle className="text-lg leading-snug group-hover:text-primary">{article.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-5">
                  <CardDescription className="line-clamp-3">{article.metaDescription}</CardDescription>
                  <p className="mt-3 flex items-center gap-1 text-[13px] text-muted-foreground">
                    <Clock3 className="size-3" aria-hidden />
                    {article.readMinutes} min · Updated {article.updated}
                  </p>
                </CardContent>
              </Card>
            </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New guides are published monthly — subscribers vote on the next topics in the newsletter.{" "}
          <Link href="/money-stack" className="font-medium text-primary underline underline-offset-4">
            Settling into a specific country? Read your Money Stack.
          </Link>
        </p>
      </div>
    </section>
  );
}
