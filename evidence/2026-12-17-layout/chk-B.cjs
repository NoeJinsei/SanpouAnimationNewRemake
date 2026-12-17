const {createRequire}=require('module');
const req=createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const {chromium}=req('playwright');
(async()=>{const b=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch());
for(const p of ['contact','recruit']){for(const w of [320,390,768,1440]){
const pg=await b.newPage({viewport:{width:w,height:900}});const errs=[];
pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto(`http://127.0.0.1:8791/shots/site-mock/draft7/${p}.html`,{waitUntil:'networkidle'});
const r=await pg.evaluate(()=>{const ids=[...document.querySelectorAll('main section[id]')].map(s=>s.id+':'+Math.round(s.getBoundingClientRect().top+scrollY));
const bad=[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.getAttribute('href').length>1&&!document.querySelector(a.getAttribute('href'))).map(a=>a.getAttribute('href'));
return {ow:document.documentElement.scrollWidth-innerWidth,ids,bad}});
console.log(p,w,'overflow',r.ow,'errs',errs.length,'badlinks',r.bad.join(),w==390||w==1440?r.ids.join(' '):'');
await pg.close()}}
await b.close()})();
