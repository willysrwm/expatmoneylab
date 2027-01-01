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
  // Security headers on every response (Vercel applies these natively).
  // CSP: same-origin only; 'unsafe-inline' is required by Next.js hydration
  // and the JSON-LD blocks. img-src allows https so provider/hosted images
  // (e.g. email-logo, affiliate creatives) keep working; frame-ancestors
  // blocks clickjacking. Adjust deliberately before allowing more.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "font-src 'self' data:",
              "connect-src 'self' https:",
              "frame-ancestors 'self'",
              "base-uri 'self'",
              "form-action 'self'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
