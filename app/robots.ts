import { base } from "../edition/model";
export default function robots() {
  return process.env.SITE_ENV === "staging" ||
    process.env.VERCEL_ENV === "preview"
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/" }, sitemap: base + "/sitemap.xml" };
}
