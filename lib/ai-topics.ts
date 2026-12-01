import { getAllContent } from '@/lib/content';

/*
  AI area topics beyond Economics (which has its own hub at /ai-economics).
  An essay joins a topic when its frontmatter has `topic: ai-<slug>` or the tag `ai-<slug>`.
  A topic with no published writing is kept out of the sitemap and search indexes.
*/

export const aiTopics = [
  {
    slug: 'agents', label: 'Agents', title: 'AI Agents',
    description: 'AI systems that plan and act on our behalf: where they create real value, where they add cost and risk, and how people and agents will share work.',
    questions: [
      'What changes when software can plan and act on its own?',
      'Where do agents create real value, and where do they add cost and risk?',
      'How should people and agents divide work and responsibility?',
    ],
  },
  {
    slug: 'security', label: 'Security', title: 'AI Security',
    description: 'How AI systems are attacked, misused and defended, and what organisations should trust them with.',
    questions: [
      'How are AI systems attacked, and how are they defended?',
      'What new risks do agents and AI-generated code introduce?',
      'How should an organisation decide what AI can be trusted with?',
    ],
  },
  {
    slug: 'governance', label: 'Governance', title: 'AI Governance',
    description: 'Accountability, regulation and trust: who answers for AI decisions, and what good oversight looks like in practice.',
    questions: [
      'Who is accountable when an AI system gets it wrong?',
      'How are new laws, such as the EU AI Act, changing what organisations must do?',
      'What does good oversight look like in practice?',
    ],
  },
] as const;

export type AiTopic = typeof aiTopics[number];

export const aiTopicBySlug = (slug: string) => aiTopics.find(topic => topic.slug === slug);

export function aiTopicWriting(topic: AiTopic) {
  const key = `ai-${topic.slug}`;
  return getAllContent().filter(item => item.topic === key || item.tags?.includes(key));
}

export function aiTopicRoutes() {
  const live = aiTopics.filter(topic => aiTopicWriting(topic).length);
  return live.length ? ['/ai', ...live.map(topic => `/ai/${topic.slug}`)] : [];
}
