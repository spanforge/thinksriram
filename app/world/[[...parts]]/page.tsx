import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WorldHome, WorldSection, WorldLesson } from '@/components/WorldPages';
import { isSubject, lessons, sections, subjects, worldRoutes } from '@/lib/world';

export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return worldRoutes().map(href => ({ parts: href === '/world' ? [] : href.slice(7).split('/') }));
}

type Props = { params: Promise<{ parts?: string[] }> };
function resolve(parts: string[]) {
  const [section, slug] = parts;
  if (parts.length === 2) {
    const lesson = lessons().find(item => item.category === section && item.slug === slug);
    if (lesson) return { title: lesson.title, lesson };
  }
  if (parts.length === 1) {
    if (isSubject(section)) return { title: subjects[section][0], section };
    if (Object.hasOwn(sections, section)) return { title: sections[section as keyof typeof sections], section };
  }
  notFound();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { parts = [] } = await params;
  if (parts.length === 0) return { alternates: { canonical: '/world' } };
  const { title, lesson } = resolve(parts);
  return { title, description: lesson?.description, alternates: { canonical: '/world/' + parts.join('/') }, openGraph: { title, description: lesson?.description, url: '/world/' + parts.join('/') } };
}
export default async function Page({ params }: Props) {
  const { parts = [] } = await params;
  if (parts.length === 0) return <WorldHome />;
  const { title, lesson, section } = resolve(parts);
  return lesson ? <WorldLesson lesson={lesson} /> : <WorldSection section={section!} title={title} />;
}
