import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articleBlocks, Markdown } from '@/components/Markdown';
import { ArticleToc, ReadingProgress } from '@/components/ReadingProgress';
import { AdoptrivoInvite } from '@/components/AdoptrivoInvite';
import { formatDate } from '@/lib/content';
import { authorName, base } from '@/lib/site';
import {
  aiEconomicsIntro, aiEconomicsPath as root, aiEconomicsTagline, aiEconomicsTitle, ainternalsUrl, editorialThreshold,
  entriesForPillar, entryHref, entryPillars, formatForSection, formats, isPublic, lessonLabel, lessonOrder, pillarById, pillarBySlug, pillarHref,
  pillars, previewEnabled, publicationBlockers, register, relatedEntries, searchEntries, visibleEntries,
  type Entry, type FormatKey, type Pillar, type SearchQuery,
} from '@/lib/ai-economics';

type RawQuery = Record<string, string | string[] | undefined>;
type Props = { params: Promise<{ path?: string[] }>; searchParams: Promise<RawQuery> };

function findPage(path: string[]) {
  const [section, slug, ...rest] = path;
  if (rest.length) return;
  const entries = visibleEntries();
  const canonical = path.length ? `${root}/${path.join('/')}` : root;
  if (!section) return { kind: 'overview', title: aiEconomicsTitle, description: aiEconomicsTagline + ' ' + aiEconomicsIntro, canonical, entries } as const;
  if (section === 'topics') {
    if (!entries.length) return;
    if (!slug) return { kind: 'topics', title: 'Subjects', description: 'Search AI Economics, or browse by subject and format.', canonical, entries } as const;
    const pillar = pillarBySlug(slug);
    const items = pillar ? entriesForPillar(entries, pillar) : [];
    if (pillar && items.length) return { kind: 'topic', title: pillar.label, description: `Research and perspectives on ${pillar.label.toLowerCase()}.`, canonical, pillar, entries: items } as const;
    return;
  }
  if (section === 'register') {
    if (!previewEnabled() || slug) return;
    return { kind: 'register', title: 'Editorial register', description: 'Internal recovery and publication status. Visible only in local preview.', canonical, entries } as const;
  }
  const match = formatForSection(section);
  if (!match) return;
  const [type, format] = match;
  const items = type === 'lesson' ? lessonOrder(entries) : entries.filter(entry => entry.contentType === type);
  if (!items.length) return;
  if (!slug) return { kind: 'format', title: format.plural, description: format.description, canonical, type, entries: items } as const;
  const entry = items.find(item => item.slug === slug);
  if (entry) return { kind: 'entry', title: entry.title, description: entry.deck || format.description, canonical, entry, entries } as const;
}

type Page = NonNullable<ReturnType<typeof findPage>>;
const pageIsPublic = (page: Page) => page.kind === 'entry' ? isPublic(page.entry) : page.kind !== 'register' && page.entries.every(isPublic);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findPage((await params).path ?? []);
  if (!page) return {};
  const title = page.kind === 'overview' ? { absolute: `${aiEconomicsTitle} | Think Sriram` } : `${page.title} · ${aiEconomicsTitle}`;
  return {
    title, description: page.description, alternates: { canonical: page.canonical },
    robots: pageIsPublic(page) ? undefined : { index: false, follow: false },
    openGraph: { title: page.title, description: page.description, url: page.canonical, siteName: 'Think Sriram', locale: 'en_GB',
      type: page.kind === 'entry' ? 'article' : 'website',
      images: page.kind === 'entry' && page.entry.image ? [{ url: page.entry.image, alt: page.entry.imageAlt }] : [{ url: '/opengraph-image', width: 1200, height: 630 }] },
  };
}

function query(raw: RawQuery): SearchQuery {
  const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)?.trim().slice(0, 120) || undefined;
  return { q: one(raw.q), pillar: one(raw.pillar), format: one(raw.format) };
}

function StatusBadge({ entry }: { entry: Entry }) {
  if (isPublic(entry)) return null;
  return <span className="aie-badge">Preview · {entry.editorial.status.replace(/-/g, ' ')}</span>;
}

function EntryMeta({ entry }: { entry: Entry }) {
  return <p className="aie-meta">
    {entry.publishedAt && isPublic(entry) && <><time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time><span aria-hidden="true">·</span></>}
    <span>{entry.readingTime} min read</span>
    <StatusBadge entry={entry} />
  </p>;
}

function EntryCard({ entry, heading = 'h3' }: { entry: Entry; heading?: 'h2' | 'h3' }) {
  const Heading = heading;
  const pillar = pillarById(entry.primaryPillar)!;
  return <article className="aie-card">
    <p className="eyebrow">{lessonLabel(entry) || formats[entry.contentType].label} · {pillar.label}</p>
    <Heading><Link href={entryHref(entry)}>{entry.title}</Link></Heading>
    {entry.deck && <p>{entry.deck}</p>}
    <EntryMeta entry={entry} />
  </article>;
}

