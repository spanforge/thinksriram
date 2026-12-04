import type { Metadata } from 'next';
import Link from 'next/link';
import { allEntries, entryHref, entryPillars, isPublic } from '@/lib/ai-economics';
import { formatDate } from '@/lib/content';
import { frameworkPath, frameworksFor } from '@/lib/frameworks';
import { editorialPillar } from '@/lib/pillars';
import { books, bookPath } from '@/lib/books';

export const metadata: Metadata = {
  title: 'Research',
  description: 'Flagship, evidence-based research from Think Sriram: methodology, assumptions, limitations and references, published openly.',
  alternates: { canonical: '/research' },
};

export default function ResearchPage() {
  // Research manuscripts all live in the AI Economics hub today; their canonical URLs stay there.
  const research = allEntries().filter(entry => isPublic(entry) && entry.contentType === 'research')
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '') || a.title.localeCompare(b.title));
  const ai = editorialPillar('ai')!;
  return <div className="shell page-content research-page">
    <header className="page-heading">
      <p className="eyebrow">RESEARCH</p>
      <h1>Research</h1>
      <p>Long-form, evidence-based analysis. Each paper sets out its sources, assumptions and limitations, and separates established findings from proposals.</p>
    </header>
    {research.length ? <ol className="research-list">{research.map(entry => {
      const href = entryHref(entry);
      const related = frameworksFor(href);
      return <li key={entry.id} className="research-item">
        <p className="eyebrow">{ai.label} · {entryPillars(entry).slice(0, 2).map(pillar => pillar.label).join(' · ')}</p>
        <h2><Link href={href}>{entry.title}</Link></h2>
        <p className="research-meta">{entry.publishedAt && <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>} · {entry.readingTime} min read · Version {entry.version}</p>
        <p className="research-abstract"><strong>Abstract.</strong> {entry.deck}</p>
        {related.length > 0 && <p className="research-related">Framework: {related.map((framework, index) => <span key={framework.slug}>{index > 0 && ', '}<Link href={frameworkPath(framework.slug)}>{framework.name}</Link></span>)}</p>}
        <Link className="home-feature-link" href={href} aria-label={`Read the research: ${entry.title}`}>Read the research</Link>
      </li>;
    })}</ol> : <p className="empty-note">New research will appear here when it is published.</p>}
    <section className="research-more" aria-labelledby="research-more-heading">
      <h2 id="research-more-heading">More evidence-based work</h2>
      <ul>
        <li><Link href="/ai-economics">AI Economics hub</Link>: research, insights and lessons across twelve subject areas.</li>
        <li><Link href="/frameworks">Frameworks</Link>: the methods proposed in this research and in the books.</li>
        {books.map(book => <li key={book.slug}><Link href={bookPath(book)}>{book.title}</Link>: {book.subtitle}, with full references.</li>)}
      </ul>
    </section>
  </div>;
}

export const dynamic = 'force-dynamic';
