import type { MetadataRoute } from 'next';

/** Staging and preview deployments must not be indexed (Restructuring Spec V1.0, §11.7). Production is unchanged. */
const isStaging = process.env.SITE_ENV === 'staging' || process.env.VERCEL_ENV === 'preview';

export default function robots(): MetadataRoute.Robots {
  if (isStaging) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://thinksriram.com/sitemap.xml' };
}
