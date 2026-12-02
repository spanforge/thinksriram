import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Markdown, articleBlocks } from '@/components/Markdown';
import { getCourse, lessonHref, readingTime, type Course } from '@/lib/learn';

type Props = { params: Promise<{ lesson: string }> };

const course = () => getCourse('ai', 'literacy');

export function generateStaticParams() {
  return course()?.lessons.map(lesson => ({ lesson: lesson.slug })) ?? [];
}

export async function generateMetadata({ params }: Props) {
  const { lesson: slug } = await params;
  const current = course();
  const lesson = current?.lessons.find(item => item.slug === slug);
  if (!current || !lesson) return {};
  return {
    title: `${lesson.title} · ${current.title}`,
    description: lesson.summary,
    alternates: { canonical: lessonHref(current, lesson) },
  };
}

function LessonContents({ course, active }: { course: Course; active: string }) {
  return <ol className="learn-toc">{course.lessons.map(lesson => <li key={lesson.slug}>
    <Link href={lessonHref(course, lesson)} aria-current={lesson.slug === active ? 'page' : undefined}>
      <span>{lesson.number}</span>{lesson.title}
    </Link>
  </li>)}</ol>;
}

export default async function LessonPage({ params }: Props) {
  const { lesson: slug } = await params;
  const current = course();
  const index = current?.lessons.findIndex(item => item.slug === slug) ?? -1;
  if (!current || index < 0) notFound();
  const lesson = current.lessons[index];
  const previous = current.lessons[index - 1];
  const next = current.lessons[index + 1];
  const blocks = articleBlocks(lesson.body);
  const headings = blocks.filter(block => block.type === 'h2');

  return <div className="shell learn-page">
    <nav className="learn-crumb" aria-label="Breadcrumb">
      <Link href="/learn">Learn</Link><span aria-hidden="true">/</span>
      <Link href="/learn/ai">AI</Link><span aria-hidden="true">/</span>
      <Link href={current.href}>{current.title}</Link>
    </nav>
    <div className="learn-reader">
      <aside className="learn-sidebar" aria-label="Lessons">
        <p className="learn-sidebar-title"><Link href={current.href}>{current.title}</Link></p>
        <LessonContents course={current} active={lesson.slug} />
      </aside>
      <details className="learn-mobile-toc"><summary>All lessons ({current.lessons.length})</summary>
        <LessonContents course={current} active={lesson.slug} />
      </details>
      <article className="learn-article">
        <header>
          <p className="learn-kicker">Lesson {lesson.number} of {current.lessons.length} · {readingTime(lesson.minutes)} read</p>
          <h1>{lesson.title}</h1>
          <p className="learn-summary">{lesson.summary}</p>
        </header>
        {headings.length >= 3 && <details className="learn-onpage" open={headings.length <= 8}>
          <summary>In this lesson</summary>
          <ul>{headings.map(heading => <li key={heading.id}><a href={`#${heading.id}`}>{heading.label}</a></li>)}</ul>
        </details>}
        <div className="article-body learn-body"><Markdown blocks={blocks} /></div>
        <nav className="learn-sequence" aria-label="Lesson navigation">
          {previous
            ? <Link rel="prev" href={lessonHref(current, previous)}><span>Previous</span>{previous.title}</Link>
            : <Link href={current.href}><span>Back to</span>Course overview</Link>}
          {next
            ? <Link className="next" rel="next" href={lessonHref(current, next)}><span>Next</span>{next.title}</Link>
            : <Link className="next" href={current.href}><span>Finished</span>Back to the course overview</Link>}
        </nav>
      </article>
    </div>
  </div>;
}
