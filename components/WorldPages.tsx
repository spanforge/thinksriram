import Link from 'next/link';
import { lessons, questions, subjects, isSubject, type Lesson } from '@/lib/world';
import { glossary, indicators } from '@/lib/world-data';
import { evidence, indiaInflation } from '@/lib/world-evidence';
import { tools } from '@/lib/world-tools';
import { caseStudies } from '@/lib/world-cases';
import { InflationPractice, ReaderPilot } from './WorldPractice';
import { Icon, type IconName } from './Icon';
import { articleBlocks, Markdown } from './Markdown';
import { ContinueLearning, LessonActions, Library, Paths, Saved, Search, Simulator } from './WorldClient';

const symbols: IconName[] = ['trending', 'coins', 'briefcase', 'cpu', 'flask', 'chart'];
const summaries = {
  headline: 'Predict what happens to prices, read the evidence, and test your reasoning.',
  questions: 'Explore short problems from the archive and compare your reasoning with the explanation.',
  pilot: 'Try a short exercise and see how your explanation changes.',
  tools: 'Change one assumption and see what happens. All calculations run on your device.',
  data: 'Read the units, methods and limitations behind 20 indicators before drawing conclusions.',
  learn: 'Work through a sequence of lessons and apply what you’ve learned to a practical problem.',
  library: 'Find official data, research, commentary and teaching material by subject or source type.',
  'case-studies': 'Read how businesses approached recurring revenue, scale, competition and change.',
  glossary: 'Plain-language definitions of terms you’ll meet in the lessons.',
  saved: 'Return to a bookmark or pick up where you left off.',
  about: 'A free educational section from Think Sriram.',
} as const;

function publicEntries(items: Lesson[]) {
  return items.map(({ id, title, description, category, tags, href }) => ({ id, title, description, category, tags, href }));
}

export function WorldHome() {
  const all = lessons();
  const [question] = questions();
  const tiles = [
    ...Object.entries(subjects).map(([key, [title, description]]) => ({ key, title, description, detail: all.filter(lesson => lesson.category === key).length + ' lessons' })),
    { key: 'tools', title: 'Learning Lab', description: 'Experiment with inflation, loans and business decisions.', detail: '10 simulators' },
    { key: 'data', title: 'World in Data', description: 'Read the measures behind economic headlines.', detail: '20 indicators' },
  ];
  return <>
    <section className="world-hero"><div className="world-wrap world-hero-inner">
      <div className="world-hero-copy"><p className="world-kicker">THINK SRIRAM · OPEN LEARNING</p>
        <h1>Understand<br />the <em>World.</em></h1><p className="world-tagline">Knowledge for everyone. Understanding for life.</p>
        <div className="world-hero-actions">
          <Search entries={publicEntries(all)} />
          <Link className="world-start" href="/world/headline">Try the inflation exercise</Link>
        </div>
      </div>
      <div className="world-art" aria-hidden="true"><div className="world-orbit orbit-a" /><div className="world-orbit orbit-b" /><div className="world-orbit orbit-c" /><div className="world-orbit orbit-d" /><div className="world-orbit orbit-e" /><div className="world-axis" /><i /><b /></div>
    </div></section>
    <div className="world-wrap world-home-body">
      <section className="world-explore"><h2>Explore the subjects</h2><div className="world-tiles">
        {tiles.map((tile, index) => <Link key={tile.key} className="world-tile" href={'/world/' + tile.key}><span className="world-tile-icon" aria-hidden="true"><Icon name={symbols[index]} size={22} /></span><h3>{tile.title}</h3><p>{tile.description}</p><span className="world-tile-detail">{tile.detail}</span></Link>)}
      </div></section>
      {question && <QuestionCard question={question} all={all} featured />}
      <ContinueLearning entries={publicEntries(all)} />
      <section className="world-library-callout"><div><h2>Research Library</h2><p>Find original data, research and background reading for your next question.</p></div><Link className="world-button" href="/world/library">Browse sources</Link></section>
    </div>
  </>;
}

function QuestionCard({ question, all, featured = false }: { question: ReturnType<typeof questions>[number]; all: Lesson[]; featured?: boolean }) {
  const lesson = all.find(item => item.id === question.relatedLesson);
  return <article className="world-question">
    <div className="world-question-meta">
      {featured && <span>Question of the Week</span>}
      <time dateTime={question.date}>{new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(question.date))}</time>
    </div>
    <div><h2>{question.title}</h2><Markdown blocks={articleBlocks(question.body)} />
      {question.answer && <details><summary>Check your reasoning</summary><p>{question.answer}</p></details>}
      {lesson && <p><Link href={lesson.href}>{lesson.title}</Link></p>}
      {featured && <p><Link href="/world/questions">Browse past questions</Link></p>}
    </div>
  </article>;
}

