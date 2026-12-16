import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const pages=['index','company','business','reasons','fleet','network','receiving','safety','recruit','recruit-requirements','recruit-entry','news','contact','privacy','terms','sitepolicy','sitemap'];
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, reducedMotion: 'reduce' });
for (const pg of pages){ const p=await ctx.newPage(); await p.goto('http://127.0.0.1:8791/shots/site-mock/draft4/'+pg+'.html',{waitUntil:'networkidle'});
 const r=await p.evaluate(()=>{const o={};for(const e of document.querySelectorAll('main p,main li,main td,main th,main dd,main dt,main small,main span,main figcaption,main a,footer *')){if(!e.getClientRects().length)continue;const t=[...e.childNodes].filter(n=>n.nodeType==3).map(n=>n.textContent.trim()).join('');if(t.length<8)continue;const s=parseFloat(getComputedStyle(e).fontSize);if(s<13.5){const k=s.toFixed(1);(o[k]=o[k]||[]).push(t.slice(0,26))}}return Object.fromEntries(Object.entries(o).map(([k,v])=>[k,[v.length,...v.slice(0,3)]]))});
 console.log(pg,JSON.stringify(r)); await p.close();}
await b.close();
