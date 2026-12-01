import type { Metadata } from 'next';
import Link from 'next/link';
import { editorialArticles, publication } from '@/lib/publication';
import { EditorialCards } from '@/components/EditorialCards';
import './careers.css';

export const metadata: Metadata = {
  title: 'Career Intelligence — Coming Soon',
  description: 'Career Intelligence is being rebuilt from the ground up: practical, current guidance for professionals navigating AI and a changing job market.',
  alternates: { canonical: '/careers' },
};

const pillars = [
  ['Current, not recycled', 'Built around how roles, skills and hiring are changing now — and kept up to date as they move.'],
  ['Decision support, not predictions', 'Clear ways to think through your next move, without fear-driven forecasts or false certainty.'],
  ['Grounded in experience', 'Shaped by nearly three decades across technology, business and professional capability development.'],
];

export default function CareerIntelligenceComingSoon() {
  const reading = editorialArticles().filter(article => article.pillar === 'career-intelligence' || article.pillar === 'future-of-careers').slice(0, 3);
  return <div className="ci-soon">
    <section className="ci-hero"><div className="shell">
      <p className="ci-status"><span aria-hidden="true" />Coming soon</p>
      <h1>Career Intelligence is being rebuilt.</h1>
      <p className="ci-lede">The earlier guides and reports have been retired. A new Career Intelligence offering is in development — practical, current guidance for professionals navigating AI and a changing job market.</p>
      <div className="publication-actions">
        <a className="brand-button" href={publication.subscribeUrl}>Get notified at launch</a>
        <Link className="secondary-button" href="/contact?interest=career">Tell me what you need</Link>
      </div>
      <p className="ci-note">Updates are sent through the Think Sriram newsletter on Substack.</p>
    </div></section>

    <section className="shell ci-section" aria-labelledby="ci-principles">
      <h2 id="ci-principles">What to expect</h2>
      <ol className="ci-pillars">{pillars.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
    </section>

    {reading.length > 0 && <section className="shell ci-section" aria-labelledby="ci-reading">
      <div className="section-heading"><h2 id="ci-reading">Read in the meantime</h2><Link href="/topics/career-intelligence">All career writing →</Link></div>
      <EditorialCards articles={reading} />
    </section>}
  </div>;
}
