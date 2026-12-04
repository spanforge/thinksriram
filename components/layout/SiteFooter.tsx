import Link from 'next/link';
import { site } from '@/lib/site';
import { ventureList } from '@/lib/areas';
import { editorialPillars } from '@/lib/pillars';
import { publication } from '@/lib/publication';
import { BrandLockup } from '@/components/layout/SiteHeader';

const linkedVentures = ventureList.filter(venture => venture.slug !== 'think-sriram' && venture.url);
const columns: { title: string; links: [string, string][] }[] = [
  { title: 'Explore', links: [['Start Here', '/start-here'], ['Insights', '/writing'], ['Learn', '/learn'], ['Research', '/research'], ['Books', '/books'], ['Frameworks', '/frameworks']] },
  { title: 'Pillars', links: [...editorialPillars.map(pillar => [pillar.label, pillar.hub.href] as [string, string]), ['All topics', '/topics'], ['Series', '/series']] },
  { title: 'Ventures', links: [['The ecosystem', '/ventures'], ...linkedVentures.map(venture => [`${venture.name} ↗`, venture.url!] as [string, string]), ['Career Intelligence (coming soon)', '/careers']] },
  { title: 'About', links: [['About Sriram', '/about'], ['Editorial standards', '/editorial-notes'], ['Contact', '/contact'], ['Privacy', '/privacy']] },
];

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-grid">
      <div className="footer-brand">
        <Link className="publication-identity" href="/" aria-label="Think Sriram home"><BrandLockup /></Link>
        <p>{site.editorialPromise}</p>
      </div>
      {columns.map(column => <nav className="footer-col" key={column.title} aria-label={`Footer: ${column.title}`}>
        <h2>{column.title}</h2>
        <ul>{column.links.map(([label, href]) => <li key={href}>{/^https?:/.test(href) ? <a href={href} rel="noopener" data-venture={column.title === 'Ventures' ? label.replace(/\s*↗$/, '') : undefined}>{label}</a> : <Link href={href}>{label}</Link>}</li>)}</ul>
      </nav>)}
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} Think Sriram, a Sriram Advisory brand. Learn. Think. Grow. Views are the author’s own and do not represent an employer.</p>
      <p><a href={publication.subscribeUrl}>Subscribe</a> · <a href={publication.substackUrl}>Substack</a> · <a href={site.linkedin}>LinkedIn</a> · <Link href="/rss.xml">RSS</Link></p>
    </div>
  </div></footer>;
}
