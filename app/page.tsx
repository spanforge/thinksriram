import Link from 'next/link';
import { editorialArticles, latestThinking, publication } from '@/lib/publication';
import { areas, ventures } from '@/lib/areas';
import { EditorialCards } from '@/components/EditorialCards';
import { NewsletterSignup } from '@/components/NewsletterSignup';
import { BookCover } from '@/components/BookReader';
import { bookPath, getBook } from '@/lib/books';
import { contentHref, formatDate, getAllContent } from '@/lib/content';
import { articleKind } from '@/lib/discovery';
import { latestAdditions } from '@/lib/latest';
export const metadata = { title: { absolute: 'Think Sriram | Better Careers, Brighter Futures' }, description: publication.description, alternates: { canonical: '/' } };
export default function Home() {
  const latest = latestThinking();
  // The newest essay published on this site (series reflections and stories excluded). getAllContent() is newest first.
  const essay = getAllContent().find(item => articleKind(item) === 'Essay');
  const featured = essay && { title: essay.title, url: contentHref(essay), publishedAt: essay.publishedAt,
    description: (publication.summaries as Record<string, string>)[essay.slug] || essay.description };
  const book = getBook('before-you-reach-a-conclusion');
  const added = latestAdditions(3);
  return <>
    <section className="publication-hero"><div className="shell">
      <p className="eyebrow">AN INDEPENDENT PUBLICATION</p>
      <h1>Better Careers, Brighter Futures.</h1>
      <p className="hero-deck">Independent writing on how work, technology, economics, and learning shape the decisions we make.</p>
      <div className="home-features">
        {featured && <article className="home-feature home-essay">
          <p className="eyebrow">Featured essay</p>
          <h2><Link href={featured.url}>{featured.title}</Link></h2>
          <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
          <p className="home-feature-description">{featured.description}</p>
          <Link className="home-feature-link" href={featured.url}>Read the essay</Link>
        </article>}
        {book && <article className="home-feature home-book">
          <BookCover book={book} />
          <div>
            <p className="eyebrow">New book</p>
            <h2>{book.title}</h2>
            <p className="home-feature-description">Explore how beliefs take shape, how evidence can mislead, and when you’ve examined a conclusion enough to act.</p>
            <div className="home-book-actions">
              <Link className="home-feature-link" href={bookPath(book)}>Read free online</Link>
              <Link href="/books">Browse all books</Link>
            </div>
          </div>
        </article>}
      </div>
      <p className="home-reading-path"><Link href="/start-here">Start with five selected reads</Link></p>
    </div></section>
    <div className="shell">
      {added.length > 0 && <section className="publication-section" aria-labelledby="recently-added-heading">
        <div className="section-heading"><h2 id="recently-added-heading">New Across the Site</h2></div>
        <div className="editorial-grid">{added.map(item => <article className="editorial-card" key={item.href}>
          <p className="eyebrow">{item.section} · {item.kind}</p>
          <h3><Link href={item.href}>{item.title}</Link></h3>
          <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
          <p>{item.description}</p>
          <Link className="article-read" href={item.href} aria-label={`Open: ${item.title}`}>Read <span aria-hidden="true">→</span></Link>
        </article>)}</div>
      </section>}
      <section className="publication-section"><div className="section-heading"><h2>Latest Essays</h2><Link href="/writing">All writing →</Link></div><EditorialCards articles={latest.filter(article => article.url !== featured?.url)} /></section>
      <section className="publication-section" aria-labelledby="explore-heading"><div className="section-heading"><h2 id="explore-heading">Explore What Matters</h2><Link href="/topics">All topics →</Link></div>
        <div className="area-doors">{areas.map(area => <article className="area-door" key={area.slug}>
          <p className="eyebrow">{area.label}</p>
          <h3>{area.promise}</h3>
          <p>{area.description}</p>
          <ul>{area.links.filter(link => link.href !== '/writing').map(link => <li key={link.href}>{/^https?:/.test(link.href)
            ? <a href={link.href} rel="noopener">{link.label}</a> : <Link href={link.href}>{link.label}</Link>}</li>)}</ul>
        </article>)}</div>
      </section>
      <section className="publication-section founder-note"><div><p className="eyebrow">THE PERSON BEHIND THE PUBLICATION</p><h2>A Note from Sriram</h2></div><div>
        <p>I have spent nearly three decades working across technology, business, and professional capability development.</p>
        <p>Through Think Sriram, I explore questions about the future of careers, the impact of technology, lifelong learning, economics, and the decisions that shape our lives.</p>
        <p>My aim is to make complex developments easier to understand, challenge assumptions, and share perspectives that help people think more independently about their futures.</p>
        <p>Think Sriram is an independent personal publication. My work with founders on product ideas and adoption happens separately, through <a href={ventures.adoptrivo.url} rel="noopener">{ventures.adoptrivo.name}</a>.</p><Link href="/about">More About Sriram →</Link>
      </div></section>
      <NewsletterSignup id="home-subscribe" />
    </div>
  </>;
}

export const dynamic = 'force-dynamic';
