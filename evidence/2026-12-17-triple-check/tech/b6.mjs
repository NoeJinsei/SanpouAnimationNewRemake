import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const base='http://127.0.0.1:8791/shots/site-mock/draft5/';
for (const rm of ['reduce','no-preference']) {
  const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:rm}); const pg=await ctx.newPage(); await pg.goto(base+'index.html',{waitUntil:'networkidle'}); await pg.waitForTimeout(1000);
  const snap=()=>pg.evaluate(()=>{const s=document.querySelector('.sjx-stage'); return s?s.innerHTML.length+':'+[...s.querySelectorAll('[transform]')].slice(0,40).map(e=>e.getAttribute('transform')).join('|').length+':'+(s.querySelector('[transform]')||{getAttribute(){}}).getAttribute('transform'):'nostage'});
  const a=await snap(); await pg.waitForTimeout(1500); const c=await snap();
  const tr=await pg.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>parseFloat(getComputedStyle(e).transitionDuration)>0.2).map(e=>e.tagName+'.'+String(e.className.baseVal??e.className).slice(0,30)+' '+getComputedStyle(e).transitionDuration+' '+getComputedStyle(e).transitionProperty.slice(0,30)));
  console.log(rm,'hero changes over 1.5s:',a!==c,a.slice(-50),c.slice(-50),'| transitions',JSON.stringify(tr));
  await ctx.close();
}
// focus ring on radio label
const ctx=await b.newContext({viewport:{width:1440,height:900}}); const pg=await ctx.newPage(); await pg.goto(base+'contact.html#form',{waitUntil:'networkidle'});
await pg.focus('#f-type-1'); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowLeft');
console.log(await pg.evaluate(()=>{const l=document.activeElement.closest('label'); const cs=getComputedStyle(l); const ss=document.activeElement; const sc=getComputedStyle(l.querySelector('span')); return {focusVisible:ss.matches(':focus-visible'), labelOutline:cs.outlineStyle+' '+cs.outlineWidth, boxShadow:cs.boxShadow.slice(0,80), spanOutline:sc.outlineStyle, spanShadow:sc.boxShadow.slice(0,80), spanBorder:sc.borderColor}}));
await pg.screenshot({path:'focus-radio.png',clip:{x:300,y:0,width:900,height:900}});
await b.close();
