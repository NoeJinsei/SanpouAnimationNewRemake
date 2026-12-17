import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
for (const p of ['contact','recruit-entry']) for (const w of [390,1440]) {
 const ctx=await b.newContext({viewport:{width:w,height:844},isMobile:w<800}); const pg=await ctx.newPage(); const e=[]; let posts=0;
 pg.on('pageerror',x=>e.push(String(x))); pg.on('console',m=>m.type()==='error'&&e.push(m.text())); pg.on('request',q=>q.method()==='POST'&&posts++);
 await pg.goto(`http://127.0.0.1:8791/shots/site-mock/draft5/${p}.html`,{waitUntil:'networkidle'}); await pg.waitForTimeout(400);
 await pg.click('#cform button[type=submit], #cform [type=submit]'); await pg.waitForTimeout(600);
 const r=await pg.evaluate(()=>{const s=document.getElementById('form-summary'); const links=s?[...s.querySelectorAll('a')].map(a=>a.getAttribute('href')):[]; const bad=links.filter(h=>!document.querySelector(h)); return {summaryVisible:s&&s.getClientRects().length>0,n:links.length,bad,focus:document.activeElement.id||document.activeElement.tagName,invalid:document.querySelectorAll('[aria-invalid="true"]').length,sw:document.documentElement.scrollWidth-document.documentElement.clientWidth}});
 console.log(p,w,JSON.stringify(r),'posts',posts,e); await ctx.close();
}
await b.close();
