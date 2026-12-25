/* 01 入荷: morning, high over the outskirts. The road winds to the Sanpou logistics centre; the camera goes in by dock 3. */
(function (root) {
  "use strict";
  var E = root.F2, P = root.F2P, V = E.V, S = root.F2S, M = P.M, W;
  var DUR = root.F2T.s2;
  /* the centre: front wall at z = CZ, from x = CX, CW wide, CH high, CD deep; DOCK(i) = middle of dock door i */
  var CX = 22, CZ = 132, CW = 74, CH = 17, CD = 42, DOCK = function (i) { return CX + 17 + i * 9.4; }, IN = DOCK(2);
  P.CENTRE = { x: IN, z: CZ };

  function build() {
    var r = E.rng(12), it = [], i, j;
    W = {};
    W.road = E.path(E.curve([[-60, -30], [-34, 26], [-20, 62], [-7, 96], [-6, 138], [-26, 196], [-58, 268], [-48, 360], [6, 470], [60, 620], [34, 860], [-90, 1200], [-60, 1800]], 14));
    W.lane = E.path(E.curve([[-6, 138], [-3, 112], [12, 107], [40, 107], [110, 107], [170, 118], [260, 160]], 12));
    W.river = E.path(E.curve([[-150, 40], [-104, 100], [-92, 160], [-126, 232], [-120, 310], [-190, 420], [-150, 600], [-240, 900], [-120, 1400]], 14));
    /* the truck that arrives: down the road and into the yard */
    W.come = E.path(E.curve([[-58.6, 264], [-28, 196.5], [-8.2, 139], [-3, 118], [8, 109], [26, 108], [46, 108.6], [70, 110]], 14));
    function near(p, x, z, d) { for (var k = 0; k < p.pts.length; k += 2) if (Math.abs(p.pts[k][0] - x) < d && Math.abs(p.pts[k][1] - z) < d * 1.6) return true; return false; }
    function free(x, z, m) { if (near(W.road, x, z, 6 + m)) return false; if (near(W.lane, x, z, 6 + m)) return false; if (near(W.river, x, z, 12 + m)) return false; if (x > CX - 8 - m && x < CX + CW + 12 + m && z > 92 - m && z < CZ + CD + 6 + m) return false; return true; }
    /* rice fields between river and road: a turned grid */
    W.fields = []; var fc = ["#b9ea6c", "#8fdc72", "#d8f08a", "#6fd08a", "#a3e37c"], ca = Math.cos(.16), sa = Math.sin(.16);
    for (i = 0; i < 5; i++) for (j = 0; j < 7; j++) {
      var a = -82 + i * 15.5, b = 84 + j * 17, q = [[a, b], [a + 14.3, b], [a + 14.3, b + 15.8], [a, b + 15.8]].map(function (p) { return [p[0] * ca + (p[1] - 140) * sa, 140 - p[0] * sa * .4 + (p[1] - 140) * ca]; });
      var cx = (q[0][0] + q[2][0]) / 2, cz = (q[0][1] + q[2][1]) / 2; if (near(W.road, cx, cz, 12) || near(W.river, cx, cz, 18) || cx > -14) continue;
      var c = fc[Math.floor(r() * 5)], st = []; for (var k = 1; k < 7; k++) { var u = k / 7; st.push([E.lerp(q[0][0], q[1][0], u), E.lerp(q[0][1], q[1][1], u), E.lerp(q[3][0], q[2][0], u), E.lerp(q[3][1], q[2][1], u)]); }
      W.fields.push({ q: q, c: c, st: st, d: E.mix(c, "#1f9d6d", .3) });
    }
    W.far = []; for (i = 0; i < 46; i++) { var fx = (r() - .5) * 1100, fz = 300 + r() * r() * 1100, w = 30 + r() * 60, d = 24 + r() * 50, an = (r() - .5) * .8, co = Math.cos(an), si = Math.sin(an); if (near(W.road, fx, fz, 30) || near(W.river, fx, fz, 40)) continue; W.far.push({ q: [[-w, -d], [w, -d], [w, d], [-w, d]].map(function (p) { return [fx + p[0] * co - p[1] * si, 0, fz + p[0] * si + p[1] * co]; }), c: E.mix(fc[Math.floor(r() * 5)], "#58c08c", r() * .7) }); }
    /* houses, in clusters */
    var roofs = [["#ff9a7a", "#f0745f", "#b84a72"], ["#8a86ea", "#6a63c9", "#4a3f9c"], ["#57b4ea", "#3a86c8", "#2c5a9c"], ["#4fd0b8", "#2aa59a", "#1d7382"], ["#ffcf6b", "#f0a644", "#c26a4c"]], walls = [["#ffffff", "#f3e9e4", "#b9b4e2"], ["#fff3df", "#f4dcc4", "#c2a3c4"], ["#eaf6ff", "#cfe2f6", "#9db2e4"]];
    [[-44, 214, 12], [4, 214, 14], [118, 190, 14], [-150, 250, 12], [30, 300, 18], [-20, 420, 16], [150, 330, 22], [-90, 400, 14], [110, 470, 20], [-190, 520, 16], [220, 560, 20], [20, 640, 18], [-130, 690, 18], [140, 760, 22]].forEach(function (g, gi) {
      for (var n = 0; n < g[2]; n++) { var x = g[0] + (r() - .5) * (30 + g[1] * .16), z = g[1] + (r() - .5) * (34 + g[1] * .13); if (!free(x, z, 3)) continue; var ok = true; it.forEach(function (o) { if (o.h && Math.abs(o.x - x) < 10 && Math.abs(o.z - z) < 10) ok = false; }); if (!ok) continue;
        var tall = r() < .16 && g[1] > 280; it.push({ h: 1, x: x, z: z, w: 8 + r() * 4, d: 7 + r() * 2, y: tall ? 12 + r() * 14 : 3.6 + r() * 1.6, yaw: (r() - .5) * .7 + (r() < .3 ? 1.2 : 0), wall: walls[Math.floor(r() * 3)], roof: roofs[Math.floor(r() * 5)], tall: tall }); }
    });
    /* trees: lone ones, rows along the road, and woods */
    function tree(x, z, s, kind) { it.push({ t: 1, x: x, z: z, s: s, kind: kind || (r() < .5 ? "round" : r() < .5 ? "tall" : r() < .6 ? "cedar" : "bush"), v: Math.floor(r() * 5), f: r() < .5 }); }
    for (i = 0; i < 560; i++) { var x = (r() - .5) * 560, z = 112 + Math.pow(r(), 1.5) * 760, wood = Math.sin(x * .021 + 2) * Math.sin(z * .017 + x * .006 + 1); if (wood < .12 && r() > .12) continue; if (x > -86 && x < -8 && z < 208) continue; if (!free(x, z, 3)) continue; var hit = false; it.forEach(function (o) { if (o.h && Math.abs(o.x - x) < 7 && Math.abs(o.z - z) < 7) hit = true; }); if (!hit) tree(x, z, .032 + r() * .022); }
    for (i = 0; i < 30; i++) { var p = W.road.at(60 + i * 17), sd = i % 2 ? 1 : -1; if (p[1] > 90 && !(sd > 0 && p[1] < 190)) tree(p[0] + Math.cos(p[2]) * 9 * sd, p[1] - Math.sin(p[2]) * 9 * sd, .026 + r() * .01, "round"); }
    for (i = 0; i < 40; i++) { p = W.river.at(40 + i * 15); sd = r() < .5 ? 1 : -1; if (p[1] > 60) tree(p[0] + Math.cos(p[2]) * (15 + r() * 5) * sd, p[1] - Math.sin(p[2]) * (15 + r() * 5) * sd, .02 + r() * .018, r() < .5 ? "bush" : "round"); }
    for (i = 0; i < 13; i++) tree(CX - 5, 96 + i * 6, .021 + r() * .006, "round"), tree(CX + 4 + i * 6.4, CZ + CD + 9, .032 + r() * .01, "round");
    W.soft = []; W.tufts = []; [[34, 74, 30, 9], [84, 62, 26, 8], [60, 44, 34, 8], [6, 60, 12, 8], [104, 82, 22, 6], [128, 118, 18, 9], [44, 20, 30, 7]].forEach(function (q, n) { var p = []; for (var k = 0; k < 26; k++) { var g = k / 26 * 6.2832, R = 1 + .16 * Math.sin(g * 3 + n) + .1 * Math.sin(g * 5 + n * 2); p.push([q[0] + Math.cos(g) * q[2] * R, .005, q[1] + Math.sin(g) * q[3] * R]); } W.soft.push({ p: p, c: n % 2 ? "#6fcf80" : "#59bf7c" }); });
    for (i = 0; i < 230; i++) { x = 0 + r() * 150; z = 16 + r() * 78; if (near(W.road, x, z, 7)) continue; W.tufts.push([x, z, .7 + r() * .6, i % 4 ? 0 : ["#ffffff", "#ffd95a", "#ff9d86"][i % 3]]); }
    [[8, 88, .04], [15, 82, .046], [3, 76, .036], [96, 86, .042], [104, 78, .046], [70, 74, .036], [112, 92, .038], [30, 70, .03], [84, 52, .05], [52, 40, .044]].forEach(function (q, n) { tree(q[0], q[1], q[2], n % 4 === 3 ? "tall" : n % 5 === 4 ? "bush" : "round"); });
    for (i = 0; i < 24; i++) tree(CX + 2 + i * 3.4, 92, .0125 + r() * .003, "bush");
    it.sort(function (a, b) { return b.z - a.z; }); W.items = it;
  }

  /* morning colours */
  var GR = P.GREEN, fogC = "#d3f1e4";
  function haze(d) { return E.clamp((d - 170) / 1500, 0, 1); }

  function cam(t) {
    /* x, y, z, aim x, y, z, fov */
    var k = V.tall ? CK.tall : CK.wide, c = k(t);
    var a = E.aim(c[0], c[1], c[2], c[3], c[4], c[5]); E.cam(c[0], c[1], c[2], a[0], a[1], c[6]); return c;
  }
  var CK = {
    wide: E.track([[0, 3, 54, -27, 13, 11, 236, 42], [3, 7, 51, -18, 15.5, 11, 236, 42], [5.5, 15, 43, 4, 22, 9, 214, 42], [6.9, 32, 23, 60, 41, 6, 190, 42], [7.8, IN - .6, 6, 108, IN, 3, 190, 42], [8.4, IN, 3.1, 129.4, IN, 3, 190, 42]]),
    tall: E.track([[0, 55, 56, -78, 57, 20, 150, 42], [3, 56, 53, -66, 57.6, 20, 150, 42], [5.5, 56.5, 44, -28, 58, 17, 160, 42], [6.9, 57.6, 21, 54, 58, 6, 180, 42], [7.8, IN - .3, 6, 108, IN, 3, 190, 42], [8.4, IN, 3.1, 129.4, IN, 3, 190, 42]])
  };

  function centre(t) {
    P.L.fog = fogC; P.L.amt = 0; var i, f;
    /* yard */
    E.poly([[CX - 3, .02, 95], [CX + CW + 9, .02, 95], [CX + CW + 9, .02, CZ + 2], [CX - 3, .02, CZ + 2]], "#dfe6f3"); E.poly([[CX - 3, .03, 95], [CX + CW + 9, .03, 95], [CX + CW + 9, .03, 101], [CX - 3, .03, 101]], "#cfd8ec");
    var ln = []; for (i = 0; i < 7; i++) { var x = DOCK(i) - 4.7; if (i < 7) ln.push([[x - .14, .04, 114], [x + .14, .04, 114], [x + .14, .04, CZ], [x - .14, .04, CZ]]); } E.polys(ln, "#ffffff");
    E.polys([[[24, .04, 104], [31, .04, 104], [31, .04, 104.5], [24, .04, 104.5]], [[31, .04, 102.8], [33.4, .04, 104.25], [31, .04, 105.7]]], "#ffffff");
    /* its shadow lies to the right and back */
    E.ctx.globalAlpha = .3; E.poly([[CX + CW, .03, CZ], [CX + CW + 12, .03, CZ + 12], [CX + CW + 12, .03, CZ + CD + 8], [CX + CW, .03, CZ + CD]], "#1b5a7a"); E.ctx.globalAlpha = 1;
    /* the hall */
    var b = P.solid(CX, 0, CZ, CW, CH, CD, M.white), F = b.front, T = b.top;
    if (T.seen()) {
      T.rect(0, 0, CW, .8, "#cfdcf6"); T.rect(0, 0, .8, CD, "#dbe6fb"); T.rect(CW - .8, 0, .8, CD, "#dbe6fb"); T.rect(0, CD - .8, CW, .8, "#cfdcf6");
      for (i = 0; i < 8; i++) { T.rect(6 + i * 8.4, 5, 3.4, CD - 11, "#cbdcf8"); T.rects([[6.3 + i * 8.4, 5.4, 2.8, 9], [6.3 + i * 8.4, 15, 2.8, 9], [6.3 + i * 8.4, 24.6, 2.8, 10.6]], "#8cc8f3"); T.poly([[6.3 + i * 8.4, 20], [6.3 + i * 8.4, 15], [9.1 + i * 8.4, 15], [9.1 + i * 8.4, 17]], "#d3efff"); }
      [[60, 34], [52, 35], [28, 35], [36, 34.5]].forEach(function (p) { P.solid(CX + p[0], CH, CZ + p[1], 4.4, 1.7, 2.6, M.steel); });
    }
    if (F.seen()) {
      var lit = P.faceTone(M.white, F);
      for (i = 1; i < 26; i++) F.rect(i * CW / 26 - .05, 0, .1, CH, "#dfe6f7");
      F.rect(0, CH - 1, CW, 1, "#2550a8"); F.rect(0, CH - 1.5, CW, .5, M.verm[1]);
      /* the name, centred on the wall */
      F.textC("三豊運輸 物流センター", CW / 2, 9.1, 5.1, "#1d3f92", .32);
      /* office at the left end */
      F.rect(1.4, .6, 9.4, 7, "#2f62b8"); for (i = 0; i < 4; i++) F.rects([[1.8 + i * 2.25, 1, 1.95, 2.8], [1.8 + i * 2.25, 4.3, 1.95, 2.9]], i % 2 ? "#7fd0f0" : "#9fe0f8"); F.poly([[1.8, 3], [1.8, 1], [3.75, 1], [3.75, 3.8], [2.6, 3.8]], "#d6f6ff"); F.rect(6.3, .6, 1.95, 3.2, "#1a3480"); F.rect(1, 7.6, 10.2, .7, M.verm[1]);
      /* docks */
      F.rect(12.4, 6.2, CW - 13.4, .75, "#2550a8"); F.rect(12.4, 5.85, CW - 13.4, .35, "#a9bdec");
      for (i = 0; i < 6; i++) {
        var x0 = DOCK(i) - CX; F.rect(x0 - 2.5, .4, 5, 5.2, "#2b3a86"); F.rect(x0 - 1.95, 1, 3.9, 4.1, i === 2 ? "#2a2468" : "#eef3ff");
        if (i !== 2) for (var k = 1; k < 6; k++) F.rect(x0 - 1.95, 1 + k * .68, 3.9, .09, "#b9c6ec");
        F.rects([[x0 - 2.5, .4, .3, 1.6], [x0 + 2.2, .4, .3, 1.6]], "#ffc53d"); F.rect(x0 - .6, 5.15, 1.2, .3, i === 2 ? "#7dffb1" : "#ff7a5e");
      }
      /* through the open door: the hall inside */
      inside(F, IN - CX);
    }
    /* canopy over the docks */
    P.solid(CX + 12.4, 6.5, CZ - 3, CW - 13.4, .4, 3, M.navy);
  }
  /* what is seen through dock 3 while the camera comes to it: it becomes the first picture of scene 02 */
  function inside(F, x0) {
    var c = E.ctx; F.rect(x0 - 1.95, 1, 3.9, 4.1, "#2a2468"); F.poly([[x0 - 1.95, 1], [x0 + 1.95, 1], [x0 + 1.1, 1.9], [x0 - 1.1, 1.9]], "#4b3fa0"); F.rect(x0 - 1.1, 1.9, 2.2, 2.3, "#352c80");
    F.rects([[x0 - .95, 2, .5, 2], [x0 + .45, 2, .5, 2]], "#5a4fc0"); F.poly([[x0 - .5, 4.2], [x0 + .1, 4.2], [x0 + .7, 1.6], [x0 - .5, 1.6]], "rgba(255,226,150,.28)");
  }

  S.s1 = function (t) {
    if (!W) build(); var c = E.ctx, i; P.L.sun = [-.55, .68, -.48]; P.L.amt = 0; P.L.fog = fogC;
    var K = cam(t), hz = E.horizon(), par = E.C.yaw * E.C.f, zoom = E.smooth(t, 5.4, 8.2);
    /* sky */
    c.fillStyle = E.vgrad(hz - 620, hz + 6, [[0, "#3fb4ea"], [.45, "#86dcee"], [.78, "#c9f2e6"], [1, "#fff0cf"]]); c.fillRect(0, 0, V.W, Math.max(0, hz + 8));
    var sx = V.tall ? V.W * .2 : V.W * .3; E.glow(sx - par, hz - 200, 640, "#fff6cf", .75);
    c.fillStyle = "#fffbe6"; c.beginPath(); c.arc(sx - par, hz - 210, 46, 0, 7); c.fill();
    var cp = ["#ffffff", "#dcf2fb", "#b5dff2"], dr = t * 3.2;
    var CL = V.tall ? [[80, -330, .5, 1], [590, -430, .6, 2], [560, -150, .3, 3]] : [[1470, -66, .5, 1], [1730, -168, .66, 2], [820, -84, .36, 3], [90, -52, .4, 7]];
    CL.forEach(function (q) { E.stamp(P.cloud(q[3], cp), q[0] - par * .9 + dr * (1 + q[2]), hz + q[1], q[2]); });
    (V.tall ? [[.06, -120, 170, 10], [.7, -330, 190, 10]] : [[.05, -150, 210, 12], [.12, -128, 120, 9], [.7, -236, 260, 12], [.78, -214, 130, 9]]).forEach(function (q) { P.streak(q[0] * V.W - par * .9 + dr * 2, hz + q[1], q[2], q[3], "#ffffff", .75); });
    /* Fuji and the ridges */
    var fx = V.tall ? .5 : .56; E.stamp(P.fuji("morn", ["#8fbdf0", "#6f97dd", "#ffffff", "#cfe0fb", "#d8f3e6"]), V.W * fx - par, hz + 22, V.tall ? .42 : .56);
    P.ridge(hz + 14, 86, par * 1 + 400, "#a5d9e2", 3, 0, hz + 40); P.ridge(hz + 16, 58, par + 1200, "#7fcbc8", 5, 4, hz + 40); P.ridge(hz + 12, 34, par + 300, "#62c0a8", 8, 7, hz + 60); P.ridge(hz + 30, 30, par * 1.1 + 2300, "#86d4a8", 4, 9, hz + 70);
    /* ground */
    c.fillStyle = E.vgrad(hz + 8, 1080, [[0, "#a6e2b0"], [.12, "#84d594"], [.4, "#5fc47d"], [1, "#33a26c"]]); c.fillRect(0, hz + 26, V.W, 1080 - hz);
    E.C.near = 1; W.far.forEach(function (f) { E.poly(f.q, f.c); });
    W.fields.forEach(function (f) { var a = f.q[0], b = f.q[2]; if (!P.onScreen((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1]) / 2 + 12)) return; E.poly(f.q.map(function (p) { return [p[0], .01, p[1]]; }), f.c); E.polys(f.st.map(function (s) { return [[s[0] - .22, .02, s[1]], [s[0] + .22, .02, s[1]], [s[2] + .22, .02, s[3]], [s[2] - .22, .02, s[3]]]; }), f.d); });
    E.ribbon(W.river.pts, 11.5, .01, "#d9f0b0"); E.ribbon(W.river.pts, 9.6, .02, "#39b7dd"); E.ribbon(W.river.pts, 3.4, .03, "#5fd0ea", -4.4);
    for (i = 0; i < 46; i++) { var s0 = E.mod(i * 23 + t * 5, W.river.len), p = W.river.at(s0), o = Math.sin(i * 7.3) * 6.5; E.line3([[p[0] + o, .05, p[1] - 1.2], [p[0] + o + 3.2, .05, p[1] - 1.2]], "#e6fbff", .34, 1); }
    [[W.lane, 4.6], [W.road, 5]].forEach(function (q) { E.ribbon(q[0].pts, q[1] + 1.5, .03, "#c4ead0"); E.ribbon(q[0].pts, q[1], .04, "#6f7fc4"); });
    [[W.lane, 4.6], [W.road, 5]].forEach(function (q) { E.ribbon(q[0].pts, q[1] - .1, .045, "#7887cc"); E.ribbon(q[0].pts, .14, .05, "#eef2ff", q[1] - .7); E.ribbon(q[0].pts, .14, .05, "#eef2ff", -q[1] + .7); });
    [W.lane, W.road].forEach(function (q, w) { var l = [], n = Math.min(110, q.len / 9); for (var k = w ? 0 : 4; k < n; k++) { var a = q.raw(k * 9), b = q.raw(k * 9 + 4.4), h = Math.atan2(b[0] - a[0], b[1] - a[1]), nx = Math.cos(h) * .17, nz = -Math.sin(h) * .17; l.push([[a[0] - nx, .06, a[1] - nz], [a[0] + nx, .06, a[1] + nz], [b[0] + nx, .06, b[1] + nz], [b[0] - nx, .06, b[1] - nz]]); } E.polys(l, "#fff3c4"); });
    W.soft.forEach(function (q) { E.poly(q.p, q.c); });
    W.tufts.forEach(function (q) { var v = E.proj(q[0], 0, q[1]); if (v[2] < 4 || v[0] < -40 || v[0] > V.W + 40 || v[1] > 1130) return; var k = v[3] * q[2]; if (q[3]) { c.fillStyle = q[3]; c.beginPath(); [[0, 0, .3], [.9, -.3, .24], [.4, .5, .28]].forEach(function (a) { c.moveTo(v[0] + k * (a[0] + a[2]), v[1] + k * a[1]); c.arc(v[0] + k * a[0], v[1] + k * a[1], k * a[2], 0, 7); }); c.fill(); } else { c.strokeStyle = "#1f8f63"; c.lineWidth = Math.max(1.4, k * .17); c.lineCap = "round"; c.beginPath(); c.moveTo(v[0] - k * .5, v[1] - k * .6); c.quadraticCurveTo(v[0] - k * .3, v[1] - k * .1, v[0], v[1]); c.quadraticCurveTo(v[0] + k * .05, v[1] - k * .4, v[0] + k * .1, v[1] - k * .9); c.moveTo(v[0], v[1]); c.quadraticCurveTo(v[0] + k * .4, v[1] - k * .2, v[0] + k * .6, v[1] - k * .55); c.stroke(); } });
    /* air over the far ground */
    c.fillStyle = E.vgrad(hz - 40, hz + 210, [[0, E.rgba("#eafaea", 0)], [.24, E.rgba("#e2f7e8", .62)], [.5, E.rgba("#d3f1e4", .3)], [1, E.rgba("#d3f1e4", 0)]]); c.fillRect(0, hz - 40, V.W, 252);

    /* everything that stands, far to near */
    var mv = [], run = function (path, s, sp, back, off) { var L = path.len, d = E.mod(s + (back ? -1 : 1) * sp * t, L), q = path.at(d, 4), h = q[2] + (back ? Math.PI : 0), o = off || 2.3; return { x: q[0] - Math.cos(h) * o, z: q[1] + Math.sin(h) * o, yaw: h }; };
    [[330, 11, false], [560, 11, true], [900, 12, false], [250, 11, true], [760, 12, true]].forEach(function (a) { var q = run(W.road, a[0], a[1], a[2]); q.lod = 2; mv.push(q); });
    [[210, 9, true], [120, 9, false], [300, 9, false]].forEach(function (a, n) { var q = run(W.lane, a[0], a[1], a[2]); if (q.x > 96) { q.lod = 1; mv.push(q); } });
    /* THE truck: comes at road speed, brakes into the yard, stops */
    var u = t / 6.6, dist = 34 + 136 * (u < 1 ? u * (2 - u) * .62 + E.smooth(u, 0, 1) * .38 : 1), q = W.come.at(dist, 3); mv.push({ x: q[0], z: q[1], yaw: q[2], lod: 0, roll: dist / .5 });
    [0, 1, 3, 5].forEach(function (d) { mv.push({ x: DOCK(d), z: CZ - 5.2, yaw: Math.PI, lod: 1 }); });
    mv.push({ centre: 1, z: CZ + 1 }); mv.push({ x: CX + CW + 3.5, z: 112, yaw: -.1, lod: 1 }); mv.sort(function (a, b) { return b.z - a.z; });
    var j = 0, it = W.items, thing = function (m) {
      if (m.centre) { centre(t); P.L.amt = 0; return; }
      var d = m.z - E.C.z; if (d < 9 || !P.onScreen(m.x, m.z, 8)) return; P.L.amt = haze(d) * .8; P.truck(m.x, m.z, m.yaw, { lod: m.lod, roll: m.roll, shadowCol: "#1b4a7a", shadowA: .36 }); P.L.amt = 0;
    };
    for (i = 0; i < it.length; i++) {
      var o = it[i]; while (j < mv.length && mv[j].z >= o.z) thing(mv[j++]);
      var d = o.z - E.C.z; if (d < 14 || !P.onScreen(o.x, o.z, o.h ? 9 : 7)) continue; if (d < 24) c.globalAlpha = (d - 14) / 10; var hq = haze(d);
      if (o.h) { P.L.amt = hq * .85; if (o.tall) P.block(o.x, o.z, o.w, o.d, o.y, o.yaw * .5, o.wall, {}); else P.house(o.x, o.z, o.w, o.d, o.y, o.yaw, o.wall, o.roof, d > 330 ? 1 : 0); P.L.amt = 0; }
      else { if (d < 300) { var g = E.proj(o.x, 0, o.z), R = o.s * 90 * g[3]; c.globalAlpha = d < 24 ? 0 : .22; c.fillStyle = "#0c5a5c"; c.beginPath(); c.ellipse(g[0] + R * .5, g[1] + 1, R * 1.05, R * .3, 0, 0, 7); c.fill(); c.globalAlpha = d < 24 ? (d - 14) / 10 : 1; } E.stand(P.tree(o.kind, d > 520 ? GR.far : d > 230 ? GR.mid : GR.near, o.v), o.x, 0, o.z, o.s, false); c.globalAlpha = 1; }
    }
    while (j < mv.length) thing(mv[j++]);

    /* birds, one small flock, high on the right */
    /* dark leaves close to the lens frame the lower corners; they leave the picture as the camera goes */
    var g0 = zoom * 900, dk = GR.deep, sw = Math.sin(t * .8) * 3, y0 = 1096 + g0 * .5;
    if (g0 < 860) {
      var L = V.tall ? [[-30, 0, 1.15, "round", 1], [70, 40, .8, "bush", 2]] : [[40, 60, 1.9, "round", 1], [250, 70, 1.25, "bush", 2], [-40, 90, 1.7, "cedar", 3]], RR = V.tall ? [[30, 20, 1.05, "round", 4], [-60, 60, .8, "bush", 5]] : [[20, 120, 1.75, "round", 4], [-190, 90, 1.3, "bush", 5], [-60, 60, 1.05, "bush", 6]];
      L.forEach(function (q, n) { E.stamp(P.tree(q[3], dk, q[4]), q[0] - g0 + sw * (n + 1) * .5 - t * 5, y0 + q[1], q[2]); }); RR.forEach(function (q, n) { E.stamp(P.tree(q[3], dk, q[4]), V.W + q[0] + g0 + sw * (n + 1) * .5 - t * 5, y0 + q[1], q[2]); });
    }
    /* into the dark of the hall */
    var dkn = E.smooth(t, 8.02, DUR); if (dkn > 0) { c.globalAlpha = dkn; c.fillStyle = "#2a2468"; c.fillRect(0, 0, V.W, 1080); c.globalAlpha = 1; }
  };
})(window);
