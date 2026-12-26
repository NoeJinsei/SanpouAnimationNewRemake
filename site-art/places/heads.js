/* Heading pictures, 1920 x 480: low and wide. Quiet zone: x 0 to 1040, y 0 to 370 holds nothing but pale sky (or pale land on the map), so that navy words read on it at every width.
   The phone cut is a square of 800 with the same foot line: its upper 55 % is sky for the words, the scenery stands below. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, M = K.MAT, P = root.PLACES, mix = E.mix, R = E.rect, X = root.GIVEN, S = X.s1, T3 = X.s3, B = X.sanpou, AIR = "#a9cbe6";
  function cuts(px, w) { w = w || 800; return { wide: [0, 0, 1920, 480], phone: [px, 480 - w, w, w] }; }
  function hills(l, y, a) { l.forEach(function (q) { K.ridge(q[0], q[1], y, q[2], mix("#4e9683", AIR, a === undefined ? .62 : a), q[3], "day", true); }); }
  function bl(l, y, t, z) { S.row(l, y, AIR, t, z); }
  function homes(l, y, t) { l.forEach(function (q) { S.home(q[0], y, q[1], q[2], q[3], { air: AIR, t: t || 0 }); }); }

  /* 1 a town: houses at the left, blocks of flats rising to the right, trees between them */
  P.add("head-town", { cuts: cuts(1090), draw: function (v) {
    P.sky(v, 420); K.cloud(1130, 96, 250, 1); K.cloud(560, 60, 150, 2);
    hills([[-200, 700, 46, 3], [420, 1500, 58, 8], [1300, 2300, 70, 5]], 424, .7);
    P.full(v, 420, 40, mix(P.BANK, AIR, .3)); K.farRow(850, 1130, 424, 30, 78, [mix("#8db4df", "#ffffff", .3), mix("#789fd0", "#ffffff", .3)], 4); K.farRow(1080, 2000, 424, 70, 200, [mix("#8db4df", "#ffffff", .3), mix("#789fd0", "#ffffff", .3)], 14);
    bl([[1060, 96, 128, "flats", "pale", "tank", 3], [1168, 84, 176, "offices", "sage", "plant", 6], [1262, 110, 214, "flats", "cream", "stair+cube", 9], [1384, 88, 252, "ribbon", "pale", "mast", 4], [1482, 118, 196, "flats", "clay", "tank", 12], [1610, 92, 268, "glass", "slate", "plant", 7], [1712, 116, 224, "flats", "cream", "drum", 5], [1838, 100, 176, "offices", "sage", "step", 8]], 432, .3);
    for (var i = 0, x = -30; x < 1960; x += 62 + (i * 37) % 60) K.tree(x, 436, 17 + (i * 7) % 12 + (x > 1000 ? 6 : 0), i++ % 9);
    homes([[40, 74, 58, 3], [128, 70, 54, 7], [262, 80, 60, 5], [356, 72, 56, 9], [486, 78, 60, 2], [580, 70, 52, 12], [716, 82, 62, 6], [812, 74, 58, 11], [936, 84, 66, 14], [1034, 86, 70, 4]], 448, .16);
    bl([[1132, 92, 112, "shop", "clay", "step", 7], [1326, 84, 104, "flats", "pale", "cube", 2]], 448, .06); homes([[1234, 88, 74, 10], [1420, 92, 78, 1], [1524, 90, 72, 8], [1628, 94, 80, 13], [1822, 92, 76, 5]], 448, .04); K.tree(1746, 448, 34, 1); K.tree(1788, 448, 26, 4); K.tree(1118, 448, 22, 3);
    P.full(v, 446, 40, P.BANK); for (i = 0; i < 9; i++) K.hedge(-60 + i * 226, 100 + i * 226, 460, 22, i + 3, i % 3);
    P.path(v, 462, 24);
  } });

  /* 2 our street: the low warehouse at the right with one truck before it, garden walls and trees to the left */
  P.add("head-warehouse", { cuts: cuts(1064), draw: function (v) {
    P.sky(v, 410); K.cloud(1010, 84, 210, 0); hills([[-200, 900, 52, 6], [700, 2200, 64, 11]], 416, .7);
    K.farRow(640, 2000, 418, 40, 130, [mix("#8db4df", "#ffffff", .34), mix("#789fd0", "#ffffff", .34)], 21);
    bl([[1000, 86, 118, "flats", "cream", "tank", 4], [1240, 92, 150, "flats", "clay", "stair", 6], [1826, 96, 190, "flats", "sage", "stair", 9]], 424, .3);
    var i, x; for (i = 0, x = -20; x < 1160; x += 74 + (i * 41) % 66) K.tree(x, 428, 18 + (i * 5) % 12, i++ % 9); K.tree(1200, 428, 40, 1); K.tree(1360, 428, 46, 4); K.tree(1880, 428, 40, 2);
    homes([[120, 80, 60, 5], [300, 76, 56, 8], [560, 84, 62, 3], [760, 80, 60, 10]], 430, .22);
    P.full(v, 426, 60, mix(C.conc, C.concS, .4)); R(-10, 404, 1130, 24, mix(C.conc, C.white, .4)); R(-10, 404, 1130, 4, C.white); for (x = 40; x < 1120; x += 120) R(x, 408, 3, 20, C.concS);
    R(1100, 404, 900, 30, mix(C.conc, C.concS, .4)); K.hedge(1290, 1470, 431, 26, 3, 0); K.hedge(1850, 1960, 431, 24, 5, 1); E.at(1410, 431, 1.16, 0, function () { K.sanpou.depot(0, 0, { open: 1 }); });
    P.full(v, 432, 60, C.road); P.full(v, 432, 4, C.conc); P.full(v, 436, 3, C.roadEdge); for (x = 30; x < 1920; x += 150) R(x, 466, 64, 4, C.roadLine); P.truck(1090, 452, .86, { dist: 10 });
  } });

  /* 3 the expressway: the deck runs through the whole picture, one of our trucks on it, open country behind */
  P.add("head-expressway", { cuts: cuts(1000), draw: function (v) {
    P.sky(v, 380); K.cloud(1180, 100, 250, 3); K.cloud(600, 60, 150, 1);
    hills([[-300, 760, 56, 4], [420, 1560, 74, 9]], 352, .74); K.fuji(1660, 352, 1000, 266); hills([[-300, 700, 34, 14], [560, 2300, 40, 2]], 354, .5);
    P.green(v, 342, 480, mix(T3.G.c, AIR, .3), mix(T3.G.c, "#ffffff", .3)); homes([[180, 64, 40, 3], [262, 58, 36, 7], [700, 66, 42, 8], [1040, 66, 44, 5], [1560, 70, 46, 12], [1830, 70, 46, 2]], 353, .3); P.green(v, 358, 480, mix(T3.G.rice, AIR, .16), mix(T3.G.c, "#ffffff", .2));
    for (var i = 0, x = 40; x < 1920; x += 90 + (i * 53) % 90) K.tree(x, 362, 10 + (i * 5) % 8, i++ % 9);
    E.at(0, -430, 1, 0, function () { T3.carriageway({ l: v.x0, r: v.x1 }); K.deck(v.x0 - 5, v.x1 + 5, { rail: false }); T3.lane({ l: v.x0, r: v.x1 }); [1120, 1900].forEach(function (x) { E.at(x, 796, .92, 0, function () { E.at(0, -796, 1, 0, T3.lamp); }); }); });
    P.truck(1230, 430, 1, { dist: 40 });
  } });

  /* 4 the bay by day: water along the whole foot, the far shore low, the harbour town with Tokyo Tower at the right */
  P.add("head-bay", { cuts: cuts(1120), draw: function (v) {
    P.sky(v, 400); K.cloud(1050, 88, 230, 2);
    hills([[-300, 900, 40, 3], [640, 1500, 46, 7]], 404, .74); K.farRow(120, 640, 404, 14, 44, [mix("#8db4df", "#ffffff", .36), mix("#789fd0", "#ffffff", .36)], 6);
    K.farRow(1010, 2000, 404, 70, 220, [mix("#8db4df", "#ffffff", .26), mix("#789fd0", "#ffffff", .26)], 9);
    bl([[1130, 78, 116, "offices", "pale", "plant", 3], [1220, 70, 176, "glass", "slate", "step", 5], [1306, 88, 142, "flats", "cream", "tank", 8], [1408, 72, 214, "ribbon", "pale", "plant", 2], [1680, 86, 202, "glass", "glass", "rail", 7], [1780, 100, 150, "flats", "sage", "stair", 4], [1880, 80, 232, "offices", "slate", "mast", 6]], 404, .3);
    K.tower(1570, 404, 330); for (var i = 0, x = 1060; x < 1930; x += 50 + (i * 31) % 40) K.tree(x, 405, 14 + (i * 5) % 9, i++ % 9);
    P.full(v, 404, 40, mix(C.sea, "#ffffff", .1)); K.quay(1040, 1960, 402); P.full(v, 432, 60, C.sea); R(v.x0 - 5, 404, 1040 - v.x0, 30, mix(C.sea, "#ffffff", .1)); R(v.x0 - 5, 404, 1040 - v.x0, 3, mix(C.sea, "#ffffff", .5));
    [[60, 418, 90], [300, 424, 130], [620, 416, 80], [860, 426, 110], [140, 446, 150], [480, 452, 180], [900, 444, 120], [1180, 450, 170], [1500, 446, 110], [1720, 456, 160], [260, 468, 120], [760, 470, 160], [1340, 470, 130]].forEach(function (q, i) { K.mark(q[0], q[1], q[2], i % 2 ? C.mark : mix(C.sea, "#ffffff", .42)); });
    K.waterBus(1180, 452, .95, 3.2);
    [[1030, 206, .8, .72, .3], [1084, 178, .62, .66, .2]].forEach(function (q) { K.gull(q[0], q[1], q[2], q[3], q[4]); });
  } });

  /* 5 the river in spring: water and the far bank at the left, cherry trees in flower at the right */
  P.add("head-river", { cuts: cuts(1080), draw: function (v) {
    P.sky(v, 380); K.cloud(1320, 80, 220, 1); hills([[-300, 1000, 52, 12], [760, 2300, 66, 4]], 386, .72);
    K.farRow(1100, 1960, 390, 50, 150, [mix("#8db4df", "#ffffff", .32), mix("#789fd0", "#ffffff", .32)], 5);
    for (var i = 0, x = -30; x < 1960; x += 58 + (i * 37) % 60) K.tree(x, 392, 13 + (i * 5) % 10, i++ % 9);
    homes([[90, 66, 46, 4], [330, 70, 48, 9], [620, 68, 48, 2], [840, 72, 50, 6], [1060, 76, 56, 11], [1250, 78, 58, 3], [1440, 80, 58, 8], [1690, 80, 60, 5]], 396, .24);
    P.full(v, 383, 40, mix(P.BANK, AIR, .24)); P.green(v, 398, 420, mix(P.BANK, AIR, .1)); P.full(v, 412, 80, "#3f9fc4"); P.full(v, 412, 5, mix("#3f9fc4", C.steel, .4)); P.full(v, 440, 40, mix("#3f9fc4", "#ffffff", .16));
    /* the foot bridge */
    [[40, 426, 90], [260, 432, 140], [560, 424, 100], [820, 434, 150], [160, 450, 120], [430, 456, 160], [720, 452, 90]].forEach(function (q) { K.mark(q[0], q[1], q[2], mix("#3f9fc4", "#ffffff", .6)); });
    P.green(v, function (x) { return 476 - 26 * E.smooth(x, 700, 1300) + 3 * Math.sin(x / 80); }, 490, P.BANK);
    [[1150, 46, 2], [1236, 62, 0], [1340, 74, 1], [1476, 88, 3], [1610, 70, 2], [1716, 92, 0], [1850, 78, 1]].forEach(function (q, i) { S.cherry(q[0], 456 + (i % 2) * 4, q[1], q[2]); });
    S.bench(1540, 470); K.hedge(1010, 1150, 474, 16, 4, 0); K.hedge(1660, 1810, 480, 18, 8, 1);
  } });

  /* 6 the map: the network at the right, the land to its left printed pale so that the words stand on it as on the skies */
  P.add("head-map", { cuts: { wide: [0, 0, 1920, 480], phone: [0, 0, 800, 800] }, draw: function (v) {
    var ph = v.cut === "phone", g = E.ctx, w;
    P.map(v, { s: ph ? 2.4 : 2.12, hub: ph ? [345, 580] : [1400, 262], words: false, sea: [[676, 700, 26], [700, 730, 34], [690, 780, 28], [716, 800, 22], [668, 830, 30], [630, 862, 24]], trucks: ph ? { KANAGAWA: 2.6 } : { NIIGATA: 2.6, IBARAKI: 2.1, KANAGAWA: 2.6 } });
    w = ph ? g.createLinearGradient(0, 0, 0, 490) : g.createLinearGradient(0, 0, 1230, 0);
    (ph ? [[0, .99], [.84, .97], [.93, .6], [1, 0]] : [[0, .95], [.68, .92], [.84, .5], [1, 0]]).forEach(function (q) { w.addColorStop(q[0], E.rgba("#dcecf0", q[1])); }); R(v.x0, v.y0, ph ? v.w : 1231, ph ? 491 : v.h, w);
  } });

  /* 7 the sky: large clouds at the right over a low line of land */
  P.add("head-sky", { cuts: cuts(1056), draw: function (v) {
    P.sky(v, 440, ["#69b6e4", "#98cfed", "#c0e1f1", "#dfebec", "#f4ebd5"]); K.cloud(1240, 262, 560, 1); K.cloud(1080, 150, 220, 3); K.cloud(1600, 126, 300, 2); K.cloud(960, 340, 260, 0);
    hills([[-300, 900, 44, 6], [600, 1500, 52, 13], [1200, 2300, 60, 3]], 452, .66); hills([[-200, 1000, 26, 16], [860, 2200, 32, 9]], 456, .3);
    P.green(v, 446, 490, mix(P.BANK, AIR, .1)); for (var i = 0, x = -20; x < 1960; x += 60 + (i * 47) % 130) K.tree(x, 454, 9 + (i * 5) % 9, i++ % 9);
    P.birds([[1100, 226, .8, -.2, .2], [1146, 208, .7, -.2, .45], [1180, 232, .62, -.2, .7]], 0);
  } });

  /* 8 the country between the towns: rice fields, a farm and Mt Fuji */
  P.add("head-fields", { cuts: cuts(1100), draw: function (v) {
    P.sky(v, 370); K.cloud(1040, 96, 220, 0); hills([[-300, 900, 60, 8], [620, 1600, 70, 3]], 376, .74); K.fuji(1520, 378, 1080, 290); hills([[-300, 760, 34, 14], [600, 2300, 44, 6]], 380, .46);
    for (var i = 0, x = -30; x < 1960; x += 54 + (i * 37) % 80) K.tree(x, 384, 11 + (i * 5) % 9, i++ % 9);
    K.paddies(v.x0 - 5, v.x1 + 5, 380, 484, 5, { water: 3 });
    K.house(1190, 392, 120, 66, 2, { air: AIR, t: .1 }); K.house(1326, 392, 96, 54, 5, { air: AIR, t: .1 }); K.tree(1168, 392, 26, 3); K.tree(1442, 392, 30, 1); K.conifer(1470, 392, 72, 0); K.house(300, 386, 74, 38, 4, { air: AIR, t: .3 }); K.tree(284, 386, 15, 2);
  } });
})(window);
