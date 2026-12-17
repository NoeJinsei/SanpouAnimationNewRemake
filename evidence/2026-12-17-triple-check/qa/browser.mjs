import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const V = process.argv[2] || 'draft6';
const pages = ['index','business','reasons','fleet','network','receiving','safety','company','terms','recruit','recruit-requirements','recruit-entry','news','news-20260620','news-20260515','news-20260401','contact','privacy','sitepolicy','sitemap','404'];
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const out = {};
const url = (p) => p === '404' ? `http://127.0.0.1:8791/evidence/2026-12-17-triple-check/qa/404rel/404.html` : `http://127.0.0.1:8791/shots/site-mock/${V}/${p}.html`;
for (const p of pages) {
  const r = out[p] = { overflow: {}, console: [], failed: [] };
  for (const w of [320, 390, 768, 1024, 1440]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 800, hasTouch: w < 800 });
    const pg = await ctx.newPage();
    pg.on('pageerror', e => r.console.push(w + ' pageerror ' + e)); pg.on('console', m => { if (['error', 'warning'].includes(m.type())) r.console.push(w + ' ' + m.type() + ' ' + m.text()); });
    pg.on('requestfailed', q => r.failed.push(q.url())); pg.on('response', s => { if (s.status() >= 400) r.failed.push(s.status() + ' ' + s.url()); });
    await pg.goto(url(p), { waitUntil: 'networkidle' }); await pg.waitForTimeout(400);
    const o = await pg.evaluate(() => {
      const de = document.documentElement; const vw = de.clientWidth;
      const wide = [...document.querySelectorAll('body *')].filter(e => { const rc = e.getBoundingClientRect(); return rc.width && (rc.right > vw + 1 || rc.left < -1) && getComputedStyle(e).position !== 'fixed' && !e.closest('.sr-only'); }).slice(0, 5).map(e => e.tagName + '.' + e.className + ' r=' + Math.round(e.getBoundingClientRect().right) + ' ' + (e.textContent || '').trim().slice(0, 30));
      return { sw: de.scrollWidth, cw: vw, bsw: document.body.scrollWidth, wide };
    });
    r.overflow[w] = o;
    if (w === 1440) {
      r.dom = await pg.evaluate(() => {
        const q = s => [...document.querySelectorAll(s)];
        const vis = e => e.getClientRects().length > 0;
        const bc = q('.breadcrumb li').map(l => l.textContent.trim());
        const bch = q('.breadcrumb a').map(a => a.getAttribute('href'));
        const ld = q('script[type="application/ld+json"]').map(s => { try { return JSON.parse(s.textContent); } catch (e) { return 'ERR'; } });
        const lang = document.documentElement.lang;
        const imgs = q('img').map(i => ({ src: i.getAttribute('src'), alt: i.getAttribute('alt'), nat: i.naturalWidth, role: i.getAttribute('role'), hid: i.getAttribute('aria-hidden') }));
        const brokenImg = imgs.filter(i => i.nat === 0 && !/\.svg/.test(i.src));
        const meta = n => (document.querySelector(`meta[name="${n}"],meta[property="${n}"]`) || {}).content;
        const h1 = q('h1').map(h => h.textContent.trim());
        const skip = document.querySelector('a.skip-link, .skip-link, a[href="#main"]');
        const main = q('main').length; const mainId = (document.querySelector('main') || {}).id;
        const anchors = q('a[href^="#"]').map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.getElementById(h.slice(1)) && !document.getElementsByName(h.slice(1)).length);
        const ext = q('a[href^="http"]').map(a => ({ h: a.href, t: a.target, rel: a.rel })).filter(a => a.t === '_blank' && !/noopener/.test(a.rel));
        const emptyLinks = q('a').filter(a => !a.textContent.trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]:not([alt=""])')).map(a => a.outerHTML.slice(0, 120));
        const emptyBtn = q('button').filter(a => !a.textContent.trim() && !a.getAttribute('aria-label')).map(a => a.outerHTML.slice(0, 120));
        const dupLandmarks = q('nav[aria-label]').map(n => n.getAttribute('aria-label'));
        const tel = q('a[href^="tel:"]').map(a => a.getAttribute('href') + ' | ' + a.textContent.trim());
        const hidden = q('[hidden]').map(e => e.tagName + '.' + e.className + ' disp=' + getComputedStyle(e).display);
        const tables = q('table').map(t => ({ cap: !!t.querySelector('caption'), th: t.querySelectorAll('th').length, scope: t.querySelectorAll('th[scope]').length }));
        return { bc, bch, ld, lang, imgs, brokenImg, title: document.title, desc: meta('description'), ogt: meta('og:title'), ogd: meta('og:description'), ogu: meta('og:url'), ogi: meta('og:image'), ogia: meta('og:image:alt'), robots: meta('robots'), canon: (document.querySelector('link[rel=canonical]') || {}).href, h1, skip: skip && skip.outerHTML.slice(0, 100), main, mainId, anchors, ext, emptyLinks, emptyBtn, dupLandmarks, tel, hidden, tables, vp: meta('viewport'), tc: meta('theme-color') };
      });
    }
    await ctx.close();
  }
}
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
await b.close();
console.log('done');
