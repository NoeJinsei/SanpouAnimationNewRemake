const { createRequire } = require('module');
const req = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = req('playwright');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  for (const vw of [1440, 1024, 900]) {
    const p = await b.newPage({ viewport: { width: vw, height: 900 } });
    await p.goto('http://127.0.0.1:8791/shots/site-mock/draft6/index.html');
    await p.addStyleTag({ content: '@media (min-width: 1024px) { .home-recruit.split-6-6 > figure { grid-column: 7 / span 6; grid-row: 1; } .home-recruit.split-6-6 > div { grid-column: 1 / span 6; grid-row: 1; } }' });
    console.log(vw, await p.evaluate(() => ['#recruit figure', '#recruit .sec-head'].map(s => { const r = document.querySelector(s).getBoundingClientRect(); return [s, Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width)]; })), await p.evaluate(() => document.documentElement.scrollWidth));
    await p.close();
  }
  await b.close();
})();
