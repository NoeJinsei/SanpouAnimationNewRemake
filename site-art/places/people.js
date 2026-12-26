/* Pictures for the pages about the company: the exit sign of 板橋, a picture for recruiting, two for safety, one for the company's story, the og-image. No people in them. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, M = K.MAT, P = root.PLACES, mix = E.mix, R = E.rect, X = root.GIVEN, S = X.s1, T3 = X.s3, B = X.sanpou, AIR = "#a4c6e2", GREEN = "#006247";
  P.GOLD = ["#4d9fd8", "#8cc8e6", "#cfe5de", "#f6e6bd", "#ffd6a0"];
  /* letters that the film's outlines lack: the site's own font, loaded by page.html */
  function say(t, x, y, size, col, track, weight) { var g = E.ctx; g.save(); g.font = (weight || 700) + " " + size + "px 'Noto Sans JP'"; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.letterSpacing = (track || 0) + "px"; g.fillText(t, x + (track || 0) / 2, y); g.restore(); }
  /* the film's expressway k times as large, its tyre line on y; d = the way driven (everything on it repeats after 960). lampAt = where the lamps stand */
  P.road = function (v, y, k, d, lampAt, lampK) {
    var a = v.x0 / k - 20, b = v.x1 / k + 20, x;
    E.at(0, y - 860 * k, k, 0, function () {
      E.ctx.translate(-d, 0); T3.carriageway({ l: a + d, r: b + d });
      if (lampAt !== undefined) for (x = Math.floor((a + d - 200) / 960) * 960 + lampAt; x < b + d + 200; x += 960) E.at(x, 796, lampK || 1, 0, function () { E.at(0, -796, 1, 0, T3.lamp); });
      K.deck(a + d, b + d, { rail: false }); for (x = Math.floor((a + d) / 120) * 120; x < b + d; x += 120) R(x, 843, 52, 3.4, C.roadLine);
    });
  };

  /* 「板橋 出口」: the film's green board, our truck passing it */
  P.add("itabashi-exit", { cuts: { wide: [0, 0, 1500, 1000] }, draw: function (v) {
    P.sky(v, 640, P.DEEP, -80); K.cloud(930, 190, 330, 1); K.farRow(-60, 1560, 680, 150, 360, [mix("#8db4df", "#ffffff", .16), mix("#789fd0", "#ffffff", .12)], 21);
    S.row([[-40, 150, 300, "flats", "cream", "tank", 3], [120, 118, 380, "ribbon", "pale", "plant", 6], [262, 160, 270, "flats", "clay", "stair", 9], [440, 130, 330, "offices", "sage", "step", 4], [600, 164, 250, "flats", "cream", "drum", 12], [790, 126, 400, "glass", "slate", "plant", 7], [940, 158, 300, "flats", "sage", "cube", 5], [1120, 128, 440, "ribbon", "pale", "mast", 8], [1270, 160, 330, "flats", "clay", "tank", 2], [1440, 120, 390, "offices", "slate", "plant", 11]], 720, AIR, .18);
    P.full(v, 660, 80, P.BANK); for (var i = 0, x = -20; x < 1540; x += 80 + (i * 41) % 70) K.tree(x, 706, 52 + (i * 7) % 26, i++ % 9);
    P.road(v, 850, 1.75, 0); P.full(v, 958, 60, P.BANK); for (i = 0; i < 6; i++) K.hedge(-80 + i * 290, 170 + i * 290, 1004, 40, i + 3, i % 3);
    /* the board hangs over the left lane from a post beyond the barrier */
    var p = mix(C.concS, C.concD, .3), px = 112, by = 150, bw = 560, bh = 236;
    R(px, 118, 34, 590, p); R(px, 118, 11, 590, C.conc); R(px + 26, 118, 8, 590, C.concD); R(px - 4, 108, 42, 12, C.concS, 4);
    [198, 318].forEach(function (y) { R(px + 34, y, 70, 18, p); R(px + 34, y, 70, 6, C.conc); });
    R(px + 82, by + 8, bw, bh, mix(GREEN, C.ink, .45), 16); R(px + 74, by, bw, bh, C.white, 16); R(px + 81, by + 7, bw - 14, bh - 14, GREEN, 10);
    say("板橋 出口", px + 74 + bw * .615, by + 92, 82, C.white, 6); say("Itabashi Exit", px + 74 + bw * .615, by + 176, 38, C.white, 1, 500);
    /* the arrow to the left lane */
    E.at(px + 74 + 80, by + 122, .94, -Math.PI / 4, function () { E.poly([[0, -66], [40, -14], [14, -14], [14, 62], [-14, 62], [-14, -14], [-40, -14]], C.white); });
    P.truck(560, 850, 1.75, { dist: 30 });
  } });

  /* the drive in the first light: our truck large at the left, the open road before it. The same drawing is the loop "drive": L seconds, the road goes D units, the near land LAND of the picture's own */
  var L = P.DRIVELOOP = 10, D = 1920, KT = 2.4, LAND = 1980;
  function drive(v) {
    var f = v.t / L, y = 852, d = D * f, z = LAND * f, i, x, n, g = E.ctx, TAU = Math.PI * 2;
    P.sky(v, 600, P.GOLD, -60); g.save(); E.glow(1180, 500, 520, "#ffe9b8", .85); E.circ(1180, 500, 58, "#fff6da"); g.restore();
    [[830, 232, 260, 1, 0], [1190, 164, 300, 3, .4], [130, 176, 210, 2, .7]].forEach(function (q) { K.cloud(q[0] + 5 * Math.sin(TAU * (f + q[4])), q[1] + (v.cut === "low" ? 150 : 0), q[2], q[3], "gold"); });
    S.range([[-60, 560, 0], [120, 470, 1, .4], [320, 520, 2, .5], [520, 548, 0], [700, 500, 1, .36], [900, 552, 0], [1080, 566, 0], [1330, 486, 1, .4], [1560, 540, 0]], 640, "#a9b4dc", "#8c9acd");
    K.ridge(-80, 900, 640, 74, "#7fa6a8", 5, "gold", true); K.ridge(700, 1600, 640, 60, "#7fa6a8", 12, "gold", true);
    P.full(v, 606, 60, "#b9c884"); P.full(v, 606, 4, "#e9e2a0"); P.full(v, 630, 40, "#96b96e"); P.full(v, 630, 4, "#cfd98e");
    /* the near land goes by, everything on it twice: at its place and one LAND further */
    for (n = -1; n < 3; n++) E.at(n * LAND - z, 0, 1, 0, function () {
      if ((n + 1) * LAND - z < v.x0 - 200 || n * LAND - z > v.x1 + 200) return;
      [[70, 40, 2], [150, 58, 0], [420, 34, 4], [760, 62, 1], [860, 46, 3], [1010, 30, 5], [1330, 54, 0], [1420, 40, 2], [1700, 60, 4], [1800, 44, 1], [1930, 34, 7]].forEach(function (q) { K.tree(q[0], 664, q[1], q[2], "gold"); });
      K.house(520, 660, 150, 86, 2, { air: "#f1d6b6", t: .14 }); K.house(1130, 660, 130, 74, 5, { air: "#f1d6b6", t: .14 }); K.conifer(690, 662, 120, 0, "gold"); K.conifer(1560, 662, 140, 1, "gold");
      [[200, 380, 26], [900, 1080, 24], [1480, 1690, 28]].forEach(function (q, i) { K.hedge(q[0], q[1], 668, q[2], i + 5, i % 3, "gold"); });
    });
    P.road(v, y, KT, d, v.cut === "low" ? undefined : 560, .9); 
    P.truck(104, y, KT, { dist: Math.PI * 2 * K.truck.R * KT * Math.round(D / (Math.PI * 2 * K.truck.R)) * f, light: "gold", heave: .5 * Math.sin(TAU * 3 * f), pitch: .16 * Math.sin(TAU * 2 * f + 1), sway: 9, beam: .5 });
  }
  P.drive = drive; P.add("recruit", { cuts: { wide: [0, 0, 1500, 1000], low: [0, 200, 1500, 750] }, draw: drive });

  /* safety 1: the truck stands before the crossing, in the quarter of the school */
  P.add("safety-crossing", { cuts: { wide: [0, 0, 1500, 1000] }, draw: function (v) {
    P.sky(v, 620, P.DEEP, -60); K.cloud(240, 200, 300, 0); K.cloud(1080, 150, 220, 2);
    K.farRow(-60, 1560, 640, 90, 230, [mix("#8db4df", "#ffffff", .18), mix("#789fd0", "#ffffff", .14)], 8); P.full(v, 620, 120, P.BANK);
    for (var i = 0, x = -30; x < 1540; x += 84 + (i * 41) % 70) K.tree(x, 690, 44 + (i * 7) % 26, i++ % 9);
    E.at(600, 690, 1.9, 0, function () { S.school(0, 0); });
    [[-30, 170, 140, 3], [170, 160, 132, 7], [360, 176, 146, 12], [1330, 172, 140, 5]].forEach(function (q) { S.home(q[0], 700, q[1], q[2], q[3], { air: AIR, t: .05 }); });
    K.tree(1300, 706, 78, 1); S.cherry(560, 706, 74, 0); K.hedge(620, 1290, 708, 40, 4, 0);
    P.path(v, 704, 30); P.full(v, 734, 10, C.conc); P.full(v, 744, 5, C.concD); P.full(v, 749, 130, C.road); P.full(v, 749, 4, C.roadEdge); P.full(v, 872, 6, C.conc); P.full(v, 878, 6, C.concD); P.full(v, 884, 130, P.BANK); P.path(v, 884, 34); P.green(v, 922, 1010); for (i = 0; i < 6; i++) K.hedge(-60 + i * 280, 150 + i * 280, 980, 42, i + 8, i % 3); 
    R(862, 756, 13, 112, C.roadLine); for (x = 930; x < 1190; x += 44) R(x, 756, 24, 112, C.roadLine);
    /* the signal on its arm: red is the right lamp */
    var p = mix(C.concS, C.concD, .3), s = 1236; R(s, 330, 18, 376, p); R(s, 330, 6, 376, C.conc); R(s + 13, 330, 5, 376, C.concD); R(s - 5, 696, 28, 12, C.concD, 2); R(s - 210, 350, 212, 9, p); R(s - 210, 350, 212, 3, C.conc);
    R(s - 226, 326, 158, 58, C.navy, 16); R(s - 226, 326, 158, 6, B.T.navyL, [16, 16, 0, 0]); [["#2f6d6a", 0], ["#7a6a3e", 1], [C.ver, 2]].forEach(function (q) { var cx = s - 197 + q[1] * 50, cy = 357; if (q[1] === 2) E.circ(cx, cy, 24, E.rgba(C.ver, .3)); E.circ(cx, cy, 18, q[0]); if (q[1] === 2) E.circ(cx - 5, cy - 6, 6, "#ffc0a4"); R(cx - 20, cy - 24, 40, 7, C.navyS, [6, 6, 0, 0]); });
    P.truck(290, 846, 1.86, { dist: 12, brake: 1, pitch: .4 });
  } });

  /* safety 2: the look over the truck before the day begins: chocks at its wheel, the lamp and the hammer, the sheet with its ticks on the wall */
  P.add("safety-check", { cuts: { wide: [0, 0, 1500, 1000] }, draw: function (v) {
    var y = 830, i, x, k = 2.72, H = B.H;
    P.full(v, 0, y, H.wall); P.full(v, 170, y - 170, H.low); P.full(v, 0, 40, C.navy); P.full(v, 0, 8, B.T.navyL); P.full(v, 40, 15, C.ver); P.full(v, 55, 9, H.shade);
    P.full(v, 170, 26, C.steel); P.full(v, 170, 8, C.steelL); P.full(v, 190, 6, C.navy); P.full(v, 196, 34, H.under); P.full(v, y - 84, 84, H.base); P.full(v, y - 84, 7, H.baseL);
    /* a gate with its shutter down, and the lamps under the canopy */
    E.at(330, y, 3.7, 0, function () { R(-7, -154, 164, 154, C.navy); K.sanpou.shutter(); }); [760, 1080, 1400].forEach(function (x) { R(x - 30, 196, 60, 10, C.navy, 2); R(x - 22, 205, 44, 9, "#fff2c8", 3); });
    /* the sheet: six lines, each with its tick */
    R(1236, 292, 176, 232, C.navy, 6); R(1246, 302, 156, 212, C.boxL, 2); R(1262, 322, 124, 178, C.white); R(1300, 312, 48, 16, C.steel, 4); for (i = 0; i < 6; i++) { R(1296, 346 + i * 25, 76, 7, H.shade, 2); E.line([[1273, 349 + i * 25], [1278, 354 + i * 25], [1286, 342 + i * 25]], C.tree, 4); }
    R(1186, 596, 40, 116, C.ver, [10, 10, 5, 5]); R(1196, 580, 20, 18, C.navy, 3); R(1190, 636, 32, 34, C.white, 2); E.line("M1216 590Q1242 600 1236 660", C.navy, 7); /* extinguisher */
    P.full(v, y, 180, C.road); P.full(v, y, 7, C.conc); P.full(v, y + 7, 4, C.roadEdge); R(20, y + 108, 1460, 9, mix(C.roadLine, C.road, .15));
    P.truck(250, y + 44, k, { dist: 0 });
    /* chocks at the front wheel, cones, the tool case with hammer and lamp */
    var wx = 250 + k * 232, g = y + 44; P.chock = function (x, d) { E.at(x, g, 1, 0, function () { E.poly([[0, 0], [58, 0], [58, -10], [16, -44], [0, -44]], C.fork); E.poly([[0, 0], [58, 0], [58, -9], [0, -9]], C.forkS); R(4, -34, 9, 20, C.navy); }, d); };
    [[1150, 0], [1240, 1]].forEach(function (q) { x = q[0] + 60; });
    E.at(1262, g + 6, 1, 0, function () { R(-6, -3, 170, 8, E.rgba(C.ink, .25), 4); R(0, -64, 156, 64, C.steel, 6); R(0, -64, 156, 9, C.steelL, [6, 6, 0, 0]); R(0, -36, 156, 6, C.navy); R(60, -42, 36, 18, C.warm, 3); E.line("M50 -64V-80H106V-64", C.navy, 8); });
    [1100].forEach(function (x) { E.at(x + 60, g + 26, 1, 0, function () { R(-46, -10, 92, 11, C.ver, 3); E.poly([[-32, -10], [32, -10], [9, -112], [-9, -112]], C.ver); E.poly([[-25, -42], [25, -42], [19, -68], [-19, -68]], C.white); E.poly([[14, -10], [32, -10], [9, -112], [3, -112]], E.rgba(C.navy, .16)); }); });
    P.wheelAt = wx;
  } });

  /* the company's story: the old cherry tree beside the office, one of our trucks setting out */
  P.add("story", { cuts: { tall: [0, 0, 1000, 1250], wide: [-452, 246, 1506, 1004] }, draw: function (v) {
    var y = 1010, k = 2; P.sky(v, 900, P.DEEP, 0); K.cloud(600, 352, 330, 1); K.cloud(-250, 420, 260, 3); K.cloud(980, 470, 230, 0);
    K.farRow(-520, 1300, 940, 130, 330, [mix("#8db4df", "#ffffff", .2), mix("#789fd0", "#ffffff", .16)], 8);
    S.row([[-480, 130, 330, "offices", "sage", "step", 4], [-320, 170, 380, "flats", "clay", "tank", 9], [-120, 130, 300, "offices", "pale", "plant", 6], [960, 170, 430, "flats", "cream", "stair", 5], [1150, 130, 350, "ribbon", "slate", "step", 7]], 1000, AIR, .2);
    P.full(v, 930, 330, P.BANK); for (var i = 0, x = -470; x < 1300; x += 110 + (i * 41) % 70) K.tree(x, 1008, 66 + (i * 7) % 28, i++ % 9);
    var art = E.art("pl-st", [1192, -380, 640, 420], k * 1.02, function () { K.sanpou.front(0, 0, 1192, 1832); });
    E.clip("M" + (430 + 232 * k) + " " + (y - 262 * k) + "H" + (430 + 636 * k) + "V" + y + "H" + (430 + 232 * k) + "Z", function () { E.at(430, y, k, 0, function () { E.at(75 - 1200, 0, 1, 0, function () { K.sanpou.hall(0, 0); }); K.sanpou.hallNear(0, 345, 0); }); });
    E.put(art, 430 - 1200 * k, y, k); 
    P.full(v, y, 116, C.road); P.full(v, y, 8, C.conc); P.full(v, y + 8, 4, C.roadEdge); R(430, y + 24, 0, 0, C.white); P.full(v, y + 112, 16, C.conc); P.full(v, y + 124, 6, C.concD); P.path(v, y + 130, 50); P.green(v, y + 180, 1300);
    [[-520, -330], [-300, 60], [60, 300], [420, 560], [700, 960], [1080, 1300]].forEach(function (q, i) { K.hedge(q[0], q[1], y + 238, 46, i + 4, i % 3); });
    S.cherry(210, y + 2, 212, 0); S.cherry(-190, y + 2, 120, 2);
    P.truck(64, y + 58, 1.62, { dist: 20 });
  } });

  /* the picture that other sites show beside a link to ours: legible at 300 px wide, everything that matters inside the middle square */
  P.add("og", { cuts: { og: [0, 0, 1200, 630] }, draw: function (v) {
    P.sky(v, 440, P.DEEP, -60); K.cloud(60, 130, 240, 1); K.cloud(960, 110, 210, 3); K.fuji(860, 446, 1080, 330);
    K.farRow(-40, 420, 446, 60, 190, [mix("#8db4df", "#ffffff", .14), mix("#789fd0", "#ffffff", .1)], 8);
    S.row([[-20, 84, 160, "flats", "cream", "tank", 3], [72, 70, 224, "offices", "sage", "plant", 6], [150, 90, 180, "flats", "clay", "stair", 9], [250, 72, 130, "ribbon", "pale", "step", 4]], 456, AIR, .14); K.ridge(300, 1300, 456, 34, mix("#4e9683", AIR, .3), 5, "day", true);
    P.full(v, 440, 40, mix(P.BANK, AIR, .1)); for (var i = 0, x = -10; x < 1220; x += 62 + (i * 41) % 60) K.tree(x, 458, 20 + (i * 7) % 14, i++ % 9);
    P.road(v, 560, 1.5, 0); P.truck(330, 560, 1.86, { dist: 24 });
  } });
})(window);