function SearchForm({ action, current, showFormat }: { action: string; current: SearchQuery; showFormat?: FormatKey[] }) {
  return <form className="aie-search" action={action} role="search">
    <label className="aie-search-q">Search
      <input type="search" name="q" defaultValue={current.q} placeholder="e.g. cooling, payback, recurring revenue" />
    </label>
    <label>Subject
      <select name="pillar" defaultValue={current.pillar ?? ''}>
        <option value="">All subjects</option>
        {pillars.map(p => <option key={p.id} value={p.slug}>{p.label}</option>)}
      </select>
    </label>
    {showFormat && showFormat.length > 1 && <label>Format
      <select name="format" defaultValue={current.format ?? ''}>
        <option value="">All formats</option>
        {showFormat.map(type => <option key={type} value={formats[type].section}>{formats[type].plural}</option>)}
      </select>
    </label>}
    <div className="aie-search-actions">
      <button type="submit">Search</button>
      {(current.q || current.pillar || current.format) && <Link href={action}>Clear</Link>}
    </div>
  </form>;
}

function Results({ items, current }: { items: Entry[]; current: SearchQuery }) {
  const filtered = searchEntries(items, current);
  const filteredBy = current.q || current.pillar || current.format;
  return <>
    <p className="aie-count" role="status">{filtered.length} {filtered.length === 1 ? 'result' : 'results'}{filteredBy ? ' for your search' : ''}</p>
    {filtered.length ? <div className="aie-list">{filtered.map(entry => <EntryCard key={entry.id} entry={entry} heading="h2" />)}</div>
      : <p>Nothing matches yet. Try a broader term or a different subject.</p>}
  </>;
}

function SubjectChips({ entries }: { entries: Entry[] }) {
  return <ul className="aie-chips">{pillars.map(pillar => {
    const count = entriesForPillar(entries, pillar).length;
    return <li key={pillar.id}>{count
      ? <Link href={pillarHref(pillar)}>{pillar.label} <span>{count}</span></Link>
      : <span className="aie-chip-quiet">{pillar.label}</span>}</li>;
  })}</ul>;
}

function Overview({ entries }: { entries: Entry[] }) {
  const research = entries.filter(entry => entry.contentType === 'research');
  const insights = entries.filter(entry => entry.contentType === 'insight');
  const lessons = lessonOrder(entries);
  const quick: [string, string, string][] = [];
  if (lessons.length) quick.push(['Lessons', `${root}/lessons`, 'Learn the economic foundations, in order']);
  if (research.length) quick.push(['Research', `${root}/research`, 'Long-form independent analysis']);
  if (insights.length) quick.push(['Insights', `${root}/insights`, 'Short economic perspectives']);
  if (entries.length) quick.push(['Explore subjects', `${root}/topics`, 'Twelve subjects, one search']);
  return <>
    <header className="aie-hero">
      <p className="eyebrow">Think Sriram · Knowledge hub</p>
      <h1>{aiEconomicsTitle}</h1>
      <p className="aie-tagline">{aiEconomicsTagline}</p>
      <p className="aie-intro">{aiEconomicsIntro}</p>
      {quick.length > 0 && <nav className="aie-quick" aria-label="AI Economics quick links">
        {quick.map(([label, href, note]) => <Link key={href} href={href}><strong>{label}</strong><small>{note}</small></Link>)}
      </nav>}
    </header>

    {lessons.length > 0 && <section className="aie-section" aria-labelledby="start-learning">
      <div className="aie-section-head"><h2 id="start-learning">Start learning</h2><Link href={`${root}/lessons`}>All lessons</Link></div>
      <div className="aie-feature-grid">{lessons.slice(0, 3).map(entry => <EntryCard key={entry.id} entry={entry} />)}</div>
    </section>}

    {research.length > 0 && <section className="aie-section" aria-labelledby="featured-research">
      <div className="aie-section-head"><h2 id="featured-research">Featured research</h2><Link href={`${root}/research`}>All research</Link></div>
      <div className="aie-feature-grid">{research.slice(0, 2).map(entry => <EntryCard key={entry.id} entry={entry} />)}</div>
    </section>}

    {insights.length > 0 && <section className="aie-section" aria-labelledby="latest-insights">
      <div className="aie-section-head"><h2 id="latest-insights">Latest insights</h2><Link href={`${root}/insights`}>All insights</Link></div>
      <div className="aie-feature-grid">{insights.slice(0, 3).map(entry => <EntryCard key={entry.id} entry={entry} />)}</div>
    </section>}

    <section className="aie-section" aria-labelledby="subjects">
      <div className="aie-section-head"><h2 id="subjects">Explore by subject</h2>{entries.length > 0 && <Link href={`${root}/topics`}>Search everything</Link>}</div>
      <p className="aie-lede">Each piece belongs to one primary subject and may touch others.</p>
      <SubjectChips entries={entries} />
    </section>

    {!entries.length && <section className="aie-section aie-empty">
      <h2>First publications</h2>
      <p>The first research, lessons and series are going through source and originality checks. They’ll appear here once approved, starting with the economics of AI infrastructure and electricity.</p>
    </section>}

    {ainternalsUrl && <aside className="aie-section aie-external">
      <h2>Work out the numbers</h2>
      <p>Calculators and cost tools live separately at AInternals. Think Sriram stays focused on independent explanation.</p>
      <a href={ainternalsUrl} rel="noopener">Visit AInternals ↗</a>
    </aside>}
  </>;
}

