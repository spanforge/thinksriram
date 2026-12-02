import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courseMinutes, getCourse, lessonHref, readingTime } from '@/lib/learn';

const course = getCourse('ai', 'literacy');

export const metadata = course ? {
  title: course.title,
  description: course.deck,
  alternates: { canonical: course.href },
} : {};

export default function CoursePage() {
  if (!course) notFound();
  const [first] = course.lessons;
  return <div className="shell learn-page">
    <nav className="learn-crumb" aria-label="Breadcrumb">
      <Link href="/learn">Learn</Link><span aria-hidden="true">/</span><Link href="/learn/ai">AI</Link>
    </nav>
    <header className="learn-intro">
      <h1>{course.title}</h1>
      <p className="learn-deck">{course.deck}</p>
      <p className="learn-meta"><span>{course.lessons.length} short lessons</span><span>About {readingTime(courseMinutes(course))} of reading in total</span><span>Read in any order</span></p>
      <p className="learn-audience">{course.audience}</p>
      <p className="learn-start"><Link className="brand-button" href={lessonHref(course, first)}>Start with lesson 1</Link></p>
    </header>

    <section className="learn-block" aria-labelledby="lessons-heading">
      <h2 id="lessons-heading">Lessons</h2>
      <ol className="lesson-list">{course.lessons.map(lesson => <li key={lesson.slug}>
        <div>
          <Link href={lessonHref(course, lesson)}>{lesson.title}</Link>
          <p>{lesson.summary}</p>
          <small>{readingTime(lesson.minutes)} read</small>
        </div>
      </li>)}</ol>
    </section>

    <section className="learn-block" aria-labelledby="habit-heading">
      <h2 id="habit-heading">The one habit to remember</h2>
      <ol className="habit-list">
        <li><strong>Before</strong>Classify your information and confirm you are allowed to use it with the tool.</li>
        <li><strong>During</strong>Say what you want: the task, the context, the format, what must not be invented, and how you will check it.</li>
        <li><strong>After</strong>Check facts, numbers, gaps and safety, then decide whether to use, fix or reject the answer.</li>
      </ol>
    </section>
  </div>;
}
