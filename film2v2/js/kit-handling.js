/* The kit's material handling: forklift, the box, cartons, pallets, conveyor, scan hood, racking bay. DIRECTION.md section 2 and scene 02.
   Straight side elevation, sun upper left: lit edge left and top, shade strip on the right. (x, y) is always the foot on the left.
   K.forklift and K.box move, so they keep their own sprites. Everything else draws live into the current context: bake it with E.art,
   except K.belt, whose marks move (call it every frame; it is a few flat shapes). */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K = root.K || {}, C = K.C, mix = E.mix, R = E.rect, P = E.fill, O = E.circ;

  /* ---------- tones ---------- */
  var VIOLET = C.concD, PALE = mix(C.whiteS, C.white, .5);                                   // shade turns to blue-violet; far stock pales toward the hall's wall
  function shadeOf(c, k) { return mix(c, VIOLET, k || .34); }
  function boardS(c) { return mix(c, C.boxS, .5); }                                            // cardboard turns to a deeper brown instead: with violet in it a tan side goes grey and the box looks see-through
  function litOf(c) { return mix(c, C.white, .55); }
  function toneOf(pale) { return pale ? function (c) { return mix(c, PALE, pale); } : function (c) { return c; }; }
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
  K.carton = function (x, y, w, h, i) { carton(toneOf(0), x, y, w, h, i); };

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
      var j; for (j = 0; j < 3; j++) { carton(t, x + 2, b - j * 15, 28, 15, 1); carton(t, x + 30, b - j * 15, 28, 15, 1); }
      var film = t(C.white), d = "M" + (x + 1) + " " + (b + 3) + "L" + (x + 1) + " " + (b - 44) + "Q" + (x + 1) + " " + (b - 47) + " " + (x + 4) + " " + (b - 47) + "L" + (x + 56) + " " + (b - 47) + "Q" + (x + 59) + " " + (b - 47) + " " + (x + 59) + " " + (b - 44) + "L" + (x + 59) + " " + (b + 3) + "Z";
      P(d, t(mix(C.whiteS, C.steelL, .3)), .12); E.clip(d, function () { P("M" + (x + 14) + " " + (b - 47) + "l11 0l-16 50l-11 0Z", film, .5); P("M" + (x + 31) + " " + (b - 47) + "l5 0l-16 50l-5 0Z", film, .5); }); P("M" + (x + 50) + " " + (b - 47) + "l6 0q3 0 3 3l0 47l-9 0Z", t(mix(C.whiteS, VIOLET, .35)), .25);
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
  K.pallet = function (x, y, i, o) { o = o || {}; if (o.foot !== false) R(x + 2, y - 1, PW + 5, 5, SHADOW, 2); loaded(toneOf(o.pale), x, y, i === undefined ? 0 : i); };

  /* ---------- THE box ---------- */
  function boxArt() {
    var W = 94, H = 72, S = 6;                                                                  // the shade strip is narrow so that the name stands whole on one flat tone
    R(0, -H, W, H, C.boxS, 2.5); R(0, -H, W - S, H, C.box, [2.5, 0, 0, 2.5]); R(0, -H, 3, H, C.boxL, [2.5, 0, 0, 2.5]); R(0, -H, W - S, 3, C.boxL, [2.5, 0, 0, 0]); R(W - S, -H, S, 3, mix(C.boxS, C.box, .55), [0, 2.5, 0, 0]); 
    R(0, -H + 6, W - S, 12, C.ver); R(W - S, -H + 6, S, 12, C.verS); P("M0 -66H13V-46.5Q13 -44 10.5 -44H0Z", C.ver); R(0, -H + 6, 3, 22, C.verL);
    E.text("三豊運輸", (W - S) / 2, -26, 19, C.navy, 40);
    upMark(9, -4, 11, 9, C.boxS);
  }
  /* K.box(x, y)  THE box, 94 x 72, its left edge at x, its foot on y. x may be where its front edge is, minus 94 */
  K.box = function (x, y) { E.put(E.art("kh-box", [-2, -74, 98, 76], 1.6, boxArt), x, y, 1); };

  /* ---------- the forklift ---------- */
  var F = { body: C.fork, shade: C.forkS, lit: mix(C.fork, C.warm, .6), dark: mix(C.tyre, C.navy, .25), darkL: mix(C.under, C.steel, .3), glass: mix(C.glassS, C.ink, .62), glassL: mix(C.glassS, C.ink, .3), rail: mix(C.under, C.concD, .25), railL: C.concD };
  var WH = [[19, 10], [59, 13]];                                                                 // rear and front axle: x, radius
  function bodyArt() {
    // chassis, the dark of both wheel arches, the step
    P("M7 -38L70 -38L70 -12Q70 -9 67 -9L7 -9Z", F.dark); R(31, -13, 13, 4, F.darkL, 1);
    E.line([[64, -36], [70.8, -44]], C.hubS, 3.2); O(71.4, -44.6, 2.4, F.dark);                    // the mast's tilt cylinder and its pin on the outer mast
    // cab: dark glass in a dark frame, raked front pillar, roof
    P("M19.5 -87L58 -87L67.4 -40L19.5 -40Z", F.dark);
    var panes = "M23.5 -82.5L32.5 -82.5L32.5 -51L23.5 -51Z M36 -82.5L54.6 -82.5L62.2 -45L36 -45Z"; P(panes, F.glass);
    E.clip(panes, function () { P("M46 -84L53 -84L38 -43L31 -43Z", F.glassL); P("M56 -84L59 -84L44 -43L41 -43Z", F.glassL); });
    R(33, -58, 2.6, 8, C.hubS, 1.3);                                                             // door handle
    P("M57 -85L66 -85Q68.6 -85 68.6 -82.4L68.6 -80.6Q68.6 -78 66 -78L59 -78Z", F.dark); R(65.4, -84, 3.2, 5, C.warm, 1.2);   // working lamp on the front pillar
    var roof = "M16.5 -86.4Q16.5 -90 20 -90L59.6 -90Q62.6 -90 63.2 -87.4L63.8 -84.4L16.5 -84.4Z"; P(roof, F.body);
    E.clip(roof, function () { R(16.5, -90, 48, 1.8, F.lit); R(16.5, -86.4, 48, 2, F.shade); R(54, -90, 11, 6, F.shade); });
    // counterweight, engine cover and side panel: one body, a heavy round back
    P("M0 -37Q0 -51 14 -51L25 -51Q28.6 -51 30.2 -47.8L33.6 -42L67.6 -42Q70 -42 70 -39.6L70 -23.8A15.4 15.4 0 0 0 45.3 -20L25.3 -20A11.8 11.8 0 0 0 7.4 -8L3 -8Q0 -8 0 -11Z", F.body);
    P("M0 -30L0 -37Q0 -51 14 -51L25 -51Q28.6 -51 30.2 -47.8L30.4 -47.4Q28.4 -48.4 25 -48.4L14 -48.4Q3.4 -48.4 3.4 -37L3.4 -30Z", F.lit); P("M33.6 -42L67.6 -42Q69.4 -42 69.9 -40L34.7 -40Z", F.lit);
    P("M61 -40L70 -40L70 -23.8A15.4 15.4 0 0 0 61 -28.27Z", F.shade);
    P("M0 -14L0 -11Q0 -8 3 -8L7.4 -8A11.8 11.8 0 0 1 25.3 -20L45.3 -20A15.4 15.4 0 0 1 47.8 -23.5L27 -23.5A15.6 15.6 0 0 0 4 -14Z", F.shade);
    R(0, -31, 3.6, 6.4, C.verS, [0, 1.4, 1.4, 0]);                                                 // tail lamp
    R(9, -42, 14, 2.8, F.shade, 1.4); R(9, -37.2, 14, 2.8, F.shade, 1.4);                          // louvres of the engine cover
    R(32.8, -40, 2, 15.6, F.shade); R(37, -35.4, 5.4, 2.6, F.shade, 1.3);                          // the panel's edge and its catch
  }
  function railArt(w, h) { return function () { R(0, -h, w, h, F.rail, 1); R(0, -h, w * .32, h, F.railL, [1, 0, 0, 1]); R(w * .7, -h, w * .3, h, F.dark, [0, 1, 1, 0]); }; }
  function carriageArt() {                                                                         // origin: the pallet's foot line at the forks' heel
    R(-4.2, -42, 5.4, 40, F.dark, 1); R(-5.4, -10, 3.4, 8, F.rail, .8); R(-5.4, -26, 3.4, 8, F.rail, .8);
    /* the forks: shorter than the pallet, 5 thick at the heel, 3.5 at the blunt tip, lit along the top */
    P("M-3.2 -5.8H48.5Q50 -5.8 50 -4.3V-3.8Q50 -2.3 48.5 -2.3L1 -.8Q-3.2 -.8 -3.2 -3Z", F.dark); P("M0 -5.8H48.5Q50 -5.8 50 -4.3H0Z", F.railL);
  }
  function wheelArt(r, n) {
    return function (g) {
      O(0, 0, r, C.tyre); O(0, 0, r * .62, C.hubS); O(0, 0, r * .55, C.hub); O(0, 0, r * .2, F.dark);
      for (var i = 0; i < n; i++) { var a = i * 6.2832 / n; O(Math.cos(a) * r * .37, Math.sin(a) * r * .37, r * .085, F.dark); }
      g.strokeStyle = mix(C.tyre, C.under, .55); g.lineWidth = r * .1; g.beginPath(); g.arc(0, 0, r * .81, 0, 6.2832); g.stroke();
    };
  }
  /* K.forklift(x, y, {fork, dist, load})  a closed-cab counterbalance truck facing right, wheels on y; body x 0..70, mast to 77, load x 80..140, 90 high.
       fork  how high the pallet's foot is above the ground (0 on the floor; 54 carries it, 30 is the floor of a truck drawn at .8); the inner mast rises past 30
       dist  how far it has driven, in its own units, right is plus: turns the wheels
       load  which pallet load it carries (0..10 as K.pallet), or null / false for bare forks
     Setting down: from that moment call it with load null and, AFTER it, K.forkLoad(x + 80, y - fork, i) with x and fork as they were then: the very same
     picture, and the forks then slide out of the pallet. */
  K.forkLoad = function (x, y, i) { E.put(E.art("kh-fk-load" + i, [-2, -60, 64, 62], 1.6, function () { loaded(toneOf(0), 0, 0, +i); }), x, y, 1); };
  K.forklift = function (x, y, o) {
    o = o || {}; var fork = o.fork || 0, dist = o.dist || 0, has = o.load !== undefined && o.load !== null && o.load !== false, rise = Math.max(0, fork - 30) * .5, S = 1.6;
    R(x + 5, y - 2, has ? 140 : 76, 6, SHADOW, 3);                                               // under what stands there: with bare forks it ends at their heel
    E.put(E.art("kh-fk-inner", [-1, -83, 9, 84], S, railArt(4.6, 82)), x + 71.6, y - 5 - rise, 1);
    E.put(E.art("kh-fk-outer", [-1, -79, 9, 80], S, railArt(7, 78)), x + 70, y - 5, 1);
    E.put(E.art("kh-fk-carriage", [-7, -44, 69, 44], S, carriageArt), x + 80, y - fork, 1);
    if (has) K.forkLoad(x + 80, y - fork, +o.load);
    E.put(E.art("kh-fk-body", [-1, -92, 78, 86], S, bodyArt), x, y, 1);
    WH.forEach(function (w, i) { var r = w[1]; E.put(E.art("kh-fk-wheel" + i, [-r - 1, -r - 1, 2 * r + 2, 2 * r + 2], S, wheelArt(r, i ? 6 : 5)), x + w[0], y - r, 1, E.mod(dist / r, 6.28318531)); });
  };

  /* ---------- the conveyor ---------- */
  var BELT = { y: 822, foot: 38, flap: 60, leg: 160, mark: 40 };
  /* K.belt(x0, x1, dist, {y, foot, back})  a belt conveyor from x0 to x1: belt top at y (822), its body 21 high, leg stands every 160 (the first has its middle at x0 + 100) down to the floor, foot (38)
       under the top. The last 60 before x1 are a slim roller flap that reaches into the truck. dist = how far the belt has run to the right.
       back 0..1 = how far the flap is drawn back under the belt */
  K.belt = function (x0, x1, dist, o) {
    o = o || {}; var y = o.y === undefined ? BELT.y : o.y, foot = y + (o.foot || BELT.foot), end = x1 - BELT.flap, back = o.back || 0, x, i, g = E.ctx, a = Math.max(x0, E.lay.l - 200), b = Math.min(end, E.lay.r + 200);
    var n0 = Math.max(0, Math.floor((a - x0) / BELT.leg) - 1);
    // the flap, behind the belt's end so that it can slide back under it
    x = end - 6 - BELT.flap * back; R(x, y, BELT.flap + 6, 8, C.steel, 1.5);
    g.save(); g.beginPath(); g.roundRect(x, y, BELT.flap + 6, 8, 1.5); g.clip(); R(x, y, BELT.flap + 6, 2.6, C.hubS); g.restore();
    for (i = 0; i < 3; i++) O(x + 25 + i * 15, y + 5.2, 1.9, C.whiteS);
    // legs: a stand of two posts under one head plate, a cross rail between them, a foot under each
    for (i = n0; x0 + 96 + i * BELT.leg < b; i++) {
      x = x0 + 86.5 + i * BELT.leg; if (x > end - 44) break;
      R(x - 1, foot - 1.5, 40, 5, SHADOW, 2.5); if (foot - y >= 36) R(x + 5, y + 29, 18, 3.5, C.steel);
      [x, x + 22].forEach(function (p) { R(p, y + 22, 6, foot - y - 24, C.steel); R(p, y + 22, 2, foot - y - 24, C.steelL); R(p - 2, foot - 4, 10, 4, C.navy, 1.2); });
      R(x - 3, y + 20, 34, 4, C.navy, 1);
    }
    // the steel side: channel, lit lip, and the roller ends, one every 20
    function ends(r, col) { g.fillStyle = col; g.beginPath(); for (var q = Math.max(0, Math.ceil((a - x0 - 10) / 20)), X; (X = x0 + 10 + q * 20) < b && X < end - 15; q++) { g.moveTo(X + r, y + 12.4); g.arc(X, y + 12.4, r, 0, 6.2832); } g.fill(); }
    g.save(); g.beginPath(); g.rect(x0, y, end - 1 - x0, 21); g.clip();                                                         // it stops on the drum's centre line: top and bottom run into the drum's round
    R(a, y + 5, b - a, 16, mix(C.steel, C.steelL, .3)); R(a, y + 5, b - a, 2.4, C.steelL); R(a, y + 17.6, b - a, 3.4, C.steel); ends(3.4, C.steel); ends(2, C.whiteS);
    // the belt itself and the pale marks that run with it
    R(a, y, b - a, 5, C.tyre); for (x = a - E.mod(a - dist, BELT.mark); x < b; x += BELT.mark) R(x, y + 1.2, 11, 2.6, C.concD, 1.3);
    g.restore();
    // the end drum
    O(end - 1, y + 10.5, 10.5, C.tyre); O(end - 1, y + 10.5, 6.6, C.steelL); O(end - 1, y + 10.5, 2.6, C.navy);
  };

  /* ---------- the scan hood ---------- */
  /* K.hood(x, y, lamp)  a scanning arch that stands BEHIND the belt: draw it before K.belt. x = the left end of its arm (160 long, 132 to 162 above
     the belt), y = the belt's top line (822); its post stands at x + 110, its foot plate x + 102 .. 138 (keep a leg stand of the belt clear of it). lamp 0 = blue (waiting) .. 1 = green (read) */
  K.hood = function (x, y, lamp) {
    var on = mix(C.steelL, mix(C.treeL, C.tree, .5), E.clamp(lamp || 0, 0, 1)), post = mix(C.steelL, C.whiteS, .35), postS = mix(C.steel, C.concD, .55);
    R(x + 100, y + 27, 46, 5, SHADOW, 2.5); R(x + 102, y + 24, 36, 5, C.navy, 1.5);
    R(x + 110, y - 134, 20, 158, post); R(x + 110, y - 134, 4, 158, mix(post, C.white, .55)); R(x + 126, y - 134, 4, 158, postS);
    P("M" + (x + 110) + " " + (y - 116) + "L" + (x + 86) + " " + (y - 134) + "L" + (x + 110) + " " + (y - 134) + "Z", postS);     // gusset under the arm
    R(x + 115, y - 92, 10, 26, C.navy, 2); O(x + 120, y - 85.5, 3, on); R(x + 117.4, y - 77, 5.2, 7, C.steelL, 1);                      // its small control box
    // the arm: a white housing, navy end, the reading window underneath
    R(x, y - 162, 160, 30, mix(C.whiteS, C.concS, .6), 5); R(x, y - 162, 134, 30, C.white, [5, 0, 0, 5]); R(x, y - 141, 160, 4, C.steelL); R(x + 134, y - 141, 26, 4, C.steel);
    R(x + 8, y - 137, 72, 8, C.navy, 2); R(x + 13, y - 134, 62, 5, on, 2);
    R(x + 14, y - 154, 34, 6, C.whiteS, 3);
    // the lamp
    R(x + 112, y - 166, 18, 5, C.navy, 1.5); P("M" + (x + 114) + " " + (y - 166) + "V" + (y - 172) + "A7 7 0 0 1 " + (x + 128) + " " + (y - 172) + "V" + (y - 166) + "Z", on); R(x + 116.4, y - 174, 3, 7, mix(on, C.white, .6), 1.5);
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
     pale (.42) = how far the stock fades toward the wall. skip = places left empty, level * 2 + place: [0, 1] = nothing on the floor, [6] = nothing on the left of the 222 level */
  K.rack = function (x, y, i, o) {
    o = o || {}; var bay = BAYS[E.mod(i || 0, BAYS.length)], skip = o.skip || [], t = toneOf(o.pale === undefined ? .42 : o.pale), rack = mix(C.steel, C.whiteS, .55), lit = mix(rack, C.white, .5), shade = mix(rack, C.steel, .3), far = mix(rack, PALE, .62);
    // behind the stock: the back posts' cross ties
    E.line([[x + 8, y - 302], [x + 180, y - 222]], far, 3, "butt"); E.line([[x + 8, y - 222], [x + 180, y - 302]], far, 3, "butt");
    LEVELS.forEach(function (h, l) {
      bay[l].forEach(function (p, c) { if (p >= 0 && skip.indexOf(l * 2 + c) < 0) { var px = x + 8 + 17 + c * 77 + ((i + l * 3 + c * 5) % 5 - 2) * 1.5; if (!l) R(px + 2, y - 1, PW + 5, 4, E.rgba(C.navy, .13), 2); loaded(t, px, y - h, p); } });
      if (h) { R(x + 4, y - h, BAY, 8, rack); R(x + 4, y - h, BAY, 2.4, lit); R(x + 4, y - h + 6, BAY, 2, shade); R(x + 86, y - h + 2.6, 14, 3.6, PALE, .8); }
    });
    function post(px) {
      R(px - 3, y - 1, 18, 4, E.rgba(C.navy, .13), 2); R(px, y - TOP, 8, TOP, rack); R(px, y - TOP, 2.4, TOP, lit); R(px + 6, y - TOP, 2, TOP, shade); R(px - 3, y - 4, 14, 4, shade, 1);
      LEVELS.forEach(function (h) { if (h) R(px - 1.5, y - h - 2, 11, 13, shade, 1.5); });
    }
    post(x); if (o.end) post(x + BAY);
  };
})(window);
