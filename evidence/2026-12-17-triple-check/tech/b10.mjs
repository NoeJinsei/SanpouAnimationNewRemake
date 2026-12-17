import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch(); const ctx=await b.newContext({viewport:{width:1440,height:900}}); const pg=await ctx.newPage();
for(const p of ['index','business','contact','recruit-entry','sitemap','news-20260401']){ await pg.goto(`http://127.0.0.1:8791/shots/site-mock/draft5/${p}.html`,{waitUntil:'networkidle'}); await pg.keyboard.press('Tab');
 const a=await pg.evaluate(()=>{const e=document.activeElement; const r=e.getBoundingClientRect(); return {t:e.textContent.trim().slice(0,12),href:e.getAttribute('href'),onscreen:r.top>=0&&r.width>0}}); await pg.keyboard.press('Enter'); await pg.waitForTimeout(300);
 const c=await pg.evaluate(()=>({hash:location.hash,mainTop:Math.round(document.getElementById('main').getBoundingClientRect().top),act:document.activeElement.id||document.activeElement.tagName})); console.log(p,JSON.stringify(a),JSON.stringify(c)); }
await b.close();
