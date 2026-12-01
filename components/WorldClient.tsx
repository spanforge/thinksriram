'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { createContext, Suspense, useContext, useEffect, useState } from 'react';
import { paths, research } from '@/lib/world-data';
import { assessmentGuidance } from '@/lib/world-assessments';
import { tools } from '@/lib/world-tools';
import { Icon } from './Icon';

type Entry = { id: string; href: string; title: string; description: string; category: string; tags: string[] };
type Progress = { saved: string[]; completed: string[]; history: string[]; theme: 'light' | 'dark' };
const initial: Progress = { saved: [], completed: [], history: [], theme: 'light' };
const storageKey = 'understand-the-world-v1';
const validId = (id: unknown): id is string => typeof id === 'string' && /^(ECO|MON|BUS|TEC)-[0-9]{3,}$/.test(id);
function validate(value: unknown): Progress {
  if (!value || typeof value !== 'object') throw new Error('Invalid progress');
  const record = value as Record<string, unknown>;
  function ids(key: string) {
    const list = record[key];
    if (!Array.isArray(list) || list.length > 2000 || !list.every(validId)) throw new Error('Invalid lesson IDs');
    return [...new Set(list)];
  }
  if (record.theme !== 'light' && record.theme !== 'dark') throw new Error('Invalid theme');
  return { saved: ids('saved'), completed: ids('completed'), history: ids('history'), theme: record.theme };
}

const ProgressContext = createContext({ state: initial, ready: false, change: (_update: (state: Progress) => Progress) => {} });
const nav = [['Home', '/world'], ['Explore', '/world/economy'], ['Learn', '/world/learn'], ['Tools', '/world/tools'], ['Saved', '/world/saved']];
const topics = ['economy', 'money', 'business', 'technology'];

export function WorldFrame({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const [online, setOnline] = useState(true);
  const [worker, setWorker] = useState<ServiceWorker | null>(null);
  const current = usePathname();
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) setState(validate(JSON.parse(stored)));
    } catch {}
    setReady(true);
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    let disposed = false;
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/world/sw.js', { scope: '/world' }).then(registration => {
        const serviceWorker = registration.active || registration.installing || registration.waiting;
        if (!serviceWorker || disposed) return;
        const useWorker = () => {
          if (serviceWorker.state === 'activated' && !disposed) setWorker(serviceWorker);
        };
        serviceWorker.addEventListener('statechange', useWorker);
        useWorker();
      }).catch(() => {});
    }
    return () => { disposed = true; window.removeEventListener('online', update); window.removeEventListener('offline', update); };
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
  }, [ready, state]);
  useEffect(() => {
    if (online) worker?.postMessage({ type: 'CACHE_PAGE', path: current });
  }, [online, current, worker]);

  const active = (label: string, href: string) => label === 'Home' ? current === href : label === 'Explore' ? topics.includes(current.split('/')[2]) : current === href;
  return <ProgressContext.Provider value={{ state, ready, change: setState }}>
    <div className="world" data-theme={state.theme} onClickCapture={event => {
      if (online || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest('a');
      if (link?.origin === location.origin && link.pathname !== current && /^\/world(?:\/|$)/.test(link.pathname)) {
        event.preventDefault();
        location.assign(link.href);
      }
    }}>
      <div className="world-top"><div className="world-wrap world-top-inner">
        <Link href="/world" className="world-brand"><span aria-hidden="true"><Icon name="globe" size={18} /></span> Understand the World</Link>
        <nav className="world-desktop-nav" aria-label="Understand the World">
          {nav.filter(([label]) => label !== 'Home').map(([label, href]) => <Link key={href} href={href} aria-current={active(label, href) ? 'page' : undefined}>{label}</Link>)}
          <Link href="/world/data" aria-current={current === '/world/data' ? 'page' : undefined}>Data</Link>
        </nav>
        <button className="world-theme" type="button" aria-label={state.theme === 'light' ? 'Use dark theme' : 'Use light theme'} onClick={() => setState(old => ({ ...old, theme: old.theme === 'light' ? 'dark' : 'light' }))}><Icon name={state.theme === 'light' ? 'moon' : 'sun'} size={18} /></button>
      </div></div>
      {!online && <p className="world-offline" role="status">You’re offline. Previously opened pages may still be available. External data requires a connection.</p>}
      {children}
      <div className="world-foot"><div className="world-wrap"><Link href="/world/about">About this project</Link><Link href="/world/glossary">Glossary</Link><Link href="/world/library">Research Library</Link><Link href="/world/data">World in Data</Link></div></div>
      <nav className="world-mobile-nav" aria-label="Understand the World mobile">
        {nav.map(([label, href], index) => <Link key={href} href={href} aria-current={active(label, href) ? 'page' : undefined}><span aria-hidden="true"><Icon name={(['home', 'compass', 'book', 'sliders', 'bookmark'] as const)[index]} size={20} /></span>{label}</Link>)}
      </nav>
    </div>
  </ProgressContext.Provider>;
}

