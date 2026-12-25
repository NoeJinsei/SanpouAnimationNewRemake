/* Scene 02, 積込: the hall. First seen past the core tower's edge (about 7, 5 on the widest frame), last seen left of the end wall (about 20.5).
   Everything of the hall except truck 1, truck 2 and the two end walls (seams.js draws those). DIRECTION.md section 3 and 9; what I changed: CHANGES-s2.md.
   Layers, back to front, each with its one factor for the whole shot:
     .6   the country outside, seen only through the big window and dock door 9; its sky (.08) and its far ridge (.3) have the size of that layer but pass more slowly, as they do beside the end wall
     .8   roof, wall and everything built into it: high windows, upper conveyor, the racking over the docks, big window, dock door 9, clock, columns
     .94  the back lane's floor    .8  what stands on it against the wall: the last racking bays    .9  racking    .94  lamps, office, forklift, truck 3    1  scan hood, belt, cartons, the box, front floor
   World x 2820 (core tower) to 4700 (end wall). Every picture is a pure function of the film time T. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, V = E.V, C = K.C, M = K.M, MAT = K.MAT, mix = E.mix, R = E.rect, O = E.circ, P = E.poly;

  /* ---------- the hall's one blue family and its warm light ---------- */
  var H = {
    roof: "#7d9ddc", roofL: "#8dabe4", beam: "#5f82cc", beamL: "#9fbaee", beamS: "#4a6bb6",
    up: "#b3d5f1", upL: "#c2dff6", wall: "#f1e2c9", wallL: "#f7ebd3", low: "#7bc4c0", lowL: "#8acec7", dim: "#c3d3ea", skirt: "#5f8fc4", col: "#94b3e6", colL: "#bcd1f5", colS: "#7597d6", duct: "#b3ccf0",
    lane: "#94b3ee", laneL: "#a1bdf2", floor: "#86a5e4", front: "#7596dc", frontD: "#698ad2", line: "#f1f5fc", pool: "#b1c7f3", poolF: "#8aa6e6"
  };

  /* ---------- where things stand ---------- */
  var FLOOR = 728, LANE = FLOOR + 8, TILE = 520, T0 = 2600;      // tiles of the wall start at 2600 + 520 n
  /* where truck 3's rear stands. An upright picture is narrow: when it comes to rest truck 3 is either wholly out of it on the left (phones and upright tablets: there is no room beside truck 2)
     or wholly in it, never cut by the frame. left = the world x at the frame's left edge at that moment, in the back lane's layer */
  function rear3() { if (!V.tall) return 3860; var left = 4254.4 - V.W / 3.003; return V.W < 1260 ? Math.min(3806, left - 242) : 3845; }
  /* the scan hood's left end: always clear of the forklift waiting behind it, and in the hold either wholly out of the picture or in it with its whole post, never a
     stub of its arm at the edge. e = the world x at the left edge in the hold. The belt's stands keep their distance from its foot */
  function hoodX() { if (V.tall) return 3170; var e = M.cam(14.6) - V.W / 2 / M.zoom(14.6), out = Math.min(3234, e - 166); return out > 3170 ? out : 3200; }
  /* where the forklift waits: beside the hood, never behind its arm */
  function restX(T3) { return V.tall ? Math.max(V.W < 1000 ? 3415 : 3430, T3 - 377) : 3506; }
  /* the forklift: drives with its pallet low, slows down behind truck 3 and lifts, creeps in, sets it down inside, backs away empty and stands. On an upright picture the whole job is .5 s later:
     there it would otherwise drive in step with the camera, half cut off at the frame's edge */
  var RUN = 297, forkPath = M.walk(0, [[9, 0], [10, 205.2], [10.2, 205.2], [11, 20], [11.2, 20], [11.6, 85], [11.7, 85], [12.4, 0], [12.45, 0], [13.5, -155.6], [13.95, -155.6], [15.2, 0]]);   // long ramps: it brakes and backs away like something heavy
  function forkT(T) { return V.tall ? T - .5 : T; }
  function forkUp(T) { return 5 + 5 * E.sine(T, 8.4, 8.9) + 38 * E.sine(T, 10, 11.15) - 18 * E.sine(T, 12, 12.42) - 24 * E.sine(T, 13.5, 14.9); }

  /* the size of a layer now, and the place in the frame of a point of it (as M.layer sets it) */
  function size(T, f) { return M.B() * (1 + (M.zoom(T) - 1) * f); }
  function onX(T, f, x) { return V.W / 2 + (x - 3800 - (M.cam(T) - 3800) * f) * size(T, f); }
  function onY(T, f, y) { return M.LINE + (y - M.LINE) * size(T, f); }
  /* where a thing of layer .8 stands on the back lane: the lane's floor zooms a little more than the wall, so its line climbs a few units on it */
  function foot8(T) { return M.LINE - (M.LINE - FLOOR) * size(T, .94) / size(T, .8); }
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
    /* a roof light: two panes of the sky that stands in the high windows, in the same white frame, with the same soft light on the glass */
    R(142, -334, 236, 176, H.beamL); R(148, -334, 224, 166, C.white); [154, 264].forEach(function (x) { R(x, -334, 102, 160, E.vgrad(-334, -174, [[0, "#7cc6ea"], [.6, "#b9e2ea"], [1, "#cfe8f2"]])); slant(x + 52, -334, 30, 160, -40, E.rgba(C.white, .35)); }); R(142, -158, 236, 8, H.beamS);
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
  ART.clock = [[-34, -34, 72, 74], .8, clock];
  /* The country outside the window and the door under it, in its own slower layer, so that it lies far behind the wall. The near part is one picture: a wood on its slope, its shade and a meadow
     under it, and before them trees, a hedge and the yard where the trucks come in, which only the door is low enough to show. Kept as wide as the present picture can ever look along it */
  function outside() { var a = V.W < 900 ? 3950 : V.W < 2200 ? 3830 : 3590, b = V.W < 900 ? 4400 : V.W < 2200 ? 4520 : 4910; return E.art("s2-outside" + a, [a, 430, b - a, 296], top(.6), function () {
    var lawn = mix("#a6d47f", "#c6e08a", .5), wood = mix(C.treeS, C.treeDS, .35), x, p;
    R(a, 566, b - a, 90, lawn); p = new Path2D("M3560 626"); for (x = 3560; x < 4940; x += 230) p.bezierCurveTo(x + 70, 612, x + 130, 640, x + 230, 626); p.lineTo(4940, 638); for (x = 4940; x > 3560; x -= 230) p.bezierCurveTo(x - 100, 652, x - 160, 626, x - 230, 638); E.fill(p, mix(lawn, C.white, .32));
    /* the wood goes on downward: deep shade under the crowns, its edge rolling over the meadow, a few trunks in it */
    p = new Path2D(); p.moveTo(3560, 540); p.lineTo(3560, 608); for (x = 3560; x < 4940; x += 115) { p.bezierCurveTo(x + 20, 618, x + 46, 617, x + 62, 608); p.bezierCurveTo(x + 78, 600, x + 98, 600, x + 115, 608); } p.lineTo(4940, 540); p.closePath(); E.fill(p, wood);
    [[3590, 45, 0], [3648, 53, 1], [3722, 43, 5], [3786, 50, 3], [3846, 42, 2], [3914, 54, 4], [3972, 44, 0], [4046, 49, 3], [4104, 41, 6], [4166, 53, 1], [4232, 45, 5], [4304, 51, 0], [4362, 42, 3], [4430, 54, 2], [4492, 44, 4], [4564, 50, 1], [4622, 43, 0], [4690, 53, 3], [4760, 45, 5], [4824, 51, 4], [4890, 44, 1]].forEach(function (q, i) { K.tree(q[0], 557 + (i % 3) * 4, q[1], q[2]); });
    /* the yard: a berth has a way in. Its bay lines are set so that one stands near the middle of the door in the hold */
    R(a, 650, b - a, 76, C.road); R(a, 650, b - a, 4, C.conc); R(a, 654, b - a, 3, C.roadEdge); for (x = 3594; x < 4940; x += 92) slant(x, 664, 6, 60, -26, C.roadLine);
    K.hedge(3560, 4940, 650, 26, 6, 1);
    [[3650, 30, 4], [3770, 36, 7], [3878, 29, 6], [3976, 35, 4], [4076, 30, 7], [4164, 36, 6], [4262, 30, 4], [4364, 36, 7], [4470, 30, 6], [4590, 36, 4], [4720, 30, 7], [4840, 35, 6]].forEach(function (q) { K.tree(q[0], 648, q[1], q[2]); });
  }); }
  /* the far ridge, in pieces 900 wide; its crest stays under the clouds everywhere, for the two pass at different speeds */
  function ridge(j) { var a = 3100 + j * 900; return E.art("s2-ridge" + j, [a - 2, 370, 904, 230], top(.6), function () { K.ridge(3040, 5860, 640, 214, "#a9d3dc", 5); K.ridge(3040, 5860, 660, 214, "#8cc6b8", 9); }); }
  /* the clouds, one in the panes at any time: [x, base, width, outline], again every 820 */
  var PUFF = [[4140, 412, 112, 1], [4382, 404, 80, 2], [4506, 416, 100, 0], [4722, 406, 90, 3]];
  function puff(i) { return E.art("s2-puff" + i, [-2, -PUFF[i][2] * .33, PUFF[i][2] + 4, PUFF[i][2] * .36], top(.6), function () { K.cloud(0, 0, PUFF[i][2], PUFF[i][3]); }); }
  /* draws it in one opening of the wall, given in the wall's own units. The clip lies on whole pixels, just under the frame that is stamped over it. Sky, clouds and ridge have the size and the height of
     the .6 layer, but pass at .08 and .3 of the camera's way, like the sky of scene 03 beside them; all of them stand as drawn when the camera rests (14.6) */
  function lookOut(T, x0, y0, x1, y1) {
    var g = E.ctx, k = V.k, a = Math.floor(onX(T, .8, x0) * k), b = Math.ceil(onX(T, .8, x1) * k), c = Math.floor(onY(T, .8, y0) * k), d = Math.ceil(onY(T, .8, y1) * k), way = M.cam(T) - M.cam(14.6);
    if (b < E.lay.l * k || a > E.lay.r * k) return;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(a, c, b - a, d - c); g.clip(); E.base(); M.layer(T, 2, .6, function (q, l) {
      var u = Math.max(l.l, (a / k - l.ox) / l.k), v = Math.min(l.r, (b / k - l.ox) / l.k), s = way * .52, r = way * .3, i, n;
      function inside(x, w) { return x + w > u && x < v; }
      if (y0 < 560) {
        R(u - 2, 350, v - u + 4, 250, E.vgrad(366, 540, [[0, "#7cc6ea"], [.55, "#b9e2ea"], [1, "#f9efd2"]]));
        for (n = -2; n < 3; n++) for (i = 0; i < 4; i++) if (inside(PUFF[i][0] + n * 820 + s, PUFF[i][2])) E.put(puff(i), PUFF[i][0] + n * 820 + s, PUFF[i][1]);
        for (i = 0; i < 3; i++) if (inside(3100 + i * 900 + r, 900)) E.put(ridge(i), r, 0);
      }
      E.put(outside(), 0, 0);
    }); g.restore(); E.base();
  }
  /* the last bay of the wall: the frame of a window of two panes and, under it, dock door 9 (the front row outside carries 1 to 8); glass and opening are left free for the country outside */
  ART.bay7 = [[-14, -118, 241, 322], .8, function () {
    R(-8, -116, 229, 8, C.white, [3, 3, 0, 0]); R(-8, -110, 8, 114, C.white); R(213, -110, 8, 114, C.white); R(-8, 0, 229, 8, C.white); R(103.5, -108, 6, 108, H.colL); R(0, -108, 213, 5, H.col);
    R(-12, 4, 237, 8, C.white, 2); R(-12, 9, 237, 6, H.col, [0, 0, 2, 2]);
    E.at(48, 197, 1, 0, function () { E.clip("M-60 -200H160V20H-60ZM0 -117V0H100V-117Z", function () { K.sanpou.dockIn(0, 0, 9, 1, 1); }); R(0, -117, 4, 117, E.rgba(C.navy, .12)); R(0, -5, 100, 5, H.skirt); });
  }];
  /* The bay between the two columns: racking built over the back lane, two levels of stock between the upper conveyor and the dado. Its end posts stand behind the columns and carry it to the floor; the post in the
     middle ends at the lowest beam, nothing is under it: so the lane keeps a plain wall and no stick shows under truck 3. Its goods are the same solid cartons as on every other shelf; only the steel is a little paler than in front.
     A number is a pallet's load, a list is folding totes on an empty pallet, -2 a place left free. x 3636 to 4164, in world units */
  ART.over = [[3634, 420, 532, 324], .8, function () {
    var rack = mix(C.steel, C.whiteS, .45), lit = mix(rack, C.white, .5), dark = mix(rack, C.steel, .25);
    function pal(x, y, i) { E.at(x, y, .9, 0, function () { K.pallet(0, 0, i.length ? -1 : i, { foot: false }); if (i.length) totes(8, -8, i); }); }
    [[566, [0, 5, ["glass", "sage"], 3, -2, 7]], [488, [9, 2, 7, ["sage", "sage"], 0, 6]]].forEach(function (l) {
      l[1].forEach(function (i, n) { if (i !== -2) pal([3672, 3750, 3824, 3922, 3999, 4075][n], l[0], i); });
      R(3636, l[0], 528, 7, rack); R(3636, l[0], 528, 2.2, lit); R(3636, l[0] + 5.2, 528, 1.8, dark);
    });
    R(3636, 426, 528, 5, rack); R(3636, 426, 528, 1.8, lit);
    [3636, 3896, 4156].forEach(function (x) { var h = x === 3896 ? 152 : 318; R(x, 424, 8, h, rack); R(x, 424, 2.4, h, lit); R(x + 6, 424, 2, h, dark); [566, 488].forEach(function (y) { R(x - 1.5, y - 2, 11, 12, dark, 1.5); }); });
  }];
  /* ---------- .9: racking, drawn at .9 so that its top stock stays clear below the upper conveyor. A bay is BAY wide ---------- */
  var BAY = 162;
  /* skip = for each bay its places left empty, level * 2 + place */
  function racks(list, skip) { list.forEach(function (i, n) { K.rack(n * 180, 0, i, { pale: .1, end: n === list.length - 1, skip: skip && skip[n] }); }); }
  /* folding totes, the coloured ones: a stack, each 44 x 22 */
  function totes(x, y, list) { list.forEach(function (m, i) { var a = MAT[m][0], b = MAT[m][1], v = y - i * 22; R(x, v - 22, 44, 22, b, 2); R(x, v - 22, 36, 22, a, [2, 0, 0, 2]); R(x - 1, v - 22, 46, 4.4, mix(a, C.white, .45), 1.5); R(x + 13, v - 13, 12, 4, b, 2); }); }
  /* the office stands in front of the first two bays and the first pallet of the third: what they have on the floor is left out, feet and all, or it shows as crumbs under the office's base (its layer zooms a little more). Nor does anything stand on the 222 beam where the office's roof line would cut it: only the last place, right of the office, is taken */
  ART.rackA = [[-6, -326, 3 * BAY + 14, 334], .9, function () { E.at(0, 0, .9, 0, function (g) { g.save(); g.beginPath(); g.rect(-6, -400, 600, 346); g.rect(454, -55, 140, 64); g.clip(); racks([0, 2, 5], [[6, 7], [6, 7], [6]]); g.restore(); }); }];
  /* beside the way out, in the wall's own layer, so that it never moves before the window or the door (drawn at .91: at full zoom as large as the racking on the left, its top stock clear of the upper conveyor): the kit's own floor stock is left out of the first bay; there stand the totes and one single pallet for the next truck */
  ART.rackC = [[-6, -332, 2 * 164 + 14, 340], .8, function () {
    E.at(0, 0, .91, 0, function (g) {
      g.save(); g.beginPath(); g.rect(-6, -400, 400, 346); g.rect(-6, -55, 20, 64); g.rect(174, -55, 220, 64); g.clip(); racks([3, 1]); g.restore();
      K.pallet(14, 0, -1); totes(22, -8, ["sage", "glass"]); K.pallet(106, 0, 0);
    });
  }];

  /* ---------- .94: the back lane ---------- */
  ART.office = [[-6, -254, 258, 262], .94, function () { K.sanpou.office(0, 0); R(67, -22, 159, 22, H.colL); R(226, -22, 7, 22, H.col); }];                 // a steel-blue base: truck 1's white roof stands in front of it

  /* a hanging lamp, drawn live: rod, dome, a warm glass */
  function lamp(x, y) {
    R(x - 2.5, -334, 5, 334 + y - 34, H.beamS); R(x - 9, y - 38, 18, 12, C.navy, 3);
    E.fill("M" + (x - 46) + " " + y + "C" + (x - 42) + " " + (y - 24) + " " + (x - 22) + " " + (y - 30) + " " + x + " " + (y - 30) + "C" + (x + 22) + " " + (y - 30) + " " + (x + 42) + " " + (y - 24) + " " + (x + 46) + " " + y + "Z", C.steel);
    E.fill("M" + (x - 46) + " " + y + "C" + (x - 42) + " " + (y - 24) + " " + (x - 22) + " " + (y - 30) + " " + x + " " + (y - 30) + "L" + (x - 6) + " " + (y - 30) + "C" + (x - 22) + " " + (y - 24) + " " + (x - 30) + " " + (y - 14) + " " + (x - 32) + " " + y + "Z", C.steelL);
    R(x - 46, y, 92, 5, C.navy, 2); E.fill("M" + (x - 34) + " " + (y + 5) + "H" + (x + 34) + "C" + (x + 26) + " " + (y + 17) + " " + (x - 26) + " " + (y + 17) + " " + (x - 34) + " " + (y + 5) + "Z", C.warm);
  }

  /* where the belt ends, short of truck 2's tail. On a phone the hold's left edge lies just there: the belt ends as far to the left as the picture is wide, so that its end drum is not left at the edge as a dark nick */
  /* the plate that reaches from the belt into the truck is longer by as much there; it slides back under the belt with the kit's own piece of it (back 0..1) */
  function plate(back) { var n = 4136 - beltEnd(), x = beltEnd() - 12 - (60 + n) * back, i; if (n) { R(x, 822, n + 12, 8, C.steel, 1.5); R(x, 822, n + 12, 2.6, C.hubS, 1.5); for (i = 16; i < n + 8; i += 15) O(x + i, 827.2, 1.9, C.whiteS); } }
  function beltEnd() { return 4136 - (V.tall && V.W < 700 ? E.clamp(V.W - 600, 8, 48) : 0); }
  /* the belt's stands: two short posts under one head plate, in line with the hood's foot plate and clear of it */
  function stands() {
    R(2820, 848, beltEnd() - 2874, 7, E.rgba(C.navy, .13), 3);
    for (var h = hoodX(), x = h + 30 - 152 * 5; x < 4040; x += 152) if (x > 2850 && E.seen(x - 10, 60)) { [x, x + 22].forEach(function (p) { R(p, 843, 6, 6, C.steel); R(p, 843, 2, 6, C.steelL); R(p - 2, 847, 10, 4, C.navy, 1.2); }); R(x - 3, 842, 34, 4, C.navy, 1); }
  }

  /* ---------- the picture ---------- */
  function upper(T) {                                                                           // cartons on the upper conveyor: one endless uneven row, 52 units a second
    var L = 1240, a = [[0, 46, 34, 0], [150, 38, 28, 4], [262, 52, 26, 2], [520, 44, 36, 7], [640, 34, 24, 3], [905, 50, 32, 1], [1060, 40, 30, 5]], s = T * 52, n0 = Math.floor((E.lay.l - s - 60) / L), n1 = Math.floor((E.lay.r - s) / L), n, i, x;
    for (n = n0; n <= n1; n++) for (i = 0; i < a.length; i++) { x = n * L + a[i][0] + s; if (E.seen(x, 60)) K.carton(x, 350, a[i][1], a[i][2], a[i][3]); }
  }
  function each(x0, x1, step, fn) { for (var x = x0; x < x1; x += step) if (E.seen(x - 30, step + 30)) fn(x); }      // a column's bracket reaches 26 to the left of its place

  root.F2S.s2 = function (t, T) {
    var g = E.ctx, x, FT = forkT(T), T3 = rear3(), F0 = restX(T3), fx = F0 + forkPath(FT) * (T3 - 80 - F0) / RUN, up = forkUp(FT), has = FT < 12.45, b = M.box(T);
    /* --- .8: the wall and all that is built into it --- */
    M.layer(T, 2, .8, function (c, l) {
      /* three full bands of colour, each laid whole and 2 under the next, then every second panel in its lighter tone: no joint can let another colour through */
      R(l.l, l.t, l.r - l.l, 364 - l.t, H.up); R(l.l, 362, l.r - l.l, 218, H.wall); R(l.l, 578, l.r - l.l, 164, H.low);
      for (x = Math.floor((l.l - T0) / 260) * 260 + T0 + 130; x < l.r; x += 260) { R(x, l.t, 130, 362 - l.t, H.upL); R(x, 362, 130, 216, H.wallL); R(x, 578, 130, 164, H.lowL); }
      R(l.l, 576, l.r - l.l, 5, H.line); R(l.l, 690, l.r - l.l, 52, H.skirt);
      if (l.t < 142) each(T0, 4900, 2 * TILE, function (x) { put("roof", x, 0); });
      each(T0, 4900, 2 * TILE, function (x) { put("band", x, 0); });
      upper(T);
      /* on a phone the page's second button is where the clock hangs on a wide picture: there it hangs lower; on an upright tablet higher, midway between the conveyor's bracket and the column */
      if (V.tall && V.W >= 900) put("clock", 3578, 430); else put("clock", V.tall ? 3530 : 3510, V.tall ? 537 : 470); put("over", 0, 0);
    });
    lookOut(T, 4196, 416, 4409, 524); lookOut(T, 4244, 603, 4344, 720);
    M.layer(T, 2, .8, function (c, l) {
      put("bay7", 4196, 524);
      /* the columns, wall to floor, each on its base plate; the plate is lower than the trucks' roofs, so none peeps over them. None beside the end wall */
      each(T0 - 13, 4600, TILE, function (x) { if (l.t < 150) P([[x - 26, 36], [x + 52, 36], [x + 26, 74], [x, 74]], H.beam); R(x, 36, 26, 706, H.col); R(x, 36, 7, 706, H.colL); R(x + 20, 36, 6, 706, H.colS);
        R(x - 6, 709, 38, 33, H.beam); R(x + 24, 709, 8, 33, H.beamS); R(x - 6, 709, 38, 3.4, H.beamL); });
    });
    /* --- the back lane's floor --- */
    M.layer(T, 2, .94, function (c, l) {
      R(l.l, FLOOR, l.r - l.l, 400, H.lane); R(l.l, FLOOR, l.r - l.l, 32, H.laneL); R(l.l, FLOOR, l.r - l.l, 4, H.colL);
      each(2900, 4860, TILE, function (x) { light(x, 772, 74, 42, 7, 36, H.pool); });
    });
    M.layer(T, 2, .8, function () { put("rackC", 4578, foot8(T)); });
    /* --- .9 --- */
    M.layer(T, 2, .9, function () { put("rackA", V.W > 2800 ? 2672 : 2690, FLOOR); });
    /* --- .94: what stands in the back lane --- */
    M.layer(T, 2, .94, function (c, l) {
      if (l.t < 195) for (x = 2760; x < 4900; x += TILE) if (E.seen(x - 60, 120)) lamp(x, 176);
      put("office", 2850, FLOOR);
      /* the forklift is cut at truck 3's rear plane: what is beyond it is inside the truck, and no shadow lies on another */
      g.save(); g.beginPath(); g.rect(l.l - 40, l.t - 40, T3 - l.l + 40, l.b - l.t + 80); g.clip();
      K.forklift(fx, LANE, { fork: up, dist: fx - F0, load: has ? 1 : null }); g.restore();
      E.tag("s2-forklift", fx, LANE - 90, has ? 140 : 80, 90, "move", "lane");
      K.truck(T3, LANE, .8, { door: 1, light: "hall", bake: V.tall ? 1.2 : 1.25 });
      E.tag("s2-truck3-name", T3 + 15, LANE - 105, 134, 34, "keep");
    });
    /* --- 1 --- */
    M.layer(T, 2, 1, function (c, l) {
      R(l.l, 838, l.r - l.l, 40, H.floor); R(l.l, 876, l.r - l.l, l.b - 876 + 10, H.front); R(l.l, 882, l.r - l.l, 7, H.line);
      R(l.l, 1000, l.r - l.l, l.b - 990, H.frontD);
      each(2700, 4900, 620, function (x) { var n = (x - 2700) / 620 % 2, i; for (i = 0; i < 3 - n; i++) slant(x + n * 60 + i * 92, 912, 84, 66, 58, H.poolF); });
      x = hoodX(); K.hood(x, 822, E.lin(b, x + 109, x + 136));
      stands();
      g.save(); g.beginPath(); g.rect(l.l, 700, l.r - l.l, 143.2); g.clip(); x = E.sine(T, 13.85, 14.35); plate(x); K.belt(2820, beltEnd(), b, { back: x }); g.restore();
      /* on the belt: two plain cartons, then THE box; into the truck's body, whose side (drawn later) covers them */
      g.save(); g.beginPath(); g.rect(2820, 600, 1326, 260); g.clip();
      [[560, 2], [300, 1]].forEach(function (q, n) { var p = b + q[0] - 60; if (p < 4146) { K.carton(p, 822, 60, 52, q[1]); E.tag("s2-carton" + n, p, 770, Math.max(1, Math.min(60, 4146 - p)), 52, "move", "belt"); } });
      if (b - 94 < 4146 && T < 14.85) { K.box(b - 94, 822); }
      g.restore();
      if (b - 94 < 4146) E.tag("s2-box", b - 94, 750, Math.min(94, 4240 - b), 72, "move", "belt");
      if (b < 4132) E.tag("s2-box-name", b - 94, 750, 94, 72, "keep");
    });
  };

  /* ---------- drawn ahead, one by one ---------- */
  Object.keys(ART).forEach(function (n) { root.F2W.push({ scene: "s2", fn: function () { art(n); } }); });
  root.F2W.push({ scene: "s2", fn: outside });
  [0, 1, 2].forEach(function (i) { root.F2W.push({ scene: "s2", fn: function () { ridge(i); } }); }); [0, 1, 2, 3].forEach(function (i) { root.F2W.push({ scene: "s2", fn: function () { puff(i); } }); });
  root.F2W.push({ scene: "s2", fn: function () { K.box(0, 0); } });
  root.F2W.push({ scene: "s2", fn: function () { K.forklift(0, 0, { load: 1 }); } });
  root.F2W.push({ scene: "s2", fn: function () { K.truck(0, 0, .8, { door: 1, light: "hall", bake: V.tall ? 1.2 : 1.25 }); } });
})(window);
