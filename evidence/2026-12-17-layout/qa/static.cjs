// Static QA on draft7: (1) every internal link resolves to a file and, for #id, to an element;
// (2) the words: each page's text blocks in draft7 are the same multiset as draft6 (this round moved blocks and
// changed classes only), and every block that draft6 shared word for word with the untouched site copy
// (`current`) is still there; (3) the company's greeting on company.html is the same as in `current`.
// Usage: node static.cjs   (writes static.json next to it)
const fs = require('fs'), path = require('path');
const ROOT = 'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/';
const files = fs.readdirSync(ROOT + 'draft7').filter(f => f.endsWith('.html')).sort();
const read = (v, f) => { try { return fs.readFileSync(ROOT + v + '/' + f, 'utf8'); } catch (e) { return null; } };
const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
function blocks(html) {
  let s = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/[\s\S]*?<body[^>]*>/, '');
  s = s.replace(/<\/(p|li|h[1-6]|div|tr|dt|dd|section|th|td|figcaption|caption|label|legend|a|button|summary)>/g, '\n').replace(/<br\s*\/?>/g, '');
  return decode(s.replace(/<[^>]+>/g, '')).split('\n').map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
}
const out = { links: [], text: {}, greeting: null };
// links
const pages = {}; for (const f of files) pages[f] = read('draft7', f);
for (const f of files) {
  for (const m of pages[f].matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    let h = m[1]; if (!h || /^(https?:|tel:|mailto:)/.test(h) || h === '#') continue;
    h = h.replace(/^\//, '').replace(/\?[^#]*/, ''); let [file, id] = h.split('#'); if (file === '') file = f;
    const target = pages[file] ?? read('draft7', file);
    if (target == null && !fs.existsSync(ROOT + 'draft7/' + file)) { out.links.push([f, m[1], 'NOFILE']); continue; }
    if (id && target != null && !new RegExp('\\bid="' + id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"').test(target)) out.links.push([f, m[1], 'NOID']);
  }
}
// text
const count = a => a.reduce((m, t) => (m.set(t, (m.get(t) || 0) + 1), m), new Map());
for (const f of files) {
  const d6 = count(blocks(read('draft6', f))), d7 = count(blocks(pages[f])), cur = read('current', f) ? count(blocks(read('current', f))) : new Map();
  const added = [], removed = [];
  for (const [t, n] of d7) if ((d6.get(t) || 0) < n) added.push(t);
  for (const [t, n] of d6) if ((d7.get(t) || 0) < n) removed.push(t);
  let sharedWithCurrent = 0, lost = [];
  for (const [t] of d6) if (cur.has(t)) { sharedWithCurrent++; if (!d7.has(t)) lost.push(t); }
  out.text[f] = { blocks: [...d7.values()].reduce((a, b) => a + b, 0), added, removed, sharedWithCurrent, lostFromCurrent: lost };
}
// the greeting (代表挨拶), the company's own text
const greet = v => { const s = read(v, 'company.html'); const m = s.match(/<section[^>]*id="message"[\s\S]*?<\/section>/); return m ? blocks(m[0]).join('\n') : null; };
const g6 = greet('current'), g7 = greet('draft7');
out.greeting = { found: !!g7, sameAsCurrent: g6 === g7, chars: g7 ? g7.length : 0 };
fs.writeFileSync(path.join(__dirname, 'static.json'), JSON.stringify(out, null, 1));
const changed = Object.entries(out.text).filter(([, r]) => r.added.length || r.removed.length || r.lostFromCurrent.length);
console.log('broken links:', out.links.length, out.links.slice(0, 10));
console.log('pages with text changes vs draft6:', changed.length, changed.map(([f, r]) => f + ' +' + r.added.length + ' -' + r.removed.length + ' lost' + r.lostFromCurrent.length).join(', '));
console.log('greeting', JSON.stringify(out.greeting));
