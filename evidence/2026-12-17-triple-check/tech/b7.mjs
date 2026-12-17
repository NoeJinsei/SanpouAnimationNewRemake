import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const base='http://127.0.0.1:8791/shots/site-mock/draft5/';
const list=fs.readFileSync('frags.txt','utf8').trim().split(/\r?\n/);
for (const w of [390,1440]) {
  const ctx=await b.newContext({viewport:{width:w,height:900},isMobile:w<800}); const pg=await ctx.newPage();
  for (const u of list) {
    await pg.goto(base+u,{waitUntil:'networkidle'}); await pg.waitForTimeout(2200);
    const r=await pg.evaluate(()=>{const id=decodeURIComponent(location.hash.slice(1)); const e=document.getElementById(id); if(!e) return {missing:true}; const rc=e.getBoundingClientRect(); const hd=document.querySelector('header'); const hh=hd?hd.getBoundingClientRect().bottom:0; const det=e.closest('details'); return {top:Math.round(rc.top),hh:Math.round(hh),vis:e.getClientRects().length>0,inClosedDetails:det?!det.open:false,sy:Math.round(scrollY),maxScroll:document.documentElement.scrollHeight-innerHeight}});
    const flag=r.missing||!r.vis||r.inClosedDetails|| (r.top<r.hh-2) || (r.top>500 && r.sy<r.maxScroll-5);
    if(flag) console.log(w,u,JSON.stringify(r));
  }
  await ctx.close();
}
console.log('checked',list.length); await b.close();
