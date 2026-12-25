/* 04 配送ネットワーク: through the clouds onto the map. Routes draw out from 板橋, trucks run them; then down to Tokyo. */
(function (root) {
  "use strict";
  var E = root.F2, P = root.F2P, V = E.V, S = root.F2S, M = P.M, T = root.F2T, DUR = T.s5 - T.s4, K = .5, W;
  var HOME = [505.4, 779.1];
  function w2(x, y) { return [(x - 491) * K, (742 - y) * K]; }          /* map units to the ground */
  function rings(d) { return d.split("M").slice(1).map(function (s) { var n = s.match(/-?\d+(\.\d+)?/g).map(Number), p = []; for (var i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; }); }
  function inside(p, x, y) { var c = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }
  /* the runs: name, end point, a bend, where the name goes, start time */
  var RUN = [["新潟市方面", 424, 512, [[476, 726], [441, 668], [437, 600]], [388, 540], 1.5], ["群馬", 428, 690, [[486, 740], [458, 712]], [400, 672], 2.0], ["栃木", 528, 650, [[509, 738], [520, 694]], [536, 632], 2.3], ["茨城", 584, 712, [[528, 756], [560, 734]], [592, 688], 2.6], ["埼玉", 434, 755, [[482, 768], [456, 756]], [424, 737], 1.8], ["千葉", 562, 830, [[526, 794], [550, 806]], [578, 842], 2.9], ["神奈川", 474, 846, [[496, 806], [482, 822]], [449, 833], 3.1], ["東京", 0, 0, null, [446, 803], 1.2]];

  function build() {
    var J = root.JRMAP || JRMAP, r = E.rng(21), i; W = { land: [], area: [], hill: [], wood: [], wave: [], run: [] };
    J.greys.forEach(function (d) { (typeof d === "string" ? [d] : [d.d]).forEach(function (q) { rings(q).forEach(function (p) { W.land.push({ m: p, g: p.map(function (a) { return w2(a[0], a[1]); }) }); }); }); });
    J.covered.forEach(function (a, n) { rings(a.d).forEach(function (p) { W.area.push({ n: n, m: p, g: p.map(function (a) { return w2(a[0], a[1]); }) }); }); });
    function on(l, x, y) { for (var j = 0; j < l.length; j++) if (inside(l[j].m, x, y)) return true; return false; }
    for (i = 0; i < 900; i++) { var x = 180 + r() * 480, y = 380 + r() * 560, g = w2(x, y); if (on(W.land, x, y)) { var ridge = Math.sin(x * .035 + y * .018) * Math.sin(y * .03 - x * .01 + 1); if (ridge > .1 && W.hill.length < 70 && !W.hill.some(function (h) { return Math.hypot(h.mx - x, h.my - y) < 15; })) W.hill.push({ mx: x, my: y, x: g[0], z: g[1], s: .055 + r() * .05, v: i % 6 }); else if (r() < .5) W.wood.push({ x: g[0], z: g[1], s: .013 + r() * .012, v: i % 5, k: r() < .5 ? "cedar" : "round" }); } }
    /* hills on the edge between 群馬・栃木 and 新潟, some woods in the service area away from roads and names */
    [[446, 628], [462, 618], [478, 612], [432, 640], [416, 646], [392, 690], [500, 606], [394, 772], [412, 786], [404, 710]].forEach(function (q, n) { var g = w2(q[0], q[1]); W.hill.push({ mx: q[0], my: q[1], x: g[0], z: g[1], s: .06 + (n % 3) * .012, v: n % 6 }); });
    for (i = 0; i < 260; i++) { x = 380 + r() * 260; y = 480 + r() * 400; if (!on(W.area, x, y) || W.wood.length > 330) continue; var bad = false; RUN.forEach(function (q) { if (Math.hypot(q[4][0] - x, (q[4][1] - y) * 1.6) < 30) bad = true; if (q[3]) { var a = [HOME].concat(q[3], [[q[1], q[2]]]); for (var j = 0; j + 1 < a.length; j++) for (var u = 0; u <= 1; u += .1) if (Math.hypot(E.lerp(a[j][0], a[j + 1][0], u) - x, E.lerp(a[j][1], a[j + 1][1], u) - y) < 9) bad = true; } }); if (Math.hypot(480 - x, 776 - y) < 40) bad = true; if (bad) continue; g = w2(x, y); W.wood.push({ x: g[0], z: g[1], s: .011 + r() * .009, v: i % 5, k: r() < .7 ? "round" : "cedar", a: 1 }); }
    for (i = 0; i < 420; i++) { x = 180 + r() * 620; y = 380 + r() * 560; if (on(W.land, x, y) || on(W.area, x, y) || on(W.land, x - 14, y) || on(W.area, x - 14, y)) continue; g = w2(x, y); W.wave.push([g[0], g[1], r()]); }
    RUN.forEach(function (q) { if (!q[3]) return; var pts = E.curve([HOME].concat(q[3], [[q[1], q[2]]]).map(function (a) { return w2(a[0], a[1]); }), 12); W.run.push({ p: E.path(pts), t: q[5], end: w2(q[1], q[2]) }); });
    W.hill = W.hill.filter(function (h) { return !RUN.some(function (q) { return Math.abs(h.mx - q[4][0]) < 30 && h.my - q[4][1] > -12 && h.my - q[4][1] < 26; }); });
    W.stand = W.hill.map(function (h) { return { z: h.z, h: h }; }).concat(W.wood.map(function (h) { return { z: h.z, w: h }; })).sort(function (a, b) { return b.z - a.z; });
    var f = w2(408, 850); W.fuji = f;
  }

  /* distance, pitch (down), yaw, target x, target z */
  var CAM = E.track([[0, 96, 1.2, -.1, 4, -14], [3.1, 236, .98, -.05, 6, 6], [6.6, 222, .92, .07, 6, 5], [7.7, 176, .86, .07, 8, -14], [DUR, 60, .62, .02, 12, -34]]);

  function shape(l) { var c = new Path2D(); l.forEach(function (o) { var any = 0; for (var i = 0; i < o.g.length; i++) { var p = E.proj(o.g[i][0], 0, o.g[i][1]); if (p[2] < 1) continue; any++ ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.closePath(); }); return c; }

  /* made ahead of time, piece by piece */
  root.F2W.push(function () { if (!W) build(); }); [0, 1, 2, 3, 4, 5].forEach(function (v) { root.F2W.push(function () { P.mount(v, ["#4fae9c", "#2e8a8c", "#ffffff"]); }); }); [1, 2, 5, 3].forEach(function (v) { root.F2W.push(function () { P.cloud(v, ["#ffffff", "#dff3fb", "#bfe3f4"]); }); }); root.F2W.push(function () { P.fuji("map", ["#5f9be8", "#3f74cc", "#ffffff", "#c9defb", "#74d694"]); });

  S.s4 = function (t, T0) {
    if (!W) build(); var c = E.ctx, k = CAM(t), D = k[0] * (V.tall ? 1.16 : 1), i, p; P.L.sun = [-.5, .72, -.48]; P.L.amt = 0; P.L.fog = "#bdeff0";
    var x = k[3] - Math.sin(k[2]) * Math.cos(k[1]) * D, z = k[4] - Math.cos(k[2]) * Math.cos(k[1]) * D, y = Math.sin(k[1]) * D;
    E.cam(x, y, z, k[2], -k[1], 42, 0, -64); E.C.near = 1; var u = E.C.f / D;
    /* the sea */
    c.fillStyle = E.vgrad(0, 1080, [[0, "#1aa6d8"], [.5, "#23b3dc"], [1, "#35c3dd"]]); c.fillRect(0, 0, V.W, 1080);
    c.lineJoin = "round"; var LAND = shape(W.land), AREA = shape(W.area), ALL = new Path2D(LAND); ALL.addPath(AREA);
    [["#30bfe0", 34], ["#5ad3e4", 21], ["#97e8e4", 11], ["#fff2c9", 3.6]].forEach(function (q) { c.strokeStyle = q[0]; c.lineWidth = q[1] * u * (1 + .05 * Math.sin(t * 1.5)); c.stroke(ALL); });
    c.strokeStyle = "#ffffff"; c.lineCap = "round"; c.lineWidth = Math.max(1.6, .5 * u); c.globalAlpha = .6; c.beginPath();
    W.wave.forEach(function (w) { var q = E.proj(w[0] + Math.sin(t * .8 + w[2] * 6) * 1.6, 0, w[1]); if (q[0] < -20 || q[0] > V.W + 20 || q[1] < -20 || q[1] > 1100) return; var s = 2.6 * u, a = Math.sin(t * 1.1 + w[2] * 6.28) * .5 + .5; s *= .5 + a * .5; c.moveTo(q[0] - s, q[1]); c.quadraticCurveTo(q[0] - s * .5, q[1] - s * .45, q[0], q[1]); c.quadraticCurveTo(q[0] + s * .5, q[1] + s * .45, q[0] + s, q[1]); }); c.stroke(); c.globalAlpha = 1;
    /* land, then the service area over it */
    c.fillStyle = "#5cc98a"; c.fill(LAND); c.strokeStyle = "#49b87c"; c.lineWidth = 1.1 * u; c.stroke(LAND);
    c.save(); c.clip(LAND); c.fillStyle = "#74d694"; for (i = 0; i < W.hill.length; i++) { p = E.proj(W.hill[i].x - 3, 0, W.hill[i].z + 1); var R = (13 + (i * 7) % 11) * u * .8; c.beginPath(); c.ellipse(p[0], p[1], R * 1.3, R * .7, .2, 0, 7); c.fill(); } c.restore();
    c.strokeStyle = "#e2a94e"; c.lineWidth = 3 * u; c.globalAlpha = .55; c.stroke(AREA); c.globalAlpha = 1; c.fillStyle = "#fff4d8"; c.fill(AREA); c.strokeStyle = "#eed7a2"; c.lineWidth = 1.05 * u; c.stroke(AREA);
    c.save(); c.clip(AREA); c.fillStyle = "#ffe9b8"; [[430, 560, 26], [400, 660, 30], [548, 640, 34], [604, 700, 30], [566, 812, 30], [440, 756, 26], [470, 848, 20], [470, 590, 24]].forEach(function (q) { var g = w2(q[0], q[1]); p = E.proj(g[0], 0, g[1]); c.beginPath(); c.ellipse(p[0], p[1], q[2] * K * u, q[2] * K * u * .62, -.2, 0, 7); c.fill(); }); c.restore();

    /* the runs: a pale bed, the vermilion line, white dashes going out */
    var home = w2(HOME[0], HOME[1]), rw = .95, trucks = [];
    W.run.forEach(function (r, n) {
      var g = E.sine(t, r.t, r.t + 1.5 + r.p.len / 140); if (g <= 0) return; var L = r.p.len * g, pts = [], s; for (s = 0; s < L; s += 2.2) pts.push(r.p.raw(s)); pts.push(r.p.raw(L)); if (pts.length < 2) return; r.L = L;
      E.ribbon(pts, rw * 2.1, .02, "#ffffff"); E.ribbon(pts, rw * 1.25, .03, "#e8492f"); c.beginPath(); p = E.proj(pts[pts.length - 1][0], 0, pts[pts.length - 1][1]); c.ellipse(p[0], p[1], rw * 2.1 * u, rw * 1.75 * u, 0, 0, 7); c.fillStyle = "#ffffff"; c.fill(); c.beginPath(); c.ellipse(p[0], p[1], rw * 1.25 * u, rw * 1.05 * u, 0, 0, 7); c.fillStyle = "#e8492f"; c.fill();
      var q = [], d0 = E.mod(t * 7, 5.4); for (s = d0; s < L - 2; s += 5.4) { var a = r.p.raw(s), b = r.p.raw(s + 2.2), h = Math.atan2(b[0] - a[0], b[1] - a[1]), nx = Math.cos(h) * .22, nz = -Math.sin(h) * .22; q.push([[a[0] - nx, .05, a[1] - nz], [a[0] + nx, .05, a[1] + nz], [b[0] + nx, .05, b[1] + nz], [b[0] - nx, .05, b[1] - nz]]); } E.polys(q, "#ffd9cd");
      /* the delivery point answers when its truck is there */
      var len = r.p.len - 7, v = 15, run = (t - r.t - .7) * v, there = E.pop(t, r.t + .7 + len / v, .6); if (there > 0) { p = E.proj(r.end[0], 0, r.end[1]); var pulse = E.mod(t * .7 + n * .3, 1); c.globalAlpha = (1 - pulse) * .6; c.strokeStyle = "#e8492f"; c.lineWidth = .7 * u; c.beginPath(); c.ellipse(p[0], p[1], (3 + pulse * 7) * u, (2.4 + pulse * 5.6) * u, 0, 0, 7); c.stroke(); c.globalAlpha = 1; c.fillStyle = "#e8492f"; c.beginPath(); c.ellipse(p[0], p[1], 3.1 * u * there, 2.6 * u * there, 0, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.ellipse(p[0], p[1], 1.5 * u * there, 1.25 * u * there, 0, 0, 7); c.fill(); }
      if (run > 6) { s = Math.min(len, run); var ease = len - 10; if (run > ease) { var o = run - ease; s = ease + (len - ease) * (1 - Math.exp(-o / (len - ease))); } s = Math.min(s, L - 5); a = r.p.at(s, 3); trucks.push({ x: a[0], z: a[1], yaw: a[2] }); }
    });
    /* what stands on the land, far to near, with the trucks among it */
    trucks.sort(function (a, b) { return b.z - a.z; }); var j = 0, drawTruck = function (q) { P.truck(q.x, q.z, q.yaw, { lod: 1, shadowCol: "#8a5a3a", shadowA: .3 }); };
    var pal = ["#4fae9c", "#2e8a8c", "#ffffff"], fj = { z: W.fuji[1], f: 1 }, st = W.stand, fdone = false;
    for (i = 0; i < st.length; i++) {
      var o = st[i]; if (!fdone && o.z < fj.z) { fdone = true; E.stand(P.fuji("map", ["#5f9be8", "#3f74cc", "#ffffff", "#c9defb", "#74d694"]), W.fuji[0], 0, W.fuji[1], .021); }
      while (j < trucks.length && trucks[j].z > o.z) drawTruck(trucks[j++]);
      if (o.h) E.stand(P.mount(o.h.v, pal), o.h.x, 0, o.h.z, o.h.s); else E.stand(P.tree(o.w.k, o.w.a ? P.GREEN.mid : P.GREEN.near, o.w.v), o.w.x, 0, o.w.z, o.w.s);
    }
    while (j < trucks.length) drawTruck(trucks[j++]);

    /* names; the three bases as pins */
    var out = 1 - E.smooth(t, 7.7, 8.5), fs = V.tall ? 28 : 34;
    RUN.forEach(function (q) { var a = E.pop(t, q[5] + (q[3] ? .9 : .2), .5) * out; if (a <= .06) return; var g = V.tall && q[0][0] === "新" ? w2(436, 489) : w2(q[4][0], q[4][1]); p = E.proj(g[0], 0, g[1]); E.label(q[0], Math.max(p[0] - (q[0] === "埼玉" ? (V.tall ? 34 : 14) : q[0][0] === "新" ? 8 : 0), E.textWidth(q[0], fs, fs * .08) / 2 + 14), p[1], fs * a, "#27408f", fs * .08); });
    [[491.9, 769.7, "志木営業所", -1, 86, 1.15], [467.4, 769.8, "入間営業所", -1, 30, 1.35], [505.4, 779.1, "板橋本社・倉庫", 1, 52, .85]].forEach(function (q, n) {
      var a = E.pop(t, q[5], .55) * out; if (a <= .06) return; var g = w2(q[0], q[1]); p = E.proj(g[0], 0, g[1]); var main = n === 2, r = (main ? 25 : 19) * a, py = p[1] - r * 2.1, f = main ? 27 : 23, lw = E.textWidth(q[2], f, 1) + 40, lh = f + 24;
      c.globalAlpha = .28; c.fillStyle = "#7a4a2a"; c.beginPath(); c.ellipse(p[0], p[1], r * .8, r * .34, 0, 0, 7); c.fill(); c.globalAlpha = 1;
      c.fillStyle = main ? "#e8492f" : "#2550a8"; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] - r * 1.15, p[1] - r * 1.1, p[0] - r, py); c.arc(p[0], py, r, Math.PI, 0); c.quadraticCurveTo(p[0] + r * 1.15, p[1] - r * 1.1, p[0], p[1]); c.fill();
      c.fillStyle = "#fff"; c.beginPath(); c.arc(p[0], py, r * .5, 0, 7); c.fill();
      var lx = main ? p[0] + r + 12 : p[0] - r - 12 - lw, ly = main ? py - lh * .4 : n === 0 ? py - lh * 1.45 : p[1] + 6; if (n === 1) lx = p[0] - lw + r; if (n === 0) lx = p[0] - lw + r * .4; if (V.tall) { lx = E.clamp(lx, 10, V.W - lw - 10); if (main) ly = p[1] + 8; }
      c.save(); c.translate(main ? lx : lx + lw, ly + lh / 2); c.scale(a, a); c.translate(main ? 0 : -lw, -lh / 2); c.globalAlpha = .22; c.fillStyle = "#7a4a2a"; c.beginPath(); c.roundRect(3, 6, lw, lh, lh / 2); c.fill(); c.globalAlpha = 1; c.fillStyle = main ? "#e8492f" : "#2550a8"; c.beginPath(); c.roundRect(0, 0, lw, lh, lh / 2); c.fill(); E.label(q[2], lw / 2, lh / 2, f, "#ffffff", 1); c.restore();
    });
    /* clouds between us and the map, with their shadows on it */
    var cp = ["#ffffff", "#dff3fb", "#bfe3f4"]; [[-150, 62, .34, 1, 5], [138, -52, .3, 2, 7], [120, 78, .36, 5, 4], [-128, -66, .3, 3, 6]].forEach(function (q) { var dx = t * q[4] * .5; p = E.proj(q[0] + dx + 12, 0, q[1] - 12); c.globalAlpha = .16; c.fillStyle = "#0a4a7a"; c.beginPath(); c.ellipse(p[0], p[1], 40 * u * q[2] * 2, 11 * u * q[2] * 2, 0, 0, 7); c.fill(); c.globalAlpha = 1; p = E.proj(q[0] + dx, 24, q[1]); E.stamp(P.cloud(q[3], cp), p[0], p[1], q[2] * u * .42); });
    P.veil(1 - E.lin(t, 0, 1.5), "in", T0); P.veil(E.lin(t, 7.75, DUR), "in", T0);
  };
})(window);
