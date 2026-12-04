import type { Metadata } from 'next';
import Link from 'next/link';
import { BookCover } from '@/components/BookReader';
import { bookPath, getBook } from '@/lib/books';
import { contentHref, getAllContent } from '@/lib/content';
import { articleKind } from '@/lib/discovery';
import { readingPath } from '@/lib/reading-path';
import { editorialPillar } from '@/lib/pillars';
import { allEntries, entryHref, isPublic } from '@/lib/ai-economics';

export const metadata: Metadata = {
  title: 'Start Here',
  description: 'Where to begin with Think Sriram: five short reads, one piece from each pillar and two free books on thinking clearly and deciding well.',
  alternates: { canonical: '/start-here' },
};

export default function StartHere() {
  const articles = getAllContent();
  const research = allEntries().find(entry => entry.slug === 'the-economics-of-ai-verification' && isPublic(entry));
  const team = articles.find(item => item.slug === 'why-talented-teams-underperform');
  const socrates = articles.find(item => item.slug === 'socrates-and-the-art-of-the-right-question');
  const pillarReads = [
    socrates && { pillar: 'education-and-human-development', kind: articleKind(socrates), title: socrates.title, href: contentHref(socrates), lead: 'Three questions for deciding whether a convincing AI answer deserves your trust.' },
    team && { pillar: 'business-and-innovation', kind: articleKind(team), title: team.title, href: contentHref(team), lead: 'How relationships, context and ways of working shape what a team of capable people achieves.' },
    research && { pillar: 'ai', kind: 'Research', title: research.title, href: entryHref(research), lead: 'When AI generates work faster than experts can review it, verification capacity can limit the value.' },
  ].filter((pick): pick is { pillar: string; kind: string; title: string; href: string; lead: string } => !!pick);
  const longerReads = [
    { slug: 'think-beyond-ai', blurb: 'Choose this if you want to use AI while developing your own reasoning and judgment. Includes a 30-day practice challenge.' },
    { slug: 'before-you-reach-a-conclusion', blurb: 'Choose this if you want to examine your beliefs, weigh evidence, and make decisions under uncertainty. Includes two practical appendices.' },
  ];
  return <div className="shell page-content start-here">
    <header className="page-heading">
      <h1>Start Here</h1>
      <p>Begin with five pieces on how we work together, ask better questions, and make decisions when the answer is uncertain.</p>
    </header>
    <ol className="reading-path" aria-label="Five starting reads">
      {readingPath.map(pick => {
        const article = articles.find(item => item.slug === pick.slug);
        if (!article) return null;
        return <li key={pick.slug}>
          <p className="eyebrow">{articleKind(article)} · {article.readingTime} min read</p>
          <h2><Link href={contentHref(article)}>{article.title}</Link></h2>
          <p>{pick.lead}</p>
        </li>;
      })}
    </ol>
    <section className="start-here-pillars" aria-labelledby="pillar-reads">
      <h2 id="pillar-reads">One from each pillar</h2>
      <p>The work spans three pillars. If you want a sense of the range, read one piece from each.</p>
      <ul className="editorial-grid">{pillarReads.map(pick => {
        const pillar = editorialPillar(pick.pillar)!;
        return <li className="editorial-card" key={pick.href}>
          <p className="eyebrow">{pillar.label} · {pick.kind}</p>
          <h3><Link href={pick.href}>{pick.title}</Link></h3>
          <p>{pick.lead}</p>
          <Link className="article-read" href={pillar.hub.href}>More in {pillar.short} <span aria-hidden="true">→</span></Link>
        </li>;
      })}</ul>
    </section>
    <section aria-labelledby="longer-reads">
      <h2 id="longer-reads">Longer reads</h2>
      <div className="start-here-books">
        {longerReads.map(({ slug, blurb }) => {
          const book = getBook(slug);
          if (!book) return null;
          return <article key={slug} className="home-feature home-book start-here-book">
            <BookCover book={book} />
            <div>
              <h3><Link href={bookPath(book)}>{book.title}</Link></h3>
              <p className="home-feature-description">{blurb}</p>
              <Link className="home-feature-link" href={bookPath(book, 'introduction')}
                aria-label={`Read the introduction to ${book.title}`}>Read the introduction</Link>
            </div>
          </article>;
        })}
      </div>
    </section>
    <p className="start-here-archive"><Link href="/writing">Browse the full writing archive</Link></p>
  </div>;
}

export const dynamic = 'force-dynamic';
