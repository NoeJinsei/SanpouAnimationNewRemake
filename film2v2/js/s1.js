/* Scene 01, 入荷 (0 to 8.2, still in view at the left of the wall until about 12 s on the widest screens). Everything except truck 1, which seams.js draws.
   DIRECTION.md section 3 and section 9. Far to near: sky and clouds, birds, Mt Fuji, blue foothills, wooded hills, the village, the terraced fields with their stream,
   the wayside trees, the road with the Sanpou centre, the flowers along the bottom edge. One factor per layer, given in L below.
   Each layer is one long painted picture (x -1908 to 2842: a little past the wall, so that nothing is left bare under its soft edge), kept in pieces of 1188; only the pieces this width of screen can ever show are made.
   The first piece, the country west of x -720, is only for pictures wider than 3600 (a 21:9 screen, a low window on a large one): what stands there is painted when `west` says so. XL = where the ground of the piece at work begins: always a little before the piece, or its edge shows as a line. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, M = K.M, C = K.C, mix = E.mix, R = E.rect, F = E.fill;
  var XW = -1908, X0 = -720, XL = X0 - 12, west = false, X1 = 2842, WALL = 2820, STEP = 1188, PI = Math.PI;

  /* the country's own tones (DIRECTION.md, "Key per scene", row 01) and mixes of them */
  var G = {
    haze: "#a9d3dc", wood: "#6fae9c", wood2: "#5aa58e", field: "#a6d47f", rice: "#8fc97a", light: "#c6e08a", water: "#bfe8ec", hedge: "#6fb56f",
    ripe: mix("#c6e08a", C.warm, .55), lane: mix(C.conc, C.box, .16), laneS: mix(C.conc, C.box, .42), yard: "#cfd8e6"
  };

  /* ---------- drawing the lie of the land ---------- */
  /* a smooth line across the country: keys [x, y] -> y(x) */
  function lay(keys) { var t = E.track(keys); return function (x) { return t(x)[0]; }; }
  function line(f, a, b, dy) { var d = "", x, s = b > a ? 9 : -9; for (x = a; s > 0 ? x < b : x > b; x += s) d += "L" + x.toFixed(1) + " " + (f(x) + (dy || 0)).toFixed(1); return d + "L" + b.toFixed(1) + " " + (f(b) + (dy || 0)).toFixed(1); }
  /* the ground between two lines (or a line and a level) from a to b */
  function strip(f, g, a, b) { var lo = typeof g === "number" ? "L" + b + " " + g + "L" + a + " " + g : line(g, b, a); return new Path2D("M" + (line(f, a, b) + lo).slice(1) + "Z"); }
  function slope(f, x) { return (f(x + 14) - f(x - 14)) / 28; }
  /* a rounded hill: body, the crest that faces the sun, the flank that falls away from it */
  function hill(f, a, b, y1, col, lit, shade, deep) {
    deep = deep || 1; F(strip(f, y1, a, b), col);
    F(strip(f, function (x) { var s = slope(f, x); return f(x) + (5 + 150 * E.clamp(-s, 0, .3)) * deep; }, a, b), lit);
    F(strip(function (x) { return f(x) + 4 * E.clamp(slope(f, x) * 30, 0, 1); }, function (x) { return f(x) + 4 * E.clamp(slope(f, x) * 30, 0, 1) + 230 * E.clamp(slope(f, x) - .035, 0, .3) * deep; }, a, b), shade);
  }
  /* a range of mountains, drawn as one crest. keys [x, y, kind, lean] from left to right: kind 1 a summit, 2 a shoulder, 0 a saddle. Every flank is hollow, steep near the
     top. From each summit one ridge line runs unbroken down to the foot, leaning by lean x its height: left of it the sunlit face, right of it the shaded one, which ends
     at the gully that comes down from the next saddle. Under a shoulder the shade lies one step deeper */
  function range(keys, yb, lit, shade) {
    function flank(a, b) { var up = b[1] < a[1], h = up ? b : a, l = up ? a : b, dx = l[0] - h[0], dy = l[1] - h[1], c1 = (h[0] + dx * .2) + " " + (h[1] + dy * .42), c2 = (h[0] + dx * .56) + " " + (h[1] + dy * .9); return "C" + (up ? c2 + " " + c1 : c1 + " " + c2) + " " + b[0] + " " + b[1]; }
    /* a line down the slope from q, leaning by k, with one soft bend */
    function down(q, k, bend, back) { var h = yb - q[1], a = [q[0] + k * h * .3 + bend, q[1] + h * .3], m = [q[0] + k * h * .5, q[1] + h * .5], b = [q[0] + k * h * .72 - bend * .7, q[1] + h * .74], e = [q[0] + k * h, yb]; return back ? "L" + e.join(" ") + "Q" + b.join(" ") + " " + m.join(" ") + "Q" + a.join(" ") + " " + q[0] + " " + q[1] : "Q" + a.join(" ") + " " + m.join(" ") + "Q" + b.join(" ") + " " + e.join(" "); }
    var c = E.ctx, i, n = keys.length, d = "M" + keys[0][0] + " " + yb + "L" + keys[0][0] + " " + keys[0][1], dark = "";
    for (i = 1; i < n; i++) d += flank(keys[i - 1], keys[i]); d = new Path2D(d + "L" + keys[n - 1][0] + " " + yb + "Z");
    var fold = "", j, z; for (i = 0; i < n - 1; i++) if (keys[i][2]) { z = "M" + keys[i][0] + " " + keys[i][1]; for (j = i; j < n - 1 && (j === i || keys[j][2] === 2); j++) z += flank(keys[j], keys[j + 1]); z += down(keys[j], .5, -4, false) + down(keys[i], keys[i][3], 9, true) + "Z"; if (keys[i][2] === 1) dark += z; else fold += z; }
    c.lineJoin = "round"; c.lineWidth = 7; F(d, lit); c.strokeStyle = lit; c.stroke(d); dark = new Path2D(dark); F(dark, shade); c.strokeStyle = shade; E.clip(strip(function () { return 0; }, yb, XL, X1), function () { c.lineWidth = 7; c.stroke(dark); }); E.clip(d, function () { F(new Path2D(fold || "M0 0"), mix(shade, C.steel, .16)); });
  }
  /* a ribbon that winds down the ground: keys [y, x, width]; grown by g on both sides */
  function ribbon(keys, g) { var t = E.track(keys), a = "", b = "", y0 = keys[0][0], y1 = keys[keys.length - 1][0], i, n = Math.ceil((y1 - y0) / 4); g = g || 0; for (i = 0; i <= n; i++) { var y = y0 + (y1 - y0) * i / n, q = t(y); a += (i ? "L" : "M") + (q[0] - q[1] / 2 - g).toFixed(1) + " " + y.toFixed(1); b = "L" + (q[0] + q[1] / 2 + g).toFixed(1) + " " + y.toFixed(1) + b; } return new Path2D(a + b + "Z"); }
  function between(f, g, u) { return function (x) { return f(x) + (g(x) - f(x)) * u; }; }
  /* one row of a crop: its foot on the line f, a rounded plant every 8 to 14 units, h high */
  function crops(f, a, b, h, col, r) {
    var x = a, d = "M" + a.toFixed(1) + " " + f(a).toFixed(1), n; if (b - a < 24) return;
    while (x < b) { n = Math.min(b, x + 8 + 6 * r()); if (b - n < 5) n = b; var e = Math.min(1, Math.min(n - a, b - x) / 26), t = h * (.55 + .45 * e) * (.85 + .3 * r()); d += "C" + (x - .5).toFixed(1) + " " + (f(x) - t * 1.25).toFixed(1) + " " + (n + .5).toFixed(1) + " " + (f(n) - t * 1.25).toFixed(1) + " " + n.toFixed(1) + " " + (f(n) - (n < b ? h * .3 : 0)).toFixed(1); x = n; }
    F(new Path2D(d + line(f, b, a, 1.5) + "Z"), col);
  }
  /* a road that bends: keys [x, y, width] on a smooth line, its sides square to the way it goes; grown by g on both sides */
  function way(keys, g) {
    var t = E.track(keys.map(function (q, i) { return [i].concat(q); })), n = (keys.length - 1) * 14, i, a = "", b = "", p, q, r, h, dx, dy; for (i = 0; i <= n; i++) { q = t(i / 14); p = t(Math.max(0, i - 1) / 14); r = t(Math.min(n, i + 1) / 14); dx = r[0] - p[0]; dy = r[1] - p[1]; h = (q[2] / 2 + (g || 0)) / (Math.hypot(dx, dy) || 1); a += (i ? "L" : "M") + (q[0] - dy * h).toFixed(1) + " " + (q[1] + dx * h).toFixed(1); b = "L" + (q[0] + dy * h).toFixed(1) + " " + (q[1] - dx * h).toFixed(1) + b; }
    return new Path2D(a + b + "Z");
  }
  /* the outline of a field between the line f above it and the line g below it: each end is rounded in its own way, longer or shorter, its tip higher or lower */
  function plot(f, g, a, b, r) {
    var n = 9, i, u, x, m, up = "", lo = "", w = b - a, ra = Math.min(w * .3, 16 + 40 * r()), rb = Math.min(w * .3, 16 + 40 * r()), pa = .3 + .55 * r(), pb = .3 + .55 * r();
    function put(x, p, m, h) { var t = f(x) + (g(x) - f(x)) * p; up += "L" + x.toFixed(1) + " " + (t + (f(x) - t) * m).toFixed(1); lo = "L" + x.toFixed(1) + " " + (t + (g(x) - t) * m).toFixed(1) + lo; }
    for (i = 0; i <= n; i++) { u = i / n * PI / 2; put(a + ra * (1 - Math.cos(u)), pa, Math.pow(Math.sin(u), .8)); }
    for (x = a + ra + 9; x < b - rb; x += 9) put(x, 0, 1);
    for (i = n; i >= 0; i--) { u = i / n * PI / 2; put(b - rb * (1 - Math.cos(u)), pb, Math.pow(Math.sin(u), .8)); }
    return { d: new Path2D("M" + (up + lo).slice(1) + "Z"), a: a + ra * .55, b: b - rb * .55 };
  }
  /* one field: "rice" and "light" (younger) with broad planted rows, "ripe", "mown" (no rows), "water" under water. hi = the sun lies along its upper edge */
  function field(f, g, a, b, kind, seed, hi) {
    var r = E.rng(seed * 7 + 1), c = E.ctx, p = plot(f, g, a, b, r), mid = (a + b) / 2, h = g(mid) - f(mid), i, n, x, w;
    var col = { light: G.light, ripe: G.ripe, rice: G.rice, mown: mix(G.field, G.light, .45) }[kind], deep = { light: mix(G.light, G.rice, .62), ripe: mix(G.ripe, C.box, .3), rice: mix(G.rice, C.tree, .4) }[kind];
    if (kind === "water") {
      /* a grass bund all round, its inner side in shade; in the water the hill's dark image and a broad patch of sky */
      c.lineJoin = "round"; c.lineWidth = 9; c.strokeStyle = mix(G.field, G.light, .55); c.stroke(p.d); F(p.d, mix(G.water, C.treeS, .42));
      E.clip(p.d, function () { E.at(0, 4, 1, 0, function () { F(p.d, G.water); });
        F(strip(f, function (x) { return f(x) + h * (.3 + .1 * Math.sin(x / 37 + seed) + .07 * Math.sin(x / 15)); }, a, b), mix(G.water, G.wood2, .3)); F(strip(f, function (x) { return f(x) + 4; }, a, b), mix(G.water, C.treeS, .5));
        E.circ(a + (b - a) * .6, f(mid) + h * .56, (b - a) * .27, mix(G.water, C.white, .5), h * .13);
      });
      return;
    }
    F(p.d, col);
    E.clip(p.d, function () { if (hi) F(strip(f, between(f, g, .26), a, b), mix(col, C.white, .3)); F(strip(function (x) { return g(x) - 3.5; }, function (x) { return g(x) + 6; }, a, b), mix(col, C.tree, .34)); });
    if (deep) for (n = Math.max(1, Math.round((h - 9) / 9.5)), i = 0; i < n; i++) { w = (b - a) * .05; crops(between(f, g, (i + 1) / n * .82 + (hi ? .05 : 0)), p.a - 2 + w * r(), p.b + 2 - w * r(), Math.min(7.5, h * .62 / n + 1.2), i % 2 && deep ? mix(col, deep, .75) : deep, r); }
  }
  /* rice standing in the water: a loose cluster of n plants round x, in two ranks, the back one higher up and smaller */
  function cluster(g, x, n, seed) { var r = E.rng(seed), i, q; for (q = 1; q >= 0; q--) for (i = 0; i < n - q; i++) tuft(x + (i - n / 2 + q * .5) * 15 + 5 * r(), g(x) - 2 - q * 7, .62 - .08 * q + .1 * r(), mix(G.rice, C.tree, q ? .3 : .55)); }
  function tuft(x, y, z, col) { function q(a, b) { return (x + a * z).toFixed(1) + " " + (y + b * z).toFixed(1); } F(new Path2D("M" + q(-3, 0) + "Q" + q(-4, -9) + " " + q(-10, -13) + "Q" + q(-2, -13) + " " + q(0, -6) + "Q" + q(0, -14) + " " + q(3, -19) + "Q" + q(6, -12) + " " + q(4, -6) + "Q" + q(7, -12) + " " + q(13, -12) + "Q" + q(8, -8) + " " + q(6, 0) + "Z"), col); }
  /* a group of trees on a line: [x, r, i, dy] */
  function trees(f, list) { list.forEach(function (q) { var y = f(q[0]) + (q[3] || 0); if (q[2] === "c") K.conifer(q[0], y, q[1], q[4] || 0); else if (q[2] === "p") K.pine(q[0], y, q[1], q[4]); else K.tree(q[0], y, q[1], q[2]); }); }

  /* ---------- the layers ---------- */
  /* f .26: three ranges, one behind the other. They carry Mt Fuji's foot: from 1180 to 2300 there is always a crest above y 466. Behind the headline (x -250 to 1060) no
     summit is higher than y 455; the tall ones stand where no words are */
  function foothills() {
    range((west ? [[-1960, 440, 0], [-1820, 412, 1, .4], [-1690, 440, 2, .5], [-1500, 474, 0], [-1330, 436, 1, .32], [-1180, 462, 0], [-1040, 404, 1, .4], [-900, 446, 2, .6]] : []).concat([[-760, 470, 0], [-628, 394, 1, .34], [-500, 428, 2, .55], [-318, 476, 0], [-216, 458, 1, .3], [-30, 488, 0], [150, 458, 1, .42], [262, 470, 2, .6], [450, 496, 0], [592, 466, 1, .3], [668, 476, 0], [768, 455, 1, .5], [958, 488, 0], [1128, 420, 1, .36], [1222, 440, 2, .6], [1392, 462, 0], [1560, 444, 1, .3], [1744, 462, 0], [1950, 448, 1, .3], [2000, 452, 0], [2086, 430, 1, .46], [2268, 466, 0], [2452, 422, 1, .3], [2500, 430, 0], [2588, 388, 1, .42], [2706, 430, 2, .5], [2900, 474, 0]]), 580, mix(G.haze, "#8fa9d8", .5), mix(G.haze, "#7590c8", .62));
    range((west ? [[-1960, 486, 0], [-1720, 462, 1, .4], [-1560, 474, 2, .5], [-1370, 494, 0], [-1210, 468, 1, .36], [-1010, 488, 0], [-930, 470, 1, .4], [-850, 484, 0]] : []).concat([[-760, 456, 1, .5], [-520, 490, 0], [-404, 462, 1, .4], [-300, 478, 2, .5], [-150, 500, 0], [20, 480, 1, .5], [330, 502, 0], [430, 482, 1, .3], [506, 490, 0], [600, 474, 1, .5], [860, 502, 0], [980, 474, 1, .4], [1206, 474, 0], [1310, 446, 1, .3], [1430, 456, 2, .5], [1610, 470, 0], [1726, 455, 1, .4], [1870, 468, 0], [2150, 440, 1, .36], [2288, 454, 2, .5], [2480, 480, 0], [2690, 448, 1, .4], [2900, 480, 0]]), 590, mix(G.haze, G.wood, .24), mix(G.haze, "#6f9fb8", .55));
    R(XL, 560, X1 - XL, 40, mix(G.haze, G.wood, .3));
  }
  /* f .34: wooded hills, and in front of them open slopes with tea rows and groves. Right of x 760, where the dock roof passes in front, the open slope lies higher
     than the village's meadow, so that every tree on it is seen down to its foot */
  var HG = lay([[-1940, 500], [-1700, 516], [-1430, 494], [-1160, 520], [-960, 500], [-760, 516], [-520, 492], [-250, 518], [40, 546], [330, 528], [560, 506], [780, 487], [960, 482], [1180, 487], [1420, 478], [1700, 484], [1980, 477], [2260, 484], [2560, 476], [2860, 483]]);
  function hills() {
    if (west) K.ridge(-2200, -600, 580, 122, G.wood, 14, "day", true);
    K.ridge(-1000, 560, 580, 124, G.wood, 3, "day", true); K.ridge(1420, 3200, 562, 118, G.wood, 11, "day", true); K.ridge(420, 1640, 562, 116, G.wood, 6, "day", true);
    hill(HG, XL, X1, 640, mix(G.wood2, G.rice, .5), mix(G.rice, G.field, .55), mix(G.wood2, G.rice, .16), .9);
    var far = [mix(G.wood2, C.tree, .75), mix(C.tree, G.rice, .5), mix(C.tree, G.rice, .78)];
    tea(HG, 20, [[-622, -352], [-640, -380], [-602, -330]], [-478], .72, far, 5); tea(HG, 21, [[84, 392], [60, 352], [96, 318]], [214], .72, far, 6); tea(HG, 17, [[540, 742], [516, 764], [548, 720]], [676], .72, far, 7);
    trees(HG, [[-300, 17, 3, 5], [-272, 13, 4, 8], [-690, 15, 1, 6], [-668, 19, 3, 10], [226, 15, 0, 6], [252, 19, 4, 8], [282, 14, 1, 9], [420, 40, "c", 6, 0], [436, 50, "c", 8, 1], [452, 42, "c", 8, 2], 
      [1838, 44, "c", 4, 0], [1858, 56, "c", 6, 1], [1880, 40, "c", 6, 2], [2126, 18, 3, 4], [2156, 23, 1, 6], [2188, 16, 0, 5], [2440, 19, 4, 5], [2468, 15, 3, 6], [2700, 18, 0, 5]]);
    if (west) {
      tea(HG, 20, [[-1530, -1250], [-1560, -1290], [-1510, -1230]], [-1392], .72, far, 12);
      trees(HG, [[-1836, 18, 3, 5], [-1808, 14, 0, 7], [-1660, 42, "c", 6, 0], [-1642, 52, "c", 7, 1], [-1150, 16, 1, 6], [-1122, 21, 4, 7], [-1092, 15, 0, 8], [-880, 40, "c", 5, 0], [-862, 48, "c", 7, 2]]);
    }
  }
  /* a tea garden on a slope: rows of clipped bushes that follow it, each with its foot on the ground, lit on top and dark at the foot. rows = [[from, to], ..] back to front, all of
     unequal length; paths = the places where a way runs down through all of them; k = size (1: bushes 15 to 22 wide, 10 high), y = how far the first row's foot lies under the crest */
  function tea(f, y, rows, paths, k, c, seed) {
    var r = E.rng(seed);
    rows.forEach(function (q, i) {
      var g = function (x) { return f(x) + y + i * 14.5 * k; }, x = q[0], all = "", low = "", lit = "", w, n;
      while (x < q[1] - 8 * k) {
        w = (15 + 7 * r()) * k; if (paths.some(function (p) { var m = p + i * 7 * k; return x + w > m - 8 * k && x < m + 8 * k; })) { x += 5 * k; continue; }
        n = Math.min(x - q[0], q[1] - x - w) / (60 * k); var z = .62 + .38 * E.clamp(n, 0, 1), h = (9.4 + 1.8 * r()) * k * z, a = x - .7 * k, b = x + w + .7 * k, ya = g(a), yb = g(b), m = (a + b) / 2, ym = g(m);
        all += "M" + a.toFixed(1) + " " + ya.toFixed(1) + "C" + (a - 1.4 * k).toFixed(1) + " " + (ya - h * 1.02).toFixed(1) + " " + (a + w * .22).toFixed(1) + " " + (ym - h * 1.06).toFixed(1) + " " + m.toFixed(1) + " " + (ym - h).toFixed(1) + "C" + (b - w * .22).toFixed(1) + " " + (ym - h * 1.0).toFixed(1) + " " + (b + 1.4 * k).toFixed(1) + " " + (yb - h * .9).toFixed(1) + " " + b.toFixed(1) + " " + yb.toFixed(1) + "Q" + m.toFixed(1) + " " + (ym + 3.6 * k).toFixed(1) + " " + a.toFixed(1) + " " + ya.toFixed(1) + "Z";
        low += "M" + (a - 1).toFixed(1) + " " + (ya - h * .34).toFixed(1) + "Q" + m.toFixed(1) + " " + (ym - h * .14).toFixed(1) + " " + (b + 1).toFixed(1) + " " + (yb - h * .5).toFixed(1) + "V" + (yb + 4 * k).toFixed(1) + "H" + (a - 1).toFixed(1) + "Z";
        lit += "M" + (a + w * .1).toFixed(1) + " " + (ym - h * .56).toFixed(1) + "Q" + (a + w * .14).toFixed(1) + " " + (ym - h * 1.1).toFixed(1) + " " + (m + w * .16).toFixed(1) + " " + (ym - h * 1.1).toFixed(1) + "Q" + (m - w * .02).toFixed(1) + " " + (ym - h * .58).toFixed(1) + " " + (a + w * .1).toFixed(1) + " " + (ym - h * .56).toFixed(1) + "Z";
        x += w;
      }
      if (!all) return; all = new Path2D(all); F(all, c[1]); E.clip(all, function () { F(new Path2D(low), c[0]); if (c[2]) F(new Path2D(lit), c[2]); });
    });
  }

  /* f .5: the village on its knolls, the lane that comes over the crest and winds down through it. Right of x 1060 the ground climbs to one open crest at y 494 to 503: it
     is seen over the dock roof (554, its highest box 520) all through the walk, so there are only meadow, tea and whole trees there, and nothing man-made. The trees left of the office are kept so low that they
     go behind its wall and never look over its roof (470).
     The ridge of every house stays under y 559, end ornaments included: when the dock passes in front, no slice of a roof is left standing on it */
  var VG = lay([[-1940, 572], [-1720, 554], [-1470, 570], [-1230, 586], [-1000, 562], [-760, 574], [-560, 556], [-330, 566], [-80, 588], [180, 582], [430, 562], [640, 542], [830, 531], [940, 518], [1060, 500], [1240, 495], [1460, 503], [1700, 495], [1930, 501], [2160, 494], [2400, 502], [2640, 495], [2860, 501]]);
  function village() {
    hill(VG, XL, X1, 700, G.field, mix(G.field, G.light, .62), mix(G.field, G.rice, .8), .8);
    trees(VG, [[-640, 24, 3, 3], [-604, 19, 1, 4], [-470, 21, 0, 4], [-430, 27, 4, 5], [-396, 20, 1, 5], [566, 20, 3, 4], [602, 26, 0, 5], [646, 21, 4, 5], [744, 25, 1, 4], [842, 21, 0, 6], [876, 26, 4, 12], [936, 42, "c", 10, 1], [956, 58, "c", 14, 0], [980, 46, "c", 16, 2], [1028, 22, 3, 18], [1056, 17, 0, 22],
      [1690, 23, 3, 4], [1730, 28, 0, 5], [1768, 21, 4, 4], [2122, 26, 1, 4], [2158, 21, 3, 5], [2300, 24, 0, 4], [2338, 29, 3, 5], [2376, 21, 1, 4], [2530, 24, 4, 4], [2566, 28, 3, 5], [2760, 25, 0, 5]]);
    /* a kitchen garden and a mown strip, following the ground; tea on the open crest */
    [[-330, -130, 26, 14], [120, 350, 24, 15]].forEach(function (q) { F(strip(function (x) { return VG(x) + q[2] + 9 * Math.pow(Math.abs((x - (q[0] + q[1]) / 2) / (q[1] - q[0]) * 2), 3); }, function (x) { return VG(x) + q[2] + q[3]; }, q[0], q[1]), mix(G.field, G.rice, .85)); });
    var near = [mix(G.rice, C.treeS, .72), mix(G.rice, C.tree, .42), mix(G.rice, G.light, .3)];
    tea(VG, 20, [[1262, 1560], [1236, 1520], [1290, 1600]], [1392], 1, near, 8); tea(VG, 20, [[1800, 2060], [1764, 2096], [1822, 2040]], [1932], 1, near, 9);
    tea(VG, 20, [[2224, 2372], [2196, 2400], [2240, 2350]], [], 1, near, 10); tea(VG, 20, [[2470, 2700], [2440, 2734], [2492, 2680]], [2588], 1, near, 11);
    /* the lanes come over the crest and end in the village, at a lane that runs from door to door */
    var lane = [[514, 806, 5], [532, 804, 8], [552, 786, 11], [574, 748, 14], [592, 724, 17], [609, 716, 19]], up = [[544, -540, 5], [558, -530, 8], [572, -506, 11], [590, -500, 14], [608, -516, 17]];
    var row1 = [[630, 616, 8], [680, 613, 11], [730, 608, 13], [800, 605, 10], [874, 604, 6]], row2 = [[-620, 614, 8], [-560, 611, 11], [-505, 607, 13], [-460, 603, 9], [-424, 599, 7]];
    E.clip(strip(VG, 720, XL, X1), function () { [[3, 2, G.laneS], [0, 0, G.lane]].forEach(function (g) { F(ribbon(lane, g[0]), g[2]); F(ribbon(up, g[0]), g[2]); F(way(row1, g[1]), g[2]); F(way(row2, g[1]), g[2]); }); });
    /* houses [x, foot, w, h, kind], back row first; hedges and trees among them */
    [[626, 594, 62, 35, 2], [822, 594, 62, 35, 3], [936, 591, 58, 32, 7], [-606, 596, 66, 42, 0], [-446, 598, 60, 40, 5]].forEach(house);
    K.pine(702, 586, 40, false); K.tree(-382, 602, 16, 7); K.tree(1064, 592, 16, 4); K.hedge(532, 580, 606, 15, 4, 1);
    [[560, 621, 84, 54, 4], [866, 612, 92, 51, 6], [978, 603, 76, 43, 5], [-690, 618, 84, 54, 7], [-352, 614, 74, 48, 8]].forEach(house);
    K.tree(846, 612, 16, 3); K.tree(548, 624, 18, 4); K.hedge(-600, -552, 626, 15, 7, 0); K.tree(-258, 622, 18, 0);
    /* small groves on the open knolls, away from the words */
    K.tree(330, 600, 17, 3); K.tree(300, 604, 13, 4); K.bush(356, 606, 9, 1);
    if (west) {
      tea(VG, 20, [[-1690, -1470], [-1730, -1500], [-1670, -1440]], [-1590], 1, near, 13);
      trees(VG, [[-1840, 24, 1, 5], [-1802, 29, 3, 6], [-1380, 22, 0, 5], [-1346, 28, 4, 5], [-1080, 21, 3, 5], [-1044, 26, 0, 6], [-1008, 19, 4, 5], [-806, 24, 1, 5]]);
      [[-1206, 612, 70, 42, 2], [-1080, 624, 84, 52, 4], [-958, 616, 74, 46, 1]].forEach(house); K.tree(-1118, 616, 16, 3); K.tree(-872, 616, 17, 0); K.hedge(-1000, -900, 628, 15, 9, 0);
    }
  }
  function house(q) { K.house(q[0], q[1], q[2], q[3], q[4]); }

  /* f .65: terraced fields that follow the ground, a stream that winds between them, the farm track. The office and the docks hide everything right of x 1090 */
  var T = [
    lay([[-1940, 634], [-1700, 620], [-1400, 640], [-1080, 622], [-760, 618], [-480, 636], [-200, 622], [60, 614], [330, 632], [560, 640], [760, 634], [900, 626], [1010, 615], [1130, 611]]),
    lay([[-1940, 676], [-1700, 664], [-1400, 682], [-1080, 668], [-760, 656], [-480, 680], [-200, 664], [60, 652], [330, 668], [560, 684], [800, 674], [1050, 654], [1130, 652]]),
    lay([[-1940, 722], [-1700, 708], [-1400, 726], [-1080, 718], [-760, 704], [-480, 722], [-200, 716], [60, 703], [330, 706], [560, 730], [800, 728], [1050, 706], [1130, 704]]),
    lay([[-1940, 772], [-1700, 764], [-1400, 776], [-1080, 768], [-760, 760], [-480, 770], [-200, 774], [60, 764], [330, 762], [560, 780], [800, 784], [1050, 768], [1130, 766]])];
  var STREAM = [[620, 384, 9], [640, 394, 15], [662, 352, 26], [684, 268, 38], [706, 249, 50], [734, 296, 72], [774, 380, 96]];
  /* the farm track: it comes in at the left, crosses the stream by the bridge, climbs one terrace and goes on behind the trees and the office */
  var PATHW = [[-1960, 714, 10], [-1700, 700, 10], [-1400, 717, 10], [-1080, 709, 10], [-880, 699, 10], [-760, 695, 10], [-700, 699, 10]];
  var PATH = [[-760, 695, 10], [-640, 704, 10], [-500, 712, 10], [-380, 712, 10], [-200, 707, 10], [0, 699, 10], [140, 699, 10], [250, 697, 10], [340, 700, 11], [450, 711, 13], [560, 709, 15], [660, 692, 15], [760, 676, 14], [870, 667, 13], [1000, 658, 12], [1130, 653, 12]];
  /* [from, to, kind, sun on its upper edge] */
  var FIELDS = [[[-740, -548, "rice"], [-462, -300, "light", 1], [-288, 26, "rice"], [48, 340, "light"], [434, 690, "rice", 1], [708, 930, "ripe"], [946, 1140, "rice"]],
    [[-740, -528, "light"], [-404, -96, "water"], [-74, 206, "mown", 1], [396, 612, "rice"], [734, 944, "light", 1], [966, 1140, "rice"]],
    [[-740, -520, "ripe", 1], [-500, -196, "rice"], [-174, 172, "water"], [420, 700, "light"], [722, 1000, "rice", 1], [1020, 1140, "ripe"]]];
  var WEST = [[[-1880, -1570, "light", 1], [-1550, -1290, "rice"], [-1268, -1010, "ripe", 1], [-990, -762, "rice"]],
    [[-1880, -1640, "rice"], [-1616, -1310, "water"], [-1288, -1040, "light", 1], [-1016, -762, "mown"]],
    [[-1880, -1500, "mown", 1], [-1478, -1180, "rice"], [-1158, -900, "light"], [-880, -762, "rice"]]];
  function paddies() {
    var bank = G.field, i, end = 1130;
    F(strip(T[0], 800, XL, end), mix(bank, C.treeS, .5)); F(strip(function (x) { return T[0](x) - 5; }, function (x) { return T[0](x) + 5; }, XL, end), mix(bank, G.light, .5));
    for (i = 0; i < 3; i++) (function (i) {
      var top = function (x) { return T[i](x) + 6; }, low = function (x) { return T[i + 1](x) - (i === 1 ? 19 : 11); };
      F(strip(T[i], function (x) { return T[i + 1](x) - 5; }, XL, end), bank); F(strip(function (x) { return T[i + 1](x) - 8; }, function (x) { return T[i + 1](x) - 4; }, XL, end), mix(bank, G.light, .6));
      FIELDS[i].forEach(function (q, j) { field(top, low, q[0], q[1], q[2], 7 + i * 31 + j, q[3]); });
      if (west) WEST[i].forEach(function (q, j) { field(top, low, q[0], q[1], q[2], 107 + i * 31 + j, q[3]); });
    })(i);
    F(strip(function (x) { return T[3](x) - 5; }, 800, XL, end), bank);
    var rice2 = function (x) { return T[2](x) - 21; }, rice3 = function (x) { return T[3](x) - 14; }; cluster(rice2, -338, 5, 3); cluster(rice2, -178, 7, 4); cluster(rice3, -96, 6, 5); cluster(rice3, 108, 5, 9);
    if (west) { F(way(PATHW, 2.5), G.laneS); F(way(PATHW), G.lane); K.tree(-1590, 640, 20, 3); K.tree(-1562, 642, 15, 0); K.bush(-1302, 668, 11, 1); K.tree(-1010, 632, 18, 4); K.tree(-1174, 744, 16, 1); K.bush(-1150, 748, 11, 0); K.bush(-892, 734, 12, 1); }
    F(way(PATH, 2.5), G.laneS); F(way(PATH), G.lane);
    /* the stream comes out from under a clump of bushes: grass lips, a stony edge in shade on its right bank, water */
    F(ribbon(STREAM, 11), bank); E.at(4, 0, 1, 0, function () { F(ribbon(STREAM, 3), mix(C.concS, bank, .3)); }); F(ribbon(STREAM), mix(G.water, "#5cb8e8", .42)); E.clip(ribbon(STREAM), function () { E.at(-9, 0, 1, 0, function () { F(ribbon(STREAM, -4), mix(G.water, "#5cb8e8", .16)); }); });
    [[372, 652, 5], [212, 726, 7], [352, 736, 9]].forEach(function (q) { E.circ(q[0] + 2, q[1] + 2, q[2] + 1, E.rgba(C.navy, .16), q[2] * .6); E.circ(q[0], q[1], q[2], C.concS, q[2] * .66); E.circ(q[0] - q[2] * .2, q[1] - q[2] * .2, q[2] * .7, C.conc, q[2] * .36); });
    /* a small stone bridge for the track */
    E.at(0, -2, 1, 0, function () {
      F("M196 700Q250 676 308 700V708Q290 708 284 705Q252 688 220 705Q214 708 196 708Z", C.conc); F("M196 700Q250 676 308 700V703Q250 680 196 703Z", C.white); F("M222 706Q252 690 282 706L276 709Q252 698 228 709Z", E.rgba(C.navy, .3));
      [[204, 687], [250, 677], [296, 687]].forEach(function (q) { R(q[0], q[1], 5, 14, C.concS, 1); }); E.line("M200 688Q250 668 306 688", C.white, 3.5);
    });
    K.tree(410, 636, 18, 3); K.bush(420, 641, 12, 0); K.bush(384, 637, 15, 1); K.bush(356, 638, 10, 0);
    /* along the banks: bushes and low trees that break the line */
    K.tree(470, 648, 21, 3); K.tree(498, 650, 15, 1); K.tree(-248, 630, 19, 4); K.tree(-222, 630, 14, 0); K.bush(-590, 636, 12, 1); K.bush(-556, 637, 9, 0); K.tree(938, 648, 14, 7); K.bush(958, 651, 9, 0);
    K.bush(700, 712, 11, 2); K.bush(954, 690, 11, 0); K.bush(710, 742, 12, 0); K.bush(-86, 718, 12, 1); K.bush(24, 662, 9, 0);
  }

  /* f .82: the wayside: trees in groups with open ground between them */
  var WG = lay([[-1940, 756], [-1700, 740], [-1400, 762], [-1080, 744], [-760, 738], [-520, 726], [-300, 748], [-60, 762], [200, 758], [470, 764], [700, 752], [900, 734], [1100, 740], [1400, 750], [2860, 750]]);
  function wayside() {
    var body = mix(G.hedge, G.rice, .35);
    K.hedge(-680, -360, 760, 34, 5, 0); K.hedge(742, 1240, 760, 36, 8, 0);
    trees(WG, [[-640, 52, 0, 8], [-566, 40, 4, 10], [-474, 34, 1, 12], [-404, 88, "p", 14, false], [650, 30, 6, 10], [716, 42, 1, 10], [842, 56, 3, 12], [934, 40, 0, 12], [1010, 34, 4, 12]]);
    if (west) { K.hedge(-1500, -1180, 768, 34, 10, 0); trees(WG, [[-1800, 46, 3, 10], [-1716, 58, 0, 12], [-1130, 34, 1, 10], [-1062, 50, 4, 12], [-985, 38, 0, 12]]); }
    hill(WG, XL, X1, 860, body, mix(body, G.light, .42), mix(body, C.tree, .42), .7);
    K.bush(-520, 748, 17, 1); K.bush(-350, 764, 15, 0); K.bush(-300, 768, 11, 2); K.bush(596, 776, 16, 0); K.bush(632, 780, 12, 2); K.bush(782, 764, 18, 1); K.bush(884, 762, 15, 0); K.bush(70, 772, 13, 1); K.bush(102, 775, 10, 0);
    if (west) { K.bush(-1650, 756, 17, 0); K.bush(-1612, 762, 12, 1); K.bush(-1340, 776, 14, 2); K.bush(-920, 756, 15, 1); }
  }

  /* f 1: the ground the building stands on: a grass bank with a low stone wall, the yard, the road */
  function ground() {
    var f = lay([[-1940, 794], [-1640, 786], [-1300, 798], [-1000, 790], [-760, 786], [-430, 796], [-120, 790], [240, 800], [560, 792], [800, 796], [900, 806], [2860, 806]]), i, x, r = E.rng(77), g = mix(G.field, G.rice, .4);
    /* behind the building there is no country at this height: its own shade, so that no soft edge of a wall has nothing behind it */
    R(1100, 680, X1 - 1100, 140, C.whiteS);
    F(strip(f, 846, XL, 904), g); F(strip(f, function (x) { return f(x) + 7; }, XL, 904), mix(G.field, G.light, .7));
    /* flowering bushes on the bank, then the wall in front of them */
    if (west) { [[-1660, 15, 1], [-1612, 19, 0], [-1310, 14, 0], [-1060, 18, 1], [-1018, 13, 0]].forEach(function (q, j) { K.bush(q[0], 822, q[1], q[2]); blossom(q[0], 822, q[1] * 1.05, j); }); stonewall(XL, X0 + 4, 818, 838); }
    [[-690, 17, 0], [-610, 13, 1], [-330, 15, 1], [-292, 19, 0], [-40, 14, 0], [130, 17, 1], [170, 12, 0], [410, 18, 0], [452, 13, 1], [700, 15, 1], [738, 19, 0]].forEach(function (q, j) { K.bush(q[0], 822, q[1], q[2]); blossom(q[0], 822, q[1] * 1.05, j); });
    stonewall(X0, 872, 818, 838);
    /* the yard: a paved apron that ends in a kerb, its gate post with one navy band */
    R(888, 812, X1 - 888, 34, G.yard); K.hedge(892, 1100, 822, 40, 4, 0);
    K.tree(932, 836, 47, 6); K.tree(1004, 836, 55, 1); K.tree(962, 838, 40, 3); K.hedge(896, 1100, 838, 30, 9, 1); R(900, 834, 190, 6, C.conc); R(900, 834, 190, 2.5, C.white);
    R(873, 792, 24, 46, C.white, 2); R(890, 792, 7, 46, C.whiteS); R(870, 788, 30, 7, C.navy, 2); R(873, 812, 24, 8, C.navy);
    /* the road */
    R(XL, 838, X1 - XL, 48, C.road); R(XL, 838, X1 - XL, 5, C.roadEdge); R(870, 838, X1 - 870, 8, C.concS); R(870, 838, X1 - 870, 3, C.conc);
    /* the building's shadow on it: one flat tone, painted here once, so that the building's pieces can meet without a seam */
    R(1092, 845, 1730, 7, mix(C.road, C.navy, .2));
  }
  /* the kerb is drawn in every picture, not kept: its edges are the thinnest level lines of the scene */
  function kerb() { var a = E.lay.l - 2, w = Math.min(E.lay.r + 2, X1) - a; if (w > 0) { R(a, 884, w, 24, C.concS); R(a, 884, w, 8, C.conc); R(a, 884, w, 3, C.white); } }
  /* a wall of field stones: two courses, rounded, three tones */
  function stonewall(a, b, y0, y1) {
    var r = E.rng(19), t = [mix(C.concS, C.conc, .45), mix(C.concS, C.conc, .15), mix(C.concS, C.concD, .2)], h = (y1 - y0 - 3) / 2, i, x, w; R(a, y0, b - a, y1 - y0, mix(C.concD, C.concS, .3));
    for (i = 0; i < 2; i++) for (x = a - i * 14; x < b - 4; x += w + 3) { w = 22 + 20 * r(); w = Math.min(w, b - x); if (b - x - w < 12) w = b - x; R(x, y0 + 2 + i * (h + 2), w, h, t[(r() * 3) | 0], 4); }
    R(a, y0 - 3, b - a + 4, 6, C.conc, 2); R(a, y0 - 3, b - a + 4, 3, C.white, 1);
  }

  /* f 1: the near edge: turf with four long drifts of planting and open grass between them; under y 1000 only quiet dark green */
  var TURF = mix(G.rice, C.tree, .55), TURF2 = mix(C.tree, C.treeS, .5), TURF3 = mix(C.treeS, C.treeD, .7);
  var NEAR = lay([[-1940, 936], [-1720, 920], [-1460, 944], [-1200, 926], [-960, 942], [-760, 930], [-600, 916], [-380, 940], [-150, 926], [120, 946], [380, 930], [640, 950], [900, 930], [1180, 948], [1440, 934], [1760, 952], [2060, 932], [2380, 948], [2640, 934], [2860, 946]]);
  /* [what, x, how far under the line, size, kind]: h hydrangea, b low shrub, m marguerites, y yellow flowers, g grass. A shrub and its neighbour overlap by a quarter; flowers and
     grass stand free, so that no plant is cut by the next */
  var DRIFT = [
    ["y", -1650, 14, 9, 15], ["g", -1560, 18, 24, 6], ["h", -1484, 8, 26, 1], ["h", -1428, 20, 32, 0], ["g", -1330, 16, 22, 5], ["m", -1236, 18, 10, 16], ["b", -1130, 8, 21, 2], ["b", -1086, 18, 26, 0], ["y", -980, 14, 10, 17], ["g", -880, 20, 24, 8], ["m", -790, 14, 8, 18],
    ["b", -640, 4, 22, 0], ["h", -590, 14, 30, 0], ["g", -508, 18, 26, 1], ["m", -446, 20, 9, 1], ["m", -354, 12, 7, 2], ["g", -290, 18, 20, 2],
    ["y", -96, 14, 8, 3], ["g", -22, 22, 24, 3], ["b", 34, 8, 20, 1], ["b", 78, 18, 27, 0], ["m", 180, 20, 11, 4], ["g", 268, 14, 22, 4],
    ["g", 438, 16, 24, 5], ["h", 508, 6, 25, 1], ["h", 566, 20, 34, 0], ["b", 634, 8, 21, 2], ["m", 712, 22, 9, 5], ["y", 810, 12, 10, 6],
    ["m", 996, 14, 9, 7], ["g", 1070, 24, 26, 7], ["b", 1130, 8, 21, 1], ["b", 1174, 20, 28, 0], ["y", 1276, 16, 11, 8], ["g", 1362, 22, 24, 8],
    ["g", 1586, 16, 22, 9], ["m", 1668, 20, 12, 10], ["b", 1752, 6, 20, 2], ["h", 1806, 18, 32, 1], ["h", 1864, 8, 24, 0], ["g", 1938, 20, 24, 10],
    ["y", 2124, 12, 9, 11], ["b", 2204, 18, 25, 0], ["b", 2246, 8, 18, 1], ["g", 2306, 18, 22, 11], ["m", 2382, 20, 10, 12], ["g", 2546, 16, 20, 12], ["h", 2616, 14, 29, 0], ["m", 2708, 18, 8, 13], ["y", 2790, 14, 7, 14]];
  function front(a, b) {
    if (west) K.grass(XL, X0 + 4, 896, 6, { h: 110, col: TURF }); K.grass(X0, X1, 896, 5, { h: 110, col: TURF }); F(strip(NEAR, 1010, XL, X1), TURF2); F(strip(NEAR, function (x) { return NEAR(x) + 7; }, XL, X1), mix(TURF2, C.treeL, .35));
    /* the nearest plant last */
    DRIFT.slice().sort(function (p, q) { return NEAR(p[1]) + p[2] - NEAR(q[1]) - q[2]; }).forEach(function (q) {
      var x = q[1], y = NEAR(x) + q[2]; if (x < a - 90 || x > b + 90) return;
      if (q[0] === "b") shrub(x, y, q[3], q[4]); else if (q[0] === "h") hydrangea(x, y, q[3], q[4]); else if (q[0] === "m") flowers(x, y, q[3], q[4], false); else if (q[0] === "y") flowers(x, y, q[3], q[4], true); else tuftOf(x, y, q[3], q[4]);
    });
    F(strip(function (x) { return NEAR(x * .8 + 300) + 52; }, 1010, XL, X1), TURF3);
  }
  /* a tuft of broad grass blades round x, h high, z wide: they spring from one narrow root, the outer ones a little further back, so that the foot is round */
  function blades(x, y, h, z, seed, c) {
    var r = E.rng(seed * 13 + 5), i, n = 7, k = h / 24; for (i = n - 1; i >= 0; i--) { var j = i % 2 ? (n - i) / 2 : -i / 2 - .4, l = j * 7.6 * z * k, t = h * (1 - .09 * Math.abs(j) - .2 * r()), w = 3 * Math.max(.9, k), b = x + j * 3 * z * k, f = y + 3 - .3 * j * j * k; F(new Path2D("M" + (b - w) + " " + (f - 2) + "Q" + (b - w * .7 + l * .3) + " " + (y - t * .6) + " " + (b + l) + " " + (y - t) + "Q" + (b + w * .9 + l * .35) + " " + (y - t * .5) + " " + (b + w) + " " + (f - 2) + "Q" + b + " " + (f + 3) + " " + (b - w) + " " + (f - 2) + "Z"), c[i % 3 ? 0 : 1]); }
  }
  /* the shade a plant 2 a wide throws on the turf: drawn before it */
  function under(x, y, a) { E.circ(x + a * .14, y + 2.5, a * .98, mix(TURF2, C.treeDS, .3), 4.5); }
  /* the lowest leaves of a plant 2 a wide: a mat with a leafy upper edge and a softly rounded underside, h high in the middle.
     c = [its colour, that of the leaves in the sun] */
  function mat(x, y, a, h, seed, c) {
    var r = E.rng(seed * 29 + 3), n = Math.max(5, Math.round(a / 6)), i, d = "M" + (x - a) + " " + y, lit = "", px = x - a, u, w, t; function top(x1) { var v = (x1 - x) / a; return y - h * .72 * Math.sqrt(Math.max(0, 1 - v * v)); }
    for (i = 1; i <= n; i++) { u = x - a + 2 * a * (i === n ? 1 : (i + (r() - .5) * .5) / n); w = u - px; t = Math.min(top(px), top(u)) - h * (i === 1 || i === n ? .12 : .3 + .35 * r()); d += "C" + (px + w * .06) + " " + t + " " + (u - w * .06) + " " + t + " " + u + " " + top(u); if (i % 2 === 0 || i === 1) lit += "M" + px + " " + (top(px) + 1) + "C" + (px + w * .06) + " " + t + " " + (u - w * .06) + " " + t + " " + u + " " + top(u) + "Q" + (px + w * .55) + " " + (t + h * .5) + " " + px + " " + (top(px) + 1) + "Z"; px = u; }
    F(new Path2D(d + "Q" + (x + a * .62) + " " + (y + 5.5) + " " + x + " " + (y + 5.5) + "Q" + (x - a * .62) + " " + (y + 5.5) + " " + (x - a) + " " + y + "Z"), c[0]); if (c[1]) F(new Path2D(lit), c[1]);
  }
  var DEEP = [C.treeDS, mix(C.treeDS, C.ink, .2), mix(C.treeS, G.rice, .2)], LEAFY = [C.treeD, C.treeS, mix(C.tree, G.rice, .3)];
  function shrub(x, y, r, i) { under(x, y, r * 1.45); K.bush(x, y, r, i); mat(x, y - 1, r * 1.42, r * .3, Math.round(x), [DEEP[i], LEAFY[i]]); }
  function tuftOf(x, y, h, i) { under(x, y, h * .4); blades(x, y, h, 1, i, [mix(TURF, G.light, .2), mix(TURF, G.light, .58)]); }
  /* a hydrangea: a round leafy shrub with full heads in blue and violet, larger low in front, each lit from the upper left */
  function hydrangea(x, y, r, kind) {
    var c = kind ? [mix(C.cabL, C.white, .3), mix(C.cabL, C.white, .66), C.cabL] : [mix("#8c9bd2", C.verL, .22), mix("#d9d6ee", C.verL, .1), mix("#8c9bd2", C.navy, .08)];
    under(x, y, r * 1.5); K.bush(x, y, r * 1.06, 0); K.bush(x - r * .7, y, r * .62, 1);
    [[-.1, -.98, .27], [-.78, -.7, .25], [.62, -.74, .26], [-.42, -.5, .3], [.2, -.46, .31], [.98, -.36, .25], [-1.12, -.3, .24]].forEach(function (q) { var a = x + q[0] * r, b = y + q[1] * r, s = q[2] * r; E.circ(a + s * .1, b + s * .14, s * 1.06, c[2], s * .94); E.circ(a, b, s, c[0], s * .86); E.circ(a - s * .24, b - s * .26, s * .58, c[1], s * .46); });
    mat(x, y - 1, r * 1.46, r * .3, Math.round(x), [DEEP[0], LEAFY[0]]);
  }
  /* round heads of blossom on a clump of radius r, set in twos and threes on its sunny side */
  function blossom(x, y, r, s) {
    var c = s % 2 ? [C.warm, C.fork] : [C.white, C.warm];
    [[-1.02, -.44, .17], [-.72, -.66, .2], [-.86, -.2, .15], [-.16, -.98, .2], [.14, -1.08, .16], [.02, -.7, .15], [.72, -.62, .19], [1, -.4, .15]].forEach(function (q, i) { if ((i + s) % 4 === 3) return; var z = q[2] * r * .95; E.circ(x + q[0] * r, y + q[1] * r, z, c[0]); E.circ(x + q[0] * r + z * .1, y + q[1] * r + z * .1, z * .42, c[1]); });
  }
  /* n flowers in one loose clump on their own leaves: marguerites, or (yel) rape blossom in heads of three */
  function flowers(x, y, n, s, yel) {
    var r = E.rng(s * 17 + 1), i, w = n * 4.6, leaf = mix(C.treeS, C.treeD, .5), lit = mix(TURF, G.light, .3), h = []; under(x, y, w * .82);
    for (i = 0; i < n; i++) { var u = (i + .5) / n * 2 - 1; h.push([x + u * w * (1 - .12 * r()) + (r() - .5) * 4, y - 15 - [9, 0, 18, 6, 15, 2, 12][(i + s) % 7] - 9 * (1 - u * u) - 3 * r()]); }
    h.forEach(function (q, i) { E.line("M" + (x + (q[0] - x) * .72) + " " + y + "Q" + (x + (q[0] - x) * .8) + " " + ((y + q[1]) / 2) + " " + q[0] + " " + q[1], i % 2 ? leaf : mix(leaf, lit, .5), 3); });
    var m = Math.ceil(n / 2.4); for (i = 0; i < m; i++) blades(x + (i + .5 - m / 2) * w * 1.36 / m, y - 3 - 2 * Math.abs(i + .5 - m / 2) / m, 21 - 4 * r(), 1.1, s + i, [i % 2 ? leaf : mix(leaf, lit, .5), lit]);
    mat(x, y, w * .8, 7, s + 40, [leaf, mix(leaf, lit, .45)]);
    h.forEach(function (q) { if (yel) { E.circ(q[0] - 3, q[1] + 1.6, 3.6, mix(C.warm, C.fork, .75)); E.circ(q[0] + 3.2, q[1] + 1.2, 3.4, C.forkS); E.circ(q[0] - 1.6, q[1] - 3, 3.7, C.warm); E.circ(q[0] + 2.4, q[1] - 5.4, 2.9, mix(C.warm, C.fork, .35)); } else { E.circ(q[0], q[1], 5, C.white, 4.5); E.circ(q[0], q[1] + .2, 2.1, C.fork, 1.9); } });
  }

  /* behind door 1 a short roller table runs from jamb to jamb, and THE box comes in on it, once: from behind the left jamb, away behind the right one, towards the hall where we meet it
     again. On a wide picture just after the truck has gone by, on an upright one before the truck gets there. Its place is inside the kit's door, under the shutter's edge */
  var WARM = [mix(C.warm, C.white, .5), mix(C.warm, C.box, .5)];
  function receiving(t, up) {
    var x = 1090 + P.doorX(1), y = 846, w = P.doorW, h = (P.doorH - 7) * up, y0 = y - P.doorH, t0 = V.tall ? 2.75 : 4.7, u = (t - t0) / 1.55, g = E.ctx, i, bx; if (h < 1) return;
    g.save(); g.beginPath(); g.rect(x, y - h, w, h); g.clip();
    R(x, y0, w, 92, C.warm); R(x, y0, w, 26, WARM[1]); R(x + 6, y0 + 34, w - 12, 4, WARM[1]); R(x + 14, y0 + 26, 14, 8, WARM[0]); R(x + 40, y0 + 25, 17, 9, mix(C.warm, C.box, .4));
    R(x, y - 6, w, 6, C.concD); [x + 10, x + 56].forEach(function (p) { R(p, y - 15, 5, 13, C.navy); }); R(x, y - 20, w, 6, C.steel); R(x, y - 20, w, 1.8, C.steelL);
    if (u > 0 && u < 1) { bx = x - 38 + (w + 40) * u; R(bx, y - 48, 36, 28, C.box, 1.5); R(bx + 31, y - 48, 5, 28, C.boxS, [0, 1.5, 1.5, 0]); R(bx, y - 45.5, 36, 6, C.ver); }
    R(x, y0, 4, 92, E.rgba(C.navy, .16)); g.restore();
  }

  /* the Sanpou centre, its foot at (1090, 846). Doors 3 and 6 stand open all the time; door 1 goes up in the first seconds and is drawn live over the kept picture.
     The parts are called one by one, so that the shadow on the road is the ground's own.
     Where two walls meet, each edge is half a pixel soft: a strip of shade behind the joint keeps the country from showing through */
  var P = K.sanpou.centreParts, OPEN = { 3: 1, 6: 1 }, LAMPS = { 1: 0, 3: 1, 6: 0 };
  function centre() { var n; R(1610, 566, 36, 276, C.whiteS); R(2610, 566, 36, 276, C.whiteS); P.core(1090, 846); P.dock(1090, 846); for (n = 1; n <= 8; n++) P.door(1090, 846, n, OPEN[n] || 0); P.dockFront(1090, 846, LAMPS); P.office(1090, 846); }

  /* name: [f, y0, y1, draw, the last x that is ever seen (the building hides the low layers right of its left edge)] */
  var L = { foothills: [.26, 380, 592, foothills, X1], hills: [.34, 416, 642, hills, X1], village: [.5, 424, 704, village, X1], paddies: [.65, 576, 804, paddies, 1112], wayside: [.82, 616, 862, wayside, 1112], ground: [1, 690, 886, ground, X1], front: [1, 876, 1012, front, X1] };

  /* ---------- which pieces this screen can ever show ---------- */
  var spans = {}, spanW = 0;
  /* the world x at view place sx, in a layer of factor f */
  function at(t, f, sx) { var B = M.B(), h = V.tall ? 1360 : 1080; return h + (M.cam(t) - h) * f + (sx - V.W / 2) / (B * (1 + (M.zoom(t) - 1) * f)); }
  function span(f) {
    if (spanW !== V.W) { spans = {}; spanW = V.W; } if (spans[f]) return spans[f];
    var a = 1e9, b = -1e9, t, k; for (t = 0; t < 13; t += .1) { k = M.B() * M.zoom(t); var e = Math.min(V.W, V.W / 2 + (WALL - M.cam(t)) * k); if (e < 0) break; a = Math.min(a, at(t, f, 0)); b = Math.max(b, at(t, f, e)); }
    return spans[f] = [a - 4, b + 4];
  }
  function piece(n, i) { var q = L[n], x = XW + i * STEP; return E.art("s1." + n + i, [x - 4, q[1], Math.min(STEP, q[4] - x) + 8, q[2] - q[1]], M.B(), function () { west = !i; XL = i ? X0 - 12 : XW; try { q[3](x - 4, x + STEP + 4); } finally { west = false; XL = X0 - 12; } }); }
  function wanted(n, i) { var s = span(L[n][0]), x = XW + i * STEP; return x < s[1] && x < L[n][4] && x + STEP > s[0]; }
  function paint(n) { for (var i = 0; i < 4; i++) if (wanted(n, i) && E.seen(XW + i * STEP, STEP)) E.put(piece(n, i), 0, 0); }

  /* the building in three pieces: office, docks, the core tower. They overlap by 8 (and the pieces of a layer too): a soft pixel at the edge of one always lies on the other */
  var HOUSE = [[1084, 424, 574, 432, 1], [1650, 508, 978, 348, 1], [2620, -332, 204, 1188, 1.15]];
  function part(i) { var b = HOUSE[i]; return E.art("s1.centre" + i, b.slice(0, 4), M.B() * b[4], centre); }
  /* Mt Fuji, its foot well under the foothills' crest */
  var FUJI = [1720, 474, 836, 288];
  function fuji() { return E.art("s1.fuji", [-430, -300, 860, 302], M.B(), function () { K.fuji(0, 0, FUJI[2], FUJI[3]); }); }
  /* clouds: [x at t 0, base, width, outline, on which pictures: 0 wide, 1 an upright tablet, 2 a phone]. On a phone the big one floats in the open sky under the buttons, left
     of Mt Fuji's slope, alone: a second one at the top would stand beside the end of the headline */
  /* a sixth value: only in pictures at least this wide, so that never just a stub of it hangs at the edge */
  var CLOUD = [[210, 118, 400, 1, "0"], [1240, 78, 170, 2, "0"], [2168, 262, 250, 3, "01", 2500], [-604, 232, 300, 0, "0", 3000], [868, -198, 250, 0, "1"], [1500, -222, 210, 3, "1"], [992, 266, 268, 1, "2"], [250, 118, 330, 1, "1"]];
  function has(q) { return q[4].indexOf(!V.tall ? "0" : V.W >= 900 ? "1" : "2") >= 0 && V.W >= (q[5] || 0); }
  function cloud(i) { var q = CLOUD[i]; return E.art("s1.cloud" + i, [-3, -q[2] * .31, q[2] + 6, q[2] * .33], M.B(), function () { K.cloud(0, 0, q[2], q[3]); }); }

  /* ---------- the picture ---------- */
  /* light on the flooded fields: marks that lie on the open water above the rice and slide a little: [x, y, w, phase] in the fields' layer */
  var MARKS = [[-286, 684, 46, 0], [-34, 734, 80, .7]];
  function s1(t) {
    var W = V.W, c = E.ctx, tall = V.tall, B = M.B(), right = (tall ? 1360 : 1080) + W / 2 / B;
    M.layer(t, 1, 0, function () {
      c.fillStyle = E.vgrad(tall ? -330 : 0, 470, tall ? [[0, "#46aee6"], [.46, "#74c5ed"], [.76, "#a9dcef"], [.91, "#e2f1e8"], [1, "#fbf0d2"]] : [[0, "#46aee6"], [.36, "#7cc9ee"], [.66, "#b9e3ee"], [.86, "#e6f3e6"], [1, "#fbf0d2"]]); c.fillRect(E.lay.l - 2, E.lay.t - 2, E.lay.r - E.lay.l + 4, 580 - E.lay.t);
      E.glow(tall ? 1000 : right - W + 420, 250, 820, "#ffffff", .42);
    }, 0, true);
    /* the clouds hang a little behind Mt Fuji and drift against the walk: they pass with the country, only slower than anything in it */
    M.layer(t, 1, .12, function () {
      CLOUD.forEach(function (q, i) { var x = q[0] - 4 * t; if (E.seen(x, q[2]) && has(q)) { E.put(cloud(i), x, q[1]); E.tag("s1.cloud" + i, x, q[1] - q[2] * .28, q[2], q[2] * .28, "move", "cloud"); } });
    }, 0, true);
    M.layer(t, 1, .18, function () { E.put(fuji(), FUJI[0], FUJI[1]); E.tag("s1.fuji", FUJI[0] - 50, FUJI[1] - FUJI[3], 100, 110, "keep"); }, -60, true);
    birds(t);
    M.layer(t, 1, .26, function () { paint("foothills"); });
    M.layer(t, 1, .34, function () { paint("hills"); });
    M.layer(t, 1, .5, function () { paint("village"); });
    M.layer(t, 1, .65, function () { paint("paddies"); MARKS.forEach(function (q) { if (E.seen(q[0] - 10, q[2] + 20)) K.mark(q[0] + 8 * Math.sin(2 * PI * t / 6 + q[3]), q[1], q[2], C.white); }); });
    M.layer(t, 1, .82, function () { paint("wayside"); });
    M.layer(t, 1, 1, function () {
      paint("ground"); kerb(); for (var i = 2; i >= 0; i--) if (E.seen(HOUSE[i][0], HOUSE[i][2]) && span(1)[1] > HOUSE[i][0]) E.put(part(i), 0, 0);
      /* door 1 goes up, its lamp turns green; the lamp over door 6 follows as the truck comes by */
      if (E.seen(1650, 110)) { var up = E.smooth(t, .4, 3); P.door(1090, 846, 1, up); receiving(t, up); P.lamp(1090, 846, 1, E.smooth(t, 3, 3.4)); } if (E.seen(2290, 40)) P.lamp(1090, 846, 6, E.smooth(t, 4.4, 4.9));
      var s = K.sanpou.signs.centre; E.tag("s1.sign", 1090 + s[0], 846 + s[1], s[2], s[3], "keep");
      paint("front"); R(E.lay.l - 2, 1008, E.lay.r - E.lay.l + 4, 200, mix(C.treeS, C.treeD, .7));
    });
  }
  /* two birds come in over the right edge. They fly in the mountain's own layer, so that they always gain on it, whatever the camera does, at one pace all the way.
     Wide: some strokes nearly level, then they bend up on one even curve and leave steeply over the top, right of Mt Fuji's summit and clear of the clouds.
     Upright tablet: a slow climb between the buttons and the summit. Phone: the same through the empty sky above the buttons, once the headline has left */
  function birds(t) {
    var tab = V.tall && V.W >= 900, v = V.tall ? 105 : 125, t0 = tab ? 4.9 : V.tall ? 5.2 : 1, y0 = tab ? 112 : V.tall ? -125 : 138;
    /* the edge of the picture at the moment the second bird crosses it: under W 1500 the camera is on its way by then */
    var right = at(t0 + 58 / v, .18, V.W);
    /* climb = the angle at the start, S = how far they keep it, bend = how fast it grows after that */
    var climb = V.tall ? .052 : .12, S = V.tall ? 1e4 : 120 + .2 * (right - 2160), bend = .0017;
    M.layer(t, 1, .18, function () {
      [[0, 0, .1], [58, 22, .52]].forEach(function (q, i) {
        var s = v * (t - t0) - q[0]; if (s < 0 || s > 1400) return; var l = Math.min(s, S), a = climb + bend * (s - l);
        var x = right + 30 - Math.cos(climb) * l - (Math.sin(a) - Math.sin(climb)) / bend, y = y0 + q[1] - Math.sin(climb) * l + (Math.cos(a) - Math.cos(climb)) / bend; if (y < E.lay.t - 40) return;
        K.bird(x, y, V.tall ? 1.1 : 1, Math.atan2(-Math.sin(a), -Math.cos(a)), t / 2.5 + q[2]); E.tag("s1.bird" + i, x - 20, y - 20, 40, 40, "move", "bird");
      });
    }, 0, true);
  }

  root.F2S = root.F2S || {}; root.F2S.s1 = s1;
  /* the baking order: one drawing a job, near things first */
  var W2 = root.F2W = root.F2W || [], push = function (fn) { W2.push({ scene: "s1", fn: fn }); };
  [0, 1, 2].forEach(function (i) { push(function () { if (span(1)[1] > HOUSE[i][0]) part(i); }); });
  ["ground", "front", "wayside", "paddies", "village", "hills", "foothills"].forEach(function (n) { [1, 2, 3, 0].forEach(function (i) { push(function () { if (wanted(n, i)) piece(n, i); }); }); });
  push(fuji); CLOUD.forEach(function (q, i) { push(function () { if (has(q)) cloud(i); }); });
})(window);
