import Link from 'next/link';
import { pillars, editorialArticles } from '@/lib/publication';
import { areas } from '@/lib/areas';
import { AdoptrivoInvite } from '@/components/AdoptrivoInvite';
export const metadata = { title: 'Topics', description: 'Explore Think Sriram by area: Life & Career, AI & Economics, and Innovation & Adoption.', alternates: { canonical: '/topics' } };
export default function Topics() {
  const all = editorialArticles();
  const [life, ...others] = areas;
  return <div className="shell page-content"><header className="page-heading"><p className="eyebrow">EXPLORE WHAT MATTERS</p><h1>Topics</h1><p>Three areas for understanding change and making better decisions: the choices in our working lives, the economics of the technology reshaping them, and how new ideas become products people use.</p></header>
    <section className="topic-area" aria-labelledby="area-life">
      <div className="topic-area-head"><p className="eyebrow">{life.label}</p><h2 id="area-life">{life.promise}</h2></div>
      <div className="pillar-grid topic-pillar-grid">{pillars.map(p => { const articles = all.filter(a => a.pillar === p.slug); return <section className="topic-section" key={p.slug}><h3><Link href={'/topics/' + p.slug}>{p.label}</Link></h3><p>{p.description}</p><p className="topic-count">{articles.length} {articles.length === 1 ? 'article' : 'articles'}</p>{articles.length > 0 && <ul className="topic-previews" aria-label={'Recent writing on ' + p.label}>{articles.slice(0, 3).map(a => <li key={a.url}><Link href={a.url}>{a.title}</Link></li>)}</ul>}<Link href={'/topics/' + p.slug}>Explore {p.label} →</Link></section>; })}</div>
      <p className="topic-area-more"><Link href="/human-advantage">The Human Advantage Project →</Link></p>
    </section>
    {others.map(area => <section className="topic-area" aria-labelledby={`area-${area.slug}`} key={area.slug}>
      <div className="topic-area-head"><p className="eyebrow">{area.label}</p><h2 id={`area-${area.slug}`}>{area.promise}</h2></div>
      <div className="pillar-grid topic-pillar-grid topic-area-ai">{area.links.map(link => {
        const external = /^https?:/.test(link.href);
        const label = link.label.replace(/\s*↗$/, '');
        return <section className="topic-section" key={link.href}>
          <h3>{external ? <a href={link.href} rel="noopener">{link.label}</a> : <Link href={link.href}>{link.label}</Link>}</h3><p>{link.note}</p>
          {external ? <a href={link.href} rel="noopener">Visit {label} ↗</a> : <Link href={link.href}>Explore {label} →</Link>}
        </section>;
      })}</div>
      {area.slug === 'innovation-and-adoption' && <AdoptrivoInvite lead="Have a product idea you’re weighing up? Let’s talk it through." />}
    </section>)}
  </div>;
}

export const dynamic = 'force-dynamic';
