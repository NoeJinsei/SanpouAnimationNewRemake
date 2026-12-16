import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const pages = ['index','company','business','reasons','fleet','network','receiving','safety','recruit','recruit-requirements','recruit-entry','news','news-20260401','news-20260515','news-20260620','contact','privacy','terms','sitepolicy','sitemap','404'];
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce', deviceScaleFactor: 2 });
const all = {};
for (const pg of pages) {
  const p = await ctx.newPage();
  const url = pg === 'contact' ? 'contact.html' : pg + '.html';
  await p.goto('http://127.0.0.1:8791/shots/site-mock/draft4/' + url, { waitUntil: 'networkidle' }).catch(e => {});
  await p.waitForTimeout(400);
  all[pg] = await p.evaluate(() => {
    const vis = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
    const small = [];
    for (const e of document.querySelectorAll('a, button, input:not([type=hidden]), select, textarea, summary, label')) {
      if (!vis(e)) continue;
      const r = e.getBoundingClientRect();
      if (r.width < 1) continue;
      // inline text links inside paragraphs are exempt for height
      const inline = e.tagName === 'A' && getComputedStyle(e).display === 'inline';
      if ((r.height < 44 || r.width < 44) && !inline) small.push([e.tagName, (e.textContent || e.value || e.name || '').trim().slice(0, 24), Math.round(r.width), Math.round(r.height), e.closest('nav,header,footer,main,form') ? e.closest('nav,header,footer,main,form').tagName : '']);
    }
    const fs = {};
    for (const e of document.querySelectorAll('p,li,td,th,dd,dt,span,small,a,label,figcaption')) {
      if (!vis(e) || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
      const s = Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10;
      if (s < 13) { fs[s] = fs[s] || []; if (fs[s].length < 4) fs[s].push(e.textContent.trim().slice(0, 20)); }
    }
    const tables = [...document.querySelectorAll('table')].map(t => ({ w: Math.round(t.getBoundingClientRect().width), sw: t.scrollWidth, wrapOverflow: t.parentElement.scrollWidth > t.parentElement.clientWidth + 1, cls: t.className }));
    const sticky = [...document.querySelectorAll('*')].filter(e => ['fixed', 'sticky'].includes(getComputedStyle(e).position) && vis(e)).map(e => [e.tagName, e.className.toString().slice(0, 30), Math.round(e.getBoundingClientRect().height), getComputedStyle(e).position]);
    return { h: document.documentElement.scrollHeight, vh: 844, overflow: document.documentElement.scrollWidth - 390, small, fs, tables, sticky, forms: document.forms.length, details: document.querySelectorAll('details').length, ul: [...document.querySelectorAll('ul,ol')].map(u => u.children.length).filter(n => n >= 8) };
  });
  await p.close();
}
fs.writeFileSync('C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/evidence/2026-12-17-polish/findings/mobile-measure.json', JSON.stringify(all, null, 1));
for (const [k, v] of Object.entries(all)) console.log(k, 'h=' + v.h, '(' + (v.h / 844).toFixed(1) + ' screens)', 'ovf=' + v.overflow, 'small=' + v.small.length, 'tables=' + v.tables.length, 'long ul=' + v.ul, 'sticky=' + JSON.stringify(v.sticky), 'fs<13=' + JSON.stringify(v.fs));
await b.close();
