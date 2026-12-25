/* The kit's core: the one palette (K.C) and the one set of movements (K.M). DIRECTION.md sections 1 and 7. The drawings are in kit-*.js. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K = root.K || {};
  K.C = {
    white: "#fffdf6", whiteS: "#d3d9ec", navy: "#23407a", navyS: "#1a3164", cab: "#2f4f94", cabS: "#23407a", cabL: "#6a8cd0", ver: "#e8502f", verS: "#c23f2c", verL: "#ff8f66",
    steel: "#3a62a8", steelL: "#6f97d4", glass: "#7fb0dc", glassS: "#4f7fbc", warm: "#ffdf9c", conc: "#f4eadb", concS: "#b7c0dc", concD: "#7f90c2", under: "#46599a",
    road: "#7d8bb3", roadLine: "#f4eadb", roadEdge: "#6877a4", tree: "#57a07a", treeS: "#3f8f78", treeD: "#3a8374", treeDS: "#2c7470", treeL: "#8cc48a", trunk: "#5a5480",
    tyre: "#26375f", hub: "#dfe5f2", hubS: "#a9b6d4", fork: "#f2b632", forkS: "#d39224", box: "#dba56f", boxS: "#bd8558", boxL: "#edc292", carton: ["#dfb588", "#cd9f72", "#d6a877"],
    ink: "#1a2f5e", sea: "#3a9fc8", shallow: "#5bb6d3", mark: "#7cc6dc", land: "#fff1d6", border: "#e6c795", other: "#a5d3a8", otherB: "#93c69a"
  };
  /* city materials: [body, shade]. A little fuller than DIRECTION.md section 1, so that the town holds its own beside the Tower and the trucks */
  K.MAT = { cream: ["#f3e4c8", "#d3c3c8"], pale: ["#dfe6f2", "#b9c4de"], clay: ["#e2a184", "#bd7b79"], sage: ["#8fc5ab", "#6a9fa2"], slate: ["#8aa2d8", "#667bba"], glass: ["#6fafd8", "#4f82bd"], tea: ["#b99a86", "#93788a"] };

  /* ---------- movement: a path made of speeds. Knots [time, speed]; the speed eases between knots, before the first it is constant ---------- */
  function walk(x0, k) {
    return function (t) {
      if (t <= k[0][0]) return x0 + (t - k[0][0]) * k[0][1];
      var x = x0, i, h, u;
      for (i = 0; i + 1 < k.length; i++) { h = k[i + 1][0] - k[i][0]; u = Math.min(1, (t - k[i][0]) / h); x += h * (k[i][1] * u + (k[i + 1][1] - k[i][1]) * (u * u * u - u * u * u * u / 2)); if (t < k[i + 1][0]) return x; }
      return x + (t - k[i][0]) * k[i][1];
    };
  }
  /* the walk sets off before truck 1's nose is at the edge of the frame, goes along behind it and passes it only when it brakes: so the truck is never cut and never slides back in. A picture under 1860 is
     narrower: it sets off earlier. (Not on wider ones: there the building would reach the words before they are gone.) Every path is as long as the others, so that nothing after 10.2 depends on it */
  var HALL = [[10.2, 210], [12.9, 210], [14.5, 0], [14.9, 0], [18, 340]];
  var LINE = 860, sm = E.smooth, wide = walk(1080, [[3.6, 0], [7.2, 543.218], [8.8, 543.218]].concat(HALL)), land = walk(1080, [[3.2, 0], [7.2, 517.952], [8.8, 517.952]].concat(HALL)), tall = walk(1360, [[4, 0], [5.6, 404.4], [8.6, 404.4], [10.4, 210], [11.4, 247], [13.2, 247], [14.5, 0], [14.9, 0], [18, 340]]);
  /* truck 1 (its rear, world x) stops before docks 6 to 8, clear of the core tower. On a wide picture it is on stage from the first frame, past the page's two buttons (they end at world x 953 at the most) */
  var in1 = walk(970, [[0, 169.5], [6.4, 169.5], [8.7, 0]]), in1T = walk(-250, [[0, 352], [5.95, 352], [8.25, 0]]);
  /* truck 2 pulls away before the camera does: both set off at 14.9, the truck is at speed half a second earlier, so it leads by 136 units of the frame (37 upright: the mirror stays inside a phone's edge)
     as it goes out through the wall. On the expressway it slowly gives two thirds of that back */
  var out2 = walk(4140, [[14.9, 0], [17.5, 340], [19.5, 340], [21, 328.8], [24.5, 328.8], [26, 340]]), out2T = walk(4140, [[14.9, 0], [17.86, 340], [19.5, 340], [21, 337.5], [24.5, 337.5], [26, 340]]);
  /* the narrower wide pictures would end, in the hold, in the end wall or on a splinter of what lies outside: there the camera stops short. Under 1860 (a tablet lying down) the frame ends just before the wall,
     from there to 2060 on the wall itself, with its lamp */
  function shy() { var W = V.W; return W < 1860 ? Math.max(0, W / 3.2 - 509) : W < 2060 ? W / 3.2 - 549 : 0; }
  var M = K.M = {
    walk: walk, LINE: LINE, cam: function (t) { return V.tall ? tall(t) : (V.W < 1860 ? land : wide)(t) - shy() * sm(t, 10.4, 14.5); }, B: function () { return V.tall ? .74 : 1; }, B5: function () { return V.tall ? (V.W >= 900 ? .85 : .7) : 1; },
    zoom: function (t) { return Math.pow(V.tall ? 1.55 / .74 : 1.6, sm(t, 8.5, 10.4)); },
    truck1: function (t) { return (V.tall ? in1T : in1)(t); }, truck2: function (t) { return (V.tall ? out2T : out2)(t); },
    box: walk(3450, [[9.9, 210], [13.75, 210], [14.2, 0]]), fork: walk(3400, [[9, 0], [9.8, 204], [10.9, 204], [11.6, 0], [12.1, 0], [12.8, -204], [13.6, -204], [14.4, 0]]),
    lift: function (t) { return 2300 * sm(t, 25.1, 27.9); }, /* 04 to 05. land = how far scene 05 has come down, 0 to 1 (its moments live here and nowhere else: whatever a caller names after t is not read); sea5 = how far the open water still stands to the right of its
       place while the map slides away; FULL5 = from here on scene 05 is drawn whole (its deck comes into the picture just after) */
    RISE0: 35.85, REST: 39, SLIDE0: 35, SLIDE1: 37, FULL5: 36.8, land: function (t) { var u = E.clamp((t - M.RISE0) / (M.REST - M.RISE0), 0, 1); return 1 - Math.pow(1 - u, 3) * (1 + 3 * u); },
    sea5: function (t) { if (t >= M.SLIDE1) return 0; var s = root.F2S.s4, sea = (s && s.map && s.map.seaEnd || 832) - 505.4; return (V.tall ? V.W / 2 + (V.W >= 900 ? 260 : 35) + 1.8 * sea : V.W / 2 + 380 + 2.4 * sea) * (1 - sm(t, M.SLIDE0, M.SLIDE1)); }
  };
  /* ---------- the layers of each scene. fn draws in the scene's world units; E.lay tells what part of the world is in view ---------- */
  /* scenes 01 and 02: home 1080 (tall 1360) in 01, 3800 in 02; dx = the phone's sideways offset; flat = this layer does not zoom (sky, Fuji) */
  M.layer = function (t, scene, f, fn, dx, flat) { var B = M.B(), h = scene === 2 ? 3800 : V.tall ? 1360 : 1080, k = flat ? B : B * (1 + (M.zoom(t) - 1) * f); E.place(k, V.W / 2 + B * (V.tall ? dx || 0 : 0) - (h + (M.cam(t) - h) * f) * k, LINE - LINE * k, fn); };
  /* scene 03, far layers: x is the screen place at T = 20 in the 2160 frame; fy = how much of the lift it takes */
  M.far3 = function (t, f, fy, fn, dx) { var B = M.B(); E.place(B, V.W / 2 + B * ((V.tall ? dx || 0 : 0) - 1080 - f * 1.6 * (M.cam(t) - M.cam(20))), LINE - LINE * B + M.lift(t) * fy, fn); };
  /* scene 03, deck and trucks: world of scenes 01 and 02 */
  M.near3 = function (t, fn) { var k = M.B() * M.zoom(t); E.place(k, V.W / 2 - M.cam(t) * k, LINE - LINE * k + M.lift(t), fn); };
  M.layer5 = function (t, fy, fn, dx) { var B = M.B5(); E.place(B, V.W / 2 + M.sea5(t) + B * ((V.tall ? dx || 0 : 0) - (V.tall ? 1480 : 1080)), LINE - LINE * B - 1500 * (1 - M.land(t)) * fy, fn); };
})(window);
