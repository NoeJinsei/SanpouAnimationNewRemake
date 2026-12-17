// Verifier's re-measurement of the design / proof line-break and layout findings on a mock version.
//   node vw.mjs <version>
import { createRequire } from 'module';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const version = process.argv[2] || 'draft5';
const base = `http://127.0.0.1:8791/shots/site-mock/${version}/`;
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));

const LINES = (keys) => {
  const blocks = [...document.querySelectorAll('p, li, h1, h2, h3, h4, dd, dt, td, th, a, summary, figcaption, label, span.link-card-text, span.link-card-title')];
  const res = [];
  for (const k of keys) {
    const el = blocks.filter((e) => e.textContent.includes(k) && e.getClientRects().length).sort((a, b) => a.textContent.length - b.textContent.length)[0];
    if (!el) { res.push([k, 'NOT FOUND']); continue; }
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const lines = []; let cur = '', lastTop = null;
    while (walker.nextNode()) { const t = walker.currentNode; for (let i = 0; i < t.length; i++) {
      const r = document.createRange(); r.setStart(t, i); r.setEnd(t, i + 1); const rc = r.getClientRects()[0]; if (!rc) continue;
      if (lastTop !== null && rc.top - lastTop > 4) { lines.push(cur); cur = ''; } lastTop = rc.top; cur += t.data[i]; } }
    lines.push(cur); res.push([k, lines.map((l) => l.trim()).filter(Boolean).join(' | ')]);
  }
  return res;
};

const JOBS = [
  ['network', [320, 360, 375, 390], async (p) => p.evaluate(() => [...document.querySelectorAll('.nb-spec')].map((t) => {
    const th = t.querySelector('th'), td = t.querySelector('td'); return `${Math.round(th.getBoundingClientRect().width)}/${Math.round(td.getBoundingClientRect().width)}`; }).join(' '))],
  ['network', [320, 360], async (p) => p.evaluate(LINES, ['アクセス', 'FAX番号', '所在地', '電話番号', '営業時間', '主な機能'])],
  ['business', [768, 1024, 1440], async (p) => p.evaluate(() => [...document.querySelectorAll('.link-cards')].map((ul) =>
    [...ul.querySelectorAll('.link-card')].map((c) => Math.round(c.querySelector('.link-card-title').getBoundingClientRect().top - c.getBoundingClientRect().top)).join('/')).join('  '))],
  ['business', [1024], async (p) => p.evaluate(LINES, ['物流業務を一括して受託'])],
  ['company', [320, 1024], async (p) => p.evaluate(LINES, ['パワーゲート', '物流アウトソーシング事業を本格化', '埼玉県志木市', '埼玉県入間市', '1975'])],
  ['company', [390, 768, 1024], async (p) => p.evaluate(() => { const h = document.querySelector('#message h2'); const hh = [...document.querySelectorAll('#message h3, #message .co-message-lead, #message p')].find((e) => e.textContent.includes('地域のお客様')); return `h2->msg ${hh ? Math.round(hh.getBoundingClientRect().top - h.getBoundingClientRect().bottom) : 'n/a'}`; })],
  ['index', [1024, 1100, 1180, 1247], async (p) => p.evaluate(() => [...document.querySelectorAll('.ft-nav a')].filter((a) => a.getClientRects().length > 1 || a.getBoundingClientRect().height > 30).map((a) => a.textContent.trim()).join(', ') || 'no wrap')],
  ['recruit', [320, 360], async (p) => p.evaluate(LINES, ['普通自動車'])],
  ['terms', [320], async (p) => p.evaluate(LINES, ['倉庫の種'])],
  ['privacy', [320, 390], async (p) => p.evaluate(LINES, ['個人データの取扱いに係る', '委託先', '基本方針の策定'])],
  ['sitepolicy', [1024, 1440, 390], async (p) => p.evaluate(LINES, ['yanagisawa（2014'])],
  ['safety', [390, 1440], async (p) => p.evaluate(LINES, ['体調に不安のある'])],
  ['recruit-entry', [390, 1440], async (p) => p.evaluate(LINES, ['フォークリフト（技能'])],
  ['recruit-requirements', [390, 1440], async (p) => p.evaluate(LINES, ['でご応募ください'])],
  ['network', [390, 1440], async (p) => p.evaluate(LINES, ['群馬県）と新潟県新潟市方面'])],
  ['terms', [390, 1440], async (p) => p.evaluate(LINES, ['運輸省告示'])],
  ['receiving', [390, 360], async (p) => p.evaluate(() => { const s = document.querySelector('.mb-tel span'); const a = document.querySelector('.mb-tel'); return `mb-tel ${Math.round(a.getBoundingClientRect().width)}px, label ${Math.round(s.getBoundingClientRect().width)}px, font ${getComputedStyle(s).fontSize}`; })],
];
for (const [page, widths, fn] of JOBS) {
  for (const w of widths) {
    const mob = w < 768;
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.goto(base + page + '.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
    const r = await fn(p);
    console.log(`${page}@${w}: ` + (Array.isArray(r) ? r.map(([k, v]) => `\n   [${k}] ${v}`).join('') : r));
    await ctx.close();
  }
}
await b.close();
