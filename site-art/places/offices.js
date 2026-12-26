/* The three offices from the front, 1500 x 1000 (3 : 2). One family of buildings (white wall, navy roof edge, vermilion line, navy sign), told apart by size and form and by their surroundings:
   板橋 the two-storey office with the hall beside it, in the town; 志木 the long low warehouse with the workshop at its side and a wide yard; 入間 the small office with its canopy, trees behind.
   Ground line y 700; trucks stand on 716 at size 1, a door is 150 high as in the film. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, M = K.MAT, P = root.PLACES, mix = E.mix, R = E.rect, X = root.GIVEN, S = X.s1, B = X.sanpou, T = B.T, H = B.H, G = 700, AIR = "#a4c6e2";
  P.add("office-itabashi", { cuts: { wide: [96, 116, 1230, 820] }, draw: itabashi });
  P.add("office-shiki", { cuts: { wide: [34, 30, 1380, 920] }, draw: shiki });
  P.add("office-iruma", { cuts: { wide: [150, 116, 1230, 820] }, draw: iruma });

  /* what lies before every office: the yard, the kerb, the footpath and a planted bank. seed moves the planting */
  function ground(v, seed, x0) {
    P.full(v, G, 400, P.BANK);     P.full(v, G, 78, C.road); P.full(v, G, 5, mix(C.conc, C.concS, .3)); P.full(v, G + 5, 3, C.roadEdge);
    P.full(v, G + 74, 13, C.concS); P.full(v, G + 74, 4, C.conc); P.full(v, G + 84, 4, C.concD); P.path(v, G + 88, 40);
    P.full(v, G + 124, 8, C.concS); P.green(v, function (x) { return G + 134 + 2 * Math.sin(x / 90 + seed); }, 1010, mix(P.BANK, "#71b259", .16)); P.green(v, function (x) { return G + 196 + 9 * Math.sin(x / 210 + seed) + 4 * Math.sin(x / 77); }, 1010);
    var r = E.rng(seed * 17), x = -60, i = 0; while (x < 1560) { var w = 150 + 220 * r(); K.hedge(x, x + w, G + 172, 32 + 6 * r(), i + seed, i++ % 3); if (r() < .8) S.azalea(x + w + 26, G + 176, 24 + 10 * r(), i % 3, i % 3, i + seed); x += w + 60 + 90 * r(); }
    x = -40; while (x < 1560) { var q = 40 + 16 * r(); S.azalea(x, G + 214 + 8 * r(), q, i % 3, i % 3, i + seed); if (r() < .6) K.hedge(x + q * 1.6, x + q * 1.6 + 190, G + 222, 40, i, i % 2); i++; x += 260 + 130 * r(); }
  }
  /* the hall's wall, x to x + w, eave high: as the film's warehouse, with its canopy at 163 */
  function wall(x, w, eave, sh) {
    R(x, G - eave, w, eave, H.wall); R(x, G - 163, w, 163, H.low); R(x, G - 30, w, 30, H.base); R(x, G - 30, w, 3.4, H.baseL);
    if (sh !== 0) { R(x + w - 26, G - eave, 26, eave - 163, H.shade); R(x + w - 26, G - 163, 26, 133, mix(H.shade, C.concD, .16)); R(x + w - 26, G - 30, 26, 30, H.baseS); }
    R(x - 6, G - eave - 8, w + 12, 18, C.navy); R(x - 6, G - eave - 8, w + 12, 4, T.navyL); R(x, G - eave + 10, w, 7, C.ver); R(x, G - eave + 17, w, 4, H.shade);
  }
  function canopy(x, w) { R(x, G - 153, w, 15, H.under); R(x, G - 163, w, 12, C.steel); R(x, G - 163, w, 3.6, C.steelL); R(x, G - 154, w, 3, C.navy); for (var i = x + 30; i < x + w; i += 96) { R(i - 11, G - 151, 22, 4, C.navy, 1); R(i - 8, G - 148, 16, 3.4, "#fff2c8", 1.5); } }
  /* a dock opening 150 x 150 with the film's hall behind it: i = which goods, shown = how far the shutter is up */
  function bay(x, n, i, up) {
    var h = 150;
    R(x - 7, G - h - 4, 164, h + 4, C.navy); R(x - 7, G - h - 4, 2.6, h + 4, T.navyL);
    E.clip("M" + x + " " + (G - h) + "h150v" + h + "h-150Z", function () { E.at(x + 75 - (K.M.BAY[i] - 75), G, 1, 0, function () { K.sanpou.hall(0, 0); }); K.sanpou.hallNear(i, x + 75, G); E.at(x, G - h * up, 1, 0, function () { K.sanpou.shutter(); }); });
    R(x + 43, G - 170, 64, 28, C.navy, 4); R(x + 43, G - 170, 64, 3, T.navyL, [3, 3, 0, 0]); E.text(String(n), x + 62, G - 155.5, 22, C.white); E.circ(x + 89, G - 156, 6.4, T.go);
    B.guard(x - 17); B.guard(x + 157);
  }
  B.guard = (function (f) { return function (x) { E.at(0, G, 1, 0, function () { f(x); }); }; })(B.guard);
  function sign(x, y, w, h, name, size) {
    B.signPanel(x, y, w, h, 4, 9999); var a = size * 4.3, b = size * .6 * 5.55, z = x + (w - a - b - size * .9) / 2;
    E.text("三豊運輸", z + a / 2, y + h / 2, size, C.white, 40); R(z + a + size * .4, y + h * .24, 3.4, h * .52, C.steelL); E.text(name, z + a + size * .9 + b / 2, y + h / 2, size * .6, C.white, 80);
  }
  function light(x, w) { var g = E.ctx, q = g.createLinearGradient(0, G, 0, G + 40); q.addColorStop(0, "rgba(255,205,120,.42)"); q.addColorStop(1, "rgba(255,205,120,0)"); E.poly([[x, G + 1], [x + w, G + 1], [x + w + 20, G + 40], [x - 20, G + 40]], q); }

  /* ---------- 板橋本社・倉庫 ---------- */
  function itabashi(v) {
    P.sky(v, 600, P.DEEP, -60); K.cloud(980, 240, 250, 1); K.cloud(170, 262, 170, 3);
    K.farRow(-60, 1560, 640, 150, 330, [mix("#8db4df", "#ffffff", .16), mix("#789fd0", "#ffffff", .12)], 8); 
    S.row([[-30, 120, 330, "flats", "cream", "tank", 3], [104, 96, 260, "offices", "sage", "plant", 6], [226, 128, 372, "flats", "clay", "stair", 9], [380, 100, 400, "ribbon", "pale", "mast", 4], [508, 130, 316, "flats", "sage", "drum", 12], [660, 96, 420, "glass", "slate", "plant", 7], [782, 132, 344, "flats", "cream", "cube", 5], [936, 100, 398, "offices", "pale", "step", 8], [1060, 124, 330, "flats", "clay", "tank", 2], [1200, 104, 440, "ribbon", "slate", "plant", 11], [1330, 130, 360, "flats", "pale", "drum", 10], [1452, 100, 300, "offices", "sage", "stair", 13]], 690, AIR, .22);
    P.full(v, 640, 80, P.BANK); var i, x; for (i = 0, x = -20; x < 1540; x += 70 + (i * 41) % 70) K.tree(x, 700, 48 + (i * 7) % 26, i++ % 9);
    K.house(1330, 700, 190, 128, 1, { t: .04, air: AIR }); K.tree(1306, 700, 62, 2); K.tree(1486, 700, 46, 4); S.home(20, 700, 118, 104, 3, { air: AIR, t: .05 }); K.tree(160, 700, 60, 1);
    ground(v, 3);
    /* the film's own building: its office and the first two bays, closed by a wall of its own at the right. x 1200 of the warehouse stands at 196 */
    var dx = 196 - 1200, end = 2146;
    var art = E.art("pl-ita", [1112, -380, end - 1112, 420], 1.02, function () { K.sanpou.front(0, 0, 1112, end); });
    E.clip("M" + (1430 + dx) + " " + (G - 262) + "H" + (end + dx) + "V" + G + "H" + (1430 + dx) + "Z", function () { E.at(dx + 75, G, 1, 0, function () { K.sanpou.hall(0, 0); }); });
    K.sanpou.hallNear(0, 1545 + dx, G); K.sanpou.hallNear(1, 1985 + dx, G);
    E.at(1470 + dx, G - 96, 1, 0, function () { K.sanpou.shutter(); });
    E.clip("M" + (1112 + dx) + " 0H" + (end + dx) + "V" + (G + 40) + "H" + (1112 + dx) + "Z", function () { E.put(art, dx, G); });
    var e = end + dx; R(e - 22, G - 243, 22, 80, H.shade); R(e - 22, G - 138, 22, 108, mix(H.shade, C.concD, .16)); R(e - 22, G - 30, 22, 30, H.baseS); R(e - 3, G - 272, 9, 18, C.navy); K.hedge(e + 8, e + 170, G + 2, 34, 5, 1);
    P.full(v, G, 78, "rgba(0,0,0,0)"); light(1910 + dx, 150);
    [0, 1].forEach(function (i) { K.sanpou.signal(i, G, 1); });
    P.truck(1620 + dx, G + 16, 1, { dist: 20 });
  }

  /* ---------- 志木営業所 ---------- */
  function shiki(v) {
    P.sky(v, 600, P.DEEP, -60); K.cloud(230, 210, 340, 0); K.cloud(1130, 130, 230, 2);
    S.range([[-40, 560, 0], [120, 528, 1, .4], [330, 556, 0], [560, 516, 1, .4], [780, 552, 0], [980, 524, 1, .5], [1240, 556, 0], [1420, 530, 1, .4], [1560, 556, 0]], 640, "#9dbde0", "#86a8d6");
    K.farRow(-60, 760, 640, 60, 150, [mix("#8db4df", "#ffffff", .2), mix("#789fd0", "#ffffff", .16)], 5); K.farRow(980, 1560, 640, 60, 190, [mix("#8db4df", "#ffffff", .2), mix("#789fd0", "#ffffff", .16)], 13);
    for (var i = 0, x = -30; x < 1540; x += 60 + (i * 41) % 60) K.tree(x, 652, 24 + (i * 7) % 16, i++ % 9);
    [[-40, 104, 82, 2], [1330, 110, 86, 7], [1450, 106, 84, 4]].forEach(function (q) { S.home(q[0], 668, q[1], q[2], q[3], { air: AIR, t: .12 }); });
    /* the grass dike of the river, along the whole back */
    P.green(v, function (x) { return 650 + 3 * Math.sin(x / 130); }, 720, mix(P.BANK, AIR, .1), mix("#b3cd73", AIR, .1)); R(-10, 672, 1520, 5, mix(C.conc, AIR, .1));
    [[30, 50, 1], [1400, 58, 2], [1480, 46, 0]].forEach(function (q) { S.cherry(q[0], 700, q[1], q[2]); });
    ground(v, 7);
    /* the long low hall, one level line; the workshop at its right one step lower */
    wall(1096, 268, 178); wall(92, 1010, 262);
    /* the workshop: three wide windows on a bench, a sliding door */
    R(1122, G - 128, 128, 52, C.navy, 2); B.band(1127, G - 123, 118, 42, [3, 1, 3], 4, 9999); R(1272, G - 112, 58, 112, C.navy, 2); R(1277, G - 107, 48, 107, M.pale[0]); R(1300, G - 107, 3, 107, H.shade); R(1282, G - 96, 14, 40, C.glass); R(1307, G - 96, 14, 40, C.glass); R(1296, G - 52, 3, 16, C.navy); R(1310, G - 52, 3, 16, C.navy); B.canopy(1262, G - 122, 78);
    canopy(110, 992);
    bay(196, 1, 0, 1); bay(652, 2, 1, 1);
    R(560, G - 100, 44, 100, C.navy, 2); R(565, G - 95, 34, 95, C.steel); R(570, G - 88, 24, 30, C.glass); R(590, G - 46, 4, 10, C.white);
    /* high windows and the sign */
    [[700, 354]].forEach(function (q) { R(q[0] - 5, G - 231, q[1] + 10, 40, C.navy, 2); B.band(q[0], G - 226, q[1], 30, [3, 3, 1, 3, 2, 3, 3], 4, 9999); });
    sign(150, G - 236, 460, 56, "志木営業所", 35);
    R(1080, G - 163, 22, 163, "rgba(0,0,0,0)"); light(652, 150); light(196, 150);
    /* the yard: a line of white marks for the trucks */
    [[180, 0], [636, 0], [1108, 0]].forEach(function (q) { R(q[0], G + 34, 6, 34, mix(C.roadLine, C.road, .2)); });
    E.at(0, 0, 1, 0, function () { K.pallet(1024, G, 5, {}); });
    K.hedge(-60, 84, G + 2, 40, 4, 1); K.hedge(1378, 1560, G + 2, 40, 9, 0);
    P.truck(346, G + 16, 1, { dist: 8 }); 
  }

  /* ---------- 入間営業所 ---------- */
  function iruma(v) {
    P.sky(v, 600, P.DEEP, -60); K.cloud(900, 290, 300, 3); K.cloud(210, 236, 180, 1);
    S.range([[-60, 520, 0], [90, 470, 1, .4], [260, 500, 2, .5], [420, 530, 0], [640, 452, 1, .36], [820, 486, 2, .5], [1000, 520, 0], [1200, 462, 1, .4], [1400, 510, 0], [1560, 476, 1, .4]], 640, "#93b7dd", "#7a9fd1");
    K.ridge(-60, 760, 660, 118, mix("#4e9683", AIR, .34), 5, "day", true); K.ridge(620, 1580, 660, 142, mix("#4e9683", AIR, .34), 12, "day", true);
    P.green(v, 640, 720, mix("#71b259", AIR, .1), "#b3cd73"); [[60, 112, 88, 5], [1240, 116, 90, 1]].forEach(function (q) { K.house(q[0], 676, q[1], q[2], q[3], { air: AIR, t: .12 }); });
    for (var i = 0, x = -30; x < 1540; x += 84 + (i * 41) % 80) K.tree(x, 690, 40 + (i * 7) % 26, i++ % 9);
    K.conifer(1330, 700, 230, 0); K.conifer(1392, 700, 190, 1); K.conifer(1452, 700, 240, 2); K.tree(1290, 700, 70, 3); K.tree(196, 700, 74, 0); K.tree(90, 700, 62, 4);
    ground(v, 11);
    /* an open canopy for the loads, on four slim posts, then the small two-storey office */
    var y = G; R(660, y - 178, 524, 178, mix(M.pale[1], C.concD, .12)); for (x = 660; x < 1184; x += 26) R(x, y - 170, 3, 170, mix(M.pale[1], C.concD, .34)); R(660, y - 178, 524, 26, mix(M.pale[1], C.concD, .5)); R(660, y - 26, 524, 26, C.concD);
    [676, 836, 1000, 1160].forEach(function (x) { R(x, y - 180, 12, 180, C.concS); R(x + 8, y - 180, 4, 180, C.concD); R(x - 4, y - 8, 20, 8, C.concD, 1); });
    R(650, y - 196, 546, 18, C.navy); R(650, y - 196, 546, 4, T.navyL); R(654, y - 178, 538, 7, C.ver); R(654, y - 171, 538, 5, H.under); [740, 910, 1080].forEach(function (x) { R(x - 14, y - 166, 28, 5, C.navy, 1); R(x - 10, y - 161, 20, 4, "#fff2c8", 1.5); });
    K.pallet(708, y, 0, {}); K.pallet(776, y, 5, {}); K.pallet(776, y - 55, 5, { foot: false }); K.pallet(1094, y, 6, {});
    R(330, y - 268, 336, 268, H.wall); R(330, y - 118, 336, 118, H.tileL); [-90, -54, -18].forEach(function (d) { R(330, y + d, 336, 16, mix(H.tileL, H.tile, .45)); }); R(640, y - 268, 26, 150, H.shade); R(640, y - 118, 26, 118, H.tileS); R(326, y - 122, 344, 9, C.white); R(330, y - 113, 336, 5, H.tile);
    R(324, y - 278, 348, 14, C.navy); R(324, y - 278, 348, 4, T.navyL); R(330, y - 264, 336, 7, C.ver); R(330, y - 257, 336, 4, H.shade);
    B.plant(560, y - 278, 60, 18, 2); B.vent(520, y - 278, 9);
    sign(346, y - 246, 286, 42, "入間営業所", 27);
    R(350, y - 188, 274, 50, C.navy, 2); B.band(354, y - 184, 266, 42, [1, 3, 4, 3, 2], 5, 9999);
    B.entrance(368, y, 66, 88); R(478, y - 86, 142, 48, C.navy, 2); B.band(482, y - 82, 134, 40, [3, 2, 3], 4, 9999); B.planting(470, 630, y, 20);
    E.at(236, y, 1, 0, function () { B.vending(60, 0); });
    P.truck(846, G + 16, 1, { dist: 14 });
  }
})(window);