function EditorialStatus({ entry }: { entry: Entry }) {
  const blockers = publicationBlockers(entry);
  if (!blockers.length) return null;
  return <aside className="aie-gate" aria-labelledby="gate-heading">
    <h2 id="gate-heading">Not approved for publication</h2>
    <p>{entry.id} · version {entry.version} · original brand {entry.provenance.originalBrand} (v{entry.provenance.originalVersion}) · editorial score {entry.editorial.aiSlopScore ?? '—'}/120</p>
    <ul>{blockers.map(item => <li key={item}>{item}</li>)}</ul>
  </aside>;
}

function Article({ entry, entries }: { entry: Entry; entries: Entry[] }) {
  const blocks = articleBlocks(entry.body);
  const headings = blocks.filter(block => block.type === 'h2' && block.id).map(block => ({ id: String(block.id), label: String(block.label) }));
  const related = relatedEntries(entries, entry);
  const format = formats[entry.contentType];
  const [primary, ...secondary] = entryPillars(entry);
  return <article className="article-shell aie-article" lang={entry.language}>
    <ReadingProgress />
    <header className="article-header">
      <p className="eyebrow"><Link href={`${root}/${format.section}`}>{lessonLabel(entry) || format.label}</Link> · <Link href={pillarHref(primary)}>{primary.label}</Link></p>
      <h1>{entry.title}</h1>
      {entry.deck && <p className="article-deck">{entry.deck}</p>}
      <div className="article-meta"><Link href="/about">By {authorName}</Link><span>·</span>
        {entry.publishedAt && isPublic(entry) ? <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time> : <span>Version {entry.version}</span>}
        <span>· {entry.readingTime} min read</span></div>
    </header>
    {entry.image && <figure className="aie-cover"><Image src={entry.image} alt={entry.imageAlt ?? ''} width={1672} height={941} priority sizes="(max-width: 900px) 100vw, 880px" /></figure>}
    <EditorialStatus entry={entry} />
    {headings.length >= 3 && <ArticleToc headings={headings} />}
    <div className="article-body"><Markdown blocks={blocks} /></div>
    <footer className="aie-article-foot">
      {[primary, ...secondary].some(pillar => pillar.slug === 'business-models') && <AdoptrivoInvite eyebrow="Spotted an opportunity?" lead="If one of these problems looks like a business you could build, I’d be glad to test the idea with you." />}
      <p className="aie-also">Subjects: {[primary, ...secondary].map((pillar, index) => <span key={pillar.id}>{index > 0 && ', '}<Link href={pillarHref(pillar)}>{pillar.label}</Link></span>)}</p>
      {related.length > 0 && <section className="related-writing"><h2>Related in AI Economics</h2>
        <ul>{related.map(item => <li key={item.id}><Link href={entryHref(item)}>{item.title}</Link>{item.deck && <p>{item.deck}</p>}</li>)}</ul></section>}
      <p className="author-note"><Link href="/about">{authorName}</Link> writes independent analysis on the economics of AI. Figures in worked examples are illustrative unless a source is cited.<br /><Link href="/contact">Suggest a correction</Link></p>
    </footer>
  </article>;
}

