import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce', deviceScaleFactor: 2 });
for (const pg of ['index','business','reasons','receiving','news','sitemap','privacy','recruit','recruit-requirements']) {
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:8791/shots/site-mock/draft4/'+pg+'.html',{waitUntil:'networkidle'});
  await p.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight)); await p.waitForTimeout(500);
  const r = await p.evaluate(()=>{const bar=document.getElementById('mobileBar');const vis=bar&&getComputedStyle(bar).display!=='none';const last=[...document.querySelectorAll('footer a, footer p, footer small')].pop();const lr=last.getBoundingClientRect();const br=bar.getBoundingClientRect();const ft=[...document.querySelectorAll('footer a')].filter(a=>a.getBoundingClientRect().bottom>br.top&&vis);return {barVisible:vis,barTop:Math.round(br.top),lastBottom:Math.round(lr.bottom),covered:ft.map(a=>a.textContent.trim().slice(0,12)),bodyPadB:getComputedStyle(document.body).paddingBottom}});
  console.log(pg, JSON.stringify(r));
  if(pg==='index') await p.screenshot({path:'tmp/index-bottom.png'});
  await p.close();
}
await b.close();