function InflationEvidence() {
  return <>
    <p className="world-comparison-note">Both series measure changes over 12 months. India’s combined CPI covers rural and urban households, while U.S. CPI-U represents urban consumers. Each index uses its own basket and weights. Use the rates to compare how prices changed within each country.</p>
    <EvidenceTable item={indiaInflation} />
    <EvidenceTable item={evidence['ECO-001']} />
  </>;
}

function SubjectNav({ selected }: { selected: string }) {
  return <nav className="world-subject-nav" aria-label="Subjects">{Object.entries(subjects).map(([key, [title]]) => <Link key={key} href={'/world/' + key} aria-current={key === selected ? 'page' : undefined}>{title}</Link>)}</nav>;
}

export function WorldSection({ section, title }: { section: string; title: string }) {
  const all = lessons();
  const description = isSubject(section) ? subjects[section][1] : summaries[section as keyof typeof summaries];
  return <div className="world-wrap world-section">
    <Link className="world-back" href="/world">Understand the World</Link>
    <h1>{title}</h1><p className="world-intro">{description}</p>
    {isSubject(section) && <><SubjectNav selected={section} />{section === 'business' && <p><Link href="/world/case-studies">Explore business case studies</Link></p>}<ol className="world-lesson-list">{all.filter(item => item.category === section).map(item => <li key={item.id}><div><Link href={item.href}>{item.title}</Link><p>{item.description}</p></div><span>{item.readingTime} min</span></li>)}</ol></>}
    {section === 'tools' && <><nav className="world-subject-nav" aria-label="Simulators">{Object.entries(tools).map(([id, tool]) => <a key={id} href={'#' + id.toLowerCase()}>{tool.name}</a>)}</nav><div className="world-tools">{Object.keys(tools).map(id => <Simulator key={id} id={id} />)}</div></>}
    {section === 'learn' && <><Paths entries={publicEntries(all)} /><p className="world-pilot-link"><Link href="/world/pilot">Take the inflation reader pilot</Link></p></>}
    {section === 'headline' && <><InflationPractice><InflationEvidence /></InflationPractice><p className="world-pilot-link"><Link href="/world/economy/what-is-inflation">Read the full inflation lesson</Link></p></>}
    {section === 'questions' && <div className="world-question-archive">{questions().map(question => <QuestionCard key={question.date + question.title} question={question} all={all} />)}</div>}
    {section === 'pilot' && <><ReaderPilot><InflationEvidence /></ReaderPilot><details className="world-pilot-link"><summary>Facilitator instructions</summary>
      <p>Ask five readers to try this independently. Assign anonymous IDs P1–P5 in your notes. Observe where each reader pauses, backtracks or asks for help. Collect the voluntary downloads after the session.</p>
      <p>Score the before and after explanations from 0 to 2. Give one point for identifying that the basket costs more than a year earlier and one point for explaining that positive inflation still means rising prices. Score the new example separately, one point for the correct total and one for explaining what would make the basket cheaper.</p>
      <p>Compare each reader’s scores and record recurring sticking points. Use the results to revise the exercise, then try it with another group.</p>
    </details></>}
    {section === 'saved' && <Saved entries={publicEntries(all)} />}
    {section === 'library' && <Library />}
    {section === 'case-studies' && <div className="world-paths">{caseStudies.map(item => <article key={item.company} className="world-card">
      <p className="world-kicker">{item.concept}</p><h2>{item.company}</h2>
      <p>{item.history} <a href={item.source}>Historical source</a></p>
      <p><strong>Interpretation</strong> {item.interpretation}</p>
      <details><summary>Think about it</summary><p>{item.question}</p></details>
      <p><a href={item.current}>Current company disclosures</a></p>
    </article>)}</div>}
    {section === 'glossary' && <dl className="world-glossary">{Object.entries(glossary).map(([term, description]) => <div key={term}><dt>{term}</dt><dd>{description}</dd></div>)}</dl>}
    {section === 'data' && <><p className="world-data-note">Follow each provider link for its latest observations, release dates and history. The historical examples below are available offline after opening this page.</p><div className="world-evidence-grid">{[indiaInflation, ...Object.values(evidence)].map(item => <EvidenceTable key={item.title} item={item} />)}</div><div className="world-paths">{indicators.map(item => <article className="world-card" key={item.name}><p className="world-kicker">{item.provider}</p><h2>{item.name}</h2><p>{item.method}.</p><dl className="world-data-meta"><div><dt>Geography</dt><dd>{item.geography}</dd></div><div><dt>Units</dt><dd>{item.units}</dd></div></dl><p>{item.relevance}</p><p><strong>Interpretation limit</strong> {item.limitation}</p><a href={item.url}>View observations at source</a></article>)}</div></>}
    {section === 'about' && <div className="world-prose"><h2>What we publish</h2><p>We explain economics, money, business and technology using original lessons, practice questions and interactive examples. See the <Link href="/human-advantage">Human Advantage Project</Link> for companion material on how to think.</p><h2>Education and privacy</h2><p>The material is educational and does not constitute personalised financial, investment, tax or legal advice. Simulators use the values you enter locally. Bookmarks, reading history and completion are stored by your browser. External sites apply their own privacy policies.</p><h2>Corrections and accessibility</h2><p>Email <a href="mailto:sriram@sriramadvisory.com">sriram@sriramadvisory.com</a> with the page address and the issue you found. Material updates will be noted on the affected lesson.</p></div>}
  </div>;
}

