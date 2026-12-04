import type { Metadata, Viewport } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import './restructure.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { authorName, site, base } from '@/lib/site';
import { publication } from '@/lib/publication';
import { PublicationAnalytics } from '@/components/PublicationAnalytics';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const sourceSerif = Source_Serif_4({ subsets: ['latin'], display: 'swap', variable: '--font-source-serif', style: ['normal', 'italic'], axes: ['opsz'] });

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: `Think Sriram | ${site.tagline}`, template: '%s | Think Sriram' },
  description: publication.description,
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
  openGraph: { siteName: site.title, title: site.title, description: publication.description, type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] }
};
export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Person', '@id': base + '/about#sriram', name: authorName, url: base + '/about', sameAs: [site.linkedin] },
      { '@type': 'WebSite', '@id': base + '/#website', name: site.title, alternateName: `${site.title}: ${site.tagline}`, url: base, description: publication.description, author: { '@id': base + '/about#sriram' }, publisher: { '@id': base + '/about#sriram' } }
    ]
  };
  return <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}><body><SiteHeader /><main id="main" tabIndex={-1}>{children}</main><SiteFooter /><PublicationAnalytics /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></body></html>;
}
