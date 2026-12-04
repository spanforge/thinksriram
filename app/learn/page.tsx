import Link from 'next/link';
import { coursesFor, courseMinutes, readingTime, subjects } from '@/lib/learn';
import { aiEconomicsIntro, allEntries, entryHref, isPublic, lessonLabel, lessonOrder } from '@/lib/ai-economics';
import { frameworkPath, frameworks } from '@/lib/frameworks';

export const metadata = {
  title: 'Learn',
  description: 'Free courses and guides from Think Sriram: AI literacy, critical thinking and AI economics. No sign-up, no tests.',
  alternates: { canonical: '/learn' },
};

const thinkingFrameworks = ['think-consult-challenge-verify-own', 'claim-examination-framework', 'cognitive-reinvestment'];

export default function LearnPage() {
  const lessons = lessonOrder(allEntries().filter(isPublic));
  const methods = thinkingFrameworks.map(slug => frameworks.find(item => item.slug === slug)).filter(item => !!item);
  return <div className="shell learn-page">
    <header className="learn-intro">
      <h1>Learn</h1>
      <p className="learn-deck">Free, plain-language courses and guides you can read at your own pace. No sign-up, no tests, no certificates: just read and learn.</p>
    </header>

    <nav className="learn-progression" aria-label="Suggested order">
      <ol>
        <li><a href="#learn-ai"><span>1</span> Use AI well</a></li>
        <li><a href="#learn-thinking"><span>2</span> Think critically</a></li>
        <li><a href="#learn-economics"><span>3</span> Understand AI economics</a></li>
      </ol>
    </nav>

    {Object.entries(subjects).map(([slug, subject]) => <section className="learn-block" key={slug} aria-labelledby={`learn-${slug}`}>
      <h2 id={`learn-${slug}`}><Link href={`/learn/${slug}`}>{subject.label}</Link></h2>
      <p className="learn-audience">{subject.description} No prerequisites.</p>
      <ul className="learn-cards">{coursesFor(slug).map(course => <li className="learn-card" key={course.href}>
        <h3><Link href={course.href}>{course.title}</Link></h3>
        <p>{course.deck}</p>
        <p>{course.lessons.length} lessons · about {readingTime(courseMinutes(course))} of reading</p>
      </li>)}</ul>
    </section>)}

    <section className="learn-block" aria-labelledby="learn-thinking">
      <h2 id="learn-thinking">Critical Thinking</h2>
      <p className="learn-audience">Independent thinking, judgment and better decisions, with or without AI. No prerequisites.</p>
      <ul className="learn-cards">
        <li className="learn-card">
          <h3><Link href="/human-advantage">The Human Advantage Project</Link></h3>
          <p>Free worksheets, checklists and practice tools for the capabilities AI cannot replace, organised by capability.</p>
        </li>
        <li className="learn-card">
          <h3><Link href="/books/before-you-reach-a-conclusion">Before You Reach a Conclusion</Link></h3>
          <p>A free book on questioning what you believe, weighing evidence and deciding under uncertainty.</p>
        </li>
        <li className="learn-card">
          <h3><Link href="/books/think-beyond-ai">Think Beyond AI</Link></h3>
          <p>A free book on using the time AI saves to develop your own reasoning, with a 30-day practice challenge.</p>
        </li>
      </ul>
      {methods.length > 0 && <p className="learn-related">Methods to practise: {methods.map((item, index) => <span key={item.slug}>{index > 0 && ' · '}<Link href={frameworkPath(item.slug)}>{item.name}</Link></span>)}</p>}
    </section>

    <section className="learn-block" aria-labelledby="learn-economics">
      <h2 id="learn-economics"><Link href="/ai-economics/lessons">AI Economics</Link></h2>
      <p className="learn-audience">{aiEconomicsIntro} Lessons run in order, from the fundamentals to advanced topics. Prerequisite: none; the AI Literacy course is useful background.</p>
      {lessons.length ? <ol className="learn-lessons">{lessons.map(entry => <li key={entry.id}>
        <p className="eyebrow">{lessonLabel(entry)}</p>
        <h3><Link href={entryHref(entry)}>{entry.title}</Link></h3>
        <p>{entry.deck}</p>
      </li>)}</ol> : <p>Lessons will appear here as they are published.</p>}
      <p className="learn-related">Go further with the <Link href="/ai-economics">AI Economics hub</Link> and <Link href="/research">Research</Link>.</p>
    </section>

    <section className="learn-block" aria-labelledby="learn-world">
      <h2 id="learn-world"><Link href="/world">Understand the World</Link></h2>
      <p className="learn-audience">Short lessons and tools on economics, money and technology.</p>
    </section>
  </div>;
}

export const dynamic = 'force-dynamic';