function EvidenceTable({ item }: { item: (typeof evidence)[keyof typeof evidence] }) {
  return <section className="world-card world-evidence">
    <h2>{item.title}</h2>
    <table>
      <caption>{item.measure}</caption>
      <thead><tr><th scope="col">Period</th><th scope="col">Rate</th></tr></thead>
      <tbody>{item.periods.map(([period, value]) => <tr key={period}><th scope="row">{period}</th><td>{new Intl.NumberFormat('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 2 }).format(value)}%</td></tr>)}</tbody>
    </table>
    <p>Historical snapshot from the <time dateTime={item.released}>{item.releaseLabel}</time> release. <a href={item.url}>{item.source}</a></p>
    <p><strong>Think about it</strong> {item.question}</p>
  </section>;
}

function LessonBody({ body }: { body: string }) {
  const blocks = articleBlocks(body);
  const check = blocks.findIndex(block => block.type === 'h2' && block.text.toLowerCase() === 'knowledge check');
  if (check < 0) return <Markdown blocks={blocks} />;
  const heading = blocks.findIndex((block, index) => index > check && block.type === 'h2');
  const end = heading < 0 ? blocks.length : heading;
  return <><Markdown blocks={blocks.slice(0, check)} />
    <details className="world-knowledge"><summary>Check your reasoning</summary><Markdown blocks={blocks.slice(check + 1, end)} /></details>
    <Markdown blocks={blocks.slice(end)} /></>;
}

export function WorldLesson({ lesson }: { lesson: Lesson }) {
  const all = lessons();
  const related = lesson.related.map(id => all.find(item => item.id === id)).filter((item): item is Lesson => !!item);
  const { title, description, href, publishedAt, reviewedAt } = lesson;
  const example = evidence[lesson.id as keyof typeof evidence];
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: title, description, url: 'https://www.thinksriram.com' + href, datePublished: publishedAt, dateModified: reviewedAt || publishedAt, learningResourceType: 'Lesson', inLanguage: 'en', publisher: { '@type': 'Organization', name: 'Think Sriram' } };
  return <article className="world-wrap world-section world-article">
    <Link className="world-back" href={'/world/' + lesson.category}>{subjects[lesson.category][0]}</Link>
    <h1>{lesson.title}</h1>
    <p className="world-lesson-meta">{lesson.readingTime} min read · {lesson.difficulty} · <time dateTime={publishedAt}>{publishedAt}</time>{reviewedAt && <> · Reviewed <time dateTime={reviewedAt}>{reviewedAt}</time></>}</p>
    <LessonActions id={lesson.id} title={lesson.title} />
    <div className="world-prose"><LessonBody body={lesson.body} />
      {lesson.id === 'ECO-001' ? <><InflationEvidence /><p><Link href="/world/headline">Try the guided inflation exercise</Link></p></> : example && <EvidenceTable item={example} />}
      {lesson.simulator && tools[lesson.simulator] && <Simulator id={lesson.simulator} />}
      {!!lesson.sources.length && <section><h2>Sources</h2><ul>{lesson.sources.map(source => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}</ul></section>}
      {!!related.length && <section><h2>Related lessons</h2><ul>{related.map(item => <li key={item.id}><Link href={item.href}>{item.title}</Link></li>)}</ul></section>}
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
  </article>;
}
