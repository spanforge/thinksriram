'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import config from '@/content/publication.json';
import { areas } from '@/lib/areas';
import { editorialPillars } from '@/lib/pillars';

type MenuLink = [label: string, href: string, note?: string];
/** A dropdown. `heading` labels the links as one group, e.g. Learn › AI. */
type NavItem = { label: string; href: string } | { label: string; id: string; links: MenuLink[]; heading?: [label: string, href: string]; also?: string[] };

/*
  Primary navigation (Restructuring Spec V1.0, §5): Insights | Learn | Research |
  Books | Frameworks | Ventures | About | Subscribe. The earlier area menus
  (Life & Career, AI, Innovation & Adoption) stay reachable through Insights.
*/
const navItems: NavItem[] = [
  { label: 'Insights', id: 'insights', also: ['/writing', '/topics', '/series', '/start-here', ...areas.flatMap(area => area.also), '/innovation-and-adoption'], links: [
    ['Start Here', '/start-here', 'A short sequence of representative reads'],
    ['All insights', '/writing', 'The complete archive, newest first'],
    ...editorialPillars.map(({ label, hub, description }): MenuLink => [label, hub.href, description]),
  ] },
  { label: 'Learn', id: 'learn', also: ['/learn', '/ai-economics/lessons', '/world'], links: [
    ['All learning', '/learn', 'Free courses and guides, no sign-up'],
    ['AI Economics lessons', '/ai-economics/lessons', 'The economics of AI, from the fundamentals'],
    ['AI Literacy for Beginners', '/learn/ai/literacy', 'A plain-language guide to using AI at work'],
    ['The Human Advantage Project', '/human-advantage', 'Critical thinking, judgment and better decisions'],
    ['Understand the World', '/world', 'Lessons and tools on economics, money and technology'],
  ] },
  { label: 'Research', href: '/research' },
  { label: 'Books', href: '/books' },
  { label: 'Frameworks', href: '/frameworks' },
  { label: 'Ventures', href: '/ventures' },
  { label: 'About', id: 'about', also: ['/editorial-notes', '/contact'], links: [
    ['About Sriram', '/about', 'The founder, philosophy and current work'],
    ['Editorial standards', '/editorial-notes', 'How the writing is researched and corrected'],
    ['Contact', '/contact', 'Questions, ideas and corrections'],
  ] },
];
const isExternal = (href: string) => /^https?:\/\//.test(href);

export function BrandLockup({ light = false }: { light?: boolean }) {
  return <>
    <span className="brand-mark" aria-hidden="true"><Image src={light ? '/images/brand-mark-light.png' : '/images/brand-mark.png'} alt="" width={80} height={80} sizes="40px" priority={!light} /></span>
    <span className="brand-wordmark"><strong>THINK SRIRAM</strong><small>Learn. Think. Grow.</small></span>
  </>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const current = usePathname();
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [current]);

  useEffect(() => {
    if (!openMenu) return;
    const dismiss = (event: PointerEvent) => {
      const menuEl = nav.current?.querySelector(`[data-menu="${openMenu}"]`);
      if (event.target instanceof Node && !menuEl?.contains(event.target)) setOpenMenu(null);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [openMenu]);

  const isActive = (href: string) => current === href || (href !== '/' && current.startsWith(href + '/'));
  function closeNavigation() {
    setOpen(false);
    setOpenMenu(null);
  }

  return <><a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" onKeyDown={event => {
      if (event.key !== 'Escape') return;
      if (openMenu) {
        nav.current?.querySelector<HTMLButtonElement>(`[data-menu="${openMenu}"] > button`)?.focus();
        setOpenMenu(null);
      } else if (open) {
        closeNavigation();
        menu.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Link className="identity publication-identity" href="/" aria-label="Think Sriram home"><BrandLockup /></Link>
        <button ref={menu} type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={() => open ? closeNavigation() : setOpen(true)}>Menu <span className="menu-toggle-icon" aria-hidden="true" /></button>
        <nav ref={nav} id="primary-nav" className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {navItems.map(item => {
            if ('href' in item) return <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} onClick={closeNavigation}>{item.label}</Link>;
            const expanded = openMenu === item.id;
            const active = [...item.links.map(([, href]) => href), ...(item.also ?? [])].some(isActive);
            return <div key={item.id} data-menu={item.id} className="nav-learn" onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(value => value === item.id ? null : value);
            }}>
              <button type="button" className="nav-learn-toggle" data-active={active} aria-expanded={expanded} aria-controls={`primary-${item.id}-links`} onClick={() => setOpenMenu(value => value === item.id ? null : item.id)}>{item.label} <span aria-hidden="true" /></button>
              <ul id={`primary-${item.id}-links`} className={item.heading ? 'nav-learn-links nav-grouped' : 'nav-learn-links'} hidden={!expanded}>
                {item.heading && <li className="nav-group-heading"><Link href={item.heading[1]} aria-current={current === item.heading[1] ? 'page' : undefined} onClick={closeNavigation}>{item.heading[0]}</Link></li>}
                {item.links.map(([label, href, note]) => <li key={href}>{isExternal(href)
                  ? <a href={href} rel="noopener" onClick={closeNavigation}>{label}{note && <small>{note}</small>}</a>
                  : <Link href={href} aria-current={isActive(href) ? 'page' : undefined} onClick={closeNavigation}>{label}{note && <small>{note}</small>}</Link>}</li>)}
              </ul>
            </div>;
          })}
          <a className="nav-subscribe" href={config.subscribeUrl} aria-label="Subscribe on Substack (opens Substack)">Subscribe <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  </>;
}
