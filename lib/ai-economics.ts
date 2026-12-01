import fs from 'node:fs';
import path from 'node:path';
import registerData from '@/content/ai-economics/register.json';
import { ventures } from '@/lib/areas';

/*
  AI Economics hub (spec V1.0). Knowledge lives here; tools and commercial
  offerings stay at AInternals. Publication is default-deny: an entry is public
  only when every gate in publicationBlockers() passes.
*/

export const aiEconomicsPath = '/ai-economics';
export const aiEconomicsTitle = 'AI Economics';
export const aiEconomicsTagline = 'Understand the economics behind artificial intelligence.';
export const aiEconomicsIntro = 'Explore costs, investments, technologies, markets and business forces shaping the AI economy. Independent research, free education, practical understanding.';
/** Contextual link to AInternals tools; set in lib/areas.ts. Nothing renders while null. */
export const ainternalsUrl = ventures.ainternals.url;
export const editorialThreshold = 112;

export const pillars = [
  { id: 'AE01', label: 'AI Economics Fundamentals', slug: 'fundamentals' },
  { id: 'AE02', label: 'Model and Inference Economics', slug: 'model-economics' },
  { id: 'AE03', label: 'Semiconductor Economics', slug: 'semiconductors' },
  { id: 'AE04', label: 'Cloud and Infrastructure Economics', slug: 'infrastructure' },
  { id: 'AE05', label: 'Energy and Resource Economics', slug: 'energy' },
  { id: 'AE06', label: 'Enterprise AI Economics', slug: 'enterprise-economics' },
  { id: 'AE07', label: 'AI FinOps', slug: 'finops' },
  { id: 'AE08', label: 'AI Business Models', slug: 'business-models' },
  { id: 'AE09', label: 'Markets and Competition', slug: 'markets' },
  { id: 'AE10', label: 'Investment and Capital Economics', slug: 'investment' },
  { id: 'AE11', label: 'Labour and Productivity', slug: 'labour' },
  { id: 'AE12', label: 'Policy and Global Economics', slug: 'policy' },
] as const;
export type Pillar = typeof pillars[number];
export type PillarId = Pillar['id'];

export const lifecycle = ['planned', 'recovered', 'draft', 'editorial-review', 'source-verification', 'approved', 'published', 'archived'] as const;
export type Status = typeof lifecycle[number];
export const contentTypes = ['research', 'insight', 'lesson', 'series', 'concept', 'video', 'audio', 'reference'] as const;
export type ContentType = typeof contentTypes[number];

/** Formats with a public template today, keyed to their route section. Others are added when their source files are recovered. */
export const formats = {
  research: { label: 'Research', plural: 'Research', section: 'research', dir: 'research', description: 'Long-form independent analysis.' },
  insight: { label: 'Insight', plural: 'Insights', section: 'insights', dir: 'insights', description: 'Short-form economic perspectives.' },
  lesson: { label: 'Lesson', plural: 'Lessons', section: 'lessons', dir: 'lessons', description: 'Structured lessons on the economic foundations of AI, in order.' },
} as const;
export type FormatKey = keyof typeof formats;

export type Entry = {
  id: string; title: string; slug: string; vertical: 'ai-economics'; contentType: FormatKey; version: string; language: string;
  primaryPillar: PillarId; secondaryPillars: PillarId[]; series: string[]; relatedContent: string[]; relatedConcepts: string[];
  publishedAt: string | null;
  editorial: { status: Status; aiSlopScore: number | null; sourceVerified: boolean; originalityVerified: boolean };
  media: { youtube: string | null; audio: string | null; transcript: string | null };
  provenance: { originalBrand: string; originalVersion: string; migratedAt: string | null };
  externalResources: { label: string; url: string }[];
  /** Optional: summary used as the standfirst when the manuscript has none, plus a cover image served from /public. */
  description?: string; image?: string; imageAlt?: string;
  /** Lessons only: the module they belong to and their order within it. */
  module?: string; lesson?: number;
  deck: string; body: string; readingTime: number; file: string;
};

export type RegisterEntry = typeof registerData.entries[number];
export const register = registerData;

