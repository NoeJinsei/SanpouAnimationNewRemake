import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const U='http://127.0.0.1:8791/evidence/2026-12-17-triple-check/tech/t404/d/404.html';
for (const w of [320,390,768,1024,1440]) {
  const ctx = await b.newContext({ viewport:{width:w,height:900}, isMobile:w<800 }); const pg=await ctx.newPage(); const errs=[];
  pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); pg.on('pageerror',e=>errs.push(String(e))); pg.on('response',s=>{if(s.status()>=400)errs.push(s.status()+' '+s.url())});
  await pg.goto(U,{waitUntil:'networkidle'}); await pg.waitForTimeout(500);
  const r=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,h1:document.querySelectorAll('h1').length,broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)}));
  console.log('404',w,JSON.stringify(r),errs.length?errs:'');
  await ctx.close();
}
await b.close();
