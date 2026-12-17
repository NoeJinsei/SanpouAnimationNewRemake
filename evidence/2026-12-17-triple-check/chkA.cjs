const { createRequire } = require('module');
const rq = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = rq('playwright');
const fs=require('fs');
(async()=>{
const b=await chromium.launch().catch(()=>chromium.launch({channel:'chrome'}));
const pages=['index','reasons','business','company','network','receiving','fleet','safety','contact'];
const root='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft6/';
for(const w of [320,360,390,1440]){
 const ctx=await b.newContext({viewport:{width:w,height:844},isMobile:w<768,reducedMotion:'reduce'});
 for(const pg of pages){
  const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(`http://127.0.0.1:8791/shots/site-mock/draft6/${pg}.html`,{waitUntil:'networkidle'});
  await p.waitForTimeout(300);
  const r=await p.evaluate(()=>({ov:document.documentElement.scrollWidth-document.documentElement.clientWidth,
   links:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'))}));
  let bad=[];
  if(w===390){for(const h of new Set(r.links)){
    if(/^(tel:|mailto:|https?:|#|javascript)/.test(h))continue;
    const [f,hash]=h.split('#');
    const file=f||pg+'.html';
    if(!fs.existsSync(root+file)){bad.push(h+' (file)');continue}
    if(hash&&/\.html$/.test(file)){const t=fs.readFileSync(root+file,'utf8');if(!t.includes(`id="${hash}"`))bad.push(h+' (anchor)')}
  }}
  let extra='';
  if(pg==='network'&&w<390){extra=JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.nb-spec')].map(t=>{const th=t.querySelector('th');return th?Math.round(th.getBoundingClientRect().width):0})))}
  if(pg==='receiving'&&w<768){extra=await p.evaluate(()=>{const s=document.querySelector('.mb-tel span');const a=document.querySelector('.mb-tel');const r=document.createRange();r.selectNodeContents(s);return 'bar '+s.textContent+' lines '+r.getClientRects().length+' w '+Math.round(s.getBoundingClientRect().width)+'/'+Math.round(a.getBoundingClientRect().width)})}
  console.log(w,pg,'ov',r.ov,'err',errs.length,'badlinks',JSON.stringify(bad),extra);
  await p.close();
 }
 await ctx.close();
}
await b.close();})();
