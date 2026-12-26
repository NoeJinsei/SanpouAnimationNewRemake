/* On the road and at the customer's: transport (loop), the van in a residential street, the tail lift at a shop's back door (loop), the big wing truck with its side open. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, KS = root.KS, KT = root.KT, KV = root.KV, W = root.W, mix = E.mix, R = E.rect, F = E.fill, O = E.circ, Art = root.Art, Y = root.Y = {}, sm = E.smooth;
  var SKY = ["#2b8fd0", "#62b0df", "#a5d3ea", "#d6e8e8", "#f2e7cf"], G = { bank: "#2b8a54", bankL: "#5aa35f", field: "#8cbe5e", rice: "#71b259", light: "#b3cd73", far: "#5e9f94" };
  Y.G = G;
  /* the film's sky, w wide, down to y1 (stage units) */
  Y.sky = function (w, y1) { R(0, 0, w, y1 + 2, E.vgrad(0, y1, [[0, SKY[0]], [.34, SKY[1]], [.68, SKY[2]], [.88, SKY[3]], [1, SKY[4]]])); };
  /* a level piece of something that repeats: fn(x) drawn at every x = off + n * P that is in view */
  function tile(P, off, x0, x1, fn) { for (var x = E.mod(off, P) - P; x < x1; x += P) if (x + P > x0) fn(x); }

  /* ================================================== transport: the camera drives along with the truck. Loop 10 s ================================================== */
  /* every layer moves a whole number of its own periods in T; nothing far moves at all, so the picture stays quiet */
  var T1 = 10, V = { road: 520, trees: 378, land: 189 }, PT = V.trees * T1, PL = V.land * T1;      // 3780 and 1890 units
  function land(x) {
    /* one stretch of country, 1890 long: rice fields in two depths, a farm among its trees, a row of poplars */
    var i;
    [[0, 300, G.rice], [306, 250, G.light], [562, 330, G.field], [898, 356, G.rice], [1262, 280, G.light], [1548, 336, G.field]].forEach(function (q) { E.poly([[x + q[0] + 16, 612], [x + q[0] + q[1] + 10, 612], [x + q[0] + q[1], 652], [x + q[0], 652]], q[2]); E.poly([[x + q[0] + 14, 620], [x + q[0] + q[1] + 8, 620], [x + q[0] + q[1] + 6, 625], [x + q[0] + 12, 625]], mix(q[2], C.white, .2)); E.poly([[x + q[0] + 6, 636], [x + q[0] + q[1] + 2, 636], [x + q[0] + q[1] + 1, 640], [x + q[0] + 5, 640]], mix(q[2], C.tree, .22)); });
    [[-90, 440, G.light], [356, 420, G.rice], [782, 400, G.field], [1200, 330, G.rice], [1550, 230, "#d8bd6a"]].forEach(function (q) { E.poly([[x + q[0] + 34, 662], [x + q[0] + q[1] + 24, 662], [x + q[0] + q[1], 740], [x + q[0], 740]], q[2]); for (i = 0; i < 4; i++) { var y = 674 + i * 16; E.poly([[x + q[0] + 34 - (y - 662) * .43, y], [x + q[0] + q[1] + 24 - (y - 662) * .3, y], [x + q[0] + q[1] + 22 - (y - 662) * .3, y + 4], [x + q[0] + 32 - (y - 662) * .43, y + 4]], mix(q[2], C.tree, .2)); } });
    [[150, 34, 0], [196, 26, 4], [420, 30, 3]].forEach(function (q) { K.tree(x + q[0], 658, q[1], q[2]); }); K.conifer(x + 232, 660, 96, 0); K.conifer(x + 262, 660, 76, 1);
    K.house(x + 288, 660, 118, 74, 0, { air: "#8fb8de", t: .04 }); K.house(x + 604, 660, 86, 56, 6, { air: "#8fb8de", t: .04 }); K.hedge(x + 700, x + 800, 660, 20, 3, 1); K.tree(x + 584, 660, 30, 1); K.tree(x + 880, 658, 28, 0); K.tree(x + 924, 658, 36, 3); K.tree(x + 1120, 658, 26, 4); K.house(x + 1352, 660, 104, 62, 9, { air: "#8fb8de", t: .04 }); K.house(x + 1470, 660, 58, 42, 4, { air: "#8fb8de", t: .04 }); [[1330, 30, 3], [1554, 34, 0], [1596, 24, 1], [1760, 30, 4]].forEach(function (q) { K.tree(x + q[0], 658, q[1], q[2]); }); K.conifer(x + 1640, 660, 90, 2); K.conifer(x + 1668, 660, 70, 0); K.hedge(x + 1226, x + 1310, 660, 18, 6, 0);
  }
  function belt(x) {
    /* the trees by the road, 3780 long: they pass behind the truck */
    [[60, 62, 0], [150, 48, 4], [640, 56, 3], [980, 44, 1], [1052, 66, 0], [1500, 50, 3], [1580, 40, 4], [2030, 64, 1], [2130, 46, 0], [2620, 58, 3], [2700, 42, 4], [3120, 66, 0], [3210, 50, 1], [3560, 44, 3]].forEach(function (q) { K.tree(x + q[0], 792, q[1], q[2]); });
    [[256, 104, 0], [1660, 118, 1], [1700, 92, 2], [2900, 110, 0], [2940, 84, 1]].forEach(function (q) { K.conifer(x + q[0], 792, q[1], q[2]); }); [[300, 520], [720, 930], [1150, 1430], [1760, 1980], [2220, 2470], [2560, 2820], [3010, 3330], [3480, 3700]].forEach(function (q, i) { K.hedge(x + q[0], x + q[1], 796, 40, 5 + i, i % 3); });
  }
  Art.pic("work-transport", { T: T1, poster: 0, draw: function (t) {
    var s = t / T1, w = 1620, x, k = 2.42, dist, u = 16;      // u = quarter turns of the wheels in one loop
    s = s % 1; Y.sky(w, 560);
    K.cloud(960, 196, 330, 1); K.cloud(1392, 118, 190, 2); K.cloud(196, 122, 168, 3);
    K.fuji(520, 596, 1240, 400);
    K.ridge(-260, 760, 600, 74, mix(G.far, "#8fb4d8", .35), 5, "day", true); K.ridge(560, 1900, 600, 112, mix(G.far, "#8fb4d8", .35), 9, "day", true); K.ridge(-80, 1720, 606, 44, mix(C.tree, G.far, .5), 4, "day", false);
    R(0, 598, w, 200, G.bank); R(0, 602, w, 10, mix(G.field, "#8fb4d8", .2));
    R(0, 612, w, 188, mix(G.bank, G.field, .28)); tile(PL, -PL * s, 0, w, land);
    R(0, 740, w, 70, G.bank); R(0, 740, w, 5, G.bankL); tile(PT, -PT * s, 0, w, belt); R(0, 790, w, 30, mix(G.bank, C.treeS, .4));
    /* the road: barrier, two lanes, kerb */
    var P = 260, off = -V.road * T1 * s;      // 5200 = 20 posts
    R(0, 800, w, 9, C.concS); tile(P, off, 0, w, function (q) { R(q, 772, 12, 38, C.concS); R(q, 772, 5, 38, C.white); }); R(0, 768, w, 12, C.white); R(0, 777, w, 4, C.whiteS); R(0, 787, w, 9, mix(C.white, C.concS, .5));
    R(0, 808, w, 160, C.road); R(0, 808, w, 4, C.roadEdge); R(0, 822, w, 5, C.roadLine);
    tile(P, off + 90, 0, w, function (q) { R(q, 879, 126, 7, C.roadLine); });
    R(0, 958, w, 6, C.roadLine); R(0, 966, w, 18, C.concS); R(0, 966, w, 7, C.conc); R(0, 984, w, 100, G.bank); R(0, 984, w, 5, mix(G.bank, C.treeS, .5));
    tile(P * 4, off, 0, w, function (q) { R(q + 100, 973, 3, 11, "#7f8db0"); R(q + 620, 973, 3, 11, "#7f8db0"); });
    dist = u * Math.PI / 2 * K.truck.R * k * 2 * s;
    Art.at(k, 0, 0, function () { var b = Math.sin(2 * Math.PI * 7 * s) * .35 + Math.sin(2 * Math.PI * 11 * s + 1) * .22; K.truck(424 / k, 934 / k, 1, { dist: dist / k, speed: 230, heave: b, pitch: .12 * Math.sin(2 * Math.PI * 5 * s), sway: 13 + 2 * Math.sin(2 * Math.PI * 9 * s) }); });
    /* the verge before the lens: low azaleas, in the road's own pace */
    tile(1300, off, 0, w, function (q) { [[40, 34, 0], [420, 30, 2], [500, 40, 0], [880, 36, 1]].forEach(function (z, i) { KT.azalea(q + z[0], 1072, z[1] * 1.6, i % 3, z[2], i * 7 + 3); }); K.hedge(q + 640, q + 800, 1088, 44, 7, 0); K.hedge(q + 1000, q + 1230, 1088, 40, 9, 1); });
  } });

  /* ================================================== the van in a residential street ================================================== */
  function utility(x, y, h) { R(x - 4, y - h, 8, h, "#b9c2d8"); R(x + 1, y - h, 3, h, "#8f9dbf"); [.95, .87].forEach(function (q, i) { R(x - 27 + i * 5, y - h * q, 54 - i * 10, 4, "#7c8cb3"); [-23, -10, 9, 21].forEach(function (d) { R(x + d * (1 - i * .2) - 1.5, y - h * q - 5, 3, 5, "#e6ebf4"); }); }); R(x - 15, y - h * .78, 12, 21, "#a9b5d0", 2); }
  Y.street = function (x0, x1) {      /* y 0 = the kerb of the footpath: pavement above, road below */
    R(x0, -9, x1 - x0, 10, C.conc); R(x0, -9, x1 - x0, 1.8, C.white); R(x0, 0, x1 - x0, 3, C.concS); R(x0, 3, x1 - x0, 90, C.road); R(x0, 3, x1 - x0, 1.6, C.roadEdge);
  };
  Art.pic("work-delivery", { draw: function () {
    Y.sky(1620, 700); K.cloud(250, 190, 300, 0); K.cloud(1130, 130, 210, 2);
    Art.at(4.1, 0, 838, function () {
      K.farRow(-10, 410, -6, 62, 128, ["#9fc0e4", "#86aad6"], 12); K.ridge(-20, 420, -6, 34, mix(C.tree, "#8fb4d8", .3), 6, "day", false);
      R(-10, -12, 430, 12, mix(G.bank, C.treeS, .3));
      KT.home(12, -8, 104, 108, 9, {}); KT.home(286, -8, 92, 100, 12, {});
      K.tree(136, -7, 34, 0); K.tree(268, -7, 27, 3);
      KT.home(154, -8, 100, 114, 16, {});
      /* garden walls and hedges between the houses and the footpath */
      R(-10, -22, 26, 14, "#dfe4ee"); R(-10, -22, 26, 2, C.white); K.hedge(96, 150, -8, 20, 3, 0); K.hedge(254, 290, -8, 18, 5, 1); R(374, -24, 46, 16, "#e3d9c6"); R(374, -24, 46, 2, C.white); K.bush(392, -9, 8, 1);
      utility(262, -7, 150);
      Y.street(-10, 420);
      R(-10, 34, 430, 2.6, C.roadLine);
      W.draw("van", 118, 25, 1.36);
      /* two parcels at the garden gate */
      K.carton(94, -8, 13, 10, 0); K.carton(107.6, -8, 9, 7.4, 1);
    });
  } });

  /* ================================================== the tail lift at a shop's back door. Loop 8 s ================================================== */
  function trolley() {      /* a cage trolley with cartons, 44 wide, 60 high */
    K.carton(3, -7, 24, 17, 0); K.carton(27.4, -7, 14, 13, 1); K.carton(3, -24.2, 18, 14, 2); K.carton(21.4, -24.2, 20, 14, 0); K.carton(8, -38.4, 26, 11, 1);
    var c = "#8c9cc0", l = "#e3e8f2"; R(0, -8, 45, 3, c, 1); R(0, -8, 45, 1.2, l, .6); [0, 42.6].forEach(function (x) { R(x, -60, 2.6, 53, c, 1); R(x, -60, 1.1, 53, l, .5); }); [-59, -42, -25].forEach(function (y) { R(0, y, 45, 1.6, c, .8); });
    [5, 40].forEach(function (x) { O(x, -2.7, 2.7, C.tyre); O(x, -2.7, 1.1, C.hubS); });
  }
  Art.pic("work-gate", { T: 8, poster: 1.9, draw: function (t) {
    t = t % 8; var FL = 46, h = FL * (1 - sm(t, .4, 3)) + FL * sm(t, 4.4, 7), S = Math.max(4.2, h);
    Y.sky(1620, 640); K.cloud(1180, 170, 270, 1);
    Art.at(3.98, 516, 858, function () {
      K.farRow(-130, 300, -4, 80, 150, ["#a4c4e6", "#8bafda"], 21); K.tree(236, -8, 40, 0); K.tree(196, -8, 30, 4); K.hedge(150, 290, -8, 22, 4, 1); K.tree(280, -8, 34, 3);
      /* the shop from behind: plain wall, roller shutter half up, steel door, lamp, meter boxes */
      R(-130, -168, 268, 160, "#ece3d2"); R(122, -168, 16, 160, "#c9bfb4"); R(-130, -168, 268, 7, "#4a6d8e"); R(-130, -168, 268, 2.4, "#86a9c7"); R(-130, -60, 252, 52, "#d9cdb8"); R(-130, -61, 268, 2, "#fffaf0"); for (var i = 0; i < 3; i++) R(-130, -46 + i * 13, 252, 1.4, "#c6b9a4");
      R(-119, -118, 74, 110, C.navy, 1.5); R(-115, -114, 66, 106, "#f0cf92"); R(-115, -114, 66, 24, "#d3a765"); K.carton(-108, -8, 24, 20, 1); K.carton(-108, -28, 20, 15, 0); R(-82, -52, 30, 2.6, C.boxS); K.carton(-79, -52, 13, 11, 2); K.carton(-65, -52, 11, 8, 0); R(-82, -52, 2, 44, C.boxS); R(-54, -52, 2, 44, C.boxS); R(-115, -114, 66, 21, K.MAT.pale[0]); for (i = 0; i < 5; i++) R(-115, -111 + i * 4.3, 66, 1.4, K.MAT.pale[1]); R(-115, -95, 66, 3, C.navy);
      R(-124, -128, 84, 6, "#4a6d8e", 1); R(-124, -128, 84, 2, "#86a9c7", 1); R(-84, -138, 12, 5, C.navy, 1); R(-82, -133.4, 8, 2.4, "#fff2c8", 1);
      [[-24, -140], [30, -140], [84, -140]].forEach(function (q) { R(q[0] - 2, q[1] - 2, 34, 28, C.white, 1); R(q[0], q[1], 30, 24, C.glass); E.poly([[q[0] + 12, q[1]], [q[0] + 20, q[1]], [q[0] + 10, q[1] + 24], [q[0] + 2, q[1] + 24]], "#a9cfe6"); R(q[0] + 14, q[1], 2, 24, C.white); R(q[0] - 4, q[1] + 26, 38, 2.4, "#c9bfb4"); });
      
      R(-130, -8, 420, 80, C.road); R(-130, -8, 420, 4, C.concS); R(-130, -8, 420, 1.6, C.white); R(-130, 26, 420, 3, C.roadLine); R(-119, -5, 74, 2, C.fork);
      R(-62, 11, 62, 5, E.rgba(C.ink, .3), 2.5);
      W.draw("t3", 8, 14, 1.06, { gate: S / 1.06, gateLoad: function () { E.at(9, 0, .98, 0, trolley); } });
    });
  } });

  /* ================================================== the 13 t wing truck, its side open ================================================== */
  Art.pic("work-wing", { draw: function () {
    Y.sky(1620, 640); K.cloud(130, 150, 250, 3); K.cloud(1250, 190, 300, 0);
    Art.at(3.32, 126, 820, function () {
      K.farRow(-40, 460, -10, 70, 140, ["#a4c4e6", "#8bafda"], 31); K.ridge(-60, 470, -8, 58, mix(C.tree, "#8fb4d8", .25), 13, "day", false); [[-14, 40, 0], [40, 30, 4], [330, 34, 3], [380, 46, 1], [424, 34, 0]].forEach(function (q) { K.tree(q[0], -8, q[1], q[2]); }); K.hedge(-40, 460, -7, 24, 8, 0);
      R(-40, -10, 500, 100, C.road); R(-40, -10, 500, 5, C.conc); R(-40, -10, 500, 1.6, C.white); R(-40, -5, 500, 2, C.concS);
      R(-40, 52, 500, 3, C.roadLine); [-6, 420].forEach(function (x) { R(x, 20, 3, 34, C.roadLine); });
      W.draw("t13", 0, 14, 1, { wing: 1, inside: function () { [[12, 5], [76, 0], [204, 7], [268, 12]].forEach(function (q) { if (q[1] > 10) root.N.crates(q[0] - 22, 0, 0); else K.pallet(q[0] - (q[0] > 200 ? 22 : 0), 0, q[1], { foot: false }); }); } });
      /* the forklift stands before the open side, seen from behind, and lifts the next pallet in */
      E.at(133, -34, 1.08, 0, function () { K.pallet(0, 0, 6, { foot: false }); }); K.loader(166, 40, { kind: "counter", load: 5, turn: -90, fork: 50, k: 1.1, bake: 3.6 });
    });
  } });
})(window);
