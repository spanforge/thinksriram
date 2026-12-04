import type { Metadata } from 'next';
import Link from 'next/link';
import { frameworkPath, frameworks, validationLabels } from '@/lib/frameworks';
import { editorialPillar } from '@/lib/pillars';

export const metadata: Metadata = {
  title: 'Frameworks',
  description: 'Original frameworks and methods from Think Sriram, each with its definition, method, example, limitations and source.',
  alternates: { canonical: '/frameworks' },
};

export default function FrameworksPage() {
  return <div className="shell page-content frameworks-page">
    <header className="page-heading">
      <p className="eyebrow">INTELLECTUAL PROPERTY</p>
      <h1>Frameworks</h1>
      <p>Original frameworks and methods from Think Sriram’s research and books. Each one names its source and says plainly whether it is a conceptual lens or an applied method. None has yet been empirically validated.</p>
    </header>
    <ul className="framework-grid">{frameworks.map(framework => <li key={framework.slug} className="framework-card">
      <p className="eyebrow">{editorialPillar(framework.pillar)?.label}</p>
      <h2><Link href={frameworkPath(framework.slug)}>{framework.name}</Link></h2>
      <p>{framework.summary}</p>
      <p className="framework-meta"><span className={`validation-badge validation-${framework.validation}`}>{validationLabels[framework.validation]}</span> <span>Source: {framework.source.label}</span></p>
    </li>)}</ul>
    <aside className="framework-note">
      <h2>How to read these</h2>
      <p><strong>Conceptual frameworks</strong> are ways of looking at a problem. <strong>Applied methodologies</strong> are practical methods built on established principles. Neither is a validated predictive model. Each page lists the limitations stated in its source.</p>
    </aside>
  </div>;
}
