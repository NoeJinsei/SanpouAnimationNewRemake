import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const base='http://127.0.0.1:8791/shots/site-mock/draft5/';
// focus
for (const p of ['index','business','contact','recruit-entry','news','faq-sample']) {
  if(p==='faq-sample') continue;
  const ctx=await b.newContext({viewport:{width:1440,height:900}}); const pg=await ctx.newPage(); await pg.goto(base+p+'.html',{waitUntil:'networkidle'}); await pg.waitForTimeout(400);
  const bad=[]; let n=0;
  for(let i=0;i<45;i++){ await pg.keyboard.press('Tab');
    const r=await pg.evaluate(()=>{const e=document.activeElement; if(!e||e===document.body) return null; const cs=getComputedStyle(e); const rc=e.getBoundingClientRect();
      const ow=parseFloat(cs.outlineWidth)||0; const vis=cs.outlineStyle!=='none'&&ow>0; const bs=cs.boxShadow!=='none'; 
      // also check pseudo/parent ring e.g. form-choice label
      const par=e.closest('label,.form-choice'); const pcs=par&&getComputedStyle(par); 
      return {tag:e.tagName+'.'+(e.className||'').toString().slice(0,30)+(e.name?'['+e.name+']':''),txt:(e.textContent||e.value||'').trim().slice(0,20),outline:cs.outlineStyle+' '+cs.outlineWidth+' '+cs.outlineColor+' off '+cs.outlineOffset,bs:bs?cs.boxShadow.slice(0,60):'none',vis:vis||bs,sz:[Math.round(rc.width),Math.round(rc.height)],pvis: pcs? (pcs.outlineStyle!=='none'||pcs.boxShadow!=='none'):null, inView:rc.width>0}});
    if(!r) continue; n++; if(!r.vis) bad.push(r);
  }
  console.log(p,'tabbed',n,'no own ring:',JSON.stringify(bad.map(x=>[x.tag,x.txt,x.outline,x.bs,x.pvis]))); await ctx.close();
}
// reduced motion
for (const p of ['index','business','network','reasons','recruit','contact']) {
  const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}); const pg=await ctx.newPage(); await pg.goto(base+p+'.html',{waitUntil:'networkidle'}); await pg.waitForTimeout(800);
  const r=await pg.evaluate(()=>{const all=[...document.querySelectorAll('*')]; const anim=all.filter(e=>{const c=getComputedStyle(e);return c.animationName!=='none'&&parseFloat(c.animationDuration)>0.01&&e.getClientRects().length}).map(e=>e.tagName+'.'+String(e.className.baseVal??e.className).slice(0,25)+' '+getComputedStyle(e).animationName+' '+getComputedStyle(e).animationDuration+' iter='+getComputedStyle(e).animationIterationCount).slice(0,8);
    const trans=all.filter(e=>{const c=getComputedStyle(e);return parseFloat(c.transitionDuration)>0.2}).length; const smooth=getComputedStyle(document.documentElement).scrollBehavior;
    const running=document.getAnimations().filter(a=>a.playState==='running'&&a.effect&&a.effect.getTiming().iterations===Infinity).length; return {anim,trans,smooth,running,vid:document.querySelectorAll('video,[autoplay]').length}});
  console.log('RM',p,JSON.stringify(r)); await ctx.close();
}
// same without RM for index to compare
const ctx=await b.newContext({viewport:{width:1440,height:900}}); const pg=await ctx.newPage(); await pg.goto(base+'index.html',{waitUntil:'networkidle'}); await pg.waitForTimeout(800);
console.log('noRM index running infinite',await pg.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect.getTiming().iterations===Infinity).length));
await b.close();
