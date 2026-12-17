import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
for (const css of ['', process.argv[2]]) for (const w of [768, 1024, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage(); await p.goto('http://127.0.0.1:8791/shots/site-mock/draft6/privacy.html', { waitUntil: 'networkidle' }); if (css) await p.addStyleTag({ content: css });
  console.log(css ? 'fix ' : 'now ', w, await p.evaluate(() => { const t = document.querySelector('.lg-measures'); const th = t.querySelector('th'), td = t.querySelector('td'); return { table: Math.round(t.getBoundingClientRect().width), th: Math.round(th.getBoundingClientRect().width), td: Math.round(td.getBoundingClientRect().width), sw: document.documentElement.scrollWidth, fs: getComputedStyle(th).fontSize }; }));
  await ctx.close();
}
await b.close();