export function Search({ entries }: { entries: Entry[] }) {
  return <Suspense fallback={<form className="world-search"><label htmlFor="world-search-fallback">Search lessons</label><input id="world-search-fallback" disabled /></form>}><SearchPanel entries={entries} /></Suspense>;
}
const searchSubjects = [['economy', 'Economy'], ['money', 'Money'], ['business', 'Business'], ['technology', 'Technology']];
const searchPageSize = 12;

function SearchPanel({ entries }: { entries: Entry[] }) {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [subject, setSubject] = useState('');
  const [limit, setLimit] = useState(searchPageSize);
  const text = query.toLowerCase().trim();
  const tokens = text.split(/\s+/).filter(Boolean);
  const matches = entries.flatMap(item => {
    if (subject && item.category !== subject) return [];
    const title = item.title.toLowerCase();
    const haystack = [item.id, title, item.description, ...item.tags].join(' ').toLowerCase();
    if (!tokens.every(token => haystack.includes(token))) return [];
    const rank = text && title.includes(text) ? 2 : tokens.length && tokens.every(token => title.includes(token)) ? 1 : 0;
    return [{ ...item, rank }];
  }).sort((a, b) => b.rank - a.rank);
  const showResults = Boolean(text || subject);
  return <div className="world-search">
    <div className="world-search-tools">
      <label htmlFor="world-search">Search lessons</label>
      <label>Subject<select value={subject} onChange={event => { setSubject(event.target.value); setLimit(searchPageSize); }}>
        <option value="">All subjects</option>
        {searchSubjects.map(([key, title]) => <option key={key} value={key}>{title}</option>)}
      </select></label>
    </div>
    <div className="world-search-field"><span aria-hidden="true"><Icon name="search" size={20} /></span><input id="world-search" type="search" placeholder="Try inflation, cash flow or AI" value={query} onChange={event => { setQuery(event.target.value); setLimit(searchPageSize); }} autoComplete="off" /></div>
    {showResults && <div className="world-search-results">
      <p role="status">{matches.length ? `Showing ${Math.min(limit, matches.length)} of ${matches.length} matching lessons` : 'No lessons match this search.'}</p>
      {!!matches.length && <ul id="world-search-matches">{matches.slice(0, limit).map(item => <li key={item.id}><Link href={item.href}>{item.title}</Link></li>)}</ul>}
      {limit < matches.length && <button type="button" aria-controls="world-search-matches" onClick={() => {
        setLimit(limit + searchPageSize);
        requestAnimationFrame(() => document.querySelectorAll<HTMLAnchorElement>('#world-search-matches a')[limit]?.focus());
      }}>Show more</button>}
    </div>}
  </div>;
}

function toggle(values: string[], id: string) { return values.includes(id) ? values.filter(value => value !== id) : [...values, id]; }

export function LessonActions({ id, title }: { id: string; title: string }) {
  const { state, ready, change } = useContext(ProgressContext);
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (ready) change(old => ({ ...old, history: [id, ...old.history.filter(value => value !== id)].slice(0, 100) }));
  }, [ready, change, id]);
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); setMessage('Lesson link copied.'); }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setMessage('Copy the lesson address from your browser.');
    }
  }
  return <div className="world-actions">
    <button type="button" disabled={!ready} aria-pressed={state.saved.includes(id)} onClick={() => change(old => ({ ...old, saved: toggle(old.saved, id) }))}>{state.saved.includes(id) ? 'Bookmarked' : 'Bookmark'}</button>
    <button type="button" disabled={!ready} aria-pressed={state.completed.includes(id)} onClick={() => change(old => ({ ...old, completed: toggle(old.completed, id) }))}>{state.completed.includes(id) ? 'Completed' : 'Mark complete'}</button>
    <button type="button" onClick={share}>Share</button>
    <button type="button" onClick={() => window.print()}>Print</button>
    {message && <span role="status">{message}</span>}
  </div>;
}

