/* 05 地域とともに: Tokyo Bay late in the day. We come down out of the cloud and stay: everything here repeats every T.loop s. */
(function (root) {
  "use strict";
  var E = root.F2, P = root.F2P, V = E.V, S = root.F2S, M = P.M, T = root.F2T, W, LP = T.loop, TAU = Math.PI * 2;
  var FOG = "#ffd2a4";
  /* the bridge: through (BX, BZ), turned by BA; deck at BH */
  var BX = 30, BZ = 132, BA = -.6, BH = 21, BL = 640, UX = Math.cos(BA), UZ = -Math.sin(BA), DECK = 13;
  function br(a, y, o) { return [BX + UX * a + (-UZ) * (o || 0), y, BZ + UZ * a + UX * (o || 0)]; }  /* a along, o across (away from us) */

  function build() {
    var r = E.rng(33), i; W = { b: [], glit: [], rip: [] };
    var mats = [["#ffd0a0", "#b48fd6", "#7f79d6"], ["#ffe4bd", "#b7a6e4", "#9a94e6"], ["#ffbd98", "#9474ca", "#6a62c4"], ["#ffe9cf", "#c3b2ea", "#a7a0ec"], ["#ffc48e", "#8a78d0", "#5d5cbe"]];
    /* three rows of city; low in front of the Tower, tall away from it */
    [[455, 36, 14, 40, 0], [540, 30, 34, 78, 1], [660, 26, 60, 132, 2]].forEach(function (row) {
      var x = -row[0] * .95; while (x < row[0] * .95) {
        var w = 15 + r() * 20, gap = 1 + r() * (row[4] ? 14 : 8), k = .5 + .5 * Math.sin(x * .013 + row[4] * 2.1), h = row[2] + (row[3] - row[2]) * (r() * .5 + k * .5), near = Math.abs(x + w / 2 - 82) < 58; if (!row[4] && x + w > 21 && x < 93) { x = 94; continue; } if (near) h *= row[4] === 0 ? .55 : .42; if (Math.abs(x + 150) < 90 && row[4]) h *= .6;
        W.b.push({ x: x + w / 2, z: row[0] + r() * 26, w: w, d: 16 + r() * 12, h: h, m: mats[Math.floor(r() * 5)], win: r() < .55 ? "#ffe6a8" : "#4c49a8", wk: .42 + r() * .2, band: r() < .3, row: row[4], cap: r() }); x += w + gap; }
    });
    W.b.sort(function (a, b) { return b.z - a.z; });
    for (i = 0; i < 90; i++) W.glit.push([r(), r(), r(), r()]); for (i = 0; i < 120; i++) W.rip.push([(r() - .5) * 2, r(), r(), r()]);
    W.shore = []; for (i = 0; i < 90; i++) W.shore.push([-440 + i * 10 + r() * 6, 436 + r() * 6, .03 + r() * .03, Math.floor(r() * 5), r() < .6 ? "round" : "bush"]);
  }

  function bridge(t, part) {
    /* part 0: towers' far legs, far cable; 1: deck, traffic, near cable */
    var white = ["#fff3df", "#d9c6ee", "#a99fe6"], c = E.ctx, span = 92, top = 74, i;
    function box(a, y, o, w, h, d, m) { var p = br(a, 0, o); return P.solid(p[0] - w / 2, y, p[2] - d / 2, w, h, d, m, BA, p[0], p[2]); }
    function cable(o) {
      var side = o > 0 ? 1 : 0, col = side ? P.K("#d6b8d8") : "#fff0d8", pts = [], y; for (i = -40; i <= 40; i++) { var a = i * 8, u = Math.abs(a) <= span ? a / span : (Math.abs(a) - span) / 200; y = Math.abs(a) <= span ? BH + 2 + (top - BH - 2) * u * u : top - (top - BH - 3) * Math.min(1, u) * (1.25 - .25 * Math.min(1, u)); if (y > BH) pts.push(br(a, y, o)); }
      for (i = -28; i <= 28; i++) { a = i * 8; u = Math.abs(a) <= span ? a / span : (Math.abs(a) - span) / 200; y = Math.abs(a) <= span ? BH + 2 + (top - BH - 2) * u * u : top - (top - BH - 3) * Math.min(1, u) * (1.25 - .25 * Math.min(1, u)); if (y > BH + 1) E.line3([br(a, BH, o), br(a, y, o)], side ? "#cdb0da" : "#ffe9cf", .16, 1.3); }
      E.line3(pts, col, .75, 2.4);
    }
    if (part === 0) { cable(DECK / 2); [-1, 1].forEach(function (k) { box(k * span, 0, DECK / 2, 3.2, top + 2, 2.6, white); }); return; }
    /* deck: a truss box, then the road on it */
    var L = BL, d = box(0, BH - 4.2, 0, L, 4.2, DECK, ["#ffe2bd", "#c9b2e6", "#9a90e0"]); var f = d.front;
    if (f.seen()) { var l = [], n = L / 8; for (i = 0; i < n; i++) { var a = i * 8; l.push([[a + .3, .5], [a + 4, 3.1], [a + 3.4, 3.1], [a - .3, .5]], [[a + 4, 3.1], [a + 7.7, .5], [a + 8.3, .5], [a + 4.6, 3.1]]); } E.polys(l.map(function (p) { return p.map(function (q) { return f.at(q[0], q[1]); }); }), "#7f77d2"); f.rect(0, 3.2, L, 1, "#fff0dc"); f.rect(0, 0, L, .5, "#d8c4ee"); f.rect(0, 3.2, L, .28, "#e8492f"); }
    var g = function (o0, o1, y, col) { E.poly([br(-L / 2, y, o0), br(L / 2, y, o0), br(L / 2, y, o1), br(-L / 2, y, o1)], col); };
    g(-DECK / 2 + .3, DECK / 2 - .3, BH + .02, "#7d78c8"); g(-.14, .14, BH + .04, "#ffe0b0"); g(DECK / 2 - .8, DECK / 2 - .6, BH + .04, "#fff"); 
    E.line3([br(-L / 2, BH + 1, DECK / 2 - .3), br(L / 2, BH + 1, DECK / 2 - .3)], "#e3cdea", .14, 1.4);
    /* traffic: each lane is a loop of equal gaps, so after LP seconds the picture is the same */
    var hd = Math.atan2(UX, UZ), veh = [], N = 10, gap = 62; for (i = 0; i < N; i++) { var s = E.mod(i * gap + (2 * gap / LP * 5) * t, N * gap) - N * gap / 2; veh.push([s, 2.9, hd + Math.PI, -1, i]); veh.push([s, -2.9, hd, 1, i]); }
    [1, -1].forEach(function (lane) { veh.filter(function (v) { return v[3] === -lane; }).forEach(function (v) { var a = v[3] > 0 ? v[0] : -v[0]; if (Math.abs(a) > 260) return; var p = br(a, 0, v[1]), car = v[4] % 7 === 3 || v[4] % 7 === 5; if (!P.onScreen(p[0], p[2], 9) || E.depth(p[0], BH, p[2]) < 12) return; if (car) P.car(p[0], p[2], v[2], v[4] % 7 === 3 ? ["#ffd765", "#f5a63a", "#b8627a"] : ["#ffffff", "#e6d2ee", "#a99fe6"], BH); else P.truck(p[0], p[2], v[2], { y: BH, lod: E.depth(p[0], BH, p[2]) > 210 ? 1 : 0, shadowCol: "#3f3a94", shadowA: .4, bob: Math.sin(t * TAU / LP * 60 + v[4]) * .015, roll: t * TAU / LP * 40 }); }); });
    E.line3([br(-L / 2, BH + 1, -DECK / 2 + .1), br(L / 2, BH + 1, -DECK / 2 + .1)], "#fff3df", .16, 1.8);
    cable(-DECK / 2); [-1, 1].forEach(function (k) { box(k * span, 0, -DECK / 2, 3.2, top + 2, 2.6, white); [top - 6, top - 24, BH - 9].forEach(function (y) { box(k * span, y, 0, 2.6, 3, DECK, white); }); var q = br(k * span, 0, 0), b = E.proj(q[0], top + 3.4, q[2]); var on = .5 + .5 * Math.sin(t * TAU / LP * 16 + k); E.glow(b[0], b[1], 34, "#ff5a3c", .5 * on); c.fillStyle = "#ff5a3c"; c.beginPath(); c.arc(b[0], b[1], 4, 0, 7); c.fill(); box(k * span, 0, 0, 11, 3, DECK + 9, ["#ffd9b0", "#a99bdc", "#7d78d0"]); });
  }

  function boat(x, z, dir, kind, t) {
    var y = Math.sin(t * TAU / LP * 9 + x) * .12, s = dir, w = ["#fff1da", "#d8c8f0", "#a79fe6"], hull = kind ? ["#ff8a5e", "#d6503f", "#93417e"] : ["#4d74d8", "#3856b4", "#2f3f98"], n = kind ? 26 : 13, h = kind ? 3.2 : 1.7;
    for (var i = 0; i < 3; i++) E.line3([[x - s * (n * .5 + 2 + i * 5), .05, z - .8 - i * .9], [x - s * (n * .5 + 9 + i * 7), .05, z - .8 - i * .9]], "#ffe9c4", .4, 1.4);
    var f = E.face([x, y, z - 2], [1, 0, 0], [0, 1, 0]); f.poly([[-s * n / 2, 0], [s * n * .4, 0], [s * (n / 2 + 1.6), h], [-s * n / 2, h]], hull[1]); f.poly([[-s * n / 2, h - .5], [s * (n / 2 + 1.3), h - .5], [s * (n / 2 + 1.6), h], [-s * n / 2, h]], w[0]);
    if (kind) { for (i = 0; i < 4; i++) { f.rect(-n * .3 + i * 4.2 - (s < 0 ? -1 : 1), h, 3.9, 2.6, ["#ff9b6e", "#62b8e0", "#ffd27a", "#8f86dc"][i]); f.rect(-n * .3 + i * 4.2 - (s < 0 ? -1 : 1), h + 2.7, 3.9, i % 2 ? 2.6 : 0.01, "#7f79d6"); } f.rect(-s * n * .46 - (s < 0 ? 3 : 0), h, 3, 6.4, w[1]); f.rect(-s * n * .46 - (s < 0 ? 3 : 0), h + 4.4, 3, 1, "#4a55b8"); }
    else { f.rect(-n * .26, h, n * .5, 1.7, w[1]); f.rect(-n * .22, h + .5, n * .42, .7, "#4a55b8"); f.rect(-n * .14, h + 1.7, n * .24, 1.2, w[0]); }
  }

  root.F2W.push(function () { if (!W) build(); }, function () { P.tower("gold", "#ff6a48", "#cf3f56", "#fff3de", "#dfb9da"); }, function () { P.fuji("gold", ["#d9a3d2", "#a688d8", "#fff4e0", "#eccbe6", "#ffd9a6"]); }, function () { P.plane(["#ffffff", "#f3cfc4", "#c79bcd", "#8f80d6", "#f0573f"]); });
  [1, 2, 7, 3, 5, 4].forEach(function (v) { root.F2W.push(function () { P.cloud(v, v === 3 || v === 5 || v === 4 ? ["#fff6e2", "#ffd9bd", "#e9b7cf"] : ["#ffffff", "#ffe3d0", "#dcc0e4"]); }); });
  [0, 1, 2, 3, 4].forEach(function (v) { ["round", "bush"].forEach(function (k) { root.F2W.push(P.tree.bind(P, k, ["#f7c36a", "#9d9a8e", "#5f6fa8", "#5a4a8a"], v)); }); }); [["round", 2], ["bush", 1], ["tall", 3], ["round", 4], ["bush", 5], ["tall", 1]].forEach(function (q) { root.F2W.push(P.tree.bind(P, q[0], ["#2c7a6e", "#1d4f6c", "#25306e", "#3a2a66"], q[1])); });

  S.s5 = function (t, T0) {
    if (!W) build(); var c = E.ctx, i, p, dn = 1 - E.out(t, 0, 4.2), a = t * TAU / LP; P.L.sun = [-.78, .36, .3]; P.L.fog = FOG; P.L.amt = 0;
    var tall = V.tall, bx = Math.sin(a) * 9 * (tall ? .5 : 1) + (tall ? 26 : 12), by = 37 + Math.sin(a + 1) * 2.4 + dn * 120, bz = -72 - dn * 30;
    E.cam(bx, by, bz, (tall ? .05 : .02) + Math.sin(a) * -.012, -.004 - dn * .34, 33, 0, 84); E.C.near = 1; var hz = E.horizon(), par = E.C.yaw * E.C.f;
    /* sky: gold low down, coral, clear blue above */
    c.fillStyle = E.vgrad(hz - 640, hz + 4, [[0, "#4f9be6"], [.3, "#8fbcec"], [.55, "#ffc9b0"], [.8, "#ffd98f"], [1, "#fff0b4"]]); c.fillRect(0, 0, V.W, Math.max(0, hz + 4));
    var sx = V.W / 2 + (tall ? -190 : -430) - par, sy = hz - 176; E.glow(sx, sy, 760, "#fff3c0", .9);
    [176, 124].forEach(function (R, n) { c.globalAlpha = .28 + n * .1; c.fillStyle = "#fff6cf"; c.beginPath(); c.arc(sx, sy, R + 5 * Math.sin(a * 4 + n), 0, 7); c.fill(); }); c.globalAlpha = 1; c.fillStyle = "#fffdf0"; c.beginPath(); c.arc(sx, sy, 80, 0, 7); c.fill();
    var cp = ["#fff6e2", "#ffd9bd", "#e9b7cf"], cp2 = ["#ffffff", "#ffe3d0", "#dcc0e4"];
    (tall ? [[-210, -350, .44, 1, cp2], [230, -400, .56, 2, cp2], [250, -210, .3, 3, cp]] : [[-800, -380, .72, 1, cp2], [470, -430, .6, 2, cp2], [900, -250, .84, 5, cp], [-700, -190, .34, 3, cp], [-250, -470, .34, 7, cp2], [-1010, -170, .6, 4, cp]]).forEach(function (q, n) { E.stamp(P.cloud(q[3], q[4]), V.W / 2 + q[0] - par + Math.sin(a + n * .7) * 26 * (.6 + q[2]), hz + q[1], q[2]); });
    [[-.3, -205, 260, 11], [-.21, -183, 130, 8], [.2, -160, 240, 10], [.3, -140, 120, 8]].forEach(function (q, n) { P.streak(V.W * (.5 + q[0]) + Math.sin(a + n) * 18, hz + q[1], q[2], q[3], "#fff3cf", .7); });
    /* the plane: crosses the open sky once in a loop */
    var u = E.mod(t + 31, LP) / 17; if (u < 1) { var px = E.lerp(-240, V.W + 260, u), pu = E.lerp(hz - 208, hz - 452, u * (1.2 - .2 * u)); c.save(); c.translate(px, pu); c.rotate(-.13); E.stamp(P.plane(["#ffffff", "#f3cfc4", "#c79bcd", "#8f80d6", "#f0573f"]), 0, 0, 1e-9); var pl = P.plane(["#ffffff", "#f3cfc4", "#c79bcd", "#8f80d6", "#f0573f"]), ks = tall ? .52 : .62; c.drawImage(pl.c, -pl.ax * ks, -pl.ay * ks, pl.w * ks, pl.h * ks); c.restore(); }
    /* Fuji and hills behind the city */
    E.stamp(P.fuji("gold", ["#d9a3d2", "#a688d8", "#fff4e0", "#eccbe6", "#ffd9a6"]), V.W / 2 + (tall ? -70 : -96) - par, hz + 16, tall ? .6 : .8);
    P.ridge(hz + 6, 58, par + 500, "#efb3b0", 4, 0, hz + 20); P.ridge(hz + 6, 34, par + 1700, "#d69cc0", 7, 0, hz + 20);

    /* the water */
    c.fillStyle = E.vgrad(hz, 1080, [[0, "#ffdf9e"], [.1, "#ffc09a"], [.28, "#d79fc6"], [.55, "#8a86dc"], [1, "#4c62c4"]]); c.fillRect(0, hz + 2, V.W, 1080);

    /* the city, with its light on the water */
    var shoreY = E.proj(0, 0, 434)[1];
    W.b.forEach(function (b) { var q = E.proj(b.x, 0, b.z), k = q[3], w = b.w * k, h = b.h * k * .62; if (q[0] < -w || q[0] > V.W + w) return; c.globalAlpha = .1; c.fillStyle = "#6a55b8"; c.fillRect(q[0] - w * .5, shoreY, w, h); }); c.globalAlpha = 1;
    var tw = P.tower("gold", "#ff6a48", "#cf3f56", "#fff3de", "#dfb9da"), done = false;
    W.b.forEach(function (b) {
      if (!done && b.z < 590) { done = true; E.stand(tw, 82, 0, 590, .27); p = E.proj(82, 182, 590); E.glow(p[0], p[1], 30, "#ff5a3c", .35 + .35 * Math.sin(a * 14)); }
      if (!P.onScreen(b.x, b.z, b.w)) return; P.L.amt = b.row === 2 ? .46 : b.row ? .26 : .08; P.block(b.x, b.z, b.w, b.d, b.h, (b.cap - .5) * .1, b.m, { win: b.win, wk: b.wk, band: b.band, floor: 5, bay: 4.6 });
      if (b.cap > .8) { var y0 = E.proj(b.x, b.h, b.z), y1 = E.proj(b.x, b.h + 13, b.z); c.fillStyle = P.K("#a07fd0"); c.fillRect(y0[0] - 1.6, y1[1], 3.2, y0[1] - y1[1]); }
    }); P.L.amt = 0;
    /* our own depot on the far quay */
    var dp = P.solid(24, 3, 442, 66, 23, 20, ["#ffffff", "#fff3e6", "#efe6fb"]), F = dp.front; F.rect(0, 21.4, 66, 1.6, "#2550a8"); F.rect(0, 20.6, 66, .8, "#e8492f"); F.textC("三豊運輸", 33, 10.2, 9, "#1d3f92", .7); for (i = 0; i < 6; i++) { F.rect(5 + i * 9.8, 0, 6.6, 5, "#4b55b4"); F.rect(5.6 + i * 9.8, 0, 5.4, 4.3, i % 2 ? "#c7cdf4" : "#ffdf9e"); }
    /* quay and its trees */
    E.poly([[-700, 0, 446], [700, 0, 446], [700, 3, 446], [-700, 3, 446]], "#8b7fd0"); W.shore.forEach(function (q) { if (q[0] > 20 && q[0] < 94) return; E.stand(P.tree(q[4], ["#f7c36a", "#9d9a8e", "#5f6fa8", "#5a4a8a"], q[3]), q[0], 3, q[1], q[2] * 1.4); });
    /* sun on the water */
    W.glit.forEach(function (g) { var y = g[0] * g[0], Y = shoreY + 12 + y * (1000 - shoreY), spread = 40 + y * 300, s = Math.sin(a * (6 + Math.floor(g[2] * 7)) + g[3] * TAU), w = (16 + y * 130) * (.45 + .55 * s); if (w < 5) return; P.streak(sx + (g[1] - .5) * 2 * spread - w / 2, Y, w, 2.6 + y * 6, "#fff2bf", .35 + .5 * Math.max(0, s)); });
    W.rip.forEach(function (g) { var d = 90 + g[1] * g[1] * 330, q = E.proj(bx + g[0] * d * .75, 0, d + bz), w = (3 + g[2] * 6) * q[3] * (.7 + .3 * Math.sin(a * 8 + g[3] * TAU)); if (q[0] < -200 || q[0] > V.W + 200) return; P.streak(q[0] + Math.sin(a * 3 + g[3] * TAU) * 7 - w / 2, q[1], w, Math.max(2, .5 * q[3]), g[2] > .5 ? "#ffd9b8" : "#6f78d6", .5); });
    /* boats: one crosses in a loop, the others ride where they are */
    var bu = E.mod(t / LP + .3, 1); boat(E.lerp(-430, 430, bu), 330, 1, 1, t); boat(E.lerp(300, -300, E.mod(t / LP + .62, 1)), 235, -1, 0, t); 
    bridge(t, 0); bridge(t, 1);
    /* birds: a flock over the bay, once a loop */
    var bf = E.mod(t + 10, LP) / 20; if (bf < 1) { c.strokeStyle = "#7a5fae"; c.lineCap = "round"; [[0, 0], [38, 20], [70, 4], [34, -26], [104, 30], [-34, 24]].forEach(function (q, n) { var x = E.lerp(V.W + 160, -260, bf) + q[0], y = hz - 268 + q[1] + Math.sin(a * 8 + n) * 9 - bf * 46, f = Math.sin(t * TAU / LP * (88 + n * 4) + n * 2) * (Math.sin(a * 10 + n) > -.3 ? 1 : .15), s = 15 - n % 3 * 2; c.lineWidth = 4; c.beginPath(); c.moveTo(x - s, y - f * 8 - 2); c.quadraticCurveTo(x - s * .4, y - 6 - f * 3, x, y); c.quadraticCurveTo(x + s * .4, y - 6 - f * 3, x + s, y - f * 8 - 2); c.stroke(); }); }
    /* green close to the lens */
    var dk = ["#2c7a6e", "#1d4f6c", "#25306e", "#3a2a66"], sw = Math.sin(a * 5) * 3, y0 = 1104 + dn * 500;
    (tall ? [[-30, 10, 1, "round", 2], [90, 60, .8, "bush", 1]] : [[30, 40, 1.8, "round", 2], [270, 74, 1.2, "bush", 1], [-60, 80, 1.5, "tall", 3]]).forEach(function (q, n) { E.stamp(P.tree(q[3], dk, q[4]), q[0] + sw * (1 + n * .4) - par * .6, y0 + q[1], q[2]); });
    (tall ? [[24, 30, .9, "round", 4], [-80, 70, .7, "bush", 5]] : [[-10, 70, 1.65, "round", 4], [-230, 84, 1.15, "bush", 5], [80, 70, 1.7, "tall", 1]]).forEach(function (q, n) { E.stamp(P.tree(q[3], dk, q[4]), V.W + q[0] + sw * (1 + n * .4) - par * .6, y0 + q[1], q[2]); });
    P.veil(1 - E.lin(t, 0, 1.7), "up", T0);
  };
})(window);
