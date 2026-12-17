import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const SHOT = 'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/evidence/2026-12-17-layout/after-proposals';
const fs = await import('fs'); fs.mkdirSync(SHOT, { recursive: true });
const cases = {
  sitemap: { css: `@media (min-width:1100px){.page-sitemap main .section:not(.sm-home){padding-block:56px}.page-sitemap main .section>.split-4-8{display:block}.page-sitemap main .section>.split-4-8>.sec-head{margin-bottom:24px}.page-sitemap main .section>.split-4-8>.sec-head h2{font-size:28px}.page-sitemap .lg-sm-pages{grid-template-columns:repeat(3,minmax(0,1fr))}.page-sitemap .lg-sm-page.is-wide{grid-column:auto}.page-sitemap .sm-home .lg-sm-pages{grid-template-columns:1fr}.page-sitemap .sm-home .lg-sm-page.is-wide{grid-column:1/-1}}
  @media (max-width:767.98px){.page-sitemap main .section:not(.sm-home){padding-block:40px}.page-sitemap .lg-sm-sub{grid-template-columns:repeat(2,minmax(0,1fr))}}`, js: null },
  contact: { css: '', js: `(()=>{const t=document.querySelector('.ct-tel-sec'),f=document.querySelector('.ct-form-sec');f.after(t);f.classList.remove('band');t.classList.add('band');})()` },
  privacy: { css: `@media (min-width:1024px){.lg-sec .split-4-8>.sec-head{position:sticky;top:calc(var(--hd-h-compact) + 32px)}}`, js: null },
  recruit: { css: '', js: `(()=>{const a=document.querySelector('#apply'),r=document.querySelector('#related');a.before(r);r.classList.add('band');a.classList.remove('band');})()` },
  sitepolicy: { css: `.page-sitepolicy main .section.band{background:none}.page-sitepolicy main .section+.section{padding-top:0}@media (max-width:767.98px){.page-sitepolicy main .section+.section{padding-top:0}}`, js: null },
};
for (const [pg, c] of Object.entries(cases)) {
  for (const [w, h, m] of [[1440, 900, false], [390, 844, true]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m, reducedMotion: 'reduce' });
    const p = await ctx.newPage(); await p.goto(`http://127.0.0.1:8791/shots/site-mock/draft6/${pg}.html`, { waitUntil: 'networkidle' });
    const before = await p.evaluate(() => ({ docH: document.documentElement.scrollHeight, formY: (document.querySelector('#form-area')||{getBoundingClientRect:()=>({top:NaN})}).getBoundingClientRect().top + scrollY }));
    if (c.css) await p.addStyleTag({ content: c.css });
    if (c.js) await p.evaluate(c.js);
    await p.waitForTimeout(200);
    const after = await p.evaluate(() => ({ docH: document.documentElement.scrollHeight, formY: (document.querySelector('#form-area')||{getBoundingClientRect:()=>({top:NaN})}).getBoundingClientRect().top + scrollY, overflow: document.documentElement.scrollWidth > innerWidth }));
    console.log(pg, w, 'before', JSON.stringify(before), 'after', JSON.stringify(after));
    if (pg === 'privacy' && w === 1440) { await p.evaluate(() => window.scrollTo(0, 3200)); await p.waitForTimeout(200); await p.addStyleTag({content:'.site-header{position:fixed}'}); await p.screenshot({ path: `${SHOT}/privacy-sticky-1440-at3200.jpg`, type: 'jpeg', quality: 60 }); }
    else if (pg !== 'privacy') { await p.addStyleTag({ content: '.site-header{position:static!important}.mobile-bar{display:none!important}' }); await p.screenshot({ path: `${SHOT}/${pg}-proposal-${w}.jpg`, fullPage: true, type: 'jpeg', quality: 60 }); }
    await ctx.close();
  }
}
await b.close();
