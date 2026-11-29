'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import config from '@/content/publication.json';

const links = [['Home', '/'], ['Start Here', '/start-here']];
const learnLinks = [['Writing', '/writing'], ['Topics', '/topics'], ['Books', '/books']];
const projectLinks = [['Human Advantage', '/human-advantage'], ['Understand the World', '/world'], ['About', '/about']];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const current = usePathname();
  const menu = useRef<HTMLButtonElement>(null);
  const learnMenu = useRef<HTMLDivElement>(null);
  const learnButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    setLearnOpen(false);
  }, [current]);

  useEffect(() => {
    if (!learnOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !learnMenu.current?.contains(event.target)) setLearnOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [learnOpen]);

  const isActive = (href: string) => current === href || (href !== '/' && current.startsWith(href + '/'));
  function closeNavigation() {
    setOpen(false);
    setLearnOpen(false);
  }
  const renderLink = ([label, href]: string[]) => <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} onClick={closeNavigation}>{label}</Link>;

  return <><a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" onKeyDown={event => {
      if (event.key !== 'Escape') return;
      if (learnOpen) {
        setLearnOpen(false);
        learnButton.current?.focus();
      } else if (open) {
        closeNavigation();
        menu.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Link className="identity publication-identity" href="/" aria-label="Think Sriram home"><span className="brand-mark" aria-hidden="true"><Image src="/images/think-sriram-better-futures.png" alt="" width={128} height={128} sizes="128px" priority /></span><span>THINK SRIRAM</span></Link>
        <button ref={menu} type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={() => open ? closeNavigation() : setOpen(true)}>Menu <span aria-hidden="true">{open ? '−' : '+'}</span></button>
        <nav id="primary-nav" className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {links.map(renderLink)}
          <div ref={learnMenu} className="nav-learn" onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setLearnOpen(false);
          }}>
            <button ref={learnButton} type="button" className="nav-learn-toggle" data-active={learnLinks.some(([, href]) => isActive(href))} aria-expanded={learnOpen} aria-controls="primary-learn-links" onClick={() => setLearnOpen(value => !value)}>Learn <span aria-hidden="true" /></button>
            <ul id="primary-learn-links" className="nav-learn-links" hidden={!learnOpen}>
              {learnLinks.map(link => <li key={link[1]}>{renderLink(link)}</li>)}
            </ul>
          </div>
          {projectLinks.map(renderLink)}
          <a className="nav-subscribe" href={config.subscribeUrl}>Subscribe <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  </>;
}
