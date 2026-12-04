/*
  Restructuring Spec V1.0 checks, run against a running site:
    SITE_URL=http://localhost:3000 node scripts/verify-restructure.cjs
  Optional: PRE_SITEMAP=<file with one pre-migration path per line> checks that
  every URL that existed before the restructure still returns 200.
*/
const assert = require('node:assert/strict'), fs = require('node:fs');
const base = process.env.SITE_URL || 'http://localhost:3000';
const strip = html => html.replace(/<!--.*?-->/g, '');
async function page(route) { const r = await fetch(base + route); assert.equal(r.status, 200, route); return strip(await r.text()); }

(async () => {
  // Homepage: positioning, tagline and module order (§6).
  const home = await page('/');
  const order = ['Understand change. Think independently. Create lasting value.', 'id="founder-heading"', 'id="pillars-heading"', 'id="latest-heading"', 'id="research-heading"', 'id="learn-heading"', 'id="books-heading"', 'id="ventures-heading"', 'id="home-subscribe-heading"', 'class="site-footer"'];
  const positions = order.map(text => { const at = home.indexOf(text); assert(at >= 0, 'homepage is missing ' + text); return at; });
  assert(positions.every((at, i) => i === 0 || at > positions[i - 1]), 'homepage modules are out of order');
  for (const pillar of ['Education &amp; Human Development', 'Business &amp; Innovation', 'Artificial Intelligence']) assert(home.includes(pillar), pillar);
  assert(home.includes('href="/start-here"') && home.includes('Explore my work'), 'primary CTA');
  assert(home.includes('/ai-economics/research/the-economics-of-ai-verification'), 'featured research');
  assert(!home.includes('Better Careers'), 'old tagline still on homepage');
  assert((home.match(/Learn\. Think\. Grow\./g) || []).length >= 2, 'tagline in header and footer');

  // Navigation (§5): order of top-level items.
  const nav = home.match(/<nav[^>]*id="primary-nav"[\s\S]*?<\/nav>/)[0];
  const topLevel = nav.replace(/<ul[\s\S]*?<\/ul>/g, '');
  const top = [...topLevel.matchAll(/>([^<>]+)</g)].map(m => m[1].trim()).filter(text => /^[A-Z][a-z]+$/.test(text));
  const expected = ['Insights', 'Learn', 'Research', 'Books', 'Frameworks', 'Ventures', 'About', 'Subscribe'];
  assert.deepEqual(top, expected, 'primary navigation order: ' + top.join(' | '));
  assert(nav.includes('href="/start-here"'), 'Start Here linked from navigation');

  // New sections.
  for (const route of ['/research', '/frameworks', '/ventures', '/learn', '/books', '/about', '/start-here', '/writing?pillar=ai', '/writing?pillar=business-and-innovation', '/writing?pillar=education-and-human-development']) await page(route);
  const frameworks = await page('/frameworks');
  const slugs = [...new Set([...frameworks.matchAll(/href="\/frameworks\/([a-z0-9-]+)"/g)].map(m => m[1]))];
  assert(slugs.length >= 5, 'framework catalogue lists frameworks');
  for (const slug of slugs) {
    const detail = await page('/frameworks/' + slug);
    for (const heading of ['The problem it addresses', 'Definition', 'Principles', 'Method', 'Limitations', 'Evidence status', 'Usage terms']) assert(detail.includes(heading), slug + ' missing ' + heading);
    assert(/Conceptual framework|Applied methodology/.test(detail), slug + ' validation label');
    assert(!detail.includes('Empirically validated'), slug + ' must not claim validation');
  }
  const research = await page('/research');
  assert(research.includes('/frameworks/verification-capacity-framework'), 'research links its framework');
  const books = await page('/books');
  assert(books.includes('/frameworks/cognitive-reinvestment') && books.includes('/frameworks/claim-examination-framework'), 'books link frameworks');
  const ventures = await page('/ventures');
  for (const name of ['Think Sriram', 'Sriram Advisory', 'AInternals', 'Adoptrivo', 'Spanforge']) assert(ventures.includes(name), name);
  assert(!/SDK/i.test(ventures), 'Spanforge SDK positioning must not appear');
  const learn = await page('/learn');
  assert(learn.includes('/ai-economics/lessons/the-economics-of-scarcity') && learn.includes('/human-advantage'), 'learn progression');
  const insights = await page('/writing?pillar=ai');
  assert(insights.includes('aria-current="page"'), 'pillar filter state');

  // Redirects (§11).
  const r1 = await fetch(base + '/insights', { redirect: 'manual' });
  assert.equal(r1.status, 308); assert.equal(r1.headers.get('location'), '/writing');
  const r2 = await fetch(base + '/frameworks/career-growth-guide', { redirect: 'manual' });
  assert.equal(r2.status, 307, 'retired framework URLs still go to /careers'); assert.equal(r2.headers.get('location'), '/careers');

  // Sitemap, robots and RSS.
  const sitemap = await page('/sitemap.xml');
  for (const route of ['/research', '/frameworks', '/ventures', '/frameworks/verification-capacity-framework']) assert(sitemap.includes('https://thinksriram.com' + route + '<'), 'sitemap ' + route);
  assert((await page('/robots.txt')).includes('Allow: /'));
  assert((await page('/rss.xml')).includes('Learn. Think. Grow.'));

  // Internal links on the restructured pages must resolve.
  const pages = ['/', '/research', '/frameworks', '/ventures', '/learn', '/books', '/about', '/start-here', '/writing', ...slugs.map(s => '/frameworks/' + s)];
  const links = new Set();
  for (const route of pages) for (const m of (await page(route)).matchAll(/href="(\/[^"#?]*)/g)) if (!m[1].startsWith('/_next')) links.add(m[1]);
  const broken = [];
  for (const link of links) { const r = await fetch(base + link, { redirect: 'manual' }); if (r.status >= 400) broken.push(link + ' ' + r.status); }
  assert.deepEqual(broken, [], 'broken internal links');
  console.log(`PASS: homepage modules in order, navigation, ${slugs.length} frameworks, research, books, ventures, learn, pillar filters, redirects, sitemap, robots, RSS and ${links.size} internal links.`);

  // Pre-migration inventory (§11.8).
  if (process.env.PRE_SITEMAP) {
    const before = fs.readFileSync(process.env.PRE_SITEMAP, 'utf8').replace(/^﻿/, '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const failed = [];
    for (let i = 0; i < before.length; i += 8) await Promise.all(before.slice(i, i + 8).map(async route => {
      const r = await fetch(base + (route || '/'), { redirect: 'manual' }); if (r.status !== 200) failed.push(route + ' ' + r.status);
    }));
    assert.deepEqual(failed, [], 'pre-migration URLs no longer return 200');
    const after = [...sitemap.matchAll(/<loc>https:\/\/thinksriram\.com([^<]*)<\/loc>/g)].map(m => m[1]);
    const dropped = before.filter(route => !after.includes(route));
    assert.deepEqual(dropped, [], 'URLs dropped from the sitemap');
    console.log(`PASS: all ${before.length} pre-migration URLs still return 200 and remain in the sitemap; sitemap now lists ${after.length}.`);
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
