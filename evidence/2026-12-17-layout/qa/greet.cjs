// Compare the visible text (whitespace removed) of a section across current / draft6 / draft7.
// Usage: node greet.cjs <page.html> <sectionId>
const fs = require('fs'); const R = 'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/';
const [page, id] = process.argv.slice(2);
const g = v => { const s = fs.readFileSync(R + v + '/' + page, 'utf8'); const m = s.match(new RegExp('<(section|table|ul|div)[^>]*id="' + id + '"[\\s\\S]*?</section>')); return m ? m[0].replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, '') : ''; };
const a = g('current'), b = g('draft6'), c = g('draft7');
console.log('lengths', a.length, b.length, c.length, 'current==draft6', a === b, 'draft6==draft7', b === c);
const diff = (x, y) => { let i = 0; while (i < x.length && x[i] === y[i]) i++; return i < Math.max(x.length, y.length) ? [i, x.slice(Math.max(0, i - 15), i + 30), y.slice(Math.max(0, i - 15), i + 30)] : null; };
console.log('current vs draft7 first difference:', diff(a, c));
