// Where is the contact page's 本社 phone card (in the form's aside) relative to the form, per width?
import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
for (const v of ['draft6', 'draft7']) for (const w of [1440, 768, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 }, isMobile: w < 800, hasTouch: w < 800 });
  const p = await ctx.newPage(); await p.goto(`http://127.0.0.1:8791/shots/site-mock/${v}/contact.html`, { waitUntil: 'networkidle' });
  console.log(v, w, JSON.stringify(await p.evaluate(() => { const f = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return r.height ? [Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.height)] : 'hidden'; }; return { asideTel: f('.ct-aside-tel'), formH2: f('#form h2'), formEl: f('#form form'), telH2: f('#tel h2'), pageIndex: [...document.querySelectorAll('.page-index a, .pg-index a, nav[aria-label] a[href^="#"]')].map(a => a.textContent.trim()).slice(0, 5) }; })));
  await ctx.close();
}
await b.close();
