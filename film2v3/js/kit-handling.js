/* The kit's material handling: cartons, pallets and their loads, paper reels, the hand pallet jack, three forklifts, the racking bay. No conveyor anywhere: the firm has none.
   Straight side elevation, sun upper left: lit edge left and top, shade strip on the right. (x, y) is always the foot on the left.
   K.forklift moves, so it keeps its own sprites. Everything else draws live into the current context: bake it with E.art. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K = root.K || {}, C = K.C, mix = E.mix, R = E.rect, P = E.fill, O = E.circ;

  /* ---------- tones ---------- */
  var VIOLET = C.concD, PALE = mix(C.whiteS, C.white, .5);                                   // shade turns to blue-violet; far stock pales toward the hall's wall
  function shadeOf(c, k) { return mix(c, VIOLET, k || .34); }
  function boardS(c) { return mix(c, C.boxS, .5); }                                            // cardboard turns to a deeper brown instead: with violet in it a tan side goes grey and the box looks see-through
  function litOf(c) { return mix(c, C.white, .55); }
  function toneOf(pale) { return pale ? function (c) { return mix(c, PALE, pale); } : function (c) { return c; }; }
  /* o.tint = [colour, 0..1]: the light of the place it stands in (the warm hall, its haze far back); it wins over o.pale */
  function toneFor(o, pale) { return o && o.tint ? function (c) { return mix(c, o.tint[0], o.tint[1]); } : toneOf(o && o.pale !== undefined ? o.pale : pale || 0); }
  var WOOD = mix(C.boxL, C.box, .55), WOOD_S = mix(C.boxS, VIOLET, .2), WOOD_D = mix(C.boxS, C.ink, .4);
  var KRAFT = [mix(C.boxL, C.carton[0], .45), C.white, mix(C.carton[1], C.boxL, .3)];         // paper-roll wrappers
  var SHADOW = E.rgba(C.navy, .2);
  /* the two arrows of "this side up", w wide and h high, foot at y */
  function upMark(x, y, w, h, col) {
    var a = w * .44, s = a * .42, i, X;
    for (i = 0; i < 2; i++) { X = x + i * (w - a); E.poly([[X + a / 2, y - h], [X + a, y - h * .52], [X + a / 2 + s / 2, y - h * .52], [X + a / 2 + s / 2, y], [X + a / 2 - s / 2, y], [X + a / 2 - s / 2, y - h * .52], [X, y - h * .52]], col); }
  }

  /* ---------- cartons ---------- */
  /* one plain carton; t = the tone function. kind of taping by i: 0 seam tape folded over the edge, 1 a band across, 2 a band down */
  function carton(t, x, y, w, h, i) {
    i = E.mod(i || 0, 9);
    var c = C.carton[i % 3], s = boardS(c), sw = Math.max(3, Math.min(w, 60) * .17), lit = h > 30 ? 3 : 2, kind = (i / 3 | 0) % 3, big = w >= 56 && h >= 48, tape = mix(c, C.boxS, .5), tapeS = mix(tape, C.trunk, .16), r = w > 40 ? 2 : 1, tw = Math.max(3.4, Math.min(9, w * .16)), cx = x + (w - sw) / 2 - tw / 2;
    R(x, y - h, w, h, t(s), r); R(x, y - h, w - sw, h, t(c), [r, 0, 0, r]); R(x, y - h, w - sw, lit, t(litOf(c)), [r, 0, 0, 0]); R(x + w - sw, y - h, sw, lit, t(mix(s, c, .5)), [0, r, 0, 0]);
    if (kind === 0) { R(cx, y - h, tw, h * (big ? .27 : .36), t(tape)); R(cx, y - h * .16, tw, h * .16, t(tape)); }
    else if (kind === 1) { var bh = Math.max(3.2, h * .13), by = y - h + h * .2; R(x, by, w - sw, bh, t(tape)); R(x + w - sw, by, sw, bh, t(tapeS)); }
    else R(cx, y - h, tw, h, t(tape));
    if (big) {                                                                                 // a big one, seen near: hand hole and handling mark
      if (kind !== 2) R(cx + tw / 2 - w * .1, y - h * .6, w * .2, 5, t(mix(c, C.boxS, .7)), 2.5);
      upMark(x + w * .13, y - h * .13, 11, 11, t(tapeS));
    }
  }
  /* K.carton(x, y, w, h, i)  a plain carton, foot left at (x, y), any size; i = 0..8: three board colours and three ways of taping */
  K.carton = function (x, y, w, h, i, o) { carton(toneFor(o), x, y, w, h, i); };

  /* ---------- paper rolls ---------- */
  /* a wrapped roll standing on end */
  function rollUp(t, x, y, w, h, i) {
    var c = KRAFT[i % 3], s = i % 3 === 1 ? shadeOf(c) : boardS(c), cap = Math.max(3, h * .09);
    R(x, y - h, w, h, t(s), 2); R(x, y - h, w * .8, h, t(c), [2, 0, 0, 2]); R(x + w * .1, y - h, w * .13, h, t(litOf(c)));
    var cc = t(mix(c, C.boxS, .38)), cs = t(mix(s, C.boxS, .4)), k = w * .8;
    [y - h, y - cap].forEach(function (v) { R(x, v, w, cap, cs, 1.5); R(x, v, k, cap, cc, [1.5, 0, 0, 1.5]); });
    if (w > 24) R(x + w * .34, y - h * .62, w * .3, h * .24, t(i % 3 === 1 ? C.whiteS : C.white), 1);     // blank label
  }
  /* a wrapped roll lying down, its end toward us: middle (x, y), radius r */
  function rollEnd(t, x, y, r, i) {
    var c = KRAFT[i % 3], g = E.ctx;
    O(x, y, r, t(i % 3 === 1 ? shadeOf(c) : boardS(c)));
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.clip(); O(x - r * .13, y - r * .13, r * 1.01, t(c)); g.restore();
    O(x, y, r * .78, t(mix(c, C.boxS, .3))); O(x - r * .03, y - r * .03, r * .72, t(litOf(c)));
    O(x, y, r * .3, t(mix(C.boxS, C.boxL, .3))); O(x, y, r * .18, t(WOOD_D));
  }
  function chock(t, x, y, w, h, left) { E.poly(left ? [[x, y], [x + w, y], [x, y - h]] : [[x, y], [x + w, y], [x + w, y - h]], t(WOOD_S)); }

  /* ---------- pallets ---------- */
  var PW = 60, PH = 8;                                                                          // every pallet is 60 wide and 8 high
  function pallet(t, x, y) {
    R(x + 1, y - 6.4, PW - 2, 5, t(WOOD_D));                                                     // the dark of the fork openings
    [0, 25, 50].forEach(function (d) { R(x + d, y - 6.4, 10, 5, t(WOOD)); R(x + d + 8, y - 6.4, 2, 5, t(WOOD_S)); });
    R(x, y - 1.8, PW, 1.8, t(WOOD_S)); R(x, y - PH, PW, 2.6, t(WOOD)); R(x, y - PH, PW, 1.2, t(litOf(WOOD)));
  }
  /* the loads, drawn on a pallet's top: b = its top line, x = its left end; at most 60 wide and 50 high. Neighbours stand edge to edge */
  var LOADS = [
    /* 0 four equal cartons */            function (t, x, b) { carton(t, x + 1, b, 29, 21, 0); carton(t, x + 30, b, 29, 21, 0); carton(t, x + 1, b - 21, 29, 19, 1); carton(t, x + 30, b - 21, 29, 19, 0); },
    /* 1 two rolls standing */            function (t, x, b) { rollUp(t, x + 1, b, 29, 40, 0); rollUp(t, x + 30, b, 29, 40, 0); },
    /* 2 two rows laid across each other */ function (t, x, b) { carton(t, x + 1, b, 36, 17, 3); carton(t, x + 37, b, 22, 17, 1); carton(t, x + 1, b - 17, 22, 17, 0); carton(t, x + 23, b - 17, 36, 17, 4); carton(t, x + 9, b - 34, 34, 13, 5); },
    /* 3 one big roll, its end to us */   function (t, x, b) { rollEnd(t, x + 30, b - 23, 23, 0); chock(t, x + 10.3, b, 12, 9, 1); chock(t, x + 37.7, b, 12, 9, 0); },
    /* 4 one big carton, two small on it */ function (t, x, b) { carton(t, x + 1, b, 58, 25, 1); carton(t, x + 6, b - 25, 25, 15, 0); carton(t, x + 31, b - 25, 20, 12, 2); },
    /* 5 cartons under stretch film */    function (t, x, b) {
      /* the film is pale blue-white over the board and has three tight turns; the light lies on it in two slanted flashes */
      var j, body = t(mix("#d3dfee", C.carton[0], .3)), sh = t(mix("#93a6cb", C.carton[1], .28)), lit = t(mix(C.white, "#dfeaf5", .3)), line = t(mix("#9fb0cc", C.carton[1], .5));
      var d = "M" + (x + 1) + " " + (b + 3) + "V" + (b - 44) + "Q" + (x + 1) + " " + (b - 47) + " " + (x + 4) + " " + (b - 47) + "H" + (x + 56) + "Q" + (x + 59) + " " + (b - 47) + " " + (x + 59) + " " + (b - 44) + "V" + (b + 3) + "Z";
      P(d, body); E.clip(d, function () { for (j = 1; j < 3; j++) R(x, b - j * 15.6, 60, 2.2, line); R(x + 29, b - 47, 2.2, 47, line); R(x + 49, b - 47, 11, 50, sh); P("M" + (x + 14) + " " + (b - 47) + "h10l-16 50h-10Z", lit, .85); P("M" + (x + 32) + " " + (b - 47) + "h5l-16 50h-5Z", lit, .7); R(x, b - 47, 60, 3, lit); });
    },
    /* 6 packs of sheet paper, strapped under a board */          function (t, x, b) { var j, c, sw = 10; for (j = 0; j < 5; j++) { c = j % 2 ? C.white : mix(C.whiteS, C.white, .45); R(x + 1, b - 8 * (j + 1), 58, 8, t(c)); R(x + 59 - sw, b - 8 * (j + 1), sw, 8, t(shadeOf(c))); }
      R(x, b - 43, PW, 3, t(WOOD)); R(x + PW - sw, b - 43, sw, 3, t(WOOD_S)); [13, 36].forEach(function (d) { R(x + d, b - 43, 3.6, 43, t(mix(C.steelL, C.whiteS, .3))); }); },
    /* 7 three tall cartons, one on top */ function (t, x, b) { carton(t, x + 1, b, 19.4, 27, 2); carton(t, x + 20.3, b, 19.4, 27, 2); carton(t, x + 39.6, b, 19.4, 27, 2); carton(t, x + 13, b - 27, 32, 13, 3); },
    /* 8 three rolls in a pyramid */      function (t, x, b) { rollEnd(t, x + 16, b - 14, 14, 2); rollEnd(t, x + 44, b - 14, 14, 2); rollEnd(t, x + 30, b - 37, 13, 2); chock(t, x + 3.8, b, 7, 6, 1); chock(t, x + 49.2, b, 7, 6, 0); },
    /* 9 a low half-used load */          function (t, x, b) { carton(t, x + 1, b, 33, 24, 1); carton(t, x + 34, b, 21, 16, 0); },
    /* 10 one white roll standing */      function (t, x, b) { rollUp(t, x + 9, b, 42, 46, 1); }
  ];
  function loaded(t, x, y, i) { pallet(t, x, y); if (i >= 0) LOADS[i % LOADS.length](t, x, y - PH); }
  K.PALLETS = LOADS.length;
  /* K.pallet(x, y, i, {pale, foot})  a pallet 60 wide, 8 high, with load i (0..10; -1 = empty) up to 50 high. pale 0..1 = how far it fades toward
     the hall's wall (racking uses .42). foot: false = no contact shadow (on a truck's floor, on forks, on a beam) */
  K.pallet = function (x, y, i, o) { o = o || {}; if (o.foot !== false) R(x + 2, y - 1, PW + 5, 5, SHADOW, 2); loaded(toneFor(o), x, y, i === undefined ? 0 : i); };

  /* ---------- paper reels ---------- */
  /* K.reel(x, y, w, h, i, {pale})  one wrapped paper reel standing on its end, foot left at (x, y), h to the middle of its top; i 0..2 = kraft, white, light kraft.
     What says "paper reel": the round top with the white wound paper and the hole of the core, the folded edge of the wrapper at both ends, one label */
  function reel(t, x, y, w, h, i) {
    i = E.mod(i, 3); var c = [mix(C.boxL, C.carton[0], .35), "#f7f3ea", mix(C.boxL, C.warm, .35)][i], s = mix(c, i === 1 ? C.concD : C.boxS, i === 1 ? .36 : .5), d = i === 1 ? mix(C.steelL, C.whiteS, .3) : mix(c, C.boxS, .42), e = Math.min(6.5, w * .12), cx = x + w / 2, top = y - h, b = e * .55, cap = Math.max(3, h * .075);
    function turn(v, q) { return "M" + x + " " + v + "Q" + cx + " " + (v + 2 * b) + " " + (x + w) + " " + v + "V" + (v + q) + "Q" + cx + " " + (v + q + 2 * b) + " " + x + " " + (v + q) + "Z"; }
    E.clip("M" + x + " " + top + "H" + (x + w) + "V" + (y - b) + "Q" + cx + " " + (y + b) + " " + x + " " + (y - b) + "Z", function () {
      R(x, top, w, h, t(c)); R(x + w * .64, top, w * .36, h, t(mix(c, s, .45))); R(x + w * .82, top, w * .18, h, t(s)); R(x + w * .1, top, w * .14, h, t(litOf(c)));
      [top + e * .5, y - b - cap - 1].forEach(function (v) { var q = turn(v, cap); P(q, t(d)); E.clip(q, function () { R(x + w * .82, v, w * .18, cap + 2 * b, t(mix(d, i === 1 ? C.concD : C.boxS, .4))); }); });
    });
    O(cx, top, w / 2, t(d), e); O(cx, top, w * .455, t("#fffdf6"), e * .84); O(cx, top, w * .3, t("#d8ccba"), e * .56); O(cx, top, w * .27, t("#fffaf0"), e * .48); O(cx, top, w * .135, t(mix(C.boxS, C.boxL, .2)), e * .32); O(cx, top + e * .05, w * .085, t(WOOD_D), e * .19);
    if (w > 30) { R(x + w * .32, y - h * .62, w * .28, h * .24, t(i === 1 ? "#dfe7f2" : C.white), 1); R(x + w * .36, y - h * .56, w * .16, h * .05, t(C.steelL)); }
  }
  K.reel = function (x, y, w, h, i, o) { reel(toneFor(o), x, y, w, h, i || 0); };
  /* K.reelEnd(x, y, r, i, {tint, chock})  a wrapped reel lying down, its end toward us: the wound paper with its core. (x, y) = the point it lies on; chock: 1 = a wedge at the left, 2 = at the right, 3 = both */
  K.reelEnd = function (x, y, r, i, o) {
    var t = toneFor(o), c = [mix(C.boxL, C.carton[0], .35), "#f4efe4", mix(C.boxL, C.warm, .35)][E.mod(i, 3)], s = mix(c, C.boxS, .5), g = E.ctx, Y = y - r, k = o && o.chock || 0;
    if (k & 1) E.poly([[x - r * 1.02, y], [x - r * .42, y], [x - r * .86, y - r * .4]], t(WOOD_S)); if (k & 2) E.poly([[x + r * 1.02, y], [x + r * .42, y], [x + r * .86, y - r * .4]], t(WOOD_S));
    O(x, Y, r, t(s)); g.save(); g.beginPath(); g.arc(x, Y, r, 0, 6.2832); g.clip(); O(x - r * .1, Y - r * .1, r, t(c)); g.restore();
    /* the paper itself: white, wound; two turns show, the lower right of each in shade */
    O(x, Y, r * .82, t("#d9cdbd")); O(x - r * .03, Y - r * .03, r * .78, t("#fbf5e8")); O(x, Y, r * .58, t("#dccfbd")); O(x - r * .02, Y - r * .02, r * .53, t("#f6eedd")); O(x, Y, r * .27, t(mix(C.boxS, C.boxL, .25))); O(x + r * .02, Y + r * .02, r * .17, t(WOOD_D));
  };
  /* K.jack(x, y)  a hand pallet jack, parked: 66 long, its handle standing up at the left */
  K.jack = function (x, y) {
    R(x + 2, y - 1, 68, 4, SHADOW, 2); E.line([[x + 7, y - 14], [x + 2, y - 44]], C.steelL, 3.4); E.line([[x - 3, y - 45], [x + 7, y - 46]], C.tyre, 4);
    P("M" + (x + 3) + " " + (y - 6) + "V" + (y - 15) + "Q" + (x + 3) + " " + (y - 18) + " " + (x + 6) + " " + (y - 18) + "H" + (x + 15) + "V" + (y - 11) + "H" + (x + 66) + "L" + (x + 69) + " " + (y - 7) + "H" + (x + 16) + "V" + (y - 6) + "Z", C.steel);
    R(x + 15, y - 11, 48, 1.8, C.steelL); O(x + 8, y - 4.6, 4.6, C.tyre); O(x + 8, y - 4.6, 1.8, C.hubS); O(x + 60, y - 3.2, 3.2, C.tyre);
  };

  /* ---------- the forklifts ---------- */
  /* Three machines of one make, all facing right, wheels on y:
       counter  a counterbalance truck with a gas tank: body x 0..72, mast to 82, forks from 84 to 134, 98 high
       clamp    the same class with batteries and a roll clamp: two curved arms hold a standing reel (load 'reel0' .. 'reel2'), 54 wide, 62 high
       reach    a narrow reach truck for the racks: body x 0..50, its legs to 112, forks from 62 to 112, 104 high
     Yellow over dark blue; the cab is tinted glass, so nobody needs to sit in it. Light from the upper left. */
  var F = { body: C.fork, shade: C.forkS, lit: mix(C.fork, C.white, .5), deep: mix(C.forkS, C.boxS, .5), dark: mix(C.tyre, C.navy, .35), darkL: mix(C.under, C.steel, .3), glass: mix(C.glassS, C.ink, .55), glassL: mix(C.glassS, C.glass, .25), rail: mix(C.under, C.concD, .3), railL: mix(C.concD, C.white, .25) };
  var AX = { counter: [[17, 10.5], [59, 14]], clamp: [[17, 10.5], [59, 14]], reach: [[14, 9.5], [104, 6.5]] };
  var HEEL = { counter: 84, clamp: 84, reach: 62 }, RISE = { counter: [73.6, 86, 34], clamp: [73.6, 86, 34], reach: [52.6, 98, 30] };       // heel of the forks; inner mast: x, height, the fork height from which it rises
  function tyreAt(x, r) { O(x, -r, r, C.tyre); E.line("M" + (x - r * .8) + " " + (-r) + "A" + r * .8 + " " + r * .8 + " 0 0 1 " + (x + r * .28) + " " + (-r - r * .75), mix(C.tyre, C.steel, .45), r * .12); O(x, -r, r * .6, C.hubS); O(x, -r, r * .5, C.hub); }
  /* the clamp and its mast are bright steel with a yellow edge: dark blue before a navy cab they were a gun */
  var G = { body: "#98a5c2", lit: "#dbe1ee", shade: "#6b789c" };
  /* the gas tank of the counter machines: a low capsule of grey steel with two straps, 22 along the machine and 30 across, so that no round end ever stands in the rear window and looks like an eye */
  var TANK = { body: mix(G.body, G.shade, .45), lit: mix(G.body, G.lit, .25), shade: mix(G.shade, C.navy, .15) };
  function mastArt(x, h, steel) { var a = steel ? G.body : F.rail, b = steel ? G.shade : F.dark; R(x, -h, 8, h - 5, a, 1.5); R(x, -h, 2.6, h - 5, steel ? C.fork : F.railL, 1); R(x + 5.6, -h, 2.4, h - 5, b); R(x - 1.5, -h + 6, 11, 4, b, 1); R(x - 1.5, -44, 11, 4, b, 1); }
  function counterArt(clamp) {
    /* under everything: chassis, the housings of the wheels, the step */
    P("M6 -38H72V-13Q72 -9 68 -9H6Z", F.dark); tyreAt(17, 10.5); tyreAt(59, 14); R(29, -15, 15, 4.4, F.rail, 1); R(29, -15, 15, 1.6, F.railL, .8);
    E.line([[64, -34], [74, -47]], C.hubS, 3.4); mastArt(74, 92, clamp);
    /* the cab: raked front pillar, tinted glass, the roof with its visor */
    cabArt();
    P("M20.4 -92.4Q20.4 -97.6 25.6 -97.6H57Q60.4 -97.6 61.6 -94.6L63.4 -90.2H20.4Z", F.body); P("M22 -95.6Q23.4 -97.6 25.6 -97.6H57Q59 -97.6 60.2 -96.2L60.4 -95.4H22Z", F.lit); P("M20.4 -91.8H62.8L63.4 -90.2H20.4Z", F.deep); R(52, -95.4, 9, 3.6, F.shade);
    R(60.6, -84, 6.4, 6, F.dark, 1.5); R(64.2, -83, 3.4, 4, C.warm, 1);                                   // working lamp on the front pillar
    /* the gas tank on its saddle behind the cab, or the smooth battery cover */
    if (!clamp) { R(5, -56, 18, 10, F.dark, 1); R(2, -63.6, 22, 10, TANK.body, 4.6); R(4.6, -63, 16.8, 2.6, TANK.lit, 1.3); R(6.9, -64.2, 3, 11, F.dark); R(16.1, -64.2, 3, 11, F.dark); }
    bodyArt(clamp); R(29, -101.6, 7, 4.4, F.dark, 1);                                                    // foot of the beacon
  }
  var CABIN = "M22 -50L27.4 -92H57.4L68.6 -41L68.6 -36H22Z", BODY = "M0 -36Q0 -54 16 -54H27Q30.6 -54 32.4 -50.6L36.4 -43.4H69Q72 -43.4 72 -40.4V-25A17 17 0 0 0 43 -19H28.4A12.4 12.4 0 0 0 5 -14L3 -12Q0 -13 0 -17Z";
  function cabArt() {
    var GLASS = "M27 -52L31 -88.4H41.6V-46H30Z M45.2 -88.4H54.8L64.4 -44H45.2Z"; P(CABIN, F.dark); P(GLASS, F.glass);
    E.clip(GLASS, function () { P("M40 -92H49L30 -40H21Z M58 -92H62L46 -40H41Z", F.glassL); R(26, -89, 40, 5, mix(F.glass, C.ink, .4)); });
  }
  /* the body: counterweight with its heavy round back, engine cover, the side with the arch over the drive wheel */
  function bodyArt(clamp) {
    P(BODY, F.body);
    P("M0 -36Q0 -54 16 -54H27Q30.6 -54 32.4 -50.6L32.8 -50H16Q4 -50 4 -36V-24H0Z", F.lit); P("M36.4 -43.4H69Q71.4 -43.4 71.9 -41.2H37.6Z", F.lit);
    P("M58.6 -41.2H72V-25A17 17 0 0 0 58.6 -31.4Z", F.shade); P("M0 -20V-17Q0 -13 3 -12L5 -14A12.4 12.4 0 0 1 28.4 -19H43A17 17 0 0 1 46 -25H29A15 15 0 0 0 3 -20Z", F.shade);
    if (clamp) { P("M8 -47H27L32 -38H8Z", F.dark); R(10.6, -44.6, 14, 2.6, F.railL, 1.3); R(8, -33, 24, 5.6, C.white, 1); } else { [-44, -39.4, -34.8].forEach(function (y) { R(9.4, y, 14, 2.4, F.deep, 1.2); }); }
    R(35.4, -39.4, 2, 15, F.shade); R(39.4, -36.4, 6, 2.6, F.deep, 1.3); R(0, -33, 3.4, 6.6, C.verS, [0, 1.4, 1.4, 0]);
  }
  function reachArt() {
    /* the two legs on the floor with their small wheels, the mast between them */
    P("M44 -17H60L66 -12H108Q112 -12 112 -8V-5H44Z", F.dark); R(66, -12, 42, 2.4, F.rail, 1); tyreAt(14, 9.5); tyreAt(104, 6.5); mastArt(53, 104);
    /* the standing cab */
    P("M16 -52L19 -98H44L49 -52Z", F.dark); P("M21 -56L23.4 -94H40.6L44.4 -56Z", F.glass); E.clip("M21 -56L23.4 -94H40.6L44.4 -56Z", function () { P("M34 -96H42L24 -54H16Z", F.glassL); });
    P("M13 -98Q13 -103 18 -103H42Q45.6 -103 46.6 -100L48 -96H13Z", F.body); P("M14.6 -101.4Q16 -103 18 -103H42Q44 -103 45.2 -101.4Z", F.lit);
    /* the battery and the body */
    P("M0 -46Q0 -56 10 -56H44Q50 -56 50 -50V-10H25A11.5 11.5 0 0 0 2.6 -10H0Z", F.body); P("M0 -46Q0 -56 10 -56H44Q47.6 -56 49.2 -53.4H10Q3.4 -53.4 3.4 -46V-26H0Z", F.lit); R(39, -53.4, 11, 43.4, F.shade); P("M0 -19V-10H2.6A11.5 11.5 0 0 1 25 -10H50V-19Z", F.dark); R(9, -44, 22, 15, F.dark, 2); R(12, -41, 16, 2.4, F.railL, 1.2); R(12, -36.6, 16, 2.4, F.railL, 1.2); R(23, -107, 7, 4.4, F.dark, 1);
  }
  /* carriage, backrest and forks (or the clamp) with what they carry, in one drawing. Origin: the foot of the load at the forks' heel */
  function carriageArt(kind, load) {
    var reelN = /^reel(\d)/.exec(load), cl = kind === "clamp"; R(-4.4, -42, 6, 40, cl ? G.shade : F.dark, 1.4); R(-6, -12, 4, 8, cl ? G.body : F.rail, 1); R(-6, -30, 4, 8, cl ? G.body : F.rail, 1);
    if (kind === "clamp") {
      if (reelN) reel(toneOf(0), 6, 0, 54, 62, +reelN[1]);
      /* the near arm: from the carriage round the reel, its pad on the paper */
      P("M-3 -38H16Q24 -38 28 -34H44Q48 -34 48 -30V-20Q48 -16 44 -16H28Q23 -12 14 -12H-3Z", G.shade); P("M-3 -38H16Q24 -38 28 -34H44Q48 -34 48 -30V-21H28Q23 -16 14 -16H-3Z", G.body); P("M-3 -38H16Q24 -38 28 -34H44Q47.4 -34 47.9 -31H27Q22 -35 15 -35H-3Z", C.fork); R(30, -28, 15, 8, G.lit, 2); O(6, -25, 4.4, G.lit); O(6, -25, 1.8, G.shade);
      return;
    }
    if (load !== "none") loaded(toneOf(0), 2, 0, +load);
    [-38, -27].forEach(function (y) { R(-2, y, 4, 4, F.railL, 1); });
    P("M-3.2 -6H48.4Q50 -6 50 -4.4V-3.8Q50 -2.4 48.4 -2.4L1 -.8Q-3.2 -.8 -3.2 -3Z", F.dark); P("M0 -6H48.4Q50 -6 50 -4.6H0Z", F.railL);
  }
  /* K.forklift(x, y, { kind, fork, dist, load, tilt, beacon, bake })   two image draws, the rest live
       kind    'counter' (default) | 'clamp' | 'reach'          fork   height of the load's foot above the floor; the inner mast rises with it
       dist    distance driven (turns the wheels)                 load   0..10 as K.pallet, 'reel0'..'reel2' for the clamp, null = none
       tilt    degrees, the body on its tyres: + = nose down      beacon time in seconds: the amber lamp on the roof turns; left out = dark
       k       size (default 1), about (x, y)                     flip   it faces left: x is then its rear, at the right
       tint    [colour, 0..1]: it stands far back in the haze of the hall, baked in
       bake    the largest zoom of the shot. The load is 60 wide, from HEEL + 2 on (clamp: 54, from HEEL + 6) */
  function stamp(s, x, y) { E.ctx.drawImage(s.c, x + s.x, y + s.y, s.w, s.h); }      /* inside E.at: E.put would measure the place in the wrong units */
  function washed(tint, box, draw) { return tint ? function (g) { draw(); g.globalCompositeOperation = "source-atop"; R(box[0], box[1], box[2], box[3], E.rgba(tint[0], tint[1])); g.globalCompositeOperation = "source-over"; } : draw; }
  K.forklift = function (x, y, o) {
    o = o || {}; var k = o.k || 1, kind = o.kind || "counter", S = (o.bake || 1.3) * k, fork = o.fork || 0, load = o.load === undefined || o.load === null || o.load === false ? "none" : String(o.load), m = RISE[kind], rise = Math.max(0, fork - m[2]) * .62, h = HEEL[kind], end = load === "none" ? h + 8 : h + 62,
      T = o.tint, id = (T ? "t" + T[0] + T[1] : "") + (k === 1 ? "" : "k" + k), dark = T ? function (c) { return mix(c, T[0], T[1]); } : function (c) { return c; };
    if (!E.seen(o.flip ? x - 160 * k : x - 8 * k, 170 * k)) return;
    E.at(x, y, k, 0, function (g) {
      R(3, -2, Math.max(end, kind === "reach" ? 114 : 0), 5, SHADOW, 2.5);
      g.save(); g.translate(40, 0); g.rotate((o.tilt || 0) * Math.PI / 180); g.translate(-40, 0);
      R(m[0] + 1.6, -m[1] - 5 - rise, 5, m[1] - 8, dark(F.rail), 1); R(m[0] + 1.6, -m[1] - 5 - rise, 1.8, m[1] - 8, dark(F.railL), 1);
      var b1 = kind === "reach" ? [-2, -110, 116, 112] : [-2, -104, 88, 106], b2 = [-8, -66, 74, 68];
      stamp(E.art("kh-fk2-" + kind + id, b1, S, washed(T, b1, kind === "reach" ? reachArt : function () { counterArt(kind === "clamp"); })), 0, 0);
      stamp(E.art("kh-fk2-c-" + (kind === "clamp" ? "clamp" : "fork") + load + id, b2, S, washed(T, b2, function () { carriageArt(kind, load); })), h, -fork);
      if (o.beacon !== undefined) { var u = .5 + .5 * Math.cos(o.beacon * 7.2), bx = kind === "reach" ? 26.5 : 32.5, by = kind === "reach" ? -110 : -104.4; O(bx, by, 9 + 5 * u, E.rgba(C.fork, .16 + .2 * u)); P("M" + (bx - 3.4) + " " + (by + 3) + "V" + (by - 1) + "A3.4 3.4 0 0 1 " + (bx + 3.4) + " " + (by - 1) + "V" + (by + 3) + "Z", mix(C.verL, C.warm, .3 + .6 * u)); }
      g.restore();
      AX[kind].forEach(function (w) { var a = (o.dist || 0) / k / w[1], r = w[1], i, X = w[0], Y = -r; for (i = 0; i < 3; i++) O(X + Math.cos(a + i * 2.0944) * r * .33, Y + Math.sin(a + i * 2.0944) * r * .33, r * .1, dark(F.dark)); O(X, Y, r * .15, dark(F.dark)); });
    }, o.flip);
  };
  K.forklift.HEEL = HEEL;

  /* ---- the loaders of the bays: counter and clamp as they turn on the spot, seen from ahead and from behind. ---- */
  /* from ahead: the wheels, the dash, the cab with its two lamps, the mast before it. Origin: the middle, on the floor */
  function aheadArt(clamp) {
    var m = clamp ? G.body : F.rail, ml = clamp ? C.fork : F.railL, md = clamp ? G.shade : F.dark;
    [-23, 13].forEach(function (x) { R(x, -27, 10, 27, C.tyre, 3); R(x, -27, 3, 27, mix(C.tyre, C.steel, .45), [3, 0, 0, 3]); }); R(-15, -20, 30, 13, F.dark);
    P("M-22 -42L-18.6 -92H18.6L22 -42Z", F.dark); P("M-17.6 -46L-15 -88H15L17.6 -46Z", F.glass); E.clip("M-17.6 -46L-15 -88H15L17.6 -46Z", function () { P("M-4 -90H6L-12 -44H-22Z", F.glassL); R(-9, -66, 18, 20, mix(F.glass, C.ink, .45), 3); });
    P("M-23 -30V-39Q-23 -44 -18 -44H18Q23 -44 23 -39V-30H14V-15H-14V-30Z", F.body); R(-20, -44, 38, 2.8, F.lit, 1.4); P("M14 -44H18Q23 -44 23 -39V-30H14Z", F.shade); R(-14, -18, 28, 3, F.deep);
    P("M-20 -90V-94.6Q-20 -97.6 -17 -97.6H17Q20 -97.6 20 -94.6V-90Z", F.body); R(-18, -97.6, 34, 2.4, F.lit, 1.2); R(-20, -91.8, 40, 1.8, F.deep);
    [-20.6, 14].forEach(function (x) { R(x - 1, -85, 8.6, 8, F.dark, 2); R(x + .6, -83.4, 5.4, 4.8, C.warm, 1.4); });
    [-13, 7].forEach(function (x) { R(x, -92, 6, 88, m, 1.2); R(x, -92, 2.2, 88, ml, 1); }); R(-13, -92, 26, 4.4, md, 1); R(-13, -50, 26, 4, md, 1);
  }
  /* what it carries, from ahead */
  function frontArt(kind, load) {
    var cl = kind === "clamp", f = cl ? 28 : 19; R(-f, -42, 2 * f, 5, cl ? G.body : F.rail, 1.4); R(-f, -14, 2 * f, 5, cl ? G.body : F.rail, 1.4);
    if (cl) { [-31, 25].forEach(function (x) { R(x, -38, 6, 24, G.body, 2.4); R(x, -38, 6, 3, C.fork, [2.4, 2.4, 0, 0]); }); return; }
    if (load !== "none") loaded(toneOf(0), -30, 0, +load); [-16, 9].forEach(function (x) { R(x, -6, 7, 5, F.railL, 1); });
  }
  /* from behind: the counterweight, its two red lamps, the gas tank or the battery cover */
  function behindArt(clamp) {
    if (clamp) { R(-28, -42, 56, 5, G.body, 1.4); R(-28, -14, 56, 5, G.body, 1.4); [-31, 25].forEach(function (x) { R(x, -38, 6, 24, G.shade, 2.4); R(x, -38, 6, 3, C.fork, 1.2); }); }
    if (!clamp) [-16, 9].forEach(function (x) { R(x, -10.6, 7, 4.6, F.railL, 1); }); [-22.4, 12.4].forEach(function (x) { R(x, -26, 10, 26, C.tyre, 3); }); R(-13, -22, 26, 14, F.dark);
    P("M-22 -42L-18.6 -92H18.6L22 -42Z", F.dark); P("M-17.6 -46L-15 -88H15L17.6 -46Z", F.glass); E.clip("M-17.6 -46L-15 -88H15L17.6 -46Z", function () { P("M-6 -90H4L-14 -44H-24Z", F.glassL); R(-9, -76, 18, 30, mix(F.glass, C.ink, .45), 4); });
    P("M-20 -90V-94.6Q-20 -97.6 -17 -97.6H17Q20 -97.6 20 -94.6V-90Z", F.body); R(-18, -97.6, 34, 2.4, F.lit, 1.2); R(-20, -91.8, 40, 1.8, F.deep);
    if (clamp) R(-15, -58, 30, 8, F.dark, 2); else { R(-15, -63.6, 30, 10, TANK.body, 4.6); R(-12, -63, 24, 2.6, TANK.lit, 1.3); R(-10, -64.2, 3, 11, F.dark); R(7, -64.2, 3, 11, F.dark); }
    P("M-22 -44Q-22 -54 -12 -54H12Q22 -54 22 -44V-20Q22 -11 13 -11H-13Q-22 -11 -22 -20Z", F.body); P("M-22 -44Q-22 -54 -12 -54H12Q17 -54 19.6 -51H-10Q-18.6 -51 -18.6 -42V-22H-22Z", F.lit); P("M13 -54Q22 -53.6 22 -44V-20Q22 -11 13 -11Z", F.shade);
    [-34, -29, -24].forEach(function (y) { R(-9, y, 18, 2.6, F.deep, 1.3); }); [-20, 14.4].forEach(function (x) { R(x, -43, 5.6, 7, C.verS, 1.4); R(x, -43, 5.6, 2.4, C.verL, 1.2); }); R(-4, -18, 8, 7, F.dark, 1.5);
  }
  /* ---- the same machine on its way round, turned by any angle: one roof, one cab, one body, one mast at every moment. Each part is a box about the middle: x(u, v) = u cos a + v nx, u along the machine,
     v across it (+ = the side toward us). The side toward us and the end toward us meet in one corner; the one that looks to the right lies in shade. No tops: the eye stands level with it. ---- */
  var DIM = "#8c4a22", FRONT = [[28, 17, -43.8], [31, 21.4, -42.4], [32, 23, -39], [32, 23, -30]], BACK = [[-24, 12, -54], [-31, 17.6, -52.4], [-36.4, 20.6, -48.6], [-39.4, 21.8, -43], [-40, 22, -36], [-40, 22, -19], [-39, 20.4, -14.4], [-36.4, 15, -11]];
  function glassArt(front) { P("M-22 -42L-18.6 -92H18.6L22 -42Z", F.dark); P("M-17.6 -46L-15 -88H15L17.6 -46Z", F.glass); E.clip("M-17.6 -46L-15 -88H15L17.6 -46Z", function () { P(front ? "M-4 -90H6L-12 -44H-22Z" : "M-6 -90H4L-14 -44H-24Z", F.glassL); if (front) R(-9, -66, 18, 20, mix(F.glass, C.ink, .45), 3); else R(-9, -76, 18, 30, mix(F.glass, C.ink, .45), 4); }); }
  function turning(g, art, kind, load, roll, c, s, fork, reach, dist) {
    var cl = kind === "clamp", w = Math.abs(s), q = Math.abs(c), dir = c < 0 ? -1 : 1, nx = -s * dir, near = nx < 0 ? -1 : 1, front = s > 0, sideDim = Math.max(0, nx), endDim = Math.max(0, front ? c : -c), m = cl ? G.body : F.rail, ml = cl ? C.fork : F.railL, md = cl ? G.shade : F.dark;
    function X(u, v) { return u * c + v * nx; }
    function put(a, b, d, e, fn) { g.save(); g.transform(a, 0, b, 1, d, e); fn(); g.restore(); }
    function box(u, v, along, across, y, h, col, r) { var z = along * q + across * w; R(X(u, v) - z / 2, y, z, h, col, r); return z; }
    function span(u0, u1, hw, y, h, col, r) { var a = Math.min(u0 * c, u1 * c) - hw * w, b = Math.max(u0 * c, u1 * c) + hw * w; R(a, y, b - a, h, col, r); return [a, b]; }
    /* the skin of an end: from its left edge to its right one (p1 = 1; more: only a strip so wide along the left edge), along the points [u, half width, y]. The edge at the corner stays sharp until the side has gone */
    function skin(pts, p1, col, i0, i1) { var l = [], r = [], e = Math.pow(w, 8); pts.slice(i0 || 0, i1 || pts.length).forEach(function (v) { function hw(p) { return p === near ? 23 + (v[1] - 23) * e : v[1]; } l.push([v[0] * c - hw(-1) * w, v[2]]); r.unshift([v[0] * c + (p1 > 1 ? p1 - (near < 0 ? 23 + (v[1] - 23) * e : v[1]) : hw(1)) * w, v[2]]); }); E.poly(l.concat(r), col); }
    function wheel(u, v, r, wd) {
      var e = 3 * w * w * w * w, o = r > 12 ? 22.6 : 21.6, a = X(u, v * (o - e)), b = X(u, v * (o - wd + e)), rx = Math.max(3, r * q), i, k = (dist || 0) / r; R(Math.min(a, b), -2 * r, Math.abs(a - b), 2 * r, C.tyre); O(b, -r, rx, C.tyre, r); O(a, -r, rx, C.tyre, r); if (w > .5) R(Math.min(a, b), -2 * r + 2, 2.4 * w, 2 * r - 4, mix(C.tyre, C.steel, .45)); if (v < 0) return;
      put(c, 0, a, 0, function () { O(0, -r, r * .6, C.hubS); O(0, -r, r * .5, C.hub); for (i = 0; i < 3; i++) O(Math.cos(k + i * 2.0944) * r * .33, Math.sin(k + i * 2.0944) * r * .33 - r, r * .1, F.dark); O(0, -r, r * .15, F.dark); });
    }
    function mast() {
      E.line([[X(24, 8), -34], [X(34, 8), -47]], C.hubS, 3.4);
      [-10, 10].forEach(function (v, i) { if (i) { [[-92, 4.4], [-50, 4]].forEach(function (b) { span(37, 39, 11, b[0], b[1], md, 1); }); } var z = box(38, v, 8, 6, -92, 88, m, 1.2), x = X(38, v) - z / 2; R(x, -92, 2.4, 88, ml, 1); R(x + z - 2.4 * q, -92, 2.4 * q, 88, md); [-86, -44].forEach(function (y) { box(38, v, 11, 6, y + 2 - 2 * q, 4 * q, md, 1); }); });
    }
    function carry() {
      g.save(); g.translate(0, -fork); var u = 41 + reach, L = 76 + reach;
      function plate() { [-16, 16].forEach(function (v) { box(u, v, 6, 4, -42, 40, md, 1.2); }); [-42, -14].forEach(function (y) { span(u - 1, u + 1, cl ? 28 : 18, y, 5, m, 1.2); }); }
      function blades() { if (!cl) [-12.5, 12.5].forEach(function (v) { var a = X(44 + reach, v), b = X(94 + reach, v), x = Math.min(a, b) - 3.5 * w, z = Math.abs(a - b) + 7 * w; R(x, -6, z, 4.6, F.dark, 1.4); R(x, -6, z, 1.6 + 3 * w, F.railL, 1); }); }
      function goods() {
        if (roll) { stamp(roll, 77 * c + reach * c, 0); return; } if (load === "none") return;
        var a = art("l" + load, [-32, -62, 64, 63], function () { loaded(toneOf(0), -30, 0, +load); }), b = art("ld" + load, [-32, -62, 64, 63], washed(["#7a5a78", .42], [-32, -62, 64, 63], function () { loaded(toneOf(0), -30, 0, +load); }));
        function face(k, x, dim) { put(k, 0, x, 0, function () { stamp(a, 0, 0); if (dim > .04) { g.globalAlpha = Math.min(1, dim * 1.2); stamp(b, 0, 0); g.globalAlpha = 1; } }); }
        face(q, X(L, 30), sideDim); face(w, (front ? L + 30 : L - 30) * c, endDim);
      }
      function arm(v) {
        if (v < 0) { span(44 + reach, 90 + reach, 0, 0, 0, m); var a = X(44 + reach, -28), b = X(91 + reach, -28); R(Math.min(a, b) - 3 * w, -35, Math.abs(a - b) + 6 * w, 17, G.shade, 2); }
        else { box(90 + reach, 28, 3, 6, -34, 18, G.shade, 2); put(c, 0, X(44 + reach, 28), 0, function () { stamp(art("cclamp", [-8, -70, 74, 72], function () { carriageArt("clamp", "none"); }), 0, 0); }); if (front) { box(90 + reach, 28, 3, 6, -34, 18, G.body, 2); box(90 + reach, 28, 3, 6, -34, 3, C.fork, 1); } }
      }
      if (front) { plate(); if (cl) arm(-1); else blades(); goods(); if (cl) arm(1); else if (load !== "none") [-12.5, 12.5].forEach(function (v) { R((106 + reach) * c + v * w - 3.5 * w, -6, 7 * w, 4.6, F.railL, 1); }); } else { if (cl) arm(-1); goods(); if (cl) arm(1); else blades(); plate(); }
      g.restore();
    }
    function cab() {
      function lamps() { [-17.3, 17.3].forEach(function (v) { box(24, v, 6.4, 8.6, -85, 8, F.dark, 1.6); box(25.8, v, 3.4, 5.4, -83.4, 4.8, C.warm, 1.2); }); }
      if (!front) lamps();
      var side = art("cab", [20, -94, 50, 60], cabArt), end = art(front ? "cabf" : "cabr", [-24, -94, 48, 54], function () { glassArt(front); });
      put(w, c * (front ? .2196 : -.1286), c * (front ? 37.6 : -24.43), 0, function () { stamp(end, 0, 0); if (endDim) P("M-22 -42L-18.6 -92H18.6L22 -42Z", E.rgba(C.ink, .34 * endDim)); });
      put(c, nx * .068, nx * 24.86, 0, function () { stamp(side, -40, 0); if (sideDim) { g.translate(-40, 0); P(CABIN, E.rgba(C.ink, .34 * sideDim)); } });
      if (front) lamps();
      /* one roof over both */
      var r = span(-19.6, 23, 20, -97.6, 7.4, F.body, [3.4, 3.4, 0, 0]), k = X(front ? 23 : -19.6, 20); R(r[0] + 1.6, -97.6, r[1] - r[0] - 3.2, 2.4, F.lit, 1.2);
      if (sideDim > .02 || endDim > .02) R(k, -95.4, r[1] - k, 5, E.rgba(F.shade, .9)); R(r[0], -91.8, r[1] - r[0], 1.8, F.deep);
    }
    function tank() {
      if (cl) { if (!front) put(w, 0, c * -31, 0, function () { R(-15, -58, 30, 9, F.dark, 2); }); return; }
      /* a box like the roof: the side toward us and the end toward us, each with its own two straps */
      box(-26, 0, 18, 26, -56, 10, F.dark, 1); var z = box(-27, 0, 22, 30, -63.6, 10, TANK.body, 4.6), a = X(-27, 0) - z / 2, e = X(front ? -16 : -38, 15); R(a + 2.8, -63, z - 5.6, 2.6, TANK.lit, 1.3);
      if (sideDim > .02 || endDim > .02) R(e, -63.6, a + z - e, 10, E.rgba(TANK.shade, Math.min(1, 1.4 * Math.max(sideDim, endDim))), [0, 4.6, 4.6, 0]);
      [-31.6, -22.4].forEach(function (u) { R(X(u, 15) - 1.5 * q, -64.2, 3 * q, 11, F.dark); }); [-8.5, 8.5].forEach(function (v) { R(X(front ? -16 : -38, v) - 1.5 * w, -64.2, 3 * w, 11, F.dark); });
    }
    function body() {
      var pts = front ? FRONT : BACK, side = art("b" + kind, [-1, -55, 74, 47], function () { bodyArt(cl); });
      if (front) put(w, 0, 32 * c, 0, function () { R(-14, -31, 28, 16, F.body); R(-14, -18, 28, 3, F.deep); });
      skin(pts, 1, F.body);
      if (front) { skin(pts, 1, F.lit, 0, 2); if (endDim < .3) put(w, 0, 32 * c, 0, function () { P("M14 -42.4H20Q23 -42 23 -39V-30H14Z", F.shade); }); }
      else { skin(pts, 1, F.lit, 0, 2); skin(pts, 3.6, F.lit, 1, 6); if (endDim < .3) put(w, 0, -40 * c, 0, function () { P("M13 -47L22 -43V-20Q22 -13 15 -11.4H13Z", F.shade); }); }
      if (endDim) skin(pts, 1, E.rgba(DIM, .4 * endDim));
      if (!front) put(w, 0, -40 * c, 0, function () { [-34, -29, -24].forEach(function (y) { R(-9, y, 18, 2.6, F.deep, 1.3); }); [-20, 14.4].forEach(function (x) { R(x, -43, 5.6, 7, C.verS, 1.4); R(x, -43, 5.6, 2.4, C.verL, 1.2); }); R(-4, -18, 8, 7, F.dark, 1.5); });
      put(c, 0, X(0, 22), 0, function () { stamp(side, -40, 0); if (sideDim) { g.translate(-40, 0); P(BODY, E.rgba(DIM, .4 * sideDim)); } });
    }
    if (!front) { carry(); mast(); }
    wheel(-23, -1, 10.5, 9); wheel(19, -1, 14, 10); span(-33, 31, 13, -38, 30, F.dark, 2); box(-3.5, 13, 15, 0, -15, 4.4, F.rail, 1); box(-3.5, 13, 15, 0, -15, 1.6, F.railL, .8); wheel(front ? -23 : 19, 1, front ? 10.5 : 14, front ? 9 : 10); wheel(front ? 19 : -23, 1, front ? 14 : 10.5, front ? 10 : 9);
    if (front) tank(); cab(); if (!front) tank(); body();
    if (front) { mast(); carry(); }
  }
  /* K.loader(x, y, { kind, turn, k, fork, load, reach, dist, tilt, beacon, bake })   x = the middle of the machine, about which it turns; everything else as K.forklift.
     turn in degrees: 0 it faces right, 90 toward us, -90 away from us, -180 left; between them it is drawn by `turning`, so give it a third to half a second for a quarter.   reach = how far the carriage is pushed out before the mast.
     Seen from the side it reaches from x - 40 k to x + 42 k, its forks to x + 94 k, its load from x + 46 k to x + 106 k (+ reach) */
  K.loader = function (x, y, o) {
    var k = o.k || 1, kind = o.kind || "counter", S = o.bake || 1.3, cl = kind === "clamp", load = o.load === undefined || o.load === null ? "none" : String(o.load), roll = /^reel(\d)/.exec(load), a = (o.turn || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), w = Math.abs(s), reach = o.reach || 0, fork = o.fork || 0;
    if (!E.seen(x - 112 * k, 224 * k)) return;
    function art(name, box, draw) { return E.art("kh-ld-" + name, box, S, draw); }
    E.at(x, y, k, 0, function (g) {
      var p = -40 * c, q = (load === "none" ? 92 : 105) * c, lo = Math.min(p, q) - 23 * w, hi = Math.max(p, q) + 23 * w; R(lo + 3, -2, hi - lo, 5, SHADOW, 2.5);
      if (roll) { var n = +roll[1]; roll = art(load, [-28, -70, 56, 74], function () { reel(toneOf(0), -27, 0, 54, 62, n); }); }      /* a reel is round: it looks the same from every side */
      g.save(); if (o.tilt) g.rotate(o.tilt * c * Math.PI / 180);
      if (w < .02) {
        g.scale(c < 0 ? -1 : 1, 1); stamp(art("s" + kind, [-2, -104, 88, 106], function () { counterArt(cl); }), -40, 0);
        [[-23, 10.5], [19, 14]].forEach(function (v) { var b = (o.dist || 0) / k / v[1], r = v[1], i; for (i = 0; i < 3; i++) O(v[0] + Math.cos(b + i * 2.0944) * r * .33, Math.sin(b + i * 2.0944) * r * .33 - r, r * .1, F.dark); O(v[0], -r, r * .15, F.dark); });
        if (reach > .5) { var z = reach + 4; [-37, -13].forEach(function (y, i) { E.line([[41, y - fork], [41 + z, -50 - y - fork]], i ? F.railL : C.hubS, 3.4); }); O(41 + z / 2, -25 - fork, 2.4, F.dark); }      /* the scissors that push the carriage out */
        if (roll) stamp(roll, 77 + reach, -fork); stamp(art("c" + (cl ? "clamp" : "fork" + load), [-8, -70, 74, 72], function () { carriageArt(kind, cl ? "none" : load); }), 44 + reach, -fork);
      } else if (w > .98 && Math.abs(c) < .02) {
        if (s < 0) stamp(art("r" + kind, [-33, -100, 66, 102], function () { behindArt(cl); }), 0, 0);
        else { stamp(art("a" + kind, [-26, -100, 52, 102], function () { aheadArt(cl); }), 0, 0); stamp(art("f" + (cl ? "clamp" : "fork" + load), [-33, -70, 66, 72], function () { frontArt(kind, load); }), 0, -fork); if (roll) stamp(roll, 0, -fork); }
      } else turning(g, art, kind, load, roll, c, s, fork, reach, (o.dist || 0) / k);
      g.restore();
      if (o.beacon !== undefined) { var u = .5 + .5 * Math.cos(o.beacon * 7.2), bx = -7.5 * c, by = -103; R(bx - 3.4, by + 1, 6.8, 5, F.dark, 1); O(bx, by, 9 + 5 * u, E.rgba(C.fork, .16 + .2 * u)); R(bx - 3.4, by - 4, 6.8, 7, mix(C.verL, C.warm, .3 + .6 * u), [3.4, 3.4, 0, 0]); }
    });
  };

  /* ---------- the racking ---------- */
  /* what stands in each bay: five places of two, from the floor up; -1 = nothing there */
  var BAYS = [
    [[1, 0], [4, 5], [6, -1], [2, 7], [10, -1]],
    [[9, 7], [-1, 1], [0, 3], [5, 8], [7, -1]],
    [[6, 0], [2, 10], [3, -1], [-1, 0], [1, 4]],
    [[4, 9], [7, -1], [1, 5], [-1, 4], [0, 6]],
    [[0, 7], [10, 6], [-1, 2], [8, 5], [4, -1]],
    [[6, 4], [0, -1], [5, 7], [6, 10], [-1, 2]],
    [[7, -1], [1, 8], [4, 0], [1, -1], [5, 7]],
    [[1, 6], [-1, 2], [9, -1], [0, 3], [6, 8]]
  ];
  var LEVELS = [0, 62, 142, 222, 302], TOP = 334, BAY = 180;
  K.RACKS = BAYS.length;
  /* K.rack(x, y, i, {end, pale, skip})  one racking bay, 180 from post to post: put the next one at x + 180. Its left post stands on y (742 in the hall); the beams' tops are
     62, 142, 222 and 302 above that, the posts 334 high. i = 0..7 picks what is on it. end: true = also draw the last post, at the right.
     pale (.42) = how far the stock fades toward the wall; tint = [colour, amount] instead: rack and stock take the light of a hall. skip = places left empty, level * 2 + place: [0, 1] = nothing on the floor, [6] = nothing on the left of the 222 level */
  K.rack = function (x, y, i, o) {
    o = o || {}; var bay = BAYS[E.mod(i || 0, BAYS.length)], skip = o.skip || [], t = toneFor(o, .42), rack = mix(C.steel, C.whiteS, .55), lit = mix(rack, C.white, .5), shade = mix(rack, C.steel, .3), far = mix(rack, PALE, .62), sh = E.rgba(C.navy, .13); if (o.tint) { rack = t(mix(C.steel, C.steelL, .35)); lit = t(mix(C.steelL, C.white, .3)); shade = t(C.navy); far = t(mix(C.steel, C.under, .4)); }
    // behind the stock: the back posts' cross ties
    E.line([[x + 8, y - 302], [x + 180, y - 222]], far, 3, "butt"); E.line([[x + 8, y - 222], [x + 180, y - 302]], far, 3, "butt");
    LEVELS.forEach(function (h, l) {
      bay[l].forEach(function (p, c) { if (p >= 0 && skip.indexOf(l * 2 + c) < 0) { var px = x + 8 + 17 + c * 77 + ((i + l * 3 + c * 5) % 5 - 2) * 1.5; if (!l) R(px + 2, y - 1, PW + 5, 4, E.rgba(C.navy, .13), 2); loaded(t, px, y - h, p); } });
      if (h) { R(x + 4, y - h, BAY, 8, rack); R(x + 4, y - h, BAY, 2.4, lit); R(x + 4, y - h + 6, BAY, 2, shade); R(x + 86, y - h + 2.6, 14, 3.6, o.tint ? t(C.white) : PALE, .8); }
    });
    function post(px) {
      R(px - 3, y - 1, 18, 4, E.rgba(C.navy, .13), 2); R(px, y - TOP, 8, TOP, rack); R(px, y - TOP, 2.4, TOP, lit); R(px + 6, y - TOP, 2, TOP, shade); R(px - 3, y - 4, 14, 4, shade, 1);
      LEVELS.forEach(function (h) { if (h) R(px - 1.5, y - h - 2, 11, 13, shade, 1.5); });
    }
    post(x); if (o.end) post(x + BAY);
  };
})(window);
