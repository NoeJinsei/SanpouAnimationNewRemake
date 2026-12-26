/* The kit's core: the one palette (K.C) and the one set of movements (K.M). DIRECTION.md sections 1 and 7. The drawings are in kit-*.js. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K = root.K || {};
  K.C = {
    white: "#fefcf5", whiteS: "#c1c8dc", navy: "#182c58", navyS: "#101f42", cab: "#1f3768", cabS: "#16284f", cabL: "#5577b4", ver: "#e8502f", verS: "#c23f2c", verL: "#ff8f66",
    steel: "#2b4c86", steelL: "#527dc0", glass: "#6197c7", glassS: "#3066a8", warm: "#f2d18b", conc: "#ebe1d1", concS: "#9ea8c7", concD: "#6576ad", under: "#2f3d68",
    road: "#4c5670", roadLine: "#e9e2d6", roadEdge: "#3a4359", tree: "#31885f", treeS: "#08785f", treeD: "#076c5d", treeDS: "#005e5a", treeL: "#6eac6d", trunk: "#463e6d",
    tyre: "#161e36", hub: "#d2d8e7", hubS: "#8f9dbe", fork: "#f2b632", forkS: "#d39224", box: "#c38c53", boxS: "#a46b3c", boxL: "#d8ac7a", carton: ["#c79c6d", "#b58657", "#be8f5c"],
    ink: "#121f40", sea: "#0a85ae", shallow: "#2c9ebe", mark: "#59aec6", land: "#faebcf", border: "#d2b27e", other: "#8abd8e", otherB: "#76ae7e"
  };
  /* city materials: [body, shade]. A little fuller than DIRECTION.md section 1, so that the town holds its own beside the Tower and the trucks */
  K.MAT = { cream: ["#e7d8ba", "#bdadb2"], pale: ["#d2dae7", "#a1adc9"], clay: ["#ca876a", "#a46160"], sage: ["#71ad91", "#4a878a"], slate: ["#6f89c3", "#4c61a6"], glass: ["#4d96c3", "#2f69a9"], tea: ["#a0816c", "#7a5f72"] };

  /* ---------- movement: a path made of speeds. Knots [time, speed]; the speed eases between knots, before the first it is constant ---------- */
  function walk(x0, k) {
    return function (t) {
      if (t <= k[0][0]) return x0 + (t - k[0][0]) * k[0][1];
      var x = x0, i, h, u;
      for (i = 0; i + 1 < k.length; i++) { h = k[i + 1][0] - k[i][0]; u = Math.min(1, (t - k[i][0]) / h); x += h * (k[i][1] * u + (k[i + 1][1] - k[i][1]) * (u * u * u - u * u * u * u / 2)); if (t < k[i + 1][0]) return x; }
      return x + (t - k[i][0]) * k[i][1];
    };
  }
  var LINE = 860, sm = E.smooth, clamp = E.clamp;
  /* ---- THE FOUR TRUCKS (version 3). i = 0 .. 3 from left (last) to right (first). x = the rear of the box, world units; tyres on LINE.
     BAY[i] = where truck i stands to be loaded. The gap in front of its rear (150 wide) is the open shutter it is loaded from.
     Truck 0 drives in during scene 01; 1, 2 and 3 stand there from the start. They leave from the right, .3 s apart, and close up to CONVOY apart on the expressway. */
  var BAY = [1620, 2060, 2500, 2940], GO = [15.3, 15, 14.7, 14.4], SPEED = 540, CONVOY = 452, PULL = 3, CLOSING = 15.8;      /* from here to 23 the row closes up */
  /* truck 0 brakes from stop0()[0] to stop0()[1]; trucks.js must use the same two moments. EARLY = when it brakes on upright pictures: it always comes at 200 units a second and stands on 1620 */
  var EARLY = 3.4; function stop0() { return V.tall ? [EARLY, EARLY + 2.2] : [5.8, 8]; }
  var arrive = walk(-300, [[0, 278.3], [5.8, 278.3], [8, 0]]), arriveT = walk(1400 - 200 * EARLY, [[0, 200], [EARLY, 200], [EARLY + 2.2, 0]]);
  function away(t) { return t <= 0 ? 0 : walk(0, [[0, 0], [PULL, SPEED]])(t); }
  function truckX(i, t) { var c = (3 - i) * (440 + .3 * SPEED - CONVOY) * sm(t, CLOSING, 23); if (i === 0 && t < 10) return (V.tall ? arriveT : arrive)(t); return BAY[i] + away(t - GO[i]) + c; }
  /* the hill with the tunnel, scene 02 to 03: feet at a and b, mid = where one scene's picture is changed for the next (always hidden by the hill) */
  var HILL = { a: 3500, mid: 4000, b: 4500 };
  /* the camera. z0 = the wide opening shot, z2 = all four trucks at the bays, z3 = the convoy on the expressway */
  function z2() { return V.tall ? 1 : clamp(V.W / 1860, .83, 1.3); }
  function z3() { return V.tall ? 1 : clamp(V.W / 1960, .92, 1.15); }
  /* the departure, wide pictures: before the first truck moves the picture opens far enough for all four on the move; inside the hill it comes in again to z3. Not under .92: the hill is painted no further up and down */
  function zGo() { return V.tall ? 1 : Math.max(.92, Math.min(z3(), V.W / 2340)); }
  function z0() { return V.tall ? .85 : .8; }
  function home0() { return V.tall ? 1640 : clamp(1090 - (1060 - V.W / 2) / .8, 880, 1340); }      /* 1340: on the widest pictures the office begins right of the page's white button (overlay-check.mjs) */
  function group(t) { return (V.tall ? truckX(2, t) : truckX(0, t)) / 2 + truckX(3, t) / 2 + 145; }
  /* on wide pictures the camera comes to HOLD, where the sign, all four gates and all four trucks are whole, and creeps on at 8 units a second. It leaves as a truck would that sets off at LEAD, a little after
     the first one: the first truck wins ground in the picture, the last one falls back a little and comes up again as the row closes. What the first truck has won it gives back by 23 (AHEAD), when the camera
     stands at the middle of the row */
  var HOLD = 2360, LEAD = 14.7, creep = walk(0, [[8.4, 0], [9.8, 8], [LEAD, 8], [LEAD + 1.8, 0]]), AHEAD = (truckX(0, 23) + truckX(3, 23)) / 2 + 145 - HOLD - creep(23) - away(23 - LEAD);
  function cam(t) { var h = home0(); if (V.tall) return t < 14 ? h + (2865 - h) * sm(t, 4.6, 13.8) : group(t); return t < 23 ? h + (HOLD - h) * sm(t, 3.9, 9.8) + creep(t) + away(t - LEAD) + AHEAD * sm(t, CLOSING, 23) : group(t); }
  var M = K.M = {
    walk: walk, LINE: LINE, BAY: BAY, GO: GO, HILL: HILL, SPEED: SPEED, CONVOY: CONVOY, truckX: truckX, stop0: stop0, cam: cam, z0: z0, z2: z2, z3: z3,
    B: function () { return V.tall ? .74 : 1; }, B5: function () { return V.tall ? (V.W >= 900 ? .85 : .7) : 1; },
    zoom: function (t) { var a = z0(), b = z2(), c = z3(), d = zGo(); return a * Math.pow(b / a, sm(t, V.tall ? 4.6 : 4, V.tall ? 9.5 : 9.8)) * Math.pow(d / b, sm(t, 12.4, 15.2)) * Math.pow(c / d, sm(t, 17, 21.5)); },
    lift: function (t) { return 2300 * sm(t, 25.1, 27.9); }, /* 04 to 05. land = how far scene 05 has come down, 0 to 1 (its moments live here and nowhere else: whatever a caller names after t is not read); sea5 = how far the open water still stands to the right of its
       place while the map slides away; FULL5 = from here on scene 05 is drawn whole (its deck comes into the picture just after) */
    RISE0: 35.85, REST: 39, SLIDE0: 35, SLIDE1: 37, FULL5: 36.8, land: function (t) { var u = E.clamp((t - M.RISE0) / (M.REST - M.RISE0), 0, 1); return 1 - Math.pow(1 - u, 3) * (1 + 3 * u); },
    sea5: function (t) { if (t >= M.SLIDE1) return 0; var s = root.F2S.s4, m = M.map4(); return (m.x + ((s && s.map && s.map.seaEnd || 832) - 505.4) * m.s) * (1 - sm(t, M.SLIDE0, M.SLIDE1)); },
    /* where the map of scene 04 stands: the picture place x, y of the head office (map x 505.4) and the units of the picture in one map unit. Its scene and sea5 both read it here. Wide pictures: the light
       area, from the card of 入間 to the cape of 千葉, has its middle in the middle of the picture, and the office a little right of it; so high that 神奈川 and the cape of 千葉 stand clear of the page's buttons and of the scene bar's ground */
    map4: function () { return !V.tall ? { x: V.W / 2 + 40, y: 570, s: 2.4 } : { x: V.W >= 900 ? Math.min(V.W / 2 + 260, V.W - 268) : V.W / 2 + 35, y: V.W > 690 && V.W < 960 ? 750 : 745, s: 1.8 }; }
  };
  /* ---------- the layers of each scene. fn draws in the scene's world units; E.lay tells what part of the world is in view ---------- */
  /* scenes 01 and 02: home 1080 (tall 1360) in 01, 3800 in 02; dx = the phone's sideways offset; flat = this layer does not zoom (sky, Fuji) */
  M.layer = function (t, scene, f, fn, dx, flat) { var B = M.B(), h = V.tall ? 1360 : 1080, k = flat ? B : B * (1 + (M.zoom(t) - 1) * f); E.place(k, V.W / 2 + B * (V.tall ? dx || 0 : 0) - (h + (M.cam(t) - h) * f) * k, LINE - LINE * k, fn); };
  /* scene 03, far layers: x is the screen place at T = 20 in the 2160 frame; fy = how much of the lift it takes */
  M.far3 = function (t, f, fy, fn, dx) { var B = M.B(); E.place(B, V.W / 2 + B * ((V.tall ? dx || 0 : 0) - 1080 - f * 1.15 * (M.cam(t) - M.cam(20))), LINE - LINE * B + M.lift(t) * fy, fn); };
  /* scene 03, deck and trucks: world of scenes 01 and 02 */
  M.near3 = function (t, fn) { var k = M.B() * M.zoom(t); E.place(k, V.W / 2 - M.cam(t) * k, LINE - LINE * k + M.lift(t), fn); };
  M.layer5 = function (t, fy, fn, dx) { var B = M.B5(); E.place(B, V.W / 2 + M.sea5(t) + B * ((V.tall ? dx || 0 : 0) - (V.tall ? 1480 : 1080)), LINE - LINE * B - 1500 * (1 - M.land(t)) * fy, fn); };
})(window);
