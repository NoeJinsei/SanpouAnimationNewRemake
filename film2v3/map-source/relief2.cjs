// The relief of the "paper and forest" map -> relief2.json. The ground itself (height Z of every map unit) is the one terrain.cjs builds; here it is cut in another way:
//   tint = how high the ground lies, in flat steps (plain, foothill, mountain, ridge); lit / sh = slopes to the light and away from it, two steps each. That is the land outside the service area.
//   n0 .. n2, nl0, nl1, ns0, ns1 = the same ground, cut the same way, for the hills inside it: fewer and larger shapes, only where the ground is really high, and level round the names, the rings and the plain (Q.calm).
// node film2v3/map-source/relief2.cjs [preview.ppm]
const fs = require("fs"), src = fs.readFileSync(__dirname + "/terrain.cjs", "utf8");
const head = src.slice(0, src.indexOf("// marching squares")), fns = src.slice(src.indexOf("// marching squares"));
const cacheF = require("os").tmpdir() + "/sanpou-s4-height.bin"; // the ground takes 12 s to make: kept between runs (delete it when terrain.cjs changes)
const run = new Function("require", "__dirname", "process", "cacheF", (fs.existsSync(cacheF) ? head.slice(0, head.indexOf("// how fast the ground rises")) + "\nconst Z = new Float32Array(fs.readFileSync(cacheF).buffer.slice(0));\n" + head.slice(head.indexOf("function blur(")).split("\n")[0] : head + "\nfs.writeFileSync(cacheF, Buffer.from(Z.buffer));") + "\n" + fns + "\nreturn { Z, mask, blur, contour, rdp, W, H, X0, Y0, fbm };");
const { Z, mask, blur, contour, rdp, W, H, X0, Y0, fbm } = run(require, __dirname, { argv: [] }, cacheF);
const light = r => { const z = blur(Z, r), L = new Float32Array(W * H); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; L[i] = (z[i + 1] - z[i - 1]) * .4 + (z[i + W] - z[i - W]) * .3; } return L; };
const P = { tb: 5, tint: [20, 56], tmin: 500, far: 3.4, fl: [.85, 1.9], fmin: 340, eps: .5, ...JSON.parse(process.env.P || "{}") };
const inn = p => p.some(q => q[1] > 330 && q[1] < 990 && q[0] > -420 && q[0] < 760), smp = p => { const h = p.length >> 1; return rdp(p.slice(0, h + 1), P.eps).slice(0, -1).concat(rdp(p.slice(h).concat([p[0]]), P.eps).slice(0, -1)); };
const on = (p, m) => p.some(q => mask[(q[1] - Y0 | 0) * W + (q[0] - X0 | 0)] === m), out = {}; let n = 0;
const put = (name, f, lev, min) => { out[name] = contour(f, lev, min).filter(o => inn(o.p) && on(o.p, 1)).map(o => smp(o.p)).filter(p => p.length > 3); const c = out[name].reduce((a, b) => a + b.length, 0); n += c; console.log(name, out[name].length, c); };
const ZT = blur(Z, P.tb), srt = Array.from(ZT.filter((v, i) => mask[i])).sort((a, b) => a - b); console.log("height at 10 .. 90 %", [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => srt[srt.length * i / 10 | 0].toFixed(1)).join(" "), "top", srt[srt.length - 1].toFixed(1));
P.tint.forEach((h, i) => { put("t" + i, ZT, h, P.tmin); });
const LF = light(P.far), neg = a => a.map(v => -v);
P.fl.forEach((l, i) => { put("lit" + i, LF, l, P.fmin); put("sh" + i, neg(LF), l, P.fmin); });
// the hills of the service area
const Q = {
  b: 3, b0: 4, lev: [13, 32, 60], hmin: 300, l: 3.4, sl: [.6, 1.6], lmin: 260,
  /* level ground [x, y, half width, half height]: 新潟市方面, 群馬 and what lies west of its ring, the plain of 栃木 in two pieces, the low hills of 茨城, 埼玉 and the road through it, 神奈川 and the city */
  calm: [[366, 566, 58, 15], [450, 678, 34, 15], [408, 672, 14, 14], [556, 672, 66, 50], [534, 630, 24, 18], [602, 645, 46, 60], [578, 590, 22, 22], [612, 570, 30, 40], [414, 742, 30, 20], [442, 722, 24, 40], [408, 842, 34, 28], [424, 792, 50, 36], [484, 812, 34, 34]],
  ...JSON.parse(process.env.Q || "{}")
};
const ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const calm = blur(Float32Array.from(mask, v => v === 2 ? 1 : 0), 6).map(v => Math.max(0, Math.min(1, (v - .02) / .1))); // they end a little outside the border, where the drawing cuts them
for (const c of Q.calm) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; calm[i] = Math.min(calm[i], ease((Math.hypot((x + X0 - c[0]) / c[2], (y + Y0 - c[1]) / c[3]) - .7) / .6)); }
const ZN = blur(Z, Q.b).map((v, i) => v * calm[i]), LN = light(Q.l).map((v, i) => v * calm[i] * ease(ZN[i] / Q.lev[0] - .8));
const near = (name, f, lev, min) => { out[name] = contour(f, lev, min).filter(o => inn(o.p) && on(o.p, 2)).map(o => smp(o.p)).filter(p => p.length > 3); const c = out[name].reduce((a, b) => a + b.length, 0); n += c; console.log(name, out[name].length, c); };
Q.lev.forEach((l, i) => near("n" + i, i ? ZN : blur(ZN, Q.b0), l, Q.hmin)); Q.sl.forEach((l, i) => { near("nl" + i, LN, l, Q.lmin); near("ns" + i, neg(LN), l, Q.lmin); });
fs.writeFileSync(__dirname + "/relief2.json", JSON.stringify(out)); console.log("points", n);
