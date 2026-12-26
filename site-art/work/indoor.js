/* Inside the warehouse: storage, paper reels, the packing bench. One room for all of them: cream wall in the lamps' light, a strip of windows with daylight, blue steel, a blue-grey floor.
   World units are the film's (a 4 t truck is 290 long, a pallet 60 wide). The floor line is y 0, up is negative. The racks are two shelves high: the halls are 4 to 5 m to the eaves. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, KH = root.KH, KS = root.KS, mix = E.mix, R = E.rect, F = E.fill, O = E.circ, Art = root.Art, N = root.N = {}, sm = E.smooth;
  var P = N.P = { wall: "#f8ecd3", wallL: "#f0dbb4", wallD: "#e2c596", sky: "#8cc8e8", skyL: "#d5ecf3", steel: "#3c5c98", steelL: "#7f9fd4", steelD: "#263f70", floor: "#8390b4", floorL: "#a3aeca", floorD: "#6a779f", lamp: "#fff7df" };

  /* the room from x0 to x1: ceiling at -h. o.win = [[x0, x1], ..] pieces of the window strip; o.base = height of the wall's lower panel */
  N.room = function (x0, x1, h, o) {
    o = o || {}; var w = x1 - x0, i, x;
    R(x0, -h - 80, w, h + 80, E.vgrad(-h, 0, [[0, P.wall], [.45, "#f6e6c6"], [1, P.wallL]]));
    if (o.base !== 0) { R(x0, -(o.base || 46), w, o.base || 46, "#cdd8ea"); R(x0, -(o.base || 46), w, 2.4, "#ffffff"); }
    /* the windows under the eaves: sky, the crowns of the trees outside */
    (o.win || []).forEach(function (q) {
      var y = -h + 16, H = o.winH || 30, n = Math.round((q[1] - q[0]) / 34), p = (q[1] - q[0]) / n; R(q[0] - 3, y - 3, q[1] - q[0] + 6, H + 6, P.steelD); R(q[0], y, q[1] - q[0], H, E.vgrad(y, y + H, [[0, P.sky], [1, P.skyL]]));
      E.clip("M" + q[0] + " " + y + "H" + q[1] + "V" + (y + H) + "H" + q[0] + "Z", function () { for (i = 0; i < n + 1; i++) K.tree(q[0] + i * 41 + 9, y + H + 15, 13 + (i * 5) % 7, (i * 5) % 9); for (i = 0; i < n; i++) if (i % 3 !== 1) E.poly([[q[0] + i * p + 16, y], [q[0] + i * p + 24, y], [q[0] + i * p + 12, y + H], [q[0] + i * p + 4, y + H]], E.rgba(C.white, .34)); });
      for (i = 1; i < n; i++) R(q[0] + i * p - 1.4, y, 2.8, H, P.steelD); R(q[0] - 6, y + H + 3, q[1] - q[0] + 12, 3.4, C.white); R(q[0] - 6, y + H + 6.4, q[1] - q[0] + 12, 2, P.wallD);
    });
    /* the frame of the hall */
    R(x0, -h - 80, w, 82, mix(P.steelD, C.navy, .3)); R(x0, -h, w, 5, P.steel); R(x0, -h + 4, w, 1.8, P.steelD);
    (o.posts || []).forEach(function (q) { R(q, -h, 11, h, P.steel); R(q, -h, 3, h, P.steelL); R(q + 8.6, -h, 2.4, h, P.steelD); E.poly([[q, -h + 5], [q - 20, -h + 5], [q, -h + 27]], P.steel); E.poly([[q + 11, -h + 5], [q + 31, -h + 5], [q + 11, -h + 27]], P.steel); R(q - 2, -5, 15, 5, P.steelD); });
  };
  /* the floor from the wall's foot down; back = where it meets the wall */
  N.floor = function (x0, x1, y0, y1, pools) {
    var w = x1 - x0; R(x0, y0, w, y1 - y0, E.vgrad(y0, y1, [[0, P.floorL], [.5, P.floor], [1, P.floorD]])); R(x0, y0, w, 1.8, "#c3cbdf");
    (pools || []).forEach(function (q) { O(q[0], q[1], q[2], E.rgba("#e6ecf8", .2), q[2] * .1); O(q[0], q[1], q[2] * .62, E.rgba("#fbf3df", .24), q[2] * .058); });
  };
  N.lamp = function (x, y, k, drop) { E.at(x, y, k, 0, function () { E.line([[0, -(drop || 60)], [0, 0]], P.steelD, 2.4, "butt"); F("M-15 11Q-13 0 0 -1Q13 0 15 11Z", C.navy); F("M-15 11Q-13 0 0 -1Q3 -1 5 0Q-6 3 -9 11Z", P.steel); F("M-12 11H12Q8 17 0 17Q-8 17 -12 11Z", P.lamp); }); var g = E.ctx; g.save(); g.globalCompositeOperation = "soft-light"; E.glow(x, y + 14 * k, 88 * k, "#fff0c4", .9); g.restore(); };

  /* one bay of the rack: 160 from post to post, shelves at 62 and 124, posts 192 high. load = [[floor], [1st shelf], [2nd]] of two places each, -1 = empty */
  /* folding crates on a pallet, two abreast: n 0 blue, 1 green, 2 pale */
  function crates(x, y, n, tint) {
    var c = [["#4f7fc4", "#35609f", "#9dbde8"], ["#5aa58b", "#3b7f74", "#a3d2bf"], ["#dbe4f1", "#aab8d3", "#ffffff"]][n], i, j; K.pallet(x, y, -1, { foot: false, tint: tint });
    for (j = 0; j < 3 - (n === 1 ? 1 : 0); j++) for (i = 0; i < 2; i++) { var a = x + 1 + i * 29.4, b = y - 8 - j * 15.4; R(a, b - 15, 28.6, 15, c[0], 1.4); R(a, b - 15, 28.6, 2.6, c[2], 1); R(a + 24, b - 12, 4.6, 12, c[1]); [5, 11, 17].forEach(function (q) { R(a + q, b - 9.6, 3.2, 6.6, c[1], .8); }); }
  }
  N.crates = crates;
  var LV = N.LV = [0, 62, 124], BW = N.BW = 152, TOP = 188;
  N.rack = function (x, load, o) {
    o = o || {}; var b = "#e58a2c", bL = "#f6b765", bS = "#c06a1c", tint = o.tint || ["#e9cfa6", .1];
    b = C.fork; bL = mix(C.fork, C.white, .5); bS = C.forkS;
    R(x + 8, -180, BW - 8, 180, E.rgba("#6e5b56", .13));                                        // the shade behind the stock
    E.line([[x + 8, -LV[2]], [x + BW, -LV[1] - 8]], mix(P.steel, P.wallD, .55), 2.4, "butt"); E.line([[x + 8, -LV[1] - 8], [x + BW, -LV[2]]], mix(P.steel, P.wallD, .55), 2.4, "butt");
    LV.forEach(function (h, l) {
      load[l].forEach(function (p, c) { if (p >= 0) { if (!l) R(x + 14 + c * 68, -1.6, 66, 4, E.rgba(C.navy, .2), 2); if (p > 10) crates(x + 14 + c * 68, -h, p - 11, tint); else KH.loaded(KH.toneFor({ tint: tint }), x + 14 + c * 68, -h, p); } });
      if (h) { R(x + 4, -h, BW, 7.4, b); R(x + 4, -h, BW, 2, bL); R(x + 4, -h + 5.4, BW, 2, bS); R(x + 34, -h + 1.8, 15, 4, C.white, .8); R(x + 102, -h + 1.8, 15, 4, C.white, .8); }
    });
    function post(q) { R(q - 3, -1.4, 17, 4, E.rgba(C.navy, .2), 2); R(q, -TOP, 8, TOP, P.steel); R(q, -TOP, 2.4, TOP, P.steelL); R(q + 6, -TOP, 2, TOP, P.steelD); for (var i = 0; i < 13; i++) R(q + 3.2, -TOP + 8 + i * 14, 1.8, 5, P.steelD); R(q - 3, -4, 14, 4, P.steelD, 1); LV.forEach(function (h) { if (h) R(q - 1.5, -h - 2, 11, 12, P.steelD, 1.4); }); }
    post(x); if (o.end) post(x + BW);
  };

  /* ---------- storage: two aisles of stock; a reach truck passes with a pallet. Loop 10 s ---------- */
  var STOCK = [[[0, 5], [2, 11], [4, 0]], [[6, 9], [5, 0], [12, 7]], [[7, 4], [11, 5], [2, 9]], [[5, 2], [9, 4], [0, 7]]];
  function hall(k, ox, oy, t) {
    Art.at(k, ox, oy, function () {
      N.room(-60, 640, 262, { win: [[30, 238], [292, 466], [520, 700]], posts: [260, 488] });
      N.floor(-60, 640, 0, 120, [[80, 36, 100], [300, 36, 100], [470, 36, 100]]);
      for (var i = 0; i < 4; i++) N.rack(-46 + i * BW, STOCK[i], { end: i === 3 });
      /* the gangway: a yellow line, a guard before each rack end */
      R(-60, 19, 700, 3, mix(C.fork, C.white, .15));
      [[74, 1], [226, 1], [378, 1]].forEach(function (q) { N.lamp(q[0], -212, .9, 60); });
    });
    var s = t / 10, u = s < 0 ? 0 : s, x = -190 + 860 * E.lin(u, .02, .9);
    Art.at(k, ox, oy, function () { K.forklift(x, 46, { kind: "reach", load: 5, fork: 12, dist: x, k: 1.12, bake: k }); });
  }
  Art.pic("work-storage", { T: 10, poster: 4.55, draw: function (t) { hall(3.42, 90, 905, t % 10); } });

  /* ---------- paper: reels in rows, the roll clamp carries one ---------- */
  Art.pic("work-paper", { draw: function () {
    Art.at(3.9, 70, 890, function () {
      N.room(-40, 480, 236, { win: [[-30, 60], [130, 266], [330, 440]], posts: [292], winH: 26 }); N.floor(-40, 480, 0, 120, [[110, 34, 110], [330, 34, 90]]);
      var TR = { tint: ["#e9cfa6", .1] }, i, j, X = [-38, 10, 58, 106];
      R(-40, -1.6, 200, 4, E.rgba(C.navy, .22), 2);
      /* the back row three high, the front row lower: brown, white, light brown */
      [[-38, 4, [0, 1, 0, 2]], [10, 4, [2, 0, 1, 0]], [58, 3, [1, 2, 0]], [106, 3, [0, 1, 2]], [154, 1, [2]]].forEach(function (q) { for (j = 0; j < q[1]; j++) K.reel(q[0], -j * 46, 46, 45, q[2][j], TR); });
      /* at the right: sheet paper on pallets, two high */
      R(332, -1.6, 66, 4, E.rgba(C.navy, .22), 2);
      [[334, 0, 6], [334, -51, 6], [334, -102, 6]].forEach(function (q) { K.pallet(q[0], q[1], q[2], { foot: false, tint: ["#e9cfa6", .1] }); });
      R(-40, 20, 520, 3, mix(C.fork, C.white, .15)); N.lamp(94, -182, .84, 90); N.lamp(238, -182, .84, 90);
      K.forklift(146, 44, { kind: "clamp", load: "reel1", fork: 24, dist: 5, k: 1.16, bake: 4 });
    });
  } });

  /* ---------- the packing bench: checked, packed, labelled. Things only, nobody in the picture ---------- */
  function label(x, y, w, h) { R(x, y, w, h, C.white, .8); R(x + w * .1, y + h * .13, w * .5, h * .11, "#8fa0c4"); R(x + w * .1, y + h * .32, w * .72, h * .08, "#c3cce0"); for (var i = 0, a = x + w * .1; a < x + w * .84; i++) { var b = [1.1, .6, 1.6, .6, .9][i % 5] * w / 26; R(a, y + h * .53, b, h * .33, C.navy); a += b + w / 26 * [.8, 1, .7][i % 3]; } }
  N.label = label;
  /* a corrugated carton that stands open: flaps up, paper cushion inside */
  function openBox(x, y, w, h) {
    var c = C.carton[0], s = mix(c, C.boxS, .5), l = mix(c, C.white, .5);
    E.poly([[x + 3, y - h], [x + w - 3, y - h], [x + w - 7, y - h - 13], [x + 8, y - h - 13]], mix(c, C.boxS, .35));        // back flap
    /* the set that goes in: small boxes in three colours, tissue paper between them */
    [[6, 13, 14, "#5f8fd0", "#a9c7ee"], [20, 12, 17, "#f6f1e6", "#ffffff"], [33, 13, 13, "#5aa58b", "#a8d5c2"]].forEach(function (q) { R(x + q[0], y - h - q[2] + 4, q[1], q[2], q[3], .8); R(x + q[0], y - h - q[2] + 4, q[1], 1.6, q[4], .8); R(x + q[0] + q[1] / 2 - 1.2, y - h - q[2] + 4, 2.4, q[2], q[3] === "#f6f1e6" ? "#c9d4e8" : "#f6f1e6"); });
    E.poly([[x + 2, y - h + 2], [x + 5, y - h - 4], [x + 10, y - h - 1], [x + 16, y - h - 5], [x + 22, y - h - 1], [x + 28, y - h - 5], [x + 34, y - h - 1], [x + 40, y - h - 5], [x + 46, y - h - 1], [x + 49, y - h + 2]], "#fff8ea");
    R(x, y - h, w, h, s, 1); R(x, y - h, w * .85, h, c); R(x, y - h, w * .85, 1.6, l);
    E.poly([[x, y - h], [x - 14, y - h - 7], [x - 13, y - h - 9.4], [x + 1.6, y - h - 1]], l); E.poly([[x + w, y - h], [x + w + 14, y - h - 7], [x + w + 13, y - h - 9.4], [x + w - 1.6, y - h - 1]], s);
    KH.upMark(x + w * .1, y - h * .14, 8, 8.4, mix(c, C.boxS, .7)); label(x + w * .42, y - h * .66, 21, 15);
  }
  Art.pic("work-processing", { draw: function () {
    Art.at(5.55, 62, 868, function () {
      var i, j, B = -42;
      N.room(-20, 300, 158, { win: [[128, 264]], winH: 22, base: 0 }); N.floor(-20, 300, 0, 60, [[90, 20, 80]]);
      /* behind the bench: a shelf with small stock, a board with the order slips */
      R(6, -112, 92, 4, P.steel); R(6, -112, 92, 1.2, P.steelL); [14, 84].forEach(function (x) { E.poly([[x, -108], [x + 4, -108], [x, -98]], P.steelD); });
      [[10, 17, 15, 0], [28, 13, 11, 1], [42, 18, 17, 2], [62, 13, 13, 0], [76, 18, 10, 4]].forEach(function (q) { K.carton(q[0], -112, q[1], q[2], q[3]); });
      R(128, -106, 58, 38, P.steelD, 1.5); R(130, -104, 54, 34, "#dfe9f4"); [[134, -100], [151, -100], [168, -100], [134, -85], [151, -85]].forEach(function (q, n) { R(q[0], q[1], 13, 12, n === 4 ? "#fbe7b4" : C.white); R(q[0] + 2, q[1] + 3, 8, 1.3, "#9fb0cf"); R(q[0] + 2, q[1] + 6, 6, 1.3, "#c7d0e2"); O(q[0] + 6.5, q[1] + .6, 1.1, C.steelL); });
      /* the finished cartons at the right on their pallet, every one with its label */
      R(190, -1.4, 74, 3.6, E.rgba(C.navy, .22), 2); E.at(190, 0, 1.16, 0, function () { K.pallet(0, 0, -1, { foot: false }); });
      [[192, -9.3, 32, 25, 0], [225.4, -9.3, 32, 25, 1], [192, -34.3, 32, 25, 1], [225.4, -34.3, 32, 25, 0], [192, -59.3, 32, 25, 0]].forEach(function (q) { K.carton(q[0], q[1], q[2], q[3], q[4]); label(q[0] + 4, q[1] - 17, 13, 9.5); });
      /* the bench: white top on a steel frame, a shelf under it with flat cartons and a roll of cushion paper */
      R(16, -1.4, 150, 3.6, E.rgba(C.navy, .22), 2); [18, 156].forEach(function (x) { R(x, B + 3, 6, -B - 3, P.steel); R(x, B + 3, 1.8, -B - 3, P.steelL); R(x - 1.4, -2.4, 8.8, 2.4, P.steelD); });
      R(18, -15, 144, 3.4, P.steel); R(18, -15, 144, 1, P.steelL);
      for (i = 0; i < 7; i++) { R(30 + (i % 3), -17.4 - i * 2.5, 62, 2.3, i % 2 ? C.carton[0] : C.boxL); R(30 + (i % 3) + 55, -17.4 - i * 2.5, 7, 2.3, C.boxS); }
      O(116, -26, 11, "#d9cdbd"); O(115.6, -26.4, 10, "#fbf5e8"); O(116, -26, 6.4, "#e5dac8"); O(116, -26, 3.2, C.boxS); O(139, -24, 9, "#c7d3e6"); O(138.6, -24.4, 8, "#eef4fb"); O(139, -24, 3, P.steel);
      R(12, B - .4, 158, 4.6, C.white, 1.4); R(12, B + 2.6, 158, 1.8, "#b9c3d8", .9);
      /* on it: the scanner in its stand, the open carton, tape, the label printer with a label coming out, a set of goods to go in */
      openBox(56, B - .4, 56, 34);
      R(20, B - 2.6, 18, 2.2, C.navy, 1); R(27.4, B - 13, 2.6, 11, P.steel); F("M22 -58.4H34.6Q37.6 -58.4 37.6 -55.6V-53.6H31.4L29.6 -46.4H25.6L26.4 -53.6H24Q21 -53.6 21 -56Z", C.navy); R(21, -57.4, 2, 3, C.verL, .6); R(24.6, -57.2, 10, 1.2, P.steelL, .6);
      K.carton(41, B - .4, 11.4, 9, 2);
      R(119, B - 21, 28, 20.6, "#e8edf5", 2.4); R(119, B - 21, 28, 3, C.white, 1.4); R(140, B - 18, 7, 17.6, "#bcc7dc", [0, 0, 2.4, 0]); R(122, B - 15.4, 14, 5.4, C.navy, 1); R(123.4, B - 14, 5, 2.4, "#8fd0b0", .5); O(132.4, B - 12.8, 1.2, C.fork); R(121, B - 7.4, 18, 1.8, C.navy, .6);
      R(122.4, B - 6.4, 15, 9.8, C.white, .6); R(124, B - 4.8, 8, 1.2, "#8fa0c4"); for (i = 0; i < 6; i++) R(124 + i * 2, B - 2, 1.1, 3.6, C.navy);
      /* the tape on its dispenser */
      F("M150.4 -42.4V-46Q150.4 -47.4 152 -47.4H166V-42.4Z", C.steel); O(159, -49.8, 5.4, "#c89a61"); O(159, -49.8, 3.8, "#e6c493"); O(159, -49.8, 2.2, C.navy);
      N.lamp(112, -132, .66, 60);
    });
  } });
})(window);
