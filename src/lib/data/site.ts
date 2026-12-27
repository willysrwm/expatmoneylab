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

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  // Translatable wording (Google Translate treats "Money Finder" — Title
  // Case — as a product name and leaves it in English; a sentence-like label
  // gets translated like every other menu item). The product keeps its
  // "Expat Money Finder" name on the /finder page itself.
  { id: "finder", label: "Find my setup" },
  { id: "calculator", label: "Fee Calculator" },
  { id: "guides", label: "Guides" },
  { id: "money-stacks", label: "Money Stacks" },
  { id: "trust", label: "How We Test" },
  { id: "newsletter", label: "Newsletter" },
] as const;
