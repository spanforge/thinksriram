import Link from 'next/link';
import { site } from '@/lib/site';
import { publication } from '@/lib/publication';
import { BrandLockup } from '@/components/layout/SiteHeader';

const columns: { title: string; links: [string, string, boolean?][] }[] = [
  { title: 'Read', links: [['Start Here', '/start-here'], ['Writing', '/writing'], ['Topics', '/topics'], ['Series', '/series'], ['Books', '/books']] },
  { title: 'Projects', links: [['Human Advantage', '/human-advantage'], ['Understand the World', '/world'], ['AI Economics', '/ai-economics'],['Career Intelligence (coming soon)', '/careers']] },
  { title: 'About', links: [['About Sriram', '/about'], ['Editorial notes', '/editorial-notes'], ['Contact', '/contact'], ['Privacy', '/privacy']] },
];

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-grid">
      <div className="footer-brand">
        <Link className="publication-identity" href="/" aria-label="Think Sriram home"><BrandLockup light /></Link>
        <p>Independent perspectives for understanding change and making better decisions.</p>
      </div>
      {columns.map(column => <nav className="footer-col" key={column.title} aria-label={`Footer: ${column.title}`}>
        <h2>{column.title}</h2>
        <ul>{column.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
      </nav>)}
    </div>
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} Think Sriram. Views are the author’s own and do not represent an employer.</p>
      <p><a href={publication.substackUrl}>Substack</a> · <a href={site.linkedin}>LinkedIn</a> · <Link href="/rss.xml">RSS</Link></p>
    </div>
  </div></footer>;
}
