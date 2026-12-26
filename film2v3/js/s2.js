/* The warehouse, its yard and its road: scenes 01 and 02 are one place, and this file draws everything of it in the plane of the trucks (factor 1), over s1.js (the town) and behind trucks.js.
   Back to front: the road at the left | the warm hall behind the wall, in a layer of its own (factor .94), with the reach truck far inside | in the plane of the trucks again: the loaders deep in the hall, the goods just inside the
   openings, the loaders at the openings, the shutters | the building's front, baked in pieces with its openings left empty (K.sanpou.front) | the light that grows out of the bays, the signal lamps | the ground under the road.
   Every bay has one loader. It never comes past the bumper of the next truck: it fetches its load behind the goods at the left of the opening, deep in the hall, turns, drives toward us to the
   threshold, turns to the truck that stands with its rear at the right jamb, sets the load in, backs off, turns and drives back into the hall.

   What the others may read:  S.loaded(i, t) = weight aboard truck i, 0 .. 1.   S.bay(i, t) = how far shutter i is up, 0 .. 1. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, M = K.M, C = K.C, H = K.sanpou, W = H.house, R = E.rect, mix = E.mix, sm = E.smooth, S = root.F2S = root.F2S || {}, JOBS = root.F2W = root.F2W || [];
  var FLOOR = 846, DW = W.doorW, DH = W.doorH, BAY = M.BAY;

  /* ---------- the timetable. An upright picture sees one or two bays at a time, so the work goes along with its camera ---------- */
  /* shutters: [from, to, open at the start] */
  var UP = { wide: [[8.1, 9.5, 0], [.5, 2.3, .5], [6.1, 7.6, 0], [6.9, 8.4, 0]], tall: [[6.9, 8.3, 0], [.5, 2.3, .5], [7.2, 8.7, 0], [8.5, 10, 0]] };
  /* loads: [the moment it stands in the truck, bay, machine, load, how the visit begins and ends]. "w" = the loader stands ready in the hall with its load when the shutter goes up; "s" = afterwards it stays in
     the hall, whole, its back to us; without them it comes from and goes behind the goods. A visit takes 3.35 s to that moment and 3.35 s after it, so two of one bay are at least 6.7 s apart */
  var WORK = {
    wide: [[4.4, 1, "clamp", "reel1", "w"], [8.6, 2, "counter", 5, "w"], [9.6, 3, "counter", 0, "w"], [11, 0, "counter", 6, "w"], [11.95, 1, "clamp", "reel0"]],
    tall: [[1.8, 1, "clamp", "reel1", "w"], [8.5, 1, "clamp", "reel0"], [9.9, 2, "counter", 5, "w"], [11, 0, "counter", 6, "w"], [11.6, 3, "counter", 0, "w"]]
  };
  function plan(o) { return V.tall ? o.tall : o.wide; }
  S.bay = function (i, t) { var u = plan(UP)[i]; return u[2] + (1 - u[2]) * E.sine(t, u[0], u[1]); };
  S.loaded = function (i, t) { var n = 0, s = 0; plan(WORK).forEach(function (w) { if (w[1] === i) { n++; s += sm(t, w[0] - .12, w[0] + .2); } }); return n ? s / n : 0; };

  /* ---------- one visit. s = seconds since the loader came out from behind the goods, SET = the load stands. All places are the middle of the machine, measured from the truck's rear ---------- */
  /* AT: it stands whole in the opening, its load just short of the truck. IN: the mast stands clear before the open door leaf, and the carriage pushes the load the last REACH in. DEEP: in the hall. GONE: hidden behind the goods.
     z 0 = at the threshold, size K0, wheels on the floor line; 1 = deep in the hall, smaller, its floor line AISLE higher */
  var SET = 3.35, LAST = 6.7, READY = 1.1, STAY = 5.55, AT = -106, IN = -61, REACH = 22, DEEP = -78, GONE = -174, K0 = .92, K1 = .58, SILL = 28 / K0;
  function deep(s) { return s < 3 ? 1 - sm(s, 1.05, 1.95) : sm(s, 4.75, 5.65); }
  function pos(s) { var z = deep(s); return AT + (DEEP - AT) * z * z + (GONE - DEEP) * (1 - sm(s, 0, .95) + sm(s, 5.8, LAST)) + (IN - AT) * (sm(s, 2.4, 3.2) - sm(s, 3.8, 4.55)); }
  function visit(s) {
    var h = .04, z = deep(s), x = pos(s), a = (pos(s + h) - 2 * x + pos(s - h)) / h / h;
    return { x: x, z: z, turn: s < 3 ? 90 * (E.sine(s, .72, 1.18) - E.sine(s, 1.76, 2.3)) : -90 * (E.sine(s, 4.36, 4.92) + E.sine(s, 5.46, 5.92)), reach: REACH * (sm(s, 2.75, 3.3) - sm(s, 3.55, 4)), tilt: E.clamp(-a * .002, -1.5, 1.5), has: s < SET,
      fork: 4 + (SILL - 4) * sm(s, 1.4, 2.25) - 5 * sm(s, 3.2, 3.45) - (SILL - 7) * sm(s, 4.2, 4.85) };
  }
  /* where the middle of opening i is seen in the hall's layer while the camera stands (wide), or as it passes (tall) */
  function spot(i) { var m = BAY[i] - DW / 2, z, c; if (V.tall) return 1360 + (m - 1360) * .94; z = M.z2(); c = M.cam(11); return 1080 + (c - 1080) * .94 + (m - c) * z / (1 + (z - 1) * .94); }
  function size() { return scale() * K0; }
  function loaders(t, inside) {
    plan(WORK).forEach(function (w) {
      var s = t - w[0] + SET, how = w[4] || "", b = BAY[w[1]], q; if (how.indexOf("w") >= 0) s = Math.max(s, READY); if (how.indexOf("s") >= 0) s = Math.min(s, STAY);
      if (s < 0 || s > LAST || !S.bay(w[1], t) || !E.seen(b - DW, DW)) return; q = visit(s); if (q.z > .5 !== inside) return;
      K.loader(b + q.x, FLOOR + H.AISLE * q.z, { kind: w[2], load: q.has ? w[3] : null, fork: q.fork, turn: q.turn, reach: q.reach, dist: q.x, tilt: q.tilt, beacon: t + w[1] * .3, k: K0 + (K1 - K0) * q.z, bake: size() });
    });
  }

  /* ---------- the hall behind the wall: far end | reach truck | the goods just inside each opening ---------- */
  var HALL = [[1370, 976], [2344, 976]];
  function scale() { return M.B() * M.z2(); }
  function hall(i) { var q = HALL[i]; return E.art("s2.hall" + i, [q[0], -248, q[1], 254], scale(), function () { H.hall(0, 0); }); }
  function near(i) { return E.art("s2.near" + i, [-101, -152, 66, 155], scale(), function () { H.hallNear(i, 0, 0); }); }
  var HAZE = ["#b06a48", .14];
  /* the reach truck of bay 3, 7/10 of the size: as the loader drives off to the left it comes in from the right, takes the upper pallet off a stack deep in the hall and backs out with it, gone before the
     doors of the truck shut. It has the full colours of the machines, and so has the pallet it takes. The upright picture has passed the bay by then: only the stack stands there */
  var TAKE = 12.35, RK = .7, RY = FLOOR + H.AISLE + 3, IN3 = 10.7, OUT3 = 14.1;
  function stackX() { return spot(2) - 32; }
  /* its upper pallet is drawn the other way round, as the truck that comes from the right will carry it */
  function stackArt(n) { return E.art("s2.stack" + n, [-2, -118, 66, 122], scale() * RK, function () { K.pallet(0, 0, 6, { foot: false, tint: HAZE }); if (n > 1) E.at(60, -51, 1, 0, function () { K.pallet(0, 0, 5, { foot: false }); }, true); }); }
  function reachTruck(t, one) {
    if (V.tall || t < IN3 || t > OUT3) return; var park = stackX() + 124 * RK, x = park + 32 + 104 * (1 - E.sine(t, IN3, 11.75)) - 32 * E.sine(t, 11.8, TAKE) + 136 * sm(t, TAKE + .3, OUT3);
    K.forklift(x, RY, { flip: true, k: RK, kind: "reach", load: one ? 5 : null, fork: 6 + 45 * sm(t, 11.2, 11.85) + 9 * sm(t, TAKE + .05, TAKE + .35) - 40 * sm(t, TAKE + .75, TAKE + 1.35), dist: park - x, beacon: t + .4, bake: scale() });
  }

  /* ---------- the building ---------- */
  var FRONT = [[1112, 868], [1980, 760], [2740, 774]];
  function front(i) { var q = FRONT[i]; return E.art("s2.front" + i, [q[0] - 1, -372, q[1] + 2, 404], scale(), function () { H.front(0, 0, q[0], q[0] + q[1]); }); }
  var shutterArt = function () { return E.art("s2.shutter", [0, -DH, DW, DH], scale(), H.shutter); };
  var HOLE = BAY.map(function (x) { return "M" + (x - DW) + " " + (FLOOR - DH) + "h" + DW + "v" + DH + "h" + -DW + "Z"; });

  /* ---------- the road at the left and the ground under it ---------- */
  function ground(l) {
    var a = l.l - 4, b = Math.min(l.r + 4, 3560), e = W.left + 2, x; if (b <= a) return;
    if (a < e) {
      R(a, 836, e - a, 10, mix(C.conc, C.concS, .4)); R(a, 836, e - a, 2.6, C.conc); R(a, 845, e - a, 9, C.concS); R(a, 845, e - a, 3, C.conc); R(a, 854, e - a, 22, C.road); R(a, 854, e - a, 3, C.roadEdge);
      /* the white guard rail of a Japanese road */
      for (x = Math.ceil(a / 116) * 116; x < e - 10; x += 116) { R(x, 814, 7, 26, C.concS); R(x, 814, 2.6, 26, C.white); }
      R(a, 814, e - 6 - a, 13, C.white); R(a, 819, e - 6 - a, 3, C.whiteS); R(a, 824, e - 6 - a, 3, C.concS); R(e - 12, 812, 8, 17, C.whiteS, 3);
    }
    S.verge(); /* kerb, footpath, hedge and planting: s1.js */
  }

  S.s2 = function (s, t) {
    var g = E.ctx, i, seen = false;
    M.near3(t, function (c, l) { ground(l); seen = E.seen(W.left, W.right - W.left); }); if (!seen) return;
    /* the hall: only behind the hall's own wall */
    M.near3(t, function (c, l) { var k = l.k, a = Math.round((1440 * k + l.ox) * V.k), b = Math.round((3286 * k + l.ox) * V.k), y0 = Math.round(((FLOOR - 236) * k + l.oy) * V.k), y1 = Math.round((FLOOR * k + l.oy) * V.k); E._hall = [a, y0, b - a, y1 - y0]; });
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect.apply(g, E._hall); g.clip();
    M.layer(t, 2, .94, function () { for (i = 0; i < HALL.length; i++) E.put(hall(i), 0, FLOOR, 1); reachIn(t); });
    M.near3(t, function () { loaders(t, true); for (i = 0; i < 4; i++) if (S.bay(i, t) > 0 && E.seen(BAY[i] - DW, DW)) E.put(near(i), BAY[i] - DW / 2, FLOOR, 1); });
    g.restore(); E.base();
    M.near3(t, function (c, l) {
      loaders(t, false);
      for (i = 0; i < 4; i++) { var u = S.bay(i, t), x = BAY[i] - DW; if (u < 1 && E.seen(x, DW)) { c.save(); c.clip(E.path2(HOLE[i])); E.put(shutterArt(), x, FLOOR - u * (DH - 6), 1); c.restore(); } }
      for (i = 0; i < FRONT.length; i++) E.put(front(i), 0, FLOOR, 1);
      for (i = 0; i < 4; i++) light(i, S.bay(i, t), t);
    });
    E.tag && M.near3(t, function () { E.tag("s2.sign", W.sign[0], FLOOR + W.sign[1], W.sign[2], W.sign[3], "keep"); });
  };
  function reachIn(t) { if (!S.bay(2, t)) return; var one = !V.tall && t > TAKE + .05, x = stackX(); if (E.seen(x, 64)) E.put(stackArt(one ? 1 : 2), x, RY, RK); reachTruck(t, one); }
  /* the hall's light on the ground before an open bay, and the bay's lamp: amber while the truck is being loaded, green .3 s before it leaves */
  /* a pool of gold on the asphalt: strongest on the threshold, soft at its sides and gone before the kerb */
  function pool() {
    return E.art("s2.pool", [-20, 0, DW + 40, 26], scale(), function (g) {
      R(-20, 0, DW + 40, 26, E.vgrad(0, 25, [[0, "rgba(255,216,132,.95)"], [.3, "rgba(255,221,148,.62)"], [.66, "rgba(255,226,164,.26)"], [1, "rgba(255,230,176,0)"]]));
      g.globalCompositeOperation = "destination-in"; R(-20, 0, DW + 40, 26, E.hgrad(-20, DW + 20, [[0, "rgba(0,0,0,0)"], [.13, "#000"], [.87, "#000"], [1, "rgba(0,0,0,0)"]])); g.globalCompositeOperation = "source-over";
    });
  }
  function light(i, u, t) {
    var x = BAY[i] - DW, g = E.ctx; if (!E.seen(x - 60, DW + 120)) return;
    if (u > 0) { g.globalAlpha = u; E.put(pool(), x, FLOOR, 1); g.globalAlpha = 1; }
    if (u > .5) H.signal(i, FLOOR, sm(t, M.GO[i] - .4, M.GO[i] - .2));
  }

  /* ---------- made ahead ---------- */
  [0, 1, 2].forEach(function (i) { JOBS.push({ scene: "s1", fn: function () { front(i); } }); }); [0, 1].forEach(function (i) { JOBS.push({ scene: "s1", fn: function () { hall(i); near(i); near(i + 2); } }); });
  JOBS.push({ scene: "s1", fn: function () { shutterArt(); stackArt(1); stackArt(2); } });
  JOBS.push({ scene: "s1", fn: pool });
  [[5, null], [6], [0]].forEach(function (l) { loader("counter", l); }); [["reel0", null], ["reel1"]].forEach(function (l) { loader("clamp", l); });
  function loader(kind, l) { l.forEach(function (q) { [0, 45, 90].forEach(function (a) { JOBS.push({ scene: "s1", fn: function () { E.base(); K.loader(200, 700, { kind: kind, load: q, turn: q === null ? -a : a, reach: 5, bake: size() }); } }); }); }); }
  JOBS.push({ scene: "s1", fn: function () { if (!V.tall) [5, null].forEach(function (l) { E.base(); K.forklift(40, 700, { kind: "reach", load: l, k: RK, bake: scale() }); }); } });
})(window);
