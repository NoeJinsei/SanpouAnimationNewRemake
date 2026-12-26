/* The loops. P.loops[name] = { cut, L (seconds), px }: v.t = L gives the picture of v.t = 0 again, point for point (render.mjs --test). */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, P = root.PLACES, mix = E.mix, R = E.rect, S = root.GIVEN.s1, AIR = "#a9cbe6", TAU = Math.PI * 2, L = 12;
  /* the closing band: a long low town, the Tower in it; our truck and one car go through it once a loop, the monorail the other way behind the houses. Its sky begins in plain white, so that it grows out of the page */
  P.add("band", { cuts: { wide: [0, 0, 1920, 360] }, draw: function (v) {
    var f = (v.t / L + .56) % 1, i, x, still = function () {
      P.sky(v, 300, ["#ffffff", "#eaf5fb", "#d3eaf5", "#d9ebee", "#efeadb"]);
      K.farRow(-60, 1980, 300, 40, 128, [mix("#8db4df", "#ffffff", .44), mix("#789fd0", "#ffffff", .44)], 14);
    }, near = function () {
      K.tower(1436, 300, 262);
      S.row([[90, 74, 96, "flats", "pale", "tank", 3], [178, 64, 134, "offices", "sage", "plant", 6], [256, 82, 108, "flats", "cream", "cube", 9], [690, 70, 150, "ribbon", "pale", "mast", 4], [772, 84, 112, "flats", "clay", "tank", 12], [868, 66, 138, "glass", "slate", "plant", 7], [1130, 82, 120, "flats", "cream", "drum", 5], [1224, 66, 162, "offices", "slate", "step", 8], [1560, 76, 140, "flats", "sage", "stair", 2], [1650, 64, 174, "glass", "slate", "plant", 11], [1728, 86, 122, "flats", "clay", "drum", 10], [1828, 70, 150, "ribbon", "pale", "plant", 13]], 302, AIR, .24);
    }, front = function () {
      P.full(v, 296, 20, P.BANK); for (i = 0, x = -30; x < 1960; x += 54 + (i * 41) % 62) K.tree(x, 304, 20 + (i * 7) % 13, i++ % 9);
      [[10, 74, 62, 3], [330, 80, 64, 7], [604, 76, 60, 5], [950, 84, 66, 9], [1046, 74, 58, 2], [1330, 78, 60, 12], [1510, 74, 58, 6], [1790, 82, 64, 14]].forEach(function (q) { S.home(q[0], 306, q[1], q[2], q[3], { air: AIR, t: .06 }); });
      K.tree(446, 306, 30, 1); K.tree(586, 306, 28, 4); E.at(424, 306, .46, 0, function () { }); for (i = 0; i < 9; i++) K.hedge(-60 + i * 230, 90 + i * 230, 309, 14, i + 3, i % 3);
      P.full(v, 307, 60, C.road); P.full(v, 307, 3, C.white); P.full(v, 310, 4, C.conc); P.full(v, 314, 2, C.roadEdge); for (x = 20; x < 1920; x += 120) R(x, 346, 50, 3.4, C.roadLine); P.full(v, 356, 5, C.conc);
    };
    P.kept("band0", v, still); K.port.monorail(1980 - 2340 * f, 236, -1 - 2340 * f); P.kept("band1", v, function () { K.port.beam(-60, 1980, 236, 66); near(); }); P.kept("band2", v, front);
    x = -520 + 2450 * f; var turn = TAU * K.truck.R * .82, n = Math.round(2450 / turn); P.truck(x, 338, .82, { dist: turn * n * f, speed: 200, sway: 6 });
    turn = TAU * K.car.R * .8; n = Math.round(2450 / turn); K.car(x + 396, 337, .8, 2, turn * n * f, 0, { speed: 200 });
  } });
  P.kept = function (key, v, fn) { E.put(E.art("pl-" + key, [v.x0 - 4, v.y0 - 4, v.w + 8, v.h + 8], 1, fn), 0, 0); };
  P.loops = { band: { pic: "band", cut: "wide", L: L, px: 1920 }, "area-loop": { pic: "area-loop", cut: "wide", L: P.MAPLOOP, px: 1200 }, recruit: { pic: "recruit", cut: "wide", L: P.DRIVELOOP, px: 1200 } };
})(window);
