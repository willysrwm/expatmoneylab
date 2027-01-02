export const SITE = {
  name: "Expat Money Lab",
  tagline: "Banking, cards & investing guides for people starting fresh abroad",
  description:
    "Practical, tested guides for new arrivals and expats: open US bank accounts without credit history, avoid hidden transfer fees, and pick beginner-friendly brokers.",
  // Custom domain bought on Cloudflare. IMPORTANT: add this domain in Vercel
  // (Settings → Domains) and wait for "Valid Configuration" BEFORE uploading
  // this file, so canonical/sitemap/OG URLs point to a live domain.
  url: "https://www.expatmoneylab.com",
  author: "The Expat Money Lab Team", // TODO: replace with your real author name (E-E-A-T matters for SEO)
  foundedYear: 2026,
  locale: "en_US",
};

/** A leaf inside a dropdown menu. Either an href (plain link) or a homepage
 *  sectionId (scrolls on the homepage; navigates to /#section elsewhere). */
export type NavChild = {
  label: string;
  href?: string;
  sectionId?: string;
  /** ISO code → public/images/flags/<code>.svg, rendered before the label. */
  flag?: string;
};

/** One top-level menu with its dropdown children. */
export type NavMenu = {
  id: string;
  label: string;
  children: NavChild[];
};

// Restructured header: 5 top-level dropdowns instead of 7 flat items, so the bar
// stays light and every page remains one click away. "Home" lists every homepage
// section (the visitor can jump straight to any block), Tools groups the
// interactive pages, Guides and Money Stacks list their content, About holds the
// legal/trust pages. Mirrored in the mobile drawer (header.tsx).
export const NAV_MENUS: NavMenu[] = [
  {
    id: "home",
    label: "Home",
    children: [
      { label: "Start here", sectionId: "home" },
      { label: "Six pillars, in order", sectionId: "pillars" },
      { label: "Fee calculator", sectionId: "calculator" },
      { label: "Solution Finder", sectionId: "solutions" },
      { label: "Guides", sectionId: "guides" },
      { label: "Money stacks", sectionId: "money-stacks" },
      { label: "Data & stats", sectionId: "stats" },
      { label: "Newsletter", sectionId: "newsletter" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    children: [
      { label: "Solution Finder", href: "/solution-finder" },
      { label: "Money Finder", href: "/finder" },
      { label: "Receiving details finder", href: "/receive" },
      { label: "Fee calculator", sectionId: "calculator" },
      { label: "Data & stats", href: "/stats" },
      { label: "Compare credit cards", href: "/credit-cards" },
      { label: "Compare savings accounts", href: "/savings-accounts" },
      { label: "Compare personal loans", href: "/loans" },
      { label: "Mortgage rules & calculator", href: "/mortgage" },
    ],
  },
  {
    id: "guides",
    label: "Guides",
    children: [
      { label: "All 26 guides", href: "/guides" },
      { label: "Credit cards & savings compared", href: "/credit-cards" },
      { label: "Credit score, country by country", href: "/credit-score" },
      { label: "Personal loans compared", href: "/loans" },
      { label: "Mortgage rules & calculator", href: "/mortgage" },
      { label: "US bank account from zero", href: "/guides/us-bank-account-new-arrivals-no-credit-history" },
      { label: "Send money home for less", href: "/guides/send-money-home-low-fees-any-country" },
      { label: "First credit card as a newcomer", href: "/guides/first-credit-card-newcomer-no-credit-history" },
      { label: "Deposit insurance explained", href: "/guides/deposit-insurance-expats-fdic-fscs-eu" },
    ],
  },
  {
    id: "money-stacks",
    label: "Money Stacks",
    children: [
      { label: "Overview — all countries", href: "/money-stack" },
      { label: "United States", href: "/money-stack/usa", flag: "us" },
      { label: "United Kingdom", href: "/money-stack/uk", flag: "gb" },
      { label: "Germany", href: "/money-stack/germany", flag: "de" },
      { label: "France", href: "/money-stack/france", flag: "fr" },
      { label: "Netherlands", href: "/money-stack/netherlands", flag: "nl" },
      { label: "Spain", href: "/money-stack/spain", flag: "es" },
      { label: "Ireland", href: "/money-stack/ireland", flag: "ie" },
    ],
  },
  {
    id: "about",
    label: "About",
    children: [
      { label: "How we test", href: "/how-we-test" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Newsletter", sectionId: "newsletter" },
    ],
  },
];

// Kept for the scroll-spy on the homepage (app.tsx): the top-level ids.
export const NAV_ITEMS = NAV_MENUS.map(({ id, label }) => ({ id, label }));
