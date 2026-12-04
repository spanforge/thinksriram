import type { Metadata } from 'next';
import Link from 'next/link';
import { ventureList } from '@/lib/areas';

export const metadata: Metadata = {
  title: 'Ventures',
  description: 'How Think Sriram relates to Sriram Advisory and its ventures. Editorial work stays here; products and services live with the ventures.',
  alternates: { canonical: '/ventures' },
};

export default function VenturesPage() {
  return <div className="shell page-content ventures-page">
    <header className="page-heading">
      <p className="eyebrow">THE ECOSYSTEM</p>
      <h1>Ventures</h1>
      <p>Think Sriram is the public, editorial side of the work: research, books, learning and frameworks, published openly. Commercial work sits with separate ventures under Sriram Advisory.</p>
    </header>
    <ul className="venture-grid">{ventureList.map(venture => {
      const external = !!venture.url && /^https?:/.test(venture.url);
      return <li className="venture-card" key={venture.slug}>
        <p className="eyebrow">{venture.role}</p>
        <h2>{venture.name}</h2>
        {venture.tagline && <p className="venture-tagline">{venture.tagline}</p>}
        <p>{venture.description}</p>
        <p className="venture-status">{venture.status}</p>
        {venture.url && (external
          ? <a href={venture.url} rel="noopener" data-venture={venture.name}>Visit {venture.name} <span aria-hidden="true">↗</span></a>
          : <Link href={venture.url}>Explore {venture.name} <span aria-hidden="true">→</span></Link>)}
      </li>;
    })}</ul>
    <section className="prose-block" aria-labelledby="principles-heading">
      <h2 id="principles-heading">How the two sides relate</h2>
      <ul>
        <li>Substantial editorial work has its permanent home here. The ventures do not run separate publications.</li>
        <li>Where a piece touches a subject in which Sriram has a commercial interest, the piece says so.</li>
        <li>A venture is linked only once its site is live. No service is offered here that is not already operating.</li>
      </ul>
      <p>For questions about the work, use the <Link href="/contact">contact page</Link>.</p>
    </section>
  </div>;
}
