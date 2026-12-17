// Measures each built change in draft6 and draft7 so the report can quote before/after numbers.
// Usage: node built.mjs  (writes built.json)
import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const out = {};
const box = (pg, sels) => pg.evaluate(sels => Object.fromEntries(sels.map(s => { const e = document.querySelector(s); if (!e) return [s, null]; const r = e.getBoundingClientRect(); return [s, { x: Math.round(r.left), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height) }]; })), sels);
const jobs = [
  ['index', ['#reasons .points', '#reasons .more-row', '#network .sec-head', '#network .covmap-fig', '#network .area-dl', '#network .more-row', '#recruit figure', '#recruit .sec-head', '#recruit .btn-row', '#recruit .home-recruit-more', '#company .home-company-fig']],
  ['company', ['#bases .co-map', '#bases .base-cards', '#access table', '#access .co-maplink']],
  ['safety', ['#rollcall', '#maintenance', '#training']],
  ['contact', ['#form h2', '#tel h2']],
  ['recruit', ['#related', '#apply']],
  ['sitemap', ['#sm-business', '#sm-info']],
];
for (const v of ['draft6', 'draft7']) for (const w of [1440, 1024, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 }, isMobile: w < 800, hasTouch: w < 800, reducedMotion: 'reduce' });
  for (const [p, sels] of jobs) {
    const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:8791/shots/site-mock/${v}/${p}.html`, { waitUntil: 'networkidle' });
    (out[p] ??= {})[v + '@' + w] = await box(pg, sels); await pg.close();
  }
  // privacy: does the 個人情報の取扱い heading stay in view at scroll 3200?
  const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:8791/shots/site-mock/${v}/privacy.html`, { waitUntil: 'networkidle' });
  await pg.evaluate(() => window.scrollTo(0, 3200)); await pg.waitForTimeout(300);
  (out.privacy ??= {})[v + '@' + w] = await pg.evaluate(() => { const r = document.querySelector('#handling .sec-head').getBoundingClientRect(); return { headingTopInViewport: Math.round(r.top), height: document.documentElement.scrollHeight }; });
  await pg.close(); await ctx.close();
}
fs.writeFileSync(new URL('./built.json', import.meta.url), JSON.stringify(out, null, 1));
await b.close();
for (const [p, r] of Object.entries(out)) { console.log('##', p); for (const [k, v] of Object.entries(r)) console.log(' ', k, JSON.stringify(v)); }
