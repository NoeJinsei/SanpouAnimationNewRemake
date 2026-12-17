const { createRequire } = require('module');
const rq = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = rq('playwright');
(async()=>{const b=await chromium.launch().catch(()=>chromium.launch({channel:'chrome'}));
for(const w of [320,360,390]){const ctx=await b.newContext({viewport:{width:w,height:700},isMobile:true,reducedMotion:'reduce'});
const p=await ctx.newPage();await p.goto('http://127.0.0.1:8791/shots/site-mock/draft6/receiving.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelector('.mobile-bar').style.cssText='display:flex');await p.waitForTimeout(800);
console.log(w,await p.evaluate(()=>{const s=document.querySelector('.mb-tel span');const a=document.querySelector('.mb-tel');const r=document.createRange();r.selectNodeContents(s);return 'lines '+r.getClientRects().length+' span '+Math.round(s.getBoundingClientRect().width)+' btn '+Math.round(a.getBoundingClientRect().width)+' scrollW '+a.scrollWidth}));await ctx.close()}
await b.close()})();
