import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const base='http://127.0.0.1:8791/shots/site-mock/draft5/';
const cases=[['contact.html?type=transport#form','type'],['contact.html?type=warehouse#form','type'],['contact.html?type=processing#form','type'],['contact.html?type=3pl#form','type'],['contact.html?type=recruit','type'],['contact.html#type=other','type'],['contact.html?type=%E8%BC%B8%E9%80%81','type'],['contact.html?type=bogus','type'],['contact.html?type=transport&area=%E5%9F%BC%E7%8E%89%E7%9C%8C','type'],['contact.html','type'],['recruit-entry.html?job=driver#form-area','job'],['recruit-entry.html?job=warehouse#form-area','job'],['recruit-entry.html?job=undecided','job'],['recruit-entry.html#job=driver','job'],['recruit-entry.html?job=bogus','job'],['recruit-entry.html','job']];
for (const [u,k] of cases) for (const w of [390,1440]) {
  const ctx=await b.newContext({viewport:{width:w,height:900},isMobile:w<800}); const pg=await ctx.newPage(); const errs=[];
  pg.on('pageerror',e=>errs.push(String(e)));
  await pg.goto(base+u,{waitUntil:'networkidle'}); await pg.waitForTimeout(500);
  const r=await pg.evaluate((k)=>{const c=document.querySelector(`input[name="${k}"]:checked`); const f=document.querySelector('#form,#form-area'); const msg=document.querySelector('#f-message'); const rc=f&&f.getBoundingClientRect(); return {checked:c&&c.value,msg:msg&&msg.value.slice(0,40),formTop:rc&&Math.round(rc.top),scrollY:Math.round(scrollY),visibleChecked:c? c.closest('label').getClientRects().length>0:null}},k);
  console.log(w,u,JSON.stringify(r),errs.join());
  await ctx.close();
}
await b.close();
