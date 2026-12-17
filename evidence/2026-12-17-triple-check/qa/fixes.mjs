// Every confirmed row of confirmed.json present in a draft: markup rows by exact strings, CSS rows measured.
//   node fixes.mjs draft6 [draft5]   -> fixes-<v>.json
import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const V = process.argv[2] || 'draft6';
const D = `C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/${V}/`;
const src = (f) => fs.readFileSync(D + f, 'utf8');
const has = (f, s) => src(f).includes(s);
const res = {};
const S = {
  'consistency-01': () => /<!-- shared:mobile-bar-recruit -->[\s\S]*href="recruit-entry\.html#form-area"[\s\S]*<!-- \/shared:mobile-bar-recruit -->/.test(src('recruit-entry.html')) && !src('recruit-entry.html').includes('<!-- shared:mobile-bar -->'),
  'consistency-10+design-04': () => { const m = src('news-20260401.html').match(/<!-- shared:cta-recruit -->([\s\S]*?)<!-- \/shared:cta-recruit -->/); return !!m && m[1].includes('href="recruit.html"><span class="nw">採用情報を見る</span></a>') && !m[1].includes('business.html#faq'); },
  'design-01a': () => has('network.html', '<span class="nw">月曜日・火曜日・</span><span class="nw">金曜日は、</span>'),
  'design-03': () => has('business.html', '<span class="nw">担当者が</span><span class="nw">コストや業務効率の</span>'),
  'design-05': () => has('company.html', '<span class="nw">パワーゲート付き車など）</span>') && has('company.html', '<span class="nw">物流アウトソーシング</span>'),
  'design-09': () => has('company.html', '本社<span class="nw">（東京都板橋区）</span>'),
  'design-11a': () => /<th[^>]*><span class="nw">倉庫の種類<\/span><\/th>|<span class="nw">倉庫の種類<\/span>/.test(src('terms.html')),
  'design-10': () => has('recruit.html', '<span class="nw">要普通自動車免許</span><span class="nw">（AT限定可）／</span>'),
  'design-13': () => has('sitepolicy.html', '撮影：<span class="nw"><span lang="en">M yanagisawa</span>（2014年）</span>'),
  'proof-02': () => has('safety.html', '健康状態の確認を行い、<span class="nw">体調に不安のある</span><span class="nw">乗務員は</span>'),
  'proof-09a': () => has('network.html', '<span class="nw">群馬県）と</span>'),
  'proof-09b': () => (src('recruit-requirements.html').match(/<span class="nw">平日 9:00〜17:00）で<\/span>/g) || []).length === 2,
  'proof-09c': () => has('terms.html', '運輸省告示第575号、</span>'),
  'proof-03': () => has('recruit-entry.html', '<span class="nw">フォークリフト</span><span class="nw">（技能講習修了）</span>'),
  'consistency-04': () => has('reasons.html', '<figcaption>新潟県新潟市方面への幹線輸送で利用する'),
  'consistency-02': () => has('receiving.html', '<span>志木に電話する</span>') && has('receiving.html', 'aria-label="志木営業所に電話する"'),
  'consistency-03': () => /関東1都6県と<\/span><span class="nw">新潟県新潟市方面の|関東1都6県と[\s\S]{0,40}新潟県新潟市方面の/.test(src('sitemap.html')),
  'facts-01': () => has('recruit-entry.html', '<span class="nw">（軽1BOX／2t／</span><span class="nw">4t／大型ウイング）の</span>'),
};
for (const k in S) { try { res[k] = { ok: !!S[k]() }; } catch (e) { res[k] = { ok: false, err: String(e) }; } }

const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
async function at(page, w, fn, arg) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 800, hasTouch: w < 800, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(`http://127.0.0.1:8791/shots/site-mock/${V}/${page}`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(300);
  const r = await p.evaluate(fn, arg); await ctx.close(); return r;
}
const lines = (e) => { const r = document.createRange(); r.selectNodeContents(e); const ys = new Set([...r.getClientRects()].map(x => Math.round(x.top))); return ys.size; };
// design-01a/b: label column width of the three 営業所 tables, label lines
const m01 = {};
for (const w of [320, 360, 390]) m01[w] = await at('network.html', w, () => [...document.querySelectorAll('.nb-spec')].map(e => e.matches('table') ? e : e.querySelector('table')).filter(Boolean).map(t => { const th = [...t.querySelectorAll('th')]; return { w: Math.round(th[0].getBoundingClientRect().width), maxLines: Math.max(...th.map(e => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size; })), ws: getComputedStyle(th[0]).whiteSpace }; }));
res['design-01b'] = { ok: Object.values(m01).every(a => a.every(t => t.maxLines === 1 && t.w >= 80 && t.ws === 'nowrap')), m: m01 };
// design-02: title offset from the card top, per page / width
const m02 = {};
for (const pg of ['business.html', 'index.html', 'news.html', 'company.html', 'fleet.html', 'safety.html', 'recruit.html', 'news-20260620.html']) for (const w of [768, 1024, 1440]) {
  m02[pg + '@' + w] = await at(pg, w, () => [...document.querySelectorAll('.link-cards')].map(ul => { const cs = [...ul.querySelectorAll('.link-card')]; const rows = {}; cs.forEach(c => { const t = Math.round(c.getBoundingClientRect().top); (rows[t] ??= []).push(Math.round(c.querySelector('.link-card-title').getBoundingClientRect().top - c.getBoundingClientRect().top)); }); return Object.values(rows); }));
}
const jc = await at('business.html', 1440, () => getComputedStyle(document.querySelector('.link-card')).justifyContent);
res['design-02'] = { ok: jc === 'flex-start' && Object.values(m02).every(g => g.every(rows => rows.every(r => new Set(r).size === 1))), justify: jc, m: m02 };
// design-06: gap between the 代表挨拶 h2 and the message heading
const m06 = {};
for (const w of [390, 768, 1024, 1440]) m06[w] = await at('company.html', w, () => Math.round(document.querySelector('.co-message-body .message-catch').getBoundingClientRect().top - document.querySelector('#message-title').getBoundingClientRect().bottom));
res['design-06'] = { ok: m06[390] <= 32 && m06[768] <= 48, m: m06 };
// design-07: history year heads
const m07 = {};
for (const w of [320, 390, 768]) m07[w] = await at('company.html', w, () => [...document.querySelectorAll('.co-history .co-y')].map(e => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size; }));
res['design-07'] = { ok: Object.values(m07).every(a => a.every(n => n === 1)), m: m07 };
// design-08: footer nav links on one line
const m08 = {};
for (const w of [1024, 1100, 1180, 1247, 1440]) m08[w] = await at('index.html', w, () => ({ wrapped: [...document.querySelectorAll('.ft-nav a')].filter(a => { const r = document.createRange(); r.selectNodeContents(a); return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size > 1; }).map(a => a.textContent.trim()), cols: getComputedStyle(document.querySelector('.ft-main')).gridTemplateColumns }));
res['design-08'] = { ok: Object.values(m08).every(x => x.wrapped.length === 0), m: m08 };
// design-11b: 安全管理措置 heads on one line each
const m11 = {};
for (const w of [320, 390, 768]) m11[w] = await at('privacy.html', w, () => [...document.querySelectorAll('.lg-measures th')].map(e => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size; }));
res['design-11b'] = { ok: [320, 390].every(w => m11[w].every(n => n === 1)), m: m11 };
await b.close();
fs.writeFileSync(`fixes-${V}.json`, JSON.stringify(res, null, 1));
for (const k in res) console.log(res[k].ok ? 'ok  ' : 'FAIL', k);
