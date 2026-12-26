// builds the relief of the map: real ranges (lat, lon), rain erosion, light from the upper left, cut into flat tones. Out: relief.json + preview ppm
const fs = require("fs"), X0 = -740, Y0 = -150, W = 1520, H = 1140; // 1 cell = 1 map unit
const A = process.argv.slice(2);
const src = fs.readFileSync(__dirname + "/s4-v2.js", "utf8");
const lines = src.split("\n"), ARC = eval(lines[16].replace(/^\s*var ARC =/, "").replace(/,\s*$/, "")), POLY = eval(lines[17].replace(/^\s*POLY =/, "").replace(/,\s*$/, ""));
const pts = s => { const a = s.split(" ").map(Number), o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
const arc = ARC.map(s => pts(s.slice(1)));
const mask = new Uint8Array(W * H);
function fillPoly(p, v) { for (let y = 0; y < H; y++) { const Y = y + Y0 + .5, xs = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; if ((a[1] <= Y) !== (b[1] <= Y)) xs.push(a[0] + (Y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); } xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.max(0, Math.ceil(xs[k] - X0 - .5)); x < Math.min(W, xs[k + 1] - X0 - .5); x++) mask[y * W + x] = v; } }
POLY.forEach(q => { let p = []; q[1].forEach(i => p = p.concat(i < 0 ? arc[~i].slice().reverse() : arc[i])); fillPoly(p, q[0] ? 2 : 1); });
fillPoly(pts("347 389 361 384 368 392 365 405 357 413 365 421 367 433 357 446 341 451 326 447 322 438 333 430 339 421 332 413 325 410 328 400 338 399"), 1);
// distance to the sea (chamfer)
const dist = new Float32Array(W * H).fill(1e4); for (let i = 0; i < W * H; i++) if (!mask[i]) dist[i] = 0;
for (let y = 1; y < H; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; dist[i] = Math.min(dist[i], dist[i - 1] + 1, dist[i - W] + 1, dist[i - W - 1] + 1.41, dist[i - W + 1] + 1.41); }
for (let y = H - 2; y >= 0; y--) for (let x = W - 2; x > 0; x--) { const i = y * W + x; dist[i] = Math.min(dist[i], dist[i + 1] + 1, dist[i + W] + 1, dist[i + W + 1] + 1.41, dist[i + W - 1] + 1.41); }
const xy = (la, lo) => [505.4 + (lo - 139.71) * 128, 779.1 - (la - 35.75) * 156];
// [height km, half width, lat, lon, ...]
const R = [
 [3.0, 21, 36.98,137.75, 36.75,137.77, 36.5,137.68, 36.29,137.66, 36.1,137.56], [2.8, 11, 35.93,137.85, 35.78,137.81, 35.6,137.76, 35.4,137.68, 35.2,137.6], [3.1, 17, 35.92,138.17, 35.67,138.24, 35.45,138.17, 35.2,138.08, 34.98,137.98],
 [2.7, 9, 36.12,138.32, 35.96,138.37], [2.3, 15, 35.82,138.42, 35.89,138.75, 35.87,138.95, 35.97,139.02], [1.6, 9, 35.62,139.05, 35.48,139.15, 35.46,138.98], [1.3, 8, 35.24,139.0],
 [2.4, 13, 36.25,138.6, 36.4,138.52, 36.6,138.53, 36.75,138.68], [2.0, 15, 36.77,138.75, 36.85,138.95, 37.0,139.15, 37.2,139.28, 37.42,139.35], [2.4, 14, 37.0,139.32, 36.82,139.42, 36.65,139.35], [1.9, 10, 37.14,139.97, 36.92,139.78],
 [1.8, 8, 36.56,139.18], [1.4, 6, 36.47,138.88], [.75, 4, 36.22,140.1], [1.0, 8, 36.95,140.27, 36.7,140.25, 36.45,140.2], [2.1, 13, 37.83,139.7, 38.1,139.85, 38.35,139.95], [1.8, 15, 37.68,140.2, 38.1,140.45, 38.5,140.65, 39,140.8, 39.6,140.85, 40.2,140.85, 40.7,140.85],
 [1.0, 13, 37.75,140.72, 37.3,140.68, 36.98,140.62], [2.4, 10, 36.95,138.08, 36.75,138.05], [2.3, 17, 36.25,136.77, 36.0,136.75, 35.8,136.6, 35.62,136.38], [1.6, 19, 36.2,137.15, 35.95,137.2, 35.75,137.3], [1.7, 9, 36.4,137.98, 36.2,138.05, 36.05,138.1],
 [1.3, 6, 35.42,136.4], [1.15, 7, 35.28,136.45, 35.0,136.4, 34.78,136.33], [1.8, 22, 34.45,135.95, 34.18,135.9, 34.0,135.8, 33.82,135.72], [1.6, 12, 34.3,136.15, 34.1,136.05], [1.1, 7, 35.3,135.92, 35.12,135.85], [.95, 20, 35.35,135.6, 35.25,135.2, 35.2,134.9],
 [1.35, 19, 35.35,134.5, 35.28,134.0, 35.2,133.5, 35.0,133.0, 34.7,132.4, 34.5,132, 34.35,131.4, 34.25,130.9], [1.7, 9, 35.37,133.54], [.55, 8, 37.18,136.75, 37.4,137.05], [1.2, 8, 35.02,138.97, 34.78,138.95], [.45, 9, 35.13,139.98, 35.22,140.2], [.9, 6, 37.72,138.55, 37.45,138.72], [.8, 6, 38.15,138.35, 38.25,138.42], [1.1, 7, 37.95,138.35, 38.05,138.45],
 [1.9, 10, 37.55,140.08, 37.75,140.05], [1.6, 9, 36.75,139.02, 36.65,138.95], [2.0, 10, 36.05,138.65, 36.2,138.75], [1.3, 9, 37.15,138.75, 37.35,138.95, 37.6,139.15], [1.0, 8, 34.85,137.6, 35.05,137.45], [2.0, 13, 38.6,140.1, 38.9,140.0, 39.1,140.05], [1.2, 14, 39.3,141.5, 39.7,141.6, 40.1,141.5]
].map(r => { const p = []; for (let i = 2; i < r.length; i += 2) p.push(xy(r[i], r[i + 1])); if (p.length === 1) p.push([p[0][0] + 1, p[0][1]]); return { h: r[0], w: r[1], p }; });
const FUJI = xy(35.36, 138.73);
const PL = [36.1,139.7,46, 35.95,140.2,44, 36.4,140.42,13, 36.33,139.35,20, 35.6,140.3,22, 35.65,139.4,17, 35.35,139.4,9, 35.2,136.8,24, 34.95,136.6,8, 34.7,135.55,13, 37.75,139.1,20, 37.5,138.85,13, 36.72,137.2,13, 36.55,136.6,9, 36.65,138.25,6, 36.22,137.95,6, 35.65,138.55,8, 38.3,140.98,13, 38.6,141.1,12, 38.35,140.33,8, 37.9,140.15,6, 37.5,139.9,8, 37.75,140.46,6, 37.35,140.37,7, 34.95,138.4,5, 34.75,137.9,8, 34.8,137.4,8, 35.2,136.15,14, 34.95,135.75,8, 38.85,139.88,10, 39.75,140.15,12, 39.3,140.55,8, 39.3,141.13,8, 38.95,141.12,8, 37.9,138.35,1, 34.9,134.8,9, 34.7,133.95,9]; const PLN = []; for (let i = 0; i < PL.length; i += 3) PLN.push([...xy(PL[i], PL[i + 1]), PL[i + 2]]);
// noise
let s = 77; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const PM = new Uint8Array(512).map(() => rnd() * 256), GR = Array.from({ length: 256 }, () => { const a = rnd() * 6.283; return [Math.cos(a), Math.sin(a)]; });
const N = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * f * (f * (f * 6 - 15) + 10), v = g * g * g * (g * (g * 6 - 15) + 10), h = (a, b, p, q) => { const r = GR[PM[(PM[a & 255] + b) & 255]]; return r[0] * p + r[1] * q; }; return 1.5 * ((h(i, j, f, g) * (1 - u) + h(i + 1, j, f - 1, g) * u) * (1 - v) + (h(i, j + 1, f, g - 1) * (1 - u) + h(i + 1, j + 1, f - 1, g - 1) * u) * v); };
const fbm = (x, y, o) => { let a = 1, q = 0, n = 0; for (let i = 0; i < o; i++) { q += a * N(x + i * 37.1, y - i * 19.7); n += a; a *= .5; x *= 2.03; y *= 2.03; } return q / n; };
// how fast the ground rises: the ranges, the broad uplands between them, next to nothing on the plains
const U = new Float32Array(W * H), Z = new Float32Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x; if (!mask[i]) continue; const mx = x + X0, my = y + Y0, wx = mx + 14 * fbm(mx / 46, my / 46, 3), wy = my + 14 * fbm(mx / 46 + 90, my / 46 + 50, 3); let z = 0;
  for (const r of R) { let b = 1e9; for (let k = 0; k + 1 < r.p.length; k++) { const a = r.p[k], c = r.p[k + 1], dx = c[0] - a[0], dy = c[1] - a[1], t = Math.max(0, Math.min(1, ((wx - a[0]) * dx + (wy - a[1]) * dy) / (dx * dx + dy * dy))), d = Math.hypot(wx - a[0] - dx * t, wy - a[1] - dy * t); if (d < b) b = d; } const u = b / r.w; z = Math.max(z, r.h * Math.exp(-u * u * .6)); }
  let pl = 1; for (const q of PLN) { const d = Math.hypot(wx - q[0], (wy - q[1]) * 1.05) / q[2]; if (d < 1.7) pl = Math.min(pl, Math.max(0, (d - .85) / .75)); }
  U[i] = (.012 + z * (.3 + .7 * pl) + pl * .62 * (1 + .7 * fbm(mx / 34, my / 34, 2))) * Math.min(1, .15 + dist[i] / 14);
  Z[i] = .02 * Math.min(dist[i], 60) + .5 * rnd() + 1.2 * fbm(mx / 20, my / 20, 4);
}
const RV = eval("[" + src.split("var RIVER = [")[1].split("\n  ];")[0].replace(/\], [\d.]+, [\d.]+\]/g, "]]") + "]").map(r => r[0]); RV.push([[654.5, 786.3], [623, 762], [586, 761], [544, 748]]);
for (const r of RV) for (let k = 0; k + 1 < r.length; k++) { const a = r[k], b = r[k + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2); for (let q = 0; q <= n; q++) { const x = a[0] + (b[0] - a[0]) * q / n - X0, y = a[1] + (b[1] - a[1]) * q / n - Y0; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i, j), c = (y + j | 0) * W + (x + i | 0); if (d <= 5) { U[c] = Math.min(U[c], .012 + .05 * d); Z[c] = Math.min(Z[c], .02 * Math.min(dist[c], 60) + .3 * d); } } } }
// rivers cut it down while it rises (stream power, solved from the mouths up), and the slopes creep
{
  const STEPS = +(A[0] || 75), dt = 1, KE = +(A[4] || .16), D = +(A[5] || .12), rec = new Int32Array(W * H), rl = new Float32Array(W * H), cells = []; for (let i = 0; i < W * H; i++) if (mask[i]) cells.push(i);
  const nb = [[1, 1], [-1, 1], [W, 1], [-W, 1], [W + 1, 1.414], [W - 1, 1.414], [-W + 1, 1.414], [-W - 1, 1.414]], ar = new Float32Array(W * H), ord = new Int32Array(cells.length), cnt = new Int32Array(W * H), jit = new Float32Array(W * H).map(() => .85 + .3 * rnd());
  for (let n = 0; n < STEPS; n++) {
    cnt.fill(0); for (const i of cells) { let b = 0, r = i, l = 1; for (const [o, d] of nb) { const j = i + o; if (j < 0 || j >= W * H) continue; const sl = (Z[i] - Z[j]) / d * jit[j]; if (sl > b) { b = sl; r = j; l = d; } } rec[i] = r; rl[i] = l; ar[i] = 1; if (r !== i) cnt[r]++; }
    let h = 0, t = 0; for (const i of cells) if (!cnt[i]) ord[t++] = i; while (h < t) { const i = ord[h++], r = rec[i]; if (r === i) continue; ar[r] += ar[i]; if (--cnt[r] === 0 && mask[r]) ord[t++] = r; }
    for (let q = t - 1; q >= 0; q--) { const i = ord[q], r = rec[i], up = U[i] * dt; if (r === i) { Z[i] += up; continue; } const f = KE * Math.sqrt(ar[i]) * dt / rl[i]; Z[i] = (Z[i] + up + f * (mask[r] ? Z[r] : 0)) / (1 + f); }
    const o = Z.slice(); for (const i of cells) Z[i] += D * (o[i + 1] + o[i - 1] + (o[i + W] || 0) + (o[i - W] || 0) - 4 * o[i]);
  }
  const fd = (x, y) => Math.hypot(x + X0 - FUJI[0], y + Y0 - FUJI[1]); for (const i of cells) { const d = fd(i % W, i / W | 0); if (d < 36) Z[i] = Math.max(Z[i] * Math.min(1, d / 36), 62 * Math.pow(Math.max(0, 1 - d / 27), 1.7) * (1 + .07 * Math.sin(Math.atan2(i / W + Y0 - FUJI[1], i % W + X0 - FUJI[0]) * 9 + d * .15))); }
  let mx = 0; for (const i of cells) mx = Math.max(mx, Z[i]); console.log("top", mx);
}
function blur(a, r) { let b = a; const k = []; let q = 0; const n = Math.ceil(r * 2.6); for (let i = -n; i <= n; i++) { const v = Math.exp(-i * i / 2 / r / r); k.push(v); q += v; } for (const st of [1, W]) { const o = new Float32Array(W * H); for (let i = 0; i < W * H; i++) { let t = 0; for (let j = -n; j <= n; j++) { const p = i + j * st; t += k[j + n] * (p >= 0 && p < W * H ? b[p] : 0); } o[i] = t / q; } b = o; } return b; }
const Zs = blur(Z, +(A[3] || 1.6)), B = Zs, L = new Float32Array(W * H);
for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x, gx = (Zs[i + 1] - Zs[i - 1]) / 2, gy = (Zs[i + W] - Zs[i - W]) / 2; L[i] = (gx * .8 + gy * .6); }
const CALM = eval(fs.readFileSync(__dirname + "/calm.json", "utf8")); const calm = new Float32Array(W * H).fill(1);
for (const c of CALM) for (let y = c[1] - c[3] - 40 - Y0 | 0; y < c[1] + c[3] + 40 - Y0; y++) for (let x = c[0] - c[2] - 40 - X0 | 0; x < c[0] + c[2] + 40 - X0; x++) { const u = (x + X0 - c[0]) / (c[2] + 16), v = (y + Y0 - c[1]) / (c[3] + 16), d = Math.sqrt(u * u + v * v) + .12 * fbm(x / 9, y / 9, 2), t = Math.max(0, Math.min(1, (d - .75) / .5)); calm[y * W + x] = Math.min(calm[y * W + x], t * t * (3 - 2 * t)); }
for (let i = 0; i < W * H; i++) L[i] *= calm[i];
const F = { lit: L, shade: L.map(v => -v), high: B };
// marching squares
function contour(f, lev, min) {
  const seg = new Map(), out = []; const key = (a, b) => a * 2 + b; const P = {};
  const e = (i, h) => h ? (P[i * 2 + 1] = [(i % W) + X0 + .5, (i / W | 0) + Y0 + .5 + (lev - f[i]) / (f[i + W] - f[i])], i * 2 + 1) : (P[i * 2] = [(i % W) + X0 + .5 + (lev - f[i]) / (f[i + 1] - f[i]), (i / W | 0) + Y0 + .5], i * 2);
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) { const i = y * W + x, c = (f[i] > lev) | (f[i + 1] > lev) << 1 | (f[i + W + 1] > lev) << 2 | (f[i + W] > lev) << 3; if (!c || c === 15) continue; const t = () => e(i, 0), r = () => e(i + 1, 1), b = () => e(i + W, 0), l = () => e(i, 1), add = (a, z) => { seg.set(a, z); };
    switch (c) { case 1: add(l(), t()); break; case 2: add(t(), r()); break; case 3: add(l(), r()); break; case 4: add(r(), b()); break; case 5: add(l(), t()); add(r(), b()); break; case 6: add(t(), b()); break; case 7: add(l(), b()); break; case 8: add(b(), l()); break; case 9: add(b(), t()); break; case 10: add(t(), r()); add(b(), l()); break; case 11: add(b(), r()); break; case 12: add(r(), l()); break; case 13: add(r(), t()); break; case 14: add(t(), l()); break; } }
  while (seg.size) { const st = seg.keys().next().value; let k = st, p = []; while (seg.has(k)) { p.push(P[k]); const n = seg.get(k); seg.delete(k); k = n; } if (k !== st || p.length < 6) continue; let a = 0, on = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; const m = mask[(p[i][1] - Y0 | 0) * W + (p[i][0] - X0 | 0)]; if (m) on++; } a = Math.abs(a / 2); if (a < min || !on) continue; out.push({ a, p }); }
  return out;
}
function rdp(p, e) { const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1; const st = [[0, p.length - 1]]; while (st.length) { const [a, b] = st.pop(); let m = 0, k = -1; const dx = p[b][0] - p[a][0], dy = p[b][1] - p[a][1], l = Math.hypot(dx, dy); for (let i = a + 1; i < b; i++) { const d = l < 1e-6 ? Math.hypot(p[i][0] - p[a][0], p[i][1] - p[a][1]) : Math.abs((p[i][0] - p[a][0]) * dy - (p[i][1] - p[a][1]) * dx) / l; if (d > m) { m = d; k = i; } } if (m > e) { keep[k] = 1; st.push([a, k], [k, b]); } } return p.filter((_, i) => keep[i]); }
const cfg = [["lit1", F.lit, +(A[1] || .8), +(A[6] || 40)], ["lit2", F.lit, +(A[2] || 2.1), +(A[7] || 26)], ["sh1", F.shade, +(A[1] || .8), +(A[6] || 40)], ["sh2", F.shade, +(A[2] || 2.1), +(A[7] || 26)]], res = {}; let total = 0;
for (const [n, f, l, m] of cfg) { const c = contour(f, l, m); res[n] = c.map(o => { const h = o.p.length >> 1, q = rdp(o.p.slice(0, h + 1), .5).slice(0, -1).concat(rdp(o.p.slice(h).concat([o.p[0]]), .5).slice(0, -1)); return q; }).filter(q => q.length > 3); const k = res[n].reduce((a, b) => a + b.length, 0); total += k; console.log(n, res[n].length, k); }
{ const Z2 = 2, x0 = -100 - X0, y0 = 400 - Y0, w = 800, h = 580, o = Buffer.alloc(w * h * 3); const T = { 0: [18, 58, 109], 1: [79, 112, 164], 2: [227, 236, 248] }, l1 = +(A[1] || .8), l2 = +(A[2] || 2.1); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y + y0) * W + x + x0, m = mask[i], v = L[i], k = m ? (v > l2 ? 40 : v > l1 ? 16 : v < -l2 ? -30 : v < -l1 ? -14 : 0) : 0; for (let c = 0; c < 3; c++) o[(y * w + x) * 3 + c] = Math.max(0, Math.min(255, T[m][c] + k * (m === 2 ? .6 : 1))); } if (A[8]) fs.writeFileSync(__dirname + "/p.ppm", Buffer.concat([Buffer.from(`P6 ${w} ${h} 255\n`), o])); }
fs.writeFileSync(__dirname + "/relief.json", JSON.stringify(res)); console.log("points", total);
// the other land: few, large ridges, nothing small. A ridge = ground that stands above the broad land round it; its crest cuts it into a side to the light and a side in shade, two flat shapes with one common edge
const FAR = eval(process.env.FAR || "[4.2,28,.3,220,.7]"), Zf = blur(Z, FAR[0]), Zw = blur(Z, FAR[1]), fl = new Float32Array(W * H), fs2 = new Float32Array(W * H);
for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x, g = ((Zf[i + 1] - Zf[i - 1]) * .8 + (Zf[i + W] - Zf[i - W]) * .6) / 2, up = (Zf[i] - Zw[i] - FAR[2]) * .12; fl[i] = Math.min(g, up); fs2[i] = Math.min(-g, up); }
const far = {}; for (const [n, f] of [["lit", fl], ["sh", fs2]]) { far[n] = contour(f, .0001, FAR[3]).filter(o => o.p.some(q => mask[(q[1] - Y0 | 0) * W + (q[0] - X0 | 0)] === 1)).map(o => { const h = o.p.length >> 1; return rdp(o.p.slice(0, h + 1), FAR[4]).slice(0, -1).concat(rdp(o.p.slice(h).concat([o.p[0]]), FAR[4]).slice(0, -1)); }); console.log("far", n, far[n].length, far[n].reduce((a, b) => a + b.length, 0)); }
// and which pieces of the fine relief lie on the service area
far.near = {}; for (const n in res) far.near[n] = res[n].map((p, i) => p.some(q => mask[(q[1] - Y0 | 0) * W + (q[0] - X0 | 0)] === 2) ? i : -1).filter(i => i >= 0);
fs.writeFileSync(__dirname + "/relief-far.json", JSON.stringify(far));
