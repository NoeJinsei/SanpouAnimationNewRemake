/* Scene 03, 輸送: out of the tunnel onto the expressway. The four trucks run and the country goes by: Mt Fuji, a wide river with a railway bridge, farms, a tea hill, a school, an
   interchange, and from the right the blue city, which comes nearer. Everything but the trucks (trucks.js) and the hill (tunnel.js). Far layers are given at the place they have on the
   screen at T = 20 in a 2160 frame and move left at f x the road's speed; f never changes. Order, far to near: sky, clouds, Fuji .05, mountains .09, river and its
   bridge .24, city .24, land .34, ramp and street front .34, verge and sign .5, the road with its slower lane 1, the shrubs near the lens 1.25. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, mix = E.mix, R = E.rect;
  /* the sky is scene 01's own, one touch lighter: [place, colour], y 0 to 500 of the far layers */
  var AIRY = function (c) { return mix(c, "#ffffff", .14); }, SKYS = [[0, AIRY("#0b7fc9")], [.42, AIRY("#4aa3da")], [.72, AIRY("#9acce6")], [.9, AIRY("#d3e6e6")], [1, AIRY(mix("#f1e6cd", "#d3e6e6", .3))]];
  var SKY = SKYS[0][1], LOW = SKYS[3][1], HAZE = "#9cc5d6", G = { a: "#58a868", b: "#85ba70", c: "#b6cf7c", d: "#8dc067", rice: "#74b361", water: "#abdae2", bank: "#2b8a54" };
  /* ---------- small tools ---------- */
  /* the piece being baked: [left, right] in the layer's own units; on() leaves out what does not reach it */
  var cut = [-1e9, 1e9], jobs0 = root.F2W;
  function on(x, w) { return x + w > cut[0] - 20 && x < cut[1] + 20; }
  function clampX(a, b) { return [Math.max(a, cut[0] - 30), Math.min(b, cut[1] + 30)]; }
  /* ground from a line f(x) down to y1 (a number or another line) */
  function ground(f, a, b, y1, col) {
    var q = clampX(a, b), c = E.ctx, x, s = 9; if (q[1] <= q[0]) return; c.fillStyle = col; c.beginPath(); c.moveTo(q[0], f(q[0])); for (x = q[0] + s; x < q[1]; x += s) c.lineTo(x, f(x)); c.lineTo(q[1], f(q[1]));
    if (typeof y1 === "number") { c.lineTo(q[1], y1); c.lineTo(q[0], y1); } else { for (x = q[1]; x > q[0]; x -= s) c.lineTo(x, y1(x)); c.lineTo(q[0], y1(q[0])); } c.closePath(); c.fill();
  }
  function through(p) { var d = "", i, a, b, c, e; for (i = 0; i + 1 < p.length; i++) { a = p[i - 1] || p[i]; b = p[i]; c = p[i + 1]; e = p[i + 2] || c; d += "C" + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(function (v) { return v.toFixed(1); }).join(" "); } return d; }
  function shape(l, r) { return "M" + l[0][0] + " " + l[0][1] + through(l) + "L" + r[r.length - 1][0] + " " + r[r.length - 1][1] + through(r.slice().reverse()) + "Z"; }
  function wave(y, a1, k1, p1, a2, k2, p2) { return function (x) { return y + a1 * Math.sin(x * k1 + p1) + a2 * Math.sin(x * k2 + p2); }; }
  /* a line of the ground through given places; between two places of one height it is level */
  function line(p) { var f = E.track(p); return function (x) { return f(x)[0]; }; }
  function up(f, d) { return function (x) { return f(x) + d; }; }
  function mid(f, g, v) { return function (x) { return f(x) + (g(x) - f(x)) * v; }; }

  /* ---------- far mountains, f .09: they carry Fuji's foot ---------- */
  /* a range of real peaks: p = [x, y] peak, valley, peak ... ; lit from the left, the right side of every peak in shade, down to where the lit slope of the next one
     comes in front of it */
  function range(p, y, lit, shade) {
    var c = E.ctx, i; c.fillStyle = lit; c.beginPath(); c.moveTo(p[0][0], y); p.forEach(function (q) { c.lineTo(q[0], q[1]); }); c.lineTo(p[p.length - 1][0], y); c.closePath(); c.fill();
    c.fillStyle = shade; for (i = 1; i + 1 < p.length; i += 2) { var a = p[i], b = p[i + 1], w = b[0] - a[0], h = b[1] - a[1], n = p[i + 2] || [b[0] + 100, b[1] - 40], m = (b[1] - n[1]) / (n[0] - b[0]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(a[0] + w * .3, b[1] + w * .7 * m); c.lineTo(a[0] + w * .1, a[1] + h * 1.02); c.lineTo(a[0] + w * .24, a[1] + h * .6); c.closePath(); c.fill(); }
  }
  var apron = line([[-1400, 588], [-900, 596], [-300, 588], [60, 596], [420, 588], [700, 592], [980, 584], [1160, 580], [1420, 592], [1900, 580], [2400, 592], [3300, 584], [4000, 592]]);
  /* ridges only the widest pictures ever see: made only for the pieces they reach */
  function wide(l) { l.forEach(function (q) { if (on(q[0], q[1] - q[0])) K.ridge(q[0], q[1], q[2], q[3], q[4], q[5], "day", true); }); }
  function drawMountains(a, b) {
    var L = mix(HAZE, "#5f7fbb", .62), S = mix(HAZE, "#4666a8", .74);
    range([[-1500, 590], [-1330, 542], [-1190, 576], [-1060, 520], [-890, 580], [-770, 550], [-640, 590], [-520, 546], [-430, 576], [-330, 530], [-190, 600]], 660, L, S);
    range([[1230, 610], [1370, 542], [1470, 576], [1652, 502], [1752, 564], [1836, 526], [1930, 580], [2020, 530], [2110, 568], [2250, 492], [2390, 570], [2490, 530], [2620, 580], [2760, 520], [2900, 572], [3030, 538], [3180, 590], [3330, 530], [3460, 576], [3620, 506], [3770, 572], [3890, 534], [4020, 588]], 660, L, S);
    ground(apron, a, b, 760, mix(HAZE, G.a, .16));
    /* wooded foothills in one soft blue green: Fuji's foot goes in behind them */
    var g = mix("#3a8078", HAZE, .46), h = mix("#3a8078", HAZE, .24); K.ridge(-900, 330, 640, 44, g, 23, "day", true); K.ridge(180, 1010, 640, 38, g, 12, "day", true); K.ridge(860, 1900, 642, 58, g, 31, "day", true); K.ridge(1780, 3400, 640, 52, g, 9, "day", true); wide([[-1700, -740, 640, 46, g, 15], [3240, 4300, 640, 48, g, 21]]);
    ground(wave(622, 7, .0083, 3, 4, .0192, 2), a, b, 760, mix(HAZE, G.a, .5)); K.ridge(-700, 40, 660, 34, h, 41, "day", true); K.ridge(420, 1240, 660, 38, h, 17, "day", true); K.ridge(1500, 2300, 660, 40, h, 27, "day", true); K.ridge(2500, 3300, 660, 36, h, 37, "day", true); wide([[-1480, -860, 660, 38, h, 13], [3420, 4180, 660, 38, h, 29]]);
    ground(wave(646, 5, .0083, 1, 3, .0192, 1), a, b, 760, mix(HAZE, G.a, .5));
  }

  /* ---------- the fields: quilts of land between two lines ---------- */
  /* a row of fields between the lines f and g. d = the dividing lines [x at the bottom, how far its top leans]; every field ends where the next begins and a dark path
     lies between them. what = one kind for every field: a letter of KIND, or " " for grass left open */
  function kinds(back) {   /* the back fields are lighter and bluer, the front ones deeper */
    function t(c) { return back ? mix(mix(c, HAZE, .16), C.white, .06) : mix(c, "#399650", .13); }
    return { r: t(G.rice), l: t(G.c), g: t(G.d), y: t("#ddbc67"), d: t("#4da05a"), e: t("#c1a57f") };
  }
  function fields(f, g, d, what, back) {
    var x0 = Math.min(d[0][0], d[0][0] + d[0][1]), z = d[d.length - 1], x1 = Math.max(z[0], z[0] + z[1]), k = kinds(back), c = E.ctx; if (!on(x0, x1 - x0)) return;
    function P(i, u, v, e) { var a = d[i], b = d[i + 1], X = a[0] + a[1] * (1 - v), Y = b[0] + b[1] * (1 - v), e0 = X + e, x = e0 + (Y - e - e0) * u; return [x, f(x) + (g(x) - f(x)) * v]; }
    function band(i, v0, v1, col, e, r) { var n = Math.max(6, Math.round((d[i + 1][0] - d[i][0]) / 14)), j, p, q; c.fillStyle = col; c.beginPath(); r = r || 0; for (j = 0; j <= n; j++) { p = P(i, r + (1 - 2 * r) * j / n, v0, e); c[j ? "lineTo" : "moveTo"](p[0], p[1]); }
      if (r) { p = P(i, 1, v0, e); q = P(i, 1, Math.min(v1, v0 + .28), e); c.quadraticCurveTo(p[0], p[1], q[0], q[1]); } for (j = n; j >= 0; j--) { p = P(i, j / n, v1, e); c.lineTo(p[0], p[1]); } if (r) { q = P(i, 0, Math.min(v1, v0 + .28), e); c.lineTo(q[0], q[1]); p = P(i, 0, v0, e); q = P(i, r, v0, e); c.quadraticCurveTo(p[0], p[1], q[0], q[1]); } c.closePath(); c.fill(); }
    for (var i = 0; i + 1 < d.length; i++) {
      var w = what[i], a = d[i][0], b = d[i + 1][0], H = g((a + b) / 2) - f((a + b) / 2), col = k[w], j, n; if (w === " " || !on(Math.min(a, a + d[i][1]) - 20, b - a + 80)) continue;
      band(i, 0, 1, mix(back ? G.b : G.a, C.treeS, back ? .3 : .42), -4.5, .01);
      if (w === "w") { band(i, .1, .93, mix(G.water, C.treeS, .28), 4, .02); band(i, .24, .93, G.water, 4, .02); continue; }
      band(i, .06, .9, col, 4, .025); band(i, .06, .3, mix(col, C.white, .26), 4, .025); band(i, .74, .9, mix(col, C.tree, w === "e" || w === "y" ? .2 : .34), 4);
      if (w === "e") { n = Math.max(1, Math.round(H / 14)); for (j = 1; j <= n; j++) band(i, .26 + .46 * j / (n + 1), .26 + .46 * j / (n + 1) + 3.2 / H, mix(col, C.trunk, .28), 9); }
      else if (w === "l" || w === "y") { n = Math.max(1, Math.round(H / 17)); for (j = 1; j <= n; j++) band(i, .28 + .46 * j / (n + 1), .28 + .46 * j / (n + 1) + 3.4 / H, mix(col, w === "y" ? C.forkS : C.tree, .3), 10); }
      else if (w === "d" && H > 26) { n = Math.round(H / 16); for (j = 1; j <= n; j++) { var v = .16 + .66 * j / (n + .4), p0 = P(i, 0, v, 12), p1 = P(i, 1, v, 12), s = 15, m = Math.max(2, Math.round((p1[0] - p0[0]) / s)), e, y = up(mid(f, g, v), 0);
        for (var t = 0; t < 2; t++) { c.fillStyle = t ? mix(col, G.c, .5) : mix(col, C.treeS, .62); c.beginPath(); for (e = 0; e < m; e++) { var X = p0[0] + (p1[0] - p0[0]) * (e + .5) / m; c.moveTo(X + 6 - t * 2, y(X)); c.ellipse(X - t * 1.4, y(X) - t * .8, 6 - t * 1.6, 6.4 - t * 1.4, 0, Math.PI, 0); c.closePath(); } c.fill(); } } }
    }
  }
  /* rows of clipped tea bushes that follow a slope; every bush leans with the ground, so that its foot lies on it */
  function tea(a, b, f, g, n) {
    if (!on(a - 20, b - a + 40)) return; var i, x, c = E.ctx, base = mix(C.tree, G.a, .5), t;
    function ends(u) { return [a + 34 - 40 * u + 10 * Math.pow(1 - u, 3), b - 34 + 34 * u - 16 * Math.pow(1 - u, 3)]; }
    var p = [], q = [], z = [], h; for (i = 0; i <= 8; i++) { h = i / 8; z = ends(h); p.push([z[0], f(z[0]) + (g(z[0]) - f(z[0])) * h]); q.push([z[1], f(z[1]) + (g(z[1]) - f(z[1])) * h]); }
    q[8] = [q[8][0] + 12, g(q[8][0] + 12) - 1];      /* under the last bush of the lowest row */
    c.fillStyle = base; c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (x = p[0][0]; x < q[0][0]; x += 14) c.lineTo(x, f(x)); q.forEach(function (o) { c.lineTo(o[0], o[1]); }); for (x = q[8][0]; x > p[8][0]; x -= 14) c.lineTo(x, g(x)); p.reverse().forEach(function (o) { c.lineTo(o[0], o[1]); }); c.closePath(); c.fill();
    for (i = 0; i < n; i++) { var u = (i + .9) / n, w = 27 + 13 * u, h = 10 + 5.5 * u, y = mid(f, g, u), e = ends(u), l = e[0] + 3, r = e[1] - 1;
      for (t = 0; t < 3; t++) { c.fillStyle = [mix(C.treeS, C.treeD, .4), base, mix(G.a, G.c, .62)][t]; c.beginPath(); for (x = l + (i % 2) * w * .42; x < r - w * .7; x += w * .84) { var X = x + w / 2, Y = y(X); if (t < 2) { var lean = Math.atan2(y(X + w * .42) - y(X - w * .42), w * .84), rx = w * (.54 - t * .07), Z = Y - 1 + t; c.moveTo(X - t * 1.6 - rx * Math.cos(lean), Z - rx * Math.sin(lean)); c.ellipse(X - t * 1.6, Z, rx, h - t * 2, lean, Math.PI, 0); c.closePath(); } else { c.moveTo(X - w * .36, Y - h * .42); c.bezierCurveTo(X - w * .3, Y - h * .98, X - w * .02, Y - h * 1.02, X + w * .16, Y - h * .74); c.bezierCurveTo(X - w * .04, Y - h * .78, X - w * .2, Y - h * .74, X - w * .36, Y - h * .42); } } c.fill();
      } }
  }

  /* ---------- the river, f .24: the far bank with its woods and fields, the dike, and the wide water that runs along with us. It ends at the right, where it bends away behind the town ---------- */
  var HL = line([[-1250, 622], [-900, 630], [-420, 620], [0, 632], [420, 622], [760, 630], [1120, 620], [1440, 630], [1800, 622], [2200, 632]]);
  var DIKE = line([[-1250, 652], [1180, 652], [1330, 656], [1500, 676], [1640, 716], [1900, 730]]), SHORE = up(DIKE, 13);
  var STREAM = "#48aacf", STREAMD = "#2f8dbc", STREAML = "#8dd0e3";
  function drawRiver(a, b) {
    var g = mix("#33796d", HAZE, .16);
    [[-760, -130, 46], [-60, 420, 40], [520, 860, 34], [1180, 1700, 48], [-1500, -830, 44]].forEach(function (q, i) { if (on(q[0], q[1] - q[0])) K.ridge(q[0], q[1], 650, q[2], g, i * 6 + 5, "day", true); });
    ground(HL, a, b, 760, mix(G.d, HAZE, .3)); ground(HL, a, b, up(HL, 4), mix(G.c, HAZE, .3));
    var top = up(HL, 7), bot = up(DIKE, -5);
    fields(top, bot, [[-1100, 10], [-920, 8], [-740, 12], [-560, 4]], "rly", 1); fields(top, bot, [[-300, 10], [-110, 8], [90, 6], [270, 0]], "lgr", 1); fields(top, bot, [[560, 12], [740, 6], [930, 0], [1120, -8]], "yrl", 1);
    [[-640, 2], [-616, 5], [-480, 3], [-20, 3], [6, 0], [34, 4], [330, 1], [356, 0], [470, 4], [496, 3], [1150, 3], [1180, 0], [1206, 1], [1330, 4], [1360, 0], [1392, 3], [1432, 1]].forEach(function (q, j) { if (on(q[0] - 40, 80)) K.tree(q[0], HL(q[0]) + 14 + (j % 2) * 3, 13 + (j * 7) % 8, q[1]); });
    /* the dike with the path on its crown, its stone foot, then the water */
    ground(DIKE, a, b, 800, mix(G.a, G.b, .5)); ground(up(DIKE, -4), a, b, up(DIKE, 1), mix(C.conc, HAZE, .2)); ground(up(DIKE, 8), a, b, 800, mix(C.concS, HAZE, .3));
    ground(SHORE, a, b, 800, STREAMD); ground(up(SHORE, 9), a, b, 800, STREAM);
    /* what stands on the far bank shows in the water as a few flat, darker pieces */
    [[-900, 210], [-420, 160], [40, 240], [560, 180], [900, 260], [1210, 190]].forEach(function (q, i) { if (on(q[0], q[1])) R(q[0], SHORE(q[0]) + 13 + (i % 3) * 3, q[1], 4, mix(STREAM, STREAMD, .55), 2); });
    drawViaduct(a, b);
  }
  var FLOW = [[-820, 684, 60], [-560, 694, 84], [-300, 682, 50], [-90, 692, 72], [150, 686, 56], [330, 696, 90], [505, 682, 48], [672, 692, 76], [842, 684, 54], [985, 695, 80], [1120, 686, 46], [1244, 696, 60]];
  function riverLive(T) { FLOW.forEach(function (q, i) { var x = q[0] + 11 * Math.sin(T * .8 + i * 2.1); if (E.seen(x, q[2])) K.mark(x, q[1], q[2], i % 3 ? STREAML : "#b9e2ea"); }); }

  /* the railway over it: three steel arches in the middle, plain girders to both sides, piers in the water, and one local train */
  var RAIL = 632, ARCH = [[506, 262], [768, 262], [1030, 262]];
  var STEEL = ["#e3ebf5", "#93a8cf", "#6d86b8"];
  function drawViaduct(a, b) {
    var x, l = Math.max(-1200, a), r = Math.min(1990, b);
    for (x = -1190; x < 1980; x += 124) if (on(x - 14, 40) && !(x > 480 && x < 1300)) { var f = Math.min(735, SHORE(x) + 30); R(x - 7, RAIL + 8, 14, f - RAIL - 8, C.conc); R(x + 2, RAIL + 8, 5, f - RAIL - 8, C.concS); }
    [506, 768, 1030, 1292].forEach(function (x) { if (!on(x - 30, 60)) return; R(x - 17, RAIL + 9, 34, 8, C.concS, 2); R(x - 11, RAIL + 15, 22, 46, C.conc); R(x + 3, RAIL + 15, 8, 46, C.concS); K.mark(x - 28, 692, 58, "#b9e2ea"); });
    if (r > l) { R(l, RAIL, r - l, 6, STEEL[0]); R(l, RAIL + 6, r - l, 6, STEEL[2]); }
  }
  function archArt() { return E.art("s3-arch", [500, RAIL - 74, 800, 78], M.B(), function () { var s = STEEL[0], d = STEEL[1], dd = STEEL[2], i; ARCH.forEach(function (q) {
      if (!on(q[0], q[1])) return; var x0 = q[0] + 5, w = q[1] - 10, h = 62, c = E.ctx; function y(u) { return RAIL - 2 - h * (1 - Math.pow(2 * u - 1, 2)); }
      for (i = 1; i < 9; i++) R(x0 + w * i / 9 - 1.6, y(i / 9), 3.2, RAIL - y(i / 9), d);
      c.lineCap = "round"; [[dd, 11, 2], [s, 8, 0]].forEach(function (p) { c.strokeStyle = p[0]; c.lineWidth = p[1]; c.beginPath(); for (i = 0; i <= 24; i++) c[i ? "lineTo" : "moveTo"](x0 + w * i / 24, y(i / 24) + p[2]); c.stroke(); });
    }); }); }
  function trainArt() { return E.art("s3-train", [-2, -30, 354, 32], M.B(), function () {
    for (var i = 0; i < 4; i++) { var x = i * 87; R(x + 5, -4, 74, 4, C.navy); R(x, -25, 84, 21, C.white, i === 3 ? [2, 8, 3, 2] : i ? 2 : [6, 2, 2, 2]); R(x, -10, 84, 4, C.steelL); R(x + 76, -25, 8, 21, C.whiteS, i === 3 ? [0, 8, 3, 0] : [0, 2, 2, 0]);
      [8, 25, 42, 59].forEach(function (w) { R(x + w, -21, 12, 8, C.glassS, 1.5); }); if (i === 1 || i === 2) { R(x + 26, -29, 24, 4, C.whiteS, 1); } }
  }); }
  /* its front at T = 20: it comes out from behind the hill and goes in behind the first houses of the town */
  function trainX(T) { return (V.tall ? 620 : 120) + (V.tall ? 320 : 292) * (T - 20); }

  /* ---------- the blue city, f .24: tall blocks of flats and offices, the colour of the air between us ---------- */
  var TOWNB = "#7fafe0", TOWNF = "#7ba9de";
  /* a row of buildings from x on: [width, height, family, material, crown, seed, gap before it] */
  function rowOf(l, x, y, o, n) { for (var i = 0; i < (n || l.length); i++) { var q = l[i % l.length], s = q[5] + (i >= l.length ? 3 : 0), w = q[0] + (i >= l.length ? 8 : 0); x += q[6] || 0; if (on(x - 8, w + 30)) K.bld(x, y, w, q[1] + (i >= l.length ? (i * 13) % 37 - 14 : 0), q[2], q[3], q[4], s, o); x += w; } return x; }
  var BACKROW = [[92, 236, "flats", "slate", "tank", 3], [104, 286, "offices", "glass", "plant", 6, 26], [88, 212, "ribbon", "pale", "none", 2, -14], [116, 312, "glass", "slate", "mast", 9, 40], [96, 262, "flats", "pale", "stair", 5, -16], [124, 226, "offices", "slate", "chill", 8, 30], [98, 372, "ribbon", "glass", "frame", 4, 34], [112, 300, "flats", "slate", "drum", 7, -12], [90, 246, "offices", "pale", "tank", 1, 28], [108, 342, "glass", "glass", "plant", 12, 22], [120, 276, "flats", "slate", "stair", 11, -18]];
  var FRONTROW = [[118, 148, "flats", "pale", "tank", 2], [96, 192, "offices", "slate", "stair", 5, -12], [130, 124, "ribbon", "pale", "chill", 7, 18], [104, 218, "flats", "slate", "drum", 3, -10], [92, 166, "offices", "pale", "plant", 8, 22], [124, 242, "flats", "pale", "stair", 6, -14], [110, 142, "ribbon", "slate", "none", 1, 20], [98, 200, "glass", "glass", "frame", 4, -10], [126, 172, "flats", "pale", "tank", 9, 16], [102, 226, "offices", "slate", "chill", 10, -12]];
  function drawMid(a, b) {
    if (on(1470, 300)) K.ridge(1470, 1980, 712, 52, mix("#33796d", HAZE, .06), 14, "day", true);
    rowOf(BACKROW, 1905, 712, { air: TOWNB, t: .52, foot: false, base: false }, 24);
    if (on(CRANE.x - 40, 80)) crane();
    rowOf(FRONTROW, 1838, 712, { air: TOWNF, t: .32, foot: false, base: false }, 25);
    for (var x = 1800, i = 0; x < 4560; x += 58 + (i * 23) % 47, i++) if (on(x - 30, 60)) K.tree(x, 714, 17 + (i * 5) % 9, i % 9);
    [1560, 1770].forEach(function (x) { pylon(x, 700, 196); });
    ground(function () { return 700; }, Math.max(a, 1520), b, 760, mix(G.a, HAZE, .16));
  }
  /* a steel pylon of the river line; its wires go from one to the next and in behind the first houses */
  function pylon(x, y, h) {
    if (!on(x - 60, 340)) return; var c = "#5b77ad", i; function at(v) { return 5 + 17 * v * v; } function P(s, v) { return [x + s * at(v), y - h + h * v]; }
    E.line([P(-1, 0), P(-1, 1)], c, 4); E.line([P(1, 0), P(1, 1)], mix(c, C.navy, .3), 4); for (i = 0; i < 6; i++) { var u = .16 + i * .14, w = u + .14; E.line([P(i % 2 ? -1 : 1, u), P(i % 2 ? 1 : -1, w)], c, 3); }
    [[.08, 36], [.24, 46], [.4, 38]].forEach(function (q) { var Y = y - h + h * q[0]; E.poly([[x - q[1], Y], [x, Y - 9], [x + q[1], Y], [x + q[1], Y + 3], [x - q[1], Y + 3]], c); });
    if (x < 1700) [[.08, 36], [.24, 46], [.4, 38]].forEach(function (q) { [-1, 1].forEach(function (s) { var Y = y - h + h * q[0] + 9, X = x + s * q[1]; E.line("M" + X + " " + (Y - 6) + "Q" + (X + 105) + " " + (Y + 26) + " " + (X + 210) + " " + (Y - 6), "#7f98c6", 3); }); });
    else [[.08, 36], [.24, 46], [.4, 38]].forEach(function (q) { var Y = y - h + h * q[0] + 3, X = x + q[1]; E.line("M" + X + " " + Y + "Q" + (X + 80) + " " + (Y + 30) + " " + (X + 190) + " " + (Y + 14), "#7f98c6", 3); });
  }
  var CRANE = { x: 2670, top: 296 };
  function crane() { var x = CRANE.x, y = CRANE.top, c = "#dfe6f2", d = "#8ea3ca", i; R(x - 7, y, 4, 420, c); R(x + 3, y, 4, 420, d); for (i = 0; i < 26; i++) E.line([[x - 5, y + i * 15 + (i % 2 ? 0 : 15)], [x + 5, y + i * 15 + (i % 2 ? 15 : 0)]], d, 3); }
  /* the arm of the crane swings: seen from the side it only grows shorter and longer; the trolley runs on it */
  function craneLive(T) {
    var x = CRANE.x, y = CRANE.top, s = Math.cos(.55 + .5 * Math.sin(T * .34)), l = 176 * s, b = 62 * s, c = "#eef2f8", d = "#8ea3ca", h = 40 + 9 * Math.sin(T * .7), u = .62 + .2 * Math.sin(T * .45); if (!E.seen(x - 240, 480)) return;
    E.line([[x, y - 36], [x - l * .72, y - 9]], d, 3); E.line([[x, y - 36], [x + b, y - 7]], d, 3); R(x - l, y - 11, l + b, 4, c); R(x - l * .96, y - 3, l * .96 + b, 3, d); for (var i = 1; i < 9; i++) E.line([[x - l * i / 9, y - 9], [x - l * (i - .5) / 9, y - 2]], d, 3);
    R(x + b - 22 * s, y - 8, 24 * s, 17, C.concD, 2); R(x - 9, y - 14, 18, 18, c, 3); R(x - 8, y - 10, 8, 8, C.glassS, 1); E.poly([[x - 5, y - 12], [x, y - 40], [x + 5, y - 12]], d);
    R(x - l * u - 6, y - 3, 12, 6, C.fork, 1); R(x - l * u - 1.5, y + 2, 3, h, d); R(x - l * u - 12, y + h, 24, 9, C.fork, 1);
  }

  /* ---------- the near land, f .34: farms on the river's near bank, a tea hill, the school; then the interchange and the town's street front ---------- */
  var CREST = line([[-1300, 700], [600, 702], [980, 700], [1120, 668], [1230, 660], [1330, 676], [1440, 706], [2500, 704], [5000, 704]]);
  var ROAD = line([[-900, 744], [600, 744], [1000, 742], [1180, 736], [1420, 744], [5000, 746]]);
  var NEAR = line([[-900, 786], [600, 790], [900, 780], [1300, 784], [1600, 792], [1900, 782], [2300, 792], [3100, 782], [3500, 792], [4200, 790], [4560, 782], [5000, 790]]);
  var LANE = mix(C.conc, G.c, .12), LANES = mix(C.conc, C.trunk, .3), AIR = { air: "#8fb8de", t: .12 };
  function road(a, b) { ground(up(ROAD, -4), a, b, up(ROAD, 9), LANES); ground(up(ROAD, -5), a, b, up(ROAD, 5), LANE); }
  function house(x, w, h, i) { if (on(x - 14, w + 40)) K.house(x, ROAD(x + w / 2) - 4, w, h, i, { air: AIR.air, t: .04 }); }
  function tree(x, y, r, i) { if (on(x - 2 * r, 4 * r)) K.tree(x, y, r, i); }
  function cedar(x, y, h, i) { if (on(x - h, 2 * h)) K.conifer(x, y, h, i); }
  function pine(x, y, h, i) { if (on(x - h, 2 * h)) K.pine(x, y, h, i); }
  function hedge(a, b, y, h, s, i) { if (on(a, b - a)) K.hedge(a, b, y, h, s, i); }
  /* trees behind a farm: [x, r, kind], their feet always above the yard */
  function grove(l, d) { l.forEach(function (q) { if (q[2] > 9) cedar(q[0], ROAD(q[0]) - (d || 12), q[1], q[2] - 10); else tree(q[0], ROAD(q[0]) - (d || 12), q[1], q[2]); }); }
  function drawLand(a, b) {
    var e = Math.min(b, 2520);
    ground(CREST, a, b, 900, G.b); ground(CREST, a, b, up(CREST, 4), mix(G.b, G.c, .7));
    var top = up(CREST, 8), low = up(ROAD, -9), road1 = up(ROAD, 9);
    fields(top, low, [[-960, 14], [-780, 10], [-590, 12], [-400, 4], [-220, 0]], "rlyg", 1); fields(top, low, [[-60, 16], [130, 12], [330, 6], [520, 0]], "ylr", 1); fields(top, low, [[1010, 6], [1080, 0]], "l", 1);
    tea(1066, 1420, up(CREST, 6), up(ROAD, -8), 5);
    /* a row of trees on the near bank, with openings to the water */
    [[-880, 20, 0], [-850, 24, 3], [-690, 19, 1], [-300, 22, 4], [-272, 18, 0], [560, 19, 1], [584, 24, 0], [1452, 22, 3], [1480, 27, 0]].forEach(function (q) { tree(q[0], CREST(q[0]) + 8, q[1], q[2]); });
    grove([[-520, 27, 0], [-490, 66, 11], [-396, 24, 3]]); house(-500, 92, 56, 4);
    grove([[196, 27, 4], [288, 72, 10], [306, 58, 11], [398, 24, 1]]); house(206, 96, 56, 6); house(316, 62, 42, 8);
    grove([[634, 26, 1], [664, 21, 4], [760, 24, 0], [786, 74, 10], [804, 62, 12]]); house(652, 98, 56, 0); hedge(566, 640, ROAD(600) - 2, 16, 4, 1);
    grove([[880, 25, 3], [908, 22, 0], [980, 20, 4]]); house(894, 88, 52, 9);
    school(1506, 740);
    ground(ROAD, a, b, 900, mix(G.a, "#2f8a4e", .3));
    fields(road1, NEAR, [[-920, 28], [-740, 26], [-560, 24], [-380, 16], [-200, 4], [-20, -12]], "ygrlr"); fields(road1, NEAR, [[90, 26], [280, 18], [470, 8], [640, 0], [830, -10], [1010, -20]], "rlywg"); fields(road1, NEAR, [[1120, 24], [1290, 10], [1420, -4]], "dl");
    road(a, e);
    tree(1034, ROAD(1034) + 20, 20, 7); pine(1090, ROAD(1090) + 14, 44, 0); tree(-150, 764, 22, 1); if (on(1010, 60)) K.bush(1060, 764, 12, 2);
    /* the school's ground: sand, a white line, the high net round it */
    if (on(1440, 520)) { E.poly([[1470, 750], [1944, 750], [1970, 786], [1446, 786]], mix("#d9b98d", G.c, .18)); E.line([[1530, 768], [1890, 768]], C.white, 3); }
    /* the green inside the interchange: a pond that takes the rain, clipped shrubs, a few trees */
    if (on(1990, 480)) { E.fill("M2090 752C2130 746 2230 746 2262 752C2276 757 2262 764 2230 766C2180 769 2110 768 2088 762C2076 758 2078 754 2090 752Z", mix(G.a, C.treeS, .5)); E.fill("M2100 754C2140 749 2220 749 2250 754C2260 758 2250 762 2226 764C2180 767 2116 766 2098 761C2090 758 2092 756 2100 754Z", STREAM); K.mark(2130, 757, 60, STREAML); }
    [[2004, 24, 1], [2030, 18, 3], [2122, 17, 0], [2228, 26, 4], [2256, 20, 0], [2338, 23, 3]].forEach(function (q) { tree(q[0], 750, q[1], q[2]); }); hedge(2130, 2208, 750, 13, 3, 1); hedge(2290, 2430, 752, 15, 8, 0);
    ground(NEAR, a, b, 900, mix(G.a, C.tree, .34)); ground(NEAR, a, b, up(NEAR, 5), mix(G.b, G.a, .3));
  }
  /* a primary school: three storeys of class rooms, the stair tower with the clock, the gymnasium's round roof beside it, cherry trees, the net of the sports ground */
  function school(x, y) {
    if (!on(x - 60, 560)) return; var w = mix("#ece3cf", AIR.air, .1), s = mix("#b9b6c4", AIR.air, .12), g = mix(C.glassS, AIR.air, .2), i, j;
    /* gymnasium */
    E.fill("M" + (x + 300) + " " + (y - 58) + "C" + (x + 330) + " " + (y - 88) + " " + (x + 402) + " " + (y - 88) + " " + (x + 432) + " " + (y - 58) + "Z", mix(C.steelL, AIR.air, .2)); E.fill("M" + (x + 392) + " " + (y - 79) + "C" + (x + 410) + " " + (y - 74) + " " + (x + 424) + " " + (y - 66) + " " + (x + 432) + " " + (y - 58) + "H" + (x + 400) + "Z", mix(C.steel, AIR.air, .2));
    R(x + 306, y - 58, 120, 58, w); R(x + 402, y - 58, 24, 58, s); for (i = 0; i < 4; i++) R(x + 316 + i * 21, y - 48, 14, 13, g, 1); R(x + 340, y - 24, 36, 24, mix(C.steel, AIR.air, .3)); R(x + 306, y - 60, 120, 4, C.white);
    /* class rooms */
    R(x, y - 92, 268, 92, w); R(x + 236, y - 92, 32, 92, s); R(x - 4, y - 97, 276, 7, C.white, 1);
    for (j = 0; j < 3; j++) for (i = 0; i < 8; i++) { if (i === 4) continue; R(x + 9 + i * 32, y - 84 + j * 29, 26, 17, i === 7 ? mix(g, C.navy, .2) : g, 1); R(x + 21 + i * 32, y - 84 + j * 29, 3, 17, i === 7 ? s : w); }
    R(x + 126, y - 128, 48, 128, mix(w, C.white, .4)); R(x + 164, y - 128, 10, 128, s); R(x + 122, y - 134, 56, 8, C.white, 1); E.circ(x + 146, y - 108, 13, C.steel); E.circ(x + 146, y - 108, 10, C.white); R(x + 144.4, y - 116, 3.2, 9, C.navy); R(x + 145, y - 109.4, 7, 3.2, C.navy); R(x + 136, y - 26, 24, 26, g, 1); for (i = 0; i < 2; i++) R(x + 140, y - 84 + i * 29, 18, 16, g, 1);
    [[-24, 24, 0], [280, 22, 3], [446, 25, 1], [470, 20, 4]].forEach(function (t) { tree(x + t[0], y + 3, t[1], t[2]); });
  }
  /* ---------- the interchange, f .34: a ramp climbs from the land on slim piers and goes in behind the first tall houses ---------- */
  var RAMP = [1800, 2700];
  function rampY(x) { return 750 - 108 * E.sine(x, 1800, 2380); }
  function rampSlope(x) { return Math.atan2(rampY(x + 6) - rampY(x - 6), 12); }
  function drawRamp() {
    var x, y0 = function (x) { return rampY(x); }, a = RAMP[0], b = RAMP[1]; [1966, 2070, 2176, 2284, 2392, 2500, 2608].forEach(function (x) { var y = rampY(x) + 12; E.poly([[x - 26, y], [x + 26, y], [x + 7, y + 16], [x + 7, 764], [x - 7, 764], [x - 7, y + 16]], C.conc); R(x - 15, 758, 30, 8, C.concS, 1); R(x - 15, 758, 30, 3, C.white, 1); E.poly([[x + 8, y], [x + 26, y], [x + 7, y + 16], [x + 7, 764], [x + 1, 764], [x + 1, y + 16]], C.concS); });
    ground(y0, a, b, up(y0, 16), C.concD); ground(y0, a, b, up(y0, 9), C.concS); ground(up(y0, -9), a, b, up(y0, 1), C.conc); ground(up(y0, -10), a, b, up(y0, -6), C.white);
    for (x = a + 20; x < b; x += 72) R(x, rampY(x) - 5, 3, 13, C.concS);
  }
  /* small traffic, whole little drawings: 0 saloon, 1 van, 2 lorry, 3 compact */
  function miniArt(i) { return E.art("s3-mini" + i, [-2, -30, 74, 34], M.B(), function () {
    var b = ["#e8edf5", "#4a72b4", "#dfe5ef", "#7fb0c4"][i], s = mix(b, C.navy, .26), g = C.glassS, w = [48, 46, 66, 42][i];
    if (i === 2) { R(0, -27, 44, 22, b, 2); R(36, -27, 8, 22, s); R(46, -21, 18, 17, C.steelL, [2, 5, 2, 1]); R(54, -18, 8, 7, "#cfe4f0", 1); R(0, -6, 62, 4, C.navy); }
    else { if (i === 1) { E.fill("M0 -6V-20Q0 -23 3 -23H34Q38 -23 41 -14L46 -11V-5H0Z", b); R(4, -20, 13, 7, g, 1); R(19, -20, 14, 7, g, 1); } else { E.fill("M0 -5V-12Q1 -14 8 -15L13 -21Q15 -23 19 -23H" + (w - 20) + "Q" + (w - 16) + " -23 " + (w - 11) + " -15L" + (w - 2) + " -12Q" + w + " -11 " + w + " -5Z", b); E.fill("M12 -15L16 -20H" + (w - 19) + "L" + (w - 14) + " -15Z", g); R((w >> 1) - 2, -21, 3, 7, b); } R(0, -7, w, 3, s); }
    [10, w - 11].forEach(function (x) { E.circ(x, -4.4, 5, C.tyre); E.circ(x, -4.4, 2.2, C.hub); });
  }); }
  var MINI = [[0, 0], [214, 1], [330, 3], [596, 2], [742, 0]];
  function rampLive(T) { var W = []; MINI.forEach(function (q) {
    var w = [48, 46, 66, 42][q[1]], x = 1800 + E.mod(q[0] + 128 * (T - 20), 880); if (!E.seen(x - 10, 80)) return; var a = rampSlope(x + w / 2), s = Math.sin(a), c = Math.cos(a), X = x + w / 2 * (1 - c), Y = rampY(x + w / 2) - 6 - s * w / 2;
    E.put(miniArt(q[1]), X, Y, 1, a); [10, w - 11].forEach(function (u) { W.push([X + u * c + 4.4 * s, Y + u * s - 4.4 * c, 4.6, x / 5]); });
  }); spin(W); }

  /* the street front, f .34: from x 2420 on */
  var STREET = [[124, 178, "flats", "pale", "tank", 2], [104, 262, "offices", "slate", "plant", 6, -10], [132, 134, "ribbon", "cream", "chill", 7, 14], [96, 214, "flats", "sage", "stair", 3, -8], [112, 304, "glass", "glass", "mast", 4, 18], [128, 168, "flats", "cream", "drum", 5, -10], [100, 236, "ribbon", "slate", "frame", 9, 14], [118, 152, "shop", "pale", "cube", 1, 12], [108, 274, "flats", "pale", "tank", 8, -8], [122, 196, "offices", "clay", "stair", 10, 16], [98, 244, "flats", "slate", "chill", 11, -10], [130, 146, "ribbon", "pale", "garden+rail", 12, 14]];
  function drawStreet(a, b) {
    if (on(RAMP[0], RAMP[1] - RAMP[0])) drawRamp();
    /* at the ramp's foot a grove, so that the cars come out from behind it */
    [[1776, 24, 4], [1800, 30, 0], [1836, 27, 1]].forEach(function (q) { tree(q[0], 762, q[1], q[2]); }); hedge(1740, 1880, 768, 26, 6, 1);
    if (!on(2440, 2600)) return;
    rowOf(STREET, 2560, 752, { air: "#7fadde", t: .24, foot: false }, 21);
    if (on(2470, 130)) { K.gasHolder(2502, 752, 44, ["#a9cbd6", "#6d9dbb"]); }
    for (var x = 2450, i = 0; x < 4980; x += 74 + (i * 31) % 83, i++) if (i % 5 !== 3) tree(x, 758, 20 + (i * 7) % 11, [0, 3, 1, 4, 0, 2, 5][i % 7]);
    hedge(2430, 2960, 768, 24, 5, 0); hedge(3010, 3560, 768, 25, 9, 1); hedge(3610, 4240, 768, 24, 13, 0); hedge(4290, 4960, 768, 25, 17, 1);
  }

  /* ---------- the verge, f .5: the planted bank between the land and the road ---------- */
  var bankTop = wave(784, 4, .0051, .7, 3, .0132, 2);
  function drawVerge(a, b) {
    ground(bankTop, a, b, 1200, mix(G.a, C.tree, .56)); ground(bankTop, a, b, up(bankTop, 5), mix(G.a, G.c, .36));
    [[-560, 38, 1], [-500, 30, 4], [150, 36, 0], [212, 30, 4], [700, 34, 0], [752, 30, 4], [1290, 32, 4], [1336, 38, 1], [1962, 32, 3], [2014, 40, 0], [2736, 40, 1], [3176, 38, 2], [3240, 32, 3], [3900, 40, 1], [3956, 32, 5], [4460, 40, 0], [4700, 33, 1], [4754, 40, 2], [5150, 34, 4], [5202, 40, 0]].forEach(function (q) { tree(q[0], 804, q[1], q[2]); });
    cedar(2086, 804, 96, 2); cedar(2120, 804, 78, 1); cedar(2840, 804, 104, 1); cedar(2880, 804, 86, 2); cedar(3600, 804, 106, 0); cedar(3638, 804, 88, 1); cedar(4900, 804, 104, 2); cedar(4938, 804, 86, 0);
    [[-700, -300], [-260, 80], [110, 380], [350, 780], [830, 1010], [1070, 1190], [1230, 1450], [1500, 1660], [1720, 2010], [1990, 2270], [2330, 2560], [2620, 2990], [3040, 3380], [3400, 3760], [3800, 4110], [4180, 4560], [4610, 4860], [4900, 5240], [5290, 5520]].forEach(function (q, i) { hedge(q[0], q[1], 820, 36 + (i * 7) % 11, i + 3, [0, 2, 1, 0, 1, 2, 0, 1, 2, 0, 1, 1, 0, 1, 0, 1, 2, 0, 1][i]); });
  }

  /* ---------- the one sign, f .5: a cantilever sign on one strong post beside the board, as they stand along the Kan-Etsu ---------- */
  var SIGN = 2740, GREEN = "#006247";
  /* where it stands: [x, the board's upper edge, size, where the ground lies in its own units]. On upright tablets the site's buttons lie lower and the picture is wider: there it hangs higher on a longer post, so
     that it passes wholly above them */
  function signAt() { return !V.tall ? [SIGN, 316, 1, 476] : V.W < 900 ? [SIGN - 470, 400, .8, 492] : [SIGN - 248, 190, .8, 754]; }
  /* its x, for the page's buttons (player.js) */
  Object.defineProperty(root.F2S, "signX", { get: function () { return signAt()[0]; }, configurable: true });
  function drawSign() {   /* in its own units: the board's upper left corner is 0, 0; g is the ground */
    var g = signAt()[3];
    var P = mix(C.concS, C.concD, .3);
    R(-30, g - 7, 84, 7, E.rgba(C.ink, .2), 3);
    [44, 120].forEach(function (y) { R(-40, y, 80, 13, P); R(-40, y, 80, 5, C.conc); });
    R(-57, 34, 22, g - 44, P); R(-57, 34, 8, g - 44, C.conc); R(-41, 34, 6, g - 44, C.concD); R(-60, 28, 28, 8, C.concS, 3);     /* the post ends just over its upper arm */ R(-64, g - 22, 36, 8, C.concD, 2); R(-64, g - 22, 26, 8, P, 2);
    R(-68, g - 15, 44, 14, C.conc, 2); R(-33, g - 15, 9, 14, C.concS, 2);
    R(5, 5, 440, 170, mix(GREEN, C.ink, .45), 11); R(0, 0, 440, 170, C.white, 11); R(5, 5, 430, 160, GREEN, 7);
    E.text("関越自動車道", 220, 37, 44, C.white, 110); R(24, 68, 392, 4, C.white); E.text("新潟", 122, 102, 50, C.white, 110); E.text("前橋", 318, 102, 50, C.white, 110);
    E.text("Niigata", 122, 145, 26, C.white, 30); E.text("Maebashi", 318, 145, 26, C.white, 30);
    K.bush(-78, g + 3, 19, 1);
  }

  /* ---------- under the road, f 1: 2160 long, in two pieces. Beyond the deck the far side of the bank in the light, then the piers on the near one ---------- */
  var LONG = 2160, turn = Math.PI * 2 / LONG, bankFar = function (x) { return 941 + 5 * Math.sin(x * turn * 2 + 2) + 3 * Math.sin(x * turn * 5); }, bankLine = function (x) { return 962 + 6 * Math.sin(x * turn * 3 + 1) + 4 * Math.sin(x * turn * 7); };
  function pier(x) {   /* the bridge pier of scene 05 as it stands on land: head, column, footing */
    var y = bankLine(x) + 16, S = mix(C.under, C.concD, .3); if (!on(x - 100, 260)) return;
    R(x + 10, y - 8, 104, 9, E.rgba(C.ink, .2), 4.5);
    function half(d, i, u) { var o = x + d * 84, q = x + d * i, h = x + d * u; E.poly([[o, 916], [h, 916], [h, 932], [q, 950], [q, y - 10], [x + d * 40, y - 10], [x + d * 40, 950], [o, 934]], d < 0 ? C.conc : C.concD); }
    E.poly([[x - 84, 916], [x + 84, 916], [x + 84, 934], [x + 40, 950], [x + 40, y - 10], [x - 40, y - 10], [x - 40, 950], [x - 84, 934]], C.concS); half(-1, 24, 62); half(1, 22, 58); R(x - 84, 916, 168, 13, S); R(x + 58, 916, 26, 13, mix(C.under, C.ink, .1));
    R(x - 30, y - 16, 62, 15, C.concS); R(x - 54, y - 16, 30, 15, C.conc, [2, 0, 0, 2]); R(x + 26, y - 16, 28, 15, C.concD, [0, 2, 2, 0]); R(x - 54, y - 16, 80, 4, C.white, [2, 0, 0, 0]); R(x + 26, y - 16, 28, 4, C.concS, [0, 2, 0, 0]);
  }
  function drawBank(a, b) {
    var shade = mix(C.treeD, C.under, .34);
    R(a, 918, b - a, 100, mix(G.a, C.treeS, .55)); [-LONG, 0, LONG].forEach(function (o) { [[60, 330, 0], [560, 760, 1], [900, 1330, 2], [1560, 1700, 0], [1830, 2090, 1]].forEach(function (q, i) { hedge(o + q[0], o + q[1], 950, 25, i + 41, q[2]); }); });
    ground(function () { return 916; }, a, b, function (x) { return 931 + 3 * Math.sin(x * turn * 4); }, shade);
    ground(bankFar, a, b, 1020, mix(G.a, C.tree, .3)); ground(bankFar, a, b, up(bankFar, 4), mix(G.a, G.c, .45));
    var y = up(bankLine, 9); ground(y, a, b, 1020, G.bank); ground(y, a, b, up(y, 5), mix(G.bank, G.c, .5));
    [600, 1320, 2040, -120].forEach(pier);      /* 600 + n x 720: the first one stands clear of the abutment's slope */
    [600, 1320, 2040].forEach(function (x, i) { if (on(x - 90, 200)) { K.bush(x - 58, 984, 15, i % 2); K.bush(x + 66, 985, 12, 2); } });
    [[90, 24, 0], [430, 20, 1], [860, 26, 0], [1470, 22, 1], [1560, 24, 0], [1890, 20, 1]].forEach(function (q) { if (on(q[0] - 60, 120)) K.bush(q[0], 992, q[1], q[2]); });
    [[150, 520, 34, 0], [660, 830, 28, 1], [930, 1260, 36, 0], [1390, 1650, 30, 1], [1740, 2010, 36, 0]].forEach(function (q, i) { hedge(q[0], q[1], 1016, q[2], i + 21, q[3]); });
    if (deep()) lowBank(a, b);
  }
  /* pictures that show more ground (upright ones, and wide ones that are narrow): the bank goes on below 1016, planted in the hand of the shrubs near the lens: long low swells of the ground, hedge rows, and between
     them azaleas in flower. All of it inside 0 to 2160, so that it repeats clean, and nothing lies across 530, where the drawing of the hill ends (4850) */
  function deep() { return V.tall || V.W < 1900; }
  function azalea(x, y, r, k, p) {
    if (!on(x - 2 * r, 4 * r)) return; K.bush(x, y, r, k); var R = E.rng(Math.round(x)), n, a, d, c = p ? [PINK[2], PINK[3]] : [PINK[0], PINK[2]];
    for (n = 0; n < 20; n++) { a = -2.95 + 2.6 * R(); d = r * (.42 + .54 * R()); a = [x + Math.cos(a) * d * 1.2, y - r * .26 + Math.sin(a) * d * .8]; E.circ(a[0], a[1], 3.7, c[0]); E.circ(a[0] - .8, a[1] - .9, 2.2, c[1]); }
  }
  function lowBank(a, b) {
    var f = function (x) { return 1052 + 7 * Math.sin(x * turn * 2 + .6) + 4 * Math.sin(x * turn * 5 + 2); };
    R(a, 1014, b - a, 110, G.bank);
    [[604, 1180, 1060, 22], [1200, 1700, 1070, 20], [1650, 2150, 1056, 22], [40, 510, 1066, 20], [900, 1420, 1112, 18], [1560, 2060, 1116, 16]].forEach(function (q) {
      if (!on(q[0], q[1] - q[0])) return; var m = (q[0] + q[1]) / 2, y = q[2], h = q[3]; function lens(t, c) { E.fill("M" + q[0] + " " + y + "Q" + m + " " + (y - 2 * h + t) + " " + q[1] + " " + y + "Q" + m + " " + (y + h) + " " + q[0] + " " + y + "Z", c); }
      lens(0, mix(G.bank, G.c, .34)); lens(9, mix(G.bank, G.a, .34)); });
    [[236, 500, 40, 1], [812, 1010, 34, 0], [1236, 1500, 42, 1], [1716, 1960, 36, 0]].forEach(function (q, i) { hedge(q[0], q[1], f((q[0] + q[1]) / 2) + 18, q[2], i + 61, q[3]); });
    [[118, 25, 0, 1], [262, 33, 2, 0], [330, 24, 0, 0], [626, 27, 2, 1], [716, 20, 0, 0], [842, 31, 0, 0], [1052, 24, 2, 1], [1216, 34, 2, 0], [1290, 25, 0, 1], [1530, 28, 0, 0], [1748, 24, 2, 1], [1936, 33, 0, 0], [2010, 23, 2, 0]].forEach(function (q) { azalea(q[0], f(q[0]) + 26, q[1], q[2], q[3]); });
  }

  /* ---------- the road, f 1: ONE carriageway, everything on it goes to the right. From far to near: the low barrier (for a stretch with clear noise panels on it), the left lane, where the
     slower traffic keeps, the dashed line, and our four trucks in the lane nearest to us. In Japan one drives on the left: what comes the other way would be on OUR side of them, never beyond ---------- */
  var WALLT = 778, FARROAD = 792, LINEY = 843, WALLC = [mix(C.conc, C.concS, .45), C.concS, C.white];
  function each(l, step, off, fn) { for (var x = Math.ceil((l.l - 60 - off) / step) * step + off; x < l.r + 60; x += step) fn(x); }
  var NOISE = [[7060, 8160], [9480, 10900]];
  function carriageway(l) {
    var a = l.l - 4, w = l.r - l.l + 8;
    NOISE.forEach(function (n) {
      var p = Math.max(n[0], a), q = Math.min(n[1], a + w), x; if (q <= p) return;
      R(p, WALLT - 78, q - p, 78, "rgba(150,205,228,.34)"); for (x = Math.max(n[0], Math.floor(p / 110) * 110); x < q; x += 110) { if (x + 86 < n[1] && x + 20 > n[0]) E.poly([[x + 38, WALLT - 78], [x + 60, WALLT - 78], [x + 30, WALLT], [x + 8, WALLT]], "rgba(255,255,255,.2)"); }
      for (x = n[0]; x <= n[1]; x += 110) if (x > a - 10 && x < a + w) { R(x - 4, WALLT - 84, 8, 88, "#7f90b8"); R(x - 4, WALLT - 84, 3, 88, "#c6d0e4"); }
      R(p, WALLT - 82, q - p, 5, "#dfe6f1"); R(p, WALLT - 42, q - p, 3, "#a9b9d8");
    });
    R(a, WALLT, w, 16, WALLC[0]); R(a, WALLT, w, 4, WALLC[2]); R(a, WALLT + 11, w, 5, WALLC[1]); each(l, 160, 40, function (x) { R(x, WALLT + 4, 4, 9, WALLC[1]); });
    R(a, FARROAD, w, 40, C.road); R(a, FARROAD, w, 3, C.roadEdge); R(a, 801, w, 3, mix(C.roadLine, C.road, .3));
  }
  function lane(l) { each(l, 124, 60, function (x) { R(x, LINEY, 52, 3.4, C.roadLine); }); }
  /* the lamps behind the barrier: one every 620, a mast with two arms; between them a small distance post. They are low enough to pass wholly under the road sign's board at every width */
  var LAMP = 620;
  function lampArt() { return E.art("s3-lamp", [-84, 550, 168, 246], M.B() * 1.15, function () {
    var p = "#8696bd", s = "#566a9c", h = "#c3cde2"; E.poly([[-4.5, 578], [4.5, 578], [6.5, 796], [-6.5, 796]], p); E.poly([[1.5, 578], [4.5, 578], [6.5, 796], [2, 796]], s);
    E.line("M-48 560C-28 557 -6 562 0 584C6 562 28 557 48 560", p, 6); R(-78, 554, 36, 8, h, [6, 3, 2, 2]); R(42, 554, 36, 8, h, [3, 6, 2, 2]); R(-74, 561, 26, 4, "#fff3cf", 2); R(48, 561, 26, 4, "#fff3cf", 2);
  }); }
  function lamps(l) { each(l, LAMP, 300, function (x) { if (x > 4700) E.put(lampArt(), x, 0); }); each(l, LAMP, 610, function (x) { if (x > 4700) { R(x - 2, 766, 5, 14, WALLC[1]); R(x - 11, 750, 23, 18, "#0f7a57", 2); R(x - 8, 753, 17, 3, C.white); } }); }

  /* the traffic in the left lane, beyond the trucks. All go to the right. AHEAD = the vehicles that stay before the convoy: [how far the tail is ahead of the first truck's at T = 18, by how much it is
     slower than the trucks, kind: a car 0 to 8, 9 the coach, 10 the timber lorry]. The coach keeps more than a truck's length before the first truck until the road has left the picture.
     Three more (near4) are overtaken and then ride along with us, each whole in the gap between two trucks: a gap holds one only while it is wide enough, so they take turns, and one that has to
     leave goes behind the truck next to it and stays there: the green car behind trucks 1 and 2 (22 to 24.3), the silver one behind truck 3 (21.8 to 23), the timber lorry behind truck 2 (from 24.2) */
  var SLOWY = 832, AHEAD = [[1010, 45, 9], [1420, 50, 1], [1808, 44, 0], [2200, 50, 2]], WIDE = { 9: 211, 10: 150 }, TLEN = 296, SWAY = null;
  /* where truck i really is: K.M.truckX and the little it gains and loses by itself (trucks.js tells only its speed: S.speed over steps of .04 s adds up to the way exactly) */
  function truckAt(i, t) {
    if (!SWAY) SWAY = [0, 1, 2, 3].map(function (n) { var l = [0], j, u; if (!root.F2S.speed) return l; for (j = 0; j < 275; j++) { u = 17.02 + j * .04; l.push(l[j] + .04 * root.F2S.speed(n, u) - M.truckX(n, u + .02) + M.truckX(n, u - .02)); } return l; });
    var l = SWAY[i], q = E.clamp((t - 17) / .04, 0, l.length - 1), j = Math.min(Math.floor(q), l.length - 2); return M.truckX(i, t) + (j < 0 ? 0 : l[j] + (l[j + 1] - l[j]) * (q - j));
  }
  function between(i, t, w) { return (truckAt(i, t) + TLEN + truckAt(i + 1, t) - w) / 2; }      /* the place in the middle of the gap before truck i */
  /* the silver car before the trucks come up to it. It never changes its place among the others while any of it is out of the hill: 188 behind the coach's tail (70 clear) and as fast as it until 16.9, then it
     drops back, ever slower, to 236 a second less than the trucks at 18.87. By how much it is ahead of the first truck's place */
  function silverAt(T) { var u = E.clamp(T - 16.9, 0, 1.97); return T > 18.87 ? 800 - 236 * (T - 18) : 822 - 45 * (T - 18) - 48.5 * u * u; }
  function near4(T) {
    var x3 = truckAt(3, T), sm = E.smooth, m = function (a, b, u) { return a + (b - a) * u; }, logs, silver, green;
    logs = m(m(x3 + 462 - 215 * (T - 18), truckAt(2, T) + 75, sm(T, 21.4, 22.5)), between(1, T, 150), V.W < 700 ? 0 : sm(T, 23.1, 24.5));      /* a phone would see it cut off by the edge: there it stays behind the truck */
    silver = m(m(m(M.truckX(3, 18) + M.SPEED * (T - 18), x3, sm(T, 17.4, 18.8)) + silverAt(T), between(2, T, 118), sm(T, 21.5, 22.4)), x3 + 74, sm(T, 22.7, 24.5));
    green = m(m(truckAt(1, T) + 88, between(0, T, 118), sm(T, 21, 22.2)), truckAt(0, T) + 88, sm(T, 24.1, 25.6));      /* it comes out of the hill beside truck 1, unseen */
    return [[logs, 10], [silver, 5], [green, 6]];
  }
  function coachArt() { return E.art("s3-coach", [-4, -74, 220, 78], M.B() * 1.15, function () {
    var b = "#e9eef6", s = "#b4c0d8", g = "#3f76ad", i; R(6, -11, 196, 7, C.navy); E.fill("M0 -9V-62Q0 -70 8 -70H188Q202 -69 206 -52L211 -28V-9Z", b); R(0, -27, 211, 8, C.steel); R(0, -18, 211, 3.4, C.steelL); R(0, -14, 211, 5, s);
    for (i = 0; i < 5; i++) R(8 + i * 31, -62, 27.5, 26, i ? g : mix(g, C.navy, .3), 2); E.fill("M166 -62H188Q197 -61 200 -50L204 -34H166Z", mix(g, C.navy, .22)); E.fill("M180 -62H188Q197 -61 200 -50L204 -34H196Z", "#8fc0e2"); R(0, -36, 4, 8, C.ver, 1); R(205, -24, 6, 6, C.warm, 2); R(30, -74, 70, 5, s, 2);
    [44.8, 169.4].forEach(function (x) { E.circ(x, -11.4, 14.2, C.navy); E.circ(x, -11.4, 12, C.tyre); });
  }); }
  /* a small lorry that brings logs down from the hill: the slowest thing on the road */
  function logArt() { return E.art("s3-logs", [-4, -66, 160, 70], M.B() * 1.15, function () {
    var i, j, w = ["#c99a68", "#b98656", "#d6ab79"], b = "#dfe5ef";
    R(2, -18, 112, 7, C.steel); R(2, -12, 146, 5, C.navy); [[0, 0], [1, 1], [2, 2], [3, 0]].forEach(function (q) { var y = -26 - q[0] * 8.6, l = [2, 6, 4, 10][q[0]], r = [106, 103, 107, 98][q[0]]; R(l, y, r - l, 8.6, w[q[1]], [3, 2, 2, 3]); R(l, y + 6, r - l, 2.6, mix(w[q[1]], C.trunk, .3), 1); E.circ(l + 2, y + 4.3, 4.2, "#efd3a6"); });
    [20, 84].forEach(function (x) { R(x, -56, 4, 40, C.steel, 1); }); R(108, -52, 4, 38, C.steel, 1);
    E.fill("M114 -8V-50Q114 -55 119 -55H134Q140 -55 142 -49L148 -30V-8Z", b); E.fill("M127 -50H134Q138 -50 139.5 -45L143.5 -31H127Z", C.glassS); R(117, -50, 7, 19, mix(C.glassS, C.navy, .3), 1); R(114, -16, 34, 5, mix(b, C.navy, .3)); R(144, -24, 5, 6, C.warm, 2); R(0, -19, 4, 7, C.ver, 1);
    [27, 129].forEach(function (x) { E.circ(x, -11.4, 14, C.navy); E.circ(x, -11.4, 12, C.tyre); });
  }); }
  /* a car over there as one drawing; the turning part of all those wheels lies in one drawing over the still ones: w = [x, y, radius, angle]. Axles, from the tail: a car's 25.9 and 102.7 */
  function spin(w) {
    if (!w.length) return; var c = E.ctx; c.fillStyle = C.hub; c.beginPath(); w.forEach(function (q) { c.moveTo(q[0] + q[2] * .72, q[1]); c.arc(q[0], q[1], q[2] * .72, 0, 6.2832); }); c.fill();
    c.fillStyle = "#3a4a78"; c.beginPath(); w.forEach(function (q) { for (var i = 0; i < 3; i++) { var a = q[3] + i * 2.0944; c.moveTo(q[0] + q[2] * .26 * Math.cos(a), q[1] + q[2] * .26 * Math.sin(a)); c.arc(q[0], q[1], q[2] * .6, a - .5, a + .5); c.closePath(); } }); c.fill();
  }
  function otherArt(k) { return E.art("s3-other" + k, [-6, -56, 142, 66], M.B() * 1.15, function () { var l = E.lay, q = [l.l, l.r, l.t, l.b]; l.l = l.t = -1e9; l.r = l.b = 1e9; try { K.car(0, 0, .92, k, 0, 1.15); } finally { l.l = q[0]; l.r = q[1]; l.t = q[2]; l.b = q[3]; } }); }
  function slowArt(k) { return k === 9 ? coachArt() : k === 10 ? logArt() : otherArt(k); }
  function slower(T, l) {
    if (l.b < 758) return; var W = [], x0 = M.truckX(3, 18) + M.SPEED * (T - 18); near4(T).concat(AHEAD.map(function (q) { return [x0 + q[0] - q[1] * (T - 18), q[2]]; })).forEach(function (q, i) {
      var k = q[1], w = WIDE[k] || 118, x = q[0], a = Math.max(x, 4530); if (i === 2 && x < 4530) E.tag("slow2", x, SLOWY - 48, 118, 48, "move", "lane2"); if (x + w < 4500 || !E.seen(x - 6, w + 14)) return;      /* before 4530 it is in the hill */
      R(x + 5, SLOWY - 2, w - 6, 5, C.roadEdge, 2.5); E.put(slowArt(k), x, SLOWY); (k === 9 ? [44.8, 169.4] : k === 10 ? [27, 129] : [25.9, 102.7]).forEach(function (u) { W.push([x + u, SLOWY - 11.4, 11.2, x / 11.5]); });
      if (x + w > a && (i !== 2 || x >= 4530)) E.tag("slow" + i, a, SLOWY - (k > 8 ? 70 : 48), x + w - a, k > 8 ? 70 : 48, "move", "lane2");
    }); spin(W);
  }

  /* ---------- the way out of the hill, f 1: cherry trees along the far wall go by close and fast, birds start out of the wood when the first truck comes out, then the country opens ---------- */
  var PINK = ["#cf8fb0", "#eab2ca", "#f6cfdd", "#fdeaf0"], BLOOM = [
    { all: [[0, -88, 34], [-44, -76, 27], [44, -74, 28], [-72, -58, 17], [74, -56, 17], [-20, -62, 26], [24, -60, 25], [-52, -54, 16], [54, -52, 16]], lit: [[-6, -95, 30], [-50, -81, 23], [36, -82, 22], [-76, -61, 12], [-24, -66, 18], [18, -64, 15], [66, -62, 11]], sun: [[-12, -103, 20], [-56, -87, 14], [30, -88, 13]], dot: [[-28, -72, 9], [52, -70, 7], [4, -70, 8], [-66, -64, 6]] },
    { all: [[-14, -92, 31], [30, -84, 30], [-56, -70, 26], [62, -64, 23], [0, -62, 28], [-34, -56, 20], [36, -56, 22], [-80, -54, 13]], lit: [[-21, -98, 27], [23, -91, 24], [-62, -75, 21], [56, -69, 17], [-6, -67, 18], [30, -61, 12]], sun: [[-27, -105, 17], [16, -98, 14], [-67, -80, 12]], dot: [[-44, -64, 8], [42, -74, 8], [8, -78, 8], [68, -60, 6]] } ];
  function dots(l) { var p = new Path2D(); l.forEach(function (b) { p.moveTo(b[0] + b[2], b[1]); p.arc(b[0], b[1], b[2], 0, 6.2832); }); return p; }
  function cherry(i) {
    var q = BLOOM[i], p = dots(q.all), bark = "#5b4a63";
    E.fill("M-9 2C-6 -14 -8 -26 -20 -40L-50 -66L-44 -72L-12 -48C-8 -52 -6 -62 -6 -78L2 -78C2 -60 6 -52 14 -50L42 -72L48 -66L20 -38C10 -28 8 -14 11 2Z", bark); E.fill("M2 2C3 -20 2 -34 8 -46L14 -50L42 -72L48 -66L20 -38C10 -28 8 -14 11 2Z", mix(bark, C.ink, .35));
    E.fill(p, PINK[0]); E.clip(p, function () { E.fill(dots(q.lit), PINK[1]); E.fill(dots(q.dot), PINK[1]); E.fill(dots(q.sun), PINK[2]); q.sun.forEach(function (b, j) { E.circ(b[0] + b[2] * .9, b[1] + b[2] * .16, b[2] * .5, PINK[2]); E.circ(b[0] - b[2] * .7, b[1] + b[2] * .62, b[2] * .42, PINK[2]); if (j < 2) { E.circ(b[0] - b[2] * .42, b[1] - b[2] * .3, b[2] * .36, PINK[3]); E.circ(b[0] - b[2] * .02, b[1] - b[2] * .52, b[2] * .3, PINK[3]); } }); });
  }
  /* [x, size, which, turned]; their feet stand behind the road's far barrier */
  var CHERRY = [[4712, 1.36, 0, 0], [4838, 1.06, 1, 1], [4986, 1.6, 1, 0], [5196, 1.14, 0, 1], [5330, 1.42, 0, 0]], FOOT = 792;
  function avenue() { return E.art("s3-cherries", [4580, 584, 896, 212], M.B() * M.z3(), function () { CHERRY.forEach(function (q) { E.at(q[0], FOOT, q[1], 0, function () { cherry(q[2]); }, !!q[3]); }); }); }
  /* a petal leaves a crown, is carried along by the wind of the trucks and goes down behind the wall */
  var PETALS = (function () { var r = E.rng(17), l = [], i; for (i = 0; i < 44; i++) l.push([CHERRY[i % 5][0] + (r() - .5) * 110, 690 - r() * 50, 90 + r() * 170, 1.7 + r() * 1.3, r(), 6 + r() * 16, r() * 6.28]); return l; })();
  function petals(T) {
    var c = E.ctx; [PINK[3], PINK[1]].forEach(function (col, n) { c.fillStyle = col; c.beginPath(); PETALS.forEach(function (q, i) {
      if (i % 2 !== n) return; var u = E.mod(T / q[3] + q[4], 1), x = q[0] + q[2] * u * (.5 + .5 * u), y = q[1] + (800 - q[1]) * u * u - q[5] * 3 * Math.sin(Math.PI * u) + q[5] * .5 * Math.sin(u * 11 + q[6]), a = q[6] + u * 9, w = 5.2 * Math.abs(Math.cos(a * .7)) + 2; if (!E.seen(x - 8, 16)) return;
      c.moveTo(x + w * Math.cos(a), y + w * Math.sin(a)); c.ellipse(x, y, w, 3, a, 0, 6.2832); }); c.fill(); });
  }
  /* seven birds: [behind the first, up, size]. They sit in the wood on the hill's right shoulder (behind the hill's own drawing) and fly up and away */
  var FLUSH = [[0, 0, 1], [38, 26, .9], [62, -22, .95], [104, 8, .86], [128, 44, .92], [156, -30, .84], [190, 14, .9]];
  function flush(T) { FLUSH.forEach(function (q, i) { var s = T - 18.35 - q[0] / 420; if (s < 0 || s > 4.4) return; var d = 390 * s + 150 * s * s, a = -.5 - .1 * Math.sin(i), x = 4470 + d * Math.cos(a), y = 560 + q[1] * E.clamp(s * 2, 0, 1) + d * Math.sin(a) * .9; if (E.seen(x - 30, 60) && y > E.lay.t - 40) K.bird(x, y, 1.15 * q[2], a, T / .95 + i * .29); }); }
  function wayOut(T) {
    if (!E.seen(4440, 1300)) { if (T < 23) flush(T); return; }
    flush(T); E.put(avenue(), 0, 0); petals(T);
  }
  jobs0.push({ scene: "s3", fn: avenue });

  /* near the lens, f 1.25: dark shrubs along the lower edge. They begin far enough to the right never to run over the hill */
  var FRONTF = 1.25;
  function shrubArt(i) { return E.art("s3-shrub" + i, [-40, 950, 640, 260], M.B() * 1.15 * .8, function (c) {
    var y = 1064, r = E.rng(i * 13 + 5); K.hedge(-24, 330 + i * 60, y, 62, i + 3, 1); K.hedge(300 + i * 40, 590, y, 54, i + 8, 0);
    c.globalCompositeOperation = "source-atop"; R(-40, 950, 640, 270, E.rgba("#0e4a55", .3)); c.globalCompositeOperation = "source-over";
    /* clipped azaleas in flower, as they stand along every expressway */
    (i ? [[66, 40], [150, 52], [402, 46], [506, 36]] : [[116, 46], [280, 54], [356, 38], [500, 44]]).forEach(function (q, j) {
      K.bush(q[0], y + 6, q[1], j % 2 * 2); var n, a, d; for (n = 0; n < 26; n++) { a = -2.95 + 2.6 * r(); d = q[1] * (.42 + .54 * r()); a = [q[0] + Math.cos(a) * d * 1.2, y - q[1] * .26 + Math.sin(a) * d * .8]; E.circ(a[0], a[1], 4.4, PINK[(i + j) % 3 ? 0 : 2]); E.circ(a[0] - .9, a[1] - 1.1, 2.6, PINK[(i + j) % 3 ? 2 : 3]); }
    });
    R(-26, y, 612, 160, C.treeDS, [14, 14, 0, 0]);
  }); }
  function shrubs(T) {
    var k = M.B() * M.zoom(T), c = 4500 + (M.cam(T) - 4500) * FRONTF; E.place(k, V.W / 2 - c * k, 860 - 860 * k + M.lift(T), function (g, l) {
      if (l.t > 1100 || l.b < 990) return; var foot = 220 / (M.B() * M.z3()) - 208;      /* their feet lie just under the picture's edge, at every width */ [[5300, 0], [6010, 1], [7120, 0], [7690, 1], [8840, 1], [9390, 0], [10560, 0], [11080, 1], [12200, 1], [12800, 0]].forEach(function (q) { if (E.seen(q[0] - 12, 560)) E.put(shrubArt(q[1]), q[0], foot); });
    });
  }

  /* ---------- pieces: every layer is one long drawing from a to b, cut into sprites as they are needed. The cuts lie at `at` + n x step; the drawings reach far enough for a picture 5100 wide ---------- */
  var LAY = [
    { id: "mt", f: .09, fy: .75, a: -1370, b: 3970, at: -760, y: 480, h: 200, step: 1660, under: mix(HAZE, G.a, .42), draw: drawMountains },
    { id: "river", f: .24, fy: .935, a: -1150, b: 1992, at: -760, y: 574, h: 150, step: 1380, under: STREAM, draw: drawRiver },
    { id: "mid", f: .24, fy: .935, a: 1470, b: 4560, at: 1470, y: 294, h: 432, step: 1240, draw: drawMid },
    { id: "land", f: .34, fy: .95, a: -1000, b: 4990, at: -640, y: 602, h: 212, step: 1240, under: mix(G.a, C.tree, .34), draw: drawLand },
    { id: "street", f: .34, fy: .95, a: 1730, b: 4990, at: 1730, y: 418, h: 356, step: 1240, draw: drawStreet },
    { id: "verge", f: .5, fy: 1, a: -770, b: 5440, at: -760, y: 690, h: 146, step: 1660, under: mix(G.a, C.tree, .56), draw: drawVerge }
  ], jobs = root.F2W;
  /* the part of a layer that is ever seen at today's width: the picture opens at the middle of the hill (K.M.HILL.mid), and at 26.6 the road is gone */
  var RE = { k: "" };
  function reach(L) {
    var B = M.B(), k = V.W + "|" + B, half = V.W / 2 / B, o = 1080, r = RE.k === k ? RE : (RE = { k: k }), t, l; if (r[L.id]) return r[L.id]; l = 1e9;
    for (t = !V.tall && V.W > 2700 ? 0 : 14.4; t < 26.6; t += .1) { var wall = V.W / 2 + (M.HILL.mid - M.cam(t)) * B * M.zoom(t); if (wall < V.W) l = Math.min(l, o + (Math.max(0, wall) / B - half) + L.f * 1.15 * (M.cam(t) - M.cam(20))); }
    return r[L.id] = [l - 14, o + half + L.f * 1.15 * (M.cam(26.8) - M.cam(20)) + 4];
  }
  /* the first and the last cut of a layer, and where piece i lies: [left, width] */
  LAY.forEach(function (L) { L.i0 = Math.floor((L.a - L.at) / L.step); L.i1 = Math.ceil((L.b - L.at) / L.step); });
  function part(L, i) { var x = L.at + i * L.step, l = Math.max(L.a, x); return [l, Math.min(L.b, x + L.step + 3) - l]; }
  function piece(L, i) {
    var q = part(L, i), x = q[0], w = q[1];
    return E.art("s3-" + L.id + i, [x, L.y, w, L.h], M.B() * .88, function () { cut = [x, x + w]; try { L.draw(x - 30, x + w + 30); } finally { cut = [-1e9, 1e9]; } });
  }
  function layer(L, T, more) {
    var under = L.under;
    M.far3(T, L.f, L.fy, function (c, l) { var i, q; if (l.b < L.y) return; /* wholly under the picture's lower edge */ if (under) R(l.l - 2, L.y + L.h - 2, l.r - l.l + 4, 700, under); for (i = L.i0; i < L.i1; i++) { q = part(L, i); if (q[1] > 3 && q[0] < l.r && q[0] + q[1] > l.l && l.t < L.y + L.h) E.put(piece(L, i), 0, 0); } if (more) more(l); });
  }
  LAY.forEach(function (L) { for (var i = L.i0; i < L.i1; i++) (function (i) { jobs.push({ scene: "s3", fn: function () { var r = reach(L), q = part(L, i); if (q[1] > 3 && q[0] < r[1] && q[0] + q[1] > r[0]) piece(L, i); } }); })(i); });
  function by(id) { for (var i = 0; i < LAY.length; i++) if (LAY[i].id === id) return LAY[i]; }

  /* Mt Fuji, the noblest thing in the film: 1760 wide and 508 high (a phone sees it a little lower, clear of the page's buttons). Two thin sheets of cloud lie before its shoulder */
  function fujiK() { return V.tall ? .86 : 1; }
  function fujiArt() { return E.art("s3-fuji", [-884, -512, 1768, 514], M.B() * fujiK(), function (c) { K.fuji(0, 0, 1760, 508);
    /* the air before it, thicker toward its foot */ c.globalCompositeOperation = "source-atop"; c.fillStyle = E.vgrad(-420, 0, [[0, E.rgba("#a5d2f2", .06)], [1, E.rgba("#a5d2f2", .38)]]); c.fillRect(-884, -512, 1768, 514); c.globalCompositeOperation = "source-over"; }); }
  function signArt() { var q = signAt(); return E.art("s3-sign" + q[3], [-112, -2, 560, q[3] + 26], M.B() * q[2], drawSign); }
  /* [x at T = 20, base, width, outline, how far into the sky's own blue]: they lie behind Mt Fuji: they pass a little slower than it (f .035 to its .05) and sink a little less in the rise (.65 to its .75),
     so none is ever carried along by the picture and none sets behind its slopes */
  var SKYF = { id: "sky", f: .035, fy: .65 };
  var CLOUDS = [[-583, 108, 300, 0, 0], [-120, 214, 290, 2, 0], [1092, 116, 150, 3, .07], [1387, 250, 440, 1, 0], [2267, 150, 300, 3, 0], [-1200, 196, 290, 2, 0], [2960, 226, 440, 1, 0]], CLOUDT = [[1121, -130, 140, 3, .07], [1223, 268, 296, 1, 0], [257, 150, 240, 2, 0], [1790, 130, 240, 0, 0]],
    CLOUDB = [[1121, 122, 140, 3, .07], [1223, 62, 296, 1, 0], [357, 150, 240, 2, 0], [1667, 130, 240, 0, 0]];
  /* CLOUDT, phones: the small one stands above the page's two buttons, the large one below them, the outer two never show a crumb beside them while the picture is still. CLOUDB, upright tablets: the large one stands well above the road sign's board */
  function clouds() { return !V.tall ? CLOUDS : V.W < 850 ? CLOUDT : CLOUDB; }
  function cloudArt(q) { return E.art("s3-cloud" + q[3] + "-" + q[2], [-4, -q[2] * .31, q[2] + 8, q[2] * .31 + 8], M.B(), function () { K.cloud(0, 0, q[2], q[3]); if (q[4]) { E.ctx.globalCompositeOperation = "source-atop"; R(-4, -q[2], q[2] + 8, q[2] * 2, E.rgba(mix(SKY, LOW, .4), q[4])); E.ctx.globalCompositeOperation = "source-over"; } }); }
  function bankArt(i) { var w = LONG / 2; var h = deep() ? 200 : 100; return E.art("s3-bank" + i + "-" + h, [i * w, 916, w + 2, h], M.B() * M.zoom(20), function () { var x = i * w; cut = [x, x + w + 2]; try { drawBank(x - 2, x + w + 4); } finally { cut = [-1e9, 1e9]; } }); }
  jobs.push({ scene: "s3", fn: fujiArt }, { scene: "s3", fn: signArt }, { scene: "s3", fn: trainArt }, { scene: "s3", fn: archArt }, { scene: "s3", fn: lampArt }, { scene: "s3", fn: coachArt }, { scene: "s3", fn: logArt }); [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { jobs.push({ scene: "s3", fn: function () { var q = clouds()[i], r = reach(SKYF); if (q && q[0] - 50 < r[1] && q[0] + q[2] + 50 > r[0]) cloudArt(q); } }); }); [0, 1].forEach(function (i) { jobs.push({ scene: "s3", fn: function () { bankArt(i); } }, { scene: "s3", fn: function () { shrubArt(i); } }); });
  [0, 1, 2, 3].forEach(function (i) { jobs.push({ scene: "s3", fn: function () { miniArt(i); } }); }); [5, 6, 1, 0, 2].forEach(function (k) { jobs.push({ scene: "s3", fn: function () { otherArt(k); } }); });
  /* a few birds that fly the way we drive, faster than the country goes by: across Mt Fuji's slope and out into the open sky, over the road sign and under the large cloud. [behind the first, lower, size] */
  var BIRDS = [[0, 0, 1], [-46, 13, .9], [-66, -13, .82], [-120, 6, .86]], OWNB = 218;
  function birds(T) { var x = (V.tall ? 900 : 780) + OWNB * (T - 20), y = V.tall ? V.W < 900 ? 350 : 384 : 286; M.far3(T, .2, .93, function () { BIRDS.forEach(function (q, i) { if (E.seen(x + q[0] - 24, 48)) K.bird(x + q[0], y - 5 * (T - 20) + q[1], .64 * q[2], -.024, T / 1.7 + i * .37); }); }); }

  root.F2S.s3 = function (t, T) {
    var lift = M.lift(T), c = E.ctx, B = M.B();
    c.fillStyle = E.vgrad(860 - (V.tall ? 1190 : 860) * B, 860 - 360 * B + lift * 1.3, SKYS); c.fillRect(0, 0, V.W, 1080);
    M.far3(T, SKYF.f, SKYF.fy, function () { clouds().forEach(function (q) { var x = q[0] - 6 * (T - 22); if (E.seen(x - 4, q[2] + 8)) E.put(cloudArt(q), x, q[1]); }); });
    M.far3(T, .05, .75, function (c, l) { if (l.t > 700) return; E.put(fujiArt(), 640, 604, fujiK()); ground(up(apron, 6), l.l - 2, l.r + 2, 760, mix(HAZE, G.a, .16)); E.tag("fuji", 560, 110, 160, 180, "keep"); }, 265);
    layer(by("mt"), T);
    layer(by("river"), T, function () { riverLive(T); });
    M.far3(T, .24, .935, function () { var x = trainX(T) - 350; if (x < 1990 && E.seen(x, 350)) E.put(trainArt(), x, RAIL); if (E.seen(500, 800)) E.put(archArt(), 0, 0); });
    layer(by("mid"), T, function () { craneLive(T); });
    birds(T);
    layer(by("land"), T); M.far3(T, .34, .95, function () { rampLive(T); }); layer(by("street"), T);
    layer(by("verge"), T);
    M.far3(T, .5, 1, function () { var q = signAt(), x = q[0], k = q[2], y = q[1]; if (E.seen(x - 112, 560)) E.put(signArt(), x, y, k); E.tag("roadsign", x - 60 * k, y, 505 * k, 170 * k, "keep"); }, 115);
    M.near3(T, function (c, l) {
      if (l.t > 1100 || l.b < 548) return; var i, w = LONG / 2, x; if (l.b > 914) for (i = Math.floor(l.l / w); i * w < l.r; i++) { x = E.mod(i, 2); E.put(bankArt(x), (i - x) * w, 0); } R(l.l - 2, deep() ? 1114 : 1010, l.r - l.l + 4, 1200, G.bank);
      wayOut(T); lamps(l); if (l.b < 690) return; carriageway(l); K.deck(l.l - 4, l.r + 4, { rail: false }); lane(l); slower(T, l);
    });
    shrubs(T);
  };
})(window);