const contentRoot = path.join(process.cwd(), 'content', 'ai-economics');

/** Local editorial preview: dev server only, and only when explicitly switched on. Never active in a production build. */
export function previewEnabled() {
  return process.env.NODE_ENV !== 'production' && process.env.AI_ECONOMICS_PREVIEW === 'true';
}

function parseScalar(raw: string): unknown {
  const value = raw.trim();
  if (value === '' || value === 'null' || value === '~') return null;
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value.startsWith('[') && value.endsWith(']')) {
    const inner = value.slice(1, -1).trim();
    return inner ? inner.split(',').map(parseScalar) : [];
  }
  if (/^'.*'$|^".*"$/.test(value)) return value.slice(1, -1);
  if (/^-?\d+(?:\.\d+)?$/.test(value)) return Number(value);
  return value;
}

/** Parses the frontmatter subset the schema uses: scalars, inline arrays and one level of nested maps. */
export function parseFrontmatter(source: string, file: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) throw new Error(`AI Economics: missing frontmatter in ${file}`);
  const data: Record<string, unknown> = {};
  let parent: Record<string, unknown> | null = null;
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const field = line.match(/^(\s*)([A-Za-z][\w-]*):\s*(.*)$/);
    if (!field) throw new Error(`AI Economics: unreadable frontmatter line in ${file}: ${line}`);
    const [, indent, key, value] = field;
    if (!indent) {
      if (value.trim() === '') data[key] = parent = {};
      else { data[key] = parseScalar(value); parent = null; }
    } else {
      if (!parent) throw new Error(`AI Economics: nested field without a parent in ${file}: ${key}`);
      parent[key] = parseScalar(value);
    }
  }
  return { data, body: source.slice(match[0].length) };
}

const pillarIds = new Set<string>(pillars.map(p => p.id));
const isDate = (value: unknown) => typeof value === 'string' && Number.isFinite(+new Date(value));

function validate(data: Record<string, unknown>, file: string, folderType: FormatKey): string[] {
  const errors: string[] = [];
  const need = (key: string, ok: boolean) => { if (!ok) errors.push(`${key} is missing or invalid`); };
  const editorial = data.editorial as Record<string, unknown> | undefined;
  const provenance = data.provenance as Record<string, unknown> | undefined;
  need('id', typeof data.id === 'string' && /^AE[A-Z]\d{3}$/.test(data.id));
  need('title', typeof data.title === 'string' && data.title.trim().length > 0);
  need('slug', typeof data.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug) && file === `${data.slug}.md`);
  need('vertical', data.vertical === 'ai-economics');
  need('contentType', data.contentType === folderType);
  need('version', typeof data.version === 'string');
  need('language', data.language === 'en-GB');
  need('primaryPillar', typeof data.primaryPillar === 'string' && pillarIds.has(data.primaryPillar));
  need('secondaryPillars', Array.isArray(data.secondaryPillars) && data.secondaryPillars.every(id => pillarIds.has(String(id)) && id !== data.primaryPillar));
  for (const key of ['series', 'relatedContent', 'relatedConcepts', 'externalResources']) need(key, Array.isArray(data[key]));
  need('publishedAt', data.publishedAt === null || isDate(data.publishedAt));
  need('editorial.status', !!editorial && lifecycle.includes(editorial.status as Status));
  need('editorial.aiSlopScore', !!editorial && (editorial.aiSlopScore === null || (typeof editorial.aiSlopScore === 'number' && editorial.aiSlopScore >= 0 && editorial.aiSlopScore <= 120)));
  need('editorial.sourceVerified', typeof editorial?.sourceVerified === 'boolean');
  need('editorial.originalityVerified', typeof editorial?.originalityVerified === 'boolean');
  need('media', typeof data.media === 'object' && data.media !== null);
  need('description', data.description === undefined || (typeof data.description === 'string' && data.description.trim().length > 0));
  need('image', data.image === undefined || (typeof data.image === 'string' && /^\/images\/\S+\.(?:png|jpe?g|webp)$/.test(data.image)));
  need('imageAlt', data.image === undefined || (typeof data.imageAlt === 'string' && data.imageAlt.trim().length > 0));
  if (folderType === 'lesson') {
    need('module', typeof data.module === 'string' && data.module.trim().length > 0);
    need('lesson', typeof data.lesson === 'number' && Number.isInteger(data.lesson) && data.lesson > 0);
  }
  need('provenance.originalBrand', typeof provenance?.originalBrand === 'string');
  need('provenance.migratedAt', provenance?.migratedAt === null || isDate(provenance?.migratedAt));
  return errors;
}

