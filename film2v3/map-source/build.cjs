// s4.src.js + data (coasts from s4-v2.js, relief.json and relief-far.json made by terrain.cjs) -> film2v3/js/s4.js
const fs = require("fs"), old = fs.readFileSync(__dirname + "/s4-v2.js", "utf8").split("\n"), r = JSON.parse(fs.readFileSync(__dirname + "/relief.json"));
const CH = []; for (let i = 35; i < 127; i++) if (i !== 92 && i !== 96) CH.push(String.fromCharCode(i)); const Q = 3, M = 44;
function enc(ps) { return ps.map(p => { let x = Math.round(p[0][0] * Q), y = Math.round(p[0][1] * Q), s = x + "," + y + " "; for (const q of p.slice(1)) { const X = Math.round(q[0] * Q), Y = Math.round(q[1] * Q); while (X !== x || Y !== y) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y)) / M)), a = Math.round((X - x) / n), b = Math.round((Y - y) / n); s += CH[a + M] + CH[b + M]; x += a; y += b; } } return s; }).join("!"); }
const grab = n => old[n - 1].replace(/^\s*(var )?\w+ = /, "").replace(/[,;]\s*$/, "");
let s = fs.readFileSync(__dirname + "/s4.src.js", "utf8");
s = s.replace("/*ARC*/", () => grab(17)).replace("/*POLY*/", () => grab(18));
const inView = p => p.some(q => q[1] > 330 && q[1] < 990) && !(q => q[0] > 462 && q[1] > 662 && q[1] < 872)([0, 1].map(k => p.reduce((a, q) => a + q[k], 0) / p.length)) /* the Kanto plain is flat */;
JSON.parse(fs.readFileSync(__dirname + "/shelf.json")).forEach((l, i) => { s = s.replace("/*shelf" + i + "*/", () => JSON.stringify(enc(l))); });
const area = p => Math.abs(p.reduce((a, q, i) => { const b = p[(i + 1) % p.length]; return a + q[0] * b[1] - b[0] * q[1]; }, 0)) / 2;
const far = JSON.parse(fs.readFileSync(__dirname + "/relief-far.json"));
for (const k of ["lit1", "lit2", "sh1", "sh2"]) s = s.replace("/*" + k + "*/", () => JSON.stringify(enc(far.near[k].map(i => r[k][i]).filter(p => inView(p) && area(p) > 90))));   // the fine relief: the service area only
for (const k of ["lit", "sh"]) s = s.replace("/*far_" + k + "*/", () => JSON.stringify(enc(far[k].filter(p => p.some(q => q[1] > 330 && q[1] < 990)))));   // the other land: few, large ridges
fs.writeFileSync((process.argv[2] || __dirname + "/../js/s4.js"), s); console.log("s4.js", s.length);
