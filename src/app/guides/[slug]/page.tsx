// FILE LOCATION: src/app/guides/[slug]/page.tsx — article template for all guides.
// Do NOT copy this file into src/app/ (the homepage has its own different page.tsx).
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, articleBySlug } from "@/lib/data/articles";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";
import { ArticleView } from "@/components/site/guides";
import { NewsletterSection } from "@/components/site/newsletter";

type Params = { slug: string };

// "December 2026" style strings (same source as the sitemap lastmod) → ISO date.
function updatedToIso(value: string): string | undefined {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().split("T")[0];
}

// All guides are pre-rendered as static HTML — fully indexable by Google.
export function generateStaticParams(): Params[] {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) return { title: "Guide not found" };

  return {
    title: article.title,
    description: article.metaDescription,
    keywords: [article.targetKeyword, ...article.secondaryKeywords],
    alternates: { canonical: `/guides/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url: `/guides/${article.slug}`,
      siteName: SITE.name,
      type: "article",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.metaDescription,
      images: ["/og-image.png"],
    },
  };
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();

  // JSON-LD: Article + BreadcrumbList (eligible for rich results).
  // Dates come from the same "Updated" field shown to readers — no invented dates.
  const iso = updatedToIso(article.updated);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE.url}/guides/${article.slug}/#article`,
    headline: article.title,
    description: article.metaDescription,
    image: [`${SITE.url}/og-image.png`],
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo.svg` },
    },
    datePublished: iso,
    dateModified: iso,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}/guides/${article.slug}` },
    isPartOf: { "@id": `${SITE.url}/#website` },
    inLanguage: "en",
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/guides` },
      { "@type": "ListItem", position: 3, name: article.title },
    ],
  };

  // Related guides: same category first (keeps readers in their topic), then others.
  const related = [
    ...ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category),
    ...ARTICLES.filter((a) => a.slug !== article.slug && a.category !== article.category),
  ].slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight" aria-label={`${SITE.name} — home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" aria-hidden className="size-8 shrink-0" />
            <span className="text-sm sm:text-base">{SITE.name}</span>
          </Link>
          <Link href="/guides" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            All guides
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <ArticleView article={article} related={related} />
        <NewsletterSection />
      </main>

      <footer className="border-t border-border/60 px-4 py-8">
        <div className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" aria-hidden className="mx-auto mb-3 size-8" />
          <p>{FTC_DISCLOSURE} {NO_ADVICE_NOTICE}</p>
          <p className="mt-2">
            © {SITE.foundedYear} {SITE.name} · Independent guides for people starting their money life abroad. ·{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
              Privacy Policy
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
