// node hero-final/build.mjs [--site=website-final]
// Joins the approved film (film2v3) into one script and one stylesheet, and writes index.html, the stand-alone page. No library, nothing installed.
//   assets/js/hero-film.js   all scripts of film2v3/hero.html, in its order, without comments and spare white space. Not one name is changed.
//   assets/css/hero.css      the hero's rules, last word only: the site's hero, the owner's words-and-patch rules, the film's own, the still, print
//   assets/css/page.css      only for index.html here: the site's tokens, base and button (a real page brings its own site.css)
// --site copies script, stylesheet, fonts and stills into that folder's assets, and the markup into its index.html (between the two shared:hero comments).
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)), root = path.join(here, ".."), read = f => fs.readFileSync(path.join(root, f), "utf8").replace(/\r\n/g, "\n"), save = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const FILM = "film2v3", NAME = "Sanpou hero film, latest version (2026-12-27: film 2, version 3, round 4)";

/* ---------- the script ---------- */
const WORD = /[\w$\u0080-\uffff]/, BEFORE_RE = /[(,=:[!&|?{};+\-*%~^<>]$/, KEY = /(^|[^\w$.])(return|typeof|case|in|of|delete|void|throw|new|else|do|instanceof)$/;
export function tokens(s) {
  const out = []; let i = 0, gap = "", last = ""; const push = (k, v) => { out.push({ k, v, gap }); gap = ""; last = v; };
  const str = q => { let j = i + 1; while (s[j] !== q) j += s[j] === "\\" ? 2 : 1; return s.slice(i, j + 1); };
  while (i < s.length) {
    const c = s[i], d = s[i + 1];
    if (/\s/.test(c)) { if (c === "\n") gap = "\n"; else if (!gap) gap = " "; i++; continue; }
    if (c === "/" && d === "/") { while (i < s.length && s[i] !== "\n") i++; continue; }
    if (c === "/" && d === "*") { const e = s.indexOf("*/", i + 2) + 2; if (e < 2) throw Error("open comment"); if (s.slice(i, e).includes("\n")) gap = "\n"; else if (!gap) gap = " "; i = e; continue; }
    if (c === '"' || c === "'") { const v = str(c); if (v.includes("\n")) throw Error("open string " + v.slice(0, 60)); push("s", v); i += v.length; continue; }
    if (c === "`") throw Error("template strings are not handled");
    if (c === "/" && (!last || BEFORE_RE.test(last) || KEY.test(last))) { let j = i + 1, set = false; while (s[j] !== "/" || set) { if (s[j] === "\n") throw Error("open expression"); if (s[j] === "\\") j++; else if (s[j] === "[") set = true; else if (s[j] === "]") set = false; j++; } j++; while (/[a-z]/.test(s[j] || "")) j++; push("r", s.slice(i, j)); i = j; continue; }
    if (WORD.test(c) || c === "." && /\d/.test(d || "")) { const m = /^(?:0[xX][\da-fA-F]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[\w$\u0080-\uffff]+)/.exec(s.slice(i, i + 200))[0]; push("w", m); i += m.length; continue; }
    const two = s.slice(i, i + 2); if (two === "++" || two === "--") { push("p", two); i += 2; continue; }
    push("p", c); i++;
  }
  return out;
}
function squeeze(s) {
  let o = "", p = null;
  for (const t of tokens(s)) {
    let g = ""; const a = p && p.v, b = t.v;
    if (p && t.gap) {
      if (t.gap === "\n" && !(p.k === "p" && /^[{(\[;,:?=&|<>*%^~!+\-]$/.test(a)) && !(t.k === "p" && /^[)\];,:?=&|*%^.}]$/.test(b))) g = "\n";      /* a line end that may be the end of a statement stays */
      else if (/[\w$\u0080-\uffff.]$/.test(a) && /^[\w$\u0080-\uffff]/.test(b) || /\d$/.test(a) && b[0] === "." || /[+\-]$/.test(a) && /^[+\-]/.test(b) || p.k === "r" || t.k === "r" || a === "/" || b === "/") g = p.k === "s" || t.k === "s" ? "" : " ";
    }
    o += g + b; p = t;
  }
  return o;
}
const files = [...read(FILM + "/hero.html").matchAll(/<script src="js\/([^"]+)"/g)].map(m => m[1]); if (files.length !== 23) throw Error("23 scripts expected, found " + files.length);
/* two small changes for a real page, each of which must find its place: the film rests while the site's full-screen menu lies over it (as the hero before it did) */
const PAGE = [
  ["return playing && inView && !document.hidden && !hold && !dead;", 'return playing && inView && !document.hidden && !hold && !dead && !document.documentElement.classList.contains("drawer-open");'],
  ['document.addEventListener("visibilitychange", function () {', 'new MutationObserver(function () { kick(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });\n  document.addEventListener("visibilitychange", function () {'],
];
const js = `/* ${NAME}. Built from ${FILM}/js by hero-final/build.mjs: do not edit */\n` + files.map(f => {
  let s = read(`${FILM}/js/${f}`); if (f === "player.js") for (const [a, b] of PAGE) { if (s.split(a).length !== 2) throw Error("player.js has changed: " + a); s = s.replace(a, () => b); }
  /* the still is painted first, then the film starts: its first picture takes the processor a few tenths of a second. A page that is painted already starts at once */
  if (f === "player.js") { s = s.trim().replace(/^[\s\S]*?(?=\(function \(\) \{\n  "use strict";)/, ""); if (!/^\(function \(\) \{/.test(s) || !/\}\)\(\);$/.test(s)) throw Error("player.js has another shape"); s = "window.F2Wait=1;(function (go) { if (!window.F2Wait || performance.getEntriesByType && performance.getEntriesByType(\"paint\").length) go(); else requestAnimationFrame(function () { setTimeout(go, 0); }); })" + s.replace(/\(\);$/, ";"); }
  return squeeze(s) + ";";
}).join("\n") + "\n";
new Function(js); save(path.join(here, "assets/js/hero-film.js"), js);

/* ---------- the stylesheets ---------- */
function rules(css, media = "") {
  const out = []; css = css.replace(/\/\*[\s\S]*?\*\//g, ""); let i = 0;
  while (true) {
    const a = css.indexOf("{", i); if (a < 0) break; let n = 1, j = a + 1; while (n) { if (css[j] === "{") n++; else if (css[j] === "}") n--; j++; }
    const head = css.slice(i, a).trim().replace(/\s+/g, " "), body = css.slice(a + 1, j - 1); i = j;
    if (/^@media/.test(head)) out.push(...rules(body, (media ? media + " && " : "") + head)); else out.push({ media, sel: head, d: /^@font-face/.test(head) ? [["", body.trim().replace(/\s+/g, " ")]] : body.split(/;(?![^(]*\))/).map(x => x.trim().replace(/\s+/g, " ")).filter(Boolean).map(x => { const k = x.indexOf(":"); return [x.slice(0, k).trim(), x.slice(k + 1).trim()]; }) });
  }
  return out;
}
const split = s => { const o = [""]; let n = 0; for (const c of s) { if (c === "(") n++; else if (c === ")") n--; if (c === "," && !n) o.push(""); else o[o.length - 1] += c; } return o; };      /* at the commas outside brackets */
/* a value that the same selector gives again later, in the same or in no media query, never shows: it goes. (#a#a is stronger than #a wherever it stands) */
function lastWord(L) {
  const base = s => s.replace("#sanpou-journey#sanpou-journey", "#sanpou-journey"), imp = v => /!important/.test(v);
  L.forEach((r, i) => { r.d = r.d.filter(([p, v]) => !p || !L.some((q, k) => q !== r && (!q.media || q.media === r.media) && base(q.sel) === base(r.sel) && q.sel.length >= r.sel.length && (k > i || q.sel.length > r.sel.length) && q.d.some(e => e[0] === p && imp(e[1]) >= imp(v)))); });
  return L.filter(r => r.d.length);
}
function print(L) {
  let o = "", m = ""; const min = s => s.replace(/\s*([,>~])\s*/g, "$1");
  for (const r of L) { if (r.media !== m) { if (m) o += "}\n"; if (r.media) o += r.media + " {\n"; m = r.media; } o += /^@font-face/.test(r.sel) ? `@font-face{${r.d[0][1]}}\n` : min(r.sel) + "{" + r.d.map(([p, v]) => p + ":" + v.replace(/,\s+/g, ",")).join(";") + "}\n"; }
  return o + (m ? "}\n" : "");
}
const site = read("original/site/site.css"), part = n => { const a = site.indexOf(`/* ==== css-src/${n}`), b = site.indexOf("/* ==== css-src/", a + 9); return site.slice(a, b < 0 ? undefined : b); };
const DEAD = /\.hc-scrim-sign|\.sjx-stage/;      /* the second wash and the old drawing's box: not in the markup any more */
let hero = rules(part("40-hero.css")).filter(r => !/scripting: none/.test(r.media) || /^#sanpou-journey \.hc-bottom$/.test(r.sel));      /* without JavaScript the hero keeps its height: the still is there */
hero = hero.concat(rules(read("round2/css/hero-copy.css")), rules(read("round2/css/light/patch-faint.css")), rules(read(FILM + "/css/hero.css")).filter(r => r.sel !== "body" && !/\.no-film/.test(r.sel)));
hero.forEach(r => { r.sel = split(r.sel).map(s => s.trim()).filter(s => !DEAD.test(s)).join(", "); }); hero = hero.filter(r => r.sel);
const add = f => rules(fs.readFileSync(path.join(here, "src", f), "utf8"));
hero = lastWord(hero.concat(add("still.css"), add("last.css"))); const fonts = add("fonts.css");
save(path.join(here, "assets/css/hero.css"), `/* ${NAME}: the hero's styles. Built by hero-final/build.mjs: do not edit. Uses the site's tokens and its .btn, .btn-row, .nw */\n` + print(fonts) + print(hero));
const used = /^(:root|\*|html|body|h1|p\b|a\b|img|button|\[hidden\]|:focus-visible|\.nw|\.btn(-row)?(?![-\w])|ul|ol|h1, h2)/;
save(path.join(here, "assets/css/page.css"), "/* only for the stand-alone page: the site's own tokens, base and button (from site.css). A page of the site does not need it */\n" + print(rules(part("00-tokens.css") + part("10-base.css") + part("20-components.css")).filter(r => used.test(r.sel))) + "body{padding:0}\n");

/* ---------- the page ---------- */
const markup = fs.readFileSync(path.join(here, "src/hero.html"), "utf8").replace(/\r\n/g, "\n").trim();
const FONTS = ["mincho-700", "sans-400", "sans-700"].map(f => `<link rel="preload" href="assets/fonts/hero-${f}.woff2" as="font" type="font/woff2" crossorigin>`).join("\n");
save(path.join(here, "index.html"), `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<link rel="icon" href="data:,">
<title>${NAME}</title>
${FONTS}
<link rel="stylesheet" href="assets/css/page.css">
<link rel="stylesheet" href="assets/css/hero.css">
<script src="assets/js/hero-film.js" defer></script>
</head>
<body>
${markup.replace(/href="(\w+\.html)"/g, 'href="../website-final/$1"')}
</body>
</html>
`);
const kb = f => (fs.statSync(f).size / 1024).toFixed(0) + " KB"; console.log("hero-film.js", kb(path.join(here, "assets/js/hero-film.js")), "from", (files.reduce((a, f) => a + read(`${FILM}/js/${f}`).length, 0) / 1024).toFixed(0) + " KB;", "hero.css", kb(path.join(here, "assets/css/hero.css")), "page.css", kb(path.join(here, "assets/css/page.css")));

const to = (process.argv.find(a => a.startsWith("--site=")) || "").slice(7);
if (to) {
  const S = path.resolve(root, to); if (!S.startsWith(path.resolve(root))) throw Error("only a folder of this project");
  fs.copyFileSync(path.join(here, "assets/js/hero-film.js"), path.join(S, "assets/js/hero-film.js")); fs.copyFileSync(path.join(here, "assets/css/hero.css"), path.join(S, "assets/css/hero.css"));
  for (const d of ["fonts", "img"]) for (const f of fs.readdirSync(path.join(here, "assets", d))) if (/^hero-/.test(f)) fs.copyFileSync(path.join(here, "assets", d, f), path.join(S, "assets", d, f));
  const f = path.join(S, "index.html"), h = fs.readFileSync(f, "utf8"), a = "<!-- shared:hero -->", b = "<!-- /shared:hero -->", x = h.indexOf(a), y = h.indexOf(b); if (x < 0 || y < x) throw Error("no place for the hero in " + f);
  const nl = h.includes("\r\n") ? "\r\n" : "\n"; fs.writeFileSync(f, h.slice(0, x + a.length) + nl + markup.replace(/\n/g, nl) + nl + h.slice(y)); console.log("put into", to);
}
