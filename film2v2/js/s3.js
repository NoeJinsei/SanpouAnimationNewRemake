/* Scene 03, 輸送: the expressway at noon. The truck stands still in the picture and the country goes by: town, farms and terraces, river, tea hill, wood,
   farms, town, wood, farms, town. Everything but the trucks (seams.js). Far layers are given at the place they have on the screen at T = 20 in a 2160 frame and
   move left at f x the road's speed; f never changes. Order, far to near: sky, clouds, Fuji .05, mountains .09, far city .16, hills .24, land .34, verge and
   sign .5, road 1, the car. One road runs through the whole land from town to town; every house stands on a level piece of it. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, mix = E.mix, R = E.rect;
  var SKY = "#4fb0e8", LOW = "#d8eff2", HAZE = "#a9d3dc", FAR = ["#c9d5ee", "#aebee2"], G = { a: "#79bd7f", b: "#9ed08a", c: "#c6e08a", d: "#a6d47f", rice: "#8fc97a", water: "#bfe8ec", bank: "#4f9e6a" };

  /* ---------- small tools ---------- */
  /* the piece being baked: [left, right] in the layer's own units; on() leaves out what does not reach it */
  var cut = [-1e9, 1e9];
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
  var apron = line([[-1400, 588], [-900, 596], [-300, 588], [60, 596], [420, 588], [700, 592], [980, 578], [1160, 574], [1420, 592], [1900, 580], [2400, 592], [3300, 584], [4000, 592]]);
  /* ridges only the widest pictures ever see: made only for the pieces they reach */
  function wide(l) { l.forEach(function (q) { if (on(q[0], q[1] - q[0])) K.ridge(q[0], q[1], q[2], q[3], q[4], q[5], "day", true); }); }
  function drawMountains(a, b) {
    var L = mix(HAZE, "#8fa9d8", .5), S = mix(HAZE, "#7590c8", .66);
    range([[-1500, 590], [-1330, 542], [-1190, 576], [-1060, 520], [-890, 580], [-770, 550], [-640, 590], [-520, 546], [-430, 576], [-330, 530], [-190, 580], [-60, 552], [70, 604]], 660, L, S);
    range([[1000, 606], [1152, 545], [1240, 580], [1350, 534], [1470, 572], [1652, 510], [1752, 564], [1836, 534], [1930, 580], [2020, 538], [2110, 568], [2250, 502], [2390, 570], [2490, 538], [2620, 580], [2760, 530], [2900, 572], [3030, 546], [3180, 590], [3330, 538], [3460, 576], [3620, 514], [3770, 572], [3890, 542], [4020, 588]], 660, L, S);
    ground(apron, a, b, 760, mix(HAZE, G.a, .16));
    /* wooded foothills in one soft blue green: Fuji's foot goes in behind them */
    var g = mix("#6fae9c", HAZE, .5), h = mix("#6fae9c", HAZE, .3); K.ridge(-900, 330, 640, 44, g, 23, "day", true); K.ridge(180, 1010, 640, 36, g, 12, "day", true); K.ridge(860, 1900, 642, 62, g, 31, "day", true); K.ridge(1780, 3400, 640, 52, g, 9, "day", true); wide([[-1700, -740, 640, 46, g, 15], [3240, 4300, 640, 48, g, 21]]);
    ground(wave(622, 7, .0083, 3, 4, .0192, 2), a, b, 760, mix(HAZE, G.a, .5)); K.ridge(-700, 40, 660, 34, h, 41, "day", true); K.ridge(420, 1240, 660, 38, h, 17, "day", true); K.ridge(1500, 2300, 660, 40, h, 27, "day", true); K.ridge(2500, 3300, 660, 36, h, 37, "day", true); wide([[-1480, -860, 660, 38, h, 13], [3420, 4180, 660, 38, h, 29]]);
    ground(wave(646, 5, .0083, 1, 3, .0192, 1), a, b, 760, mix(HAZE, G.a, .5));
  }

  /* ---------- far city, f .16: quiet silhouettes, each skyline low at both ends ---------- */
  /* one far building: x, width, height, crown (0 none, 1 hut, 2 steps, 3 mast, 4 tank, 5 round top), windows (0 none, 1 bands, 2 panes, 3 upright strips); two rows of tones */
  function far(q, y, P) {
    var x = q[0], w = q[1], h = q[2], k = q[3], n = q[4], T = y - h, z = Math.round(w * .2), s = x + w - z, i, j; if (!on(x - 4, w + 8)) return;
    function box(X, Y, W, H, r) { var t = Math.max(4, Math.round(W * .2)); R(X, Y, W, H, P[0], r); R(X + W - t, Y, t, H, P[1], r ? [0, r[1], 0, 0] : 0); }
    if (k === 1) box(x + w * .18, T - 9, w * .44, 10); if (k === 2) { box(x + w * .16, T - 13, w * .62, 14); box(x + w * .3, T - 23, w * .32, 11); } if (k === 3) { box(x + w * .28, T - 8, w * .4, 9); R(x + w * .46, T - 40, 4, 33, P[1]); }
    if (k === 4) { R(x + w * .26, T - 9, 3, 10, P[1]); R(x + w * .26 + 17, T - 9, 3, 10, P[1]); box(x + w * .26 - 3, T - 21, 26, 14, [5, 5, 3, 3]); }
    if (k === 5) { E.fill("M" + x + " " + (T + 1) + "C" + (x + w * .1) + " " + (T - 15) + " " + (x + w * .9) + " " + (T - 15) + " " + (x + w) + " " + (T + 1) + "Z", P[0]); E.fill("M" + s + " " + (T + 1) + "V" + (T - 9) + "C" + (x + w * .92) + " " + (T - 7) + " " + (x + w * .98) + " " + (T - 3) + " " + (x + w) + " " + (T + 1) + "Z", P[1]); }
    box(x, T, w, h);
    var W = w - z - 10; if (n === 1) for (i = 0; T + 12 + i * 15 < y - 34; i++) { R(x + 6, T + 12 + i * 15, W, 6, P[2]); }
    if (n === 2) { var m = Math.max(2, Math.floor(W / 11)), g = (W - m * 6) / Math.max(1, m - 1); for (j = 0; T + 12 + j * 15 < y - 34; j++) for (i = 0; i < m; i++) R(x + 6 + i * (6 + g), T + 12 + j * 15, 6, 8, P[2]); }
    if (n === 3) { m = Math.max(2, Math.floor(W / 12)); g = (W - m * 5) / Math.max(1, m - 1); for (i = 0; i < m; i++) R(x + 6 + i * (5 + g), T + 11, 5, h - 45, P[2]); }
  }
  /* a skyline: back row, then front row, given from x0; y is the line their feet stand on, hidden by the hill in front */
  var CITY = [
    { x: -600, back: [[70, 40, 74, 1, 0], [118, 46, 104, 3, 0], [176, 40, 86, 2, 0], [236, 44, 66, 1, 0]], front: [[38, 46, 58, 1, 1], [92, 40, 82, 5, 2], [146, 52, 62, 4, 0], [206, 42, 78, 1, 3], [256, 48, 48, 0, 1]] },
    { x: 30, back: [[80, 42, 72, 2, 0], [150, 44, 92, 1, 0], [220, 40, 70, 3, 0]], front: [[44, 44, 54, 1, 2], [96, 52, 46, 4, 0], [156, 42, 68, 0, 1], [206, 50, 50, 1, 0]] },
    { x: 1030, back: [[56, 38, 58, 1, 0], [112, 40, 74, 1, 0]], front: [[40, 40, 44, 0, 1], [88, 44, 56, 1, 0], [140, 40, 42, 1, 0]] },
    { x: 1380, back: [[76, 46, 92, 2, 0], [138, 48, 108, 3, 0], [206, 52, 126, 2, 0], [280, 44, 90, 1, 0], [350, 46, 100, 1, 0], [416, 48, 80, 3, 0]],      /* no roof here above y 510: the sign passes over it, its lower edge is at 491 */
      front: [[46, 44, 60, 1, 0], [98, 48, 84, 1, 2], [152, 56, 64, 4, 0], [210, 44, 76, 0, 0], [258, 44, 100, 5, 3], [308, 50, 112, 1, 1], [364, 54, 72, 1, 0], [406, 44, 92, 0, 2], [456, 48, 54, 1, 0]] },
    { x: 2140, back: [[70, 44, 82, 1, 0], [136, 46, 112, 3, 0], [204, 42, 88, 2, 0]], front: [[42, 44, 58, 1, 1], [94, 50, 80, 4, 0], [152, 44, 96, 1, 2], [204, 52, 62, 0, 0]] },
    { x: 2700, back: [[80, 46, 96, 2, 0], [150, 50, 132, 1, 0], [230, 44, 108, 3, 0], [300, 50, 142, 1, 0], [376, 46, 94, 2, 0]], front: [[46, 46, 66, 1, 2], [100, 50, 90, 5, 0], [160, 44, 72, 0, 1], [210, 52, 112, 1, 3], [270, 48, 82, 4, 0], [326, 50, 100, 1, 2], [384, 46, 64, 0, 0]] },
    /* the last two are for the widest pictures (W 3400 to 5100) */
    { x: -1190, back: [[66, 44, 78, 1, 0], [132, 42, 96, 2, 0]], front: [[36, 44, 52, 1, 1], [90, 50, 66, 4, 0], [150, 44, 80, 1, 2], [204, 46, 48, 0, 0]] },
    { x: 3600, back: [[72, 44, 84, 2, 0], [138, 46, 110, 3, 0], [206, 42, 82, 1, 0]], front: [[42, 44, 58, 1, 0], [96, 48, 72, 5, 2], [154, 44, 92, 1, 1], [208, 50, 58, 4, 0]] }
  ];
  function drawCity(a, b) {
    var P = [FAR[0], FAR[1], mix(FAR[0], FAR[1], .72)], Q = [mix("#b9c8e6", FAR[1], .1), "#a4b4dc", "#a4b4dc"];
    CITY.forEach(function (c) { c.back.forEach(function (q) { far([c.x + q[0]].concat(q.slice(1)), 660, Q); }); c.front.forEach(function (q) { far([c.x + q[0]].concat(q.slice(1)), 660, P); }); });
    /* the skylines run out into woods */
    var g = mix("#6fae9c", HAZE, .3); CITY.forEach(function (c, i) { var n = c.front.length - 1, l = c.x + c.front[0][0], e = c.x + c.front[n][0] + c.front[n][1]; [[l - 140, l + 66], [e - 58, e + 126]].forEach(function (q, j) { if (on(q[0], q[1] - q[0])) K.ridge(q[0], q[1], 656, 52 + (i * 5 + j * 3) % 8, g, i * 2 + j + 4, "day", true); }); });
    ground(wave(640, 8, .0091, .3, 5, .0213, 1.2), a, b, 800, mix(HAZE, G.a, .62)); ground(wave(640, 8, .0091, .3, 5, .0213, 1.2), a, b, up(wave(640, 8, .0091, .3, 5, .0213, 1.2), 4), mix(HAZE, G.b, .75));
  }

  /* ---------- the fields: quilts of land between two lines ---------- */
  /* a row of fields between the lines f and g. d = the dividing lines [x at the bottom, how far its top leans]; every field ends where the next begins and a dark path
     lies between them. what = one kind for every field: a letter of KIND, or " " for grass left open */
  function kinds(back) {   /* the back fields are lighter and bluer, the front ones deeper */
    function t(c) { return back ? mix(mix(c, HAZE, .16), C.white, .06) : mix(c, "#5fae6e", .13); }
    return { r: t(G.rice), l: t(G.c), g: t(G.d), y: t("#efd07f"), d: t("#6fb878"), e: t("#d8bd98") };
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

  /* ---------- hills, f .24 ---------- */
  var HL = line([[-1250, 640], [-900, 650], [-420, 640], [0, 656], [420, 640], [760, 650], [1120, 634], [1440, 652], [1800, 636], [2180, 654], [2560, 636], [3000, 652], [3500, 638], [3900, 650], [4260, 636], [4600, 652]]), HM = line([[-1250, 668], [-900, 676], [-560, 668], [-120, 680], [300, 666], [640, 676], [960, 668], [1300, 680], [1640, 666], [2000, 682], [2400, 666], [2800, 682], [3240, 668], [3900, 680], [4300, 668], [4600, 680]]);
  function drawHills(a, b) {
    var g = mix("#6fae9c", HAZE, .1);
    [[-760, -130, 60], [40, 560, 52], [900, 1420, 58], [1500, 2060, 66], [2020, 2500, 50], [2620, 3240, 62], [3160, 3760, 54], [-1500, -830, 56], [3720, 4240, 50], [4180, 4800, 60]].forEach(function (q, i) { if (on(q[0], q[1] - q[0])) K.ridge(q[0], q[1], 690, q[2], g, i * 6 + 5, "day", true); });
    ground(HL, a, b, 880, mix(G.d, HAZE, .3)); ground(HL, a, b, up(HL, 4), mix(G.c, HAZE, .3));
    fields(up(HL, 8), HM, [[-700, 10], [-520, 6], [-360, 12], [-170, 4]], "rly", 1); fields(up(HL, 8), HM, [[230, 10], [390, 14], [560, 0], [720, -8]], "lgr", 1); fields(up(HL, 8), HM, [[900, 14], [1050, 6], [1220, -6]], "yr", 1); fields(up(HL, 8), HM, [[1560, 12], [1740, 4], [1930, -6]], "gl", 1); fields(up(HL, 8), HM, [[2300, 12], [2480, 4], [2660, -4]], "ry", 1); fields(up(HL, 8), HM, [[2980, 10], [3160, 0], [3330, -8]], "lr", 1);
    fields(up(HL, 8), HM, [[-1240, 12], [-1060, 8], [-880, -6]], "gy", 1); fields(up(HL, 8), HM, [[3600, 12], [3770, 6], [3940, -6]], "gl", 1); fields(up(HL, 8), HM, [[4170, 12], [4340, 2], [4530, -8]], "yr", 1);
    ground(HM, a, b, 880, mix(G.b, HAZE, .2));
    /* trees in groups along the edges of the fields */
    [[-640, 2], [-616, 5], [40, 3], [66, 0], [94, 4], [180, 1], [736, 0], [764, 3], [792, 1], [836, 4], [1246, 3], [1274, 1], [1304, 0], [1470, 4], [1500, 0], [1960, 1], [1990, 3], [2110, 0], [2140, 4], [2690, 1], [2718, 0], [2750, 5], [2900, 3], [3370, 0], [3400, 1], [3436, 4], [-840, 3], [-812, 0], [-786, 4], [3556, 1], [3582, 3], [3990, 0], [4020, 4], [4052, 1], [4130, 3]].forEach(function (q, j) { if (on(q[0] - 40, 80)) K.tree(q[0], HM(q[0]) + 3 + (j % 2) * 3, 14 + (j * 7) % 9, q[1]); });
    [[116, 46, 0], [856, 52, 1], [876, 40, 0], [1524, 50, 2], [2162, 46, 1], [2776, 54, 0], [4084, 50, 1]].forEach(function (q) { if (on(q[0] - 30, 60)) K.conifer(q[0], HM(q[0]) + 5, q[1], q[2]); });
  }

  /* ---------- the land, f .34: one long drawing, no part of it twice ---------- */
  /* the lines of the ground, far to near: the crest, the road (level in front of every house and through every town), the edge above the verge */
  var CREST = line([[-1300, 664], [-900, 664], [-360, 652], [80, 668], [520, 666], [840, 646], [1090, 652], [1230, 646], [1420, 680], [1560, 652], [1680, 632], [1800, 642], [1960, 652], [2160, 668], [2560, 666], [2900, 652], [3190, 644], [3420, 662], [4100, 662], [4300, 646], [4520, 650], [4760, 666], [5000, 660]]);
  var ROAD = line([[-900, 740], [-420, 732], [0, 757], [640, 757], [752, 716], [952, 716], [1070, 722], [1180, 712], [1318, 712], [1376, 726], [1500, 726], [1640, 738], [1836, 720], [2030, 720], [2110, 757], [2700, 757], [2960, 757], [3090, 718], [3330, 718], [3450, 757], [4200, 757], [4330, 716], [4560, 716], [4700, 728], [5000, 728]]);
  var NEAR = line([[-900, 786], [600, 790], [900, 778], [1300, 782], [1600, 792], [1900, 780], [2300, 792], [3100, 780], [3500, 792], [4200, 790], [4560, 780], [5000, 790]]);
  var HALF = mid(CREST, up(ROAD, -8), .5), LANE = mix(C.conc, G.c, .12), LANES = mix(C.conc, C.trunk, .3);
  /* the marks that slide on the water of the flooded fields and of the river: x, y, length */
  var WATER = [[992, 0, 50, 0], [1032, 0, 36, 7], [1894, 1, 62, -4], [1936, 1, 44, 7], [3158, 1, 56, -3], [3190, 1, 38, 7]];
  function waterY(q) { var x = q[0] + q[2] / 2; return q[1] ? E.lerp(ROAD(x) + 8, NEAR(x), .52) + q[3] : E.lerp(CREST(x), HALF(x), .54) + q[3]; }
  /* the river comes down from the crest between two shoulders of the land, passes under the road and goes in behind the hedge of the verge */
  var RL = [[1431, 684], [1436, 692], [1411, 704], [1398, 718], [1392, 734], [1386, 752], [1396, 774], [1410, 800], [1416, 850]], RR = [[1435, 684], [1449, 692], [1445, 704], [1450, 718], [1468, 734], [1486, 752], [1524, 774], [1570, 800], [1590, 850]];
  function river() {
    if (!on(1330, 320)) return; function off(p, d) { return p.map(function (q, i) { return [q[0] + d * (.35 + .13 * i), q[1]]; }); }
    E.fill(shape(off(RL, -20), off(RR, 20)), mix(G.a, C.treeS, .34)); E.fill(shape(off(RL, -12), off(RR, 12)), mix(G.c, C.conc, .55));
    var w = shape(RL, RR); E.fill(w, "#6fc0de"); E.clip(w, function () { E.fill(shape(RL, off(RL, 15)), "#4fa6cd"); E.fill("M1440 700C1436 712 1424 724 1424 738C1424 758 1450 776 1490 812L1540 812C1490 780 1462 760 1458 742C1456 726 1452 712 1450 700Z", "#93d3e8"); });
    [[1400, 741, 9], [1378, 768, 12], [1494, 762, 10]].forEach(function (q) { R(q[0] - q[2], q[1] - q[2] * .62, q[2] * 2, q[2] * .74, C.concS, [q[2] * .5, q[2] * .5, 2, 2]); R(q[0] - q[2], q[1] - q[2] * .62, q[2] * 1.5, q[2] * .4, C.conc, [q[2] * .4, q[2] * .4, 0, 0]); });
    K.bush(1376, 748, 11, 0); K.bush(1500, 748, 12, 1); K.bush(1366, 783, 15, 1);
    /* it comes out of a small wood on the crest, and goes in behind the bushes of the verge */
    K.tree(1411, CREST(1411) + 5, 17, 3); K.tree(1449, CREST(1449) + 6, 19, 0); K.bush(1431, CREST(1431) + 11, 13, 1);
    K.bush(1398, 788, 21, 2); K.bush(1428, 789, 14, 0); K.bush(1534, 789, 15, 2); K.bush(1562, 788, 21, 1);
  }
  /* the road's bridge over it: a girder on two piers that stand in the water */
  function bridge() {
    if (!on(1350, 170)) return; var y = 720, i; [[1410, 746], [1446, 746]].forEach(function (p) { K.mark(p[0] - 9, p[1], 32, "#93d3e8"); R(p[0], y + 8, 11, p[1] - y - 8, C.concS); R(p[0], y + 8, 5, p[1] - y - 8, C.conc); R(p[0] - 3, y + 11, 17, 5, C.concS); K.mark(p[0] - 7, p[1] + 1, 26, "#bfe8ec"); });
    R(1370, y, 122, 11, C.conc); R(1370, y + 8, 122, 6, C.concD); R(1366, y - 1, 8, 22, C.concS, 1); R(1488, y - 1, 8, 22, C.concS, 1); for (i = 0; i < 6; i++) R(1373 + i * 22.6, y - 9, 4, 10, C.concS); R(1366, y - 11, 130, 4, C.white);
  }
  /* the one road, from the left end of the land to the right: a dark lower edge, the pale surface */
  function road(a, b) { ground(up(ROAD, -4), a, b, up(ROAD, 9), LANES); ground(up(ROAD, -5), a, b, up(ROAD, 5), LANE); }
  var AIR = { air: "#cfe6f0", t: .08 }, BACK = { air: "#b4d2e6", t: .2, foot: false };
  /* a town: the back row, trees between the rows, the street front on its kerb. The street is the road itself; hedges close the kerb at both ends */
  function town(x0, x1, back, trees, front) {
    if (!on(x0 - 60, x1 - x0 + 120)) return; var y = 752;
    K.hedge(x0 - 40, x1 + 40, y - 8, 34, x0 + 7, 0); K.street(back.l, back.x, y - 9, BACK); trees.forEach(function (t) { K.tree(t[0], y - 4, t[1], t[2]); });
    R(x0 - 6, y - 3, x1 - x0 + 12, 6, C.concS, 1); R(x0 - 6, y - 3, x1 - x0 + 12, 3, C.white, 1); K.street(front.l, front.x, y - 1, AIR);
    K.hedge(x0 - 46, x0 + 6, y + 1, 26, 5, 1); K.hedge(x1 - 6, x1 + 48, y + 1, 28, 8, 1);
  }
  /* a house on its level yard; what grows behind it stands higher up the slope */
  function house(x, w, h, i) { if (on(x - 14, w + 40)) K.house(x, ROAD(x + w / 2) - 4, w, h, i, { air: AIR.air, t: .05 }); }
  function tree(x, y, r, i) { if (on(x - 2 * r, 4 * r)) K.tree(x, y, r, i); }
  function cedar(x, y, h, i) { if (on(x - h, 2 * h)) K.conifer(x, y, h, i); }
  function pine(x, y, h, i) { if (on(x - h, 2 * h)) K.pine(x, y, h, i); }
  function hedge(a, b, y, h, s, i) { if (on(a, b - a)) K.hedge(a, b, y, h, s, i); }
  /* trees behind a farm: [x, r, kind], their feet always above the yard */
  function grove(l, d) { l.forEach(function (q) { if (q[2] > 9) cedar(q[0], ROAD(q[0]) - (d || 12), q[1], q[2] - 10); else tree(q[0], ROAD(q[0]) - (d || 12), q[1], q[2]); }); }
  /* a line of trees along the crest */
  function row(l) { l.forEach(function (q) { if (q[2] > 9) cedar(q[0], CREST(q[0]) + 4, q[1], q[2] - 10); else tree(q[0], CREST(q[0]) + 4, q[1], q[2]); }); }
  function drawLand(a, b) {
    row([[-540, 20, 0], [-508, 26, 3], [-474, 18, 1], [650, 18, 4], [682, 24, 1], [716, 19, 0], [1098, 15, 3], [1122, 19, 0], [1470, 17, 1], [1496, 22, 4], [1822, 21, 0], [1850, 58, 11], [1874, 70, 10], [1898, 54, 12], [1926, 24, 1], [1960, 20, 5], [2996, 22, 1], [3026, 18, 3], [3352, 20, 0], [3380, 25, 4], [-930, 19, 1], [-900, 25, 3], [-866, 18, 0], [4180, 20, 1], [4208, 24, 0], [4640, 18, 3], [4668, 23, 1], [4698, 19, 4]]);
    ground(CREST, a, b, 900, G.b); ground(CREST, a, b, up(CREST, 5), mix(G.b, G.c, .7));
    var top = up(CREST, 9), h0 = up(HALF, -1), road0 = up(ROAD, -12), road1 = up(ROAD, 9);
    /* above the road: two rows of terraces */
    fields(top, h0, [[-1230, 26], [-1010, 24], [-800, 22], [-620, 20], [-440, 14], [-250, 8], [-60, 0]], "ylgrly", 1); fields(top, h0, [[700, 24], [860, 16], [972, 8], [1096, -4], [1220, -10], [1352, -12]], "lgwry", 1); fields(top, h0, [[1836, 14], [1960, 4], [2080, -8]], "lr", 1); fields(top, h0, [[3010, 20], [3150, 10], [3290, 0], [3420, -12]], "yrl", 1); fields(top, h0, [[4260, 22], [4410, 14], [4560, 6], [4710, -4], [4900, -12]], "lygr", 1);
    ground(HALF, a, b, 900, mix(G.a, G.b, .4)); ground(HALF, a, b, up(HALF, 4), mix(G.b, G.c, .4));
    fields(up(HALF, 8), road0, [[-1160, 22], [-960, 20], [-750, 18], [-560, 16], [-390, 8], [-160, -6]], "rlygr"); fields(up(HALF, 8), road0, [[968, 12], [1064, 4], [1166, -8]], "yd"); fields(up(HALF, 8), road0, [[3340, 8], [3410, -10]], "l"); fields(up(HALF, 8), road0, [[4590, 10], [4730, 2], [4900, -8]], "gd");
    tea(1530, 1812, up(CREST, 7), up(ROAD, -14), 6);
    /* the farms, their groves behind them */
    grove([[738, 23, 0], [768, 28, 1], [862, 20, 5], [888, 62, 11], [908, 76, 10], [944, 22, 3]]); house(758, 100, 60, 4); house(876, 60, 42, 3); hedge(940, 992, ROAD(960) - 2, 17, 4, 1);
    grove([[1184, 26, 1], [1216, 21, 4], [1312, 24, 0]]); house(1204, 94, 54, 0); if (on(1290, 60)) K.bush(1316, ROAD(1310) - 3, 11, 2);
    grove([[1842, 27, 4], [1934, 72, 10], [1954, 58, 11], [2024, 24, 0], [2050, 18, 3]]); house(1852, 96, 56, 6); house(1964, 62, 42, 8);
    grove([[3074, 27, 0], [3182, 22, 5], [3204, 66, 11], [3322, 25, 1]]); house(3092, 100, 58, 2); house(3218, 88, 52, 9);
    grove([[4344, 26, 0], [4470, 23, 4], [4494, 68, 11], [4516, 78, 10], [4552, 24, 1]]); house(4362, 100, 58, 0); house(4482, 62, 42, 3);
    /* below the road */
    ground(ROAD, a, b, 900, mix(G.a, "#5fae6e", .3)); river();
    fields(road1, NEAR, [[-1220, 30], [-1020, 28], [-820, 26], [-640, 24], [-420, 16], [-230, 4], [-40, -20]], "ygrlyr"); fields(road1, NEAR, [[664, 34], [800, 24], [968, 12], [1110, 2], [1240, -8], [1362, -8]], "rlyde"); fields(road1, NEAR, [[1600, 10], [1730, 8], [1868, 4], [2016, -10], [2084, -26]], "lyw "); fields(road1, NEAR, [[3010, 30], [3130, 16], [3266, 6], [3420, -14]], "gwy"); fields(road1, NEAR, [[4270, 32], [4410, 22], [4560, 10], [4700, 0], [4900, -10]], "ylrg");
    road(a, b); bridge();
    ground(NEAR, a, b, 900, mix(G.a, C.tree, .34)); ground(NEAR, a, b, up(NEAR, 5), mix(G.b, G.a, .3));
    /* small trees and shrubs along the road */
    tree(706, ROAD(706) + 20, 20, 7); pine(1008, ROAD(1008) + 12, 44, 0); tree(1604, 762, 22, 1); if (on(1560, 40)) K.bush(1578, 764, 12, 2); tree(2070, ROAD(2070) + 18, 20, 2); tree(4244, ROAD(4244) + 20, 21, 4);
    /* the wood behind the second town */
    if (on(2700, 360)) { [[2766, 92, 1], [2800, 118, 0], [2836, 104, 3], [2866, 130, 2], [2902, 108, 1], [2938, 96, 0], [2972, 78, 1]].forEach(function (q) { K.conifer(q[0], 732, q[1], q[2]); }); [[2748, 28, 4], [2816, 27, 1], [2884, 30, 0], [2954, 27, 5]].forEach(function (q) { K.tree(q[0], 740, q[1], q[2]); }); hedge(2716, 3006, 749, 26, 13, 1); [[2782, 31, 0], [2850, 28, 3], [2918, 31, 1], [2990, 24, 4]].forEach(function (q) { K.tree(q[0], 750, q[1], q[2]); }); }
    /* towns. In the second one no roof ends between y 606 and 648, the height of the trucks' roof line (636) */
    town(20, 624, { x: 62, l: [{ w: 92, h: 146, f: "offices", m: "slate", c: "chill", s: 8 }, { w: 84, h: 122, f: "flats", m: "sage", c: "stair", s: 3, gap: 88 }, { w: 90, h: 158, f: "ribbon", m: "clay", c: "plant", s: 4, gap: 46 }, { w: 82, h: 130, f: "flats", m: "slate", c: "stair", s: 6, gap: 34 }] }, [[186, 27, 0], [230, 23, 4], [372, 25, 1], [606, 24, 3]],
      { x: 24, l: [{ w: 88, h: 92, f: "shop", m: "cream", c: "cube", s: 3 }, { w: 96, h: 126, f: "flats", m: "pale", c: "tank", s: 5 }, { w: 104, h: 82, f: "ribbon", m: "cream", c: "garden+rail", s: 2, gap: 24 }, { w: 84, h: 114, f: "offices", m: "pale", c: "stair", s: 6 }, { w: 92, h: 78, f: "shop", m: "sage", c: "dish", s: 8, gap: 26 }, { w: 88, h: 104, f: "flats", m: "cream", c: "chill", s: 9 }] });
    town(2126, 2690, { x: 2160, l: [{ w: 88, h: 150, f: "flats", m: "clay", c: "stair", s: 7 }, { w: 80, h: 184, f: "offices", m: "slate", c: "plant", s: 5, gap: 70 }, { w: 94, h: 140, f: "ribbon", m: "tea", c: "chill", s: 1, gap: 40 }, { w: 84, h: 170, f: "glass", m: "slate", c: "frame", s: 9, gap: 30 }] }, [[2268, 27, 0], [2306, 24, 3], [2448, 26, 1], [2664, 25, 4]],
      { x: 2130, l: [{ w: 88, h: 78, f: "shop", m: "sage", c: "none", s: 1 }, { w: 96, h: 150, f: "flats", m: "cream", c: "stair", s: 2 }, { w: 100, h: 88, f: "ribbon", m: "pale", c: "none", s: 6, gap: 26 }, { w: 82, h: 166, f: "offices", m: "clay", c: "plant", s: 3 }, { w: 94, h: 82, f: "ribbon", m: "cream", c: "none", s: 4, gap: 26 }, { w: 84, h: 148, f: "flats", m: "pale", c: "drum", s: 5 }] });
    town(3490, 4060, { x: 3520, l: [{ w: 86, h: 172, f: "offices", m: "slate", c: "stair", s: 5 }, { w: 94, h: 136, f: "flats", m: "sage", c: "chill", s: 3, gap: 66 }, { w: 90, h: 158, f: "ribbon", m: "clay", c: "plant", s: 8, gap: 40 }] }, [[3630, 26, 1], [3790, 25, 0], [3930, 26, 4]],
      { x: 3494, l: [{ w: 96, h: 110, f: "flats", m: "pale", c: "drum", s: 4 }, { w: 84, h: 84, f: "shop", m: "cream", c: "cube", s: 2 }, { w: 100, h: 124, f: "offices", m: "sage", c: "tank", s: 9, gap: 26 }, { w: 90, h: 92, f: "ribbon", m: "cream", c: "garden+rail", s: 3 }, { w: 92, h: 116, f: "flats", m: "slate", c: "stair", s: 1, gap: 28 }] });
  }

  /* ---------- the verge, f .5: the planted bank between the fields and the road ---------- */
  var bankTop = wave(778, 4, .0051, .7, 3, .0132, 2);
  function drawVerge(a, b) {
    ground(bankTop, a, b, 1200, mix(G.a, C.tree, .56)); ground(bankTop, a, b, up(bankTop, 5), mix(G.a, G.c, .36));
    /* tall ones only where they never pass in front of a farm between 21 and 25 s */
    [[-560, 38, 1], [-500, 30, 4], [150, 42, 0], [212, 32, 4], [268, 38, 2], [700, 46, 0], [752, 34, 4], [1290, 34, 4], [1336, 44, 1], [1962, 32, 3], [2014, 46, 0], [2676, 32, 4], [2736, 46, 1], [3176, 42, 2], [3240, 32, 3], [3294, 40, 0], [3900, 42, 1], [3956, 32, 5], [4460, 40, 0], [4700, 33, 1], [4754, 44, 2], [5150, 34, 4], [5202, 42, 0]].forEach(function (q) { tree(q[0], 800, q[1], q[2]); });
    cedar(600, 800, 112, 0); cedar(640, 800, 90, 1); cedar(2086, 800, 108, 2); cedar(2120, 800, 86, 1); cedar(2840, 800, 116, 1); cedar(2880, 800, 94, 2); cedar(3600, 800, 118, 0); cedar(3638, 800, 96, 1); cedar(4900, 800, 112, 2); cedar(4938, 800, 90, 0);
    [[-700, -300], [-260, 80], [110, 380], [350, 780], [830, 1010], [1070, 1190], [1230, 1450], [1500, 1660], [1720, 2010], [1990, 2270], [2330, 2560], [2620, 2990], [3040, 3380], [3400, 3760], [3800, 4110], [4180, 4560], [4610, 4860], [4900, 5240], [5290, 5520]].forEach(function (q, i) { hedge(q[0], q[1], 816, 40 + (i * 7) % 13, i + 3, [0, 2, 1, 0, 1, 2, 0, 1, 2, 0, 1, 1, 0, 1, 0, 1, 2, 0, 1][i]); });
    [[812, 17, 2], [1040, 19, 0], [1212, 16, 2], [1476, 18, 1], [1692, 20, 2], [2300, 19, 1], [2592, 18, 2], [3018, 17, 0], [3780, 18, 2], [4588, 18, 1], [5266, 19, 0]].forEach(function (q) { if (on(q[0] - 40, 80)) K.bush(q[0], 806, q[1], q[2]); });
  }

  /* ---------- the one sign, f .5: a cantilever sign on one strong post beside the board, as they stand along the Kan-Etsu ---------- */
  var SIGN = 2302, GREEN = "#1f7a5c";
  /* where it stands: [x, the board's upper edge, size, where the ground lies in its own units]. On upright tablets the site's buttons lie lower and the picture is wider: there it hangs higher on a longer post, so
     that it passes wholly above them */
  function signAt() { return !V.tall ? [SIGN, 316, 1, 476] : V.W < 900 ? [SIGN, 400, .8, 492] : [SIGN + 190, 190, .8, 754]; }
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
    [360, 1080, 1800, -360, 2520].forEach(pier);
    [360, 1080, 1800].forEach(function (x, i) { if (on(x - 90, 200)) { K.bush(x - 58, 984, 15, i % 2); K.bush(x + 66, 985, 12, 2); } });
    [[90, 24, 0], [620, 20, 1], [860, 26, 0], [1330, 22, 1], [1560, 24, 0], [2050, 20, 1]].forEach(function (q) { if (on(q[0] - 60, 120)) K.bush(q[0], 992, q[1], q[2]); });
    [[150, 520, 34, 0], [660, 830, 28, 1], [930, 1260, 36, 0], [1390, 1650, 30, 1], [1740, 2010, 36, 0]].forEach(function (q, i) { hedge(q[0], q[1], 1016, q[2], i + 21, q[3]); });
  }

  /* ---------- pieces: every layer is one long drawing from a to b, cut into sprites as they are needed. The cuts lie at `at` + n x step; the drawings reach far enough for a picture 5100 wide ---------- */
  var LAY = [
    { id: "mt", f: .09, fy: .75, a: -1370, b: 3970, at: -760, y: 490, h: 190, step: 1660, under: mix(HAZE, G.a, .42), draw: drawMountains },
    { id: "city", f: .16, fy: .92, a: -1270, b: 4220, at: -760, y: 460, h: 222, step: 1660, under: mix(HAZE, G.a, .62), draw: drawCity },
    { id: "hill", f: .24, fy: .935, a: -1150, b: 4510, at: -760, y: 600, h: 116, step: 1660, under: mix(G.b, HAZE, .2), draw: drawHills },
    { id: "land", f: .34, fy: .95, a: -1000, b: 4870, at: -640, y: 500, h: 314, step: 650, under: mix(G.a, C.tree, .34), draw: drawLand },
    { id: "verge", f: .5, fy: 1, a: -770, b: 5440, at: -760, y: 670, h: 146, step: 1660, under: mix(G.a, C.tree, .56), draw: drawVerge }
  ], jobs = root.F2W;
  /* the part of a layer that is ever seen at today's width: the hall's end wall (world x 4720) uncovers the picture from the right, and at 26.6 the road is gone */
  var RE = { k: "" };
  function reach(L) {
    var B = M.B(), k = V.W + "|" + B, half = V.W / 2 / B, o = 1080, r = RE.k === k ? RE : (RE = { k: k }), t, l; if (r[L.id]) return r[L.id]; l = 1e9;
    for (t = 14.9; t < 26.6; t += .1) { var wall = V.W / 2 + (4720 - M.cam(t)) * B * M.zoom(t); if (wall < V.W) l = Math.min(l, o + (Math.max(0, wall) / B - half) + L.f * 1.6 * (M.cam(t) - M.cam(20))); }
    return r[L.id] = [l - 14, o + half + L.f * 1.6 * (M.cam(26.6) - M.cam(20)) + 4];
  }
  /* the first and the last cut of a layer, and where piece i lies: [left, width] */
  LAY.forEach(function (L) { L.i0 = Math.floor((L.a - L.at) / L.step); L.i1 = Math.ceil((L.b - L.at) / L.step); });
  function part(L, i) { var x = L.at + i * L.step, l = Math.max(L.a, x); return [l, Math.min(L.b, x + L.step + 3) - l]; }
  function piece(L, i) {
    var q = part(L, i), x = q[0], w = q[1];
    return E.art("s3-" + L.id + i, [x, L.y, w, L.h], M.B(), function () { cut = [x, x + w]; try { L.draw(x - 30, x + w + 30); } finally { cut = [-1e9, 1e9]; } });
  }
  function layer(L, T, more) {
    var under = L.under;
    M.far3(T, L.f, L.fy, function (c, l) { var i, q; for (i = L.i0; i < L.i1; i++) { q = part(L, i); if (q[0] < l.r && q[0] + q[1] > l.l && l.t < L.y + L.h) E.put(piece(L, i), 0, 0); } if (under) R(l.l - 2, L.y + L.h - 2, l.r - l.l + 4, 700, under); if (more) more(); });
  }
  LAY.forEach(function (L) { for (var i = L.i0; i < L.i1; i++) (function (i) { jobs.push({ scene: "s3", fn: function () { var r = reach(L), q = part(L, i); if (q[0] < r[1] && q[0] + q[1] > r[0]) piece(L, i); } }); })(i); });

  function fujiArt() { return E.art("s3-fuji", [-654, -412, 1308, 414], M.B(), function () { K.fuji(0, 0, 1300, 410); }); }
  function signArt() { var q = signAt(); return E.art("s3-sign" + q[3], [-112, -2, 560, q[3] + 26], M.B() * q[2], drawSign); }
  /* [x at T = 20, base, width, outline, how far into the sky's own blue]: one large quiet cloud low on the right, one of the middle size at the left, a small far one; the rest for wide pictures.
     They lie behind Mt Fuji: they pass a little slower than it (f .035 to its .05) and sink a little less in the rise (.65 to its .75), so none is ever carried along by the picture and none sets behind its slopes */
  var SKYF = { id: "sky", f: .035, fy: .65 };
  var CLOUDS = [[-583, 108, 300, 0, 0], [-15, 262, 290, 2, 0], [1092, 116, 150, 3, .07], [1387, 250, 440, 1, 0], [2267, 150, 300, 3, 0], [-1200, 196, 290, 2, 0], [2960, 226, 440, 1, 0]], CLOUDT = [[1121, -130, 140, 3, .07], [1223, 268, 296, 1, 0], [257, 150, 240, 2, 0], [1790, 130, 240, 0, 0]],
    CLOUDB = [[1121, 122, 140, 3, .07], [1223, 62, 296, 1, 0], [357, 150, 240, 2, 0], [1667, 130, 240, 0, 0]];
  /* CLOUDT, phones: the small one stands above the page's two buttons, the large one below them, the outer two never show a crumb beside them while the picture is still. CLOUDB, upright tablets: the large one stands well above the road sign's board */
  function clouds() { return !V.tall ? CLOUDS : V.W < 850 ? CLOUDT : CLOUDB; }
  function cloudArt(q) { return E.art("s3-cloud" + q[3] + "-" + q[2], [-4, -q[2] * .31, q[2] + 8, q[2] * .31 + 8], M.B(), function () { K.cloud(0, 0, q[2], q[3]); if (q[4]) { E.ctx.globalCompositeOperation = "source-atop"; R(-4, -q[2], q[2] + 8, q[2] * 2, E.rgba(mix(SKY, LOW, .4), q[4])); E.ctx.globalCompositeOperation = "source-over"; } }); }
  function bankArt(i) { var w = LONG / 2; return E.art("s3-bank" + i, [i * w, 916, w + 2, 100], M.B() * M.zoom(20), function () { var x = i * w; cut = [x, x + w + 2]; try { drawBank(x - 2, x + w + 4); } finally { cut = [-1e9, 1e9]; } }); }
  jobs.push({ scene: "s3", fn: fujiArt }, { scene: "s3", fn: signArt }); [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { jobs.push({ scene: "s3", fn: function () { var q = clouds()[i], r = reach(SKYF); if (q && q[0] - 50 < r[1] && q[0] + q[2] + 50 > r[0]) cloudArt(q); } }); }); [0, 1].forEach(function (i) { jobs.push({ scene: "s3", fn: function () { bankArt(i); } }); });

  jobs.push({ scene: "s3", fn: function () { if (hasCar()) K.car(10, 860, 1, 1, 0, 1.6); } });

  /* ---------- the one plain car: it comes up from behind until its nose is a truck's length (464) behind truck 2, then lifts off and drops back a little, so it never stands still in the frame.
     Pictures too narrow to hold it whole at that distance have none ---------- */
  var GAP = 770;      /* its rear at its nearest, left of the middle: truck 2's tail 79 + 3 for its lamps, 464 clear, the car 224 */
  function carX(T) {   /* its rear, measured from the middle of the frame */
    var H = V.W / 2, t0 = 20.05 + (H - 1080) / 544, D = H - GAP + 250, v = 240, ease = 1.6, te = t0 + D / v + ease / 2;
    var back = Math.min(22, Math.max(0, (H - GAP - 24) / Math.max(1.4, 26.6 - te))), way = M.walk(0, [[te - ease, v], [te, 0], [te + 1.4, -back]]);      /* back: no more than the room at the left allows until the picture has risen (26.6) */
    return -H - 250 + (T <= t0 ? 0 : way(T) - way(t0));
  }

  function hasCar() { return !V.tall && V.W / 2 > GAP + 30; }

  root.F2S.s3 = function (t, T) {
    var lift = M.lift(T), c = E.ctx, tall = V.tall, B = M.B();
    c.fillStyle = E.vgrad(0, 640 + lift * 1.6, [[0, SKY], [.42, mix(SKY, LOW, .42)], [.78, LOW], [1, "#ecf5ec"]]); c.fillRect(0, 0, V.W, 1080);
    M.far3(T, SKYF.f, SKYF.fy, function () { clouds().forEach(function (q) { var x = q[0] - 6 * (T - 22); if (E.seen(x - 4, q[2] + 8)) E.put(cloudArt(q), x, q[1]); }); });
    M.far3(T, .05, .75, function (c, l) { if (l.t > 700) return; E.put(fujiArt(), 665, 600); ground(up(apron, 6), l.l - 2, l.r + 2, 760, mix(HAZE, G.a, .16)); E.tag("fuji", 590, 190, 150, 180, "keep"); }, 265);
    layer(LAY[0], T); layer(LAY[1], T); layer(LAY[2], T); layer(LAY[3], T, function () { WATER.forEach(function (q, i) { K.mark(q[0] + 7 * Math.sin(T * 1.05 + i * 2.1), waterY(q), q[2], mix(G.water, C.white, .8)); }); });
    layer(LAY[4], T);
    M.far3(T, .5, 1, function () { var q = signAt(), x = q[0], k = q[2], y = q[1]; if (E.seen(x - 112, 560)) E.put(signArt(), x, y, k); E.tag("roadsign", x - 60 * k, y, 505 * k, 170 * k, "keep"); }, 115);
    M.near3(T, function (c, l) {
      if (l.t > 1100) return; var i, w = LONG / 2, x; for (i = Math.floor(l.l / w); i * w < l.r; i++) { x = E.mod(i, 2); E.put(bankArt(x), (i - x) * w, 0); } R(l.l - 2, 1010, l.r - l.l + 4, 1200, G.bank);
      K.deck(l.l - 4, l.r + 4);
      if (hasCar()) { var k = l.k, wx = M.cam(T) + carX(T) / k; K.car(wx, 860, 1, 1, wx, 1.6); E.tag("car", wx, 808, 140, 52, "move", "lane"); }
    });
  };
})(window);
