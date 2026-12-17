import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
for (const [p,w] of [['news-20260620',390],['news-20260620',320],['news-20260515',390],['news-20260401',390],['news-20260401',320]]) {
  const ctx = await b.newContext({ viewport:{width:w,height:900}, isMobile:true, hasTouch:true });
  const pg = await ctx.newPage(); await pg.goto(`http://127.0.0.1:8791/shots/site-mock/draft5/${p}.html`,{waitUntil:'networkidle'}); await pg.waitForTimeout(400);
  const r = await pg.evaluate(()=>{ const h=document.querySelector('h1'); const cs=getComputedStyle(h); const rc=h.getBoundingClientRect();
    const spans=[...h.querySelectorAll('.nw')].map(s=>[...s.getClientRects()].map(x=>[Math.round(x.left),Math.round(x.right),Math.round(x.top)])); 
    return {fs:cs.fontSize, h1:[Math.round(rc.left),Math.round(rc.right)], spans, ov:getComputedStyle(document.documentElement).overflowX+'/'+getComputedStyle(document.body).overflowX, bsw:document.body.scrollWidth, cw:document.documentElement.clientWidth, parentOv:getComputedStyle(h.parentElement).overflow}});
  console.log(p,w,JSON.stringify(r));
  await pg.screenshot({path:`nw-${p}-${w}.png`,clip:{x:0,y:0,width:w,height:700}});
  await ctx.close();
}
await b.close();
