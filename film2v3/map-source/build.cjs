// s4.src.js + data (coasts from coast.cjs, shelf.json made by shelf.cjs, relief2.json made by relief2.cjs, roads.json by roads.cjs) -> ../js/s4.js
const fs = require("fs"), { ARC, POLY } = require("./coast.cjs");
const CH = []; for (let i = 35; i < 127; i++) if (i !== 92 && i !== 96) CH.push(String.fromCharCode(i)); const Q = 3, M = 44;
function enc(ps) { return ps.map(p => { let x = Math.round(p[0][0] * Q), y = Math.round(p[0][1] * Q), s = x + "," + y + " "; for (const q of p.slice(1)) { const X = Math.round(q[0] * Q), Y = Math.round(q[1] * Q); while (X !== x || Y !== y) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y)) / M)), a = Math.round((X - x) / n), b = Math.round((Y - y) / n); s += CH[a + M] + CH[b + M]; x += a; y += b; } } return s; }).join("!"); }
let s = fs.readFileSync(__dirname + "/s4.src.js", "utf8");
s = s.replace("/*ARC*/", () => JSON.stringify(ARC)).replace("/*POLY*/", () => JSON.stringify(POLY));
JSON.parse(fs.readFileSync(__dirname + "/shelf.json")).forEach((l, i) => { s = s.replace("/*shelf" + i + "*/", () => JSON.stringify(enc(l))); });
const r2 = JSON.parse(fs.readFileSync(__dirname + "/relief2.json"));
s = s.replace("/*relief2*/", () => Object.keys(r2).map(k => k + ": " + JSON.stringify(enc(r2[k]))).join(",\n      ")).replace("/*roads*/", () => fs.readFileSync(__dirname + "/roads.json", "utf8"));
fs.writeFileSync((process.argv[2] || __dirname + "/../js/s4.js"), s); console.log("s4.js", s.length);
