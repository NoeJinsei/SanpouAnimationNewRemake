/* 03 輸送: the shut doors are the truck ahead of us. The camera falls back behind it on the expressway, swings out to
   its side, and is craned up through the clouds. */
(function (root) {
  "use strict";
  var E = root.F2, P = root.F2P, V = E.V, S = root.F2S, M = P.M, T = root.F2T, DUR = T.s4 - T.s3, SP = 23, S0 = 60;
  /* the line of the road, looked up in a table (one entry a metre) */
  function X0(s) { return s < 60 ? 0 : 26 * (1 - Math.cos((s - 60) / 125)); }
  var N = 3200, OFF = 400, TX = new Float64Array(N), TC = new Float64Array(N), TS = new Float64Array(N), TY = new Float64Array(N); for (var q0 = 0; q0 < N; q0++) { var s0 = q0 - OFF; TX[q0] = X0(s0); TY[q0] = Math.atan2(X0(s0 + 1.5) - X0(s0 - 1.5), 3); TC[q0] = Math.cos(TY[q0]); TS[q0] = Math.sin(TY[q0]); }
  /* a point beside the road: s along it, off to the right */
  function at(s, off) { var f = E.clamp(s + OFF, 0, N - 2), i = f | 0, u = f - i, v = 1 - u; return [TX[i] * v + TX[i + 1] * u + (TC[i] * v + TC[i + 1] * u) * off, s - (TS[i] * v + TS[i + 1] * u) * off, TY[i] * v + TY[i + 1] * u]; }

  /* roadside: tiles of 240 m, each built once */
  var tiles = {};
  function tile(n) {
    if (tiles[n]) return tiles[n]; var r = E.rng(n * 31 + 7), L = [], i;
    var roofs = [["#ff9a7a", "#f0745f", "#b84a72"], ["#8a86ea", "#6a63c9", "#4a3f9c"], ["#57b4ea", "#3a86c8", "#2c5a9c"], ["#ffcf6b", "#f0a644", "#c26a4c"]], walls = [["#ffffff", "#f3e9e4", "#b9b4e2"], ["#fff3df", "#f4dcc4", "#c2a3c4"], ["#eaf6ff", "#cfe2f6", "#9db2e4"]];
    for (i = 0; i < 26; i++) { var sd = i % 2 ? 1 : -1, s = n * 240 + r() * 240, o = sd > 0 ? 24 + r() * 90 : -(15 + r() * 100); L.push({ s: s, o: o, k: 1, w: 8 + r() * 4, d: 7 + r() * 2, h: r() < .22 ? 12 + r() * 16 : 3.8 + r() * 1.6, y: (r() - .5) * .8, roof: roofs[Math.floor(r() * 4)], wall: walls[Math.floor(r() * 3)] }); }
    for (i = 0; i < 130; i++) { sd = i % 2 ? 1 : -1; s = n * 240 + r() * 240; o = sd > 0 ? 20.5 + r() * r() * 150 : -(8.5 + r() * r() * 150); var hit = L.some(function (q) { return q.k === 1 && Math.abs(q.s - s) < 9 && Math.abs(q.o - o) < 9; }); if (!hit) L.push({ s: s, o: o, k: 0, z: .03 + r() * .028, kind: r() < .5 ? "round" : r() < .6 ? "tall" : r() < .5 ? "cedar" : "bush", v: Math.floor(r() * 5) }); }
    for (i = 0; i < 24; i++) L.push({ s: n * 240 + i * 10 + r() * 3, o: i % 2 ? 19.4 : -7.4, k: 0, z: .013 + r() * .005, kind: "bush", v: i % 5 });
    L.forEach(function (q) { var p = at(q.s, q.o); q.x = p[0]; q.zz = p[1]; });
    var F = []; for (i = 0; i < 26; i++) { sd = i % 2 ? 1 : -1; s = n * 240 + r() * 240; o = sd * (26 + r() * 190); var w = 9 + r() * 22, d = 12 + r() * 26; if (o - w < 20 && o + w > -9) continue; F.push({ q: [[s - d, o - w], [s - d, o + w], [s + d, o + w], [s + d, o - w]].map(function (a) { var p = at(a[0], a[1]); return [p[0], 0, p[1]]; }), c: ["#a5dd64", "#7fd070", "#c6e87a", "#66c888"][Math.floor(r() * 4)] }); }
    L.sort(function (a, b) { return b.zz - a.zz; }); return tiles[n] = { L: L, F: F };
  }

  var CAM = E.track([[0, P.DOOR.d, 0, 2.23, 10, 0, 2.23], [1.7, 10.5, .3, 3.7, 14, 0, 2.5], [3.5, 13.5, 5.2, 5.4, 24, .6, 2.2], [5.5, 8, 10.4, 6.8, 15, -2, 1.6], [7.3, 17, 11, 24, 20, 0, 0], [DUR, 34, 6, 165, 34, 3, 0]]);

  var CAMT = E.track([[0, P.DOOR.d, 0, 2.23, 10, 0, 2.23], [1.7, 11.5, .3, 3.9, 14, 0, 2.7], [3.5, 14.5, 4.2, 5.8, 13, 0, 2.6], [5.4, 11, 11.5, 7.6, 6, -.4, 2.2], [7.1, 19, 10, 24, 13, -.6, 0], [DUR, 34, 6, 165, 34, 3, 0]]);

  function strip(s0, s1, off, y0, y1, col, step) { var q = [], a, b; for (var s = s0; s < s1; s += step) { a = at(s, off); b = at(s + step, off); q.push([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]]); } E.polys(q, col, .6); }
  function flat(ss, o0, o1, y, col) { var q = []; for (var i = 0; i + 1 < ss.length; i++) { var a = ss[i], b = ss[i + 1], p = at(a, o0), p1 = at(a, o1), p2 = at(b, o1), p3 = at(b, o0); q.push([[p[0], y, p[1]], [p1[0], y, p1[1]], [p2[0], y, p2[1]], [p3[0], y, p3[1]]]); } E.polys(q, col, .8); }

  function gantry(s, kind) {
    var p = at(s, 0), h = p[2], G = function (o, y) { var q = at(s, o); return [q[0], y, q[1]]; };
    function B(o, y, w, hh, d, m) { var q = at(s, o); return P.solid(q[0] - w / 2, y, q[1] - d / 2, w, hh, d, m, h, q[0], q[1]); }
    B(8, 0, .5, 8.6, .5, M.steel); B(-6.2, 0, .5, 8.6, .5, M.steel); B(.9, 7.9, 14.6, .34, .34, M.steel); B(.9, 9.2, 14.6, .28, .3, M.steel);
    for (var i = 0; i < 9; i++) B(-5.4 + i * 1.6, 7.9, .12, 1.4, .14, M.steel);
    function board(o, w, hh, draw) { var a = G(o - w / 2, 6.3), f = E.face([a[0] - Math.sin(h) * .3, 6.3, a[2] - Math.cos(h) * .3], [Math.cos(h), 0, -Math.sin(h)], [0, 1, 0]); if (!f.seen()) return; f.round(0, 0, w, hh, .28, "#ffffff"); f.round(.1, .1, w - .2, hh - .2, .22, "#0f8f63"); draw(f, w, hh); }
    if (kind === 0) {
      board(-1.6, 6.6, 3.7, function (f, w, H) { f.text("新潟", .6, 2.25, 1.02, "#fff", .1); f.text("Niigata", 3.1, 2.3, .62, "#e6fff2", .02); f.text("前橋", .6, .95, 1.02, "#fff", .1); f.text("Maebashi", 3.1, 1, .62, "#e6fff2", .02); f.poly([[w / 2 - .5, .72], [w / 2 + .5, .72], [w / 2, .28]], "#fff"); });
      board(4.7, 4.9, 2.6, function (f, w, H) { f.textC("関越自動車道", w / 2, 1.3, .68, "#fff", .03); f.textC("KAN-ETSU EXPWY", w / 2, .62, .36, "#e6fff2", .02); });
    } else board(-3, 5, 3, function (f, w, H) { f.textC("板橋", w / 2 - .5, 1.55, .95, "#fff", .1); f.round(.5, .45, 2.3, .8, .12, "#ffffff"); f.textC("出口", 1.65, .6, .6, "#0f8f63", .05); f.text("Exit", 3.1, .66, .55, "#e6fff2"); });
  }

  [0, 1, 2, 3, 4].forEach(function (n) { root.F2W.push(function () { tile(n); }); }); [2, 1, 5, 3, 7].forEach(function (v) { root.F2W.push(function () { P.cloud(v, ["#ffffff", "#d3ecfb", "#a7d5f3"]); }); }); root.F2W.push(function () { P.fuji("noon", ["#6aa5ea", "#4d7fd4", "#ffffff", "#c2dafb", "#c4ebee"]); });
  ["round", "tall", "cedar", "bush"].forEach(function (k) { for (var v = 0; v < 5; v++) [P.GREEN.near, P.GREEN.mid, P.GREEN.far].forEach(function (g) { root.F2W.push(P.tree.bind(P, k, g, v)); }); });

  S.s3 = function (t, T0) {
    var c = E.ctx, i, k = (V.tall ? CAMT : CAM)(t), sT = S0 + SP * t, sr = sT - 4.2, sc = sr - k[0], p = at(sc, k[1]), q = at(sr + k[3], k[4]), a = E.aim(p[0], k[2], p[1], q[0], k[5], q[1]);
    if (t < .02) a = [0, 0]; var up = E.smooth(t, 6, DUR);
    P.L.sun = [.46, .62, -.62]; P.L.amt = 0; P.L.fog = "#c5ecf2";
    E.cam(p[0], k[2], p[1], a[0], a[1], 42 + 6 * E.smooth(t, .6, 3) * (1 - up), E.clamp((V.W - 1300) / 860, 0, 1) * 290 * E.smooth(t, 1, 3.4) * (1 - E.smooth(t, 6, 8))); E.C.near = .4; var hz = E.horizon(), par = E.C.yaw * E.C.f;
    /* noon sky */
    if (hz > -40) {
      c.fillStyle = E.vgrad(hz - 640, hz + 6, [[0, "#1f93ea"], [.5, "#62c4f6"], [.85, "#b9ebf8"], [1, "#e4f8ee"]]); c.fillRect(0, 0, V.W, Math.max(0, hz + 30));
      E.glow(V.W * .5 - par - 520, hz - 470, 460, "#ffffff", .5);
      var cp = ["#ffffff", "#d3ecfb", "#a7d5f3"]; [[-760, -150, .8, 2], [-250, -330, .5, 1], [420, -210, .66, 5], [900, -110, .9, 1], [1300, -330, .55, 3], [-1300, -260, .8, 5], [160, -92, .34, 7]].forEach(function (q) { E.stamp(P.cloud(q[3], cp), V.W / 2 + q[0] - par + t * 5 * q[2], hz + q[1], q[2]); });
      E.stamp(P.fuji("noon", ["#6aa5ea", "#4d7fd4", "#ffffff", "#c2dafb", "#c4ebee"]), V.W / 2 + (V.tall ? 90 : 330) - par, hz + 26, V.tall ? .6 : .92);
      P.ridge(hz + 10, 96, par + 900, "#8fd3dd", 6, 0, hz + 60); P.ridge(hz + 12, 62, par * 1.02 + 200, "#5fc0ae", 3, 6, hz + 60); P.ridge(hz + 16, 34, par * 1.05 + 1500, "#3fae88", 9, 9, hz + 60);
    }
    c.fillStyle = E.vgrad(Math.max(-200, hz + 8), 1080, [[0, "#8fdca0"], [.25, "#5fca7c"], [1, "#37ad6c"]]); c.fillRect(0, Math.max(0, hz + 22), V.W, 1100);
    var n0 = Math.floor((sc - 40 - up * 160) / 240), n1 = Math.floor((sc + 780) / 240), n;
    for (n = n1; n >= n0; n--) tile(n).F.forEach(function (f) { E.poly(f.q, f.c); });
    /* the road */
    var ss = [], s = sc - 12 - up * 170, st = 4; while (s < sc + 1500) { ss.push(s); st = s < sc + 60 ? 5 : Math.min(40, st * 1.12); s += st; }
    flat(ss, -7.2, 18.6, .01, "#bfe9b4"); flat(ss, -5.2, 6.1, .02, "#6c79c4"); flat(ss, 7.6, 17.2, .02, "#6c79c4"); flat(ss, 6.1, 7.6, .025, "#58bd74");
    flat(ss, -4.7, -1.95, .03, "#7a87d0"); flat(ss, -2.02, -1.82, .035, "#ffffff"); flat(ss, 5.55, 5.72, .035, "#ffffff"); flat(ss, 7.95, 8.12, .035, "#ffffff"); flat(ss, 15.4, 15.6, .035, "#ffffff");
    [1.85, 11.7].forEach(function (o) { var q = [], b = Math.floor(ss[0] / 18) * 18; for (var j = 0; j < 40; j++) { var u = b + j * 18, m = u + 8, h = .1, A = at(u, o - h), B = at(u, o + h), C = at(m, o + h), D = at(m, o - h); q.push([[A[0], .04, A[1]], [B[0], .04, B[1]], [C[0], .04, C[1]], [D[0], .04, D[1]]]); } E.polys(q, "#ffffff"); });
    if (hz > -200) { c.fillStyle = E.vgrad(hz - 30, hz + 170, [[0, "rgba(228,248,238,0)"], [.25, "rgba(214,244,232,.6)"], [1, "rgba(197,236,242,0)"]]); c.fillRect(0, hz - 30, V.W, 200); }

    /* things that move: [s at t = 0, own speed, lane, kind] */
    var mv = [], cars = [["#ff8f74", "#f0644e", "#a93a62"], ["#ffffff", "#dfe7f8", "#a5b3e4"], ["#ffd765", "#f5b13a", "#c27243"], ["#62d3c4", "#2faea8", "#1f7a90"]];
    [[118, SP * .97, 3.7, 1, 0], [86, SP * 1.16, 3.7, 0, 0], [30, SP * 1.22, 3.7, 0, 2], [196, SP * .95, 0, 2], [290, SP, 0, 0, 3], [330, SP * .95, 3.7, 2], [420, SP * .95, 0, 2]].forEach(function (m) { mv.push({ s: m[0] + m[1] * t, o: m[2], k: m[3], c: m[4] }); });
    for (i = 0; i < 13; i++) mv.push({ s: S0 + 90 + i * 62 - SP * t + (i % 3) * 14, o: i % 2 ? 9.9 : 13.6, k: i % 3 === 1 ? 2 : 0, c: i % 4, back: 1 });
    mv.push({ me: 1, s: sT, o: 0 }); [72, 206, 330, 452, 580].forEach(function (g, n) { mv.push({ gate: n % 2 ? 1 : 0, s: S0 + g, o: 0 }); });
    mv = mv.filter(function (m) { return m.s > ss[0] && m.s < sc + 640; }); mv.forEach(function (m) { m.zz = at(m.s, m.o)[1]; }); mv.sort(function (a, b) { return b.s - a.s; });

    /* land beside the road, far to near, with the opposite traffic; rails; then our own side */
    var land = []; for (n = n1; n >= n0; n--) land = land.concat(tile(n).L); land.sort(function (a, b) { return b.zz - a.zz; });
    var opp = mv.filter(function (m) { return m.back; }), own = mv.filter(function (m) { return !m.back; }), j = 0;
    land.forEach(function (o) {
      while (j < opp.length && opp[j].zz > o.zz) veh(opp[j++], t);
      var d = E.depth(o.x, 0, o.zz); if (d < 5 || d > (o.k ? 620 : 470)) return; var hq = E.clamp((d - 130) / 900, 0, .7), fade = up < .3 && d < 9 ? (d - 5) / 4 : 1; if (!P.onScreen(o.x, o.zz, 16)) return;
      if (o.k) { P.L.amt = hq; if (o.h > 8) P.block(o.x, o.zz, o.w * 1.3, o.d * 1.2, o.h, o.y * .5, o.wall, {}); else P.house(o.x, o.zz, o.w, o.d, o.h, o.y, o.wall, o.roof, d > 150 ? 1 : 0); P.L.amt = 0; }
      else if (E.C.pitch > -1) { c.globalAlpha = fade; E.stand(P.tree(o.kind, d > 330 ? P.GREEN.far : d > 130 ? P.GREEN.mid : P.GREEN.near, o.v), o.x, 0, o.zz, o.z * Math.min(1, (470 - d) / 90)); c.globalAlpha = 1; }
    });
    while (j < opp.length) veh(opp[j++], t);
    var r0 = Math.floor((sc - 8 - up * 100) / 4) * 4, r1 = r0 + 260 + up * 200;
    [[6.5, 1], [-5.6, -1]].forEach(function (g) { var q = []; for (i = 0; i < 40; i++) { var z = r0 + i * 4, A = at(z, g[0]), h = A[2], cx = Math.cos(h) * .07, sx = Math.sin(h) * .07; q.push([[A[0] - cx, 0, A[1] + sx], [A[0] + cx, 0, A[1] - sx], [A[0] + cx, .8, A[1] - sx], [A[0] - cx, .8, A[1] + sx]]); } E.polys(q, "#8fa0d6", .6); strip(r0, r1, g[0], .48, .82, "#eef4ff", 4); strip(r0, r1, g[0], .6, .68, "#a9b9e6", 4); });
    own.forEach(function (m) { veh(m, t); });
    P.veil(E.lin(t, 7.2, DUR), "in", T0);
  };
  P.onScreen = function (x, z, m) { var v = E.view(x, 0, z); if (v[2] < 1) return false; var k = E.C.f / v[2]; return Math.abs(v[0]) * k < V.W / 2 + m * k; };
  var CARS = [["#ff8f74", "#f0644e", "#a93a62"], ["#ffffff", "#dfe7f8", "#a5b3e4"], ["#ffd765", "#f5b13a", "#c27243"], ["#62d3c4", "#2faea8", "#1f7a90"]];
  function veh(m, t) {
    var p = at(m.s, m.o), d = E.depth(p[0], 0, p[1]); if (m.gate != null) { if (d > 6) { P.L.amt = E.clamp((d - 150) / 900, 0, .6); gantry(m.s, m.gate); P.L.amt = 0; } return; }
    if (d < 1.5) return; P.L.amt = E.clamp((d - 130) / 900, 0, .7);
    if (m.me) P.truck(p[0], p[1], p[2], { roll: m.s / .5, bob: E.smooth(t, 0, 1) * (Math.sin(t * 9.4) * .012 + Math.sin(t * 5.3) * .014), shadowCol: "#2b3a86" });
    else if (m.k) P.truck(p[0], p[1], p[2] + (m.back ? Math.PI : 0), { lod: d > 90 ? 2 : m.k === 1 ? 0 : 1, roll: m.s, shadowCol: "#2b3a86" });
    else P.car(p[0], p[1], p[2] + (m.back ? Math.PI : 0), CARS[m.c || 0]); P.L.amt = 0;
  }
})(window);
