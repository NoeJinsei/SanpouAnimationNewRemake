// Browser QA on all 21 pages at 320 / 390 / 768 / 1024 / 1440: horizontal overflow, console errors and
// warnings, failed requests, in-page #anchors, page height, and the y of every main section (for the report).
// Usage: node browser.mjs <version> <out.json>
import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const V = process.argv[2] || 'draft7';
const ALL = ['index', 'business', 'reasons', 'fleet', 'network', 'receiving', 'safety', 'company', 'terms', 'recruit', 'recruit-requirements', 'recruit-entry', 'news', 'news-20260620', 'news-20260515', 'news-20260401', 'contact', 'privacy', 'sitepolicy', 'sitemap', '404'];
const pages = process.argv[4] ? process.argv[4].split(',') : ALL;
const url = p => p === '404' ? (V === 'draft7' ? 'http://127.0.0.1:8791/evidence/2026-12-17-layout/qa/404rel/404.html' : 'http://127.0.0.1:8791/evidence/2026-12-17-triple-check/qa/404rel/404.html') : `http://127.0.0.1:8791/shots/site-mock/${V}/${p}.html`;
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const out = {};
for (const p of pages) {
  const r = out[p] = { overflow: {}, console: [], failed: [], height: {}, sections: {}, anchors: [] };
  for (const w of [320, 390, 768, 1024, 1440]) {
    const ctx = await b.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 }, isMobile: w < 800, hasTouch: w < 800, reducedMotion: 'reduce' });
    const pg = await ctx.newPage();
    pg.on('pageerror', e => r.console.push(w + ' pageerror ' + e));
    pg.on('console', m => { if (['error', 'warning'].includes(m.type())) r.console.push(w + ' ' + m.type() + ' ' + m.text()); });
    pg.on('requestfailed', q => r.failed.push(w + ' ' + q.url()));
    pg.on('response', s => { if (s.status() >= 400) r.failed.push(w + ' ' + s.status() + ' ' + s.url()); });
    await pg.goto(url(p), { waitUntil: 'networkidle' }); await pg.waitForTimeout(300);
    const o = await pg.evaluate(() => {
      const de = document.documentElement; const vw = de.clientWidth;
      const wide = [...document.querySelectorAll('body *')].filter(e => { const rc = e.getBoundingClientRect(); return rc.width && (rc.right > vw + 1 || rc.left < -1) && getComputedStyle(e).position !== 'fixed' && !e.closest('.sr-only, .sjx-stage, dialog'); }).slice(0, 5).map(e => e.tagName + '.' + e.className + ' r=' + Math.round(e.getBoundingClientRect().right));
      const secs = [...document.querySelectorAll('main > section, main > div > section, main section[id]')].filter(s => s.id).map(s => [s.id, Math.round(s.getBoundingClientRect().top + scrollY), Math.round(s.getBoundingClientRect().height)]);
      const anchors = [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.getElementById(h.slice(1)));
      return { sw: de.scrollWidth, cw: vw, wide, h: de.scrollHeight, secs, anchors };
    });
    r.overflow[w] = o.sw - o.cw; if (o.wide.length) r.overflow[w + '_els'] = o.wide;
    r.height[w] = o.h; r.sections[w] = o.secs; r.anchors.push(...o.anchors.map(a => w + ' ' + a));
    await ctx.close();
  }
}
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
await b.close();
let bad = 0;
for (const [p, r] of Object.entries(out)) {
  const ov = [320, 390, 768, 1024, 1440].filter(w => r.overflow[w] > 0);
  if (ov.length || r.console.length || r.failed.length || r.anchors.length) { bad++; console.log(p, 'overflow at', ov, 'console', r.console.slice(0, 3), 'failed', r.failed.slice(0, 3), 'anchors', r.anchors.slice(0, 3)); }
}
console.log('pages with a problem:', bad, 'of', pages.length);
