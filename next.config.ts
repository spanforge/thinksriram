import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep article metadata in the initial head for reliable crawlers and previews.
  htmlLimitedBots: /.*/,
  outputFileTracingIncludes: {
    "/*": ["./content/**/*", "./public/images/think-sriram-better-futures.png"]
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
