import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { WritingList } from '@/components/WritingList';
import { aiTopicBySlug, aiTopics, aiTopicWriting } from '@/lib/ai-topics';
import { publication } from '@/lib/publication';
import { base } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = aiTopicBySlug((await params).slug);
  if (!topic) return {};
  const hasWriting = aiTopicWriting(topic).length > 0;
  return { title: topic.title, description: topic.description, alternates: { canonical: `/ai/${topic.slug}` },
    robots: hasWriting ? undefined : { index: false, follow: true } };
}

export default async function AiTopicPage({ params }: Props) {
  const topic = aiTopicBySlug((await params).slug);
  if (!topic) notFound();
  const writing = aiTopicWriting(topic);
  const others = aiTopics.filter(item => item.slug !== topic.slug);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: topic.title, description: topic.description, url: `${base}/ai/${topic.slug}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Think Sriram', item: base },
      { '@type': 'ListItem', position: 2, name: 'AI', item: `${base}/ai` },
      { '@type': 'ListItem', position: 3, name: topic.title, item: `${base}/ai/${topic.slug}` },
    ] },
  ] };
  return <div className="shell page-content ai-topic">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="page-heading"><Link href="/ai">AI</Link><h1>{topic.title}</h1><p>{topic.description}</p></header>
    <section className="ai-topic-questions" aria-labelledby="topic-questions">
      <h2 id="topic-questions">Questions this topic explores</h2>
      <ul>{topic.questions.map(question => <li key={question}>{question}</li>)}</ul>
    </section>
    {writing.length
      ? <section aria-labelledby="topic-writing"><h2 id="topic-writing">Writing on {topic.label.toLowerCase()}</h2><WritingList headingLevel={3} items={writing} /></section>
      : <aside className="empty-note">
          <p>The first pieces on {topic.label.toLowerCase()} are in preparation. Subscribe to hear when they’re published.</p>
          <a href={publication.subscribeUrl}>Subscribe on Substack ↗</a>
        </aside>}
    <nav className="ai-topic-more" aria-label="More on AI">
      <h2>More on AI</h2>
      <ul>
        <li><Link href="/ai-economics">Economics</Link></li>
        {others.map(item => <li key={item.slug}><Link href={`/ai/${item.slug}`}>{item.label}</Link></li>)}
      </ul>
    </nav>
  </div>;
}
