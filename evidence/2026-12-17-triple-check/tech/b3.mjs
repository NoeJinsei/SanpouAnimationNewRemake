import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const pages = ['index','business','reasons','fleet','network','receiving','safety','company','terms','recruit','recruit-requirements','recruit-entry','news','news-20260620','news-20260515','news-20260401','contact','privacy','sitepolicy','sitemap'];
const b = await chromium.launch();
for (const w of [390,1440]) {
 const ctx = await b.newContext({ viewport:{width:w,height:900}, isMobile:w<800 });
 for (const p of pages) {
  const pg=await ctx.newPage(); await pg.goto(`http://127.0.0.1:8791/shots/site-mock/draft5/${p}.html`,{waitUntil:'load'}); await pg.waitForTimeout(300);
  const r=await pg.evaluate(()=>{
    const pend=[...document.querySelectorAll('[data-pending]')].map(e=>({d:getComputedStyle(e).display,vis:e.getClientRects().length>0,t:e.getAttribute('data-pending').slice(0,30)}));
    const shown=pend.filter(x=>x.vis);
    // visible text scan
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); const hits=[];
    while(walker.nextNode()){const n=walker.currentNode; const t=n.data; if(/要入力|\{\{|\}\}|TODO|FIXME|lorem|ダミー|仮\)|案\d|undefined|null\b|※\s*要/i.test(t)){const el=n.parentElement; if(el.closest('script,style,noscript')) continue; hits.push([el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden', t.trim().slice(0,60)]);}}
    const dr=[...document.querySelectorAll('[data-draft]')].map(e=>({vis:e.getClientRects().length>0,d:e.getAttribute('data-draft')}));
    return {pendTotal:pend.length,shown,hits,draftVisible:dr.filter(x=>x.vis).length,draftTotal:dr.length};
  });
  if(r.pendTotal||r.hits.length) console.log(w,p,JSON.stringify(r));
  await pg.close();
 }
 await ctx.close();
}
await b.close();
