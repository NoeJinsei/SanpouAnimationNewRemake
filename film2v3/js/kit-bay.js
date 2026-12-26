/* The kit: the towers and houses of Tokyo Bay (scene 05). Straight front elevations, low sun from the left: a lit left edge, the wall, a shaded strip at the right; lit windows are laid on last, so they glow in the shade too.

     K.bay.draw(kind, x, y, w, h, o)   one building, its left foot at x, y. o = { t: how far it stands in the haze 0..1, air: "#hex", seed, c: theme }
     K.bay.haze(list, y, tone, o)      a whole row of silhouettes with some lit floors: [x, w, h, crown 0 .. 12]
     K.bay.veil(x0, x1, y, col, stops) warm low air over what this bitmap holds so far; K.bay.grove(x0, x1, y, h, [two greens], seed): a far park
     K.bay.town(list, y, o)            [kind, x, w, h, t, seed, theme, variant, quiet] one after the other, back to front. quiet = under this height few lights and more haze
     K.bay.lamps(fn, most, may)        runs the drawing fn and says which groups of windows go on and off in the loop (whole floors, three rooms one above the other), for K.bay.live
     K.bay.live(lamps, s)              draws those that are on at the moment s of the 40 s loop

   Towers: sail crest deco (variant 1: a lit dome) gate diagrid mansion round fins stack portal slant vault media cove steps garden. Houses: flats office pencil brick hall store inn podium market. All of them are bake jobs: draw them inside E.art. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, MAT = K.MAT, mix = E.mix, HAZE = "#c6bccb", SUN = "#ffdfb0", B = K.bay = {};
  var AIR = HAZE, AT = 0, LATE = [], NO = [], SW = null, BOXES = null, OX = 0, OY = 0, SEED = 1;
  function hash(i, s) { var n = Math.imul(i + 11, 374761393) ^ Math.imul((s | 0) + 3, 1274126177); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
  function c(col) { return AT ? mix(col, AIR, AT) : col; }
  /* a rect from the height b up to t */
  function U(x, b, w, t, col) { var g = E.ctx; g.fillStyle = c(col); g.fillRect(x, -t, w, t - b); }
  function P(p, col) { var g = E.ctx, i; g.fillStyle = c(col); g.beginPath(); for (i = 0; i < p.length; i += 2) g[i ? "lineTo" : "moveTo"](p[i], -p[i + 1]); g.closePath(); g.fill(); }
  function O(x, h, r, col) { E.circ(x, -h, r, c(col)); }
  function dim(x, b, w, t, a) { var g = E.ctx; g.fillStyle = E.rgba(c(C.navy), a || .24); g.fillRect(x, -t, w, t - b); }
  function gild(x, b, w, t, a) { var g = E.ctx; g.fillStyle = E.rgba(c(SUN), a || .3); g.fillRect(x, -t, w, t - b); }
  var WARM = ["#ffe09a", "#ffd07c", "#ffecb9", "#f9ba66"];
  var HOT = ["#ffc55a", "#ffb94c", "#ffd476", "#f6a646"], GLOW = WARM, QUIET = 0;      /* HOT: for rooms in a pale wall */
  function lamp(x, b, w, t, i) { LATE.push([x, b, w, t, GLOW[i % 4]]); }
  function flush() { LATE.forEach(function (q) { E.ctx.fillStyle = AT ? mix(q[4], AIR, AT * .5) : q[4]; E.ctx.fillRect(q[0], -q[3], q[2], q[3] - q[1]); }); LATE = []; }

  /* glass: a deep, b where the sky lies on it, g where the low sun does; l = slabs and mullions */
  var THEME = {
    azure: { a: "#2f68a6", b: "#5796c8", g: "#c6cdc9", l: "#8fbada", w: "#f6f1e6" }, teal: { a: "#2b748c", b: "#58a3b0", g: "#c3d0bd", l: "#8fc6c6", w: "#f6f1e6" },
    dusk: { a: "#28467f", b: "#456ca9", g: "#8f95bc", l: "#6b8dc2", w: "#e6e9ef" }, bronze: { a: "#54486f", b: "#99788c", g: "#e0ab8a", l: "#d9a583", w: "#f1d9c0" },
    steel: { a: "#345a94", b: "#5b8cc2", g: "#d8c9b4", l: "#7096c4", w: "#f3f1ec" }, deep: { a: "#33548c", b: "#4d78b0", g: "#5a86b8", l: "#dfe5ec", w: "#f3f1ec" }, pane: { a: "#3a5f98", b: "#6a94c4", g: "#6a94c4", l: "#dfe5ec", w: "#f3f1ec" }
  };
  var STONE = { ashlar: ["#ffeccb", "#b7a5a0", "#7f7597", "#dccab4"], cream: ["#ffeecb", "#dcc09a", "#a98d98"], pale: ["#fbf3e6", "#d3d9e8", "#99a4c6"], clay: ["#eba981", "#cb8264", "#9b5a5c"], rose: ["#f8d3b4", "#dfae9c", "#a77f8e"], navy: ["#6f8fc6", "#3d5b96", "#27407a"], sage: ["#b4d3ac", "#79ad95", "#4b838a"] };

  /* is the window i of floor j lit? run: an office lights whole floors, or a stretch from one end of a floor, and leaves the floors between dark; else flats and hotel rooms, lit one above the other, two to four
     floors at a time, with a few alone */
  function lit(i, j, n, s, share, run) {
    if (run) { var r = hash(j, s), k = hash(j, s + 1); if (r < share * .62) return k < .5 || (k < .75 ? i > 0 : i < n - 1); if (r < share * 1.25) { var e = Math.max(2, Math.round(n * (.3 + .4 * hash(j, s + 2)))); return k < .5 ? i < e : i >= n - e; } return false; }
    var a = hash(i, s + 3), l = 2 + Math.floor(a * 2.99); return hash(i * 31 + Math.floor((j + Math.floor(a * 7)) / l), s + 4) < share * .82 || hash(i + 37 * j, s + 5) < share * .14;
  }
  /* a group of windows for K.bay.live: n of them from (x, b) on, each dx to the right of the last (or dy over it) */
  function change(x, b, w, t, n, dx, dy, i, seed) { SW.push([OX + x, OY - t, w, t - b, mix(GLOW[i % 3], AIR, AT * .5), hash(seed, SEED + 5), 0, 0, n, dx, dy]); }
  /* a field of windows between the heights b and t. o: nx across, f floor height, mx and sy the gaps, th theme, share lit, run, no(i, j) leaves one out */
  function field(x, b, w, t, o) {
    var n = o.nx, pw = w / n, f = o.f, m = Math.round((t - b) / f), i, j, s = o.seed || SEED, mx = o.mx === undefined ? 2 : o.mx, sy = o.sy === undefined ? 2.4 : o.sy, th = THEME[o.th] || o.th, q, X, Y, share = o.share === undefined ? .3 : o.share; f = (t - b) / m;
    function low(j) { return b + j * f < QUIET; } function on(i, j) { return lit(i, j, n, s, low(j) ? share * .3 : share, o.run); }
    for (j = 0; j < m; j++) for (i = 0; i < n; i++) {
      if (o.no && o.no(i, j, m)) continue; X = x + i * pw + mx / 2; Y = b + j * f + sy * .4;
      if (on(i, j)) { lamp(X, Y, pw - mx, Y + f - sy, Math.floor(hash(o.run ? j : i, s + 8) * 3.4)); continue; }
      q = E.mod(X * 1.05 + Y * .62 + s * 23, 172); U(X, Y, pw - mx, Y + f - sy, q < 58 ? th.b : q > 60 && q < 74 && X < x + w * .7 ? th.g : th.a);
    }
    if (SW && n > 1) {
      if (o.run) { for (j = 1; j < m - 1; j++) if (!low(j) && !on(0, j) && !on(n - 1, j) && hash(j, s + 21) < .9 && !(o.no && o.no(1, j, m))) { i = Math.max(2, Math.min(6, Math.round(n * .6))); change(x + Math.min(n - i, Math.ceil(n * .26)) * pw + mx / 2, b + j * f + sy * .4, pw - mx, b + j * f + f - sy * .6, i, pw, 0, j, j); } }
      else for (i = 0; i < n; i++) for (j = 1; j < m - 3; j += 3) if (!low(j) && !on(i, j) && !on(i, j + 1) && !on(i, j + 2) && hash(i + 53 * j, s + 21) < .6 && !(o.no && (o.no(i, j, m) || o.no(i, j + 2, m)))) change(x + i * pw + mx / 2, b + j * f + sy * .4, pw - mx, b + j * f + f - sy * .6, 3, 0, f, i, i + j * 7);
    }
  }
  function wall(x, b, w, t, m) { m = STONE[m] || m; U(x, b, w, t, m[1]); U(x, b, 3, t, m[0]); }
  function cap(x, w, t, m, h) { m = STONE[m] || m; U(x - 2, t, w + 4, t + (h || 4), m[0]); U(x + w * .8, t, w * .2 + 2, t + (h || 4), m[2]); }
  function side(x, b, w, t, k) { var s = Math.max(5, Math.round(w * (k || .2))); dim(x + w - s, b, s, t); gild(x, b, Math.round(w * .24), t, .2); U(x, b, 3.6, t, "#ffeccb"); }
  function plant(x, t, w, h, m) { m = STONE[m || "pale"]; U(x, t, w, t + h, m[1]); U(x, t, w, t + 3, m[2]); U(x + w * .7, t, w * .3, t + h, m[2]); U(x - 1, t + h - 3, w + 2, t + h, m[0]); }
  function tree(x, b, r) { O(x, b + r * .8, r, C.tree); O(x - r * .3, b + r * 1.05, r * .55, C.treeL); }
  function greens(x, b, w, r) { var i, n = Math.max(2, Math.round(w / (r * 1.5))), p = w / n, g = E.ctx; g.save(); g.beginPath(); g.rect(x - 2, -b - 30, w + 4, 30); g.clip(); for (i = 0; i < n; i++) { var k = r * (.62 + .5 * hash(i, 9)); O(x + (i + .5) * p, b + k * .5, k, C.tree); O(x + (i + .5) * p - k * .3, b + k * .8, k * .52, C.treeL); } g.restore(); U(x, b, w, b + r * .5, C.treeS); }
  function mast(x, b, h, w) { var k = w || 3; P([x - k * .7, b, x - k * .35, b + h, x + k * .35, b + h, x + k * .7, b], C.steel); }
  function base(w, m) { m = STONE[m || "pale"]; U(-4, 0, w + 8, 17, m[1]); U(-5, 17, w + 10, 21, m[0]); for (var i = 0, n = Math.round(w / 12); i < n; i++) lamp(i * w / n + 2, 3, w / n - 4, 13, i); dim(w - 8, 0, 12, 21); }
  function shape(p, fn) { var g = E.ctx, i; g.save(); g.beginPath(); for (i = 0; i < p.length; i++) { var q = p[i]; if (!i) g.moveTo(q[0], -q[1]); else if (q.length === 2) g.lineTo(q[0], -q[1]); else g.bezierCurveTo(q[0], -q[1], q[2], -q[3], q[4], -q[5]); } g.closePath(); g.clip(); fn(); g.restore(); }

  var T = B.kinds = {};
  /* SAIL: glass that leans back in one long curve to a point, a white blade along its back, two lit sky lobbies */
  T.sail = function (w, h, o) {
    var th = THEME[o.c || "azure"], g = E.ctx, i, body = [[0, 0], [0, h * .48, w * .05, h * .8, w * .3, h - 9], [w * .56, h * .955, w * .8, h * .915, w, h * .89], [w, 0]];
    shape(body, function () {
      U(0, 0, w, h, th.l); field(0, 0, w, h + 3, { nx: Math.round(w / 8.4), f: 9, th: th, share: .42, run: 1, mx: 1.8, sy: 2.4 }); side(0, 0, w, h, .26);
      flush(); [.38, .7].forEach(function (k) { var y = Math.round(h * k); NO.push([0, y - 4, w, y + 14]); U(0, y - 3, w, y + 13, th.w); U(0, y, w, y + 10, "#ffe2a4"); for (i = 1; i < 6; i++) U(i * w / 6 - 1, y, 2, y + 10, th.w); dim(w * .76, y - 3, w * .3, y + 13, .12); });
    });
    g.strokeStyle = c(th.w); g.lineWidth = 4.4; g.lineCap = "butt"; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(0, -h * .48, w * .05, -h * .8, w * .31, -h); g.stroke();
    g.lineWidth = 3.4; g.beginPath(); g.moveTo(w * .29, -h + 10); g.bezierCurveTo(w * .56, -h * .955, w * .8, -h * .915, w + 1, -h * .89); g.stroke(); base(w);
  };
  /* DECO: stone in five set-backs, ribs from the ground to the crown, a lantern and a needle. "ashlar" is a deeper warm grey wall: only its lit edge is cream, so the rooms show as lights */
  T.deco = function (w, h, o) {
    var m = o.c || "cream", t = [[0, 0, .50], [.09, .50, .70], [.18, .70, .84], [.27, .84, .925]], k = h / 1.1, ash = m === "ashlar"; if (ash) GLOW = HOT;
    t.forEach(function (q, a) {
      var x = Math.round(w * q[0]), W = w - 2 * x, b = k * q[1], e = k * q[2], n = Math.max(3, Math.round(W / 10)), i, p = W / n; wall(x, b, W, e, m); if (a) dim(x, b, W, b + 3, .16);
      field(x + 2.2, b + 4, W - 4.4, e - 5, { nx: n, f: 9.6, mx: ash ? 3.8 : 4.4, sy: 3, th: ash ? "deep" : "pane", share: .42 + .08 * a, seed: SEED + a });
      for (i = 0; i <= n; i++) U(Math.min(x + i * p - 1.2, x + W - 3), b, ash ? 2.4 : 3, e + 3, STONE[m][3] || STONE[m][0]); side(x, b, W, e, .22); flush(); cap(x, W, e, m, 4);
      if (a < 3) { U(x + 3, e + 4, 5, e + 11, STONE[m][0]); U(x + W - 8, e + 4, 5, e + 11, STONE[m][2]); }
    });
    if (o.v) { var i, r = w * .19, z = k * .925 + 4, g = E.ctx; U(w / 2 - r, z, r * 2, z + 12, "#ffe2a4"); for (i = 0; i < 5; i++) U(w / 2 - r + i * (r * 2 - 2.6) / 4, z, 2.6, z + 12, STONE[m][0]); U(w / 2 - r - 2, z + 11, r * 2 + 4, z + 14, STONE[m][0]); g.fillStyle = c(MAT.sage[1]); g.beginPath(); g.arc(w / 2, -z - 14, r, Math.PI, 0); g.fill(); g.fillStyle = c(MAT.sage[0]); g.beginPath(); g.arc(w / 2, -z - 14, r, Math.PI, 1.62 * Math.PI); g.fill(); mast(w / 2, z + 13 + r, 15, 3); base(w, m); return; }
    var y = k * .925 + 4, x = w * .36, W = w * .28; U(x, y, W, y + 13, STONE[m][1]); U(x, y, 2, y + 13, STONE[m][0]); if (ash) { U(x + 2.4, y + 1, W - 4.8, y + 11.4, "#ffc95e"); U(x + 2.4, y + 1, W - 4.8, y + 4, "#ffe39a"); [1, 2].forEach(function (i) { U(x + W * i / 3 - .8, y, 1.6, y + 12, STONE[m][2]); }); } else { U(x + 3, y + 2, W - 6, y + 11, "#ffe6ac"); U(x + W / 2 - 1.2, y, 2.4, y + 13, STONE[m][0]); } P([x - 2, y + 13, x + W * .34, y + 25, x + W * .66, y + 25, x + W + 2, y + 13], MAT.sage[1]); P([x - 2, y + 13, x + W * .34, y + 25, x + W * .46, y + 25, x + W * .4, y + 13], MAT.sage[0]);
    mast(w / 2, y + 25, h - y - 25, 3.4); base(w, m);
  };
  /* GATE: two slim shafts of unequal height, two lit bridges between them and the sky through the gap */
  T.gate = function (w, h, o) {
    var a = Math.round(w * .4), x = w - a, q = [[0, h - 14], [x, h - 34]], y = Math.round(h * .66), z = Math.round(h * .34), m = o.c || "pale";
    q.forEach(function (s, i) {
      wall(s[0], 0, a, s[1], m); field(s[0] + 4, 20, a - 8, s[1] - 14, { nx: Math.max(2, Math.round(a / 8)), f: 9.2, th: "pane", share: .34, seed: SEED + i, run: 0, mx: 2.4 });
      U(s[0] + 4, s[1] - 12, a - 8, s[1] - 5, "#28467f"); side(s[0], 0, a, s[1], .24); flush(); cap(s[0], a, s[1], m, 4);
    });
    [y, z].forEach(function (b) { var k = x - a; U(a, b, k, b + 14, STONE.pale[1]); U(a, b + 2.6, k, b + 9, "#ffe2a4"); U(a + k * .33 - 1, b + 2, 2.4, b + 9.4, STONE.pale[2]); U(a + k * .67 - 1, b + 2, 2.4, b + 9.4, STONE.pale[2]); U(a, b + 11, k, b + 14, STONE.pale[0]); U(a, b - 2, k, b + 1, STONE.pale[2]); });
    plant(5, h - 10, a * .5, 9); U(a * .1, h - 1, a * .8, h + 2, STONE.pale[0]); mast(x + a * .62, h - 30, 34, 3); plant(x + 4, h - 30, a * .4, 8); base(w, m);
  };
  /* DIAGRID: deep glass held by a white net of diagonals, an open crown with the sky behind it */
  T.diagrid = function (w, h, o) {
    var th = THEME[o.c || "dusk"], n = 2, p = w / n, v = p * 1.42, y, i, g = E.ctx, top = h - 14; U(0, 0, w, top, th.l); field(0, 0, w, top, { nx: Math.round(w / 7.6), f: 9, th: th, share: .6, run: 1, mx: 1.6, sy: 2.2 }); side(0, 0, w, top, .22); flush();
    g.save(); g.beginPath(); g.rect(0, -h, w, h); g.clip(); g.lineWidth = 4; g.lineCap = "butt"; g.strokeStyle = c("#f6f0e4"); g.beginPath();
    for (i = -1; i <= n; i++) for (y = -v; y < h + v; y += 2 * v) { g.moveTo(i * p, -y); g.lineTo((i + 1) * p, -(y + v)); g.lineTo(i * p, -(y + 2 * v)); g.moveTo((i + 1) * p, -y); g.lineTo(i * p, -(y + v)); g.lineTo((i + 1) * p, -(y + 2 * v)); } g.stroke(); g.restore();
    U(0, 0, 3.4, h, "#fbf4e6"); U(w - 3.4, 0, 3.4, h, STONE.pale[2]); U(0, h - 3.4, w, h, "#fbf4e6"); U(0, top - 2, w, top + 1.4, "#fbf4e6"); plant(w * .3, top, w * .34, 8, "navy"); base(w);
  };
  /* MANSION: a tower of flats as they stand round the bay: white slabs, deep balconies, a tiled spine, a lit crown with the helipad on it */
  T.mansion = function (w, h, o) {
    var m = STONE[o.c || "pale"], f = 9.4, top = h - 16, n = Math.floor((top - 20) / f), j, i, y, sp = Math.round(w * .2), a = Math.round((w - sp) / 2), k; U(0, 0, w, top, m[1]);
    for (j = 0; j < n; j++) { y = 20 + j * f; [[0, a], [a + sp, w - a - sp]].forEach(function (q, s) {
      U(q[0], y, q[1], y + f, "#33527f"); k = Math.max(2, Math.round(q[1] / 9)); for (i = 0; i < k; i++) { var X = q[0] + 2 + i * (q[1] - 3) / k, W = (q[1] - 3) / k - 2; var on = lit(i + 9 * s, j, 9, SEED, y < QUIET ? .16 : .5); if (on) lamp(X, y + 3.4, W, y + f - .6, i); else { if (SW && y >= QUIET && j % 3 === 1 && j < n - 2 && !lit(i + 9 * s, j + 1, 9, SEED, .5) && !lit(i + 9 * s, j + 2, 9, SEED, .5) && hash(i + 9 * j + 80 * s, SEED + 4) < .8) change(X, y + 3.4, W, y + f - .6, 3, 0, f, i, j + 9 * i); U(X, y + 3.4, W, y + f - .6, hash(i + 3 * j, SEED + 7) < .3 ? "#6d97c2" : "#4670a5"); } }
      U(q[0] - (s ? 0 : 1.6), y, q[1] + 1.6, y + 3.6, m[0]); }); }
    flush(); U(a, 0, sp, top + 5, o.c === "clay" ? STONE.pale[1] : STONE.clay[1]); U(a, 0, 3, top + 5, o.c === "clay" ? STONE.pale[0] : STONE.clay[0]); for (y = 26; y < top - 6; y += f * 2) U(a + sp / 2 - 1, y, 4, y + 8, "#ffe2a4");
    side(0, 0, w, top, .17); LATE = []; U(-2, top, w + 4, top + 4, m[0]); U(4, top + 4, w - 8, top + 12, "#ffdf9a"); for (i = 0; i < 6; i++) U(4 + i * (w - 11) / 5, top + 4, 3, top + 12, m[1]); U(1, top + 12, w - 2, top + 16, m[0]); U(w * .8, top, w * .2 + 2, top + 4, m[2]); U(w * .8, top + 12, w * .2 - 1, top + 16, m[2]); U(w * .3, top + 16, 3, top + 20, C.steel); U(w * .66, top + 16, 3, top + 20, C.steel); U(w * .2, top + 20, w * .6, top + 23.4, C.steelL); base(w);
  };
  /* ROUND: a drum of glass rings, its shade in upright steps, a lit lounge that stands out over the edge, a mast */
  T.round = function (w, h, o) {
    var th = THEME[o.c || "teal"], y, f = 10.2, top = h - 46, n = Math.floor(top / f), j, i, k = Math.round(w / 7); U(0, 0, w, top, th.a);
    for (j = 0; j < n; j++) { y = j * f; for (i = 0; i < k; i++) { var X = i * w / k, W = w / k - 1.6; if (lit(i, j, k, SEED, .34, 1)) lamp(X, y + 4, W, y + f, j); } U(0, y, w, y + 4, th.w); }
    [[0, .1, th.g, .5], [.1, .2, th.b, .4], [.2, .12, th.g, .28]].forEach(function (q) { E.ctx.fillStyle = E.rgba(c(q[2]), q[3]); E.ctx.fillRect(w * q[0], -top, w * q[1], top); }); dim(w * .7, 0, w * .16, top, .16); dim(w * .86, 0, w * .14, top, .32); flush();
    U(-5, top + 2, w + 10, top + 6, th.w); U(-3, top + 6, w + 6, top + 16, "#ffdd96"); for (i = 0; i < 8; i++) U(-3 + i * (w + 3) / 7, top + 6, 3, top + 16, th.a); U(-5, top + 16, w + 10, top + 20, th.w); dim(w * .8, top + 2, w * .2 + 5, top + 20, .2);
    U(w * .16, top + 20, w * .68, top + 29, th.b); U(w * .16, top + 20, w * .2, top + 29, th.g); dim(w * .62, top + 20, w * .22, top + 29); U(w * .13, top + 29, w * .74, top + 32, th.w); mast(w * .5, top + 32, h - top - 32, 3); base(w);
  };
  /* FINS: a warm tower of upright fins that run on above the roof; half way up a hanging garden is cut out of it */
  T.fins = function (w, h, o) {
    var m = STONE[o.c || "clay"], n = Math.round(w / 9), p = (w - 3) / n, i, top = h - 12, y = Math.round(h * .67), z = y + 25; U(0, 0, w, top, m[1]);
    field(1.5, 18, w - 3, top - 2, { nx: n, f: 9.4, mx: 3, sy: 2.6, th: "bronze", share: .46, run: 1, no: function (i, j, q) { var Y = 18 + j * (top - 20) / q; return Y > y - 9 && Y < z; } });
    for (i = 0; i <= n; i++) U(i * p, 16, 3, h, i < n * .8 ? m[0] : m[1]); side(0, 0, w, top, .2); flush();
    U(5, y, w - 10, z, "#28406f"); U(5, z - 9, w - 10, z - 4, "#ffdf9a"); greens(7, y + 2, w - 16, 5.4); U(5, y - 3, w - 10, y + 1.4, STONE.pale[0]); U(-1.5, top - 3, w + 3, top + .6, m[0]); U(w * .8, top - 3, w * .2 + 1.5, top + .6, m[2]); base(w, "rose");
  };
  /* STACK: four boxes set one on the other, each a little aside, trees on the terraces between */
  T.stack = function (w, h, o) {
    var q = [[0, .86, 0, .32, "pale"], [.14, .86, .32, .58, "rose"], [.02, .74, .58, .81, "pale"], [.2, .62, .81, .97, "rose"]], th = o.c || "steel";
    q.forEach(function (s, a) {
      var x = Math.round(w * s[0]), W = Math.round(w * s[1]), b = h * s[2] + (a ? 6 : 0), e = h * s[3], n = Math.max(3, Math.round(W / 11)); if (a) U(x + 6, b - 7, W - 14, b + 1, "#28406f");
      wall(x, b, W, e, s[4]); field(x + 4, b + 4, W - 7, e - 4, { nx: n, f: 10.2, mx: 3.6, sy: 3.8, th: "pane", share: .36, seed: SEED + a * 5 }); side(x, b, W, e, .2); flush(); cap(x, W, e, s[4], 3.4);
      if (a < 3) { var nx = Math.round(w * q[a + 1][0]), nr = nx + Math.round(w * q[a + 1][1]); if (nx - x > 8) greens(x + 1, e + 3, nx - x, 4.6); if (x + W - nr > 8) greens(nr, e + 3, x + W - nr - 1, 4.6); }
    });
    plant(w * .3, h * .97 + 3, w * .26, h * .03 + 1); base(w * .86);
  };
  /* PORTAL: a deep grid of pale stone; it stands on tall columns and ends in an open garden under a last slab */
  T.portal = function (w, h, o) {
    var m = STONE[o.c || "pale"], n = Math.max(3, Math.round(w / 12)), p = (w - 3.4) / n, i, y = h - 34, f = 11.6, r = Math.round((y - 40) / f), j; wall(0, 34, w, h, m);
    field(1.7, 38, w - 3.4, y, { nx: n, f: f, mx: 3.4, sy: 3.4, th: "pane", share: .36 }); U(3.4, y + 2, w - 6.8, h - 6, AT ? "#e6cfd0" : "#f0cdb4"); U(3.4, y + 2, w - 6.8, y + 5, m[1]); plant(w * .42, y + 4, w * .28, 13, "clay"); greens(5, y + 4, w * .36, 6);
    for (i = 0; i <= n; i++) { U(i * p, 34, 3.4, h, i ? m[1] : m[0]); if (i && i < n) U(i * p, 38, 1.4, y, m[0]); } U(0, h - 6, w, h, m[0]); U(0, h - 6, w, h - 4, m[1]); side(0, 34, w, h, .2); flush();
    U(5, 0, w - 10, 34, "#33527f"); lamp(6, 2, w - 12, 24, 2); flush(); for (i = 0; i <= n; i += 1) U(i * p, 0, 3.4, 36, m[1]);
  };
  /* SLANT: one dark blade of glass cut on a slant, the lifts run up its middle as a line of light, a lower block leans on it */
  T.slant = function (w, h, o) {
    var th = THEME[o.c || "dusk"], k = Math.round(w * .7), low = h - k * .62, x, lb = Math.round(h * .62);
    U(k - 2, 0, w - k + 2, lb, STONE.pale[1]); field(k, 4, w - k - 2, lb - 5, { nx: Math.max(2, Math.round((w - k) / 9)), f: 9.8, th: "pane", share: .42, seed: SEED + 6 }); dim(w - 6, 0, 6, lb); flush(); cap(k, w - k, lb, "pale", 3.6); greens(k + 2, lb + 3, w - k - 3, 3.4);
    shape([[0, 0], [0, low], [k, h], [k, 0]], function () { U(0, 0, k, h, th.l); field(0, 0, k, h + 6, { nx: Math.round(k / 8), f: 9, th: th, share: .26, run: 1, mx: 1.8, sy: 2 }); side(0, 0, k, h, .24); flush(); });
    x = Math.round(k * .44); P([x - 2.4, 0, x - 2.4, low + (x - 2.4) / k * (h - low), x + 4.6, low + (x + 4.6) / k * (h - low), x + 4.6, 0], th.w); U(x - .4, 4, 3, low + (h - low) * .4, "#ffe2a0"); P([-1, low - 3, -1, low + 3, k + 1, h + 3, k + 1, h - 3], th.w); P([k * .76, low - 3 + (h - low) * .76, k * .76, low + 3 + (h - low) * .76, k + 1, h + 3, k + 1, h - 3], STONE.pale[2]); U(0, 0, 3, low, th.g); base(w);
  };
  /* VAULT: a broad hotel of many small rooms under one round roof, its upper lounge lit from side to side */
  T.vault = function (w, h, o) {
    var m = STONE[o.c || "cream"], r = w * .34, y = h - r, g = E.ctx, n = Math.round(w / 10), i;
    shape([[0, 0], [0, y], [0, y + r * .8, w * .22, h, w * .5, h], [w * .78, h, w, y + r * .8, w, y], [w, 0]], function () {
      U(0, 0, w, h, m[1]); U(0, 0, 3.4, h, m[0]); field(5, 20, w - 10, y - 18, { nx: n, f: 10.4, mx: 3.4, sy: 4.2, th: "pane", share: .5 }); U(0, y - 16, w, y - 13, m[0]); U(5, y - 13, w - 10, y - 3, "#ffdf9a"); for (i = 1; i < n; i++) U(5 + i * (w - 10) / n - 1.5, y - 13, 3, y - 3, m[1]); U(0, y - 3, w, y, m[0]);
      field(8, y + 2, w - 16, h - 6, { nx: Math.max(4, n - 1), f: 9, mx: 2.4, sy: 2.4, th: "dusk", share: .3 }); side(0, 0, w, h, .2); flush();
    });
    g.strokeStyle = c(m[0]); g.lineWidth = 4; g.beginPath(); g.moveTo(1, -y); g.bezierCurveTo(1, -(y + r * .8), w * .22, -h + 1, w * .5, -h + 1); g.stroke(); g.strokeStyle = c(m[2]); g.beginPath(); g.moveTo(w * .5, -h + 1); g.bezierCurveTo(w * .78, -h + 1, w - 1, -(y + r * .8), w - 1, -y); g.stroke(); base(w, o.c || "cream");
  };
  /* MEDIA: closed technical floors with bands of light, dishes on the terrace, a lattice mast */
  T.media = function (w, h, o) {
    var top = Math.round(h * .74), k = Math.round(w * .36), m = STONE[o.c || "navy"], y, i, x = w * .52, z = h - top - 13, W = w * .1, g = E.ctx; wall(0, 0, k + 4, top - 24, "pale"); field(4, 20, k - 3, top - 28, { nx: 2, f: 9.6, th: "pane", share: .34 }); flush(); cap(0, k, top - 24, "pale", 3.4); O(k * .4, top - 12, 6.4, STONE.pale[0]); O(k * .4 + 2.4, top - 13, 4.6, STONE.pale[2]); U(k * .4 - 1.5, top - 21, 3, top - 13, C.steel);
    U(k, 0, w - k, top, m[1]); U(k, 0, 3.4, top, m[0]); for (y = 24; y < top - 16; y += 21) { field(k + 6, y, w - k - 10, y + 10, { nx: Math.max(3, Math.round((w - k) / 8)), f: 10, th: "azure", share: .7, run: 1, seed: SEED + y }); U(k + 6, y + 13, w - k - 10, y + 16, m[2]); } side(k, 0, w - k, top, .22); flush(); cap(k, w - k, top, m, 4); U(k + 5, top + 4, w - k - 10, top + 13, STONE.pale[1]); dim(w - 14, top + 4, 9, top + 13);
    x = k + (w - k) / 2; g.lineCap = "butt"; g.lineWidth = 2.6; [[1, .55], [.55, .3]].forEach(function (q, a) { var b = top + 13 + a * z * .4, e = b + z * .4, l = W * q[0], u = W * q[1]; g.strokeStyle = c(STONE.pale[0]); g.beginPath(); g.moveTo(x - l, -b); g.lineTo(x - u, -e); for (i = 0; i < 3; i++) { var p = i / 3, r = (i + 1) / 3; g.moveTo(x - E.lerp(l, u, p), -E.lerp(b, e, p)); g.lineTo(x + E.lerp(l, u, r), -E.lerp(b, e, r)); } g.stroke(); g.strokeStyle = c(STONE.pale[2]); g.beginPath(); g.moveTo(x + l, -b); g.lineTo(x + u, -e); g.stroke(); U(x - l - 2, e - 2, 2 * l + 4, e + 1.4, STONE.pale[0]); });
    mast(x, top + 13 + z * .8, z * .2, 3); base(w);
  };

  /* COVE: a straight shaft of green glass under two soft shoulders, a white sun blade over every second floor that stands out to both sides, one garden two floors high cut into it, the rooms under the roof lit from side to side */
  T.cove = function (w, h, o) {
    var th = THEME[o.c || "teal"], g = E.ctx, r = w * .3, top = h - 4, f = 9.2, z = Math.round(h * .865), y0 = Math.round(h * .53), y1 = y0 + 25, i, y; function hood(d) { return [[-d, 0], [-d, top + d - r], [-d, top + d - r * .42, r * .42 - d, top + d, r, top + d], [w - r, top + d], [w - r * .42 + d, top + d, w + d, top + d - r * .42, w + d, top + d - r], [w + d, 0]]; }
    shape(hood(0), function () {
      U(0, 0, w, h, th.l); field(3.6, 0, w - 6, z, { nx: 7, f: f, th: th, share: .42, run: 1, mx: 1.8, sy: 2.4, no: function (i, j, m) { var Y = j * z / m; return Y > y0 - 10 && Y < y1 + 2; } });
      side(0, 0, w, h, .24); flush();
      U(0, z, w, h, "#ffd98a"); U(0, z, w, z + 5, "#ffe9b6"); for (i = 1; i < 7; i++) U(i * w / 7 - 1.1, z, 2.2, h, "#3f8a9b"); U(0, z + 15, w, z + 17.4, th.w); dim(w * .76, z, w * .24, h, .2);
    });
    for (y = f * 4; y < z - 4; y += f * 4) { if (y > y0 - 12 && y < y1 + 10) continue; U(-3, y - 1.2, w + 6, y + 1.8, th.w); U(w * .76, y - 1.2, w * .24 + 3, y + 1.8, STONE.pale[2]); }
    NO.push([0, y0 - 6, w, y1 + 6]); U(0, y0, w, y1, "#24507a"); U(3, y1 - 9, w - 6, y1 - 4, "#ffdf9a"); U(w * .34, y0, 2.4, y1, STONE.pale[1]); U(w * .66, y0, 2.4, y1, STONE.pale[2]); greens(2, y0 + 2, w - 4, 6.4); U(-3, y0 - 2.4, w + 6, y0 + 2, "#fbf4e6"); U(-3, y1 - 1, w + 6, y1 + 2.6, "#fbf4e6"); [y0 - 2.4, y1 - 1].forEach(function (y) { U(w * .76, y, w * .24 + 3, y + 4, STONE.pale[2]); });
    U(-3, z - 2, w + 6, z + 1.8, "#fbf4e6"); U(w * .76, z - 2, w * .24 + 3, z + 1.8, STONE.pale[2]);
    g.lineCap = "butt"; g.lineWidth = 3.6; g.strokeStyle = c("#ffeccb"); g.beginPath(); g.moveTo(1, 0); g.lineTo(1, -(top - r)); g.bezierCurveTo(1, -(top - r * .42), r * .42, -top, r, -top); g.lineTo(w - r, -top); g.stroke(); g.strokeStyle = c(STONE.pale[2]); g.beginPath(); g.moveTo(w - r, -top); g.bezierCurveTo(w - r * .42, -top, w - 1, -(top - r * .42), w - 1, -(top - r)); g.lineTo(w - 1, 0); g.stroke();
    plant(w * .36, h - 3, w * .3, 8); mast(w * .5, h + 4, 13, 3); base(w);
  };
  /* STEPS: it goes back in five steps on the sunny side, a garden on each, a lit room at the very top */
  T.steps = function (w, h, o) {
    var m = o.c || "clay", x = [0, .15, .29, .42, .54], t = [.4, .57, .73, .87, .97], a, X, b;
    for (a = 4; a >= 0; a--) { X = Math.round(w * x[a]); b = a ? Math.round(h * t[a - 1]) : 0; wall(X, 0, w - X, Math.round(h * t[a]), m); }
    for (a = 0; a < 5; a++) { X = Math.round(w * x[a]); b = a ? Math.round(h * t[a - 1]) : 0; var e = Math.round(h * t[a]), W = w - X; field(X + 5, b + 5, W - 8, e - 4, { nx: Math.max(3, Math.round(W / 11)), f: 10, mx: 4, sy: 4, th: "pane", share: .38, seed: SEED + a }); if (a) dim(X, b, W, b + 2, .1); }
    dim(w * .82, 0, w * .18, h * .97); for (a = 0; a < 5; a++) { X = Math.round(w * x[a]); U(X, a ? Math.round(h * t[a - 1]) : 0, 3.6, Math.round(h * t[a]), "#ffeccb"); gild(X, a ? Math.round(h * t[a - 1]) : 0, w * .2, Math.round(h * t[a]), .18); } flush(); for (a = 0; a < 5; a++) { X = Math.round(w * x[a]); e = Math.round(h * t[a]); b = a < 4 ? Math.round(w * x[a + 1]) - X : w - X; U(X - 2, e - 1, b + 2, e + 3, STONE[m][0]); if (a < 4) greens(X + 1, e + 3, b - 2, 4); }
    X = Math.round(w * .6); e = Math.round(h * .97) + 3; U(X, e, w * .3, e + 9, "#ffdf9a"); U(X, e, 3, e + 9, STONE.pale[1]); U(X + w * .15 - 1, e, 2.6, e + 9, STONE.pale[1]); U(X + w * .3 - 3, e, 3, e + 9, STONE.pale[2]); U(X - 2, e + 9, w * .3 + 4, e + 12, STONE.pale[0]); mast(w * .92, e, 26, 3); base(w, m);
  };

  /* CREST: a slim shaft of glass between a cream corner pier and upright white fins, two lit sky lobbies, a lower shoulder with a garden, a lit lounge under one flat roof and a short mast on its axis. The rooms, the
     fixed and the switching ones, keep to the glass between pier and fins */
  T.crest = function (w, h, o) {
    var th = THEME[o.c || "steel"], a = Math.round(w * .7), lo = Math.round(h * .69), top = h - 24, g0 = 4, n = 6, p = (a - g0 - 1.6) / n, i;
    wall(a - 1, 0, w - a + 1, lo, "pale"); field(a + 3, 20, w - a - 6, lo - 5, { nx: 2, f: 9.8, mx: 3, th: "pane", share: .4, seed: SEED + 6 }); dim(w - 6, 0, 6, lo); flush(); cap(a, w - a, lo, "pale", 3.6); greens(a + 2, lo + 3, w - a - 4, 3.8);
    U(0, 0, a, top, th.l); field(g0, 0, a - g0 - 1.6, top, { nx: n, f: 9, th: th, share: .46, run: 1, mx: 2.6, sy: 2.2 }); side(0, 0, a, top, .22); flush(); U(0, 0, g0, top, "#ffeccb"); for (i = 2; i < n; i += 2) U(g0 + i * p - 1, 0, 2, top, th.w); U(a - 1.6, 0, 1.6, top, STONE.pale[2]);
    [Math.round(h * .36), lo - 1].forEach(function (y) { NO.push([0, y - 4, a, y + 15]); U(-1, y - 3, a + 2, y + 14, th.w); U(3, y, a - 6, y + 11, "#ffe2a4"); for (i = 1; i < 4; i++) U(i * a / 4 - 1.2, y, 2.4, y + 11, th.w); dim(a * .78, y - 3, a * .22 + 1, y + 14, .16); });
    U(-1.6, top - 1, a + 3.2, top + 3, th.w); U(3, top + 3, a - 6, top + 14, "#ffdf9a"); for (i = 0; i < 5; i++) U(3 + i * (a - 9) / 4, top + 3, 3, top + 14, th.w); dim(a * .78, top - 1, a * .22 + 1.6, top + 3, .2); dim(a * .78, top + 3, a * .22 - 3, top + 14, .2);
    P([-7, top + 20, 2, top + 14, a - 2, top + 14, a + 7, top + 20], STONE.pale[1]); P([a * .7, top + 20, a * .7, top + 14, a - 2, top + 14, a + 7, top + 20], STONE.pale[2]); U(-7, top + 19.4, a + 14, top + 23.4, "#fbf4e6"); U(a / 2 - 5, top + 23.4, 10, top + 25.4, STONE.pale[2]); mast(a / 2, top + 25, 11, 3.2); base(w);
  };
  /* GARDEN: wide white floors that go back one by one to the right, planting hanging over each edge */
  T.garden = function (w, h, o) {
    var n = Math.max(4, Math.round(h / 27)), f = (h - 20) / n, j, y, W, k, p, i; for (j = 0; j < n; j++) {
      y = 20 + j * f; W = Math.round(w * (1 - .075 * (j - j % 2))); U(3, y, W - 6, y + f, "#33527f"); k = Math.max(3, Math.round((W - 8) / 11)); p = (W - 8) / k; for (i = 0; i < k; i++) if (hash(i + 13 * j, SEED) < .46 || j === n - 1) lamp(4.5 + i * p, y + 5, p - 3, y + f - 1, i); else U(4.5 + i * p, y + 5, p - 3, y + f - 1, hash(i + j, SEED + 2) < .4 ? "#6ea4d0" : "#4577ac");
      dim(W - 3 - W * .2, y, W * .2, y + f); gild(3, y, W * .22, y + f, .22); flush();
    }
    for (j = 0; j <= n; j++) { y = 20 + j * f; W = Math.round(w * (1 - .075 * Math.max(0, j - 1 - (j - 1) % 2))); U(0, y - 1, W, y + 4.4, STONE.pale[0]); U(W * .8, y - 1, W * .2, y + 4.4, STONE.pale[2]); if (!j) continue; greens(j % 2 ? 4 : W * (j === n ? .1 : .4), y + 4, W * (j === n ? .84 : j % 2 ? .4 : .58), 4.6); }
    U(w * .16, h + 1, 3, h + 13, C.steel); U(w * .44, h + 1, 3, h + 13, C.steel); U(w * .1, h + 13, w * .42, h + 16, STONE.pale[0]); base(w, "sage");
  };

  /* ---------- the houses in front: 13 to a floor ---------- */
  var AWN = ["#4a878a", "#ca876a", "#2b4c86", "#e7c77f", "#5f7fb8"];
  function shops(w, s) { var n = Math.max(1, Math.round(w / 24)), p = (w - 4) / n, i; U(0, 0, w, 20, "#33456f"); for (i = 0; i < n; i++) { U(3 + i * p, 0, p - 2, 15, "#ffdc93"); U(3 + i * p, 0, p - 2, 4, "#e2a868"); U(3 + i * p + p * .5, 0, 2.4, 15, "#7a6a78"); P([2 + i * p, 19, 1 + i * p - 1, 12.6, i * p + p + 2, 12.6, i * p + p + 1, 19], AWN[(i + s) % 5]); } U(-1.5, 19, w + 3, 23, STONE.pale[0]); }
  /* flats with open balconies, a stair with a lamp on every landing */
  T.flats = function (w, h, o) {
    var m = STONE[o.c || "cream"], n = Math.max(2, Math.round((w - 16) / 17)), p = (w - 17) / n, f = 13.4, k = Math.floor((h - 20) / f), i, j, y; h = 20 + k * f; U(0, 0, w, h, m[1]);
    for (j = 0; j < k; j++) { y = 20 + j * f; for (i = 0; i < n; i++) { var X = 15 + i * p, on = hash(i + 11 * j, SEED) < .42; U(X, y + 2, p - 3, y + f - 1, "#3a5684"); if (on) lamp(X + 1.6, y + 5, p - 6.2, y + f - 1.6, i + j); else U(X + 1.6, y + 5, (p - 6.2) * .5, y + f - 1.6, "#7ba3c9"); if (SW && !on && hash(i + 11 * j, SEED + 6) < .12) change(X + 1.6, y + 5, p - 6.2, y + f - 1.6, 1, 0, 0, 2, i + j); }
      U(4, y + 3, 7, y + f - 2, "#4b5f8c"); lamp(5.6, y + 7, 4, y + f - 3, 0); }
    side(0, 20, w, h, .16); flush(); for (j = 0; j < k; j++) { y = 20 + j * f; for (i = 0; i < n; i++) { U(14 + i * p, y, p - 1, y + 5.4, m[0]); U(14 + i * p, y, p - 1, y + 1.6, m[2]); } } U(0, 0, 3, h, m[0]); cap(0, w, h, m, 4); plant(w * .12, h + 4, w * .26, 10, "pale"); U(w * .6, h + 4, 3, h + 9, C.steel); U(w * .74, h + 4, 3, h + 9, C.steel); U(w * .56, h + 8, w * .26, h + 17, STONE.pale[0]); U(w * .74, h + 8, w * .08, h + 17, STONE.pale[2]); shops(w, SEED);
  };
  /* an office with long ribbons of glass round its corner */
  T.office = function (w, h, o) {
    var m = STONE[o.c || "pale"], f = 14, k = Math.floor((h - 24) / f), j, y, i, n = Math.round((w - 6) / 11); h = 24 + k * f; U(0, 0, w, h, m[1]); for (j = 0; j < k; j++) { y = 24 + j * f; U(3, y + 1, w - 6, y + 9, "#2f5c98"); for (i = 0; i < n; i++) { var X = 4 + i * (w - 8) / n, W = (w - 8) / n - 2; if (lit(i, j, n, SEED, .62, 1)) lamp(X, y + 1, W, y + 9, j); else if (E.mod(i + j, 5) < 2) U(X, y + 1, W, y + 9, "#6ea4d0"); } }
    side(0, 20, w, h, .18); flush(); U(0, 0, 3, h, m[0]); cap(0, w, h, m, 4); greens(5, h + 3, w * .42, 5); plant(w * .54, h + 4, w * .3, 11); shops(w, SEED + 1);
  };
  /* a narrow house of one room to a floor, a bay window up its front */
  T.pencil = function (w, h, o) {
    var m = STONE[o.c || "clay"], f = 14, k = Math.floor((h - 22) / f), j, y; h = 22 + k * f; wall(0, 0, w, h, m); for (j = 0; j < k; j++) { y = 22 + j * f; if (hash(j, SEED) < .5) lamp(7, y + 2, w * .5, y + 11, j); else U(7, y + 2, w * .5, y + 11, "#3f6da6"); U(5, y, w * .5 + 4, y + 2.6, m[0]); if (hash(j, SEED + 1) < .5) lamp(w * .5 + 12, y + 4, w * .5 - 18, y + 10, 1); else U(w * .5 + 12, y + 4, w * .5 - 18, y + 10, "#3f6da6"); }
    side(0, 20, w, h, .18); flush(); for (j = 0; j < k; j++) { U(6 + w * .25, 24 + j * f, 2, 33 + j * f, m[2]); } cap(0, w, h, m, 4); U(5, h + 4, w - 10, h + 12, m[2]); U(4, h + 12, w - 8, h + 15, m[0]); shops(w, SEED + 2);
  };
  /* an old brick store on the water, gables and round-headed lit windows */
  T.brick = function (w, h, o) {
    var m = STONE[o.c || "clay"], n = Math.max(1, Math.round(w / 38)), p = w / n, i, j, g = E.ctx; for (i = 0; i < n; i++) { var x = i * p, e = h * .66; P([x, 0, x, e, x + p / 2, h, x + p, e, x + p, 0], m[1]); P([x + p * .8, 0, x + p * .8, e + (h - e) * .4, x + p, e, x + p, 0], m[2]); P([x - 1, e - 1.4, x - 1, e + 3, x + p / 2, h + 3.4, x + p / 2, h - 1], STONE.pale[0]); P([x + p / 2, h - 1, x + p / 2, h + 3.4, x + p + 1, e + 3, x + p + 1, e - 1.4], STONE.pale[2]);
      for (j = 0; j < 2; j++) { var X = x + p * (.17 + j * .36), W = p * .24, b = 4, t = e * .72; g.fillStyle = mix((i + j + SEED) % 3 ? "#ffdc93" : "#3f6da6", AIR, AT * .5); g.beginPath(); g.moveTo(X, -b); g.lineTo(X, -t + W / 2); g.arc(X + W / 2, -t + W / 2, W / 2, Math.PI, 0); g.lineTo(X + W, -b); g.fill(); } }
  };
  /* a store with a glazed corner, awnings all along, a garden on its roof */
  T.store = function (w, h, o) {
    var m = STONE[o.c || "sage"], a = Math.round(w * .3), n = Math.round((w - a) / 15), i, j, k = Math.max(1, Math.round((h - 24) / 18)), f = (h - 24) / k; wall(0, 0, w, h, m); for (j = 0; j < k; j++) for (i = 0; i < n; i++) { var X = a + 5 + i * (w - a - 8) / n, y = 24 + j * f; if (hash(i + j * 7, SEED) < .55) lamp(X, y + 3, (w - a - 8) / n - 4, y + f - 4, i); else U(X, y + 3, (w - a - 8) / n - 4, y + f - 4, "#3f6da6"); }
    U(0, 20, a, h + 7, "#3f76b0"); field(1, 22, a - 1, h + 5, { nx: 2, f: 11, th: "azure", share: .6, seed: SEED + 3 }); side(0, 20, w, h, .16); flush(); U(0, h + 6, a + 1, h + 10, STONE.pale[0]); cap(a, w - a, h, m, 4); greens(a + 5, h + 3, w - a - 12, 6); shops(w, SEED + 3);
  };
  /* a glass hall behind slim columns, lit from end to end, trees and a pavilion on its roof */
  T.podium = function (w, h, o) {
    var i, n = Math.max(4, Math.round(w / 15)), p = (w - 4) / n, m = Math.round(h * .54); U(0, 0, w, h, "#3c6ea9"); for (i = 0; i < n; i++) { U(2 + i * p, 2, p - 2, m, i % 4 === 2 ? "#ffefc4" : "#ffd98e"); U(2 + i * p, m + 5, p - 2, h - 6, hash(i, SEED) < .5 ? "#ffd98e" : i % 2 ? "#5b93c8" : "#7fb0d8"); } U(0, m, w, m + 4, STONE.pale[1]); U(w * .4, 0, 13, 15, C.steel); U(w * .4 + 2, 0, 9, 13, "#fff3cf");
    dim(w * .84, 0, w * .16, h, .22); gild(0, 0, w * .16, h, .24); for (i = 0; i <= n; i++) U(i * p, 0, 3.4, h, i ? STONE.pale[1] : STONE.pale[0]); U(-5, h - 4, w + 10, h + 2, STONE.pale[0]); U(w * .82, h - 4, w * .18 + 5, h + 2, STONE.pale[2]); greens(3, h + 2, w * .5, 5.6); tree(w * .16, h + 6, 6); tree(w * .4, h + 7, 6.6);
    U(w * .6, h + 2, w * .28, h + 14, "#ffdf9a"); U(w * .6, h + 2, 3, h + 14, STONE.pale[0]); U(w * .74, h + 2, 2.4, h + 14, STONE.pale[1]); U(w * .85, h + 2, w * .03 + 1, h + 14, STONE.pale[2]); U(w * .57, h + 14, w * .34, h + 18, STONE.pale[0]);
  };
  /* a market hall: a row of lit arches under one long pitched roof with a lantern on its ridge, a gable over the middle */
  T.market = function (w, h, o) {
    var m = STONE[o.c || "rose"], e = Math.round(h * .52), n = Math.max(5, 2 * Math.floor(w / 30) + 1), p = w / n, i, g = E.ctx, x = w / 2, q = w * .17; U(0, 0, w, e, m[1]); P([-5, e, w * .1, h, w * .9, h, w + 5, e], "#54719f"); P([-5, e, w * .1, h, w * .34, h, w * .24, e], "#7d97c1"); P([w * .84, e, w * .78, h, w * .9, h, w + 5, e], "#3d5588"); for (i = 1; i < 4; i++) U(w * .3 + i * w * .1, e, 2, h - 2, "#48648f");
    U(w * .2, h - 1, w * .6, h + 8, "#ffdf9a"); for (i = 0; i < 9; i++) U(w * .2 + i * (w * .6 - 2.4) / 8, h - 1, 2.4, h + 8, "#54719f"); U(w * .17, h + 8, w * .66, h + 11.4, "#7d97c1"); U(0, e - 3, w, e, m[0]);
    P([x - q - 4, e - 2, x, h + 2, x + q + 4, e - 2], m[1]); P([x - q - 6, e - 2, x, h + 6, x, h + 1, x - q + 1, e - 2], STONE.pale[0]); P([x, h + 6, x + q + 6, e - 2, x + q - 1, e - 2, x, h + 1], STONE.pale[2]); O(x, e + (h - e) * .34, 4.6, "#ffe9b8");
    for (i = 0; i < n; i++) { g.fillStyle = c((i + SEED) % 4 === 3 ? "#3f6da6" : "#ffd98e"); g.beginPath(); g.moveTo(i * p + 3, 0); g.lineTo(i * p + 3, -e * .46); g.arc(i * p + p / 2, -e * .46, p / 2 - 3, Math.PI, 0); g.lineTo(i * p + p - 3, 0); g.fill(); } U(0, 0, 3, e, m[0]); dim(w * .84, 0, w * .16, e, .2);
  };
  /* RED BRICK: three gabled harbour stores side by side, put in order again: arched windows lit upstairs, a glazed canopy along the water and wide lit doors */
  T.hall = function (w, h, o) {
    var m = STONE.clay, n = Math.max(2, Math.round(w / 38)), p = w / n, i, j, g = E.ctx, e = h * .6, wh = STONE.pale; function arch(x, b, W, t, col) { g.fillStyle = c(col); g.beginPath(); g.moveTo(x, -b); g.lineTo(x, -t + W / 2); g.arc(x + W / 2, -t + W / 2, W / 2, Math.PI, 0); g.lineTo(x + W, -b); g.fill(); }
    for (i = 0; i < n; i++) { var x = i * p; P([x, 0, x, e, x + p / 2, h, x + p, e, x + p, 0], m[1]); P([x, 0, x, e, x + p * .24, e + (h - e) * .48, x + p * .24, 0], "#dd9672"); P([x + p * .82, 0, x + p * .82, e + (h - e) * .36, x + p, e, x + p, 0], m[2]);
      for (j = 0; j < 2; j++) arch(x + p * (.18 + .38 * j), h * .37, p * .26, h * .6, (i * 2 + j + SEED) % 4 ? "#ffdc93" : "#4a77ab"); O(x + p / 2, h * .77, p * .085, "#ffe9b8");
      P([x - 1.6, e - 2, x - 1.6, e + 2.6, x + p / 2, h + 4, x + p / 2, h - .6], wh[0]); P([x + p / 2, h - .6, x + p / 2, h + 4, x + p + 1.6, e + 2.6, x + p + 1.6, e - 2], wh[2]);
      U(x + p * .12, 0, p * .32, h * .22, "#ffd98e"); U(x + p * .56, 0, p * .32, h * .22, "#ffe9b8"); U(x + p * .27, 0, 2, h * .22, "#8a5a50"); U(x + p * .71, 0, 2, h * .22, "#8a5a50"); }
    U(-3, h * .22, w + 6, h * .22 + 3.4, "#4b6aa0"); U(-3, h * .22 + 2.4, w + 6, h * .22 + 4.2, "#8fb4da"); for (i = 0; i <= n * 2; i++) U(Math.min(w - 1.2, i * p / 2 - 1), 0, 2.2, h * .22, "#4b6aa0");
  };
  /* an inn of regular rooms, every second one lit, under a tiled eave */
  T.inn = function (w, h, o) {
    var m = STONE[o.c || "rose"]; wall(0, 0, w, h, m); field(5, 24, w - 9, h - 4, { nx: Math.round(w / 13), f: 13, mx: 5, sy: 5, th: "pane", share: .5 }); side(0, 20, w, h, .18); flush(); P([-4, h, 3, h + 9, w - 3, h + 9, w + 4, h], C.steel); P([-4, h, 3, h + 9, w * .4, h + 9, w * .36, h], C.steelL); shops(w, SEED + 4);
  };

  B.draw = function (kind, x, y, w, h, o) {
    o = o || {}; var a = AT, b = AIR, s = SEED; AT = o.t || 0; AIR = o.air || HAZE; SEED = o.seed || 1; LATE = []; NO = []; GLOW = WARM; QUIET = o.quiet || 0; OX = x; OY = y; var up = kind === "podium" ? 36 : 14; if (BOXES) BOXES.push([x - 5, y - h - up, w + 10, h + up, SW.length]);      /* up: the roof garden with its trees and pavilion, or a parapet */ var from = SW && SW.length; E.at(x, y, 1, 0, function () { T[kind](w, h, o); if (QUIET) { var g = E.ctx; g.fillStyle = E.vgrad(-QUIET - 26, 0, [[0, E.rgba("#c9b0c9", 0)], [.45, E.rgba("#c9b0c9", .34)], [1, E.rgba("#d3b4c4", .5)]]); g.fillRect(-1.6, -QUIET - 26, w + 3, QUIET + 26); } });
    if (SW) SW = SW.slice(0, from).concat(SW.slice(from).filter(function (q) {
      var l = q[0] - x, r = l + q[2] + (q[8] - 1) * q[9], t = y - q[1] + (q[8] - 1) * q[10], u = y - q[1] - q[3]; if (NO.some(function (n) { return l < n[0] + n[2] && r > n[0] && u < n[3] && t > n[1]; })) return false;
      return kind === "sail" ? l > w * .2 && t < h * .8 : kind === "vault" ? t < h * .6 : kind !== "diagrid" && kind !== "slant";
    })); LATE = []; AT = a; AIR = b; SEED = s; GLOW = WARM; QUIET = 0;
  };
  B.town = function (list, y, o) { list.forEach(function (q) { B.draw(q[0], q[1], y, q[2], q[3], { t: q[4], seed: q[5], c: q[6], v: q[7], quiet: q[8], air: o && o.air }); }); };

  /* a row in the haze: [x, w, h, crown]. It is no cut-out: blue high up, violet, rose near the ground, always a step darker than the sky it stands in; a warm edge on its left.
     crown: -1 none (where only a slit of it shows), 0 plant room, 1 two steps, 2 mast, 3 slant, 4 flat with a parapet, 5 barrel, 6 two shafts, 7 open frame, 8 pyramid with a needle, 9 it goes down in steps to the right, 10 lit lantern, 11 cut corners, 12 one long curve.
     tone = { w: [the wall at 400, 264, 136 and 0 up], lamp }; o = { seed, from: no windows under this height, calm: [x0, x1] hardly a light there, front: [[x, w, h], ...] what stands before
     this row: a window is lit only where it is seen whole, 6 clear of every front edge } */
  B.haze = function (list, y, tone, o) {
    var g = E.ctx, W4 = tone.w, up = function (k, q) { return E.vgrad(y - 400, y, [0, .34, .66, 1].map(function (p, i) { return [p, mix(W4[i], k, q)]; })); }; o = o || {};
    var wl = up("#ffffff", 0), sh = up("#5a64ae", .2), ed = up("#fff0d6", .62), ln = up("#5a64ae", .13), lamps = tone.lamp;
    function R(x, b, w, t, col) { g.fillStyle = col; g.fillRect(x, y - t, w, t - b); } function G(p, col) { g.fillStyle = col; g.beginPath(); for (var i = 0; i < p.length; i += 2) g[i ? "lineTo" : "moveTo"](p[i], y - p[i + 1]); g.fill(); }
    list.forEach(function (q, n) {
      var x = q[0], w = q[1], h = q[2], k = q[3], i, j, nx = Math.max(4, Math.floor((w - 6) / 6)), p = (w - 6) / nx, pw = p - 2.3, ph = 3.7, pf = 8.4, v, z = o.seed || 0, calm = o.calm && x + w > o.calm[0] && x < o.calm[1];
      if (BOXES) BOXES.push([x - 2, y - h - 28, w + 4, h + 28, SW.length]); function b(x, a, w, t) { var s = Math.max(4, Math.round(w * .24)); R(x, a, w, t, wl); R(x + w - s, a, s, t, sh); R(x, a, 3, t, ed); }
      if (k === 0) b(x + w * .2, h, w * .44, h + 10); if (k === 1) { b(x + w * .14, h, w * .66, h + 15); b(x + w * .3, h + 15, w * .34, h + 27); } if (k === 2) { R(x + w * .42, h, 3, h + 40, sh); b(x + w * .2, h, w * .5, h + 12); }
      if (k === 3) { G([x, h, x, h + w * .5, x + w, h + 4, x + w, h], wl); G([x + w * .76, h, x + w * .76, h + 4 + (w * .5 - 4) * .24, x + w, h + 4, x + w, h], sh); R(x, h, 3, h + w * .48, ed); } if (k === 4) { R(x - 2, h, w + 4, h + 4, ed); b(x + w * .5, h + 4, w * .26, h + 10); }
      if (k === 5) { g.fillStyle = wl; g.beginPath(); g.ellipse(x + w / 2, y - h, w / 2, w * .36, 0, Math.PI, 2 * Math.PI); g.fill(); g.fillStyle = sh; g.beginPath(); g.ellipse(x + w / 2, y - h, w / 2, w * .36, 0, 1.72 * Math.PI, 2 * Math.PI); g.lineTo(x + w * .82, y - h); g.fill(); }
      if (k === 6) { b(x, h, w * .4, h + 30); b(x + w * .58, h, w * .42, h + 17); } if (k === 7) { R(x + 2, h, 3, h + 14, ed); R(x + w - 5, h, 3, h + 14, sh); R(x + w * .5 - 1, h, 2.4, h + 14, wl); R(x + 2, h + 11, w - 4, h + 14, ed); }
      if (k === 8) { G([x + 2, h, x + w / 2, h + w * .66, x + w - 2, h], sh); G([x + 2, h, x + w / 2, h + w * .66, x + w * .6, h], wl); R(x + w / 2 - 1.3, h + w * .6, 2.6, h + w * .66 + 16, sh); }
      if (k === 9) { b(x, h, w * .72, h + 16); b(x, h + 16, w * .46, h + 34); R(x + w * .2, h + 34, 2.6, h + 48, sh); } if (k === 10) { b(x + w * .16, h, w * .68, h + 8); R(x + w * .28, h + 8, w * .44, h + 18, lamps); for (i = 0; i < 4; i++) R(x + w * .28 + i * (w * .44 - 2.4) / 3, h + 8, 2.4, h + 18, wl); G([x + w * .22, h + 18, x + w / 2, h + 31, x + w * .78, h + 18], sh); R(x + w / 2 - 1.2, h + 28, 2.4, h + 40, sh); }
      if (k === 11) { G([x, h, x + w * .26, h + 15, x + w * .74, h + 15, x + w, h], wl); G([x + w * .74, h, x + w * .74, h + 15, x + w, h], sh); } if (k === 12) { g.fillStyle = wl; g.beginPath(); g.moveTo(x, y - h); g.bezierCurveTo(x + w * .1, y - h - w * .5, x + w * .5, y - h - w * .86, x + w, y - h - w * .9); g.lineTo(x + w, y - h); g.fill(); R(x + w * .76, h, w * .24, h + w * .85, sh); }
      b(x, 0, w, h); var fr = (o.front || []).concat(list.slice(n + 1)); function open(i, v) { var l = x + 5 + i * p, r = l + pw; return fr.every(function (q) { return r + 6 < q[0] || l - 6 > q[0] + q[1] || v - ph > q[2] + (q.length > 3 ? 30 : 4); }); }
      /* its front: ribbons, a plain grid or upright ribs, the whole of it, in one quiet tone; over it here and there a level row of small lit panes, much smaller than a window of the
         towers in front, or a whole lit floor; no two rows start one above the other, and what is seen as a slit stays dark */
      var from = o.from || 0, front = (n + z) % 3, iw = w - 9; if (front === 2) for (i = 0; i < nx; i++) R(x + 5 + i * p, from, pw, h - 9, ln);
      for (j = 0; ; j++) { v = h - 9 - j * pf; if (v < from) break; if (front === 0) R(x + 5, v - ph, iw, v, ln); else if (front === 1) for (i = 0; i < nx; i++) R(x + 5 + i * p, v - ph, pw, v, ln);
        var see = [], run = []; for (i = 0; i <= nx; i++) if (i < nx && open(i, v)) run.push(i); else { if (run.length > see.length) see = run; run = []; }      /* the longest stretch of panes side by side that is seen whole */
        var a0 = 0, len = 0; if (see.length > 2) { if (hash(j, n * 3 + z) < (calm ? .07 : .42)) { len = 3 + Math.floor(hash(j, n + z + 47) * 3); a0 = hash(j, n + z + 31) < .5 ? 0 : Math.max(0, see.length - len); } if (!calm && k !== 10 && j === 0 && n % 3 === 1) len = nx; }
        for (i = a0; i < Math.min(see.length, a0 + len); i++) R(x + 5 + see[i] * p, v - ph, pw, v, lamps);
        if (SW && !len && !calm && j && see.length > 2 && hash(j, n + 77 + z) < .4) SW.push([x + 5 + see[0] * p, y - v, pw, ph, lamps, hash(j, n), 0, 0, Math.min(5, see.length), p, 0]); }
    });
  };
  /* warm low air over all that has been drawn into this bitmap so far: stops = [[height over y, alpha], ...] from the top down */
  B.veil = function (x0, x1, y, col, stops) { var g = E.ctx, top = stops[0][0]; g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = E.vgrad(y - top, y, stops.map(function (s) { return [1 - s[0] / top, E.rgba(col, s[1])]; })); g.fillRect(x0, y - top, x1 - x0, top); g.restore(); };
  /* a far park: crowns of trees in the haze, one calm band. h = how high */
  B.grove = function (x0, x1, y, h, col, seed) { var x = x0, i = 0, r; while (x < x1) { r = h * (.36 + .2 * hash(i, seed)); E.circ(x, y - h + r + h * .3 * hash(i, seed + 1), r, col[i % 3 === 1 ? 1 : 0]); x += r * 1.15; i++; } E.rect(x0, y - h * .5, x1 - x0, h * .5, col[0]); };

  /* ---------- windows that go on and off. The drawings are run once on a scratch canvas and say where such windows are ---------- */
  /* a window that a later building of the same drawing covers is left out; box(q) says whether it may be used at all */
  B.lamps = function (fn, most, may) {
    var keep = E.ctx, cv = document.createElement("canvas"), all, out = [], i; cv.width = cv.height = 1; E.setCtx(cv.getContext("2d")); SW = []; BOXES = []; try { fn(); } finally { E.setCtx(keep); all = SW.filter(function (q, i) { var r = q[0] + q[2] + (q[8] - 1) * q[9], t = q[1] - (q[8] - 1) * q[10]; return may(q) && !BOXES.some(function (b) { return b[4] > i && q[0] < b[0] + b[2] && r > b[0] && q[1] + q[3] > b[1] && t < b[1] + b[3]; }); }); SW = BOXES = null; }
    all.sort(function (a, b) { return a[5] - b[5]; }); for (i = 0; i < Math.min(most, all.length); i++) out.push(all[Math.floor(i * all.length / Math.min(most, all.length))]); return out.map(function (q, i) { q[6] = (i * 40 / out.length + 6.1 * hash(i, 4) + 40) % 40; q[7] = 8 + 15 * hash(i, 8); return q; });
  };
  /* the windows of a group go on one after the other, a tenth of a second apart, as when somebody walks down a floor. Each is drawn a little larger than its cell (.3): the bitmap under it is never cut on the same pixel */
  B.live = function (l, s) { var g = E.ctx, i, j, q, u, a; for (i = 0; i < l.length; i++) { q = l[i]; if (!E.seen(q[0], q[2] + q[8] * q[9])) continue; u = E.mod(s - q[6], 40); if (u > q[7] + 2) continue; for (j = 0; j < q[8]; j++) { a = E.clamp((u - j * .1) / .25, 0, 1) * (1 - E.clamp((u - q[7] - j * .1) / .25, 0, 1)); if (a <= 0) continue; g.fillStyle = a >= 1 ? q[4] : E.rgba(q[4], a); g.fillRect(q[0] + j * q[9] - .3, q[1] - j * q[10] - .3, q[2] + .6, q[3] + .6); } } };
})(window);
