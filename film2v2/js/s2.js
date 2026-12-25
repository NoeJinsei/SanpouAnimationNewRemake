/* Scene 02, 積込: the hall. First seen past the core tower's edge (about 7.3, 6.2 on the widest frame), last seen left of the end wall (about 20.5).
   Everything of the hall except truck 1, truck 2 and the two end walls (seams.js draws those). DIRECTION.md section 3 and 9; what I changed: CHANGES-s2.md.
   Layers, back to front, each with its one factor for the whole shot:
     .8   roof, wall and everything built into it: high windows, upper conveyor, big windows, dock door 7, clock, columns; the far row of racking
     .94  the back lane's floor    .9  racking    1  the last bay, at the end wall    .94  lamps, office, forklift, truck 3    1  scan hood, belt, cartons, the box, signal, front floor
   World x 2820 (core tower) to 4700 (end wall). Every picture is a pure function of the film time T. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, V = E.V, C = K.C, M = K.M, MAT = K.MAT, mix = E.mix, R = E.rect, O = E.circ, P = E.poly;

  /* ---------- the hall's one blue family and its warm light ---------- */
  var H = {
    roof: "#7d9ddc", roofL: "#8dabe4", beam: "#5f82cc", beamL: "#9fbaee", beamS: "#4a6bb6",
    up: "#b3d5f1", upL: "#c2dff6", wall: "#f1e2c9", wallL: "#f7ebd3", ray: "#fdf6e3", low: "#7bc4c0", lowL: "#8acec7", dim: "#c3d3ea", skirt: "#5f8fc4", col: "#94b3e6", colL: "#bcd1f5", colS: "#7597d6", duct: "#b3ccf0",
    lane: "#94b3ee", laneL: "#a1bdf2", floor: "#86a5e4", front: "#7596dc", frontD: "#698ad2", sun: "#fff0c9", line: "#f1f5fc", pool: "#b1c7f3", poolF: "#8aa6e6"
  };

  /* ---------- where things stand ---------- */
  var FLOOR = 728, SPEED = 160.5, SIG = 4456, TILE = 520, T0 = 2600;      // tiles of the wall start at 2600 + 520 n
  /* where truck 3's rear stands. An upright picture is narrow: when it comes to rest truck 3 is either wholly out of it on the left (phones and upright tablets: there is no room beside truck 2)
     or wholly in it, never cut by the frame. left = the world x at the frame's left edge at that moment, in the back lane's layer */
  function rear3() { if (!V.tall) return 3860; var left = 4254.4 - V.W / 3.003; return V.W < 1260 ? Math.min(3806, left - 242) : 3845; }
  /* the scan hood's left end: always clear of the forklift waiting behind it, and in the hold either wholly out of the picture or in it with its whole post, never a
     stub of its arm at the edge. e = the world x at the left edge in the hold. The belt's stands keep their distance from its foot */
  function hoodX() { if (V.tall) return 3170; var e = M.cam(15) - V.W / 2 / M.zoom(15), out = Math.min(3234, e - 166); return out > 3170 ? out : 3200; }
  /* where the forklift waits: beside the hood, never behind its arm */
  function restX(T3) { return V.tall ? Math.max(V.W < 1000 ? 3415 : 3430, T3 - 377) : 3506; }
  /* one exit signal in a picture: narrow ones never see the lamp on the end wall during the hold, so they have a post (seams.js draws the lamp from the same width up) */
  var POST_W = 1380;
  /* the forklift: lifts its pallet, drives to truck 3, sets it down inside, backs away empty and stands. On an upright picture the whole job is .5 s later:
     there it would otherwise drive in step with the camera, half cut off at the frame's edge */
  var RUN = 297, forkPath = M.walk(0, [[9, 0], [9.8, SPEED], [10.9, SPEED], [11.6, 0], [12.1, 0], [12.8, -SPEED], [13.6, -SPEED], [14.4, 0]]);
  function forkT(T) { return V.tall ? T - .5 : T; }
  function forkUp(T) { return 5 + 43 * E.sine(T, 7.9, 9.1) - 18 * E.sine(T, 11.62, 12.05) - 24 * E.sine(T, 13.1, 14.5); }

  /* the largest size a layer is ever shown at */
  function top(f) { return M.B() * (1 + ((V.tall ? 1.55 / .74 : 1.6) - 1) * f); }
  /* finished drawings: name -> [box, layer factor (or 0: only seen before the zoom), draw]. put() stamps one, jobs() bakes them all ahead */
  var ART = {};
  function art(n) { var a = ART[n]; return E.art("s2-" + n, a[0], a[1] ? top(a[1]) : 1.08, a[2]); }
  function put(n, x, y) { var b = ART[n][0]; if (E.seen(x + b[0], b[2])) E.put(art(n), x, y); }
  function slant(x, y, w, h, s, col) { P([[x, y], [x + w, y], [x + w + s, y + h], [x + s, y + h]], col); }

  /* window light on the floor: three panes, w wide, gap between, leaning right */
  function light(x, y, w, h, gap, s, col) { for (var i = 0; i < 3; i++) slant(x + i * (w + gap), y, w, h, s, col); }

  /* a tile that lies side by side with itself: its drawing also runs 2 units into the next one, so no seam shows */
  function tile(w, fn) { return function (g) { fn(g); E.at(w, 0, 1, 0, fn); }; }

  /* ---------- .8: the roof, one tile 520 wide ---------- */
  function roofTile() {
    var i, x;
    R(0, -334, TILE, 224, H.roof); R(130, -334, 130, 224, H.roofL); R(390, -334, 130, 224, H.roofL);
    /* a roof light: two panes of bright sky */
    R(142, -334, 236, 176, H.beamL); R(152, -334, 104, 166, H.sun); R(264, -334, 104, 166, H.sun); slant(196, -334, 34, 166, -40, C.white); slant(318, -334, 34, 166, -40, C.white); R(142, -158, 236, 8, H.beamS);
    /* the long beam, and the deck's shade under it */
    R(0, -112, TILE, 60, H.beamS); R(0, -126, TILE, 22, H.beam); R(0, -126, TILE, 5, H.beamL);
    /* the lattice girder */
    R(0, -52, TILE, 78, mix(H.beamS, H.beam, .4));
    for (i = 0; i < 4; i++) { x = i * 130; E.line([[x + 6, 22], [x + 65, -44]], H.beamL, 10, "butt"); E.line([[x + 65, -44], [x + 124, 22]], H.roof, 10, "butt"); }
    R(0, -58, TILE, 14, H.roofL); R(0, -58, TILE, 4, H.beamL); R(0, 20, TILE, 16, H.roofL); R(0, 20, TILE, 4, H.beamL); R(0, 32, TILE, 4, H.beamS);
    for (i = 0; i < 5; i++) { x = i * 130; P([[x - 22, 20], [x - 9, 4], [x + 9, 4], [x + 22, 20]], H.beam); if (i < 4) P([[x + 43, -44], [x + 87, -44], [x + 76, -30], [x + 54, -30]], H.beam); }
    /* on the wall under it, the girder's shade; an air duct on straps, with its outlets */
    R(0, 36, TILE, 16, H.col);
    for (i = 0; i < 2; i++) R(130 + i * 260 - 4, 36, 8, 40, H.colS);
    R(0, 72, TILE, 46, H.duct); R(0, 72, TILE, 9, C.white); R(0, 104, TILE, 14, H.col);
    for (i = 0; i < 4; i++) { x = i * 130; R(x + 120, 68, 14, 54, H.colL, 2); R(x + 120, 104, 14, 18, H.colS, [0, 0, 2, 2]); }
    for (i = 0; i < 2; i++) { x = 46 + i * 260; P([[x, 118], [x + 38, 118], [x + 48, 134], [x - 10, 134]], H.col); R(x - 10, 134, 58, 5, H.colS); }
  }
  ART.roof = [[0, -334, 2 * TILE + 2, 474], 0, tile(2 * TILE, function () { roofTile(); E.at(TILE, 0, 1, 0, roofTile); })];
  /* on the wall's middle: high windows, the upper conveyor on brackets */
  ART.band = [[0, 228, 2 * TILE + 2, 184], .8, tile(2 * TILE, function () { bandTile(); E.at(TILE, 0, 1, 0, bandTile); })];
  function bandTile() {
    var i, x;
    K.sanpou.window(43, 300); K.sanpou.window(277, 300);
    /* its shade on the wall, the brackets, the side channel with its rollers */
    R(0, 372, TILE, 13, H.dim);
    for (i = 0; i < 2; i++) { x = 130 + i * 260; P([[x - 9, 372], [x + 9, 372], [x + 4, 394], [x - 9, 394]], H.beam); R(x - 9, 372, 5, 22, H.beamL); }
    R(0, 354, TILE, 18, H.beam); R(0, 354, TILE, 3.4, H.beamL); R(0, 368, TILE, 4, H.beamS); for (i = 0; i < 20; i++) O(13 + i * 26, 362.6, 3, H.colL);
    R(0, 350, TILE, 4.6, mix(C.tyre, H.beamS, .35));
  }
  /* a wall clock, about twenty past eight */
  function clock() {
    O(4, 5, 32, H.dim); O(0, 0, 32, C.navy); O(0, 0, 26.5, C.white); for (var i = 0; i < 12; i += 3) { var a = i * Math.PI / 6; O(Math.cos(a) * 21, Math.sin(a) * 21, 2.2, C.concD); }
    E.line([[0, 0], [-10.5, 7]], C.navy, 5); E.line([[0, 0], [14, 13]], C.navy, 3.6); O(0, 0, 3.6, C.ver);
  }
  /* the loading side's big windows: morning outside, tree tops and far hills. n panes of 213, 14 between them */
  function view(n, trees, cloud) {
    var W = n * 227 - 14;
    return function () {
      var i, x, d = ""; for (i = 0; i < n; i++) d += "M" + i * 227 + " -108h213v108h-213Z";
      R(-8, -116, W + 16, 124, C.white, 3);
      E.clip(d, function () {
        R(0, -108, W, 108, E.vgrad(-108, -24, [[0, "#7cc6ea"], [.55, "#b9e2ea"], [1, "#f9efd2"]]));
        K.cloud(cloud[0], cloud[3], cloud[1], cloud[2]);
        K.ridge(-40, W + 60, 0, 46, "#a9d3dc", 5); K.ridge(-40, W + 60, 0, 27, "#8cc6b8", 9);
        trees.forEach(function (a) { K.tree(a[0], 26, a[1], a[2]); }); K.hedge(-20, W + 20, 8, 22, 3, 0);
      });
      for (i = 0; i < n; i++) { x = i * 227; R(x + 103.5, -108, 6, 108, H.colL); R(x, -108, 213, 5, H.col); }
      R(-12, 4, W + 24, 8, C.white, 2); R(-12, 9, W + 24, 6, H.col, [0, 0, 2, 2]);
    };
  }
  ART.view = [[-206, -118, 660, 136], .8, function () { E.at(-170, -54, 1, 0, clock); view(2, [[18, 24, 0], [60, 32, 1], [118, 26, 5], [196, 35, 3], [262, 25, 2], [330, 31, 4], [408, 26, 0], [440, 30, 7]], [52, 150, 1, -48])(); }];
  /* the last bay: a window of two panes and, under it, dock door 7. Both look out on the same row of trees: crowns in the window, the trunks under them, the hedge
     and the yard in the door */
  ART.bay7 = [[-14, -118, 241, 322], .8, function () {
    view(1, [[24, 30, 3], [92, 25, 0], [150, 34, 7], [204, 26, 1]], [118, 84, 2, -58])(); K.sanpou.dockIn(48, 197, 7, 1, 1);
    E.at(48, 197, 1, 0, function () {
      E.clip("M0 -117H100V0H0Z", function () {
        R(0, -117, 100, 117, "#bfe3e6"); K.ridge(-30, 130, -20, 78, "#a9d3dc", 9);
        [[54, 32, 3], [6, 37, 1], [101, 39, 7]].forEach(function (a) { K.tree(a[0], -20, a[1], a[2]); });
        K.hedge(-8, 108, -20, 20, 5, 0); R(0, -22, 100, 22, MAT.pale[0]); R(0, -22, 100, 3, C.white); R(0, -8, 100, 8, C.concD); R(0, -8, 100, 3, C.whiteS);
        R(0, -117, 4, 117, E.rgba(C.navy, .12));
      });
    });
  }];
  /* the far row of racking: two tones on the wall, no detail; tile 360 */
  ART.far = [[-1, -334, 370, 336], .8, function () {
    var t = mix(H.dim, H.col, .4), g = [mix(H.dim, H.wall, .4), H.dim, mix(H.dim, H.wallL, .7)], q = E.rng(12), i, x, w, h;
    [0, 60, 120, 196, 272].forEach(function (y, l) { for (i = 0, x = 12; i < 5; i++) { w = 44 + q() * 14; h = 28 + q() * 20; if ((i + l * 2) % 5 !== 3) { R(x, -y - h, w, h, g[(i + l) % 3]); R(x + w - 9, -y - h, 9, h, t); } x += 69; } if (l) R(0, -y, 360, 6, t); });
    [0, 96, 216, 360].forEach(function (p) { R(p, -330, 7, 330, t); });
  }];
  /* ---------- .9: racking, drawn at .9 so that its top stock stays clear below the upper conveyor. A bay is BAY wide ---------- */
  var BAY = 162;
  function racks(list) { list.forEach(function (i, n) { K.rack(n * 180, 0, i, { pale: .1, end: n === list.length - 1 }); }); }
  /* folding totes, the coloured ones: a stack, each 44 x 22 */
  function totes(x, y, list) { list.forEach(function (m, i) { var a = MAT[m][0], b = MAT[m][1], v = y - i * 22; R(x, v - 22, 44, 22, b, 2); R(x, v - 22, 36, 22, a, [2, 0, 0, 2]); R(x - 1, v - 22, 46, 4.4, mix(a, C.white, .45), 1.5); R(x + 13, v - 13, 12, 4, b, 2); }); }
  ART.rackA = [[-6, -326, 3 * BAY + 14, 334], .9, function () { E.at(0, 0, .9, 0, function () { racks([0, 2, 5]); }); }];
  /* beside the way out, in layer 1 (drawn at .866, so that at full zoom it is as large as the racking on the left): the kit's own floor stock is left out of the first bay; there stand the totes and one single pallet for the next truck */
  ART.rackC = [[-6, -326, 2 * BAY + 14, 334], 1, function () {
    E.at(0, 0, .866, 0, function (g) {
      g.save(); g.beginPath(); g.rect(-6, -400, 400, 346); g.rect(-6, -55, 20, 64); g.rect(174, -55, 220, 64); g.clip(); racks([3, 1]); g.restore();
      K.pallet(14, 0, -1); totes(22, -8, ["sage", "glass"]); K.pallet(106, 0, 0);
    });
  }];

  /* ---------- .94: the back lane ---------- */
  ART.office = [[-6, -254, 258, 262], .94, function () { K.sanpou.office(0, 0); R(67, -22, 133, 22, H.colL); R(200, -22, 33, 22, H.col); }];                 // a steel-blue base: truck 1's white roof stands in front of it

  /* a hanging lamp, drawn live: rod, dome, a warm glass */
  function lamp(x, y) {
    R(x - 2.5, -334, 5, 334 + y - 34, H.beamS); R(x - 9, y - 38, 18, 12, C.navy, 3);
    E.fill("M" + (x - 46) + " " + y + "C" + (x - 42) + " " + (y - 24) + " " + (x - 22) + " " + (y - 30) + " " + x + " " + (y - 30) + "C" + (x + 22) + " " + (y - 30) + " " + (x + 42) + " " + (y - 24) + " " + (x + 46) + " " + y + "Z", C.steel);
    E.fill("M" + (x - 46) + " " + y + "C" + (x - 42) + " " + (y - 24) + " " + (x - 22) + " " + (y - 30) + " " + x + " " + (y - 30) + "L" + (x - 6) + " " + (y - 30) + "C" + (x - 22) + " " + (y - 24) + " " + (x - 30) + " " + (y - 14) + " " + (x - 32) + " " + y + "Z", C.steelL);
    R(x - 46, y, 92, 5, C.navy, 2); E.fill("M" + (x - 34) + " " + (y + 5) + "H" + (x + 34) + "C" + (x + 26) + " " + (y + 17) + " " + (x - 26) + " " + (y + 17) + " " + (x - 34) + " " + (y + 5) + "Z", C.warm);
  }

  /* ---------- 1: the driver's signal (only on upright pictures: a wide one has the lamp on the end wall, seams.js). It stands beyond the belt's lane, on a small
     island, so truck 2 drives past in front of it; its lamps are above the truck's roof ---------- */
  function signal(x, y, go) {
    var am = mix("#ffb347", C.under, go), gr = mix(C.under, C.treeL, go), v = y - 164;
    O(x + 4, y + 1, 19, E.rgba(C.navy, .16), 4.5); O(x, y - 1, 16, C.concD, 4.5); O(x, y - 3, 16, C.conc, 4); R(x - 3.5, v + 50, 7, y - v - 52, C.steel); R(x - 3.5, v + 50, 2.4, y - v - 52, C.steelL);
    R(x - 13, v, 26, 52, C.navy, 5); R(x - 13, v, 4, 52, C.steel, [5, 0, 0, 5]);
    O(x, v + 14, 8, am); O(x, v + 37, 8, gr); O(x - 2.4, v + 11.4, 2.6, mix(C.white, am, go)); O(x - 2.4, v + 34.4, 2.6, mix(gr, C.white, go));
  }
  /* the belt's stands: two short posts under one head plate, in line with the hood's foot plate and clear of it; none behind truck 1, where they stood between its wheels */
  function stands() {
    R(2820, 848, 1262, 7, E.rgba(C.navy, .13), 3);
    for (var x = hoodX() + 30; x < 4040; x += 152) if (E.seen(x - 10, 60)) { [x, x + 22].forEach(function (p) { R(p, 843, 6, 6, C.steel); R(p, 843, 2, 6, C.steelL); R(p - 2, 847, 10, 4, C.navy, 1.2); }); R(x - 3, 842, 34, 4, C.navy, 1); }
  }

  /* ---------- the picture ---------- */
  function upper(T) {                                                                           // cartons on the upper conveyor: one endless uneven row, 52 units a second
    var L = 1240, a = [[0, 46, 34, 0], [150, 38, 28, 4], [262, 52, 26, 2], [520, 44, 36, 7], [640, 34, 24, 3], [905, 50, 32, 1], [1060, 40, 30, 5]], s = T * 52, n0 = Math.floor((E.lay.l - s - 60) / L), n1 = Math.floor((E.lay.r - s) / L), n, i, x;
    for (n = n0; n <= n1; n++) for (i = 0; i < a.length; i++) { x = n * L + a[i][0] + s; if (E.seen(x, 60)) K.carton(x, 350, a[i][1], a[i][2], a[i][3]); }
  }
  function each(x0, x1, step, fn) { for (var x = x0; x < x1; x += step) if (E.seen(x, step)) fn(x); }
  /* the sun through the windows on our side: panes of light on the wall, leaning right */
  function ray(x, y) { [0, 1].forEach(function (j) { for (var i = 0; i < 3; i++) slant(x + i * 58 + j * 30, y + j * 76, 50, 68, 27, H.ray); }); }

  root.F2S.s2 = function (t, T) {
    var g = E.ctx, x, FT = forkT(T), T3 = rear3(), F0 = restX(T3), fx = F0 + forkPath(FT) * (T3 - 80 - F0) / RUN, up = forkUp(FT), has = FT < 12.1, b = M.box(T);
    /* --- .8: the wall and all that is built into it --- */
    M.layer(T, 2, .8, function (c, l) {
      /* three full bands of colour, each laid whole and 2 under the next, then every second panel in its lighter tone: no joint can let another colour through */
      R(l.l, l.t, l.r - l.l, 364 - l.t, H.up); R(l.l, 362, l.r - l.l, 218, H.wall); R(l.l, 578, l.r - l.l, 164, H.low);
      for (x = Math.floor((l.l - T0) / 260) * 260 + T0 + 130; x < l.r; x += 260) { R(x, l.t, 130, 362 - l.t, H.upL); R(x, 362, 130, 216, H.wallL); R(x, 578, 130, 164, H.lowL); }
      R(l.l, 576, l.r - l.l, 5, H.line); R(l.l, 690, l.r - l.l, 52, H.skirt);
      if (l.t < 142) each(T0, 4900, 2 * TILE, function (x) { put("roof", x, 0); });
      each(T0, 4900, 2 * TILE, function (x) { put("band", x, 0); });
      upper(T);
      ray(3252, 432); put("far", 2750, FLOOR);
      put("view", 3680, 524); put("bay7", 4196, 524);
      /* the columns, wall to floor, each on its base plate; the plate is lower than the trucks' roofs, so none peeps over them. None beside the end wall */
      each(T0 - 13, 4600, TILE, function (x) { if (l.t < 150) P([[x - 26, 36], [x + 52, 36], [x + 26, 74], [x, 74]], H.beam); R(x, 36, 26, 706, H.col); R(x, 36, 7, 706, H.colL); R(x + 20, 36, 6, 706, H.colS);
        R(x - 6, 709, 38, 33, H.beam); R(x + 24, 709, 8, 33, H.beamS); R(x - 6, 709, 38, 3.4, H.beamL); });
    });
    /* --- the back lane's floor --- */
    M.layer(T, 2, .94, function (c, l) {
      R(l.l, FLOOR, l.r - l.l, 400, H.lane); R(l.l, FLOOR, l.r - l.l, 32, H.laneL); R(l.l, FLOOR, l.r - l.l, 4, H.colL);
      each(2900, 4860, TILE, function (x) { light(x, 772, 74, 42, 7, 36, H.pool); });
    });
    /* --- .9 --- */
    M.layer(T, 2, .9, function () { put("rackA", V.W > 2800 ? 2672 : 2690, FLOOR); });
    /* the last bay stands against the end wall and moves with it: in a slower layer it slid out of a wide picture again while the camera was still coming.
       Its foot keeps to the lane's floor line, which zooms a little less */
    M.layer(T, 2, 1, function () { put("rackC", V.tall ? 4640 : 4620, M.LINE - (M.LINE - FLOOR) * (1 + (M.zoom(T) - 1) * .94) / M.zoom(T)); });
    /* --- .94: what stands in the back lane --- */
    M.layer(T, 2, .94, function (c, l) {
      if (l.t < 195) for (x = 2760; x < 4900; x += TILE) if (E.seen(x - 60, 120)) lamp(x, 176);
      put("office", 2850, FLOOR);
      /* the forklift is cut at truck 3's rear plane: what is beyond it is inside the truck, and no shadow lies on another */
      g.save(); g.beginPath(); g.rect(l.l, l.t, T3 - l.l, l.b - l.t); g.clip();
      K.forklift(fx, FLOOR, { fork: up, dist: fx - F0, load: has ? 1 : null }); g.restore();
      E.tag("s2-forklift", fx, FLOOR - 90, has ? 140 : 80, 90, "move", "lane");
      K.truck(T3, FLOOR, .8, { door: 1, light: "hall", bake: V.tall ? 1.2 : 1.25 });
      E.tag("s2-truck3-name", T3 + 15, FLOOR - 105, 134, 34, "keep");
    });
    /* --- 1 --- */
    M.layer(T, 2, 1, function (c, l) {
      if (V.tall && V.W < POST_W) signal(SIG, 806, E.smooth(T, 15.4, 15.7));
      R(l.l, 838, l.r - l.l, 40, H.floor); R(l.l, 876, l.r - l.l, l.b - 876 + 10, H.front); R(l.l, 882, l.r - l.l, 7, H.line);
      R(l.l, 1000, l.r - l.l, l.b - 990, H.frontD);
      each(2700, 4900, 620, function (x) { var n = (x - 2700) / 620 % 2, i; for (i = 0; i < 3 - n; i++) slant(x + n * 60 + i * 92, 912, 84, 66, 58, H.poolF); });
      x = hoodX(); K.hood(x, 822, E.lin(b, x + 109, x + 136));
      stands();
      g.save(); g.beginPath(); g.rect(l.l, 700, l.r - l.l, 143.2); g.clip(); K.belt(2820, 4136, b, { back: E.sine(T, 14.2, 14.8) }); g.restore();
      /* on the belt: two plain cartons, then THE box; into the truck's body, whose side (drawn later) covers them */
      g.save(); g.beginPath(); g.rect(2820, 600, 1326, 260); g.clip();
      [[560, 2], [300, 1]].forEach(function (q, n) { var p = b + q[0] - 60; if (p < 4146) { K.carton(p, 822, 60, 52, q[1]); E.tag("s2-carton" + n, p, 770, Math.max(1, Math.min(60, 4146 - p)), 52, "move", "belt"); } });
      if (b - 94 < 4146 && T < 15.4) { K.box(b - 94, 822); }
      g.restore();
      if (b - 94 < 4146) E.tag("s2-box", b - 94, 750, Math.min(94, 4240 - b), 72, "move", "belt");
      if (b < 4132) E.tag("s2-box-name", b - 94, 750, 94, 72, "keep");
    });
  };

  /* ---------- drawn ahead, one by one ---------- */
  Object.keys(ART).forEach(function (n) { root.F2W.push({ scene: "s2", fn: function () { art(n); } }); });
  root.F2W.push({ scene: "s2", fn: function () { K.box(0, 0); } });
  root.F2W.push({ scene: "s2", fn: function () { K.forklift(0, 0, { load: 1 }); } });
  root.F2W.push({ scene: "s2", fn: function () { K.truck(0, 0, .8, { door: 1, light: "hall", bake: V.tall ? 1.2 : 1.25 }); } });
})(window);
