/* At the firm's own warehouse, the one of the film (K.sanpou): loading at a dock (loop), a customer's 18 m lorry at the first dock (receiving), and the warehouse cut open: from arrival to delivery (3PL). */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, KS = root.KS, KH = root.KH, KT = root.KT, N = root.N, Y = root.Y, W = root.W, H = K.sanpou, mix = E.mix, R = E.rect, F = E.fill, O = E.circ, Art = root.Art, sm = E.smooth, P = N.P;
  var BAY = K.M.BAY, DW = 150, DH = 150;

  /* ---------- the warehouse as in the film: hall behind the openings, goods, loaders(), front. y 0 = the ground ---------- */
  function warehouse(x0, x1, open, loaders) {
    var g = E.ctx;
    E.clip("M1440 -240H3286V0H1440Z", function () {
      E.at(0, 0, 1, 0, function () { H.hall(0, 0); });
      open.forEach(function (i) { H.hallNear(i, BAY[i] - DW / 2, 0); });
    });
    loaders();
    [0, 1, 2, 3].forEach(function (i) { if (open.indexOf(i) < 0 && BAY[i] > x0 - 10 && BAY[i] - DW < x1 + 10) E.at(BAY[i] - DW, 0, 1, 0, H.shutter); });
    /* the front has its openings cut out: it needs a sheet of its own */
    var s = E.art("front" + x0 + "." + x1, [x0, -350, x1 - x0, 384], E.lay.k, function () { H.front(0, 0, x0, x1); }); E.ctx.drawImage(s.c, s.x, s.y, s.w, s.h);
    open.forEach(function (i) { var x = BAY[i] - DW; var q = E.art("pool", [-24, 0, DW + 48, 26], E.lay.k, function (c) { R(-24, 0, DW + 48, 26, E.vgrad(0, 25, [[0, "rgba(255,216,132,.7)"], [.35, "rgba(255,223,152,.34)"], [1, "rgba(255,230,176,0)"]])); c.globalCompositeOperation = "destination-in"; R(-24, 0, DW + 48, 26, E.hgrad(-24, DW + 24, [[0, "rgba(0,0,0,0)"], [.26, "#000"], [.74, "#000"], [1, "rgba(0,0,0,0)"]])); c.globalCompositeOperation = "source-over"; }); E.ctx.drawImage(q.c, x + q.x, q.y, q.w, q.h); H.signal(i, 0, 0); });
  }

  /* ================================================== loading: one visit of the forklift is one loop, 8 s ================================================== */
  /* the film's own way of driving (s2.js, visit): out from behind the goods, a turn, to the truck's rear, the load in, back, a turn, away */
  var SET = 3.35, LAST = 6.7, AT = -106, IN = -61, REACH = 22, DEEP = -78, GONE = -174, K0 = .92, K1 = .58, SILL = 28 / K0;
  function deep(s) { return s < 3 ? 1 - sm(s, 1.05, 1.95) : sm(s, 4.75, 5.65); }
  function pos(s) { var z = deep(s); return AT + (DEEP - AT) * z * z + (GONE - DEEP) * (1 - sm(s, 0, .95) + sm(s, 5.8, LAST)) + (IN - AT) * (sm(s, 2.4, 3.2) - sm(s, 3.8, 4.55)); }
  function loader(b, s, load, bake) {
    if (s <= 0 || s >= LAST) return; var h = .04, z = deep(s), x = pos(s), a = (pos(s + h) - 2 * x + pos(s - h)) / h / h;
    K.loader(b + x, H.AISLE * z, { kind: "counter", load: s < SET ? load : null, dist: x, k: K0 + (K1 - K0) * z, bake: bake, tilt: E.clamp(-a * .002, -1.5, 1.5),
      turn: s < 3 ? 90 * (E.sine(s, .72, 1.18) - E.sine(s, 1.76, 2.3)) : -90 * (E.sine(s, 4.36, 4.92) + E.sine(s, 5.46, 5.92)), reach: REACH * (sm(s, 2.75, 3.3) - sm(s, 3.55, 4)),
      fork: 4 + (SILL - 4) * sm(s, 1.4, 2.25) - 5 * sm(s, 3.2, 3.45) - (SILL - 7) * sm(s, 4.2, 4.85) });
  }
  Art.pic("work-loading", { T: 8, poster: 3.1, draw: function (t) {
    var s = (t % 8) - .5, k = 2.82, b = BAY[2]; Y.sky(1620, 420);
    Art.at(k, 810 - 2583 * k, 902, function () {
      /* over the roof: crowns of trees and a far block, no more */
      K.farRow(2200, 3000, -262, 22, 44, ["#a4c4e6", "#8bafda"], 8);
      warehouse(2270, 2900, [2], function () { E.clip("M" + (b - DW) + " -152H" + b + "V8H" + (b - DW) + "Z", function () { loader(b, s, 5, 3.2); }); });
      var d = s - SET, dip = d > -.12 ? 1.5 * Math.exp(-2.1 * Math.max(0, d)) * sm(d, -.12, .16) * (1 - sm(d, 1.4, 2.8)) : 0;      // the bed gives a little under the load and comes back
      R(2200, 28, 900, 26, C.road); R(2200, 26, 900, 3, C.roadLine); R(2200, 52, 900, 7, C.conc); R(2200, 52, 900, 2, C.white); R(2200, 59, 900, 60, mix(C.conc, C.concS, .55));
      K.truck(b, 14, 1, { door: 1, heave: -dip, pitch: -dip * .12, bake: 3.2 });
    });
  } });

  /* ================================================== receiving at the yard: an 18 m lorry at dock 1 ================================================== */
  Art.pic("work-receiving", { draw: function () {
    var k = 1.44; Y.sky(1620, 660); K.cloud(1130, 118, 300, 1); K.cloud(300, 170, 200, 2);
    Art.at(k, 40 - 1180 * k, 838, function () {
      K.fuji(2010, -236, 620, 190); R(1100, -236, 1300, 240, Y.G.bank); K.farRow(1090, 1240, -2, 120, 190, ["#a4c4e6", "#8bafda"], 4); K.tree(1168, -4, 92, 0); K.hedge(1090, 1210, 0, 60, 3, 0);
      K.ridge(1000, 2500, -240, 58, mix(C.tree, "#8fb4d8", .45), 5, "day", false); K.farRow(1420, 1800, -240, 34, 76, ["#a4c4e6", "#8bafda"], 15);
      [[1466, 46, 0], [1530, 34, 4], [2150, 44, 3], [2230, 38, 1], [1160, 1, 0]].forEach(function (q) { K.tree(q[0], -236, q[1], q[2]); });
      warehouse(1112, 2400, [0], function () { K.loader(1620 - 106, 0, { kind: "counter", load: 0, k: .92, fork: 30, bake: 1.7 }); });
      R(1100, 28, 1300, 150, C.road); R(1100, 26, 1300, 3, C.roadLine); R(1100, 74, 1300, 8, C.conc); R(1100, 74, 1300, 2.4, C.white); R(1100, 82, 1300, 10, C.concS); R(1100, 92, 1300, 90, Y.G.bank); R(1100, 92, 1300, 4, mix(Y.G.bank, C.treeS, .5));
      [[1210, 26, 0], [1400, 30, 2], [1690, 28, 0], [1980, 32, 1], [2200, 26, 2]].forEach(function (q, i) { KT.azalea(q[0], 124, q[1], i % 3, q[2], i * 5 + 2); }); K.hedge(1280, 1360, 122, 26, 4, 0); K.hedge(1520, 1640, 122, 24, 6, 1); K.hedge(1790, 1920, 122, 26, 9, 0); K.hedge(2060, 2160, 122, 24, 3, 1);
      W.draw("semi", 1620, 14, 1, { plain: true, doors: 1 });
    });
  } });

  /* ================================================== the warehouse cut open ================================================== */
  /* world: the building x 0 to 640, floor y 0 (28 above the yard: the sill of a truck). Left: a customer's truck brings goods; right: ours takes them away */
  var B0 = 0, B1 = 596, EAVE = -206;
  function bench(x) {      /* the packing bench of work-processing, seen from farther off */
    R(x, -40, 118, 4.4, C.white, 1); R(x, -37, 118, 1.8, "#b9c3d8"); [6, 106].forEach(function (d) { R(x + d, -36, 6, 36, P.steel); R(x + d, -36, 2, 36, P.steelL); }); R(x + 8, -14, 102, 3.4, P.steel);
    for (var i = 0; i < 4; i++) R(x + 20 + (i % 2), -17 - i * 3, 44, 2.6, i % 2 ? C.carton[0] : C.boxL); O(x + 86, -23, 8.6, "#fbf5e8"); O(x + 86, -23, 3, C.boxS);
    var c = C.carton[0], X = x + 28; E.poly([[X + 2, -72], [X + 36, -72], [X + 33, -81], [X + 6, -81]], mix(c, C.boxS, .35)); R(X + 6, -78, 9, 8, "#5f8fd0"); R(X + 16, -80, 8, 10, "#f6f1e6"); R(X + 25, -77, 8, 8, "#5aa58b"); R(X, -72, 38, 32, mix(c, C.boxS, .5)); R(X, -72, 32, 32, c); R(X, -72, 32, 2, mix(c, C.white, .5)); E.poly([[X, -72], [X - 10, -77], [X - 9, -79.4], [X + 1, -73]], mix(c, C.white, .5)); E.poly([[X + 38, -72], [X + 48, -77], [X + 47, -79.4], [X + 37, -73]], C.boxS); N.label(X + 12, -62, 16, 11);
    R(x + 82, -58, 22, 18, "#e8edf5", 2); R(x + 82, -58, 22, 3, C.white, 1.4); R(x + 85, -53, 11, 4.6, C.navy, 1); R(x + 86, -44, 11, 8, C.white, .6); R(x + 87.6, -41, 8, 3.4, C.navy);
    R(x + 8, -42, 12, 2.4, C.navy, 1); F("M" + (x + 9) + " -53H" + (x + 19) + "V-49.4H" + (x + 15) + "L" + (x + 14) + " -42H" + (x + 11) + "L" + (x + 11.6) + " -49.4H" + (x + 9) + "Z", C.navy);
  }
  function section(o) {
    var i, x, w = B1 - B0, SH = [[[0, 11], [2, 5], [7, 12]], [[5, 0], [11, 4], [9, 6]]];
    /* the ground, the building's base */
    E.clip("M" + B0 + " " + EAVE + "H" + B1 + "V2H" + B0 + "Z", function () { N.room(B0, B1, 188, { win: [[40, 174], [234, 370], [458, 566]], winH: 22, base: 34 }); });
    N.rack(142, SH[0]); N.rack(142 + N.BW, SH[1], { end: true });
    bench(462);
    [[104, 1], [302, 1], [512, 1]].forEach(function (q) { N.lamp(q[0], -148, .8, 40); });
    /* the floor's edge and the base under it, as in a drawn section */
    R(B0 - 6, 0, w + 12, 28, "#9aa7c6"); R(B0 - 6, 0, w + 12, 3, "#dfe5f0"); R(B0 - 6, 3, w + 12, 3, P.steel); for (i = 0; i < 9; i++) R(B0 + 30 + i * 72, 12, 34, 3, "#8794b8", 1.5);
    /* the roof: navy edge, the vermilion line; the name over it */
    R(B0 - 14, EAVE - 8, w + 28, 24, C.navy); R(B0 - 14, EAVE - 8, w + 28, 4, KS.T.navyL); R(B0 - 8, EAVE + 16, w + 16, 7, C.ver);
    KS.plant(B0 + 60, EAVE - 8, 44, 22, 2); KS.plant(B0 + 112, EAVE - 8, 30, 16, 1); KS.vent(B1 - 70, EAVE - 8, 13);
    [-88, 80].forEach(function (d) { R(B0 + w / 2 + d, EAVE - 10, 8, 6, C.steel); }); KS.signPanel(B0 + w / 2 - 118, EAVE - 66, 236, 56, 3, 9999); E.text("三豊運輸", B0 + w / 2, EAVE - 38, 42, C.white, 70);
    /* the end walls, each with its open dock door */
    [[B0 - 8, 0], [B1 - 8, 1]].forEach(function (q) { R(q[0], EAVE + 23, 16, -EAVE - 23 - 118, C.white); R(q[0] + 11, EAVE + 23, 5, -EAVE - 23 - 118, C.whiteS); R(q[0] - 1, -122, 18, 8, C.navy, 1); R(q[0] + 2, -116, 12, 18, K.MAT.pale[0]); for (i = 0; i < 4; i++) R(q[0] + 2, -112 + i * 4.4, 12, 1.4, K.MAT.pale[1]); });
    R(B0 - 34, -128, 32, 6, C.steel, 1); R(B0 - 34, -128, 32, 2, C.steelL, 1); R(B1 + 2, -128, 32, 6, C.steel, 1); R(B1 + 2, -128, 32, 2, C.steelL, 1);
    /* at work: goods come in at the left, a pallet waits by the packing bench, goods go out at the right */
    K.pallet(12, 0, 2, { foot: false }); K.pallet(12, -51, 9, { foot: false });
    K.forklift(78, 0, { kind: "reach", load: 5, fork: 14, k: .98, bake: 2.6, flip: false });
  }
  function yard3(x0, x1) { R(x0, 28, x1 - x0, 90, C.road); R(x0, 28, x1 - x0, 3, C.roadEdge); R(x0, 60, x1 - x0, 3, C.roadLine); }
  Art.pic("work-3pl", { draw: function () {
    var k = 1.81; Y.sky(1620, 640); K.cloud(140, 150, 250, 2); K.cloud(1240, 120, 300, 0);
    Art.at(k, 128, 770, function () {
      K.farRow(-200, 900, 24, 150, 250, ["#a9c8e8", "#8fb3dc"], 23); [[-88, 50, 0], [-30, 40, 4], [690, 52, 3], [760, 44, 1], [840, 52, 0]].forEach(function (q) { K.tree(q[0], 26, q[1], q[2]); }); K.hedge(-200, 900, 28, 30, 5, 1);
      yard3(-200, 900); section({}); W.draw("t2", -204, 40, 1, { plain: true, flip: true }); W.draw("t2", 604, 40, 1, {});
      R(-200, 84, 1200, 8, C.conc); R(-200, 84, 1200, 2.4, C.white); R(-200, 92, 1200, 120, Y.G.bank); R(-200, 92, 1200, 4, mix(Y.G.bank, C.treeS, .5));
      [[-70, 28, 0], [150, 32, 2], [420, 28, 0], [640, 32, 1], [800, 26, 2]].forEach(function (q, i) { KT.azalea(q[0], 130, q[1], i % 3, q[2], i * 5 + 2); }); K.hedge(10, 100, 128, 26, 4, 0); K.hedge(240, 360, 128, 24, 6, 1); K.hedge(500, 590, 128, 26, 9, 0);
    });
  } });
  /* the same as a broad strip, 5:2: with the shop the goods go to */
  function shop(x) {
    R(x, -150, 176, 178, "#f0e6d4"); R(x + 150, -150, 26, 178, "#cdbfae"); R(x - 4, -156, 184, 9, "#4a6d8e"); R(x - 4, -156, 184, 3, "#86a9c7"); [18, 66, 114].forEach(function (d) { R(x + d - 2, -132, 34, 40, C.white, 1); R(x + d, -130, 30, 36, C.glass); E.poly([[x + d + 12, -130], [x + d + 20, -130], [x + d + 9, -94], [x + d + 1, -94]], "#a9cfe6"); R(x + d + 14, -130, 2, 36, C.white); });
    R(x + 8, -54, 96, 82, C.white, 1); R(x + 11, -51, 90, 76, "#f7dc9c"); R(x + 11, -20, 90, 3, "#c9945c"); R(x + 11, 4, 90, 3, "#c9945c"); [[14, 13, "#5f8fd0"], [29, 9, "#ffffff"], [41, 14, "#5aa58b"], [58, 10, "#e8a25a"], [72, 13, "#ffffff"], [87, 9, "#5f8fd0"]].forEach(function (q) { R(x + q[0], -20 - q[1], 11, q[1], q[2], 1); R(x + q[0], 4 - q[1] * .9, 11, q[1] * .9, q[2] === "#ffffff" ? "#5f8fd0" : "#ffffff", 1); }); R(x + 54, -51, 3, 76, C.white);
    R(x + 112, -44, 34, 72, C.navy, 1); R(x + 115, -41, 28, 66, C.glass); E.poly([[x + 128, -41], [x + 137, -41], [x + 124, 25], [x + 115, 25]], "#a9cfe6"); R(x + 137, -10, 2.4, 14, C.white, 1);
    for (var i = 0; i < 9; i++) { R(x + 2 + i * 16.4, -72, 16.4, 18, i % 2 ? C.white : "#3f78b8"); O(x + 2 + i * 16.4 + 8.2, -54, 8.2, i % 2 ? C.white : "#3f78b8", 4); } R(x + 2, -76, 148, 5, "#2f5f98");
    [[156, 11, 0], [168, 9, 1]].forEach(function (q) { R(x + q[0] - 6, 16, 12, 12, "#c98a62", 1); K.bush(x + q[0], 18, q[1], q[2]); });
  }
  Art.pic("work-3pl-wide", { w: 1620, h: 648, draw: function () {
    var k = 1.2; Y.sky(1620, 430); K.cloud(60, 84, 170, 2); K.cloud(1180, 60, 220, 0);
    Art.at(k, 262, 456, function () {
      K.farRow(-240, 1190, 24, 150, 250, ["#a9c8e8", "#8fb3dc"], 23); [[-180, 46, 1], [-88, 50, 0], [-30, 40, 4], [690, 52, 3], [760, 44, 1], [840, 52, 0], [910, 40, 3], [1160, 50, 0]].forEach(function (q) { K.tree(q[0], 26, q[1], q[2]); }); K.hedge(-240, 1190, 28, 30, 5, 1);
      R(560, 0, 640, 40, mix(C.tree, C.treeS, .5)); K.hedge(1070, 1200, 28, 34, 7, 0); yard3(-240, 1190); section({}); W.draw("t2", -212, 40, 1, { plain: true, flip: true }); shop(900); R(884, 26, 240, 5, C.conc); W.draw("t2", 618, 40, 1, {});
      R(-240, 84, 1430, 8, C.conc); R(-240, 84, 1430, 2.4, C.white); R(-240, 92, 1430, 100, Y.G.bank); R(-240, 92, 1430, 4, mix(Y.G.bank, C.treeS, .5));
      [[-150, 26, 1], [-70, 28, 0], [150, 32, 2], [420, 28, 0], [640, 32, 1], [800, 26, 2], [1010, 30, 0]].forEach(function (q, i) { KT.azalea(q[0], 130, q[1], i % 3, q[2], i * 5 + 2); }); K.hedge(10, 100, 128, 26, 4, 0); K.hedge(240, 360, 128, 24, 6, 1); K.hedge(500, 590, 128, 26, 9, 0); K.hedge(860, 960, 128, 24, 2, 1); K.hedge(1080, 1180, 128, 26, 8, 0);
    });
  } });
})(window);
