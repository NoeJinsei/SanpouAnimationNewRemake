/* The firm's six kinds of vehicle in the film's manner, one matching set, all at one scale: 33.7 units = 1 m along (the film's 4 t truck, 290 units, is 8.6 m).
     van   light one-box van      116 long   3.4 m        t2  2 t box truck      204   6.0 m        t3  3 t wing truck   236   7.0 m
     t4    4 t wing truck         290        8.6 m (K.truck itself)              t7  7 t wing truck   334   9.9 m        t13  13 t wing truck, four axles   404   12.0 m
   W.draw(kind, x, y, k, o): (x, y) = the rear end on the ground, it faces right.
     o.dist, o.speed as for K.truck | o.doors 0..1 rear doors swung open | o.wing 0..1 the near wing raised | o.inside(fn) what is seen on the bed then | o.gate = height of a tail lift's platform above the ground (null: folded), o.gateLoad(fn)
     o.plain = a customer's vehicle: other colours, no name | o.flip: it faces left (only with plain), x is then its front end at the left */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, KV = root.KV, mix = E.mix, R = E.rect, F = E.fill, O = E.circ, W = root.W = {}, TAU = Math.PI * 2;
  var T0 = KV.TONES.day;
  /* a customer's vehicle: sage green cab, pale grey box */
  var P0 = {}; Object.keys(T0).forEach(function (n) { P0[n] = T0[n]; });
  P0.cab = "#3b7f74"; P0.cabS = "#28605d"; P0.cabL = "#8cc3b0"; P0.door = "#478d80"; P0.low = "#2f6d66"; P0.rail = "#4a5f7d"; P0.railL = "#a9b9cf"; P0.white = "#eef1f5"; P0.shade = "#b9c3d6"; P0.frame = "#1b2a44"; P0.frameL = "#3a4d6e";

  W.SPEC = {
    t2: { L: 204, H: 116, ck: .82, box: 137, bot: 34, rear: [34], hinges: 0, defl: 0 },
    t3: { L: 236, H: 125, ck: .87, box: 163, bot: 36, rear: [42], hinges: 2, defl: 0 },
    t7: { L: 334, H: 148, ck: 1.03, box: 247, bot: 40, rear: [58], hinges: 4, defl: 1 },
    t13: { L: 404, H: 154, ck: 1.09, box: 314, bot: 38, rear: [40, 82], front2: 268, hinges: 5, defl: 1 },
    /* a customer's articulated lorry, 18 m: the box is the trailer */
    semi: { L: 606, H: 156, ck: 1.12, box: 490, bot: 42, rear: [44, 86], front2: 456, hinges: 0, defl: 1, semi: 1 }
  };
  W.size = function (n) { return n === "van" ? [118, 72] : n === "t4" ? [290, 140] : [W.SPEC[n].L, W.SPEC[n].H]; };

  function wheel(x, r, rear, dist) { E.at(x, -r, r / 18.5, 0, function () { E.at(0, 0, 1, (dist || 0) / r % TAU, function () { KV.wheel(rear, 0); }); }); E.at(x, 0, r / 18.5, 0, function () { KV.tyreLight(0); }); }

  function chassis(S, T, r) {
    var a = S.box, y = -S.bot, i, x0 = S.rear[S.rear.length - 1] + r + 9, x1 = S.front2 && !S.semi ? S.front2 - r - 9 : S.semi ? S.front2 - 150 : S.L - 52 * S.ck - r - 18, w = x1 - x0;
    S.rear.forEach(function (x) { F(KV.band(x, -r, 0, r * 1.28, 190, 350), T.frame); }); if (S.front2) F(KV.band(S.front2, -r, 0, r * 1.28, 190, 350), T.frame);
    R(0, y - 2, a + (S.semi ? 0 : 20), 11, T.frame); R(3, y + 1.4, a - 4, 2.4, T.frameL);
    R(-3, y + 13, 18, 5, T.steel, 2); R(-3, y + 13, 18, 2, T.steelL, 1); R(4, y + 6, 5, 9, T.frame);
    if (w > 30) {
      R(x0, y + 8, w, 12, mix(T.frame, T.rail, .4));
      var tank = Math.min(46, w * .4), g0 = x0, g1 = x1 - tank - (w > 70 ? 32 : 6);
      if (g1 - g0 > 14) { for (i = 0; i <= Math.round((g1 - g0) / 34); i++) R(g0 + 4 + i * ((g1 - g0 - 12) / Math.max(1, Math.round((g1 - g0) / 34))), y + 8, 4, 18, T.frame); R(g0, y + 10, g1 - g0, 4, T.steelL, 2); R(g0, y + 20, g1 - g0, 4, T.steelL, 2); R(g0, y + 22.4, g1 - g0, 1.6, T.steel, .8); }
      if (w > 70) { R(x1 - tank - 28, y + 8, 24, 18, T.rail, 2.5); R(x1 - tank - 28, y + 8, 24, 4, T.frameL, 2); R(x1 - tank - 19, y + 15, 7, 4, T.steel, 1.5); }
      if (S.semi) { R(x1 + 20, y + 8, 8, 32, T.frame); R(x1 + 14, 0 - 5, 20, 5, T.steelS, 1.5); }
      else { R(x1 - tank, y + 8, tank, 19, T.steel, 6); R(x1 - tank + 2, y + 8, tank - 4, 5, T.steelL, 3); R(x1 - tank + 3, y + 22, tank - 6, 5, T.steelS, 3); [.2, .72].forEach(function (q) { R(x1 - tank + tank * q, y + 6, 4, 22, T.frame); }); }
    }
  }

  function wallAt(a, top, bot, T) { return "M0 " + (-top + 2.5) + "A2.5 2.5 0 0 1 2.5 " + -top + "H" + (a - 4) + "A4 4 0 0 1 " + a + " " + (-top + 4) + "V" + (-bot - 2.5) + "A2.5 2.5 0 0 1 " + (a - 2.5) + " " + -bot + "H2.5A2.5 2.5 0 0 1 0 " + (-bot - 2.5) + "Z"; }
  function names(S, T, a, y0, y1) {
    var h = y1 - y0, s = Math.min(h * .54, (a - 24) / 4.55), m = a * .478, big = s; if (S.plain) return;
    E.text("三豊運輸", m, y0 + h * .35, big, C.navy, 70); E.text("SANPOU", m + 1, y0 + h * .35 + big * .8, big * .375, C.navy, 420);
  }
  /* the box: navy frame, the white side; a wing truck has the joint of the wing with its hinges and latches, a box truck plain panels with a narrow riveted joint */
  function box(S, T, o) {
    var a = S.box, top = S.H, bot = S.bot, wing = S.hinges, split = bot + (top - bot) * .28, up = o.wing || 0, sh = a * .052 + 1.5, i;
    var st = bot + (split - bot) * .84, sb = bot + (split - bot) * .42;
    if (up) {
      /* the near wing raised: the bed open from end to end */
      R(0, -top, a, top - bot, mix(T.rail, C.ink, .1)); R(5, -top + 7, a - 10, top - bot - 12, E.vgrad(-top, -bot, [[0, "#6f83ab"], [.35, "#aab8d2"], [1, "#d6ddea"]]));
      for (i = 1; i < Math.round(a / 52); i++) R(5 + i * (a - 10) / Math.round(a / 52) - 1.5, -top + 7, 3, top - bot - 12, "#8f9dbd");
      R(5, -bot - 7, a - 10, 5, T.boxFloor || C.boxS); R(5, -bot - 7, a - 10, 1.8, C.box);
      E.at(0, -bot - 7, 1, 0, function () { if (o.inside) o.inside(a); });
      R(0, -top, 7, top - bot, T.rail); R(0, -top, 2, top - bot, T.railL); R(a - 7, -top, 7, top - bot, T.rail);
      /* the side gate folded down: its white inner face hangs under the bed */
      R(6, -bot - 2, a - 12, 13, T.shade); R(6, -bot - 2, a - 12, 2.4, T.white); R(6, -bot + 7, a - 12, 4, T.ver);
      /* the wing seen from its edge, high over the roof, on its two arms */
      var y = -top - 34 * up; [18, a - 22].forEach(function (x) { E.line([[x, -top + 3], [x + 3, y + 7]], T.steelS, 5); E.line([[x - 1, -top + 3], [x + 2, y + 7]], T.steelL, 1.6); });
      R(-2, y, a + 4, 9, T.white, 2); R(-2, y + 5.4, a + 4, 3.6, T.shade, 1); R(-2, y - 3, a + 4, 5, T.rail, 1.6); R(-2, y - 3, a + 4, 1.8, T.railL, 1);
      R(0, -top - 2, a, 7, T.rail, 1.5); R(0, -top - 2, a, 2.2, T.railL, 1);
      return;
    }
    E.clip(wallAt(a, top, bot), function () {
      R(0, -top, a, top - bot, T.rail); R(0, -top, a, 2.2, T.railL); R(0, -top, 1.8, top - bot, mix(T.rail, T.railL, .6));
      R(4.6, -top + 5.4, a - 9, top - bot - 11, T.white); if (wing) { R(4.6, -top + 5.4, a - 9, 2.6, T.shade); R(4.6, -split - 2.4, a - 9, 2.4, mix(T.shade, T.rail, .3)); }
      R(a - sh - 4.4, -top + 5.4, sh, top - bot - 11, T.shade);
      if (!wing) { for (i = 1; i < Math.round(a / 40); i++) { var x = i * a / Math.round(a / 40); R(x - .8, -top + 5.4, 1.6, top - bot - 11, mix(T.white, T.shade, .5)); } }
      R(4.6, -bot - 8.4, a - 9 - sh, 2.4, mix(T.white, T.shade, .75));
      R(4.6, -st, a - 9, st - sb, S.plain ? mix(T.cab, T.white, .35) : T.ver); R(a - sh - 4.4, -st, sh, st - sb, S.plain ? T.cab : T.verS);
    });
    if (wing) for (i = 0; i < wing; i++) { var h = a * (i + .5) / wing; R(h - 3, -top + 1, 6, 6, T.rail, 1.2); R(h - 3, -top + 1, 6, 2, T.railL, 1); R(h - 2.6, -split - 5.4, 5.2, 8.4, T.steelS, 1.2); R(h - 2.6, -split - 5.4, 5.2, 2.6, T.steelL, 1.2); }
    var n = Math.max(2, Math.round(a / 90)); for (i = 0; i <= n; i++) R(10 + (a - 28) * i / n, -bot - 4.6, 8, 3, KV.AMBER, 1.2);
    names(S, T, a, -top + 7, -Math.max(split, st + 2));
  }

  function rearEnd(S, T, o) {
    var y = -S.bot, h = S.H - S.bot, i;
    E.at(0, 0, 1, 0, function (g) { g.translate(0, 40 - S.bot); g.scale(1, 1); if (o.doors) { g.translate(0, -40); g.scale(1, (S.H - 3) / 137); } else g.translate(0, 0); if (o.doors) KV.doors(T, o.doors); });
    if (!o.doors) { R(-4.6, -S.H + 4, 5, h - 7, T.shade); R(-4.6, -S.H + 4, 1.6, h - 7, T.white); [.14, .5, .84].forEach(function (q) { R(-5.6, -S.H + 2 + h * q, 6.4, 5, T.steelS, 1); }); }
    R(-3.6, y + 3, 7, 9, KV.RED, 1.6); R(-3.6, y + 11, 7, 3.4, KV.AMBER, 1.2);
  }
  /* the tail lift: two arms from under the bed and a flat platform behind the truck. up = the platform's height above the ground */
  function gate(S, T, o) {
    if (o.gate === undefined) return; if (o.gate === null) { R(-9, -S.bot - 44, 6, 48, T.steel, 1.5); R(-9, -S.bot - 44, 2, 48, T.steelL, 1); return; }
    var y = -o.gate, p = [34, -S.bot + 9], L = 62;
    E.line([[p[0], p[1]], [-4, y + 3]], T.steelS, 6, "butt"); E.line([[p[0], p[1] - 6], [-4, y - 3]], T.steel, 4, "butt"); O(p[0], p[1], 4.4, T.frame); O(p[0], p[1], 1.8, T.steelL);
    F("M-2 " + (y - 4) + "V" + (y + 5) + "H" + (-L + 10) + "L" + -L + " " + (y + .6) + "V" + (y - .8) + "Z", T.steel); R(-L, y - 2.6, L - 2, 2.6, T.steelL, 1); R(-12, y - 2, 6, 6, C.fork, 1); R(-L + 6, y + 1, 9, 2.4, C.verS, 1);
    if (o.gateLoad) E.at(-L + 1, y - 2.6, 1, 0, function () { o.gateLoad(); });
  }

  function truck(name, x, y, k, o) {
    var S = Object.create(W.SPEC[name]), T = o.plain ? P0 : T0, r = Math.min(20, 18.5 * S.ck), ck = S.ck, cx = S.L - 290 * ck; S.plain = o.plain;
    E.at(o.flip ? x + S.L * k : x, y, k, 0, function (g) {
      R(8, -3, S.L + 2, 8, E.rgba(C.ink, o.shadow === undefined ? .4 : o.shadow), 4);
      chassis(S, T, r); E.at(cx, 0, ck, 0, function () { F("M212 -36V-18.5A26 26 0 0 1 264 -18.5V-36Z", T.frame); R(216, -50, 54, 32, T.frame); R(207, -52, 15, 14, T.frame); R(208, -108, 7, 60, T.frame, 2); R(208, -108, 2.4, 58, T.frameL, 1.2); });
      if (S.semi) { R(S.box - 44, -S.bot - 2, 60, 9, T.frame); }
      box(S, T, o); S.rear.concat(S.front2 && !S.semi ? [S.front2] : []).forEach(function (q) { KV.flap(q - r - 7, -S.bot + 9, S.bot - 14, .06); });
      S.rear.forEach(function (q) { wheel(q, r, true, (o.dist || 0) / k); }); if (S.front2) wheel(S.front2, r, S.semi, (o.dist || 0) / k);
      wheel(cx + 238 * ck, r, false, (o.dist || 0) / k);
      gate(S, T, o); rearEnd(S, T, o);
      E.at(cx, 0, ck, 0, function () {
        /* small trucks have no wind deflector: the cab is cut off at its roof */
        if (S.defl) KV.cab(T); else E.clip("M200 -118.6H222V-122.7H300V10H200Z", function () { KV.cab(T); });
        KV.mirror(T, .05); R(231, -70, 6, 3, KV.AMBER, 1.5);
      });
    }, o.flip);
  }

  /* the light one-box van: upright nose, two big side windows, sliding door, small wheels. White, with the firm's stripe */
  var VAN = "M2 -15V-58Q2.4 -66 8 -69Q12 -71.4 20 -71.6H82Q89 -71.6 92.4 -66L104.6 -43.6Q113.4 -39.6 115.4 -34Q117 -29.6 117 -24V-13Q117 -9 113 -9H6Q2 -9 2 -13Z";
  function van(x, y, k, o) {
    E.at(x, y, k, 0, function () {
      var T = T0, G = "#29477c", GL = "#7fb0d8";
      R(5, -3, 116, 7, E.rgba(C.ink, .4), 3.5); R(8, -14, 102, 9, T.frame, 3);
      F(VAN, T.white);
      E.clip(VAN, function () {
        R(0, -22, 120, 16, mix(T.white, T.shade, .62)); R(0, -73, 100, 3, "#ffffff");
        F("M92 -73L106 -43.6Q118 -39 118 -24V-6H109V-24Q109 -34 102 -39L86 -67V-73Z", T.shade);
        R(0, -29, 120, 6.4, T.ver); R(109, -29, 12, 6.4, T.verS); R(0, -13.4, 120, 6, "#33436f");
        [22, 96].forEach(function (c) { O(c, -11.4, 14.4, T.frame); });
        [38.6, 74.4].forEach(function (c) { R(c, -69, 1.5, 58, "#aeb8cf"); }); R(12, -39.6, 27, 1.6, "#c5cddd");
      });
      /* the windows: rear quarter, sliding door, driver's door, screen from its edge */
      [["M9 -63Q9.4 -65 11.6 -65H34.6V-46H8Z", 0], ["M42.4 -65H70.6V-46H42.4Z", 1], ["M78 -65H85.6Q88 -65 89.2 -62.8L98 -46H78Z", 2]].forEach(function (q) {
        F(q[0], G); E.clip(q[0], function () { var a = [14, 48, 80][q[1]]; E.poly([[a + 9, -66], [a + 16, -66], [a + 6, -45], [a - 1, -45]], GL); E.poly([[a + 19, -66], [a + 21.6, -66], [a + 11.6, -45], [a + 9, -45]], GL); if (q[1] === 2) { F("M79 -45V-53Q79 -56 82 -56H84Q87 -56 87.4 -53L88 -45Z", T.in); E.line([[92.6, -51], [94.6, -46]], T.in, 2.2); } });
      });
      F("M90.4 -67.4Q93 -65.4 94 -63.4L103.8 -45.4Q105.6 -44.6 101.6 -44.4L90 -65.6Z", GL);
      R(35, -40.6, 6.4, 2.6, "#8391b2", 1.3); R(77.6, -40.6, 6.4, 2.6, "#8391b2", 1.3);
      F("M96.6 -52H101.4Q104 -52 104 -49.4V-43.6Q104 -41.4 101.8 -41.4H98.8Q96.6 -41.4 96.6 -43.6Z", T.frame);                                                       // mirror
      F("M108.6 -36.6Q114 -34.4 115.4 -30H107Q106 -34 108.6 -36.6Z", T.frame); F("M110 -35Q113.6 -33.2 114.8 -31H109Z", "#fff6dc");                                                   // head lamp
      R(2, -45, 4, 14.4, KV.RED, 1.4); R(2, -36, 4, 3, KV.AMBER, 1); R(107, -19, 11, 4, T.frame, 1.6); R(0, -19, 6, 4, T.frame, 1.6);
      E.text("三豊運輸", 56.4, -34.8, 6.9, C.navy, 60);
      wheel(22, 11.4, false, (o.dist || 0) / k); wheel(96, 11.4, false, (o.dist || 0) / k);
    });
  }

  W.draw = function (name, x, y, k, o) {
    k = k || 1; o = o || {}; if (name === "van") return van(x, y, k, o); if (name === "t4") { return K.truck(x, y, k, { live: true, dist: o.dist, door: o.doors || 0 }); } truck(name, x, y, k, o);
  };

  /* the six single drawings: one height for all, so that shown at one height they are true to each other */
  ["van", "t2", "t3", "t4", "t7", "t13"].forEach(function (n) {
    var s = W.size(n); root.Art.pic("work-vehicle-" + n, { w: s[0] + 26, h: 172, alpha: true, draw: function () { root.Art.at(1, 13, 164, function () { W.draw(n, 0, 0, 1); }); } });
  });
  root.Art.pic("_set", { w: 1620, h: 480, draw: function () { R(0, 0, 1620, 480, "#e9eef6"); root.Art.at(1, 0, 0, function () { [["van", 30, 200], ["t2", 190, 200], ["t3", 430, 200], ["t4", 700, 200], ["t7", 30, 440], ["t13", 400, 440]].forEach(function (q) { W.draw(q[0], q[1], q[2], 1); }); W.draw("semi", 860, 440, 1, { plain: true }); W.draw("t2", 1100, 200, 1, { plain: true, flip: true }); W.draw("t3", 1370, 200, 1, { gate: 20 }); }); } });
})(window);
