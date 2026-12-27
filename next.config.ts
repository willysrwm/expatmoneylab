import type { NextConfig } from "next";

// On Vercel (VERCEL=1), use the standard output so zero-config deployment works.
// Locally / in the sandbox, keep "standalone" for the preview runtime.
const isVercel = process.env.VERCEL === "1";

// ── Site-wide security headers (applied to every route) ──────────────────────
// The CSP deliberately allows Google Translate's hosts (translate.googleapis.com
// / translate.google.com) because visitors translate the site — a stricter
// policy would silently break that feature. Everything else is same-origin.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://translate.googleapis.com https://translate.google.com",
      "style-src 'self' 'unsafe-inline' https://translate.googleapis.com",
      "img-src 'self' data:",
      "font-src 'self' data:",
      "connect-src 'self' https://translate.googleapis.com https://translate.google.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  ...(isVercel ? {} : { output: "standalone" as const }),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
