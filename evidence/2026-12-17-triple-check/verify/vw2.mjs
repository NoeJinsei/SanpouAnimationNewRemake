// Second pass: footer wraps, two snippets, the phone bar, and the proposed CSS fixes injected and measured.
import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const base = 'http://127.0.0.1:8791/shots/site-mock/draft5/';
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));

function lineCount(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const lines = []; let cur = '', lastTop = null;
  while (walker.nextNode()) { const t = walker.currentNode; for (let i = 0; i < t.length; i++) {
    const r = document.createRange(); r.setStart(t, i); r.setEnd(t, i + 1); const rc = r.getClientRects()[0]; if (!rc) continue;
    if (lastTop !== null && rc.top - lastTop > 4) { lines.push(cur); cur = ''; } lastTop = rc.top; cur += t.data[i]; } }
  lines.push(cur); return lines.map((l) => l.trim()).filter(Boolean);
}
const S = `(${lineCount.toString()})`;

async function open(page, w, css) {
  const mob = w < 768;
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(base + page + '.html', { waitUntil: 'networkidle' });
  if (css) await p.addStyleTag({ content: css });
  await p.waitForTimeout(250);
  return [ctx, p];
}
const FOOT = `@media (max-width: 1099.98px) { .ft-main { grid-template-columns: minmax(0, 1fr); gap: 40px; } }
@media (min-width: 1100px) and (max-width: 1399.98px) { .ft-main { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 40px; } }`;
for (const [label, css] of [['footer now', ''], ['footer fixed', FOOT]]) {
  for (const w of [1024, 1100, 1180, 1247, 1440]) {
    const [ctx, p] = await open('index', w, css);
    const r = await p.evaluate((S) => { const lc = eval(S); return [...document.querySelectorAll('.ft-nav a')].map((a) => [a.textContent.trim(), lc(a)]).filter(([, l]) => l.length > 1).map(([t, l]) => l.join('|')).join(', ') || 'no wrap'; }, S);
    const addr = await p.evaluate((S) => { const lc = eval(S); return [...document.querySelectorAll('.ft-bases li, .ft-bases p')].reduce((n, e) => n + lc(e).length, 0); }, S);
    console.log(`${label} @${w}: ${r}   (address lines ${addr})`); await ctx.close();
  }
}
for (const w of [390, 1440]) {
  const [ctx, p] = await open('safety', w);
  console.log(`safety li @${w}: ` + await p.evaluate((S) => { const lc = eval(S); const li = [...document.querySelectorAll('li')].find((e) => e.textContent.includes('乗務の前後に対面点呼')); return lc(li).join(' | '); }, S));
  await ctx.close();
  const [c2, p2] = await open('recruit-requirements', w);
  console.log(`requirements cells @${w}: ` + await p2.evaluate((S) => { const lc = eval(S); return [...document.querySelectorAll('td, dd')].filter((e) => e.textContent.includes('でご応募ください')).map((e) => lc(e).join(' | ')).join('  ##  '); }, S));
  await c2.close();
}
for (const w of [360, 390]) {
  const [ctx, p] = await open('receiving', w);
  await p.mouse.wheel(0, 1500); await p.waitForTimeout(800);
  console.log(`receiving bar @${w}: ` + await p.evaluate(() => { const a = document.querySelector('.mb-tel'), s = a.querySelector('span'); return `tel half ${Math.round(a.getBoundingClientRect().width)}px, label ${Math.round(s.getBoundingClientRect().width)}px "${s.textContent}" font ${getComputedStyle(s).fontSize}; svg ${Math.round(a.querySelector('svg').getBoundingClientRect().width)}`; }));
  await ctx.close();
}
// design-01 fix
for (const w of [320, 360, 375]) {
  const [ctx, p] = await open('network', w, '@media (max-width: 767.98px) { .nb-spec th { white-space: nowrap; } }');
  await p.evaluate(() => { const s = [...document.querySelectorAll('.nw')].find((e) => e.textContent === '月曜日・火曜日・金曜日は、'); if (s) s.outerHTML = '<span class="nw">月曜日・火曜日・</span><span class="nw">金曜日は、</span>'; });
  await p.waitForTimeout(100);
  console.log(`network fixed @${w}: ` + await p.evaluate(() => [...document.querySelectorAll('.nb-spec')].map((t) => `${Math.round(t.querySelector('th').getBoundingClientRect().width)}/${Math.round(t.querySelector('td').getBoundingClientRect().width)}`).join(' ') + ` overflow ${document.documentElement.scrollWidth - document.documentElement.clientWidth}`));
  await ctx.close();
}
// design-02 fix
for (const pg of ['business', 'index', 'news']) for (const w of [768, 1024, 1440]) {
  const [ctx, p] = await open(pg, w, '.link-card { justify-content: flex-start; }');
  console.log(`${pg} cards fixed @${w}: ` + await p.evaluate(() => [...document.querySelectorAll('.link-cards')].map((ul) => [...ul.querySelectorAll('.link-card')].map((c) => Math.round(c.querySelector('.link-card-title').getBoundingClientRect().top - c.getBoundingClientRect().top)).join('/')).join('  ')));
  await ctx.close();
}
// design-06, 07 fixes
for (const w of [320, 390, 768, 1024]) {
  const [ctx, p] = await open('company', w, '@media (max-width: 1023.98px) { .co-message .sec-head { margin-bottom: 0; } } .co-history .co-y, .co-history .co-j { white-space: nowrap; }');
  console.log(`company fixed @${w}: ` + await p.evaluate((S) => { const lc = eval(S); const h = document.querySelector('#message h2'); const m = [...document.querySelectorAll('#message *')].find((e) => e.children.length === 0 && e.textContent.includes('地域のお客様')); const th = document.querySelector('.co-history th'); return `gap ${m ? Math.round(m.getBoundingClientRect().top - h.getBoundingClientRect().bottom) : 'n/a'}; year th ${lc(th).join('|')} ${Math.round(th.getBoundingClientRect().width)}px; overflow ${document.documentElement.scrollWidth - document.documentElement.clientWidth}`; }, S));
  await ctx.close();
}
// design-11 privacy fix
for (const w of [320, 390]) {
  const [ctx, p] = await open('privacy', w, '@media (max-width: 767.98px) { .lg-measures th, .lg-measures td { display: block; width: auto; } .lg-measures th { border-bottom: 0; padding-bottom: 4px; } }');
  console.log(`privacy fixed @${w}: ` + await p.evaluate((S) => { const lc = eval(S); return [...document.querySelectorAll('.lg-measures th')].slice(0, 3).map((t) => lc(t).join('|')).join(', ') + ` overflow ${document.documentElement.scrollWidth - document.documentElement.clientWidth}`; }, S));
  await ctx.close();
}
await b.close();
