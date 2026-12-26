/* The kit: Tokyo Tower (DIRECTION.md section 2). A straight front elevation, light from the upper left, no outlines.
     K.tower(cx, y, H)          the whole Tower, still: bake it with E.art. cx = the middle, y = the ground, H = ground to lamp
     K.tower(cx, y, H, t)       the same with its lights at time t (for drawing it live)
     K.towerLights(cx, y, H, t) only what changes: the lamp at the tip (4 s a breath) and two warm panes (5 s). Draw over the baked Tower
     K.towerBox(cx, y, H)       the box [x, y, w, h] it fills, for E.art and for the "keep" tag
   Everything below is drawn 840 units high with the ground at 0 and heights counted upward, then scaled to H. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K = root.K || {}, C = K.C, mix = E.mix, UNITS = 840;

  /* ---------- the tones: near face (lit, body, shade) and the far face seen through it ---------- */
  var RED = { l: C.verL, m: C.ver, s: C.verS, b: mix(C.verS, C.ink, .17), c: mix(C.verS, C.ink, .05) };
  /* white steel in the shade. C.whiteS is the very colour of the evening haze behind the Tower, so nothing here may end in it: an EDGE (rails, roof edges, collars,
     the right side of a post) stays only a little darker than the lit white and is always lighter than the haze; a WALL between two edges is clearly darker than it */
  var EDGE = mix(C.white, "#c9d4ef", .5), WALL = mix(C.whiteS, C.concS, .62);
  var WHITE = { l: C.white, m: mix(C.white, C.whiteS, .16), d: mix(C.white, C.whiteS, .3), s: EDGE, b: C.concS, c: mix(C.whiteS, C.concS, .4) };
  /* the same steel in the shadow of a deck */
  var REDD = { l: RED.s, m: mix(RED.s, RED.b, .35), s: RED.b, b: mix(RED.b, C.ink, .2), c: RED.b };
  var GLASS = mix(C.glassS, C.steel, .18), GLASSD = mix(C.glassS, C.navy, .38), SKY = mix(C.glass, C.white, .42), SKYD = mix(C.glassS, C.glass, .55), RAILS = mix(C.white, EDGE, .5);

  /* ---------- the shape: heights of the joints, half width of the body, width of a leg ---------- */
  var FOOT = 11.8, GIRDER = 166, DECK = 356, ROOF = 398, TOP = 612, BRACKET = 343;
  function half(h) { return 112 * Math.exp(-.0031 * h) + 16 * Math.exp(-.014 * h); }
  function inner(h) { return half(h) - 33 + .055 * h; }
  function postW(h) { return h < DECK ? 13.5 - .012 * h : 9.6 - .0085 * (h - ROOF); }

  /* ---------- small drawing helpers; g is the canvas, all in the 840 units ---------- */
  var g = null;
  function box(x, h0, w, h1, col) { g.fillStyle = col; g.fillRect(x, -h1, w, h1 - h0); }              /* from height h0 up to h1 */
  /* a box in two tones that change at x = at; the light one stops there, so that no pale edge shows round the shade */
  function duo(x, h0, w, h1, at, lit, shade) { box(x, h0, at - x + .3, h1, lit); box(at, h0, x + w - at, h1, shade); }
  function poly(p, col) { g.fillStyle = col; g.beginPath(); for (var i = 0; i < p.length; i += 2) g[i ? "lineTo" : "moveTo"](p[i], -p[i + 1]); g.closePath(); g.fill(); }
  function bar(x0, h0, x1, h1, w, col) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = "butt"; g.beginPath(); g.moveTo(x0, -h0); g.lineTo(x1, -h1); g.stroke(); }
  /* goes along x = f(h) from height a to height b as true curves; first = start a new outline there */
  function along(f, a, b, first) {
    var n = Math.max(1, Math.ceil(Math.abs(b - a) / 60)), d = (b - a) / n, i, h, k;
    if (first) g.moveTo(f(a), -a); else g.lineTo(f(a), -a);
    for (i = 0; i < n; i++) { h = a + d * i; k = h + d; g.bezierCurveTo(f(h) + slope(f, h) * d / 3, -(h + d / 3), f(k) - slope(f, k) * d / 3, -(k - d / 3), f(k), -k); }
  }
  function slope(f, h) { return (f(h + .5) - f(h - .5)); }
  /* the strip between two curves x = f(h) and x = e(h), from height a to height b */
  function strip(f, e, a, b, col) { g.fillStyle = col; g.beginPath(); along(f, a, b, true); along(e, b, a); g.closePath(); g.fill(); }
  /* one upright of the frame: side -1 left (lit edge outside), 1 right (shade outside); f = its outer curve, w = its width */
  function post(side, f, w, a, b, c) {
    function off(k) { return function (h) { return side * (f(h) - k * w(h)); }; }
    strip(off(.3), off(1), a, b, c.m);
    if (side < 0) strip(off(0), off(.4), a, b, c.l); else strip(off(0), off(.46), a, b, c.s);
  }

  /* one storey of lattice between the heights a and b: far bracing, lift shaft, crossed diagonals, two posts.
     c = tones, m = thickness of the diagonals, far = how the far face is braced (2 diamond, 1 one strut, 0 nothing) */
  function storey(a, b, c, m, far, core) {
    var ia = half(a) - postW(a) * .5, ib = half(b) - postW(b) * .5, h = (a + b) / 2, ih = half(h) - postW(h) * .5;
    g.save(); g.beginPath(); along(function (v) { return -half(v) + postW(v) * .5; }, a, b, true); along(function (v) { return half(v) - postW(v) * .5; }, b, a); g.closePath(); g.clip();
    if (far === 2) { bar(-ih, h, 0, b, m * .72, c.b); bar(ih, h, 0, b, m * .72, c.b); bar(-ih, h, 0, a, m * .72, c.b); bar(ih, h, 0, a, m * .72, c.b); }
    if (far) bar(-ih, h, ih, h, m * .72, c.b);
    duo(-core, a - 1, core * 2, b + 1, -core * .2, c.c, c.b);
    bar(ia, a, -ib, b, m, c.d || c.s); bar(-ia, a, ib, b, m, c.m);
    g.restore();
    /* the round boss where the diagonals cross */
    g.fillStyle = c.m; g.beginPath(); g.arc(0, -(a + (b - a) * ia / (ia + ib)), m * .95, 0, 6.2832); g.fill();
    post(-1, half, postW, a - .4, b + .4, c); post(1, half, postW, a - .4, b + .4, c);
  }
  /* a level frame round the body at height h, d thick */
  function ring(h, d, c) { var w = half(h) + 1.8, k = w - postW(h) * .5; box(-w, h - d / 2, w + k + .3, h + d * .08 + .3, c.m); box(-w, h + d * .08, w + k + .3, h + d / 2, c.l); box(k, h - d / 2, w - k, h + d / 2, c.s); }

  /* a window from height h0 to h1: the sky in its upper part; dark = on the shaded side, hot = a lit room */
  function win(x, h0, w, h1, dark, hot) { var k = h0 + (h1 - h0) * .58; if (hot) return box(x, h0, w, h1, C.warm); box(x, h0, w, k + .3, dark ? GLASSD : GLASS); box(x, k, w, h1, dark ? SKYD : SKY); }
  /* a deck: w = half width, h0 = its floor, floors = [height of glass, ...] upward, n = panes across, warm = [floor, pane] pairs */
  function deck(w, h0, floors, n, band, warm) {
    var h = h0, i, f, x, post = Math.max(2.4, w * .045), pw = (2 * w - post) / n, sh = -w + pw * Math.round(n * .8);   /* the shade starts at the left edge of a mullion, never inside one */
    duo(-w - 2, h, 2 * w + 4, h + band, sh, C.white, EDGE); h += band;
    for (f = 0; f < floors.length; f++) {
      duo(-w, h - .5, 2 * w, h + floors[f] + .5, sh, C.white, WALL);
      for (i = 0; i < n; i++) {
        x = -w + post + i * pw; win(x, h, pw - post, h + floors[f], x + pw * .5 > sh, isWarm(warm, f, i));
      }
      h += floors[f];
      duo(-w - 2, h, 2 * w + 4, h + band, sh, C.white, EDGE); h += band;
    }
    return h;
  }
  /* the rail on a deck's roof at height h: a fine post over every third mullion of the glass below (nine panes: four posts, even and the same from both ends), a top bar as thick as `bar`,
     and nothing behind it: the steel of the upper body is seen to stand on the roof, and no part of the rail differs from the rest */
  function rail(d, h, high, bar) {
    var post = Math.max(2.4, d.w * .045), pw = (2 * d.w - post) / d.n, sh = -d.w + pw * Math.round(d.n * .8), thin = post * .8, i, x;
    for (i = 0; i <= d.n; i += 3) { x = -d.w + i * pw; box(x + (post - thin) * i / d.n, h - .3, thin, h + high, x > sh - 1 ? RAILS : C.white); }
    duo(-d.w, h + high - bar, 2 * d.w, h + high, sh, C.white, RAILS);
  }
  function isWarm(list, f, i) { for (var k = 0; k < list.length; k++) if (list[k][0] === f && list[k][1] === i) return true; return false; }

  /* where the main deck's panes are, so that the lights can find the two warm ones: [x, h0, w, h1] */
  var MAIN = { w: 69, h: DECK, floors: [13.4, 13.4], n: 9, band: 5.4, warm: [[0, 2], [1, 5], [0, 6], [1, 1], [1, 8]] };
  function pane(d, f, i) { var post = Math.max(2.4, d.w * .045), pw = (2 * d.w - post) / d.n, h = d.h + d.band; for (var k = 0; k < f; k++) h += d.floors[k] + d.band; return [-d.w + post + i * pw, h, pw - post, h + d.floors[f]]; }

  /* the arch: a curve that leaves the inner edge of the leg at height h and lies level at the crown; off = how far inside the steel it runs; x0 = where it starts, if not there */
  function archCurve(h, off, up, crown, flat, x0) { var x = inner(h) + off, s = slope(inner, h); return [x0 === undefined ? x : x0, h, x + s * up, h + up, flat, crown, 0, crown]; }
  function archAt(q, t) { var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * q[0] + b * q[2] + c * q[4] + d * q[6], a * q[1] + b * q[3] + c * q[5] + d * q[7]]; }
  /* the steel between two such curves, both halves in one outline */
  function archBand(p, q, col) {
    g.fillStyle = col; g.beginPath(); g.moveTo(-p[0], -p[1]); g.bezierCurveTo(-p[2], -p[3], -p[4], -p[5], 0, -p[7]); g.bezierCurveTo(p[4], -p[5], p[2], -p[3], p[0], -p[1]);
    g.lineTo(q[0], -q[1]); g.bezierCurveTo(q[2], -q[3], q[4], -q[5], 0, -q[7]); g.bezierCurveTo(-q[4], -q[5], -q[2], -q[3], -q[0], -q[1]); g.closePath(); g.fill();
  }
  /* the point of curve q that lies square across from the point t of curve p */
  function across(p, t, q) { var a = archAt(p, t), b = archAt(p, t - .01), dx = a[0] - b[0], dy = a[1] - b[1], best = 1e9, out = a, i, c, d; for (i = 0; i <= 200; i++) { c = archAt(q, i / 200); d = Math.abs((c[0] - a[0]) * dx + (c[1] - a[1]) * dy); if (d < best) { best = d; out = c; } } return out; }

  /* the place on curve q that lies the share k of the way, by length, from its point t0 to where it has come in to x */
  function shareOf(q, t0, x, k) { var len = [0], t = [t0], a = archAt(q, t0), b, i = 0; while (a[0] > x) { t.push(t[i] + .004); b = archAt(q, t[i + 1]); len.push(len[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); a = b; i++; } for (k *= len[i], i = 0; len[i] < k;) i++; return t[i]; }

  /* ---------- the parts, from the ground up ---------- */
  /* the low building between the feet: two floors, a canopy, a glass entrance */
  function building() {
    var w = 64, h = 44, sh = 43.8, i;
    duo(-w, 0, 2 * w, h, sh, C.white, WALL);
    for (i = 0; i < 8; i++) win(-w + 5 + i * 15.2, 25, 11.6, 37, i > 6, i === 5 || i === 1 || i === 2);
    box(-w, 16.4, 2 * w, 19, WALL); box(-w - 3, 19, 2 * w + 6, 22.4, C.steelL); box(-w - 3, 19, 2 * w + 6, 20.4, C.steel);
    box(-31, 0, 62, 16.4, C.navy); for (i = 0; i < 4; i++) { box(-27.8 + i * 14.6, 0, 11.8, 14.2, C.glass); box(-27.8 + i * 14.6, 0, 11.8, 5, C.warm); }
    box(-27.8, 14.2, 55.6, 16.8, C.warm);   /* the lit ceiling of the porch */
    win(-59, 5, 11.6, 14.2, false); win(47.4, 5, 11.6, 14.2, true);
    duo(-w - 2, h - .6, 2 * w + 4, h + 4.6, sh, C.white, EDGE);
    duo(-22, h + 4, 44, h + 14, 8, EDGE, WALL); duo(-24, h + 13.6, 48, h + 17.4, 8, C.white, EDGE);
    /* two lamps on the path between the building and the feet */
    [-76, 76].forEach(function (x) { box(x - 1.3, 0, 2.6, 14, C.navy); box(x - 3.2, 13, 6.4, 20, mix(C.warm, C.white, .35)); box(x - 4, 19.6, 8, 21.8, C.navy); });
  }
  /* a foot: two chords from the plinth to the girder with crossed bracing between them; the narrow top panel has one diagonal only (small = every panel) */
  function leg(side, m, small) {
    var c = RED, j, a, b, at = [FOOT, 55, 96, 133, GIRDER], cw = 8.4;
    function out(h) { return side * (half(h) - cw * .5); } function inn(h) { return side * (inner(h) + 3.4); }
    g.save(); g.beginPath(); along(out, FOOT, GIRDER, true); along(inn, GIRDER, FOOT); g.closePath(); g.clip();
    for (j = 0; j < 4; j++) { a = at[j]; b = at[j + 1]; if (!small && j < 3) bar(inn(a), a, out(b), b, m * .92, side < 0 ? c.s : c.b); bar(out(a), a, inn(b), b, m * .92, side < 0 ? c.m : c.s); if (j) bar(inn(a), a, out(a), a, m * .92, side < 0 ? c.m : c.s); }
    g.restore();
    post(-side, function (h) { return -inner(h); }, function () { return 6.8; }, FOOT, GIRDER, side < 0 ? { l: c.s, m: c.m, s: c.s } : { l: c.l, m: c.m, s: c.m });
    post(side, half, function (h) { return cw + .02 * h; }, FOOT, GIRDER, c);
  }
  function plinth(side) {
    var x0 = side < 0 ? -half(6) - 5 : inner(6) - 6, w = half(6) - inner(6) + 11;
    duo(x0, 0, w, 6, x0 + w * .82, C.conc, C.concS); duo(x0 + 4, 5.8, w - 8, 12, x0 + 4 + (w - 8) * .8, C.white, C.whiteS);
  }

  /* the middle of a rear leg at height h */
  function rear(h) { return inner(h) * .68 - 3.3; }
  /* the outline of the opening under the arch curve q, down to the ground */
  function opening(q) { var x = inner(0); g.beginPath(); g.moveTo(-x, 0); g.lineTo(-q[0], -q[1]); g.bezierCurveTo(-q[2], -q[3], -q[4], -q[5], 0, -q[7]); g.bezierCurveTo(q[4], -q[5], q[2], -q[3], q[0], -q[1]); g.lineTo(x, 0); g.closePath(); }
  /* the plate that fills the narrow joint of leg and arch: from where curve lo leaves the leg up to where lo and hi stand `gap` apart
     (middle to middle), closed there by an edge square to the chord. Gives back that place on lo */
  function gusset(side, lo, hi, gap, col) {
    var t = .02, p = archAt(lo, t), q = across(lo, t, hi), dx, dy, d, x, h, u;
    while (t < .6 && (Math.hypot(q[0] - p[0], q[1] - p[1]) < gap || q[1] <= hi[1])) { t += .004; p = archAt(lo, t); q = across(lo, t, hi); }
    dx = q[0] - p[0]; dy = q[1] - p[1]; d = Math.hypot(dx, dy); x = p[0]; h = p[1]; while (x < inner(h) + 1) { x += dx / d * .1; h += dy / d * .1; }
    function mid(a, b) { return a + (b - a) * t; }
    var ax = mid(lo[0], lo[2]), ay = mid(lo[1], lo[3]), bx = mid(lo[2], lo[4]), by = mid(lo[3], lo[5]); u = [ax, ay, mid(ax, bx), mid(ay, by)];
    g.fillStyle = col; g.beginPath(); g.moveTo(side * lo[0], -lo[1]); g.bezierCurveTo(side * u[0], -u[1], side * u[2], -u[3], side * p[0], -p[1]); g.lineTo(side * x, -h);
    along(function (v) { return side * (inner(v) + 1); }, h, lo[1]); g.closePath(); g.fill();
    return t;
  }

  /* the still Tower in its own 840 units; min = the thinnest steel allowed, in the same units.
     Under about 400 units high (the phone) it is `small`: the bars grow, the far bracing goes, and the narrow parts stay `fine`, so that nothing clogs */
  function still(min) {
    var i, j, thick = function (v) { return Math.max(v, min); }, m = thick(4.8), small = min > 6, fine = function (v) { return Math.max(v, Math.min(min, 5.6)); };
    /* ground shadow, falling right */
    g.fillStyle = E.rgba(C.ink, .2); g.beginPath(); g.ellipse(14, 0, 138, 6, 0, 0, Math.PI, false); g.fill();
    /* the two rear legs with their arch, and the lift shaft, seen through the arch */
    var aw = fine(5.4), au = fine(4.4), lo = archCurve(46, aw / 2, 60, 129, 36), hi = archCurve(84, au / 2, 40, 148, 29), p, q, s;
    g.save(); opening(lo); g.clip();
    [-1, 1].forEach(function (s) { strip(function (h) { return s * (rear(h) + 3.3); }, function (h) { return s * (rear(h) - 3.3); }, 24, 128, RED.b); });
    archBand([rear(42) - 3.3, 42, rear(82) - 4, 84, 25, 102, 0, 102], [rear(42) + 3.3, 42, rear(82) + 2, 88, 25, 108, 0, 108], RED.b);
    g.restore();
    duo(-4.6, 40, 9.2, GIRDER, -.9, RED.c, RED.b);
    building();
    /* the arch, then the feet over its two ends: a joint plate, ribs at even steps from there to the crown, a hanger to the girder on the upper two */
    var t0 = gusset(-1, lo, hi, 5 + (aw + au) / 2, RED.m); gusset(1, lo, hi, 5 + (aw + au) / 2, RED.m);
    for (s = -1; s < 2; s += 2) {
      for (i = 1; i < 4; i++) { q = shareOf(lo, t0, 12, i / 3); p = archAt(lo, q); q = across(lo, q, hi); bar(s * p[0], p[1], s * q[0], q[1], fine(3.4), s < 0 ? RED.m : RED.s); if (i > 1) bar(s * q[0], q[1], s * q[0], GIRDER, fine(3.4), s < 0 ? RED.m : RED.s); }
    }
    archBand(archCurve(84, 0, 40, 148 - au / 2, 29), archCurve(84, au * 1.3, 40, 148 + au / 2, 29, inner(84)), RED.m);
    archBand(archCurve(46, 0, 60, 129 - aw / 2, 36), archCurve(46, aw * 1.3, 60, 129 + aw / 2, 36, inner(46)), RED.m);
    plinth(-1); plinth(1); leg(-1, m, small); leg(1, m, small);
    /* the body up to the main deck */
    var A = [GIRDER, 232, 290, BRACKET + 2], AC = [RED, WHITE, RED];
    for (i = 0; i < 3; i++) storey(A[i], A[i + 1], AC[i], thick(6.4 - i * .4), small ? 1 : 2, 4.6);
    ring(A[1], thick(6.4), RED); ring(A[2], thick(5.8), RED); ring(GIRDER, 10, RED);
    /* the body between the decks; its lowest joint is hidden behind the edge of the roof */
    var B = [ROOF - 2, 458, 502, 542, 578, TOP - 4], BC = [RED, RED, WHITE, WHITE, RED];
    for (i = 0; i < 5; i++) storey(B[i], B[i + 1], BC[i], fine(5.2 - i * .3), 0, 3.2 - i * .12);
    for (i = 1; i < 5; i++) ring(B[i], fine(5 - i * .2), BC[i] === BC[i - 1] ? BC[i] : RED);
    /* the shade each deck throws on the steel under it */
    g.save(); g.beginPath(); g.rect(-80, -BRACKET, 160, 16); g.clip(); storey(A[2], A[3], REDD, thick(5.6), small ? 1 : 2, 4.6); g.restore();
    g.save(); g.beginPath(); g.rect(-40, -TOP, 80, 14); g.clip(); storey(B[4], B[5], REDD, fine(4), 0, 2.8); g.restore();
    /* the main deck on its brackets, with a rail round the roof */
    poly([20, DECK - 8, 44, DECK - 8, 63, DECK + .5, 20, DECK + .5], C.concD); poly([-44, DECK - 8, 25, DECK - 8, 35.9, DECK + .5, -63, DECK + .5], C.concS); box(-40, BRACKET, 80, DECK - 7.6, C.concD);
    var up = deck(MAIN.w, MAIN.h, MAIN.floors, MAIN.n, MAIN.band, MAIN.warm);
    rail(MAIN, up, 12.6, 3.4);
    /* the top deck */
    poly([5, TOP - 6, 17, TOP - 6, 21, TOP + .5, 5, TOP + .5], C.concD); poly([-17, TOP - 6, 9, TOP - 6, 11.9, TOP + .5, -21, TOP + .5], C.concS);
    var tp = deck(23, TOP, [13], 5, 4.4, [[0, 1], [0, 3]]);
    duo(-15, tp, 30, tp + 6, 7, WALL, mix(C.concS, C.concD, .4)); duo(-17, tp + 6, 34, tp + 9, 8, C.white, EDGE);
    /* the mast: a white foot, then red and white in sections that step in under a collar; the needle, the lamp.
       Drawn from the top down, so that every band stands behind the wider one below it */
    var h = tp + 9, bands = [], collars = [];
    [[9, 26, WHITE], [7.2, 23, RED], [7.2, 21, WHITE], [6, 21, RED], [6, 19, WHITE], [4.8, 19, RED]].forEach(function (b, k) { bands.unshift([b[0], h, h + b[1], b[2]]); h += b[1]; if (k % 2 === 0) collars.push([b[0] + 4.2, h]); });
    bands.forEach(function (b) { var w = b[0], a = b[1] - .4, c = b[3]; box(-w, a, w * .8 + .3, b[2], c.l); duo(-w * .2, a, w * 1.2, b[2], w * .28, c.m, c.s); });
    collars.forEach(function (b) { duo(-b[0], b[1] - 2.4, 2 * b[0], b[1] + 2.4, b[0] * .3, C.white, EDGE); });
    var nw = thick(4.6); duo(-nw / 2, h, nw, 832, -nw * .05, C.white, EDGE);
    g.fillStyle = C.verS; g.beginPath(); g.arc(0, -834.5, 4.8, 0, 6.2832); g.fill();
  }

  /* runs fn in the Tower's own units; on a phone the steel is a little thicker, so that it stays clean */
  function own(cx, y, H, fn) { var u = H / UNITS; g = E.ctx; g.save(); g.translate(cx, y); g.scale(u, u); fn((E.V.tall ? 3.6 : 2.9) / u); g.restore(); }

  K.towerBox = function (cx, y, H) { var u = H / UNITS; return [cx - 156 * u, y - H - 2, 312 * u, H + 2 + 8 * u]; };
  K.tower = function (cx, y, H, t) { own(cx, y, H, still); if (t !== undefined) K.towerLights(cx, y, H, t); };
  K.towerLights = function (cx, y, H, t) {
    own(cx, y, H, function () {
      var a = .5 - .5 * Math.cos(t * Math.PI / 2), p, i, k;
      g.fillStyle = mix(C.verS, mix(C.ver, C.verL, .6), a); g.beginPath(); g.arc(0, -834.5, 5.3, 0, 6.2832); g.fill();
      for (i = 0; i < 2; i++) { p = pane(MAIN, MAIN.warm[i][0], MAIN.warm[i][1]); k = .5 - .5 * Math.cos(t * Math.PI * .4 + i * 2.4); box(p[0], p[1], p[2], p[3], mix(mix(C.warm, C.boxL, .25), mix(C.warm, C.white, .25), k)); }
    });
  };
})(window);
