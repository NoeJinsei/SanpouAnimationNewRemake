/* The kit: things in the air and on the water. K.plane, K.bird, K.gull, K.waterBus, K.ship. DIRECTION.md sections 1 to 3.
   EVERY ANGLE HERE IS A DIRECTION OF TRAVEL ON THE SCREEN, in radians: Math.atan2(dy, dx) of the path. 0 = to the right, negative = climbing.
   Beats are counted in whole beat-and-glides: beat = seconds / 2.5 + the bird's own offset (16 whole turns in the finale's 40 s). Nothing here keeps any state. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, F = E.fill, mix = E.mix, PI = Math.PI;
  /* a finished drawing kept at the size it is shown: whole steps of size, so two sizes in one frame never fight over one bitmap */
  function kept(name, box, k, draw) { var s = k <= 1 ? 1 : Math.ceil(k * 2) / 2; return E.art("air." + name + "." + s, box, s, draw); }

  /* ---------- the airliner. Drawn 300 long (nose at x 150, tail at -150, the body's axis on y 0) and kept at half that ---------- */
  var HULL = "M-146 -12C-132 -15 -118 -16.4 -98 -16.4L98 -16.4C115 -16.4 126 -13.4 135 -7.8C143.4 -2.6 150 .8 150 4.4C150 10.8 130 16 106 16L-52 16C-92 16 -122 4.6 -147 -6.4C-150.4 -8 -150 -11 -146 -12Z";
  function drawPlane() {
    var body = C.white, shade = C.whiteS, wing = mix(C.white, C.whiteS, .45), wingS = mix(C.whiteS, C.steelL, .34), far = mix(C.whiteS, C.steelL, .22), i;
    E.at(0, 0, .5, 0, function () {
      // behind the body: the far wing with its winglet
      F("M44 -12L-16 -61.4Q-18 -63 -21 -63L-28.4 -63L-29.4 -60L-4 -12Z", far);
      F("M44 -12L-16 -61.4Q-18 -63 -21 -63L-23 -63L29 -12Z", mix(C.whiteS, C.white, .5));
      F("M-17 -62.2L-24.6 -73.8Q-25.7 -75.4 -29.4 -75.4L-31.4 -75.4Q-34 -75.4 -33.2 -73L-29.6 -60.6Z", C.navy);
      // the fin: a long curved foot running out of the back of the body, then the swept blade
      F("M-60 -16C-84 -18.6 -95.9 -24 -102 -34L-122 -66.6Q-124 -70 -128 -70L-144 -70Q-148.6 -70 -147.4 -65.6L-134 -12Z", C.navy);
      F("M-60 -16C-84 -18.6 -95.9 -24 -102 -34L-122 -66.6Q-124 -70 -128 -70L-131 -70L-109.6 -32C-103.4 -21 -92 -17 -78 -14.6Z", C.steel);
      F("M-147.4 -65.6Q-148.6 -70 -144 -70L-140 -70L-126.6 -14L-134 -12Z", C.navyS);
      // the body, and everything painted on it
// the white stops inside the steel band and under the blue line, so that no pale edge shows along the fin or the belly
      E.clip("M-65.6 -30C-73.4 -12.6 -85.6 1.4 -95 9L160 9L160 -30Z", function () { F(HULL, body); });
      E.clip("M-112 7.4L96 7.4C122 7.4 140 6.4 152 4L160 4L160 40L-112 40Z", function () { F(HULL, shade); });               // the belly, turned from the sun
      E.clip(HULL, function () {
        F("M-160 -30L-78 -30C-86 -14 -98 0 -116 14L-160 14Z", C.navy);                                                      // the tail's navy comes down round the body
        F("M-78 -30L-64 -30C-72 -12 -86 5 -104 20L-116 14C-98 0 -86 -14 -78 -30Z", C.steel);
        F("M-160 -6C-140 2 -124 6 -108 7.6L-122 24L-160 24Z", C.navyS);
        F("M-96 7.4C-62 3.6 -30 2.4 10 2.4L112 2.4C124 2.4 133 3.4 139 5.4C132 6.8 122 7.4 110 7.4Z", C.steel);                                                    // one line from the tail towards the nose, thin at both ends
      });
      // the doors, one tone down; thirteen windows; the flight deck's glass
      E.rect(-60, -11.4, 8, 12.4, mix(C.white, C.whiteS, .75), 2.5); E.rect(105, -11.4, 8, 12.4, mix(C.white, C.whiteS, .75), 2.5);
      for (i = 0; i < 13; i++) E.rect(-45 + i * 11.4, -9.6, 6.2, 7, C.glassS, 2.8);
      F("M120.6 -11.6Q128.6 -9.6 135.6 -5.4Q138.4 -3.6 135 -3L122.4 -3Q119.6 -3 119.4 -5.8L119 -10Q119 -12 120.6 -11.6Z", C.navy);
      F("M126.2 -9.9L130.2 -8.2L128.2 -3L124.2 -3Z", C.glass);
      // the near tailplane
      F("M-91 -5.6L-128.6 22.6Q-131 24.4 -134 24.4L-143 24.4Q-147 24.4 -144.4 21.4L-121 -5.6Q-106 -8.4 -91 -5.6Z", wing);
      F("M-121 -5.6L-144.4 21.4Q-147 24.4 -143 24.4L-138 24.4L-107.6 -6.8Q-114.6 -6.8 -121 -5.6Z", wingS);
      // the wing's shade on the belly, then the engine, slung ahead of the wing
      F("M56 7.4Q64 9.4 72 16L-20 16L-20 7.4Z", mix(C.whiteS, C.steelL, .3));
      F("M-8 26L-20 31.4Q-21.6 32.2 -20 33L-8 38Z", C.navyS);
      F("M-10 22.6Q-10 20.6 -7.6 20.4L10 18.4Q25 17.4 37 19.4Q41.6 20.4 41.6 31.6Q41.6 42.8 37 43.8Q22 46 8 44.2Q-1 42.8 -7.6 41Q-10 40.6 -10 38.4Z", C.steel);
      F("M-10 33.6L41.5 33.6Q41.2 43 37 43.8Q22 46 8 44.2Q-1 42.8 -7.6 41Q-10 40.6 -10 38.4Z", C.navy);
      var LIP = "M31.6 18.8Q35 19 37 19.4Q41.6 20.4 41.6 31.6Q41.6 42.8 37 43.8Q35 44.2 31.6 44.5Q34.6 31.6 31.6 18.8Z";
      F(LIP, C.hub); E.clip(LIP, function () { E.rect(28, 33.6, 16, 14, C.hubS); });
      // the near wing: a broad root with its bend in the back edge, long and thin to the tip, the winglet standing up
      var W = "M58 8.4C46 8 38 11 30 17L-52 76.4Q-56 79.2 -61 79.2L-71.4 79.2L-70.6 72.4L-34 32.4Q-31 29 -31 24L-31 7Q10 5 58 8.4Z";
      F(W, wing);
      E.clip(W, function () { F("M-31 4L-31 24Q-31 29 -34 32.4L-80 82L-66.4 82L-22 35.4Q-15 28 -15 20L-15 6Z", wingS); F("M62 4L30 10L-60 78L-50 80L34 19.4Q44 12.6 62 12Z", C.white); });
      F("M-56.6 78.8L-68.6 62.4Q-70.2 60.2 -73 60.2L-76 60.2Q-79.2 60.2 -78 63L-71.4 79.2L-61 79.2Q-58.4 79.2 -56.6 78.8Z", C.steel);
      F("M-71.4 79.2L-78 63Q-79.2 60.2 -76 60.2L-74 60.2L-64.6 79.2Z", C.navy);
    });
  }
  /* K.plane(x, y, k, angle): the airliner in flight, gear up, no name, nose to the right. (x, y) = the middle of its body, k 1 = 150 long
     (about 75 high with fin and wing), angle = its direction of travel on the screen (climbing = negative; nose up 6.6 degrees = -.115) */
  K.plane = function (x, y, k, angle) { if (k === undefined) k = 1; E.put(kept("plane", [-77, -42, 154, 84], k, drawPlane), x, y, k, angle || 0); };

  /* ---------- wings: one beat-and-glide (round 2's birdBeat). u in cycles -> [arm angle, hand angle, height gained 0..1, rate of climb] ---------- */
  var GULL = { flap: .6, beats: 3, mid: [.14, .02], swing: [.52, .74], set: [.3, .12], lag: .95 };
  var DARK = { flap: .6, beats: 3, mid: [.2, .1], swing: [.56, .72], set: [.36, .22], lag: .95 };                                        // the dark bird glides with its wings held a little up
  function birdBeat(u, B) {
    var c = u - Math.floor(u), f = B.flap;
    if (c >= f) { var q = PI * (c - f) / (1 - f); return [B.set[0], B.set[1], (1 + Math.cos(q)) / 2, -PI / 2 * Math.sin(q) / (1 - f)]; }
    // the beats swell out of the held wing and die back into it; the way down is the quicker, and the hand trails the arm
    var s = Math.sin(PI * c / f), e = s * s * (3 - 2 * s), ph = 2 * PI * B.beats * c / f, p2 = ph - B.lag, w1 = Math.sin(ph - .32 * Math.sin(ph)), w2 = Math.sin(p2 - .32 * Math.sin(p2));
    return [B.set[0] + e * (B.mid[0] - B.set[0] + B.swing[0] * w1), B.set[1] + e * (B.mid[1] - B.set[1] + B.swing[1] * w2), (1 - Math.cos(PI * c / f)) / 2, PI / 2 * s / f];
  }

  /* ---------- the dark bird: round 2's small solid model (a = forward, b = to its right, c = up), seen from the side and well from below,
     so that both wings show at every moment of the beat, one above the body and one under it ---------- */
  var BIRD = { sh: [.7, .4], root: [3.6, -3.4], wrist: [4.4, -4.8], tip: -3.4, arm: 8, hand: 10.8,
    // closed outlines as control points of one smooth curve; a point given twice makes a corner (beak, tail)
    plan: [[9.6, 0], [9.6, 0], [7.2, 1.7], [4.6, 2.6], [.4, 2.8], [-5.4, 1.3], [-12.2, 2.5], [-12.2, 2.5], [-11.7, 0], [-12.2, -2.5], [-12.2, -2.5], [-5.4, -1.3], [.4, -2.8], [4.6, -2.5], [7.2, -1.7]],
    side: [[9.6, 0], [9.6, 0], [6.8, 1.9], [3, 1.9], [-4, 1.5], [-9, .3], [-9, .3], [-9, -.2], [-9, -.2], [-4, -1.5], [2, -2.6], [6, -1.5]] };
  /* K.bird(x, y, k, heading, beat): a small dark bird from the side and from below. (x, y) = its body, k 1 = 28 long, up to 44 from wingtip to
     wingtip. heading = its direction of travel on the screen (-2.8 = to the left and climbing). beat = beat-and-glides so far: it rises up to
     7 units while it beats and sinks while it glides, and its nose follows; give every bird of a group its own offset */
  K.bird = function (x, y, k, heading, beat) {
    var g = E.ctx, m = birdBeat(beat || 0, DARK), s = 1.35 * k, dir = Math.cos(heading) < 0 ? -1 : 1, al = (dir < 0 ? PI : 0) - dir * .6, look = .98;
    var be = .06 * Math.sin(2 * PI * (beat || 0) + 1);                                                      // it rolls a very little from side to side
    y -= 7 * k * (m[2] - .5);
    var ca = Math.cos(al), sa = Math.sin(al), cb = Math.cos(be), sb = Math.sin(be), se = Math.sin(look), ce = Math.cos(look);
    // one step forward (a), to the right (b) and up (c) on the bird, as a step across and down on the screen; the bird itself always flies level
    var Xa = ca * s, Xb = sa * cb * s, Xc = sa * sb * s, Ya = sa * se * s, Yb = (sb * ce - ca * cb * se) * s, Yc = -(ca * sb * se + cb * ce) * s;
    // turned in the picture until the beak points exactly along the heading (and a little up or down as it rises and sinks)
    var turn = heading - dir * .035 * m[3] - Math.atan2(Ya, Xa), ct = Math.cos(turn), st = Math.sin(turn), q;
    q = Xa; Xa = q * ct - Ya * st; Ya = q * st + Ya * ct; q = Xb; Xb = q * ct - Yb * st; Yb = q * st + Yb * ct; q = Xc; Xc = q * ct - Yc * st; Yc = q * st + Yc * ct;
    function at(a, r, c) { return [x + a * Xa + r * Xb + c * Xc, y + a * Ya + r * Yb + c * Yc]; }
    function smooth(pts) {
      var n = pts.length, p = pts[n - 1], q = pts[0]; g.beginPath(); g.moveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
      for (var i = 0; i < n; i++) { p = pts[i]; q = pts[(i + 1) % n]; g.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); } g.fill();
    }
    function wing(side, col) {
      var b0 = side * BIRD.sh[0], c0 = BIRD.sh[1], wb = b0 + side * BIRD.arm * Math.cos(m[0]), wc = c0 + BIRD.arm * Math.sin(m[0]), tb = wb + side * BIRD.hand * Math.cos(m[1]), tc = wc + BIRD.hand * Math.sin(m[1]);
      var r0 = at(BIRD.root[0], b0, c0), w0 = at(BIRD.wrist[0], wb, wc), t = at(BIRD.tip, tb, tc), w1 = at(BIRD.wrist[1], wb, wc), r1 = at(BIRD.root[1], b0, c0);
      g.fillStyle = col; g.beginPath(); g.moveTo(r0[0], r0[1]); g.quadraticCurveTo(w0[0], w0[1], t[0], t[1]); g.quadraticCurveTo(w1[0], w1[1], r1[0], r1[1]); g.closePath(); g.fill();
    }
    var dark = mix(C.navy, C.ink, .4);
    wing(-dir, mix(C.navy, C.steelL, .42)); wing(dir, mix(C.navy, C.steel, .4)); g.fillStyle = dark;                       // both wings behind the body, each in its own tone
    smooth(BIRD.plan.map(function (p) { return at(p[0], p[1], 0); })); smooth(BIRD.side.map(function (p) { return at(p[0], 0, p[1]); }));
  };

  /* ---------- the white gull from above ---------- */
  /* K.gull(x, y, k, beat, heading): a white gull seen from above, k 1 = 44 from tip to tip, 25 long. (x, y) = its body. beat as in K.bird (the wings
     grow shorter as they rise and fall; a fixed number is a fixed pose). heading = its direction of travel; left out = straight up the picture */
  K.gull = function (x, y, k, beat, heading) {
    var m = birdBeat(beat || 0, GULL), wx = 2 + 8.4 * Math.cos(m[0]), tx = wx + 12.4 * Math.cos(m[1]), ty = 4 - 5 * Math.sin(m[1]);
    var r = function (v) { return Math.round(v * 20) / 20; }, wingC = C.white, wingS = mix(C.whiteS, C.steelL, .12), tip = mix(C.navy, C.steel, .3), g = E.ctx;
    function wing(s) {
      var W = wx * s, T = tx * s, q = function (a, b, c, d) { g.quadraticCurveTo(a, b, c, d); };
      g.save(); g.beginPath(); g.moveTo(1 * s, -5.6); q(W * .7, -7.9, W, -7.4); q(W + (T - W) * .56, -6.4, T, ty); q(W + (T - W) * .52, ty * .3 - 1.4, W, -.7); q(W * .62, -.9, 1 * s, 3.4); g.closePath();
      g.fillStyle = s < 0 ? wingC : mix(C.white, C.whiteS, .5); g.fill(); g.clip();
      g.fillStyle = wingS; g.beginPath(); g.moveTo(0, -.4); q(W * .6, -3, W, -3); q(W + (T - W) * .5, -3, T, ty); g.lineTo(T, 9); g.lineTo(0, 9); g.closePath(); g.fill();                              // the trailing feathers
      g.fillStyle = tip; g.beginPath(); g.moveTo(W + (T - W) * .66, -9); q(W + (T - W) * .78, -1, W + (T - W) * .5, 6); g.lineTo(T + 3 * s, 9); g.lineTo(T + 3 * s, -9); g.closePath(); g.fill(); g.restore();   // the dark wingtip
    }
    E.at(r(x), r(y), k, heading === undefined ? 0 : heading + PI / 2, function () {
      wing(-1); wing(1);
      F("M-1.3 -11.6L0 -15.2L1.3 -11.6Z", C.box);
      F("M0 -13.4C1.7 -13.4 2.2 -11.8 2.1 -10.4C2.05 -8.8 3.4 -7.2 3.45 -3.6C3.5 1 2.15 4.6 2.15 7.4C2.15 9 2.8 10.4 3.1 11.6Q0 13.8 -3.1 11.6C-2.8 10.4 -2.15 9 -2.15 7.4C-2.15 4.6 -3.5 1 -3.45 -3.6C-3.4 -7.2 -2.05 -8.8 -2.1 -10.4C-2.2 -11.8 -1.7 -13.4 0 -13.4Z", C.white);
      F("M1 -13.2C2 -12.7 2.2 -11.6 2.1 -10.4C2.05 -8.8 3.4 -7.2 3.45 -3.6C3.5 1 2.15 4.6 2.15 7.4C2.15 9 2.8 10.4 3.1 11.6Q2 12.5 .65 12.7C.8 8 1.8 0 1.5 -5.4C1.2 -8.4 1 -11 1 -13.2Z", C.whiteS);
    });
  };

  /* ---------- the water bus ---------- */
  var BUS = "M2 -14.6L88 -14.6C102 -14.8 113 -16.6 122 -19.4C119 -11 113.4 -4 106 0L9 0C4 0 2 -3 1.6 -8Z";
  function drawBus() {
    var i, wall = K.MAT.pale[0], wallS = K.MAT.pale[1];
    // the saloon and its glass, with the raked front window
    F("M12 -14L12 -28L88 -28Q90 -28 91.2 -26L98 -14Z", wall); F("M77 -14L77 -28L88 -28Q90 -28 91.2 -26L98 -14Z", wallS);
    for (i = 0; i < 5; i++) { E.rect(16 + i * 12.4, -23.8, 9.6, 7, i === 1 ? C.warm : C.glassS, 1.5); if (i !== 1) F("M" + (19.6 + i * 12.4) + " -23.8h3.4l-2 7h-3.4Z", C.glass); }
    F("M80 -23.8L87.4 -23.8Q88.8 -23.8 89.5 -22.6L92.6 -16.8L80 -16.8Z", C.navy);
    // the open top deck's side, the wheelhouse, the saloon's roof
    E.rect(14, -33.6, 42, 6, C.whiteS, 1.5);
    F("M58 -28L58 -36L76 -36Q77.6 -36 78.4 -34.6L82 -28Z", C.white); F("M69.8 -28L69.8 -36L76 -36Q77.6 -36 78.4 -34.6L82 -28Z", C.whiteS);
    E.rect(60.6, -34, 8, 5, C.glassS, 1); F("M71 -34L75.4 -34L78.2 -29L71 -29Z", C.navy); E.rect(56, -38, 22.6, 3, C.steel, 1.5);
    E.rect(8, -29.8, 82, 3.2, C.white, 1.6); E.rect(12, -26.6, 77, 1.6, wallS);
    // the hull: white, one blue band, the side near the water in shade
    F(BUS, C.white);
    E.clip(BUS, function () {
      var band = "M0 -10.4L88 -10.4C102 -10.6 112 -12 124 -15L124 -9C112 -5.8 102 -4.4 88 -4.4L0 -4.4Z", bow = "M98 -22L124 -22L124 2L88 2C96 -4 98 -10 98 -22Z";
      E.rect(0, -4.4, 124, 5, C.whiteS); F(band, C.steel); E.clip(bow, function () { F(bow, C.whiteS); F("M80 -4.4L88 -4.4C102 -4.4 112 -5.8 124 -9L124 2L80 2Z", wallS); F(band, C.navy); });
    });
  }
  function lens(x, y, w, h, col) { if (w <= 0) return; var g = E.ctx; g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - h, x + w, y); g.quadraticCurveTo(x + w / 2, y + h, x, y); g.fill(); }
  /* K.waterBus(x, y, k, t): the water bus going to the right, 122 x 38 at k 1, with its wake. (x, y) = the stern at the waterline, y the water, t = seconds.
     Its wake reaches 110 to the left. The foam lies still on the water at the boat's 92.5 units a second, and all of it repeats exactly every 40 s */
  K.waterBus = function (x, y, k, t) {
    // the pieces of foam grow and die by getting thicker and thinner, never as dots
    var foam = mix(C.mark, C.white, .72), pale = mix(C.sea, C.mark, .7), deep = mix(C.sea, C.steel, .45), i, u, e, bob = .7 * Math.sin(t * 2 * PI * 9 / 40);
    E.at(x, y, k, 0, function () {
      lens(-6, 1.2, 122, 5, deep);                                                                          // its foot: the dark water it presses down
      for (i = 0; i < 4; i++) { u = E.mod(t * 32 / 40 + i / 4, 1); e = Math.sin(PI * Math.pow(u, .6)); lens(2 - 92.5 * 1.25 * u - 11 * e, 1 + (i % 2) * 4.4, 12 + 22 * e, 3.4 * e, i % 2 ? pale : foam); }
    });
    E.put(kept("bus", [0, -40, 124, 42], k, drawBus), x, y + bob * k, k);
    E.at(x, y, k, 0, function () {
      lens(-58, 1, 112, 3.6, foam); lens(40, 1, 60, 2.6, pale);
      var s = 1 + .12 * Math.sin(t * 2 * PI * 20 / 40);                                                     // the bow's wave, swelling a little
      E.at(110, 1.6, s, 0, function () { F("M12 .8C7 .4 3 -3.4 -2 -4.2C-8 -4.8 -17 -1.4 -32 .4C-18 2.8 2 3 12 .8Z", foam); });
    });
  };

  /* ---------- the small ship on the map ---------- */
  var SHIP = "M0 -10C1.7 -7.8 2.6 -5.2 2.6 -2.4L2.6 8.4Q2.6 10 1.2 10L-1.2 10Q-2.6 10 -2.6 8.4L-2.6 -2.4C-2.6 -5.2 -1.7 -7.8 0 -10Z";
  function drawShip(rot) {
    // everything in map units: 20 long, 5.2 wide (6.2 at the bridge), the bow up
    E.at(1.5 * Math.cos(rot) + .8 * Math.sin(rot), .8 * Math.cos(rot) - 1.5 * Math.sin(rot), 1, 0, function () { F(SHIP, mix(C.sea, C.navy, .3)); });                                  // its own outline on the water, thrown to the right and down whatever its heading
    F(SHIP, C.white);
    F("M0 -10C1.7 -7.8 2.6 -5.2 2.6 -2.4L2.6 8.4Q2.6 10 1.2 10L.9 10L.9 -3C.9 -6 .6 -8 0 -10Z", C.whiteS);
    F("M0 -7.4C1.05 -6 1.55 -4.6 1.55 -3L1.55 4.8L-1.55 4.8L-1.55 -3C-1.55 -4.6 -1.05 -6 0 -7.4Z", C.steel);
    [K.MAT.cream, K.MAT.sage, K.MAT.clay].forEach(function (m, i) { E.rect(-1.55, -3.6 + i * 2.6, 3.1, i < 2 ? 2.65 : 2.4, m[0]); E.rect(.35, -3.6 + i * 2.6, 1.2, i < 2 ? 2.65 : 2.4, m[1]); });   // three rows of containers, close together
    E.rect(-3.1, 4.6, 6.2, 2.8, C.white, .5); F("M1.5 4.6L2.6 4.6Q3.1 4.6 3.1 5.1L3.1 6.9Q3.1 7.4 2.6 7.4L1.5 7.4Z", C.whiteS); E.rect(-2.5, 4.6, 5, 1.3, C.navy, .4); E.circ(0, 8.7, .85, C.navy);
  }
  /* K.ship(x, y, k, heading): the small cargo ship on the map, seen from above. (x, y) = its middle, k 1 = 20 long, so in map units call it with k 1 inside
     the map's own scale. It points straight up unless a heading (direction of travel) is given. Its two short wake marks are part of the drawing */
  K.ship = function (x, y, k, heading) {
    var rot = heading === undefined ? 0 : heading + PI / 2; if (k === undefined) k = 1;
    E.at(x, y, k, rot, function () { F("M-2.2 8.6C-3.6 11.4 -5.4 15.6 -5.8 20.6C-3.4 17.4 -1.6 13.6 -.9 9.6Z", C.mark); F("M2.2 8.6C3.6 10.8 5 13.8 5.5 17.8C3.2 15.6 1.6 12.8 .9 9.6Z", C.mark); drawShip(rot); });
  };
})(window);
