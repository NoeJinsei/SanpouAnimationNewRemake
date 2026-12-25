/* The Sanpou buildings: the logistics centre of scene 01, the pieces of its hall for scene 02, the depot of scene 05.
   One family: white wall, navy roof band with the vermilion stripe under it, navy sign panel, steel canopy, numbered dock doors.

   All are still drawings, made live into the current context: bake them with E.art, or call the small parts every frame.
   (x, y) is always the foot on the left, y the ground line. Nothing here keeps state.

   K.sanpou.centre(x, y, o)          the whole centre of scene 01, 1730 long; the film calls it at (1090, 846)
   K.sanpou.centreParts              its parts, all taking the centre's own (x, y): office, dock, core, door(x, y, n, open), lamp(x, y, n, go); doors 1, 3 and 6 show three different rooms
   K.sanpou.window(x, y)             a high window of the hall, 200 x 64
   K.sanpou.office(x, y, o)          the glass office in the hall, 240 x 230
   K.sanpou.dockIn(x, y, n, open, go)  a dock door seen from inside, 100 x 124 and its frame
   K.sanpou.depot(x, y, o)           the depot of scene 05, 378 long; the film calls it at (1142, 664)
   K.sanpou.signs                    where the names are, for E.tag "keep"
   Uses K.bush and K.hedge (kit-nature.js) and K.carton (kit-handling.js) while drawing.
   Boxes for E.art, foot at (0, 0): centre [-6, -1176, 1740, 1184]; window [-10, -70, 220, 80]; office [-6, -254, 258, 262];
   dockIn [-26, -178, 154, 184]; depot [-6, -184, 396, 192] */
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
  /* a bollard: navy post with one white band */
  function bollard(x, y, h) { R(x - 5, y - 2, 13, 4, E.rgba(C.navy, .2), 2); R(x - 3.5, y - h, 7, h, C.navy, 3); R(x - 3.5, y - h * .74, 7, h * .2, C.white); }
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

  /* ---------- the centre of scene 01 ---------- */
  /* local coordinates: 0 = the office's left edge, y 0 = the ground, up is negative. Office 0-540, docks 540-1540, core tower 1540-1730 */
  var D0 = 576, DSTEP = 116, DW = 72, DH = 92, CAN = -120, SHADE = 508, DARK = 1484;                      // both shades begin right of the last window and of the sign, and cross nothing but wall
  function doorX(n) { return D0 + (n - 1) * DSTEP; }

  /* the office face, 540 x 370: roof plant, sign panel with the name, six windows, glass entrance, planted edge */
  function centreOffice() {
    var H = 370, dark = SHADE;
    /* on the roof, right of the headline's place */
    vent(261, -H - 6, 11); rail(294, 394, -H - 6, 20, 32, 4); plant(418, -H - 6, 74, 30, 3);
    /* wall: one clean white, the right side in shade */
    R(0, -H, 540, H, T.wall); R(0, -119, 540, 119, T.wallB); R(dark, -H, 540 - dark, H, T.wallS); R(dark, -119, 540 - dark, 119, T.wallSB);
    roofLine(0, -H - 6, 540, dark); R(0, -H + 10, dark, 3, T.joint);
    /* sign, windows and entrance share one axis, 254: the middle of the lit front (0 to 508), not of the whole block.
       (the outlines of 三豊運輸 stand .026 of their size right of the middle E.text is given, those of 物流センター .037 left of it: hence 251.6 and 255.3) */
    signPanel(24, -348, 460, 150, 7, dark);
    E.text(NAME, 251.6, -290, 92, C.white, 20); E.text("物流センター", 255.3, -226, 34, C.white, 90);
    band(24, -170, 460, 40, [1, 2, 5, 1, 3, 4], 6, dark);
    /* a ledge between the floors, on one line with the dock's canopy */
    R(0, CAN, dark, 6, T.wall); R(dark, CAN, 540 - dark, 6, T.wallS); R(0, CAN + 6, dark, 4, T.joint); R(dark, CAN + 6, 540 - dark, 4, T.baseS);
    /* ground floor: a window at each side of the entrance */
    band(24, -84, 152, 42, [4, 1], 6, 999); band(332, -84, 152, 42, [2, 1], 6, dark);
    /* the plinth stops at the door's frame (x 199 to 309); a mat before the door; planting at both sides */
    R(0, -10, 199, 10, T.base); R(309, -10, 231, 10, T.base); R(dark, -10, 540 - dark, 10, T.baseS);
    entrance(204, 0, 100, 90); R(194, -3, 120, 3, C.concD);
    planting(10, 180, 0, 27); planting(328, 498, 0, 27);
  }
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

  /* the dock face, 1000 x 286, without its doors: roof plant, panels, high windows, pipes, canopy, posts */
  function centreDock() {
    var i, H = 286, L = 540, W = 1000, dark = DARK, k = [[1, 0, 2], [0, 3, 1], [2, 1, 0], [4, 0, 2]];
    plant(608, -H - 6, 96, 24, 2); plant(728, -H - 6, 40, 16, 1); vent(838, -H - 6, 13); vent(888, -H - 6, 13); rail(950, 1084, -H - 6, 20, 45, 4); plant(1112, -H - 6, 64, 30, 3); plant(1234, -H - 6, 56, 18, 1); plant(1348, -H - 6, 110, 22, 2);
    R(L, -H, W, H, T.cream); R(L, -H, W, H - 172, T.creamM); for (i = 0; i < 4; i += 2) R(D0 - 22 + i * 232, -H, 232, H - 172, T.creamB);
    R(dark, -H, L + W - dark, H, T.creamS); roofLine(L, -H - 6, W, dark, 0); R(L, -H + 10, dark - L, 3, T.creamSB);
    /* the office stands forward: its shade on this wall */
    R(L, -H + 10, 20, H - 10, T.creamS); R(L, -H + 4, 20, 6, C.verS); R(L, -H - 6, 20, 10, C.navyS);
    for (i = 0; i < 4; i++) band(D0 + 22 + i * 232, -238, 144, 30, k[i], 5, dark);
    /* the canopy's shade: on the wall down behind the heads of the door frames, and on the pipes */
    R(L + 20, CAN + 8, dark - L - 20, 20, T.creamSB); R(L, CAN + 8, 20, 20, T.creamD); R(dark, CAN + 8, L + W - dark, 20, T.creamD); R(L, -8, W, 8, T.base); R(dark, -8, L + W - dark, 8, T.baseS);
    for (i = 1; i < 4; i++) { var px = doorX(1) - 22 + i * 232; pipe(px, -H + 10, -8, C.concS, C.concD); R(px - 2.5, CAN + 8, 5, 20, C.concD); }
    /* the staff door, past the last dock */
    R(1493, -96, 38, 96, C.navy); R(1497, -92, 30, 92, C.steel); R(1504, -82, 16, 28, C.glass); R(1504, -82, 16, 4, T.glassT); R(1520, -46, 4, 10, C.whiteS);
  }
  /* canopy, numbers, posts: what stands before the doors */
  function centreDockFront(lamps) {
    /* the canopy runs from wall to wall and is darker where the wall behind it lies in shade, so it has no loose end */
    var n; canopy(560, CAN, DARK - 560); canopy(540, CAN, 20, true); canopy(DARK, CAN, 1540 - DARK, true);
    for (n = 1; n <= 8; n++) { tab(doorX(n) + 27, CAN - 32, n, 17); signal(doorX(n) + 57, CAN - 32, 5.6, lamps[n] === undefined ? -1 : lamps[n]); }
    for (n = 1; n < 8; n++) if (n % 2) bollard(doorX(n) + 94, 0, 30); else { R(doorX(n) + 86, -2, 20, 4, E.rgba(C.navy, .2), 2); R(doorX(n) + 88.5, -32, 11, 32, C.steel, 3); R(doorX(n) + 88.5, -24, 11, 6, C.white); }
    bollard(550, 0, 30); bollard(1476, 0, 30);
  }
  /* the core tower, 190 wide, from the ground to far over the frame; navy edge 14 wide at its right. It is the hall's own outer wall: broad cladding panels, no storeys, one group of
     high windows on the level of the hall's own (world y 236 to 300), and the dock row's cap and stripe carried on across it at the same height */
  function centreCore() {
    var X = 1540, H = 1176;
    R(X, -H, 190, H, T.wall); R(X + 48, -H, 47, H - 119, mix(T.wall, C.whiteS, .16)); R(X, -119, 142, 119, T.wallB); R(X + 142, -H, 34, H, T.wallS); R(X + 142, -119, 34, 119, T.wallSB);
    band(X + 18, -610, 106, 64, [1, 0, 4], 6, 9999);
    R(X, -292, 142, 10, C.navy); R(X, -292, 142, 3, T.navyL); R(X + 142, -292, 34, 10, C.navyS); R(X, -282, 142, 6, C.ver); R(X + 142, -282, 34, 6, C.verS); R(X, -276, 142, 3, T.joint);
    pipe(X + 130, -276, -26, C.concS, C.concD);
    R(X + 176, -H, 14, H, C.navy); R(X + 176, -H, 4, H, T.navyL);
    R(X, -26, 176, 26, T.base); R(X + 142, -26, 34, 26, T.baseS);
    R(X + 38, -100, 66, 100, C.navy, 2); R(X + 43, -95, 56, 95, C.steel); R(X + 43, -95, 27, 95, C.steelL); R(X + 48, -84, 17, 40, C.glass); R(X + 77, -84, 17, 40, C.glassS); R(X + 62, -38, 4, 12, C.white); R(X + 74, -38, 4, 12, C.white); R(X + 69.5, -95, 3, 95, C.navy);
    canopy(X + 24, -108, 94);
  }
  var OPEN = { 2: 1, 5: 1 }, LAMPS = { 2: 1, 5: 0 };
  var local = function (fn) { return function (x, y, a, b) { E.at(x, y, 1, 0, function () { fn(a, b); }); }; };

  var S = K.sanpou = {};
  /* the parts of the centre. (x, y) = the same foot as centre() everywhere. n = door 1..8; open 0..1; go = lamp 0 amber .. 1 green, -1 unlit.
     dockFront takes { n: go } for the lamps that are lit. Order, back to front: core, dock, door x 8, dockFront, office, then a live lamp */
  S.centreParts = {
    office: local(centreOffice), dock: local(centreDock), core: local(centreCore), dockFront: local(function (l) { centreDockFront(l || LAMPS); }),
    door: local(function (n, open) { door(doorX(n), 0, DW, DH, open || 0, 8, 4, { 3: 1, 6: 2 }[n]); }), lamp: local(function (n, go) { signal(doorX(n) + 57, CAN - 32, 5.6, go); }),
    doorX: doorX, doorW: DW, doorH: DH
  };
  /* the whole centre. x, y = foot on the left of the office (1090, 846 in the film). o.doors = { n: open 0..1 }, o.lamps = { n: go }; both optional */
  S.centre = function (x, y, o) {
    var P = S.centreParts, n, d = o && o.doors || OPEN;
    R(x - 2, y - 1, 1732, 7, E.rgba(C.navy, .2)); P.core(x, y); P.dock(x, y); for (n = 1; n <= 8; n++) P.door(x, y, n, d[n] || 0); P.dockFront(x, y, o && o.lamps || LAMPS); P.office(x, y);
  };

  /* ---------- the hall of scene 02 ---------- */
  /* a high window, 200 x 64, three panes of the morning sky. (x, y) = its lower left corner */
  S.window = function (x, y) {
    E.at(x, y, 1, 0, function () {
      R(-6, -70, 212, 76, C.white, 2);
      /* the morning sky, the same one that stands in the window over door 9 (s2.js, outside); one soft light on the glass */
      R(0, -64, 200, 64, E.vgrad(-64, 0, [[0, "#7cc6ea"], [.55, "#b9e2ea"], [1, "#cfe8f2"]])); shine(68.6, -64, 62.8, 64, .3, .42, E.rgba(C.white, .34));
      [62.8, 131.4].forEach(function (a) { R(a, -64, 5.8, 64, C.white); }); R(-10, 4, 220, 6, C.whiteS); R(-10, 4, 220, 3, C.white);
    });
  };
  /* the glass office in the hall, 240 x 230: two storeys at the scale of the trucks and the forklift (a person's door is 94 high). Below: the door,
     a desk with a screen and a lamp, plants, a shelf; above: the same kind of lit room behind the same frames, quieter. No sky in its glass: it stands indoors. Nobody in it */
  S.office = function (x, y) {
    var room = mix(C.white, C.warm, .42), roomS = mix(C.white, C.warm, .8), dark = 226;
    /* the hall's own quieter steel: the box and the forklift in front of it stay the strongest things in the hall */
    var H = { band: mix(C.steel, C.steelL, .35), bandS: mix(C.steel, C.navy, .1), lip: mix(C.steelL, C.white, .3), post: mix(C.steelL, MAT.slate[0], .5), postS: mix(C.steel, C.steelL, .5), wall: mix(C.white, MAT.pale[0], .3), wallS: mix(C.whiteS, MAT.pale[1], .3) };
    E.at(x, y, 1, 0, function () {
      R(-2, -1, 252, 6, E.rgba(C.navy, .16));
      /* it stands indoors: a flat lid, nothing on it */
      /* the walls */
      R(0, -230, 240, 230, H.wall); R(dark, -217, 240 - dark, 217, H.wallS); R(-6, -230, 252, 13, H.band); R(-6, -230, 252, 3, H.lip); R(dark, -230, 246 - dark, 13, H.bandS);
      /* the room upstairs, x 7 to 233, its posts over those of the ground floor: a lamp, a low cupboard with folders, a blind half down */
      E.clip("M7 -198H233V-138H7Z", function () {
        R(7, -198, 226, 60, room); R(7, -198, 226, 8, roomS); R(174, -198, 59, 60, mix(room, roomS, .75));
        E.line("M40 -198V-180", C.navy, 2); E.fill("M28 -169C28 -177 33 -181 40 -181C47 -181 52 -177 52 -169Z", C.navy);
        R(84, -150, 62, 12, C.box); R(84, -150, 62, 3, C.boxL); [[90, 18, C.glass], [97, 15, C.steel], [104, 18, C.steel], [111, 18, C.glass]].forEach(function (b) { R(b[0], -150 - b[1], 7, b[1], b[2]); });
        R(174, -198, 59, 31, C.white); [-190, -182, -174].forEach(function (a) { R(174, a, 59, 1.6, C.whiteS); }); R(174, -169, 59, 3, H.lip);
        E.poly([[150, -198], [166, -198], [131, -138], [115, -138]], E.rgba(C.white, .5));
      });
      R(7, -201, 226, 3, H.post); R(7, -138, 226, 4, H.post); R(62, -198, 5, 60, H.post); R(169, -198, 5, 60, H.post);
      /* the floor between the storeys, and its shade on the wall below */
      R(0, -118, 240, 12, H.band); R(0, -118, 240, 3, H.lip); R(dark, -118, 240 - dark, 12, H.bandS); R(dark, -118, 240 - dark, 3, H.band);
      R(0, -106, dark, 5, C.whiteS); R(dark, -106, 240 - dark, 5, T.baseS);
      /* the room behind the big window, x 67 to 233 */
      E.clip("M67 -94H233V-24H67Z", function () {
        R(67, -94, 166, 70, room); R(67, -94, 166, 9, roomS); R(174, -94, 59, 70, mix(room, roomS, .75));
        /* on the back wall: a planner, a shelf of folders */
        R(98, -80, 24, 18, C.white, 1); R(98, -80, 24, 5, C.steelL, 1); R(101, -71, 5, 5, T.roofBox); R(107.5, -71, 5, 5, C.glass); R(114, -71, 5, 5, T.roofBox);
        R(182, -60, 44, 4, C.boxS); [[185, 18, C.steel], [192, 18, C.glass], [199, 14, C.steel], [206, 18, C.glass]].forEach(function (b) { R(b[0], -60 - b[1], 7, b[1], b[2]); });
        /* a low cupboard with a plant on it */
        R(184, -34, 40, 10, C.box); R(184, -34, 40, 3, C.boxL); leaf(196, -40, .17); R(191, -41, 10, 7, C.concD);
        /* the plant by the door, the desk, the screen, the lamp, the chair */
        leaf(85, -22, .44);
        R(94, -33, 66, 4, C.boxL); R(94, -30, 66, 6, C.boxS);
        R(100, -52, 26, 16, C.navy, 2); R(102, -50, 22, 11, T.glassL); E.poly([[109, -50], [115, -50], [110, -39], [104, -39]], C.white); R(111, -36, 4, 3, C.navy);
        R(145, -35, 12, 2, C.navy); E.line("M152 -35L154 -47L146 -54", C.navy, 2.4); E.fill("M139 -49C139 -55 143 -58 148 -57L150 -51Z", C.navy);
        E.fill("M127 -24V-37C127 -40 129 -42 132 -42H138C141 -42 143 -40 143 -37V-24Z", C.glassS);
        /* light on the glass */
        E.poly([[80, -94], [92, -94], [67, -44], [67, -68]], E.rgba(C.white, .5)); E.poly([[233, -82], [233, -58], [216, -24], [204, -24]], E.rgba(C.white, .4));
      });
      R(67, -94, 166, 3, H.post); R(169, -94, 5, 70, H.post); R(67, -26, 166, 4, H.post);
      /* the door */
      R(17, -94, 45, 94, H.post); R(21, -90, 37, 85, room); R(21, -90, 37, 9, roomS); E.poly([[34, -90], [45, -90], [21, -42], [21, -64]], E.rgba(C.white, .6)); R(50, -52, 4, 14, H.bandS);
      /* the wall's base and the posts */
      R(67, -6, dark - 67, 6, C.concS); R(dark, -6, 240 - dark, 6, T.baseS); R(7, -6, 10, 6, C.concS);
      R(62, -106, 5, 106, H.post); R(0, -217, 7, 217, H.post); R(233, -217, 7, 217, H.postS);
    });
  };
  /* a plant of long curved leaves; (x, y) = where it leaves its pot, k its size */
  function leaf(x, y, k) {
    E.at(x, y, k, 0, function () { [[-26, -52, 0], [24, -58, 1], [-15, -80, 1], [13, -88, 0], [-1, -66, 0]].forEach(function (p) { var a = p[0], b = p[1]; E.fill("M-3 0C" + (a * .1 - 8) + " " + b * .5 + " " + (a * .5 - 9) + " " + b * .86 + " " + a + " " + b + "C" + (a * .7 + 9) + " " + b * .66 + " " + (a * .3 + 7) + " " + b * .36 + " 3 0Z", p[2] ? C.treeS : C.tree); }); });
  }
  /* a dock door from inside the hall. (x, y) foot on the left of the opening (100 x 124), n its number, open 0..1, go = lamp (0 amber, 1 green, -1 unlit).
     Open: the bright yard, a hedge and the sky outside */
  S.dockIn = function (x, y, n, open, go) {
    open = open || 0; var w = 100, h = 124, up = (h - 7) * open, i;
    E.at(x, y, 1, 0, function () {
      R(-11, -1, 122, 5, E.rgba(C.navy, .16)); R(-9, -h - 9, w + 18, h + 9, C.steel, 2); R(-9, -h - 9, w + 18, 3, C.steelL); R(w, -h, 9, h, C.navy);
      E.clip("M0 " + -h + "H" + w + "V0H0Z", function () {
        if (open > 0) { R(0, -h, w, h, "#bfe3e6"); K.ridge(-30, 130, -20, 78, "#a9d3dc", 9); K.tree(54, -20, 32, 3); K.tree(6, -20, 37, 1); K.tree(101, -20, 39, 7); K.hedge(-8, 108, -20, 20, 5, 0); R(0, -28, w, 28, mix(MAT.pale[1], C.white, .35)); R(0, -28, w, 4, C.white); R(0, -8, w, 8, C.concD); R(0, -8, w, 3, C.whiteS); }
        R(0, -h - up, w, h, T.slatL); for (i = 1; i < 8; i++) { R(0, -up - i * 16, w, 3.4, T.slat); } [18, 41, 64].forEach(function (a) { R(a, -up - 76, 18, 10, C.glass, 2); }); R(0, -up - 7, w, 7, C.steel); R(43, -up - 14, 14, 5, C.navy, 2);
        R(0, -h, w, 7, E.rgba(C.navy, .22)); R(0, -h, 4, h, E.rgba(C.navy, .12));
      });
      /* the shutter's drum, the number and the lamp above */
      R(-14, -h - 23, w + 28, 16, C.white, 4); R(-14, -h - 13, w + 28, 6, C.whiteS, 3); tab(38, -h - 41, n, 17); signal(68, -h - 41, 5.6, go === undefined ? open > 0 ? 1 : -1 : go);
    });
  };

  /* ---------- the depot of scene 05 ---------- */
  /* dock hall 78 x 104 at the left, office 300 x 150 right of it. (x, y) = foot on the left of the hall (1142, 664 in the film).
     o.open 0..1 = its door (default 1). A small truck stands right of the door: K.smallTruck(x + 66, y, .29) is clear of the door and of every window */
  S.depot = function (x, y, o) {
    var open = o && o.open !== undefined ? o.open : 1, dark = 360;                       // the lit front of the office is 78 to 360, its middle 219: sign, windows and entrance stand on it
    E.at(x, y, 1, 0, function () {
      E.poly([[27, -1], [378, -1], [384, 5], [27, 5]], E.rgba(C.navy, .2));
      /* hall */
      plant(16, -110, 34, 12, 1); R(0, -104, 78, 104, T.creamB); R(0, -59, 78, 59, T.creamM); roofLine(0, -110, 78, 66); R(66, -94, 12, 94, T.creamS); R(0, -6, 78, 6, T.base);
      door(12, 0, 46, 54, open, 5, 3); canopy(4, -67, 62); tab(35, -78, 1, 10.5);
      /* office */
      vent(92, -156, 9); rail(122, 184, -156, 15, 31, 4); plant(208, -156, 58, 20, 2); plant(292, -156, 26, 12, 0);
      R(78, -150, 300, 150, T.wall); R(78, -36, 300, 36, T.wallB); R(dark, -150, 378 - dark, 150, T.wallS); R(dark, -36, 378 - dark, 36, T.wallSB);
      roofLine(78, -156, 300, dark); signPanel(101, -124, 236, 54, 4, dark); E.text(NAME, 217.8, -97, 46, C.white, 50);
      band(101, -62, 236, 16, [1, 0, 3, 1, 2, 1], 5, dark);
      /* ground floor */
      R(197, -30, 44, 30, C.navy); R(201, -26, 36, 26, T.warmL); R(221, -11, 16, 11, C.box); E.poly([[211, -26], [217, -26], [205, 0], [201, 0], [201, -4]], C.white); R(217, -26, 4, 26, C.navy); canopy(191, -36, 56); R(197, -28, 44, 3, C.navyS);
      band(161, -29, 24, 14, [1], 0, 999); band(253, -29, 24, 14, [4], 0, 999);
      R(78, -5, 119, 5, T.base); R(241, -5, 137, 5, T.base); R(dark, -5, 378 - dark, 5, T.baseS);
      planting(253, 352, 0, 15);
    });
  };

  /* the two names, as [x, y, w, h] from the foot of their building: for E.tag(..., "keep") in the scene files */
  S.signs = { centre: [24, -348, 460, 150], depot: [101, -124, 236, 54] };
  /* the same pieces under one name, as the hall's wall kit */
  S.hallWall = { window: S.window, office: S.office, dockIn: S.dockIn };
})(window);
