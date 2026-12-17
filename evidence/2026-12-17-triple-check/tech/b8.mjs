import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const base='http://127.0.0.1:8791/shots/site-mock/draft5/';
for (const w of [390,1440]) {
const ctx=await b.newContext({viewport:{width:w,height:844},isMobile:w<800,hasTouch:w<800}); const pg=await ctx.newPage(); const errs=[]; pg.on('console',m=>m.type()==='error'&&errs.push(m.text())); pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto(base+'business.html',{waitUntil:'networkidle'}); await pg.waitForTimeout(500);
await pg.click('button[data-menu-open]'); await pg.waitForTimeout(500);
const st=()=>pg.evaluate(()=>({exp:document.querySelector('[data-menu-open]').getAttribute('aria-expanded'),open:document.getElementById('drawer').matches('[open],.is-open')||getComputedStyle(document.getElementById('drawer')).visibility, focusIn:!!document.activeElement.closest('#drawer'),act:document.activeElement.tagName+':'+(document.activeElement.textContent||'').trim().slice(0,12), role:document.getElementById('drawer').getAttribute('role'), modal:document.getElementById('drawer').getAttribute('aria-modal'), bodyLock:getComputedStyle(document.body).overflow}));
console.log(w,'opened',JSON.stringify(await st()));
let leaks=0; for(let i=0;i<40;i++){await pg.keyboard.press('Tab'); if(!(await pg.evaluate(()=>!!document.activeElement.closest('#drawer')))) leaks++;}
console.log('tab leaks out of drawer in 40 tabs',leaks);
await pg.keyboard.press('Escape'); await pg.waitForTimeout(500);
console.log('after Esc',JSON.stringify(await st()), errs);
// FAQ
const f=await pg.evaluate(()=>{const d=[...document.querySelectorAll('details')]; return d.map(x=>({open:x.open,sum:x.querySelector('summary')&&x.querySelector('summary').textContent.trim().slice(0,20)}))});
console.log(JSON.stringify(f));
await ctx.close();}
await b.close();