const sourceLink = (url: string) => `[${new URL(url).hostname.replace(/^www\./, '')}](${url})`;

/**
  Display-only tidy-up. The title, cover image, brand byline and standfirst render in the header,
  bare source URLs become links, and a blank-line-separated reference list renders as one list.
  The stored manuscript is unchanged.
*/
function prepareBody(body: string, title: string, image?: string, description?: string) {
  let text = body.replace(/\r\n?/g, '\n').trim();
  if (text.startsWith('# ')) {
    const [first, ...rest] = text.split('\n');
    if (first.slice(2).trim() === title) text = rest.join('\n').trim();
  }
  const cover = text.match(/^!\[[^\]]*\]\(([^)\s]+)\)\s*\n/);
  if (cover && cover[1] === image) text = text.slice(cover[0].length).trim();
  text = text.replace(/^\*{1,2}Think Sriram \|[^*\n]+\*{1,2}\s*\n/, '').trim();
  let deck = '';
  const standfirst = text.match(/^\*([^*\n]+)\*\s*\n/);
  if (standfirst) { deck = standfirst[1].trim(); text = text.slice(standfirst[0].length).trim(); }
  text = text.replace(/^(\d+\.\s.+)\n(https?:\/\/\S+)$/gm, (_, item: string, url: string) => `${item} ${sourceLink(url)}`)
    .replace(/^(\d+\.\s.+?)\s(https?:\/\/\S+)$/gm, (_, item: string, url: string) => `${item} ${sourceLink(url)}`)
    .replace(/^(\d+\.\s.+)\n\n(?=\d+\.\s)/gm, '$1\n');
  return { deck: deck || description?.trim() || '', body: text };
}

let cache: Entry[] | null = null;

/** Every manuscript on disk, validated. Throws on schema errors or duplicate IDs/slugs so a bad file fails the build. */
export function allEntries(): Entry[] {
  if (cache && process.env.NODE_ENV === 'production') return cache;
  const entries: Entry[] = [];
  const errors: string[] = [];
  for (const [type, format] of Object.entries(formats) as [FormatKey, typeof formats[FormatKey]][]) {
    const dir = path.join(contentRoot, format.dir);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter(name => name.endsWith('.md')).sort()) {
      const { data, body } = parseFrontmatter(fs.readFileSync(path.join(dir, file), 'utf8'), file);
      const problems = validate(data, file, type);
      if (problems.length) { errors.push(`${format.dir}/${file}: ${problems.join('; ')}`); continue; }
      const prepared = prepareBody(body, String(data.title), data.image as string | undefined, data.description as string | undefined);
      entries.push({ ...(data as unknown as Entry), ...prepared, file: `${format.dir}/${file}`,
        readingTime: Math.max(1, Math.round(prepared.body.split(/\s+/).length / 220)) });
    }
  }
  for (const key of ['id', 'slug'] as const) {
    const seen = new Set<string>();
    for (const entry of entries) {
      if (seen.has(entry[key])) errors.push(`Duplicate ${key}: ${entry[key]}`);
      seen.add(entry[key]);
    }
  }
  if (errors.length) throw new Error('AI Economics content failed validation:\n' + errors.join('\n'));
  return cache = entries;
}

/** Reasons an entry may not be published. Empty means it clears every gate. */
export function publicationBlockers(entry: Entry): string[] {
  const blockers: string[] = [];
  const { status, aiSlopScore, sourceVerified, originalityVerified } = entry.editorial;
  if (status !== 'published') blockers.push(`Lifecycle status is “${status}”, not “published”`);
  if (aiSlopScore === null || aiSlopScore < editorialThreshold) blockers.push(`Editorial score ${aiSlopScore ?? 'missing'} (needs ${editorialThreshold}/120 for this exact version)`);
  if (!sourceVerified) blockers.push('Source audit not complete');
  if (!originalityVerified) blockers.push('Originality check not complete');
  if (!entry.publishedAt) blockers.push('No publication date');
  else if (+new Date(entry.publishedAt) > Date.now()) blockers.push('Publication date is in the future');
  if (!entry.provenance.migratedAt) blockers.push('Migration date not recorded');
  return blockers;
}

