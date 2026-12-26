/* Scene 04, 配送ネットワーク: the network map, straight from above. Dark and quiet: a deep navy sea, Japan in slate blue with its real ranges in fine relief, the service area in clear white-blue;
   the vermilion of the four routes is the only warm colour.
   Printed and still (baked in tiles): sea shelves, land, relief, rivers, borders. Moving: the camera (once: near the head office at first sight, then back to the whole
   network), the four routes that are laid down, the dashes that run along them, FOUR trucks, the place marks, the sea's marks, one ship, the shadow of a cloud.
   All coordinates are map units (JRMAP's own). seams.js lowers the sheet into place (26.1 to 27.9) and slides it away over the sea (from K.M.SLIDE0). The sea is navy in the west and becomes exactly C.sea
   before map x SEAEND, where scene 05's water begins: so the daylight comes back with the slide. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, S = root.F2S = root.F2S || {}, W8 = root.F2W = root.F2W || [], sm = E.smooth, mix = E.mix, rgba = E.rgba, clamp = E.clamp, RAD = Math.PI / 180, TAU = 6.283185307;

  /* ================= the drawing's data ================= */
  /* ARC: every coast and border of JRMAP once, cleaned of its jags (under 2 units; no shape is moved): first letter C / c = coast of the served / other land,
     S = border between two served prefectures, E = edge of the service area, g = border between two others. POLY: [served, its arcs; ~i = arc i backwards].
     The last two arcs carry Honshu on past JRMAP's west edge, out of the picture. SHELF: the sea floor in four depths from the beach down, made by shelf.cjs.
     RELIEF: the high ground. The real ranges (Hida, Kiso, Akaishi, Mikuni, Nikko, Ou, Kii ...) were set by their coordinates, worn down by simulated rain until they had real valleys (terrain.cjs), lit from the upper left
     and cut into flat tones: lit1 / lit2 = slopes to the light, sh1 / sh2 = slopes away from it: all this for the service area. The other land has only few large ridges, farL and farS = their lit and their shaded side. A letter pair is one step, (code - 79) / 3 units. It lies flat under names, roads and signs. */
  var ARC = /*ARC*/,
    POLY = /*POLY*/,
    SHELF = [/*shelf0*/, /*shelf1*/, /*shelf2*/, /*shelf3*/],
    RELIEF = {
      lit1: /*lit1*/,
      lit2: /*lit2*/,
      sh1: /*sh1*/,
      sh2: /*sh2*/,
      farL: /*far_lit*/,
      farS: /*far_sh*/
    };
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
  /* the four routes, along the true lie of the land; each knot [x, y, bearing in degrees, handle before, handle after]. No two share a road, each ends at a named ring, and no bend is tighter than a truck is long
     (radius 30 and more): the trucks drive round it at a pace, all four wheels on the line.
     1 Kan-etsu: west out of the yard, north-west through 埼玉 and 群馬 and over the pass to 新潟市方面. 2 north, round 栃木 in one broad bow, down to 茨城. 3 round the head of the bay to 千葉. 4 past 東京 on the west side of the bay, then west to 神奈川.
     due = when the last place answers; the truck leaves so long before that as its road takes. One after another through the whole hold, and the longest run is still rolling to its ring when the map begins to slide away (35) */
  var ROUTE = [
    { id: "NIIGATA", k: [[505.4, 779.1, -166, 0, 22], [456, 741, -122, 22, 24], [422, 676, -101, 26, 34], [427, 569, -87, 38, 0]], at: [["埼玉", 456, 741], ["群馬", 422, 676], ["新潟市方面", 427, 569]], lay: [27.7, 30.6], due: 35.15, top: 47 },
    { id: "IBARAKI", k: [[505.4, 779.1, -50, 0, 18], [531, 735, -83, 18, 15], [533, 690, -90, 15, 11.5], [546.6, 663.8, -35, 9.9, 16.2], [589.5, 669.4, 50, 16.2, 8], [606, 689, 50, 8, 0]], at: [["栃木", 546.6, 663.8], ["茨城", 606, 689]], lay: [27.55, 30.3], due: 33.7, top: 50 },
    { id: "CHIBA", k: [[505.4, 779.1, 14, 0, 18], [553, 789, 8, 17, 11.1], [579.2, 806.6, 60, 11.1, 7], [589.2, 823.9, 60, 7, 0]], at: [["千葉", 589.2, 823.9]], lay: [28.3, 30.1], due: 34.35, top: 46 },
    { id: "KANAGAWA", k: [[505.4, 779.1, 97, 0, 12], [501, 816, 97, 12, 17], [467, 842.7, 187.5, 17, 13], [426, 837, 187.5, 13, 0]], at: [["神奈川", 426, 837]], lay: [28, 29.9], due: 33.3, top: 46 }
  ];
  /* a word belongs to a place and keeps its size on the picture while the camera draws back: [its place x, y, the side it stands on, its distance, a small shift along]. 東京 has no mark: the head office is there.
     The trucks need 9 units each side of a line: no word stands nearer than that to one they pass */
  var NAME = { "新潟市方面": [427, 569, "l", 14, 0], "群馬": [422, 676, "r", 14, -2], "埼玉": [456, 741, "l", 17.5, -3], "栃木": [546.6, 663.8, "a", 14.5, -9], "茨城": [606, 689, "b", 14.5, -8], "千葉": [589.2, 823.9, "l", 12.5, 3], "東京": [455.5, 791, "c", 0, 0], "神奈川": [426, 837, "r", 10, -15.5] };
  function letter(n) { var q = V.tall ? 15.4 : 17; return n === "神奈川" || n === "千葉" ? 14.6 : n === "東京" ? Math.min(q, 15.4) : q; }
  function nameAt(n) { var d = NAME[n], q = letter(n), w = n.length * q / 2, k = d[2]; return k === "l" ? [-d[3] - w, d[4]] : k === "r" ? [d[3] + w, d[4]] : k === "a" ? [d[4], -d[3] - q / 2] : k === "b" ? [d[4], d[3] + q / 2] : [0, 0]; }
  /* the three bases: the middle, the width and height of the plot. Their cards stand beside them; on upright pictures the cards are larger, because there they are the smallest words */
  var BASE = { HQ: [505.4, 779.1, 64, 40], SHIKI: [486, 735.5, 30, 24], IRUMA: [436.5, 766, 30, 24] }, ROOF = [52, 27], WORD = { HQ: "板橋本社・倉庫", SHIKI: "志木営業所", IRUMA: "入間営業所" };
  var CARD = { wide: { let: 9.8, h: 14.4, HQ: 76, SHIKI: 55.5, IRUMA: 55.5 }, tall: { let: 11.4, h: 15.8, HQ: 87.5, SHIKI: 63, IRUMA: 63 }, low: { let: 12.6, h: 17, HQ: 95, SHIKI: 68.5, IRUMA: 68.5 }, side: { let: 13.4, h: 18, HQ: 101, SHIKI: 73, IRUMA: 73 } };
  /* low = a phone whose picture is low for its width (the browser's bars are in view, or it is a small one): there every unit is fewer pixels. side = a phone turned on its side: a wide picture under 453 css px
     high (V.k counts the screen's own pixels, so the height is read from the page, and again only when the scale changes) */
  function low() { return V.tall && V.W > 690 && V.W < 960; }
  var SIDE = { k: "" };
  function side() { var k = V.k + "|" + root.devicePixelRatio; if (SIDE.k !== k) SIDE = { k: k, on: !V.tall && root.Film2.canvas.clientHeight < 453 }; return SIDE.on; }
  function cards() { return low() ? CARD.low : V.tall ? CARD.tall : side() ? CARD.side : CARD.wide; }

  /* ================= the camera ================= */
  /* the scale and place of the sheet. z = 1 is the final frame, whose place seams.js and scene 05 count on; before it the camera is nearer, on the head office, and draws back in one move */
  function size() { return V.tall ? 1.8 : 2.4; }
  var Z0 = 26.7, Z1 = 31.4;
  /* one breath out: it begins while the sheet is still settling, is quickest when that is over, and has ended before the first truck arrives. So little that 新潟市方面 is in the picture from the first moment.
     On a phone the page's buttons stand just above that name: there the picture draws back about the name's own height, and the sheet does not come down from above, so that it never passes behind them. On wide pictures, where that name stands near the upper edge, it draws back about the name too and the sheet comes down only half as far: the name is whole from the first moment */
  function zoom(T) { var u = clamp((T - Z0) / (Z1 - Z0), 0, 1); return 1 + (!V.tall ? .14 : V.W >= 900 ? .12 : .06) * (1 - u * u * (3 - 2 * u)); }
  function hub() { return [!V.tall ? V.W / 2 + 380 : V.W >= 900 ? Math.min(V.W / 2 + 260, V.W - 268) : V.W / 2 + 35, low() ? 765 : V.tall ? 745 : 600]; }
  function place(T) { var h = hub(), s0 = size(), s = s0 * (T === undefined ? 1 : zoom(T)); return { s: s, s0: s0, x: h[0] - HUB[0] * s, y: h[1] - HUB[1] * s + (T === undefined ? 0 : (!V.tall ? .5 : V.W < 900 ? 1 : 0) * drop(T) + (V.tall && V.W >= 900 ? .6 : 1) * (HUB[1] - NAME["新潟市方面"][1]) * (s - s0)) }; }
  function drop(T) { return 120 * (1 - sm(T, 26.1, 27.9)); }
  /* how far the sheet is shifted at T by the seams: only used to know which pieces of the map a screen will ever see */
  function shift(T) { return [M.sea5(T) - M.sea5(M.SLIDE0), 1500 * M.land(T) - drop(T)]; }

  /* ================= the runs ================= */
  /* TR: the truck, 37 long (drawn 34 long, TS times as large), about the middle of its length; its front axle keeps to the road, the rear axle follows between the road and the line a towed point would take, so the box cuts the bend a little */
  var TS = 1.1, TR = { half: 17 * TS, front: 11.7 * TS, rear: -9.6 * TS, stop: 15.5 }, STEP = .5, TURN = 72 * RAD, PULL = 42, STOP = 58, RUN = null;
  function runs() {
    if (RUN) return RUN; RUN = ROUTE.map(function (o) {
      var kn = o.k, raw = [], i, j, t; for (i = 0; i + 1 < kn.length; i++) { var a = kn[i], b = kn[i + 1], ax = a[0] + Math.cos(a[2] * RAD) * a[4], ay = a[1] + Math.sin(a[2] * RAD) * a[4], bx = b[0] - Math.cos(b[2] * RAD) * b[3], by = b[1] - Math.sin(b[2] * RAD) * b[3]; for (j = i ? 1 : 0; j <= 80; j++) { t = j / 80; var m = 1 - t, p = m * m * m, q = 3 * m * m * t, r = 3 * m * t * t, s = t * t * t; raw.push([p * a[0] + q * ax + r * bx + s * b[0], p * a[1] + q * ay + r * by + s * b[1]]); } }
      var P = [raw[0]], left = STEP, k = 1, at = raw[0]; while (k < raw.length) { var d = Math.hypot(raw[k][0] - at[0], raw[k][1] - at[1]); if (d < left) { left -= d; at = raw[k++]; } else { t = left / d; at = [at[0] + (raw[k][0] - at[0]) * t, at[1] + (raw[k][1] - at[1]) * t]; P.push(at); left = STEP; } }
      var n = P.length, h0 = kn[0][2] * RAD, dir = [], len = (n - 1) * STEP, R = { id: o.id, o: o, p: P, len: len, h0: h0 };
      for (i = 0; i < n; i++) { a = P[Math.max(0, i - 2)]; b = P[Math.min(n - 1, i + 2)]; t = Math.atan2(b[1] - a[1], b[0] - a[0]); if (i) t = near(t, dir[i - 1]); dir.push(t); } R.dir = dir;
      /* the towed rear axle, by the place of the front one */
      var L = TR.front - TR.rear, z = [HUB[0] - Math.cos(h0) * L, HUB[1] - Math.sin(h0) * L], th = [h0]; for (i = 1; i < n; i++) { d = Math.hypot(P[i][0] - z[0], P[i][1] - z[1]); z = [P[i][0] + (z[0] - P[i][0]) * L / d, P[i][1] + (z[1] - P[i][1]) * L / d]; a = i * STEP - L; b = a >= 0 ? point(P, a) : [HUB[0] + Math.cos(h0) * a, HUB[1] + Math.sin(h0) * a]; th.push(near(Math.atan2(P[i][1] - b[1] - (z[1] - b[1]) * .34, P[i][0] - b[0] - (z[0] - b[0]) * .34), th[i - 1])); } R.th = th;
      /* its speed along the road: soft away, never faster round a bend than the box can turn (TURN radians a second), so it slows before one and pulls away when the box is nearly straight again; to the end one firm, even braking (STOP), no creeping */
      R.at = o.at.map(function (e) { var b = 0, bd = 1e9; P.forEach(function (q, i) { var d = Math.hypot(q[0] - e[1], q[1] - e[2]); if (d < bd) { bd = d; b = i; } }); return { n: e[0], x: e[1], y: e[2], s: b * STEP }; });
      var end = len - TR.stop, N = Math.floor(end / STEP), v = [], tt = [0], c, lag = Math.round((TR.half - TR.front) / STEP);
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
  /* [x, y, heading, distance of its nose, how far its front wheels are turned]. Until it leaves it stands under the head office, its nose at the hub */
  function truckAt(R, T) {
    var n = nose(R, T), f = n - TR.half + TR.front, h, p, st = 0;
    if (f <= 0) { h = R.h0; p = [HUB[0] + Math.cos(h) * f, HUB[1] + Math.sin(h) * f]; } else { h = pick(R.th, f); p = point(R.p, f); st = .5 * Math.tanh(((pick(R.dir, f - 6) + pick(R.dir, f - 2) + pick(R.dir, f + 2) + pick(R.dir, f + 6)) / 4 - h) * 2.6); }
    return [p[0] - Math.cos(h) * TR.front, p[1] - Math.sin(h) * TR.front, h, n, st];
  }
  /* the trucks come out from under the roof of the head office. How far the front stands out beyond it; under LEAST nothing of it is drawn */
  var LEAST = .3;
  function shown(a) { var c = Math.cos(a[2]), n = Math.sin(a[2]), m = 0; if (a[3] > 64) return 99; if (a[3] <= 0) return 0; [[16, -5], [17, 0], [16, 5]].forEach(function (q) { m = Math.max(m, Math.abs(a[0] + TS * (c * q[0] - n * q[1]) - HUB[0]) - ROOF[0] / 2, Math.abs(a[1] + TS * (n * q[0] + c * q[1]) - HUB[1]) - ROOF[1] / 2); }); return m; }

  /* ================= colours ================= */
  var N0 = "#174f8f", N1 = "#1068a6";                                          // the sea in the west, and near the Pacific coast; then C.sea
  var SHOAL = "#7bd0ee";
  var G = { west: "#4676b2", land: "#5c8bc7", farL: "rgba(180,216,250,.2)", farS: "rgba(20,56,116,.17)", line: "#8fb0e0", coast: "#a9c8f0", water: "#2f6fb0" };
  var Y = { land: "#e4edf8", lit1: "#f0f5fc", lit2: "#fcfdff", sh1: "#d3dff0", sh2: "#c2d2e9", line: "#9fb5d6", coast: "#ffffff", water: "#79b1df" };
  var DEEPRED = "#a5301f", PEACH = "#ffd9bf";
  function seaFill(g) { var a = g.createLinearGradient(250, 0, 806, 0); a.addColorStop(0, N0); a.addColorStop(.6, N1); a.addColorStop(.86, mix(N1, C.sea, .78)); a.addColorStop(1, C.sea); return a; }

  /* rivers, by their real courses, each running on into the shallows: Shinano, Agano, Abukuma, Tenryu, Fuji, Kiso, upper Tone. [points, width at the spring, at the sea] */
  var RIVER = [
    [[[441, 560], [433, 549], [423, 540], [421, 528], [411, 520], [411, 506], [417, 494], [412, 480], [419, 468], [418, 456], [426, 446], [430.6, 435.4], [429.6, 434]], 0.4, 4.2],
    [[[552, 516], [540, 512], [531, 505], [519, 501], [509, 490], [496, 487], [487, 476], [473, 474], [464, 463], [452, 456], [446, 446], [440, 436], [438, 430]], 0.8, 3.8],
    [[[572, 574], [576, 566], [573, 556], [584, 545], [584, 530], [595, 517], [595, 501], [604, 489], [603, 474], [614, 462], [625, 449], [640, 441], [656, 430], [666, 423.5]], 0.4, 3.6],
    [[[312, 744], [303, 754], [305, 768], [295, 778], [296, 793], [285, 803], [287, 818], [277, 830], [283, 845], [278, 858], [285, 871], [277, 886], [281, 900], [272, 915], [275, 932], [270, 948], [271.5, 958]], 0.4, 3.8],
    [[[349, 778], [356, 789], [353, 800], [364, 810], [362, 824], [371, 834], [367, 848], [376, 858], [373, 872], [380, 884], [377.5, 893]], 0.4, 3.6],
    [[[262, 752], [252, 764], [254, 779], [241, 788], [239, 803], [226, 809], [219, 822], [203, 824], [192, 834], [176, 834], [166, 846], [154, 850], [152, 864], [142, 874], [144, 890], [140, 899]], 0.4, 4.4],
    [[[388, 684], [401, 690], [414, 690], [424, 698], [437, 702], [451, 699.5], [466, 701], [481, 703], [494, 706.5], [508, 713], [519.5, 722.5], [532, 735], [544, 748]], 0.4, 2.8]
  ];
  /* the Tone: it IS the border of Chiba, Ibaraki and Saitama, so it is drawn on the border's own points; its upper course in Gunma is the last of RIVER and meets it at (544, 748) */
  var TONE = [[654.5, 786.3], [650, 784], [642, 779.5], [633, 770.5], [623, 762], [611, 755], [599, 756.5], [586, 761], [570, 762.5], [554, 757.5], [544, 748]];
  var LAKE = ["60 822 74 829 81 846 72 862 56 874 42 885 33 900 29 893 34 875 45 860 50 842 53 829", "306 737 313 735 317 740 314 746 307 746 303 742", "549 508 562 506 569 514 564 523 552 524 546 516"];
  var MOUTH = [[427.5, 439], [441, 435], [662, 426], [271, 954], [378, 883], [142, 896]];
  /* a river: a band along points, from a thread at its spring to its mouth */
  function river(p, w0, w1) {
    var L = [], R = [], n = p.length, i, s, q = [], N = 8, len = 0, at = [0], j;
    for (i = 0; i < n - 1; i++) for (s = 0; s < N; s++) { var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n - 1, i + 2)], t = s / N, u = t * t, v = u * t; q.push([.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * u + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * v), .5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * u + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * v)]); }
    q.push(p[n - 1]); for (j = 1; j < q.length; j++) at.push(len += Math.hypot(q[j][0] - q[j - 1][0], q[j][1] - q[j - 1][1]));
    q.forEach(function (o, j) { var a = q[Math.max(0, j - 1)], b = q[Math.min(q.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (at[j] < 20 ? w0 + (1.5 - w0) * at[j] / 20 : 1.5 + (w1 - 1.5) * (at[j] - 20) / Math.max(1, len - 20)) / 2, x = -(b[1] - a[1]) / l * w, y = (b[0] - a[0]) / l * w; L.push([o[0] + x, o[1] + y]); R.push([o[0] - x, o[1] - y]); });
    return L.concat(R.reverse());
  }

  /* ================= what is printed ================= */
  function st(P, col, wd) { var g = E.ctx; g.strokeStyle = col; g.lineWidth = wd; g.lineJoin = g.lineCap = "round"; g.stroke(P); }
  /* the piece of the map in the box b */
  function printed(b) {
    var L = land(), g = E.ctx;
    function some(k) { var P = new Path2D(); L.relief[k].forEach(function (r) { var q = r[0]; if (q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1]) P.addPath(r[1]); }); return P; }
    g.fillStyle = seaFill(g); g.fillRect(b[0] - 5, b[1] - 5, b[2] - b[0] + 10, b[3] - b[1] + 10);
    /* the sea floor: four steps up to the beach, each a clear flat tone. They narrow to nothing before SEAEND */
    [[3, .13], [2, .14], [1, .17], [0, .42]].forEach(function (q) { E.fill(L.shelf[q[0]], rgba(SHOAL, q[1])); });
    /* the land */
    var rel = { lit1: some("lit1"), lit2: some("lit2"), sh1: some("sh1"), sh2: some("sh2"), farL: some("farL"), farS: some("farS") };
    [[L.other, G], [L.served, Y]].forEach(function (q) { var c = q[1].land; if (q[1].west) { c = g.createLinearGradient(-60, 0, 440, 0); c.addColorStop(0, q[1].west); c.addColorStop(1, q[1].land); } E.fill(q[0], c); g.save(); g.clip(q[0]); (q[1].west ? ["farS", "farL"] : ["sh1", "sh2", "lit1", "lit2"]).forEach(function (k) { E.fill(rel[k], q[1][k]); }); g.restore(); });
    /* rivers and lakes */
    var rv = RIVER.map(function (r) { return river(r[0], r[1], r[2]); }), tone = new Path2D(); trace(tone, TONE, 5, 1);
    [[L.other, G], [L.served, Y]].forEach(function (q) { g.save(); g.clip(q[0]); rv.forEach(function (r) { E.poly(r, q[1].water); }); LAKE.forEach(function (s) { E.fill(soft(new Path2D(), pts(s)), q[1].water); }); g.restore(); });
    /* borders and coasts; just inside the coast of the other land a lighter rim, which lifts it off the water */
    g.save(); g.clip(L.other); st(L.coastc, "rgba(176,210,250,.26)", 7); g.restore();
    st(L.g, G.line, 1.1); st(L.S, Y.line, 1.3); st(tone, Y.water, 2.6);
    st(L.coastc, G.coast, 1.6); st(L.E, "#ffffff", 2.2); st(L.coastC, Y.coast, 2.2);
    fuji();
  }
  /* Mt Fuji from above: the cone and its cap of snow, with the crater */
  function fuji() {
    /* a round body with soft ribs: r = its size, d = how deep the ribs are */
    function cone(r, d) { var p = [], i, a, q; for (i = 0; i < 40; i++) { a = i / 40 * TAU; q = r * (1 + d * Math.sin(a * 5 + .6) + d * .55 * Math.sin(a * 8 + 2)); p.push([380 + Math.cos(a) * q, 840 + Math.sin(a) * q]); } return soft(new Path2D(), p); }
    var g = E.ctx, c = cone(6.6, .13), k = cone(14, .05), h = new Path2D("M350 861L380 840L401 819L430 850L390 890Z"); E.fill(k, "#86a9dc"); g.save(); g.clip(h); E.fill(k, "#4c74b6"); g.restore(); E.fill(c, "#f7fafe"); g.save(); g.clip(h); E.fill(c, "#b9cdea"); g.restore(); E.circ(380.2, 840.2, 1.5, "#86a3d2");
  }

  /* ================= the routes ================= */
  /* one route is three flat lines on each other: its shadow, a white edge, the vermilion. [dx, dy, width, colour] */
  var COAT = [[1.4, 2.4, 9, rgba(C.ink, .2)], [0, 0, 9, "#ffffff"], [0, 0, 6.2, C.ver]];
  /* the routes as far as they are laid: at full width from the first moment, with a round end that runs on */
  function lay(done) {
    var g = E.ctx, R = runs(); g.lineJoin = g.lineCap = "round";
    COAT.forEach(function (c) { g.save(); g.translate(c[0], c[1]); g.strokeStyle = c[3]; g.lineWidth = c[2]; R.forEach(function (r, i) { var s = done ? done[i] : r.len; if (s <= 0) return; g.setLineDash(s < r.len ? [s, 9999] : []); g.stroke(r.path); }); g.restore(); });
  }
  function net() { return E.art("s4_net", [408, 556, 212, 306], size() * 1.12, function () { lay(null); }); }
  function laid(r, T) { return r.len * (function (u) { return u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u) * .55 + (1 - Math.pow(1 - u, 2.4)) * .45 * Math.min(1, u * 6); })((T - r.o.lay[0]) / (r.o.lay[1] - r.o.lay[0])); }
  /* the dashes that run along them, always toward the places: all of one width, length and distance. They end under the last place's mark; on a line that is still being laid they keep off its round end */
  var GAP = 17, DASH = 9, FLOW = 15, LIGHTER = mix(C.ver, "#ffffff", .42);
  function flow(T, done) {
    var g = E.ctx; g.strokeStyle = LIGHTER; g.lineWidth = V.tall ? 1.9 : 1.6; g.lineCap = "butt";
    runs().forEach(function (r, i) { var s = E.mod((T - 20) * FLOW, GAP) - GAP, end = done[i] - (done[i] < r.len ? 3 : 0), a = 0, d = [0]; for (; s < end; s += GAP) { var p = Math.max(0, s), q = Math.min(end, s + DASH); if (q <= p) continue; d.push(p - a, q - p); a = q; } if (d.length < 2) return; d.push(9999); g.setLineDash(d); g.stroke(r.path); }); g.setLineDash([]);
  }

  /* ================= the marks ================= */
  /* a place: a navy ring; when its truck is there the centre fills with vermilion, and one ring, as fine as a drawn line, grows out from under it and is gone */
  function mark(x, y, a, T) {
    var u = E.sine(T, a - .1, a + .55), r = clamp((T - a) / 2.1, 0, 1), e = 1 - Math.pow(1 - r, 3), R = 5.6 + 1.2 * u, g = E.ctx, q = R - .9 + 3.6 * e, w = 1.8 * sm(T, a, a + .2) * (1 - r * r);
    if (r > 0 && r < 1) { E.circ(x, y, q, rgba(C.ver, .2 * (1 - r) * sm(T, a, a + .2))); g.strokeStyle = C.ver; g.lineWidth = w; g.beginPath(); g.arc(x, y, q, 0, 7); g.stroke(); }
    E.circ(x + 1, y + 1.7, R, rgba(C.ink, .24)); E.circ(x, y, R, C.navy); E.circ(x, y, R - 2.1, C.white); if (u > 0) E.circ(x, y, 3.5 * u, C.ver);
  }
  /* a base from straight above: the plot with its paved yard and the bays marked on it; and the roof, a layer of its own, because the trucks drive out from under it. The branches are the same, smaller */
  function yard(id) {
    var b = BASE[id], big = id === "HQ", w = b[2], h = b[3], x = -w / 2, y = big ? -20 : -h / 2, f = big ? 1 : .56, i;
    E.rect(x + 1.6, y + 2.6, w, h + (big ? 7 : 0), rgba(C.ink, .24), 2.6); E.rect(x, y, w, h + (big ? 7 : 0), "#ffffff", 2.6); E.rect(x + 1.5, y + 1.5, w - 3, h - 3 + (big ? 7 : 0), "#8ea6cf", 1.4);
    if (big) { for (i = 0; i < 5; i++) E.rect(-8.7 + i * 8.4, 15.5, 1.3, 9, "#f3f7fd"); [[-27.9, 6], [-28, 12.2], [-27.8, 18.6]].forEach(tree); } else for (i = 0; i < 4; i++) E.rect(-3.4 + i * 4.6, 5.6, 1.1, 4.2, "#f3f7fd");
    function tree(q) { E.circ(q[0] + .9, q[1] + 1.4, 2.7, "#5d78a8"); E.circ(q[0], q[1], 2.7, "#3c8f86"); E.circ(q[0] - .7, q[1] - .8, 1.4, "#63b3a0"); }
  }
  function roof(id) {
    var big = id === "HQ", q = big ? [-ROOF[0] / 2, -ROOF[1] / 2, ROOF[0], ROOF[1]] : [-12.4, -9.6, 24.8, 14], e = big ? 1.1 : .9, r = q[1] + q[3] * (big ? .36 : .42), n = big ? 10 : 5, u = (q[2] - 2 * e) / n, i, x;
    /* the office: a lower flat roof at the end of the hall, with its plant */
    x = q[0]; i = q[1] + q[3]; if (big) { E.rect(x + 1.6, i + 2.2, 14, 9, "#4c6595"); E.rect(x, i - 1, 14, 10.6, C.navy); E.rect(x + 1.1, i, 11.8, 8.5, "#dce6f4"); E.rect(x + 2.4, i + 1.3, 9.2, 5.9, "#f3f7fd"); E.rect(x + 7.6, i + 3.8, 2.8, 2.3, C.steelL); } else { E.rect(x + 1, i + 1.2, 7.4, 4.8, "#4c6595"); E.rect(x, i - 1, 7.4, 6, C.navy); E.rect(x + .9, i, 5.6, 4, "#eaf0f9"); }
    E.rect(q[0] + 2.2, q[1] + 3, q[2], q[3], "#4c6595"); E.rect(q[0], q[1], q[2], q[3], C.navy, .5); E.rect(q[0] + e, q[1] + e, q[2] - 2 * e, r - q[1] - e, C.white); E.rect(q[0] + e, r, q[2] - 2 * e, q[1] + q[3] - r - e, "#dbe5f4");
    for (i = 1; i < n; i++) { x = q[0] + e + i * u - .5; E.rect(x, q[1] + e, 1, r - q[1] - e, "#dfe8f5"); E.rect(x, r, 1, q[1] + q[3] - r - e, "#cad7ec"); }
    E.rect(q[0] + e, r - .7, q[2] - 2 * e, 1.5, "#a9bddf"); if (big) { for (i = 0; i < 4; i++) { x = q[0] + q[2] * (i + .5) / 4; E.rect(x - 2.2, r - 1.3, 4.4, 2.8, "#8ba3cd"); E.rect(x - 2.2, r - 1.3, 4.4, 1.6, "#ffffff"); } E.text("三豊運輸", 0, r + 9, 9.6, C.navy, 110); }
    else for (i = 0; i < 2; i++) { x = q[0] + q[2] * (i + .5) / 2; E.rect(x - 1.7, r - 1.1, 3.4, 2.4, "#8ba3cd"); E.rect(x - 1.7, r - 1.1, 3.4, 1.4, "#ffffff"); }
  }
  function yardArt(id) { var b = BASE[id]; return E.art("s4_y" + id, [-b[2] / 2 - 1, -21, b[2] + 4, 52], size() * 1.3, function () { yard(id); if (id !== "HQ") roof(id); }); }
  function roofArt() { return E.art("s4_roof", [-28, -15, 60, 44], size() * 1.3, function () { roof("HQ"); }); }

  /* the film's truck from above, its nose to the right: navy cab with windscreen, roof spoiler and mirrors, a gap, the white box with its roof ribs and the vermilion band at the tail (on the map vermilion along the side would read as route) */
  function truckBody() {
    E.rect(-13.6, -6.9, 6, 13.8, C.tyre, 1);                                                                                           // rear tyres
    E.rect(4, -4.2, 6, 8.4, C.navyS);                                                                                                  // the frame in the gap
    E.rect(-17, -6.3, 23.6, 12.6, C.navy, 1.2); E.rect(-16.1, -5.4, 21.8, 10.8, C.white, .7);                                          // the box, one navy edge all round
    E.rect(-16.1, -5.4, 3, 10.8, C.ver, .7); E.rect(-14, -5.4, .9, 10.8, C.ver);
    for (var i = 0; i < 4; i++) E.rect(-9.6 + i * 3.9, -4.1, 1.1, 8.2, "#c9d4e8");
    E.fill("M8 -5.9H13.2Q17 -5.5 17 -2.6V2.6Q17 5.5 13.2 5.9H8Q7.3 5.9 7.3 5.2V-5.2Q7.3 -5.9 8 -5.9Z", C.navy);                        // the cab
    E.fill("M8.6 -4.3H11.6V4.3H8.6Z", C.steelL); E.fill("M12.5 -4.7Q15.5 -4.2 15.5 -2.2V2.2Q15.5 4.2 12.5 4.7Z", "#bfe0f3");           // spoiler, windscreen
    E.rect(12.2, -8, 1.6, 2.3, C.navy, .5); E.rect(12.2, 5.7, 1.6, 2.3, C.navy, .5);                                                   // mirrors
  }
  function truckArt() { return E.art("s4_truck", [-18, -9, 36.5, 18], size() * 1.7, truckBody); }
  /* a = where it is, lean = how far the body leans out of a bend, brake = its brake lamps, 0 to 1 */
  function truck(a, lean, brake) {
    var g = E.ctx, c = Math.cos(a[2]), n = Math.sin(a[2]); E.at(a[0] + 2.2 - n * lean, a[1] + 3.6 + c * lean, TS, a[2], function () { E.rect(-17, -6.4, 34, 12.8, rgba(C.ink, .3), 2.4); });
    E.at(a[0], a[1], TS, a[2], function () { [-1, 1].forEach(function (s) { E.at(11.7 - 1.6, s * 5.7, 1, a[4], function () { E.rect(-2.3, -1.3, 4.6, 2.6, C.tyre, .7); }); }); });
    E.put(truckArt(), a[0] - n * lean, a[1] + c * lean, TS, a[2] || 1e-6);
    if (brake > .03) E.at(a[0] - n * lean, a[1] + c * lean, TS, a[2], function () { g.fillStyle = rgba("#ff5a3c", brake); g.fillRect(-18.3, -5.4, 1.9, 3.2); g.fillRect(-18.3, 2.2, 1.9, 3.2); });
  }
  /* what the driving does to the body: [lean, brake], from the speed along the road just before and after */
  function feel(R, T, a) {
    var d = .2, n0 = nose(R, T - d), n2 = nose(R, T + d), v = (n2 - n0) / 2 / d, acc = (n2 - 2 * a[3] + n0) / d / d, f = a[3] - TR.half + TR.front, k = (pick(R.dir, f + 16) + pick(R.dir, f + 8) - pick(R.dir, f - 8) - pick(R.dir, f - 16)) / 48; return [.8 * Math.tanh(-k * v * v * .013), E.sine(-acc, 8, 70) * clamp((a[3] - 50) / 12, 0, 1)];
  }

  /* ================= the words ================= */
  function nameArt(n) { var q = letter(n), w = n.length * q + 4; return E.art("s4_n" + n + (V.tall ? "t" : ""), [-w / 2, -q * .72, w, q * 1.44], size(), function () { E.text(n, 0, 0, q, C.navy); }); }
  function cardArt(id) { var c = cards(), w = c[id], h = c.h; return E.art("s4_c" + id + c.let, [-w / 2 - 1, -h / 2 - 1, w + 4, h + 5], size(), function () { E.rect(-w / 2 + 1.1, -h / 2 + 1.9, w, h, rgba(C.ink, .26), 2.6); E.rect(-w / 2, -h / 2, w, h, C.white, 2.6); E.rect(-w / 2 + 1.1, -h / 2 + 1.1, w - 2.2, h - 2.2, C.navy, 1.7); E.text(WORD[id], 0, 0, c.let, C.white); }); }
  /* where the middle of a card stands, in the picture: beside its base by a set distance */
  function cardAt(id, p) {
    var c = cards(), b = BASE[id], x = p.x + b[0] * p.s, y = p.y + b[1] * p.s, k = p.s0, w = c[id], h = c.h; if (id === "HQ") return [x + b[2] / 2 * p.s + (6 + w / 2) * k, y - 12.4 * p.s];
    if (id === "SHIKI") return [x + (V.tall ? 2 : 0) * k, y - b[3] / 2 * p.s - (4.4 + h / 2) * k]; return [x - b[2] / 2 * p.s - (4.4 + w / 2) * k, y]; }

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
  /* broad slow light on the open water: [map x, map y, length, turns, phase] */
  var LIGHT = [[-40, 592, 420, 1, .1], [-250, 626, 520, 1, .6], [-222, 516, 340, 2, .3], [668, 640, 330, 1, .75], [640, 906, 460, 1, .35], [560, 1010, 400, 2, .2], [672, 498, 300, 2, .55]];
  function marks(T, p) {
    var q = p.s / 2.4, g = E.ctx; E.place(q, p.x, p.y, function (_, l) {
      LIGHT.forEach(function (m) { var w = m[2] * (1 + .1 * Math.sin(TAU * (m[3] * T / 40 + m[4] * 3))), x = m[0] * 2.4 + 34 * Math.sin(TAU * (m[3] * T / 40 + m[4])), y = m[1] * 2.4, h = w * .034; if (!E.seen(x, w) || y < l.t - 20 || y > l.b + 20) return; g.fillStyle = rgba(SHOAL, .1); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + w * .26, y - h, x + w * .6, y - h * 1.2, x + w, y); g.bezierCurveTo(x + w * .7, y + h, x + w * .34, y + h * .9, x, y); g.fill(); });
      MARKS.forEach(function (m) { var i, x, y, d = 13 * Math.sin(TAU * (m[3] * T / 40 + m[4])), c = mix("#4d86b8", C.mark, sm(m[0], 560, 770)); for (i = 0; i < m[2]; i++) { x = m[0] * 2.4 + IN[i][0] + d; y = m[1] * 2.4 + IN[i][1]; if (E.seen(x, IN[i][2]) && y > l.t - 6 && y < l.b + 6) K.mark(x, y, IN[i][2], c); } }); });
  }
  var SHIP2 = [36, 566, -.5];                                                    // the other one, in the Sea of Japan, on its way to 新潟
  var SHIP = [706, 806, -1.24];                                                  // where it is at 27 s, and where it is going: up the coast
  function shipX(p) { return V.tall ? SHIP[0] : Math.min(SHIP[0], (V.W - p.x) / p.s0 - 26); }
  /* a coastal container ship from straight above, its bow up before it is turned; two thin blades of bow wave and a long wake that runs out to nothing */
  var HULL = "M-3.4 12L-3.4 -7.4C-3.4 -11 -1.9 -13.4 0 -13.4C1.9 -13.4 3.4 -11 3.4 -7.4L3.4 12Q3.4 13 2.4 13L-2.4 13Q-3.4 13 -3.4 12Z";
  function ship(x, y, head, z) {
    var A = K.MAT, rows = [[A.pale, C.white], [C.white, A.slate], [A.slate, A.pale], [A.pale, A.glass]], rot = head + Math.PI / 2, f = "#a9d9ea"; z = z || 1.15; function c(q) { return typeof q === "string" ? q : q[0]; }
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
      d = 2.6 * (T - 27); a = [SHIP2[0] + Math.cos(SHIP2[2]) * d, SHIP2[1] + Math.sin(SHIP2[2]) * d]; if (!V.tall) { ship(a[0], a[1], SHIP2[2], .86); E.tag("ship2", a[0] - 16, a[1] - 14, 32, 28, T < 28 ? "wait" : "move"); }
      E.put(yardArt("SHIKI"), BASE.SHIKI[0], BASE.SHIKI[1]); E.put(yardArt("IRUMA"), BASE.IRUMA[0], BASE.IRUMA[1]); E.put(yardArt("HQ"), HUB[0], HUB[1]);
      if (all) E.put(net(), 0, 0); else if (T > ROUTE[0].lay[0]) lay(done);
      if (T > ROUTE[0].lay[0]) flow(T, done);
      R.forEach(function (r) { r.at.forEach(function (e) { mark(e.x, e.y, e.T, T); }); });
      R.forEach(function (r) {
        a = truckAt(r, T); var out = shown(a) > LEAST, c = Math.cos(r.h0), n = Math.sin(r.h0), cut = a[3] < 44, q;
        E.tag("s4truck" + r.id, a[0] - 6, a[1] - 6, 12, 12, out ? "move" : "wait", a[3] > 52 ? "map" : ""); if (!out) return;
        /* it is longer than half the roof: what is still behind the hub is not drawn, and the roof, laid over it, hides that edge */
        if (cut) { g.save(); g.beginPath(); g.moveTo(HUB[0] - n * 60, HUB[1] + c * 60); g.lineTo(HUB[0] - n * 60 + c * 90, HUB[1] + c * 60 + n * 90); g.lineTo(HUB[0] + n * 60 + c * 90, HUB[1] - c * 60 + n * 90); g.lineTo(HUB[0] + n * 60, HUB[1] - c * 60); g.clip(); }
        q = feel(r, T, a); truck(a, q[0], q[1]); if (cut) g.restore();
      });
      E.put(roofArt(), HUB[0], HUB[1]);
    });
    /* the words, at one size whatever the camera does */
    for (id in WORD) { a = cardAt(id, p); var b = BASE[id], c = cards(), x = p.x + b[0] * p.s, y = p.y + b[1] * p.s; if (id === "HQ") E.rect(x + b[2] / 2 * p.s - 2, a[1] - 1.4 * k, 11 * k + 2, 2.8 * k, C.navy); else if (id === "SHIKI") E.rect(x - 1.3 * k, a[1], 2.6 * k, y - b[3] / 2 * p.s - a[1] + 3, C.navy); else E.rect(a[0], y - 1.3 * k, x - b[2] / 2 * p.s - a[0] + 3, 2.6 * k, C.navy);
      E.put(cardArt(id), a[0], a[1], k); E.tag("s4card" + id, a[0] - c[id] / 2 * k, a[1] - c.h / 2 * k, c[id] * k, c.h * k, "keep"); }
    for (n in NAME) { d = NAME[n]; b = nameAt(n); d = [p.x + d[0] * p.s, p.y + d[1] * p.s, letter(n) * k]; a = [d[0] + b[0] * k, d[1] + b[1] * k]; E.put(nameArt(n), a[0], a[1], k); E.tag("s4name" + n, a[0] - n.length * d[2] / 2, a[1] - d[2] / 2, n.length * d[2], d[2], "keep"); }
    /* the widest screens see past map x SEAEND, where scene 05's own water begins (seams.js draws it beside the map from K.M.SLIDE0 on): it is there from the first glimpse, and it moves */
    if (T < M.SLIDE0 && place().x + SEAEND * p.s0 < V.W && S.s5) S.s5(T - 37.2, T);
  };
  /* baking: one job a piece, in the order in which a screen meets them */
  [function () { land(); runs(); }, function () { yardArt("HQ"); roofArt(); }, function () { yardArt("SHIKI"); yardArt("IRUMA"); }, truckArt, net, function () { for (var i in WORD) cardArt(i); }, function () { for (var n in NAME) nameArt(n); }].forEach(function (f) { W8.push({ scene: "s4", fn: function () { f(); } }); });
  for (var n = 0; n < 48; n++) (function (i) { W8.push({ scene: "s4", fn: function () { var c = tiles()[i]; if (c) tile(c); } }); })(n);
  S.s4.map = { seaEnd: SEAEND, place: place, land: land, marks: MARKS, cam: shift, runs: runs, truckAt: truckAt, feel: feel, laid: laid, nose: nose, names: NAME, cards: cards, base: BASE, tiles: tiles, reset: function () { RUN = null; cells = null; } };
})(window);
