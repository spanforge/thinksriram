/*
  Learn: free, plain-language guides people read at their own pace. No accounts,
  no tests, no certificates.

  A course is a folder of Markdown lessons in content/learn/<folder>/, named
  NN-slug.md so the number sets the order. Each file starts with a small header:

    ---
    title: Lesson title
    summary: One sentence shown in lesson lists.
    ---

  The AI Literacy lessons are generated from the Word document by
  scripts/extract-ai-literacy.py.
*/
import fs from 'node:fs';
import path from 'node:path';

export type Lesson = { slug: string; number: number; title: string; summary: string; body: string; minutes: number };
export type Course = { slug: string; subject: string; title: string; deck: string; audience: string; href: string; lessons: Lesson[] };

const courses = [
  {
    slug: 'literacy',
    folder: 'ai-literacy',
    subject: 'ai',
    title: 'AI Literacy for Beginners',
    deck: 'A plain-language guide to using AI well at work. No coding, no tests and no sign-up: just read at your own pace.',
    audience: 'For HR, finance, sales, marketing, operations, legal and people-management professionals. You do not need to code. You need to learn when AI helps, how to check its work and when not to delegate a task.',
  },
];

export const subjects = {
  ai: { label: 'AI', title: 'Learn AI', description: 'Understand what AI is, how to use it well at work, and how to check what it tells you.' },
};

function readLessons(folder: string): Lesson[] {
  const dir = path.join(process.cwd(), 'content', 'learn', folder);
  return fs.readdirSync(dir).filter(file => /^\d+-.+\.md$/.test(file)).sort().map(file => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8').replace(/^﻿/, '').replace(/\r\n?/g, '\n');
    const header = raw.match(/^---\n([\s\S]+?)\n---\n/);
    if (!header) throw new Error(`Missing header in content/learn/${folder}/${file}`);
    const field = (name: string) => header[1].match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim() ?? '';
    const body = raw.slice(header[0].length).trim();
    const words = body.replace(/[#*|:[\]()-]/g, ' ').split(/\s+/).filter(Boolean).length;
    const [, number, slug] = file.match(/^(\d+)-(.+)\.md$/)!;
    return { slug, number: Number(number), title: field('title'), summary: field('summary'), body, minutes: Math.max(1, Math.round(words / 200)) };
  });
}

let cache: Course[] | undefined;
export function allCourses(): Course[] {
  cache ??= courses.map(({ folder, ...course }) => ({ ...course, href: `/learn/${course.subject}/${course.slug}`, lessons: readLessons(folder) }));
  return cache;
}

export function getCourse(subject: string, slug: string) {
  return allCourses().find(course => course.subject === subject && course.slug === slug);
}

export function coursesFor(subject: string) {
  return allCourses().filter(course => course.subject === subject);
}

export const lessonHref = (course: Course, lesson: Lesson) => `${course.href}/${lesson.slug}`;
export const courseMinutes = (course: Course) => course.lessons.reduce((total, lesson) => total + lesson.minutes, 0);

export function readingTime(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60), rest = minutes % 60;
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`;
}

export function learnRoutes() {
  return ['/learn', ...Object.keys(subjects).map(subject => `/learn/${subject}`),
    ...allCourses().flatMap(course => [course.href, ...course.lessons.map(lesson => lessonHref(course, lesson))])];
}
