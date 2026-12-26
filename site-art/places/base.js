/* Pictures of places. PLACES.add(name, { cuts: { cut: [x, y, w, h] }, draw(v) }): a picture is a world in units, a cut is a window on it. draw is a pure function of v.t (seconds), so the same code gives stills and loops. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, mix = E.mix, R = E.rect, P = root.PLACES = { all: {} };
  P.add = function (name, o) { P.all[name] = o; };
  /* one picture on a canvas px wide */
  P.paint = function (cv, name, cut, px, t) {
    var o = P.all[name], b = o.cuts[cut || Object.keys(o.cuts)[0]], k = px / b[2], g = cv.getContext("2d"); if (!b) throw new Error("no cut " + name + ":" + cut);
    var w = Math.round(px), h = Math.round(b[3] * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    V.W = b[2]; V.k = k; V.tall = false; E.scene = "p"; E.setCtx(g);
    E.base = function () { g.setTransform(k, 0, 0, k, -b[0] * k, -b[1] * k); var l = E.lay; l.k = 1; l.ox = l.oy = 0; l.l = b[0] - 1e4; l.r = b[0] + b[2] + 1e4; l.t = -1e5; l.b = 1e5; };
    E.base(); g.save(); g.beginPath(); g.rect(b[0], b[1], b[2], b[3]); g.clip();
    o.draw({ t: t || 0, x0: b[0], y0: b[1], x1: b[0] + b[2], y1: b[1] + b[3], w: b[2], h: b[3], cut: cut, k: k }); g.restore();
  };
  P.sheet = function (list, px, cols) {
    var im = list.map(function (q) { var m = /^([^:@]+)(?::([^@]+))?(?:@(.+))?$/.exec(q), c = document.createElement("canvas"); P.paint(c, m[1], m[2], px, +(m[3] || 0)); return c; }), rows = [], i, y = 0, W = cols * (px + 10), s = document.createElement("canvas"), g;
    for (i = 0; i < im.length; i += cols) rows.push(Math.max.apply(null, im.slice(i, i + cols).map(function (c) { return c.height; })) + 10);
    s.width = W; s.height = rows.reduce(function (a, b) { return a + b; }, 0); g = s.getContext("2d"); im.forEach(function (c, n) { if (n && n % cols === 0) y += rows[n / cols - 1]; g.drawImage(c, n % cols * (px + 10), y); });
    return s.toDataURL("image/jpeg", .9);
  };

  /* ---------- shared grounds ---------- */
  /* a full box from the left to the right end of the picture */
  P.full = function (v, y, h, col) { R(v.x0 - 5, y, v.w + 10, h, col); };
  /* the pale morning sky of the headings: navy words read on all of it (navy on its darkest blue is over 5 : 1) */
  P.PALE = ["#74bce6", "#9fd2ee", "#c4e3f1", "#e2ecea", "#f4ebd5"];
  P.sky = function (v, low, s, top) { s = s || P.PALE; P.full(v, v.y0 - 5, low - v.y0 + 6, E.vgrad(top === undefined ? v.y0 : top, low, [[0, s[0]], [.34, s[1]], [.62, s[2]], [.84, s[3]], [1, s[4]]])); };
  /* the film's own rich daylight, for the pictures nobody writes on */
  P.DEEP = ["#1b86cb", "#58aadc", "#a3d0e8", "#d6e8e8", "#f2e7cf"];
  P.truck = function (x, y, k, o) { o = o || {}; if (!P.loop) o.live = true; K.truck(x, y, k, o); };
  /* the far wooded hills: [from, to, height, seed], all standing on y */
  P.ridges = function (l, y, col, key) { l.forEach(function (q) { K.ridge(q[0], q[1], y, q[2], q[4] || col, q[3], key || "day", true); }); };
  /* the road, its kerb and a dashed line. y = the line the tyres stand on */
  P.street = function (v, y, h, dash) { P.full(v, y - 26, h, C.road); P.full(v, y - 26, 3, C.roadEdge); if (dash !== false) for (var x = Math.floor(v.x0 / 124) * 124 + (dash || 0); x < v.x1; x += 124) R(x, y + 15, 52, 3.4, C.roadLine); };
  /* the footpath: a pale kerb and slabs, from y down */
  P.path = function (v, y, h) { P.full(v, y, h, mix(C.concS, C.conc, .38)); P.full(v, y, 4, C.white); P.full(v, y + 4, 5, C.conc); for (var x = Math.floor(v.x0 / 75) * 75; x < v.x1; x += 75) R(x, y + 9, 3, h - 9, mix(C.concS, C.concD, .1)); };
  P.BANK = "#2b8a54"; P.BANKL = mix("#2b8a54", "#b3cd73", .34);
  /* green ground with a lit upper edge that runs in two soft waves */
  P.green = function (v, f, y1, col, lit) { var S = root.GIVEN.s1; if (typeof f === "number") { var c = f; f = function (x) { return c + 3 * Math.sin(x / 110 + 1) + 2 * Math.sin(x / 47); }; } E.fill(S.strip(f, y1, v.x0 - 5, v.x1 + 5), col || P.BANK); E.fill(S.strip(f, function (x) { return f(x) + 4.5; }, v.x0 - 5, v.x1 + 5), lit || P.BANKL); };
  P.birds = function (l, t, f) { l.forEach(function (q, i) { K.bird(q[0], q[1], q[2], q[3] === undefined ? -.12 : q[3], (f || 0) * t + (q[4] === undefined ? i * .31 : q[4])); }); };
})(window);
