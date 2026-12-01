'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import config from '@/content/publication.json';

type MenuLink = [label: string, href: string, note?: string];
type NavItem = { label: string; href: string } | { label: string; id: string; links: MenuLink[]; also?: string[] };

const navItems: NavItem[] = [
  { label: 'Start Here', href: '/start-here' },
  { label: 'Writing', id: 'writing', also: ['/series'], links: [
    ['All writing', '/writing', 'Essays and analysis, newest first'],
    ['Browse by topic', '/topics', 'Careers, AI, learning and better decisions'],
    ['Series', '/series', 'Multi-part reading, in order'],
  ] },
  { label: 'Books', href: '/books' },
  { label: 'Projects', id: 'projects', links: [
    ['Human Advantage', '/human-advantage', 'A project on the capabilities AI can’t replace'],
    ['Understand the World', '/world', 'Lessons and tools on economics, money and technology'],
    ['AI Economics', '/ai-economics', 'The costs, investments and markets behind AI'],
    ['Career Intelligence', '/careers', 'Coming soon — new career resources in development'],
  ] },
  { label: 'About', href: '/about' },
];

export function BrandLockup({ light = false }: { light?: boolean }) {
  return <>
    <span className="brand-mark" aria-hidden="true"><Image src={light ? '/images/brand-mark-light.png' : '/images/brand-mark.png'} alt="" width={80} height={80} sizes="40px" priority={!light} /></span>
    <span className="brand-wordmark"><strong>THINK SRIRAM</strong><small>Better Careers, Brighter Futures</small></span>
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
              <ul id={`primary-${item.id}-links`} className="nav-learn-links" hidden={!expanded}>
                {item.links.map(([label, href, note]) => <li key={href}><Link href={href} aria-current={isActive(href) ? 'page' : undefined} onClick={closeNavigation}>{label}{note && <small>{note}</small>}</Link></li>)}
              </ul>
            </div>;
          })}
          <a className="nav-subscribe" href={config.subscribeUrl}>Subscribe</a>
        </nav>
      </div>
    </header>
  </>;
}
