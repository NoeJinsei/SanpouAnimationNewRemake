// Opens the review page through the viewer's server: status, title, console errors, height.
import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
const errs = []; p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const r = await p.goto('http://127.0.0.1:8791/evidence/2026-12-17-layout/index.html', { waitUntil: 'networkidle' });
console.log(r.status(), await p.title(), 'errors', errs.length, 'height', await p.evaluate(() => document.documentElement.scrollHeight));
await p.screenshot({ path: 'qa/review-page-top.jpg', type: 'jpeg', quality: 70 });
await b.close();
