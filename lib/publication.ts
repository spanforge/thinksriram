import config from '@/content/publication.json';
import { ContentItem, getAllContent, contentHref } from '@/lib/content';
import { topicFor } from '@/lib/site';
import { EditorialPillarSlug, isEditorialPillar } from '@/lib/pillars';

export const publication = config;
export const pillars = [
  { slug: 'future-of-careers', label: 'Future of Careers', description: 'How artificial intelligence, automation, economic change, and evolving business models are reshaping jobs and the future of work.' },
  { slug: 'career-intelligence', label: 'Career Intelligence', description: 'Practical perspectives on employability, professional capabilities, skills, salaries, career mobility, and navigating career transitions.' },
  { slug: 'lifelong-learning', label: 'Lifelong Learning', description: 'Understanding how people learn, develop expertise, adapt to change, and continue growing throughout their lives.' },
  { slug: 'better-life-and-decisions', label: 'Better Life & Decisions', description: 'Research-informed ideas about personal finance, psychology, decision-making, wellbeing, and the choices that shape our lives.' },
  { slug: 'ideas-and-perspectives', label: 'Ideas & Perspectives', description: 'Philosophy, history, reflective essays, and questions that invite a different perspective.' }
];
export function pillarFor(item: ContentItem) {
  if (pillars.some(p => p.slug === item.topic)) return pillars.find(p => p.slug === item.topic)!;
  const override = (config.pillarOverrides as Record<string, string>)[item.slug];
  if (override && pillars.some(p => p.slug === override)) return pillars.find(p => p.slug === override)!;
  const topic = topicFor(item).slug;
  const slug = item.series === 'Bhaja Govindam' || item.contentType === 'classic' || item.contentType === 'story' ? 'ideas-and-perspectives'
    : /decision|regret|judgment-uncertainty|first-principles|mental-model/.test(item.slug + ' ' + item.contentType) ? 'better-life-and-decisions'
    : topic === 'ai-and-people' ? 'future-of-careers'
    : ['careers', 'professional-life', 'work-and-organizations'].includes(topic) ? 'career-intelligence'
    : topic === 'education-and-learning' ? 'lifelong-learning'
    : 'ideas-and-perspectives';
  return pillars.find(p => p.slug === slug)!;
}
/**
  Maps a piece to one of the three editorial pillars (spec §4). A non-destructive
  display mapping: explicit overrides first, then the existing topic, then the
  existing sub-pillar. Nothing stored on disk changes.
*/
const editorialOverrides = (config.editorialPillarOverrides ?? {}) as Record<string, string>;
const slugFromUrl = (url: string) => url.replace(/\/+$/, '').split('/').pop() || '';
function editorialPillarOf(slug: string, item?: ContentItem): EditorialPillarSlug {
  const override = editorialOverrides[slug];
  if (override && isEditorialPillar(override)) return override;
  if (item) {
    const topic = topicFor(item).slug;
    if (topic === 'work-and-organizations') return 'business-and-innovation';
    if (topic === 'ai-and-people' || item.themes.includes('ai')) return 'ai';
  }
  return 'education-and-human-development';
}
export type EditorialArticle = { title: string; url: string; publishedAt: string; description: string; pillar: string; editorialPillar: EditorialPillarSlug };
export function editorialArticles(): EditorialArticle[] {
  const external = (config.articles as Omit<EditorialArticle, 'editorialPillar'>[]).filter(a => {
    try { return new URL(a.url).origin === new URL(config.substackUrl).origin && !!a.title && !!a.description && pillars.some(p => p.slug === a.pillar) && Number.isFinite(+new Date(a.publishedAt)) && +new Date(a.publishedAt) <= Date.now(); } catch { return false; }
  }).map(a => ({ ...a, editorialPillar: editorialPillarOf(slugFromUrl(a.url)) }));
  const summaries = config.summaries as Record<string, string>;
  return [...external, ...getAllContent().map(item => ({ title: item.title, url: contentHref(item), publishedAt: item.publishedAt, description: summaries[item.slug] || item.description, pillar: pillarFor(item).slug, editorialPillar: editorialPillarOf(item.slug, item) }))]
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}
export function latestThinking() {
  const all = editorialArticles();
  const selected = config.latestSlugs as string[];
  const curated = all.filter(article => selected.some(slug => article.url.endsWith('/' + slug)));
  if (!curated.length) return all.slice(0, 3);
  const newestCuratedDate = Date.parse(curated[0].publishedAt);
  return all.filter(article => curated.includes(article) || Date.parse(article.publishedAt) > newestCuratedDate).slice(0, 3);
}
