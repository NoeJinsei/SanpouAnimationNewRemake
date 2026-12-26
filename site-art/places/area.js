/* The area as a map, drawn with the film's own map (film2v3/js/s4.js): land, relief, routes, the three offices, the names. s = picture units in one map unit; hub = where the head office stands.
   v.t only moves what may repeat: the light along the routes (GAP / FLOW = 1.4815 s a step, so 8 steps = 11.852 s are one loop), the marks on the sea, one truck on its way to 新潟市方面. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, P = root.PLACES, X = root.GIVEN, L = P.MAPLOOP = 8 * 40 / 27, TAU = Math.PI * 2;
  /* o = { s, hub, names: { name: [x, y, side, gap, shift] to move a word }, trucks: { id: seconds after its start, or null for none }, words: false } */
  P.map = function (v, o) {
    var m = X.s4, g = E.ctx, s = o.s, p = { s: s, s0: s, x: o.hub[0] - m.HUB[0] * s, y: o.hub[1] - m.HUB[1] * s }, keep = K.M.map4, all = m.runs(), full = all.map(function (r) { return r.len; }), old = {}, n, a, b;
    K.M.map4 = function () { return { x: o.hub[0], y: o.hub[1], s: s }; }; for (n in o.names || {}) { old[n] = m.names[n]; m.names[n] = o.names[n]; }
    g.save(); g.translate(p.x, p.y); g.scale(s, s);
    var key = "pl-map" + v.cut + s, bx = [(v.x0 - p.x) / s - 2, (v.y0 - p.y) / s - 2, v.w / s + 4, v.h / s + 4]; E.put(E.art(key, bx, s * (P.loop ? .8 : 1), function () { V.tall = true; m.printed([bx[0], bx[1], bx[0] + bx[2], bx[1] + bx[3]]); V.tall = false; }), 0, 0);
    (o.sea || []).forEach(function (q, i) { K.mark(q[0] + 2.6 * Math.sin(TAU * (v.t / L + i * .37)), q[1], q[2], i % 3 ? "#59aec6" : "#8fcbdc"); });
    (o.ships || []).forEach(function (q) { m.ship(q[0], q[1], q[2], q[3]); });
    if (o.offices !== false) ["SHIKI", "IRUMA"].forEach(function (id) { b = m.base[id]; E.at(b[0], b[1] + b[5], 1, 0, function () { E.put(E.art("pl-h" + id, [b[2] - 4, -(b[5] - b[3]) - 5, b[4] - b[2] + 14, b[5] - b[3] + 12], s * 1.1, function () { m.house(id); }), 0, 0); }); });
    m.lay(null); m.flow(20 + v.t, full);
    all.forEach(function (r) { r.at.forEach(function (e, i) { m.mark(e.x, e.y, 1e9, 0, i === r.at.length - 1); }); });
    all.forEach(function (r) { var q = (o.trucks || {})[r.id]; if (q === undefined || q === null) return; var T0; if (typeof q === "function") { var z = q(v.t), i = Math.min(r.t.length - 2, Math.floor(z * 2)); T0 = r.go + r.t[i] + (r.t[i + 1] - r.t[i]) * (z * 2 - i); } else T0 = r.go + q; var a = m.truckAt(r, T0), f; if (a[3] < 1) return; f = m.feel(r, T0, a); m.truck(a, f[0], 0, a[3] < 90 ? ((m.HUB[0] + (r.id === "CHIBA" ? m.base.HQ[4] - 3 : 0) - a[0]) * Math.cos(a[2]) + (m.HUB[1] - a[1]) * Math.sin(a[2])) / 1.1 : -99); });
    b = m.base.HQ; E.at(b[0], b[1] + b[5], 1, 0, function () { E.put(E.art("pl-hHQ", [b[2] - 4, -(b[5] - b[3]) - 5, b[4] - b[2] + 14, b[5] - b[3] + 12], s * 1.1, function () { m.house("HQ"); }), 0, 0); });
    g.restore();
    if (o.words !== false) {
      for (n in m.WORD) { a = m.cardAt(n, p); b = m.base[n]; var c = m.cards(), x = p.x + b[0] * s, y = p.y + b[1] * s, W = m.WING[0];
        if (n === "HQ") E.rect(x + (W - .6) * s, a[1] - 1.3 * s, a[0] - x - (W - .6) * s, 2.6 * s, C.navy); else if (n === "SHIKI") E.rect(x - 1.3 * s, a[1], 2.6 * s, y + b[3] * s - a[1] + 3, C.navy); else E.rect(a[0], y - 1.3 * s, x + b[2] * s - a[0] + 3, 2.6 * s, C.navy);
        E.put(m.cardArt(n), a[0], a[1], s); }
      for (n in m.names) { a = m.names[n]; b = m.nameAt(n); E.put(m.nameArt(n), p.x + a[0] * s + b[0] * s, p.y + a[1] * s + b[1] * s, s); }
    }
    for (n in old) m.names[n] = old[n]; K.M.map4 = keep;
  };
  /* the truck of the loop: how far its nose has come. Hidden behind the head office at both ends of the loop: it sets off softly at .3 and rolls at one pace until it is out over the upper edge */
  function RUN(t) { var u = Math.max(0, t - .3), a = 1.6, w = 246 / (11.35 - .3 - a / 2); return Math.min(246, u < a ? w * u * u / 2 / a : w * (u - a / 2)); }
  var SEA = [[690, 640, 24], [706, 668, 34], [688, 720, 28], [712, 752, 22], [676, 800, 30], [700, 846, 26], [650, 872, 34], [716, 592, 26], [600, 936, 24], [660, 912, 20], [724, 700, 26], [300, 548, 26], [330, 524, 20]];
  /* the whole area with every name, 3 : 2, and upright 4 : 5 */
  P.add("area", { cuts: { wide: [0, 0, 1500, 1000], tall: [0, 0, 1000, 1250] }, draw: function (v) {
    var t = v.cut === "tall"; P.map(v, { s: t ? 2.62 : 2.3, hub: t ? [505, 800] : [776, 682], trucks: { NIIGATA: 5.4, IBARAKI: 2.1, CHIBA: null, KANAGAWA: 2.6 }, sea: SEA, ships: t ? [] : [[706, 786, -.5, 1]] });
  } });
  /* the map in motion, nearer: the road to 新潟市方面 leaves over the top edge, and one truck takes it once a loop, out from behind the head office and away over the edge */
  P.add("area-loop", { cuts: { wide: [0, 0, 1500, 1000] }, draw: function (v) {
    P.map(v, { s: 3.3, hub: [700, 502], names: { "新潟市方面": [418, 642, "r", 12, 0] }, trucks: { NIIGATA: function (t) { return RUN((t + 5.6) % L); } }, sea: SEA });
  } });
})(window);