export function ContinueLearning({ entries }: { entries: Entry[] }) {
  const { state } = useContext(ProgressContext);
  const next = state.history.map(id => entries.find(entry => entry.id === id)).find(item => item && !state.completed.includes(item.id));
  return <div className="world-continue"><div><strong>{next ? 'Continue reading' : 'Start learning'}</strong><p>{next?.title || 'Choose a guided path and track your progress on this device.'}</p></div><Link className="world-button" href={next?.href || '/world/learn'}>{next ? 'Resume lesson' : 'Browse learning paths'}</Link></div>;
}

export function Paths({ entries }: { entries: Entry[] }) {
  const { state } = useContext(ProgressContext);
  return <div className="world-paths">{paths.map(path => {
    const total = path.ids.filter(id => state.completed.includes(id)).length;
    const next = path.ids.map(id => entries.find(item => item.id === id)).find(item => item && !state.completed.includes(item.id));
    const guidance = assessmentGuidance[path.title];
    return <article className="world-card" key={path.title}><h2>{path.title}</h2><p>{path.objective}</p>
      <label className="world-progress">{total} of {path.ids.length} complete<progress value={total} max={path.ids.length} /></label>
      {next && <p><strong>Next lesson</strong><br /><Link href={next.href}>{next.title}</Link></p>}
      <ol>{path.ids.map(id => {
        const entry = entries.find(item => item.id === id);
        return entry && <li key={id}><Link href={entry.href}>{entry.title}</Link>{state.completed.includes(id) && <span> · Complete</span>}</li>;
      })}</ol>
      <details><summary>Practical assessment</summary><p>{path.assessment}</p>
        <label>Your response <span>(optional)</span><textarea className="world-response" rows={4} maxLength={2000} /></label>
        {guidance && <details><summary>Sample answer and common mistake</summary><p>{guidance.sample}</p><p><strong>Common mistake</strong> {guidance.mistake}</p></details>}
      </details></article>;
  })}</div>;
}

export function Saved({ entries }: { entries: Entry[] }) {
  const { state, ready, change } = useContext(ProgressContext);
  const [message, setMessage] = useState('');
  const [resetting, setResetting] = useState(false);
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, ...state }, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url; link.download = 'understand-the-world-progress.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function upload(file?: File) {
    if (!file) return;
    try {
      if (file.size > 100000) throw new Error('File too large');
      const data = JSON.parse(await file.text());
      if (data?.version !== 1) throw new Error('Unsupported version');
      const imported = validate(data);
      change(old => ({ ...old, saved: [...new Set([...old.saved, ...imported.saved])], completed: [...new Set([...old.completed, ...imported.completed])], history: [...new Set([...imported.history, ...old.history])].slice(0, 100), theme: imported.theme }));
      setMessage('Progress imported.');
    } catch { setMessage('Could not import this file. Choose a valid Understand the World progress export.'); }
  }
  return <><div className="world-paths">{[['Bookmarks', state.saved], ['Reading history', state.history], ['Completed lessons', state.completed]].map(([label, ids]) => {
    const items = (ids as string[]).map(id => entries.find(item => item.id === id)).filter((item): item is Entry => !!item);
    return <section className="world-card" key={label as string}><h2>{label}</h2>{items.length ? <ul>{items.map(item => <li key={item.id}><Link href={item.href}>{item.title}</Link></li>)}</ul> : <p>{ready ? 'No lessons here yet.' : 'Loading progress…'}</p>}</section>;
  })}</div><section className="world-card world-storage"><h2>Manage progress</h2><p>Progress stays in this browser. Export a copy before clearing browser storage. Import combines progress from this device and your file.</p>
    <div className="world-actions"><button type="button" disabled={!ready} onClick={download}>Export JSON</button><label className="world-file">Import JSON <input type="file" accept=".json,application/json" disabled={!ready} onChange={event => { void upload(event.target.files?.[0]); event.target.value = ''; }} /></label>
    <button type="button" disabled={!ready} onClick={() => setResetting(true)}>Reset learning progress</button></div>
    {resetting && <div className="world-actions"><p>Clear bookmarks, reading history and completed lessons on this device?</p><button type="button" onClick={() => { change(old => ({ ...initial, theme: old.theme })); setResetting(false); setMessage('Learning progress cleared.'); }}>Clear progress</button><button type="button" onClick={() => setResetting(false)}>Cancel</button></div>}
    <p role="status">{message}</p></section></>;
}

