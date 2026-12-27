import type { NextConfig } from "next";

// On Vercel (VERCEL=1), use the standard output so zero-config deployment works.
// Locally / in the sandbox, keep "standalone" for the preview runtime.
//
// Security headers live in vercel.json (single source of truth, applied in
// production incl. the CSP tuned for Google Translate / analytics); do NOT
// duplicate them here — double CSP headers would silently intersect and break
// features.
const isVercel = process.env.VERCEL === "1";

const nextConfig: NextConfig = {
  ...(isVercel ? {} : { output: "standalone" as const }),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
