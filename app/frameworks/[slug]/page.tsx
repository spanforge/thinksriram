import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { frameworkPath, frameworks, getFramework, validationLabels } from '@/lib/frameworks';
import { editorialPillar } from '@/lib/pillars';
import { isReleased, projectResources, resourcePath } from '@/lib/human-advantage';
import { base } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return frameworks.map(framework => ({ slug: framework.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const framework = getFramework((await params).slug);
  if (!framework) return {};
  return { title: `${framework.name} · Frameworks`, description: framework.summary, alternates: { canonical: frameworkPath(framework.slug) } };
}

export default async function FrameworkPage({ params }: Props) {
  const framework = getFramework((await params).slug);
  if (!framework) notFound();
  const resources = framework.resources.map(slug => projectResources.find(resource => resource.slug === slug)).filter(resource => !!resource && isReleased(resource));
  const related = framework.related.map(getFramework).filter(item => !!item);
  const List = framework.methodology.ordered ? 'ol' : 'ul';
  const breadcrumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Frameworks', item: base + '/frameworks' },
    { '@type': 'ListItem', position: 2, name: framework.name, item: base + frameworkPath(framework.slug) },
  ] };
  return <article className="prose framework-detail">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/frameworks">Frameworks</Link> <span aria-hidden="true">/</span> <span aria-current="page">{framework.name}</span></nav>
    <p className="eyebrow">{editorialPillar(framework.pillar)?.label}</p>
    <h1>{framework.name}</h1>
    <p className="about-intro">{framework.summary}</p>
    <dl className="framework-facts">
      <div><dt>Type</dt><dd><span className={`validation-badge validation-${framework.validation}`}>{validationLabels[framework.validation]}</span></dd></div>
      <div><dt>Author</dt><dd>{framework.author}</dd></div>
      <div><dt>Version</dt><dd>{framework.version}</dd></div>
      <div><dt>Source</dt><dd><Link href={framework.source.href}>{framework.source.label}</Link></dd></div>
    </dl>

    <h2>The problem it addresses</h2>
    <p>{framework.problem}</p>
    <h2>Definition</h2>
    <p>{framework.definition}</p>
    <h2>Principles</h2>
    <ul>{framework.principles.map(item => <li key={item}>{item}</li>)}</ul>
    <h2>Method</h2>
    {framework.methodology.intro && <p>{framework.methodology.intro}</p>}
    <List className="framework-steps">{framework.methodology.steps.map(step => <li key={step.name}>
      <strong>{step.name}.</strong> {step.formula && <span className="formula" role="math" aria-label={step.formula}>{step.formula}</span>} {step.detail}
    </li>)}</List>
    <h2>{framework.example.label}</h2>
    {framework.example.text.map(text => <p key={text}>{text}</p>)}
    <h2>Limitations</h2>
    <ul>{framework.limitations.map(item => <li key={item}>{item}</li>)}</ul>
    <h2>Evidence status</h2>
    <p>{framework.validationNote}</p>

    {(framework.relatedResearch.length > 0 || framework.relatedBooks.length > 0 || resources.length > 0 || related.length > 0) && <>
      <h2>Related</h2>
      <ul>
        {framework.relatedResearch.map(item => <li key={item.href}>Research: <Link href={item.href}>{item.label}</Link></li>)}
        {framework.relatedBooks.map(item => <li key={item.href}>Book: <Link href={item.href}>{item.label}</Link></li>)}
        {resources.map(resource => <li key={resource!.slug}>Practice: <Link href={resourcePath(resource!.slug)}>{resource!.title}</Link> ({resource!.format.toLowerCase()})</li>)}
        {related.map(item => <li key={item!.slug}>Framework: <Link href={frameworkPath(item!.slug)}>{item!.name}</Link></li>)}
      </ul>
    </>}
    <h2>Usage terms</h2>
    <p>{framework.usageTerms} <Link href="/contact">Contact</Link></p>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }} />
  </article>;
}
