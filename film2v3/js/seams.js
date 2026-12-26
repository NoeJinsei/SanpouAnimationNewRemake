/* The hand-overs (DIRECTION.md section 1). Two stretches of the film are drawn from here: 0 to 27.9 and 35.0 to 39.0.

   THE JOURNEY, 0 to 27.9. One level world runs from left to right: the town and the warehouse (01 and 02) | the tunnel hill, K.M.HILL | the expressway (03).
   Then the picture rises (K.M.lift): scene 03 sinks, a cloud bank comes down through the sky, and behind its upper edge lies the map.

   THE SEA, 35.0 to 39.0. The map is drawn as one sheet that slides left and sinks, and scene 05 comes down over the same water.

   Nothing here fades. Everything is a function of the film time T. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, mix = E.mix, lerp = E.lerp, R = E.rect, S = root.F2S = root.F2S || {}, J = root.F2J = root.F2J || [], JOBS = root.F2W = root.F2W || [];
  var NOTCH = 250, UP0 = 25.1, UP1 = 27.9, SLIDE0 = M.SLIDE0, REST = M.REST;

  /* the screen x of a world x of the journey */
  function sx(t, x) { return V.W / 2 + (x - M.cam(t)) * M.B() * M.zoom(t); }
  /* a clip in the picture's own pixels, set without a scale: whole numbers stay whole and the edge stays sharp */
  function cut(g, x, y, w, h) { g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(x, y, w, h); g.clip(); E.base(); }
  /* fn drawn between two screen places, cut on whole pixels. E.lay tells the scene that only this much of it is seen, so nothing is drawn, or baked, for what
     lies on the other side of the hill. It reaches 8 units past the clip, so that a scene's own clip never begins exactly at the cut (a soft edge there is another kind of drawing for the graphics card) */
  function between(a, b, fn) {
    var A = Math.max(0, Math.round(a * V.k)), Z = Math.min(Math.round(V.W * V.k), Math.round(b * V.k)); a = A / V.k; b = Z / V.k; if (Z <= A) return;
    var g = E.ctx; g.save(); if (A > 0 || Z < Math.round(V.W * V.k)) cut(g, A, 0, Z - A, Math.round(1080 * V.k));
    var place = E.place, base = E.base, lay = E.lay, narrow = function () { lay.l = (a - 8 - lay.ox) / lay.k; lay.r = (b + 8 - lay.ox) / lay.k; };
    E.place = function (k, ox, oy, f) { place(k, ox, oy, function (c, l) { narrow(); f(c, l); }); }; E.base = function () { base(); narrow(); };
    try { fn(); } finally { E.place = place; E.base = base; g.restore(); base(); }
  }

  /* ================================================== the clouds of the rise ================================================== */
  /* THE BANK. While the picture rises a towering bank of cloud comes down past it, nearer than anything in scene 03, so faster (fall = its share of the lift). For .2 s it fills the picture from edge to edge:
     scene 03 is out under it before the map comes in over it. Four rows, painted from the top one down, each in front of the one above and a little brighter and faster.
     It is drawn in the hand of K.cloud: a cloud is one light shape without any rim, with one pale area low on its right. Between the rows stands open sky, deeper than any shade, deepest in the hollows
     right above the next row; the clouds of the rows go from pale blue at the top (far) to white (near). Five values, so the bank has depth and the picture does not flash between the two blue scenes.
     Y is the height in the picture at the middle of the move (26.5 s), when all rows stand as they are written here; x runs from the middle of the picture. The widest picture shows 2540 to each side.
     HEAD = the outlines, in widths: d = the domes [x, height of the middle, half width, half height (left out: round)], s = the pale area: flat domes [x, middle, half width, half height] */
  var MID = 1150;
  var HEAD = [
    /* 0 a tower */ { d: [[.13, .06, .13, .11], [.30, .22, .165], [.51, .385, .215], [.72, .20, .165], [.885, .06, .115, .10]], s: [[.50, -.02, .15, .09], [.67, .075, .155, .12], [.86, .02, .14, .09]] },
    /* 1 two heads, the right one higher */ { d: [[.10, .035, .10, .08], [.27, .16, .16], [.47, .10, .14], [.67, .27, .185], [.86, .09, .14]], s: [[.40, -.03, .15, .08], [.62, .02, .15, .10], [.80, .055, .14, .095]] },
    /* 2 long and quiet */ { d: [[.12, .0, .12, .07], [.34, .035, .19, .115], [.62, .015, .20, .10], [.87, -.01, .13, .07]], s: [[.62, -.03, .20, .085], [.84, -.03, .15, .07]] },
    /* 3 the left head higher */ { d: [[.12, .06, .12, .10], [.33, .25, .20], [.56, .11, .15], [.74, .15, .125], [.89, .04, .11, .09]], s: [[.36, -.02, .16, .08], [.56, .015, .15, .085], [.76, .04, .14, .085]] }
  ];
  /* rows: col = its clouds, shade = their pale area, sky = the open sky under it, base = the line its clouds stand on, end = where its body stops (behind the next row), gap = where the deeper blue (deep) begins. Clouds [x, their base below or above the row's, width, outline, height]; what stands lower lies in front */
  var BANK = [
    { fall: 1.27, col: "#cde2f3", shade: "#a6cbe9", sky: "#80b6e2", deep: "#5d9fd8", base: -100, top: -392, end: 330, gap: 150, q: .9, clouds: [
      [-2760, -10, 620, 2], [-2330, 0, 470, 0, .92], [-1990, 0, 700, 2, 1.1], [-1440, 0, 520, 1], [-1060, 10, 640, 2], [-640, -6, 480, 3], [400, 0, 640, 2, 1.1], [-260, 14, 460, 2, 1.1], [30, 0, 430, 0, .95], [1290, 10, 560, 2], [830, 0, 560, 3, .9], [1480, 0, 560, 1, .95], [1930, 6, 560, 2], [2270, 0, 560, 0, .84]] },
    { fall: 1.3, col: "#e6f0f8", shade: "#b9d6ec", sky: "#89bde5", deep: "#66a6da", base: 262, top: -130, end: 700, gap: 536, q: .7, clouds: [
      [-2760, 0, 640, 1], [-2280, 40, 760, 2], [-1760, -10, 660, 3], [-620, 30, 700, 2, 1.1], [-1240, 0, 720, 0, .84], [40, 46, 720, 2], [560, -20, 690, 1, 1.02], [1090, 40, 760, 2, 1.1], [1650, 0, 700, 0, .8], [2230, 20, 560, 3]] },
    { fall: 1.33, col: "#f4f7f8", shade: "#c2dbec", sky: "#90c2e7", deep: "#6eacdc", base: 652, top: 268, end: 1080, gap: 930, q: .7, clouds: [
      [-2760, 0, 700, 0, .8], [-2210, 40, 720, 2], [-1660, -10, 660, 1, 1.05], [-1120, 46, 760, 2, 1.1], [500, 40, 660, 2, 1.1], [-640, 0, 560, 3, .95], [-110, -6, 680, 0, .84], [980, 0, 740, 3, .95], [1590, 40, 720, 2], [2060, 0, 620, 1]] },
    { fall: 1.36, col: "#fcfcf9", shade: "#c8dfed", sky: "#98c7e8", deep: "#76b2df", base: 1068, top: 640, end: 1290, gap: 1240, q: .9, clouds: [
      [-2700, 30, 720, 2], [-2140, 0, 720, 3, .9], [-960, 40, 700, 2, 1.1], [-1560, -10, 760, 1, .95], [-460, 0, 700, 1, .95], [140, 50, 700, 2, 1.1], [660, -10, 700, 0, .9], [1210, 40, 800, 2], [1830, 0, 720, 3, .85]] }
  ];
  BANK.forEach(function (b) { b.clouds.sort(function (a, c) { return a[1] - c[1] || a[0] - c[0]; }); });
  /* the under side of the lowest row */
  var UNDER = [[-2760, 1286], [-2330, 1322], [-1900, 1290], [-1480, 1330], [-1010, 1294], [-560, 1324], [-120, 1288], [330, 1326], [800, 1296], [1260, 1332], [1720, 1292], [2160, 1326], [2760, 1290]];
  /* the whole clouds that hang in front of the under side: [x, base, width, outline, height]. Their domes stand before the open sky under the lowest row and never before its clouds: both are white and would run into one lump.
     One stands over Mt Fuji's place (its summit is at -625 on wide pictures, at -20 on upright ones), so that a cloud, and not a bare edge of sky, covers the summit */
  var FRONTW = [[-2560, 1440, 700, 1, .5], [-1790, 1404, 600, 2, 1.1], [-1020, 1428, 800, 1, .5], [70, 1400, 560, 2, 1.1], [780, 1400, 720, 3, .5], [1700, 1402, 560, 2, 1.1]], FRONTT = [[-390, 1410, 700, 3, .5], [390, 1446, 460, 2, 1.1]], FRONTFALL = 1.4;
  function FRONT() { return V.tall ? FRONTT : FRONTW; }
  function mass(l) { var p = new Path2D(); l.forEach(function (q) { p.moveTo(q[0] + q[2], q[1]); p.ellipse(q[0], q[1], q[2], q[3], 0, 0, 6.2832); }); return p; }
  /* one cloud, standing on y, on a base of its own that sags a little, like K.cloud's */
  function heap(x, y, w, i, s, col, shade) {
    var g = E.ctx, q = HEAD[i], n = q.d.length, D = q.d.map(function (d) { var r = d[2] * w, v = (d[3] || d[2]) * w; return [x + d[0] * w, y - Math.max(v * .9, d[1] * w * s), r, v]; }), p, a = D[0], b = D[n - 1], sag = w * .012;
    [a, b].forEach(function (e) { e[3] = e[2] * .6; e[1] = y - e[3]; });
    p = mass(D); p.moveTo(a[0], a[1]); D.slice(1).forEach(function (d) { p.lineTo(d[0], d[1]); });
    p.lineTo(b[0], y); p.bezierCurveTo(x + w * .74, y, x + w * .7, y + sag, x + w * .58, y + sag); p.bezierCurveTo(x + w * .42, y + sag, x + w * .4, y - sag * .4, x + w * .28, y - sag * .4); p.bezierCurveTo(x + w * .2, y - sag * .4, x + w * .16, y, a[0], y); p.closePath();
    g.fillStyle = col; g.fill(p, "nonzero"); g.save(); g.clip(mass(q.s.map(function (e) { return [x + e[0] * w, y - e[1] * w, e[2] * w, e[3] * w]; })), "nonzero");
    g.fillStyle = g.strokeStyle = shade; g.lineWidth = 2; g.fill(p, "nonzero"); g.stroke(p); g.restore();      /* the shade goes to the cloud's own edge and one unit over it: else a hairline of the light tone stays there */
  }
  function wave(l, y) { var p = new Path2D(), i, m; p.moveTo(l[0][0], y); p.lineTo(l[0][0], l[0][1]); for (i = 1; i < l.length; i++) { m = (l[i - 1][0] + l[i][0]) / 2; p.bezierCurveTo(m, l[i - 1][1], m, l[i][1], l[i][0], l[i][1]); } p.lineTo(l[l.length - 1][0], y); p.closePath(); return p; }
  /* the edge of the deeper blue that runs along under a row: long unequal swells, no two rows alike */
  var ROLL = [[430, 44], [250, 18], [560, 66], [310, 26], [380, 40], [220, 14], [620, 58], [340, 22]];
  function roll(y, n) { var l = [], x = -2900 - n * 97, i = n * 3, r; while (x < 2800) { r = ROLL[i++ % 8]; l.push([x + r[0] / 2, y + 70, r[0] * .62, r[1] + 70]); x += r[0]; } return mass(l); }
  /* a row: the open sky behind it, the deeper blue at its foot, and its clouds lying on it */
  function drawRow(b, n, x0, x1) {
    var g = E.ctx, last = n === BANK.length - 1;
    g.save(); if (last) g.clip(wave(UNDER, b.top - 20)); R(x0, b.base - 30, x1 - x0, b.end + 60 - b.base, b.sky); g.fillStyle = b.deep; g.fill(roll(b.gap, n + 4)); R(x0, b.gap + 60, x1 - x0, 400, b.deep);
    b.clouds.forEach(function (c) { if (c[0] < x1 && c[0] + c[2] > x0) heap(c[0], b.base + c[1], c[2], c[3], c[4] || 1, b.col, b.shade); }); g.restore();
  }
  /* a whole cloud is in the picture by a third at the least, or not at all */
  function fronts() { var p = bankPlace(), l = p.mid - V.W / 2, r = p.mid + V.W / 2; return FRONT().filter(function (c) { return Math.min(r, c[0] + c[2]) - Math.max(l, c[0]) > c[2] / 3; }); }
  function frontArt(c) { return E.art("bankf" + (V.tall ? "t" : "") + c[0], [c[0] - 4, c[1] - c[2] * .64, c[2] + 8, c[2] * .64 + 16], 1, function () { heap(c[0], c[1], c[2], c[3], c[4] || 1, C.white, BANK[3].shade); }); }
  /* the rows are kept as pieces side by side, as wide as today's picture needs. A piece also holds 3 units of its neighbour, so no seam shows. The two rows inside are never seen but at full speed: they are kept a little smaller */
  var PART = 1360;
  function partKey(i, j, w) { return "bank" + i + "-" + j + "-" + Math.round(w); }
  function bankPart(i, j, x0, w) { var b = BANK[i], h = (i === BANK.length - 1 ? 1336 : b.end) - b.top; return E.art(partKey(i, j, w), [x0 - 3, b.top, w + 6, h], b.q, function () { drawRow(b, i, x0 - 10, x0 + w + 10); }); }
  function bankPlace() { var w = V.W + 12, mid = V.tall ? NOTCH : 0, n = Math.ceil(w / PART); return { mid: mid, n: n, w: w / n, x0: mid - w / 2 }; }
  function bankY(f, t) { return f * (M.lift(t) - MID); }
  /* a row that is out below gives its bitmaps back, one a picture (the bank is the largest thing kept at the moment when the map comes) */
  function bank(t) {
    var p = bankPlace(), x = V.W / 2 - p.mid, j;
    BANK.forEach(function (b, i) { var y = bankY(b.fall, t); if (y + b.end + 46 < 0) return; if (y + b.top > 1080) { if (!E.tags) for (j = 0; j < p.n; j++) if (E.free(partKey(i, j, p.w))) return; return; } for (j = 0; j < p.n; j++) E.put(bankPart(i, j, p.x0 + j * p.w, p.w), x, y); });
    fronts().forEach(function (c) { var y = bankY(FRONTFALL, t); if (y + c[1] + 16 < 0 || y + c[1] - c[2] * .64 > 1080) return; E.put(frontArt(c), x, y); });
  }

  /* ================================================== a scene moved as one sheet ================================================== */
  /* draws scene n with everything it places shifted by (dx, dy): E.place and E.base are the only two ways a scene sets its place, and both keep E.lay right */
  function shifted(n, t, dx, dy) {
    var place = E.place, base = E.base, lay = E.lay;
    if (!dx && !dy) { root.Film2.scene(n, t); return; }
    E.place = function (k, ox, oy, fn) { place(k, ox + dx, oy + dy, fn); };
    E.base = function () { base(); E.ctx.setTransform(V.k, 0, 0, V.k, V.k * dx, V.k * dy); lay.ox = dx; lay.oy = dy; lay.l = -dx; lay.r = V.W - dx; lay.t = -dy; lay.b = 1080 - dy; };
    try { root.Film2.scene(n, t); } finally { E.place = place; E.base = base; base(); }
  }

  /* ================================================== the journey ================================================== */
  /* 01 and 02 are one place: the town behind (s1.js), the warehouse and its yard in front (s2.js). The tunnel hill (tunnel.js) hides the change to 03. trucks.js draws all four trucks */
  /* The hill hides 01 and 02 from its left slope on and 03 up to its right one. Where the slopes stand at the height of the picture's top edge (there they are closest to each other), from the outline SL and SR in
     tunnel.js: [height, left, right]; 20 units of reserve, trees not counted. A strip that is all behind the hill is not drawn */
  var SLOPE = E.track([[-340, 3812, 4192], [-190, 3764, 4237], [-20, 3706, 4281], [90, 3676, 4315], [196, 3640, 4366], [300, 3588, 4408]]);
  var TUBE = ["tun0", "tun1", "tun2", "tunf0", "tunf1"];
  function slopes(t) { var k = M.B() * M.zoom(t); return SLOPE(M.LINE - (M.LINE + M.lift(t)) / k); }
  function journey(t) {
    var film = root.Film2, e = slopes(t), a = sx(t, e[0] + 20), b = sx(t, e[1] - 20), L = M.lift(t), line = 0;
    if (L > 0) line = Math.min(1080, bankY(BANK[0].fall, t) - 96);      // where the top row is solid from edge to edge: map above it. Below it the bank alone, until its under side comes into the picture: then scene 03
    if (bankY(BANK[3].fall, t) + 1284 < 1080) {
      R(0, 780, V.W, 300, C.concS);      // the ground of the picture: at the kerb the edges of the layers meet between two pixels, and the picture before shone through there
      if (a > 0) between(-10, a, function () { film.scene("s1", t); film.scene("s2", t); if (S.s1front) S.s1front(t); });
      if (b < V.W) between(b, V.W + 10, function () { film.scene("s3", t); });
      if (t > 24.5 && !E.tags) TUBE.some(E.free);      /* the hill is out of the picture on every screen: its bitmaps make room for the map's */
      if (L < 1100) { S.tunnel(t); S.trucks(t); if (S.tunnelFront) S.tunnelFront(t); }
    }
    if (line > 0) { var g = E.ctx; g.save(); cut(g, 0, 0, Math.round(V.W * V.k), Math.round(line * V.k)); R(0, 0, V.W, 1080, C.sea); shifted("s4", t, 0, -120 * (1 - E.smooth(t, 26.1, UP1))); g.restore(); E.base(); }
    if (L > 0) bank(t);
  }

  /* ================================================== the sea ================================================== */
  /* the map goes to the left until map x 832 (S.s4.map.seaEnd), the end of all land, stands at the frame's left edge: K.M.sea5. The water of scene 05 moves with it */
  function sea(t) {
    var film = root.Film2, down = 1500 * M.land(t);
    if (t < M.FULL5) { R(0, 0, V.W, 1080, C.sea); shifted("s4", t, M.sea5(t) - M.sea5(SLIDE0), down); }
    film.scene("s5", t);
  }

  J.push({ from: 0, to: UP1, draw: journey }, { from: SLIDE0, to: REST, draw: sea });

  /* drawn ahead: the bank, row by row. A job is one drawing, so none holds the picture up. to: after that moment it is not made again */
  BANK.forEach(function (r, i) { [0, 1, 2, 3].forEach(function (j) { JOBS.push({ scene: "s4", to: UP1, fn: function () { var p = bankPlace(); if (j < p.n) bankPart(i, j, p.x0 + j * p.w, p.w); } }); }); });
  [0, 1, 2, 3, 4, 5].forEach(function (i) { JOBS.push({ scene: "s4", to: UP1, fn: function () { var c = fronts()[i]; if (c) frontArt(c); } }); });
})(window);
