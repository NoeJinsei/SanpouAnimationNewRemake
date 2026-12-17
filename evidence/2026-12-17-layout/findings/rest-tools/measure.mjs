import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const [version, list, out] = process.argv.slice(2);
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const res = {};
for (const [w, h, mob, tag] of [[1440, 900, false, 'pc'], [390, 844, true, 'sp']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce', locale: 'ja-JP' });
  for (const page of list.split(',')) {
    const p = await ctx.newPage();
    const errs = [];
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('requestfailed', r => errs.push('FAIL ' + r.url()));
    await p.goto(`http://127.0.0.1:8791/shots/site-mock/${version}/${page}.html`, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      const R = el => { const b = el.getBoundingClientRect(); return { y: Math.round(b.top + scrollY), h: Math.round(b.height), x: Math.round(b.left), w: Math.round(b.width) }; };
      const cs = el => getComputedStyle(el);
      const main = document.querySelector('main') || document.body;
      const hdr = document.querySelector('header, .site-header');
      const ftr = document.querySelector('footer, .site-footer');
      const secs = [];
      const walk = (parent, depth) => {
        for (const c of parent.children) {
          const r = R(c); if (r.h < 2) continue;
          const hd = c.querySelector('h1,h2');
          const s = cs(c);
          secs.push({ d: depth, tag: c.tagName.toLowerCase(), cls: (c.className && c.className.baseVal === undefined ? c.className : '').toString().slice(0, 60), ...r, pt: parseInt(s.paddingTop), pb: parseInt(s.paddingBottom), mt: parseInt(s.marginTop), mb: parseInt(s.marginBottom), bg: s.backgroundColor !== 'rgba(0, 0, 0, 0)' ? s.backgroundColor : '', head: hd ? hd.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) : '' });
          if (depth === 0 && c.children.length && (c.tagName === 'SECTION' || c.tagName === 'DIV' || c.tagName === 'ARTICLE')) {
            // also record inner containers one level
          }
        }
      };
      walk(main, 0);
      const heads = [...main.querySelectorAll('h1,h2,h3')].map(e => ({ t: e.tagName.toLowerCase(), txt: e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), ...R(e), fs: parseFloat(cs(e).fontSize) }));
      const imgs = [...document.querySelectorAll('main img, main svg, main picture, main [class*=art], main figure')].map(e => { const r = R(e); if (r.w < 60 || r.h < 40) return null; const vw = innerWidth; const pl = r.w > vw * .9 ? 'full' : (r.x + r.w / 2 < vw * .4 ? 'left' : r.x + r.w / 2 > vw * .6 ? 'right' : 'center'); return { tag: e.tagName.toLowerCase(), cls: (e.getAttribute('class') || '').slice(0, 40), src: (e.getAttribute('src') || '').split('/').pop(), ...r, pl }; }).filter(Boolean);
      const links = [...main.querySelectorAll('a,button')].filter(a => /contact|entry|tel:|mailto:|応募|お問い合わせ|電話/.test((a.getAttribute('href') || '') + a.textContent)).map(a => ({ t: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 30), href: a.getAttribute('href'), ...R(a) }));
      const fixed = [...document.querySelectorAll('body *')].filter(e => { const p = cs(e).position; return (p === 'fixed' || p === 'sticky') && R(e).h > 0 && cs(e).display !== 'none' && cs(e).visibility !== 'hidden'; }).map(e => ({ cls: (e.getAttribute('class') || e.tagName).slice(0, 40), ...R(e) }));
      const h1 = document.querySelector('h1');
      const ttl = document.querySelector('.page-hero, .page-title, .sub-hero, [class*=page-head]');
      // body text measure
      const ps = [...main.querySelectorAll('p')].filter(p => p.textContent.trim().length > 60).slice(0, 6).map(p => ({ w: Math.round(p.getBoundingClientRect().width), fs: parseFloat(cs(p).fontSize), lh: cs(p).lineHeight, chars: Math.round(p.getBoundingClientRect().width / parseFloat(cs(p).fontSize)) }));
      return { docH: document.documentElement.scrollHeight, header: hdr ? R(hdr) : null, footer: ftr ? R(ftr) : null, main: R(main), titleBand: ttl ? { cls: ttl.className, ...R(ttl) } : null, h1: h1 ? { txt: h1.textContent.trim(), ...R(h1), fs: parseFloat(cs(h1).fontSize) } : null, secs, heads, imgs, links, fixed, ps };
    });
    r.errs = errs;
    (res[page] ||= {})[tag] = r;
    await p.close();
  }
  await ctx.close();
}
await b.close();
fs.writeFileSync(out, JSON.stringify(res, null, 1));
