import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  htmlLimitedBots: /.*/,
  outputFileTracingIncludes: { "/media/*": ["./edition/media/**/*"] },
  eslint: { dirs: ["app", "edition"] },
  poweredByHeader: false,
  images: { localPatterns: [{ pathname: "/media/**" }, { pathname: "/_next/static/media/**" }] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          ...(process.env.SITE_ENV === "staging" ||
          process.env.VERCEL_ENV === "preview"
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
            : []),
        ],
      },
      {
        source: "/world/sw.js",
        headers: [
          { key: "Service-Worker-Allowed", value: "/world" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
};
export default config;
