// contact.html on a 390 phone: is the bottom call bar (電話する) shown at the top of the page and while the form is read?
import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
for (const v of ['draft6', 'draft7']) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); await p.goto(`http://127.0.0.1:8791/shots/site-mock/${v}/contact.html`, { waitUntil: 'networkidle' });
  const res = [];
  for (const y of [0, 600, 1500, 3000, 3700]) {
    await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(500);
    res.push(y + ':' + await p.evaluate(() => { const m = document.querySelector('.mobile-bar'); if (!m) return 'none'; const cs = getComputedStyle(m); const r = m.getBoundingClientRect(); return (cs.visibility !== 'hidden' && cs.display !== 'none' && r.top < innerHeight && +cs.opacity > 0.5 && !m.hidden && !m.classList.contains('is-hidden')) ? 'bar shown' : 'bar hidden'; }));
  }
  console.log(v, res.join(' | '));
  await ctx.close();
}
await b.close();
