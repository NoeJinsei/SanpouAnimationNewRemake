/* The harbour and airport kit of scene 05: everything is K.port.<name>. Straight side elevations, light from the upper left, no outlines, no names on anything.
   (x, y) = the foot on the left, y the ground line, unless a line says otherwise. t = seconds; everything that moves repeats exactly in 40 s.

   STILL drawings draw live: bake them with E.art and the box in K.port.BOX (foot at 0, 0). A still drawing that has a moving part takes t as well: left out = only the still part,
   and K.port.<name>Live(...) draws only what moves, over the baked part. MOVING drawings (planes, train, vehicles, ships' water) keep their own bitmaps: call them every picture.
   All calls with their sizes: KIT.md, section "kit-port.js". */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K = root.K || {}, C = K.C, MAT = K.MAT, mix = E.mix, F = E.fill, R = E.rect, O = E.circ, L = E.line, TAU = Math.PI * 2, LOOP = 40, P = K.port = K.port || {};
  var STEPS = [.35, .5, .75, 1, 1.25, 1.6, 2.1, 3, 4.8];
  function step(s) { for (var i = 0; i < STEPS.length; i++) if (s <= STEPS[i] + .012) return STEPS[i]; return s; }
  /* a finished drawing kept at the size it is shown at now */
  function kept(name, box, k, draw) { var s = step(k * E.lay.k); return E.art("port." + name + "." + s, box, s, draw); }
  /* stamps a bitmap inside a turned or scaled group (E.put would leave it out: it looks for it at the group's own 0, 0) */
  function stamp(s) { E.ctx.drawImage(s.c, s.x, s.y, s.w, s.h); }
  function wave(t, n, ph) { return Math.sin(TAU * (n * t / LOOP + (ph || 0))); }            /* n whole turns in the loop */
  function th(w) { return V.tall ? w * 1.25 : w; }                                           /* thin steel is a little thicker on a phone */
  function hash(i, s) { var n = Math.imul(i + 11, 374761393) ^ Math.imul((s | 0) + 3, 1274126177); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
  /* the shade side of a thing: everything inside the outline d right of x goes one tone down */
  function shade(d, x, a) { E.clip(d, function () { R(x, -900, 2000, 1000, E.rgba(C.navy, a || .2)); }); }
  function box(x, y, w, h) { return "M" + x + " " + y + "h" + w + "v" + h + "h" + -w + "Z"; }
  function foot(x, w, over) { E.poly([[x, 0], [x + w, 0], [x + w + (over || 7), 5], [x + 10, 5]], E.rgba(C.navy, .2)); }

  var PALE = MAT.pale[0], PALES = MAT.pale[1], GLIT = mix(C.glass, C.white, .42), WARMD = mix(C.warm, MAT.clay[0], .38), CONC = mix(C.conc, C.white, .25), CONCS = mix(C.conc, C.concS, .6);
  var BOX = P.BOX = {};

  /* ============================================================== the terminal ============================================================== */
  /* the roof is one long wave: its upper and its lower line, as three curves each */
  var TOP = [[-16, -72, 62, -96, 130, -117, 215, -117], [215, -117, 310, -117, 366, -85, 465, -85], [465, -85, 570, -85, 650, -96, 738, -116]];
  var LOW = [[-16, -69, 62, -88, 130, -104, 215, -104], [215, -104, 310, -104, 366, -73, 465, -73], [465, -73, 570, -73, 650, -87, 738, -113]];
  function curve(s, back) { var d = "", i; if (!back) { for (i = 0; i < s.length; i++) d += (i ? "" : "M" + s[i][0] + " " + s[i][1]) + "C" + s[i].slice(2).join(" "); return d; }
    for (i = s.length - 1; i >= 0; i--) d += (i === s.length - 1 ? "L" + s[i][6] + " " + s[i][7] : "") + "C" + [s[i][4], s[i][5], s[i][2], s[i][3], s[i][0], s[i][1]].join(" "); return d; }
  function yOn(s, x) { var q = s[x < s[0][6] ? 0 : x < s[1][6] ? 1 : 2], a = 0, b = 1, u, i, w; function at(o) { w = 1 - u; return w * w * w * q[o] + 3 * w * w * u * q[2 + o] + 3 * w * u * u * q[4 + o] + u * u * u * q[6 + o]; } for (i = 0; i < 18; i++) { u = (a + b) / 2; if (at(0) < x) a = u; else b = u; } return at(1); }
  var ROOFD = curve(TOP) + curve(LOW, true) + "Z", GX0 = 30, GX1 = 702, PANE = 24, SLAB = -46;
  /* which of the 28 panes look into a lit hall: three halls, with quiet blue glass between them */
  function hall(i) { return i >= 3 && i < 10 || i >= 13 && i < 18 || i >= 21 && i < 25; }
  var WALL = mix(MAT.slate[0], MAT.pale[1], .3);
  function terminal() {
    var i, x, h, glassD = "M" + GX0 + " " + SLAB + "L" + GX0 + " " + (yOn(LOW, GX0) - 3), body, u;
    for (x = GX0; x <= GX1; x += 12) glassD += "L" + x + " " + (yOn(LOW, x) - 3); glassD += "L" + GX1 + " " + SLAB + "Z"; body = ROOFD + box(GX0 - 4, SLAB - 2, GX1 - GX0 + 8, -SLAB + 2) + glassD;
    foot(GX0, GX1 - GX0, 10);
    /* the ground floor: one long quiet wall of a middle blue in the shade of the deck above. The take-off happens in front of it: a white body and a navy tail must both stand out, so nothing on it is
       lit, dark or small. Only its first doors, at the far left where an airliner is parked, are open */
    R(GX0, SLAB, GX1 - GX0, -SLAB, WALL); R(GX0, SLAB, GX1 - GX0, 13, mix(WALL, C.steel, .5));
    for (i = 0; i < 7; i++) { x = GX0 + 4 + i * 96; R(x - 4, SLAB + 13, 4, -SLAB - 13, mix(WALL, C.steel, .24)); if (i > 1) { R(x + 24, -27, 44, 27, mix(WALL, C.steel, .16)); R(x + 24, -27, 44, 3, mix(WALL, C.steel, .4)); } }
    R(GX0, -5, GX1 - GX0, 5, mix(WALL, C.steel, .3));
    [0, 1].forEach(function (n) { x = GX0 + 12 + n * 48; R(x + 1, -29, 40, 29, C.steel); R(x + 4, -26, 34, 26, C.warm); R(x + 4, -26, 34, 5, WARMD); R(x + 8, -13, 12, 9, C.boxS, 1); R(x + 23, -11, 10, 7, C.steel, 1); R(x + 6, -4, 30, 4, WARMD); });
    /* the great hall behind its glass */
    E.clip(glassD, function () {
      R(GX0, -140, 700, 140, C.glassS);
      for (i = 0; i < 28; i++) if (hall(i)) R(GX0 + i * PANE, -140, PANE, 140, C.warm);
      /* above eye height the glass carries the evening sky, and the warm light goes a tone deeper */
      for (i = 0; i < 28; i++) { x = GX0 + i * PANE; if (hall(i)) R(x, -140, PANE, 54, WARMD); else R(x, -140, PANE, 66, C.glass); }
      /* inside: a gallery, counters, rows of seats, trees in tubs, hanging lamps. Nobody */
      [[102, 168], [342, 120], [534, 96]].forEach(function (q, n) {
        R(q[0], -50, q[1], 5, mix(C.warm, C.boxS, .45));
        if (!n) { R(q[0], -72, q[1], 3.4, C.white); R(q[0], -68.6, q[1], 3, WARMD); for (i = 0; i < 6; i++) R(q[0] + 12 + i * 27, -66, 3, 16, C.white); R(q[0] + 100, -84, 34, 9, C.steel, 1.5); }
        for (i = 0; i < q[1] / 48 - .5; i++) { x = q[0] + 9 + i * 48; if ((i + n) % 3 === 1) { O(x + 11, -59, 6.4, C.tree); O(x + 9.6, -60.6, 3.8, C.treeL); R(x + 9.6, -54, 3, 7, C.trunk); } else { R(x, -55, 26, 6, C.steel, 1); R(x, -57, 26, 3, C.steelL, 1); } }
      });
      for (i = 0; i < 28; i++) if (hall(i) && i % 2) { x = GX0 + i * PANE + 12; h = yOn(LOW, x); if (h < -88) { R(x - 1, h - 3, 2, 12, C.boxS); O(x, h + 10, 3.6, C.white); } }
      /* the sun's light lies over the blue glass in slanting fields */
      [[34, 30], [276, 34], [292, 10], [470, 26], [646, 22]].forEach(function (q) { F("M" + (q[0] + 26) + " -130h" + q[1] + "l-46 90h" + -q[1] + "Z", GLIT, .8); });
    });
    /* the frame of the glass: uprights, one level bar */
    for (i = 0; i <= 28; i++) { x = GX0 + i * PANE; h = yOn(LOW, x) - 2; R(x - 1.5, h, 3, SLAB - h, i === 0 || i === 28 ? C.white : mix(PALE, C.white, .4)); }
    for (i = 0; i < 28; i++) if (yOn(LOW, GX0 + (i + .5) * PANE) < -83) R(GX0 + i * PANE, -78, PANE, 3, mix(PALE, C.white, .4));
    R(GX0 - 4, SLAB - 2, GX1 - GX0 + 8, 6.4, C.white); R(GX0 - 4, SLAB + 1.6, GX1 - GX0 + 8, 2.8, C.steel);
    /* the shade the roof throws on the top of the glass */
    var under = curve(LOW); for (i = LOW.length - 1; i >= 0; i--) under += (i === 2 ? "L" + LOW[i][6] + " " + (LOW[i][7] + 6) : "") + "C" + [LOW[i][4], LOW[i][5] + 6, LOW[i][2], LOW[i][3] + 6, LOW[i][0], LOW[i][1] + 6].join(" ");
    E.clip(box(GX0, -140, GX1 - GX0, 96), function () { F(under + "Z", E.rgba(C.navy, .3)); });
    /* the struts: slender trees that carry the roof, standing before the glass */
    for (i = 0; i < 8; i++) {
      x = 54 + i * 96 - (i > 6 ? 24 : 0); var a = x - 30, b = x + 30, ya = yOn(LOW, a) + 1, yb = yOn(LOW, b) + 1, m = th(3.4);
      L([[x, -50], [a, ya]], C.white, m, "butt"); L([[x, -50], [b, yb]], C.whiteS, m, "butt"); R(x - 5, -51, 10, 4, C.white);
    }
    /* the roof: lit along its back, its edge turned to the ground in shade */
    F(ROOFD, C.white);
    E.clip(ROOFD, function () { var d = curve(TOP); for (var i = 2; i >= 0; i--) d += (i === 2 ? "L" + LOW[i][6] + " " + (LOW[i][7] - 2.2) : "") + "C" + [LOW[i][4], LOW[i][5] - 4, LOW[i][2], LOW[i][3] - 4, LOW[i][0], LOW[i][1] - (i ? 4 : 1)].join(" "); F(ROOFD, C.steelL); F(d + "Z", C.white); });
    shade(body, GX0 + 24 * PANE, .19);
  }
  BOX.terminal = [-20, -120, 764, 128];
  P.terminal = function (x, y) { E.at(x, y, 1, 0, terminal); };

  /* a boarding bridge: a drum on a post, two tubes one inside the other, the cab on its wheeled leg. 74 long; its floor is 16 up, the door of an airliner of 170 */
  var BRG = mix(PALES, C.steel, .5);
  function bridge() {
    R(2, -2, 74, 4, E.rgba(C.navy, .2), 2);
    R(5, -17, 6, 17, PALES); R(5, -17, 3, 17, PALE); R(2, -3, 12, 3, C.concD);
    R(52, -16, 5, 12, C.steel); R(48, -16, 13, 3, C.navy); O(50, -3, 3, C.tyre); O(59, -3, 3, C.tyre);
    R(14, -30, 32, 13, BRG); R(14, -30, 32, 3, PALES); R(14, -20, 32, 3, C.steel); R(17, -26, 26, 5, C.glassS, 1); F("M27 -26h5l-3 5h-5Z", GLIT);
    R(40, -31.5, 26, 15.5, BRG); R(40, -31.5, 26, 3, PALES); R(40, -19, 26, 3, C.navyS); R(44, -27, 17, 6, C.glassS, 1); F("M51 -27h5l-3.6 6h-5Z", GLIT); R(61, -31.5, 5, 12.5, PALES);
    R(0, -33, 16, 17, BRG, 2); R(0, -33, 16, 3.4, PALES, 1.5); R(64, -33, 11, 18, C.steel, 2); R(64, -33, 11, 3.4, C.steelL, 1.5); R(67, -28, 5, 6, C.warm, 1);
  }
  BOX.bridge = [-2, -36, 82, 40];
  P.bridge = function (x, y) { E.at(x, y, 1, 0, bridge); };

  /* ============================================================== the control tower ============================================================== */
  function ctrl() {
    var c = 34, i, SH, CAB = "M" + (c - 20) + " -156L" + (c - 26) + " -174L" + (c + 26) + " -174L" + (c + 20) + " -156Z";
    foot(0, 72);
    /* the low house at its foot */
    R(0, -30, 72, 30, C.white); R(-2, -33, 76, 5, C.white); R(-2, -29, 76, 2.4, C.steel); R(56, -33, 18, 33, E.rgba(C.navy, .2));
    for (i = 0; i < 4; i++) { R(5 + i * 13, -23, 10, 8, i === 1 ? C.warm : C.glassS, 1); if (i !== 1) F("M" + (9 + i * 13) + " -23h4l-4 8h-4Z", C.glass); } R(5, -10, 22, 10, C.steel); R(8, -8, 8, 8, C.warm); R(17, -8, 7, 8, C.glass); R(34, -9, 18, 5, C.glassS, 1);
    /* the shaft: a slim column that opens like a cup under the rooms */
    SH = "M" + (c - 12) + " -33C" + (c - 10) + " -70 " + (c - 8.4) + " -100 " + (c - 8.4) + " -122C" + (c - 8.4) + " -132 " + (c - 14) + " -137 " + (c - 21) + " -141L" + (c + 21) + " -141C" + (c + 14) + " -137 " + (c + 8.4) + " -132 " + (c + 8.4) + " -122C" + (c + 8.4) + " -100 " + (c + 10) + " -70 " + (c + 12) + " -33Z";
    F(SH, CONC); E.clip(SH, function () {
      R(c - 24, -141, 7, 110, C.white); F("M" + (c - 12) + " -33C" + (c - 10) + " -70 " + (c - 8.4) + " -100 " + (c - 8.4) + " -122L" + (c - 4.8) + " -122C" + (c - 4.8) + " -100 " + (c - 6) + " -70 " + (c - 7) + " -33Z", C.white);
      R(c + 3.4, -141, 30, 110, CONCS); F("M" + (c + 3.4) + " -126C" + (c + 3.4) + " -134 " + (c + 8) + " -138 " + (c + 12) + " -141L" + (c + 3) + " -141Z", CONCS);
      R(c - 2, -128, 3.4, 92, C.glassS); for (i = 0; i < 6; i++) R(c - 3, -122 + i * 15, 5.4, 3, CONC);                                                     /* the stair's tall window */
    });
    /* the ring of rooms, the gallery with its rail */
    R(c - 21, -146, 42, 6, C.steel); R(c - 21, -146, 42, 2.4, C.steelL); R(c - 19, -156, 38, 10, C.white); for (i = 0; i < 5; i++) R(c - 16.4 + i * 6.9, -153.4, 4.6, 5, i === 3 ? C.warm : C.glassS, .8); R(c + 11, -156, 8, 10, E.rgba(C.navy, .2)); R(c + 11, -146, 10, 6, E.rgba(C.navy, .25));
    R(c - 24, -157.4, 48, 3.4, C.white); R(c + 12, -157.4, 12, 3.4, C.whiteS);
    /* the cab: glass leaning outward all round */
    F(CAB, C.glassS); E.clip(CAB, function () {
      R(0, -161, 80, 6, WARMD); R(c - 18, -160, 9, 5, C.warm); R(c + 1, -160, 9, 5, C.warm); F("M" + (c - 22) + " -176h13l-8 22h-13Z", GLIT); F("M" + (c + 1) + " -176h7l-8 22h-7Z", C.glass); R(c + 13, -176, 20, 24, E.rgba(C.navy, .3));
    });
    for (i = -2; i <= 2; i++) L([[c + i * 10, -156], [c + i * 13, -174]], i > 1 ? C.whiteS : C.white, 2.6, "butt");
    R(c - 30, -179, 60, 5.6, C.white, 1.5); R(c + 13, -179, 17, 5.6, C.whiteS, 1.5); R(c - 28, -174.6, 56, 2.4, C.navy); R(c - 15, -184, 30, 5, PALE); R(c + 6, -184, 9, 5, PALES);
    R(c - 2, -192, 4, 8, C.steel); R(c + 18, -200, 2.6, 21, C.steel); R(c - 22, -192, 2.6, 13, C.steel); R(c - 25, -192, 9, 2.6, C.steel);
  }
  BOX.controlTower = [-4, -204, 86, 210];
  P.controlTower = function (x, y, t, k) { E.at(x, y, k || 1, 0, ctrl); if (t !== undefined) P.controlTowerLive(x, y, t, k); };
  /* the radar: a curved bar that goes round 16 times a loop, seen narrow and wide; its back is dark, its front light. The lamp breathes */
  P.controlTowerLive = function (x, y, t, k) {
    if (k && k !== 1) { E.at(x, y, k, 0, function () { P.controlTowerLive(0, 0, t); }); return; }
    var a = TAU * 16 * t / LOOP, w = 15 * Math.abs(Math.cos(a)) + 2, back = Math.cos(a) < 0; E.at(x + 34, y - 195, 1, 0, function () { F("M" + -w + " -4Q0 -1.4 " + w + " -4L" + w + " 3Q0 5.4 " + -w + " 3Z", back ? C.steel : C.white); if (!back) F("M" + -w + " 1Q0 3 " + w + " 1L" + w + " 3Q0 5.4 " + -w + " 3Z", C.whiteS); });
    P.beacon(x + 53.3, y - 201, 2.6, t, 0);
  };
  /* a small red aviation lamp that breathes 14 times a loop; ph = 0..1 where it begins */
  P.beacon = function (x, y, r, t, ph) { var u = E.mod(t * 14 / LOOP + (ph || 0), 1), q = u < .5 ? Math.pow(Math.sin(Math.PI * u / .5), 2) : 0; if (q > .02) O(x, y, r * (1 + 1.3 * q), E.rgba(C.verL, .34 * q)); O(x, y, r, mix(C.verS, C.verL, q)); };

  /* ============================================================== the hangar ============================================================== */
  function hangar() {
    var i, x, d = "M0 0L0 -46C46 -74 168 -74 214 -46L214 0Z", roof = "M-6 -44C44 -78 170 -78 220 -44L220 -37C170 -69 44 -69 -6 -37Z", door = "M18 0L18 -42L196 -42L196 0Z";
    foot(0, 268, 8);
    /* the workshops beside it */
    R(210, -30, 58, 30, PALE); R(208, -33, 62, 4.6, C.white); R(208, -28.6, 62, 2.4, C.steelL); for (i = 0; i < 3; i++) R(220 + i * 15, -22, 11, 8, i === 2 ? C.warm : C.glassS, 1); R(222, -10, 10, 10, C.steel); R(238, -9, 22, 9, PALES); R(238, -6, 22, 2.4, mix(PALES, C.navy, .2)); R(256, -33, 14, 33, E.rgba(C.navy, .18));
    F(d, PALE); F("M0 -46C46 -74 168 -74 214 -46L214 -43L0 -43Z", mix(PALE, C.white, .5)); for (i = 0; i < 6; i++) R(29 + i * 27, -55 + Math.abs(i - 2.5) * 1.2, 19, 6, C.glassS, 1);
    /* the open part of the doors: a warm hall with an airliner's tail over its trestles */
    F(door, WARMD); E.clip(door, function () {
      R(74, -42, 68, 42, C.warm); R(74, -42, 68, 6, WARMD); for (i = 0; i < 4; i++) R(80 + i * 17, -39, 9, 3, C.white, 1.5);
      F("M66 -17C84 -18 92 -20 100 -23L78 -23L66 -19Z", C.white); F("M90 -20L101 -37Q102.4 -39 105 -39L112 -39Q114.6 -39 113.6 -36.6L107 -20Z", C.navy); F("M60 -22L126 -22Q135 -21 136 -18Q128 -12 104 -10L60 -10Z", C.white); F("M60 -14L118 -14Q110 -10.6 100 -10L60 -10Z", C.whiteS); R(80, -10, 3, 10, C.steel); R(110, -10, 3, 10, C.steel); R(74, -3, 68, 3, mix(C.warm, C.boxS, .5));
      R(120, -9, 13, 9, C.steel, 1); R(122, -7, 9, 3, C.steelL);
    });
    /* the sliding doors, each leaf before the next */
    [[18, 0], [46, 1], [142, 1], [169, 0]].forEach(function (q) { x = q[0]; R(x, -42, 28, 42, q[1] ? C.white : mix(C.white, C.whiteS, .45)); R(x + 24, -42, 4, 42, PALES); R(x + 4, -35, 17, 7, C.glassS, 1); F("M" + (x + 10) + " -35h5l-4 7h-5Z", C.glass); R(x, -9, 28, 5, C.steelL); });
    R(12, -45, 190, 4, C.steel); F(roof, C.white); E.clip(roof, function () { F("M-6 -40C44 -72.6 170 -72.6 220 -40L220 -30L-6 -30Z", C.steelL); });
    shade(d + roof, 178, .19);
  }
  BOX.hangar = [-8, -74, 288, 82];
  P.hangar = function (x, y) { E.at(x, y, 1, 0, hangar); };

  /* ============================================================== the ground of the airport ============================================================== */
  /* the apron and the runway in front of it: y = the line where buildings stand; parked things stand on y + STAND, a rolling airliner on y + RUNWAY; 32 deep. The marks lie on the world's grid, so it bakes in pieces.
     o.end: the right end is drawn (default: cut upright) */
  P.STAND = 6; P.RUNWAY = 23; P.APRON = 32;
  P.apron = function (x0, x1, y) {
    var x, w = x1 - x0, g = E.ctx; g.save(); g.beginPath(); g.rect(x0, y - 8, w, 48); g.clip();
    R(x0, y, w, 13, mix(C.concS, C.conc, .35)); R(x0, y, w, 3, mix(C.conc, C.white, .3)); R(x0, y + 10, w, 3.4, C.concD);
    for (x = Math.floor(x0 / 190) * 190; x < x1; x += 190) { R(x + 30, y + 5.4, 58, 3, C.fork); R(x + 28, y + 3, 3.4, 7, C.fork); R(x + 124, y + 5.4, 22, 3, C.white); }                                                              /* where an airliner stops, and the way beside it */
    R(x0, y + 13, w, 19, C.road); R(x0, y + 13, w, 3, C.roadLine); R(x0, y + 27, w, 5, C.roadEdge); for (x = Math.floor(x0 / 72) * 72; x < x1; x += 72) R(x + 8, y + 20, 38, 3, C.roadLine);
    for (x = Math.floor(x0 / 96) * 96; x < x1; x += 96) { R(x + 58, y + 27, 6, 5, C.navy); }
    /* the lit runway: a lamp every 48 on both edges, each in its own pool of light on the asphalt */
    for (x = Math.floor(x0 / 48) * 48; x < x1; x += 48) { var near = x % 96 !== 0; O(x + (near ? 13 : 20), y + (near ? 26 : 17), 17, E.rgba(C.warm, .22), 4.4); O(x + (near ? 13 : 20), y + (near ? 26 : 17), 9, E.rgba(C.warm, .5), 2.8); R(x + (near ? 9.5 : 17), y + (near ? 23.4 : 13.6), 7, 4, "#fff3cf", 2); }
    g.restore();
  };
  /* a floodlight mast: h high (default 104), four lamps on its head */
  P.mast = function (x, y, h) { h = h || 104; E.at(x, y, 1, 0, function () { var i; R(-5, -4, 10, 4, C.concD); F("M-2.6 0L-1.6 " + -h + "L1.6 " + -h + "L2.6 0Z", PALE); F("M.6 0L.4 " + -h + "L1.6 " + -h + "L2.6 0Z", PALES); R(-15, -h + 4, 30, 3, C.steel); for (i = 0; i < 4; i++) { R(-15 + i * 8, -h - 3, 6, 8, C.navy, 1.5); R(-14 + i * 8, -h - 2, 4, 4.6, C.warm, 1); } }); };
  BOX.mast = [-18, -112, 36, 114];

  /* the windsock: a striped cone of five rings, each a little later than the one before. (x, y) = the mast's foot, h high (40), the sock 38 long to the LEFT: the wind comes from the right, against the airliners that take off */
  P.windsock = function (x, y, t, h) {
    var a = [[0, 0]], w = [6, 5.4, 4.8, 4.2, 3.6, 3], i, q, px = 3, py = 0, pts = [];
    for (i = 0; i < 6; i++) { q = .2 + .1 * i * .4 + (.05 + .035 * i) * (wave(t, 14, -.1 * i) + .5 * wave(t, 23, .3 - .13 * i)); pts.push([px, py, q]); px += 7.4 * Math.cos(q); py += 7.4 * Math.sin(q); }
    h = h || 40; E.at(x, y, 1, 0, function (g) {
      R(-1.6, -h, 3.2, h, C.white); R(.4, -h, 1.2, h, C.whiteS); R(-4, -3, 8, 3, C.concD);
      E.at(0, 4 - h, 1, 0, function () { g.scale(-1, 1);  for (i = 0; i < 5; i++) { a = pts[i]; q = pts[i + 1]; var n0 = [-Math.sin(a[2]) * w[i], Math.cos(a[2]) * w[i]], n1 = [-Math.sin(q[2]) * w[i + 1], Math.cos(q[2]) * w[i + 1]]; E.poly([[a[0] - n0[0], a[1] - n0[1]], [q[0] - n1[0], q[1] - n1[1]], [q[0] + n1[0], q[1] + n1[1]], [a[0] + n0[0], a[1] + n0[1]]], i % 2 ? C.white : C.ver); E.poly([[a[0] + n0[0] * .25, a[1] + n0[1] * .25], [q[0] + n1[0] * .25, q[1] + n1[1] * .25], [q[0] + n1[0], q[1] + n1[1]], [a[0] + n0[0], a[1] + n0[1]]], i % 2 ? C.whiteS : C.verS); } });
      R(-3.4, -h - 3, 3, 14, C.steel, 1.5);
    });
  };

  /* ============================================================== vehicles of the apron ============================================================== */
  /* small and lit from above only, so they may be flipped to drive to the left. (x, y) = the rear on the ground */
  function wheel(x, r) { O(x, -r, r, C.tyre); O(x, -r, r * .46, C.hub); }
  var CART = [C.steelL, MAT.clay[0], C.fork, MAT.sage[1]];
  var CARS = {
    /* the baggage tug and four carts, 128 long */
    train: [[-2, -20, 134, 24], function () {
      R(0, -2, 130, 5, E.rgba(C.navy, .2), 2.5); var i, j, x;
      for (i = 0; i < 4; i++) { x = i * 25.5; R(x + 21, -6, 7, 2.4, C.navy); R(x, -7.6, 22, 3.4, C.steel, 1); for (j = 0; j < 3; j++) R(x + 1.6 + j * 6.6, -12.4 - (hash(i * 3 + j, 5) > .5 ? 1.6 : 0), 5.8, 6.4, CART[(i + j * 2) % 4], 1); R(x, -17.6, 22, 2.8, C.white, 1); R(x, -16, 2, 9, PALES); R(x + 20, -16, 2, 9, PALES); wheel(x + 4.6, 2.7); wheel(x + 17.6, 2.7); }
      R(103, -10, 25, 7, C.fork, 1.5); R(103, -5.4, 25, 3, C.forkS, 1); F("M106 -10L106 -18L117 -18L120 -10Z", C.navy); F("M108.4 -10L108.4 -16L115.6 -16L117.8 -10Z", C.glass); R(104.4, -19, 14.4, 2.6, C.white, 1); R(126, -8.4, 2.6, 2.6, C.white, 1); wheel(108, 3.4); wheel(123, 3.4);
    }],
    /* the fuel truck, 62 long */
    fuel: [[-2, -28, 68, 32], function () {
      R(1, -2, 62, 5, E.rgba(C.navy, .2), 2.5); R(0, -8, 44, 3.6, C.navyS); R(0, -23, 42, 15.6, C.white, 7); E.clip("M7 -23h28a7 7 0 0 1 7 7v1.6a7 7 0 0 1 -7 7h-28a7 7 0 0 1 -7 -7v-1.6a7 7 0 0 1 7 -7Z", function () { R(0, -14, 42, 3, C.steelL); R(0, -11, 42, 5, C.whiteS); R(13, -24, 2.4, 18, C.whiteS); R(27, -24, 2.4, 18, C.whiteS); });
      R(6, -25.6, 28, 2.4, C.steel, 1); F("M45 -5L45 -20Q45 -22 47 -22L56 -22L61 -13L62.6 -11L62.6 -5Z", C.cab); F("M49 -13.6L49 -19.4L55 -19.4L58.6 -13.6Z", C.glass); R(60, -9.4, 3, 3, C.warm, 1); O(50, -23, 2, C.fork); wheel(9, 4.4); wheel(19, 4.4); wheel(53, 4.4);
    }],
    /* the stairs, 50 long, their top 21 up: the door of an airliner of 170 */
    stairs: [[-2, -34, 58, 38], function () {
      R(1, -2, 50, 5, E.rgba(C.navy, .2), 2.5); R(0, -8, 38, 4, C.navyS); F("M36 -5L36 -16Q36 -18 38 -18L45 -18L49 -11L50 -5Z", C.cab); F("M39 -11.6L39 -15.8L44.2 -15.8L47 -11.6Z", C.glass);
      F("M2 -8L38 -21L52 -21L52 -18L39 -18L10 -8Z", PALE); L("M2 -16L38 -30L53 -30", C.steelL, 2.6); L("M2 -9L2 -16M20 -15L20 -23M38 -21L38 -30M52 -21L52 -30", C.steelL, 2.4, "butt"); L("M28 -8L40 -18M40 -8L28 -13", C.steel, 2.4, "butt"); wheel(9, 4); wheel(42, 4);
    }],
    /* the low tug that pushes airliners back, 32 long */
    tug: [[-2, -18, 40, 22], function () { R(1, -2, 34, 5, E.rgba(C.navy, .2), 2.5); R(0, -11, 32, 7.6, C.fork, 2); R(0, -5.6, 32, 3, C.forkS, 1); F("M17 -11L18 -17L27 -17L29.6 -11Z", C.navy); F("M19.6 -11L20.2 -15L26 -15L27.4 -11Z", C.glass); O(23, -17.6, 1.8, C.warm); wheel(7, 4); wheel(25, 4); }],
    /* the lifting platform before a freighter's door, 54 long, its deck 20 up */
    lift: [[-2, -40, 58, 44], function () { R(1, -2, 54, 5, E.rgba(C.navy, .2), 2.5); R(0, -9, 52, 5.4, C.steel, 1); L("M8 -9L42 -19M42 -9L8 -19", C.concS, 3, "butt"); R(2, -22, 48, 3.6, C.fork); P.box1(5, -22, 40, 14, 0); wheel(8, 3.6); wheel(18, 3.6); wheel(44, 3.6); }]
  };
  /* K.port.car(kind, x, y, k, flip): train | fuel | stairs | tug | lift */
  P.car = function (kind, x, y, k, flip) { var c = CARS[kind]; k = k || 1; E.put(kept(kind, c[0], k, c[1]), x, y, k, 0, flip); };
  P.carLong = { train: 128, fuel: 62, stairs: 50, tug: 32, lift: 54 };
  /* the way of a vehicle that sets out from x0, waits at x1 and ends at x2, once in 40 s; both ends must be hidden. from = the second it sets out */
  P.way = function (t, x0, x1, x2, from) { t = E.mod(t - (from || 0), LOOP); return x0 + (x1 - x0) * E.smooth(t, 0, 13) + (x2 - x1) * E.smooth(t, 20, 34); };

  /* ============================================================== the airliners ============================================================== */
  /* drawn 340 long and shown at half: k 1 = 170 long, 64 high. The origin is the ground under the main wheels; it flies to the right */
  var HULL = "M169 -41C169 -47.4 160 -52 150 -57C141 -62.4 129 -66 112 -66L-100 -66C-124 -66 -148 -64.6 -166 -61.6C-173 -60.4 -174.6 -57 -170 -54.6C-150 -48 -118 -35.6 -92 -29C-78 -25.4 -64 -24 -50 -24L108 -24C138 -24 169 -30 169 -41Z";
  /* tail, its lit edge, its dark edge, the thin line, the freighter's hull is the same with doors and no windows */
  var LIVERY = [[C.navy, C.steel, C.navyS, C.steel], [MAT.sage[1], MAT.sage[0], mix(MAT.sage[1], C.navy, .4), MAT.sage[1]], [C.steel, C.steelL, C.navy, C.fork], [mix(MAT.slate[0], "#b9bfda", .3), mix(MAT.slate[0], C.white, .45), MAT.slate[1], MAT.slate[0]]];
  /* 3 is the one that stays parked: smaller, further back, so its white is a tone down, in the colour of the air */
  function airy(i, b) { if (i !== 3) return; var g = E.ctx; g.globalCompositeOperation = "source-atop"; R(b[0], b[1], b[2], b[3], E.rgba("#a9b4d6", .34)); g.globalCompositeOperation = "source-over"; }
  function hull(i) {
    var q = LIVERY[i], j, FIN = "M-82 -66C-101 -67 -112 -71 -119 -81L-146 -121Q-149.6 -127 -156 -127L-173 -127Q-179 -127 -177.4 -121L-160.6 -60.4L-112 -60Z", stub = i === 2;
    F(HULL, C.white);
    E.clip(HULL, function () {
      F("M-190 -34L-92 -34C-62 -33 -20 -34 40 -34L124 -34C146 -34 160 -36 172 -40L172 -10L-190 -10Z", C.whiteS);                                                                                               /* the belly, turned from the sun */
      F("M-190 -80L-104 -80C-112 -62 -128 -46 -150 -34L-190 -34Z", q[0]); F("M-104 -80L-90 -80C-99 -58 -116 -40 -146 -20L-166 -20L-150 -34C-128 -46 -112 -62 -104 -80Z", q[1]);                                              /* the tail's colour runs down round the body */
      F("M-118 -41C-90 -39.6 -60 -39 -20 -39L118 -39C136 -39 148 -40 158 -42.4C148 -36.6 134 -35 116 -35L-20 -35C-64 -35 -98 -34 -128 -31.4Z", q[3]);                                                               /* one thin line to the nose */
    });
    F(FIN, q[0]); F("M-82 -66C-101 -67 -112 -71 -119 -81L-146 -121Q-149.6 -127 -156 -127L-160 -127L-130 -80C-123 -70 -114 -66.4 -102 -64Z", q[1]); F("M-177.4 -121Q-179 -127 -173 -127L-168 -127L-150.6 -58L-160.6 -60.4Z", q[2]);
    if (stub) { R(-78, -59, 11, 17, mix(C.white, C.whiteS, .7), 3); }
    else { for (j = 0; j < 17; j++) if (j !== 8) R(-79 + j * 11.4, -54, 6, 8.6, C.glassS, 2.8); R(-93, -57, 9.4, 17, mix(C.white, C.whiteS, .7), 3); R(116, -57, 9.4, 17, mix(C.white, C.whiteS, .7), 3); R(12, -55, 6.4, 11, mix(C.white, C.whiteS, .7), 2.4); }
    F("M136 -58.6Q147 -54.6 155 -49.6Q158 -47.4 154 -47.2L140 -47.6Q136 -47.8 135.4 -51.4L134.4 -56.6Q134 -59.4 136 -58.6Z", C.navy); F("M142.4 -56L147.6 -53.6L145.4 -47.4L141 -47.6Z", C.glass);
    /* the near tailplane, seen along its edge */
    F("M-122 -57.4C-130 -60 -140 -60.6 -152 -60.8L-182 -65Q-187 -65.4 -185 -62L-178 -56.4Q-150 -51 -122 -57.4Z", C.white); F("M-122 -57.4Q-150 -56.4 -183 -61L-178 -56.4Q-150 -51 -122 -57.4Z", C.hubS);
    if (!stub) O(-20, -67, 3.4, C.verS);
  }
  /* the freighter's open door: a black-blue hold with warm light and a container in it; its leaf stands up over the roof */
  function cargoDoor() { R(60, -61, 50, 27, C.navy, 2); R(62, -59, 46, 23, WARMD); R(62, -59, 46, 5, C.warm); R(70, -53, 30, 17, MAT.sage[1]); R(70, -53, 30, 3, MAT.sage[0]); F("M58 -62L112 -62L108 -86L62 -86Z", C.white); F("M58 -62L112 -62L110.8 -69L59.2 -69Z", C.whiteS); L("M66 -60L64 -72M104 -60L106 -72", C.steel, 3, "butt"); }
  var WING = "M52 -33C40 -37 26 -38 12 -39L-50 -52Q-55 -53 -60 -52.6L-70 -51.4Q-72 -50.6 -69 -49L-36 -31C-28 -27.4 -14 -26 6 -26L40 -27Q58 -29 52 -33Z";
  function wing(i) {
    var q = LIVERY[i], NAC = "M-14 -28L8 -34.4Q30 -36.4 43 -34Q48 -33 48 -21.6Q48 -10.4 43 -9.6C26 -7.2 4 -9.8 -14 -16.6Z", LIP = "M36 -34.8Q40 -34.6 43 -34Q48 -33 48 -21.6Q48 -10.4 43 -9.6Q40 -9.1 36 -8.7Q41 -21.6 36 -34.8Z";
    F("M-14 -25L-26 -22.6Q-28 -22 -26 -21.4L-14 -18Z", C.navyS); F(NAC, q[1]); E.clip(NAC, function () { R(-20, -21, 70, 16, q[0]); R(-20, -40, 6, 40, q[2]); }); F(LIP, C.white); E.clip(LIP, function () { R(30, -21, 20, 14, C.hubS); });
    F("M34 -34L20 -39L-8 -36L-4 -29L28 -30Z", C.hubS);                                                                                                                                                                                                             /* what the engine hangs on */
    F(WING, C.white); E.clip(WING, function () { F("M60 -32.6C40 -34.6 26 -35 10 -36L-80 -51.6L-80 -20L60 -20Z", mix(C.hubS, C.steelL, .4)); F("M60 -29.6L6 -29.4L-30 -33L-80 -52L-80 -20L60 -20Z", mix(C.steelL, C.steel, .4)); });
    F("M-50 -52L-66 -73Q-68 -75.4 -71 -75.4L-74 -75.4Q-77 -75.4 -76 -72.4L-70 -50.6Q-58 -49.6 -50 -52Z", q[0]); F("M-50 -52L-66 -73Q-68 -75.4 -71 -75.4L-72 -75.4L-60 -51Q-55 -51 -50 -52Z", q[1]);
  }
  /* the undercarriage: g 1 = down, 0 = away. It goes up behind the body: the main legs fold inward (so they only grow shorter), the nose leg swings forward */
  function gear(g, hang, spin) {
    function legs(x, r, lean) { L([[lean, -8], [0, 14]], C.hubS, 5, "butt"); L([[lean - 8, -2], [0, 12]], C.concD, 3, "butt"); O(0, 25 - r, r, C.tyre); O(0, 25 - r, r * .5, C.hub); if (spin !== undefined) for (var i = 0; i < 2; i++) { var a = spin / r + Math.PI * i; O(Math.cos(a) * r * .3, 25 - r + Math.sin(a) * r * .3, r * .14, C.concD); } R(-3 + lean, -4, 9, 14, C.white, 1); R(3 + lean, -4, 3, 14, C.whiteS, 1); }
    if (g <= .02) return; var c = E.ctx;
    c.save(); c.translate(0, -25 + 4 * hang); c.scale(1, g); legs(0, 9, 3); c.restore();
    E.at(122, -25 + 3 * hang * g - 12 * (1 - g), 1, -1.5 * (1 - g), function () { c.scale(.82, 1); legs(0, 7, -2); });
  }
  /* the doors of the undercarriage: open while it moves */
  function doors(g) { var d = Math.sin(Math.PI * E.clamp(g, 0, 1)); if (d < .03) return; R(-14, -26, 12, 2 + 9 * d, C.white, 1); R(6, -26, 12, 2 + 9 * d, C.whiteS, 1); R(112, -25.6, 8, 2 + 7 * d, C.whiteS, 1); R(125, -25.6, 8, 2 + 7 * d, C.white, 1); }
  /* the flaps slide back and down out of the wing's rear edge */
  function flaps(f) { if (f < .02) return; E.at(-26 - 8 * f, -31 + 2 * f, 1, -.12 - .5 * f, function () { F("M10 -5L-12 -4Q-24 -2 -28 1Q-20 4 -8 4L10 3Z", PALE); F("M10 1L-16 1L-28 1Q-20 4 -8 4L10 3Z", C.hubS); }); E.at(-46 - 6 * f, -40 + 2 * f, 1, .16 - .42 * f, function () { F("M10 -4L-10 -3Q-18 -1 -20 1Q-14 3 -6 3L10 2Z", mix(PALE, C.hubS, .5)); }); }
  var HBOX = [-190, -130, 364, 110], WBOX = [-80, -78, 136, 74];
  /* K.port.planeSide(x, y, k, o). (x, y) = the ground under the main wheels (in the air: where the wheels are); k 1 = 170 long, 64 high.
     o.i 0 navy tail (the one that flies), 1 sage tail, 2 the freighter, 3 a pale one that only stands parked; o.pitch = nose up in radians, about the main wheels; o.gear 1..0; o.flap 0..1; o.air 0..1 = the legs hang free;
     o.h = its height over the ground (its shadow stays there and grows smaller, gone at 150); o.spin = the way rolled (wheels); o.t = seconds: with it the strobes and the red lamp blink; o.lamp: true = the landing lights are on as well; o.cargo = the freighter's door is open. Two image draws */
  P.planeSide = function (x, y, k, o) {
    k = (k || 1) / 2; o = o || {}; var i = o.i || 0, g = o.gear === undefined ? 1 : o.gear, t = o.t, H = kept("hull" + i, HBOX, k, function () { hull(i); airy(i, HBOX); }), W = kept("wing" + i, WBOX, k, function () { wing(i); airy(i, WBOX); });
    var z = E.clamp(1 - (o.h || 0) / 150, 0, 1); if (z > .04 && (g > .98 || o.h)) R(x - 158 * k * z, y + (o.h || 0) - 2 * k + 4 * k * (1 - z), 312 * k * z, 8 * k * z, E.rgba(C.navy, .22), 4 * k * z);
    E.at(x, y, k, -(o.pitch || 0), function () {
      gear(g, o.air || 0, o.spin && o.spin / k); stamp(H); if (o.cargo) cargoDoor(); doors(g); flaps(o.flap || 0); stamp(W);
      if (t !== undefined) {
        var s = E.mod(t * 32 / LOOP, 1), q = s < .07 || s > .15 && s < .22 ? 1 : 0, b = Math.pow(Math.max(0, wave(t, 25)), 6);
        if (q) { O(-73, -75, 9, E.rgba(C.white, .5)); O(-73, -75, 4.6, "#ffffff"); O(-172, -58, 7, E.rgba(C.white, .5)); O(-172, -58, 4, "#ffffff"); }
        O(-20, -67, 3.4 + 1.6 * b, mix(C.verS, C.verL, b)); if (b > .05) O(-20, -67, 12 * b, E.rgba(C.verL, .3 * b));
        if (o.lamp) { O(54, -30, 11, E.rgba("#fff2c4", .34)); O(54, -30, 5, "#fff6da"); if (g > .5) { O(126, -14, 9, E.rgba("#fff2c4", .34)); O(126, -14, 4, "#fff6da"); } }
      }
    });
  };
  BOX.planeSide = [-94, -66, 184, 70];
  /* A WHOLE DEPARTURE. K.port.takeoff(q) gives back a pure function f(s), s = seconds since the brakes went off (below 0 it stands); f(s) = what planeSide takes as x, y and o, and v = its speed.
     q: lift, y = where the main wheels leave the runway; a = the push, units a second each second, the same from the runway to the sky (it builds up over 1.2 s), so it never stops gaining until vmax;
     vr = the speed at which it lifts off; path = [[from, to, slope], ..]: at so far beyond lift the climb grows by that slope. f.run = the way on the runway, f.lift = the second the wheels leave.
     sky = the push once the wheels have left it, if it is another one: a short runway asks for a hard push, the climb keeps its own quiet pace.
     On the ground the nose comes up 11 degrees about the main wheels (the tail cone would touch at 16) and stays there until the wheels are well clear; only then does it turn on into the climb.
     nose = [how long before lifting off it begins to turn, from and to how far beyond lift the nose comes back onto the path], turn = from and to how far beyond lift it turns from those 11 degrees into the climb */
  P.takeoff = function (q) {
    var a = q.a, e = 1.2, vm = q.vmax || 390, lift = q.vr / a + e / 2, top = vm / a + e / 2, nose = q.nose || [1.35, 100, 420], turn = q.turn || [110, 400], tab = [0], RUN, i, X = 0;
    function run(s) { if (s <= 0) return [0, 0]; if (q.sky && s > lift) { var u = s - lift, m = Math.min(u, (vm - q.vr) / q.sky); return [RUN + q.vr * m + q.sky * m * m / 2 + vm * (u - m), q.vr + q.sky * m]; } if (s < e) return [a * s * s * s / (6 * e), a * s * s / (2 * e)]; var z = Math.min(s, top) - e; return [a * (e * e / 6 + z * e / 2 + z * z / 2) + vm * Math.max(0, s - top), a * (z + e / 2)]; }
    function way(d) { var h = 0, sl = 0; q.path.forEach(function (p) { var w = p[1] - p[0], z = E.clamp((d - p[0]) / w, 0, 1); h += p[2] * (w * (z * z * z - z * z * z * z / 2) + Math.max(0, d - p[1])); sl += p[2] * z * z * (3 - 2 * z); }); return [h, sl]; }
    RUN = run(lift)[0]; for (i = 1; i < 900; i++) tab.push(X += 5 / Math.sqrt(1 + Math.pow(way(X + 2)[1], 2)));      /* its speed is along the path, so on the climb it goes across the picture more slowly */
    function f(s) {
      var r = run(s), D = Math.max(0, r[0] - RUN), n = Math.min(898, Math.floor(D / 5)), d = E.lerp(tab[n], tab[n + 1], D / 5 - n), w = way(d), up = .19 * E.smooth(s, lift - nose[0], lift + .1);
      return { x: q.lift - RUN + Math.min(r[0], RUN) + d, y: q.y - w[0], h: w[0], v: r[1], spin: r[0], pitch: E.lerp(up, Math.atan(w[1]) + .19 * (1 - E.smooth(d, nose[1], nose[2])), E.smooth(d, turn[0], turn[1])),
        gear: 1 - E.smooth(s, lift + 1, lift + 3), flap: .6 * (1 - E.smooth(s, lift + 2.4, lift + 5)), air: E.smooth(s, lift - .1, lift + .7) };
    }
    f.run = RUN; f.lift = lift; return f;
  };
  /* a small jet far off, 46 long at k 1; a = its direction of travel (negative = climbing) */
  function far() { var b = "#4a659f", s = "#34508c"; F("M-19 -2L-25 -12L-21 -12L-12 -2Z", "#34508c"); F("M2 -2L-7 -12L-4 -12L9 -2Z", s); F("M-23 -2C-20 -3 -14 -3 -8 -3L13 -3C20 -3 23 -1 23 .4C23 2 18 3 12 3L-8 3C-15 3 -20 0 -23 -2Z", b); F("M-14 1L22 1C21 2.4 17 3 12 3L-8 3C-10 3 -12 2.2 -14 1Z", s); F("M6 1L-9 11L-5 11L12 2Z", b); }
  P.jetFar = function (x, y, k, a) { k = k || 1; E.put(kept("far", [-27, -14, 52, 27], k, far), x, y, k, a || 0); };

  /* ============================================================== the monorail ============================================================== */
  /* the beam: y = its top; 11 deep, posts 132 apart on the world's grid down to y + h (default 58); clear = the middle of a ferris wheel (r 100): no post between its legs */
  P.beam = function (x0, x1, y, h, clear) {
    var x, b = y + (h || 58), n; for (x = Math.ceil((x0 - 14) / 132) * 132; x < x1 + 14; x += 132) { n = x; if (n < x0 + 14 || n > x1 - 14 || clear && Math.abs(n - clear) < 70) continue;
      R(n - 5, y + 12, 10, b - y - 12, CONC); R(n + 1.4, y + 12, 3.6, b - y - 12, C.concS); F("M" + (n - 13) + " " + (y + 10) + "h26l-6 9h-14Z", CONC); F("M" + (n + 2) + " " + (y + 10) + "h11l-6 9h-5Z", C.concS); R(n - 9, b - 4, 18, 4, C.concD); }
    R(x0, y, x1 - x0, 11, CONCS); R(x0, y, x1 - x0, 3.4, CONC); R(x0, y + 8, x1 - x0, 3, C.concD);
  };
  /* six cars, 300 long, sitting astride the beam: 21 above its top, 9 down its side */
  var ML = 48, MG = 2.4;
  function monoTrain() {
    var i, x, n, w, d, body = C.white, G = mix(C.navy, C.glassS, .35);
    for (i = 0; i < 6; i++) {
      x = i * (ML + MG); if (i < 5) R(x + ML - 1, -16, MG + 2, 22, C.navyS);
      d = i === 0 ? "M" + (x + 14) + " -21L" + (x + ML) + " -21L" + (x + ML) + " 9L" + (x + 3) + " 9Q" + x + " 9 " + x + " 5L" + x + " -4Q" + (x + 1) + " -18 " + (x + 14) + " -21Z" : i === 5 ? "M" + (x + ML - 14) + " -21L" + x + " -21L" + x + " 9L" + (x + ML - 3) + " 9Q" + (x + ML) + " 9 " + (x + ML) + " 5L" + (x + ML) + " -4Q" + (x + ML - 1) + " -18 " + (x + ML - 14) + " -21Z" : box(x, -21, ML, 30);
      F(d, body); E.clip(d, function () {
        R(x, -16.4, ML, 9.6, G); if (i === 0) F("M" + x + " -16.4h12l-4 12h-10Z", G); if (i === 5) F("M" + (x + ML - 10) + " -16.4h12v12h-8Z", G);
        for (n = 0; n < 3; n++) { w = x + 9 + n * 12.4; if (hash(i * 3 + n, 9) > .52) R(w - .6, -14.8, 8, 6.4, C.warm, 1); else F("M" + (w + 2) + " -16.4h5l-3 9.6h-5Z", C.glass); }
        R(x, -6.8, ML, 3.2, C.steelL); R(x, 3.4, ML, 8, PALE); R(x, 6, ML, 5, PALES);
      });
      if (i > 0 && i < 5) { R(x + 15.4, -17.4, 7, 17, mix(C.white, C.whiteS, .5), 1); R(x + 17, -15, 3.8, 7, G, 1); }
    }
    R(24, -23.4, 14, 3, PALES, 1); for (i = 1; i < 5; i++) R(i * (ML + MG) + 9, -23.4, 30, 3, PALES, 1); R(5 * (ML + MG) + 10, -23.4, 14, 3, PALES, 1);
  }
  P.MONO = 6 * ML + 5 * MG;
  /* K.port.monorail(x, y, dist): x = its left end, y = the beam's top. dist = the way it has gone to the right (negative: it goes to the left): where the lamps are. Draw it after the beam. One image draw */
  P.monorail = function (x, y, dist) {
    var r = !(dist < 0), a = r ? x + P.MONO - 1.6 : x + 1.6, b = r ? x + 1.6 : x + P.MONO - 1.6; E.put(kept("mono", [-3, -26, P.MONO + 6, 37], 1, monoTrain), x, y, 1);
    O(a, y - 1, 7, E.rgba("#fff2c4", .32)); O(a, y - 1, 2.8, "#fff6da"); O(b, y - 1, 2.2, C.verS);
  };

  /* ============================================================== the ferris wheel ============================================================== */
  /* the still part: the legs and the house where people get in. (cx, y) = the ground under the hub, which is r + 22 up */
  function hubUp(r) { return r + 22; }
  function wheelFoot(r) {
    var h = hubUp(r), w = r * .5, m = th(r * .055 + 1);
    foot(-w - 12, 2 * w + 24, 8); R(-w - 10, -5, 2 * w + 20, 5, C.concS); R(-w - 10, -5, 2 * w + 20, 2.4, CONC);
    L([[0, -h], [w, -4]], C.whiteS, m, "butt"); L([[0, -h], [-w, -4]], C.white, m, "butt");
    R(-26, -19, 52, 14, C.white, 1.5); R(-29, -21, 58, 4, C.steel, 1); R(14, -17, 12, 12, C.whiteS); R(-21, -14, 9, 9, C.warm); R(-9, -14, 9, 6, C.glassS); R(3, -14, 9, 9, C.warm);
  }
  P.ferrisWheelStill = function (cx, y, r) { E.at(cx, y, 1, 0, function () { wheelFoot(r || 100); }); };
  /* the wheel's steel: two rings, ten pairs of ties, ten spokes; all in one tone, so that the light does not turn with it */
  function wheelRim(r) {
    var RIM = mix(C.white, C.whiteS, .12), TIE = mix(C.white, C.whiteS, .42);      /* white steel: it stands before the lilac haze of the city */
    var i, a, q = r * .9, p = [], g = E.ctx, m = th(3); function ring(R0, w, col) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(0, 0, R0, 0, TAU); g.stroke(); }
    for (i = 0; i < 20; i++) { a = TAU * i / 20; if (i % 2 === 0) L([[Math.cos(a) * 6, Math.sin(a) * 6], [Math.cos(a) * q, Math.sin(a) * q]], TIE, m * .8, "butt"); L([[Math.cos(a) * q, Math.sin(a) * q], [Math.cos(a + TAU / 40) * r, Math.sin(a + TAU / 40) * r], [Math.cos(a + TAU / 20) * q, Math.sin(a + TAU / 20) * q]], TIE, m * .8, "butt"); }
    ring(q, m * .9, TIE); ring(r, m * 1.2, RIM); O(0, 0, r * .1, RIM); O(0, 0, r * .06, C.white);
  }
  var CABIN = [C.white, C.steel, C.warm, C.white, MAT.clay[0]];
  /* B: the bitmap is a whole number of pixels to each side of the hub, so that half a turn later it is the same picture.
     K.port.ferrisWheel(cx, y, r, t, still): t left out = still part and wheel at rest. still false = the legs are baked elsewhere. Half a turn a loop; the twenty cabins repeat after every quarter of them */
  P.ferrisWheel = function (cx, y, r, t, still) {
    r = r || 100; var g = E.ctx, a = TAU * .5 * (t || 0) / LOOP, H = y - hubUp(r), bk = V.bk || V.k, z = step(E.lay.k) * bk * (bk > 1 ? 1.12 : 1.4), B = Math.ceil((r + 4) * z) / z, s = kept("wheel" + r, [-B, -B, 2 * B, 2 * B], 1, function () { wheelRim(r); }), c, w = Math.max(4.6, r * .064), i, b, X, Y, pts = [];
    if (still !== false) P.ferrisWheelStill(cx, y, r); E.put(s, cx, H, 1, a);
    for (i = 0; i < 20; i++) { b = a + TAU * (i + .5) / 20; pts.push([cx + Math.cos(b) * r, H + Math.sin(b) * r, i % 5]); }
    /* a cabin: a rounded box hung under the ring, its glass, its dark floor. All of one colour in one fill */
    for (c = 0; c < 5; c++) { if (c === 3) continue; g.beginPath(); for (i = 0; i < 20; i++) if (pts[i][2] === c || c === 0 && pts[i][2] === 3) { X = pts[i][0]; Y = pts[i][1]; g.roundRect(X - w, Y + w * .3, 2 * w, 2 * w, w * .7); } g.fillStyle = CABIN[c]; g.fill(); }
    g.beginPath(); for (i = 0; i < 20; i++) { X = pts[i][0]; Y = pts[i][1]; g.rect(X - w * .74, Y + w * .72, w * 1.48, w * .72); } g.fillStyle = C.glassS; g.fill();
    g.beginPath(); for (i = 0; i < 20; i++) { X = pts[i][0]; Y = pts[i][1]; g.rect(X - 1.5, Y - 1, 3, w * .5 + 1); } g.fillStyle = C.steel; g.fill();
  };

  /* ============================================================== containers, crane and ship ============================================================== */
  var BOXES = [[C.steel, C.steelL, C.navy], [MAT.clay[0], mix(MAT.clay[0], C.white, .28), MAT.clay[1]], [MAT.sage[1], MAT.sage[0], mix(MAT.sage[1], C.navy, .36)], [MAT.cream[0], C.white, MAT.cream[1]], [MAT.slate[0], mix(MAT.slate[0], C.white, .3), MAT.slate[1]], [mix(C.forkS, MAT.clay[0], .3), mix(C.fork, C.white, .15), mix(C.forkS, C.navy, .3)]];
  /* one container, (x, y) = its lower left corner, w x h (44 x 17), i 0..5 its colour */
  P.box1 = function (x, y, w, h, i) { var q = BOXES[i % 6], j, n = Math.max(2, Math.round(w / 11)); R(x, y - h, w, h, q[0]); for (j = 1; j < n; j++) R(x + j * w / n - 1, y - h + 4, 2, h - 6.4, mix(q[0], q[2], .55)); R(x, y - h, w, 2.8, q[1]); R(x + w - 4, y - h, 4, h, q[2]); R(x, y - 2.4, w, 2.4, q[2]); };
  /* a stack: cols x rows (the outline steps by seed, never under min); each container 47 x 17.8 with the gap */
  P.containers = function (x, y, cols, rows, seed, w, h, min) { w = w || 44; h = h || 17; for (var c = 0; c < cols; c++) { var n = Math.max(min || 1, rows - Math.floor(hash(c, seed) * 2.4)); for (var r = 0; r < n; r++) P.box1(x + c * (w + 3), y - r * (h + .8), w, h, Math.floor(hash(c * 7 + r, seed + 1) * 6)); } };

  /* the container crane, seen along the quay: legs astride the lane, the boom out over the water. h = up to its peak (default 180); dir 1 = the boom to the right, -1 to the left.
     x = the middle between the legs. The light stays at the upper left whichever way it looks */
  var CR = { b: mix(C.navy, C.steel, .4), l: C.steelL, s: C.navy };      /* clearly darker than anything that stands behind it */
  function bar(ax, ay, bx, by, w) { L([[ax, ay], [bx, by]], CR.b, w, "butt"); var n = Math.abs(bx - ax) > Math.abs(by - ay); if (n) L([[ax, ay - w * .3], [bx, by - w * .3]], CR.l, w * .4, "butt"); else { L([[ax - w * .3, ay], [bx - w * .3, by]], CR.l, w * .4, "butt"); L([[ax + w * .32, ay], [bx + w * .32, by]], CR.s, w * .36, "butt"); } }
  function crane(h, d) {
    var b = -h * .62, i; foot(-34, 68, 7);
    /* back leg and front leg on their wheels, the braces between */
    L([[-26 * d, -14], [22 * d, b * .5]], CR.s, th(3), "butt"); L([[26 * d, b * .5], [-24 * d, b + 4]], CR.s, th(3), "butt");
    bar(-28, -8, -28, b, 8.4); bar(28, -8, 28, b, 8.4); bar(-36, -12, 36, -12, 6); bar(-28, b * .5, 28, b * .5, 6); for (i = 0; i < 4; i++) O([-34, -24, 24, 34][i], -4, 4, C.navy);
    /* the peak over the water-side leg, and the ropes that hold the boom */
    L([[28 * d, -h + 5], [-52 * d, b - 5]], C.steel, th(3)); L([[28 * d, -h + 5], [92 * d, b - 5]], C.steel, th(3)); L([[28 * d, -h + 5], [158 * d, b - 5]], C.steel, th(3));
    bar(28 * d, b, 28 * d, -h + 2, 6); L([[-10 * d, b], [27 * d, -h * .86]], CR.s, th(3.4), "butt"); R(28 * d - 6, -h, 12, 5, CR.l, 1);
    /* the boom, the machine house on its tail */
    var x0 = Math.min(-62 * d, 164 * d), w = 226; R(x0, b - 6, w, 9, CR.b); R(x0, b - 6, w, 3.4, CR.l); R(x0, b + 1, w, 2.6, C.navy);
    var m = d > 0 ? -60 : 22; R(m, b - 24, 38, 18, C.white, 1.5); R(m + 28, b - 24, 10, 18, C.whiteS, 1.5); R(m - 2, b - 26, 42, 4, C.steel, 1); R(m + 5, b - 18, 18, 6, C.glassS, 1);
  }
  function cbox(h, d) { return d > 0 ? [-66, -h - 6, 236, h + 14] : [-168, -h - 6, 236, h + 14]; }
  P.craneBox = cbox;
  P.gantryCraneStill = function (x, y, h, d) { h = h || 180; E.at(x, y, 1, 0, function () { crane(h, d < 0 ? -1 : 1); }); };
  /* what moves on it. Twice a loop the grab comes up out of the ship's hold with a container, runs in over the quay and sets it down behind the stack that stands there; it goes back empty. So the
     containers never appear: something solid must stand before both places: a stack 2 high at x + dir * PICK.land, the ship's side at x + dir * PICK.sea. K.port.harbour draws them all in order */
  P.PICK = { land: -4, sea: 118 };
  P.gantryCraneLive = function (x, y, h, t, d, sink) {
    h = h || 180; d = d < 0 ? -1 : 1; var n = E.mod(t * 2 / LOOP, 2), u = n % 1, sm = E.smooth, b = -h * .62, A = P.PICK, back = sm(u, .155, .44), go = sm(u, .64, .93), X = d * E.lerp(E.lerp(A.sea, A.land, back), A.sea, go), high = b + 24;      /* the load is right up before the trolley sets off: it passes well over the ship's bridge */
    var lo = u < .5 || u > .8 ? (sink === undefined ? 8 : sink) : 0, Y = u < .5 ? E.lerp(lo, high + 17, sm(u, .01, .185)) : 0; if (u >= .36) Y = E.lerp(high + 17, 0, sm(u, .37, .53)); if (u >= .57) Y = E.lerp(0, high + 17, sm(u, .58, .72)); if (u >= .8) Y = E.lerp(high + 17, lo, sm(u, .82, .99));
    /* the load hangs a little behind while the trolley gathers speed, and runs a little ahead when it slows */
    var e = .012, vx = function (q) { return E.lerp(E.lerp(A.sea, A.land, sm(q, .155, .44)), A.sea, sm(q, .64, .93)); }, acc = (vx(u + e) - 2 * vx(u) + vx(u - e)) / (e * e), sw = -d * E.clamp(acc * .0032, -9, 9) * E.clamp((Y - b) / h, 0, 1), top = Y - 17;
    E.at(x, y, 1, 0, function () {
      L([[X - 9, b + 6], [X - 11 + sw, top - 5]], C.concD, 2.4, "butt"); L([[X + 9, b + 6], [X + 11 + sw, top - 5]], C.concD, 2.4, "butt");
      if (u < .55) P.box1(X - 21 + sw, Y, 42, 17, n < 1 ? 1 : 3);
      R(X - 18 + sw, top - 6, 36, 5, C.fork, 1); R(X - 13, b + 1, 26, 6, C.navy, 1.5); R(X + (d > 0 ? 9 : -20), b + 6, 11, 11, C.white, 1.5); R(X + (d > 0 ? 11 : -18), b + 8, 7, 5, C.glassS, 1);
    });
    P.beacon(x + 28 * d, y - h - 3, 2.6, t, .3); P.beacon(x + 163 * d, y + b - 8, 2.4, t, .8);
  };
  P.gantryCrane = function (x, y, h, t, d) { P.gantryCraneStill(x, y, h, d); if (t !== undefined) P.gantryCraneLive(x, y, h, t, d); };

  /* the container ship, 390 long, 92 high; (x, y) = the stern at the waterline, the bow to the right */
  var SHIP = "M4 -36L62 -36L66 -30L338 -30L346 -42L392 -46C384 -30 374 -14 364 0L16 0C6 -4 2 -20 4 -36Z";
  function ship() {
    var i, x, n, Q = "M22 -36L22 -82L74 -82L74 -36Z";
    /* boxes on deck: seven bays, higher in the middle */
    [2, 3, 3, 4, 3, 3, 2].forEach(function (rows, c) { for (n = 0; n < rows; n++) P.box1(84 + c * 36.4, -30 - n * 13.6, 34, 13, Math.floor(hash(c * 5 + n, 21) * 6)); });
    /* the house aft: decks, the bridge with its wings, the funnel */
    R(6, -62, 15, 27, C.steel, 1); R(6, -56, 15, 5, C.white); R(4, -64, 19, 3.4, C.navy, 1); R(17, -62, 4, 27, C.navy);
    F(Q, C.white); for (n = 0; n < 3; n++) { for (i = 0; i < 4; i++) R(27 + i * 10.4, -72 + n * 12, 6.4, 5.4, hash(n * 4 + i, 3) > .66 ? C.warm : C.glassS, 1); R(20, -63 + n * 12, 56, 2.4, PALES); }
    R(16, -92, 66, 12, C.white, 1.5); R(20, -89.4, 58, 6, C.navy, 1); F("M30 -89.4h8l-3 6h-8Z", C.glass); F("M56 -89.4h5l-3 6h-5Z", C.glass); R(16, -94, 66, 3, C.steel, 1); R(63, -92, 11, 56, E.rgba(C.navy, .18)); R(46, -102, 3, 9, C.steel); R(38, -101, 19, 3, C.white);
    /* the foremast, the hull with its waterline band, the bow in shade */
    R(366, -66, 3.2, 24, C.steel); R(361, -62, 13, 3, C.steel); R(350, -47, 12, 5, C.concD, 1);
    F(SHIP, C.navy); E.clip(SHIP, function () { F("M0 -50L62 -50L66 -30L338 -30L346 -42L400 -48L400 -43L348 -38.6L340 -26L64 -26L60 -32L0 -32Z", C.steel); R(0, -7, 400, 8, MAT.clay[1]); R(0, -9.4, 400, 2.6, C.white); F("M400 -50L330 -50C346 -30 340 -14 326 0L400 0Z", E.rgba(C.ink, .3)); });
    R(352, -30, 4, 7, C.concS, 1); R(100, -20, 74, 3, C.steel); R(214, -20, 74, 3, C.steel);
  }
  BOX.containerShip = [0, -110, 396, 114];
  function lens(x, y, w, h, col) { if (w <= 0) return; var g = E.ctx; g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - h, x + w, y); g.quadraticCurveTo(x + w / 2, y + h, x, y); g.fill(); }
  /* moored: it breathes on the water. o.move = it is under way to the right: wake and bow wave (pass t as for K.waterBus: the way gone / 92.5). o.k = size */
  P.containerShip = function (x, y, t, o) {
    o = o || {}; var k = o.k || 1, bob = .9 * wave(t || 0, 7), deep = mix(C.sea, C.steel, .45), foam = mix(C.mark, C.white, .72), i, u, e; E.at(x, y, k, 0, function () { lens(-14, 2, 412, 9, deep); lens(60, 5, 300, 5, mix(C.sea, C.mark, .45)); if (o.move) for (i = 0; i < 4; i++) { u = E.mod(t * 24 / LOOP + i / 4, 1); e = Math.sin(Math.PI * Math.pow(u, .6)); lens(8 - 150 * u - 16 * e, 2 + (i % 2) * 4.4, 18 + 34 * e, 4 * e, foam); } });
    E.put(kept("ship", BOX.containerShip, k, ship), x, y + bob * k, k);
    E.at(x, y, k, 0, function () { if (o.move) { lens(-40, 1, 330, 4.4, foam); E.at(362, 1.6, 1 + .1 * wave(t, 20), 0, function () { F("M16 1C9 .4 4 -5.4 -3 -6.4C-12 -7 -30 -2 -60 .6C-30 4 4 4 16 1Z", foam); }); } else for (i = 0; i < 5; i++) lens(18 + i * 74 + 6 * wave(t || 0, 3 + i % 3, i * .23), 1.6, 58, 2.6, i % 2 ? foam : C.mark); });
  };

  /* A COASTAL FREIGHTER FROM STRAIGHT ABOVE, the map's little ship seen from near: 330 long at k 1, (x, y) = its middle, head = its direction of travel on the screen, t = seconds. Its bow wave opens in two
     blades; the wake is a long pale lane that runs out to nothing, with foam lying in it */
  var SHIPTOP = "M-29 150L-31 60L-31 -84C-31 -122 -17 -150 0 -166C17 -150 31 -122 31 -84L31 60L29 150Q28 160 18 161L-18 161Q-28 160 -29 150Z";
  function shipTop() {
    var c, r, i, q; F(SHIPTOP, C.navy); E.clip(SHIPTOP, function () { F("M31 -84C31 -122 17 -150 0 -166L0 -150C12 -138 22 -112 22 -82L22 162L40 162L40 -84Z", C.navyS); });
    F("M-24 -80C-24 -112 -13 -136 0 -149C13 -136 24 -112 24 -80L24 152L-24 152Z", MAT.pale[1]); F("M-24 -80C-24 -112 -13 -136 0 -149C5 -144 9 -138 12 -130C2 -122 -14 -104 -16 -76L-16 152L-24 152Z", MAT.pale[0]);
    R(-3, -132, 6, 14, C.steel, 2); O(-9, -106, 3.4, C.steel); O(9, -106, 3.4, C.steel); R(-19, -96, 38, 4, C.white, 1);      /* the winches and the breakwater */
    /* the boxes: five bays, three rows across, the lengthwise ribs of each lid */
    for (r = 0; r < 5; r++) { R(-25, -88 + r * 34, 53, 33, E.rgba(C.navy, .3)); for (c = 0; c < 3; c++) { q = BOXES[[3, 0, 4, 1, 3, 2, 4, 3, 0, 2, 4, 3, 0, 1, 3][r * 3 + c]]; i = -25.5 + c * 17.2; R(i, -89 + r * 34, 16.4, 31, q[0]); R(i, -89 + r * 34, 4, 31, q[1]); R(i + 13, -89 + r * 34, 3.4, 31, q[2]); R(i + 7, -86 + r * 34, 2.4, 25, mix(q[0], q[2], .5)); } }
    /* the house right aft: the bridge from side to side, its roof, the funnel, a boat on each side */
    F("M-24 90L36 96L36 138L-24 134Z", E.rgba(C.navy, .3)); R(-22, 88, 44, 46, C.white, 2); R(12, 88, 10, 46, C.whiteS, 1); R(-34, 84, 68, 11, C.white, 2); R(-34, 84, 68, 4, C.steel, 1); R(-12, 102, 20, 13, MAT.pale[0], 1.5); R(-2, 99, 4, 19, C.steel, 1);
    R(-9, 121, 18, 12, C.steel, 3); R(-9, 121, 18, 4, C.white, 2); R(-21, 106, 6, 20, C.fork, 3); R(15, 106, 6, 20, C.forkS, 3); R(-14, 142, 28, 4, C.steel, 1);
  }
  P.freighterTop = function (x, y, k, head, t) {
    k = k || 1; var rot = head + Math.PI / 2, f = mix(C.mark, C.white, .6), i, u, e;
    E.at(x, y, k, rot, function () {
      F("M-26 120C-27 230 -20 400 -4 600Q0 640 4 600C20 400 27 230 26 120Z", E.rgba(C.mark, .42)); F("M-17 130C-17 220 -12 330 0 470C12 330 17 220 17 130Z", E.rgba(f, .62));
      for (i = 0; i < 6; i++) { u = E.mod((t || 0) * .22 + i / 6, 1); e = Math.sin(Math.PI * Math.pow(u, .55)); E.at((i % 2 ? -1 : 1) * (22 + 26 * u), 190 + 330 * u, 1, 1.45 * (i % 2 ? 1 : 1.17), function () { lens(-24 * e, 0, 48 * e, 6 * e, f); }); }
      [-1, 1].forEach(function (s) { F("M" + 6 * s + " -166C" + 40 * s + " -140 " + 62 * s + " -40 " + 118 * s + " 120C" + 74 * s + " 40 " + 44 * s + " -10 " + 30 * s + " -40L" + 30 * s + " -92C" + 27 * s + " -126 " + 16 * s + " -148 " + 6 * s + " -166Z", E.rgba(f, .78)); F("M" + 32 * s + " -20C" + 46 * s + " 60 " + 62 * s + " 140 " + 98 * s + " 236C" + 62 * s + " 170 " + 40 * s + " 90 " + 30 * s + " 40Z", E.rgba(f, .55)); });
    });
    E.at(x + 9 * k, y + 13 * k, k, rot, function () { F(SHIPTOP, E.rgba(C.ink, .3)); });
    E.put(kept("shipTop", [-38, -170, 78, 336], k, shipTop), x, y, k, rot);
  };

  /* the working quay: crane, ship and stacks in the one right order. x = the edge of the quay, y = its top (the water is 30 lower); dir -1: the ship and the open water lie to the left. still(...) is what may be baked, live(...) goes over it */
  P.harbour = function (x, y, t, d) {
    d = d < 0 ? -1 : 1; var cx = x - 40 * d, H = 194, b = cbox(H, d), l = b[0], w = b[2];
    E.put(kept("quayBack" + d, [l, b[1], w, b[3]], 1, function () { P.gantryCraneStill(0, 0, H, d); }), cx, y, 1);
    P.gantryCraneLive(cx, y, H, t, d, 24);
    E.put(kept("quayFront", [-2, -60, 98, 64], 1, function () { P.containers(0, 3, 2, 3, 12, 44, 17, 2); }), d > 0 ? cx - 70 : cx - 24, y, 1);
    P.containerShip(d > 0 ? x + 6 : x - 398, y + 30, t);
  };

  /* a harbour tug, 74 long, going right; (x, y) = its stern on the water, t as for K.waterBus */
  function tugBoat() {
    var H = "M2 -12L44 -13C58 -14 68 -18 76 -22C75 -12 71 -5 66 0L8 0C3 -3 1 -8 2 -12Z"; F("M20 -12L20 -26L50 -26L54 -14Z", C.white); F("M42 -12L42 -26L50 -26L54 -14Z", C.whiteS); R(24, -22, 7, 5, C.glassS, 1); R(34, -22, 7, 5, C.warm, 1); F("M28 -26L30 -36L46 -36L49 -26Z", C.white); F("M32 -28L33 -34L44.6 -34L46.4 -28Z", C.navy); F("M36 -34h4l-2 6h-4Z", C.glass); R(26, -39, 24, 3.4, C.steel, 1); R(12, -28, 7, 16, C.fork, 1); R(12, -24, 7, 4, C.navy); R(36, -50, 3, 12, C.steel); R(32, -47, 11, 2.6, C.steel);
    F(H, C.steel); E.clip(H, function () { R(0, -5, 80, 6, C.navy); F("M0 -14L44 -15C58 -16 68 -20 80 -26L80 -20C66 -14 58 -11 44 -10L0 -9Z", C.white); F("M80 -30L60 -30C62 -16 60 -8 54 0L80 0Z", E.rgba(C.navy, .28)); }); for (var i = 0; i < 4; i++) O(18 + i * 11, -7, 2.8, C.ink);
  }
  P.tugBoat = function (x, y, k, t) { k = k || 1; var foam = mix(C.mark, C.white, .72), i, u, e; E.at(x, y, k, 0, function () { lens(-6, 1.4, 84, 5, mix(C.sea, C.steel, .45)); for (i = 0; i < 3; i++) { u = E.mod(t * 32 / LOOP + i / 3, 1); e = Math.sin(Math.PI * Math.pow(u, .6)); lens(2 - 80 * u - 10 * e, 1 + (i % 2) * 3.6, 10 + 20 * e, 3 * e, foam); } }); E.put(kept("tugboat", [0, -52, 78, 54], k, tugBoat), x, y + .8 * k * wave(t, 11), k); E.at(x, y, k, 0, function () { lens(-30, 1, 70, 3, foam); F("M78 .8C73 .4 70 -4 64 -4.8C58 -5 48 -1.4 34 .4C48 3 70 3 78 .8Z", foam); }); };

  /* ============================================================== the tower crane and the building it raises ============================================================== */
  /* (x, y) = the mast's foot on the left, 11 wide; h = up to the jib (default 200). The jib goes round: it is seen long and short. Still part: the mast */
  function lattice(x0, y0, x1, y1, w, n) { var i, a, b, p = [], ux = x1 - x0, uy = y1 - y0, l = Math.hypot(ux, uy), nx = -uy / l * w, ny = ux / l * w; for (i = 0; i <= n; i++) { a = i / n; p.push([x0 + ux * a + (i % 2 ? nx : 0), y0 + uy * a + (i % 2 ? ny : 0)]); } L(p, C.forkS, 2.2, "butt"); }
  P.towerCraneStill = function (x, y, h) { h = h || 200; E.at(x, y, 1, 0, function () { R(-5, -6, 22, 6, C.concD); R(-5, -6, 22, 2.4, C.conc); lattice(1.6, -4, 1.6, -h, 8, Math.round(h / 9)); R(0, -h, 3.4, h - 4, mix(C.fork, C.white, .2)); R(8.4, -h, 3, h - 4, C.forkS); }); };
  function jib() {
    /* the jib along +x, 140 long; the counter-jib 46 the other way: both in one drawing so that they go round together */
    lattice(4, -2, 138, -2, -9, 26); R(-46, -3, 186, 3.4, C.fork); R(0, -12, 118, 2.6, mix(C.fork, C.white, .2)); L([[118, -11], [140, -2]], C.fork, 2.6, "butt"); R(-46, -.4, 186, 1.6, C.forkS); R(-46, -6, 16, 15, C.concD, 1); R(-46, -6, 16, 3, C.concS, 1); L([[0, -32], [-40, -4]], C.steel, 2.4); L([[0, -32], [84, -12]], C.steel, 2.4);
  }
  P.towerCraneLive = function (x, y, h, t, load) {
    h = h || 200; var a = .32 + .62 * wave(t, 1, .1), s = Math.cos(a), g = E.ctx, tr = 78 + 34 * wave(t, 2, .3), drop = 46 + 26 * wave(t, 2, .72);
    E.at(x + 5.7, y - h, 1, 0, function () {
      F("M-4 0L-1.6 -33L1.6 -33L4 0Z", C.fork); F("M.6 0L.6 -33L1.6 -33L4 0Z", C.forkS); E.at(0, 0, 1, 0, function () { g.scale(s, 1); stamp(kept("jib", [-48, -34, 192, 46], 1, jib)); });
      R(3, -1, 11, 13, C.white, 1.5); R(5, 1, 8, 6, C.glassS, 1); R(-7, 2, 14, 4, C.forkS, 1);
      var X = tr * s; R(X - 5, 0, 10, 3.4, C.navy, 1); L([[X, 3], [X, drop]], C.concD, 2, "butt"); R(X - 3, drop - 1, 6, 5, C.fork, 1.5); if (load !== false) { L([[X, drop + 3], [X - 11 * s, drop + 11]], C.concD, 2, "butt"); L([[X, drop + 3], [X + 11 * s, drop + 11]], C.concD, 2, "butt"); R(X - 13 * s, drop + 11, 26 * s, 4, C.concS); R(X - 13 * s, drop + 14, 26 * s, 2.6, C.concD); }
    });
    P.beacon(x + 5.7, y - h - 35, 2.6, t, .55);
  };
  P.towerCrane = function (x, y, h, t) { P.towerCraneStill(x, y, h); if (t !== undefined) P.towerCraneLive(x, y, h, t); };
  /* a building going up: finished glass below, a green net, bare floors on top; w x h (120 x 170) */
  P.site = function (x, y, w, h) {
    w = w || 120; h = h || 170; E.at(x, y, 1, 0, function () {
      var f = 17, n = Math.floor(h / f), i, j, c = Math.round(w / 17), p = w / c, a = Math.round(n * .46), b = Math.round(n * .72), sx = Math.round(c * .8) * p; foot(0, w);
      for (j = 0; j < n; j++) { var Y = -j * f; if (j < b) { R(0, Y - f, w, f, j < a ? MAT.pale[0] : mix(MAT.sage[0], C.white, .1)); if (j < a) for (i = 0; i < c; i++) { R(i * p + 2, Y - f + 5, p - 4, f - 7, hash(i + j * 9, 4) > .82 ? C.warm : C.glassS); if (hash(i + j * 9, 4) < .4) F("M" + (i * p + 7) + " " + (Y - f + 5) + "h5l-4 " + (f - 7) + "h-5Z", C.glass); } else { R(0, Y - 3, w, 3, MAT.sage[1]); for (i = 1; i < c; i += 2) R(i * p - 1.4, Y - f, 2.8, f, MAT.sage[1]); } }
        else { R(4, Y - f, w - 8, f, mix(C.under, C.concD, .3)); if (hash(j, 7) > .3) { R(14 + hash(j, 2) * (w - 60), Y - f + 5, 16, 3, C.warm); } for (i = 0; i <= c; i += 2) R(Math.min(w - 5, i * p), Y - f, 5, f, C.concS); R(-2, Y - f, w + 4, 4, CONC); R(-2, Y - f + 3, w + 4, 2, C.concS); } }
      for (i = 0; i < 4; i++) R(w * .2 + i * 12, -n * f - 10, 2.6, 10, C.concD); R(-3, -a * f - 2, w + 6, 4, C.fork); R(sx, -n * f, w - sx, n * f, E.rgba(C.navy, .22)); R(-2, -13, w + 4, 13, C.white); R(-2, -13, w + 4, 3, C.steelL); R(w * .4, -11, 24, 11, C.steel); R(sx, -13, w - sx + 2, 13, E.rgba(C.navy, .2));
    });
  };

  /* ============================================================== the elevated road, lamps ============================================================== */
  /* y = the top of its parapet; the road's surface is at y + 4 (hidden), the deck 14 deep, posts 118 apart on the world's grid down to y + h (default 60) */
  P.viaduct = function (x0, x1, y, h, bare) {
    var x, b = y + (h || 60); for (x = Math.ceil(x0 / 118) * 118 + 40; x < x1 - 8; x += 118) { if (x < x0 + 12) continue; F("M" + (x - 15) + " " + (y + 13) + "h30l-9 10h-12Z", CONCS); R(x - 6, y + 14, 12, b - y - 14, CONC); R(x + 2, y + 14, 4, b - y - 14, C.concS); R(x - 9, b - 4, 18, 4, C.concD); if (!bare) P.lamp(x + 52, y + 1, 26); }
    R(x0, y, x1 - x0, 8, CONC); R(x0, y, x1 - x0, 2.8, C.white); R(x0, y + 8, x1 - x0, 6, C.concD); R(x0, y + 6, x1 - x0, 2.4, CONCS);
  };
  /* its traffic: one strip 960 long of small cars, vans and lorries (none of them ours), going round once a loop. Draw it BEFORE the viaduct: the parapet hides the wheels. dir -1 = to the left, a little further up */
  function strip960(s) {
    var x = 20, i = 0, q, w; while (x < 930) { q = hash(i, s); w = q > .72 ? 40 : 28; if (x + w > 950) break; var c = [C.white, MAT.slate[0], C.steel, MAT.sage[1], MAT.clay[0], PALES][Math.floor(hash(i, s + 5) * 6)];
      if (w > 30) { R(x, -18, 27, 15, [PALE, C.steelL, MAT.cream[0]][i % 3], 1); R(x, -18, 27, 2.6, C.white, 1); R(x + 23, -17, 4, 14, E.rgba(C.navy, .2)); F("M" + (x + 28.6) + " -2v-11.4q0 -1.6 1.6 -1.6h5l3.4 5.4v7.6z", C.cab); F("M" + (x + 31) + " -8.4v-4.4h3.6l2.6 4.4z", C.glass); R(x + 1, -4, 37, 3, C.navy); }
      else { F("M" + x + " -2v-4.6q0 -2.6 2.6 -3l3 -5q.9 -1.4 2.6 -1.4h7.4q1.6 0 2.7 1.3l3.6 4.7l4 1q2.1 .5 2.1 2.8v4.2z", c); F("M" + (x + 5.4) + " -9.4l2.3 -3.8h3.6v3.8zM" + (x + 13) + " -9.4v-3.8h2.8l3 3.8z", mix(C.navy, C.glassS, .3)); R(x, -4.4, 28, 2.4, E.rgba(C.navy, .28)); }
      x += w + 34 + hash(i, s + 9) * 118; i++; }
  }
  P.traffic = function (x0, x1, y, t, dir, seed) {
    var d = dir < 0 ? -1 : 1, W = 960, s = kept("strip" + (seed || 3), [0, -20, W, 20], 1, function () { strip960(seed || 3); }), g = E.ctx, off = E.mod(d * W * t / LOOP * 1, W), x; g.save(); g.beginPath(); g.rect(x0, y - 24, x1 - x0, 28); g.clip();
    for (x = Math.floor((x0 - off) / W) * W + off; x < x1; x += W) if (d > 0) E.put(s, x, y + 3, 1); else E.put(s, x + W, y + .6, 1, 0, true); g.restore();
  };
  /* a street lamp, its arm to the right; h high (default 40) */
  P.lamp = function (x, y, h) { h = h || 40; E.at(x, y, 1, 0, function () { L("M0 0L0 " + (-h + 6) + "Q0 " + -h + " 6 " + -h + "L12 " + -h, C.steel, th(2.8)); R(9, -h - 1.4, 10, 3.6, C.navy, 1.5); R(10.6, -h + 1.4, 7, 2.2, C.warm, 1); R(-3, -3, 6, 3, C.navy); }); };
  BOX.lamp = [-5, -44, 28, 46];

  /* ============================================================== two landmark towers ============================================================== */
  /* i 0: 74 wide, 372 high, glass that narrows upward between two white blades. i 1: 62 wide, 318 high, stone ribs in three steps with a needle. o = { air: "#hex", t: 0..1 } as in kit-city */
  P.landmark = function (x, y, i, o) {
    var air = o && o.air, at = o && o.t || 0; function a(c) { return air ? mix(c, air, at) : c; }
    E.at(x, y, 1, 0, function () {
      var j, n, h, u, w; foot(0, i ? 62 : 74);
      if (!i) {
        var D = "M4 0C4 -120 7 -240 17 -350L57 -336C66 -240 70 -120 70 0Z", g0 = a(MAT.glass[0]), g1 = a(MAT.glass[1]);
        F(D, g0); E.clip(D, function () {
          for (j = 0; j < 20; j++) for (n = 0; n < 5; n++) { h = j * 18.2; u = hash(n + j * 5, 8); if (u > .84) R(9 + n * 12, -h - 15, 9, 11, a(C.warm)); else if (u < .42) R(9 + n * 12, -h - 15, 9, 11, a(GLIT)); else R(9 + n * 12, -h - 15, 9, 11, g1); }
          for (j = 1; j < 4; j++) R(0, -j * 91 - 3, 80, 7, a(C.white));
          F("M46 0L70 0C70 -120 66 -240 57 -336L46 -340Z", E.rgba(air ? mix(C.navy, air, at) : C.navy, .3));
        });
        F("M0 0C0 -130 3 -250 14 -372L20 -368C10 -250 7 -130 7 0Z", a(C.white)); F("M74 0C74 -120 70 -240 60 -338L54 -334C64 -240 67 -120 67 0Z", a(C.whiteS)); R(-4, -15, 82, 15, a(PALE)); R(-6, -18, 86, 4.4, a(C.white)); for (j = 0; j < 5; j++) R(3 + j * 15, -11, 11, 11, a(j % 2 ? C.warm : C.glassS)); R(62, -18, 18, 18, E.rgba(C.navy, .2));
      } else {
        [[0, 62, 0, 176], [6, 50, 176, 246], [13, 36, 246, 290]].forEach(function (q, s) {
          R(q[0], -q[3], q[1], q[3] - q[2], a(MAT.cream[0])); w = q[1] / Math.round(q[1] / 10); for (n = 0; n < Math.round(q[1] / 10); n++) for (h = q[2] + 5; h < q[3] - 9; h += 11) { u = hash(n + h, 6 + s); R(q[0] + n * w + 3, -h - 8, w - 3.4, 8, a(u > .84 ? C.warm : u < .4 ? C.glass : C.glassS)); }
          for (n = 0; n <= Math.round(q[1] / 10); n++) R(Math.min(q[0] + n * w, q[0] + q[1] - 2.4) - .4, -q[3], 3, q[3] - q[2], a(mix(MAT.cream[0], C.white, .7))); R(q[0] - 2, -q[3] - 3, q[1] + 4, 5, a(C.white)); R(q[0] + q[1] * .8, -q[3] - 3, q[1] * .2 + 2, q[3] - q[2] + 3, E.rgba(C.navy, .26));
        });
        F("M20 -293L25 -304L37 -304L42 -293Z", a(MAT.cream[1])); F("M29.4 -304L30.4 -338L31.8 -338L33 -304Z", a(C.steel)); R(-3, -14, 68, 14, a(PALE)); R(-5, -17, 72, 4.4, a(C.white)); for (j = 0; j < 4; j++) R(3 + j * 15, -10, 11, 10, a(j === 1 ? C.warm : C.glassS)); R(52, -17, 15, 17, E.rgba(C.navy, .2));
      }
    });
  };
  BOX.landmark = [[-8, -376, 100, 384], [-8, -342, 90, 350]];
  /* their lamps, over the baked drawing */
  P.landmarkLive = function (x, y, i, t) { if (i) { P.beacon(x + 31, y - 339, 2.8, t, .1); P.beacon(x + 8, y - 251, 2.4, t, .6); } else { P.beacon(x + 15, y - 374, 2.8, t, .4); P.beacon(x + 59, y - 341, 2.4, t, .9); } };
})(window);
