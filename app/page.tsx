import Link from 'next/link';
import { latestThinking, publication } from '@/lib/publication';
import { ventureList } from '@/lib/areas';
import { editorialPillars } from '@/lib/pillars';
import { site } from '@/lib/site';
import { NewsletterSignup } from '@/components/NewsletterSignup';
import { BookCover } from '@/components/BookReader';
import { bookPath, books } from '@/lib/books';
import { formatDate } from '@/lib/content';
import { allEntries, entryHref, isPublic, lessonLabel, lessonOrder } from '@/lib/ai-economics';
import { allCourses, courseMinutes, readingTime } from '@/lib/learn';
import { frameworkPath, frameworks, validationLabels } from '@/lib/frameworks';

export const metadata = { title: { absolute: `Think Sriram | ${site.tagline}` }, description: publication.description, alternates: { canonical: '/' } };

/** The flagship research piece shown on the homepage, if it is published. */
const featuredResearchSlug = 'the-economics-of-ai-verification';
/** Frameworks shown under Books and IP. */
const featuredFrameworks = ['verification-capacity-framework', 'intellectual-capability-gap', 'cognitive-reinvestment'];

export default function Home() {
  const latest = latestThinking();
  const published = allEntries().filter(isPublic);
  const research = published.find(entry => entry.slug === featuredResearchSlug && entry.contentType === 'research')
    ?? published.filter(entry => entry.contentType === 'research').sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))[0];
  const firstLesson = lessonOrder(published)[0];
  const literacy = allCourses().find(course => course.slug === 'literacy');
  const selected = featuredFrameworks.map(slug => frameworks.find(item => item.slug === slug)).filter(item => !!item);
  const otherVentures = ventureList.filter(venture => venture.slug !== 'think-sriram');

  return <>
    <section className="publication-hero home-hero" aria-labelledby="home-heading"><div className="shell">
      <p className="eyebrow">THINK SRIRAM · {site.tagline.toUpperCase()}</p>
      <h1 id="home-heading">{site.headline}</h1>
      <p className="hero-deck">{site.supportingCopy}</p>
      <div className="hero-actions">
        <Link className="brand-button" href="/start-here">Explore my work</Link>
        <a className="secondary-button" href={publication.subscribeUrl}>Subscribe <span aria-hidden="true">↗</span></a>
      </div>
    </div></section>

    <div className="shell">
      <section className="publication-section founder-note home-founder" aria-labelledby="founder-heading">
        <div><p className="eyebrow">THE FOUNDER</p><h2 id="founder-heading">Sriram Srinivasan</h2></div>
        <div>
          <p>I have spent nearly three decades working across technology, business and professional capability development.</p>
          <p>Think Sriram is where I publish my public thinking: research, books, learning resources and frameworks on human development, business and artificial intelligence. The aim is simple: {site.editorialPromise.charAt(0).toLowerCase() + site.editorialPromise.slice(1)}</p>
          <Link href="/about">About Sriram <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="publication-section" aria-labelledby="pillars-heading">
        <div className="section-heading"><h2 id="pillars-heading">Three Pillars</h2><Link href="/topics">All topics →</Link></div>
        <div className="area-doors pillar-cards">{editorialPillars.map(pillar => <article className="area-door" key={pillar.slug}>
          <p className="eyebrow">Pillar</p>
          <h3><Link href={pillar.hub.href}>{pillar.label}</Link></h3>
          <p>{pillar.description}</p>
          <ul>{pillar.links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
        </article>)}</div>
      </section>

      {latest.length > 0 && <section className="publication-section" aria-labelledby="latest-heading">
        <div className="section-heading"><h2 id="latest-heading">Latest Insights</h2><Link href="/writing">All insights →</Link></div>
        <div className="editorial-grid">{latest.map(article => <article className="editorial-card" key={article.url}>
          <p className="eyebrow">{editorialPillars.find(pillar => pillar.slug === article.editorialPillar)?.label}</p>
          <h3><Link href={article.url}>{article.title}</Link></h3>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <p>{article.description}</p>
          <Link className="article-read" href={article.url} aria-label={`Read: ${article.title}`}>Read <span aria-hidden="true">→</span>{article.url.startsWith('https:') && <span className="external-note"> on Substack</span>}</Link>
        </article>)}</div>
      </section>}

      {research && <section className="publication-section" aria-labelledby="research-heading">
        <div className="section-heading"><h2 id="research-heading">Featured Research</h2><Link href="/research">All research →</Link></div>
        <article className="home-feature research-feature">
          <p className="eyebrow">Research · Artificial Intelligence</p>
          <h3><Link href={entryHref(research)}>{research.title}</Link></h3>
          {research.publishedAt && <time dateTime={research.publishedAt}>{formatDate(research.publishedAt)} · {research.readingTime} min read</time>}
          <p className="home-feature-description">{research.deck}</p>
          <Link className="home-feature-link" href={entryHref(research)}>Read the research</Link>
        </article>
      </section>}

      <section className="publication-section" aria-labelledby="learn-heading">
        <div className="section-heading"><h2 id="learn-heading">Learn</h2><Link href="/learn">All learning →</Link></div>
        <p className="section-lede">Free, no sign-up. Start with the foundations, then build towards judgment and analysis.</p>
        <ol className="learn-path">
          {literacy && <li><p className="eyebrow">Step 1 · Foundations</p><h3><Link href={literacy.href}>{literacy.title}</Link></h3><p>{literacy.lessons.length} lessons · about {readingTime(courseMinutes(literacy))} of reading. Use AI well at work and check what it tells you.</p></li>}
          <li><p className="eyebrow">Step 2 · Critical thinking</p><h3><Link href="/human-advantage">The Human Advantage Project</Link></h3><p>Practical resources for independent thinking, judgment and better decisions, drawn from <Link href="/books/think-beyond-ai">Think Beyond AI</Link>.</p></li>
          {firstLesson && <li><p className="eyebrow">Step 3 · AI Economics</p><h3><Link href="/ai-economics/lessons">AI Economics lessons</Link></h3><p>Begin with {lessonLabel(firstLesson)}: <Link href={entryHref(firstLesson)}>{firstLesson.title}</Link>.</p></li>}
        </ol>
      </section>

      <section className="publication-section" aria-labelledby="books-heading">
        <div className="section-heading"><h2 id="books-heading">Books and Frameworks</h2><Link href="/frameworks">All frameworks →</Link></div>
        <div className="home-features">{books.map(book => <article className="home-feature home-book" key={book.slug}>
          <BookCover book={book} />
          <div>
            <p className="eyebrow">Book · Free to read online</p>
            <h3><Link href={bookPath(book)}>{book.title}</Link></h3>
            <p className="home-feature-description">{book.description}</p>
            <Link className="home-feature-link" href={bookPath(book)}>Explore the book</Link>
          </div>
        </article>)}</div>
        {selected.length > 0 && <ul className="framework-chips" aria-label="Selected frameworks">{selected.map(framework => <li key={framework.slug}>
          <Link href={frameworkPath(framework.slug)}><strong>{framework.name}</strong><span>{validationLabels[framework.validation]}</span></Link>
        </li>)}</ul>}
      </section>

      <section className="publication-section" aria-labelledby="ventures-heading">
        <div className="section-heading"><h2 id="ventures-heading">Ventures</h2><Link href="/ventures">The ecosystem →</Link></div>
        <p className="section-lede">Think Sriram is for knowledge. Products and services sit with separate ventures under Sriram Advisory, linked here only once their sites are live.</p>
        <ul className="venture-strip">{otherVentures.map(venture => <li key={venture.slug}>
          <strong>{venture.url ? <a href={venture.url} rel="noopener" data-venture={venture.name}>{venture.name} <span aria-hidden="true">↗</span></a> : venture.name}</strong>
          <span>{venture.role}</span>
          <span className="venture-status">{venture.status}</span>
        </li>)}</ul>
      </section>

      <NewsletterSignup id="home-subscribe" />
    </div>
  </>;
}

export const dynamic = 'force-dynamic';
