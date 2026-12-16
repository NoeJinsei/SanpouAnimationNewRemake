import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const sites = JSON.parse(process.argv[2]);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, locale: 'ja-JP', userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
const out = [];
for (const [name, url] of sites) {
  const p = await ctx.newPage();
  try {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    await p.waitForTimeout(2500);
    const r = await p.evaluate(() => {
      const vis = (e) => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e); return b.width > 0 && b.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
      const fixed = [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'fixed' && vis(e)).map(e => { const b = e.getBoundingClientRect(); return [e.tagName + '.' + String(e.className).slice(0, 25), Math.round(b.top), Math.round(b.width), Math.round(b.height), (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)]; }).filter(x => x[3] > 20 && x[3] < 200);
      const tels = [...document.querySelectorAll('a[href^="tel"]')].filter(vis).map(a => { const b = a.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height), a.textContent.trim().replace(/\s+/g, ' ').slice(0, 20)]; }).slice(0, 4);
      const body = parseFloat(getComputedStyle(document.body).fontSize);
      const ps = [...document.querySelectorAll('p')].filter(vis).slice(0, 8).map(e => parseFloat(getComputedStyle(e).fontSize));
      const burger = [...document.querySelectorAll('button, [class*=menu], [class*=burger], [class*=hamburger], [class*=toggle]')].filter(vis).filter(e => e.getBoundingClientRect().top < 120).map(e => { const b = e.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height), (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 10)]; }).slice(0, 3);
      const hdr = [...document.querySelectorAll('header')].filter(vis)[0];
      return { title: document.title.slice(0, 40), h: document.documentElement.scrollHeight, ovf: document.documentElement.scrollWidth - 390, bodyFs: body, pFs: ps, fixed: fixed.slice(0, 4), tels, burger, hdrH: hdr ? Math.round(hdr.getBoundingClientRect().height) : null, forms: document.forms.length };
    });
    await p.screenshot({ path: `C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/evidence/2026-12-17-polish/findings/tmp/live-${name}.jpg`, type: 'jpeg', quality: 60 });
    out.push({ name, url, ...r });
    console.log(name, JSON.stringify(r));
  } catch (e) { console.log(name, 'FAIL', String(e).slice(0, 80)); out.push({ name, url, fail: String(e).slice(0, 80) }); }
  await p.close();
}
fs.writeFileSync('C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/evidence/2026-12-17-polish/findings/tmp/live-' + (process.argv[3] || 'a') + '.json', JSON.stringify(out, null, 1));
await b.close();
