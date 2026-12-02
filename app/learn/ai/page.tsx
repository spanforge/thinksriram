import Link from 'next/link';
import { coursesFor, courseMinutes, readingTime, subjects } from '@/lib/learn';

const subject = subjects.ai;

export const metadata = {
  title: subject.title,
  description: subject.description,
  alternates: { canonical: '/learn/ai' },
};

export default function LearnAiPage() {
  return <div className="shell learn-page">
    <nav className="learn-crumb" aria-label="Breadcrumb"><Link href="/learn">Learn</Link></nav>
    <header className="learn-intro">
      <h1>{subject.title}</h1>
      <p className="learn-deck">{subject.description}</p>
    </header>
    <ul className="learn-cards">{coursesFor('ai').map(course => <li className="learn-card" key={course.href}>
      <h2><Link href={course.href}>{course.title}</Link></h2>
      <p>{course.deck}</p>
      <p>{course.lessons.length} lessons · about {readingTime(courseMinutes(course))} of reading</p>
    </li>)}</ul>
  </div>;
}
