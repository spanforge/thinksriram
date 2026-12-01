import Link from 'next/link';
import { areas } from '@/lib/areas';
import { aiTopicRoutes } from '@/lib/ai-topics';

const area = areas.find(item => item.slug === 'ai')!;
export const dynamic = 'force-dynamic';

export function generateMetadata() {
  return { title: 'AI', description: area.description, alternates: { canonical: '/ai' },
    robots: aiTopicRoutes().length ? undefined : { index: false, follow: true } };
}

export default function AiArea() {
  return <div className="shell page-content">
    <header className="page-heading"><p className="eyebrow">AI</p><h1>{area.promise}</h1><p>{area.description}</p></header>
    <div className="pillar-grid topic-pillar-grid topic-area-ai">{area.links.map(link => <section className="topic-section" key={link.href}>
      <h2><Link href={link.href}>{link.label}</Link></h2><p>{link.note}</p><Link href={link.href}>Explore {link.label} →</Link>
    </section>)}</div>
  </div>;
}
