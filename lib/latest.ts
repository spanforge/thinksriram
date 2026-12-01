import { contentHref, getAllContent } from '@/lib/content';
import { pillarFor, publication } from '@/lib/publication';
import { allEntries, entryHref, formats, isPublic, lessonLabel, pillarById } from '@/lib/ai-economics';
import { lessons, subjects } from '@/lib/world';
import { humanAdvantageTitle, isReleased, projectResources, resourcePath } from '@/lib/human-advantage';

/** One item of on-site content, whatever section it lives in. */
export type LatestItem = { title: string; href: string; publishedAt: string; description: string; section: string; kind: string };

const day = (date: string) => date.slice(0, 10);
const released = (date: string) => Number.isFinite(Date.parse(date)) && Date.parse(date) <= Date.now();

/**
  Everything published on this site, newest first. Each source applies its own publication
  gates, so drafts, previews and future-dated items never appear. Substack posts are excluded:
  they live on another site and already feature in Latest Thinking.
*/
export function latestAdditions(limit = 3): LatestItem[] {
  const summaries = publication.summaries as Record<string, string>;
  const items: LatestItem[] = [
    ...getAllContent().map(item => ({ title: item.title, href: contentHref(item), publishedAt: item.publishedAt,
      description: summaries[item.slug] || item.description, section: 'Writing', kind: pillarFor(item).label })),
    ...allEntries().filter(isPublic).map(entry => ({ title: entry.title, href: entryHref(entry), publishedAt: entry.publishedAt!,
      description: entry.deck, section: 'AI Economics', kind: lessonLabel(entry) || `${formats[entry.contentType].label} · ${pillarById(entry.primaryPillar)?.label}` })),
    ...lessons().filter(lesson => released(lesson.publishedAt)).map(lesson => ({ title: lesson.title, href: lesson.href, publishedAt: lesson.publishedAt,
      description: lesson.description, section: 'Understand the World', kind: `${subjects[lesson.category as keyof typeof subjects][0]} lesson` })),
    ...projectResources.filter(isReleased).map(resource => ({ title: resource.title, href: resourcePath(resource.slug), publishedAt: resource.release!.publishedAt,
      description: resource.summary, section: humanAdvantageTitle.replace(/^The /, ''), kind: resource.format })),
  ];
  // Compare calendar days so date-only and timestamped sources sort together; same-day ties keep source order.
  return items.sort((a, b) => day(b.publishedAt).localeCompare(day(a.publishedAt))).slice(0, limit);
}
