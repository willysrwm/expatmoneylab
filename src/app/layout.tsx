import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ui/theme-provider";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { NewYearBadge } from "@/components/site/new-year-badge";
import { SITE } from "@/lib/data/site";

// Google Analytics 4 — measurement ID can be overridden in Vercel via
// NEXT_PUBLIC_GA_MEASUREMENT_ID without touching the code again.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-B4KXC1YLC3";

// JSON-LD structured data — Organization + WebSite, present on every page.
// Referenced by @id so Article/CollectionPage schemas on sub-pages can
// point back to these entities without duplicating them.
const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/logo.svg`,
      description: SITE.description,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for every heading and big number site-wide — the geometric,
// SoFi-style voice that sets headlines apart from the reading font (Geist).
// Wired into globals.css: --font-display + the h1–h4 / .font-display rules.
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  other: {
  "impact-site-verification": "09e13fd2-1863-42cc-8c2f-6ffd81a0c115",
  // Pinterest domain claim (Paramètres → Lien vers Pinterest → balise HTML)
  "p:domain_verify": "0f5fee170097adb906d1893fced8625b",
},
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "us bank account for new arrivals",
    "no credit history bank account",
    "wise vs bank transfer fees",
    "revolut eligibility expats",
    "expat money guides",
  ],
  authors: [{ name: SITE.author }],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    locale: SITE.locale,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <NewYearBadge />
          <Toaster />
        </ThemeProvider>
        {/* Vercel Web Analytics — page-view KPIs (inscriptions/semaine, pages de
            sortie) pilotés depuis Vercel → Analytics. Same-origin script
            (/_vercel/insights), donc compatible avec la CSP existante. */}
        <Analytics />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
