import Link from 'next/link';
import { coursesFor, courseMinutes, readingTime, subjects } from '@/lib/learn';

export const metadata = {
  title: 'Learn',
  description: 'Free, plain-language guides you can read at your own pace. No sign-up, no tests.',
  alternates: { canonical: '/learn' },
};

export default function LearnPage() {
  return <div className="shell learn-page">
    <header className="learn-intro">
      <h1>Learn</h1>
      <p className="learn-deck">Free, plain-language guides you can read at your own pace. No sign-up, no tests, no certificates: just read and learn.</p>
    </header>
    {Object.entries(subjects).map(([slug, subject]) => <section className="learn-block" key={slug} aria-labelledby={`learn-${slug}`}>
      <h2 id={`learn-${slug}`}><Link href={`/learn/${slug}`}>{subject.label}</Link></h2>
      <p className="learn-audience">{subject.description}</p>
      <ul className="learn-cards">{coursesFor(slug).map(course => <li className="learn-card" key={course.href}>
        <h3><Link href={course.href}>{course.title}</Link></h3>
        <p>{course.deck}</p>
        <p>{course.lessons.length} lessons · about {readingTime(courseMinutes(course))} of reading</p>
      </li>)}</ul>
    </section>)}
  </div>;
}