function Register({ entries }: { entries: Entry[] }) {
  const manuscripts = new Map(entries.map(entry => [entry.id, entry]));
  return <>
    <p className="aie-lede">Internal only. This page returns 404 unless preview is on. Planned, summarised and reconstructed items are never published as originals. Approval requires a score of at least {editorialThreshold}/120 (14 or more in each of the eight dimensions), a source audit and an originality check.</p>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Editorial register">
      <table className="aie-register">
        <thead><tr><th scope="col">ID</th><th scope="col">Title</th><th scope="col">Type</th><th scope="col">Pillar</th><th scope="col">Asset</th><th scope="col">Recovery</th><th scope="col">Publication</th><th scope="col">Score</th><th scope="col">Notes</th></tr></thead>
        <tbody>{register.entries.map(item => {
          const manuscript = manuscripts.get(item.id);
          return <tr key={item.id}>
            <td><code>{item.id}</code></td>
            <td>{manuscript ? <Link href={entryHref(manuscript)}>{item.title}</Link> : item.title}</td>
            <td>{item.type}</td>
            <td>{item.primaryPillar ? pillarById(item.primaryPillar)?.label : 'Multiple'}</td>
            <td>{item.assetKind.replace(/-/g, ' ')}</td>
            <td>{item.recoveryStatus.replace(/-/g, ' ')}</td>
            <td><span className={`aie-status aie-status-${item.publicationStatus}`}>{item.publicationStatus.replace(/-/g, ' ')}</span></td>
            <td>{item.editorialScore ?? '—'}</td>
            <td>{item.notes}</td>
          </tr>;
        })}</tbody>
      </table>
    </div>
    <h2>Still to recover</h2>
    <ul>{register.recoverySources.map(source => <li key={source}>{source}</li>)}</ul>
  </>;
}

function schemaFor(page: Page) {
  const url = base + page.canonical;
  if (page.kind === 'entry' && isPublic(page.entry)) return { '@type': 'Article', headline: page.entry.title, description: page.description,
    inLanguage: page.entry.language, datePublished: page.entry.publishedAt, articleSection: entryPillars(page.entry).map(p => p.label),
    ...(page.entry.image ? { image: base + page.entry.image } : {}),
    author: { '@type': 'Person', '@id': base + '/about#sriram', name: authorName, url: base + '/about' }, mainEntityOfPage: url };
  return { '@type': 'CollectionPage', name: page.title, description: page.description, url };
}

function crumbs(page: Page): [string, string][] {
  const trail: [string, string][] = [[aiEconomicsTitle, root]];
  if (page.kind === 'topic') trail.push(['Subjects', `${root}/topics`]);
  if (page.kind === 'entry') trail.push([formats[page.entry.contentType].plural, `${root}/${formats[page.entry.contentType].section}`]);
  if (page.kind !== 'overview') trail.push([page.title, page.canonical]);
  return trail;
}

export default async function AiEconomicsPage({ params, searchParams }: Props) {
  const page = findPage((await params).path ?? []);
  if (!page) notFound();
  const current = query(await searchParams);
  const trail = crumbs(page);
  const schema = { '@context': 'https://schema.org', '@graph': [schemaFor(page), { '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Think Sriram', item: base },
    ...trail.map(([name, href], index) => ({ '@type': 'ListItem', position: index + 2, name, item: base + href })),
  ] }] };
  const availableFormats = page.kind === 'topics' ? (Object.keys(formats) as FormatKey[]).filter(type => page.entries.some(entry => entry.contentType === type)) : undefined;
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    {page.kind === 'overview' ? <Overview entries={page.entries} /> : <>
      <nav className="aie-crumb" aria-label="Breadcrumb">{trail.slice(0, -1).map(([name, href]) => <span key={href}><Link href={href}>{name}</Link> <span aria-hidden="true">/</span> </span>)}<span aria-current="page">{page.title}</span></nav>
      {page.kind === 'entry' ? <Article entry={page.entry} entries={page.entries} /> : <div className="aie-body">
        <header className="page-heading"><h1>{page.title}</h1><p>{page.description}</p></header>
        {page.kind === 'format' && <><SearchForm action={page.canonical} current={current} /><Results items={page.entries} current={current} /></>}
        {page.kind === 'topics' && <>
          <SearchForm action={page.canonical} current={current} showFormat={availableFormats} />
          <Results items={page.entries} current={current} />
          <section className="aie-section"><h2>All subjects</h2><SubjectChips entries={page.entries} /></section>
        </>}
        {page.kind === 'topic' && <TopicPage pillar={page.pillar} entries={page.entries} />}
        {page.kind === 'register' && <Register entries={page.entries} />}
      </div>}
    </>}
  </>;
}

function TopicPage({ pillar, entries }: { pillar: Pillar; entries: Entry[] }) {
  const primary = entries.filter(entry => entry.primaryPillar === pillar.id);
  const touching = entries.filter(entry => entry.primaryPillar !== pillar.id);
  return <>
    {primary.length > 0 && <section><h2 className="aie-subhead">Focused on this subject</h2><div className="aie-list">{primary.map(entry => <EntryCard key={entry.id} entry={entry} />)}</div></section>}
    {touching.length > 0 && <section><h2 className="aie-subhead">Also relevant</h2><div className="aie-list">{touching.map(entry => <EntryCard key={entry.id} entry={entry} />)}</div></section>}
    {pillar.slug === 'business-models' && <AdoptrivoInvite eyebrow="Thinking of building in the AI economy?" lead="Start with the customer’s problem, not the market’s growth rate. I can help you work out which problem is worth solving." />}
    <p className="aie-links"><Link href={`${root}/topics`}>All subjects</Link></p>
  </>;
}
