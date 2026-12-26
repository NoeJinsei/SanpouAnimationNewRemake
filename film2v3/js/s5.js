/* Scene 05, 地域とともに: Tokyo Bay in the low gold of the day. It comes down into the picture from K.M.RISE0, rests from 39.0 (K.M.REST) and repeats exactly every 40 s.

   From back to front: sky, sun, clouds | Mt Fuji | the far shore | the bay bridge with its traffic | the city across the harbour | the monorail | our shore: the Sanpou depot, Tokyo Tower,
   ferris wheel, container quay | the airport on its own island | water bus and tug | the deck, one carriageway of two lanes, all of it to the right. Every 20 s an airliner takes off: FLEET.

   S.s5(t, T) may be called at any time from the map's first sight on (26.6; S.s5.water says so to s4.js). Until K.M.FULL5 it draws only what lies on the
   open water (gulls, piers, marks) and lays it over the map's sea, which has the same colour; from then on it paints the whole picture.

   Everything that stands is one entry of ART, baked once (F2W) and stamped. Everything that moves runs on U = 0..1, the place in the 40 s
   loop, through whole numbers of turns, so the picture at T and at T + 40 are the same picture. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, P = K.port, mix = E.mix, TAU = Math.PI * 2, MATS = K.MAT.sage, S = root.F2S = root.F2S || {}, JOBS = root.F2W = root.F2W || [];
  var LOOP = 40, REST = M.REST, SKYLOW = "#f0b983", CREAM = "#f8e5b6", LOWAIR = "#efdccb", TOP = "#1a69b4", WATER0 = "#6fa9bd";
  var LAP = 0, U = 0;                                                      /* place in the loop, set at the start of every picture */
  function wave(n, ph) { return Math.sin(TAU * (n * U + ph)); }   /* n whole turns a loop */

  /* where things stand. Our shore stands on 664, the airport on 636 (its runway 659, its quay 668: above the page's two buttons), the city across the harbour on 652.
     An upright picture has its own places: from the left the end of the terminal with the control tower, the depot, the Tower */
  var WIDEL = { air: 0, quay: [1090, 2035], wheel: 1830, depot: 1175, tower: 1660, harbour: 2035, city: 0, fuji: 0, bridge: 0, lift: 602 }, TALLL = { air: 355, quay: [1338, 2240], wheel: 2020, depot: 1348, tower: 1814, harbour: 2240, city: 150, fuji: 350, bridge: 175, lift: 870 };
  function at() { return V.tall ? TALLL : WIDEL; }
  /* the wheel stands to the right of the Tower, whole or not at all: a phone's picture ends before it */
  function wheel() { return V.tall && V.W < 900 ? 0 : at().wheel; }
  var WHEEL = 87, LAND = 664, FIELD = 636, ISLE = 945, FAR = 652, BEAM = 602;

  /* a long flat lens on the water: pointed at both ends, h high in the middle */
  function lens(x, y, w, h, col) {
    var g = E.ctx; g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + w * .3, y - h * .66, x + w * .62, y - h * .66, x + w, y); g.bezierCurveTo(x + w * .72, y + h * .66, x + w * .34, y + h * .66, x, y); g.fill();
  }

  /* ================================================== the still drawings ================================================== */
  /* THE BAY BRIDGE: a suspension bridge with a truss deck, the low sun between its two towers; to the right it comes down on slender piers and goes in behind a few low pale houses close to the depot, so that the water after the runway, where the airliners climb, stays open */
  var BR = { A: 80, B: 600, D: 468, top: 318, R0: 690, S: .25, END: 1084 };
  /* from R0 on the deck runs down to the shore in one easy slope: how far it has come down at x. END = where it goes in behind the first house */
  function fall(x) { var z = Math.max(0, x - BR.R0); return z < 120 ? BR.S * z * z / 240 : BR.S * (z - 60); }
  /* the landing: a small quiet quarter in the haze, hardly a window; its first house hides the end of the deck */
  function landing() {
    [[1140, 42, 82, 2], [1078, 40, 116, 0], [1112, 34, 96, 1]].forEach(function (q) {
      var c = ["#cdc5da", "#d8cbd6", "#c2bcd6"][q[3]], d = mix(c, "#8f8bb6", .5), l = mix(c, "#fdf1de", .55), x = q[0], w = q[1], y = 652 - q[2], i;
      E.rect(x, y, w, q[2], c); E.rect(x + w * .8, y, w * .2, q[2], d); E.rect(x - 2, y - 3, w + 4, 4, l); E.rect(x + w * .8, y - 3, w * .2 + 2, 4, c);
      if (q[3] < 2) { E.rect(x + 7, y - 13, 15, 10, c); E.rect(x + 18, y - 13, 4, 10, d); E.rect(x + 7, y - 14, 15, 2.6, l); }
      for (i = 0; i < 4 - q[3]; i++) E.rect(x + 6, y + 12 + i * 18, w * .62, 5, mix(c, d, .62));
    });
  }
  function bridge(x0, x1) {
    var z1 = x1; x1 = Math.min(x1, BR.END + 8);
    var A = BR.A, B = BR.B, D = BR.D, top = BR.top, lit = "#fdf1de", body = "#bdb0c8", shade = "#7d7bae", hang = "#cdbfcd", x, i, y, q, side = 176;
    function pierOf(x, w) { var u = D + 15 + fall(x); E.rect(x - w / 2, u, w, 650 - u, body); E.rect(x - w / 2, u, 3, 650 - u, lit); E.rect(x + w / 2 - 4, u, 4, 650 - u, shade); E.rect(x - w / 2 - 5, u, w + 10, 7, body); E.rect(x + w / 2 - 2, u, 7, 7, shade); E.rect(x - w / 2 - 6, 640, w + 12, 8, shade); }
    for (x = A - side - 640; x < A - side + 5; x += 160) if (x > x0 && x < x1) pierOf(x, 12);
    for (x = B + side; x < Math.min(x1, BR.END - 30); x += 160) if (x > x0) pierOf(x, 12);
    /* hangers, 20 apart, along the cable's curve */
    for (x = A + 20; x < B - 8; x += 20) { q = (x - A) / (B - A); y = top + 8 + (D - top - 22) * 4 * q * (1 - q); if (D - y > 6) E.rect(x - 1.1, y, 2.2, D - y, hang); }
    for (i = 20; i < side - 20; i += 20) { q = i / side; y = top + 8 + (D - top - 8) * q * (1.22 - .22 * q); E.rect(A - i - 1.1, y, 2.2, D - y, hang); E.rect(B + i - 1.1, y, 2.2, D - y, hang); }
    function cable(a, y0, b, y1, low) { E.line("M" + a + " " + y0 + "Q" + (a + b) / 2 + " " + low + " " + b + " " + y1, body, 4.2, "butt"); E.line("M" + a + " " + (y0 - 1.2) + "Q" + (a + b) / 2 + " " + (low - 1.2) + " " + b + " " + (y1 - 1.2), lit, 1.8, "butt"); }
    cable(A, top + 6, B, top + 6, D * 2 - top - 36); cable(A, top + 6, A - side, D, (top + D) / 2 + 14); cable(B, top + 6, B + side, D, (top + D) / 2 + 14);
    /* the towers: a slender column in three steps, saddle on top, a wide foot in the water */
    [A, B].forEach(function (c) {
      E.rect(c - 26, 634, 52, 16, body, 2); E.rect(c + 8, 634, 18, 16, shade, 2); E.rect(c - 28, 632, 56, 5, lit, 1);
      E.poly([[c - 8, top], [c + 8, top], [c + 13, 634], [c - 13, 634]], body); E.poly([[c - 8, top], [c - 4, top], [c - 8, 634], [c - 13, 634]], lit); E.poly([[c + 3, top], [c + 8, top], [c + 13, 634], [c + 5, 634]], shade);
      for (y = top + 34; y < 620; y += 50) E.rect(c - 10, y, 20, 3, shade);
      E.rect(c - 12, top - 5, 24, 7, lit, 1.5); E.rect(c + 4, top - 5, 8, 7, shade, 1.5); E.rect(c - 1.4, top - 16, 2.8, 12, shade);
    });
    /* the truss deck: road on top, a zigzag between two chords, its shade below */
    var p = [], n = 0; for (x = Math.floor(x0 / 13) * 13; x <= x1 + 13; x += 13) p.push([x, (n++ % 2 ? D + 6 : D + 15) + fall(x)]);
    function band(y, h, col) { var a = [[x0, D + y + fall(x0)]], b = [[x0, D + y + h + fall(x0)]], x; for (x = BR.R0; x < x1; x += 12) if (x > x0) { a.push([x, D + y + fall(x)]); b.unshift([x, D + y + h + fall(x)]); if (x > BR.R0 + 120) break; } a.push([x1, D + y + fall(x1)]); b.unshift([x1, D + y + h + fall(x1)]); E.poly(a.concat(b), col); }
    band(4, 12, mix(body, shade, .5)); E.line(p, body, 2.2, "butt"); band(0, 5, lit); band(4.4, 2.4, body); band(14, 4, shade); if (z1 > BR.END) landing();
  }
  /* its traffic: the lane on our side, all of it to the left, against the way of our own road. [how far behind the one before, a lorry?, pale or slate]. The gaps are never the same twice and never under four
     lengths, so no two melt into one. 45 units a second; the row repeats every 1800 */
  var ROAD2 = (function () { var x = 0; return [[150, 0, 0], [168, 1, 1], [212, 0, 0], [96, 0, 1], [264, 1, 0], [184, 0, 1], [122, 0, 0], [246, 1, 1], [138, 0, 0]].map(function (q) { x += q[0]; return [x, q[1], q[2]]; }); })();
  function bridgeCars(dx) {
    var l = E.lay, end = Math.min(l.r, BR.END + dx - 4), g = E.ctx, w, x, y, N = 1800, z = Math.floor(l.l / N) * N - N;
    if (l.l < end) { g.save(); g.beginPath(); g.rect(l.l - 5, 430, end - l.l + 5, 110); g.clip(); ROAD2.forEach(function (q) { w = q[1] ? 21 : 13; for (x = E.mod(q[0] - N * U - z, N) + z; x < end; x += N) { if (x + w < l.l) continue;
      y = BR.D + fall(x - dx + w / 2) + .6; g.fillStyle = q[2] ? "#6b74a6" : "#fbf1ea"; if (q[1]) { g.fillRect(x + 6, y - 9, 15, 9); g.fillRect(x, y - 6.6, 5, 6.6); } else { g.fillRect(x, y - 4.4, 13, 4.4); g.fillRect(x + 2.6, y - 7.4, 7.6, 3.2); } } }); g.restore(); }
    /* the towers' red lamps, slow and never together */
    [BR.A, BR.B].forEach(function (c, i) { P.beacon(c + dx, BR.top - 17, 2.8, U * LOOP, .2 + .5 * i); });
  }
  /* a kit cloud far down in the sky: the same outline in the same warm light, drawn a little toward the air around it */
  function farCloud(w, i, air, a) { K.cloud(0, 0, w, i, "gold"); var g = E.ctx; g.globalCompositeOperation = "source-atop"; g.fillStyle = E.rgba(air, a); g.fillRect(-10, -w, w + 20, w + 20); g.globalCompositeOperation = "source-over"; }
  function cloudBox(w) { return [-6, -.31 * w, w + 12, .33 * w]; }

  /* Mt Fuji stands in the warm air over the bay: toward its foot it takes on the colour of the low sky */
  function fuji() {
    K.fuji(900, 652, 1470, 416, "gold"); var g = E.ctx; g.globalCompositeOperation = "source-atop"; g.fillStyle = E.vgrad(420, 652, [[0, E.rgba("#e7b69c", 0)], [.5, E.rgba("#e7b69c", .14)], [1, E.rgba("#efbf92", .55)]]); g.fillRect(160, 220, 1484, 440); g.globalCompositeOperation = "source-over";
  }

  /* the far shore: low wooded hills, and the town on them */
  function shore() { K.ridge(-980, 1010, 650, 44, "#a3a9c9", 4, "gold", true); E.rect(-960, 622, 1900, 28, mix("#a3a9c9", C.steel, .17)); K.cityRow05("left"); }

  function townAir() { return { air: mix(SKYLOW, "#ffffff", .2), t: .03, foot: false }; }
  /* one shadow for a whole group on the quay's coping: a flat shape thrown to the right, so it begins and ends on a slant, never with an upright edge */
  function cast(x0, x1, over) { E.poly([[x0, 664], [x1, 664], [x1 + over, 669], [x0 + 16, 669]], E.rgba(C.navy, .2)); }

  /* THE CITY across the harbour, on its own quay: [x, w, h, family, mat, crown, seed]. High blocks in the haze behind, the street in front of them, two landmark towers, a building going up */
  var BLOCKS = [[2178, 82, 226, "ribbon", "slate", "cube", 7], [2404, 112, 306, "glass", "sage", "plant", 3], [2506, 122, 232, "offices", "pale", "mast", 10], [2618, 104, 276, "flats", "cream", "tank", 6], [2710, 116, 322, "glass", "slate", "chill", 2], [2820, 108, 238, "ribbon", "cream", "drum", 5]];
  var ROWS = [[2360, 96, 148, "flats", "slate", "stair", 8], [2468, 112, 164, "ribbon", "cream", "cube", 4], [2592, 78, 116, "shop", "clay", "drum", 5], [2682, 116, 176, "flats", "pale", "tank", 8], [2806, 104, 134, "offices", "sage", "garden", 9]];
  function farQuay(x0, x1) { E.rect(x0, FAR, x1 - x0, 13, "#9791b2"); E.rect(x0, FAR, x1 - x0, 3, "#efe2cf"); E.rect(x0, FAR + 9, x1 - x0, 4, C.concD); }
  var HAZE = "#c6bccb";
  function city() {
    var far = [mix("#a5a9ca", HAZE, .3), mix("#8f94bd", HAZE, .2)];
    farQuay(2170, 2940); K.farRow(2176, 2936, FAR, 120, 236, far, 14);
    K.cityParts.lay(BLOCKS, FAR, { air: HAZE, t: .2, foot: false }, ROWS);
    P.towerCraneStill(2262, FAR, 236); P.site(2280, FAR, 104, 170);
    K.cityParts.lay(ROWS, FAR, townAir()); P.beam(2170, 2940, BEAM, 52);
  }
  /* THE SKYLINE behind the depot, round the Tower and on to the city: x from the Tower's middle, feet on 664. Two layers in the haze, the far one paler and higher, and between them two landmark towers:
     the stone one left of the Tower, the glass one behind the container quay. It climbs toward the Tower from the left, keeps under its main deck, dips behind the wheel (its upper half turns before the sky)
     and rises again to the right. [x, w, h, crown] crown: 0 plant room, 1 two steps, 2 mast, 3 a slanted top, 4 plain with a parapet, 5 round */
  var SKYA = [[-316, 48, 176, 4], [-262, 36, 206, 2], [-220, 54, 188, 3], [-124, 42, 236, 1], [-74, 50, 176, 0], [4, 46, 196, 3], [58, 40, 162, 1], [118, 52, 128, 0], [186, 38, 146, 4], [246, 40, 184, 2], [292, 52, 232, 3], [350, 40, 268, 1], [470, 44, 246, 0], [520, 50, 206, 5]],
    SKYB = [[-298, 40, 168, 0], [-240, 48, 182, 1], [-108, 56, 142, 4], [-46, 42, 112, 0], [2, 54, 134, 5], [62, 46, 98, 0], [112, 60, 82, 4], [178, 44, 104, 1], [228, 50, 90, 0], [272, 46, 148, 4], [312, 58, 186, 0], [372, 40, 128, 1], [462, 58, 166, 4]],
    TONEA = ["#dbc8d3", "#c8b8ce", "#eedcd3"], TONEB = ["#bdb3d0", "#a19dc6", "#dccbd8"], STONE = -190, GLASS = 392;
  function hazy(l, c, win) {
    l.forEach(function (q, n) {
      var x = q[0], w = q[1], h = q[2], y = 664 - h, s = Math.round(w * .24), i, j, k = q[3], g = E.ctx;
      function b(x, y, w, h) { var s = Math.max(4, Math.round(w * .24)); E.rect(x, y, w, h, c[0]); E.rect(x + w - s, y, s, h, c[1]); E.rect(x, y, w - s, 3, c[2]); }
      if (k === 3) { E.poly([[x, y + 1], [x + w, y - w * .34], [x + w, y + 2], [x, y + 2]], c[0]); E.poly([[x + w - s, y - (w - s) / w * w * .34], [x + w, y - w * .34], [x + w, y + 2], [x + w - s, y + 2]], c[1]); }
      if (k === 5) { g.save(); g.beginPath(); g.ellipse(x + w / 2, y + 1, w / 2, w * .3, 0, Math.PI, TAU); g.clip(); E.rect(x, y - w, w, w + 2, c[0]); E.rect(x + w - s, y - w, s, w + 2, c[1]); g.restore(); }
      if (k === 1) { b(x + w * .16, y - 15, w * .62, 16); b(x + w * .32, y - 26, w * .32, 12); } if (k === 0) b(x + w * .18, y - 9, w * .44, 10); if (k === 2) { E.rect(x + w * .4, y - 38, 3, 38, c[1]); b(x + w * .22, y - 10, w * .5, 11); }
      b(x, y, w, h); if (k === 3 || k === 5) E.rect(x, y, w - s, 4, c[0]);
      if (k === 4) E.rect(x - 2, y - 2, w + 4, 4, c[2]);
      if (win) for (j = 0; j < 7; j++) for (i = 0; i < 3; i++) if ((i * 5 + j * 3 + n * 7) % 11 < 6) E.rect(x + 6 + i * (w - s - 9) / 3, y + 11 + j * 13, (w - s - 9) / 3 - 4, 5, (i * 3 + j * 5 + n) % 13 === 0 ? "#f3dcae" : c[1]);
    });
  }
  function skyline() {
    hazy(SKYA, TONEA); P.landmark(STONE, 664, 1, { air: HAZE, t: .34 }); hazy(SKYB, TONEB, true); P.landmark(GLASS, 664, 0, { air: HAZE, t: .22 });
    K.cityParts.lay([[438, 118, 92, "flats", "pale", "garden+rail", 5]], 664, { air: HAZE, t: .22, foot: false }, []);
  }
  /* beyond it, only for pictures wider than ENDS: the city goes down to low houses and trees */
  var BLOCKS2 = [[2930, 104, 216, "flats", "slate", "tank", 4], [3044, 112, 266, "offices", "clay", "mast", 3], [3176, 98, 196, "ribbon", "cream", "cube", 6]], ROWS2 = [[2926, 82, 118, "shop", "cream", "chill", 4], [3018, 112, 150, "offices", "pale", "stair", 5], [3140, 92, 112, "flats", "clay", "cube", 7], [3242, 104, 138, "flats", "sage", "tank", 2], [3358, 76, 84, "shop", "cream", "drum", 3]];
  function cityEnd() {
    farQuay(2930, 3700); K.farRow(2930, 3420, FAR, 70, 190, [mix("#a5a9ca", HAZE, .3), mix("#8f94bd", HAZE, .2)], 9); K.cityParts.lay(BLOCKS2, FAR, { air: HAZE, t: .2, foot: false }, ROWS2); K.cityParts.lay(ROWS2, FAR, townAir());
    K.hedge(3440, 3698, FAR, 26, 9, 1, "gold"); K.tree(3476, FAR, 22, 1, "gold"); K.tree(3560, FAR, 26, 0, "gold"); K.tree(3630, FAR, 20, 2, "gold"); P.beam(2930, 3700, BEAM, 52);
  }

  /* the low pale town between the skyline and our shore, with the monorail before it; and the far embankment that closes the channel between the two quays: a wall with a line of green, its foot just under the level of their tops */
  function townBack() {
    var o = at(), a = o.quay[0] - (V.tall ? 6 : 90), z = V.tall ? 2330 : 2200, g0 = V.tall ? 1286 : 920, g1 = o.quay[0] + 12; K.farRow(a, z, LAND, 34, 92, ["#a9a8ca", "#8f92bd"], 8); P.beam(V.tall ? 1040 : 690, z, BEAM, 62);
    if (!V.tall) { K.tree(952, 655, 15, 1, "gold"); K.tree(1046, 655, 19, 0, "gold"); K.tree(1070, 655, 14, 2, "gold"); } K.hedge(g0 + 4, g1 - 4, 655, V.tall ? 12 : 13, 6, 1, "gold");
    E.rect(g0, 654, g1 - g0, 20, "#aba5bf"); E.rect(g0, 654, g1 - g0, 3.4, "#f1e4d6"); E.rect(g0, 669, g1 - g0, 5, C.concD); for (var x = g0 + 26; x < g1; x += 44) E.rect(x, 658, 3, 11, "#938fb2");
  }

  /* the depot, and a small truck backed up to its door. The dock hall throws its shade on the office wall beside it: before that shade the white truck stands out. The shade ends 5 short of the sign and the window row.
     The truck fills the plain piece of wall between the door and the first window and covers neither */
  function depot(x) {
    /* its own ground shadow stays out: the whole group has one (cast) */
    E.clip("M" + (x - 42) + " 440H" + (x + 386) + "V663H" + (x + 378) + "V664H" + x + "V663H" + (x - 42) + "Z", function () { K.sanpou.depot(x, 664, { open: 1 }); });
    E.poly([[x + 78, 566], [x + 96, 580.7], [x + 96, 660], [x + 78, 660]], mix(C.white, C.whiteS, .82)); K.smallTruck(x + 66, 664, .29);
  }
  function quayCorner(x, y) { E.rect(x - 6, y + 7, 6, 23, C.concD); E.rect(x, y, 5, 7, C.concS); E.rect(x, y, 5, 3, C.white); E.rect(x - 40, y - 7, 6, 7, C.navy, 1); E.rect(x - 42, y - 9, 10, 4, C.navy, 2); }
  /* our shore: quay, depot, the park with the Tower in it, the wheel's legs */
  function ours() {
    var o = at(), q = o.quay, d = o.depot, w = o.tower; K.quay(q[0], q[1], LAND, { light: !V.tall }); quayCorner(q[1], LAND);
    K.hedge(d + 330, w + 100, LAND, 22, 6, 1, "gold"); if (wheel()) { P.ferrisWheelStill(wheel(), LAND, WHEEL); K.tree(wheel() + 76, LAND, 16, 1, "gold"); K.hedge(wheel() - 84, wheel() - 54, LAND, 13, 3, 1, "gold"); } if (!V.tall) { K.hedge(1124, d + 4, LAND, 15, 4, 1, "gold"); K.tree(1146, LAND, 17, 2, "gold"); } cast(d, d + 378, 7); depot(d);
    if (!V.tall) { K.tree(d + 396, LAND, 19, 0, "gold"); K.tree(w + 96, LAND, 21, 2, "gold"); K.tower(w, LAND, high()); } else K.tree(w + 92, LAND, 19, 2, "gold");
  }

  /* THE AIRPORT, on its own reclaimed island: baked in three pieces (the middle one with terminal and control tower; the hangar; the far end, for wide pictures only), and what stands before the vehicles in pieces of its own */
  function isle(x0, x1, end) { K.quay(x0, x1, FIELD + P.APRON, { end: false }); P.apron(x0, end ? x1 - 5 : x1, FIELD); if (end) quayCorner(x1, FIELD + P.APRON); }
  var CTRL = 712;      /* no airliner stands before the terminal: that ground belongs to the one that rolls */
  function field() { isle(V.tall ? 36 : -250, ISLE, true); K.hedge(790, 930, FIELD, 15, 3, 1, "gold"); P.controlTower(CTRL, FIELD, undefined, 1.2); P.terminal(60, FIELD); P.bridge(110, FIELD + 5); }
  /* the fire and service station at the island's end: its door is on its left side, where the vehicles drive in */
  function station(x, y) {
    E.poly([[x, y], [x + 116, y], [x + 122, y + 4], [x + 10, y + 4]], E.rgba(C.navy, .2));
    E.rect(x, y - 38, 116, 38, C.white); E.rect(x + 94, y - 38, 22, 38, C.whiteS); E.rect(x - 3, y - 42, 122, 7, C.steel); E.rect(x - 3, y - 42, 122, 2.6, C.steelL); E.rect(x + 94, y - 42, 25, 7, C.navy);
    [8, 37].forEach(function (d) { E.rect(x + d, y - 27, 25, 27, C.navy); E.rect(x + d + 3, y - 24, 19, 24, C.warm); E.rect(x + d + 3, y - 24, 19, 5, mix(C.warm, C.box, .4)); E.rect(x + d + 5, y - 12, 15, 9, C.fork, 1.5); E.rect(x + d + 7, y - 17, 8, 6, C.steel, 1); });
    for (var i = 0; i < 3; i++) { E.rect(x + 68 + i * 15, y - 27, 11, 9, i === 1 ? C.warm : C.glassS, 1); } E.rect(x + 70, y - 12, 10, 12, C.steel); E.rect(x + 86, y - 12, 22, 3, C.whiteS);
    E.rect(x + 78, y - 58, 24, 16, mix(C.white, C.whiteS, .3)); E.rect(x + 76, y - 60, 28, 3.4, C.steel); E.rect(x + 82, y - 54, 16, 6, C.glassS, 1); E.rect(x + 20, y - 62, 2.8, 21, C.steel); E.rect(x + 14, y - 58, 15, 2.8, C.steel);
  }
  function fieldFront() { station(802, FIELD + 7); P.mast(42, FIELD + 2, 104); P.mast(796, FIELD + 4, 88); }
  function hangarFront() { P.hangar(-236, FIELD + 7); }
  function fieldLeft() {
    isle(-1700, -244, false); K.hedge(-1640, -1270, FIELD, 22, 12, 1, "gold"); P.hangar(-560, FIELD); P.hangar(-860, FIELD); P.mast(-590, FIELD + 2, 112); P.mast(-1010, FIELD + 2, 112);
    P.planeSide(-960, FIELD + 6, .9, { i: 3 }); P.containers(-1230, FIELD + 5, 3, 3, 8, 34, 13); P.mast(-1250, FIELD + 2, 100);
  }

  /* a pier of the deck, with the dark band that the tide leaves above its foot */
  function pier() { K.pier(0, 900, 1290); E.rect(-40, 1256, 14, 26, mix(C.conc, C.concD, .42)); E.rect(-26, 1256, 50, 26, mix(C.concS, C.concD, .5)); E.rect(24, 1256, 16, 26, mix(C.concD, C.under, .35)); }

  /* the Tower: 555 high; 520 on upright pictures, where its tip has to stay below the page's buttons */
  function high() { return V.tall ? 520 : 555; }
  function tower() { K.tower(0, 0, high()); }
  /* [box, draw, which offset of at() it stands with] */
  var ART = {
    fuji: [[160, 228, 1484, 428], fuji, "fuji"],
    town: [[-730, 520, 1748, 146], shore],
    far: [[1000, 590, 940, 60], function () { K.ridge(1000, 1930, 650, 34, "#b9b1c6", 9, "gold", true); }],
    bridge: [[-740, 298, 1936, 356], function () { bridge(-740, 1260); }, "bridge"],
    city: [[2168, 270, 768, 396], city, "city"],
    skyline: [[-330, 280, 906, 392], skyline, "tower"],
    back: [function () { return V.tall ? [1034, 560, 1300, 120] : [686, 560, 1518, 120]; }, townBack],
    ours: [function () { return V.tall ? [1326, 470, 926, 232] : [1080, 98, 966, 604]; }, ours],
    field: [function () { return V.tall ? [36, 386, ISLE - 28, 316] : [-250, 386, ISLE + 258, 316]; }, field, "air"],
    front: [function () { return V.tall ? [20, 520, 910, 130] : [-246, 520, 1176, 130]; }, function () { if (!V.tall) hangarFront(); fieldFront(); }, "air"],
    pier: [[-172, 896, 380, 416], pier],
    /* only for pictures wider than ENDS */
    left: [[-1700, 520, 1452, 182], fieldLeft, "air"],
    bridgeL: [[-1700, 460, 962, 194], function () { bridge(-1700, -738); }],
    farL: [[-2500, 560, 1940, 90], function () { K.ridge(-2540, -572, 648, 66, "#a3a9c9", 12, "gold", true); }],
    end: [[2928, 370, 774, 296], cityEnd, "city"]
  };
  var ENDS = 2600, EXTREME = ["left", "bridgeL", "farL", "end"];
  /* clouds: [key, x, base y, width, outline, how far it drifts to each side, phase, tint, how much of it]. One slow sine a loop, the near white ones faster than the pale far ones. Wide pictures, phones and
     upright tablets each have their own sky */
  var SKY = {
    wide: [["b1", -650, 404, 360, 2, 30, 0, LOWAIR, .25], ["b2", 2215, 262, 380, 3, 30, .62, "#c3dbe4", .2], ["b3", 520, 296, 230, 2, 30, .38, "#d9e0dc", .2], ["b6", 3130, 330, 340, 1, 30, .2, LOWAIR, .4], ["c1", -40, 128, 330, 1, 50, .57], ["c2", 1872, 206, 270, 2, 50, .81], ["c3", 1110, 132, 200, 3, 50, .11], ["c5", 2700, 152, 290, 0, 50, .43]],
    tall: [["b4", 1080, -244, 440, 3, 30, 0], ["c4", 1625, -205, 270, 1, 50, .38], ["b7", 1462, 262, 236, 2, 26, .15, "#cfdde8", .22]],
    tablet: [["c4", 1640, -18, 270, 1, 50, .38]]
  };
  function clouds() { return SKY[V.tall ? V.W >= 900 ? "tablet" : "tall" : "wide"].filter(whole); }
  /* a cloud is in the picture with at least 40 % of its width over all of its drift, or it is not in this picture at all: worked out from the frame's width, so it holds for every screen */
  function whole(c) { var m = V.tall ? 1480 : 1080, h = V.W / 2 / scale(), w = c[3]; return [c[1] - c[5], c[1] + c[5]].every(function (x) { return Math.min(m + h, x + w) - Math.max(m - h, x) >= .4 * w; }); }


  /* THE AIR: the scene's four soft fills (sky, glow round the sun, far water, the sun's light on it) are kept as small bitmaps and stretched. Filled live, the graphics card
     meets each of them for the first time in the fastest part of the rise and stops the film there for an eighth of a second. They are made by the processor
     (willReadFrequently), so making them does not stop it either. air(name) gives the bitmap; q = its pixels per unit */
  var BANDS = [[0, TOP], [.26, "#3f8ecb"], [.48, "#7cb8dd"], [.63, "#b3cbe1"], [.75, "#e2d0d6"], [.87, "#f6cfb0"], [1, SKYLOW]];
  var AIR = {
    sky: [4, 640, 1, function (g) { var a = g.createLinearGradient(0, 0, 0, 632); BANDS.forEach(function (s) { a.addColorStop(s[0], s[1]); }); g.fillStyle = a; g.fillRect(0, 0, 4, 640); }],
    skyt: [4, 970, 1, function (g) { var a = g.createLinearGradient(0, 0, 0, 962); BANDS.forEach(function (s) { a.addColorStop(s[0], s[1]); }); g.fillStyle = a; g.fillRect(0, 0, 4, 970); }],
    glow: [2000, 1330, .4, function (g) {   /* written pixel by pixel, the last fraction of each alpha settled by chance: as a gradient fill its thin outer part fell in single steps, a fan of faint arcs in the plain sky */
      glowRows(532); g.putImageData(halo.D, 0, 0); halo = null;
    }],
    bay: [4, 260, 1, function (g) { var a = g.createLinearGradient(0, 0, 0, 260); [[0, WATER0], [.28, "#48a0b9"], [1, C.sea]].forEach(function (s) { a.addColorStop(s[0], s[1]); }); g.fillStyle = a; g.fillRect(0, 0, 4, 260); }],
    gold: [1240, 124, .5, function (g) { g.scale(1, .2); var a = g.createRadialGradient(620, 0, 0, 620, 0, 620); a.addColorStop(0, E.rgba("#f2ce9e", .95)); a.addColorStop(.35, E.rgba("#f6dcb6", .55)); a.addColorStop(.6, E.rgba("#def0dc", .3)); a.addColorStop(1, E.rgba("#d2eee2", 0)); g.fillStyle = a; g.fillRect(0, 0, 1240, 620); }]
  }, made = {};
  /* the glow's pixels are worked out a few rows at a time (JOBS): all in one go they took 11 ms on a desktop and 30 on a slow phone, and the film missed two pictures at 28.7 */
  var halo = null;
  function glowRows(to) {
    var W = 800, H = 532; if (!halo) halo = { D: new ImageData(W, H), r: E.rng(7), y: 0 };
    /* cream at the sun, then pale peach, rose, lilac, and only then the sky's blue. A warm colour laid half thick over blue is grey, so the glow stays nearly solid until it has reached the lilac, and lilac over blue
       is a clear blue again. Below the sun, where the sky itself is peach, it keeps to rose and peach */
    var d = halo.D.data, r = halo.r, S = [[0, 255, 246, 228], [.09, 255, 241, 222], [.15, 255, 222, 204], [.22, 246, 206, 214], [.31, 210, 198, 238], [1, 192, 204, 250]], LOW = [252, 212, 192], x, y, q, i, t, n = halo.y * W * 4, j, v;
    for (y = halo.y; y < to; y++) for (x = 0; x < W; x++, n += 4) { q = Math.sqrt((x + .5 - 400) * (x + .5 - 400) + (y + .5 - 400) * (y + .5 - 400)) / 400; if (q >= 1) continue; for (i = 0; q >= S[i + 1][0]; i++); t = (q - S[i][0]) / (S[i + 1][0] - S[i][0]); t = t * t * (3 - 2 * t); v = E.smooth(y, 420, 520) * E.smooth(q, .1, .3);
      for (j = 0; j < 3; j++) d[n + j] = E.lerp(S[i][1 + j] + (S[i + 1][1 + j] - S[i][1 + j]) * t, LOW[j], v); d[n + 3] = Math.floor(.97 * Math.exp(-Math.pow(q / .4, 3)) * 255 + r()); }
    halo.y = Math.max(halo.y, to);
  }
  function air(n) { var a = AIR[n], c = made[n], g; if (c) return c; c = made[n] = document.createElement("canvas"); c.width = Math.round(a[0] * a[2]); c.height = Math.round(a[1] * a[2]); g = c.getContext("2d", { willReadFrequently: true }); g.scale(a[2], a[2]); a[3](g); return c; }
  /* stretched with the plain filter: the "high" one is a shader of its own that nothing else in the film uses, so it would be the same hitch again */
  function lay(c, sx, sy, sw, sh, x, y, w, h) { var g = E.ctx, q = g.imageSmoothingQuality; g.imageSmoothingQuality = "low"; g.drawImage(c, sx, sy, sw, sh, x, y, w, h); g.imageSmoothingQuality = q; }
  function layAll(n, x, y, w, h) { var c = air(n); lay(c, 0, 0, c.width, c.height, x, y, w, h); }
  /* what carries on beyond a strip in one flat colour is drawn first and reaches 12 and more under it: two edges that only meet leave a dark hair line */
  /* a strip: one column of colours from y0 on, stretched over the whole width of the picture */
  function strip(n, y0, y1) { var c = air(n), l = E.lay, a = Math.max(0, Math.floor(l.t - y0) - 1), b = Math.min(c.height, Math.ceil(Math.min(l.b, y1) - y0) + 1); if (b > a) lay(c, 1, a, 2, b - a, l.l - 2, y0 + a, l.r - l.l + 4, b - a); }

  function scale() { return M.B5(); }
  function boxOf(k) { var b = ART[k][0]; return typeof b === "function" ? b() : b; }
  function offOf(k) { return ART[k][2] ? at()[ART[k][2]] : 0; }
  /* fn drawn as if the whole world were in view: the kit leaves out what E.lay says is not seen */
  function unseen(fn) { return function () { var l = E.lay, a = l.l, b = l.r, c = l.t, d = l.b; l.l = l.t = -1e5; l.r = l.b = 1e5; try { fn(); } finally { l.l = a; l.r = b; l.t = c; l.b = d; } }; }
  function still(k) { return E.art("s5-" + k + (V.tall ? "-t" : ""), boxOf(k), scale(), unseen(ART[k][1])); }
  function towerArt() { return E.art("s5-tower-t", K.towerBox(0, 0, high()), scale(), tower); }
  function cloudArt(c) { return E.art("s5-" + c[0], cloudBox(c[3]), scale(), function () { if (c[7]) farCloud(c[3], c[4], c[7], c[8]); else K.cloud(0, 0, c[3], c[4], "gold"); }); }
  /* stamps a still drawing if any of it is in the picture; what is never in this picture is never baked */
  function put(k, x, y) { var b = boxOf(k), l = E.lay; x = (x || 0) + offOf(k); y = y || 0; if (b[0] + x > l.r || b[0] + b[2] + x < l.l || b[1] + y > l.b || b[1] + b[3] + y < l.t) return; E.put(still(k), x, y); }
  function shows(x0, x1) { var c = V.tall ? 1480 : 1080, h = V.W / 2 / scale() + 20; return x1 > c - h && x0 < c + h; }
  function job(fn) { JOBS.push({ scene: "s5", fn: fn }); }
  function ahead(fn) { job(function () { E.place(scale(), 0, 0, unseen(fn)); }); }

  Object.keys(ART).forEach(function (k) { job(function () { var b = boxOf(k), o = offOf(k); if (EXTREME.indexOf(k) >= 0 && V.W <= ENDS) return; if (k === "pier" || shows(b[0] + o, b[0] + b[2] + o)) still(k); }); });
  [100, 190, 280, 360, 450].forEach(function (y) { job(function () { if (!made.glow) glowRows(y); }); });
  Object.keys(AIR).forEach(function (n) { job(function () { if (n !== (V.tall ? "sky" : "skyt")) layAll(n, 0, 0, 1, 1); }); });
  job(function () { if (V.tall) towerArt(); });
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (i) { job(function () { var c = clouds()[i]; if (c) cloudArt(c); }); });
  ahead(function () { K.truck(0, 860, size(1), { speed: 250 }); });
  [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { ahead(function () { motor(CARS[i][1], 0, NEAR, size(0)); if (LEFT[i]) motor(LEFT[i][1], 0, BACK, size(0) * .9); }); });
  ahead(function () { P.planeSide(0, 0, big(), { i: 0 }); });
  ahead(function () { P.monorail(0, 0, 1); P.jetFar(0, 0, 1, 0); }); ahead(function () { P.freighterTop(0, 0, V.tall ? .9 : 1.1, 0, 0); }); ahead(function () { if (wheel()) P.ferrisWheel(0, 0, WHEEL, 0, false); K.waterBus(0, 0, BUS, 0); P.tugBoat(0, 0, .8, 0); });
  ahead(function () { K.forklift(0, 0, { k: .4, load: 0, bake: 1 }); K.forklift(0, 0, { k: .4, load: null, bake: 1 }); }); ahead(function () { P.car("train", 0, 0, .9); P.car("stairs", 0, 0, .9); }); ahead(function () { if (!V.tall || V.W >= 900) P.harbour(0, 0, 0, 1); }); ahead(function () { if (!V.tall) P.towerCraneLive(0, 0, 236, 0); });

  /* ================================================== the water ================================================== */
  /* marks on the open water below the deck: loose groups of one to four, no two alike, with whole stretches left calm: [x, y, w, turns, phase, dark] */
  var CALM = [[1240, 1180, 300, 90], [330, 1330, 330, 120], [2060, 1350, 320, 110], [880, 1660, 340, 110], [1720, 1780, 300, 130], [1180, 2060, 330, 120], [380, 2050, 330, 150], [1950, 2260, 340, 130], [1450, 2520, 300, 130], [700, 2560, 340, 140], [1130, 1790, 120, 70], [1680, 1605, 140, 45]];   /* the last two lie under gulls */
  function open(seed, x0, x1) {
    var r = E.rng(seed), o = [], row = 0, y, x, i, m, q, a, ph, n, w, X, Y;
    function calm(x, y) { return CALM.some(function (c) { var u = (x - c[0]) / c[2], v = (y - c[1]) / c[3]; return u * u + v * v < 1; }); }
    /* the piers stand at -900 + 720 i, 40 to each side of their middle. A mark (which slides 13 to each side) either shows well beside a shaft or keeps clear of it */
    function besidePier(X, w, Y) {
      var c = -900 + 720 * Math.round((X + w / 2 + 900) / 720), l = c - 40, e = c + 40; if (Y > 1310) return X;
      if (Y > 1265 ? X - 13 < c + 116 && X + w + 13 > c - 104 : X - 13 < e && X + w + 13 > l && (l - X - 13 < 34 && l - X > -13 || X + w - 13 - e < 34 && X + w - e > -13 || X > l && X + w < e)) { var g = Y > 1265 ? 122 : 40; return X + w / 2 < c ? c - g - 31 - w : c + g + 31; }
      return X;
    }
    for (y = 966; y < 3300; y += (y < 1200 ? 30 : 104) + r() * (y < 1200 ? 18 : 40), row++) for (x = x0 + (row % 2) * 300 + r() * 200; x < x1; x += 420 + r() * 420) {
      m = 1 + Math.floor(r() * 3.6); a = r() < .28; ph = r(); n = 2 + Math.floor(r() * 3); X = x; Y = y;
      for (i = 0; i < m; i++) {
        w = 50 + 140 * Math.pow(r(), 1.2); q = besidePier(X, w, Y);
        if (!calm(q + w / 2, Y) && !(Y < 1130 && q < 640 && q + w > 180) && !(Y < 1880 && q < 520 && q + w > 170) && !o.some(function (p) { return Math.abs(p[1] - Y) < 10 && p[0] < q + w + 40 && p[0] + p[2] > q - 40; })) o.push([q, Y, w, n, ph + i * .08, a]);
        X += -90 + r() * 200; Y += 12 + r() * 14;
      }
    }
    return o;
  }
  var OPEN = open(505, -720, 2860), OUTER = open(611, -2500, -1010).concat(open(612, 3010, 4500));      /* OUTER: the same water beyond it, for pictures wider than ENDS */
  /* larger calm places in the sea, lighter, with a gently waved edge: [x, y middle, w, h, phase, seed] */
  var POOL = [[1130, 1640, 620, 62, .15, 3], [1300, 2200, 760, 78, .55, 8], [240, 1590, 1180, 118, .8, 5], [1980, 1840, 640, 66, .35, 11], [1090, 1930, 1220, 128, .3, 14], [180, 2140, 900, 96, .6, 21], [1080, 2520, 1000, 120, .1, 17]].map(function (p) {
    var r = E.rng(p[5] * 97), N = 9, up = [], dn = [], i, u, e;
    for (i = 1; i < N; i++) { u = i / N; e = Math.pow(Math.sin(Math.PI * u), .7) * p[3] / 2; up.push([u * p[2] + (r() - .5) * 30, -e * (.62 + .5 * r())]); dn.unshift([u * p[2] + 26 + (r() - .5) * 30, e * (.62 + .5 * r())]); }
    var q = [[0, 0]].concat(up, [[p[2] + 26, 2]], dn), c = q.length, d = "M" + (q[0][0] + q[1][0]) / 2 + " " + (q[0][1] + q[1][1]) / 2;
    for (i = 1; i <= c; i++) { var a = q[i % c], b = q[(i + 1) % c]; d += "Q" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " " + ((a[0] + b[0]) / 2).toFixed(1) + " " + ((a[1] + b[1]) / 2).toFixed(1); }
    p[6] = d + "Z"; return p;
  });
  /* broad quiet patches of deeper and lighter water: [x, y, w, h, 0 deep / 1 light, phase] */
  var PATCH = [[-560, 1010, 760, 30, 0, .1], [700, 990, 460, 20, 1, .4], [940, 1062, 820, 34, 0, .7], [1560, 1016, 620, 24, 1, .2], [2120, 1070, 640, 30, 0, .5], [-120, 1102, 520, 24, 1, .9], [260, 1230, 900, 40, 0, .3], [1500, 1290, 760, 34, 1, .6],
    [560, 1420, 620, 30, 1, .15], [1180, 1560, 820, 40, 0, .8], [120, 1700, 560, 28, 1, .35], [600, 1960, 900, 44, 0, .05], [1700, 2080, 760, 36, 0, .65], [200, 2280, 700, 34, 1, .25], [1200, 2360, 820, 40, 0, .9], [1000, 2700, 760, 38, 1, .4], [1300, 3000, 700, 38, 0, .1]];
  var PATHLOW = "#7fcad4", DEEP = mix(C.sea, C.steel, .2), SOFT = mix(C.sea, C.shallow, .36), LIGHT = mix(C.sea, C.shallow, .62), DARKMARK = mix(C.sea, C.steel, .3);
  /* the gulls over the water between the map and the bay: one flock, one direction. [x, y at 37.0, size, beat's own offset], from the largest, the nearest to us, up to the smallest, far ahead:
     a slanting line that points at the gap in the bridge. The last three fly the same way further off, for wide pictures, clear of the two buttons (stage x 180 to 804). Each flies along HEAD and its own small turn from it (the last number), at 110 a second.
     They are in the picture from 36.0 to 37.3 only: the offsets put seven of them in the middle of their beats then, a third of a beat apart, while two glide */
  var HEAD = .34, GULLS = [[1130, 2210, 1.7, .7, .02], [1232, 2050, 1.42, .77, -.05], [1322, 1948, 1.2, .64, .04], [1418, 1812, 1.04, .2, -.02], [1492, 1722, .92, .73, .06], [1462, 2010, 1.1, .67, -.06], [1612, 1905, 1.32, .66, .05], [1716, 1752, 1.05, .74, -.04], [1806, 1668, .9, .25, .03]];
  /* and one coastal freighter, the map's little ship seen from near, on the same way up the coast. It lies in the moving water: across the middle of the picture at 36.2 to 36.8, gone under the lower edge before the quay
     is in it. [x, y at 36.5, size] */
  var COASTER = 1.12;
  function coaster(T) { var p = V.tall ? [1290, 2400, .9] : [690, 1930, 1.1], d = 46 * (T - 36.5), x = p[0] + d * Math.cos(COASTER), y = p[1] - d * Math.sin(COASTER); if (T > 38 || y - 560 > E.lay.b || !E.seen(x - 420, 700)) return; P.freighterTop(x, y, p[2], -COASTER, T); E.tag("s5-coaster", x - 90 * p[2], y - 150 * p[2], 180 * p[2], 300 * p[2], "move", "gulls"); }

  /* Until K.M.SLIDE1 all of this slides in beside the map, whose last land lies just left of the place that ends at the frame's left edge. So nothing
     on the open water may cross that edge at rest: edge(x) keeps such things out for good, and nothing lies on the land or is switched on when the slide ends (the broad
     patches right under the deck are cut at it: they come into view when that edge is already at the frame's own) */
  function edge() { return (V.tall ? 1480 : 1080) - V.W / 2 / M.B5(); }
  function openWater(T) {
    var l = E.lay, L = edge(), g = E.ctx, x, i, y, b; if (l.t < 960) deckShade(T < M.FULL5 ? L : l.l);
    g.save(); g.beginPath(); g.rect(Math.max(l.l, L), l.t, l.r - l.l, l.b - l.t); g.clip();
    PATCH.forEach(function (p) { if (p[1] > 1080 && p[0] < L + 20) return; x = p[0] + 16 * wave(1, p[5]); if (E.seen(x, p[2]) && p[1] < l.b + 40 && p[1] > l.t - 40) lens(x, p[1], p[2], p[3], p[4] ? LIGHT : DEEP); });
    g.restore();
    POOL.forEach(function (p) { if (p[0] < L + 30 || p[1] - 50 > l.b || p[1] + 50 < l.t) return; x = p[0] + 14 * wave(1, p[4]); if (E.seen(x, p[2] + 30)) E.at(x, p[1], 1, 0, function () { E.fill(p[6], SOFT); }); });
    (V.W > ENDS ? OPEN.concat(OUTER) : OPEN).forEach(function (m) { if (m[0] < L + 16 || m[1] > l.b + 6 || m[1] < l.t - 6) return; x = m[0] + 13 * wave(m[3], m[4]); if (E.seen(x, m[2])) K.mark(x, m[1], m[2], m[5] ? DARKMARK : C.mark); });
    /* the sun's path goes on in front of the deck, broken into fewer and broader pieces */
    SUNLOW.forEach(function (m) { x = m[0] + 12 * wave(m[3], m[4]); if (m[0] > L + 14 && E.seen(x, m[2]) && m[1] > l.t - 6 && m[1] < l.b + 6) lens(x, m[1], m[2], 6.4, m[5] > 0 ? mix(PATHLOW, "#f9e9c0", m[5]) : mix(PATHLOW, C.mark, Math.min(1, -m[5]))); });
    for (i = -2; i < 8; i++) if (-900 + i * 720 + 90 > L) put("pier", -900 + i * 720, 0);
    if (T < REST) coaster(T); if (T < REST) for (i = 0; i < GULLS.length; i++) { b = GULLS[i]; var hd = HEAD + b[4]; y = 110 * (T - 37); x = b[0] + y * Math.sin(hd); y = b[1] - y * Math.cos(hd); if (b[0] < L + 60 || y > l.b + 60 || y < l.t - 60 || !E.seen(x - 50, 100)) continue; K.gull(x, y, b[2] * 1.2, T / 2.5 + b[3], hd - Math.PI / 2); E.tag("s5-gull" + i, x - 26 * b[2], y - 18 * b[2], 52 * b[2], 36 * b[2], "move", "gulls"); }
  }
  /* the sun's path: [x, y, w, turns, phase, how bright] */
  var SUN = [[368, 648, 74], [340, 654, 104], [376, 661, 60], [318, 669, 170], [352, 678, 92], [296, 688, 196], [348, 699, 128], [286, 711, 150], [330, 724, 222], [268, 738, 170], [340, 753, 190], [262, 769, 252], [370, 786, 150], [250, 804, 226]].map(function (m, i) { return [m[0], m[1], m[2], 2 + (i * 5) % 6, (i * .37) % 1, 1 - i * .028]; });
  /* below the deck the path runs on a little way, narrower and paler, in pieces of all lengths with wider and wider gaps, and has died away before 1440 */
  var SUNLOW = [[262, 945, 214], [330, 962, 300], [204, 991, 118], [352, 1003, 170], [250, 1038, 356], [398, 1058, 92], [286, 1096, 196], [226, 1149, 260], [372, 1166, 84], [300, 1236, 148], [246, 1318, 210], [338, 1424, 96]].map(function (m, i) { return [m[0], m[1], m[2], 2 + (i * 3) % 5, (i * .29) % 1, .92 - i * .1]; });
  /* marks on the bay between the shore and the deck */
  function bay(seed, x0, x1) { var r = E.rng(seed), o = [], y, x, row = 0; for (y = 658; y < 818; y += 13 + (y - 650) * .07, row++) for (x = x0 + (row % 2) * 170 + r() * 160; x < x1; x += 300 + r() * 260) { var w = 46 + (y - 650) * .35 + r() * 40; if (y < 712 && x + w > 640 && x < 3290 || x + w > 190 && x < 560) continue; o.push([x, y, w, 2 + Math.floor(r() * 5), r()]); } return o.filter(function (m) { return m[1] < 720 || m[1] > 746; }); }
  var BAY = bay(77, -720, 2860), BAYOUT = bay(78, -2500, -900).concat(bay(79, 3040, 4500));   /* none in the water bus's lane: its foam would cut holes in them */

  function bayWater() {
    var l = E.lay, x;
    if (l.b < 640) return; E.rect(l.l, 880, l.r - l.l, l.b - 880, C.sea); strip("bay", 640, 900);
    /* the low sun lies on the far water */
    if (l.l < 1020) layAll("gold", -220, 640, 1240, 124);
    (V.W > ENDS ? BAY.concat(BAYOUT) : BAY).forEach(function (m) { x = m[0] + 9 * wave(m[3], m[4]); if (E.seen(x, m[2])) K.mark(x, m[1], m[2], "#8ac6cd"); });
    SUN.forEach(function (m) { x = m[0] + (4 + (m[1] - 640) * .06) * wave(m[3], m[4]); if (E.seen(x, m[2])) lens(x, m[1], m[2], 3.4 + (m[1] - 640) * .017, mix(CREAM, "#fdf8ee", E.clamp((m[5] - .6) * 2, 0, 1))); });
  }
  /* both quays stand in their own dark water */
  function feet(seed, x0, x1) { var r = E.rng(seed), o = [], x = x0, i = 0; while (x < x1) { o.push([x, 150 + r() * 180, i++ % 2 ? 5 : 9, r(), 2 + Math.floor(r() * 3)]); x += 170 + r() * 170; } return o; }
  var FOOT = feet(91, -1700, 3000);
  function footOf(x0, x1, y) {
    var l = E.lay, g = E.ctx, a = mix("#48a0b9", C.steel, .34); x0 = Math.max(x0, l.l - 10); x1 = Math.min(x1, l.r + 10); if (x1 <= x0) return; E.rect(x0, y - 2, x1 - x0, 8, a);
    g.save(); g.beginPath(); g.rect(x0, y - 4, x1 - x0, 30); g.clip(); FOOT.forEach(function (f) { var x = f[0] + 8 * wave(f[4], f[3]); if (x + f[1] > x0 && x < x1) lens(x, y + 6, f[1], f[2], a); }); g.restore();
  }
  /* the terminal's warm halls and the hangar's door lie on the water under the island as a few broken strokes */
  var GLINT = [[196, 714, 74], [214, 723, 52], [436, 713, 88], [452, 722, 60], [632, 714, 56], [-140, 714, 66], [300, 707, 40], [560, 707, 46], [758, 708, 40], [846, 716, 52], [60, 709, 44]].map(function (m, i) { return m.concat(3 + i % 3, i * .29 % 1); });
  /* what stands on our shore lies on the water before it, broken into strokes: the Tower's red, the depot's white wall and warm windows. [from its own x, y, w, colour] */
  var MIRROR = [["tower", -62, 703, 52, 0], ["tower", 6, 705, 58, 0], ["tower", -46, 712, 92, 0], ["tower", -24, 751, 66, 0], ["tower", -34, 760, 44, 0], ["depot", 88, 704, 96, 1], ["depot", 216, 706, 120, 1], ["depot", 130, 714, 150, 1], ["depot", 24, 709, 44, 2], ["depot", 172, 751, 104, 1], ["depot", 40, 717, 30, 2], ["depot", 226, 761, 62, 1]].map(function (m, i) { return m.concat(2 + i % 4, i * .37 % 1); }), MIRRORC = [mix("#f08a68", WATER0, .3), mix(C.white, WATER0, .38), "#f3dfaa"];
  function mirror(o) { MIRROR.forEach(function (m) { var x = o[m[0]] + m[1] + 6 * wave(m[5], m[6]); if (E.seen(x, m[3])) lens(x, m[2], m[3], m[2] > 740 ? 3.6 : 3.2, MIRRORC[m[4]]); }); }
  /* the deck's shade on the water in front of it */
  function deckShade(x0) { var l = E.lay, x, a = mix(C.sea, C.steel, .3); E.rect(x0, 916, l.r - x0, 22, a); for (x = Math.floor(l.l / 370) * 370 - 370; x < l.r; x += 370) lens(x + 12 * wave(2, x / 971), 938, 520, 15, a); }

  /* ================================================== what moves ================================================== */
  /* THE FLEET. Every 20 s an airliner takes off. While it climbs away the next one comes rolling in from the left, stops lined up at the end of the runway with its lamps on (51.7, seen from the nose to behind the wing)
     and stands five seconds until it is its turn; the line behind it reaches out of the picture at the left, so nothing ever begins inside it.
     Brakes off at 36.7, 56.7 ..; the wheels leave the runway at 42.5, 62.5 .. at world x at().lift, 220 units a second. In the air it gains 30 a second every second until it is out of the picture (about 380), never less.
     The nose comes up 11 degrees on the runway and stays there until the wheels are some 10 units clear (43.2), so the tail never comes near the ground; then it turns on, at most 25 degrees a second, into the climb.
     Wide pictures: 35 degrees over open water, one climb over the depot, clear above the Tower's lamp and out over the top. Upright ones: 40 degrees, the whole aircraft over the Tower's lamp, to the right of the page's
     buttons and out over the right edge */
  var EVERY = 20, LEAVE = 3.5, GAP = 400, GROUND = FIELD + 23, FLY = {};
  function big() { return 1.5; }                         /* the flying ones are nearer than the parked one, and larger: they are what the eye should follow */
  function flight() { var n = V.tall ? "tall" : "wide"; return FLY[n] || (FLY[n] = P.takeoff({ lift: at().lift, y: GROUND, a: V.tall ? 30 : 43.6, sky: 30, vr: 220, vmax: 390, nose: [1.7, 60, 480], turn: [90, V.tall ? 600 : 520], path: V.tall ? [[0, 520, .84]] : [[0, 500, .69], [480, 1040, .17]] })); }
  function fleet() {
    var f = flight(), c = U * LOOP + f.lift - LEAVE, m = Math.floor(c / EVERY), u = c - EVERY * m, t = U * LOOP, x0 = at().lift - f.run, up = E.smooth(u, 5, 15), n, x, q;
    function tag(p, x, y, up) { E.tag("s5-plane" + E.mod(p + 2 * LAP, 8), x - (up ? 62 : 90) * big(), y - 66 * big(), (up ? 116 : 172) * big(), (up ? 50 : 66) * big(), "move", "sky"); }     /* a climbing one: its nose is well over its wheels */
    for (n = 5; n >= 1; n--) { x = x0 - GAP * (n - up); if (!E.seen(x - 150, 300)) continue; P.planeSide(x, GROUND, big(), { i: 0, spin: x - x0, t: t, flap: .6, lamp: n === 1 }); tag(m + n, x, GROUND); }
    q = f(u); if (E.seen(q.x - 165, 330) && q.y > E.lay.t - 90) { P.planeSide(q.x, q.y, big(), { i: 0, pitch: q.pitch, gear: q.gear, flap: q.flap, air: q.air, h: q.h, spin: q.spin, t: t, lamp: true }); tag(m, q.x, q.y, q.h > 200); }
  }
  /* on the apron: stairs and baggage come from the hangar to the middle of the terminal, wait there clear of the airliner that stands lined up, and drive on into the service station, both while the runway is quiet */
  function apron() {
    var t = U * LOOP, a = at().air; if (!E.seen(a - 240, 1180)) return;
    P.car("stairs", a + P.way(t, -190, 330, 818, 5), FIELD + 2, .9); P.car("train", a + P.way(t, -210, 190, 806, 9), FIELD + 3, .92);
  }
  /* the monorail: from its station under the terminal's roof over the strait, behind the depot and through the Tower's feet to the city and back, once a loop. It turns round out of sight at both ends */
  function rail() {
    var o = at(), h = o.air + 440, r = Math.max(E.lay.r + 40, h + 1400), x = h + (r - h) * (.5 - .5 * Math.cos(TAU * (U + .4))), v = Math.sin(TAU * (U + .4)); if (!E.seen(x - 10, P.MONO + 20)) return; P.monorail(x, BEAM, v);
    E.tag("s5-mono", Math.max(x, o.air + 790), BEAM - 24, Math.max(0, x + P.MONO - Math.max(x, o.air + 790)), 34, "move", "rail");
  }

  /* THE DECK: one carriageway, everything on it to the right, and one drives on the left in Japan: so the far lane is the slow one and the near lane overtakes, as in scene 03. The near lane: 250 units a second, 10000
     a loop, four Sanpou trucks 2300 to 2700 apart, so with the small one at the depot there are never more than four in a picture, and seven others. The far lane: 187 a second, 7500 a loop: a coach, a timber lorry, a
     delivery van and two cars; its asphalt lies 19 higher, before the only barrier. Some follow each other closely, some have the road to themselves. The places are worked out so that in a desktop's or a phone's picture
     whatever is overtaken is overtaken by a truck, which hides it whole: two cars are never seen one on the other. The near cars gain and lose a few steps on slow clocks of their own.
     On wide pictures the trucks are .8 of the size (the cars .85), on the same line of the road. Kinds 0 to 8 = K.car, the others are drawn here */
  var NEAR = 861, BACK = 842, TRUCKS = [1060, 3380, 6060, 8420], CARS = [[1584, 7], [2359, "van"], [4895, 8], [6950, 0], [9113, 4], [9385, 5], [9850, 3]], LEFT = [[6108, "coach"], [3355, "logs"], [2584, "vanC"], [641, 1], [4526, 5]];
  function size(truck) { return V.tall ? 1 : truck ? .8 : .85; }
  /* a frame wider than one pattern sees a vehicle twice: road(p, w, fn, N) calls fn for each place of it that is in the picture */
  function road(p, w, fn, N) { var z = Math.min(-1800, 780 - V.W / 2), x = E.mod(p + N * U - z, N) + z; for (; x < E.lay.r + 10; x += N) if (E.seen(x - 10, w)) fn(x, x > z + N ? "+" : ""); }
  /* the road itself: the kit's deck without its rail, and above its edge the rest of the far lane, the kerb and the barrier behind the cars */
  function deck() {
    var l = E.lay.l - 10, r = E.lay.r + 10, w = r - l, x;
    for (x = Math.ceil(l / 150) * 150; x < r; x += 150) { E.rect(x, 804, 7, 22, C.concS); E.rect(x, 804, 3.5, 22, C.white); } E.rect(l, 812, w, 4.5, mix(C.white, C.concS, .55)); E.rect(l, 801, w, 5.4, C.white); E.rect(l, 805.2, w, 1.8, C.concS);
    K.deck(l, r, { rail: false }); E.rect(l, 821, w, 8, C.conc); E.rect(l, 821, w, 2.6, C.white); E.rect(l, 827, w, 20, mix(C.road, C.concD, .1)); E.rect(l, 827, w, 3, mix(C.road, C.roadEdge, .7));
    for (x = Math.ceil((l - 60) / 120) * 120; x < r; x += 120) E.rect(x, 846, 58, 3.4, C.roadLine);
  }
  /* the other bodies of the road: a coach in cream, a small lorry with logs from the hills, and a high little van, in soft yellow and in cream. [box, its two axles, wheel radius, height, drawing]; at k 1 they are
     as large as a car of 140 */
  function little(c, d, l) {
    return [[-2, -64, 114, 68], [23, 86], 11, 60, function () {
      var R = E.rect, dark = "#1b2b52", trim = "#1d2947"; R(4, -2.6, 104, 6, E.rgba(C.ink, .4), 3); R(10, -14, 90, 9, trim, 3); E.fill("M2 -9V-54Q2 -60 8 -60H73Q81 -60 85 -53.6L95.6 -34Q104 -32 106.4 -26.4Q107.4 -22 107.4 -9Z", c);
      R(2, -21, 105, 12.6, d); R(8, -60, 67, 3, l); R(2, -31, 58, 2.8, l); R(2, -12, 105, 4, trim); R(3, -44, 4, 11, C.verS, 1); [23, 86].forEach(function (x) { E.circ(x, -11, 13.4, trim); });
      E.fill("M60 -53H72.6Q76.6 -53 78.8 -49L86 -35H60Z", dark); E.fill("M80 -56L84.6 -53.4L95 -34.4H89.6Z", "#a9cbe2"); E.fill("M66 -53H71L64 -35H60V-38Z", "#4f7bb0"); R(12, -53, 40, 16, mix(c, d, .4), 2); R(55, -50, 2.8, 36, mix(d, trim, .2)); R(62, -29, 7, 2.4, trim, 1);
      R(100, -28, 6, 6, "#fbf6e4", 2); R(18, -63.4, 40, 3.4, mix(d, trim, .3), 1);
    }];
  }
  var OTHER = {
    van: little("#f1d184", "#cfa150", "#fdeec0"), vanC: little("#f3ead6", "#cbbfae", "#ffffff"),
    coach: [[-4, -76, 220, 80], [44.8, 169.4], 11.6, 70, function () {
      var b = "#f6ecd4", d = "#cdbfa8", g = "#33527f", i, R = E.rect; R(4, -2.8, 206, 6.4, E.rgba(C.ink, .4), 3.2); R(6, -11, 196, 7, C.navy); E.fill("M0 -9V-62Q0 -70 8 -70H188Q202 -69 206 -52L211 -28V-9Z", b); R(8, -70, 180, 3, "#fffaf0"); R(0, -14, 211, 5.4, d); R(0, -30, 210, 9, MATS[1]); R(0, -21, 211, 3.4, MATS[0]);
      for (i = 0; i < 5; i++) { R(8 + i * 31, -62, 27.5, 26, i ? g : mix(g, C.navy, .3), 2); E.fill("M" + (20 + i * 31) + " -62h7l-9 26h-7Z", "#4f7bb0"); } E.fill("M166 -62H188Q197 -61 200 -50L204 -34H166Z", mix(g, C.navy, .22)); E.fill("M180 -62H188Q197 -61 200 -50L204 -34H196Z", "#a9cbe2");
      R(0, -40, 4, 8, C.verS, 1); R(205, -24, 6, 6, "#fbf6e4", 2); R(30, -74, 70, 5, d, 2); [44.8, 169.4].forEach(function (x) { E.circ(x, -11.6, 14.2, C.navy); });
    }],
    logs: [[-4, -66, 160, 70], [27, 129], 11.6, 60, function () {
      var w = ["#d3a26c", "#bd8a57", "#e0b581"], b = "#e9edf4", R = E.rect; R(4, -2.8, 142, 6.4, E.rgba(C.ink, .4), 3.2); R(2, -18, 112, 7, C.steel); R(2, -12, 146, 5, C.navy);
      [[0, 0], [1, 1], [2, 2], [3, 0]].forEach(function (q) { var y = -26 - q[0] * 8.6, l = [2, 6, 4, 10][q[0]], r = [106, 103, 107, 98][q[0]]; R(l, y, r - l, 8.6, w[q[1]], [3, 2, 2, 3]); R(l, y + 6, r - l, 2.6, mix(w[q[1]], C.trunk, .3), 1); E.circ(l + 2, y + 4.3, 4.2, "#f2dab0"); });
      [20, 84].forEach(function (x) { R(x, -56, 4, 40, C.steel, 1); }); R(108, -52, 4, 38, C.steel, 1); E.fill("M114 -8V-50Q114 -55 119 -55H134Q140 -55 142 -49L148 -30V-8Z", b); E.fill("M127 -50H134Q138 -50 139.5 -45L143.5 -31H127Z", "#33527f"); E.fill("M136 -50Q138.6 -49 139.5 -45L143.5 -31H139Z", "#a9cbe2"); R(114, -16, 34, 5, mix(b, C.navy, .3)); R(144, -24, 5, 6, "#fbf6e4", 2); R(0, -19, 4, 7, C.verS, 1);
      [27, 129].forEach(function (x) { E.circ(x, -11.6, 14, C.navy); });
    }]
  };
  /* one vehicle that is no truck of ours; gives back its length and height for the checking tool */
  function motor(kind, x, y, k) {
    if (!OTHER[kind]) { K.car(x, y, k, kind, x); return [140 * k, 52 * k]; }
    var o = OTHER[kind], b = o[0]; E.put(E.art("s5-road-" + kind, b, scale(), o[4]), x, y, k); o[1].forEach(function (u) { K.carWheel(x + u * k, y - o[2] * k, o[2] * k, x); }); return [(b[2] - 6) * k, o[3] * k];
  }
  function oncoming() {
    var f = size(0) * .9;
    LEFT.forEach(function (c, i) { road(c[0], 190, function (x, id) { var b = motor(c[1], x, BACK + .4 * wave(31, i * .27), f); E.tag("s5-back" + i + id, x, BACK - b[1], b[0], b[1], "move", "lane2"); }, 7500); });
  }
  /* how a truck carries its weight, as in trucks.js: every joint of the deck (480 apart) is felt by the front axle first and by the rear one .6 s later, through damped springs; under it lies one slow long wave of
     the road. All of it hangs on the place alone, so it is the same in every loop */
  function kick(x) { var t = E.mod(x, 480) / 250; return 2.8 * Math.exp(-4.6 * t) * Math.sin(14.5 * t); }
  function feel(x, a, i) {
    var r = x + 50 * a, f = x + 238 * a, yr = kick(r) + .4 * Math.sin(r / 31 + i), yf = kick(f) + .4 * Math.sin(f / 31 + i), slow = TAU * x / 690 + i * 1.7;
    return { dist: x, speed: 250, pitch: .8 * Math.sin(slow) - (yf - yr) * .26, nod: .5 * Math.sin(slow - .8) - .16 * yf, heave: 1 + (yr + yf) / 2 + .8 * Math.sin(slow * 1.37 + i), sway: 7 + 5 * Math.sin(slow * 2.3) + 1.5 * yf };
  }
  function traffic() {
    var a = size(1), b = size(0);
    TRUCKS.forEach(function (p, i) { road(p, 320 * a, function (x, id) { K.truck(x, NEAR, a, feel(x, a, i)); E.tag("s5-truck" + i + id, x, NEAR - 140 * a, 290 * a, 140 * a, "move", "road"); }, 10000); });
    CARS.forEach(function (c, i) { road(c[0] + 20 * wave(1 + i % 2, i * .37), 170, function (x, id) { var q = motor(c[1], x, NEAR + .4 * wave(29, i * .37), b); E.tag("s5-car" + i + id, x, NEAR - q[1], q[0], q[1], "move", "road"); }, 10000); });
  }
  /* THE DEPOT AT WORK, one calm act a loop: at 53 the lamp over the dock goes from green to amber, the forklift brings a pallet across the lit bay to the truck's side (54 to 58), and comes back empty, in reverse, for the
     next one (60 to 64); the lamp goes green again. It is seen only through the door */
  function dock(x, s) {
    var on = E.smooth(s, 13.6, 14.2) * (1 - E.smooth(s, 26, 26.6)), g = E.ctx, k = .4, go = E.smooth(s, 15, 19.4), back = E.smooth(s, 21, 25.4), f;
    if (on <= 0 || !E.seen(x, 80)) return; E.circ(x + 44, LAND - 67.5, 6.4, mix(C.navy, C.fork, .35 * on)); E.circ(x + 44, LAND - 67.5, 4, mix("#58c88a", C.fork, on));
    if (go <= 0 || back >= 1) return; g.save(); g.beginPath(); g.rect(x + 16.5, LAND - 49, 37, 49); g.clip(); f = x - 46 + 104 * (go - back); K.forklift(f, LAND, { k: k, dist: f, fork: 5, load: back > 0 ? null : 0, beacon: s, bake: 1 }); g.restore();
  }
  /* the water bus, 177 long: it is nearer than the quay, so it is larger than the truck at the depot. busAt = [the way it has gone, where it starts afresh]: one whole way a loop, 66 a second on a desktop, begun and ended outside the frame */
  var BUS = 1.45;
  function busAt() { var w = V.W / M.B5(), way = Math.max(2640, w + 520), z = (V.tall ? 1480 : 1080) + w / 2 + 170 - way; return [E.mod((V.tall ? 900 : 330) - z + way * U, way), z]; }
  function boats() {
    /* the tug keeps close to the quays, slower and smaller; the bus overtakes it out of sight or passes before it */
    var h = V.W / 2 / M.B5(), m = V.tall ? 1480 : 1080, z = m - h - 260, w = 2 * h + 420, x = z + E.mod(w * (U + .5), w); P.tugBoat(x, 716, .8, U * LOOP); E.tag("s5-tug", x, 676, 62, 40, "move", "tug");
    /* its clock is the way it has gone since it set out (92.5 a second at k 1 is the speed its wake is made for), so the foam lies still on the water; it starts afresh far outside the picture */
    var bus = busAt(), way = bus[0], bx = way + bus[1]; if (E.seen(bx - 260, 450)) { K.waterBus(bx, 738, BUS, way / (92.5 * BUS)); E.tag("s5-bus", bx, 683, 177, 55, "move", "water"); }
  }
  /* on short phones the band of sky between the buttons and the Tower is closed */
  function short() { return V.tall && V.W > 690 && V.W < 900; }
  /* a small jet far off in the haze's own blue, once a loop, from 67 on, when the birds are long gone and the second airliner has left: climbing under the first cloud and over the third, through free sky all the way */
  function jet() {
    if (V.W >= 900 && V.tall) return; var h = V.W / 2 / scale(), c = V.tall ? 1480 : 1080, s = E.mod(U * LOOP - 28, LOOP), x = c - h - 40 + 112 * s, y = V.tall ? -122 - .05 * (x - c) : 188 - .16 * x;
    if (x > c + h + 40 || !V.tall && y < -24) return; P.jetFar(x, y, .9, V.tall ? -.05 : -.16); E.tag("s5-jet", x - 24, y - 12, 48, 24, "move", "high");
  }
  /* five birds, a loose slanting line; each on its own beat (16 whole beats a loop). The first flies straight; the others drift a little along and across their way, each in whole turns of the loop, so the gaps breathe
     (the phases are chosen so that no two come within a bird of each other while they are in the picture) */
  var FLOCK = [[0, 0, .1], [-58, 26, .43], [-100, -12, .71], [-122, 48, .27], [-166, 10, .88]];
  /* wide pictures: one long bow from outside the left edge, before the bridge: over the low point of its cable, across the upper edge of the sun, over its right tower and the summit of Mt Fuji, and out over the top edge.
     Upright ones: level through their open band, from edge to edge, in the same quiet time */
  function birds() {
    var l = E.lay, s = U * LOOP, d, x0, y0, L, a;
    function one(i, x, y, a) { if (y < l.t - 40 || !E.seen(x - 24, 48)) return; K.bird(x, y, .95, a, 16 * U + FLOCK[i][2], true); E.tag("s5-bird" + i, x - 20, y - 16, 40, 32, "move", "birds"); }
    if (V.tall) { L = V.W / M.B5(); x0 = edge() - 70; y0 = short() ? -118 : 116; a = Math.atan2(short() ? -28 : -56, L + 140); d = 90 * (s - 11.5); } else d = 900 + 90 * (E.mod(s - 15.5 + 27, LOOP) - 27);
    FLOCK.forEach(function (b, i) {
      var k = V.tall ? .6 : 1, p = d + (i && 9 * k * wave(i < 3 ? 3 : 2, .05 * i)), q = i && 5 * k * wave(3 + i % 2, .2 * i + .4), x, z;
      if (V.tall) { one(i, x0 + p * Math.cos(a) - q * Math.sin(a) + b[0], y0 + p * Math.sin(a) + q * Math.cos(a) + b[1] * k, a); return; }
      x = p + b[0]; z = Math.max(0, x + 700); one(i, x, 380 - 8.6e-5 * z * z + q + b[1], Math.atan(-1.72e-4 * z));
    });
  }

  /* ================================================== the picture ================================================== */
  /* the sky comes down with the sun, so that the gold always lies on the horizon and never turns up over the roofs late; above its top it goes on in one blue */
  function sky(T) {
    var l, B = M.B5(), end = Math.min(1080, 860 - 220 * B - 1500 * (1 - M.land(T)) + 4); if (end <= 0) return;
    M.layer5(T, .92, function () { l = E.lay; var y0 = V.tall ? -330 : 0; if (l.t < y0) E.rect(l.l, l.t, l.r - l.l, y0 + 12 - l.t, TOP); strip(V.tall ? "skyt" : "sky", y0, (end - l.oy) / l.k); });
  }

  /* the low sun hangs between the bridge's towers; the warm air round it is one glow that dies away without an edge (the water hides it below the horizon). On upright pictures the sun itself stands
     outside the frame or would be cut by its edge, so only its warmth comes in */
  var SX = 340, SY = 346;
  function sunAir() { var r = V.tall ? 800 : 660; layAll("glow", SX + (V.tall ? 60 : 0) - r, SY - r, 2 * r, 1.33 * r); }

  S.s5 = function (t, T) {
    U = E.mod(T - REST, LOOP) / LOOP; LAP = Math.floor((T - REST) / LOOP);      /* LAP only names the airliners for the checking tools */
    var full = T >= M.FULL5, o = at(), s = U * LOOP;
    if (!full) {
      /* still joined to the map: the same slide to the left, the same rise, both from K.M (sea5 and layer5 also carry the last of the slide after FULL5) */
      M.layer5(T, 1, function () { openWater(T); });
      return;
    }
    sky(T);
    M.layer5(T, .88, function () { sunAir(); if (!V.tall) { E.circ(SX, SY, 80, E.rgba("#fff3e4", .45)); E.circ(SX, SY, 54, "#fdf9ec"); E.tag("s5-sun", SX - 54, SY - 54, 108, 108, "sight"); }   /* not "keep": the birds are meant to cross it */ });
    M.layer5(T, .84, function () { clouds().forEach(function (c) { var x = c[1] + c[5] * wave(1, c[6]); if (E.seen(x, c[3])) E.put(cloudArt(c), x, c[2]); }); jet(); });
    M.layer5(T, .9, function () { put("fuji"); });
    M.layer5(T, 1, function () { put("far"); put("town"); if (V.W > ENDS) put("farL"); });   /* it stands in the same water as the bridge: the same rise */
    M.layer5(T, 1, function () {
      bayWater(); if (V.W > ENDS) put("bridgeL"); if (E.lay.l < 1196 + o.bridge) { put("bridge"); bridgeCars(o.bridge); } birds();
      put("skyline"); if (V.W > ENDS) put("end"); put("city"); if (E.seen(2262 + o.city - 140, 300)) P.towerCraneLive(2262 + o.city, FAR, 236, s); P.landmarkLive(o.tower + STONE, 664, 1, s); P.landmarkLive(o.tower + GLASS, 664, 0, s);
      put("back"); rail(); footOf(ISLE + o.air - 20, o.quay[0] + 10, 674); footOf(o.quay[0], o.quay[1], 694); put("ours"); dock(o.depot, s); if (wheel()) P.ferrisWheel(wheel(), LAND, WHEEL, s, false);
      if (V.tall) E.put(towerArt(), o.tower, LAND); K.towerLights(o.tower, LAND, high(), s); E.tag("s5-tower", o.tower - 12, LAND - high(), 24, high(), "keep"); var sg = K.sanpou.signs.depot; E.tag("s5-depot-sign", o.depot + sg[0], LAND + sg[1], sg[2], sg[3], "keep");
      if (E.seen(o.harbour - 290, 700)) P.harbour(o.harbour, LAND, s, 1);
      footOf(V.W > ENDS ? -1700 : -250, ISLE + o.air, 698); if (V.W > ENDS) put("left"); put("field"); P.controlTowerLive(CTRL + o.air, FIELD, s, 1.2); apron(); put("front");
      P.windsock(934 + o.air, FIELD + 8, s, 60); GLINT.forEach(function (m) { var x = m[0] + o.air + 7 * wave(m[3], m[4]); if (E.seen(x, m[2])) lens(x, m[1], m[2], 3.6, "#f3dfaa"); });
      mirror(o); boats(); fleet(); openWater(T); deck(); oncoming(); traffic();
    });
  };
  S.s5.water = true;                                              /* its open water can be drawn at any earlier time, moving */
})(window);
