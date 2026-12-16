import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const pages=['index','company','business','reasons','fleet','network','receiving','safety','recruit','recruit-requirements','recruit-entry','privacy','terms','sitepolicy','contact'];
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch:true, reducedMotion: 'reduce' });
for (const pg of pages){ const p=await ctx.newPage(); await p.goto('http://127.0.0.1:8791/shots/site-mock/draft4/'+pg+'.html',{waitUntil:'networkidle'});
 const ids=await p.evaluate(()=>[...new Set([...document.querySelectorAll('main a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)).filter(Boolean))].slice(0,40));
 const bad=[];
 for(const id of ids){ await p.evaluate((id)=>{history.replaceState(null,'','#'+id);document.getElementById(id)&&document.getElementById(id).scrollIntoView({behavior:'instant'})},id); await p.waitForTimeout(60);
  const r=await p.evaluate((id)=>{const e=document.getElementById(id);if(!e)return 'MISSING';const t=Math.round(e.getBoundingClientRect().top);const hd=document.querySelector('.site-header').getBoundingClientRect().height;return t<hd?'HIDDEN under header top='+t+' hd='+hd:null},id);
  if(r)bad.push(id+': '+r);}
 console.log(pg,ids.length,'anchors',bad.length?JSON.stringify(bad):'ok'); await p.close();}
await b.close();
