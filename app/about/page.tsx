import Link from 'next/link';
import { pillars, publication } from '@/lib/publication';
import { authorName, site } from '@/lib/site';
import { areas, ventures } from '@/lib/areas';
export const metadata = { title: 'About Think Sriram', description: 'Meet the founder behind Think Sriram, an independent publication about change, capabilities, and better decisions.', alternates: { canonical: '/about' } };
export default function About() {
  const [life, ai, innovation] = areas;
  return <article className="prose"><p className="eyebrow">INDEPENDENT. CURIOUS. GROUNDED.</p><h1>About Think Sriram</h1>
    <p className="about-intro">Think Sriram is an independent publication about understanding change, developing capabilities, and making better decisions.</p>
    <h2>The person behind the publication</h2><p>I’m {authorName}. I have spent nearly three decades working across technology, business, and professional capability development. That experience informs the questions I explore here, while leaving room to challenge my own assumptions.</p>
    <p>My aim is to make complex developments easier to understand and share perspectives that help readers think more independently about their futures.</p><p><a href={site.linkedin}>Explore my professional background on LinkedIn →</a></p>
    <h2>How I approach the writing</h2><p>I value evidence, clarity, intellectual curiosity, and practical relevance. Research informs the writing; interpretation and uncertainty are identified. When the evidence changes, the conclusions should be open to revision.</p>
    <p>You can expect accessible analysis and practical ideas, with sources where relevant. Reflective and philosophical essays offer interpretations rather than measured outcomes. <Link href="/editorial-notes">Read the editorial notes</Link>.</p>
    <h2>What you’ll find here</h2><p>The writing is organised into three areas.</p>
    <h3>{life.label}</h3><p>{life.description}</p><ul>{pillars.slice(0, 4).map(p => <li key={p.slug}><Link href={'/topics/' + p.slug}>{p.label}</Link> — {p.description}</li>)}</ul>
    <p>The <Link href="/topics/ideas-and-perspectives">Ideas &amp; Perspectives archive</Link> preserves older philosophy, history, and reflective writing, including the complete <Link href="/series/bhaja-govindam">Bhaja Govindam series</Link>. <Link href="/human-advantage">The Human Advantage Project</Link> explores the capabilities AI can’t replace, and <Link href="/world">Understand the World</Link> offers lessons and tools on economics, money and technology.</p>
    {[ai, innovation].map(area => <section key={area.slug}><h3>{area.label}</h3><p>{area.description}</p><ul>{area.links.filter(link => !/^https?:/.test(link.href)).map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link> — {link.note}</li>)}</ul></section>)}
    <h2>Independent by design</h2><p>Think Sriram is a founder-led personal publication. The views are my own and do not represent any employer or organisation. It is not an institutional research team.</p><p>A separate <Link href="/careers">Career Intelligence</Link> offering is being rebuilt and will be clearly labelled when it launches.</p>
    <h2>My other work</h2><p>Think Sriram is for knowledge, so products and services live on separate sites.</p>
    <ul><li><a href={ventures.adoptrivo.url} rel="noopener">{ventures.adoptrivo.name}</a> — my {ventures.adoptrivo.role}.</li>
      {ventures.ainternals.url && <li><a href={ventures.ainternals.url} rel="noopener">{ventures.ainternals.name}</a> — {ventures.ainternals.role}.</li>}</ul>
    <p>When I write here about a subject where I have a commercial interest, such as product adoption, I say so in the piece.</p>
    <h2>Read and subscribe</h2><p>This website is the permanent home of <Link href="/start-here">selected essays and reading paths</Link>, <Link href="/books">books</Link>, and the <Link href="/writing">writing archive</Link>. Subscribe on Substack for updates and selected new pieces.</p><a className="brand-button" href={publication.subscribeUrl}>Subscribe on Substack ↗</a>
  </article>;
}
