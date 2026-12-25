/* 02 積込: inside the hall. The camera rides beside THE box: rack aisles, the scanner, and into the truck; its doors shut. */
(function (root) {
  "use strict";
  var E = root.F2, P = root.F2P, V = E.V, S = root.F2S, M = P.M, T = root.F2T, W;
  var WX = 14, BZ = 4.5, BY = 1, DUR = T.s3 - T.s2, FOG = "#5a55c8";
  /* where the camera ends: exactly the distance at which the shut doors fill the picture; scene 03 starts there */
  P.DOOR = { d: 1.78, y: 1.23 };

  function build() {
    var r = E.rng(5), i, j, k; W = { racks: [], belt: [], up: [] };
    var cols = ["#f0ad6c", "#e39b5b", "#f7c78c", "#d98b57", "#fff1e0", "#e9d9f7", "#4fc4c0", "#ff8a66"];
    for (i = 0; i < 9; i++) {
      var R = { x: -50 + i * 7.4, z: 16, len: 38, side: {}, end: [] };
      /* side: 13 bays x 4 levels of 1..2 loads, sorted by colour so a face is painted in a few fills */
      for (j = 0; j < 13; j++) for (k = 0; k < 4; k++) { var a = .25, n = r() < .25 ? 1 : 2; while (n--) { var w = n ? 1.05 + r() * .3 : 1.1 + r() * .2, h = 1 + r() * .75, c = cols[Math.floor(r() * (r() < .6 ? 4 : 8))]; if (r() > .08) (R.side[c] = R.side[c] || []).push([j * 2.9 + a, k * 2.2 + .32, w, h]); a += w + .12; } }
      for (k = 0; k < 4; k++) R.end.push([.2, k * 2.2 + .32, .86, 1 + r() * .7, cols[Math.floor(r() * 4)]], [1.2, k * 2.2 + .32, .84, 1 + r() * .7, cols[Math.floor(r() * 8)]]);
      W.racks.push(R);
    }
    for (i = 0; i < 26; i++) W.belt.push({ w: .75 + r() * .4, h: .5 + r() * .38, d: .7 + r() * .25, m: r() < .3 ? M.white : r() < .5 ? M.card2 : M.card, yaw: (r() - .5) * .1 });
  }

  var CAM = E.track([[0, -9.4, 3.1, -25, -8.4, 2.8, 0], [1.5, -7.6, 2.75, -9.6, -5, 2.2, BZ], [3.1, -2, 2.55, -6.4, 1.4, 2.1, BZ], [4.7, 3.6, 2.6, -4, 8.8, 1.9, BZ - .4], [6.2, 8.2, 2.1, 2.6, 14, 1.45, BZ], [DUR, WX + .15 - P.DOOR.d, P.DOOR.y, BZ, 22, P.DOOR.y, BZ]]);
  function boxX(t) { return -7.4 + 3.9 * (t - .5); }

  function belt(z, y, x0, x1, half, t, dir, legs) {
    var i, l = [], n;
    if (legs) for (i = Math.ceil(x0 / 2.6); i * 2.6 < x1; i++) { [z + half - .1, z - half].forEach(function (q) { P.solid(i * 2.6 - .06, 0, q, .12, y - .1, .1, M.navy); }); E.line3([[i * 2.6, .22, z - half], [i * 2.6, .22, z + half]], P.K("#2550a8"), .07, 1); }
    /* top: rollers under a dark belt */
    E.poly([[x0, y, z - half], [x1, y, z - half], [x1, y, z + half], [x0, y, z + half]], P.K("#3a3f8f"), true);
    n = Math.ceil((x1 - x0) / .32); var off = E.mod(dir * 3.9 * t, .64); for (i = 0; i <= n / 2 + 1; i++) { var a = x0 + i * .64 + off - .64, b = a + .3; a = Math.max(a, x0); b = Math.min(b, x1); if (b > a) l.push([[a, y + .004, z - half + .09], [b, y + .004, z - half + .09], [b, y + .004, z + half - .09], [a, y + .004, z + half - .09]]); } E.polys(l, P.K("#4b52ab"));
    P.solid(x0, y - .2, z - half - .07, x1 - x0, .27, .08, M.blue); P.solid(x0, y - .2, z + half, x1 - x0, .27, .08, M.blue);
    var f = E.face([x0, y - .2, z - half - .075], [1, 0, 0], [0, 1, 0]); f.rect(0, .1, x1 - x0, .06, P.K(M.verm[0]));
  }

  function rack(R) {
    var d = 2.3, H = 9.1, z0 = R.z, L = R.len, left = E.C.x < R.x, far = E.clamp((z0 - E.C.z - 18) / 80, 0, .5), k, i;
    /* the long side that can be seen */
    if (E.C.x < R.x || E.C.x > R.x + d) {
      var f = left ? E.face([R.x, 0, z0 + L], [0, 0, -1], [0, 1, 0]) : E.face([R.x + d, 0, z0], [0, 0, 1], [0, 1, 0]);
      P.L.amt = far + .12; f.rect(0, 0, L, H, P.K("#2b2670"), true);
      for (var c in R.side) f.rects(left ? R.side[c].map(function (q) { return [L - q[0] - q[2], q[1], q[2], q[3]]; }) : R.side[c], P.K(E.mix(c, "#4a3aa8", left ? .5 : .36)));
      var bm = [], ps = []; for (k = 0; k < 5; k++) bm.push([0, k * 2.2 + .1, L, .2]); for (i = 0; i <= 13; i++) ps.push([Math.min(L - .16, i * 2.9), 0, .16, H]); f.rects(bm, P.K("#e8663f")); f.rects(ps, P.K("#4b62d8"));
    }
    var e = E.face([R.x, 0, z0], [1, 0, 0], [0, 1, 0]); P.L.amt = far; e.rect(0, 0, d, H, P.K("#332d80"), true);
    R.end.forEach(function (q) { e.rect(q[0], q[1], q[2], q[3], P.K(q[4])); e.rect(q[0] + q[2] * .4, q[1] + q[3] * .6, q[2] * .2, q[3] * .4, P.K(E.mix(q[4], "#ffffff", .35))); });
    bm = []; for (k = 0; k < 5; k++) bm.push([0, k * 2.2 + .08, d, .24]); e.rects(bm, P.K("#ff7f4c")); e.rects([[0, 0, .16, H], [d - .16, 0, .16, H], [d / 2 - .07, 0, .14, H]], P.K("#6f86f2")); e.rects([[-.1, 0, .36, 1.1], [d - .26, 0, .36, 1.1]], P.K("#ffc53d"));
    P.L.amt = 0;
  }

  function load(px, py, pz, r, n) { /* a pallet of cartons */ P.pallet(px, py, pz, 0); for (var i = 0; i < 4; i++) P.carton(px - .5 + (i % 2) * .5, py + .14 + (i > 1 ? .5 : 0), pz - .45, .49, .49, .9, 0, false, i % 3 ? M.card : M.card2); }

  root.F2W.push(function () { if (!W) build(); });

  S.s2 = function (t) {
    if (!W) build(); var c = E.ctx, i, k = CAM(t), a, end = E.smooth(t, 6, 7.6), bx = boxX(t), l;
    P.L.sun = [-.62, .66, -.42]; P.L.fog = FOG; P.L.amt = 0;
    a = E.aim(k[0], k[1], k[2], k[3], k[4], k[5]); E.cam(k[0], k[1], k[2], a[0], a[1], 42); E.C.near = .12;
    c.fillStyle = "#2f2a80"; c.fillRect(0, 0, V.W, 1080);
    /* shell: back wall, floor, roof */
    var Z = 62, X0 = -62, H = 11.4;
    E.poly([[X0, 0, Z], [WX, 0, Z], [WX, H, Z], [X0, H, Z]], "#6661d6", true);
    var fl = c.createLinearGradient(0, E.horizon(), 0, 1080); fl.addColorStop(0, "#5a54c4"); fl.addColorStop(.35, "#443da6"); fl.addColorStop(1, "#332c86");
    E.poly([[X0, 0, -40], [WX, 0, -40], [WX, 0, Z], [X0, 0, Z]], fl, true);
    var rf = c.createLinearGradient(0, E.horizon(), 0, 0); rf.addColorStop(0, "#4f49b8"); rf.addColorStop(1, "#28226c"); E.poly([[X0, H, -40], [WX, H, -40], [WX, H, Z], [X0, H, Z]], rf, true);
    l = []; for (i = 0; i < 9; i++) for (var j = 0; j < 7; j++) { var sx = -49 + i * 7.4, sz = -18 + j * 11; l.push([[sx, H - .02, sz], [sx + 2.6, H - .02, sz], [sx + 2.6, H - .02, sz + 7], [sx, H - .02, sz + 7]]); } E.polys(l, "#bdf3ff");
    for (i = 0; i < 9; i++) E.line3([[X0, H - .5, -20 + i * 9], [WX, H - .5, -20 + i * 9]], "#3a3394", .34, 1.5);
    /* lanes painted on the floor */
    l = [[11.6, .14], [15, .14], [1.6, .14]].map(function (q) { return [[X0, .01, q[0]], [WX - 1, .01, q[0]], [WX - 1, .01, q[0] + q[1]], [X0, .01, q[0] + q[1]]]; }); E.polys(l, "#ffc53d");
    l = []; for (i = 0; i < 9; i++) { var px = -49.5 + i * 7.4; l.push([[px, .015, 6], [px + 4, .015, 6], [px + 7, .015, 15], [px + 3, .015, 15]]); } c.globalAlpha = .16; E.polys(l, "#9fd8ff"); c.globalAlpha = 1;

    wall(t, bx, end);
    W.racks.slice().sort(function (p, q) { return Math.abs(q.x + 1 - E.C.x) - Math.abs(p.x + 1 - E.C.x); }).forEach(rack);
    /* light from the roof, in slanting shafts */
    shafts(16, .13);
    /* a forklift in the cross aisle with a paper roll, and one coming the other way with cartons */
    P.L.amt = .1;
    var f1 = -30 + 3.1 * t, f2 = 9.5 - 2.6 * t; if (f2 < f1) { }
    P.forklift(f2, 14, -Math.PI / 2, { load: function (p) { load(p[0], p[1], p[2]); }, shadowCol: "#1d1760" }); P.forklift(f1 + 16, 12.6, Math.PI / 2, { lift: .3, load: function (p) { P.roll(p[0], p[1], p[2], .6, 1.4); }, shadowCol: "#1d1760" });
    /* the upper line, running the other way */
    P.L.amt = .14; upper(t);
    /* the second belt, to the second truck */
    P.L.amt = .06; belt(10.5 - .3, BY, -46, WX - 1.1, .55, t, 1, true); items(10.2, t, 7, 1.6, 0);
    shafts(7.6, .1);
    /* THE belt, the scanner, THE box */
    P.L.amt = 0; belt(BZ, BY, -46, WX - 1.22, .62, t, 1, true);
    items(BZ, t, 0, 0, 1, bx); var scan = -.6;
    if (bx < scan + .2) { hero(bx, t); gate(scan, bx); } else { gateBack(scan); gate(scan, bx); if (bx < WX + .1) hero(bx, t); }
    /* a forklift takes a paper roll to dock 1 */
    if (t > 1 && t < 6) { P.L.amt = .03; var fx = -1.7 + 2.2 * Math.min(t, 5) + (t > 5 ? .55 * (1 - Math.pow(1 - Math.min(1, t - 5), 2)) * 2 : 0); P.forklift(fx, 1.7 - .35 * E.smooth(t, 2, 5), Math.PI / 2 + .12 * E.smooth(t, 2.4, 4), { lift: .28, load: function (p) { P.roll(p[0], p[1], p[2], .56, 1.3); }, shadowCol: "#1d1760" }); }
    /* near the lens: paper rolls and stacked cartons slide by */
    P.L.amt = .24; P.L.fog = "#241d6a";
    [[-13.6, -.6, 1], [-12.2, -.3, 0], [2.6, -.4, 1], [4, 0, 1], [3.2, -1.7, 0]].forEach(function (q) { if (q[0] < k[0] - 9 || k[2] > q[1] - 1.2) return; if (q[2]) P.roll(q[0], 0, q[1], .62, 1.35); else { P.pallet(q[0], 0, q[1], 0); P.carton(q[0] - .5, .14, q[1] - .5, 1, .62, 1, 0, false); P.carton(q[0] - .42, .76, q[1] - .44, .8, .5, .8, .12, false, M.card2); } });
    P.L.amt = 0; P.L.fog = FOG;
    /* eyes get used to the dark */
    var inn = 1 - E.sine(t, 0, .75); if (inn > 0) { c.globalAlpha = inn; c.fillStyle = "#2a2468"; c.fillRect(0, 0, V.W, 1080); c.globalAlpha = 1; }
  };

  function hero(bx, t) { c0(bx, BZ); P.carton(bx - .55, BY + .01, BZ - .45, 1.1, .86, .9, 0, true); }
  function c0(x, z) { E.ctx.globalAlpha = .35; E.poly([[x - .5, BY + .006, z - .42], [x + .75, BY + .006, z - .42], [x + .75, BY + .006, z + .5], [x - .5, BY + .006, z + .5]], "#1b1656"); E.ctx.globalAlpha = 1; }
  /* boxes ahead of the hero (and well behind it: nothing follows it into the truck) */
  function items(z, t, seed, shift, main, bx) {
    for (var i = 0; i < 24; i++) {
      var b = W.belt[(i + seed) % 26], x; if (main) { x = bx + (i < 9 ? 2.6 + i * 2.5 : -(i - 8) * 2.5 - 7); } else x = -46 + E.mod(i * 2.5 + shift + 3.9 * t, 60) ;
      if (x < -44 || x > WX - .9 || x < E.C.x - 14) continue; if (main && i >= 9 && E.C.z > -3) continue; var s = E.clamp((WX - .9 - x) / .01, 0, 1); if (!s) continue;
      c0(x, z); P.carton(x - b.w / 2, BY + .01, z - b.d / 2, b.w, b.h, b.d, b.yaw, false, b.m);
    }
  }
  function upper(t) {
    var y = 5.6, z = 9; for (var i = -5; i < 2; i++) P.solid(i * 7.4 + 2, 0, z + .1, .22, y, .22, M.navy); belt(z, y, -50, WX - .3, .5, t, -1, false);
    for (i = 0; i < 20; i++) { var b = W.belt[(i * 3 + 2) % 26], x = WX - 1 - E.mod(i * 3.1 + 2.7 * t, 60); if (x < -44) continue; P.carton(x - b.w / 2, y + .01, z - b.d / 2, b.w, b.h, b.d, 0, false, b.m); }
    P.solid(-50, y - .55, z - .5, WX + 49.6, .16, .16, M.navy);
  }
  function shafts(z, al) {
    var c = E.ctx; for (var i = 0; i < 9; i++) { var x = -48 + i * 7.4, a = E.proj(x, 11.2, z), b = E.proj(x + 6.4, 0, z - 1), w = E.proj(x + 2.4, 11.2, z), d = E.proj(x + 9.6, 0, z - 1); if (a[2] < 2 || b[2] < 2 || w[2] < 2 || d[2] < 2) continue; if (Math.max(a[0], b[0], w[0], d[0]) < 0 || Math.min(a[0], b[0]) > V.W) continue; var g = c.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, "rgba(255,240,190," + al * 2.1 + ")"); g.addColorStop(1, "rgba(255,214,160,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(w[0], w[1]); c.lineTo(d[0], d[1]); c.lineTo(b[0], b[1]); c.fill(); }
  }
  /* the scanner: a gate over the belt; its light turns green as the box goes through */
  function gateBack(x) { P.solid(x - .35, 0, BZ + .78, .7, 3, .22, M.navy); }
  function gate(x, bx) {
    var on = Math.max(0, 1 - Math.abs(bx - x) / 1.5), c = E.ctx, col = E.mix("#6fe9ff", "#8dffb0", bx > x ? 1 : 0); if (bx <= x) gateBack(x);
    if (on > 0) { c.globalAlpha = on * .5; E.poly([[x - .05, 2.75, BZ - .1], [x + .05, 2.75, BZ + .1], [x + .5, BY + .05, BZ + .5], [x - .5, BY + .05, BZ - .5]], col); E.poly([[x, 2.75, BZ], [x + .1, 2.75, BZ], [x + .62, BY + .05, BZ - .5], [x - .62, BY + .05, BZ - .5]], col); c.globalAlpha = 1; }
    P.solid(x - .35, 2.7, BZ - 1, .7, .62, 2, M.navy); P.solid(x - .35, 0, BZ - 1, .7, 2.7, .22, M.navy);
    var f = E.face([x - .35, 0, BZ - 1.005], [1, 0, 0], [0, 1, 0]); f.rect(.12, .5, .46, 1.1, "#1a3480"); f.round(.27, 1.9, .16, .5, .08, E.mix("#6fe9ff", "#8dffb0", bx > x ? on : 0)); f.rect(0, 2.86, .7, .12, M.verm[0]);
    var g = E.face([x - .355, 0, BZ + 1], [0, 0, -1], [0, 1, 0]); if (g.seen()) { g.rect(.3, 2.9, 1.4, .24, "#1a3480"); g.rect(.36, 2.97, 1.28, .1, col); } var g2 = E.face([x + .355, 0, BZ - 1], [0, 0, 1], [0, 1, 0]); if (g2.seen()) { g2.rect(.3, 2.9, 1.4, .24, "#1a3480"); g2.rect(.36, 2.97, 1.28, .1, col); }
  }

  /* the outer wall with the docks: day outside, a truck backed up to each */
  function wall(t, bx, end) {
    var f = E.face([WX, 0, 62], [0, 0, -1], [0, 1, 0]), u = function (z) { return 62 - z; }, c = E.ctx, i;
    var g = c.createLinearGradient(0, 0, 0, 1080); f.rect(0, 0, 102, 11.4, "#4a43ae", true); f.rect(0, 0, 102, 1.2, "#3a3394"); f.rect(0, 1.2, 102, .1, "#ffc53d");
    for (i = 0; i < 30; i++) f.rect(i * 3.4, 1.3, .1, 10, "#443da2"); f.rect(0, 7.2, 102, 1.5, "#8fe6ff"); for (i = 0; i < 34; i++) f.rect(i * 3 , 7.2, .22, 1.5, "#4a43ae"); f.rect(0, 7.95, 102, .1, "#4a43ae");
    [[-1.5, 1], [4.5, 2], [10.2, 3], [16.2, 4], [22.2, 5]].forEach(function (q) {
      var z = q[0], m = u(z); f.rect(m - 1.95, 0, 3.9, 3.25, "#2b2670"); f.rects([[m - 1.95, 0, .26, 1.7], [m + 1.69, 0, .26, 1.7]], "#ffc53d"); f.rects([[m - 1.95, .4, .26, .28], [m - 1.95, 1.05, .26, .28], [m + 1.69, .4, .26, .28], [m + 1.69, 1.05, .26, .28]], "#2b2670");
      f.rect(m - 1.42, 0, 2.84, 2.75, "#eafbff"); f.textC(String(q[1]), m, 3.62, 1.5, "#c9c5ff"); f.round(m + 1.5, 2.3, .3, .62, .1, "#1d1760"); f.disc(m + 1.65, 2.62, .11, q[1] === 2 && t > 6.55 ? "#ff6f4e" : "#8dffb0", 12);
      if (q[1] === 1 || q[1] > 3) { f.rect(m - 1.42, 0, 2.84, 2.75, "#8e98ea"); for (i = 0; i < 5; i++) f.rect(m - 1.42, .4 + i * .52, 2.84, .06, "#6b73cf"); return; }
      /* daylight on the floor in front of the door */
      c.globalAlpha = .3 * (1 - end); E.poly([[WX, .02, z - 1.4], [WX, .02, z + 1.4], [WX - 5.5, .02, z + 2.6], [WX - 5.5, .02, z - 1.9]], "#d9f4ff"); c.globalAlpha = 1;
      var main = q[1] === 2, dr = main ? 1 - E.smooth(t, 6.65, 7.75) : 1;
      P.truck(WX + .15 + 4.2, z, Math.PI / 2, { y: -1.0, doors: dr * .86, rear: 1, shadow: false, cargo: function () {
        for (var n = 0; n < 9; n++) { var L = n % 3, Hh = Math.floor(n / 3); if (n === 8 && main) continue; P.carton(WX + 4.7, .08 + Hh * .72, z - 1.08 + L * .73, 1.1, .7, .7, 0, false, n % 2 ? M.card : M.card2); }
        if (main && bx > WX - .5) { var x = Math.min(WX + 3.4, bx), s = E.sine(x, WX, WX + 1.5); P.carton(x - .55, E.lerp(BY + .01, .08, s), z - .45, 1.1, .86, .9, 0, true); }
      } });
    });
  }
})(window);
