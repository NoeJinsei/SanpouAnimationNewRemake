/* The hand-overs (DIRECTION.md section 4). Two stretches of the film are drawn from here: 0 to 27.9 and 35.0 to 39.0.

   THE JOURNEY, 0 to 27.9. One level world runs from left to right: 01 | the core tower's wall, x 2820 | 02 | the hall's end wall, x 4700 to 4740 | 03.
   Every scene is drawn whole and clipped at the wall it ends at; the wall is drawn over the clip, so no edge of a picture is ever seen.
   Truck 1, truck 2 and the lead truck belong to no scene: they are drawn here, over everything, in the hall's light left of a wall and in daylight
   right of it. Then the picture rises (K.M.lift): scene 03 sinks, a cloud bank comes down through the sky, and behind its upper edge lies the map.

   THE SEA, 35.0 to 39.0. The map is drawn as one sheet that slides left and sinks, and scene 05 comes down over the same water.

   Nothing here fades. Everything is a function of the film time T. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, mix = E.mix, lerp = E.lerp, R = E.rect, O = E.circ, F = E.fill, S = root.F2S = root.F2S || {}, J = root.F2J = root.F2J || [], JOBS = root.F2W = root.F2W || [];
  var CORE = 2820, WALL = 4700, WALL2 = 4740, MID = 4720;                        // the two walls, world x
  var UP0 = 25.1, UP1 = 27.9, SLIDE0 = 35, SLIDE1 = 37, RISE0 = 36.1, REST = 39;

  var POST_W = 1380;                                                            // from this width up the exit lamp is on the end wall, below it scene 02 has a signal on a post (the same number in s2.js)

  /* the moment truck 2 sets off, read from its own path (K.M): the door, the lamp and the lift of its nose follow it */
  var GO = (function () { for (var t = 14; t < 18; t += .01) if (M.truck2(t) > M.truck2(t - .01) + .0001) return Math.round(t * 20 - .5) / 20; return 15.8; })();

  /* the screen x of a world x of the journey */
  function sx(t, x) { return V.W / 2 + (x - M.cam(t)) * M.B() * M.zoom(t); }
  /* a clip in the picture's own pixels, set without a scale: whole numbers stay whole and the edge stays sharp */
  function cut(g, x, y, w, h) { g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(x, y, w, h); g.clip(); E.base(); }
  /* fn drawn between two screen places, cut on whole pixels. E.lay tells the scene that only this much of it is seen, so nothing is drawn, or baked, for what
     lies behind a wall. It always reaches 8 units past the clip: a scene's own clip that began exactly at the frame's edge cut the forklift there softly, a way of drawing met for
     the first time at 17.13, which held the picture for 42 ms */
  function between(a, b, fn) {
    var A = Math.max(0, Math.round(a * V.k)), Z = Math.min(Math.round(V.W * V.k), Math.round(b * V.k)); a = A / V.k; b = Z / V.k; if (Z <= A) return;
    var g = E.ctx; g.save(); if (A > 0 || Z < Math.round(V.W * V.k)) cut(g, A, 0, Z - A, Math.round(1080 * V.k));
    var place = E.place, base = E.base, lay = E.lay, narrow = function () { lay.l = (a - 8 - lay.ox) / lay.k; lay.r = (b + 8 - lay.ox) / lay.k; };
    E.place = function (k, ox, oy, f) { place(k, ox, oy, function (c, l) { narrow(); f(c, l); }); }; E.base = function () { base(); narrow(); };
    try { fn(); } finally { E.place = place; E.base = base; g.restore(); base(); }
  }

  /* ================================================== the three trucks ================================================== */
  function hump(u) { return u <= 0 || u >= 1 ? 0 : 16 * u * u * (1 - u) * (1 - u); }
  /* degrees, + = nose down. Truck 1 dips as it brakes and comes back once; truck 2 sits down a little as each carton and the box come aboard, lifts its
     nose as it pulls away, and then only breathes with the road */
  function breathe(t, period, a) { return a * Math.sin(t * Math.PI * 2 / period); }
  function pitch1(t) { return .62 * hump((t - 8.25) / 1.4) - .2 * hump((t - 9.5) / .75) + breathe(t, 1.7, .1) * (1 - E.smooth(t, 8, 9.3)); }
  function pitch2(t) { return -.1 * hump((t - 14.12) / .5) - .52 * hump((t - GO - .05) / 2.3) + breathe(t - GO, 1.7, .15) * E.smooth(t, GO + 1.2, GO + 3.2); }
  function doorOpen(t) { return 1 - E.smooth(t, GO - .85, GO - .3); }

  /* One drawing of the truck from the first frame to the last: daylight outside, and daylight comes in through the hall's doors. So the name on its side is never
     cut by a change of light at a wall, and its shadow is one shape */
  function truck(t, x, o) {
    if (sx(t, x - 12) > V.W || sx(t, x + 310) < 0) return;
    M.near3(t, function () { K.truck(x, M.LINE, 1, o); E.tag(o.id, x - 6, 720, 296, 140, "move", "road"); E.tag(o.id + "-name", x + 14, 745, 178, 82, "keep"); });
  }
  function truck1(t) { var x = M.truck1(t); truck(t, x, { id: "truck1", dist: x, pitch: pitch1(t), bake: 1.6 }); }
  function truck2(t) { var x = M.truck2(t); truck(t, x, { id: "truck2", dist: x - 4140, pitch: pitch2(t), door: doorOpen(t), bake: 1.6 }); }
  /* the lead truck is only on wide pictures: an upright one would cut it at the edge */
  function lead(t) { if (V.tall) return; var x = M.lead(t); truck(t, x, { id: "lead", dist: x, pitch: breathe(t + .6, 1.9, .13), bake: 1.6 }); }

  /* ================================================== the two walls, seen edge on ================================================== */
  /* Both are built alike: a cut wall from the top of the picture down to 700, a navy lintel, and under it the way through, of which we see the far jamb. The road runs on
     through it over a flat joint in the floor. WALLC: the core tower's cut is one step darker than the tower's white face beside it, so that both read as one wall */
  var HALL = "#f6f8fc", WALLH = [HALL, mix(HALL, C.whiteS, .38), mix(C.whiteS, C.concS, .4)], WALLC = [mix(HALL, C.whiteS, .62), mix(HALL, C.whiteS, .86), mix(C.whiteS, C.concS, .75)];
  var STEELD = mix(C.steel, C.navy, .5), JAMB = mix(WALLH[2], C.concD, .3), JAMBS = mix(WALLH[2], C.concD, .62), CUT = mix(C.concS, C.concD, .4), FLOORIN = "#86a5e4", SILL = mix(C.road, FLOORIN, .5);
  function section(x, w, top, dark, T) {
    var y, i = 0; R(x, top, w, 700 - top, T[0]);
    for (y = 700; y > top; y -= 150, i++) if (i % 2) { var a = Math.max(top, y - 150); R(x, a, w, y - a, T[1]); }
    R(x + w - dark, top, dark, 700 - top, T[2]); R(x, 692, w, 8, C.navy);
  }
  /* the far side of the opening, in its own shade, with the shutter's guide rail; it stands on the ground at y1 */
  function jamb(x, w, y1) { R(x, 700, w, y1 - 700, JAMB); R(x, 700, w, 12, JAMBS); R(x + 6, 700, 8, y1 - 700, C.steel); R(x + 6, 700, 3, y1 - 700, C.steelL); }
  /* the floor in the opening: one tone between the two grounds, flush with both, a steel joint at each end; below it the ground is cut as wide as the wall */
  function sill(x, w, y0, y1) { R(x, y1, w, 320, CUT); R(x, y0, w, y1 - y0, SILL); R(x, y0, 4, y1 - y0, C.steelL); R(x + w - 4, y0, 4, y1 - y0, C.steelL); }

  /* the hall's side of the core tower. The belt comes straight out of the opening under it: nothing hangs over it, because the truck passes there and whatever hung above its roof
     looked like a load on it */
  function wallCore(t) {
    if (sx(t, CORE + 34) < 0 || sx(t, CORE) > V.W + 20) return;
    M.near3(t, function (g, l) {
      var x = CORE; sill(x, 30, 846, 884); jamb(x, 30, 846); section(x, 30, Math.max(l.t - 4, -400), 6, WALLC);
    });
  }
  /* where the road leaves the building its deck lies on an abutment, built like the piers after it: a flat face in the deck's shade at the top, its far side dark, a footing in the
     grass. It stands over the place where scene 03's row of piers meets the wall, of which half a pier's head and a shadow with nothing to cast it were left hanging in the open */
  function abutment(x) {
    R(x, 979, 104, 9, E.rgba(C.ink, .2), [0, 4.5, 4.5, 0]); R(x, 920, 64, 62, C.concS); R(x + 48, 920, 16, 62, C.concD); R(x, 920, 48, 15, mix(C.under, C.concD, .3)); R(x + 48, 920, 16, 15, mix(C.under, C.ink, .1));
    R(x, 972, 54, 14, C.concS); R(x + 54, 972, 24, 14, C.concD, [0, 2, 2, 0]); R(x, 972, 54, 4, C.white); R(x + 54, 972, 24, 4, C.concS, [0, 2, 0, 0]); K.bush(x + 96, 992, 17, 0);
  }
  /* the hall's end wall: over the opening it passes behind the truck, 20 clear of its roof */
  function wallEnd(t) {
    var e = sx(t, WALL2 + 130), a = sx(t, WALL - 60); if (e < 0 || a > V.W) return;
    M.near3(t, function (g, l) {
      var x = WALL, top = Math.max(l.t - 4, 200), go = E.smooth(t, GO - .4, GO - .1);
      abutment(WALL2); sill(x, 40, 838, 868); jamb(x, 40, 838); R(x + 30, 700, 10, 138, C.navy); section(x, 40, top, 10, WALLH);
      R(x + 30, top, 10, 700 - top, C.navy); R(x + 30, top, 3, 700 - top, mix(C.navy, C.cabL, .5));
      /* the exit lamp sits on the wall itself, over the opening, so that it covers nothing of the hall; amber over green like the signals of the dock. The shutter is rolled up
         inside the wall. Narrow pictures have scene 02's signal on its post instead: never two for one truck */
      if (!V.tall || V.W >= POST_W) { R(x + 4, 634, 22, 46, C.navy, 4); O(x + 15, 647, 7, mix("#ffb347", C.under, go)); O(x + 15, 667, 7, mix(C.under, C.treeL, go)); O(x + 13, 645, 2.2, mix(C.white, "#ffb347", go)); O(x + 13, 665, 2.2, mix(C.treeL, C.white, go)); }
      /* outside: a canopy on its rod, white so that it stands off Mt Fuji behind it */
      E.line([[x + 41, 618], [x + 118, 680]], C.whiteS, 5, "butt"); R(x + 38, 608, 9, 16, C.navy, 2); R(x + 40, 680, 92, 12, C.steel, 2); R(x + 40, 680, 92, 5, C.white, 2); R(x + 120, 685, 12, 7, STEELD, [0, 0, 2, 0]);
    });
  }

  /* ================================================== the clouds of the rise ================================================== */
  /* One hand for the bank and for the large cloud before it, and the hand of K.cloud: broad round domes, few tones, one shaded side. A cloud is a row of domes. Its lit rim is what
     the body, the same domes moved down and to the right, leaves free: a crescent on the upper left of each dome that tapers out by itself. The body is laid first and the rims on it,
     so no light hairline can stand where a body ends. OUT = five outlines, all in widths: d = the domes [x, height of the middle, radius], the first and the last are flatter, rest on
     the base and reach well under their neighbour (or their far side shows as the end of an egg); f = a few smaller domes in front of the body, with rims of their own; low = the shaded side, broad flat domes [x, middle, half width, half height], the first one sunk below
     the base, so that the shade begins in one long slope; deep = the darkest part */
  var TONE = ["#fffdf6", "#e2f0f6", "#cae5f1", "#b5d9ec"];
  var OUT = [
    { d: [[.085, .06, .085], [.255, .16, .145], [.48, .27, .185], [.70, .165, .145], [.90, .07, .10]], f: [[.35, .07, .115], [.205, .062, .08]], low: [[.44, -.055, .20, .10], [.64, .025, .15, .095], [.82, .0, .15, .075]], deep: [[.66, -.05, .17, .08], [.83, -.03, .12, .06]] },
    { d: [[.065, .05, .065], [.20, .115, .12], [.40, .135, .135], [.63, .20, .16], [.825, .12, .12], [.945, .045, .055]], f: [[.51, .055, .11], [.655, .055, .08]], low: [[.30, -.055, .17, .085], [.46, -.02, .13, .07], [.64, -.045, .16, .10], [.80, .015, .13, .075]], deep: [[.68, -.05, .16, .075], [.84, -.035, .10, .055]] },
    { d: [[.07, .05, .07], [.205, .12, .12], [.40, .175, .145], [.635, .265, .185], [.845, .14, .13], [.95, .04, .05]], f: [[.50, .07, .115], [.36, .05, .078]], low: [[.52, -.055, .19, .095], [.70, .03, .15, .10], [.86, .0, .12, .07]], deep: [[.72, -.05, .16, .085], [.87, -.035, .09, .05]] },
    { d: [[.10, .065, .10], [.26, .18, .15], [.46, .125, .13], [.675, .205, .16], [.87, .085, .13]], f: [[.57, .055, .105], [.45, .055, .078]], low: [[.30, -.055, .17, .09], [.48, -.03, .13, .07], [.66, -.03, .16, .10], [.83, .005, .14, .07]], deep: [[.70, -.05, .16, .08], [.86, -.035, .10, .055]] },
    { d: [[.11, .075, .11], [.29, .185, .16], [.51, .10, .13], [.69, .135, .135], [.885, .075, .115]], f: [[.40, .055, .10], [.27, .055, .078]], low: [[.46, -.055, .18, .085], [.64, .0, .15, .08], [.82, -.005, .15, .065]], deep: [[.66, -.055, .16, .075], [.83, -.035, .11, .05]] }
  ];
  /* the domes of one cloud in the picture's own units, [x, y, half width, half height]: c = [its left end, its base, its width, the outline, how tall (1 = as drawn)] */
  function domesOf(c, l, ends) { var w = c[2], s = c[4] || 1; return l.map(function (d, i) { var e = ends && (!i || i === l.length - 1), r = d[2] * w; return e ? [c[0] + d[0] * w, c[1] - r * .62, r, r * .62] : [c[0] + d[0] * w, c[1] - Math.max(ends ? r + w * .016 : 0, d[1] * w * s), r, r]; }); }
  function join(p, D, foot) { D.forEach(function (d) { p.moveTo(d[0] + d[2], d[1]); p.ellipse(d[0], d[1], d[2], d[3], 0, 0, 6.2832); }); D = D.slice().sort(function (a, b) { return a[0] - b[0]; }); D.forEach(function (d, i) { p[i ? "lineTo" : "moveTo"](d[0], d[1]); }); foot(p, D[D.length - 1][0], D[0][0]); p.closePath(); return p; }
  function mass(l) { var p = new Path2D(); l.forEach(function (q) { p.moveTo(q[0] + q[2], q[1]); p.ellipse(q[0], q[1], q[2], q[3], 0, 0, 6.2832); }); return p; }
  /* lit domes D over a body: first the sides that face the light, then on each dome its own body, the same outline moved by the rim and cut at the dome's edge. So a dome
     only ever covers what lies inside itself: moved whole, it lay over its neighbour's rim too and bit a small notch out of it at every join */
  function lit(D, T, rim) {
    var g = E.ctx, dx = rim * .36, dy = rim * .93, p = new Path2D(), q = new Path2D();
    D.forEach(function (d) {
      var ux = dx / d[2], uy = dy / d[3], a = Math.atan2(uy, ux), b = Math.acos(Math.min(1, Math.sqrt(ux * ux + uy * uy) / 2)), x = d[0] + d[2] * Math.cos(a + b), y = d[1] + d[3] * Math.sin(a + b);
      p.moveTo(x, y); p.ellipse(d[0], d[1], d[2], d[3], 0, a + b, a - b + 6.28318); p.closePath();
      q.moveTo(x, y); q.ellipse(d[0] + dx, d[1] + dy, d[2], d[3], 0, Math.PI + a - b, Math.PI + a + b); q.ellipse(d[0], d[1], d[2], d[3], 0, a - b, a + b); q.closePath();
    });
    g.fillStyle = T[0]; g.fill(p); g.fillStyle = T[1]; g.fill(q);
  }
  /* rim = how far the body lies under the edge of the domes; floor = where the body ends (a row of the bank: far down, behind the next row), or null: a whole cloud with its own base;
     open = without its two low ends (inside the bank, where they would only make crumbs) */
  function heap(c, T, rim, floor, open) {
    var g = E.ctx, q = OUT[c[3]], D = open ? domesOf(c, q.d, true).slice(1, -1) : domesOf(c, q.d, true), x = c[0], y = c[1], w = c[2], sag = w * .011 * (c[3] % 2 ? 1 : -1), whole = floor === null;
    var p = join(new Path2D(), D, function (p, x1, x0) { if (!whole) { p.lineTo(x1, floor); p.lineTo(x0, floor); return; } var m = lerp(x0, x1, .56); p.lineTo(x1, y); p.bezierCurveTo(lerp(x1, m, .4), y, lerp(x1, m, .6), y + sag, m, y + sag); p.bezierCurveTo(lerp(m, x0, .4), y + sag, lerp(m, x0, .6), y, x0, y); });
    g.fillStyle = T[1]; g.fill(p); g.save(); g.clip(p); lit(D, T, rim);
    if (whole || w >= 500) lit(domesOf(c, q.f), T, rim * .72);
    if (whole) ["low", "deep"].forEach(function (n, j) { if (!T[2 + j]) return; g.fillStyle = T[2 + j]; g.fill(mass(q[n].map(function (e) { return [x + e[0] * w, y - e[1] * w, e[2] * w, e[3] * w]; }))); });
    g.restore();
  }
  var NOTCH = 250;
  /* The bank, three rows from the back, then the whole clouds that hang in front of its under side. A row is one long body: its clouds run into each other, share one shade that rolls
     along under all of them, and end behind the next row, so none of them has a foot. fall = how fast it falls, box = [y, height], shade = the line below which all is shade, end = where
     the body stops. Clouds in the order they are painted: [x, base, width, outline, height, 1 = without its low ends], x from the middle of the picture; NOTCH is the dip where the map is first seen */
  var BANK = [
    { fall: 1.03, y: -1200, h: 500, rim: 24, shade: -888, end: -702, clouds: [
      [-2060, -878, 660, 3], [-1540, -878, 560, 0], [-660, -878, 560, 1], [560, -878, 520, 0, .9], [1360, -878, 620, 1], [-1160, -878, 680, 2, .92], [-190, -878, 428, 4, .9], [940, -878, 600, 2, .96], [1780, -878, 520, 0], [300, -878, 460, 1, .8], [110, -878, 340, 3, .7, 1]] },
    { fall: 1.05, y: -1070, h: 400, rim: 24, shade: -796, end: -672, clouds: [
      [-1990, -786, 620, 1], [-1000, -786, 560, 0, .95], [-60, -786, 420, 1, .8], [1120, -786, 620, 3], [-1470, -786, 600, 4], [-520, -786, 620, 2, .84], [1600, -786, 640, 0], [690, -786, 600, 1], [150, -748, 520, 4, .8]] },
    { fall: 1.1, y: -1040, h: 370, rim: 24, shade: -738, under: [[-2100, -698], [-1720, -684], [-1310, -704], [-960, -688], [-560, -702], [-170, -682], [230, -696], [590, -680], [980, -702], [1330, -686], [1700, -702], [2100, -688]], clouds: [
      [-2080, -728, 700, 2, .9], [-1160, -728, 640, 3, .9], [-260, -728, 520, 4, .9], [500, -728, 600, 2, .8], [1380, -728, 660, 1], [-1500, -728, 460, 1], [-640, -728, 500, 1, .9], [160, -728, 470, 1, .84], [980, -728, 520, 4, .95]] }
  ];
  var FRONT = [[-1640, -650, 560, 1], [-930, -628, 720, 0, .86], [-90, -660, 480, 3, .95], [620, -636, 720, 2, .86], [1480, -655, 440, 4]];
  /* the shade that rolls along under a row: unequal broad domes, each a little into the next, on one common body. n turns the order, so that no two rows roll alike */
  var ROLL = [[210, 34], [130, 14], [250, 46], [160, 22], [190, 30], [120, 10], [270, 40], [170, 18]];
  function rowShade(b, n, dy) { var l = [], x = -2140 - n * 47, i = n * 3, r; while (x < 2140) { r = ROLL[i++ % 8]; l.push([x + r[0] / 2, b.shade + dy + 16, r[0] * .66, r[1] + 26]); x += r[0]; } return mass(l); }
  function under(b, y) { var p = new Path2D(), u = b.under, i, n = u.length; p.moveTo(u[0][0], y); p.lineTo(u[0][0], u[0][1]); for (i = 1; i < n; i++) { var m = (u[i - 1][0] + u[i][0]) / 2; p.bezierCurveTo(m, u[i - 1][1], m, u[i][1], u[i][0], u[i][1]); } p.lineTo(u[n - 1][0], y); p.closePath(); return p; }
  function drawRow(b, n, x0, x1) {
    var g = E.ctx; b.clouds.forEach(function (c) { if (c[0] < x1 && c[0] + c[2] > x0) heap(c, TONE, b.rim, b.shade + 20, n > 0 || c[5]); });
    g.fillStyle = TONE[2]; if (!b.under) { g.fill(rowShade(b, n, 0)); R(x0, b.shade + 14, x1 - x0, b.end - b.shade - 14, TONE[2]); return; }
    g.fill(under(b, b.shade + 14)); g.save(); g.clip(under(b, b.shade - 90)); g.fill(rowShade(b, n, 0)); g.fillStyle = TONE[3]; g.fill(rowShade(b, 5, 44)); g.restore();
  }
  /* a whole cloud is in the picture by a third at the least, or not at all */
  function fronts() { var p = bankPlace(), l = p.mid - V.W / 2 / p.q, r = p.mid + V.W / 2 / p.q; return FRONT.filter(function (c) { return Math.min(r, c[0] + c[2]) - Math.max(l, c[0]) > c[2] / 3; }); }
  var FRONTFALL = 1.13;
  function frontArt(c) { return E.art("bankf" + c[0], [c[0] - 4, c[1] - c[2] * .53, c[2] + 8, c[2] * .53 + 16], V.tall ? .8 : 1, function () { heap(c, TONE, 26, null); }); }
  /* the rows are kept as pieces side by side, as wide as today's picture needs. A piece also holds 3 units of its neighbour, so no seam shows */
  var PART = 1360;
  function bankPart(i, j, x0, w, q) { var b = BANK[i]; return E.art("bank" + i + "-" + j + "-" + Math.round(w), [x0 - 3, b.y, w + 6, b.h], q, function () { drawRow(b, i, x0 - 10, x0 + w + 10); }); }
  function bankPlace() { var q = V.tall ? .8 : 1, mid = V.tall ? NOTCH : 0, w = V.W / q + 12, n = Math.ceil(w / PART); return { q: q, mid: mid, n: n, w: w / n, x0: mid - w / 2 }; }
  function bankRow(i) { var p = bankPlace(), j, r = []; for (j = 0; j < p.n; j++) r.push(bankPart(i, j, p.x0 + j * p.w, p.w, p.q)); return r; }
  function bank(t) {
    var L = M.lift(t), p = bankPlace(), x = V.W / 2 - p.mid * p.q, up = V.tall ? -190 : 0;
    BANK.forEach(function (b, i) { var y = b.fall * L + up; if (y + (b.y + b.h) * p.q < 0 || y + b.y * p.q > 1080) return; bankRow(i).forEach(function (s) { E.put(s, x, y, p.q); }); });
    fronts().forEach(function (c) { var y = FRONTFALL * L + up; if (y + (c[1] + 16) * p.q < 0 || y + (c[1] - c[2] * .53) * p.q > 1080) return; E.put(frontArt(c), x, y, p.q); });
  }

  /* the few clouds that come first: [x, y above the frame, width, outline, fall]; x from the middle of the picture, or from its right edge (R) or left edge (L), which cuts the large
     one. The small ones are the kit's own, like all clouds of scene 03, in the two outlines that are not in the picture then; the large one leads over to the bank.
     They fall faster than the bank, which so never cuts one, and stay clear of Mt Fuji's summit */
  var SMALL = [["R", -330, -300, 470, 0, 1.14], ["", -330, -175, 170, 2, 1.12, 1], ["", 40, -520, 290, 0, 1.17, 1]], SMALLT = [["L", -120, -270, 340, 0, 1.14], ["", 90, -440, 190, 2, 1.15, 1]];
  function smallArt(c) { var w = c[3]; return E.art("rise" + w + "-" + c[4], [-4, -w * .53, w + 8, w * .53 + 14], 1, function () { if (c[6]) K.cloud(0, 0, w, c[4]); else heap([0, 0, w, c[4], .92], TONE, 24, null); }); }
  function smallClouds(t) {
    var L = M.lift(t); if (L < 60) return;
    (V.tall ? SMALLT : SMALL).forEach(function (c, i) { var x = c[1] + (c[0] === "R" ? V.W : c[0] === "L" ? 0 : V.W / 2), y = c[2] + L * c[5]; if (y < -20 || y - c[3] * .53 > 1080 || x > V.W || x + c[3] < 0) return; E.put(smallArt(c), x, y); E.tag("rise-cloud" + i, x, y - c[3] * .3, c[3], c[3] * .3, "move"); });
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
  function journey(t) {
    var film = root.Film2, a = sx(t, CORE + 12), b = sx(t, MID), L = M.lift(t), line = 0;
    if (L > 0) line = Math.min(1080, L - (V.tall ? 852 : 830));                 // the height at which the bank is solid from edge to edge: map above it, scene 03 below
    if (line < 1080) {
      if (a > 0) between(-10, a, function () { film.scene("s1", t); });
      if (a < V.W && b > 0) between(a, b, function () { film.scene("s2", t); });
      if (b < V.W) between(b, V.W + 10, function () { film.scene("s3", t); });
      wallCore(t);
      if (L < 1100) { wallEnd(t); truck1(t); lead(t); truck2(t); }
      smallClouds(t);
    }
    if (line > 0) { var g = E.ctx; g.save(); cut(g, 0, 0, Math.round(V.W * V.k), Math.round(line * V.k)); R(0, 0, V.W, 1080, C.sea); shifted("s4", t, 0, -120 * (1 - E.smooth(t, 26.1, UP1))); g.restore(); E.base(); }
    if (L > 300) bank(t);
  }

  /* ================================================== the sea ================================================== */
  /* how far the map goes to the left: until map x 832, the end of all land, stands at the frame's left edge */
  function seaEnd() { return V.tall ? V.W / 2 + (V.W >= 900 ? 260 : 35) + 1.8 * (832 - 505.4) : V.W / 2 + 380 + 2.4 * (832 - 505.4); }
  /* THE SHIP: what leads the eye from the map up to the bridge. The map's small cargo ship seen nearer, from above like the map and the gulls, bow up the picture toward the gap
     between two piers. It lies on the water of the bay, in the world of scene 05: so it comes in over the right edge as the map slides off, and as we rise
     faster than it sails it sinks out over the lower edge, long before the picture rests. Its place at 37.0 keeps it clear of every pier and gull of s5.js */
  var SHIP = { x: 1652, y: 1846, v: 105, h: 112 };
  var FOAM = mix(C.mark, C.white, .3), SMOOTH = mix(C.sea, C.shallow, .8);
  function shipArt() {
    return E.art("sea-ship", [-70, -118, 142, 466], V.tall ? .7 : 1, function () {
      var A = K.MAT, H = "M-29 104V-58C-29 -86 -15 -107 0 -112C15 -107 29 -86 29 -58V104Q29 112 21 112H-21Q-29 112 -29 104Z", D = "M-22 102V-56C-22 -80 -12 -96 0 -101C12 -96 22 -80 22 -56V102Q22 105 19 105H-19Q-22 105 -22 102Z", i, j, x, y, m;
      F("M-24 100C-30 170 -26 250 -5 340Q0 348 5 340C26 250 30 170 24 100Z", SMOOTH);
      F("M-24 -84C-40 -50 -52 20 -64 120C-48 66 -36 16 -27 -14Z", C.mark); F("M24 -84C40 -50 52 20 64 120C48 66 36 16 27 -14Z", C.mark);     // the bow wave, two blades that open beside the hull
      E.at(9, 11, 1, 0, function () { F(H, mix(C.sea, C.navy, .3)); });
      F(H, C.steel); E.clip(H, function () { R(20, -118, 12, 240, C.navy); R(-29, -118, 5, 240, C.steelL); }); F(D, C.whiteS); E.clip(D, function () { R(-22, -110, 13, 230, C.white); R(-22, -110, 44, 47, A.pale[0]); });
      O(0, -78, 5.5, C.steel); R(-10, -72, 20, 5, C.steel, 2);                                                                       // the anchor gear on the foredeck
      R(-23, -62, 46, 112, C.navyS, 2);
      [["cream", "sage"], ["clay", "pale"], ["pale", "cream"], ["sage", "clay"]].forEach(function (q, j) { q.forEach(function (n, i) { x = -22 + i * 22.5; y = -60.5 + j * 27.5; m = A[n]; R(x, y, 21.5, 26, m[0], 1.5); R(x + 16.5, y, 5, 26, m[1], [0, 1.5, 1.5, 0]); R(x, y, 16.5, 4, mix(m[0], C.white, .5), [1.5, 0, 0, 0]); }); });
      R(-34, 56, 68, 26, C.white, 4); R(24, 56, 10, 26, C.whiteS, [0, 4, 4, 0]); R(-29, 59, 58, 7, C.navy, 2); R(-17, 74, 34, 5, C.steelL, 2);    // the bridge, its wings a little wider than the hull
      R(-11, 86, 20, 13, C.navy, 3); R(-11, 86, 20, 4.5, C.steelL, [3, 3, 0, 0]);
    });
  }
  /* foam astern, over the smooth water the ship leaves behind it: flat lenses that lie still while the ship goes on; each opens behind the screw and closes again at the end of the wake */
  function wake(x, y, d) {
    for (var i = 0; i < 6; i++) { var u = E.mod(d / 216 + i / 6, 1), n = Math.sin(Math.PI * Math.pow(u, .55)), w = (30 + 18 * (i % 3)) * n * (1 - u * .45); if (w > 5) K.mark(x - w / 2 + [5, -7, 2, 8, -4, -8][i] * (1 - u), y + 8 + u * 216, w, FOAM); }
  }
  function ship(t) {
    var B = M.B5(), off = seaEnd() / B * (1 - E.smooth(t, SLIDE0, SLIDE1)), d = SHIP.v * (t - SLIDE1), y = SHIP.y - d; if (t < 35.6) return;
    E.place(B, V.W / 2 + B * (off - (V.tall ? 1480 : 1080)), M.LINE - M.LINE * B - 1500 * (1 - M.land(t, RISE0, REST)), function (g, l) {
      if (y - SHIP.h - 10 > l.b || !E.seen(SHIP.x - 70, 140)) return;
      E.put(shipArt(), SHIP.x, y); wake(SHIP.x, y + SHIP.h, SHIP.v * (t - 30)); E.tag("sea-ship", SHIP.x - 64, y - SHIP.h, 128, 2 * SHIP.h, "move", "gulls");
    });
  }
  function sea(t) {
    var film = root.Film2, down = 1500 * M.land(t, RISE0, REST);
    if (t < SLIDE1) { R(0, 0, V.W, 1080, C.sea); shifted("s4", t, -seaEnd() * E.smooth(t, SLIDE0, SLIDE1), down); }
    film.scene("s5", t); ship(t);
  }

  J.push({ from: 0, to: UP1, draw: journey }, { from: SLIDE0, to: REST, draw: sea });

  /* drawn ahead: the trucks, then the bank row by row */
  function bakeTruck(s) { JOBS.push({ scene: s, fn: function () { E.base(); K.truck(60, 700, 1, { bake: 1.6 }); } }); }
  ["s1", "s2", "s3"].forEach(bakeTruck);
  JOBS.push({ scene: "s5", to: REST, fn: shipArt });
  /* a job is one drawing, so none holds the picture up. to: after that moment it is not made again */
  [0, 1, 2].forEach(function (i) { [0, 1, 2].forEach(function (j) { JOBS.push({ scene: "s4", to: UP1, fn: function () { var p = bankPlace(); if (j < p.n) bankPart(i, j, p.x0 + j * p.w, p.w, p.q); } }); }); });
  FRONT.forEach(function (c) { JOBS.push({ scene: "s4", to: UP1, fn: function () { if (fronts().indexOf(c) >= 0) frontArt(c); } }); });
  [0, 1, 2].forEach(function (i) { JOBS.push({ scene: "s4", to: UP1, fn: function () { var c = (V.tall ? SMALLT : SMALL)[i]; if (c) smallArt(c); } }); });
})(window);
