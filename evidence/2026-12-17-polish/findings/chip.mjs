import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch:true, reducedMotion: 'reduce' });
const p=await ctx.newPage(); await p.goto('http://127.0.0.1:8791/shots/site-mock/draft4/network.html',{waitUntil:'networkidle'});
const s=await p.$('.page-index summary, .page-index details'); 
console.log(await p.evaluate(()=>({tag:document.querySelector('.page-index').innerHTML.slice(0,300)})));
await b.close();