export const isPublic = (entry: Entry) => publicationBlockers(entry).length === 0;

/** What this build may show: approved entries, plus in-pipeline drafts during local preview. */
export function visibleEntries(): Entry[] {
  const preview = previewEnabled();
  return allEntries()
    .filter(entry => isPublic(entry) || (preview && !['planned', 'archived'].includes(entry.editorial.status)))
    .sort((a, b) => (b.publishedAt ?? '9999').localeCompare(a.publishedAt ?? '9999') || a.title.localeCompare(b.title));
}

/** Lessons read in course order: by module, then lesson number. */
export const lessonOrder = (entries: Entry[]) => entries.filter(entry => entry.contentType === 'lesson')
  .sort((a, b) => (a.module ?? '').localeCompare(b.module ?? '') || (a.lesson ?? 0) - (b.lesson ?? 0));
export const lessonLabel = (entry: Entry) => entry.lesson ? `${entry.module} · Lesson ${String(entry.lesson).padStart(2, '0')}` : '';

export const pillarById = (id: string) => pillars.find(p => p.id === id);
export const pillarBySlug = (slug: string) => pillars.find(p => p.slug === slug);
export const entryPillars = (entry: Entry) => [entry.primaryPillar, ...entry.secondaryPillars].map(pillarById).filter((p): p is Pillar => !!p);
export const entryHref = (entry: Entry) => `${aiEconomicsPath}/${formats[entry.contentType].section}/${entry.slug}`;
export const pillarHref = (pillar: Pillar) => `${aiEconomicsPath}/topics/${pillar.slug}`;
export const entriesForPillar = (entries: Entry[], pillar: Pillar) => entries.filter(entry => entry.primaryPillar === pillar.id || entry.secondaryPillars.includes(pillar.id));
export const formatForSection = (section: string) => (Object.entries(formats) as [FormatKey, typeof formats[FormatKey]][]).find(([, f]) => f.section === section);

export type SearchQuery = { q?: string; pillar?: string; format?: string };

export function searchEntries(entries: Entry[], query: SearchQuery) {
  const terms = (query.q ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  const pillar = query.pillar ? pillarBySlug(query.pillar) : undefined;
  return entries.filter(entry => {
    if (pillar && !entriesForPillar([entry], pillar).length) return false;
    if (query.format && formats[entry.contentType].section !== query.format) return false;
    if (!terms.length) return true;
    const haystack = [entry.title, entry.deck, entry.body, entry.relatedConcepts.join(' ').replace(/-/g, ' '), ...entryPillars(entry).map(p => p.label)].join(' ').toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
}

/** Related by shared pillars, strongest overlap first. */
export function relatedEntries(entries: Entry[], entry: Entry, limit = 3) {
  const mine = new Set([entry.primaryPillar, ...entry.secondaryPillars]);
  return entries.filter(other => other.id !== entry.id)
    .map(other => ({ other, score: (mine.has(other.primaryPillar) ? 2 : 0) + other.secondaryPillars.filter(id => mine.has(id)).length }))
    .filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map(({ other }) => other);
}

/** Public routes for the sitemap: approved content only, never preview. */
export function aiEconomicsRoutes() {
  const published = allEntries().filter(isPublic);
  const routes = [aiEconomicsPath];
  for (const format of Object.values(formats)) {
    const items = published.filter(entry => formats[entry.contentType] === format);
    if (items.length) routes.push(`${aiEconomicsPath}/${format.section}`, ...items.map(entryHref));
  }
  const live = pillars.filter(p => entriesForPillar(published, p).length);
  if (live.length) routes.push(`${aiEconomicsPath}/topics`, ...live.map(pillarHref));
  return routes;
}
