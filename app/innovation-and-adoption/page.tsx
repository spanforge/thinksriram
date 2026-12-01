import Link from 'next/link';
import { areas } from '@/lib/areas';
import { AdoptrivoInvite } from '@/components/AdoptrivoInvite';
import { entriesForPillar, entryHref, isPublic, pillarBySlug, visibleEntries } from '@/lib/ai-economics';
import { base } from '@/lib/site';

const area = areas.find(item => item.slug === 'innovation-and-adoption')!;
const title = 'From innovation to adoption';

export const metadata = {
  title: `${area.label}: ${title}`,
  description: area.description,
  alternates: { canonical: '/innovation-and-adoption' },
};
export const dynamic = 'force-dynamic';

export default function InnovationAndAdoption() {
  const businessModels = pillarBySlug('business-models')!;
  const reading = entriesForPillar(visibleEntries().filter(isPublic), businessModels);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: `${area.label}: ${title}`, description: area.description, url: base + '/innovation-and-adoption' },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Think Sriram', item: base },
      { '@type': 'ListItem', position: 2, name: area.label, item: base + '/innovation-and-adoption' },
    ] },
  ] };
  return <div className="shell page-content innovation-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="page-heading">
      <p className="eyebrow">{area.label}</p>
      <h1>{title}</h1>
      <p>A new product only creates value when people start using it, and keep using it. This area looks at how ideas find their first customers, why adoption stalls, and where new technology leaves room for new businesses.</p>
    </header>

    {reading.length > 0 && <section className="publication-section" aria-labelledby="innovation-reading">
      <div className="section-heading"><h2 id="innovation-reading">Start reading</h2><Link href="/ai-economics/topics/business-models">More on AI business models →</Link></div>
      <div className="area-doors innovation-reading">{reading.map(entry => <article className="area-door" key={entry.id}>
        <p className="eyebrow">Research · {businessModels.label}</p>
        <h3><Link href={entryHref(entry)}>{entry.title}</Link></h3>
        {entry.deck && <p>{entry.deck}</p>}
      </article>)}</div>
    </section>}

    <AdoptrivoInvite lead="Building something and not sure people will use it? I’m happy to think it through with you." />

    <p className="topic-area-more"><Link href="/topics">Explore all topics →</Link></p>
  </div>;
}
