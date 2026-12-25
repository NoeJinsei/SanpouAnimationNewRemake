/* The kit's city: Tokyo buildings, Japanese houses, far silhouettes, and the composed rows of scene 05. DIRECTION.md sections 1, 2, 3 (05), 9.
   Everything is a plain function that draws live into the current context; the scene bakes it with E.art. Straight elevation, light from the
   upper left: every face is drawn once in its lit tones and once more, clipped to a strip at the right, in its shade tones.

   K.bld(x, y, w, h, family, mat, crown, seed, o)   one building. (x, y) = foot on the left, y the ground line, h to the top of the wall
       family  flats | offices | ribbon | glass | shop | house      mat  cream pale clay sage slate glass tea
       crown   tank drum cube plant stair garden mast board step chill vault frame dish, rail with any of them ("tank+rail"), two together
               ("stair+cube": the first at the left, the second at the right), or none
       o       { air: "#hex", t: 0..1 } how far it is tinted by the air (from .16 on the small things on balconies stay away); { foot: false } no contact shadow; { base: false } no ground floor
   K.house(x, y, w, h, i, o)            a Japanese house: w = its walls (the eaves stand out .1 h more), h = up to the ridge, i = 0..9
   K.farRow(x0, x1, y, hMin, hMax, tones, seed)     a far row of silhouettes. tones = [body, shade] or [body, shade, body, shade] with a paler row behind
   K.gasHolder(x, y, r, tones)          a round gas holder on legs for a far row, x = its middle
   K.street(items, x, y, o)             lays a row of buildings by rules D6 and D7 and draws it; returns the boxes
   K.cityRow05(part)                    scene 05's rows: "left", "middle", "right" (or "all"), feet on y 664. Draw "left" before the water
                                        (it is hidden below y 640), "middle" and "right" after it, after K.quay too, so that their shadows fall on its coping
   K.cityBox05[part]                    the [x, y, w, h] each row needs for E.art */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K = root.K || {}, R = E.rect, mix = E.mix, W = "#ffffff";

  /* a number 0..1 that belongs to a place in a building: column i, row j, seed s */
  function hash(i, j, s) { var n = Math.imul(i + 11, 374761393) ^ Math.imul(j + 7, 668265263) ^ Math.imul((s | 0) + 3, 1274126177); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
  /* one pane in six is lit, and never two that touch, not even at the corners */
  function isWarm(i, j, s) { return (i + 2 * j + (s | 0)) % 5 === 0 && hash(i, j, s) > .22; }
  /* draws fn only right of x (to x1): the shade side */
  function strip(x, x1, y0, y1, fn) { var c = E.ctx; c.save(); c.beginPath(); c.rect(x, y0, x1 - x, y1 - y0); c.clip(); fn(); c.restore(); }

  /* ---------- tones: every colour of a building from its material; .t(c) takes any other colour into the same light and air ---------- */
  function tones(mat, shade, o) {
    var m = K.MAT[mat] || K.MAT.cream, b = m[0], s = m[1], C = K.C, air = o && o.air, at = o && o.t || 0, bright = mat === "slate" || mat === "glass" || mat === "sage";
    function a(c) { return air ? mix(c, air, at) : c; }
    var g = bright ? mix(C.glass, W, .42) : mix(C.glass, C.glassS, .45), P = shade ? {
      wall: s, lit: mix(s, W, .34), line: mix(s, C.navy, .16), core: mix(s, C.navy, .07), dark: mix(s, C.navy, .55), g: mix(g, C.navy, .3), gl: mix(g, C.navy, .14), gd: mix(g, C.navy, .46), warm: mix(C.warm, K.MAT.clay[0], .5), steel: mix(s, C.navy, .38)
    } : {
      wall: b, lit: mix(b, C.white, .72), line: mix(b, s, .75), core: mix(b, s, .32), dark: mix(s, C.navy, .38), g: g, gl: mix(g, W, .42), gd: mix(g, C.navy, .2), warm: C.warm, steel: mix(s, C.navy, .18)
    };
    for (var k in P) P[k] = k === "warm" && air ? mix(P[k], air, at * .45) : a(P[k]);
    /* tanks are the same pale stuff on every roof, only touched by the wall's colour; pj their joints, one step darker */
    P.pale = a(shade ? mix(mix(K.MAT.pale[1], W, .34), s, .14) : mix(mix(K.MAT.pale[0], C.white, .6), b, .12)); P.pj = mix(P.pale, a(shade ? mix(K.MAT.pale[1], C.navy, .16) : K.MAT.pale[1]), .6);
    P.quiet = at > .15; P.t = function (c) { return a(shade ? mix(c, C.navy, .27) : c); }; P.shade = shade; P.mat = m; return P;
  }

  /* ---------- small parts ---------- */
  /* a clipped bush by the hand of K.hedge: a flat foot, unequal domes, each with the sun along its own upper left rim, dark at the ground; about n domes over the width w */
  function bush(x, y, w, h, P, s) {
    var c = E.ctx, C = K.C, n = Math.max(1, Math.round(w / (h * 1.05))), step = w / n, i, d = [], body = P.t(mix(C.treeS, C.tree, .45)), lit = P.t(mix(C.tree, "#8fc97a", .55)), low = P.t(C.treeDS);
    for (i = 0; i < n; i++) { var r = Math.min(h * (.54 + .16 * hash(i, 5, s)), n > 1 ? step * .8 : w * .5); d.push([x + step * (i + .5), y - h * (n > 1 ? .74 + .26 * hash(i, 6, s) : 1) + r, r]); }
    c.save(); c.beginPath(); c.rect(x, y - 3 * h, w, 3 * h); c.clip();
    [1, 0].forEach(function (odd) { d.forEach(function (q, i) {
      if (i % 2 !== odd) return; var z = Math.max(1.6, q[2] * .26); c.save(); c.beginPath(); c.arc(q[0], q[1], q[2], 0, 6.2832); if (y > q[1]) c.rect(q[0] - q[2], q[1], 2 * q[2], y - q[1]); c.clip();
      R(q[0] - q[2], q[1] - q[2], 2 * q[2], 2 * q[2] + h, lit); E.circ(q[0] + z * .55, q[1] + z, q[2] + z * .3, body); R(q[0] - q[2], q[1] + q[2] * .35, 2 * q[2], h, body); c.restore();
    }); });
    c.beginPath(); d.forEach(function (q, i) { c.rect(q[0] - q[2], y - h * .16, 2 * q[2], h * .16); }); c.fillStyle = low; c.fill();
    if (h > 10) for (i = 0; i < n; i++) E.circ(d[i][0] + step * .3, y, step * .4, low, h * (.26 + .14 * hash(i, 7, s))); c.restore();
  }
  /* the outdoor unit of an air conditioner, 11 x 9, standing on whatever is at y + 9 */
  function ac(x, y, P) { R(x, y, 11, 9, P.t(K.C.white), 1.5); E.circ(x + 4.6, y + 4.5, 3, P.t(K.C.concS)); }
  /* an awning over a shop: a slope with a scalloped hem of true half circles, in one colour and its lighter sister */
  function awning(x, y, w, h, col, P) {
    var c = E.ctx, n = Math.max(3, Math.round(w / 9)), k = w / n, i, d = h - k / 2, lite = mix(col, W, .5);
    for (i = 0; i < n; i++) { c.fillStyle = P.t(i % 2 ? lite : col); c.beginPath(); c.moveTo(x + 3 + (w - 6) * i / n, y); c.lineTo(x + 3 + (w - 6) * (i + 1) / n, y); c.lineTo(x + k * (i + 1), y + d); c.arc(x + k * (i + .5), y + d, k / 2, 0, Math.PI); c.closePath(); c.fill(); }
  }
  /* a pane: glass with the sky in it (a lighter band at the top, or one slant of light: one way per building, P.slant), now and then a blind; lit = a
     warm room; band = always the level band, for a pane with a bar down its middle */
  function pane(x, y, w, h, P, lit, blind, band) {
    if (lit) { R(x, y, w, h, P.warm); R(x, y, w, Math.max(3, h * .22), mix(P.warm, P.t(K.C.box), .4)); return; }
    R(x, y, w, h, P.g); if (P.slant && w >= 11 && !blind && !band) E.poly([[x, y], [x + w * .62, y], [x + w * .24, y + h], [x, y + h]], P.gl); else R(x, y, w, Math.max(3, h * .3), P.gl);
    if (blind) { R(x, y, w, h * .55, mix(P.lit, P.g, .42)); R(x, y + h * .55 - 1, w, 3, P.gd); }
  }

  /* ---------- crowns: what stands on the roof. (x, w) = the slot, y = the roof, A lit tones, B shade tones ---------- */
  /* a box with its shade at the right third and a coping */
  function roofBox(x, y, w, h, A, B, cap) { var s = Math.round(w * .68); R(x, y - h, w, h, A.wall); R(x + s, y - h, w - s, h, B.wall); if (cap !== 0) { R(x - 2, y - h - 4, w + 4, 5, A.lit, 1.5); R(x + s, y - h - 4, w - s + 2, 5, B.lit, 1.5); } }
  /* both tones of a rounded shape: draws path d(c) lit, then its right part in shade */
  function twoTone(x0, xs, x1, y0, y1, lit, shade, d) { var c = E.ctx; c.beginPath(); d(c); c.fillStyle = lit; c.fill(); strip(xs, x1, y0, y1, function () { c.beginPath(); d(c); c.fillStyle = shade; c.fill(); }); }
  var CROWN = {
    /* a lying water tank on four legs */
    tank: function (x, y, w, A, B) { var tw = E.clamp(w * .8, 26, 40), tx = E.clamp(x + (w - tw) / 2, x, x + Math.max(0, w - tw)), i, xs = tx + tw * .62 + 4; for (i = 0; i < 2; i++) { R(tx + 6 + i * (tw - 16), y - 14, 4, 14, B.steel); } R(tx + 3, y - 15, tw - 6, 4, B.steel);
      twoTone(tx, xs, tx + tw, y - 40, y - 10, A.pale, B.pale, function (c) { c.roundRect(tx, y - 36, tw, 22, 9); }); if (tw > 32) R(tx + tw * .28, y - 36, 4, 22, A.pj); R(xs - 4, y - 36, 4, 22, A.pj); },
    /* a standing drum with a domed lid */
    drum: function (x, y, w, A, B) { var tw = Math.min(26, w * .7), tx = x + (w - tw) / 2, xs = tx + tw * .66; R(tx + 2, y - 10, 4, 10, B.steel); R(tx + tw - 6, y - 10, 4, 10, B.steel); R(tx - 1, y - 12, tw + 2, 4, B.steel);
      twoTone(tx, xs, tx + tw, y - 50, y - 12, A.pale, B.pale, function (c) { c.moveTo(tx, y - 12); c.lineTo(tx, y - 34); c.bezierCurveTo(tx + 2, y - 42, tx + tw - 2, y - 42, tx + tw, y - 34); c.lineTo(tx + tw, y - 12); }); [35, 23].forEach(function (d) { R(tx, y - d, tw, 3, A.pj); R(xs, y - d, tx + tw - xs, 3, B.pj); }); },
    /* a panelled water tank, the pale cube of every Tokyo roof: three by two panels, a hatch at the left */
    cube: function (x, y, w, A, B) { var tw = Math.min(38, Math.round(w * .8)), tx = Math.round(x + (w - tw) / 2), i, u = Math.round(tw / 3), xs = tx + 2 * u + 1; for (i = 0; i < 3; i++) R(tx + 3 + i * (tw - 10) / 2, y - 7, 4, 7, B.steel); R(tx - 1, y - 9, tw + 2, 4, B.steel); R(tx + tw * .12, y - 38, 7, 5, A.pj, [1, 1, 0, 0]);
      function body(P) { R(tx, y - 35, tw, 26, P.pale, [2, 2, 0, 0]); R(tx, y - 24, tw, 3, P.pj); R(tx + u - 2, y - 35, 3, 26, P.pj); R(tx + 2 * u - 2, y - 35, 3, 26, P.pj); } body(A); strip(xs, tx + tw, y - 36, y - 9, function () { body(B); }); },
    /* a plant room with louvres */
    plant: function (x, y, w, A, B) { var bw = Math.min(58, w * .84), bx = x + (w - bw) / 2, i; roofBox(bx, y, bw, 24, A, B); for (i = 0; i < 3; i++) R(bx + 6, y - 19 + i * 6, bw * .5, 3, A.line); R(bx + bw * .78, y - 14, 7, 14, B.dark); },
    /* the stair's head with its door and a lamp */
    stair: function (x, y, w, A, B) { var bw = Math.min(34, w * .7), bx = x + (w - bw) / 2; roofBox(bx, y, bw, 27, A, B); R(bx + 5, y - 17, 9, 17, A.steel); R(bx + 5, y - 17, 3, 17, A.dark); R(bx + 17, y - 19, 5, 8, A.g); R(bx + bw - 1, y - 9, 12, 9, A.lit, 1); R(bx + bw + 6, y - 9, 5, 9, B.lit, 1); },
    /* a roof garden: beds, a small tree, a pergola */
    garden: function (x, y, w, A) { var tx = x + w * .22; R(tx - 2, y - 18, 4, 18, A.t(K.C.trunk)); E.circ(tx + 5, y - 21, 9, A.t(K.C.treeS)); E.circ(tx - 6, y - 20, 8, A.t(K.C.treeS)); E.circ(tx - 1, y - 27, 10, A.t(K.C.treeS)); E.circ(tx - 3, y - 27, 7.5, A.t(K.C.tree)); E.circ(tx - 8, y - 20, 5, A.t(K.C.tree)); E.circ(tx - 5.5, y - 29.5, 4.6, A.t(mix(K.C.tree, K.C.treeL, .75)));
      bush(x + w * .36, y - 1, w * .24, 12, A, w); if (w > 80) bush(x + 3, y - 1, Math.max(11, w * .1), 9, A, 3); var px = x + w * .66, pw = w * .28; [0, 1].forEach(function (i) { R(px + 2 + i * (pw - 8), y - 21, 4, 21, A.lit); }); R(px - 3, y - 24, pw + 6, 4, A.lit); if (pw > 24) bush(px + 7, y - 1, pw - 14, 9, A, 9); },
    /* a mast with two arms on its box */
    mast: function (x, y, w, A, B) { var cx = Math.round(x + w * .5); roofBox(cx - 11, y, 22, 12, A, B); R(cx - 2, y - 70, 4, 56, B.wall); R(cx - 3, y - 36, 6, 22, B.steel); R(cx - 9, y - 58, 18, 3.5, B.wall); R(cx - 6, y - 49, 12, 3.5, B.wall); E.circ(cx, y - 71, 3.5, A.lit); },
    /* a billboard on its frame, quite empty: a clean field with one slant of light and three lamps */
    board: function (x, y, w, A, B, s) { var bw = Math.min(92, w * .86), bx = x + (w - bw) / 2, bh = Math.min(40, bw * .5), t = y - 11 - bh, i, f = [K.C.steelL, K.MAT.sage[0], K.MAT.clay[0]][s % 3], c = E.ctx; for (i = 0; i < 3; i++) R(bx + 7 + i * (bw - 18) / 2, y - 14, 4, 14, B.steel); R(bx, t, bw, bh, A.lit, 2); R(bx + 4, t + 4, bw - 8, bh - 8, A.t(f));
      c.save(); c.beginPath(); c.rect(bx + 4, t + 4, bw - 8, bh - 8); c.clip(); E.poly([[bx + bw * .16, t + bh], [bx + bw * .4, t], [bx + bw * .56, t], [bx + bw * .32, t + bh]], A.t(mix(f, W, .3))); R(bx + bw * .84, t, bw * .16, bh, B.t(f)); c.restore(); for (i = 0; i < 3; i++) { R(bx + bw * (.2 + i * .3) - 1.5, t - 6, 3, 7, B.steel); R(bx + bw * (.2 + i * .3) - 4, t - 8, 9, 3.5, A.lit, 1.5); } },
    /* one storey set back, with its own windows and coping */
    step: function (x, y, w, A, B) { var bw = Math.round(w * .74), bx = x + Math.round((w - bw) * .4), n = Math.max(2, Math.round(bw / 22)), i, k = (bw - 8) / n; roofBox(bx, y, bw, 30, A, B); for (i = 0; i < n; i++) pane(bx + 7 + i * k, y - 21, k - 6, 13, bx + 7 + (i + .5) * k > bx + bw * .68 ? B : A, false); roofBox(bx + bw * .18, y - 34, bw * .3, 13, A, B); },
    /* cooling units in a row, each with its fan cowl */
    chill: function (x, y, w, A, B) { var n = Math.max(1, Math.min(4, Math.floor((w - 4) / 24))), i, x0 = E.clamp(x + (w - n * 24) / 2, x + 2, Math.max(x + 2, x + w - n * 24)); R(x0 - 2, y - 5, n * 24, 5, B.steel); for (i = 0; i < n; i++) { var u = x0 + i * 24; R(u, y - 20, 20, 16, A.lit, 1.5); R(u + 14, y - 20, 6, 16, B.lit, 1.5); R(u + 3, y - 12, 9, 4, A.line); R(u + 4, y - 24, 12, 5, B.steel, 1.5); } },
    /* a round metal roof */
    vault: function (x, y, w, A, B) { var h = Math.min(30, w * .26), c = E.ctx, xs = x + w * .8; function arch(c) { c.moveTo(x + 5, y); c.bezierCurveTo(x + w * .16, y - h * 1.33, x + w * .84, y - h * 1.33, x + w - 5, y); }
      function rim(col) { c.strokeStyle = col; c.lineWidth = 4; c.lineCap = "butt"; c.beginPath(); arch(c); c.stroke(); }
      twoTone(x + 5, xs, x + w, y - h - 4, y + 1, A.t(mix(K.C.steelL, K.MAT.pale[0], .5)), A.t(mix(K.C.steel, K.MAT.slate[1], .5)), arch); rim(A.lit); strip(xs, x + w, y - h - 6, y + 1, function () { rim(B.lit); }); },
    /* the open frame round a tower's top */
    frame: function (x, y, w, A, B) { var n = Math.max(3, Math.round(w / 22)), i, k = (w - 12) / n; roofBox(x + w * .26, y, w * .4, 16, A, B); for (i = 0; i <= n; i++) R(x + 4 + i * k, y - 25, 4, 25, i > n * .78 ? B.wall : A.lit); R(x + 2, y - 28, w - 4, 6, A.lit, 1.5); R(x + w * .82, y - 28, w * .18 - 2, 6, B.lit, 1.5); },
    /* two dishes looking up to the south, and their cabin */
    dish: function (x, y, w, A, B) { var c = E.ctx, cx = x + w * .3; roofBox(x + w * .54, y, Math.min(26, w * .36), 15, A, B); [[cx, 12], [cx + 19, 8]].forEach(function (d) { R(d[0] - 2, y - d[1] - 6, 4, d[1] + 6, B.steel); c.save(); c.translate(d[0], y - d[1] - 9); c.rotate(-.7); c.fillStyle = A.lit; c.beginPath(); c.arc(0, -d[1] * .5, d[1], .12, Math.PI - .12); c.closePath(); c.fill(); c.fillStyle = B.lit; c.beginPath(); c.ellipse(0, -d[1] * .4, d[1] * .99, d[1] * .28, 0, 0, 6.2832); c.fill(); R(-1.5, -d[1] * 1.15, 3, d[1] * .8, B.steel); c.restore(); }); },
    /* a rail all along the edge, may be added to any other */
    rail: function (x, y, w, A) { var n = Math.max(3, Math.round(w / 22)), i; for (i = 0; i <= n; i++) R(x + 2 + i * (w - 7) / n, y - 12, 3, 12, A.steel); R(x + 2, y - 13, w - 4, 3.5, A.lit); }
  };
  function crowns(kind, x, y, w, A, B, seed) {
    if (!kind || kind === "none") return; var l = String(kind).split("+").filter(function (k) { return CROWN[k]; }), m = l.filter(function (k) { return k !== "rail"; }), wide = { garden: 1, step: 1, vault: 1, frame: 1, board: 1 };
    if (l.length > m.length) CROWN.rail(x, y, w, A);
    m.forEach(function (k, i) { var one = m.length === 1, sw = m.length > 1 ? w * .5 : wide[k] || w < 56 ? w : w * .62, sx = !one ? x + i * w * .5 : wide[k] || w < 56 ? x : x + (seed % 3) * w * .19; CROWN[k](sx, y, sw, A, B, seed); });
  }

  /* ---------- ground floors. (x, w), y the ground, h high; P the tones of this side ---------- */
  var SHOPS = [function () { return K.C.steel; }, function () { return K.C.treeS; }, function () { return K.MAT.clay[1]; }, function () { return K.C.steelL; }];
  /* seen = [x0, x1]: the part no nearer building hides. An awning that would be cut by a neighbour is a level sign instead: one or two scallops alone read as loose tongues */
  function shopFronts(x, w, y, h, P, s, seen) {
    var n = Math.max(1, Math.min(4, Math.round(w / 42))), k = (w - 6) / n, i, X; R(x, y - h, w, h, P.core);
    for (i = 0; i < n; i++) { X = x + 5 + i * k; var bw = k - 5, warm = hash(i, 40, s) > .35, door = bw * .34; R(X, y - h + 6, bw, h - 6, P.dark); pane(X + 3, y - h + 9, bw - door - 7, h - 15, P, warm); R(X + 3, y - 6, bw - door - 7, 6, P.steel); R(X + bw - door - 1, y - h + 10, door - 2, h - 10, warm ? P.warm : P.gl); if (door > 15) R(X + bw - door * .5 - 3.5, y - h + 10, 3, h - 10, P.dark);
      if (hash(i, 41, s) > .3 && !(seen && (X - 2 < seen[0] || X + bw + 2 > seen[1]))) awning(X - 2, y - h + 3, bw + 4, 13, SHOPS[(s + i) % 4](), P); else { R(X - 1, y - h + 1, bw + 2, 9, P.t(SHOPS[(s + i + 1) % 4]()), 1.5); } }
  }
  function lobby(x, w, y, h, P, s) {
    var n = Math.max(3, Math.round(w / 20)), k = (w - 12) / n, d = (n - 1) >> 1, i; R(x, y - h, w, h, P.core); R(x + 6, y - h + 5, w - 12, h - 5, P.dark);
    for (i = 0; i < n; i++) if (i !== d) pane(x + 8 + i * k, y - h + 8, k - 4, h - 12, P, i === d + 1 || i === d - 1 && n > 4, false);
    R(x + 7 + d * k, y - h + 8, k - 2, h - 8, P.gl); R(x + 5.5 + (d + .5) * k, y - h + 8, 3, h - 8, P.dark); R(x + 1 + d * k, y - h + 2, k + 10, 6, P.lit, 1.5); R(x + 6, y - 4, w - 12, 4, P.steel);
  }
  function homeDoor(x, w, y, h, P, s) {       /* the foot of a block of flats: a tiled wall, a warm entrance under the stair, windows behind a hedge */
    var d = 26, core = flatsPlan(x, w, s).core, dx = Math.round(E.clamp(core[0] + core[1] / 2 - d / 2, x + 8, x + w - d - 8)); R(x, y - h, w, h, P.core); R(x, y - 5, w, 5, P.line);
    [[x + 6, dx - 8], [dx + d + 8, x + w - 6]].forEach(function (g, a) { var hw = g[1] - g[0], n = Math.max(1, Math.round(hw / 26)), i; if (hw < 18) return; if (hw >= 34) for (i = 0; i < n; i++) pane(g[0] + 4 + i * hw / n, y - h + 8, hw / n - 8, 10, P, false, i % 2); bush(g[0], y, hw, 12, P, s + a); });
    R(dx, y - h + 7, d, h - 7, P.dark); R(dx + 3, y - h + 10, d - 6, h - 10, P.warm); R(dx + d / 2 - 1.5, y - h + 10, 3, h - 10, P.dark); R(dx - 4, y - h + 3, d + 8, 6, P.lit, 1.5);
  }
  /* ---------- how a front is divided. Each plan says where its panes stand, and sx, where the shade begins: always at the edge of a pane, never
     a sliver inside it ---------- */
  function near(want, l) { return l.reduce(function (a, b) { return Math.abs(b - want) < Math.abs(a - want) ? b : a; }); }
  function flatsPlan(x, w, s) {               /* bays[i] = left edge of bay i, k wide; groups = [x, w, number of the first bay, how many]; the stair core stands at the left (even s) or after the first bay */
    var cw = Math.round(Math.max(18, w * .2)), split = s % 2 === 1 && w >= 84, room = w - cw - (split ? 11 : 6), n = Math.max(split ? 2 : 1, Math.min(4, Math.round(room / 34))), k = room / n, a = split ? x + 5 + k : x, i, bays = [];
    for (i = 0; i < n; i++) bays.push(split && !i ? x + 5 : a + cw + (i - (split ? 1 : 0)) * k);
    var wid = k - 4, dw = wid >= 28 ? Math.round(Math.min(wid * .62, wid - 15)) : Math.round(wid * .62), right = n === 1 || (n - 1 + s) % 2, end = x + w - 8, dx = right ? end - dw - 2 : end - wid + 2;
    return { bays: bays, k: k, wid: wid, dw: dw, core: [a, cw], groups: split ? [[x + 5, k, 0, 1], [a + cw, room - k, 1, n - 1]] : [[x + cw, room, 0, n]], sx: near(x + w * .82, [dx, dx + dw / 2 + 1.5, dx + dw]) };
  }
  function officePlan(x, w) { var n = w < 84 ? Math.max(3, Math.round((w - 10) / 17)) : Math.max(5, Math.min(6, Math.round((w - 10) / 19.5))), k = (w - 10) / n; return { n: n, k: k, ww: Math.round(k - 6), at: function (i) { return x + 8 + Math.round(i * k); }, sx: x + 7 + Math.round((n - 1) * k) }; }
  function ribbonPlan(x, w, s) { var core = s % 2 && w >= 84 ? Math.round(w * .16) : 0, bx = x + core + 6, bw = w - core - 12, n = Math.max(3, Math.min(6, Math.round(bw / 18.5))), k = bw / n; return { core: core, bx: bx, bw: bw, n: n, k: k, at: function (i) { return bx + Math.round(i * k); }, sx: bx + Math.round((n - 1) * k) + 1.5 }; }
  function glassPlan(x, w) { var n = w < 76 ? 4 : Math.max(5, Math.min(6, Math.round(w / 19))); function at(i) { return x + 5 + Math.round(i * (w - 10) / n); } return { n: n, at: at, sx: at(n - 1) + 2 }; }
  function shopPlan(x, w, s) { var st = w > 58 ? 24 : 0, left = s % 2 === 1, bx = x + (st && left ? st + 4 : 6), bw = w - st - 10, n = bw > (st ? 46 : 36) ? 3 : 2, k = bw / n; return { st: st, px: left ? x + 4 : x + w - st, bx: bx, bw: bw, n: n, k: k, fx: st && left ? x + st : x, fw: w - st, sx: st && !left ? x + w - st + 10 : Math.round(bx + (n - 1) * k + 2) }; }
  var PLAN = { flats: flatsPlan, offices: officePlan, ribbon: ribbonPlan, glass: glassPlan, shop: shopPlan };

  /* ---------- the families: the front between T (top of the wall) and G (top of the ground floor), in the tones P ---------- */
  var FACE = {
    /* balconies: a stair core with its small windows, and bays with a sliding door, an outdoor unit, a plant, a quilt airing */
    flats: function (x, w, T, G, P, s) {
      var p = flatsPlan(x, w, s), n = p.bays.length, k = p.k, bwid = p.wid, dw = p.dw, nf = Math.max(1, Math.round((G - T - 13) / 25)), f = (G - T - 13) / nf, cx = p.core[0], cw = p.core[1], first = cx === x, style = (s >> 1) % 3, i, j;
      R(first ? x + 4 : cx, T, first ? cw - 4 : cw, G - T, P.core); R(cx + cw - 3, T, 3, G - T, P.line); if (!first) R(cx, T, 3, G - T, P.line);
      for (j = 0; j < nf; j++) { var y = T + 13 + j * f, py = y + f - 13; pane(cx + cw / 2 - 4, y + 2, 8, f - 13, P, j % 4 === s % 4);
        for (i = 0; i < n; i++) { var X = p.bays[i] + 2, r = hash(i, j, s + 50), dh = f - 5, right = n === 1 || (i + s) % 2, warm = isWarm(i, j, s), dx = right ? X + bwid - dw - 2 : X + 2; R(X, y, bwid, dh, P.dark); pane(dx, y + 3, dw, dh - 3, P, warm, false, true); R(dx + dw / 2 - 1.5, y + 3, 3, dh - 3, P.lit); if (!warm && r > .45) R(dx, y + 3, Math.round(dw * .26), dh - 3, P.lit);
          if (P.quiet || bwid - dw - 4 < 11) continue; var fx = right ? X + (bwid - dw - 2) / 2 : X + bwid - (bwid - dw - 2) / 2;       /* the free wall beside the door */
          if (r < .38) ac(Math.round(fx - 5.5), py - 9, P); else if (r > .82) { E.circ(fx + 1.5, py - 2, 5, P.t(K.C.treeS)); E.circ(fx - 1.5, py - 5, 4, P.t(K.C.tree)); }
        }
        p.groups.forEach(function (g) { var gx = g[0], gw = g[1], m = g[3], q; function quilt(q) { return !P.quiet && j < nf - 1 && (g[2] + q + 3 * j + s) % 4 === 1 && hash(g[2] + q + 5, j * 3 + 2, s + 90) > .62; }
          if (style === 2) { R(gx, py, gw, 4, P.lit); R(gx, py + 4, gw, 6, mix(P.gl, P.wall, .35)); R(gx, py + 9, gw, 4, P.line); for (q = 0; q <= m; q++) R(E.clamp(gx + q * k - 1.75, gx, gx + gw - 3.5), py, 3.5, 11, P.lit); }
          else { R(gx, py, gw, 10, P.lit); R(gx, py + 9, gw, 4, P.line); if (style === 1) for (q = 0; q < m; q++) if (!quilt(q)) R(gx + q * k + k * .3, py + 4, k * .4, 3, P.line); }
          for (q = 0; q < m; q++) if (quilt(q)) { var dye = [K.MAT.clay, K.MAT.slate, K.MAT.sage], di = (g[2] + q + j + s) % 3, col = dye[dye[di] === P.mat ? (di + 1) % 3 : di][0]; R(gx + q * k + k * .28, py - 2, k * .44, 14, P.t(col)); R(gx + q * k + k * .28, py - 2, k * .44, 3, P.t(mix(col, K.C.navy, .22))); }
        });
      }
    },
    /* windows in a wall. Three ideas: single windows with a sill; tall slots over two floors; pairs under a row of arches */
    offices: function (x, w, T, G, P, s) {
      var p = officePlan(x, w), n = p.n, k = p.k, ww = p.ww, v = s % 3, i, j, f, nf, X, y, c = E.ctx;
      if (v === 1) { nf = Math.max(1, Math.round((G - T - 16) / 50)); f = (G - T - 16) / nf; for (j = 0; j < nf; j++) { y = T + 16 + j * f; var hh = f - 10, m = Math.round(hh * .5); for (i = 0; i < n; i++) { X = p.at(i); var bl = hash(i, j, s) > .7; pane(X, y, ww, hh, P, false, false, bl); if (bl) { R(X, y, ww, hh * .26, mix(P.lit, P.g, .36)); R(X, y + hh * .26, ww, 3, P.gd); } if (isWarm(i, j * 2, s)) pane(X, y + m, ww, hh - m, P, true); R(X, y + m - 2, ww, 5, P.line); } R(x + 4, y + f - 7, w - 8, 3, P.line); } return; }
      nf = Math.max(1, Math.round((G - T - 14) / 26)); f = (G - T - 14) / nf;
      for (j = 0; j < nf; j++) for (i = 0; i < n; i++) { X = p.at(i); y = T + 14 + j * f; var wh = f - 11, r = hash(i, j, s + 20);
        if (v === 2 && j === 0) { c.save(); c.beginPath(); c.moveTo(X, y + wh); c.lineTo(X, y + ww / 2 - 3); c.arc(X + ww / 2, y + ww / 2 - 3, ww / 2, Math.PI, 0); c.lineTo(X + ww, y + wh); c.closePath(); c.fillStyle = P.g; c.fill(); c.clip(); R(X, y - 4, ww, 9, P.gl); c.restore(); }
        else pane(X, y, ww, wh, P, isWarm(i, j, s), r > .72, v === 2);
        if (v === 2) R(X + ww / 2 - 1.5, y, 3, wh, P.lit); R(X - 1, y + wh, ww + 2, 3, P.lit); if (v === 0 && r < .16 && i % 2 && ww > 13 && !P.quiet && !isWarm(i, j, s)) ac(X + ww - 11, y + wh - 9, P); }
      if (v === 2) R(x, T + 14 + f - 6, w, 4, P.line);
    },
    /* long bands of glass between slabs that stand out a little; with an odd seed a stair core at the left */
    ribbon: function (x, w, T, G, P, s) {
      var p = ribbonPlan(x, w, s), bx = p.bx, n = p.n, nf = Math.max(1, Math.round((G - T - 12) / 24)), f = (G - T - 12) / nf, i, j;
      for (j = 0; j < nf; j++) { var y = T + 12 + j * f, last = j === nf - 1, wh = f - (last ? 5 : 9), sl = p.core ? x + p.core : x - 2, sw = x + w + (p.core ? 0 : 2) - sl; pane(bx, y, p.bw, wh, P, false, false, w < 84);
        for (i = 0; i < n; i++) { if (isWarm(i, j, s)) pane(p.at(i), y, p.at(i + 1) - p.at(i), wh, P, true); else if (hash(i, j, s) > .78) R(p.at(i), y, p.at(i + 1) - p.at(i), wh * .5, mix(P.lit, P.g, .36)); } for (i = 1; i < n; i++) R(p.at(i) - 1.5, y, 3, wh, P.wall);
        if (!last) { R(sl, y + wh, sw, 4, P.lit); R(Math.max(sl, x), y + wh + 4, x + w - Math.max(sl, x), 3, P.line); } }
      if (p.core) { R(x, T, p.core, G - T, P.core); for (j = 0; j < nf; j++) R(x + p.core / 2 - 1, T + 14 + j * f, 6, f - 9, P.gl); }
    },
    /* a wall of glass: the skyline and the sky in it as flat shapes, a grid over them, a plant floor on top */
    glass: function (x, w, T, G, P, s) {
      var p = glassPlan(x, w), n = p.n, top = T + 22, nf = Math.max(2, Math.round((G - top - 2) / 21)), f = (G - top) / nf, c = E.ctx, i, j, H = G - top, b = P.mat[0], frame = P.shade ? mix(P.mat[1], K.C.navy, P.mat === K.MAT.cream || P.mat === K.MAT.pale ? .06 : .26) : mix(P.mat[1], b, .18), g = P.t(mix(mix(b, mix(K.C.mark, W, .4), .42), W, .16)), gl = P.t(mix(b, W, .62)), gd = P.t(mix(mix(b, P.mat[1], .5), mix(K.C.mark, W, .15), .25));
      frame = P.t(frame); R(x, T, w, G - T, frame); c.save(); c.beginPath(); c.rect(x + 5, top, w - 10, H); c.clip(); R(x, top, w, H, g);
      /* the town opposite, mirrored low in the glass */
      var hx = x, u = 0; while (hx < x + w) { var hw = w * (.2 + .16 * hash(u, 1, s)), hh = H * (.16 + .2 * hash(u, 2, s)); R(hx, G - hh, hw, hh, gd); hx += hw; u++; }
      if (!P.shade) { var q = w * .85, y0 = top + H * .06 + (s % 4) * 9; E.poly([[x, y0 + q], [x + w, y0], [x + w, y0 + w * .42], [x, y0 + q + w * .42]], gl); E.poly([[x, y0 + q + w * .56], [x + w, y0 + w * .56], [x + w, y0 + w * .7], [x, y0 + q + w * .7]], gl); }
      for (j = 0; j < nf; j++) for (i = 0; i < n; i++) if (isWarm(i, j, s) && hash(i, j, s + 5) > .45) R(p.at(i), top + j * f, p.at(i + 1) - p.at(i), f, P.warm);
      for (i = 1; i < n; i++) R(p.at(i) - 2, top, 4, H, frame); for (j = 1; j < nf; j++) R(x, top + j * f - 2, w, 4, frame); c.restore();
      for (i = 0; i < 2; i++) R(x + 9, T + 8 + i * 6.5, w - 18, 3.5, mix(frame, P.t(K.C.navy), .3));
    },
    /* the narrow house of many small firms: an iron stair up one side, a big window and an empty sign on every floor, blades of empty signs */
    shop: function (x, w, T, G, P, s) {
      var p = shopPlan(x, w, s), bx = p.bx, bw = p.bw, k = p.k, nf = shopFloors(T, G), f = (G - T - 12) / nf, i, j;
      for (j = 0; j < nf; j++) { var y = T + 12 + j * f, wh = f - 14, r = hash(3, j, s), unit = (j + s) % 2 === 0 && k > 13 ? 1 : 0;    /* on every second floor one window less, and the outdoor unit on that piece of wall */
        R(bx + unit * k, y, bw - unit * k, wh, P.dark); for (i = unit; i < p.n; i++) pane(Math.round(bx + i * k) + 2, y + 2, Math.round(k) - 4, wh - 4, P, isWarm(i, j, s), hash(i, j, s) > .7); R(bx - 2, y + wh, bw + 4, 3, P.lit); if (unit) ac(Math.round(bx + k / 2 - 6), y + wh - 9, P); if (r < .62) R(bx, y + wh + 4, bw, 6, P.t([K.MAT.slate[1], K.MAT.sage[1], K.MAT.clay[1]][(j + s) % 3]), 1); }
    }
  };
  function shopFloors(T, G) { return Math.max(1, Math.round((G - T - 12) / 29)); }
  /* the iron stair of a shop house, from the roof down to the street: x, w its open shaft; T the roof, G the top of the ground floor, y the street */
  function ironStair(x, w, T, G, y, P) {
    var nf = shopFloors(T, G), f = (G - T - 12) / nf, l = [T + 2], c = E.ctx, i, j, n = 5; for (j = 1; j < nf; j++) l.push(Math.round(T + 12 + j * f - 4)); l.push(G); if (y > G) l.push(y);
    var back = mix(P.core, P.dark, .62), flight = P.lit, rail = mix(P.lit, back, .3);
    c.save(); c.beginPath(); c.rect(x, T, w, G - 5 - T); c.rect(x, G + 3, w, Math.max(0, y - G - 3)); c.clip(); R(x, T, w, y - T, back);
    for (j = 0; j + 1 < l.length; j++) { var a = l[j], b = l[j + 1], d = j % 2 ? -1 : 1, x0 = d > 0 ? x + 1 : x + w - 1, run = (w - 2) / n * d, rise = (b - a) / n;
      /* the handrail with its post, then the flight: steps on top, a straight string below */
      var hr = j ? 6.5 : 11; E.poly([[x0, a - hr], [x0 + run * n, b - 11], [x0 + run * n, b - 7.5], [x0, a - hr + 3.5]], rail);
      c.fillStyle = flight; c.beginPath(); c.moveTo(x0, a); for (i = 0; i < n; i++) { c.lineTo(x0 + run * i, a + rise * (i + .35)); c.lineTo(x0 + run * (i + 1), a + rise * (i + .35)); } c.lineTo(x0 + run * n, b + 5); c.lineTo(x0, a + 7); c.closePath(); c.fill(); }
    /* the landings, each with its solid parapet, in front of the flights */
    for (j = 1; j < l.length; j++) { b = l[j]; if (b < G) { R(x, b - 7, w, 7, P.lit); R(x, b, w, 3, P.line); } else if (b === G) R(x, G - 12, w, 7, P.lit); }
    c.restore();
  }
  /* the blade signs of a shop house, standing out over the street; quite empty */
  function blades(x, T, G, A, s) { var n = Math.max(2, Math.floor((G - T - 24) / 30)), i, l = [K.C.steel, K.MAT.sage[1], K.C.white, K.MAT.clay[0], K.C.steelL]; R(x + 1, T + 16, 5, 3.5, A.steel); R(x + 1, T + n * 29 - 1, 5, 3.5, A.steel); for (i = 0; i < n; i++) { var y = T + 12 + i * 29, c = l[(i + s) % 5]; R(x + 4, y, 13, 26, A.t(c), 1.5); R(x + 13, y, 4, 26, A.t(mix(c, K.C.navy, .25)), 1.5); } }

  /* a whole building; dark = all of it in its shade tones and without a crown: what a neighbour's cast shadow falls on */
  function build(x, y, w, h, family, mat, crown, seed, o, dark) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (!FACE[family]) family = "offices";
    var B = tones(mat, true, o), A = dark ? B : tones(mat, false, o), T = y - h, gh = o.base === false ? 0 : Math.round(E.clamp(h * .16, 25, 32)), G = y - gh, p = PLAN[family](x, w, seed), sx = x + w - p.sx > w * .28 ? x + Math.round(w * .8) : p.sx, sw = x + w - sx;
    A.slant = B.slant = (seed >> 1) % 2 === 0;
    if (o.foot !== false && !dark) footShadow(x, y, w, 5);
    if (!dark) crowns(crown, x, T - 5, w, A, B, seed);
    function front(P) {
      R(x, T, w, h, P.wall); FACE[family](x, w, T, G, P, seed);
      if (gh) { if (family === "shop") { R(x, G, w, gh, P.core); shopFronts(p.fx, p.fw, y, gh, P, seed, o.seen); } else (family === "flats" ? homeDoor : family === "glass" || family === "offices" && seed % 2 ? lobby : shopFronts)(x, w, y, gh, P, seed, o.seen); R(x - 2, G - 5, w + 4, 5, P.lit, 1.5); R(x, G, w, 3, P.line); }
      if (p.st) ironStair(p.px, p.st - 4, T, G, y, P);
    }
    front(A); if (family !== "glass") R(x, T, 4, G - T - 5, A.lit); if (!dark) strip(sx, x + w + 4, T, y, function () { front(B); });
    if (family === "shop" && gh) blades(x + w, T, G, A, seed);
    /* the coping, and its shadow on the wall */
    R(x, T, w, 4, A.line); R(sx, T, sw, 4, B.line); R(x - 3, T - 6, w + 6, 8, A.lit, 2); R(sx, T - 6, sw + 3, 8, B.lit, [0, 2, 2, 0]);
  }
  /* the flat shadow at the foot, falling to the right: a level sheet h high with soft lower corners */
  function footShadow(x, y, w, h) { var c = E.ctx; c.fillStyle = E.rgba(K.C.navy, .2); c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.bezierCurveTo(x + w + h * 1.2, y, x + w + h * 2.4, y + h * .35, x + w + h * 2.4, y + h * .6); c.bezierCurveTo(x + w + h * 2.4, y + h * .9, x + w + h * 1.6, y + h, x + w + h, y + h); c.lineTo(x + h * 1.6, y + h); c.bezierCurveTo(x + h * .6, y + h, x, y + h * .7, x, y); c.closePath(); c.fill(); }

  K.bld = function (x, y, w, h, family, mat, crown, seed, o) { seed = Math.abs(seed | 0); if (family === "house") return K.house(x, y, w, h, seed, o); build(x, y, w, h, family, mat, crown, seed, o || {}, false); };
  /* ---------- Japanese houses. Everything is measured in u, a fortieth of the height ---------- */
  function houseTones(i, shade, o) {
    var M = K.MAT, C = K.C, tea = i % 2 === 1, air = o && o.air, at = o && o.t || 0, brown = mix(M.tea[0], C.boxS, .4), r = tea ? mix(brown, C.trunk, .3) : mix(M.slate[1], C.navy, .3);
    function a(c) { if (shade) c = mix(c, C.navy, .27); return air ? mix(c, air, at) : c; }
    var wall = [mix(M.cream[0], W, .45), M.cream[0], mix(M.cream[0], M.tea[0], .28)][(i * 2 + (i >> 1)) % 3];
    return { roof: a(r), rib: a(tea ? mix(r, C.trunk, .3) : mix(r, C.navy, .2)), top: a(tea ? mix(r, M.cream[0], .5) : mix(r, W, .42)), wall: a(shade ? mix(wall, M.cream[1], .4) : wall), under: a(mix(wall, C.trunk, .36)), wood: a(mix(brown, C.trunk, .5)), woodD: a(mix(C.trunk, C.navy, .18)), woodL: a(mix(brown, M.cream[0], .35)), paper: a(mix(C.white, M.cream[0], .2)), warm: a(C.warm), g: a(mix(C.glass, C.glassS, .5)), stone: a(mix(M.pale[1], M.tea[0], .25)), t: a };
  }
  /* a tiled roof seen from its long side: eaves from x0 to x1 at y0, ridge from r0 to r1 at y1, slopes that sag like a real tiled roof; hip = the
     upright little gable of a hip-and-gable roof, as a share of the height; skirt = a roof that leans on a wall, so without ridge tiles */
  function tiled(x0, x1, y0, r0, r1, y1, hip, u, P, skirt) {
    var c = E.ctx, H = y0 - y1, gy = y1 + H * hip, i;
    function shape() { c.beginPath(); c.moveTo(x0, y0 - 1.6 * u); c.bezierCurveTo(x0 + (r0 - x0) * .4, y0 - (y0 - gy) * .2 - u, r0 - (r0 - x0) * .3, gy + (y0 - gy) * .36, r0, gy); if (hip) c.lineTo(r0 + .5 * u, y1); c.lineTo(hip ? r1 - .5 * u : r1, y1); if (hip) c.lineTo(r1, gy); c.bezierCurveTo(r1 + (x1 - r1) * .3, gy + (y0 - gy) * .36, x1 - (x1 - r1) * .4, y0 - (y0 - gy) * .2 - u, x1, y0 - 1.6 * u); c.lineTo(x1 - 2 * u, y0 + u); c.lineTo(x0 + 2 * u, y0 + u); c.closePath(); }
    shape(); c.fillStyle = P.roof; c.fill(); c.save(); shape(); c.clip();
    var n = Math.max(4, Math.round((x1 - x0) / Math.max(8.5 * u, 9))); c.strokeStyle = P.rib; c.lineWidth = Math.max(3, 2.6 * u); c.lineCap = "butt";
    for (i = 1; i < n; i++) { var v = i / n, bx = x0 + (x1 - x0) * v, tx = r0 + (r1 - r0) * v; c.beginPath(); c.moveTo(tx, y1); c.quadraticCurveTo(tx + (bx - tx) * .3, y1 + H * .55, bx, y0 + u); c.stroke(); }
    if (hip) { R(x0, gy, x1 - x0, Math.max(3, 2.6 * u), P.rib); }
    c.restore();
    /* the eave: a level band with its ends turned up a little */
    c.fillStyle = P.top; c.beginPath(); c.moveTo(x0 - u, y0 - 1.7 * u); c.quadraticCurveTo(x0 + 7 * u, y0 - .6 * u, x0 + 14 * u, y0 - .6 * u); c.lineTo(x1 - 14 * u, y0 - .6 * u); c.quadraticCurveTo(x1 - 7 * u, y0 - .6 * u, x1 + u, y0 - 1.7 * u); c.lineTo(x1 - u, y0 + 1.7 * u); c.quadraticCurveTo(x1 - 7 * u, y0 + 2.4 * u, x1 - 14 * u, y0 + 2.4 * u); c.lineTo(x0 + 14 * u, y0 + 2.4 * u); c.quadraticCurveTo(x0 + 7 * u, y0 + 2.4 * u, x0 + u, y0 + 1.7 * u); c.closePath(); c.fill();
    /* the ridge with its end tiles */
    if (skirt) { R(r0 - u, y1 - 1.4 * u, r1 - r0 + 2 * u, 2.8 * u, P.top, u); return; }
    var a = r0 - (hip ? 2.4 : 1.5) * u, b = r1 + (hip ? 2.4 : 1.5) * u; R(a, y1 - 2.4 * u, b - a, 4 * u, P.top, 1.2 * u); R(a - .6 * u, y1 - 3.6 * u, 4 * u, 5.4 * u, P.top, 1.6 * u); R(b - 3.4 * u, y1 - 3.6 * u, 4 * u, 5.4 * u, P.top, 1.6 * u);
  }
  /* a wall between its two corner posts, with the shadow of the eave on it */
  function hwall(x, y, w, h, u, P) { R(x, y - h, w, h, P.wall); R(x, y - h, w, 6 * u, P.under); R(x, y - h, 3 * u, h, P.wood); R(x + w - 3 * u, y - h, 3 * u, h, P.wood); R(x, y - 2.5 * u, w, 2.5 * u, P.stone); }
  /* n sliding paper doors in a dark frame, number lit of them warm. Returns the places where the shade of the house may begin: beside a pane, never inside one */
  function shoji(x, y, w, h, n, u, P, lit) {
    x = Math.round(x); w = Math.round(w); var g = Math.round(Math.max(3, 2 * u)), k = (w - g) / n, l = [x + w], i; R(x, y - h, w, h, P.wood);
    for (i = 0; i < n; i++) { var a = x + Math.round(i * k) + g, b = x + Math.round((i + 1) * k); R(a, y - h + g, b - a, h - g - u, i === lit ? P.warm : P.paper); l.push(b); } return l;
  }
  /* a wooden front door, w wide and h high, x its left side */
  function door(x, y, w, h, u, P) { R(x, y - h, w, h, P.woodD); R(x + 2.4 * u, y - h + 2.4 * u, w - 4.8 * u, h - 2.4 * u, P.woodL); }
  /* how thick a window's frame is */
  function frameOf(u) { return Math.max(3, 1.5 * u); }
  /* a window in its frame, in two halves if it is wide enough for them */
  function win(x, y, w, h, u, P, lit) { var g = frameOf(u), b = Math.max(3, 2.4 * u); R(x - g, y - g, w + 2 * g, h + 2 * g, P.wood); R(x, y, w, h, lit ? P.warm : P.g); if (!lit) R(x, y, w, h * .34, mix(P.g, P.paper, .4)); if (w >= 10 * u) R(x + w / 2 - b / 2, y, b, h, P.wood); }
  /* the open veranda: a low deck, the dark under it, a step stone. end = how far it runs on at the right, flush to the corner of the house */
  function veranda(x, y, w, u, P, end) { R(x, y - 3 * u, w + (end || 0), 3 * u, P.woodD); R(x - 2 * u, y - 4.6 * u, w + 2 * u + (end || 2 * u), 2.6 * u, P.woodL, u * .6); R(x + w * .36, y - 2 * u, 11 * u, 2 * u, P.stone, [u, u, 0, 0]); }
  /* each type draws itself and returns the places where its shade may begin */
  var HOUSE = [
    /* 0 the farmhouse: hip-and-gable roof, veranda, paper doors */
    function (x, y, w, h, u, P) { var e = y - h * .42, v = Math.min(w * .58, w - 24 * u), g = frameOf(u), free = w - v - 21 * u, n = Math.max(2, Math.round(v / (13 * u))); hwall(x, y, w, h * .44, u, P); var l = shoji(x + w - v - 3 * u, y - 3.6 * u, v + 1, h * .42 - 5.5 * u, n, u, P, 1); veranda(x + w - v - 3 * u, y, v, u, P, 3 * u); door(x + 6 * u, y, 10 * u, 12.5 * u, u, P); if (free >= 13 * u + 2 * g) win(x + 16 * u + free / 2 - 4 * u, y - 11.5 * u, 8 * u, 5.5 * u, u, P); 
      /* the ridge ends well before the shade or well inside it, never a sliver past its edge */
      var sx = near(x + w * .82, l), q = w * .17, past = x + w - q + 3 * u - sx; if (past > -1 && past < 4) q += past + 1; tiled(x - 5 * u, x + w + 5 * u, e, x + q, x + w - q, y - h + 2.4 * u, .34, u, P); return l; },
    /* 1 seen from its gable end, with a small roof over the door */
    function (x, y, w, h, u, P) { var c = E.ctx, e = y - h * .5, m = x + w / 2, t = y - h + 2 * u, f = frameOf(u), one = w < 52 * u, dw = Math.round(one ? 10 * u : 16 * u), room = w - dw - 18 * u, ww = Math.min(14 * u, room - 2 * f - 6); hwall(x, y, w, h * .52, u, P);
      function g(o) { c.beginPath(); c.moveTo(x - 6 * u + o, e + 1.5 * u); c.bezierCurveTo(x + w * .14 + o, e - 2 * u, m - w * .12, t + (e - t) * .3 + o, m, t + o * .9); c.bezierCurveTo(m + w * .12, t + (e - t) * .3 + o, x + w * .86 - o, e - 2 * u, x + w + 6 * u - o, e + 1.5 * u); c.closePath(); }
      g(0); c.fillStyle = P.roof; c.fill(); g(5 * u); c.fillStyle = P.wall; c.save(); c.clip(); R(x, t, w, e - t + 3 * u, P.wall); R(x, e - 7 * u, w, 3 * u, P.wood); R(m - 1.5 * u, t, 3 * u, e - t - .5 * u, P.wood); R(x, e - 1 * u, w, 3 * u, P.under); c.restore(); R(x + 3 * u, e + .5 * u, w - 6 * u, 3 * u, P.under);
      c.strokeStyle = P.top; c.lineWidth = 3 * u; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(x - 6 * u, e + .5 * u); c.bezierCurveTo(x + w * .14, e - 3 * u, m - w * .12, t + (e - t) * .3 - u, m, t); c.bezierCurveTo(m + w * .12, t + (e - t) * .3 - u, x + w * .86, e - 3 * u, x + w + 6 * u, e + .5 * u); c.stroke(); E.circ(m, t + u, 3 * u, P.top);
      if (ww >= 5) win(x + 3 * u + (room - ww) / 2, y - 13.5 * u, ww, 7 * u, u, P, 1); var d = Math.round(x + w - 9 * u - dw), half = Math.round(dw / 2 + 1.3 * u); door(d, y, dw, 15 * u, u, P); if (!one) { R(d + 2.4 * u, y - 13 * u, half - 4.8 * u, 13 * u, P.paper); R(d + half - 2.6 * u, y - 13 * u, 2.6 * u, 13 * u, P.woodD); } E.poly([[d - 1 * u, y - 19.5 * u], [d + dw + u, y - 19.5 * u], [d + dw + 5 * u, y - 13 * u], [d - 5 * u, y - 13 * u]], P.roof); R(d - 6 * u, y - 13.6 * u, dw + 12 * u, 2.6 * u, P.top, u); return one ? [d + dw] : [d + half, d + dw]; },
    /* 2 two floors: a hipped roof above, a skirt of tiles between the floors */
    function (x, y, w, h, u, P) { var m = y - h * .36, e = y - h * .7, ux = x + w * .13, uw = w * .72, g = frameOf(u), a = 3 * u + g + 3, ww = (uw - 2 * a - 2 * g - Math.max(4, 4 * u)) / 2, s0 = Math.max(w * .42, 16 * u + 3), sw = w - Math.max(6.5 * u, 3 * u + 4) - s0, px = w * .33, n = Math.max(2, Math.round(sw / (13 * u)));
      /* above: two windows, or one in the middle where two have no room */
      hwall(ux, m, uw, h * .36, u, P); if (ww >= 6) { win(ux + a, e + 4 * u, ww, 5.5 * u, u, P); win(ux + uw - a - ww, e + 4 * u, ww, 5.5 * u, u, P, 1); } else { ww = Math.min(14 * u, uw - 2 * a); win(ux + (uw - ww) / 2, e + 4 * u, ww, 5.5 * u, u, P, 1); }
      hwall(x, y, w, h * .36, u, P); if (px >= 16 * u + 3 && px + 3 * u + 3 <= s0) R(x + px, y - h * .36, 3 * u, h * .36 - 2.5 * u, P.wood); var l = shoji(x + s0, y - 2 * u, sw, h * .36 - 7 * u, n, u, P, 1); door(x + 6.5 * u, y, 9.5 * u, 10.5 * u, u, P);
      tiled(x - 5 * u, x + w + 5 * u, m + 1.5 * u, ux - 2 * u, ux + uw + 2 * u, m - 4.5 * u, 0, u * .84, P, 1); tiled(ux - 5 * u, ux + uw + 5 * u, e, ux + uw * .2, ux + uw * .8, y - h + 2.4 * u, 0, u, P); return l; },
    /* 3 the storehouse: thick white walls, dark boards below, one deep window */
    function (x, y, w, h, u, P) { var e = y - h * .66; R(x, e - u, w, y - e + u, P.paper); R(x, e, w, 5 * u, P.under); R(x, y - 9 * u, w, 9 * u, P.wood); var m = Math.round(x + w * .36), sx = Math.round(x + w * .72 + 5 * u), joint = Math.max(3, 2.4 * u);
      /* the boards left and right of the door, all of one width on each side */
      [[x, m - 7 * u], [m + 7 * u, x + w]].forEach(function (f) { var n = Math.max(1, Math.round((f[1] - f[0]) / Math.max(10 * u, 11))), i; for (i = 1; i < n; i++) { var X = Math.round(f[0] + i * (f[1] - f[0]) / n - joint / 2); if (X > sx + 3 || X + joint < sx - 3) R(X, y - 9 * u, joint, 9 * u, mix(P.wood, P.woodD, .55)); } }); R(x, y - 10.5 * u, w, 2.6 * u, P.stone); R(m - 7 * u, y - 15 * u, 14 * u, 15 * u, P.stone); R(m - 4.5 * u, y - 12.5 * u, 9 * u, 12.5 * u, P.woodD); R(sx - 11 * u, e + 7 * u, 11 * u, 7 * u, P.stone); R(sx - 8 * u, e + 9 * u, 5 * u, 5 * u, P.woodD); tiled(x - 5 * u, x + w + 5 * u, e, x - 1 * u, x + w + 1 * u, y - h + 2.4 * u, 0, u, P); return [sx]; },
    /* 4 the old farmhouse under a tall hipped roof with a small raised ridge, a lean-to all round */
    function (x, y, w, h, u, P) { var e = y - h * .32, e2 = y - h * .43, s0 = Math.max(w * .3, 17.6 * u + 3), sw = w * .82 - s0, n = Math.max(2, Math.round(sw / (13 * u))); hwall(x, y, w, h * .34, u, P); var l = shoji(x + s0, y - 3.4 * u, sw, h * .32 - 4.5 * u, n, u, P, Math.min(2, n - 1)); veranda(x + s0, y, sw, u * .8, P); R(x + 6 * u, y - 10 * u, 10 * u, 10 * u, P.woodD); tiled(x - 5 * u, x + w + 5 * u, e, x + 6 * u, x + w - 6 * u, e2, 0, u * .8, P, 1);
      var c = E.ctx, a = x + 4 * u, b = x + w - 4 * u, r0 = x + w * .3, r1 = x + w * .7, t = y - h + 5 * u; c.fillStyle = P.roof; c.beginPath(); c.moveTo(a, e2); c.bezierCurveTo(a + (r0 - a) * .42, e2 - 4 * u, r0 - (r0 - a) * .24, t + 6 * u, r0, t); c.lineTo(r1, t); c.bezierCurveTo(r1 + (b - r1) * .24, t + 6 * u, b - (b - r1) * .42, e2 - 4 * u, b, e2); c.closePath(); c.fill(); c.save(); c.clip(); [.34, .68].forEach(function (v) { R(a, t + (e2 - t) * v, b - a, Math.max(3, 2.4 * u), P.rib); }); c.restore(); R(r0 - 2 * u, t - 4 * u, r1 - r0 + 4 * u, 5 * u, P.rib); R(r0 - 5 * u, t - 6 * u, r1 - r0 + 10 * u, 3.4 * u, P.top, 1.4 * u); var q = r1 - r0 < 26 * u ? 2 : 3; for (var i = 0; i < q; i++) R(r0 + 4 * u + i * (r1 - r0 - 11 * u) / (q - 1), t - 3 * u, 3 * u, 5.5 * u, P.top); return l; }
  ];
  K.house = function (x, y, w, h, i, o) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); o = o || {}; i = Math.abs(i | 0); var u = h / 40, A = houseTones(i, false, o), B = houseTones(i, true, o), d = HOUSE[i % 5];
    if (o.foot !== false) footShadow(x + 1.5 * u, y, w - 1.5 * u, 3.2 * u);
    var sx = near(x + w * .82, d(x, y, w, h, u, A)); strip(sx, x + w + 20 * u, y - h - 10 * u, y, function () { d(x, y, w, h, u, B); });
  };

  /* ---------- far rows: silhouettes in two tones, with real rooflines ---------- */
  function farOne(x, y, w, h, kind, a, b) {
    w = Math.round(w); var T = y - h, sx = x + w - Math.max(4, Math.round(w * .18)), u = E.clamp(h / 90, .5, 1);
    function box(bx, by, bw, bh) { var q = Math.max(4, Math.round(bw * .18)); R(bx, by, bw, bh, a); R(bx + bw - q, by, q, bh, b); }
    if (kind === 4) return twoTone(x, sx, x + w, T - w, y, a, b, function (c) { c.moveTo(x, y); c.lineTo(x, T - w * .05); c.lineTo(x + w, T - w * .22); c.lineTo(x + w, y); });                /* one pitch, rising to the right */
    if (kind === 5) return twoTone(x, sx, x + w, T - w, y, a, b, function (c) { c.moveTo(x, y); c.lineTo(x, T + 1); c.bezierCurveTo(x + w * .1, T - w * .2, x + w * .9, T - w * .2, x + w, T + 1); c.lineTo(x + w, y); });     /* a round top */
    if (kind === 7) box(x - w * .32, y - h * .62, w * .5, h * .62);                                                                                  /* a lower wing, half behind the house */
    box(x, T, w, h);
    if (kind === 0) box(x + w * .16, T - 9 * u, w * .42, 9 * u + 1);                                                                             /* plant room */
    else if (kind === 1) { box(x + w * .18, T - 16 * u, w * .6, 16 * u + 1); box(x + w * .34, T - 25 * u, w * .28, 10 * u); }                              /* two steps */
    else if (kind === 2) { box(x + w * .5, T - 7 * u, w * .3, 7 * u + 1); R(x + w * .3, T - 34 * u, 3.5, 34 * u, b); R(x + w * .3 - 4, T - 24 * u, 11.5, 3, b); }        /* mast */
    else if (kind === 3) { var tx = x + w * .2, tw = 26 * u; R(tx + 4 * u, T - 8 * u, 3, 8 * u, b); R(tx + tw - 4 * u - 3, T - 8 * u, 3, 8 * u, b); twoTone(tx, tx + tw * .7, tx + tw, T - 20 * u, T - 5 * u, a, b, function (c) { c.roundRect(tx, T - 19 * u, tw, 13 * u, 5 * u); }); } /* tank */
    else if (kind === 6) { box(x + w * .08, T - 7 * u, w * .24, 7 * u + 1); box(x + w * .5, T - 12 * u, w * .3, 12 * u + 1); }                              /* two huts */
  }
  K.farRow = function (x0, x1, y, hMin, hMax, tones, seed) {
    var pass, r;
    for (pass = tones.length > 2 ? 0 : 1; pass < 2; pass++) {
      r = E.rng((seed || 1) * 31 + pass * 7); var a = tones[pass ? 0 : 2], b = tones[pass ? 1 : 3], list = [], x = x0 + (pass ? 0 : 14), last = -99, lk = -1, end = 1e9, mean = (hMin + hMax) / 2, span = hMax - hMin;
      while (x < x1 - 34) { var w = 30 + r() * r() * 52 + (hMax > 160 ? 12 : 0); if (x1 - x - w < 34) w = x1 - x; var h, k, q = 0; do { h = hMin + span * Math.pow(r(), 1.25); } while (Math.abs(h - last) < span * .16 && q++ < 8); q = 0; do { k = Math.floor(r() * 8); } while (k === lk && q++ < 8); if (!pass) h = Math.min(hMax * 1.12, h + span * .3); if (h < mean && (k === 2 || k === 4) || k === 2 && hMax < 100) k = 0; if (k === 7) { if (!list.length || end > x || x + w * 1.4 > x1) k = 6; else x += w * .32; }
        list.push([x, w, h, k]); last = h; lk = k; end = x + w; x += r() < .13 && x > x0 + 60 ? w + 20 + r() * 14 : w * (.6 + r() * .18); }
      /* the tall ones behind, the low ones in front and half a step deeper, so that they part from each other */
      list.sort(function (p, q) { return q[2] - p[2]; }).forEach(function (l, i) { var q = i > list.length * .45 ? .3 : 0; farOne(Math.round(l[0]), y, l[1], Math.round(l[2]), l[3], mix(a, b, q), b, i); });
    }
  };
  K.gasHolder = function (x, y, r, tones) {
    var c = E.ctx, cy = y - r * 1.28, i; for (i = -2; i <= 2; i++) R(x + i * r * .42 - 2, cy + r * .1, 4, y - cy - r * .1, tones[1]);
    /* the ball lit from the upper left: a crescent of shade at the lower right, and the gangway round its middle on the lit side */
    c.save(); c.beginPath(); c.arc(x, cy, r, 0, 6.2832); c.clip(); R(x - r, cy - r, 2 * r, 2 * r, tones[1]); E.circ(x - r * .34, cy - r * .26, r, tones[0]); c.restore(); R(x - r - 3, cy - 2, r * 1.8 + 3, 4, tones[1]);
  };

  /* ---------- rows ---------- */
  /* draws boxes [x, w, h, family, mat, crown, seed]: the tall ones first, the low ones in front, each front one with its shadow on the wall behind it */
  /* before = another list of boxes that will be drawn in front of this one, if there is one */
  function lay(l, y, o, before) {
    var q = l.slice().sort(function (a, b) { return b[2] - a[2]; }), c = E.ctx, p = { foot: false }, k; for (k in o) p[k] = o[k];
    /* one contact shadow for the whole row, so that it has one level lower edge */
    if (!o || o.foot !== false) { c.fillStyle = E.rgba(K.C.navy, .2); c.beginPath(); l.forEach(function (b) { c.rect(b[0] + 3, y, b[1] + 6, 5); }); c.fill(); }
    /* the part of each front that no nearer building hides */
    function open(n) { var b = q[n], a = b[0], z = b[0] + b[1], g, o2 = {}; for (var over = q.slice(n + 1).concat(before || []), i = 0; i < over.length; i++) { g = over[i]; if (g[0] >= z || g[0] + g[1] <= a) continue; if (g[0] + g[1] / 2 > b[0] + b[1] / 2) z = Math.min(z, g[0]); else a = Math.max(a, g[0] + g[1]); } for (i in p) o2[i] = p[i]; o2.seen = [a, z]; return o2; }
    q.forEach(function (b, n) { var x = b[0] + b[1], top, i; if (b[3] !== "house") for (i = 0; i < n; i++) { var a = q[i], x1 = Math.min(a[0] + a[1] + (a[3] === "shop" ? 17 : 0), x + 9); if (a[3] === "house" || x < a[0] || x1 <= x) continue; top = y - Math.min(b[2] - 5, a[2]);
        /* the shadow this front one casts on the wall behind: that wall in its own shade tones */
        strip(x, x1, top, y, (function (a, o) { return function () { build(a[0], y, a[1], a[2], a[3], a[4], a[5], a[6], o, true); }; })(a, open(i))); }
      K.bld(b[0], y, b[1], b[2], b[3], b[4], b[5], b[6], open(n)); });
    return q;
  }
  /* items = [{ w, h, f: family, m: mat, c: crown, s: seed, gap }], all but w and h may be left out; gap = 20 or more leaves a lane, otherwise it overlaps its neighbour by a good
     fifth. Whatever breaks rule D6 (neighbours differ in three of tone, height, width, crown, window idea) is put right: crown first, then
     material, and two roofs never lie on one level. Returns [{ x, y, w, h }] in the order of items (y = its top) */
  var FN = ["offices", "flats", "ribbon", "offices", "glass", "flats", "ribbon"], CN = ["plant", "tank", "stair", "garden", "cube", "mast", "chill", "drum", "step", "dish"], MN = ["cream", "pale", "slate", "sage", "cream", "pale", "slate", "clay", "slate", "pale", "cream", "tea"];
  K.street = function (items, x, y, o) {
    var out = [], p = null; items.forEach(function (it, i) {
      var b = { w: Math.round(it.w), h: Math.round(it.h), f: it.f || FN[i % 7], m: it.m || MN[i % 12], c: it.c || CN[i % 10], s: it.s === undefined ? i * 5 + 2 : it.s };
      if (p) { if (Math.abs(b.h - p.h) < 12) b.h = p.h + (b.h < p.h ? -14 : 14);
        var n = function () { return (b.m !== p.m) + (Math.abs(b.h / p.h - 1) > .15) + (Math.abs(b.w / p.w - 1) > .15) + (b.c !== p.c) + (b.f + b.s % 3 !== p.f + p.s % 3); }; if (b.c === p.c) b.c = CN[(CN.indexOf(p.c) + 1) % 10]; if (n() < 3 && b.m === p.m) b.m = MN[(MN.indexOf(p.m) + 1) % 12]; if (n() < 3) b.h = Math.round(p.h * (b.h < p.h ? .8 : 1.2));
        x += it.gap > 0 ? p.w + Math.max(20, it.gap) : p.w - Math.ceil(Math.min(p.w, b.w) * .22); }
      b.x = Math.round(x); out.push(b); p = b; });
    lay(out.map(function (b) { return [b.x, b.w, b.h, b.f, b.m, b.c, b.s]; }), y, o); return out.map(function (b) { return { x: b.x, y: y - b.h, w: b.w, h: b.h }; });
  };

  /* ---------- scene 05, feet on y 664 ---------- */
  var SHORE = "#c9cbe0", LOW = "#ffd09c";     /* far shore and low sky of this scene: DIRECTION.md, key per scene */
  var ROW05 = {
    /* across the water, x -700 to 640, tops y 600 to 560: a far low town, pale with air. The water hides it below y 640 */
    left: function () {
      K.farRow(-700, 640, 664, 64, 81, [mix(K.MAT.slate[0], SHORE, .66), mix(K.MAT.slate[1], SHORE, .56)], 5);
    },
    /* on the quay before Fuji's foot, x 716 to 1166 (the last one runs in behind the depot's dock), heights 110 to 166 */
    middle: function () {
      lay([[718, 92, 126, "flats", "cream", "tank", 2], [792, 78, 160, "offices", "pale", "stair", 9], [852, 64, 112, "shop", "clay", "cube", 4], [902, 92, 146, "glass", "sage", "plant", 1], [976, 100, 118, "ribbon", "cream", "garden+rail", 4], [1056, 104, 150, "flats", "slate", "chill", 11]], 664, { air: mix(LOW, W, .2), t: .03 });
    },
    /* right of the Tower's open sky, x 1846 to 2860: silhouettes, then tall houses a little in the air, then the street front */
    right: function () {
      var street = [[1846, 94, 206, "flats", "cream", "tank", 2], [1922, 66, 120, "shop", "sage", "cube", 3], [2012, 128, 154, "ribbon", "pale", "garden+rail", 2], [2112, 72, 104, "shop", "clay", "dish", 2], [2206, 128, 178, "offices", "slate", "chill", 5], [2308, 112, 130, "flats", "pale", "stair", 7], [2442, 124, 160, "ribbon", "cream", "board", 4], [2540, 70, 108, "shop", "slate", "drum", 5], [2632, 126, 184, "flats", "pale", "cube+tank", 6], [2732, 112, 136, "offices", "clay", "garden", 9], [2818, 74, 112, "shop", "cream", "chill", 4]];
      K.farRow(1990, 2866, 664, 190, 286, [mix(K.MAT.slate[0], SHORE, .66), mix(K.MAT.slate[1], SHORE, .56)], 14);
      lay([[1926, 116, 330, "glass", "glass", "frame", 1], [2020, 104, 258, "flats", "clay", "tank", 4], [2102, 98, 302, "offices", "cream", "step", 4], [2182, 124, 232, "ribbon", "slate", "plant", 6], [2284, 108, 316, "glass", "sage", "plant", 3], [2370, 112, 246, "offices", "pale", "stair+mast", 9], [2462, 104, 286, "flats", "cream", "cube", 6], [2546, 128, 222, "offices", "tea", "vault", 8], [2652, 104, 306, "glass", "slate", "chill", 2], [2736, 100, 244, "ribbon", "cream", "drum", 5], [2816, 96, 284, "offices", "pale", "mast", 3]], 664, { air: mix(K.MAT.slate[0], W, .5), t: .24, foot: false }, street);
      lay(street, 664, { air: mix(LOW, W, .2), t: .03, foot: false }); R(1849, 664, 1050, 5, E.rgba(K.C.navy, .2));
    }
  };
  K.cityRow05 = function (part) { if (part && part !== "all") ROW05[part](); else { ROW05.left(); ROW05.middle(); ROW05.right(); } };
  /* the box each row needs for E.art (crowns, masts and the contact shadow included) */
  K.cityBox05 = { left: [-706, 524, 1352, 142], middle: [708, 460, 464, 212], right: [1836, 280, 1086, 392] };
  K.cityParts = { bush: bush, tones: tones, lay: lay, crowns: Object.keys(CROWN) };
})(window);
