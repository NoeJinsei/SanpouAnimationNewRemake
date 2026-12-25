/* Film 2: the things in the film. Everything is drawn through the camera, so it can be seen from any angle. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, mix = E.mix, P = root.F2P = {};

  /* ---------- light: each material has a lit, a middle and a shade colour; shade moves in hue, never to grey ---------- */
  var L = P.L = { sun: [-.5, .7, -.5], fog: "#bfe9e4", amt: 0 };
  P.M = {
    white: ["#ffffff", "#e3eafc", "#aebbee"], navy: ["#3f74d8", "#2550a8", "#1a3480"], verm: ["#ff6f4e", "#ea4f39", "#b8355a"],
    dark: ["#33407e", "#232c63", "#181d4b"], tyre: ["#3a3f73", "#24264f", "#17173b"], steel: ["#dfe8f7", "#aebfe0", "#7587c2"],
    card: ["#f6bd7c", "#e39b5b", "#b86a55"], card2: ["#ffd79f", "#efb476", "#c5805f"], tape: ["#ff6f4e", "#ea4f39", "#b8355a"],
    yellow: ["#ffd04a", "#f7ae2b", "#cf7434"], glass: ["#c9f3ff", "#7fd0f0", "#4a86cf"], concrete: ["#f1eee6", "#cfd2e2", "#9ba3cf"],
    blue: ["#5fb8f5", "#3a8fe0", "#2f62b8"], teal: ["#4fd6c4", "#27aca8", "#1d7894"], wood: ["#e7b27a", "#c98a56", "#935a52"]
  };
  P.sunOn = function (nx, ny, nz) { return nx * L.sun[0] + ny * L.sun[1] + nz * L.sun[2]; };
  P.K = function (c) { return L.amt > 0 ? mix(c, L.fog, L.amt) : c; };
  /* a material's colour for a face, kept once worked out (by light and by air) */
  P.tone = function (m, d) {
    var q = d > .56 ? 63 : d > 0 ? 31 + Math.round(d / .56 * 32) : Math.max(0, 31 + Math.round(d / .3 * 31)), h = L.amt > 0 ? Math.min(63, Math.round(L.amt * 64)) : 0, f = m.tones || (m.tones = {}), g = h ? L.fog : "", t = f[g] || (f[g] = []), i = q * 64 + h, c = t[i]; if (c) return c;
    c = q === 63 ? m[0] : q > 31 ? mix(m[1], m[0], (q - 31) / 32) : mix(m[1], m[2], (31 - q) / 31); return t[i] = P.K(c);
  };
  function faceTone(m, f) { var u = f.u, v = f.v; return P.tone(m, -((u[1] * v[2] - u[2] * v[1]) * L.sun[0] + (u[2] * v[0] - u[0] * v[2]) * L.sun[1] + (u[0] * v[1] - u[1] * v[0]) * L.sun[2])); }
  P.faceTone = faceTone;
  P.solid = function (x, y, z, w, h, d, m, yaw, px, pz) {
    var b = E.box(x, y, z, w, h, d, yaw, px, pz);
    if (b.bottom.seen()) b.bottom.rect(0, 0, w, d, faceTone(m, b.bottom), true);
    if (b.back.seen()) b.back.rect(0, 0, w, h, faceTone(m, b.back), true);
    if (b.left.seen()) b.left.rect(0, 0, d, h, faceTone(m, b.left), true);
    if (b.right.seen()) b.right.rect(0, 0, d, h, faceTone(m, b.right), true);
    if (b.front.seen()) b.front.rect(0, 0, w, h, faceTone(m, b.front), true);
    if (b.top.seen()) b.top.rect(0, 0, w, d, faceTone(m, b.top), true);
    return b;
  };

  /* ---------- a truck ----------
     at (x, z), heading yaw (0 = away from the viewer, +z). o: { y, roll (wheel turn), doors (0 shut .. 1 open), lift (body pitch),
     lod 0 full, 1 middle, 2 far, brake, shadow } */
  P.truck = function (x, z, yaw, o) {
    o = o || {}; var y0 = o.y || 0, lod = o.lod || 0, M = P.M, W = 2.44, HW = W / 2, LB = 6.1, zr = -4.2, cz0 = 2.1, zf = 4.2, i;
    var c = Math.cos(yaw), s = Math.sin(yaw), by = y0 + (o.bob || 0);
    function G(X, Z) { return [x + X * c + Z * s, z - X * s + Z * c]; }
    function B(X, Y, Z, w, h, d) { return E.box(x + X, Y, z + Z, w, h, d, yaw, x, z); }
    /* where is the viewer, in the truck's own frame */
    var dx = E.C.x - x, dz = E.C.z - z, lx = dx * c - dz * s, lz = dx * s + dz * c, sideX = lx > 0 ? 1 : -1;
    /* shadow on the road */
    if (o.shadow !== false) {
      var sh = o.shadowCol || "#1d2a62", len = 3.0, sx = -L.sun[0] * len, sz = -L.sun[2] * len, a = [[-HW, zr], [HW, zr], [HW, zf], [-HW, zf]].map(function (p) { return G(p[0], p[1]); });
      E.ctx.globalAlpha = o.shadowA == null ? .42 : o.shadowA;
      var q = [a.map(function (p) { return [p[0], y0 + .01, p[1]]; }), a.map(function (p) { return [p[0] + sx, y0 + .01, p[1] + sz]; })];
      for (i = 0; i < 4; i++) { var a0 = a[i], a1 = a[(i + 1) % 4], qd = [[a0[0], y0 + .01, a0[1]], [a1[0], y0 + .01, a1[1]], [a1[0] + sx, y0 + .01, a1[1] + sz], [a0[0] + sx, y0 + .01, a0[1] + sz]]; if ((a1[0] - a0[0]) * sz - (a1[1] - a0[1]) * sx < 0) qd.reverse(); q.push(qd); }
      E.polys(q.map(function (p, n) { return n < 2 ? p : p; }), P.K(sh)); E.ctx.globalAlpha = 1;
    }
    function wheel(X, Z, dirX) {
      var r = .5, w = .3, xo = X, xi = X - dirX * w, n = lod > 1 ? 8 : 14, yo = y0 + r;
      var disc = function (XX) { var p = []; for (var k = 0; k < n; k++) { var g = k / n * 6.2832, q = G(XX, Z + Math.cos(g) * r); p.push([q[0], yo + Math.sin(g) * r, q[1]]); } return p; };
      var A = disc(xo), D = disc(xi), l = [A, D]; for (var k = 0; k < n; k++) { var k2 = (k + 1) % n; l.push([A[k], A[k2], D[k2], D[k]]); l.push([D[k], D[k2], A[k2], A[k]]); }
      E.polys(l, P.K(M.tyre[1]), .6);
      if (lod < 2 && dirX === sideX) {
        var u = dirX > 0 ? [s, 0, c] : [-s, 0, -c], q0 = G(xo + dirX * .01, Z), f = E.face([q0[0], yo, q0[1]], u, [0, 1, 0]);
        f.disc(0, 0, .3, P.K(M.steel[1]), 14); f.disc(0, 0, .22, P.K(M.steel[2]), 14); f.disc(0, 0, .1, P.K(M.steel[0]), 8);
        if (!lod) for (var h = 0; h < 6; h++) { var g2 = h * 1.0472 + (o.roll || 0) * dirX; f.disc(Math.cos(g2) * .235, Math.sin(g2) * .235, .036, P.K(M.steel[0]), 6); }
      }
    }
    var wz = [-2.55, 2.95];
    /* far wheels, frame, near wheels */
    if (!o.rear) { wz.forEach(function (Z) { wheel(-sideX * (HW - .06), Z, -sideX); });
    P.solid(x - .95, y0 + .55, z + zr + .15, 1.9, .5, 7.9, M.dark, yaw, x, z);
    if (lod < 2) {
      var guard = B(sideX > 0 ? HW - .12 : -HW + .04, y0 + .42, -1.75, .08, .46, 3.4), gf = sideX > 0 ? guard.right : guard.left;
      if (gf.seen()) { gf.rects([[0, 0, 3.4, .1], [0, .2, 3.4, .1]], P.K(M.steel[sideX * L.sun[0] > 0 ? 1 : 2])); }
    }
    wz.forEach(function (Z) { wheel(sideX * (HW - .06), Z, sideX); }); }

    function cab() {
      var w = 2.3, hw = w / 2, y1 = by + .55, top = by + 2.78, back = cz0, m = M.navy, slope = .32;
      var side = sideX > 0 ? E.face([].concat(G(hw, 0)[0], 0, G(hw, 0)[1]), [s, 0, c], [0, 1, 0]) : E.face([].concat(G(-hw, 0)[0], 0, G(-hw, 0)[1]), [-s, 0, -c], [0, 1, 0]);
      var q = function (Z) { return sideX > 0 ? Z : -Z; }, st = faceTone(m, side);
      var fr = E.face([G(hw, zf)[0], 0, G(hw, zf)[1]], [-c, 0, s], [0, 1, 0]);
      /* roof */
      var a = G(-hw, back), b = G(hw, back), d = G(hw, zf - slope), e = G(-hw, zf - slope);
      E.poly([[a[0], top, a[1]], [b[0], top, b[1]], [d[0], top, d[1]], [e[0], top, e[1]]], P.tone(m, P.sunOn(0, 1, 0)), true);
      if (lz < back) { var bk = E.face([G(-hw, back)[0], 0, G(-hw, back)[1]], [c, 0, -s], [0, 1, 0]); bk.rect(0, y1, w, top - y1, faceTone(m, bk), true); }
      if (lz > zf - slope) {
        /* the front: bumper, grille, the raked windscreen */
        var ft = faceTone(m, fr), wy = by + 1.55, T = function (X, Y) { var k = E.clamp((Y - wy) / (top - wy), 0, 1), g = G(hw - X, zf - slope * k); return [g[0], Y, g[1]]; };
        fr.rect(0, y1, w, wy - y1, ft, true); E.poly([T(0, wy), T(w, wy), T(w, top), T(0, top)], ft, true);
        E.poly([T(.12, wy + .08), T(w - .12, wy + .08), T(w - .17, top - .14), T(.17, top - .14)], P.K(M.glass[1]));
        if (lod < 2) {
          E.poly([T(.75, wy + .08), T(1.35, wy + .08), T(1.05, top - .14), T(.45, top - .14)], P.K(M.glass[0]));
          fr.round(.35, by + 1.12, w - .7, .26, .06, P.K(M.navy[2])); fr.rect(.95, by + 1.2, .4, .1, P.K(M.white[0]));
          fr.rect(-.02, by + .42, w + .04, .36, P.K(M.white[1])); fr.round(.12, by + .84, .42, .22, .08, P.K("#fff6d0")); fr.round(w - .54, by + .84, .42, .22, .08, P.K("#fff6d0"));
          fr.round(.1, by + .5, .3, .14, .05, P.K(M.yellow[1])); fr.round(w - .4, by + .5, .3, .14, .05, P.K(M.yellow[1]));
        }
      }
      if (side.seen()) {
        side.poly([[q(back), y1], [q(zf), y1], [q(zf), by + 1.55], [q(zf - slope), top], [q(back), top]], st, true);
        side.poly([[q(back + .42), by + 1.6], [q(zf - .16), by + 1.6], [q(zf - slope - .06), top - .22], [q(back + .42), top - .22]], P.K(M.glass[sideX * L.sun[0] > 0 ? 1 : 2]));
        if (lod < 2) {
          side.poly([[q(back + .8), by + 1.6], [q(back + 1.15), by + 1.6], [q(back + 1.5), top - .22], [q(back + 1.15), top - .22]], P.K(M.glass[0]));
          side.rect(Math.min(q(back + .5), q(back + .74)), by + 1.32, .24, .07, P.K(M.steel[0]));
          side.rect(Math.min(q(back + .36), q(back + .39)), by + .62, .03, 1.94, P.K(M.navy[2]));
          side.rect(Math.min(q(back), q(zf)), by + .55, zf - back, .16, P.K(M.white[sideX * L.sun[0] > 0 ? 0 : 1]));
          side.poly(sideX > 0 ? [[2.3, y0 + .52], [2.46, y0 + .98], [2.8, y0 + 1.14], [3.1, y0 + 1.14], [3.44, y0 + .98], [3.6, y0 + .52]] : [[-2.3, y0 + .52], [-2.46, y0 + .98], [-2.8, y0 + 1.14], [-3.1, y0 + 1.14], [-3.44, y0 + .98], [-3.6, y0 + .52]], P.K(M.dark[2]));
        }
      }
      if (lod < 1) [-1, 1].forEach(function (k) { P.solid(x + (k > 0 ? hw + .06 : -hw - .28), by + 1.62, z + zf - .28, .22, .5, .1, M.dark, yaw, x, z); });
    }
    function body() {
      var y1 = by + 1.02, H = 2.42, b = B(-HW, y1, zr, W, H, LB), m = M.white, f, t, ts = faceTone(M.verm, b.front);
      if (!o.rear && b.top.seen()) { b.top.rect(0, 0, W, LB, faceTone(m, b.top), true); if (lod < 1) for (i = 1; i < 6; i++) b.top.rect(.1, i * LB / 6, W - .2, .05, P.K(M.white[1])); }
      [b.left, b.right].forEach(function (f) {
        if (o.rear || !f.seen()) return; t = faceTone(m, f); f.rect(0, 0, LB, H, t, true);
        f.rect(0, .3, LB, .3, faceTone(M.verm, f)); f.rect(0, 0, LB, .09, P.K(M.steel[1]));
        if (lod < 2) { f.rect(0, H - .1, LB, .1, P.K(mix(t, M.white[2], .5))); f.rects([[0, 0, .09, H], [LB - .09, 0, .09, H]], P.K(mix(t, M.white[2], .5))); }
        if (lod < 2) { f.textC("三豊運輸", LB / 2, 1.24, .98, P.K("#1c3a86"), .1); if (lod < 1) f.textC("SANPOU", LB / 2, .8, .3, P.K(M.verm[1]), .13); }
        else f.rect(LB / 2 - 1.9, 1.2, 3.8, .62, P.K("#4a66ac"));
      });
      f = b.front; /* the rear, two doors */
      if (f.seen()) {
        t = faceTone(m, f); var op = o.doors || 0;
        if (op > .01) {
          f.rect(0, 0, W, H, P.K("#2a2f74"), true);
          var k0 = E.ctx, cl = [[0, 0], [W, 0], [W, H], [0, H]].map(function (p) { var q = f.at(p[0], p[1]); return E.proj(q[0], q[1], q[2]); }); k0.save(); k0.beginPath(); cl.forEach(function (p, n) { n ? k0.lineTo(p[0], p[1]) : k0.moveTo(p[0], p[1]); }); k0.clip();
          var inn = B(-HW + .1, y1 + .06, zr + .02, W - .2, H - .16, LB - .2);
          /* inside: floor, walls, ceiling, far wall */
          E.poly([inn.P(x - HW + .1, y1 + .06, z + zr), inn.P(x + HW - .1, y1 + .06, z + zr), inn.P(x + HW - .1, y1 + .06, z + zr + LB - .2), inn.P(x - HW + .1, y1 + .06, z + zr + LB - .2)], "#8a7fc0", true);
          E.poly([inn.P(x - HW + .1, y1 + H - .1, z + zr), inn.P(x + HW - .1, y1 + H - .1, z + zr), inn.P(x + HW - .1, y1 + H - .1, z + zr + LB - .2), inn.P(x - HW + .1, y1 + H - .1, z + zr + LB - .2)], "#7f8ede", true);
          E.poly([inn.P(x - HW + .1, y1 + .06, z + zr), inn.P(x - HW + .1, y1 + H - .1, z + zr), inn.P(x - HW + .1, y1 + H - .1, z + zr + LB - .2), inn.P(x - HW + .1, y1 + .06, z + zr + LB - .2)], "#99a6ea", true);
          E.poly([inn.P(x + HW - .1, y1 + .06, z + zr), inn.P(x + HW - .1, y1 + H - .1, z + zr), inn.P(x + HW - .1, y1 + H - .1, z + zr + LB - .2), inn.P(x + HW - .1, y1 + .06, z + zr + LB - .2)], "#b6c2f6", true);
          var bw = E.face(inn.P(x - HW + .1, y1 + .06, z + zr + LB - .2), [c, 0, -s], [0, 1, 0]); bw.rect(0, 0, W - .2, H - .16, "#c9d2fa", true); bw.rect(0, .5, W - .2, .1, "#93a2e6"); bw.rect(0, 1.2, W - .2, .1, "#93a2e6");
          if (o.cargo) o.cargo(); k0.restore();
        }
        if (op <= .01) f.rect(W / 2 - .07, 0, .14, H, P.K("#7f8fdc"));
        /* each door swings about its outer edge */
        [-1, 1].forEach(function (k) {
          var g = op * 1.95, hx = k * HW, cg = Math.cos(g), sg = Math.sin(g), ux = -k * cg, uz = -sg, o0, u0;
          var wx = [ux * c + uz * s, 0, -ux * s + uz * c], h0 = G(hx, zr - .01), dw = HW - .01, fc;
          if (k < 0) fc = E.face([h0[0], y1, h0[1]], wx, [0, 1, 0]); else fc = E.face([h0[0] + wx[0] * dw, y1, h0[1] + wx[2] * dw], [-wx[0], 0, -wx[2]], [0, 1, 0]);
          var out = fc.seen(), td = out ? t : P.K("#c3ccf4"); fc.rect(0, 0, dw, H, td, true);
          if (!out) { fc.rect(.08, .1, dw - .16, H - .2, P.K("#a9b5ec")); return; }
          fc.rect(0, .3, dw, .3, ts); fc.rect(0, 0, dw, .1, P.K(M.steel[1])); fc.rect(0, H - .1, dw, .1, P.K(mix(t, M.white[2], .45)));
          var edge = k < 0 ? dw - .035 : 0; fc.rect(edge, 0, .035, H, P.K(mix(t, "#6f7fd0", .6)));
          if (lod < 2) {
            var rod = k < 0 ? dw - .26 : .2; fc.rect(rod, .02, .06, H - .04, P.K(M.steel[2])); fc.rect(rod + .012, .02, .02, H - .04, P.K(M.steel[0]));
            fc.rects([[rod - .05, .12, .16, .09], [rod - .05, H - .24, .16, .09], [rod - .05, .95, .16, .07]], P.K(M.steel[2]));
            fc.round(k < 0 ? rod - .3 : rod + .02, .72, .34, .09, .03, P.K(M.dark[1]));
            for (i = 0; i < 3; i += 2) fc.rect(k < 0 ? 0 : dw - .2, .22 + i * .92, .2, .1, P.K(M.steel[1]));
            fc.text(k < 0 ? "三豊" : "運輸", k < 0 ? dw - .305 - .74 - .0 : .32, 1.36, .37, P.K("#1c3a86"), 0);
            if (!lod) fc.rect(k < 0 ? .1 : .32, 1.16, .74, .035, P.K(M.verm[1]));
          }
        });
        if (o.rear) return;
        /* bumper, lamps, plate */
        var bp = E.face([G(-HW, zr - .02)[0], 0, G(-HW, zr - .02)[1]], [c, 0, -s], [0, 1, 0]);
        bp.rect(0, y0 + .84 + (o.bob || 0), W, .18, P.K(M.steel[2])); bp.rect(.15, y0 + .5, W - .3, .24, P.K(M.dark[1]));
        [.2, W - .72].forEach(function (a) { bp.round(a, y0 + .54, .52, .17, .04, P.K(M.dark[2])); bp.round(a + .03, y0 + .57, .22, .11, .03, P.K(o.brake ? "#ff5a4a" : "#e23b4a")); bp.round(a + .27, y0 + .57, .1, .11, .03, P.K("#ffb13d")); bp.round(a + .39, y0 + .57, .1, .11, .03, P.K("#fff1dc")); });
        if (lod < 2) { bp.rect(W / 2 - .2, y0 + .52, .4, .2, P.K("#e9f5ee")); if (!lod) { bp.rects([[W / 2 - .14, y0 + .57, .28, .07]], P.K("#5b8f7b")); bp.rects([[.28, y0 + .1, .5, .38], [W - .78, y0 + .1, .5, .38]], P.K(M.dark[2])); } }
      }
      if (b.back.seen()) b.back.rect(0, 0, W, H, faceTone(m, b.back), true);
      if (lod < 1 && lz > 2) P.solid(x - .8, by + 2.86, z + 1.95, 1.6, .5, .45, M.white, yaw, x, z);
    }
    if (o.rear) body(); else if (lz < 2) { cab(); body(); } else { body(); cab(); }
  };

  /* ---------- a carton, with the film's vermilion tape when it is THE box ---------- */
  P.carton = function (x, y, z, w, h, d, yaw, hero, m, px, pz) {
    m = m || P.M.card; var b = E.box(x, y, z, w, h, d, yaw, px, pz), t = hero ? P.M.tape : P.M.card2, tw = Math.min(w, d) * (hero ? .2 : .14);
    [["back", w], ["left", d], ["right", d], ["front", w]].forEach(function (q) {
      var f = b[q[0]], n = q[1]; if (!f.seen()) return; var a = q[0] === "front" || q[0] === "back"; f.rect(0, 0, n, h, faceTone(m, f), true);
      if (a) f.rect(n / 2 - tw / 2, h * .62, tw, h * .38, faceTone(t, f)); else if (hero) f.rect(n * .5 - tw / 2, 0, tw, h, faceTone(m, f));
      if (hero || h > .5) { f.rect(n * .09, h * .13, n * .26, h * .2, P.K(P.M.white[1])); if (hero) f.rects([[n * .12, h * .25, n * .2, h * .03], [n * .12, h * .18, n * .13, h * .03]], P.K("#5a6bb0")); }
      if (hero && a) f.textC("三豊運輸", n * .5, h * .4, h * .15, P.K("#a3452f"), 0);
    });
    if (b.top.seen()) { b.top.rect(0, 0, w, d, faceTone(m, b.top), true); b.top.rect(w / 2 - tw / 2, 0, tw, d, faceTone(t, b.top)); if (hero) b.top.rect(w * .62, d * .12, w * .27, d * .2, P.K("#fff")); }
    return b;
  };

  /* ---------- a paper roll standing on its end: radius r, height h ---------- */
  P.roll = function (x, y, z, r, h, cols) {
    cols = cols || ["#fff4e2", "#f3dcc4", "#c69bb0", "#a8829f"]; var n = 20, T = [], Bt = [], i, g; for (i = 0; i < n; i++) { g = i / n * 6.2832; T.push([x + Math.cos(g) * r, y + h, z + Math.sin(g) * r]); Bt.push([x + Math.cos(g) * r, y, z + Math.sin(g) * r]); }
    var a = Math.atan2(E.C.z - z, E.C.x - x), sa = Math.atan2(L.sun[2], L.sun[0]);
    var strip = function (a0, a1, col) { var p = [], q = []; for (var k = 0; k <= 8; k++) { var t = a0 + (a1 - a0) * k / 8; p.push([x + Math.cos(t) * r, y + h, z + Math.sin(t) * r]); q.unshift([x + Math.cos(t) * r, y, z + Math.sin(t) * r]); } E.poly(p.concat(q), P.K(col), true); };
    strip(a - 1.6, a + 1.6, cols[1]); var side = Math.sin(sa - a) > 0 ? 1 : -1; strip(a - side * 1.6, a - side * .5, cols[2]); strip(a + side * .7, a + side * 1.15, cols[0]);
    E.poly(T, P.K(cols[0]), true); var f = E.face([x, y + h, z], [1, 0, 0], [0, 0, 1]); f.disc(0, 0, r * .72, P.K(cols[1]), 20); f.disc(0, 0, r * .66, P.K(cols[0]), 20); f.disc(0, 0, r * .24, P.K("#b07b72"), 12); f.disc(0, 0, r * .15, P.K("#5d3a6e"), 10);
  };

  /* ---------- a counterbalance forklift, forks forward (+z), carrying lift metres up ---------- */
  P.forklift = function (x, z, yaw, o) {
    o = o || {}; var M = P.M, y0 = o.y || 0, lift = o.lift || .15, c = Math.cos(yaw), s = Math.sin(yaw), dx = E.C.x - x, dz = E.C.z - z, lx = dx * c - dz * s, lz = dx * s + dz * c, sd = lx > 0 ? 1 : -1;
    function S(X, Y, Z, w, h, d, m) { return P.solid(x + X, y0 + Y, z + Z, w, h, d, m, yaw, x, z); }
    function G(X, Y, Z) { return [x + X * c + Z * s, y0 + Y, z - X * s + Z * c]; }
    E.ctx.globalAlpha = .4; E.poly([G(-.75, .01, -1.1), G(.75, .01, -1.1), G(.75, .01, 2.2), G(-.75, .01, 2.2)], o.shadowCol || "#120f46"); E.ctx.globalAlpha = 1;
    function wheelAt(X, Z, r) { var n = 14, f = E.face(G(X, r, Z), sd > 0 ? [s, 0, c] : [-s, 0, -c], [0, 1, 0]), f2 = E.face(G(X - sd * .22, r, Z), sd > 0 ? [s, 0, c] : [-s, 0, -c], [0, 1, 0]); f2.disc(0, 0, r, P.K(M.tyre[1]), n); f.disc(0, 0, r, P.K(M.tyre[1]), n); f.disc(0, 0, r * .56, P.K(M.yellow[1]), n); f.disc(0, 0, r * .26, P.K(M.steel[0]), 8); }
    var parts = [
      [-1, function () { wheelAt(-sd * .5, .62, .34); wheelAt(-sd * .5, -.7, .27); }],
      [-.9, function () { S(-.55, .3, -1.15, 1.1, .75, .7, M.yellow); S(-.55, .3, -.5, 1.1, .5, 1.3, M.yellow); S(-.55, .3, -1.2, 1.1, .3, .4, M.dark); }],
      [0, function () { S(-.3, .8, -.45, .6, .16, .55, M.dark); S(-.3, .9, -.55, .6, .6, .14, M.dark); S(-.06, .8, .45, .12, .5, .1, M.dark); }],
      [.1, function () { [[-.52, -.95], [.46, -.95], [-.52, .68], [.46, .68]].forEach(function (p) { S(p[0], .8, p[1], .07, 1.42, .07, M.dark); }); S(-.56, 2.18, -1.0, 1.12, .08, 1.8, M.dark); S(-.42, 2.27, -.7, .26, .1, .2, M.yellow); }],
      [.2, function () { wheelAt(sd * .56, .62, .34); wheelAt(sd * .56, -.7, .27); }]
    ];
    function mast() { S(-.4, .08, .98, .1, 2.35, .14, M.steel); S(.3, .08, .98, .1, 2.35, .14, M.steel); S(-.4, 2.34, .98, .8, .09, .14, M.steel); S(-.5, lift, 1.12, 1, .5, .07, M.dark); }
    function forks() { S(-.36, lift, 1.18, .12, .06, 1.1, M.steel); S(.24, lift, 1.18, .12, .06, 1.1, M.steel); if (o.load) o.load(G(0, lift + .06, 1.75), yaw); }
    if (lz > .5) { parts.forEach(function (p) { p[1](); }); mast(); forks(); } else { forks(); mast(); parts.forEach(function (p) { p[1](); }); }
  };
  P.pallet = function (x, y, z, yaw) { var M = P.M; [-.48, -.08, .34].forEach(function (a) { P.solid(x + a, y, z - .5, .14, .1, 1, M.wood, yaw, x, z); }); P.solid(x - .5, y + .1, z - .5, 1, .04, 1, M.wood, yaw, x, z); };

  /* ---------- plants: sprites, drawn once per colour set. The drawing is 240 units tall, standing at (130, 252) ---------- */
  function clump(c, r, cx, cy, w, h, n) { /* one bumpy silhouette: a core and bumps of uneven size round it */
    c.beginPath(); c.ellipse(cx, cy, w * .4, h * .4, 0, 0, 7);
    for (var i = 0; i < n; i++) { var g = (i + r() * .5) / n * 6.2832, R = Math.min(w, h) * (.17 + r() * .11), x = cx + Math.cos(g) * (w / 2 - R), y = cy + Math.sin(g) * (h / 2 - R); c.moveTo(x + R, y); c.arc(x, y, R, 0, 7); } c.fill();
  }
  function dome(c, r, cx, base, w, h, n) { c.beginPath(); for (var i = 0; i < n; i++) { var u = n > 1 ? i / (n - 1) : .5, R = h * (.36 + r() * .16) * (1 - .35 * Math.abs(u - .5)), x = cx - w / 2 + R + (w - 2 * R) * u, y = base - (h - R) * (1 - Math.pow(Math.abs(u - .46) * 1.75, 2)); y = Math.min(y, base - R * .3); c.moveTo(x + R, y); c.arc(x, y, R, 0, 7); c.rect(x - R * .98, y, R * 1.96, Math.max(0, base - y)); } c.fill(); }
  function leaves(c, r, col, x, y, w, h, n, L) { c.strokeStyle = col; c.lineCap = "round"; c.lineWidth = 4.4; for (var i = 0; i < n; i++) { var a = x + (r() - .5) * w, b = y + (r() - .5) * h, q = L * (.6 + r() * .7); c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(a + q * .5, b - q * .34, a + q, b); c.stroke(); } }
  P.tree = function (kind, pal, seed) {
    return E.sprite("tree" + kind + pal.join("") + seed, 260, 256, 130, 250, 1.3, function (c) {
      var r = E.rng(seed * 77 + 5), i;
      c.beginPath(); c.rect(0, 0, 260, 252); c.clip();
      if (kind === "cedar") {
        c.fillStyle = pal[3]; c.fillRect(123, 214, 14, 38);
        for (i = 0; i < 5; i++) { var y = 226 - i * 38, w = 72 - i * 11; c.fillStyle = pal[2]; c.beginPath(); c.moveTo(130, y - 70); c.quadraticCurveTo(130 + w * .45, y - 20, 130 + w, y); c.quadraticCurveTo(130, y + 18, 130 - w, y); c.quadraticCurveTo(130 - w * .45, y - 20, 130, y - 70); c.fill(); c.fillStyle = pal[1]; c.beginPath(); c.moveTo(130, y - 70); c.quadraticCurveTo(130 - w * .45, y - 20, 130 - w, y); c.quadraticCurveTo(130 - w * .2, y + 12, 130 + w * .3, y + 6); c.quadraticCurveTo(130 + w * .12, y - 26, 130, y - 70); c.fill(); c.fillStyle = pal[0]; c.beginPath(); c.moveTo(130, y - 70); c.quadraticCurveTo(130 - w * .45, y - 20, 130 - w, y); c.quadraticCurveTo(130 - w * .7, y + 4, 130 - w * .5, y + 3); c.quadraticCurveTo(130 - w * .3, y - 24, 130, y - 70); c.fill(); }
        return;
      }
      if (kind === "bush") { c.fillStyle = pal[2]; dome(c, r, 130, 252, 236, 128, 5); c.save(); c.globalCompositeOperation = "source-atop"; c.fillStyle = pal[1]; dome(c, r, 108, 262, 206, 118, 5); c.fillStyle = pal[0]; clump(c, r, 84, 178, 104, 62, 7); leaves(c, r, pal[2], 150, 212, 130, 46, 6, 18); leaves(c, r, pal[1], 82, 180, 70, 30, 4, 15); c.restore(); return; }
      var tall = kind === "tall", w2 = tall ? 126 : 190, h2 = tall ? 186 : 158, cy = tall ? 100 : 92;
      c.fillStyle = pal[3]; c.beginPath(); c.moveTo(118, 252); c.quadraticCurveTo(124, 210, 123, 150); c.lineTo(138, 150); c.quadraticCurveTo(137, 214, 146, 252); c.fill(); c.beginPath(); c.moveTo(127, 204); c.quadraticCurveTo(112, 176, 88, 160); c.lineTo(98, 154); c.quadraticCurveTo(122, 172, 134, 188); c.fill();
      c.fillStyle = pal[2]; clump(c, r, 130, cy, w2, h2, 9); c.save(); c.globalCompositeOperation = "source-atop"; c.beginPath(); c.rect(0, 0, 260, cy + h2 * .5 - 8); c.clip();
      c.fillStyle = pal[1]; clump(c, r, 114, cy - 14, w2 * .92, h2 * .86, 9); c.fillStyle = pal[0]; clump(c, r, 96, cy - 34, w2 * .58, h2 * .48, 8);
      leaves(c, r, pal[2], 144, cy + 8, w2 * .62, h2 * .5, 7, 19); leaves(c, r, pal[1], 92, cy - 32, w2 * .36, h2 * .28, 4, 15); leaves(c, r, pal[0], 130, cy - 4, w2 * .55, h2 * .4, 5, 15); c.restore();
    });
  };
  P.GREEN = { far: ["#7ed8b4", "#5cc4a6", "#3fae9c", "#2f8f8d"], mid: ["#8fd84f", "#4fb653", "#1f8f5c", "#5a4a63"], near: ["#5fc24a", "#1f9150", "#0b6650", "#4a3560"], deep: ["#1b7c55", "#0d5a4d", "#083f47", "#2c2350"], autumn: ["#ffd25a", "#f7a23b", "#dd6a45", "#6a3a5a"] };

  /* ---------- clouds: piled tops on a dead-flat base, 2 tones; and round-ended streaks ---------- */
  P.cloud = function (seed, pal) {
    return E.sprite("cloud" + seed + pal.join(""), 760, 330, 380, 290, 1.3, function (c) {
      var r = E.rng(seed * 131 + 3), n = 5 + Math.floor(r() * 3), pk = .3 + r() * .4, w = 480 + r() * 90, x0 = 380 - w / 2, T = [], i, B = 270;
      for (i = 0; i < n; i++) { var u = i / (n - 1), k = Math.max(0, 1 - Math.pow(Math.abs(u - pk) / Math.max(pk, 1 - pk), 1.5)), R = 34 + 74 * k * (.8 + r() * .4) + r() * 10; T.push([x0 + 30 + (w - 60) * u, B - R * (.35 + .62 * k), R]); }
      function shape(dx, dy, g, up) { c.beginPath(); c.roundRect(x0 + dx - 22, B - 40 + dy, w + 44, 80, 40); T.forEach(function (t) { c.moveTo(t[0] + dx + t[2] * g, t[1] + dy); c.arc(t[0] + dx, t[1] + dy, t[2] * g, 0, 7); }); c.ellipse(x0 + dx + w * .5, B + dy, w * .4, 74, 0, 0, 7); c.fill(); }
      c.save(); c.beginPath(); c.rect(0, 0, 760, B); c.clip(); c.fillStyle = pal[0]; shape(0, 0, 1); c.globalCompositeOperation = "source-atop"; c.fillStyle = pal[1]; shape(30, 58, .94); if (pal[2]) { c.fillStyle = pal[2]; shape(64, 104, .86); } c.restore();
      /* a loose streak under the base */
      c.fillStyle = pal[1]; c.beginPath(); c.roundRect(x0 + w * (.42 + r() * .1), B + 10, w * .5, 13, 6.5); c.fill(); c.fillStyle = pal[0]; c.beginPath(); c.roundRect(x0 + w * .1, B + 10, w * .24, 13, 6.5); c.fill();
    });
  };
  P.streak = function (x, y, w, h, col, a) { var c = E.ctx; c.globalAlpha = a == null ? 1 : a; c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, h / 2); c.fill(); c.globalAlpha = 1; };

  /* ---------- a small house: gable roof along its width ---------- */
  P.house = function (x, z, w, d, h, yaw, wall, roof, lod) {
    var b = E.box(x - w / 2, 0, z - d / 2, w, h, d, yaw), rh = d * .36, o = .5, Q = function (X, Y, Z) { return b.P(x + X, Y, z + Z); }, hw = w / 2, hd = d / 2;
    [["back", w], ["left", d], ["right", d], ["front", w]].forEach(function (q) {
      var f = b[q[0]], n = q[1], g = q[1] === d && q[0] !== "front" && q[0] !== "back"; if (!f.seen()) return; var t = faceTone(wall, f);
      if (g) f.poly([[0, 0], [n, 0], [n, h], [n / 2, h + rh], [0, h]], t, true); else f.rect(0, 0, n, h, t, true);
      if (!lod) { var win = P.K(P.M.glass[2]); if (g) f.rects([[n * .2, h * .4, n * .22, h * .34], [n * .58, h * .4, n * .22, h * .34]], win); else { f.rects([[n * .12, h * .38, n * .2, h * .36], [n * .68, h * .38, n * .2, h * .36]], win); f.rect(n * .43, 0, n * .14, h * .64, P.K("#a9694f")); }
        /* near the lens: frames, panes, a step, the shade under the eaves */
        var fine = E.smooth(E.C.f / Math.max(1, E.depth(x, h / 2, z)), 20, 34); if (fine > 0) { var cx = E.ctx, wh = P.K("#ffffff"), sh = P.tone([wall[1], wall[2], wall[2]], .1), wn = g ? [[n * .2, h * .4, n * .22, h * .34], [n * .58, h * .4, n * .22, h * .34]] : [[n * .12, h * .38, n * .2, h * .36], [n * .68, h * .38, n * .2, h * .36]], o1 = .09;
          cx.globalAlpha = fine; if (!g) f.rect(0, h - .62, n, .62, sh); f.rect(0, 0, n, .22, sh);
          wn.forEach(function (r) { f.rects([[r[0] - o1, r[1] - o1, r[2] + 2 * o1, o1], [r[0] - o1, r[1] + r[3], r[2] + 2 * o1, o1], [r[0] - o1, r[1], o1, r[3]], [r[0] + r[2], r[1], o1, r[3]], [r[0] + r[2] / 2 - .035, r[1], .07, r[3]]], wh); f.poly([[r[0], r[1] + r[3] * .35], [r[0] + r[2] * .3, r[1] + r[3]], [r[0], r[1] + r[3]]], P.K(P.M.glass[1])); f.rect(r[0] - .2, r[1] - .24, r[2] + .4, .13, sh); });
          if (!g) { f.rects([[n * .43 - o1, 0, o1, h * .64 + o1], [n * .57, 0, o1, h * .64 + o1], [n * .43, h * .64, n * .14, o1]], wh); f.rect(n * .43, h * .46, n * .14, h * .12, P.K("#ffe2a8")); f.rect(n * .43 - .35, 0, n * .14 + .7, .16, wh); }
          cx.globalAlpha = 1; } }
    });
    var A = [Q(-hw - o, h - .25, -hd - o), Q(hw + o, h - .25, -hd - o), Q(hw + o, h + rh + .15, 0), Q(-hw - o, h + rh + .15, 0)], Bk = [Q(hw + o, h - .25, hd + o), Q(-hw - o, h - .25, hd + o), Q(-hw - o, h + rh + .15, 0), Q(hw + o, h + rh + .15, 0)];
    var c = Math.cos(yaw || 0), s = Math.sin(yaw || 0), k = .8, m = .6, ta = P.tone(roof, P.sunOn(-s * m, k, -c * m)), tb = P.tone(roof, P.sunOn(s * m, k, c * m)), front = (E.C.x - x) * -s + (E.C.z - z) * -c > 0;
    if (front) { E.poly(Bk, tb, true); E.poly(A, ta, true); } else { E.poly(A, ta, true); E.poly(Bk, tb, true); }
    if (!lod) { var fi = E.smooth(E.C.f / Math.max(1, E.depth(x, h, z)), 20, 34); if (fi > 0) { var R = front ? A : Bk, u = function (a, v) { var l = [0, 1, 2].map(function (i) { return R[0][i] + (R[3][i] - R[0][i]) * v; }), r = [0, 1, 2].map(function (i) { return R[1][i] + (R[2][i] - R[1][i]) * v; }); return [0, 1, 2].map(function (i) { return l[i] + (r[i] - l[i]) * a; }); }, line = P.tone([roof[1], roof[2], roof[2]], .2); E.ctx.globalAlpha = fi; [.25, .5, .75].forEach(function (v) { E.line3([u(0, v), u(1, v)], line, .05, .8); }); E.line3([R[0], R[1]], P.K("#ffffff"), .16, 1); E.line3([R[2], R[3]], line, .2, 1); E.ctx.globalAlpha = 1; } }
  };
  /* ---------- a flat-roofed block with rows of windows ----------  o: {floor, bay, win, band, roof} */
  P.block = function (x, z, w, d, h, yaw, m, o) {
    o = o || {}; var b = P.solid(x - w / 2, 0, z - d / 2, w, h, d, m, yaw), k = E.C.f / Math.max(1, E.depth(x, h / 2, z)), fl = o.floor || 3.6, bay = o.bay || 3.4;
    if (fl * k < 5) { bay *= 1; fl *= 2; if (fl * k < 5) return b; }
    [["back", w], ["left", d], ["right", d], ["front", w]].forEach(function (q) {
      var f = b[q[0]], n = q[1]; if (!f.seen()) return; var nx = Math.max(1, Math.floor((n - 1) / bay)), ny = Math.max(1, Math.floor((h - 2) / fl)), l = [], gx = (n - nx * bay) / 2, dk = P.K(mix(faceTone(m, f), o.win || "#3a66b8", o.wk || .55));
      if (o.band) for (var j = 0; j < ny; j++) l.push([.8, 1.4 + j * fl, n - 1.6, fl * .5]); else for (j = 0; j < ny; j++) for (var i = 0; i < nx; i++) l.push([gx + i * bay + bay * .2, 1.4 + j * fl, bay * .6, fl * .52]);
      f.rects(l, dk);
    });
    if (b.top.seen() && w > 8) { P.solid(x - w * .2, h, z - d * .1, w * .3, 2, d * .3, m, yaw, x, z); }
    return b;
  };

  /* ---------- Mt Fuji: body in two tones, a snow cap that runs down in uneven tongues ---------- */
  P.fuji = function (key, pal) { /* pal: body lit, body shade, snow lit, snow shade, foot haze */
    return E.sprite("fuji" + key, 1400, 520, 700, 500, 1.1, function (c) {
      function body() { c.beginPath(); c.moveTo(0, 500); c.bezierCurveTo(230, 452, 440, 330, 596, 92); c.quadraticCurveTo(612, 66, 634, 70); c.lineTo(664, 62); c.lineTo(700, 72); c.lineTo(738, 60); c.lineTo(766, 70); c.quadraticCurveTo(786, 66, 804, 92); c.bezierCurveTo(960, 330, 1170, 452, 1400, 500); c.closePath(); }
      c.fillStyle = pal[0]; body(); c.fill(); c.save(); body(); c.clip(); c.fillStyle = pal[1];
      c.beginPath(); c.moveTo(740, 40); c.lineTo(716, 150); c.lineTo(772, 214); c.lineTo(738, 300); c.lineTo(842, 380); c.lineTo(800, 440); c.lineTo(930, 510); c.lineTo(1420, 520); c.lineTo(860, 40); c.fill();
      c.globalAlpha = .55; [[520, 330, 430, 500, 520, 500], [610, 300, 560, 500, 640, 500], [420, 400, 300, 500, 380, 500]].forEach(function (t) { c.beginPath(); c.moveTo(t[0], t[1]); c.quadraticCurveTo(t[2] + 60, 420, t[2], t[3]); c.lineTo(t[4], t[5]); c.closePath(); c.fill(); }); c.globalAlpha = 1;
      function snow() { c.beginPath(); c.moveTo(560, 20); c.lineTo(452, 250); [[470, 262, 486, 250], [494, 300, 516, 318], [528, 270, 540, 232], [552, 262, 566, 286], [578, 262, 586, 222], [604, 290, 618, 344], [634, 366, 642, 326], [650, 290, 668, 240], [684, 300, 700, 306], [716, 268, 726, 226], [744, 300, 758, 336], [772, 366, 782, 318], [792, 262, 806, 224], [828, 306, 842, 292], [856, 250, 872, 222], [894, 262, 908, 262], [926, 256, 944, 262]].forEach(function (q) { c.quadraticCurveTo(q[0], q[1], q[2], q[3]); }); c.lineTo(860, 20); c.closePath(); c.fill(); }
      c.fillStyle = pal[2]; snow(0); c.save(); c.beginPath(); c.moveTo(740, 40); c.lineTo(716, 150); c.lineTo(772, 214); c.lineTo(738, 300); c.lineTo(842, 420); c.lineTo(1100, 420); c.lineTo(860, 20); c.closePath(); c.clip(); c.fillStyle = pal[3]; snow(0); c.restore();
      var g = c.createLinearGradient(0, 330, 0, 500); g.addColorStop(0, E.rgba(pal[4], 0)); g.addColorStop(1, pal[4]); c.fillStyle = g; c.fillRect(0, 330, 1400, 190); c.restore();
    });
  };

  /* ---------- a car, plain, any colour; heading as for the truck ---------- */
  P.car = function (x, z, yaw, m, y0) {
    y0 = y0 || 0; var c = Math.cos(yaw), s = Math.sin(yaw), G = function (X, Y, Z) { return [x + X * c + Z * s, y0 + Y, z - X * s + Z * c]; }, ctx = E.ctx;
    var dx = E.C.x - x, dz = E.C.z - z, lx = dx * c - dz * s, lz = dx * s + dz * c, ly = E.C.y - y0, sd = lx > 0 ? 1 : -1, px = E.C.f / Math.max(1, E.depth(x, y0, z)), near = px > 9;
    var W = .86, i, k, sun = P.sunOn(sd * c, 0, -sd * s) > .05, top = P.K(mix(m[0], "#ffffff", .3)), side = P.K(sun ? mix(m[0], m[1], .35) : mix(m[1], m[2], .25)), low = P.K(sun ? mix(m[1], m[2], .2) : m[2]), end = P.K(sun ? mix(m[1], m[2], .35) : mix(m[1], m[0], .3)), dark = P.K("#20245a"), tyre = P.K(P.M.tyre[1]), glass = P.K("#8fd6f6"), pane = P.K("#5fa8e6");
    function disc(X, Z, y, r, a0, a1, n) { var q = []; for (var j = 0; j <= n; j++) { var g = a0 + (a1 - a0) * j / n; q.push(G(X, y + Math.sin(g) * r, Z + Math.cos(g) * r)); } return q; }
    function mir(q) { return q.map(function (p) { return G(sd * p[0], p[1], p[2]); }); }
    ctx.globalAlpha = .32; E.poly([[-.95, -2.2], [1.5, -1.7], [1.5, 2.5], [-.95, 2.15]].map(function (p) { return G(p[0], .01, p[1]); }), P.K("#1d2a62")); ctx.globalAlpha = 1;
    /* what shows under the body, and the wheels on the far side */
    E.poly([G(-sd * .7, .16, -1.7), G(-sd * .7, .16, 1.7), G(sd * .7, .16, 1.7), G(sd * .7, .16, -1.7)], dark); [-1.3, 1.3].forEach(function (Z) { E.poly(disc(-sd * .8, Z, .33, .33, 0, 6.2832, 10), tyre); });
    /* the end that faces us */
    var e = lz > 0 ? 1 : -1, ez = e * 2.1, eh = e > 0 ? .7 : .84;
    if (Math.abs(lz) > 2.1) {
      E.poly([G(-W, .28, ez), G(W, .28, ez), G(W, eh, ez), G(-W, eh, ez)], end, true); E.poly([G(-W, .26, ez), G(W, .26, ez), G(W, .42, ez), G(-W, .42, ez)], dark);
      if (px > 4) [-1, 1].forEach(function (q) { var a = q * .8, b = q * .44, v = e > 0 ? [.5, .64] : [.58, .74]; E.poly([G(a, v[0], ez), G(b, v[0], ez), G(b, v[1], ez), G(a, v[1], ez)], e > 0 ? "#fffbe0" : "#f23f42"); if (near && e < 0) E.poly([G(b, v[0], ez), G(b - q * .1, v[0], ez), G(b - q * .1, v[1], ez), G(b, v[1], ez)], "#ffc25a"); });
      if (near) E.poly([G(-.24, .46, ez), G(.24, .46, ez), G(.24, .6, ez), G(-.24, .6, ez)], P.K("#f4f7ff"));
    }
    /* bonnet, waist and boot from above */
    var pr = [[-2.1, .84], [-2, .92], [-1.45, .95], [.95, .95], [1.85, .82], [2.1, .7]]; if (ly > .9) for (i = 0; i < 5; i++) E.poly([G(-W, pr[i][1], pr[i][0]), G(W, pr[i][1], pr[i][0]), G(W, pr[i + 1][1], pr[i + 1][0]), G(-W, pr[i + 1][1], pr[i + 1][0])], i === 0 || i === 4 ? P.K(m[0]) : top, true);
    if (near && ly > 1) { E.line3([G(-.6, .945, 1), G(-.52, .84, 1.8), G(.52, .84, 1.8), G(.6, .945, 1)], P.K(m[1]), .025, 1); }
    /* the side: one shape, arches, wheels */
    if (Math.abs(lx) > W * .9) {
      E.poly([[W, .28, -2.06], [W, .28, 2.06], [W, .7, 2.1]].concat(pr.slice().reverse().slice(1).map(function (p) { return [W, p[1], p[0]]; })).map(function (p) { return G(sd * p[0], p[1], p[2]); }), side, true);
      E.poly(mir([[W, .28, -2.06], [W, .28, 2.06], [W, .41, 2.08], [W, .41, -2.08]]), low);
      if (near) { E.line3(mir([[W, .42, -.62], [W, .93, -.5]]), low, .03, 1); E.line3(mir([[W, .42, .72], [W, .93, .72]]), low, .03, 1); E.poly(mir([[W, .76, -.42], [W, .76, -.2], [W, .8, -.2], [W, .8, -.42]]), low); E.poly(mir([[W, .76, .3], [W, .76, .52], [W, .8, .52], [W, .8, .3]]), low); E.poly(mir([[W, .52, 2.09], [W, .66, 2.09], [W, .66, 1.86], [W, .56, 1.9]]), "#fffbe0"); E.poly(mir([[W, .6, -2.09], [W, .76, -2.09], [W, .76, -1.9], [W, .62, -1.92]]), "#f23f42"); }
    }
    [-1.3, 1.3].forEach(function (Z) { E.poly(disc(sd * W, Z, .33, .42, 0, Math.PI, 9), dark); E.poly(disc(sd * (W - .02), Z, .33, .33, 0, 6.2832, 14), tyre); if (px > 5) { E.poly(disc(sd * (W + .005), Z, .33, .2, 0, 6.2832, 12), P.K("#dfe6f7")); if (near) E.poly(disc(sd * (W + .01), Z, .33, .075, 0, 6.2832, 8), P.K("#8391c6")); } });
    function mirror(q) { var v = function (Y, Z) { return G(q * 1.02, Y, Z); }; E.poly([v(.92, .86), v(.92, 1.02), v(1.05, 1.02), v(1.05, .86)], q === sd ? low : dark); }
    if (near) mirror(-sd);
    /* the cabin leans in on every side */
    var lo = [[-.8, -1.62], [.8, -1.62], [.8, 1.12], [-.8, 1.12]], hi = [[-.62, -.98], [.62, -.98], [.62, .3], [-.62, .3]], nn = [[0, -1], [1, 0], [0, 1], [-1, 0]], Y0 = .94, Y1 = 1.44;
    for (i = 0; i < 4; i++) {
      if (nn[i][0] * lx + nn[i][1] * lz < .7) continue; var a = lo[i], b = lo[(i + 1) % 4], f = hi[i], h = hi[(i + 1) % 4], sideway = nn[i][0] !== 0;
      var at = function (u, v) { var p0 = a[0] + (b[0] - a[0]) * u, p1 = a[1] + (b[1] - a[1]) * u, q0 = f[0] + (h[0] - f[0]) * u, q1 = f[1] + (h[1] - f[1]) * u; return G(p0 + (q0 - p0) * v, Y0 + (Y1 - Y0) * v, p1 + (q1 - p1) * v); };
      E.poly([at(0, 0), at(1, 0), at(1, 1), at(0, 1)], sideway ? side : end, true); (sideway ? [[.09, .5], [.55, .91]] : [[.06, .94]]).forEach(function (q) { E.poly([at(q[0], .1), at(q[1], .1), at(q[1], .88), at(q[0], .88)], sideway ? pane : glass); if (near) { var w = q[1] - q[0]; E.poly([at(q[0] + w * .2, .1), at(q[0] + w * .42, .1), at(q[0] + w * .62, .88), at(q[0] + w * .4, .88)], sideway ? glass : P.K("#c9f3ff")); } });
    }
    E.poly(hi.map(function (p) { return G(p[0], Y1, p[1]); }), top, true);
    if (near) mirror(sd);
  };
  /* ---------- a bank of cloud that closes over the picture (k 0 .. 1). mode "in": from the edges to the middle;
     "up": from below; "down": from above ---------- */
  P.veil = function (k, mode, t) {
    if (k <= 0) return; var c = E.ctx, W = V.W, r = E.rng(9), n = Math.max(4, Math.round(W / 230)) + 2, m = 7, L = [], i, j, e = E.sine(k, 0, .9), push = 1 - e;
    for (j = 0; j < m; j++) for (i = 0; i < n; i++) {
      var x = ((i + .5 + (r() - .5) * .7) / n * 1.3 - .15) * W, y = ((j + .5 + (r() - .5) * .7) / m * 1.3 - .15) * 1080, R = 150 + r() * 130, s = Math.sin((t || 0) * .8 + r() * 6) * 7;
      if (mode === "in") { var X = (x - W / 2) / (W / 2), Y = (y - 540) / 540, d = Math.max(.02, Math.hypot(X, Y)), q = 1 + push * (1.55 + 700 / W * .4) / d; x = W / 2 + X * q * W / 2; y = 540 + Y * q * 540; } else y += (mode === "up" ? 1 : -1) * push * 1560;
      if (x < -R - 90 || x > W + R + 90 || y < -R - 90 || y > 1170 + R) continue; L.push([x + s, y, R]);
    }
    /* the shade lies on the side of the opening */
    [["#a9d4f1", 66], ["#d5ecfa", 34], ["#ffffff", 0]].forEach(function (q) {
      c.beginPath(); L.forEach(function (o) { var x = o[0], y = o[1], d; if (mode === "in") { d = Math.hypot(x - W / 2, y - 540) || 1; x -= (x - W / 2) / d * q[1]; y -= (y - 540) / d * q[1]; } else y -= (mode === "up" ? 1 : -1) * q[1]; c.moveTo(x + o[2], y); c.arc(x, y, o[2], 0, 7); }); c.fillStyle = q[0]; c.fill();
    });
    var f = mode === "in" ? E.smooth(k, .64, .78) : E.smooth(k, .46, .66); if (f > 0) { c.globalAlpha = mode === "in" ? f : E.smooth(k, .8, .95); c.fillStyle = "#ffffff"; c.fillRect(0, 0, W, 1080);
      /* inside the cloud: soft folds of it keep coming past the lens, so the move never stops */
      var N = 9, F = [], dy = mode === "in" ? 0 : push * 1560; for (i = 0; i < N; i++) { var u = E.mod(i / N + t * .55, 1), lap = Math.floor(i / N + t * .55), an = (i * 2.4 + lap * 1.7) % 6.2832; F.push([u, an]); }
      F.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (q) { var z = 1.15 - q[0], far = .34 / z, x = W / 2 + Math.cos(q[1]) * far * Math.max(W, 900) * .8, y = 540 + Math.sin(q[1]) * far * 700 + dy, R = 150 / z, g = E.smooth(q[0], 0, .3) * f; if (x < -R || x > W + R || y < -R || y > 1080 + R) return; c.globalAlpha = g; [["#dcedf9", 0], ["#eef6fc", .13], ["#ffffff", .27]].forEach(function (k) { c.fillStyle = k[0]; c.beginPath(); [[0, 0, 1], [.85, .3, .7], [-.8, .34, .66]].forEach(function (o) { var X = x + o[0] * R, Y = y + (o[1] + k[1]) * R; c.moveTo(X + R * o[2], Y); c.arc(X, Y, R * o[2], 0, 7); }); c.fill(); }); });
      c.globalAlpha = 1; }
  };
  /* ---------- a mountain for the map: two tones and a little snow ---------- */
  P.mount = function (v, pal) { return E.sprite("mount" + v + pal.join(""), 200, 140, 100, 128, 1, function (c) { var r = E.rng(v + 3), p = 88 + r() * 24, h = 14 + r() * 24; c.fillStyle = pal[0]; c.beginPath(); c.moveTo(6, 128); c.quadraticCurveTo(p - 34, 96, p - 8, h + 4); c.quadraticCurveTo(p, h - 6, p + 8, h + 4); c.quadraticCurveTo(p + 38, 96, 194, 128); c.closePath(); c.fill(); c.save(); c.clip(); c.fillStyle = pal[1]; c.beginPath(); c.moveTo(p + 2, h - 8); c.lineTo(p - 6, h + 34); c.lineTo(p + 14, h + 60); c.lineTo(p + 2, 140); c.lineTo(200, 140); c.lineTo(200, 0); c.fill(); c.fillStyle = pal[2]; c.beginPath(); c.moveTo(p - 60, h - 10); c.lineTo(p - 30, h + 40); c.lineTo(p - 12, h + 24); c.lineTo(p, h + 42); c.lineTo(p + 12, h + 22); c.lineTo(p + 32, h + 38); c.lineTo(p + 60, h - 10); c.fill(); c.restore(); }); };
  /* ---------- Tokyo Tower, seen straight on: 333 m = 666 units ---------- */
  P.tower = function (key, red, dark, white, shade) {
    return E.sprite("tower" + key, 320, 700, 160, 684, 1.5, function (c) {
      var half = function (y) { var u = (684 - y) / 666; return u > .75 ? 5 : 128 * Math.pow(1 - u / .82, 1.75) + 6; }, i, y, seg = [684, 610, 540, 476, 418, 366, 320, 284, 250, 222, 196, 176];
      function leg(k, col, w) { c.beginPath(); for (y = 684; y >= 176; y -= 6) c[y === 684 ? "moveTo" : "lineTo"](160 + k * half(y), y); for (y = 176; y <= 684; y += 6) c.lineTo(160 + k * (half(y) - w * (.45 + .55 * (y - 176) / 508)), y); c.fillStyle = col; c.fill(); }
      c.lineCap = "round"; for (i = 0; i + 1 < seg.length; i++) { var a = seg[i], b = seg[i + 1], ha = half(a) - 6, hb = half(b) - 4; c.strokeStyle = i % 3 === 2 ? shade : dark; c.lineWidth = Math.max(2.4, 7 - i * .5); c.beginPath(); if (i > 0) { c.moveTo(160 - ha, a); c.lineTo(160 + hb, b); c.moveTo(160 + ha, a); c.lineTo(160 - hb, b); } c.moveTo(160 - hb, b); c.lineTo(160 + hb, b); c.stroke(); }
      leg(-1, red, 26); leg(1, dark, 26); c.save(); [[476, 418], [250, 222]].forEach(function (q) { c.beginPath(); c.rect(0, q[1], 320, q[0] - q[1]); c.save(); c.clip(); leg(-1, white, 26); leg(1, shade, 26); c.restore(); }); c.restore();
      /* arch between the feet, two decks, mast */
      c.strokeStyle = red; c.lineWidth = 9; c.beginPath(); c.moveTo(62, 684); c.quadraticCurveTo(160, 560, 258, 684); c.stroke();
      c.fillStyle = white; c.beginPath(); c.roundRect(116, 372, 88, 34, 5); c.fill(); c.fillStyle = shade; c.beginPath(); c.roundRect(160, 372, 44, 34, 5); c.fill(); c.fillStyle = "#4a5bb8"; c.fillRect(120, 380, 80, 7); c.fillRect(120, 392, 80, 6); c.fillStyle = red; c.fillRect(112, 406, 96, 6);
      c.fillStyle = white; c.beginPath(); c.roundRect(140, 180, 40, 22, 4); c.fill(); c.fillStyle = shade; c.fillRect(160, 180, 20, 22); c.fillStyle = "#4a5bb8"; c.fillRect(143, 187, 34, 6);
      c.fillStyle = red; c.fillRect(153, 104, 14, 76); c.fillStyle = dark; c.fillRect(160, 104, 7, 76); c.fillStyle = white; c.fillRect(154, 128, 12, 20); c.fillStyle = red; c.fillRect(156.5, 40, 7, 64); c.fillStyle = white; c.fillRect(156.5, 62, 7, 16); c.fillStyle = red; c.fillRect(158.5, 14, 3, 28);
    });
  };
  /* ---------- an airliner from the side, nose to the right; 300 units long ---------- */
  P.plane = function (pal) { return E.sprite("plane" + pal.join(""), 330, 150, 165, 90, 1.6, function (c) {
    c.fillStyle = pal[2]; c.beginPath(); c.moveTo(150, 82); c.lineTo(112, 40); c.lineTo(128, 40); c.lineTo(192, 84); c.fill();
    c.fillStyle = pal[3]; c.beginPath(); c.moveTo(26, 80); c.lineTo(10, 24); c.lineTo(34, 24); c.lineTo(74, 78); c.fill(); c.fillStyle = pal[4]; c.beginPath(); c.moveTo(15, 42); c.lineTo(12, 30); c.lineTo(38, 30); c.lineTo(46, 42); c.fill();
    c.fillStyle = pal[0]; c.beginPath(); c.moveTo(14, 80); c.quadraticCurveTo(40, 72, 90, 72); c.lineTo(264, 72); c.quadraticCurveTo(304, 74, 314, 92); c.quadraticCurveTo(306, 104, 268, 105); c.lineTo(110, 105); c.quadraticCurveTo(50, 102, 14, 80); c.fill(); c.save(); c.clip(); c.fillStyle = pal[1]; c.fillRect(0, 93, 330, 20); c.fillStyle = pal[4]; c.fillRect(0, 90, 330, 4); c.restore();
    c.fillStyle = "#3b55b0"; for (var i = 0; i < 17; i++) { c.beginPath(); c.roundRect(96 + i * 10, 80, 5, 6, 2); c.fill(); } c.beginPath(); c.moveTo(284, 78); c.lineTo(299, 82); c.lineTo(302, 87); c.lineTo(286, 87); c.fill();
    c.fillStyle = pal[2]; c.beginPath(); c.moveTo(50, 82); c.lineTo(18, 96); c.lineTo(30, 98); c.lineTo(82, 86); c.fill(); c.fillStyle = pal[3]; c.beginPath(); c.roundRect(140, 104, 44, 17, 8); c.fill(); c.fillStyle = pal[2]; c.beginPath(); c.moveTo(186, 94); c.lineTo(98, 138); c.lineTo(118, 138); c.lineTo(226, 97); c.fill(); }); };

  /* a ridge of far hills along the horizon, bumpy with trees; drawn in screen space. off slides it */
  /* a line of hills; its heights are worked out once, every 8 units, and slid along */
  var RT = {};
  P.ridge = function (base, amp, off, col, seed, bumps, foot) {
    var c = E.ctx, r = seed * 1.7, H = RT[amp + "," + seed + "," + bumps] || (RT[amp + "," + seed + "," + bumps] = {}), low = foot || base + 300, a = Math.floor((off - 12) / 8), b = Math.ceil((V.W + 12 + off) / 8); c.beginPath(); c.moveTo(a * 8 - off, low);
    for (var i = a; i <= b; i++) { var h = H[i]; if (h === undefined) { var X = i * 8, u = X * .0021 + r; h = amp * (.5 + .32 * Math.sin(u) + .22 * Math.sin(u * 2.3 + r) + .1 * Math.sin(u * 5.1 + r * 3)); if (bumps) h += bumps * Math.abs(Math.sin(X * .042 + 2 * Math.sin(X * .009))); H[i] = h; } c.lineTo(i * 8 - off, base - h); }
    c.lineTo(b * 8 - off, low); c.closePath(); c.fillStyle = col; c.fill();
  };
})(window);
