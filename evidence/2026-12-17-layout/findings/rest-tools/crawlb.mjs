import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('C:/Users/RTX4070TI/Desktop/Logistics-Website-Animation/journey/verify/package.json');
const { chromium } = require('playwright');
const sites = JSON.parse(fs.readFileSync('sites.json')).slice(19).filter(s => !['kantou-yusou','kurume-unso','senko','tkc'].includes(s[0]));
const OUT = 'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/evidence/2026-12-17-layout/refs/_rest';
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { contact: /^(お問い?合わ?せ|お問合せ|お問い合わせ・お見積り?|CONTACT|Contact)/, news: /^(お知らせ|ニュース|新着情報|NEWS|News|トピックス|ニュースリリース|お知らせ一覧)/, privacy: /(個人情報保護方針|プライバシーポリシー|個人情報の取り?扱い|個人情報保護)/, sitemap: /^(サイトマップ|SITEMAP|Site ?map)/ };
const b = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const res = {};
const measure = () => {
  const R = el => { const b = el.getBoundingClientRect(); return { y: Math.round(b.top + scrollY), h: Math.round(b.height), x: Math.round(b.left), w: Math.round(b.width) }; };
  const vw = innerWidth;
  const hdr = document.querySelector('header') ; const ftr = [...document.querySelectorAll('footer')].pop();
  const hh = hdr ? R(hdr).h : 0;
  // title band: largest full-width block whose top is within hh+60 and height 100..1200, not header/body/html/main wrappers taller than 1200
  let band = null;
  for (const el of document.querySelectorAll('body *')) {
    const r = R(el); if (r.w < vw * .95 || r.h < 90 || r.h > 1100) continue;
    if (r.y > hh + 80 || r.y < hh - 30) continue;
    if (el.closest('header')) continue;
    const cs = getComputedStyle(el);
    const hasBg = cs.backgroundImage !== 'none' || el.querySelector('img,video,picture') || cs.backgroundColor !== 'rgba(0, 0, 0, 0)';
    if (!hasBg) continue;
    if (!band || r.h > band.h) band = { ...r, cls: (el.className || '').toString().slice(0, 40) };
  }
  const h1 = document.querySelector('h1'); const h1r = h1 ? { ...R(h1), t: h1.textContent.trim().slice(0, 30) } : null;
  const form = document.querySelector('form:not([role=search]) input:not([type=hidden]):not([type=search])');
  const formR = form ? R(form.closest('form')) : null;
  const nInputs = form ? form.closest('form').querySelectorAll('input:not([type=hidden]),textarea,select').length : 0;
  const tels = [...document.querySelectorAll('a[href^="tel:"]')].filter(a => !a.closest('header,footer,nav')).map(a => R(a).y);
  const h2 = [...document.querySelectorAll('h2')].filter(e => !e.closest('header,footer')).length;
  const ps = [...document.querySelectorAll('p,li,dd,td')].filter(p => !p.closest('header,footer,nav') && p.textContent.trim().length > 50).map(p => p.getBoundingClientRect().width);
  const pW = ps.length ? Math.round(ps.sort((a, c) => a - c)[Math.floor(ps.length / 2)]) : null;
  // two-column: is there text content starting at x > vw*0.3 while a heading sits at left?
  const h2s = [...document.querySelectorAll('h2,h3')].filter(e => !e.closest('header,footer')).slice(0, 8).map(e => Math.round(e.getBoundingClientRect().left));
  const docH = document.documentElement.scrollHeight;
  const fr = ftr ? R(ftr) : null;
  const ctaEnd = [...document.querySelectorAll('a')].filter(a => !a.closest('header,nav') && (!ftr || !ftr.contains(a)) && /contact|inquiry|toiawase|お問い?合わ?せ/.test((a.getAttribute('href') || '') + a.textContent)).map(a => R(a).y).filter(y => fr ? y > fr.y - 700 && y < fr.y : false).length > 0;
  const imgs = [...document.querySelectorAll('main img, #main img, .main img, article img')].filter(i => i.getBoundingClientRect().width > 150).length;
  const pagetop = !![...document.querySelectorAll('a,button')].find(a => /page-?top|pagetop|#top$|to-top|totop/i.test((a.getAttribute('href') || '') + ' ' + (a.className || '') + ' ' + (a.id || '')));
  const links = ftr ? null : null;
  const linkCount = [...document.querySelectorAll('main a, #main a, #contents a, .contents a')].length;
  return { docH, hh, band, h1: h1r, formY: formR ? formR.y : null, formH: formR ? formR.h : null, nInputs, telsBody: tels.slice(0, 4), h2, pW, headX: h2s, footer: fr ? { y: fr.y, h: fr.h } : null, ctaBeforeFooter: ctaEnd, imgs, pagetop, linkCount };
};
for (const [id, url] of sites) {
  res[id] = { url };
  try {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'ja-JP', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36' });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    await p.waitForTimeout(1500);
    const found = await p.evaluate((T) => {
      const o = {}; const host = location.host;
      for (const a of document.querySelectorAll('a[href]')) {
        const t = a.textContent.trim().replace(/\s+/g, ''); let u; try { u = new URL(a.href); } catch { continue; }
        if (u.host !== host || /\.pdf$/i.test(u.pathname)) continue;
        for (const [k, re] of Object.entries(T)) if (!o[k] && new RegExp(re).test(t) && u.pathname !== '/' ) o[k] = u.href.split('#')[0];
      }
      return o;
    }, Object.fromEntries(Object.entries(TYPES).map(([k, v]) => [k, v.source])));
    res[id].found = found;
    await ctx.close();
    for (const [k, u] of Object.entries(found)) {
      res[id][k] = { url: u };
      for (const [w, h, mob, tag] of [[1440, 900, false, 'pc'], [390, 844, true, 'sp']]) {
        const c2 = await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob, locale: 'ja-JP', userAgent: mob ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined });
        const q = await c2.newPage();
        try {
          await q.goto(u, { waitUntil: 'domcontentloaded', timeout: 25000 });
          await q.waitForTimeout(1200);
          await q.evaluate(async () => { for (let y = 0; y < Math.min(document.body.scrollHeight, 20000); y += 800) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } window.scrollTo(0, 0); });
          await q.waitForTimeout(400);
          res[id][k][tag] = await q.evaluate(measure);
          if (tag === 'pc') await q.screenshot({ path: `${OUT}/${id}-${k}-pc-first.jpg`, type: 'jpeg', quality: 60 });
        } catch (e) { res[id][k][tag] = { err: String(e).slice(0, 80) }; }
        await c2.close();
      }
    }
  } catch (e) { res[id].err = String(e).slice(0, 100); }
  fs.writeFileSync(`${OUT}/rest-outlines-b.json`, JSON.stringify(res, null, 1));
  console.log(id, Object.keys(res[id].found || {}).join(','), res[id].err || '');
}
await b.close();
