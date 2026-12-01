// Validates AI Economics content against spec V1.0 §12–§16: schema, duplicate IDs/slugs,
// publication gates, register reconciliation and exclusion of recovery notes.
// Usage: node scripts/verify-ai-economics.cjs
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', 'content', 'ai-economics');
const pillars = new Set(Array.from({ length: 12 }, (_, i) => `AE${String(i + 1).padStart(2, '0')}`));
const lifecycle = ['planned', 'recovered', 'draft', 'editorial-review', 'source-verification', 'approved', 'published', 'archived'];
const folders = { research: 'research', insights: 'insight' };
const errors = [];
const fail = message => errors.push(message);

function scalar(raw) {
  const v = raw.trim();
  if (v === '' || v === 'null' || v === '~') return null;
  if (v === 'true' || v === 'false') return v === 'true';
  if (v.startsWith('[') && v.endsWith(']')) { const inner = v.slice(1, -1).trim(); return inner ? inner.split(',').map(scalar) : []; }
  if (/^'.*'$|^".*"$/.test(v)) return v.slice(1, -1);
  if (/^-?\d+(?:\.\d+)?$/.test(v)) return Number(v);
  return v;
}
function frontmatter(source, file) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) { fail(`${file}: missing frontmatter`); return null; }
  const data = {}; let parent = null;
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const m = line.match(/^(\s*)([A-Za-z][\w-]*):\s*(.*)$/);
    if (!m) { fail(`${file}: unreadable line "${line}"`); continue; }
    if (!m[1]) { if (m[3].trim() === '') data[m[2]] = parent = {}; else { data[m[2]] = scalar(m[3]); parent = null; } }
    else if (parent) parent[m[2]] = scalar(m[3]);
  }
  return { data, body: source.slice(match[0].length) };
}

// 1. Recovery notes and internal-only material must not live in the content tree.
for (const banned of ['recovery', 'governance']) if (fs.existsSync(path.join(root, banned))) fail(`content/ai-economics/${banned}/ must not be in the site content tree`);

// 2. Manuscripts: schema, duplicates, gates.
const manuscripts = [];
for (const [dir, type] of Object.entries(folders)) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) continue;
  for (const file of fs.readdirSync(full).filter(f => f.endsWith('.md'))) {
    const rel = `${dir}/${file}`;
    const source = fs.readFileSync(path.join(full, file), 'utf8');
    if (/do not publish|recovery notes?\b/i.test(source)) fail(`${rel}: contains recovery-note language`);
    const parsed = frontmatter(source, rel);
    if (!parsed) continue;
    const d = parsed.data, e = d.editorial || {}, p = d.provenance || {};
    if (!/^AE[A-Z]\d{3}$/.test(d.id || '')) fail(`${rel}: bad id`);
    if (d.slug + '.md' !== file) fail(`${rel}: slug must match filename`);
    if (d.contentType !== type) fail(`${rel}: contentType must be ${type}`);
    if (d.vertical !== 'ai-economics') fail(`${rel}: vertical must be ai-economics`);
    if (typeof d.version !== 'string') fail(`${rel}: version must be a quoted string`);
    if (!pillars.has(d.primaryPillar)) fail(`${rel}: unknown primaryPillar ${d.primaryPillar}`);
    for (const id of d.secondaryPillars || []) if (!pillars.has(id) || id === d.primaryPillar) fail(`${rel}: bad secondary pillar ${id}`);
    if (!lifecycle.includes(e.status)) fail(`${rel}: unknown status ${e.status}`);
    if (e.status === 'published') {
      const gates = [[e.sourceVerified === true, 'source verification'], [e.originalityVerified === true, 'originality verification'],
        [typeof e.aiSlopScore === 'number' && e.aiSlopScore >= 112, 'editorial score >= 112'], [!!d.publishedAt, 'publishedAt'], [!!p.migratedAt, 'provenance.migratedAt']];
      for (const [ok, gate] of gates) if (!ok) fail(`${rel}: marked published but fails gate: ${gate}`);
    }
    for (const r of d.externalResources || []) if (!/^https:\/\//.test(r?.url || '')) fail(`${rel}: external resource must use https`);
    for (const url of parsed.body.match(/https?:\/\/[^\s)>\]]+/g) || []) if (!url.startsWith('https://')) fail(`${rel}: insecure link ${url}`);
    manuscripts.push({ ...d, rel });
  }
}
for (const key of ['id', 'slug']) {
  const seen = new Set();
  for (const m of manuscripts) { if (seen.has(m[key])) fail(`duplicate ${key}: ${m[key]}`); seen.add(m[key]); }
}

// 3. Register reconciles with manuscripts.
const register = JSON.parse(fs.readFileSync(path.join(root, 'register.json'), 'utf8'));
const ids = new Set();
for (const r of register.entries) {
  if (ids.has(r.id)) fail(`register: duplicate id ${r.id}`);
  ids.add(r.id);
  if (!lifecycle.includes(r.publicationStatus)) fail(`register ${r.id}: unknown publicationStatus`);
  if (r.primaryPillar && !pillars.has(r.primaryPillar)) fail(`register ${r.id}: unknown pillar`);
  const m = manuscripts.find(x => x.id === r.id);
  if (['approved', 'published'].includes(r.publicationStatus) && !m) fail(`register ${r.id}: ${r.publicationStatus} without a manuscript`);
  // Only complete manuscripts may publish: recovered archive originals or new original writing, never plans, summaries or reconstructions.
  if (!['recovered-original', 'original'].includes(r.assetKind) &&['approved', 'published'].includes(r.publicationStatus)) fail(`register ${r.id}: ${r.assetKind} cannot be approved as an original`);
  if (m) {
    if (m.editorial.status !== r.publicationStatus) fail(`register ${r.id}: status ${r.publicationStatus} ≠ manuscript ${m.editorial.status}`);
    if (m.version !== r.latestVersion) fail(`register ${r.id}: version ${r.latestVersion} ≠ manuscript ${m.version}`);
    if ((m.editorial.aiSlopScore ?? null) !== r.editorialScore) fail(`register ${r.id}: score mismatch`);
    if (m.title !== r.title) fail(`register ${r.id}: title mismatch`);
  }
}
for (const m of manuscripts) if (!ids.has(m.id)) fail(`${m.rel}: not in register.json`);

const live = manuscripts.filter(m => m.editorial.status === 'published');
if (errors.length) { console.error('AI Economics verification failed:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`AI Economics OK: ${manuscripts.length} manuscript(s), ${register.entries.length} register entries, ${live.length} published.`);
