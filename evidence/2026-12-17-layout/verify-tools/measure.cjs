// Re-measure the layout findings on draft6 with the real (fixed) header. Verifier, 2026-12-17.
// node evidence/2026-12-17-layout/verify-tools/measure.cjs [version]
const { createRequire } = require('module');
const req = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = req('playwright');
const V = process.argv[2] || 'draft6';
const base = `http://127.0.0.1:8791/shots/site-mock/${V}/`;
const out = {};
const R = (s) => `(()=>{const e=document.querySelector(${JSON.stringify(s)}); if(!e) return null; const r=e.getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height)};})()`;

async function page(browser, vw, vh, mobile) {
  const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1, isMobile: !!mobile, hasTouch: !!mobile, reducedMotion: 'reduce' });
  return ctx.newPage();
}
async function go(p, f) { await p.goto(base + f, { waitUntil: 'load' }); await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); } scrollTo(0, 0); }); await p.waitForTimeout(200); }
async function rects(p, sels) { const o = {}; for (const s of sels) o[s] = await p.evaluate(R(s)); return o; }

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const sizes = [[1440, 900, 0], [390, 844, 1]];
  for (const [vw, vh, m] of sizes) {
    const k = vw + 'x' + vh; const p = await page(browser, vw, vh, m);
    await go(p, 'index.html');
    out['index ' + k] = {
      docH: await p.evaluate(() => document.documentElement.scrollHeight),
      ...(await rects(p, ['#sanpou-journey', '#service', '#service h2', '#reasons', '#reasons .sec-head .more-row', '#reasons .points', '#network', '#network .covmap-fig', '#network .more-row', '#fleet', '#recruit', '#recruit figure', '#recruit .btn-row', '#recruit .home-recruit-more', '#company', '.home-company-fig', '.home-company .link-cards', '.home-news', '.cta-band', '.site-footer', '.site-header']))
    };
    out['index ' + k].secs = await p.evaluate(() => [...document.querySelectorAll('main > section')].map(s => [s.id || s.className, Math.round(s.getBoundingClientRect().y + scrollY), Math.round(s.offsetHeight), getComputedStyle(s).backgroundColor]));
    for (const f of ['contact.html', 'recruit.html', 'recruit-requirements.html', 'sitemap.html', 'privacy.html', 'sitepolicy.html', 'safety.html', 'fleet.html', 'company.html', 'business.html', 'reasons.html', 'network.html', 'receiving.html', 'terms.html', 'news-20260401.html']) {
      await go(p, f);
      out[f + ' ' + k] = await p.evaluate(() => {
        const r = e => { if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y + scrollY), Math.round(b.width), Math.round(b.height)]; };
        const docH = document.documentElement.scrollHeight;
        const secs = [...document.querySelectorAll('main > section')].map(s => [s.id || s.className.slice(0, 30), Math.round(s.getBoundingClientRect().y + scrollY), s.offsetHeight]);
        const h1 = r(document.querySelector('.page-head h1')); const ph = r(document.querySelector('.page-head'));
        const entry = [...document.querySelectorAll('main a[href*="recruit-entry"]')].map(a => Math.round(100 * (a.getBoundingClientRect().y + scrollY) / docH));
        const figs = [...document.querySelectorAll('main figure')].map(f => [f.className.slice(0, 30), ...r(f)]);
        const form = r(document.querySelector('#form h2')); const tel = r(document.querySelector('#tel'));
        const foot = r(document.querySelector('.site-footer')); const band = r(document.querySelector('.cta-band'));
        const heads = [...document.querySelectorAll('main .split-4-8 > .sec-head')].map(h => [h.closest('section')?.id, h.offsetHeight, h.parentElement.lastElementChild.offsetHeight]);
        return { docH, h1, ph, secs, entry, figs, form, tel, foot, band, heads };
      });
    }
    await p.context().close();
  }
  // hero at a few more sizes
  for (const [vw, vh, m] of [[1920, 1080, 0], [1366, 768, 0], [1024, 768, 0], [375, 667, 1]]) {
    const p = await page(browser, vw, vh, m); await go(p, 'index.html');
    out['hero ' + vw + 'x' + vh] = await p.evaluate(() => { const b = document.querySelector('#sanpou-journey').getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom), pct: Math.round(100 * b.bottom / innerHeight) }; });
    await p.context().close();
  }
  await browser.close();
  const fs = require('fs'); fs.writeFileSync(__dirname + '/measure-' + V + '.json', JSON.stringify(out, null, 1));
  console.log('ok');
})();
