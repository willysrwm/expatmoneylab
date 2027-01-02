import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/data/articles";
import { MONEY_STACKS } from "@/lib/data/money-stacks";
import { SITE } from "@/lib/data/site";

// Served at https://www.expatmoneylab.com/sitemap.xml
// Submit this URL once in Google Search Console → Sitemaps.
// When you later add new article pages, add them to the list below (or map them from ARTICLES).
export const dynamic = "force-static";

function toLastModified(value: string): Date {
  const d = new Date(value); // parses "November 2026" style strings
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/guides`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${base}/money-stack`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${base}/credit-cards`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${base}/savings-accounts`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${base}/loans`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${base}/mortgage`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${base}/finder`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${base}/receive`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${base}/stats`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${base}/credit-score`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    ...ARTICLES.map((article) => ({
      url: `${base}/guides/${article.slug}`,
      lastModified: toLastModified(article.updated),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...MONEY_STACKS.map((stack) => ({
      url: `${base}/money-stack/${stack.slug}`,
      lastModified: toLastModified(stack.updated),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${base}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${base}/how-we-test`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${base}/solution-finder`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
  ];
}
