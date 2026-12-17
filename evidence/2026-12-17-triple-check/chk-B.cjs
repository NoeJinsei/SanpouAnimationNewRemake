const { createRequire } = require('module');
const rq = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = rq('playwright'); const fs=require('fs'), path=require('path');
const V='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft6/';
const pages=['recruit','recruit-requirements','recruit-entry','news','news-20260401','news-20260515','news-20260620','privacy','sitepolicy','terms','sitemap'];
(async()=>{const b=await chromium.launch();
for(const w of [320,390,1440]){const c=await b.newContext({viewport:{width:w,height:900}});
 for(const pg of pages){const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('http://127.0.0.1:8791/shots/site-mock/draft6/'+pg+'.html',{waitUntil:'networkidle'});
  const r=await p.evaluate(()=>{const o=document.documentElement.scrollWidth-document.documentElement.clientWidth;
   const lines=(el)=>{const wk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let L=[],cur='',lt=null;while(wk.nextNode()){const t=wk.currentNode;for(let i=0;i<t.length;i++){const r=document.createRange();r.setStart(t,i);r.setEnd(t,i+1);const rc=r.getClientRects()[0];if(!rc)continue;if(lt!==null&&rc.top-lt>4){L.push(cur);cur=''}lt=rc.top;cur+=t.data[i]}}L.push(cur);return L};
   const t=[...document.querySelectorAll('.link-card-title,th')].filter(e=>/ドライバー職|倉庫の種類/.test(e.textContent)&&e.getClientRects().length).map(e=>lines(e).join('/'));
   return {o,t,mb:(document.querySelector('.mobile-bar')||{}).getAttribute&&document.querySelector('.mobile-bar').getAttribute('aria-label')}});
  console.log(w,pg,'ov',r.o,'err',errs.length,r.t.join(' | '),w==390?r.mb:'');
  await p.close();}
 await c.close();}
// links
const bad=[];
for(const pg of pages){const h=fs.readFileSync(V+pg+'.html','utf8');
 for(const m of h.matchAll(/href="([^"#:]*)(#[^"]*)?"/g)){const f=m[1];if(!f||/^(https?|tel|mailto)/.test(f))continue;
  const fp=path.join(V,f);if(!fs.existsSync(fp)){bad.push(pg+' -> '+f);continue}
  if(m[2]){const th=fs.readFileSync(fp,'utf8');if(!th.includes('id="'+m[2].slice(1)+'"'))bad.push(pg+' -> '+f+m[2])}}
 for(const m of h.matchAll(/href="#([^"]+)"/g)){if(!h.includes('id="'+m[1]+'"'))bad.push(pg+' -> #'+m[1])}}
console.log('bad links',JSON.stringify(bad));
await b.close()})();
