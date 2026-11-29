import { worldRoutes } from '@/lib/world';
import { humanAdvantageRoutes } from '@/lib/human-advantage';
import { episodes, videos } from '@/lib/human-advantage-media';
import { books, bookPath } from '@/lib/books';
import careerRoutes from '@/lib/career/routes.json';
import {guideSalesContent} from '@/lib/career/guideSalesContent';
import {pillars} from '@/lib/publication';
export const dynamic="force-dynamic";
import {seriesSlug} from '@/lib/discovery';
import type {MetadataRoute} from 'next';import {getAllContent,contentHref} from '@/lib/content';import {base,reading,topics,topicFor} from '@/lib/site';export default function sitemap():MetadataRoute.Sitemap{const posts=getAllContent();const media = [['podcasts', episodes()], ['videos', videos()]] as const;return [...worldRoutes().map(route=>({url:base+route})),...humanAdvantageRoutes().map(route=>({url:base+route})),...media.flatMap(([section,items])=>items.length?[{url:base+'/human-advantage/'+section},...items.map(item=>({url:base+'/human-advantage/'+section+'/'+item.slug}))]:[]),{url:base+'/books'},...books.flatMap(book=>[bookPath(book),...book.sections.map(section=>bookPath(book,section.slug))]).map(path=>({url:base+path})),...careerRoutes.filter(p=>!['/payment-status','/report'].includes(p)).map(p=>({url:base+p})),...Object.entries(guideSalesContent).filter(([,c])=>c.category!=='ai-literacy').map(([slug])=>({url:base+'/guides/'+slug})),...pillars.map(p=>({url:base+'/topics/'+p.slug})),...['/resources','','/start-here','/writing','/topics',...(reading.length ? ['/reading'] : []),'/about','/contact','/privacy','/editorial-notes','/series'].map(p=>({url:base+p})),...[...new Set(posts.map(p=>p.series).filter((name):name is string=>!!name))].map(name=>({url:base+'/series/'+seriesSlug(name)})),...posts.map(p=>({url:base+contentHref(p),lastModified:new Date(p.updatedAt||p.publishedAt)})),...topics.filter(t=>posts.some(p=>topicFor(p).slug===t.slug)).map(t=>({url:base+'/topics/'+t.slug}))]}
