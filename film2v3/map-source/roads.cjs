// The four courses as one even curve each: straight out of the head office, then a turn that only ever tightens and eases slowly, always the same way round (clockwise).
// A road = its start, its first heading, its length and how sharply it turns at evenly spaced points of it (s4.js runs along it). Found here from the points it must pass. -> roads.json
const fs = require("fs"), RAD = Math.PI / 180, N = 11, Q = .5;
/* start x, y, heading; points to pass [x, y, weight]; the end [x, y]; heading at the end; tail = how strongly the road must run straight into its last place; tightest radius allowed */
const WANT = JSON.parse(fs.readFileSync(__dirname + "/roads-want.json", "utf8"));
function go(w, v) { const S = v[N], P = [[w.s[0], w.s[1], w.s[2] * RAD]]; let [x, y] = w.s, h = w.s[2] * RAD; const n = Math.round(S / Q), ds = S / n; for (let i = 0; i < n; i++) { const u = (i + .5) / n * (N - 1), j = Math.min(N - 2, u | 0), k = v[j] + (v[j + 1] - v[j]) * (u - j); h += k * ds / 2; x += Math.cos(h) * ds; y += Math.sin(h) * ds; h += k * ds / 2; P.push([x, y, h]); } return P; }
function res(w, v) {
  const P = go(w, v), e = P[P.length - 1], r = [], L = v[N] / (N - 1), m = 1 / w.r;
  for (const q of w.via) { let b = 1e9, c = null; for (const p of P) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < b) { b = d; c = p; } } const W = q[2] || 1; r.push((c[0] - q[0]) * W, (c[1] - q[1]) * W); }
  r.push((e[0] - w.e[0]) * 3, (e[1] - w.e[1]) * 3); if (w.h !== undefined) r.push((e[2] - w.h * RAD) * 12);
  r.push(v[0] * 900); if (w.tail) r.push(v[N - 1] * 1000 * w.tail); for (let i = 1; i < N - 1; i++) r.push((v[i + 1] - 2 * v[i] + v[i - 1]) * 420 * (w.even || 1)); for (let i = 1; i < N; i++) r.push((v[i] - v[i - 1]) * 60);
  for (let i = 0; i < N; i++) { r.push(Math.min(0, v[i]) * 6000); r.push(Math.max(0, v[i] - m) * 6000); } return r;
}
function solve(w) {
  let v = Array(N).fill(.006).concat([w.len]), lam = 1, R = res(w, v), c = R.reduce((a, b) => a + b * b, 0);
  for (let it = 0; it < 400; it++) { const J = v.map((_, j) => { const d = j === N ? .02 : 1e-6, u = v.slice(); u[j] += d; return res(w, u).map((q, i) => (q - R[i]) / d); }), n = v.length, A = [], g = []; for (let i = 0; i < n; i++) { A.push([]); for (let j = 0; j < n; j++) A[i].push(J[i].reduce((a, q, k) => a + q * J[j][k], 0)); g.push(-J[i].reduce((a, q, k) => a + q * R[k], 0)); }
    const M = A.map((r, i) => r.map((q, j) => i === j ? q * (1 + lam) + 1e-9 : q).concat([g[i]])); for (let i = 0; i < n; i++) { let p = i; for (let k = i; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; for (let k = 0; k < n; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; } }
    const u = v.map((q, i) => q + M[i][n] / M[i][i]), R2 = res(w, u), c2 = R2.reduce((a, b) => a + b * b, 0); if (c2 < c) { v = u; R = R2; if (c - c2 < 1e-9) break; c = c2; lam = Math.max(1e-6, lam / 3); } else { lam *= 4; if (lam > 1e12) break; } }
  return v;
}
const out = {}; for (const id in WANT) { const w = WANT[id], v = solve(w), P = go(w, v), near = q => { let b = 1e9, i0 = 0; P.forEach((p, i) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < b) { b = d; i0 = i; } }); return P[i0]; };
  out[id] = [w.s[0], w.s[1], w.s[2], +v[N].toFixed(2), v.slice(0, N).map(k => +(Math.max(0, k) * 1000).toFixed(2))]; const e = P[P.length - 1];
  console.log(id, "length", v[N].toFixed(1), "tightest radius", (1 / Math.max(...v.slice(0, N))).toFixed(1), "end", e.slice(0, 2).map(q => q.toFixed(1)).join(","), "heading", (e[2] / RAD).toFixed(0), "| passes", w.via.map(q => near(q).slice(0, 2).map(a => a.toFixed(1)).join(",")).join("  "), "| x at y 712:", (P.filter(p => Math.abs(p[1] - 712) < .4).map(p => p[0].toFixed(1))[0]), "| turn /1000:", out[id][4].join(" ")); }
fs.writeFileSync(__dirname + "/roads.json", JSON.stringify(out));
