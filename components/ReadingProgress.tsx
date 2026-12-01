'use client';

import { useEffect, useRef } from 'react';

/** Thin gold bar showing how far through the article the reader is. */
export function ReadingProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const article = document.querySelector('.article-shell');
      if (!article || !bar.current) return;
      const rect = article.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      bar.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); cancelAnimationFrame(frame); };
  }, []);
  return <div className="reading-progress" aria-hidden="true"><span ref={bar} /></div>;
}

/** Desktop margin table of contents that highlights the section in view. */
export function ArticleToc({ headings }: { headings: { id: string; label: string }[] }) {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const targets = headings.map(h => document.getElementById(h.id)).filter((el): el is HTMLElement => !!el);
    if (!targets.length || !('IntersectionObserver' in window)) return;
    const setActive = (id: string) => list.current?.querySelectorAll('a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-80px 0px -65% 0px' });
    targets.forEach(t => observer.observe(t));
    return () => observer.disconnect();
  }, [headings]);
  return <aside className="article-toc" aria-labelledby="article-toc-heading">
    <h2 id="article-toc-heading">On this page</h2>
    <ul ref={list}>{headings.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.label}</a></li>)}</ul>
  </aside>;
}
