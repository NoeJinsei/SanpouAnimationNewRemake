import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
for (const w of [768, 820, 900, 1024, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage(); await p.goto('http://127.0.0.1:8791/shots/site-mock/draft6/privacy.html', { waitUntil: 'networkidle' }); if (process.argv[2]) await p.addStyleTag({ content: process.argv[2] });
  console.log(w, await p.evaluate(() => [...document.querySelectorAll('.lg-measures th')].map(th => { const out = []; const tw = document.createTreeWalker(th, NodeFilter.SHOW_TEXT); let n, prev = null, line = ''; while ((n = tw.nextNode())) for (let i = 0; i < n.length; i++) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const rc = r.getClientRects()[0]; if (!rc) continue; const t = Math.round(rc.top); if (prev !== null && t > prev + 2) { out.push(line); line = ''; } prev = t; line += n.data[i]; } out.push(line); return out.join(' | '); }).filter(s => s.includes(' | '))));
  await ctx.close();
}
await b.close();
