/* The hill between the yard and the expressway (K.M.HILL): a wooded mountain cut open like a model. Outside: forest, a slope held by concrete frames, a portal on each side. Inside: the
   folded ground with a fault through it, a quiet lake under the ground, two fossils; and the lit tunnel the four trucks drive through.
   S.tunnel(t) is drawn over scenes 02 and 03 and behind the trucks; S.tunnelFront(t) over the trucks: the lamps' light and the near leg of each portal.
   The hill hides x = 4000, where one scene's picture is changed for the next. The road comes in at the height of the yard's (838 to 876) and leaves on the deck (K.deck), on a drawn abutment. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, mix = E.mix, R = E.rect, O = E.circ, S = root.F2S = root.F2S || {}, JOBS = root.F2W = root.F2W || [];
  var CROWN = 668, FLOOR = 838, KERB = 876, IN = 3508, OUT = 4492;      /* the tube; its two mouths */
  var LAMP0 = 3570, LAMPS = 8, STEP = 123;      /* the lamps, one to a segment of the lining */

  /* ---------- tools ---------- */
  function through(p) { var d = "", i, a, b, c, e; for (i = 0; i + 1 < p.length; i++) { a = p[i - 1] || p[i]; b = p[i]; c = p[i + 1]; e = p[i + 2] || c; d += "C" + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(function (v) { return v.toFixed(1); }).join(" "); } return d; }
  function open(p) { return "M" + p[0] + through(p); }
  function closed(l, r) { r = r.slice().reverse(); return "M" + l[0] + through(l) + "L" + r[0] + through(r) + "Z"; }
  function shift(p, d) { return p.map(function (q) { return [q[0] + d, q[1]]; }); }
  function at(p) { var f = E.track(p.map(function (q) { return [q[1], q[0]]; }).sort(function (a, b) { return a[0] - b[0]; })); return function (y) { return f(y)[0]; }; }

  /* ---------- the outline: the slopes (from the top down), and inside them the edge of the cut ---------- */
  var SL = [[3812, -340], [3764, -190], [3706, -20], [3676, 90], [3640, 196], [3590, 296], [3566, 392], [3536, 480], [3520, 566], [3500, 650], [3496, 720]];
  var SR = [[4192, -340], [4240, -180], [4284, -10], [4318, 100], [4366, 196], [4406, 292], [4430, 392], [4462, 476], [4480, 566], [4500, 650], [4504, 720]];
  var CL = [[3880, -340], [3848, -200], [3780, -30], [3756, 78], [3738, 190], [3680, 300], [3660, 396], [3620, 486], [3608, 574], [3572, 640], [3548, 700], [3530, 880], [3512, 960], [3476, 1060], [3440, 1180]];
  var CR = [[4126, -340], [4156, -196], [4208, -16], [4240, 92], [4268, 196], [4324, 300], [4346, 400], [4384, 480], [4394, 572], [4430, 640], [4446, 700], [4462, 880], [4468, 960], [4480, 1060], [4496, 1180]];
  var slopeL = at(SL), slopeR = at(SR), cutL = at(CL), cutR = at(CR);

  /* ---------- the ground inside: four strata of one family, slate blue (deeper toward the top), one narrow band of quiet clay (it must stay weaker than the vermilion on the trucks), muted teal and navy, folded up toward the middle. top(x) = where a layer begins ---------- */
  var EARTH = { soil: "#59505f", high: "#4a679c", slate: "#5d7db0", clay: "#a0766a", teal: "#2f7f8e", rock: "#2e4a80" };
  function fold(y, a, b, p) { return function (x) { var u = (x - 3970) / 500; return y - a * Math.cos(u * 1.75) + b * Math.sin(u * 5.2 + p); }; }
  var BED = [
    { c: EARTH.high, top: fold(-900, 0, 0, 0) },
    { c: EARTH.slate, top: fold(-6, 150, 9, .9) },
    { c: EARTH.clay, top: fold(296, 126, 9, .7) },
    { c: EARTH.teal, top: fold(350, 120, 9, 1.5) },
    { c: EARTH.rock, top: fold(662, 88, 8, 3.3) }
  ];
  function band(f, g, col) { var c = E.ctx, x; c.fillStyle = col; c.beginPath(); c.moveTo(3400, f(3400)); for (x = 3420; x <= 4600; x += 20) c.lineTo(x, f(x)); if (typeof g === "number") { c.lineTo(4600, g); c.lineTo(3400, g); } else for (x = 4600; x >= 3400; x -= 20) c.lineTo(x, g(x)); c.closePath(); c.fill(); }
  function low(f, d) { return function (x) { return f(x) + d; }; }
  /* a long flat lens inside a layer, following its fold */
  function lens(f, x0, x1, d, h, col) { var a = [], b = [], i, u, x; for (i = 0; i <= 8; i++) { u = i / 8; x = x0 + (x1 - x0) * u; a.push([x, f(x) + d - h * .5 * Math.pow(Math.sin(Math.PI * u), .7)]); b.push([x, f(x) + d + h * .5 * Math.pow(Math.sin(Math.PI * u), .7)]); } E.fill(closed(a, b), col); }
  /* a boulder: three tones, no two alike */
  function stone(x, y, w, h, col, s) {
    var r = E.rng(s), i, n = 7, p = [], a; for (i = 0; i < n; i++) { a = i / n * 6.283 + .3 * r(); p.push([x + Math.cos(a) * w * (.44 + .1 * r()), y + Math.sin(a) * h * (.44 + .1 * r())]); }
    var d = "M" + mid(p[0], p[n - 1]); for (i = 0; i < n; i++) d += "Q" + p[i] + " " + mid(p[i], p[(i + 1) % n]); d += "Z"; function mid(u, v) { return (u[0] + v[0]) / 2 + " " + (u[1] + v[1]) / 2; }
    E.fill(d, col); E.clip(d, function () { O(x - w * .16, y - h * .3, w * .46, mix(col, C.white, .2), h * .36); O(x + w * .42, y + h * .4, w * .5, mix(col, C.ink, .2), h * .5); });
  }
  function layers(dy) {
    BED.forEach(function (b, i) {
      var n = BED[i + 1], f = low(b.top, dy); band(f, 1300, b.c); if (i) band(f, low(f, 7), mix(b.c, C.white, .22)); if (n) band(low(n.top, dy - 13), low(n.top, dy + 1), mix(b.c, C.ink, .2));
    });
    var h = low(BED[0].top, dy + 640), s = low(BED[1].top, dy), c = low(BED[2].top, dy), g = low(BED[3].top, dy), r = low(BED[4].top, dy);
    [[h, 3800, 4010, 0, 26, EARTH.high, .1], [h, 3960, 4170, 66, 22, EARTH.high, -.14], [s, 3780, 3980, 74, 26, EARTH.slate, .12], [s, 3970, 4230, 128, 24, EARTH.slate, -.13], [s, 3700, 3880, 186, 20, EARTH.slate, -.12], [s, 4180, 4330, 214, 20, EARTH.slate, .12],
     [c, 3770, 4000, 34, 11, EARTH.clay, -.12], [c, 4060, 4270, 26, 11, EARTH.clay, .12],
     [g, 3630, 3830, 62, 24, EARTH.teal, .12], [g, 3870, 4040, 236, 20, EARTH.teal, -.15], [g, 3600, 3760, 214, 20, EARTH.teal, -.15], [g, 4260, 4420, 74, 20, EARTH.teal, .12],
     [r, 3700, 3960, 58, 20, EARTH.rock, .1], [r, 3560, 3760, 330, 24, EARTH.rock, .1], [r, 3850, 4150, 350, 26, EARTH.rock, -.16], [r, 4220, 4460, 326, 22, EARTH.rock, .1]].forEach(function (q) { lens(q[0], q[1], q[2], q[3], q[4], mix(q[5], q[6] > 0 ? C.white : C.ink, Math.abs(q[6]))); });
  }
  /* the fault: right of this line all layers lie 34 lower */
  var FAULT = [[4262, -340], [4236, -60], [4216, 60], [4190, 210], [4158, 330], [4130, 470], [4096, 600], [4084, 680]];

  /* ---------- fossils: an ammonite, its coil and its ribs ---------- */
  function ammonite(x, y, r, rot, col) {
    var hi = mix(col, C.white, .34), lo = mix(col, C.ink, .3), c = E.ctx, i, a, q;
    function p(a, k) { var s = r * Math.pow(.79, a / 1.05) * k; return [Math.cos(-a) * s, Math.sin(-a) * s]; }
    E.at(x, y, 1, rot, function () {
      c.lineCap = "round"; c.lineJoin = "round";
      c.fillStyle = hi; c.beginPath(); for (a = 0; a <= 6.6; a += .15) { q = p(a, 1); c[a ? "lineTo" : "moveTo"](q[0], q[1]); } c.lineTo(0, 0); c.closePath(); c.fill();
      c.beginPath(); q = p(0, 1); c.ellipse(q[0] - r * .17, q[1] + 2, r * .17, r * .1, 0, 0, 6.29); c.fill();
      c.strokeStyle = lo; c.lineWidth = Math.max(3, r * .085); c.beginPath(); for (a = 6.1; a <= 17; a += .2) { q = p(a, 1); c[a > 6.1 ? "lineTo" : "moveTo"](q[0], q[1]); } c.stroke();
      c.lineWidth = Math.max(3, r * .07); c.strokeStyle = col; for (i = 1; i < 19; i++) { a = i * .33; var u = p(a, .93), w = p(a + .1, .7); c.beginPath(); c.moveTo(u[0], u[1]); c.lineTo(w[0], w[1]); c.stroke(); }
    });
  }
  /* a fossil fern leaf */
  function fern(x, y, l, rot, col) { E.at(x, y, 1, rot, function () { var i, u, h; E.line([[0, 0], [l, 0]], col, 4); for (i = 1; i < 9; i++) { u = i / 9; h = l * .24 * Math.sin(Math.PI * Math.min(1, u * .8 + .16)); E.line([[l * u, 0], [l * u + h * .62, -h]], col, 4.5); E.line([[l * u, 0], [l * u + h * .62, h]], col, 4.5); } }); }

  /* ---------- the water: a stream under the ground, its fall, and the lake it fills: a hall that is high where the water falls and runs out low to the right ---------- */
  var CAVE = [[4040, 502], [4046, 452], [4080, 412], [4136, 396], [4194, 412], [4240, 446], [4290, 466], [4334, 482], [4340, 508], [4306, 532], [4226, 546], [4126, 550], [4060, 534]];
  var GUT = [[3700, 398], [3760, 390], [3830, 404], [3900, 390], [3980, 402], [4050, 424], [4076, 440]];
  function ring(p) { var n = p.length, d = "M" + p[0], i; for (i = 0; i < n; i++) { var a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; d += "C" + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(function (v) { return v.toFixed(1); }).join(" "); } return d + "Z"; }
  var W0 = "#1c83a6", W1 = "#46b3c9", W2 = "#bfe6ea", DARK = "#1d3363", POOL = 502, DRIP = [4146, 450];
  function water() {
    var cave = ring(CAVE), i;
    E.line(open(GUT), mix(EARTH.teal, C.ink, .3), 42); E.fill(ring(CAVE.map(function (q) { return [q[0] + (q[0] - 4184) * .06, q[1] + (q[1] - 484) * .13]; })), mix(EARTH.teal, C.ink, .3));
    E.line(open(GUT), DARK, 28); E.fill(cave, DARK);
    E.line(open(GUT.map(function (q) { return [q[0], q[1] + 8]; })), W0, 12); E.line(open(GUT.map(function (q) { return [q[0], q[1] + 4]; })), W1, 5);
    O(3696, 400, 20, DARK, 17); O(3696, 408, 17, W0, 8);
    E.clip(cave, function () {
      /* its far wall, two hanging stones and a small one, and the still water that mirrors the light of the fall */
      E.fill("M4030 600V470C4060 446 4096 452 4130 470C4176 492 4240 486 4340 492V600Z", "#274478");
      [[DRIP[0], 386, 15, DRIP[1] - 386, "#4d6da3"], [4176, 396, 10, 36, "#3f5d93"], [4252, 440, 11, 32, "#48679d"]].forEach(function (q) { E.fill("M" + (q[0] - q[2]) + " " + q[1] + "C" + (q[0] - q[2] * .45) + " " + (q[1] + q[3] * .5) + " " + (q[0] - 3.4) + " " + (q[1] + q[3] * .7) + " " + (q[0] - 2.6) + " " + (q[1] + q[3] - 3) + "Q" + q[0] + " " + (q[1] + q[3] + 1) + " " + (q[0] + 2.6) + " " + (q[1] + q[3] - 3) + "C" + (q[0] + 3.4) + " " + (q[1] + q[3] * .7) + " " + (q[0] + q[2] * .45) + " " + (q[1] + q[3] * .5) + " " + (q[0] + q[2]) + " " + q[1] + "Z", q[4]); });
      R(4030, POOL, 320, 90, W0); R(4030, POOL, 320, 4, W2); R(4030, POOL + 4, 320, 10, W1); R(4030, POOL + 30, 320, 60, mix(W0, DARK, .28));
    });
  }
  /* what moves in it: the fall, the marks that run with the stream and ride on the pool */
  function waterLive(t) {
    var i, u, x, f = E.track(GUT.map(function (q) { return [q[0], q[1]]; }));
    for (i = 0; i < 5; i++) { u = E.mod(t * .14 + i / 5, 1); x = 3706 + 330 * u; E.line([[x, f(x)[0] + 6], [x + 9, f(x + 9)[0] + 6], [x + 18, f(x + 18)[0] + 6]], E.rgba(W2, .9 * Math.min(1, Math.sin(Math.PI * u) * 3)), 3.4); }
    E.fill("M4066 434C4080 434 4090 442 4092 462L4094 " + (POOL + 3) + "H4072L4072 470C4072 456 4070 448 4062 446Z", W1);
    E.clip("M4066 434C4080 434 4090 442 4092 462L4094 " + (POOL + 3) + "H4072L4072 470C4072 456 4070 448 4062 446Z", function () { for (i = 0; i < 6; i++) { u = E.mod(t * 1.15 + i / 6 + (i % 2) * .09, 1); R(4075 + (i % 3) * 6, 428 + 96 * u * (.5 + .5 * u), 3.4, 22, W2, 1.7); } });
    for (i = 0; i < 3; i++) { u = E.mod(t * .5 + i / 3, 1); E.ctx.globalAlpha = 1 - u; K.mark(4083 - 14 - 34 * u, POOL + 4 + 3 * u, 28 + 68 * u, W2); E.ctx.globalAlpha = 1; }
    K.mark(4196 + 9 * Math.sin(t * .9), POOL + 21, 58, W1); K.mark(4250 - 8 * Math.sin(t * .8 + 1), POOL + 10, 44, W2);
    /* a drop from the longest stone, every 2.6 s */
    u = E.mod(t, 2.6); if (u < .32) O(DRIP[0], DRIP[1] + 2 + 480 * u * u, 2.6, W2, 3.6); else if (u < 1.2) { var v = (u - .32) / .88; E.ctx.globalAlpha = 1 - v; K.mark(DRIP[0] - 8 - 20 * v, POOL + 3, 16 + 40 * v, W2); E.ctx.globalAlpha = 1; }
  }

  /* ---------- the forest on the slopes ---------- */
  /* The wood stands on ledges: [y of the ledge, how far it stands out from the slope, its trees: [place from its outer end (0) to the cut (1), size, kind: 0 to 8 broadleaf, 10 to 12 conifer]], top to bottom */
  var WOODL = [[-300, 20, [[.5, 96, 10]]], [-236, 36, [[.16, 30, 3], [.6, 104, 12]]], [-140, 16, [[.42, 98, 11], [.86, 24, 1]]], [-72, 38, [[.2, 84, 10], [.62, 33, 0]]], [24, 20, [[.34, 110, 12], [.84, 70, 11]]], [86, 40, [[.16, 31, 4], [.56, 100, 10]]], [184, 18, [[.4, 104, 11], [.86, 26, 3]]], [252, 38, [[.2, 90, 12], [.6, 34, 0]]], [348, 20, [[.34, 108, 10], [.82, 72, 12]]], [414, 34, [[.16, 28, 1], [.6, 92, 11]]], [486, 16, [[.24, 27, 3]]]];
  var WOODR = [[-316, 30, [[.18, 86, 12], [.62, 30, 0]]], [-222, 18, [[.36, 102, 10], [.84, 26, 1]]], [-150, 36, [[.18, 31, 3], [.6, 98, 11]]], [-48, 20, [[.4, 106, 12], [.86, 66, 10]]], [16, 40, [[.18, 90, 11], [.6, 32, 4]]], [118, 18, [[.36, 104, 10], [.84, 25, 3]]], [180, 38, [[.16, 32, 1], [.58, 96, 12]]], [284, 20, [[.34, 108, 11], [.84, 70, 10]]], [344, 40, [[.18, 86, 12], [.58, 33, 0]]], [440, 20, [[.34, 92, 10], [.8, 26, 4]]], [488, 28, [[.2, 27, 3]]]];
  /* one ledge: a grassy step that stands out from the slope and falls a little outward, lit along its outer edge; under it the bank runs back into the slope */
  function ledge(d, q, f, g) {
    var y = q[0], a = g(y) - d * 12, o = f(y) + d * q[1], h = 40 + q[1], v = f(y + h), w = Math.abs(o - a), m = o - d * w * .62, floor = mix(C.treeS, C.treeDS, .5), k = mix(floor, C.tree, d < 0 ? .5 : .3), n = function (x, y) { return x.toFixed(1) + " " + y.toFixed(1); };
    E.fill("M" + n(m - d * w * .3, y - 13) + "C" + n(m, y - 11) + " " + n(o - d * 26, y - 4) + " " + n(o - d * 9, y + 2) + "C" + n(o + d * 4, y + 7) + " " + n(o + d * 4, y + 17) + " " + n(o - d * 5, y + 24) + "C" + n(o - d * 14, y + 32) + " " + n(v + d * 6, y + h * .7) + " " + n(v - d * 3, y + h) + "C" + n(v - d * 24, y + h * .7) + " " + n(m, y + 34) + " " + n(m - d * w * .3, y - 13) + "Z", k);
    E.fill("M" + n(m, y - 11) + "C" + n(m + d * w * .3, y - 9) + " " + n(o - d * 24, y - 4) + " " + n(o - d * 9, y + 2) + "C" + n(o, y + 5) + " " + n(o + d * 2, y + 11) + " " + n(o - d * 1, y + 15) + "C" + n(o - d * 14, y + 6) + " " + n(o - d * 30, y + 3) + " " + n(m, y - 11) + "Z", d < 0 ? mix(C.treeL, C.tree, .15) : mix(C.treeL, C.tree, .5));
    q[2].forEach(function (t) { plant(o + (a - o) * t[0], y + 4 - 17 * t[0], t[1], t[2]); });
  }
  function plant(x, y, h, k) { if (k > 9) K.conifer(x, y, h, k - 10); else K.tree(x, y, h, k); }
  /* the shoulders behind it: the wood goes on over the back of the hill, a little in the air. Two rows of plain trees */
  function shape(x, y, h, k, a, b) {
    var w = h * .19, c = E.ctx; if (k) { O(x, y - h * .42, h * .36, b, h * .42); O(x - h * .07, y - h * .5, h * .27, a, h * .32); return; }
    E.fill("M" + x + " " + (y - h) + "L" + (x + w * .62) + " " + (y - h * .62) + "L" + (x + w * .42) + " " + (y - h * .62) + "L" + (x + w * .88) + " " + (y - h * .32) + "L" + (x + w * .6) + " " + (y - h * .32) + "L" + (x + w * 1.1) + " " + y + "H" + (x - w * 1.1) + "L" + (x - w * .6) + " " + (y - h * .32) + "L" + (x - w * .88) + " " + (y - h * .32) + "L" + (x - w * .42) + " " + (y - h * .62) + "L" + (x - w * .62) + " " + (y - h * .62) + "Z", b);
    E.fill("M" + x + " " + (y - h) + "L" + (x + w * .1) + " " + (y - h * .62) + "L" + (x + w * .02) + " " + (y - h * .3) + "L" + (x + w * .1) + " " + y + "H" + (x - w * 1.1) + "L" + (x - w * .6) + " " + (y - h * .32) + "L" + (x - w * .88) + " " + (y - h * .32) + "L" + (x - w * .42) + " " + (y - h * .62) + "L" + (x - w * .62) + " " + (y - h * .62) + "Z", a);
  }
  function shoulder(d) {
    var p = d < 0 ? [[3424, 850], [3436, 778], [3450, 690], [3470, 600], [3490, 500], [3526, 400], [3574, 300], [3640, 200]] : [[4664, 850], [4618, 776], [4588, 690], [4548, 604], [4516, 500], [4474, 400], [4430, 300], [4372, 200]], f = at(p), air = "#6aa7bd", r = E.rng(d < 0 ? 5 : 11), j, y, X = d < 0 ? 3760 : 4240;
    [[mix(C.tree, air, .62), mix(C.treeS, air, .54), 0, 31], [mix(C.treeS, air, .36), mix(C.treeDS, air, .3), 34, 37]].forEach(function (q, n) {
      E.fill("M" + X + " 850L" + X + " 200" + p.slice().reverse().map(function (a) { return "L" + (a[0] - d * (q[2] + 6)) + " " + a[1]; }).join("") + "Z", q[1]);
      for (y = 214 + n * 14, j = 0; y < 852; y += q[3] + r() * 8, j++) shape(f(y) - d * (q[2] + r() * 8), y + 14, 78 + r() * 34, (j * 5 + n) % 7 > 4 ? 1 : 0, q[0], q[1]);
    });
  }

  /* ---------- the slope above each mouth, held by concrete frames ---------- */
  function frames(d) {
    var P = d < 0 ? [[3532, 520], [3634, 520], [3590, 648], [3500, 648]] : [[4366, 520], [4468, 520], [4500, 648], [4410, 648]], c = E.ctx, i, j; function q(u, v) { var a = [P[0][0] + (P[1][0] - P[0][0]) * u, P[0][1]], b = [P[3][0] + (P[2][0] - P[3][0]) * u, P[3][1]]; return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; }
    E.poly(P, C.conc); E.poly([q(.0, 0), q(1, 0), q(1, 1), q(0, 1)], mix(C.conc, C.concS, d < 0 ? .25 : .55));
    for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) { var a = [(i + .12) / 3, (j + .12) / 4, (i + .9) / 3, (j + .9) / 4]; E.poly([q(a[0], a[1]), q(a[2], a[1]), q(a[2], a[3]), q(a[0], a[3])], C.treeDS); E.poly([q(a[0], a[1] + .055), q(a[2], a[1] + .055), q(a[2], a[3]), q(a[0], a[3])], (i + j) % 3 ? C.treeS : C.tree); }
    E.poly([q(0, -.07), q(1.02, -.07), q(1.02, .02), q(0, .02)], C.white);
  }

  /* ---------- the mouth of the tunnel, seen from its side: the hood on its wall. The near leg is drawn over the trucks ---------- */
  function mouth(d) {   /* d = -1 left, 1 right; local x runs outward */
    var X = d < 0 ? IN : OUT; function r(x, y, w, h, c, k) { R(d < 0 ? X - x - w : X + x, y, w, h, c, k); }
    /* the wing wall that holds the slope, with its coping, its drain holes and its joints */
    E.poly([[X - d * 74, 640], [X + d * 26, 640], [X + d * 26, 850], [X - d * 74, 850]], d < 0 ? C.conc : mix(C.conc, C.concS, .55));
    r(-74, 640, 104, 12, C.white, 2); r(-74, 652, 100, 6, C.concS);
  }
  function mouthNear(d) {
    var X = d < 0 ? IN : OUT, body = d < 0 ? C.conc : mix(C.conc, C.concS, .4), sh = d < 0 ? mix(C.conc, C.concS, .75) : C.concS; function r(x, y, w, h, c, k) { R(d < 0 ? X - x - w : X + x, y, w, h, c, k); }
    /* the near leg and the hood's ring above it */
    r(-14, 660, 44, 226, body, 2); R(d < 0 ? X + 4 : X + 20, 660, 10, 226, sh); r(-20, 640, 56, 24, C.white, 3); r(-20, 656, 56, 8, C.concS, [0, 0, 3, 3]);
    /* yellow and navy guard board, and the reflector on it */
    E.clip("M" + (X - 14 + (d < 0 ? -10 : 2)) + " 780h36v72h-36Z", function () { var x = X - 24 + (d < 0 ? -10 : 12), i; R(x - 30, 780, 90, 72, C.fork); for (i = -1; i < 5; i++) E.poly([[x - 20, 790 + i * 24], [x + 50, 762 + i * 24], [x + 50, 774 + i * 24], [x - 20, 802 + i * 24]], C.navy); });
    r(-18, 880, 52, 10, C.concD, 2);
  }

  /* ---------- the tube ---------- */
  var WALL = { top: "#474a72", roof: "#2f3862", tile: "#dda163", tileL: "#fbdca4", joint: "#bd8255", walk: "#a37a6c", walkL: "#f0cd98" };
  function tube() {
    var x, i, w = OUT - IN;
    /* the ring of concrete round it: roof, and the floor slab under the road with its drain */
    R(IN - 8, CROWN - 20, w + 16, 22, C.concS); R(IN - 8, CROWN - 20, w + 16, 6, C.conc); R(IN - 8, CROWN - 4, w + 16, 6, C.concD);
    R(IN - 8, KERB, w + 16, 20, C.concS); R(IN - 8, KERB, w + 16, 5, C.conc); R(IN - 8, KERB + 14, w + 16, 6, C.concD);
    for (x = LAMP0 - STEP / 2; x < OUT + 20; x += STEP) { R(x - 2, CROWN - 20, 4, 16, C.concD); R(x - 2, KERB + 2, 4, 14, C.concD); }
    for (i = 0; i < 4; i++) { O(3700 + i * 205, 914, 13, C.concD); O(3700 + i * 205, 914, 8.5, W0); O(3700 + i * 205, 911, 8, DARK, 4.5); }
    /* the wall: rough concrete above, light tiles below, both in the lamps' colour */
    R(IN, CROWN, w, 72, WALL.top); R(IN, CROWN, w, 14, WALL.roof); R(IN, 740, w, 90, WALL.tile); R(IN, 740, w, 8, WALL.tileL); R(IN, 748, w, 3, WALL.joint);
    for (x = LAMP0 - STEP / 2; x < OUT; x += STEP) { R(x - 2, CROWN, 5, 72, mix(WALL.top, C.ink, .3)); R(x - 2, 748, 4, 82, WALL.joint); }
    /* pools of light */
    E.clip("M" + IN + " " + CROWN + "H" + OUT + "V830H" + IN + "Z", function () { for (i = 0; i < LAMPS; i++) { x = LAMP0 + i * STEP; E.at(x, 704, 1, 0, function (c) { c.scale(1, 1.5); E.glow(0, 0, 74, "#ffd583", .85); }); } });
    /* the cable tray on its brackets */
    R(IN, 716, w, 4, "#3d3355"); R(IN, 720, w, 5, "#8c6a63"); R(IN, 725, w, 5, "#3d3355"); for (x = LAMP0 - 32; x < OUT; x += STEP / 2) R(x, 712, 5, 21, "#3d3355");
    /* walkway with its handrail */
    R(IN, 822, w, 18, WALL.walk); R(IN, 822, w, 5, WALL.walkL); R(IN, 800, w, 4, "#f0cf98"); for (x = LAMP0 - 40; x < OUT; x += STEP / 2) R(x, 800, 4, 23, "#e0b77e");
    /* the road */
    R(IN - 40, FLOOR, w + 80, KERB - FLOOR, C.road); E.clip("M" + IN + " " + FLOOR + "H" + OUT + "V" + KERB + "H" + IN + "Z", function () { for (i = 0; i < LAMPS; i++) E.at(LAMP0 + i * STEP, 856, 1, 0, function (c) { c.scale(1, .36); E.glow(0, 0, 70, "#ffd583", .42); }); }); R(IN - 40, KERB - 6, w + 80, 6, C.roadEdge);
    day(1);
    /* lamps */
    for (i = 0; i < LAMPS; i++) { x = LAMP0 + i * STEP; R(x - 25, 683, 50, 6, "#2f2a4c", 2); R(x - 21, 688, 42, 9, "#fff0c4", [0, 0, 4, 4]); }
    /* emergency telephone, hydrant, way out */
    phone(3754); hydrant(4000); phone(4246);
    fanBox(3816); fanBox(4185);
  }
  /* day comes in at both mouths, further at the way out: that is what the trucks drive toward. day(k): on the wall (k 1), or thinner on what drives through it */
  function day(k) {
    [[OUT, -1, 400, .84], [IN, 1, 170, .5]].forEach(function (m) { var X = m[0], x1 = X + m[1] * m[2], g = E.ctx.createLinearGradient(X, 0, x1, 0); [[0, 1], [.12, .8], [.35, .42], [.65, .13], [1, 0]].forEach(function (q) { g.addColorStop(q[0], E.rgba("#f2faff", q[1] * m[3] * k)); }); R(Math.min(X, x1), CROWN, m[2], KERB - 6 - CROWN, g); });
  }
  function phone(x) { R(x - 15, 748, 30, 62, C.white, 3); R(x + 7, 748, 8, 62, C.whiteS, [0, 3, 3, 0]); R(x - 11, 752, 22, 22, "#1c8a63", 2); E.line("M" + (x - 5) + " 758C" + (x - 6) + " 766 " + (x - 1) + " 770 " + (x + 6) + " 769", C.white, 4.4); R(x - 8, 780, 16, 24, "#8fb3cf", 1); R(x - 19, 742, 38, 7, "#1c8a63", 2); }
  function hydrant(x) { R(x - 24, 762, 48, 46, C.white, 3); R(x + 14, 762, 10, 46, C.whiteS, [0, 3, 3, 0]); R(x - 19, 768, 28, 34, mix(C.whiteS, C.white, .4), 2); O(x - 5, 785, 9, C.steel); O(x - 5, 785, 4, C.white); O(x + 1, 754, 6, C.ver); }
  function fanBox(x) { R(x - 37, 741, 74, 74, "#3d3355", 6); R(x - 34, 744, 68, 68, "#a58593", 4); O(x, 778, 31, "#3d3355"); O(x, 778, 27, "#241f42"); }
  function fanArt() { return E.art("tun-fan", [-28, -28, 56, 56], 1.2 * M.B(), function () { for (var i = 0; i < 5; i++) E.at(0, 0, 1, i * Math.PI * 2 / 5, function () { E.fill("M-3 0C-9 -10 -10 -20 -5 -25C2 -26 8 -25 11 -22C6 -15 3 -8 4 0Z", "#d9a878"); }); O(0, 0, 6.5, "#f0cf98"); }); }

  /* ---------- the whole hill, still ---------- */
  function hill() {
    var c = E.ctx, i, floorCol = mix(C.treeS, C.treeDS, .5), lip = mix(EARTH.soil, C.ink, .22);
    E.clip("M3000 -400H4000V838H3000Z", function () { shoulder(-1); }); E.clip("M4000 -400H5000V780H4000Z", function () { shoulder(1); });
    E.fill(closed(SL, SR) , floorCol);
    WOODL.forEach(function (q) { ledge(-1, q, slopeL, cutL); }); WOODR.forEach(function (q) { ledge(1, q, slopeR, cutR); });
    frames(-1); frames(1); mouth(-1); mouth(1);
    /* rock that shows through the forest */
    [[3586, 494, 30, 24, 8]].forEach(function (q) { stone(q[0], q[1], q[2], q[3], "#8391b4", q[4]); });
    /* the cut */
    var cut = closed(CL, CR);
    E.fill(closed(shift(CL, -9), shift(CR, 9)), C.treeL);
    E.fill(cut, lip);
    E.clip(cut, function () {
      E.fill(closed(shift(CL, 6), shift(CR, -6)), EARTH.soil);
      E.clip(closed(CL.map(function (q, i) { return [q[0] + 27 + (i % 2) * 7, q[1]]; }), CR.map(function (q, i) { return [q[0] - 28 - (i % 3) * 5, q[1]]; })), function () {
        layers(0);
        E.clip(closed(FAULT, [[4700, -340], [4700, 680]]), function () { layers(34); }); E.line(open(FAULT), E.rgba(C.ink, .3), 4);
        [[4120, -60, 40, 30, "#7e99c8", 12], [3950, -200, 46, 32, "#6f8cbf", 14], [3846, 128, 34, 24, "#86a1ce", 21], [4214, 176, 28, 20, "#86a1ce", 22], [3720, 474, 44, 32, "#7fb2bb", 23], [3966, 470, 30, 22, "#7fb2bb", 24], [3994, 482, 20, 15, "#7fb2bb", 25], [4350, 566, 34, 26, "#7fb2bb", 26],
         [3650, 636, 40, 28, "#6384bd", 31], [3600, 960, 74, 52, "#6384bd", 32], [3672, 990, 46, 34, "#6384bd", 33], [4010, 968, 84, 58, "#6384bd", 34], [4300, 950, 56, 42, "#6384bd", 35], [4352, 976, 36, 26, "#6384bd", 36], [3850, 1080, 90, 60, "#4f6ea6", 37], [4180, 1100, 110, 66, "#4f6ea6", 38]].forEach(function (q) { stone.apply(null, q); });
        ammonite(3838, 494, 40, .5, "#74adb8"); fern(3936, 6, 96, -.16, "#8aa5d2"); ammonite(3806, 1010, 34, 1.2, "#6480b8");
        water();
      });
      pebbles(); roots();
    });
    /* shrubs and grass hang a little over the edge of the cut */
    [[-30, 17, 0], [120, 19, 1], [262, 18, 0], [356, 20, 2], [452, 17, 1]].forEach(function (q) { K.bush(cutL(q[0]) - 12, q[0] + 10, q[1], q[2]); K.bush(cutR(q[0] + 34) + 14, q[0] + 44, q[1] * .95, 2 - q[2]); });
    tube();
  }
  /* small stones in the soil, thicker toward the foot of the slope */
  function pebbles() { var r = E.rng(7), y, w; for (y = -320; y < 1160; y += 15 + r() * 26) { if (y > 610 && y < 900) continue; w = 6 + r() * 7; stone(cutL(y) + 11 + r() * 13, y, w * 1.5, w, r() > .5 ? "#948b98" : "#7a7488", y | 0); w = 6 + r() * 7; stone(cutR(y + 7) - 11 - r() * 13, y + 7, w * 1.5, w, r() > .5 ? "#948b98" : "#7a7488", y + 5 | 0); } }
  /* roots that come down from the trees through the soil into the layers */
  function roots() {
    var col = "#c9a083"; [[1, 30, 1], [1, 172, .8], [1, 330, 1.05], [1, 500, .75], [-1, 70, .9], [-1, 222, 1.1], [-1, 360, .8], [-1, 520, .9], [1, -150, .9], [-1, -120, 1]].forEach(function (q) {
      var d = q[0], y = q[1], k = q[2], x = d > 0 ? cutL(y) : cutR(y), P = function (a, b) { return (x + d * a * k).toFixed(1) + " " + (y + b * k).toFixed(1); };
      E.line("M" + P(-6, -6) + "C" + P(16, 0) + " " + P(26, 14) + " " + P(34, 40), col, 7 * k); E.line("M" + P(34, 40) + "C" + P(38, 54) + " " + P(36, 66) + " " + P(42, 78), col, 4); E.line("M" + P(24, 14) + "C" + P(42, 12) + " " + P(52, 18) + " " + P(66, 32), col, 4.4); E.line("M" + P(30, 28) + "C" + P(24, 42) + " " + P(26, 52) + " " + P(20, 62), col, 3.4);
    });
  }

  /* ---------- the ends of the road under the hill ---------- */
  var TURF = "#2f8a5c";      /* the turf of the verge before it, s1.js */
  function ends() {   /* left: the bank under the yard's edge */
    E.fill("M3360 1180C3400 1040 3440 930 3478 886L3530 886L3530 960C3500 1040 3470 1100 3440 1180Z", TURF); E.fill("M3478 886C3440 930 3400 1040 3360 1180H3374C3414 1046 3452 942 3492 886Z", mix(TURF, C.treeL, .5));
  }
  function abutment() {   /* right: the slope that falls to the land below, and on it the abutment that carries the first span */
    var g = "#2b8a54", up = "M4466 922H4590C4634 936 4690 960 4760 971C4800 977 4830 977 4852 977V1180H4496C4480 1060 4468 960 4462 900Z";
    E.fill(up, g); E.fill("M4586 922C4634 937 4690 959 4806 977C4700 970 4620 946 4570 922Z", C.treeL);
    R(4478, 938, 94, 90, C.conc); R(4550, 938, 22, 90, C.concS); R(4478, 938, 94, 9, C.concD); R(4470, 922, 116, 16, C.white, 2); R(4560, 922, 26, 16, C.concS, [0, 2, 2, 0]); R(4470, 933, 116, 5, C.concS);
    R(4466, 884, 56, 40, C.concS); R(4466, 884, 56, 5, C.conc); R(4518, 884, 4, 38, C.concD); [4502, 4526].forEach(function (x) { R(x, 956, 4, 68, C.concS); }); R(4462, 1020, 126, 18, C.concS, 2); R(4462, 1020, 126, 6, C.conc, 2);
    K.bush(4622, 1004, 22, 1); K.bush(4690, 1006, 26, 0); K.bush(4470, 1050, 22, 2); K.bush(4590, 1052, 20, 0);
  }

  /* ---------- pieces ---------- */
  /* the widest pictures see the hill in the opening already, when the camera stands far back: there it reaches higher and lower */
  function wide() { return !V.tall && V.W > 2700; }
  function top() { return V.tall ? -320 : wide() ? -228 : -90; }
  function part(i) { var x = [3300, 3780, 4220][i], w = [480, 440, 680][i]; return E.art("tun" + i, [x, top(), w + 2, (V.tall ? 1180 : wide() ? 1146 : 1104) - top()], M.B() * (V.tall ? .92 : 1.02), function () { ends(); hill(); abutment(); }); }
  function front(i) { return E.art("tunf" + i, [i ? 4000 : 3466, 632, i ? 540 : 536, 262], M.B() * 1.15, function () { veil(); mouthNear(-1); mouthNear(1); }); }
  /* the lamps' light on whatever drives under them */
  function veil() {
    var i, c = E.ctx; E.clip("M" + IN + " 700H" + OUT + "V" + KERB + "H" + IN + "Z", function () { for (i = 0; i < LAMPS; i++) E.at(LAMP0 + i * STEP, 704, 1, 0, function (c) { c.scale(1, 1.9); E.glow(0, 0, 58, "#ffe2a0", .26); }); day(.16); });
  }
  function inView(t) { var c = M.cam(t), h = V.W / 2 / M.B() / M.zoom(t); return c + h > 3290 && c - h < 4905; }
  S.tunnel = function (t) {
    if (!inView(t)) return;
    M.near3(t, function (g, l) {
      var i, x, a; for (i = 0; i < 3; i++) E.put(part(i), 0, 0);
      if (E.seen(3690, 660)) waterLive(t);
      if (E.seen(3780, 450)) { a = fanArt(); E.put(a, 3816, 778, 1, t * 5.1); E.put(a, 4185, 778, 1, t * 4.3 + 1); }
    });
  };
  S.tunnelFront = function (t) { if (inView(t)) M.near3(t, function () { E.put(front(0), 0, 0); E.put(front(1), 0, 0); }); };
  [0, 1, 2].forEach(function (i) { JOBS.push({ scene: "s2", fn: function () { part(i); } }); }); [0, 1].forEach(function (i) { JOBS.push({ scene: "s2", fn: function () { front(i); } }); }); JOBS.push({ scene: "s2", fn: fanArt });
})(window);
