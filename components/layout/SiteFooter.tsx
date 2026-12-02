import Link from 'next/link';
import { site } from '@/lib/site';
import { areas, ventures } from '@/lib/areas';
import { publication } from '@/lib/publication';
import { BrandLockup } from '@/components/layout/SiteHeader';

const [life, ...others] = areas;
const columns: { title: string; links: [string, string][] }[] = [
  { title: 'Read', links: [['Start Here', '/start-here'], ['All writing', '/writing'], ['Topics', '/topics'], ['Series', '/series'], ['Books', '/books'], ['Learn AI', '/learn/ai']] },
  { title: life.label, links: [...life.links.filter(link => link.href !== '/writing').map(link => [link.label, link.href] as [string, string]), ['Career Intelligence (coming soon)', '/careers']] },
  ...others.map(area => ({ title: area.label, links: area.links.map(link => [link.label, link.href] as [string, string]) })),
  { title: 'About', links: [['About Sriram', '/about'], ['Editorial standards', '/editorial-notes'], ['Contact', '/contact'], ['Privacy', '/privacy'],
    ...(ventures.ainternals.url ? [[`${ventures.ainternals.name} ↗`, ventures.ainternals.url] as [string, string]] : [])] },
];

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-grid">
      <div className="footer-brand">
        <Link className="publication-identity" href="/" aria-label="Think Sriram home"><BrandLockup /></Link>
        <p>Independent perspectives for understanding change and making better decisions.</p>
      </div>
      {columns.map(column => <nav className="footer-col" key={column.title} aria-label={`Footer: ${column.title}`}>
        <h2>{column.title}</h2>
        <ul>{column.links.map(([label, href]) => <li key={href}>{/^https?:/.test(href) ? <a href={href} rel="noopener">{label}</a> : <Link href={href}>{label}</Link>}</li>)}</ul>
      </nav>)}
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} Think Sriram. Views are the author’s own and do not represent an employer.</p>
      <p><a href={publication.substackUrl}>Substack</a> · <a href={site.linkedin}>LinkedIn</a> · <Link href="/rss.xml">RSS</Link></p>
    </div>
  </div></footer>;
}
