/* The Sanpou buildings: the warehouse of scenes 01 and 02, the depot of scene 05. One family: white wall, navy roof edge with the vermilion line under it, navy name panel, steel canopy with its
   lamps, numbered bays with a warm hall behind them.

   All are still drawings, made live into the current context: bake them with E.art. (x, y) is always the foot, y the ground line. Nothing here keeps state.

   K.sanpou.front(0, 846, x0, x1)    the warehouse, world x 1112 to 3514, with its yard; x0, x1 = the piece being baked. The four openings and the row of high windows are left empty
   K.sanpou.hall(0, 846)             what is seen through them: the far end of the hall with its racks, lamps and the open yard door, world x 1370 to 3320
   K.sanpou.hallNear(i, x, 846)      the goods just inside opening i, x = the middle of the opening; K.sanpou.AISLE = the floor line of the machines deep in the hall
   K.sanpou.shutter()                one shutter, 150 x 150, foot at (0, 0)
   K.sanpou.signal(i, 846, go)       the lamp of bay i, live
   K.sanpou.house                    its measures: sign, left, right, doorW, doorH, ribbon
   K.sanpou.depot(x, y, o)           the depot of scene 05, 378 long; the film calls it at (1142, 664)
   K.sanpou.signs                    where the depot's name is, for E.tag "keep"
   Uses kit-nature.js (bush, hedge, tree) and kit-handling.js (carton, pallet, reel, rack, jack) while drawing.
   Box for E.art, foot at (0, 0): depot [-6, -184, 396, 192] */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K = root.K || {}, C = K.C, MAT = K.MAT, mix = E.mix, R = E.rect;
  var NAME = "三豊運輸";

  /* ---------- tones: everything comes from the one palette ---------- */
  var T = {
    wall: C.white, wallB: mix(C.white, MAT.pale[0], .42), wallS: C.whiteS, wallSB: mix(C.whiteS, C.concS, .4),
    cream: C.conc, creamB: mix(C.conc, C.white, .62), creamM: mix(C.conc, C.white, .3), creamS: mix(C.conc, C.concS, .72), creamSB: mix(C.conc, C.concS, .55),
    base: C.concS, baseS: mix(C.concS, C.concD, .4), navyL: mix(C.navy, C.cabL, .5), joint: mix(C.white, C.whiteS, .62),
    slat: MAT.pale[1], slatL: mix(MAT.pale[1], C.white, .38), slatS: mix(MAT.pale[1], C.concD, .5),
    glassL: mix(C.glass, C.white, .5), glassT: mix(C.glass, C.glassS, .75), glassSL: mix(C.glassS, C.glass, .5), glassST: mix(C.glassS, C.navy, .4),
    warmD: mix(C.warm, C.box, .5), warmL: mix(C.warm, C.white, .5), warmS: mix(C.warm, C.concS, .35), warmDS: mix(mix(C.warm, C.box, .5), C.concS, .35), blind: mix(MAT.pale[0], C.concS, .3), blindS: mix(MAT.pale[1], C.concD, .3), roofBox: MAT.pale[0], roofBoxS: MAT.pale[1], louvre: mix(MAT.pale[1], C.concD, .35),
    steelS: mix(C.steel, C.navy, .7), creamD: mix(mix(C.conc, C.concS, .72), C.concD, .3),
    amber: mix(C.fork, C.ver, .3), go: mix(C.treeL, C.tree, .35), off: C.concD,
    skyLow: mix(C.glass, C.white, .62)
  };

  /* ---------- small shared pieces ---------- */
  /* a slanted patch of light on glass, inside the pane: at = where its foot starts (0..1 of the width), w = its width (0..1) */
  function shine(x, y, w, h, at, wide, col) {
    var s = Math.min(h * .55, w * .45), a = x + (w - s) * at, b = Math.min(w * wide, x + w - s - a);
    E.poly([[a + s, y], [a + s + b, y], [a + b, y + h], [a, y + h]], col);
  }
  /* one pane. kind: 0 plain, 1 one light, 2 blind half down, 3 warm room, 4 two lights, 5 a plant on the sill; shade = it is on the wall's shaded side */
  function pane(x, y, w, h, kind, shade) {
    var top = Math.max(3, h * .1);
    if (kind === 3) {
      var d = shade ? T.warmDS : T.warmD; R(x, y, w, h, shade ? T.warmS : C.warm); R(x, y, w, top, d);
      /* tall pane: one low block. Wide pane: a desk with a screen on it */
      if (h > w) R(x, y + h * .82, w, h * .18, d); else { R(x + w * .1, y + h * .74, w * .6, h * .26, d); R(x + w * .2, y + h * .44, w * .24, h * .24, d); R(x + w * .29, y + h * .68, w * .06, h * .06, d); }
      return;
    }
    R(x, y, w, h, shade ? C.glassS : C.glass);
    if (kind === 2) { R(x, y, w, h * .45, shade ? T.blindS : T.blind); R(x, y + h * .45, w, 3, shade ? T.glassST : T.glassT); }
    if (kind === 5) { leaf(x + w * .74, y + h, h / 130); leaf(x + w * .62, y + h, h / 190); shine(x, y, w, h, 0, .24, shade ? T.glassSL : T.glassL); }
    if (kind === 1) shine(x, y, w, h, .3, .3, shade ? T.glassSL : T.glassL);
    if (kind === 4) { shine(x, y, w, h, .1, .3, shade ? T.glassSL : T.glassL); shine(x, y, w, h, .72, .12, shade ? T.glassSL : T.glassL); }
    R(x, y, w, top, shade ? T.glassST : T.glassT);
  }
  /* a band of windows with white bars between them and a sill. kinds = one per pane; from shadeX on the glass is in shade, also in the middle of a pane */
  function band(x, y, w, h, kinds, bar, shadeX) {
    var n = kinds.length, p = (w - bar * (n - 1)) / n;
    function panes(shade) { for (var i = 0; i < n; i++) pane(x + i * (p + bar), y, p, h, kinds[i], shade); }
    panes(false); if (shadeX < x + w) E.clip("M" + shadeX + " " + y + "H" + (x + w) + "v" + h + "H" + shadeX + "Z", function () { panes(true); });
    R(x - 4, y + h, w + 8, 5, T.wallS); if (shadeX < x + w) R(shadeX, y + h, x + w + 4 - shadeX, 5, T.baseS);
  }
  /* the roof line: navy band 10 high, the vermilion stripe 6 high under it. y = its top; from shadeX on in shade.
     The band oversails 4 at both ends; over = how far at the right (0 where it runs into a taller wall) */
  function roofLine(x, y, w, shadeX, over) {
    var r = x + w + (over === undefined ? 4 : over);
    R(x - 4, y, r - x + 4, 10, C.navy); R(x - 4, y, shadeX - x + 4, 3, T.navyL); R(shadeX, y, r - shadeX, 10, C.navyS);
    R(x, y + 10, w, 6, C.ver); R(shadeX, y + 10, x + w - shadeX, 6, C.verS);
  }
  /* the navy sign panel, standing a little off the wall: a flat shadow right and below, a lit top edge. From shadeX on the shadow falls on the shaded wall */
  function signPanel(x, y, w, h, off, shadeX) {
    R(x + off, y + off, w, h, T.wallS, 4); E.clip("M" + shadeX + " " + y + "h" + w + "v" + (h + off) + "h" + -w + "Z", function () { R(x + off, y + off, w, h, T.wallSB, 4); });
    R(x, y, w, h, C.navy, 4); E.clip("M" + x + " " + y + "h" + w + "v3h" + -w + "Z", function () { R(x, y, w, h, T.navyL, 4); });
  }
  /* roof plant: a box with a lit top, a shaded side and slats. (x, y) foot on the left */
  function plant(x, y, w, h, slats) {
    R(x, y - h, w, h, T.roofBox); R(x + w * .74, y - h, w * .26, h, T.roofBoxS); R(x - 2, y - h - 4, w + 4, 5, C.white); R(x + w * .74, y - h - 4, w * .26 + 2, 5, T.wallS);
    for (var i = 0; i < (slats || 0); i++) R(x + w * .13, y - h + 6 + i * 7, w * .48, 3.4, T.louvre);
  }
  /* a roof ventilator: a drum under a low round cap, 2.3 r wide and 1.55 r high */
  function vent(x, y, r) {
    var b = y - r * .92, q = y - r * 1.4, t = y - r * 1.55, cap = "M" + (x - r * 1.15) + " " + b + "C" + (x - r * 1.12) + " " + q + " " + (x - r * .62) + " " + t + " " + x + " " + t + "C" + (x + r * .62) + " " + t + " " + (x + r * 1.12) + " " + q + " " + (x + r * 1.15) + " " + b + "Z";
    R(x - r, y - r, 2 * r, r, T.roofBox); R(x + r * .4, y - r, r * .6, r, T.roofBoxS); R(x - r, y - r, 2 * r, r * .3, T.louvre);
    E.fill(cap, T.roofBoxS); E.clip(cap, function () { E.circ(x - r * .45, y - r * .85, r * 1.05, C.white, r * .8); });
  }
  /* a roof rail from x0 to x1, h high, a post every `step` */
  function rail(x0, x1, y, h, step, t) { var n = Math.round((x1 - x0) / step), i; for (i = 0; i <= n; i++) R(x0 + (x1 - x0 - t) * i / n, y - h, t, h, T.roofBoxS); R(x0, y - h, x1 - x0, t, T.roofBox); R(x0, y - h * .5, x1 - x0, t, T.roofBoxS); }
  /* a planted edge from x0 to x1 in a low stone kerb: rounded azaleas, darker ones behind, about h high. y = the ground */
  function planting(x0, x1, y, h) {
    var w = x1 - x0, foot = y - h * .16, a = h * .95, i, n = Math.round((w - 2 * a) / h / 1.05);
    E.clip("M" + (x0 + 2) + " " + (y - 3 * h) + "H" + (x1 - 2) + "V" + foot + "H" + (x0 + 2) + "Z", function () {
      for (i = 0; i < n; i++) K.bush(x0 + a + (w - 2 * a) * (i + .5) / n, foot, h * (i % 2 ? .7 : .82), 0);
      for (i = 0; i <= n; i++) K.bush(x0 + a + (w - 2 * a) * i / n, foot, h * [.55, .6, .5][i % 3], 1);
    });
    R(x0, y - h * .2, w, h * .2, C.conc); R(x0, y - h * .2, w, Math.max(2, h * .08), C.white); R(x1 - w * .1, y - h * .2, w * .1, h * .2, T.creamS);
  }
  /* a down-pipe with its rainwater head, from y0 to y1; x = its middle */
  function pipe(x, y0, y1, col, colS) { R(x - 2.5, y0, 5, y1 - y0, col); E.poly([[x - 7, y0], [x + 7, y0], [x + 4, y0 + 11], [x - 4, y0 + 11]], colS); }
  /* the number of a door: white on a navy tab. (cx, cy) = its middle */
  function tab(cx, cy, n, s) { R(cx - s, cy - s * .68, s * 2, s * 1.36, C.navy, 3); E.text(String(n), cx, cy, s * 1.12, C.white); }
  /* a signal lamp in a navy pod. go: 0 amber, 1 green (between: on its way), below 0 unlit */
  function signal(cx, cy, r, go) { R(cx - r * 1.55, cy - r * 1.95, r * 3.1, r * 3.9, C.navy, 3); E.circ(cx, cy, r, go < 0 ? T.off : mix(T.amber, T.go, E.clamp(go, 0, 1))); if (go >= 0) E.circ(cx - r * .28, cy - r * .32, r * .34, mix(go > .5 ? T.go : T.amber, C.white, .7)); }
  /* a dock door from outside. (x, y) foot on the left of the opening, w x h the opening, open 0..1 (1 = shutter right up).
     Navy frame, f wide, with a padded seal, pad wide, lying round the opening; inside a warm room with a rack; shutter slats 9 apart.
     kind: what stands inside. 0 two cartons on a pallet, 1 a tall stack and empty shelves, 2 a clear floor, three cartons on the shelf and three empty pallets in a stack */
  function door(x, y, w, h, open, f, pad, kind) {
    kind = kind || 0; var far = mix(C.warm, C.box, .28), y0 = y - h, up = (h - 7) * open, i, b;
    R(x - f, y0 - f, w + 2 * f, h + f, C.navy, 2);
    R(x - pad, y0 - pad, pad, h + pad, T.navyL); R(x, y0 - pad, w, pad, T.navyL); R(x + w, y0 - pad, pad, h + pad, C.navyS);
    E.clip("M" + x + " " + y0 + "h" + w + "v" + h + "h" + -w + "Z", function () {
      if (open > 0) {
        R(x, y0, w, h, C.warm); R(x, y0, w, h * .3, T.warmD);
        R(x + w * .1, y0 + h * .3, w * .05, h * .7, T.warmD); R(x + w * .84, y0 + h * .3, w * .05, h * .7, T.warmD); R(x + w * .1, y0 + h * .5, w * .79, h * .04, T.warmD);
        if (!kind) { R(x + w * .2, y0 + h * .37, w * .2, h * .13, T.warmL); R(x + w * .56, y0 + h * .34, w * .24, h * .16, far); }
        if (kind === 2) { R(x + w * .18, y0 + h * .33, w * .2, h * .17, far); R(x + w * .41, y0 + h * .4, w * .17, h * .1, T.warmL); R(x + w * .61, y0 + h * .36, w * .2, h * .14, mix(C.warm, C.box, .42)); }
        R(x, y - h * .07, w, h * .07, C.concD); if (kind < 2) R(x + w * .2, y - h * .12, w * .62, h * .05, C.boxS);
        if (!kind) { K.carton(x + w * .22, y - h * .12, w * .32, h * .25, 0); K.carton(x + w * .56, y - h * .12, w * .24, h * .17, 2); }
        if (kind === 1) [[.22, .12, .2, 1], [.52, .12, .2, 0], [.22, .32, .2, 0], [.52, .32, .16, 2]].forEach(function (q) { K.carton(x + w * q[0], y - h * q[1], w * .28, h * q[2], q[3]); });
        if (kind === 2) for (i = 0; i < 3; i++) { var q = y - h * .07 - i * 7.4, z = w * .5; b = x + w * .25; [0, .41, .82].forEach(function (v) { R(b + z * v, q - 4.4, z * .18, 4.4, C.boxS); }); R(b, q - 7.4, z, 3.4, C.box); }
      }
      R(x, y0 - up, w, h, T.slat); for (i = 1; b = h - i * 9, b > 4; i++) R(x, y0 - up + b, w, 3, T.slatS); R(x, y0 - up + h - 7, w, 7, T.slatL);
      R(x + w * .42, y0 - up + h - 5, w * .16, 3, C.concD);
      R(x, y0, w, 7, E.rgba(C.navy, .3)); R(x, y0, 4, h, E.rgba(C.navy, .16));
    });
  }

  /* ---------- pieces both buildings have ---------- */
  /* a glass entrance with a steel canopy: (x, y) foot on the left, w x h the opening */
  function entrance(x, y, w, h) {
    var y0 = y - h, t = Math.max(3, w * .05), tr = Math.round(h * .24);
    R(x - t, y0 - t, w + 2 * t, h + t, C.navy);
    /* transom, then the hall behind the glass: a warm room, a counter, a plant */
    R(x, y0, w, tr - t, C.glass); shine(x, y0, w, tr - t, .2, .3, T.glassL); R(x, y0, w, 3, T.glassT);
    R(x, y0 + tr, w, h - tr, T.warmL); R(x, y0 + tr, w, h * .1, C.warm); R(x + w * .5, y - h * .33, w * .5, h * .33, C.box); R(x + w * .5, y - h * .36, w * .5, h * .05, C.boxL);
    R(x + w * .13, y - h * .16, w * .13, h * .16, C.concD); leaf(x + w * .195, y - h * .15, h / 210);
    /* two sliding leaves over it */
    E.poly([[x + w * .06, y0 + tr], [x + w * .18, y0 + tr], [x, y0 + tr + w * .51], [x, y0 + tr + w * .17]], E.rgba(C.white, .55)); E.poly([[x + w * .8, y0 + tr], [x + w * .93, y0 + tr], [x + w * .68, y], [x + w * .55, y]], E.rgba(C.white, .42));
    R(x + w / 2 - t * .5, y0 + tr - 1, t, h - tr + 1, C.navy); R(x, y - 4, w, 4, C.steel); R(x + w * .41, y - h * .45, 3, h * .17, C.steel); R(x + w * .56, y - h * .45, 3, h * .17, C.steel);
    canopy(x - w * .16, y0 - t - 8, w * 1.32); R(x - t, y0 - t, w + 2 * t, 4, C.navyS);
  }
  /* the steel canopy: 8 high, lit lip on top; y = its top; shade = the piece lies in shade */
  function canopy(x, y, w, shade) { R(x, y, w, 8, shade ? T.steelS : C.steel); R(x, y, w, 3, shade ? C.steel : C.steelL); }

  /* a plant of long curved leaves; (x, y) = where it leaves its pot, k its size */
  function leaf(x, y, k) {
    E.at(x, y, k, 0, function () { [[-26, -52, 0], [24, -58, 1], [-15, -80, 1], [13, -88, 0], [-1, -66, 0]].forEach(function (p) { var a = p[0], b = p[1]; E.fill("M-3 0C" + (a * .1 - 8) + " " + b * .5 + " " + (a * .5 - 9) + " " + b * .86 + " " + a + " " + b + "C" + (a * .7 + 9) + " " + b * .66 + " " + (a * .3 + 7) + " " + b * .36 + " 3 0Z", p[2] ? C.treeS : C.tree); }); });
  }

  var S = K.sanpou = {};
  /* ---------- the warehouse of scenes 01 and 02 ---------- */
  /* A long low building of a small firm in true side elevation, world x 1200 to 3290: the two-storey office at the left, then the steel-frame hall with its four shutters. All parts are called at
     (0, 846): x is the world's own, y 0 the ground, up is negative. The four openings and the row of high windows are left empty in the wall: what is behind them is drawn before it (S.hall).
     The opening of bay i is the 150 units left of K.M.BAY[i], 150 high; the truck stands with its rear at the right jamb, so the wall between two openings is hidden behind a truck most of the time. */
  var BAY = K.M.BAY, X0 = 1200, X1 = 1430, XE = 3290, EAVE = -264, OFF = -304, CAN = -163, DH = 150, DW = 150, RIB = [[2146, 2500, 6], [2546, 2940, 7], [2986, 3222, 4]], RY = -231, RH = 45;
  var H = { wall: C.white, low: mix(C.white, MAT.pale[0], .62), shade: mix(C.whiteS, C.concS, .2), under: mix(MAT.pale[0], C.concS, .62), base: mix(C.concS, C.concD, .38), baseL: mix(C.concS, C.white, .3), baseS: C.concD, frame: C.navy, steel: mix(C.steel, C.navy, .45),
    tile: mix(MAT.pale[1], C.concD, .3), tileL: mix(MAT.pale[1], C.concD, .12), tileS: mix(C.concD, C.under, .22) };
  /* the warm hall: gold under the lamps, terracotta and plum toward the floor. Whatever stands in it takes that light (tint), the more the farther back it is; only the machines at the openings keep
     their full colour, so they are what the eye finds first */
  var I = { top: "#ffd993", hi: "#eeab5c", mid: "#c9794a", low: "#83474c", floor: "#6d404c", floorL: "#b06f50", post: "#4a3b63", postL: "#8a6d8d", dark: "#3a2e52", lamp: "#fff6dc" }, FAR = ["#cf8349", .56], MID = ["#a35a45", .34], NEAR = ["#8f4a48", .15];

  /* ---------- behind the wall: the hall, world x 1390 to 3300, y -250 to 0, in a layer of factor .94. Three depths:
       S.hall      the far wall, the far racks and the far lamps, baked;    then s2.js drives the far machines through;
       S.hallNear  (in the plane of the wall, factor 1) the goods at the left of each opening, baked one opening at a time: the loaders come from behind them. AISLE = the floor line of the machines deep in the hall ---------- */
  var AISLE = -13;
  function screen(fn) { var g = E.ctx; g.save(); g.globalCompositeOperation = "screen"; fn(); g.restore(); }
  function hallLamp(x, y, k) { E.at(x, y, k, 0, function () { E.line([[0, -40], [0, 0]], I.dark, 3, "butt"); E.fill("M-16 12Q-14 0 0 -1Q14 0 16 12Z", I.dark); E.fill("M-13 12H13Q9 19 0 19Q-9 19 -13 12Z", I.lamp); }); }
  function rack(x, y, i, k, o) { E.at(x, y, k, 0, function () { K.rack(0, 0, i, o); }); }
  S.hall = function (x, y) {
    E.at(x, y, 1, 0, function (g) {
      var i, a = 1370, w = 1950, z = 1370 + w, D = [2738, -112, 100, 90];
      R(a, -250, w, 250, E.vgrad(-250, 0, [[0, I.top], [.3, I.hi], [.66, I.mid], [1, I.low]]));
      g.save(); g.beginPath(); g.rect(a, -250, w, 250); g.clip();
      /* the far wall: a high strip of daylight, then the rows of racks at .58 of the size, their top shelves in the long windows, with one wide aisle and the open yard door */
      [[1376, 3, 5], [1974, 4, 7], [2874, 1, 4]].forEach(function (q) { for (var j = 0; j < q[2]; j++) rack(q[0] + j * 104.4, -24, q[1] + j * 3, .58, { end: j === q[2] - 1, tint: FAR }); });
      /* the end of the long aisle by bay 4: a high door stands open on the yard behind, small and bright */
      R(D[0] - 7, D[1] - 7, D[2] + 14, D[3] + 7, I.post); R(D[0] - 7, D[1] - 7, D[2] + 14, 3, I.postL);
      E.clip("M" + D[0] + " " + D[1] + "h" + D[2] + "v" + D[3] + "h" + -D[2] + "Z", function () {
        R(D[0], D[1], D[2], D[3], E.vgrad(D[1], -22, [[0, "#4f9fd6"], [1, "#d3ecf2"]])); K.ridge(D[0] - 20, D[0] + 130, -38, 26, "#8fb9d2", 4); K.tree(D[0] + 78, -34, 23, 1); K.tree(D[0] + 16, -34, 15, 5); K.hedge(D[0] - 6, D[0] + 110, -30, 13, 3, 0); R(D[0], -34, D[2], 12, "#e6dccb"); R(D[0], -34, D[2], 2.4, C.white); R(D[0], D[1], D[2], 11, I.postL); R(D[0], D[1] + 8, D[2], 3, I.post);
      });
      /* the floor: a dark band, lit under each lamp, daylight before the open door */
      R(a, -24, w, 24, E.vgrad(-24, 0, [[0, "#a3614b"], [1, I.floor]])); R(a, -24, w, 2.4, "#d08f5c");
      E.poly([[D[0], -22], [D[0] + D[2], -22], [D[0] + D[2] + 16, 0], [D[0] - 16, 0]], "#e2b98d"); E.poly([[D[0] + 14, -22], [D[0] + D[2] - 14, -22], [D[0] + D[2] - 6, 0], [D[0] + 6, 0]], "#f4dbb4");
      /* the steel frame: a post every so often, its beam under the roof */
      R(a, -250, w, 12, I.post); R(a, -241, w, 3, I.postL); [1560, 1806, 2222, 2664, 2930, 3128].forEach(function (p) { R(p, -240, 13, 218, I.post); R(p, -240, 4, 218, I.postL); R(p - 3, -26, 19, 5, I.dark); E.poly([[p, -238], [p - 24, -238], [p, -210]], I.post); E.poly([[p + 13, -238], [p + 37, -238], [p + 13, -210]], I.post); });
      /* lamps: the high row, seen in the long windows; the low row over the far aisle, one or two in each opening */
      [1470, 1690, 1890, 2106, 2296, 2392, 2494, 2596, 2716, 2838, 2986, 3088, 3206].forEach(function (p) { screen(function () { E.glow(p, -206, 96, "#ffcf7a", .7); }); hallLamp(p, -222, .9); });
      [1424, 1874, 2068, 2322, 2404, 2752, 2880].forEach(function (p) { screen(function () { E.glow(p, -112, 92, "#ffb95e", .62); }); hallLamp(p, -126, .62); E.circ(p, -12, 44, E.rgba("#ffc777", .3), 8); E.circ(p, -12, 26, E.rgba("#ffe0a0", .34), 4.6); });
      /* the paper store deep behind bay 2: reels on their ends, white and kraft, and one lying between two wedges */
      [[1930, 0, 1], [1930, 1, 0], [1966, 0, 0], [1966, 1, 1], [2002, 0, 2], [2002, 1, 0]].forEach(function (q) { K.reel(q[0], -13 - q[1] * 47, 35, 46, q[2], { tint: MID }); });
      g.restore();
    });
  };
  /* just inside opening i, at its left: x = the middle of the opening, which is 150 wide. Box: [-101, -152, 66, 155]. The goods end at -38, are 116 high at least and leave no hole: a loader hides behind them.
     The rest of the opening is kept free, so that nothing competes with the load on the forks */
  S.hallNear = function (i, x, y) {
    E.at(x, y, 1, 0, function () {
      function P(px, py, n) { K.pallet(px, py, n, { foot: false, tint: NEAR }); }
      R(-98, -4, 62, 5, E.rgba(I.dark, .5), 2);
      if (i === 0) { P(-99, -3, 5); P(-98, -58, 5); }                            // wrapped goods, two high
      if (i === 1) [1, 0, 1].forEach(function (c, j) { K.reel(-82, -3 - j * 45, 43, 44, c, { tint: NEAR }); });      // paper reels on their ends, three high
      if (i === 2) { P(-98, -3, 0); P(-99, -51, 0); }                            // cartons
      if (i === 3) { P(-99, -3, 6); P(-98, -54, 6); }                            // sheets
    });
  };

  /* ---------- the shutter: 150 x 150, foot at (0, 0) ---------- */
  S.shutter = function () {
    var i, c = MAT.pale[0], d = mix(MAT.pale[1], C.concD, .18); R(0, -DH, DW, DH, c); for (i = 1; i < 14; i++) { R(0, -i * 11 - 3, DW, 3.4, d); R(0, -i * 11 + .4, DW, 2, mix(c, C.white, .6)); }
    [30, 62, 94].forEach(function (x) { R(x - 2, -84, 28, 15, C.concD, 3); R(x, -82, 24, 11, C.warm, 2); });
    R(0, -10, DW, 10, C.navy); R(0, -10, DW, 3, T.navyL); R(63, -15, 24, 6, C.navy, 2); R(0, -3, DW, 3, C.fork);
  };

  /* ---------- the office, x 1200 to 1430 ---------- */
  function officeFront() {
    /* on its roof only the stair house, white and navy like the rest */
    R(1228, OFF - 38, 76, 38, H.wall); R(1224, OFF - 43, 84, 8, C.navy); R(1224, OFF - 43, 62, 3, T.navyL); R(1240, OFF - 27, 34, 14, C.navy, 1.5); R(1243, OFF - 24, 28, 8, C.warm);
    R(X0, OFF, X1 - X0, -OFF, H.wall); R(X0, -142, X1 - X0, 142, H.tileL);
    /* the ground floor in blue-grey tile: broad courses */
    [-112, -76, -40].forEach(function (y, i) { R(X0, y, X1 - X0, 18, mix(H.tileL, H.tile, .45)); });
    /* no shade down its right side: the light shows under the edges only */
    R(X0 - 4, OFF - 6, X1 - X0 + 8, 13, C.navy); R(X0 - 4, OFF - 6, X1 - X0 + 8, 3.4, T.navyL); R(X0, OFF + 7, X1 - X0, 7, C.ver); R(X0, OFF + 14, X1 - X0, 4, H.shade);      /* the vermilion line and the soft shade under it, as on the hall */
    /* upstairs: one long window, two rooms lit */
    R(1216, -258, 170, 66, C.navy, 2); band(1220, -254, 162, 56, [3, 4, 2, 5], 5, 9999); R(1212, -193, 178, 6, C.white); R(1212, -187, 178, 4, H.shade);
    /* the ledge between the storeys, on one line with the hall's canopy */
    R(X0 - 4, -146, X1 - X0 + 8, 11, C.white); R(X0, -135, X1 - X0, 6, H.tile);
    R(X0, -9, X1 - X0, 9, C.concD);
    /* the entrance under its navy roof with the small name */
    entrance(1284, 0, 72, 94); R(1262, -124, 116, 21, C.navy, 2); R(1262, -124, 116, 4, T.navyL); E.text("SANPOU", 1321, -112, 14, C.white, 300); R(1270, -103, 100, 4, H.tileS); R(1276, -3, 88, 3, C.concS);
    /* a window by the door */
    R(1369, -84, 24, 38, C.navy, 2); pane(1372, -81, 18, 32, 3);
    /* one drinks machine: a lit window of cans, three rows */
    vending(1208, 0); K.bush(1262, -7, 13, 0); R(1246, -13, 32, 13, C.white, 2); R(1270, -13, 8, 13, C.whiteS, [0, 2, 2, 0]);
    /* the bicycle stand */
    R(1366, -48, 60, 4, C.navy, 1); R(1370, -46, 4, 46, C.navy); R(1420, -46, 4, 46, C.navy); bike(1366, C.steelL); bike(1384, C.white);
  }
  function vending(x, y) {
    var r, i, col = [C.steelL, C.warm, C.white, MAT.sage[0], C.verL, C.fork]; R(x - 1, y - 2, 40, 4, E.rgba(C.navy, .25), 2); R(x, y - 76, 34, 74, C.white, 3); R(x + 28, y - 76, 6, 74, C.whiteS, [0, 3, 3, 0]); R(x + 2, y - 2, 30, 2, C.under);
    R(x + 3, y - 72, 24, 38, C.steel, 2); R(x + 4.5, y - 70.5, 21, 35, "#eaf6ff", 1); for (r = 0; r < 3; r++) { for (i = 0; i < 4; i++) R(x + 6 + i * 4.8, y - 69 + r * 11.4, 3.6, 7.6, col[(i * 5 + r * 2) % 6], 1); R(x + 4.5, y - 61 + r * 11.4, 21, 1.6, C.steelL); }
    R(x + 4, y - 28, 22, 9, C.steelL, 1.5); R(x + 5, y - 14, 20, 8, C.navy, 2);
  }
  function bike(x, col) {
    var a = x + 11, b = x + 38, y = -11; [a, b].forEach(function (c) { E.ctx.strokeStyle = C.tyre; E.ctx.lineWidth = 3; E.ctx.beginPath(); E.ctx.arc(c, y, 9.4, 0, 6.2832); E.ctx.stroke(); E.circ(c, y, 2, C.hubS); });
    E.line([[a, y], [a + 9, y - 15], [b - 5, y - 16], [a + 13, y], [a, y]], col, 3); E.line([[a + 13, y], [a + 7, y - 20]], col, 3); E.line([[b, y], [b - 6, y - 23], [b - 11, y - 24]], C.navy, 3); R(a + 1, y - 23, 12, 3.6, C.navy, 1.8); R(b - 7, y - 20, 11, 8, C.boxL, 1);
  }
  /* ---------- the hall's front, x 1430 to 3290 ---------- */
  function hallWall() {
    var g = E.ctx, i, x, w = XE - X1;
    R(X1, EAVE, w, -EAVE, H.wall); R(X1, CAN, w, -CAN, H.low); for (i = 0; i < 4; i++) R(BAY[i] + 7, CAN, i < 3 ? 276 : XE - BAY[i] - 7, -CAN, mix(H.low, MAT.pale[0], .3));
    /* the wall keeps one tone from the office to its corner post */
    /* the plinth */
    R(X1, -30, w, 30, H.base); R(X1, -30, w, 3.4, H.baseL);
    /* the canopy's shade on the wall */
    R(X1, CAN + 10, w, 15, H.under);
    /* the roof edge: one long level line. Nothing stands on the roof, the town behind is busy enough */
    R(X1, EAVE - 8, w + 6, 18, C.navy); R(X1, EAVE - 8, w + 6, 4, T.navyL); R(X1, EAVE + 10, w, 7, C.ver); R(X1, EAVE + 17, w, 4, H.shade);
    /* three long high windows over bays 3 and 4, a pier with its down-pipe between them */
    RIB.forEach(function (q, k) {
      var w = q[1] - q[0], p = w / q[2]; R(q[0] - 5, RY - 5, w + 10, RH + 10, C.navy, 2); g.clearRect(q[0], RY, w, RH);
      for (i = 0; i < q[2]; i++) { x = q[0] + i * p; if ((i + k) % 3 !== 2) E.poly([[x + p * .5, RY], [x + p * ((i + k) % 3 ? .66 : .86), RY], [x + p * ((i + k) % 3 ? .3 : .44), RY + RH], [x + p * .1, RY + RH]], E.rgba(C.white, .26)); if (i) R(x - 2, RY, 4, RH, C.navy); }
      R(q[0], RY, w, 4, E.rgba(C.navy, .4)); R(q[0] - 9, RY + RH + 5, w + 18, 5, C.white); R(q[0] - 9, RY + RH + 10, w + 18, 3, H.shade);
    });
    /* down-pipes, by the right jamb of every opening */
    [1642, 2082, 2522, 2962, 3281].forEach(function (x) { pipe(x, EAVE + 17, -6, C.concS, C.concD); R(x - 5, -72, 10, 4, C.concD, 1); });
    /* the sign: the lit wall between the office and the first window is 1446 to 2141; its middle 1800, so that it is whole in the hold at 1440 x 720 too (left edge 1540) */
    signPanel(1548, -243, 504, 69, 4, 9999); E.text(NAME, 1672, -208.5, 51, C.white, 40); R(1798, -227, 3.4, 38, C.steelL); E.text("物流センター", 1923, -208.5, 30, C.white, 90);
  }
  function hallFront(lamps) {
    var g = E.ctx, i, x, k;
    /* the openings, their frames and the lit edge of the floor inside */
    for (i = 0; i < 4; i++) {
      x = BAY[i] - DW; R(x - 7, -DH - 4, DW + 14, DH + 4, C.navy); g.clearRect(x, -DH, DW, DH); R(x - 7, -DH - 4, 2.6, DH + 4, T.navyL);
      /* two guards at the foot */
      guard(x - 17); guard(x + DW + 7);
    }
    /* the canopy: a deep steel edge, small gussets on top, lamps underneath */
    x = X1 + 14; k = XE - x + 6; for (i = 0; i < 4; i++) [-161, 11, 104, 197].forEach(function (d) { var q = BAY[i] + d; if (q < XE - 8) E.poly([[q - 9, CAN], [q - 4, CAN - 8], [q + 4, CAN - 8], [q + 9, CAN]], H.steel); });
    R(x, CAN, k, 12, C.steel); R(x, CAN, k, 3.6, C.steelL); R(x, CAN + 9, k, 3, C.navy);
    /* the number and the lamp of each bay on one plate, hung on the canopy over the middle of its opening */
    for (i = 0; i < 4; i++) { x = BAY[i] - DW / 2; R(x - 32, CAN - 7, 64, 28, C.navy, 4); R(x - 32, CAN - 7, 64, 3, T.navyL, [3, 3, 0, 0]); E.text(String(i + 1), x - 13, CAN + 7.5, 22, C.white); E.circ(x + 14, CAN + 7, 6.4, T.off); }
    for (i = 0; i < 4; i++) [72, 212].forEach(function (d) { x = BAY[i] + d; if (x < XE) { R(x - 11, CAN + 12, 22, 4, C.navy, 1); R(x - 8, CAN + 15, 16, 3.4, "#fff2c8", 1.5); } });
  }
  function guard(x) { R(x, -36, 10, 36, C.fork, 3); [-31, -17].forEach(function (y) { R(x, y, 10, 7, C.navy); }); R(x + 7, -36, 3, 36, E.rgba(C.navy, .25), [0, 3, 3, 0]); }

  /* what stands along the wall between the bays: seen before a truck comes and after it has gone */
  function furniture() {
    var foot = function (x, w) { R(x, -1, w, 5, E.rgba(C.navy, .2), 2); };
    /* 1 | reels on skids, the notice board, the extinguisher */
    foot(1668, 156); [[1668, 0], [1718, 1], [1768, 0]].forEach(function (q) { R(q[0], -7, 46, 7, C.boxS); K.reel(q[0] - 1, -7, 48, 60, q[1]); }); K.reel(1692, -67, 48, 40, 2);
    board(1832, -92, 26);
    /* 2 | the staff door, empty pallets, the hand jack, the extinguisher */
    R(2098, -98, 46, 98, C.navy, 2); R(2102, -94, 38, 94, C.steel); R(2102, -94, 38, 4, C.steelL); R(2110, -82, 22, 30, C.glass); shine(2110, -82, 22, 30, .1, .4, T.glassL); R(2132, -44, 4, 11, C.white, 1); R(2098, -106, 50, 6, C.navy);
    foot(2164, 64); for (var i = 0; i < 7; i++) K.pallet(2164 + (i % 3 - 1) * 1.6, -i * 8, -1, { foot: false }); K.jack(2246, 0); extinguisher(2154, 0, 1);
    /* 3 | the small checking room: a lit window with its shelf; bins; film rolls */
    R(2546, -106, 118, 56, C.navy, 2); pane(2550, -102, 53, 48, 3); pane(2608, -102, 52, 48, 2); R(2540, -50, 130, 6, C.white); R(2540, -44, 130, 4, H.shade);
    foot(2684, 72); bin(2684, C.steel, C.steelL); bin(2712, MAT.sage[1], MAT.sage[0]); extinguisher(2742, 0, 1);
    /* 4 | a stack for tomorrow under the canopy, a cupboard for chocks and straps, the tap */
    foot(2990, 130); K.pallet(2990, 0, 5, { foot: false }); K.pallet(2991, -55, 5, { foot: false }); K.pallet(3056, 0, 6, { foot: false }); K.pallet(3055, -51, 9, { foot: false }); board(3128, -92, 34);
    R(3180, -58, 40, 58, C.steel, 2); R(3180, -58, 40, 4, C.steelL); R(3199, -54, 3, 50, C.navy); R(3192, -32, 4, 8, C.white); R(3206, -32, 4, 8, C.white); K.bush(3270, -6, 12, 1); R(3256, -12, 30, 12, C.white, 2); R(3278, -12, 8, 12, C.whiteS);
  }
  function board(x, y, w) { R(x, y, w + 4, 42, C.navy, 2); R(x + 3, y + 3, w - 2, 36, C.boxL); R(x + 6, y + 7, w * .34, 15, C.white); R(x + 8 + w * .38, y + 9, w * .34, 11, "#dff0fb"); R(x + 7, y + 26, w * .5, 9, C.white); }
  function extinguisher(x) { R(x, -34, 16, 34, C.white, 2); R(x + 12, -34, 4, 34, C.whiteS); R(x + 4, -25, 7, 19, C.verS, 3); R(x + 5, -29, 5, 5, C.navy, 1); }
  function bin(x, c, l) { R(x + 1, -34, 22, 32, c, 2); R(x, -39, 24, 7, l, 2); R(x + 4, -26, 13, 9, C.white, 1); E.circ(x + 6, -3, 3, C.tyre); E.circ(x + 18, -3, 3, C.tyre); }

  /* ---------- the yard: ground from 846 down, the gate at the left, the end by the hill ---------- */
  function yard(a, b) {
    R(a, -8, b - a, 36, C.road); R(a, -1, b - a, 9, C.concS); R(a, -1, b - a, 3, C.conc); R(a, 8, b - a, 3, C.roadEdge); R(X1 + 16, 3.4, XE - X1 - 20, 3, C.fork);
    /* where people cross from the gate, and the corner marks of the four standing places */
    [1286, 1302, 1318, 1334, 1350].forEach(function (x) { R(x, 12, 9, 16, C.roadLine); });
    BAY.forEach(function (x) { R(x - 4, 24, 34, 3.6, C.roadLine); R(x + 262, 24, 34, 3.6, C.roadLine); R(x - 4, 14, 4, 13, C.roadLine); R(x + 292, 14, 4, 13, C.roadLine); });
  }
  function rightEnd() {
    R(XE, -12, 230, 12, C.treeDS); K.tree(3468, -4, 54, 1); K.tree(3412, -4, 40, 5); K.tree(3348, -4, 46, 1); K.hedge(3296, 3516, -2, 34, 6, 0); R(XE, -10, 226, 10, C.conc); R(XE, -10, 226, 3.4, C.white);
  }
  function post(x) { R(x, -62, 18, 62, C.white, 2); R(x + 13, -62, 5, 62, C.whiteS); R(x - 2, -67, 22, 7, C.navy, 2); R(x, -46, 18, 6, C.navy); }
  function leftEnd() { R(1130, -12, 70, 12, C.treeDS); K.hedge(1112, 1200, -2, 32, 3, 1); R(1112, -9, 88, 9, C.conc); R(1112, -9, 88, 3.4, C.white); post(1150); }

  /* the whole front, bake it in pieces: x0 to x1 = the part being drawn. Box: from -345 to +31 */
  S.front = function (x, y, x0, x1) {
    E.at(x, y, 1, 0, function () {
      yard(Math.max(x0 - 4, 1112), x1 + 4); if (x0 < 1200) leftEnd(); if (x1 > XE) rightEnd();
      hallWall(); furniture(); hallFront(); officeFront(); R(X1, -9, 4, 9, C.under);
    });
  };
  /* the lamp of bay i, live: go 0 amber .. 1 green */
  S.signal = function (i, y, go) { var x = BAY[i] - DW / 2 + 14, c = mix(T.amber, T.go, E.clamp(go, 0, 1)); E.circ(x, y + CAN + 7, 11.5, E.rgba(c, .3)); E.circ(x, y + CAN + 7, 6.4, c); E.circ(x - 1.8, y + CAN + 5, 2.2, mix(c, C.white, .7)); };
  S.AISLE = AISLE;
  S.house = { sign: [1548, -243, 504, 69], left: 1112, right: 3514, doorW: DW, doorH: DH, ribbon: [RIB[0][0], RIB[2][1], RY, RY + RH] };

  /* ---------- the depot of scene 05 ---------- */
  /* dock hall 78 x 104 at the left, office 300 x 150 right of it. (x, y) = foot on the left of the hall (1142, 664 in the film).
     o.open 0..1 = its door (default 1). A small truck stands right of the door: K.smallTruck(x + 66, y, .29) is clear of the door and of every window */
  S.depot = function (x, y, o) {
    var open = o && o.open !== undefined ? o.open : 1, dark = 360;                       // the lit front of the office is 78 to 360, its middle 219: sign, windows and entrance stand on it
    E.at(x, y, 1, 0, function () {
      E.poly([[27, -1], [378, -1], [384, 5], [27, 5]], E.rgba(C.navy, .2));
      /* hall */
      plant(16, -110, 34, 12, 1); R(0, -104, 78, 104, T.creamB); R(0, -59, 78, 59, T.creamM); roofLine(0, -110, 78, 66); R(66, -94, 12, 94, T.creamS); R(0, -6, 78, 6, T.base);
      door(12, 0, 46, 54, open, 5, 3); canopy(4, -69, 62); R(15, -76, 40, 17, C.navy, 3); E.text("1", 27, -67.5, 14, C.white); E.circ(44, -67.5, 6.4, E.rgba(T.go, .3)); E.circ(44, -67.5, 4, T.go);
      /* office */
      vent(92, -156, 9); rail(122, 184, -156, 15, 31, 4); plant(208, -156, 58, 20, 2); plant(292, -156, 26, 12, 0);
      R(78, -150, 300, 150, T.wall); R(dark, -150, 378 - dark, 150, T.wallS); R(78, -39, 300, 39, H.tileL); R(78, -26, 300, 9, mix(H.tileL, H.tile, .45)); R(dark, -39, 378 - dark, 39, H.tileS); R(78, -42, 300, 4, C.white); R(dark, -42, 378 - dark, 4, H.shade);
      roofLine(78, -156, 300, dark); signPanel(101, -124, 236, 54, 4, dark); E.text(NAME, 217.8, -97, 46, C.white, 50);
      R(98, -66, 242, 22, C.navy, 2); band(101, -63, 236, 16, [3, 1, 3, 3, 2, 3], 4, dark);
      /* ground floor */
      R(197, -30, 44, 30, C.navy); R(201, -26, 36, 26, T.warmL); R(221, -11, 16, 11, C.box); E.poly([[211, -26], [217, -26], [205, 0], [201, 0], [201, -4]], C.white); R(217, -26, 4, 26, C.navy); canopy(191, -36, 56); R(197, -28, 44, 3, C.navyS);
      R(158, -32, 30, 20, C.navy, 2); pane(161, -29, 24, 14, 3); R(250, -32, 30, 20, C.navy, 2); pane(253, -29, 24, 14, 3);
      R(78, -5, 119, 5, C.concD); R(241, -5, 137, 5, C.concD); R(dark, -5, 378 - dark, 5, C.under);
      planting(253, 352, 0, 15);
    });
  };

  /* where the depot's name is, as [x, y, w, h] from its foot: for E.tag(..., "keep") */
  S.signs = { depot: [101, -124, 236, 54] };
})(window);