export function Library() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const options = [['type', 'Source type'], ['subject', 'Subject'], ['geography', 'Geography'], ['difficulty', 'Difficulty'], ['access', 'Access']] as const;
  const results = research.filter(item => Object.values(item).join(' ').toLowerCase().includes(query.toLowerCase().trim()) && options.every(([key]) => !filters[key] || filters[key] === item[key]));
  return <><div className="world-filters"><label>Search sources<input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder="Search by name or topic" /></label>
    {options.map(([key, label]) => <label key={key}>{label}<select value={filters[key] || ''} onChange={event => setFilters(previous => ({ ...previous, [key]: event.target.value }))}><option value="">All</option>{[...new Set(research.map(item => item[key]))].sort().map(value => <option key={value}>{value}</option>)}</select></label>)}</div>
    <p role="status">{results.length} {results.length === 1 ? 'source' : 'sources'}</p>
    <ul className="world-source-list">{results.map(item => <li key={item.domain}><a href={item.url}>{item.domain}</a><span>{item.type} · {item.subject} · {item.geography} · {item.difficulty} · {item.access}{item.provisional && ' · Provisional'}</span></li>)}</ul></>;
}

export function Simulator({ id }: { id: string }) {
  const tool = tools[id];
  const defaults = () => tool.inputs.map(input => String(input.defaultValue));
  const [values, setValues] = useState(defaults);
  const parsed = values.map(Number);
  const valid = tool.inputs.every(({ min, max, step }, index) => values[index].trim() && Number.isFinite(parsed[index]) && parsed[index] >= min && parsed[index] <= max && Math.abs((parsed[index] - min) / step - Math.round((parsed[index] - min) / step)) < 0.00001);
  const result = valid ? tool.calculate(parsed) : [];
  const format = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
  return <section id={id.toLowerCase()} className="world-card world-simulator">
    <h2>{tool.name}</h2><p>{tool.assumptions}</p>
    <div className="world-fields">{tool.inputs.map((input, index) => <label key={input.label}>{input.label}<input type="number" min={input.min} max={input.max} step={input.step} value={values[index]} onChange={event => setValues(old => old.map((value, position) => position === index ? event.target.value : value))} /><small>{format.format(input.min)} to {format.format(input.max)}</small></label>)}</div>
    <div className="world-results" aria-live="polite">{valid ? result.map(item => <div key={item.label}><span>{item.label}</span><strong>{item.value === null ? 'Undefined for these inputs' : item.unit === 'INR' ? '₹' + format.format(item.value) : format.format(item.value) + (item.unit === '%' ? '%' : ' ' + item.unit)}</strong></div>) : <p>Enter values within the displayed ranges using the allowed increments.</p>}</div>
    {valid && ['SIM-001', 'SIM-002', 'SIM-004'].includes(id) && <GrowthChart id={id} values={parsed} />}
    <div className="world-actions"><button type="button" onClick={() => setValues(defaults())}>Reset inputs</button></div>
    <details><summary>Formula and experiment</summary><p>{tool.formula}</p><p>{tool.question}</p></details>
  </section>;
}

function GrowthChart({ id, values }: { id: string; values: number[] }) {
  const years = values.at(-1)!;
  const metric = id === 'SIM-004' ? 1 : 0;
  const data = Array.from({ length: years + 1 }, (_, year) => tools[id].calculate([...values.slice(0, -1), year])[metric].value || 0);
  const maximum = Math.max(1, ...data);
  const format = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
  return <figure className="world-chart"><div className="world-bars" aria-hidden="true">{data.map((value, index) => <span key={index} style={{ height: (value / maximum * 100) + '%' }} />)}</div><figcaption>Year 0 ₹{format.format(data[0])} · Year {years} ₹{format.format(data[years])}. Each bar shows one year on the same scale.</figcaption></figure>;
}
