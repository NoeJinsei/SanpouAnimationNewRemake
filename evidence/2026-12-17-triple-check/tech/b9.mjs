import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch(); const ctx=await b.newContext({viewport:{width:1440,height:900}}); const pg=await ctx.newPage(); const e=[];
pg.on('console',m=>m.type()==='error'&&e.push(m.text())); pg.on('response',s=>s.status()>=400&&e.push(s.status()+s.url()));
for(const p of ['sitemap','index','company','network']){ await pg.goto(`http://127.0.0.1:8791/shots/site-mock/draft5/${p}.html`,{waitUntil:'networkidle'}); await pg.waitForTimeout(800);} console.log('errors',e); await b.close();
