// Before (draft5) / after (draft6) crops of what the builder-X CSS rows changed, plus the 404 page from its
// relative-path copy.   node detail-shots.mjs <outDir>
import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const SHOTS = [
  ['network', 320, '#shiki .nb-spec', 'design-01-shiki-table'],
  ['business', 1024, '.link-cards', 'design-02-link-cards'],
  ['company', 390, '#message', 'design-06-message-gap', 700],
  ['company', 320, '.co-history', 'design-07-history', 900],
  ['index', 1180, '.ft-main', 'design-08-footer'],
  ['privacy', 390, '.lg-measures', 'design-11-measures', 900],
];
for (const [page, w, sel, name, maxH] of SHOTS) for (const v of ['draft5', 'draft6']) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 800, hasTouch: w < 800, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto(`http://127.0.0.1:8791/shots/site-mock/${v}/${page}.html`, { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: '.site-header{position:static!important}.mobile-bar{display:none!important}' });
  const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  const bb = await el.boundingBox();
  const clip = { x: 0, y: bb.y + (await p.evaluate(() => scrollY)), width: w, height: Math.min(bb.height, maxH || 1400) };
  await p.screenshot({ path: `${out}/${name}-${v}-${w}.jpg`, type: 'jpeg', quality: 80, fullPage: true, clip });
  await ctx.close();
}
for (const [w, tag] of [[1440, 'desktop'], [390, 'phone']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 800, hasTouch: w < 800, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:8791/evidence/2026-12-17-triple-check/qa/404rel/404.html', { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: '.site-header{position:static!important}.mobile-bar{display:none!important}' });
  await p.screenshot({ path: `${out}/404-draft6-${tag}.jpg`, type: 'jpeg', quality: 72, fullPage: true });
  await ctx.close();
}
await b.close(); console.log('done');
