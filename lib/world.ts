import fs from 'node:fs';
import path from 'node:path';

export const subjects = {
  economy: ['Economy', 'Prices, jobs and the forces that shape a country.'],
  money: ['Money', 'Make sense of saving, borrowing and financial risk.'],
  business: ['Business', 'See how companies create value and stay alive.'],
  technology: ['Technology', 'Understand the costs, capabilities and adoption of new tools.'],
} as const;
export type Subject = keyof typeof subjects;
export const sections = { data: 'World in Data', tools: 'Learning Lab', headline: 'Read an Inflation Headline', questions: 'Question of the Week', pilot: 'Reader Pilot', learn: 'Learning Paths', library: 'Research Library', glossary: 'Glossary', 'case-studies': 'Case Studies', saved: 'Saved', about: 'About' };
export function isSubject(value: string): value is Subject { return Object.hasOwn(subjects, value); }

function readDocuments(folder: string) {
  const directory = path.join(process.cwd(), 'content', 'world', folder);
  return fs.readdirSync(directory).filter(file => file.endsWith('.md')).sort().map(file => {
    const raw = fs.readFileSync(path.join(directory, file), 'utf8').replace(/\r\n/g, '\n');
    const header = raw.match(/^---\n([\s\S]+?)\n---\n/);
    if (!header) throw new Error('Missing frontmatter in ' + file);
    const fields: Record<string, string> = {};
    for (const line of header[1].split('\n')) {
      const field = line.match(/^([\w]+):\s*(.*)$/);
      if (field) fields[field[1]] = field[2].replace(/^"(.*)"$/, '$1');
    }
    return { fields, body: raw.slice(header[0].length).trim(), sources: Array.from(header[1].matchAll(/^\s+- name: (.+)\n\s+url: (https:\/\/[^\s]+)$/gm), match => ({ name: match[1], url: match[2] })) };
  });
}
export function lessons() {
  const ids = new Set<string>();
  const routes = new Set<string>();
  return readDocuments('lessons').map(({ fields, body, sources }) => {
    const { id, title, slug, category, description, publishedAt, reviewedAt, simulator, difficulty = 'beginner' } = fields;
    if (!id || !title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !isSubject(category) || !description || !publishedAt) throw new Error('Invalid lesson metadata for ' + (id || title));
    const href = '/world/' + category + '/' + slug;
    if (ids.has(id) || routes.has(href)) throw new Error('Duplicate lesson ' + id);
    ids.add(id);
    routes.add(href);
    const list = (value = '') => value.replace(/^\[|\]$/g, '').split(',').map(item => item.trim()).filter(Boolean);
    return { id, title, slug, category, description, publishedAt, reviewedAt, simulator, difficulty, readingTime: Number(fields.readingTime) || Math.max(1, Math.ceil(body.split(/\s+/).length / 200)), tags: list(fields.tags), related: list(fields.relatedLessons), href, body, sources };
  });
}
export type Lesson = ReturnType<typeof lessons>[number];
export function questions() {
  return readDocuments('questions').map(({ fields, body }) => ({ title: fields.title, date: fields.publishedAt, relatedLesson: fields.relatedLesson, answer: fields.answer, body })).sort((a, b) => b.date.localeCompare(a.date));
}
export function worldRoutes() {
  return ['/world', ...Object.keys({ ...subjects, ...sections }).map(key => '/world/' + key), ...lessons().map(lesson => lesson.href)];
}
