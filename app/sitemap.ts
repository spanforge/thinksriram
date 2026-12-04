import { worldRoutes } from '@/lib/world';
import { aiEconomicsRoutes } from '@/lib/ai-economics';
import { aiTopicRoutes } from '@/lib/ai-topics';
import { humanAdvantageRoutes } from '@/lib/human-advantage';
import { episodes, videos } from '@/lib/human-advantage-media';
import { books, bookPath } from '@/lib/books';
import { learnRoutes } from '@/lib/learn';
import { pillars } from '@/lib/publication';
import { seriesSlug } from '@/lib/discovery';
import { frameworkPath, frameworks } from '@/lib/frameworks';
import type { MetadataRoute } from 'next';
import { getAllContent, contentHref } from '@/lib/content';
import { base, reading, topics, topicFor } from '@/lib/site';
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllContent();
  const media = [['podcasts', episodes()], ['videos', videos()]] as const;
  return [
    ...worldRoutes().map(route => ({ url: base + route })),
    ...aiEconomicsRoutes().map(route => ({ url: base + route })),
    ...aiTopicRoutes().map(route => ({ url: base + route })),
    ...humanAdvantageRoutes().map(route => ({ url: base + route })),
    ...media.flatMap(([section, items]) => items.length ? [{ url: base + '/human-advantage/' + section }, ...items.map(item => ({ url: base + '/human-advantage/' + section + '/' + item.slug }))] : []),
    ...learnRoutes().map(route => ({ url: base + route })),
    { url: base + '/books' },
    ...books.flatMap(book => [bookPath(book), ...book.sections.map(section => bookPath(book, section.slug))]).map(path => ({ url: base + path })),
    ...pillars.map(p => ({ url: base + '/topics/' + p.slug })),
    ...['', '/start-here', '/innovation-and-adoption', '/writing', '/topics', '/careers', ...(reading.length ? ['/reading'] : []), '/about', '/contact', '/privacy', '/editorial-notes', '/series'].map(p => ({ url: base + p })),
    ...['/research', '/frameworks', '/ventures', ...frameworks.map(framework => frameworkPath(framework.slug))].map(p => ({ url: base + p })),
    ...[...new Set(posts.map(p => p.series).filter((name): name is string => !!name))].map(name => ({ url: base + '/series/' + seriesSlug(name) })),
    ...posts.map(p => ({ url: base + contentHref(p), lastModified: new Date(p.updatedAt || p.publishedAt) })),
    ...topics.filter(t => posts.some(p => topicFor(p).slug === t.slug)).map(t => ({ url: base + '/topics/' + t.slug })),
  ];
}
