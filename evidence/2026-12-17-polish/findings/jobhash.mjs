import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch:true, reducedMotion: 'reduce' });
const p=await ctx.newPage(); await p.goto('http://127.0.0.1:8791/shots/site-mock/draft4/recruit-entry.html?job=driver#form-area',{waitUntil:'networkidle'}); await p.waitForTimeout(800);
console.log(await p.evaluate(()=>({y:scrollY,checked:[...document.querySelectorAll('input[name=job]:checked')].map(i=>i.value),formTop:Math.round(document.getElementById('form-area').getBoundingClientRect().top)})));
await p.screenshot({path:'tmp/entry-driver.png'});
await b.close();
