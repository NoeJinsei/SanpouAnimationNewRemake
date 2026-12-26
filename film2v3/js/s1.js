/* The town behind the warehouse, from the opening (0) until the tunnel hill has hidden it (about 23 on the widest picture). Everything behind s2.js, and the ground this side of the road: S.verge (kerb, footpath, the green bank with its hedge) and S.s1front (beds of azaleas before the lens).
   Far to near, one factor a layer (L below): sky and clouds | Mt Fuji | the ranges and the wooded hills, over which the clouds' shadows go | the big city, blue with distance, with its two cranes |
   blocks of flats | the railway on its viaduct | the quarter with the school and the bathhouse | the street along the river | the near bank with its cherry trees | the wood at the hill's foot | (s2.js) | the planting.
   K.M.layer turns every layer about y 860 as the camera zooms. What stands where was laid out for the places a picture can see: at the left down to the road (the opening), in the middle only above the
   warehouse roof (y under about 560), at the right again down to the road, beside the hill.
   Each layer is one long painting, baked in pieces as wide as this screen can ever show of it (span). Right of end(f) only what looks over the warehouse roof is ever seen: there a piece ends under the roof line,
   and quarter, street and bank are not painted at all. The town directly behind the roof (near) is one row of flats, houses and crowns of very different heights, some of them before the viaduct. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, M = K.M, C = K.C, mix = E.mix, R = E.rect, F = E.fill, PI = Math.PI, S = root.F2S = root.F2S || {};
  var XL = -1700, X1 = 5600;      /* the piece being baked: from XL to X1 in the layer's units */
  function on(x, w) { return x + w > XL && x < X1; }

  var SKY = ["#1b86cb", "#58aadc", "#a3d0e8", "#d6e8e8", "#f2e7cf"], AIR = "#86abd9", BLUE = "#6388c2";
  var G = { haze: "#90bec8", wood: "#4e9683", field: "#8cbe5e", rice: "#71b259", light: "#b3cd73" };
  var TURF = mix(G.rice, C.tree, .55), TURF2 = mix(C.tree, C.treeS, .5), PAVE = mix(C.conc, C.concS, .45), WATER = "#3f9fc4";

  function line(f, a, b, dy) { var d = "", x, s = b > a ? 9 : -9; for (x = a; s > 0 ? x < b : x > b; x += s) d += "L" + x.toFixed(1) + " " + (f(x) + (dy || 0)).toFixed(1); return d + "L" + b.toFixed(1) + " " + (f(b) + (dy || 0)).toFixed(1); }
  /* the ground between two lines (or a line and a level) from a to b */
  function strip(f, g, a, b) { var lo = typeof g === "number" ? "L" + b + " " + g + "L" + a + " " + g : line(g, b, a); return new Path2D("M" + (line(f, a, b) + lo).slice(1) + "Z"); }
  function slope(f, x) { return (f(x + 14) - f(x - 14)) / 28; }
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
  /* ================================================== things of a Japanese quarter ================================================== */
  /* a two-storey house of today, w wide, h to the ridge. i picks form (i % 4: long roof with solar panels, gable to the street, hipped, flat), cladding and roof tiles. o = { air, t }.
     It has what such houses have: a boarded lower floor, a balcony with washing, a small porch, an outdoor unit, sliding windows with a shutter box */
  var CLAD = [["#ece3d2", "#b9ab98"], ["#dfe5ee", "#8f9fc0"], ["#d8c9ae", "#a2856d"], ["#c5d3cf", "#7d9a9c"], ["#e7dcc6", "#7f93b8"], ["#cfd6e6", "#a88d78"]], TILE = ["#3d5488", "#55698f", "#7a5a50", "#34466f", "#4a6d78", "#8a6656"];
  var CLOTH = ["#fefcf5", "#6f9ed2", "#fefcf5", "#d98d72", "#9cc7b4", "#f0d79c"];
  function home(x, y, w, h, i, o) {
    if (!on(x - 12, w + 30)) return; o = o || {}; i = i | 0; var u = h / 84, k = i % 4, cl = CLAD[(i * 5 + (i >> 2)) % 6], tile = TILE[(i * 7 + (i >> 1)) % 6], c = E.ctx, rh = [30, 38, 27, 6][k] * u, T = y - h + rh, H = h - rh, mid = y - H * .47;
    function draw(sh) {
      function a(v) { if (sh) v = mix(v, C.navy, .24); return o.air ? mix(v, o.air, o.t) : v; }
      var wall = a(cl[0]), low = a(cl[1]), frame = a(C.white), g = a(mix(C.glass, C.glassS, .35)), gl = a(mix(C.glass, "#ffffff", .45)), roof = a(tile), lit = a(mix(tile, "#ffffff", .32)), dark = a(mix(tile, C.navy, .4));
      function win(X, Y, W, Q, on2) { R(X - 2.4 * u, Y - 2.4 * u, W + 4.8 * u, Q + 4.8 * u, frame); R(X, Y, W, Q, on2 ? a(C.warm) : g); if (!on2) R(X, Y, W, Q * .36, gl); R(X + W / 2 - 1.2 * u, Y, 2.4 * u, Q, frame); }
      if (k === 1) { E.poly([[x, T + 1], [x + w / 2, T - rh + 3 * u], [x + w, T + 1]], wall); }
      R(x, T, w, H, wall); R(x, mid, w, y - mid, low); R(x, mid - 1.5 * u, w, 3 * u, a(mix(cl[0], cl[1], .5))); R(x, y - 4 * u, w, 4 * u, a(C.concS));
      if (k !== 3) R(x, T, w, 4 * u, a(mix(cl[0], C.navy, .26)));
      /* above: a balcony with washing at one side, a window at the other */
      var bal = w * .5, bx = i & 1 ? x + w - bal - 5 * u : x + 5 * u, wx = i & 1 ? x + 9 * u : x + w - w * .26 - 9 * u, yb = T + (mid - T) * (k === 1 ? .1 : .3);
      win(bx + 7 * u, yb, bal - 14 * u, mid - yb - 3 * u); win(wx, yb + 2 * u, w * .26, (mid - yb) * .5, i % 5 === 2);
      R(bx, mid - 11 * u, bal, 12 * u, a(mix(cl[0], "#ffffff", .5))); R(bx, mid - 11 * u, bal, 2.4 * u, frame); R(bx, mid + 1 * u, bal, 2.6 * u, a(mix(cl[0], C.navy, .3)));
      if (i % 3 !== 1) { R(bx + 3 * u, yb + 3 * u, bal - 6 * u, 3, a(C.concD)); var n = Math.floor((bal - 12 * u) / (9 * u)), j; for (j = 0; j < n; j++) if ((j + i) % 4 !== 3) R(bx + 6 * u + j * 9 * u, yb + 4 * u, 6.4 * u, (9 + (j * 5 + i) % 4 * 2.5) * u, a(CLOTH[(j * 5 + i) % 6]), 1); }
      /* below: the porch and the door, the living-room window, the outdoor unit */
      var dx = i & 1 ? x + 8 * u : x + w - 21 * u, lx = i & 1 ? x + 30 * u : x + 8 * u, lw = w - 40 * u; R(dx - 4 * u, y - 27 * u, 21 * u, 3.4 * u, roof); R(dx, y - 23.6 * u, 13 * u, 21 * u, a(mix(C.boxS, C.trunk, .3))); R(dx + 8.5 * u, y - 21 * u, 2.6 * u, 14 * u, gl);
      if (lw > 16 * u) win(lx, y - 25 * u, Math.min(lw, 30 * u), 17 * u, i % 4 === 1); if (lw > 44 * u) { R(lx + 35 * u, y - 13 * u, 11 * u, 9 * u, frame, 1); E.circ(lx + 39.6 * u, y - 8.6 * u, 3 * u, a(C.concS)); }
      /* the roof */
      if (k === 0) { c.beginPath(); c.moveTo(x - 7 * u, T + 2 * u); c.lineTo(x + 2 * u, T - rh); c.lineTo(x + w - 2 * u, T - rh); c.lineTo(x + w + 7 * u, T + 2 * u); c.closePath(); c.fillStyle = roof; c.fill(); R(x + 1 * u, T - rh - 2 * u, w - 2 * u, 4 * u, lit, 1); R(x - 8 * u, T, w + 16 * u, 3.6 * u, dark, 1);
        if (i % 8 < 4) { var pw = w * .5, px = x + w * .16, q; R(px, T - rh + 6 * u, pw, rh - 12 * u, a("#22386b")); for (q = 1; q < 4; q++) R(px + pw * q / 4 - 1.5, T - rh + 6 * u, 3, rh - 12 * u, a("#5f86c4")); R(px, T - rh * .5 - 1.5, pw, 3, a("#5f86c4")); } else for (var r1 = 1; r1 < 3; r1++) R(x - 2 * u, T - rh * r1 / 3, w + 4 * u, 3, dark); }
      else if (k === 1) { E.poly([[x - 8 * u, T + 3 * u], [x + w / 2, T - rh], [x + w + 8 * u, T + 3 * u], [x + w + 8 * u, T + 10 * u], [x + w / 2, T - rh + 8 * u], [x - 8 * u, T + 10 * u]], roof); E.poly([[x - 8 * u, T + 3 * u], [x + w / 2, T - rh], [x + w / 2, T - rh + 3.2 * u], [x - 8 * u, T + 6.2 * u]], lit); }
      else if (k === 2) { E.poly([[x - 7 * u, T + 2 * u], [x + w * .24, T - rh], [x + w * .76, T - rh], [x + w + 7 * u, T + 2 * u]], roof); E.poly([[x - 7 * u, T + 2 * u], [x + w * .24, T - rh], [x + w * .24 + 4 * u, T - rh], [x + 3 * u, T + 2 * u]], lit); R(x + w * .23, T - rh - 2 * u, w * .54, 3.6 * u, lit, 1); R(x - 8 * u, T, w + 16 * u, 3.6 * u, dark, 1); }
      else { R(x - 3 * u, T - 6 * u, w + 6 * u, 8 * u, roof, 1); R(x - 3 * u, T - 6 * u, w + 6 * u, 2.6 * u, lit, 1); R(x + w * .6, T - 20 * u, w * .22, 14 * u, wall); R(x + w * .58, T - 22 * u, w * .26, 3.4 * u, lit); }
    }
    draw(0); c.save(); c.beginPath(); c.rect(x + w * .84, y - h - 30 * u, w * .16 + 20 * u, h + 30 * u); c.clip(); draw(1); c.restore();
  }
  /* a cherry tree in flower beside the river, its crown wide and low: r as K.tree. Few tones: shade, body, light, and the sun on the upper left */
  var PINK = ["#cf8fb0", "#eab2ca", "#f6cfdd", "#fdeaf0"];      /* as beside the expressway in s3.js */
  var CROWN = [
    { all: [[0, -88, 34], [-44, -76, 27], [44, -74, 28], [-72, -58, 17], [74, -56, 17], [-20, -62, 26], [24, -60, 25], [-52, -54, 16], [54, -52, 16]], lit: [[-6, -95, 30], [-50, -81, 23], [36, -82, 22], [-76, -61, 12], [-24, -66, 18], [18, -64, 15], [66, -62, 11]], sun: [[-12, -103, 20], [-56, -87, 14], [30, -88, 13]], dot: [[-28, -72, 9], [52, -70, 7], [4, -70, 8], [-66, -64, 6]] },
    { all: [[-14, -92, 31], [30, -84, 30], [-56, -70, 26], [62, -64, 23], [0, -62, 28], [-34, -56, 20], [36, -56, 22], [-80, -54, 13]], lit: [[-21, -98, 27], [23, -91, 24], [-62, -75, 21], [56, -69, 17], [-6, -67, 18], [30, -61, 12]], sun: [[-27, -105, 17], [16, -98, 14], [-67, -80, 12]], dot: [[-44, -64, 8], [42, -74, 8], [8, -78, 8], [68, -60, 6]] } ];
  function lobes(l) { var p = new Path2D(); l.forEach(function (b) { p.moveTo(b[0] + b[2], b[1]); p.arc(b[0], b[1], b[2], 0, 6.2832); }); return p; }
  function cherry(x, y, r, i) {
    if (!on(x - 2 * r, 4 * r)) return; E.circ(x + r * .4, y, r * .95, E.rgba(C.ink, .2), Math.max(2, r * .1));
    E.at(x, y, r / 57, 0, function () { var q = CROWN[i % 2], bark = "#5b4a63";
      F("M-9 2C-6 -14 -8 -26 -20 -40L-50 -66L-44 -72L-12 -48C-8 -52 -6 -62 -6 -78L2 -78C2 -60 6 -52 14 -50L42 -72L48 -66L20 -38C10 -28 8 -14 11 2Z", bark); F("M2 2C3 -20 2 -34 8 -46L14 -50L42 -72L48 -66L20 -38C10 -28 8 -14 11 2Z", mix(bark, C.ink, .35));
      var p = lobes(q.all); F(p, PINK[0]); E.clip(p, function () { F(lobes(q.lit), PINK[1]); F(lobes(q.sun), PINK[2]); F(lobes(q.dot), PINK[1]); q.sun.forEach(function (b, j) { E.circ(b[0] + b[2] * .9, b[1] + b[2] * .16, b[2] * .5, PINK[2]); E.circ(b[0] - b[2] * .7, b[1] + b[2] * .62, b[2] * .42, PINK[2]); if (j < 2) { E.circ(b[0] - b[2] * .42, b[1] - b[2] * .3, b[2] * .36, PINK[3]); E.circ(b[0] - b[2] * .02, b[1] - b[2] * .52, b[2] * .3, PINK[3]); E.circ(b[0] - b[2] * .1, b[1] - b[2] * .14, b[2] * .26, PINK[3]); } }); });
    }, i % 4 > 1);
  }
  function tree(x, y, r, i) { if (on(x - 2 * r, 4 * r)) K.tree(x, y, r, i); }
  function hedge(a, b, y, h, s, i) { if (on(a, b - a)) K.hedge(a, b, y, h, s, i); }
  /* one building of the kit, in the air of its distance */
  /* z = its scale: what is far has more and smaller floors, and smaller things on its roof */
  function bld(q, y, air, t, z) { z = z || 1; if (on(q[0] - 30, q[1] + 60)) E.at(q[0], y, z, 0, function () { K.bld(0, 0, q[1] / z, q[2] / z, q[3], q[4], q[5], q[6], { air: air, t: t, foot: false }); }); }
  function row(l, y, air, t, z) { l.slice().sort(function (a, b) { return b[2] - a[2]; }).forEach(function (q) { bld(q, y, air, t, z); }); }
  /* a power pole with its cross arms and a transformer: few of them, no wires */
  function pole(x, y, h) { if (!on(x - 40, 80)) return; var a = mix(C.concS, C.concD, .3), b = mix(C.concD, C.under, .3); R(x - 3.5, y - h, 7, h, a); R(x + .5, y - h, 3, h, b); [.93, .84].forEach(function (q, i) { R(x - 25 + i * 5, y - h * q, 50 - i * 10, 4, b); [-21, -9, 9, 19].forEach(function (d) { R(x + d * (1 - i * .2), y - h * q - 6, 4, 6, C.white); }); }); R(x + 6, y - h * .78, 13, 19, a, 2); R(x + 14, y - h * .78, 5, 19, b, 2); }

  /* ================================================== the layers ================================================== */
  /* f .26: two ranges that carry Mt Fuji's foot, and the wooded hills before them */
  var RIDGE = [[-1760, 1500, 606, 142, 3], [2560, 4200, 606, 128, 11]];
  function hills() {
    range([[-1760, 440, 0], [-1620, 412, 1, .4], [-1490, 440, 2, .5], [-1330, 474, 0], [-1180, 420, 1, .32], [-1040, 462, 0], [-900, 412, 1, .4], [-760, 456, 0], [-628, 404, 1, .34], [-500, 432, 2, .55], [-318, 476, 0], [-196, 440, 1, .3], [-30, 484, 0], [150, 446, 1, .42], [262, 464, 2, .6], [450, 490, 0], [592, 456, 1, .3], [768, 440, 1, .5], [958, 482, 0], [1128, 424, 1, .36], [1222, 444, 2, .6], [1392, 466, 0], [1560, 448, 1, .3], [1744, 466, 0], [1950, 452, 1, .3], [2086, 434, 1, .46], [2268, 466, 0], [2452, 418, 1, .3], [2588, 384, 1, .42], [2706, 430, 2, .5], [2900, 474, 0], [3080, 414, 1, .4], [3260, 456, 0], [3420, 424, 1, .4], [3700, 474, 0]], 620, mix(G.haze, "#6c8fc6", .62), mix(G.haze, "#5577b6", .72));
    range([[-1760, 486, 0], [-1600, 462, 1, .4], [-1440, 474, 2, .5], [-1270, 494, 0], [-1110, 468, 1, .36], [-930, 488, 0], [-760, 456, 1, .5], [-520, 490, 0], [-404, 462, 1, .4], [-300, 478, 2, .5], [-150, 500, 0], [20, 480, 1, .5], [330, 502, 0], [430, 482, 1, .3], [600, 474, 1, .5], [860, 502, 0], [980, 476, 1, .4], [1206, 480, 0], [1310, 456, 1, .3], [1430, 464, 2, .5], [1610, 478, 0], [1726, 462, 1, .4], [1870, 474, 0], [2150, 446, 1, .36], [2288, 460, 2, .5], [2480, 484, 0], [2690, 452, 1, .4], [2900, 484, 0], [3110, 456, 1, .4], [3300, 482, 0], [3480, 452, 1, .4], [3700, 484, 0]], 620, mix(G.haze, "#4f8aa6", .42), mix(G.haze, "#44789f", .68));
    R(XL, 590, X1 - XL, 60, mix(G.wood, C.steel, .25));
    RIDGE.forEach(function (q) { K.ridge(q[0], q[1], q[2], q[3], mix(G.wood, C.steelL, .16), q[4], "day", true); });
  }
  /* the crest of a K.ridge without its crowns: where a cloud's shadow may lie (the same sum as in kit-nature.js) */
  function crest(q) { var r = E.rng(q[4] * 131 + 7), a = r() * 6, b = r() * 6, h = q[3], l = Math.max(420, h * 11); return function (x) { var t = E.clamp(Math.min(x - q[0], q[1] - x) / (h * 2.4), 0, 1); return q[2] - h * t * (2 - t) * (.68 + .19 * Math.sin(x / l * 6.2832 + a) + .09 * Math.sin(x / l * 2.63 * 6.2832 + b)); }; }
  var SHADE = [];
  function shadows(t) {
    if (!SHADE.length) RIDGE.forEach(function (q) { var a = q[0] + 330, b = q[1] - 330; SHADE.push([a, b, strip(function (x) { return crest(q)(x) + 9; }, 606, a, b)]); });
    SHADE.forEach(function (q) { if (!E.seen(q[0], q[1] - q[0])) return; E.clip(q[2], function () { [[-900, 250], [260, 210], [1010, 170], [3150, 260]].forEach(function (s) { var x = s[0] - 7 * t; if (x + s[1] > q[0] && x - s[1] < q[1] && E.seen(x - s[1], 2 * s[1])) { F(E.path2("M" + -s[1] + " 610C" + -s[1] * .9 + " 560 " + -s[1] * .5 + " 470 " + s[1] * .1 + " 470C" + s[1] * .7 + " 470 " + s[1] * .8 + " 560 " + s[1] + " 610Z"), E.rgba("#1c3f7a", .22)); } }); }); });
  }

  /* f .32: the big city, blue with distance: pale towers behind, deeper ones with their windows before them. Tall right of x 2080, where it stands beside Mt Fuji; low to its left */
  var CITY = [
    [2096, 74, 226, "ribbon", "pale", "plant", 3], [2184, 92, 308, "glass", "slate", "rail", 6], [2290, 66, 206, "offices", "slate", "tank", 9], [2338, 108, 268, "offices", "pale", "step", 4], [2430, 84, 338, "glass", "glass", "rail", 8], [2532, 96, 236, "ribbon", "slate", "chill", 5], [2602, 82, 300, "offices", "slate", "plant", 7],
    [2700, 104, 252, "glass", "pale", "step", 2], [2780, 70, 330, "ribbon", "slate", "mast", 11], [2866, 96, 222, "offices", "pale", "tank", 13], [2950, 88, 290, "glass", "slate", "plant", 16], [3052, 110, 206, "ribbon", "pale", "chill", 15], [3150, 80, 260, "offices", "slate", "step", 10], [3246, 100, 190, "glass", "pale", "plant", 12], [3360, 90, 230, "ribbon", "slate", "tank", 17] ];
  var LOW = [[760, 90, 118, "offices", "pale", "chill", 5], [838, 66, 146, "ribbon", "slate", "plant", 8], [920, 96, 128, "flats", "pale", "stair", 3], [1010, 70, 164, "offices", "slate", "tank", 6], [1090, 80, 190, "glass", "pale", "step", 9], [1180, 84, 144, "ribbon", "pale", "chill", 3], [1254, 76, 236, "glass", "slate", "mast", 4], [1322, 96, 172, "ribbon", "pale", "step", 6], [1452, 70, 138, "glass", "slate", "plant", 5], [1530, 88, 104, "offices", "pale", "stair", 7], [1640, 66, 128, "ribbon", "slate", "plant", 9], [1716, 90, 100, "flats", "pale", "tank", 8], [1826, 72, 134, "offices", "slate", "step", 10], [1902, 94, 110, "ribbon", "pale", "chill", 12], [2006, 76, 160, "glass", "slate", "plant", 14]];
  function city() {
    var a = "#8db4df", b = "#789fd0";
    K.farRow(580, 1190, 604, 96, 168, [mix(a, "#ffffff", .1), mix(b, "#ffffff", .08)], 14);
    /* the wood of the hills runs out before the first far towers in a falling line of trees, so that the town does not begin with an upright edge under the viaduct */
    K.ridge(150, 860, 606, 116, mix(G.wood, C.steelL, .16), 17, "day", true); K.farRow(1130, 2090, 604, 100, 186, [a, b], 5); K.farRow(2060, 3560, 604, 170, 330, [mix(a, "#ffffff", .16), mix(b, "#ffffff", .12)], 8);
    row(LOW, 604, AIR, .5, .72); row(CITY, 604, BLUE, .46, .86); if (X1 > 700) R(Math.max(XL, 700), 598, X1, 40, BLUE);      /* its left end lies behind the shrine's wood */
  }
  /* [x, the roof it stands on, height, arm, the way it looks, seconds] */
  var CRANES = [[2236, 290, 62, 112, .3, 7], [2476, 260, 72, 100, 2.7, 9], [2816, 268, 58, 104, .5, 8]];
  /* a tower crane on a building site, seen from its side: it turns slowly, so its arm grows shorter and longer. a = the angle, 0 = the whole arm in view */
  function crane(x, y, h, l, a) {
    var c = Math.cos(a), W = "#dfe8f5", D = "#93add6", top = y - h, tip = x + l * c, back = x - l * .34 * c, i, n;
    R(x - 5, top, 4, h, W); R(x + 2, top, 4, h, D); for (i = 0; i < h / 14 - 1; i++) E.line([[x - 3, y - i * 14], [x + 4, y - i * 14 - 14]], D, 3, "butt");
    E.line([[back, top - 6], [x, top - 34], [tip - (tip - x) * .22, top - 7]], D, 3, "butt"); R(x - 3, top - 36, 6, 34, W); R(Math.min(back, tip), top - 9, Math.abs(tip - back), 4, W); R(Math.min(x, tip), top - 3, Math.abs(tip - x), 3, D);
    R(back - 8, top - 8, 16, 14, D, 1); R(x + (c > 0 ? 5 : -15), top - 4, 11, 13, W, 2); n = x + (tip - x) * .72; R(n - 1.5, top, 3, 46, D); R(n - 7, top + 44, 14, 7, D); E.circ(x, top - 37, 3.4, C.ver);
  }

  /* f .42: blocks of flats and trees beyond the railway. Low before Mt Fuji (x 1780 to 2440), higher at both sides of it */
  var FLATS = [
    [-1640, 120, 96, "flats", "pale", "stair", 2], [-1420, 92, 128, "flats", "cream", "cube", 5], [-1230, 130, 92, "ribbon", "slate", "plant", 3], [-980, 88, 118, "flats", "sage", "stair+rail", 6], [-770, 126, 98, "flats", "pale", "tank", 9], [-560, 84, 126, "flats", "cream", "stair", 4], [-466, 110, 84, "offices", "pale", "chill", 8],
    [-250, 118, 88, "flats", "pale", "rail", 7], [-60, 84, 108, "flats", "slate", "stair", 12], [30, 126, 80, "flats", "cream", "chill", 3], [340, 96, 92, "flats", "pale", "stair+rail", 10], [830, 104, 112, "flats", "cream", "chill", 5], [918, 82, 140, "flats", "slate", "cube", 14],
    [1050, 118, 176, "flats", "pale", "stair+rail", 7], [1150, 82, 214, "flats", "slate", "tank", 12], [1216, 104, 150, "offices", "cream", "plant", 6], [1330, 86, 188, "flats", "sage", "stair", 9], [1404, 122, 142, "ribbon", "slate", "chill", 4], [1540, 94, 176, "flats", "cream", "rail+mast", 13], [1622, 108, 132, "flats", "pale", "cube", 2], [1748, 92, 112, "offices", "slate", "stair", 5],
    [1870, 110, 92, "flats", "cream", "rail", 8], [2030, 84, 106, "ribbon", "pale", "plant", 7], [2200, 116, 90, "flats", "sage", "stair", 10], [2352, 88, 118, "flats", "pale", "chill", 3],
    [2470, 112, 172, "flats", "slate", "stair+rail", 6], [2566, 90, 206, "flats", "cream", "tank", 14], [2650, 122, 146, "ribbon", "pale", "chill", 5], [2790, 86, 184, "flats", "sage", "stair+rail", 12], [2866, 104, 134, "offices", "slate", "plant", 9], [2990, 92, 162, "flats", "cream", "cube", 7], [3100, 118, 112, "flats", "pale", "stair", 11], [3260, 90, 134, "flats", "slate", "rail", 4], [3390, 110, 96, "flats", "cream", "stair", 13] ];
  function flats() {
    var y = 612, x, r = E.rng(9), i = 0;
    R(XL, y - 4, X1 - XL, 130, mix(mix(TURF2, PAVE, .5), AIR, .4));
    for (x = -1700; x < 3700; x += 70 + 130 * r()) { i++; var z = 15 + 9 * r(); if (x > 520 && x < 800) continue; tree(x, y - 2, z, [3, 1, 4, 0][i % 4]); if (r() > .5) tree(x + z * 1.5, y, z * .8, 4); }
    /* the shrine's wood: old camphors and cedars round a tiled roof, with its stone gate */
    [[560, 56, 1], [606, 74, 0], [770, 62, 1], [738, 80, 2]].forEach(function (q) { if (on(q[0] - 40, 80)) K.conifer(q[0], y, q[1], q[2]); }); [[590, 30, 5], [640, 38, 4], [700, 40, 3], [756, 30, 4]].forEach(function (q) { tree(q[0], y, q[1], q[2]); }); if (on(600, 140)) K.house(640, y + 4, 72, 44, 0, { air: AIR, t: .16 });
    row(FLATS.map(function (q) { return q[0] < 780 ? q : [q[0], q[1], q[2] + 26].concat(q.slice(3)); }), y, AIR, .26, .7);
    for (x = -1690; x < 3700; x += 66 + 30 * r()) { i++; if (x > 560 && x < 770) { tree(x, y + 30, 20, i % 6); continue; } if (i % 5) home(x, y + 34 + 5 * (i % 2), 62 + 18 * r(), 44 + 8 * r(), i, { air: AIR, t: .26 }); else tree(x + 20, y + 34, 17 + 5 * r(), i % 6); }
  }

  /* f .5: the railway on its viaduct; RAIL = the top of the parapet. No wires or masts, and its edges are quiet: the words of the page stand before it at the left. It passes above the warehouse's roof, and the
     town stands before and behind it: its line is broken by roofs and crowns, and the train is seen between them */
  var RAIL = 482;
  function pier(x) { F("M" + (x - 38) + " " + (RAIL + 24) + "H" + (x + 38) + "V" + (RAIL + 33) + "L" + (x + 13) + " " + (RAIL + 52) + "V760H" + (x - 13) + "V" + (RAIL + 52) + "L" + (x - 38) + " " + (RAIL + 33) + "Z", mix(C.concS, AIR, .4)); F("M" + (x + 5) + " " + (RAIL + 33) + "H" + (x + 38) + "L" + (x + 13) + " " + (RAIL + 52) + "V760H" + (x + 5) + "Z", mix(C.concD, AIR, .4)); }
  function viaduct() {
    var x, a = mix(C.conc, AIR, .46), s = mix(C.concS, AIR, .4), x0 = Math.floor(XL / 236) * 236;
    for (x = x0; x < X1 + 236; x += 236) pier(x);
    R(XL, RAIL, X1 - XL, 27, a); R(XL, RAIL, X1 - XL, 4, mix(C.white, AIR, .34)); R(XL, RAIL + 18, X1 - XL, 9, s); for (x = x0; x < X1 + 236; x += 118) R(x - 1.5, RAIL + 4, 3, 14, s);
  }
  /* f .62, behind the quarter: the town directly behind the warehouse. Its feet are never seen there, so only what looks over the roof (y under about 600 in the opening, 560 at the bays) counts. High at the left
     beside the office, low before Mt Fuji (x 1430 to 2540: nothing above y 485), high again at the right. TREES: [x, foot, size, green]; HOMES: [x, w, foot, h, which]; a tall row right of 2560 comes back every 1500 */
  var NEAR0 = 900, NEAR = [[930, 96, 176, "flats", "cream", "tank", 5], [1066, 104, 232, "flats", "clay", "stair+rail", 7], [1186, 78, 268, "ribbon", "pale", "plant", 3], [1276, 112, 196, "flats", "sage", "rail", 9],
    [1572, 92, 196, "shop", "cream", "chill", 4], [2010, 116, 204, "offices", "pale", "stair", 6], [2410, 90, 188, "flats", "clay", "cube", 12] ];
  var NEARR = [[2566, 104, 262, "flats", "cream", "stair+rail", 14], [2684, 84, 200, "ribbon", "slate", "plant", 5], [2960, 120, 244, "flats", "sage", "tank", 10], [3096, 86, 292, "flats", "pale", "stair", 2], [3390, 112, 214, "offices", "cream", "chill", 8], [3830, 90, 236, "flats", "clay", "rail", 11]];
  var NTREES = [[1024, 700, 62, 0], [1430, 640, 60, 3], [1500, 640, 42, 1], [1712, 650, 76, 0], [1800, 650, 50, 4], [2318, 640, 56, 1], [2372, 640, 38, 3], [2520, 645, 52, 0]], NTREESR = [[2820, 650, 74, 4], [2896, 650, 48, 0], [2800, 664, 42, 3], [3240, 650, 62, 3], [3300, 650, 44, 1], [3560, 650, 70, 0], [3960, 650, 60, 4]];
  var NHOMES = [[1846, 90, 598, 100, 6], [1944, 80, 602, 92, 9], [2130, 84, 600, 98, 4], [2462, 82, 598, 94, 13]], NHOMESR = [[3186, 90, 602, 108, 10], [3506, 86, 600, 98, 2], [3636, 96, 598, 104, 8], [3740, 82, 602, 94, 16]];
  function near() {
    var A = "#86a6d0", T = .1, up = V.W > 2700 ? 14 : 0; if (X1 > 1240) R(Math.max(XL, 1240), 612, X1, 50, mix(TURF2, A, .3)); function each(l, r, fn) { l.forEach(function (q) { fn(q, 0); }); r.forEach(function (q) { fn(q, 0); fn(q, 1500); }); }
    each(NEAR, NEARR, function (q, d) { bld([q[0] + d].concat(q.slice(1)), 700, A, T, .92); });
    [[2236, 640, 166, 0], [2272, 640, 132, 2]].forEach(function (q) { if (on(q[0] - 40, 80)) K.conifer(q[0], q[1], q[2], q[3]); });
    each(NTREES, NTREESR, function (q, d) { tree(q[0] + d, q[1], q[2], q[3]); });
    each(NHOMES, NHOMESR, function (q, d) { R(q[0] + d, q[2] - up - 6, q[1], 22 + up, mix(C.concS, A, T)); home(q[0] + d, q[2] - up, q[1], q[3], q[4], { air: A, t: T }); });
    hedge(2436, 2566, 634, 74, 9, 1); /* the garden hedge of the house at 2462: from about 17 s it is seen right of the hall's roof, down to its foot */
  }
  /* a commuter train, each car 104 long and shown TS times as large: one clear colour from end to end, one dark band of windows, a pale roof line, a slanted nose at both ends. Its foot is behind the parapet.
     k = which: 0 the long one, 1 another, shorter, of another colour */
  var TS = 1.22, SETS = [[7, "#23958f", "#1a7a80", "#f3f4ee"], [4, "#edb84e", "#d3963c", "#fbf3dc"]];
  function long(k) { return SETS[k][0] * 104 * TS; }
  function trainArt(k) { var q = SETS[k], n = q[0]; return E.art("s1.train" + k, [-n * 104 - 4, -40, n * 104 + 8, 46], M.B() * TS, function () {
    var i, j, x, W = "#1d2f5c", G = "#3f5f97";
    for (i = 0; i < n; i++) { x = -n * 104 + i * 104; var a = x + 1.5, b = x + 102.5, n0 = i === 0 ? 7 : 0, n1 = i === n - 1 ? 7 : 0, d = "M" + (a + n0) + " -31H" + (b - n1) + (n1 ? "Q" + (b - 1) + " -29 " + b + " -12" : "V-12") + "V2H" + a + "V-12" + (n0 ? "Q" + (a + 1) + " -29 " + (a + n0) + " -31" : "") + "Z";
      if (i % 2) R(x + 28, -35.5, 46, 5, q[2], 1); R(x - 2, -27, 5, 26, q[2]); F(d, q[1]); E.clip(d, function () { R(a, -31, 104, 3.2, q[3]); R(a + (n0 ? 0 : 5), -23, 104 - (n1 ? 0 : 5) - (n0 ? 0 : 5), 9, W); for (j = 0; j < 4; j++) R(a + 9 + j * 23.6, -23, 13, 3, G); R(a, -5, 104, 8, q[2]);
        if (n1) R(b - 3.5, -9.5, 4, 4, C.warm); if (n0) R(a, -9.5, 4, 4, C.warm); });
    }
  }); }
  /* the long one comes in over the right edge of the picture of that moment and leaves at the left (01); later the other one crosses to the right (02). [enters at, pace] */
  function runs() { var t0 = V.tall ? 5.6 : 3.3, out = t0 + (at(t0, .5, V.W) + 20 + long(0) - at(13, .5, 0)) / 380; return [[t0, -380], [Math.max(12.5, out + 1.5), 350]]; }
  function train(t) {
    runs().forEach(function (q, i) { var s = t - q[0], l = long(i); if (s < 0) return; var x = q[1] < 0 ? at(q[0], .5, V.W) + 20 + l + q[1] * s : at(q[0], .5, 0) - 20 + q[1] * s; if (!E.seen(x - l, l)) return; E.put(trainArt(i), x, RAIL + 5, TS); E.tag("s1.train" + i, x - l, RAIL - 32, l, 30, "move", "rail"); });
  }

  /* f .62: the quarter on this side of the railway: the school, the bathhouse, houses; nothing here is so tall that it stands before the railway */
  function quarter() {
    var y = 700, r = E.rng(21), x, i = 0, w, A = "#86a6d0", l = [];
    R(XL, y - 6, X1 - XL, 120, mix(mix(TURF2, PAVE, .55), A, .2));
    for (x = -1700; x < 3800; x += 60 + 120 * r()) tree(x, y - 4, 20 + 12 * r(), (i++ * 5) % 9);
    row([[-1330, 118, 150, "flats", "slate", "cube", 5], [-700, 104, 138, "flats", "cream", "tank", 8]], y, A, .12);
    /* two rows of houses, the front one half a step lower, their gardens closed by hedges and pale walls */
    function lane(y0, seed, k0, keep) {
      var r = E.rng(seed), x = -1690, i = k0, l = [], w; while (x < 3800) { w = 66 + 34 * r(); i++; if (keep(x, w)) l.push([x, w, 60 + 14 * r(), i * 3 % 23]); x += w * (1.02 + .1 * r()) + (r() < .22 ? 34 : 0); }
      l.sort(function (a, b) { return b[2] - a[2]; }).forEach(function (q) { home(q[0], y0, q[1], q[2], q[3], { air: A, t: .12 }); });
      for (x = -1700, i = k0; x < 3800; x += 40 + 74 * r()) { i++; if (!keep(x, 40)) continue; if (i % 3) hedge(x, x + 30 + 26 * r(), y0 + 3, 11, i, i % 3); else if (on(x, 60)) { R(x, y0 - 6, 46, 9, mix(C.conc, A, .2)); R(x, y0 - 6, 46, 3, mix(C.white, A, .1)); } if (i % 5 === 0) tree(x + 20, y0 + 3, 14 + 7 * r(), (i * 4) % 9); }
    }
    lane(y - 16, 14, 3, function (x, w) { return x + w < -40 || x > 350; });
    if (on(-60, 460)) school(-20, y);
    if (on(990, 130)) K.house(984, y + 2, 120, 74, 0, { air: A, t: .06 });
    R(XL, y + 8, X1 - XL, 9, mix(C.road, A, .45)); R(XL, y + 17, X1 - XL, 3, mix(C.conc, A, .3));
    lane(y + 40, 41, 8, function (x, w) { return x + w < 250 || x > 352 && x + w < 770 || x > 1180; });
  }
  /* a town school of three floors: long rows of windows, the middle part a little higher with its clock, a net and a hedge before the yard */
  function school(x, y) {
    var w = 356, h = 98, c = ["#eadfc8", "#b3a49b"], g = mix(C.glass, C.glassS, .3), j, i, m = x + 190; function face(x0, W, top, s) { R(x0, top, W, y - top, s ? mix(c[0], c[1], .7) : c[0]); }
    face(x, w, y - h, 0); face(x + w - 26, 26, y - h, 1); R(x - 3, y - h - 5, w + 6, 7, C.white, 1);
    for (j = 0; j < 3; j++) { var Y = y - h + 9 + j * 30; for (i = 0; i < 11; i++) { var X = x + 8 + i * 31.4; if (X > m - 32 && X < m + 32) continue; R(X, Y, 25, 16, C.white); R(X + 2, Y + 2, 21, 12, g); R(X + 2, Y + 2, 21, 4, mix(g, "#ffffff", .45)); R(X + 11, Y, 3, 16, C.white); } R(x, Y + 19, w, 3.500, mix(c[0], c[1], .4)); }
    R(m - 26, y - h - 34, 52, h + 34, mix(c[0], C.white, .4)); R(m + 14, y - h - 34, 12, h + 34, mix(c[0], c[1], .5)); R(m - 29, y - h - 39, 58, 7, C.steel, 1);
    E.circ(m - 5, y - h - 14, 13.5, C.steel); E.circ(m - 5, y - h - 14, 10.5, C.white); E.line([[m - 5, y - h - 14], [m - 5, y - h - 21]], C.navy, 3); E.line([[m - 5, y - h - 14], [m - 11, y - h - 17]], C.navy, 3);
    for (j = 0; j < 2; j++) { R(m - 17, y - h + 10 + j * 30, 26, 17, g); R(m - 17, y - h + 10 + j * 30, 26, 5, mix(g, "#ffffff", .45)); } R(m - 18, y - 30, 30, 30, C.steel); R(m - 15, y - 26, 11, 26, C.warm); R(m - 2, y - 26, 11, 26, mix(C.warm, C.box, .3)); R(m - 24, y - 36, 44, 5, C.white);
  }

  /* f .76: the street along the river. Houses on y 748, the road 754 to 772 with its few cars, the stone bank down to the water at 794. A brook comes in under a small bridge (x 470 to 610) */
  var BROOK = [470, 610], RIVER = [-1800, 1190];
  function street() {
    var y = 748, r = E.rng(33), x, w, i = 2, l = [], b0 = BROOK[0], b1 = BROOK[1];
    R(XL, y - 10, X1 - XL, 18, PAVE); R(XL, 756, X1 - XL, 18, mix(C.road, C.concD, .25)); R(XL, 772, X1 - XL, 6, C.conc);
    for (x = -1700; x < 3900; x += 80 + 150 * r()) tree(x, y - 4, 24 + 12 * r(), (i++ * 5) % 9);
    x = -1700; while (x < 3900) { w = 88 + 36 * r(); i++; if (!(x + w > 770 && x < 1190) && !(x + w > 440 && x < 640)) l.push([x, w, 84 + 16 * r(), i * 5 % 23]); x += w * (1.02 + .14 * r()) + (r() < .24 ? 58 : 0); }
    l.sort(function (a, b) { return b[2] - a[2]; }).forEach(function (q) { home(q[0], y, q[1], q[2], q[3]); });
    /* a short shopping row before the office */
    [[782, 74, 104, "shop", "pale", "stair", 4], [866, 88, 84, "shop", "clay", "step", 7], [964, 62, 116, "shop", "slate", "chill", 2], [1036, 92, 88, "shop", "cream", "rail", 9]].forEach(function (q) { bld(q, y, AIR, .02); });
    r = E.rng(8); for (x = -1690; x < 3900; x += 120 + 160 * r()) if (!(x > 720 && x < 1200) && !(x > 430 && x < 640)) hedge(x, x + 46 + 40 * r(), y + 3, 17, i++, i % 3);
    /* the stone bank, the water and what lies in it */
    if (on(RIVER[0], RIVER[1] - RIVER[0])) {
      R(RIVER[0], 777, RIVER[1] - RIVER[0], 20, "#8f9dbd"); for (x = RIVER[0]; x < RIVER[1]; x += 26) { R(x, 778, 3, 9, "#7484ad"); R(x + 13, 787, 3, 9, "#7484ad"); if ((x / 26 | 0) % 3 === 0) R(x + 3, 778, 23, 8, "#a9b4cc"); } R(RIVER[0], 786, RIVER[1] - RIVER[0], 3, "#7484ad"); R(RIVER[0], 774, RIVER[1] - RIVER[0], 5, C.conc);
      R(RIVER[0], 796, RIVER[1] - RIVER[0], 70, WATER); R(RIVER[0], 796, RIVER[1] - RIVER[0], 9, mix(WATER, C.steel, .5)); R(RIVER[0], 822, RIVER[1] - RIVER[0], 44, mix(WATER, "#ffffff", .16));
      [-1300, -1000, -760, -480, -200, 40, 300, 760, 900].forEach(function (x, i) { E.circ(x, 811, 62 + i % 3 * 14, mix(WATER, PINK[2], .34), 4.500); E.circ(x + 30, 820, 40, mix(WATER, PINK[2], .26), 3); });
      /* the brook's mouth and its bridge */
      R(b0, 772, b1 - b0, 32, C.under); R(b0, 792, b1 - b0, 12, mix(WATER, C.steel, .62)); F("M" + (b0 - 26) + " 800V768H" + (b1 + 26) + "V800H" + (b1 - 4) + "C" + (b1 - 14) + " 774 " + (b0 + 14) + " 774 " + (b0 + 4) + " 800Z", C.concS); F("M" + (b0 + 4) + " 800C" + (b0 + 14) + " 774 " + (b1 - 14) + " 774 " + (b1 - 4) + " 800H" + (b1 + 3) + "C" + (b1 - 8) + " 769 " + (b0 + 8) + " 769 " + (b0 - 3) + " 800Z", C.conc);
    } else R(XL, 778, X1 - XL, 90, TURF);
    if (on(RIVER[1], 9999)) R(Math.max(XL, RIVER[1]), 778, X1, 90, TURF);
  }
  /* the river's railing, drawn over the cars' wheels */
  function railing(a, b) { R(a, 762, b - a, 3.500, C.white); R(a, 769, b - a, 3, mix(C.white, C.concS, .5)); }
  /* the street is one-way: the cars all go to the left at one pace, against the way of the trucks, so no two ever meet or cover each other. [x at t 0, which car] */
  var CARS = [[-1530, 6], [-905, 1], [-120, 4], [330, 2], [1010, 7], [1390, 3], [2060, 0], [2790, 5], [3170, 1], [3960, 6], [4420, 2], [5080, 4], [5790, 7]];
  function cars(t) {
    CARS.forEach(function (q, i) { var x = q[0] - 112 * t; if (!E.seen(x - 4, 64)) return; if (x < end(.76)) E.at(x + 56, 767, 1, 0, function () { K.car(0, 0, .4, q[1], -x, .4); }, true); E.tag("s1.car" + i, x, 734, 56, 21, "move", "lane"); });
  }

  /* windows of the school where somebody puts the light on. [x, y, w, h, when] in the quarter's units */
  var LIT = [[21.4, 0, 1.6], [147, 1, 6.1], [-10, 2, 3.4]].map(function (q) { return [q[0], 613 + q[1] * 30, 21, 12, q[2]]; });
  function lights(t) { LIT.forEach(function (q) { var a = E.clamp((t - q[4]) / .12, 0, 1); if (a && E.seen(q[0], q[2])) R(q[0], q[1], q[2], q[3], E.rgba(mix(C.warm, C.fork, .12), a)); }); }

  /* f .88: the near bank: turf, a low rail, cherry trees at the river; at the right, beside the hill, a wood */
  function bank() {
    var y = 836, x, r = E.rng(12), i = 0;
    R(XL, y - 2, X1 - XL, 60, TURF2); F(strip(function (x) { return y - 6 - 3 * Math.sin(x / 90) - 2 * Math.sin(x / 37); }, y + 40, XL, X1), TURF2); F(strip(function (x) { return y - 6 - 3 * Math.sin(x / 90) - 2 * Math.sin(x / 37); }, function (x) { return y - 1 - 2 * Math.sin(x / 90); }, XL, X1), mix(TURF, G.light, .3));
    [[-1440, 42], [-1350, 52], [-1180, 46], [-1070, 38], [-890, 52], [-780, 42], [-560, 48], [-470, 38], [-330, 50], [-140, 42], [-36, 54], [70, 40], [262, 50], [360, 40], [716, 40], [800, 54], [912, 42]].forEach(function (q, j) { cherry(q[0], y, q[1], j); });
    [[1010, 44, 0], [1080, 56, 3], [1156, 40, 4], [1240, 50, 1]].forEach(function (q) { tree(q[0], y, q[1], q[2]); });
    pole(-292, y, 214); pole(1296, y, 220); pole(2900, y, 214);
    for (x = -1650; x < 1300; x += 150 + 210 * r()) hedge(x, x + 40 + 60 * r(), y + 4, 20, i++, i % 3);
    for (x = 2560; x < 4000; x += 34 + 44 * r()) { i++; if (i % 4 === 1 && on(x - 40, 80)) K.conifer(x, y, 120 + 60 * r(), i % 3); else tree(x, y, 36 + 24 * r(), (i * 4) % 9); }
    hedge(2500, 4000, y + 6, 34, 5, 0);
  }

  /* ================================================== the ground this side of the road ================================================== */
  /* The same planting as beside the expressway in s3.js: a fresh green bank, low clipped hedges and azaleas in flower, pink and white. */
  var BANK = "#2b8a54", BANKL = mix(BANK, G.light, .34), LEAF = { grass: ["#7dbb86", "#4a9f6c", "#1d7355"] };
  var FLOWER = [["#cf8fb0", "#eab2ca"], ["#e3a9c3", "#fdeaf0"], ["#cfd4e4", "#fffdf6"]];
  /* an azalea clipped low, r as K.bush, in flower. k = 0 pink, 1 pale pink, 2 white; its flowers sit in the light of the crown, thinner to its foot */
  function azalea(x, y, r, i, k, seed) {
    K.bush(x, y, r, i); var z = E.rng(seed * 31 + 7), n = Math.round(9 + r * .42), j, a, d, l = [], s = r > 34 ? 1 : .8;
    for (j = 0; j < n; j++) { a = -2.95 + 2.6 * z(); d = r * (.4 + .54 * z()); l.push([x + Math.cos(a) * d * 1.2, y - r * .32 + Math.sin(a) * d * .8]); }
    l.forEach(function (q) { E.circ(q[0], q[1], 4.4 * s, FLOWER[k][0]); E.circ(q[0] - .9, q[1] - 1.1, 2.9 * s, FLOWER[k][1]); });
  }
  /* f 1, called by s2.js: the kerb, the footpath with its slabs, then the bank with two soft folds, a hedge in unequal lengths and azaleas (one of its openings before the zebra crossing at the office, x 1322).
     Two pieces, each VERGE long, laid in turn from the picture's left edge to the hill: 0 with the azaleas and the narcissi, 1 quieter, with a bench on the footpath, a young tree and a stone, and a long stretch of hedge alone */
  var VERGE = 1500, VX = 1322, VLOW = 1062;
  function fold(y, a, p, b, q) { var k = 2 * PI / VERGE; return function (x) { return y + a * Math.sin(x * k + p) + b * Math.sin(x * k * 3 + q); }; }
  function verge(n) {
    var x, path = mix(C.concS, C.conc, .38), joint = mix(C.concS, C.concD, .1), a = -2, w = VERGE + 4;
    R(a, 874, w, 13, C.concS); R(a, 874, w, 4, C.conc); R(a, 884, w, 4, C.concD);
    R(a, 888, w, 36, path);
    for (x = 0; x <= VERGE; x += 75) { R(x - 1.5, 874, 3, 11, mix(C.concS, C.concD, .5)); R(x + 36, 888, 3, 36, joint); }
    R(a, 922, w, VLOW - 922, mix(BANK, G.rice, .16)); R(a, 922, w, 9, C.concS); R(a, 922, w, 3.5, C.conc); R(a, 931, w, 6, mix(BANK, C.treeDS, .5));
    [[fold(984, 7, 1.2, 4, .6), mix(BANK, G.rice, .05)], [fold(1030, 9, 3.9, 5, 2.4), BANK]].forEach(function (q) { var up = function (x) { return q[0](x) + 5; }; F(strip(q[0], VLOW, a, a + w), q[1]); F(strip(q[0], up, a, a + w), BANKL); });
    if (n) {
      [[26, 214, 34, 0], [604, 1118, 38, 1], [1236, 1440, 34, 0]].forEach(function (q, i) { K.hedge(q[0], q[1], 966, q[2], i + 31, q[3]); });
      azalea(196, 970, 30, 0, 1, 13); K.tree(424, 968, 23, 3); K.bush(470, 969, 13, 0); stone(520, 970); azalea(1130, 971, 34, 2, 2, 15); azalea(1420, 970, 26, 0, 0, 16); bench(292, 921);
      bollard(742, 958); bollard(1482, 958); daisies([[556, 12], [563, 5], [571, 16]]); return;
    }
    [[28, 476, 38, 1], [566, 704, 33, 0], [806, 1214, 39, 1], [1300, 1452, 34, 0]].forEach(function (q, i) { K.hedge(q[0], q[1], 966, q[2], i + 21, q[3]); });
    [[212, 29, 2, 0], [424, 33, 0, 0], [494, 24, 2, 1], [690, 27, 2, 2], [1150, 35, 0, 1], [1226, 26, 2, 0]].forEach(function (q, i) { azalea(q[0], 970, q[1], q[2], q[3], i + 3); });
    bollard(752, 958); bollard(1482, 958);
    daisies([[534, 12], [541, 4], [549, 17], [556, 9], [772, 15], [779, 7], [788, 18], [1266, 13], [1273, 4], [1281, 16], [1290, 8]]);
  }
  function daisies(l) {
    l.forEach(function (q, i) { var y = 918 + q[1], c = LEAF.grass[i % 2 + 1], k = i % 3 - 1; E.line("M" + (q[0] - 2 * k) + " 967Q" + (q[0] - 2 * k) + " " + (y + 24) + " " + q[0] + " " + y, c, 3); F("M" + (q[0] - 2 * k - 2) + " 968Q" + (q[0] + k * 3 - 3) + " 954 " + (q[0] + (k || 1) * 11) + " " + (944 + i % 4 * 2) + "Q" + (q[0] + k * 5 + 3) + " 958 " + (q[0] - 2 * k + 3) + " 968Z", c); });
    l.forEach(function (q) { var y = 918 + q[1]; E.circ(q[0], y, 3.6, C.white, 3); E.circ(q[0], y, 1.6, C.fork, 1.4); });
  }
  /* a bench of the footpath seen from behind, as one sees it from this side: two boards of wood on steel legs, looking out over the road */
  function bench(x, y) { R(x - 4, y - 1, 104, 4, E.rgba(C.ink, .2), 2); [10, 80].forEach(function (d) { R(x + d, y - 40, 6, 40, C.steel); R(x + d + 3.5, y - 40, 2.5, 40, C.navy); }); R(x, y - 18, 96, 6, C.boxS, 1.5); [-42, -31].forEach(function (d) { R(x, y + d, 96, 8, C.box, 1.5); R(x, y + d, 96, 2.6, C.boxL, 1.2); R(x + 84, y + d, 12, 8, C.boxS, [0, 1.5, 1.5, 0]); }); }
  /* a garden stone, sunk in the turf */
  function stone(x, y) { F("M" + (x - 26) + " " + y + "Q" + (x - 27) + " " + (y - 14) + " " + (x - 13) + " " + (y - 19) + "Q" + (x + 2) + " " + (y - 24) + " " + (x + 14) + " " + (y - 14) + "Q" + (x + 25) + " " + (y - 8) + " " + (x + 25) + " " + y + "Z", "#b4bfd3"); F("M" + (x + 2) + " " + (y - 20.5) + "Q" + (x + 9) + " " + (y - 19) + " " + (x + 14) + " " + (y - 14) + "Q" + (x + 25) + " " + (y - 8) + " " + (x + 25) + " " + y + "H" + (x + 4) + "Q" + (x + 11) + " " + (y - 11) + " " + (x + 2) + " " + (y - 20.5) + "Z", "#8795b8"); }
  /* a low lamp of a footpath: a dark post with a pale head */
  function bollard(x, y) { R(x - 5, y, 22, 4, mix(BANK, C.treeDS, .5), 2); R(x - 5, y - 34, 10, 34, C.steel); R(x + 1.500, y - 34, 3.500, 34, C.navy); R(x - 6, y - 41, 12, 8, C.white); R(x + 2, y - 41, 4, 8, C.whiteS); R(x - 7, y - 45, 14, 5, C.navy, 1.500); }
  function vergeArt(n) { return E.art("s1.verge" + n, [-2, 872, VERGE + 4, VLOW - 872], M.B() * M.z2(), function () { verge(n); }); }
  S.verge = function () { for (var e = Math.min(E.lay.r, 3560), x = VX + Math.floor((E.lay.l - VX) / VERGE) * VERGE; x < e; x += VERGE) if (E.seen(x - 2, VERGE + 4)) E.put(vergeArt(E.mod(Math.round((x - VX) / VERGE), 2)), x, 0); if (e > E.lay.l) R(E.lay.l - 2, VLOW - 2, e - E.lay.l + 2, E.lay.b - VLOW + 4, BANK); if (E.seen(3240, 210)) E.put(footArt(), 0, 0); };
  /* the last planting before the hill: a hedge that runs in behind the grass edge of the cut (tunnel.js, x about 3400 at this height) with two azaleas */
  function footArt() { return E.art("s1.foot", [3230, 966, 230, 84], M.B() * M.z2(), function () { K.hedge(3262, 3450, 1036, 46, 27, 1); azalea(3296, 1040, 35, 0, 0, 61); azalea(3364, 1041, 27, 2, 1, 62); }); }

  /* f 1.25, drawn after s2.js: beds of azaleas before dark hedges, as near the lens in s3.js, each standing on the bank; none two alike beside each other. The first row stands at the lower edge of the picture
     in 02; the second is seen in the wide opening and on phones. Between them stand tall leaves (a stand of grass) that stir a little.
     BED: [length, hedges [x0, x1, h, green], azaleas [x, r, green, flower]]. PLOT: [x, which bed, its foot, scale]. Nothing right of 3690: the hill's foot is never left of that in this layer while both are seen */
  var BED = [
    [580, [[0, 330, 62, 1], [290, 570, 52, 0]], [[104, 46, 0, 0], [270, 55, 2, 1], [350, 38, 0, 0], [492, 44, 2, 2]]],
    [400, [[0, 392, 50, 1]], [[70, 38, 2, 2], [150, 50, 0, 0], [330, 40, 0, 1]]],
    [780, [[0, 420, 54, 1], [380, 770, 64, 1]], [[84, 42, 0, 1], [330, 52, 2, 0], [420, 40, 0, 0], [640, 56, 0, 1], [716, 38, 2, 2]]],
    [400, [[0, 236, 48, 0], [200, 394, 56, 1]], [[66, 44, 0, 1], [262, 52, 2, 0], [342, 38, 0, 2]]],
    [690, [[0, 236, 46, 0], [352, 690, 60, 1]], [[196, 42, 2, 2], [414, 54, 0, 0]], 296],      /* the last number: a stone between the two hedges */
    [540, [[0, 330, 56, 1], [296, 540, 48, 0]], [[468, 48, 2, 1]]] ];
  var PLOT = [[-1590, 0, 1056, 1.15], [-560, 2, 1056, 1.15], [770, 4, 1056, 1.15], [1960, 0, 1056, 1.15], [3040, 5, 1056, 1.12],
    [-1060, 1, 1172, 1.45], [290, 5, 1172, 1.45], [1420, 3, 1172, 1.45], [2520, 1, 1172, 1.45], [3214, 3, 1172, 1.28]];
  var STANDS = [[-730, 1, .95, 1064], [610, 0, .85, 1060], [1760, 1, 1, 1064], [2800, 0, .92, 1062]];
  function bedArt(i) { return E.art("s1.bed" + i, [-34, -84, BED[i][0] + 68, 96], M.B() * (1 + (M.z2() - 1) * 1.25), function (c) {
    var q = BED[i]; q[1].forEach(function (h, j) { K.hedge(h[0], h[1], 0, h[2], i * 5 + j + 3, h[3]); });
    c.globalCompositeOperation = "source-atop"; R(-40, -100, q[0] + 90, 120, E.rgba("#0e4a55", .26)); c.globalCompositeOperation = "source-over";
    if (q[3]) stone(q[3], 6); q[2].forEach(function (b, j) { azalea(b[0], 5, b[1], b[2], b[3], i * 7 + j + 40); });
  }); }
  function standArt(i) { return E.art("s1.stand" + i, [-92, -104, 184, 112], M.B() * (1 + (M.z2() - 1) * 1.25), function () {
    var z = E.rng(i * 71 + 5), n = 17, j, k; for (k = 2; k >= 0; k--) for (j = 0; j < n; j++) if (j % 3 === k) { var u = (j + .5) / n * 2 - 1 + .06 * (z() - .5), b = u * 30, l = u * (58 + 18 * z()), h = (92 - 38 * u * u) * (.82 + .18 * z()) * (k ? 1 : .8), w = 4.2; F(new Path2D("M" + (b - w) + " " + (9 - u * u * 7) + "C" + (b - w + l * .1) + " " + -h * .5 + " " + (b + l * .35 - w * .6) + " " + -h * .86 + " " + (b + l) + " " + -h + "C" + (b + l * .5 + w) + " " + -h * .74 + " " + (b + w + l * .16) + " " + -h * .42 + " " + (b + w) + " " + (9 - u * u * 7) + "Z"), LEAF.grass[k]); }
  }); }

  /* the air before a layer: one pale wash over everything painted in it, so that its darkest tones stay lighter than the trucks' navy and the layers part from each other */
  var WASH = "#bcd3ec", HAZE = { flats: .1, quarter: .15, street: .12, bank: .08, near: .1 };
  function wash(a) { var g = E.ctx; if (!a) return; g.save(); g.globalCompositeOperation = "source-atop"; R(XL - 10, 0, X1 - XL + 20, 1000, E.rgba(WASH, a)); g.restore(); }
  /* f 1: the wood at the hill's foot fills the opening between the hall's end wall and the hill, from the ground to above the roof, so nothing of the town behind the hall is ever seen beside or under it */
  var WALLS = [1200, 3290]; /* the warehouse's outer walls, as K.sanpou.front draws them (X0, XE) */
  function groveBox() { var a = WALLS[1] - 14; return [a, 3730 - a]; }
  function groveArt() { var o = groveBox(), x0 = o[0], w = o[1]; return E.art("s1.grove" + x0, [x0, 516, w, 336], M.B() * Math.max(M.z2(), M.z3()), function () {
    var a = "#3f948b"; R(x0, 616, w, 234, a); [[24, 750, 82, 0], [152, 752, 76, 3], [262, 742, 90, 1], [392, 750, 86, 4]].forEach(function (q) { if (q[0] < w + 60) K.tree(x0 + q[0], q[1], q[2], q[3]); }); E.ctx.globalCompositeOperation = "source-atop"; R(x0 - 4, 500, w + 8, 360, E.rgba(a, .52)); E.ctx.globalCompositeOperation = "source-over";
    R(x0, 838, w, 18, TURF2); [[36, 196, 0], [96, 160, 2], [214, 214, 0], [276, 176, 2], [330, 226, 0], [410, 200, 0]].forEach(function (q) { if (q[0] < w) K.conifer(x0 + q[0], 846, q[1], q[2]); });
    [[14, 46, 4], [150, 56, 0], [250, 48, 4], [366, 54, 0], [430, 46, 4]].forEach(function (q) { if (q[0] < w) K.tree(x0 + q[0], 848, q[1], q[2]); });
  }); }
  /* a plain ground behind the warehouse: between two parts of its front lies a hair of half-covered points, and since nothing of the town is painted there the picture before shone through */
  function grove(t) { M.near3(t, function () { var o = groveBox(), a = Math.max(WALLS[0] + 6, E.lay.l), b = Math.min(WALLS[1] - 6, E.lay.r); if (b > a) R(a, 584, b - a, 268, C.concS); if (E.seen(o[0], o[1])) E.put(groveArt(), 0, 0); }); }

  /* name: [f, y0, y1, draw, y1 of the part that only ever stands behind the hall (0: nothing of it shows there, so nothing is painted), the ends of what is painted, scale] */
  var L = { hills: [.26, 366, 640, hills, 600, -1e9, 1e9, .8], city: [.32, 196, 640, city, 618, 130, 3600], flats: [.42, 356, 716, flats, 620], viaduct: [.5, 476, 704, viaduct, 616], near: [.62, 396, 712, near, 640, NEAR0, 1e9], quarter: [.62, 500, 766, quarter, 0], street: [.76, 624, 866, street, 0], bank: [.88, 600, 852, bank, 0] };

  /* ---------- which pieces this screen can ever show ---------- */
  var spans = {}, ends = {}, spanW = 0;
  /* the world x at view place sx, in a layer of factor f */
  function at(t, f, sx) { var B = M.B(), h = V.tall ? 1360 : 1080; return h + (M.cam(t) - h) * f + (sx - V.W / 2) / (B * (1 + (M.zoom(t) - 1) * f)); }
  function fresh() { if (spanW !== V.W) { spans = {}; ends = {}; spanW = V.W; } }
  function span(f) {
    fresh(); if (spans[f]) return spans[f];
    var a = 1e9, b = -1e9, t, e; for (t = 0; t < 25; t += .1) { e = Math.min(V.W, V.W / 2 + (M.HILL.mid - M.cam(t)) * M.B() * M.zoom(t)); if (e < 0) break; a = Math.min(a, at(t, f, 0)); b = Math.max(b, at(t, f, e)); }
    return spans[f] = [Math.floor(a / 40) * 40 - 20, Math.ceil(b / 40) * 40 + 20];
  }
  /* right of this x the layer of factor f is only ever seen above the hall's roof: the office's left wall is never further right in it */
  function end(f) { fresh(); if (ends[f]) return ends[f]; var x = -1e9, t, s; for (t = 0; t < 25; t += .1) { s = V.W / 2 + (WALLS[0] + 6 - M.cam(t)) * M.B() * M.zoom(t); if (s < -20) break; x = Math.max(x, at(t, f, s)); } return ends[f] = Math.ceil(x / 20) * 20 + 40; }
  /* how large a layer is baked: a little larger than drawn, for the zoom; the far ones, soft and slow, a little smaller */
  function size(q) { return M.B() * (1 + (M.z2() - 1) * q[0] * .6) * (q[7] || 1); }
  /* the pieces of layer n, none wider than a phone's graphics card takes: [[first x, width, its lower edge], ..] */
  function plan(n) {
    var q = L[n], s = span(q[0]), a = Math.max(s[0], q[5] || -1e9), b = Math.min(s[1], q[6] || 1e9), e = Math.min(b, Math.max(a, end(q[0]))), k = V.bk || V.k, most = 4080 / (k * (k > 1 ? 1.12 : 1.4) * size(q)), l = [];
    [[a, e, q[2]], [e, b, q[4]]].forEach(function (p) { var w = p[1] - p[0], m = Math.max(1, Math.ceil((w + 8) / most)), i; if (w > 1 && p[2]) for (i = 0; i < m; i++) l.push([p[0] + i * w / m, w / m, p[2]]); }); return l;
  }
  function piece(n, p) { var q = L[n], x = p[0]; return E.art("s1." + n + "." + Math.round(x) + "." + Math.round(p[1]), [x - 4, q[1], p[1] + 8, p[2] - q[1]], size(q), function () { XL = x - 12; X1 = x + p[1] + 12; try { q[3](); wash(HAZE[n]); } finally { XL = -1700; X1 = 5600; } }); }
  function paint(n) { plan(n).forEach(function (p) { if (E.seen(p[0], p[1])) E.put(piece(n, p), 0, 0); }); }

  var FUJI = [1700, 492, 900, 306];
  function fuji() { return E.art("s1.fuji", [-456, -320, 912, 322], M.B(), function () { K.fuji(0, 0, FUJI[2], FUJI[3]); }); }
  /* clouds: [x at t 0, base, width, outline, on which pictures: 0 wide, 1 an upright tablet, 2 a phone, only from this width on] */
  var CLOUD = [[1318, 150, 200, 0, "0", 2000], [1900, 108, 380, 3, "0"], [70, 168, 430, 1, "0", 2450], [2620, 88, 270, 2, "0", 2700], [-640, 260, 330, 0, "0", 2900], [-1240, 150, 260, 3, "0", 4200],
    [990, 152, 270, 1, "2"], [1610, -78, 190, 2, "2"], [1350, 262, 170, 3, "2"], [1870, 44, 350, 0, "2"], [800, 284, 220, 1, "1"], [2010, -150, 260, 3, "1"], [1960, 40, 280, 0, "1"]];
  function has(q) { return q[4].indexOf(!V.tall ? "0" : V.W >= 900 ? "1" : "2") >= 0 && V.W >= (q[5] || 0); }
  function cloud(i) { var q = CLOUD[i]; return E.art("s1.cloud" + i, [-3, -q[2] * .31, q[2] + 6, q[2] * .33], M.B(), function () { K.cloud(0, 0, q[2], q[3]); }); }

  /* ================================================== the picture ================================================== */
  function s1(t) {
    var c = E.ctx, tall = V.tall;
    M.layer(t, 1, 0, function () {
      c.fillStyle = E.vgrad(tall ? -330 : 0, 500, [[0, SKY[0]], [.42, SKY[1]], [.72, SKY[2]], [.9, SKY[3]], [1, SKY[4]]]); c.fillRect(E.lay.l - 2, E.lay.t - 2, E.lay.r - E.lay.l + 4, 640 - E.lay.t);
    }, 0, true);
    M.layer(t, 1, .12, function () { CLOUD.forEach(function (q, i) { var x = q[0] - 5 * t; if (has(q) && E.seen(x, q[2])) { E.put(cloud(i), x, q[1]); E.tag("s1.cloud" + i, x, q[1] - q[2] * .28, q[2], q[2] * .28, "move", "cloud"); } }); }, 0, true);
    M.layer(t, 1, .18, function () { E.put(fuji(), FUJI[0], FUJI[1]); E.tag("s1.fuji", FUJI[0] - 50, FUJI[1] - FUJI[3], 100, 110, "keep"); }, -60, true);
    birds(t);
    M.layer(t, 1, .26, function () { paint("hills"); shadows(t); });
    M.layer(t, 1, .32, function () { paint("city"); CRANES.map(function (q) { return [q[0], q[1], q[2], q[3], q[4] + .5 * Math.sin(t / q[5] + q[4])]; }).forEach(function (q) { if (E.seen(q[0] - 130, 260)) crane(q[0], q[1], q[2], q[3], q[4]); }); });
    M.layer(t, 1, .42, function () { paint("flats"); });
    M.layer(t, 1, .5, function () { train(t); paint("viaduct"); });
    M.layer(t, 1, .62, function () { paint("near"); paint("quarter"); lights(t); });
    /* the street stands 12 higher than it is written, so that more of the river shows over the road's rail */
    M.layer(t, 1, .76, function () { E.at(0, -12, 1, 0, function () { paint("street"); cars(t); var a = Math.max(E.lay.l, RIVER[0]), b = Math.min(E.lay.r, RIVER[1]); if (b > a) { railing(a, b); [[-1180, 60, 0], [-560, 74, 2], [-90, 86, 1], [250, 64, .6], [660, 92, 2.200], [980, 60, 1.300]].forEach(function (q) { if (E.seen(q[0] - 12, q[1] + 24)) { K.mark(q[0] + 9 * Math.sin(2 * PI * t / 7 + q[2]), 812, q[1], mix(WATER, "#ffffff", .62)); K.mark(q[0] + 120 + 7 * Math.sin(2 * PI * t / 6 + q[2]), 824, q[1] * .7, mix(WATER, "#ffffff", .5)); } }); } }); });
    M.layer(t, 1, .88, function () { paint("bank"); });
    grove(t);
  }
  /* the planting before the lens. seams.js calls it after s2.js, before the hill */
  S.s1front = function (t) {
    M.layer(t, 1, 1.25, function () {
      function bed(q, i) { if (q[2] - 90 < E.lay.b && E.seen(q[0] - 40, BED[q[1]][0] * q[3] + 80)) E.put(bedArt(q[1]), q[0], q[2], q[3]); }
      PLOT.slice(0, 5).forEach(bed);
      STANDS.forEach(function (q, i) { if (E.seen(q[0] - 100, 200)) E.put(standArt(q[1]), q[0], q[3], q[2], .014 * Math.sin(2 * PI * t / 5.3 + i * 1.9) + .006 * Math.sin(2 * PI * t / 2.9 + i)); });
      PLOT.slice(5).forEach(bed);
    });
  };

  /* two birds come in over the right edge, in Mt Fuji's own layer: some strokes nearly level, then they bend up and leave over the top, clear of the summit */
  function birds(t) {
    var tab = V.tall && V.W >= 900, v = V.tall ? 105 : 125, t0 = tab ? 4.9 : V.tall ? 5.2 : 1, y0 = tab ? 112 : V.tall ? -125 : 138, right = at(t0 + 58 / v, .18, V.W), climb = V.tall ? .052 : .12, S0 = V.tall ? 1e4 : 120 + .2 * (right - 2160), bend = .0017;
    M.layer(t, 1, .18, function () {
      [[0, 0, .1], [58, 22, .52]].forEach(function (q, i) {
        var s = v * (t - t0) - q[0]; if (s < 0 || s > 1400) return; var l = Math.min(s, S0), a = climb + bend * (s - l), x = right + 30 - Math.cos(climb) * l - (Math.sin(a) - Math.sin(climb)) / bend, y = y0 + q[1] - Math.sin(climb) * l + (Math.cos(a) - Math.cos(climb)) / bend; if (y < E.lay.t - 40) return;
        K.bird(x, y, V.tall ? 1.1 : 1, Math.atan2(-Math.sin(a), -Math.cos(a)), t / 2.5 + q[2]); E.tag("s1.bird" + i, x - 20, y - 20, 40, 40, "move", "bird");
      });
    }, 0, true);
  }

  S.s1 = s1;
  /* the baking order: one drawing a job, near things first */
  var W2 = root.F2W = root.F2W || [], push = function (fn) { W2.push({ scene: "s1", fn: fn }); };
  ["bank", "street", "quarter", "near", "viaduct", "flats", "city", "hills"].forEach(function (n) { [0, 1, 2, 3].forEach(function (i) { push(function () { var p = plan(n)[i]; if (p) piece(n, p); }); }); });
  push(groveArt); push(function () { vergeArt(0); }); push(function () { vergeArt(1); }); push(footArt); BED.forEach(function (q, i) { push(function () { bedArt(i); }); }); push(function () { standArt(0); standArt(1); });
  push(fuji); push(function () { trainArt(0); }); push(function () { trainArt(1); }); [4, 2, 7, 0, 6, 5, 1, 3].forEach(function (i) { push(function () { E.base(); K.car(60, 700, .4, i, 0, .4); }); }); CLOUD.forEach(function (q, i) { push(function () { if (has(q)) cloud(i); }); });
})(window);
