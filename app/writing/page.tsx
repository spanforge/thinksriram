import Link from 'next/link';
import { editorialArticles, pillars } from '@/lib/publication';
import { getAllContent, contentHref } from '@/lib/content';
import { topicFor } from '@/lib/site';
import { matchesSearch, seriesSlug } from '@/lib/discovery';
import { editorialPillars, isEditorialPillar } from '@/lib/pillars';
import { EditorialCards } from '@/components/EditorialCards';
import { ArchiveFilters } from '@/components/ArchiveFilters';
/* The Insights archive. It keeps its original /writing URL (spec §5: preserve canonical URLs); /insights redirects here. */
export const metadata = { title: 'Insights', description: 'Insights from Think Sriram across education and human development, business and innovation, and artificial intelligence. Search the complete archive.', alternates: { canonical: '/writing' } };
export default async function Writing({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = await searchParams;
  const value = (key: string) => (Array.isArray(raw[key]) ? raw[key][0] : raw[key]) || '';
  const query = value('q'), topic = value('topic'), year = value('year'), series = value('series');
  const pillar = isEditorialPillar(value('pillar')) ? value('pillar') : '';
  const local = getAllContent();
  const localByUrl = new Map(local.map(item => [contentHref(item), item]));
  const all = editorialArticles();
  const filtered = all.filter(article => {
    const item = localByUrl.get(article.url);
    return (!pillar || article.editorialPillar === pillar) &&
      (!topic || article.pillar === topic || !!item && topicFor(item).slug === topic) && (!year || article.publishedAt.startsWith(year)) &&
      (!series || (series === 'standalone' ? !item?.series : !!item?.series && seriesSlug(item.series) === series)) &&
      (item ? matchesSearch(item, query) : query.toLowerCase().trim().split(/\s+/).every(word => [article.title, article.description, pillars.find(p => p.slug === article.pillar)?.label].join(' ').toLowerCase().includes(word)));
  });
  const pages = Math.max(1, Math.ceil(filtered.length / 10));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(value('page'))) || 1));
  const params = (extra: Record<string, string>) => {
    const entries = Object.entries({ q: query, pillar, topic, year, series, ...extra }).filter(([, v]) => v);
    return entries.length ? '/writing?' + new URLSearchParams(entries) : '/writing';
  };
  const href = (number: number) => params({ page: String(number) });
  const seriesOptions = [...new Set(local.map(p => p.series).filter((s): s is string => !!s))].map(label => ({ label, slug: seriesSlug(label) }));
  const count = (slug: string) => all.filter(article => article.editorialPillar === slug).length;
  return <div className="shell page-content writing-archive"><header className="page-heading"><p className="eyebrow">INSIGHTS</p><h1>Insights</h1><p>Short perspectives and essays across the three pillars, newest first. For long-form analysis, see <Link href="/research">Research</Link>.</p></header>
    <nav className="pillar-filter" aria-label="Filter by pillar">
      <ul>
        <li><Link href={params({ pillar: '', page: '' })} aria-current={!pillar ? 'page' : undefined}>All pillars <span>{all.length}</span></Link></li>
        {editorialPillars.map(item => <li key={item.slug}><Link href={params({ pillar: item.slug, page: '' })} aria-current={pillar === item.slug ? 'page' : undefined}>{item.label} <span>{count(item.slug)}</span></Link></li>)}
      </ul>
    </nav>
    <ArchiveFilters query={query} pillar={pillar} topic={topic} year={year} series={series} topics={pillars} years={[...new Set(all.map(a => a.publishedAt.slice(0, 4)))]} seriesOptions={seriesOptions} />
    <div className="writing-archive-links"><p className="result-count" role="status">{filtered.length} {filtered.length === 1 ? 'article' : 'articles'}{query && ` matching “${query}”`}</p><Link href="/series">Browse series</Link></div>
    {filtered.length ? <EditorialCards headingLevel={2} articles={filtered.slice((page - 1) * 10, page * 10)} /> : <div className="empty-note"><p>No articles match these choices.</p><Link href="/writing">View all insights</Link></div>}
    {filtered.length > 0 && <nav className="pagination" aria-label="Archive pages">{page > 1 ? <Link href={href(page - 1)} rel="prev">← Newer insights</Link> : <span />}<span>Page {page} of {pages}</span>{page < pages ? <Link href={href(page + 1)} rel="next">Older insights →</Link> : <span />}</nav>}
  </div>;
}
