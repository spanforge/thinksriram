import Link from 'next/link';
import { publication } from '@/lib/publication';
import { authorName, site } from '@/lib/site';
import { ventureList } from '@/lib/areas';
import { editorialPillars } from '@/lib/pillars';
import { books, bookPath } from '@/lib/books';

export const metadata = { title: 'About Sriram', description: 'Sriram Srinivasan, founder of Think Sriram: his background, philosophy and current work across education, business and artificial intelligence.', alternates: { canonical: '/about' } };

export default function About() {
  const ventures = ventureList.filter(venture => venture.slug !== 'think-sriram');
  return <article className="prose"><p className="eyebrow">{site.tagline.toUpperCase()}</p><h1>About Sriram</h1>
    <p className="about-intro">I’m {authorName}. Think Sriram is where I publish my public thinking: perspectives, research and practical knowledge at the intersection of human development, business and artificial intelligence.</p>

    <h2>Background</h2>
    <p>I have spent nearly three decades working across technology, business and professional capability development. That experience informs the questions I explore here, while leaving room to challenge my own assumptions.</p>
    <p><a href={site.linkedin}>Explore my professional background on LinkedIn →</a></p>

    <h2>What I work on</h2>
    <p>The work is organised into three pillars:</p>
    <ul>{editorialPillars.map(pillar => <li key={pillar.slug}><Link href={pillar.hub.href}>{pillar.label}</Link>: {pillar.description}</li>)}</ul>
    <p>It takes several forms: short <Link href="/writing">insights</Link>, long-form <Link href="/research">research</Link>, free <Link href="/learn">courses</Link>, {books.map((book, index) => <span key={book.slug}>{index > 0 && ' and '}<Link href={bookPath(book)}><em>{book.title}</em></Link></span>)}, and the <Link href="/frameworks">frameworks</Link> that come out of them.</p>

    <h2>Philosophy</h2>
    <p>{site.editorialPromise} I value evidence, clarity, intellectual curiosity and practical relevance. Research informs the writing; interpretation and uncertainty are identified. When the evidence changes, the conclusions should be open to revision.</p>
    <p>Reflective and philosophical essays offer interpretations rather than measured outcomes, and frameworks are labelled as conceptual or applied, never as validated unless they have been. <Link href="/editorial-notes">Read the editorial standards</Link>.</p>

    <h2>What I am working towards</h2>
    <p>This is an ambition, not an achievement: to become a trusted independent business thinker whom leaders consult on growth, competitiveness and long-term performance. The way there is the work on this site: regular insights, research that holds up, books and original frameworks.</p>

    <h2>Independence and ventures</h2>
    <p>Think Sriram is one of the initiatives under <a href="https://www.sriramadvisory.com" rel="noopener" data-venture="Sriram Advisory">Sriram Advisory</a>, whose motto is <em>Independent thinking. Meaningful innovation.</em> Each initiative has its own site, audience and focus. Together they cover how people learn and build careers, and how organisations pay for and govern AI. The views here are my own and do not represent any employer or organisation. Think Sriram is not an institutional research team.</p>
    <p>Think Sriram is for knowledge. Products, tools and advisory work live with the other ventures:</p>
    <ul>{ventures.filter(venture => venture.slug !== 'sriram-advisory').map(venture => <li key={venture.slug}>{venture.url ? <a href={venture.url} rel="noopener" data-venture={venture.name}>{venture.name}</a> : venture.name}{venture.tagline && <> (<em>{venture.tagline}</em>)</>}: {venture.description.charAt(0).toLowerCase() + venture.description.slice(1)}</li>)}</ul>
    <p>When I write about a subject where I have a commercial interest, such as product adoption, I say so in the piece. <Link href="/ventures">More about the ventures</Link>. A separate <Link href="/careers">Career Intelligence</Link> offering is being rebuilt and will be clearly labelled when it launches.</p>

    <h2>Get in touch or subscribe</h2>
    <p>New readers can begin with <Link href="/start-here">Start Here</Link>. For questions, ideas or corrections, use the <Link href="/contact">contact page</Link>. Subscribe on Substack for new research and selected insights.</p>
    <a className="brand-button" href={publication.subscribeUrl}>Subscribe on Substack ↗</a>
  </article>;
}
