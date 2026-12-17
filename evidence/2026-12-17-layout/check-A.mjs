import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
for (const pg of ['index','business','reasons','company','network','fleet','safety','receiving']) for (const w of [320,390,768,1440]) {
  const c = await b.newContext({ viewport:{width:w,height:900}, reducedMotion:'reduce' }); const p = await c.newPage(); const errs=[];
  p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
  await p.goto(`http://127.0.0.1:8791/shots/site-mock/draft7/${pg}.html`,{waitUntil:'networkidle'}); await p.waitForTimeout(400);
  const r = await p.evaluate(async()=>{ const links=[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>h&&!/^(https?:|tel:|mailto:|#)/.test(h)); const bad=[];
    for(const h of new Set(links)){ const [f,hash]=h.split('#'); const rs=await fetch(f||location.pathname); if(!rs.ok) bad.push(h); else if(hash&&f&&f.endsWith('.html')){ const t=await rs.text(); if(!t.includes('id="'+hash+'"')) bad.push(h);} }
    for(const a of document.querySelectorAll('a[href^="#"]')){ const id=a.getAttribute('href').slice(1); if(id&&!document.getElementById(id)) bad.push('#'+id);} 
    return {ov:document.documentElement.scrollWidth-document.documentElement.clientWidth,bad,h:document.documentElement.scrollHeight}; });
  console.log(pg,w,'overflow',r.ov,'errors',errs.length,'badlinks',r.bad.join(',')||0,'height',r.h); await c.close();
}
await b.close();
