// Apply the proposed fixes in the browser only (draft6 untouched) and measure. Verifier, 2026-12-17.
const { createRequire } = require('module');
const req = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = req('playwright');
const base = 'http://127.0.0.1:8791/shots/site-mock/draft6/';
const shots = __dirname + '/shots/';
require('fs').mkdirSync(shots, { recursive: true });

const fixes = {
  index: {
    css: `
@media (max-width: 1023.98px) {
  .home-net { row-gap: 24px; }
  .home-net > .home-net-body { display: contents; order: 0; }
  .home-net > .home-net-body > * { grid-column: 1 / -1; }
  .home-net .sec-head { order: -3; }
  .home-net .covmap-fig { order: -2; }
  .home-net .more-row { order: 1; margin-top: 0; }
  .home-recruit > :last-child { order: 0 !important; }
}
@media (min-width: 1024px) { .home-recruit > figure { grid-column: 7 / span 6; grid-row: 1; } .home-recruit > div { grid-column: 1 / span 6; grid-row: 1; } }
.page-home #reasons .points { grid-column: 5 / span 8; }
.page-home #reasons .split > .more-row { grid-column: 5 / span 8; margin-top: 0; }
@media (max-width: 1023.98px) { .page-home #reasons .points, .page-home #reasons .split > .more-row { grid-column: 1 / -1; } }
`,
    dom: () => {
      const mr = document.querySelector('#reasons .sec-head .more-row'); const ol = document.querySelector('#reasons .points'); ol.after(mr);
      const rec = document.querySelector('#recruit'), co = document.querySelector('#company');
      rec.before(co); co.classList.remove('band'); rec.classList.add('band');
    },
    sels: ['#reasons .points', '#reasons .more-row', '#network .sec-head', '#network .covmap-fig', '#network .area-dl', '#network .home-bases', '#network .more-row', '#recruit figure', '#recruit .sec-head', '#recruit .btn-row', '#company', '#recruit', '.home-company .link-card']
  },
  'company': {
    css: `.page-company #bases .co-map { max-width: 720px; margin: 0 auto 40px; } .page-company #bases .co-map-well { background: var(--paper); }`,
    dom: () => {
      const fig = document.querySelector('#access .co-map'); const cards = document.querySelector('#bases .base-cards'); cards.before(fig);
      const acc = document.querySelector('#access .container'); const head = acc.querySelector('.sec-head'); const sp = acc.querySelector('.split');
      const right = sp.firstElementChild; acc.classList.add('split', 'split-4-8'); sp.replaceWith(right);
    },
    sels: ['#bases', '#bases .co-map', '#bases .base-cards', '#access', '#access .sec-head', '#access table']
  },
  'privacy': { css: `@media (min-width:1024px){ .lg-sec .split-4-8>.sec-head{ position:sticky; top:calc(var(--hd-h-compact) + 32px); } }`, sels: ['#handling .sec-head'], scrollTo: 3200 },
  'recruit': {
    dom: () => { const rel = document.querySelector('#related'), ap = document.querySelector('#apply'); ap.before(rel); rel.classList.add('band'); ap.classList.remove('band'); },
    sels: ['#related', '#apply', '.rec-apply-panel', '#related .link-card']
  },
  'contact': {
    dom: () => { const t = document.querySelector('#tel'), f = document.querySelector('#form'); f.after(t); const idx = document.querySelector('.page-index ul, .page-index ol'); if (idx) { const lis = [...idx.children]; const a = lis.find(l => l.querySelector('a[href="#form"]')); if (a) idx.prepend(a); } },
    sels: ['#form h2', '#tel', '.page-index']
  },
  'sitemap': {
    css: `@media (min-width:1100px){ .page-sitemap main .section:not(.sm-home){padding-block:56px} .page-sitemap main .section>.split-4-8{display:block} .page-sitemap main .section>.split-4-8>.sec-head{margin-bottom:24px} .page-sitemap main .section>.split-4-8>.sec-head h2{font-size:28px} .page-sitemap .lg-sm-pages{grid-template-columns:repeat(3,minmax(0,1fr))} .page-sitemap .lg-sm-page.is-wide{grid-column:auto} .page-sitemap .sm-home .lg-sm-pages{grid-template-columns:1fr} .page-sitemap .sm-home .lg-sm-page.is-wide{grid-column:1/-1} } @media (max-width:767.98px){ .page-sitemap main .section:not(.sm-home){padding-block:40px} .page-sitemap .lg-sm-sub{grid-template-columns:repeat(2,minmax(0,1fr))} }`,
    sels: []
  },
};

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const res = {};
  for (const [vw, vh, m] of [[1440, 900, 0], [1024, 768, 0], [390, 844, 1]]) {
    for (const [pg, fx] of Object.entries(fixes)) {
      const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, isMobile: !!m, hasTouch: !!m, reducedMotion: 'reduce' });
      const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
      await p.goto(base + pg + '.html', { waitUntil: 'load' });
      if (fx.dom) await p.evaluate(fx.dom);
      if (fx.css) await p.addStyleTag({ content: fx.css });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 25)); } scrollTo(0, 0); });
      await p.waitForTimeout(250);
      const r = await p.evaluate((sels) => {
        const o = { docH: document.documentElement.scrollHeight, overflow: document.documentElement.scrollWidth > innerWidth };
        for (const s of sels) { const e = document.querySelector(s); if (!e) { o[s] = null; continue; } const b = e.getBoundingClientRect(); o[s] = [Math.round(b.x), Math.round(b.y + scrollY), Math.round(b.width), Math.round(b.height), getComputedStyle(e).backgroundColor]; }
        return o;
      }, fx.sels);
      if (fx.scrollTo) { await p.evaluate(y => scrollTo(0, y), fx.scrollTo); await p.waitForTimeout(200); r.stickyTop = await p.evaluate(() => Math.round(document.querySelector('#handling .sec-head').getBoundingClientRect().top)); }
      r.errs = errs;
      res[pg + ' ' + vw] = r;
      if ((pg === 'index' || pg === 'company') && vw !== 1024) await p.screenshot({ path: shots + `${pg}-${vw}.jpg`, fullPage: true, type: 'jpeg', quality: 55 });
      await ctx.close();
    }
  }
  await browser.close();
  require('fs').writeFileSync(__dirname + '/tryfix.json', JSON.stringify(res, null, 1));
  console.log(JSON.stringify(res, null, 0));
})();
