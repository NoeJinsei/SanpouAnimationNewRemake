import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const ctx = await b.newContext({ viewport: { width: 320, height: 900 }, isMobile: true });
for (const p of ['news-20260401', 'news-20260620', 'news-20260515']) {
  const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:8791/shots/site-mock/draft6/${p}.html`, { waitUntil: 'networkidle' });
  console.log(p, await pg.evaluate(() => [...document.querySelectorAll('span.nw')].filter(e => e.getBoundingClientRect().right > 321).map(e => { let a = e, chain = []; while (a && a !== document.body) { const cs = getComputedStyle(a); if (cs.overflow !== 'visible' || cs.textOverflow !== 'clip') chain.push(a.tagName + '.' + a.className + ' ov=' + cs.overflow + ' to=' + cs.textOverflow + ' w=' + Math.round(a.getBoundingClientRect().width)); a = a.parentElement; } return e.textContent + ' <- ' + chain.slice(0, 2).join(' | '); })));
}
await b.close();
