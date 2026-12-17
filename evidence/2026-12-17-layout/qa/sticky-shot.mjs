// One viewport shot of privacy.html at scroll 3200 (1440x900), draft6 and draft7: is the section heading in view?
import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
for (const [v, dir] of [['draft6', 'before'], ['draft7', 'after']]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); await p.goto(`http://127.0.0.1:8791/shots/site-mock/${v}/privacy.html`, { waitUntil: 'networkidle' });
  await p.evaluate(() => window.scrollTo(0, 3200)); await p.waitForTimeout(400);
  await p.screenshot({ path: `../${dir}/privacy-${v}-viewport-1440-at3200.jpg`, type: 'jpeg', quality: 72 });
  await ctx.close();
}
await b.close();
