import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep article metadata in the initial head for reliable crawlers and previews.
  htmlLimitedBots: /.*/,
  outputFileTracingIncludes: {
    "/*": ["./content/**/*", "./public/images/think-sriram-better-futures.png"]
  },
  // The original Career Intelligence products were retired. Old URLs land on the
  // coming-soon page. Temporary (307) so the relaunch can reuse these paths.
  async redirects() {
    const retired = [
      "/guides", "/guides/:path*", "/products", "/products/:path*", "/bundles", "/assessments",
      "/reports", "/report", "/career-intelligence-report", "/career-intelligence-report/:path*",
      "/frameworks", "/frameworks/:path*", "/free", "/free/:path*", "/ai-literacy", "/ai-literacy/:path*",
      "/methodology", "/services/:path*", "/tools/:path*", "/payment-status", "/purchase-terms",
      "/refund", "/disclaimer", "/resources",
    ];
    return retired.map(source => ({ source, destination: "/careers", permanent: false }));
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
    ] }, { source: "/world/sw.js", headers: [{ key: "Service-Worker-Allowed", value: "/world" }, { key: "Cache-Control", value: "no-cache" }] }];
  },
  images: {
    formats: ["image/avif", "image/webp"]
  }
};

export default nextConfig;
