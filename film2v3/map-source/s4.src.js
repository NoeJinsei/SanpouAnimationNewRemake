/* Scene 04, 配送ネットワーク: the network map, straight from above. Fields and forest: the service area is warm wheat with wide, quiet stretches of young rice, its hills in sunny olive and soft wood green; the rest of Japan
   lies round it in fresh, deep woodland; one clear blue sea. The vermilion of the four routes is the one accent.
   Printed and still (baked in tiles): sea shelves, land, relief, rivers, borders. Moving: the camera (once: near the head office at first sight, then back to the whole
   network), the four routes that are laid down, the dashes that run along them, FOUR trucks, the place marks, the sea's marks, one ship, the shadow of a cloud.
   All coordinates are map units (JRMAP's own). seams.js lowers the sheet into place (26.1 to 27.9) and slides it away over the sea (from K.M.SLIDE0). The sea is a deeper blue in the west and becomes exactly C.sea
   before map x SEAEND, where scene 05's water begins: so the daylight comes back with the slide. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, S = root.F2S = root.F2S || {}, W8 = root.F2W = root.F2W || [], sm = E.smooth, mix = E.mix, rgba = E.rgba, clamp = E.clamp, RAD = Math.PI / 180, TAU = 6.283185307;

  /* ================= the drawing's data ================= */
  /* ARC: every coast and border of JRMAP once, cleaned of its jags (under 2 units; no shape is moved): first letter C / c = coast of the served / other land,
     S = border between two served prefectures, E = edge of the service area, g = border between two others. POLY: [served, its arcs; ~i = arc i backwards].
     The last two arcs carry Honshu on past JRMAP's west edge, out of the picture. SHELF: the sea floor in four depths from the beach down, made by shelf.cjs.
     RELIEF: the high ground. The real ranges (Hida, Kiso, Akaishi, Mikuni, Nikko, Ou, Kii ...) were set by their coordinates, worn down by simulated rain until they had real valleys (terrain.cjs), then cut into flat
     tones by relief2.cjs: t0, t1 = how high the ground lies (foothill, mountain); lit0, lit1 = slopes to the light from the upper left; sh0, sh1 = slopes away
     from it; the names with n = the same for the hills inside the service area. A letter pair is one step, (code - 79) / 3 units. */
  var ARC = /*ARC*/,
    POLY = /*POLY*/,
    SHELF = [/*shelf0*/, /*shelf1*/, /*shelf2*/, /*shelf3*/],
    RELIEF = { /*relief2*/ };
  /* the edge of that broad step, from the north down the Pacific side and round under Izu */
  var SLOPE = "700 -190 778 -190 772 -60 777 90 764 230 772 380 778 470 762 560 738 632 734 700 754 770 768 822 752 878 712 918 664 938 628 972 590 1008 552 1016 540 960 600 900 640 800 640 600 660 300 640 0";
  /* two islands JRMAP leaves out: Sado and Izu Oshima. Both are other land: the company names 新潟市方面, not the island */
  var EXTRA = ["347 389 361 384 368 392 365 405 357 413 365 421 367 433 357 446 341 451 326 447 322 438 333 430 339 421 332 413 325 410 328 400 338 399", "470 936 478 937 481 946 477 954 470 952 466 943"];
  /* borders under the head office's plate */
  var HIDDEN = [3, 10, 11, 12, 15];

  function pts(s) { var a = s.split(" ").map(Number), o = []; for (var i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }
  /* a path through points with its corners rounded; the ends stay sharp so that borders meet */
  function trace(P, p, r, go) {
    var i, a, b, c, u, v, d, e, q; if (go) P.moveTo(p[0][0], p[0][1]);
    for (i = 1; i < p.length - 1; i++) { a = p[i - 1]; b = p[i]; c = p[i + 1]; u = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; v = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1; d = Math.min(r, u / 2) / u; e = Math.min(r, v / 2) / v;
      P.lineTo(b[0] + (a[0] - b[0]) * d, b[1] + (a[1] - b[1]) * d); P.quadraticCurveTo(b[0], b[1], b[0] + (c[0] - b[0]) * e, b[1] + (c[1] - b[1]) * e); }
    q = p[p.length - 1]; P.lineTo(q[0], q[1]);
  }
  /* a closed soft shape through the middles of its sides */
  function soft(P, p) { var n = p.length, i, a = p[n - 1], b = p[0]; P.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; P.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } P.closePath(); return P; }
  function boxOf(p) { var b = [1e9, 1e9, -1e9, -1e9]; p.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); }); return b; }
  /* the relief, unpacked: [its box, its shape] */
  function unpack(s) {
    return s.split("!").map(function (e) { var i = e.indexOf(" "), h = e.slice(0, i).split(","), x = +h[0], y = +h[1], p = [[x / 3, y / 3]], j; function v(j) { var c = e.charCodeAt(j); return (c > 96 ? c - 2 : c > 92 ? c - 1 : c) - 79; }
      for (j = i + 1; j < e.length; j += 2) { x += v(j); y += v(j + 1); p.push([x / 3, y / 3]); } return [boxOf(p), soft(new Path2D(), p)]; });
  }

  var LAND = null;
  function land() {
    if (LAND) return LAND;
    var arc = ARC.map(function (s) { return { k: s[0], p: pts(s.slice(1)) }; }), O = LAND = { served: new Path2D(), other: new Path2D(), all: new Path2D(), coastC: new Path2D(), coastc: new Path2D(), S: new Path2D(), E: new Path2D(), g: new Path2D() };
    POLY.forEach(function (q) { [q[0] ? O.served : O.other, O.all].forEach(function (P) { q[1].forEach(function (i, n) { var a = i < 0 ? arc[~i].p.slice().reverse() : arc[i].p; if (!n) P.moveTo(a[0][0], a[0][1]); trace(P, a, 3); }); P.closePath(); }); });
    arc.forEach(function (a, i) { if (HIDDEN.indexOf(i) < 0) trace(a.k === "C" ? O.coastC : a.k === "c" ? O.coastc : O[a.k], a.p, 3, 1); });
    EXTRA.forEach(function (s) { [O.other, O.all, O.coastc].forEach(function (P) { soft(P, pts(s)); }); });
    O.shelf = SHELF.map(function (s) { var P = new Path2D(); unpack(s).forEach(function (r) { P.addPath(r[1]); }); return P; });
    O.relief = {}; Object.keys(RELIEF).forEach(function (k) { O.relief[k] = unpack(RELIEF[k]); });
    return O;
  }

  /* ================= places, words, routes ================= */
  var SEAEND = 832;                                                            // map x where the map's own sea ends: seams.js brings it to the picture's left edge at 37, scene 05's water lies right of it
  var HUB = [505.4, 779.1];
  /* the four routes, along the true lie of the land. Each leaves the head office through the middle of its own side, square to the wall, the four like the arms of a cross; then it is one long curve that only ever turns clockwise,
     tightening and easing slowly as roads do (roads.cjs finds them from the points they must pass). No bend is tighter than radius 41: the trucks drive round it at a pace, all four wheels on the line. No two share a road.
     1 west: Kan-etsu, through 埼玉 and 群馬 and over the pass to 新潟市方面. 2 north: Tohoku to 栃木, on round to 茨城. 3 east: the bay side to 千葉. 4 south: Tomei to 神奈川.
     road = its start x, y, its heading, its length and how sharply it turns (1/1000 a unit) at eleven even points of it.
     due = when the last place answers; the truck leaves so long before that as its road takes. One after another through the whole hold, and the longest run is still rolling to its ring when the map begins to slide away (35) */
  var ROAD = /*roads*/;
  var ROUTE = [
    { id: "NIIGATA", at: ["埼玉", "群馬", "新潟市方面"], lay: [27.6, 30.6], due: 35.15, top: 49 },
    { id: "IBARAKI", at: ["栃木", "茨城"], lay: [27.8, 30.5], due: 33.4, top: 50, stop: 19 },
    { id: "CHIBA", at: ["千葉"], lay: [28, 30.1], due: 34.1, top: 46 },
    { id: "KANAGAWA", at: ["神奈川"], lay: [28.2, 30.2], due: 33.65, top: 46 }
  ];
  /* a word belongs to a place and keeps its size on the picture while the camera draws back: [its place x, y, the side it stands on, its distance, a small shift along]. 東京 has no mark: the head office is there.
     The trucks need 9 units each side of a line: no word stands nearer than that to one they pass */
  var NAME = { "新潟市方面": [427, 569, "l", 14, 0], "群馬": [425.4, 675.8, "r", 13.4, -1], "埼玉": [442.3, 739, "l", 13.4, -3], "栃木": [537.5, 695.4, "a", 14.5, -10], "茨城": [605, 692, "b", 11, -13], "千葉": [584, 822, "b", 11, -13], "東京": [455.5, 792.5, "c", 0, 0], "神奈川": [430.5, 842.5, "r", 5.6, -21.5] };
  /* one size for all of them; only 神奈川, between the bay, the border and the road, is one step smaller */
  function letter(n) { return n === "神奈川" ? 14.4 : V.tall ? 15.4 : 16; }
  function nameAt(n) { var d = NAME[n], q = letter(n), w = n.length * q / 2, k = d[2]; return k === "l" ? [-d[3] - w, d[4]] : k === "r" ? [d[3] + w, d[4]] : k === "a" ? [d[4], -d[3] - q / 2] : k === "b" ? [d[4], d[3] + q / 2] : [0, 0]; }
  /* the three bases, each a building in straight front view standing on the map, as Mt Fuji does: [its point x, y, and from there its left end, roof, right end, foot]. The four roads begin at the head office's point: behind its walls,
     and the one toward 神奈川 leaves at its foot, below the open door. A card hangs on a short stick at the wall of the hall (HQ), above the roof (志木), at the wall (入間); on upright pictures the cards are larger, because there they are the smallest words */
  var BASE = { HQ: [505.4, 779.1, -28.5, -24.5, 40, 15.5], SHIKI: [477, 736.5, -15.5, -10, 15.5, 11], IRUMA: [421, 767, -15.5, -10, 15.5, 11] }, WING = [28.5, -6], WORD = { HQ: "板橋本社・倉庫", SHIKI: "志木営業所", IRUMA: "入間営業所" };
  var CARD = { wide: { let: 9.8, h: 14.4, HQ: 75, SHIKI: 55.5, IRUMA: 55.5 }, tall: { let: 11.4, h: 15.8, hq: 10.8, HQ: 83, SHIKI: 57, IRUMA: 63, shiki: 10.4 }, low: { let: 12.6, h: 17, hq: 11.4, HQ: 87.5, SHIKI: 58, IRUMA: 66.4, shiki: 10.8 }, side: { let: 12.8, h: 17.4, hq: 11.6, HQ: 89, SHIKI: 58, IRUMA: 67.4, shiki: 10.8 } };
  /* on phones and upright pictures the card of 志木 stands between two roads with a truck on each: it is narrower (shiki = its letters) and stands clear of both.
     low = a phone whose picture is low for its width (the browser's bars are in view, or it is a small one): there every unit is fewer pixels. side = a phone turned on its side: a wide picture under 453 css px
     high (V.k counts the screen's own pixels, so the height is read from the page, and again only when the scale changes) */
  function low() { return V.tall && V.W > 690 && V.W < 960; }
  var SIDE = { k: "" };
  function side() { var k = V.k + "|" + root.devicePixelRatio; if (SIDE.k !== k) SIDE = { k: k, on: !V.tall && root.Film2.canvas.clientHeight < 453 }; return SIDE.on; }
  function cards() { return low() ? CARD.low : V.tall ? CARD.tall : side() ? CARD.side : CARD.wide; }

  /* ================= the camera ================= */
  /* the scale and place of the sheet. z = 1 is the final frame, whose place seams.js and scene 05 count on; before it the camera is nearer, on the head office, and draws back in one move */
  function size() { return M.map4().s; }
  var Z0 = 26.7, Z1 = 31.4;
  /* one breath out: it begins while the sheet is still settling, is quickest when that is over, and has ended before the first truck arrives. So little that 新潟市方面 is in the picture from the first moment.
     On a phone the page's buttons stand just above that name: there the picture draws back about the name's own height, and the sheet does not come down from above, so that it never passes behind them. On wide pictures, where that name stands near the upper edge, it draws back about the name too and the sheet comes down only half as far: the name is whole from the first moment. The narrower ones of these (a tablet lying down) draw back less: nearer, 神奈川 would stand behind the white button */
  function zoom(T) { var u = clamp((T - Z0) / (Z1 - Z0), 0, 1); return 1 + (!V.tall ? (V.W < 2000 ? .1 : .14) : V.W >= 900 ? .12 : .06) * (1 - u * u * (3 - 2 * u)); }
  function hub() { var m = M.map4(); return [m.x, m.y]; }                      // chosen in kit-core.js, for the slide to scene 05 counts on it too
  function place(T) { var h = hub(), s0 = size(), s = s0 * (T === undefined ? 1 : zoom(T)); return { s: s, s0: s0, x: h[0] - HUB[0] * s, y: h[1] - HUB[1] * s + (T === undefined ? 0 : (!V.tall ? .5 : V.W < 900 ? 1 : 0) * drop(T) + (V.tall && V.W >= 900 ? .6 : 1) * (HUB[1] - NAME["新潟市方面"][1]) * (s - s0)) }; }
  function drop(T) { return 120 * (1 - sm(T, 26.1, 27.9)); }
  /* how far the sheet is shifted at T by the seams: only used to know which pieces of the map a screen will ever see */
  function shift(T) { return [M.sea5(T) - M.sea5(M.SLIDE0), 1500 * M.land(T) - drop(T)]; }

  /* ================= the runs ================= */
  /* TR: the truck, 37 long (drawn 34 long, TS times as large), about the middle of its length; its front axle keeps to the road, the rear axle follows between the road and the line a towed point would take, so the box cuts the bend a little */
  var TS = 1.1, TR = { half: 17 * TS, front: 11.7 * TS, rear: -9.6 * TS, stop: 15.5 }, STEP = .5, TURN = 72 * RAD, PULL = 42, STOP = 58, RUN = null;
  function runs() {
    if (RUN) return RUN; RUN = ROUTE.map(function (o) {
      var w = ROAD[o.id], N0 = Math.round(w[3] / STEP), ds = w[3] / N0, x = w[0], y = w[1], hh = w[2] * RAD, P = [[x, y]], i, j, t, a, b, d, s;
      for (i = 0; i < N0; i++) { a = (i + .5) / N0 * (w[4].length - 1); j = Math.min(w[4].length - 2, a | 0); t = (w[4][j] + (w[4][j + 1] - w[4][j]) * (a - j)) / 1000 * ds / 2; hh += t; x += Math.cos(hh) * ds; y += Math.sin(hh) * ds; hh += t; P.push([x, y]); }
      var n = P.length, h0 = w[2] * RAD, dir = [], len = (n - 1) * STEP, R = { id: o.id, o: o, p: P, len: len, h0: h0 };
      for (i = 0; i < n; i++) { a = P[Math.max(0, i - 2)]; b = P[Math.min(n - 1, i + 2)]; t = Math.atan2(b[1] - a[1], b[0] - a[0]); if (i) t = near(t, dir[i - 1]); dir.push(t); } R.dir = dir;
      /* the towed rear axle, by the place of the front one */
      var L = TR.front - TR.rear, z = [w[0] - Math.cos(h0) * L, w[1] - Math.sin(h0) * L], th = [h0]; for (i = 1; i < n; i++) { d = Math.hypot(P[i][0] - z[0], P[i][1] - z[1]); z = [P[i][0] + (z[0] - P[i][0]) * L / d, P[i][1] + (z[1] - P[i][1]) * L / d]; a = i * STEP - L; b = a >= 0 ? point(P, a) : [w[0] + Math.cos(h0) * a, w[1] + Math.sin(h0) * a]; th.push(near(Math.atan2(P[i][1] - b[1] - (z[1] - b[1]) * .34, P[i][0] - b[0] - (z[0] - b[0]) * .34), th[i - 1])); } R.th = th;
      /* its speed along the road: soft away, never faster round a bend than the box can turn (TURN radians a second), so it slows before one and pulls away when the box is nearly straight again; to the end one firm, even braking (STOP), no creeping */
      R.at = o.at.map(function (e) { var b = 0, bd = 1e9; P.forEach(function (q, i) { var d = Math.hypot(q[0] - NAME[e][0], q[1] - NAME[e][1]); if (d < bd) { bd = d; b = i; } }); return { n: e, x: P[b][0], y: P[b][1], s: b * STEP }; });
      var end = len - (o.stop || TR.stop), N = Math.floor(end / STEP), v = [], tt = [0], c, lag = Math.round((TR.half - TR.front) / STEP);
      for (i = 0; i <= N; i++) { j = i - lag; c = j < 3 ? 0 : Math.max(Math.abs(th[Math.min(n - 1, j + 4)] - th[Math.max(0, j - 4)]), .8 * Math.abs(dir[Math.min(n - 1, j + 4)] - dir[Math.max(0, j - 4)])) / (8 * STEP); s = i * STEP; v.push(Math.min(o.top, TURN / Math.max(c, 1e-4), 10 * Math.pow(s, .58), Math.sqrt(2 * STOP * (end - s)))); }
      for (i = 1; i <= N; i++) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] * v[i - 1] + 2 * PULL * STEP) + (i < 3 ? 9 : 0)); for (i = N - 1; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * (i > N - 60 ? STOP : PULL) * STEP) + (i > N - 3 ? 9 : 0));
      v = v.map(function (_, i) { var q = 0, w = 0, r = Math.min(20, i, N - i), g; for (j = -r; j <= r; j++) { g = 1 + Math.cos(Math.PI * j / (r + 1)); q += v[i + j] * g; w += g; } return q / w; });
      for (i = 1; i <= N; i++) tt.push(tt[i - 1] + STEP / Math.max(.2, (v[i] + v[i - 1]) / 2)); R.t = tt; R.v = v;
      /* a place answers when the middle of the truck stands over it, the one at the end as the truck rolls the last bit up to it */
      function when(e, i) { return i === R.at.length - 1 ? tt[N] - .3 : tt[Math.min(N, Math.round((e.s + TR.half) / STEP))]; }
      R.go = o.due - when(R.at[R.at.length - 1], R.at.length - 1); R.at.forEach(function (e, i) { e.T = R.go + when(e, i); });
      R.path = line(P, 0, len); return R;
    });
    return RUN;
  }
  function near(a, b) { while (a - b > Math.PI) a -= TAU; while (a - b < -Math.PI) a += TAU; return a; }
  function pick(l, s) { var u = clamp(s / STEP, 0, l.length - 1), i = Math.min(l.length - 2, u | 0); return l[i] + (l[i + 1] - l[i]) * (u - i); }
  function point(P, s) { var u = clamp(s / STEP, 0, P.length - 1), i = Math.min(P.length - 2, u | 0), f = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; }
  /* a stretch of road as long soft curves (many short pieces leave flecks along a thick line) */
  function line(P, s0, s1) { var L = new Path2D(), a = point(P, s0), n = Math.max(1, Math.round((s1 - s0) / 5)), i, b; L.moveTo(a[0], a[1]); a = point(P, s0 + (s1 - s0) / n); for (i = 2; i <= n; i++) { b = point(P, s0 + (s1 - s0) * i / n); L.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); a = b; } L.lineTo(a[0], a[1]); return L; }
  /* how far the nose of a truck has come at T */
  function nose(R, T) { var t = T - R.go, a = R.t, lo = 0, hi = a.length - 1, m; if (t <= 0) return 0; if (t >= a[hi]) return hi * STEP; while (hi - lo > 1) { m = lo + hi >> 1; if (a[m] <= t) lo = m; else hi = m; } return (lo + (t - a[lo]) / (a[hi] - a[lo])) * STEP; }
  /* [x, y, heading, distance of its nose, how far its front wheels are turned]. Until it leaves it stands under the head office, its nose where its road begins */
  function truckAt(R, T) {
    var n = nose(R, T), f = n - TR.half + TR.front, h, p, st = 0;
    if (f <= 0) { h = R.h0; p = [R.p[0][0] + Math.cos(h) * f, R.p[0][1] + Math.sin(h) * f]; } else { h = pick(R.th, f); p = point(R.p, f); st = .5 * Math.tanh(((pick(R.dir, f - 6) + pick(R.dir, f - 2) + pick(R.dir, f + 2) + pick(R.dir, f + 6)) / 4 - h) * 2.6); }
    return [p[0] - Math.cos(h) * TR.front, p[1] - Math.sin(h) * TR.front, h, n, st];
  }
  /* the trucks come out from behind the head office. How far the front stands out beyond its outline; under LEAST nothing of it is drawn */
  var LEAST = .3;
  function beyond(x, y) { var b = BASE.HQ; x -= HUB[0]; y -= HUB[1]; return Math.max(b[2] - x, x - b[4], b[3] - y, y - b[5]); }
  function shown(a) { var c = Math.cos(a[2]), n = Math.sin(a[2]), m = 0; if (a[3] > 64) return 99; if (a[3] <= 0) return 0; [[16, -5], [17, 0], [16, 5]].forEach(function (q) { m = Math.max(m, beyond(a[0] + TS * (c * q[0] - n * q[1]), a[1] + TS * (n * q[0] + c * q[1]))); }); return m; }

  /* ================= colours ================= */
  var N0 = "#0d659a", N1 = "#0a76a6";                                          // the sea in the west, and near the Pacific coast; then C.sea
  var SHOAL = "#7ad6d0", SOIL = "#3a4a2c";                                     // SOIL: every shadow on the land
  var G = { land: "#66a077", t: ["#53926f", "#468569"], lit: ["rgba(196,222,140,.16)", "rgba(214,228,150,.16)"], sh: ["rgba(16,84,82,.13)", "rgba(14,74,80,.12)"], line: "rgba(222,236,196,.4)", coast: "#d3d8a8", water: "#3493bb", rim: "rgba(20,74,66,.26)" };
  var Y = { land: "#f8eabf", line: "rgba(190,156,96,.5)", coast: "#fff8e2", water: "#4fa6cc" };
  /* the plain: a few wide, quiet stretches of young rice along the rivers and the coasts, a deeper wheat between them, and the warmer built-up land round Tokyo Bay. One colour each, no small plots; no edge runs through a name */
  var RICE = "#e6eaad", WHEAT = "#f4e4a9", TOWN = "#f7e1bb";
  var FIELD = [
    [RICE, "441 706 462 693 490 692 512 700 530 717 548 736 566 742 592 738 616 734 634 744 648 772 664 790 640 789 616 776 594 772 570 776 548 772 530 756 512 735 490 722 462 719 446 716"],
    [RICE, "580 606 598 592 618 598 632 616 630 650 624 690 632 716 646 748 624 746 612 724 616 696 604 676 598 654 584 636 574 622"],
    [RICE, "660 786 632 796 616 812 608 834 598 856 610 858 626 836 646 814 668 796"],
    [RICE, "446 430 440 462 430 492 414 516 396 534 372 548 340 556 314 572 330 590 366 588 400 586 424 552 442 524 452 492 462 462 470 440"],
    [WHEAT, "466 656 486 640 514 634 540 630 562 640 578 662 598 684 606 706 598 726 574 730 552 716 532 696 504 688 480 678"],
    [TOWN, "462 768 478 752 506 744 530 752 552 772 574 790 584 806 566 814 544 806 520 806 512 830 506 852 484 836 462 828 440 818 436 804 446 786"]
  ];
  /* the hills of the service area: the same ground as the forest over the border, in sunny olive and soft wood green. n0 is where the land begins to rise; the rest is drawn inside it. The lightest is never lighter than the plain, the darkest
     stays clearly lighter than the forest. [shape, its colour] */
  var HILL = [["n0", "#e6e2a4"], ["n1", "#d0d68f"], ["n2", "#bccc83"], ["ns0", "rgba(74,130,80,.3)"], ["ns1", "rgba(64,120,80,.36)"], ["nl0", "rgba(232,230,150,.38)"], ["nl1", "rgba(238,234,158,.4)"]];
  function seaFill(g) { var a = g.createLinearGradient(250, 0, 806, 0); a.addColorStop(0, N0); a.addColorStop(.6, N1); a.addColorStop(.86, mix(N1, C.sea, .78)); a.addColorStop(1, C.sea); return a; }

  /* rivers, by their real courses, each running on into the shallows: Shinano, Agano, Abukuma, Tenryu, Fuji, Kiso, upper Tone. [points, width at the spring, at the sea] */
  var RIVER = [
    [[[441, 560], [433, 549], [423, 540], [421, 528], [411, 520], [411, 506], [417, 494], [412, 480], [419, 468], [418, 456], [426, 446], [430.6, 435.4], [429.6, 434]], 0.4, 4.2],
    [[[552, 516], [540, 512], [531, 505], [519, 501], [509, 490], [496, 487], [487, 476], [473, 474], [464, 463], [452, 456], [446, 446], [440, 436], [438, 430]], 0.8, 3.8],
    [[[572, 574], [576, 566], [573, 556], [584, 545], [584, 530], [595, 517], [595, 501], [604, 489], [603, 474], [614, 462], [625, 449], [640, 441], [656, 430], [666, 423.5]], 0.4, 3.6],
    [[[312, 744], [303, 754], [305, 768], [295, 778], [296, 793], [285, 803], [287, 818], [277, 830], [283, 845], [278, 858], [285, 871], [277, 886], [281, 900], [272, 915], [275, 932], [270, 948], [271.5, 958]], 0.4, 3.8],
    [[[346, 776], [352, 788], [347, 800], [353, 812], [347, 825], [351, 838], [348, 851], [356, 863], [366, 873], [376, 884], [377.5, 893]], 0.4, 3.6],
    [[[262, 752], [252, 764], [254, 779], [241, 788], [239, 803], [226, 809], [219, 822], [203, 824], [192, 834], [176, 834], [166, 846], [154, 850], [152, 864], [142, 874], [144, 890], [140, 899]], 0.4, 4.4],
    [[[388, 684], [401, 690], [414, 690], [424, 698], [437, 702], [451, 699.5], [466, 701], [481, 703], [494, 706.5], [508, 713], [519.5, 722.5], [532, 735], [544, 748]], 0.4, 2.8]
  ];
  /* the Tone: it IS the border of Chiba, Ibaraki and Saitama, so it is drawn on the border's own points; its upper course in Gunma is the last of RIVER and meets it at (544, 748) */
  var TONE = [[654.5, 786.3], [650, 784], [642, 779.5], [633, 770.5], [623, 762], [611, 755], [599, 756.5], [586, 761], [570, 762.5], [554, 757.5], [544, 748]];
  var LAKE = ["60 822 74 829 81 846 72 862 56 874 42 885 33 900 29 893 34 875 45 860 50 842 53 829", "306 737 313 735 317 740 314 746 307 746 303 742", "549 508 562 506 569 514 564 523 552 524 546 516", "575 730 581 725 589 728 596 733 602 740 609 748 605 752 597 748 590 742 583 742 577 737"];
  var MOUTH = [[427.5, 439], [441, 435], [662, 426], [271, 954], [378, 883], [142, 896]];
  /* a river: a band along points, from a thread at its spring to its mouth */
  function river(p, w0, w1) {
    var L = [], R = [], n = p.length, i, s, q = [], N = 8, len = 0, at = [0], j;
    for (i = 0; i < n - 1; i++) for (s = 0; s < N; s++) { var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n - 1, i + 2)], t = s / N, u = t * t, v = u * t; q.push([.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * u + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * v), .5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * u + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * v)]); }
    q.push(p[n - 1]); for (j = 1; j < q.length; j++) at.push(len += Math.hypot(q[j][0] - q[j - 1][0], q[j][1] - q[j - 1][1]));
    q.forEach(function (o, j) { var a = q[Math.max(0, j - 1)], b = q[Math.min(q.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (at[j] < 20 ? w0 + (1.5 - w0) * at[j] / 20 : 1.5 + (w1 - 1.5) * (at[j] - 20) / Math.max(1, len - 20)) / 2, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l; L.push([o[0] + x * w, o[1] + y * w]); R.push([o[0] - x * w, o[1] - y * w]); });
    return L.concat(R.reverse());
  }

  /* ================= what is printed ================= */
  function st(P, col, wd) { var g = E.ctx; g.strokeStyle = col; g.lineWidth = wd; g.lineJoin = g.lineCap = "round"; g.stroke(P); }
  /* a closed shape with its corners rounded, each by its own radius [x, y, radius] */
  function shape(p) { var P = new Path2D(), n = p.length, i; for (i = 0; i <= n; i++) { var a = p[(i + n - 1) % n], b = p[i % n], c = p[(i + 1) % n], u = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, v = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, r = b[2] === undefined ? 4 : b[2], d = Math.min(r, u * .48) / u, e = Math.min(r, v * .48) / v, x = b[0] + (c[0] - b[0]) * e, y = b[1] + (c[1] - b[1]) * e; if (!i) { P.moveTo(x, y); continue; } P.lineTo(b[0] + (a[0] - b[0]) * d, b[1] + (a[1] - b[1]) * d); P.quadraticCurveTo(b[0], b[1], x, y); } P.closePath(); return P; }
  /* the piece of the map in the box b */
  function printed(b) {
    var L = land(), g = E.ctx;
    function some(k) { var P = new Path2D(); L.relief[k].forEach(function (r) { var q = r[0]; if (q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1]) P.addPath(r[1]); }); return P; }
    g.fillStyle = seaFill(g); g.fillRect(b[0] - 5, b[1] - 5, b[2] - b[0] + 10, b[3] - b[1] + 10);
    /* the sea floor: four steps up to the beach, each a clear flat tone. They narrow to nothing before SEAEND */
    [[3, .09], [2, .11], [1, .16], [0, .36]].forEach(function (q) { E.fill(L.shelf[q[0]], rgba(SHOAL, q[1])); });
    /* wide pictures look far out over the ocean: there the sea floor has one more, broad step, where it falls away to the deep. It keeps inside the pieces that have a coast, and short of SEAEND */
    if (!V.tall) E.fill(soft(new Path2D(), pts(SLOPE)), rgba(SHOAL, .1));
    /* the land: its height in flat steps, then light and shade on the slopes; the forest grows quieter away from the service area */
    var haze = g.createLinearGradient(-60, 0, 400, 0); haze.addColorStop(0, "rgba(14,62,84,.2)"); haze.addColorStop(1, "rgba(14,62,84,0)");
    E.fill(L.other, G.land); g.save(); g.clip(L.other); G.t.forEach(function (f, i) { E.fill(some("t" + i), f); }); [0, 1].forEach(function (i) { E.fill(some("sh" + i), G.sh[i]); E.fill(some("lit" + i), G.lit[i]); }); E.fill(L.other, haze); g.restore();
    E.fill(L.served, Y.land); g.save(); g.clip(L.served); FIELD.forEach(function (f) { E.fill(soft(new Path2D(), pts(f[1])), f[0]); }); HILL.forEach(function (h, i) { var P = some(h[0]); E.fill(P, h[1]); if (!i) g.clip(P); }); g.restore();
    st(L.g, G.line, 1); st(L.S, Y.line, 1.2);      // rivers lie over the borders they run along
    /* rivers and lakes */
    var rv = RIVER.map(function (r) { return river(r[0], r[1], r[2]); }), tone = new Path2D(); trace(tone, TONE, 5, 1);
    [[L.other, G], [L.served, Y]].forEach(function (q) { g.save(); g.clip(q[0]); rv.forEach(function (r) { E.poly(r, q[1].water); }); LAKE.forEach(function (s) { E.fill(soft(new Path2D(), pts(s)), q[1].water); }); g.restore(); });
    /* borders and coasts. Just inside its coast the forest is a little lighter; along the service area it is darker, so that the paper stands out clearly */
    g.save(); g.clip(L.other); st(L.coastc, "rgba(222,232,176,.2)", 6); st(L.E, G.rim, 9); g.restore();
    st(tone, Y.water, 2.6);
    st(L.coastc, G.coast, 1.3); st(L.E, Y.coast, 2); st(L.coastC, Y.coast, 2);
    fuji();
  }
  /* Mt Fuji, the one mountain with a name, drawn as the guide maps of Japan draw it: small, from the side, in the broad profile and with the snow the film gives it (kit-nature.js), light on its left, shade on its right.
     Its foot is wood, in soft tongues that run out into the forest round it, so that it stands in the forest instead of lying on it. f = -1 left outline .. 1 right outline, v = 0 summit .. 1 foot */
  var FUJI = {
    x: 379.5, y: 821, w: 62, h: 29, dip: 6, top: .066, bow: 1.25,
    foot: [[-1, .93], [-.9, 1.02], [-.72, .95], [-.52, 1.06], [-.3, .97], [-.04, 1.08], [.2, .98], [.42, 1.07], [.62, .96], [.82, 1.03], [1, .93]],
    wood: [[-1.1, .68], [-.86, .84], [-.68, .72], [-.42, .9], [-.2, .76], [.04, .9], [.26, .75], [.5, .9], [.72, .73], [.88, .82], [1.1, .68]],
    hem: [[-1.1, .32], [-.8, .46], [-.62, .29], [-.36, .59], [-.17, .32], [.02, .48], [.22, .28], [.46, .58], [.66, .3], [.86, .44], [1.1, .31]],
    ridge: [[.1, -.2], [.12, .1], [.02, .22], [.12, .4], [.05, .6], [.13, .8], [.12, 1.4]],
    /* gullies: [f, from v, to v, its width, on the shaded side] */
    gully: [[-.6, .4, .74, 1.8, 0], [-.17, .42, .78, 1.9, 0], [.33, .52, .8, 1.9, 1], [.66, .4, .76, 2, 1]],
    /* its shade on the ground, to the lower right */
    shade: "392 836 402 842 411 850 413 857 406 861 394 860 384 863 376 860 378 850"
  };
  function fuji() {
    var F = FUJI, g = E.ctx, EB = Math.exp(F.bow) - 1, U = F.y - 9, o = [], i, body, dark, rock, snow;
    function p(q) { var v = q[1], h = F.top + (.5 - F.top) * (Math.exp(F.bow * Math.max(0, v)) - 1) / EB; return [F.x + q[0] * h * F.w, F.y + v * F.h + F.dip * Math.sqrt(Math.max(0, 1 - q[0] * q[0])) * v * v]; }
    function path(q, end) { return shape(q.map(function (a) { return p(a).concat(a[2] || .3); }).concat(end || [])); }
    function round(q, r) { return q.map(function (a) { return a.concat(r); }); }
    for (i = 9; i > 0; i--) o.push([-1, i * .1]); o.push([-1, .03], [-.62, -.015], [-.2, .03], [.35, .022], [.7, -.005], [1, .04]); for (i = 1; i < 10; i++) o.push([1, i * .1]);
    rock = path(round(F.wood, 1.6), [[F.x + F.w, U], [F.x - F.w, U]]); body = path(o.concat(round(F.foot.slice(1, -1), 3.2).reverse())); dark = path(F.ridge, [[F.x + F.w, F.y + F.h * 2], [F.x + F.w, U]]); snow = path(F.hem, [[F.x + F.w, U], [F.x - F.w, U]]);
    E.fill(soft(new Path2D(), pts(F.shade)), "rgba(16,78,80,.26)");
    g.save(); g.clip(body); E.fill(body, "#79ae82"); E.fill(dark, "#488069"); g.save(); g.clip(rock); E.fill(rock, "#8aa9c2"); E.fill(dark, "#527694"); g.restore();
    F.gully.forEach(function (q) { var a = p([q[0], q[1]]), b = p([q[0] * 1.05, q[2]]), w = q[3] / 2; E.poly([[a[0] - w, a[1]], [a[0] + w, a[1]], b], q[4] ? "#426484" : "#6f92af"); });
    g.clip(snow); E.fill(snow, "#fffaf0"); E.fill(dark, "#c6d5e6"); g.restore();
  }

  /* ================= the routes ================= */
  /* one route is four flat lines on each other: its shadow, a cream edge that lifts it off the ground, a fine dark red casing, the vermilion. [dx, dy, width, colour] */
  var COAT = [[.8, 1.6, 8.4, rgba(SOIL, .24)], [0, 0, 8.2, "#fff8e6"], [0, 0, 6.3, "#b23a24"], [0, 0, 4.9, C.ver]];
  /* the routes as far as they are laid: at full width from the first moment, with a round end that runs on */
  function lay(done) {
    var g = E.ctx, R = runs(); g.lineJoin = g.lineCap = "round";
    COAT.forEach(function (c) { g.save(); g.translate(c[0], c[1]); g.strokeStyle = c[3]; g.lineWidth = c[2]; R.forEach(function (r, i) { var s = done ? done[i] : r.len; if (s <= 0) return; g.setLineDash([Math.min(s, r.len) + (s < r.len ? 0 : 9), 9999]); g.stroke(r.path); }); g.restore(); }); g.setLineDash([]);
  }
  function net() { return E.art("s4_net", [408, 556, 212, 306], size() * 1.12, function () { lay(null); }); }
  function laid(r, T) { return r.len * (function (u) { return u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u) * .55 + (1 - Math.pow(1 - u, 2.4)) * .45 * Math.min(1, u * 6); })((T - r.o.lay[0]) / (r.o.lay[1] - r.o.lay[0])); }
  /* light that runs along them, always toward the places and all at one pace: each streak one smooth drop, a soft point in front, broadest just behind it, then a long tail that runs out to nothing; a paler heart in its head.
     It grows out of nothing in the first units clear of the building and is gone again before the ring of the last place */
  var GAP = 40, FLOW = 27, BEAM = [[27, 2.3, "#ffb081"], [13, 1.4, "#ffe9cb"]];
  function drop1(f) { return f < .16 ? Math.pow(Math.sin(f / .16 * Math.PI / 2), .8) : Math.pow((1 - f) / .84, .85); }
  function clearOf(r) { if (r.out === undefined) { for (var i = 0; i < r.p.length && beyond(r.p[i][0], r.p[i][1]) < 2.4; i++); r.out = i * STEP; } return r.out; }
  function flow(T, done) {
    var g = E.ctx, R = runs(), w = V.tall ? 1.16 : 1;
    BEAM.forEach(function (b, k) { var n = k ? 9 : 16; g.fillStyle = b[2]; g.beginPath();
      R.forEach(function (r, i) { var s = E.mod((T - 20) * FLOW, GAP), o = clearOf(r), end = done[i] < r.len ? done[i] - 3 : r.len - 6.5, j, L, h, c, q, m; if (k) s -= 1.6;
        for (; s - b[0] < end; s += GAP) { if (s < o) continue; L = []; g.moveTo.apply(g, point(r.p, clamp(s, o, end)));
          for (j = 1; j < n; j++) { q = clamp(s - b[0] * j / n, o, end); m = b[1] / 2 * w * drop1(j / n) * sm(q, o, o + 14) * (1 - sm(q, end - 11, end)); c = point(r.p, q); h = pick(r.dir, q); c = [c[0], c[1], -Math.sin(h) * m, Math.cos(h) * m]; g.lineTo(c[0] + c[2], c[1] + c[3]); L.push(c); }
          g.lineTo.apply(g, point(r.p, clamp(s - b[0], o, end))); for (j = L.length - 1; j >= 0; j--) g.lineTo(L[j][0] - L[j][2], L[j][1] - L[j][3]); g.closePath(); } }); g.fill(); });
    /* the tip of a line that is still being laid carries a small light of its own; it goes in under the ring of the last place */
    R.forEach(function (r, i) { if (done[i] <= 0 || done[i] >= r.len) return; var q = point(r.p, done[i]); E.circ(q[0], q[1], 3.3, C.ver); E.circ(q[0], q[1], 1.9, BEAM[1][2]); });
  }

  /* ================= the marks ================= */
  /* a place: a navy ring with a fine cream edge; the last one of a road is a little larger and has a navy point in it. When its truck is there the centre fills with vermilion, and one ring, as fine as a drawn line, grows out from under it and is gone */
  function mark(x, y, a, T, end) {
    var u = E.sine(T, a - .1, a + .55), r = clamp((T - a) / 2.1, 0, 1), e = 1 - Math.pow(1 - r, 3), R = (end ? 6 : 5.2) + 1.1 * u, g = E.ctx, q = R - .9 + 3.6 * e, w = 1.8 * sm(T, a, a + .2) * (1 - r * r);
    if (r > 0 && r < 1) { E.circ(x, y, q, rgba(C.ver, .2 * (1 - r) * sm(T, a, a + .2))); g.strokeStyle = C.ver; g.lineWidth = w; g.beginPath(); g.arc(x, y, q, 0, 7); g.stroke(); }
    E.circ(x + .8, y + 1.6, R + 1.1, rgba(SOIL, .22)); E.circ(x, y, R + 1.1, "#fff8e6"); E.circ(x, y, R, C.navy); E.circ(x, y, R - 2.1, C.white); if (end && u < 1) E.circ(x, y, 1.8, C.navy); if (u > 0) E.circ(x, y, (end ? 3.6 : 3) * u, C.ver);
  }
  /* the company's buildings as the film shows them in scenes 02 and 05, from the front and in a few large shapes: white wall, navy roof edge with the vermilion line under it, a row of equal dock doors, one of them open and lit with a carton in it.
     The head office has three doors, the name over them and a lower office at its right; the branches are its small sisters, two doors and no name. Like the cards and the trucks each has one fine light edge all round and one soft shadow, so that it
     lies clear of the land and of the red lines. y = 0 is the ground line. Nothing is thinner than one unit */
  var KEY = "#fffaf0", SLAT = "#c0cbe0", SLATS = "#8e9fc2", LAMP = "#ffe0a0", GLOW = "#ffc862", CARTON = "#a35a26", TAPE = "#d6954f";
  /* one block: x0 to x1, h high; a = the navy of the roof edge, v = the vermilion under it; o0, o1 = how far the roof edge oversails left and right */
  function block(x0, x1, h, a, v, o0, o1) { var w = x1 - x0; E.rect(x0, a - h, w, h - a, C.white); E.rect(x0, a - h, w, v, C.ver); E.rect(x0, a - h, 1, h - a, C.navy); E.rect(x1 - 1, a - h, 1, h - a, C.navy); E.rect(x0 - o0, -h, w + o0 + o1, a, C.navy, .5); }
  function carton(x, z) { E.rect(x, -z, z, z, CARTON); E.rect(x, -z, z, 1.2, TAPE); E.rect(x + z * .5 - .8, -z, 1.6, z * .56, TAPE); }
  /* a dock door with its frame, foot on the ground: shut, or open on the warm hall; goods = its carton [from the left, size] */
  function dock(x, w, h, goods) {
    var f = 1.1, i = h - f, y; E.rect(x + f / 2, -i, w - f, i, goods ? GLOW : SLAT);
    if (goods) { E.rect(x + f, -i, w - 2 * f, i * .3, LAMP); carton(x + f + goods[0], goods[1]); } else for (y = 1; y < 4; y++) E.rect(x + f, -i + i * y / 4 - .55, w - 2 * f, 1.1, SLATS);
    E.rect(x, -h, w, f, C.navy); E.rect(x, -h, f, h, C.navy); E.rect(x + w - f, -h, f, h, C.navy);
  }
  function house(id) {
    var b = BASE[id], big = id === "HQ", h = b[5] - b[3], g = E.ctx, e = 1.1, P;
    /* the whole outline, m wider all round, moved by dx, dy */
    function all(dx, dy, m, col) { var o = big ? 1.2 : .8, r = big ? WING[0] : b[4]; P = new Path2D(); (big ? [[r - 2, WING[1] - b[5], b[4] + .8, 0]] : []).concat([[b[2] - o, -h, r + o, 0]]).forEach(function (q) { P.roundRect(q[0] - m + dx, q[1] - m + dy, q[2] - q[0] + 2 * m, q[3] - q[1] + 2 * m, m + .4); }); g.fillStyle = col; g.fill(P); }
    all(0, 0, e, KEY);
    if (!big) { block(b[2], b[4], h, 3.4, 2.2, .8, .8); dock(-13.2, 12, 13, [1, 6.2]); dock(1.2, 12, 13); }
    else {
      /* the light edge is open under the lit door: there the road to 神奈川 begins */
      g.clearRect(-7.5, 0, 15, 3);
      /* the office with its glass front */
      block(WING[0] - 2, b[4], b[5] - WING[1], 3.2, 2.2, 0, .8); E.rect(29.6, -11.4, 8, 11.4, C.navy, .4); [30.6, 34.1].forEach(function (x) { E.rect(x, -10.4, 2.5, 10.4, C.glass); E.rect(x, -10.4, 2.5, 3.4, "#9cc3e2"); });
      /* the hall: the name on its panel, and under it, as wide as the panel, the three doors */
      block(b[2], WING[0], h, 4, 2.4, 1.2, 1.2);
      E.rect(-25.2, -32, 50.4, 14.4, C.navy, 1); E.text("三豊運輸", 0, -24.8, 11.4, C.white, 40);
      dock(-25.2, 15, 15.2); dock(-7.5, 15, 15.2, [1, 7]); dock(10.2, 15, 15.2);
    }
    g.save(); g.globalCompositeOperation = "destination-over"; all(1.7, 2.8, e, rgba(SOIL, .3)); g.restore();
  }
  function houseArt(id) { var b = BASE[id]; return E.art("s4_h" + id, [b[2] - 4, b[3] - 5, b[4] - b[2] + 14, b[5] - b[3] + 12], size() * 1.3, function () { E.at(0, b[5], 1, 0, function () { house(id); }); }); }

  /* the film's truck from above, its nose to the right: navy cab with windscreen, roof spoiler and mirrors, a gap, the white box with its roof ribs and the vermilion band at the tail (on the map vermilion along the side would read as route) */
  function truckBody() {
    E.rect(-13.6, -6.9, 6, 13.8, C.tyre, 1);                                                                                           // rear tyres
    E.rect(4, -4.2, 6, 8.4, C.navyS);                                                                                                  // the frame in the gap
    E.rect(-17, -6.3, 23.6, 12.6, C.navy, 1.2); E.rect(-16.1, -5.4, 21.8, 10.8, C.white, .7);                                          // the box, one navy edge all round
    E.rect(-16.1, -5.4, 3, 10.8, C.ver, .7); E.rect(-14, -5.4, .9, 10.8, C.ver);
    for (var i = 0; i < 4; i++) E.rect(-9.6 + i * 3.9, -4.1, 1.1, 8.2, "#d9d3c9");
    E.fill("M8 -5.9H13.2Q17 -5.5 17 -2.6V2.6Q17 5.5 13.2 5.9H8Q7.3 5.9 7.3 5.2V-5.2Q7.3 -5.9 8 -5.9Z", C.navy);                        // the cab
    E.fill("M8.6 -4.3H11.6V4.3H8.6Z", C.steelL); E.fill("M12.5 -4.7Q15.5 -4.2 15.5 -2.2V2.2Q15.5 4.2 12.5 4.7Z", "#bfe0f3");           // spoiler, windscreen
    E.rect(12.2, -8, 1.6, 2.3, C.navy, .5); E.rect(12.2, 5.7, 1.6, 2.3, C.navy, .5);                                                   // mirrors
  }
  function truckArt() { return E.art("s4_truck", [-18, -9, 36.5, 18], size() * 1.7, truckBody); }
  /* a = where it is, lean = how far the body leans out of a bend, brake = its brake lamps, 0 to 1, from = what lies behind this point of its length is not drawn (it is still behind the head office) */
  function truck(a, lean, brake, from) {
    var g = E.ctx, c = Math.cos(a[2]), n = Math.sin(a[2]), s = truckArt(), x = Math.max(from, -17), u; E.at(a[0] + 2.2 - n * lean, a[1] + 3.6 + c * lean, TS, a[2], function () { E.rect(x, -6.4, 17 - x, 12.8, rgba(C.ink, .3), Math.min(2.4, (17 - x) / 2)); });
    if (x < 8) E.at(a[0], a[1], TS, a[2], function () { [-1, 1].forEach(function (s) { E.at(11.7 - 1.6, s * 5.7, 1, a[4], function () { E.rect(-2.3, -1.3, 4.6, 2.6, C.tyre, .7); }); }); });
    if (x <= -17) E.put(s, a[0] - n * lean, a[1] + c * lean, TS, a[2] || 1e-6); else E.at(a[0] - n * lean, a[1] + c * lean, TS, a[2], function () { u = (x - s.x) / s.w; g.drawImage(s.c, s.c.width * u, 0, s.c.width * (1 - u), s.c.height, x, s.y, s.w * (1 - u), s.h); });
    if (brake > .03) E.at(a[0] - n * lean, a[1] + c * lean, TS, a[2], function () { g.fillStyle = rgba("#ffd3a6", brake); g.fillRect(-15.9, -5.1, 1.7, 2.7); g.fillRect(-15.9, 2.4, 1.7, 2.7); });
  }
  /* what the driving does to the body: [lean, brake], from the speed along the road just before and after */
  function feel(R, T, a) {
    var d = .2, n0 = nose(R, T - d), n2 = nose(R, T + d), v = (n2 - n0) / 2 / d, acc = (n2 - 2 * a[3] + n0) / d / d, f = a[3] - TR.half + TR.front, k = (pick(R.dir, f + 16) + pick(R.dir, f + 8) - pick(R.dir, f - 8) - pick(R.dir, f - 16)) / 48; return [.8 * Math.tanh(-k * v * v * .013), E.sine(-acc, 8, 70) * clamp((a[3] - 50) / 12, 0, 1)];
  }

  /* ================= the words ================= */
  function nameArt(n) { var q = letter(n), w = n.length * q + 4; return E.art("s4_n" + n + (V.tall ? "t" : ""), [-w / 2, -q * .72, w, q * 1.44], size(), function () { E.text(n, 0, 0, q, C.navy); }); }
  function cardArt(id) { var c = cards(), w = c[id], h = c.h; return E.art("s4_c" + id + c.let, [-w / 2 - 1, -h / 2 - 1, w + 4, h + 5], size(), function () { E.rect(-w / 2 + 1.1, -h / 2 + 1.9, w, h, rgba(C.ink, .26), 2.6); E.rect(-w / 2, -h / 2, w, h, C.white, 2.6); E.rect(-w / 2 + 1.1, -h / 2 + 1.1, w - 2.2, h - 2.2, C.navy, 1.7); E.text(WORD[id], 0, 0, id === "SHIKI" && c.shiki || id === "HQ" && c.hq || c.let, C.white); }); }
  /* where the middle of a card stands, in the picture: beside its base by a set distance */
  function cardAt(id, p) {
    var c = cards(), b = BASE[id], x = p.x + b[0] * p.s, y = p.y + b[1] * p.s, k = p.s0, w = c[id], h = c.h; if (id === "HQ") return [x + WING[0] * p.s + (6.4 + w / 2) * k, y - 18 * p.s];
    if (id === "SHIKI") return [x - (V.tall || side() ? -1.6 : 1) * k, y + b[3] * p.s - (4.4 + h / 2) * k]; return [x + b[2] * p.s - (4.4 + w / 2) * k, y]; }

  /* ================= tiles ================= */
  /* the map is baked in pieces that lie 4 units over each other; which ones a screen ever sees is worked out from the camera */
  var TILE = 260, cells = null, cellsFor = "", probe = null;
  function tiles() {
    var id = V.W.toFixed(0) + V.tall; if (cells && cellsFor === id) return cells; cellsFor = id; cells = []; var seen = {}, T, x, y;
    for (T = 26.1; T <= M.SLIDE1; T += .05) { if (T > 31.4 && T < M.SLIDE0) T = M.SLIDE0; var p = place(T), h = shift(T), a = Math.floor(-(p.x + h[0]) / p.s / TILE), b = Math.floor((V.W - p.x - h[0]) / p.s / TILE), c = Math.floor(-(p.y + h[1]) / p.s / TILE), d = Math.floor((1080 - p.y - h[1]) / p.s / TILE);
      for (y = c; y <= d; y++) for (x = a; x <= b; x++) { var k = x + "_" + y; if (!seen[k]) { seen[k] = 1; if (hasLand(x * TILE, y * TILE)) cells.push([x, y]); } } }
    return cells;
  }
  /* pieces of nothing but open sea are not made */
  function hasLand(x, y) { var L = land(), g = probe || (probe = document.createElement("canvas").getContext("2d")), i, j; for (i = 0; i <= 14; i++) for (j = 0; j <= 14; j++) if (g.isPointInPath(L.all, x + i * 18.8, y + j * 18.8) || g.isPointInPath(L.shelf[3], x + i * 18.8, y + j * 18.8)) return true; return false; }
  function tile(c) { var x = c[0] * TILE, y = c[1] * TILE; return E.art("s4_" + c[0] + "_" + c[1], [x, y, TILE + 4, TILE + 4], size() * ((V.bk || V.k) > 1 ? 1.16 : 1), function () { printed([x, y, x + TILE + 4, y + TILE + 4]); }); }

  /* ================= life on the water and over the land ================= */
  /* water marks in scene 05's proportions, so that the two seas are one: [map x, map y, how many, whole turns in 40 s, phase]. None near a coast; right of SEAEND the sea belongs to scene 05 */
  var MARKS = [[24, 548, 3, 3, .1], [-66, 628, 2, 2, .5], [-150, 560, 3, 4, .8], [-226, 668, 2, 3, .3], [-310, 584, 3, 2, .65], [-318, 742, 2, 4, .2], [-128, 736, 2, 3, .9], [268, 506, 2, 2, .4],
    [708, 552, 2, 3, .15], [732, 644, 2, 2, .7], [688, 724, 3, 4, .35], [706, 866, 2, 3, .55], [614, 893, 2, 3, .25], [650, 938, 3, 2, .85], [560, 962, 2, 4, .05], [736, 480, 2, 3, .45], [724, 412, 3, 2, .95]], IN = [[0, 0, 146], [74, 17, 92], [-38, 34, 112]];
  /* broad slow light on the open water, all of it over the deep blue, clear of the shallows and of SEAEND wherever it drifts: [map x, map y, length, turns, phase] */
  var LIGHT = [[-86, 592, 330, 1, .1], [-250, 626, 520, 1, .6], [-222, 516, 340, 2, .3], [702, 640, 250, 1, .75], [648, 906, 370, 1, .35], [560, 1010, 400, 2, .2], [742, 498, 165, 2, .55]];
  function marks(T, p) {
    var q = p.s / 2.4, g = E.ctx; E.place(q, p.x, p.y, function (_, l) {
      LIGHT.forEach(function (m) { var w = m[2] * (1 + .1 * Math.sin(TAU * (m[3] * T / 40 + m[4] * 3))), x = m[0] * 2.4 + 34 * Math.sin(TAU * (m[3] * T / 40 + m[4])), y = m[1] * 2.4, h = w * .034; if (!E.seen(x, w) || y < l.t - 20 || y > l.b + 20) return; g.fillStyle = rgba(SHOAL, .1); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + w * .26, y - h, x + w * .6, y - h * 1.2, x + w, y); g.bezierCurveTo(x + w * .7, y + h, x + w * .34, y + h * .9, x, y); g.fill(); });
      MARKS.forEach(function (m) { var i, x, y, d = 13 * Math.sin(TAU * (m[3] * T / 40 + m[4])), c = mix("#4a9cc6", C.mark, sm(m[0], 560, 770)); for (i = 0; i < m[2]; i++) { x = m[0] * 2.4 + IN[i][0] + d; y = m[1] * 2.4 + IN[i][1]; if (E.seen(x, IN[i][2]) && y > l.t - 6 && y < l.b + 6) K.mark(x, y, IN[i][2], c); } }); });
  }
  /* wide pictures only: another in the Sea of Japan, on its way to 新潟: off the west coast, or, where the picture ends there, crossing the bay on the near side of the peninsula; one that comes down the coast the other way, farther out;
     and on the widest pictures one far out at sea, so low that it has sunk out of the picture before scene 05 is drawn whole */
  var OTHERS = [["ship2", 36, 566, -.5, .86, 0, 2500, 9999], ["ship2", 212, 578, -.42, .8, 1.9, 0, 2500], ["ship3", 768, 588, 1.84, 1, 0, 0, 9999], ["ship4", 1010, 838, -1.32, 1.08, 0, 3000, 9999]];
  var SHIP = [706, 806, -1.24];                                                  // where it is at 27 s, and where it is going: up the coast
  function shipX(p) { return V.tall ? SHIP[0] : Math.min(SHIP[0], (V.W - p.x) / p.s0 - 26); }
  /* a coastal container ship from straight above, its bow up before it is turned; two thin blades of bow wave and a long wake that runs out to nothing */
  var HULL = "M-3.4 12L-3.4 -7.4C-3.4 -11 -1.9 -13.4 0 -13.4C1.9 -13.4 3.4 -11 3.4 -7.4L3.4 12Q3.4 13 2.4 13L-2.4 13Q-3.4 13 -3.4 12Z";
  function ship(x, y, head, z) {
    var A = K.MAT, rows = [[A.pale, C.white], [C.white, A.slate], [A.slate, A.pale], [A.pale, A.glass]], rot = head + Math.PI / 2, f = "#a9dbe8"; z = z || 1.15; function c(q) { return typeof q === "string" ? q : q[0]; }
    E.at(x, y, z, rot, function () { E.fill("M-3 11C-2.8 22 -2.2 36 0 54C2.2 36 2.8 22 3 11Z", rgba(f, .34)); E.fill("M-3.4 -9.4C-6 -3 -8.8 7 -11 21C-8 12.4 -5 4 -3.4 -1Z", rgba(f, .8)); E.fill("M3.4 -9.4C6 -3 8.8 7 11 21C8 12.4 5 4 3.4 -1Z", rgba(f, .8)); });
    E.at(x + 1.8, y + 2.6, z, rot, function () { E.fill(HULL, rgba(C.ink, .3)); });
    E.at(x, y, z, rot, function () { E.fill(HULL, C.navy); E.fill("M-2.3 11.6L-2.3 -7.2C-2.3 -9.8 -1.3 -11.9 0 -11.9C1.3 -11.9 2.3 -9.8 2.3 -7.2L2.3 11.6Z", "#9fb1d2"); rows.forEach(function (r, i) { E.rect(-2.3, -7.2 + i * 3.3, 2.2, 2.7, c(r[0])); E.rect(.1, -7.2 + i * 3.3, 2.2, 2.7, c(r[1])); }); E.rect(-3.4, 6.6, 6.8, 3.4, C.white, .4); E.rect(-2.6, 6.6, 5.2, 1.3, C.navy); });
  }

  /* ================= the scene ================= */
  S.s4 = function (t, T) {
    var p = place(T), g = E.ctx, R = runs(), done = R.map(function (r) { return laid(r, T); }), all = done.every(function (d, i) { return d >= R[i].len; }), n, a, d, k = p.s0, id;
    E.place(p.s, p.x, p.y, function (_, l) { g.fillStyle = seaFill(g); g.fillRect(l.l - 1, l.t - 1, l.r - l.l + 2, l.b - l.t + 2); tiles().forEach(function (c) { var x = c[0] * TILE, y = c[1] * TILE; if (x > l.r || x + TILE + 4 < l.l || y > l.b || y + TILE + 4 < l.t) return; E.put(tile(c), 0, 0); }); });
    marks(T, p);
    E.place(p.s, p.x, p.y, function () {
      d = 3.2 * (T - 27); a = [shipX(p) + Math.cos(SHIP[2]) * d, SHIP[1] + Math.sin(SHIP[2]) * d]; if (a[0] > 668 && E.seen(a[0] - 40, 80)) { ship(a[0], a[1], SHIP[2]); E.tag("ship", a[0] - 14, a[1] - 18, 28, 36, T < 28 ? "wait" : "move"); }
      if (!V.tall) OTHERS.forEach(function (o) { if (V.W < o[6] || V.W >= o[7]) return; d = (o[5] || 2.6) * (T - 27); a = [o[1] + Math.cos(o[3]) * d, o[2] + Math.sin(o[3]) * d]; if (!E.seen(a[0] - 60, 120)) return; ship(a[0], a[1], o[3], o[4]); E.tag(o[0], a[0] - 16, a[1] - 14, 32, 28, T < 28 ? "wait" : "move"); });
      E.put(houseArt("SHIKI"), BASE.SHIKI[0], BASE.SHIKI[1]); E.put(houseArt("IRUMA"), BASE.IRUMA[0], BASE.IRUMA[1]);
      if (all) E.put(net(), 0, 0); else if (T > ROUTE[0].lay[0]) lay(done);
      if (T > ROUTE[0].lay[0]) flow(T, done);
      R.forEach(function (r) { r.at.forEach(function (e, i) { mark(e.x, e.y, e.T, T, i === r.at.length - 1); }); });
      R.forEach(function (r) {
        a = truckAt(r, T); var out = shown(a) > LEAST, q;
        E.tag("s4truck" + r.id, a[0] - 6, a[1] - 6, 12, 12, out ? "move" : "wait", a[3] > 52 ? "map" : ""); if (!out) return;
        /* it is longer than half the building: what is still behind the hub is not drawn, and the building, laid over it, hides that edge */
        q = feel(r, T, a); truck(a, q[0], q[1], a[3] < 90 ? ((HUB[0] + (r.id === "CHIBA" ? BASE.HQ[4] - 3 : 0) - a[0]) * Math.cos(a[2]) + (HUB[1] - a[1]) * Math.sin(a[2])) / TS : -99);
      });
      E.put(houseArt("HQ"), HUB[0], HUB[1]);
    });
    /* the words, at one size whatever the camera does */
    for (id in WORD) { a = cardAt(id, p); var b = BASE[id], c = cards(), x = p.x + b[0] * p.s, y = p.y + b[1] * p.s; if (id === "HQ") E.rect(x + (WING[0] - .6) * p.s, a[1] - 1.3 * k, a[0] - x - (WING[0] - .6) * p.s, 2.6 * k, C.navy); else if (id === "SHIKI") E.rect(x - 1.3 * k, a[1], 2.6 * k, y + b[3] * p.s - a[1] + 3, C.navy); else E.rect(a[0], y - 1.3 * k, x + b[2] * p.s - a[0] + 3, 2.6 * k, C.navy);
      E.put(cardArt(id), a[0], a[1], k); E.tag("s4card" + id, a[0] - c[id] / 2 * k, a[1] - c.h / 2 * k, c[id] * k, c.h * k, "keep"); }
    for (n in NAME) { d = NAME[n]; b = nameAt(n); d = [p.x + d[0] * p.s, p.y + d[1] * p.s, letter(n) * k]; a = [d[0] + b[0] * k, d[1] + b[1] * k]; E.put(nameArt(n), a[0], a[1], k); E.tag("s4name" + n, a[0] - n.length * d[2] / 2, a[1] - d[2] / 2, n.length * d[2], d[2], "keep"); }
    /* the widest screens see past map x SEAEND, where scene 05's own water begins (seams.js draws it beside the map from K.M.SLIDE0 on): it is there from the first glimpse, and it moves */
    if (T < M.SLIDE0 && place().x + SEAEND * p.s0 < V.W && S.s5) S.s5(T - 37.2, T);
  };
  /* baking: one job a piece, in the order in which a screen meets them */
  [function () { land(); runs(); }, function () { houseArt("HQ"); }, function () { houseArt("SHIKI"); houseArt("IRUMA"); }, truckArt, net, function () { for (var i in WORD) cardArt(i); }, function () { for (var n in NAME) nameArt(n); }].forEach(function (f) { W8.push({ scene: "s4", fn: function () { f(); } }); });
  for (var n = 0; n < 48; n++) (function (i) { W8.push({ scene: "s4", fn: function () { var c = tiles()[i]; if (c) tile(c); } }); })(n);
  S.s4.map = { seaEnd: SEAEND, place: place, land: land, marks: MARKS, cam: shift, runs: runs, truckAt: truckAt, feel: feel, laid: laid, nose: nose, names: NAME, cards: cards, base: BASE, tiles: tiles, reset: function () { RUN = null; cells = null; } };
})(window);
