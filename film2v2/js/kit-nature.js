/* The nature kit: Mt Fuji, clouds, trees, hedges, wooded ridges, rice fields, grass, water marks and the road deck.
   Everything draws live into the current context in the units of the scene; bake groups of it with E.art.
   Light from the upper left. key = "day" (default) or "gold" (scene 05). Colours: K.C, the keys of DIRECTION.md section 1, and mixes of them.
   Plants stand on (x, y): x the middle of the trunk, y the ground. A cloud's (x, y) is its left end, y the line of its base. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K = root.K || {}, C = K.C, mix = E.mix, TAU = 6.2832;

  /* the colours DIRECTION.md section 1 gives to one key only (fuji: lit rock, shade rock, lit snow, shade snow) */
  var KEY = {
    day: { fuji: ["#8fa9d8", "#7590c8", "#fdfdff", "#dbe4f4"], sky: "#5cb8e8", cloud: mix(C.white, "#5cb8e8", .23) },
    gold: { fuji: ["#8c9bd2", "#7484c0", "#fff3e4", "#d9d6ee"], sky: "#ffd09c", cloud: mix(C.white, mix("#ffd09c", "#d9d6ee", .3), .62) }
  };
  var FIELD = { rice: "#8fc97a", light: "#c6e08a", water: "#bfe8ec", bank: "#a6d47f" };

  /* ---------- small helpers ---------- */
  function n(v) { return Math.round(v * 100) / 100; }
  function pt(p) { return n(p[0]) + " " + n(p[1]); }
  /* smooth curve through points, as the C part of a path; the first point is where the pen already stands */
  function through(p) {
    var d = "", i, a, b, c, e;
    for (i = 0; i + 1 < p.length; i++) { a = p[i - 1] || p[i]; b = p[i]; c = p[i + 1]; e = p[i + 2] || c; d += "C" + pt([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]) + " " + pt([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]) + " " + pt(c); }
    return d;
  }
  /* one shape made of ellipses [x, y, rx, ry (rx if left out)], moved by dx, dy and grown by s */
  function lobes(list, dx, dy, s) {
    var p = new Path2D(); dx = dx || 0; dy = dy || 0; s = s || 1;
    list.forEach(function (b) { var rx = b[2] * s, ry = (b[3] || b[2]) * s; p.moveTo(b[0] + dx + rx, b[1] + dy); p.ellipse(b[0] + dx, b[1] + dy, rx, ry, 0, 0, TAU); });
    return p;
  }
  /* the same list, every ellipse b wider all round: used as the clip for light on a dark shape, so that no dark hairline is left along its rim */
  function wider(list, b) { return lobes(list.map(function (q) { return [q[0], q[1], q[2] + b, (q[3] || q[2]) + b]; })); }
  /* a flat cast shadow on the ground, falling to the right */
  function shadow(x, y, r, ry) { E.circ(x + r * .32, y, r, E.rgba(C.ink, .2), ry); }

  /* ---------- Mt Fuji ---------- */
  /* K.fuji(cx, y, w, h, key): cx the middle of the summit, y the line of its foot (hide it), w the full width there, h the height.
     Measured down from the summit, the snow ends at .345 h on the left outline and .325 h on the right one; its five tongues reach .47, .635, .49, .60 and .455 h, left to right.
     The last tongue climbs back to the outline as the first does: snow that ran out along the outline as a thin sliver looked like the shoulder of a second mountain. */
  K.fuji = function (cx, y, w, h, key) {
    var c = (KEY[key] || KEY.day).fuji, top = y - h, B = 1.75, EB = Math.exp(B) - 1;
    /* the cone: f runs from -1 (left outline) to 1 (right outline), v from 0 (summit) to 1 (foot) */
    function half(v) { return .046 + .454 * (Math.exp(B * v) - 1) / EB; }
    function P(f, v) { return [cx + f * half(v) * w, top + v * h]; }
    /* points along an edge a -> b that follows the cone; bow > 1 hollows it out toward b */
    function edge(a, b, bow, t0, t1) { var o = [], i, t, q = 2 - 4 * Math.pow(.5, bow); for (i = 0; i <= 6; i++) { t = t0 + (t1 - t0) * i / 6; o.push(P(a[0] + (b[0] - a[0]) * (t + q * t * (1 - t)), a[1] + (b[1] - a[1]) * t)); } return o; }
    /* a chain of edges with every corner between them a little rounded: q = [f, v, bow of the edge that leaves it] */
    function chain(q, closed) {
      var d = "", m = closed ? q.length : q.length - 1, i, a, b, z, e;
      for (i = 0; i < m; i++) { a = q[i]; b = q[(i + 1) % q.length]; z = .045; e = edge(a, b, a[2] || 1, i || closed ? z : 0, i < m - 1 || closed ? 1 - z : 1); d += (i ? "L" + pt(e[0]) : "M" + pt(e[0])) + through(e); if (i < m - 1 || closed) { var nx = q[(i + 2) % q.length], s = edge(b, nx, b[2] || 1, z, 1)[0]; d += "Q" + pt(P(b[0], b[1])) + " " + pt(s); } }
      return d + (closed ? "Z" : "");
    }
    function side(f, v0, v1) { var o = [], i; for (i = 0; i <= 8; i++) o.push(P(f, v0 + (v1 - v0) * i / 8)); return through(o); }
    /* the summit is a crater's edge: straight pieces with firm corners, two unequal peaks and a wide shallow dip between them, the left peak a little the higher */
    var rim = [[-1, .03], [-.84, .006], [-.5, 0], [-.3, .02], [.05, .03], [.3, .024], [.5, .008], [.8, .012], [1, .042]], rimP = rim.map(function (q) { return P(q[0], q[1]); });
    var body = "M" + pt(P(-1, 1)) + side(-1, 1, .03) + rimP.map(function (q) { return "L" + pt(q); }).join("") + side(1, .042, 1) + "Z";
    /* the hem of the snow, left to right: five tongues, none like another. At both outlines and over the summit the snow runs past the mountain, whose own edge cuts it */
    var hem = [[-1, .345, 1.2], [-.84, .47, .8], [-.67, .29, 1.35], [-.42, .635, .74], [-.25, .325, 1.3], [-.1, .49, .78], [.1, .27, 1.4], [.34, .6, .72], [.55, .29, 1.3], [.82, .455, .8], [1, .325]];
    var snow = chain(hem) + "L" + pt(P(1.08, .27)) + side(1.08, .27, .042) + "L" + pt([cx + w * .06, top - 9]) + "L" + pt([cx - w * .06, top - 9]) + "L" + pt(P(-1.08, .03)) + side(-1.08, .03, .345) + "Z";
    /* the one broken ridge line between the lit side and the shaded side */
    var ridge = [[.02, .013], [.12, .105], [.035, .175], [.1, .27, .8], [.05, .46], [.12, .6], [.17, .78], [.2, 1]];
    var shade = chain(ridge) + "L" + pt([cx + w * .6, y]) + "L" + pt([cx + w * .6, top - 9]) + "L" + pt([cx, top - 9]) + "Z";
    /* a blade of rock or snow: smooth down its left edge and up its right edge, pointed at both ends */
    function blade(l, r) { l = l.map(function (q) { return P(q[0], q[1]); }); r = r.map(function (q) { return P(q[0], q[1]); }); return "M" + pt(l[0]) + through(l) + through([l[l.length - 1]].concat(r, [l[0]])) + "Z"; }
    var rockL = mix(c[0], C.white, .2), rockD = mix(c[1], C.navy, .13), rockM = mix(c[0], c[1], .5), fold = mix(c[2], c[3], .6);
    E.clip(body, function () {
      /* no rock above v .25, all of that is snow: rock painted under it would show as a dark hairline along the summit */
      E.rect(cx - w * .6, top + h * .25, w * 1.2, h * .76, c[0]);
      /* long spurs and gullies on the lit rock, each starting under a notch or a tip of the snow */
      E.fill(blade([[-.67, .27], [-.73, .5], [-.74, .72], [-.68, .97]], [[-.58, .76], [-.58, .52]]), rockL);
      E.fill(blade([[-.25, .3], [-.31, .5], [-.33, .68], [-.28, .9]], [[-.18, .7], [-.17, .5]]), rockL);
      E.fill(blade([[-.42, .58], [-.47, .74], [-.53, .9], [-.56, 1.08]], [[-.42, .98], [-.39, .8]]), rockM);
      E.fill(blade([[-.86, .4], [-.92, .56], [-.93, .7], [-.88, .86]], [[-.82, .7], [-.81, .54]]), rockM);
      E.fill(blade([[-.1, .44], [-.13, .58], [-.14, .76], [-.1, 1.0]], [[-.06, .78], [-.06, .58]]), rockM);
      E.clip("M" + pt([cx - w, top + h * .25]) + "H" + n(cx + w) + "V" + n(y + 5) + "H" + n(cx - w) + "Z", function () { E.fill(shade, c[1]); });
      E.fill(blade([[.1, .25], [.09, .44], [.19, .6], [.27, .86]], [[.27, .62], [.2, .42]]), rockD);
      E.fill(blade([[.55, .27], [.51, .5], [.54, .72], [.63, .95]], [[.68, .72], [.65, .5]]), rockD);
      E.fill(blade([[.91, .385], [.87, .52], [.86, .68], [.89, .86]], [[.94, .68], [.95, .52]]), rockD);
      E.fill(blade([[.34, .55], [.33, .72], [.37, .88], [.44, 1.06]], [[.48, .86], [.43, .7]]), mix(c[1], c[0], .5));
      E.clip(snow, function () {
        E.fill(snow, c[2]);
        /* folds of the lit snow, then the shaded side with its own deeper folds */
        E.fill(blade([[-.6, .012], [-.66, .12], [-.67, .29], [-.42, .64]], [[-.42, .42], [-.47, .2]]), fold);
        E.fill(blade([[-.18, .02], [-.24, .14], [-.25, .325], [-.1, .49]], [[-.05, .32], [-.09, .16]]), fold);
        E.fill(shade, c[3]);
        E.fill(blade([[.46, .01], [.48, .16], [.42, .36], [.34, .62]], [[.55, .29], [.6, .14]]), mix(c[3], c[1], .26));
        E.fill(blade([[.8, .02], [.86, .13], [.87, .29], [.82, .465]], [[.95, .33], [.95, .16]]), mix(c[3], c[1], .26));
      });
    });
  };

  /* ---------- clouds ---------- */
  /* four fair-weather clouds, drawn 330 wide: domes = the crown, base = the underside with its two ends, low = the one shaded area */
  var CLOUD = [
    { domes: [[36, -18, 35, 19], [94, -36, 39, 32], [158, -47, 49, 44], [222, -33, 38, 30], [286, -20, 43, 21]], base: "M36 -18L94 -36L222 -34L286 -18L288 0.8C270 .8 262 1 246 0C224 -2 216 3 192 3C162 3 146 -2 110 -2C78 -1 58 1 36 1Z",
      low: "M96 12C100 -10 126 -22 150 -17C164 -38 208 -42 224 -22C240 -31 262 -28 270 -15C282 -24 310 -22 316 1L316 14Z" },
    { domes: [[32, -16, 31, 17], [78, -30, 39, 26], [138, -30, 40, 28], [212, -44, 54, 41], [286, -23, 43, 24]], base: "M32 -16L78 -34L212 -44L286 -23L288 1C264 1 250 0 230 0C204 0 186 4 154 3C122 2 106 -3 80 -2C56 -1 46 1 32 1Z",
      low: "M124 12C132 -8 156 -16 176 -10C190 -34 238 -36 254 -14C268 -29 306 -27 314 1L314 14Z" },
    { domes: [[36, -19, 35, 20], [104, -47, 50, 42], [62, -31, 34, 27], [170, -34, 41, 30], [234, -25, 40, 25], [290, -15, 39, 16]], base: "M36 -19L104 -44L170 -34L290 -15L290 1C270 1 246 -1 220 0C188 1 172 4 142 3C110 2 92 -2 70 -1C56 0 46 1 36 1Z",
      low: "M62 12C68 -8 92 -18 112 -11C128 -32 168 -31 182 -12C200 -23 224 -19 236 -9C254 -19 296 -17 308 1L308 14Z" },
    { domes: [[30, -15, 29, 16], [74, -24, 37, 21], [134, -42, 47, 35], [198, -50, 41, 35], [246, -32, 36, 28], [292, -17, 37, 18]], base: "M30 -15L74 -26L134 -48L198 -50L246 -32L292 -17L294 1C270 1 250 -2 218 -1C186 0 166 4 134 3C100 2 80 -2 58 -1C44 0 40 1 30 1Z",
      low: "M118 12C124 -6 146 -14 164 -8C178 -34 222 -37 238 -14C252 -26 302 -24 312 1L312 14Z" }
  ];
  /* K.cloud(x, y, w, i, key): x the left end, y the base, w the width (280 to 340 for a full cloud), i 0 to 3 the outline. About .27 w high. */
  K.cloud = function (x, y, w, i, key) {
    var q = CLOUD[E.mod(i || 0, 4)], c = KEY[key] || KEY.day;
    E.at(x, y, w / 330, 0, function () {
      var p = q.p; if (!p) { p = q.p = lobes(q.domes); p.addPath(new Path2D(q.base)); }
      E.fill(p, C.white); E.clip(p, function () { E.fill(q.low, c.cloud); });
    });
  };

  /* ---------- plants ---------- */
  /* greens [deep shade, shade, body, light]; i picks the tree, key the light */
  var GREEN = [[C.treeDS, mix(C.treeS, C.tree, .45), mix(C.tree, FIELD.rice, .5), mix(C.treeL, FIELD.light, .55)], [mix(C.treeDS, C.ink, .2), C.treeD, mix(C.tree, FIELD.rice, .12), mix(C.treeL, FIELD.rice, .5)], [mix(C.treeS, FIELD.rice, .2), mix(C.tree, FIELD.rice, .62), mix(FIELD.rice, FIELD.light, .5), mix(FIELD.light, C.warm, .3)]];
  function green(i, key) { var g = GREEN[E.mod(i || 0, 3)]; return key === "gold" ? [mix(g[0], C.navy, .12), mix(g[1], C.trunk, .08), mix(g[2], "#a6d66a", .3), mix(mix(g[3], "#a6d66a", .3), C.warm, .3)] : g; }

  /* crowns drawn for r 57: all = the outline, lit = the body lobes, sun = the lobes in full light, dot = one smaller mass in the sun, leaf = rounds [x, y, r] of which only the upper edge catches light (both on large trees only) */
  var CROWN = [
    { all: [[0, -92, 34], [-32, -72, 25], [32, -70, 26], [-14, -58, 24], [16, -55, 23], [-46, -56, 14], [47, -54, 13]], lit: [[-8, -99, 31], [-38, -77, 21], [22, -80, 20], [-20, -64, 17], [12, -62, 13], [-50, -60, 9]], sun: [[-13, -107, 21], [-43, -83, 13]], dot: [[23, -86, 10]], leaf: [[1, -70, 12], [-29, -59, 10]] },
    { all: [[2, -98, 28], [-22, -80, 25], [25, -78, 25], [-34, -58, 19], [35, -56, 19], [0, -58, 27]], lit: [[-4, -104, 26], [-28, -84, 21], [16, -86, 19], [-39, -61, 14], [-6, -64, 21], [27, -62, 11]], sun: [[-8, -110, 17], [-33, -89, 12]], dot: [[19, -88, 9]], leaf: [[-6, -72, 12], [28, -63, 10]] },
    { all: [[-16, -78, 32], [22, -84, 29], [-42, -62, 18], [44, -64, 18], [6, -58, 26], [-20, -54, 20], [30, -54, 18]], lit: [[-23, -84, 28], [14, -91, 24], [-47, -66, 13], [36, -71, 12], [-4, -65, 19]], sun: [[-28, -91, 18], [10, -98, 14]], dot: [[36, -78, 8]], leaf: [[-3, -66, 13], [-42, -60, 9]] }
  ];
  /* a crescent of sunlight on a round form of radius r: the form's own edge from angle a0 to a1 (0 right, PI left, 1.5 PI top), b deep */
  function light(x, y, r, b, a0, a1) {
    function at(a) { return pt([x + r * Math.cos(a), y + r * Math.sin(a)]); }
    var mid = (a0 + a1) / 2, k = 2 * (r - b) - r * Math.cos((a1 - a0) / 2);
    return "M" + at(a0) + "A" + n(r) + " " + n(r) + " 0 0 1 " + at(a1) + "Q" + pt([x + k * Math.cos(mid), y + k * Math.sin(mid)]) + " " + at(a0) + "Z";
  }

  /* K.tree(x, y, r, i, key): a round-crowned tree, 2.2 r high and 2.2 r wide. i: 0 to 8, crown shape i % 3, green floor(i / 3) */
  K.tree = function (x, y, r, i, key) {
    i = E.mod(i || 0, 9); var s = CROWN[i % 3], g = green(Math.floor(i / 3), key), k = r / 57;
    shadow(x, y, r * .82, Math.max(2, r * .11));
    E.at(x, y, k, 0, function () {
      E.fill("M-7 1C-5 -18 -6 -32 -13 -52L-4 -56C-2 -52 0 -50 1 -46C4 -50 8 -54 13 -60L20 -54C10 -38 7 -20 10 1Z", C.trunk);
      E.fill("M3 1C4 -14 3 -26 1 -46C4 -50 8 -54 13 -60L20 -54C10 -38 7 -20 10 1Z", mix(C.trunk, C.ink, .4));
      var all = s.p || (s.p = lobes(s.all)); E.fill(all, g[0]);
      E.clip(s.w || (s.w = wider(s.all, .5)), function () { E.fill(s.l || (s.l = lobes(s.lit)), g[1]); E.fill(s.s || (s.s = lobes(s.sun)), g[2]);
        if (r >= 28) { E.fill(s.d || (s.d = lobes(s.dot)), g[2]); s.leaf.forEach(function (b) { E.fill(light(b[0], b[1], b[2], b[2] * .62, 3.2, 5.9), g[2]); }); }
        /* the sun on the crown's own upper left rim */
        if (r >= 24) s.sun.forEach(function (b, j) { if (j < 2) E.fill(light(b[0], b[1], b[2] + .5, b[2] * .32, 3.45, 5.4), g[3]); });
      });
    });
  };

  /* K.bush(x, y, r, i, key): a low round shrub, flat on the ground, about 2.9 r wide and 1.2 r high. i 0 to 2 = the green, odd ones face the other way */
  K.bush = function (x, y, r, i, key) {
    var g = green(i, key), f = (i || 0) % 2 ? -1 : 1, up = new Path2D(); up.rect(x - 3 * r, y - 3 * r, 6 * r, 3 * r);
    function q(l) { return lobes(l.map(function (b) { return [x + b[0] * r * f, y + b[1] * r, b[2] * r, b[3] * r]; })); }
    var top = [[-.08, -.36, .78, .84], [-.86, -.16, .56, .56], [.78, -.18, .62, .6]];
    shadow(x, y, r * 1.35, Math.max(2, r * .12));
    E.clip(up, function () { E.clip(q(top), function () {
      [1, 2, 0].forEach(function (j) { var b = top[j], m = b[3] * r; E.fill(q([b]), g[1]); E.fill(new Path2D(light(x + b[0] * r * f, y + b[1] * r, m, m * (j ? .3 : .36), 3.0, 5.7)), g[2]); });
      if (r > 13) E.fill(new Path2D(light(x + top[0][0] * r * f, y + top[0][1] * r, r * .84, r * .14, 3.3, 5.1)), g[3]);
      E.fill(q([[-.35, .08, .5, .34], [.3, .04, .5, .52], [.98, .04, .52, .52], [-.95, .16, .4, .3]]), g[0]);
    }); });
  };

  /* K.conifer(x, y, h, i, key): a Japanese cedar h high, about .34 h wide: a narrow cone of four full tiers with round sides; i 0 to 2 = the green, odd ones are slimmer */
  K.conifer = function (x, y, h, i, key) {
    i = i || 0; var g = green(E.mod(i + 1, 3), key), s = i % 2 ? .86 : 1, q = h * .03, tiers = [[.17, .07, .48], [.158, .25, .66], [.13, .44, .84], [.092, .62, 1]];
    shadow(x, y, h * .17, Math.max(2, h * .024));
    E.rect(x - h * .024, y - h * .12, h * .048, h * .12 + 1, C.trunk);
    tiers.forEach(function (t) {
      var a = h * t[0] * s, yb = y - h * t[1], yt = y - h * t[2], H = yb - yt, left = "C" + pt([x - a, yt + H * .62]) + " " + pt([x - a * .5, yt + H * .12]) + " " + pt([x, yt]) + "Z";
      E.fill(new Path2D("M" + pt([x, yt]) + "C" + pt([x + a * .5, yt + H * .12]) + " " + pt([x + a, yt + H * .62]) + " " + pt([x + a, yb]) + "Q" + pt([x + a * .7, yb + q * 1.5]) + " " + pt([x + a * .34, yb + q * .5]) + "Q" + pt([x + a * .02, yb + q * 2]) + " " + pt([x - a * .32, yb + q * .5]) + "Q" + pt([x - a * .7, yb + q * 1.5]) + " " + pt([x - a, yb]) + left), g[0]);
      E.fill(new Path2D("M" + pt([x, yt]) + "C" + pt([x + a * .34, yt + H * .3]) + " " + pt([x + a * .5, yt + H * .7]) + " " + pt([x + a * .4, yb - q * .3]) + "Q" + pt([x + a * .04, yb + q * .9]) + " " + pt([x - a * .32, yb - q * .3]) + "Q" + pt([x - a * .7, yb + q * .8]) + " " + pt([x - a, yb]) + left), g[1]);
      E.fill(new Path2D("M" + pt([x - a * .06, yt + H * .1]) + "C" + pt([x + a * .04, yt + H * .4]) + " " + pt([x - a * .02, yt + H * .66]) + " " + pt([x - a * .3, yb - q * 1.6]) + "Q" + pt([x - a * .6, yb - q * .5]) + " " + pt([x - a * .9, yb - q * .8]) + "C" + pt([x - a * .92, yt + H * .6]) + " " + pt([x - a * .5, yt + H * .24]) + " " + pt([x - a * .06, yt + H * .1]) + "Z"), g[2]);
    });
  };

  /* K.pine(x, y, h, flip, key): one Japanese pine h high and about .95 h wide: a bent trunk and flat pads of needles */
  K.pine = function (x, y, h, flip, key) {
    var g = green(1, key), hi = mix(g[2], g[3], .5), pads = [[-36, -57, 32], [38, -75, 29], [-15, -90, 30], [9, -113, 27]];
    shadow(x, y, h * .36, Math.max(2, h * .04));
    E.at(x, y, h / 134, 0, function () {
      /* flip turns the places round, never the light: the trunk's dark side and the pads' shade stay on the right */
      var trunk = "M-9 1C-3 -12 4 -22 0 -38C-4 -52 -4 -62 4 -76C10 -88 8 -98 2 -112L8 -112C15 -98 17 -88 12 -74C6 -61 5 -53 8 -41C12 -26 7 -14 12 1Z";
      E.fill(trunk, mix(C.trunk, C.ink, .4)); E.clip(trunk, function () { E.at(flip ? 4 : -4, 0, 1, 0, function () { E.fill(trunk, C.trunk); }); });
      E.fill("M1 -33C-10 -44 -24 -49 -38 -54L-36 -60C-20 -56 -7 -52 2 -44ZM6 -60C14 -69 26 -71 39 -73L39 -79C24 -79 13 -76 7 -70Z", C.trunk);
      pads.forEach(function (b) { E.at(b[0], b[1], b[2] / 30, 0, function () { if (flip) E.ctx.scale(-1, 1);
        E.at(0, 1.2, 1, 0, function () { E.fill("M-32 1C-36 -7 -28 -14 -20 -12C-18 -22 -4 -25 4 -17C12 -23 24 -16 24 -8C33 -9 38 0 31 5C20 9 8 5 -2 7C-14 9 -28 8 -32 1Z", g[0]); });
        E.fill("M-32 1C-36 -7 -28 -14 -20 -12C-18 -22 -4 -25 4 -17C10 -21.5 19 -19 22.5 -12.5C18 -8 12 -5 5 -6C-3 0 -14 -4 -19 0C-23 4 -29 4 -32 1Z", g[1]);
        E.fill("M-32 -5C-31 -11 -25.500 -13.4 -20 -12C-18 -22 -4 -25 4 -17C9 -20.5 15 -20 19 -16.8C14 -16 9 -13 5 -11C-1 -17 -11 -16 -14 -7C-20 -9 -27 -9 -32 -5Z", hi);
      }, false); });
    }, flip);
  };

  /* K.hedge(x0, x1, y, h, seed, i, key): a hedge from x0 to x1 standing on y, tops between .6 h and h, both ends rounded down to the ground; i 0 to 2 = the green.
     A length under 2 h becomes one clump of three crowns, and never higher than .85 of its length */
  K.hedge = function (x0, x1, y, h, seed, i, key) {
    var W = x1 - x0; h = Math.min(h, W * .85);
    var R = E.rng((seed || 1) * 97 + 5), g = green(i, key), all = [], low = [], short = W < 2 * h, m = Math.min(h * .5, W * .3), x = x0 + m * 1.5, up = new Path2D();
    /* one crown, its top t above the ground; its middle never higher than .56 h, or its round underside would hang free of its neighbours */
    function crown(cx, rx, t, ry) { ry = ry || Math.max(Math.min(rx * .95, t), t - h * .56); all.push([cx, y - t + ry, rx, ry]); }
    crown(x0 + m, m, h * .58, h * .58);
    if (short) crown((x0 + x1) / 2, W * .36, h * .92, W * .36);
    while (!short && x < x1 - m * 2.4) { var rx = Math.min(h * (.36 + .4 * R()), (x1 - m - x) / 1.8); crown(x + rx * .8, rx, h * (.64 + .36 * R())); x += rx * (1.25 + .35 * R()); }
    /* the last crown reaches back to the one before it */
    var last = short ? m : Math.max(m, (x1 - x) / 2 + m * .15); crown(x1 - last, last, h * .54, h * .54);
    for (x = x0 + h * .2; x < x1; x += h * (.4 + .4 * R())) low.push([x, y, h * (.42 + .3 * R()), h * (.24 + .16 * R())]);
    up.rect(x0 - 2, y - 2 * h, W + 4, 2 * h);
    var sil = lobes(all); sil.rect(x0 + m, y - h * .4, W - m * 2, h * .4);
    E.clip(up, function () { E.fill(sil, g[2]); E.clip(sil, function () {
      E.rect(x0 + m * .6, y - h * .42, W - m * 1.2, h * .42, g[1]);
      /* one crown after the other, every second one behind its neighbours; each catches the sun along its own upper left rim, which runs out at half its height:
         the crown in light, then itself again a little lower and wider */
      [1, 0].forEach(function (odd) { all.forEach(function (q, j) {
        if (j % 2 !== odd) return; var one = lobes([q]), z = Math.max(3, Math.min(q[2], q[3]) * .2);
        E.fill(one, g[2]); E.clip(wider([q], .6), function () { E.circ(q[0] + z * .5, q[1] + z * 1.15, q[2] + z * .5 + .8, g[1], q[3] * 1.02); });
      }); });
      E.fill(lobes(low), g[0]); E.rect(x0, y - h * .18, W, h * .18, g[0]);
    }); });
  };

  /* K.ridge(x0, x1, y, h, col, seed, key, ends): a wooded hill line, crest between .4 h and h above y, filled down to y; col = its colour, the other tones follow from it.
     key "gold" warms its sunlit woods. ends = true brings the crest down to y at both ends; without it both ends are cut upright and must lie outside the frame or behind something */
  K.ridge = function (x0, x1, y, h, col, seed, key, ends) {
    var R = E.rng((seed || 1) * 131 + 7), p1 = R() * 6, p2 = R() * 6, L = Math.max(420, h * 11), u = E.clamp(h * .32, 13, 26), x = x0, pts = [], d, i, j, w;
    function slope(x) { var t = ends ? E.clamp(Math.min(x - x0, x1 - x) / (h * 2.4), 0, 1) : 1; return t * (2 - t); }
    function crest(x) { return y - h * slope(x) * (.68 + .19 * Math.sin(x / L * TAU + p1) + .09 * Math.sin(x / L * 2.63 * TAU + p2)); }
    function bumps(p, rise) { var d = ""; for (var i = 1; i < p.length; i++) { w = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); d += "A" + n(w * rise) + " " + n(w * rise) + " 0 0 1 " + pt(p[i]); } return d; }
    while (x < x1) { pts.push([x, crest(x) + (R() - .5) * h * .06]); x += u * (.55 + R() * 1.45); } pts.push([x1, crest(x1)]);
    var body = new Path2D("M" + n(x0) + " " + n(y) + "L" + pt(pts[0]) + bumps(pts, .62) + "L" + n(x1) + " " + n(y) + "Z"), lit = key === "gold" ? mix(col, KEY.gold.sky, .24) : mix(col, C.treeL, .3), low = mix(col, C.steel, .17);
    E.fill(body, col);
    E.clip(body, function () {
      /* sunlit woods on the slopes that rise to the right (the light comes from the left): one broad patch each; a low far ridge has none, there they would be specks */
      for (i = u > 18 ? 1 : pts.length; i < pts.length - 8; i++) {
        j = i; while (j < pts.length - 1 && j - i < 16 && crest(pts[j + 1][0]) < crest(pts[j][0]) + .2) j++;
        if (j - i > 5) { var back = [], a = pts[i][0], b = pts[j][0]; for (x = b; x > a; x -= u * (.9 + R() * .9)) { var t = (x - a) / (b - a); back.push([x, crest(x) + h * .02 + h * .24 * Math.sin(Math.PI * Math.pow(t, .8))]); } back.push([a, crest(a)]);
          d = "M" + pt([a, y - 2 * h]) + "L" + pt([b, y - 2 * h]) + "L" + pt(back[0]); for (var k = 1; k < back.length; k++) { w = Math.hypot(back[k][0] - back[k - 1][0], back[k][1] - back[k - 1][1]) * .6; d += "A" + n(w) + " " + n(w) + " 0 0 1 " + pt(back[k]); } E.fill(new Path2D(d + "Z"), lit); i = j + 4; }
      }
      /* the shaded lower woods: a second, slower line of crowns */
      var s = []; for (x = x0 - u; x < x1 + 3 * u; x += u * (.9 + R() * 1.5)) s.push([x, y - h * (.3 + .13 * Math.sin(x / L * 1.7 * TAU + p2) + .09 * Math.sin(x / L * TAU + p1))]);
      E.fill(new Path2D("M" + pt([x0 - u, y]) + "L" + pt(s[0]) + bumps(s, .66) + "L" + pt([x1 + 3 * u, y]) + "Z"), low);
    });
  };

  /* ---------- rice fields ---------- */
  /* a line of standing crop from x0 to x1: a level top at y with barely a wave in it, square ends; closed at y1 */
  function crop(x0, x1, y, y1, rise, R, size) {
    var e = Math.min(4, (y1 - y) * .5), d = "M" + n(x0) + " " + n(y1) + "V" + n(y + e) + "Q" + n(x0) + " " + n(y) + " " + n(x0 + 5) + " " + n(y), x = x0 + 5, s;
    while (x < x1 - 5) { s = size * (.7 + .8 * R()); if (x1 - 5 - x - s < size * .5) s = x1 - 5 - x; d += "Q" + n(x + s * .42) + " " + n(y - rise * (1 + .9 * R())) + " " + n(x + s) + " " + n(y); x += s; }
    return new Path2D(d + "Q" + n(x1) + " " + n(y) + " " + n(x1) + " " + n(y + e) + "V" + n(y1) + "Z");
  }
  /* one level block seen from its side: kind "rice", "light" (younger), "ripe" or "water" */
  function paddy(x0, x1, y0, y1, kind, seed) {
    var R = E.rng(seed), h = y1 - y0, w = x1 - x0, col = kind === "light" ? FIELD.light : kind === "ripe" ? mix(FIELD.light, C.warm, .5) : FIELD.rice, x, i;
    if (kind !== "water") {
      /* one shape with rounded shoulders; the two lower tones run straight through to its ends */
      var top = crop(x0, x1, y0 + 5, y1, 1.6, R, 70); E.fill(top, mix(col, C.white, .12));
      E.clip(top, function () { E.fill(crop(x0 - 20, x1 + 20, y0 + h * .4, y1 + 2, 2, R, 84), col); E.fill(crop(x0 - 20, x1 + 20, y0 + h * .74, y1 + 2, 2.4, R, 76), mix(col, C.tree, .3)); });
      return;
    }
    E.rect(x0, y0 + 3, w, h + 4, mix(FIELD.water, C.treeS, .32), 3); E.rect(x0, y0 + 8, w, h - 1, FIELD.water, 3);
    /* the sky lies in it as one broad pale band, and one row of young rice stands along the near bank */
    E.fill("M" + n(x0 + w * .1) + " " + n(y0 + h * .42) + "C" + n(x0 + w * .3) + " " + n(y0 + h * .22) + " " + n(x0 + w * .46) + " " + n(y0 + h * .3) + " " + n(x0 + w * .72) + " " + n(y0 + h * .34) + "C" + n(x0 + w * .5) + " " + n(y0 + h * .5) + " " + n(x0 + w * .3) + " " + n(y0 + h * .52) + " " + n(x0 + w * .1) + " " + n(y0 + h * .42) + "Z", mix(FIELD.water, C.white, .55));
    var d = "", z = .84, yy = y1 - 3; function q(a, b) { return pt([x + a * z, yy + b * z]); }
    for (x = x0 + 20 + 8 * R(); x < x1 - 20; x += 32 + 5 * R()) d += "M" + q(-3, 0) + "Q" + q(-4, -9) + " " + q(-10, -13) + "Q" + q(-2, -13) + " " + q(0, -6) + "Q" + q(0, -14) + " " + q(3, -19) + "Q" + q(6, -12) + " " + q(4, -6) + "Q" + q(7, -12) + " " + q(13, -12) + "Q" + q(8, -8) + " " + q(6, 0) + "Z";
    E.fill(new Path2D(d), mix(FIELD.rice, C.tree, .4));
  }
  /* K.paddies(x0, x1, y0, y1, seed, o): two rows of level rice blocks of unequal length between y0 and y1 (about 130 apart), each row on its own grass bank.
     o.water = which block is under water (counted from the left, back row first; default 2); o.channel = false leaves out the irrigation channel that runs
     between the rows. It paints its whole ground. Returns the blocks [{ x, y, w, h, kind }], so a scene can lay K.mark on the water one. */
  K.paddies = function (x0, x1, y0, y1, seed, o) {
    o = o || {}; var R = E.rng((seed || 1) * 61 + 3), H = y1 - y0, ch = o.channel === false ? 0 : 17, a = y0 + H * .4, b = a + 10 + ch, out = [], water = o.water === undefined ? 2 : o.water, kinds = ["rice", "light", "rice", "ripe", "rice", "light"], j = 0, x;
    var bank = FIELD.bank, bankS = mix(bank, C.treeS, .4);
    E.rect(x0, y0, x1 - x0, H, bankS);
    [[y0 + 2, a], [b + 2, y1 - 11]].forEach(function (r, row) {
      x = x0 - (row ? 150 : 60) - R() * 80;
      while (x < x1) { var w = (row ? 520 : 420) * (.6 + .8 * R()), l = Math.max(x, x0 - 40), e = Math.min(x + w, x1 + 40); if (e - l > 70) { var kind = out.length === water ? "water" : kinds[(j++ + row * 3) % 6]; E.clip("M" + n(x0) + " " + n(y0) + "H" + n(x1) + "V" + n(y1) + "H" + n(x0) + "Z", function () { paddy(l, e, r[0], r[1], kind, (seed || 1) * 17 + out.length * 5 + 1); }); l = Math.max(l, x0); e = Math.min(e, x1); out.push({ x: l, y: r[0], w: e - l, h: r[1] - r[0], kind: kind }); } x += w + (row ? 20 : 14); }
      E.rect(x0, r[1], x1 - x0, ch && !row ? 9 : 6, bank); if (!ch || row) E.rect(x0, r[1] + 6, x1 - x0, 5, bankS);
    });
    if (ch) {
      E.rect(x0, a + 9, x1 - x0, 5, C.conc); E.rect(x0, a + 14, x1 - x0, 8, mix(FIELD.water, KEY.day.sky, .3)); E.rect(x0, a + 22, x1 - x0, 5, C.concS);
      for (x = x0 + 190 + R() * 120; x < x1 - 60; x += 420 + R() * 330) { E.rect(x, a + 7, 40, 18, C.concS, 2); E.rect(x, a + 7, 40, 6, C.white, 2); }
    }
    return out;
  };

  /* ---------- grass ---------- */
  /* K.grass(x0, x1, y, seed, o): the front edge of the ground: soft turf with clumps up to 15 high above y, plain below for o.h (300) units.
     o.col = the green (default the hedge green of scene 01) */
  K.grass = function (x0, x1, y, seed, o) {
    o = o || {}; var R = E.rng((seed || 1) * 43 + 9), col = o.col || mix(FIELD.rice, C.tree, .42), lit = mix(col, FIELD.light, .55), dark = mix(col, C.treeS, .5), back = "", front = "", x, i;
    function blade(x, h, w, lean) { return "M" + n(x - w / 2) + " " + n(y + 5) + "C" + n(x - w / 2) + " " + n(y - h * .35) + " " + n(x - w * .2 + lean * .35) + " " + n(y - h * .75) + " " + n(x + lean) + " " + n(y - h) + "C" + n(x + w * .5 + lean * .5) + " " + n(y - h * .6) + " " + n(x + w * .6) + " " + n(y - h * .25) + " " + n(x + w / 2) + " " + n(y + 5) + "Z"; }
    for (x = x0 - 6; x < x1 + 6;) { var m = 4 + Math.floor(R() * 4), s = .75 + .45 * R(); for (i = 0; i < m; i++) { var u = m > 1 ? i / (m - 1) * 2 - 1 : 0, b = blade(x + i * 5.6 * s, (15 - 7 * u * u - 3 * R()) * s, 6.4 * s, u * 8 * s + (R() - .5) * 3); if ((i + (m >> 1)) % 2) front += b; else back += b; } x += m * 5.6 * s + 12 + R() * R() * 190; }
    var H = o.h || 300, all = new Path2D(); all.rect(x0, y - 40, x1 - x0, H + 40);
    E.clip(all, function () { E.fill(new Path2D(back || "M0 0"), dark); E.rect(x0, y + 5, x1 - x0, H - 5, col); E.fill(crop(x0 - 40, x1 + 40, y + 1, y + 9, 2.6, R, 46), lit); E.fill(new Path2D(front || "M0 0"), lit); });
  };

  /* ---------- water and road ---------- */
  /* K.mark(x, y, w, col): a mark on water, a lens w long from x with pointed ends, 3 to 5 high; y its middle. Cheap enough to call every frame */
  K.mark = function (x, y, w, col) {
    var h = Math.min(5, Math.max(3, w / 18)) * .68, g = E.ctx; g.fillStyle = col || C.mark; g.beginPath(); g.moveTo(x, y);
    g.bezierCurveTo(x + w * .28, y - h, x + w * .66, y - h, x + w, y); g.bezierCurveTo(x + w * .7, y + h, x + w * .34, y + h * .9, x, y); g.fill();
  };

  /* K.rail(x0, x1): the far rail of the road, y 822 to 846: a white top bar, one lower bar, posts 150 apart on the world's own grid */
  K.rail = function (x0, x1) {
    E.rect(x0, 833, x1 - x0, 6, mix(C.white, C.concS, .5));
    for (var x = Math.ceil((x0 - 8) / 150) * 150; x < x1; x += 150) { E.rect(x, 826, 8, 20, C.concS); E.rect(x, 826, 4, 20, C.white); }
    E.rect(x0, 822, x1 - x0, 6, C.white);
  };

  /* K.deck(x0, x1, o): the road deck of scenes 03 and 05 from its side, y 822 to 922; tyres stand on 860. o.rail = false leaves the rail out */
  K.deck = function (x0, x1, o) {
    var w = x1 - x0, x;
    E.rect(x0, 828, w, 40, C.road); E.rect(x0, 862, w, 6, C.roadEdge); if (!o || o.rail !== false) K.rail(x0, x1);
    E.rect(x0, 868, w, 32, C.conc); E.rect(x0, 868, w, 6, C.white); E.rect(x0, 900, w, 8, C.concS); E.rect(x0, 908, w, 14, C.under);
    /* a panel joint every 160, an expansion joint through the whole side every 480 */
    for (x = Math.ceil((x0 - 3) / 160) * 160; x < x1 + 3; x += 160) { if (E.mod(x, 480)) E.rect(x - 3, 874, 6, 26, mix(C.conc, C.concS, .5)); else { E.rect(x - 3, 874, 6, 34, C.concD); E.rect(x - 3, 908, 6, 14, mix(C.under, C.ink, .35)); } }
  };

  /* K.quay(x0, x1, y, o): the stone quay of scene 05, its top edge at y (664), 30 high, buildings stand on y: a pale coping, two courses of blocks, timber fenders,
     and the wet foot at the water. The left end x0 is a drawn corner with a mooring post and a small light beacon 40 high; o.end = false leaves both out and cuts it upright;
     o.light = false keeps the corner and the post and leaves only the beacon out, where something behind it would stand on its lamp */
  K.quay = function (x0, x1, y, o) {
    var w = x1 - x0, body = "#bcb4ca", dark = mix(body, C.concD, .32), lit = mix(body, C.conc, .34), end = !o || o.end !== false, x, i, h;
    E.rect(x0, y, w, 30, body);
    /* blocks 60 long, the lower course half a block along; one in four a step lighter or darker */
    for (i = 0; i < 2; i++) for (x = Math.floor(x0 / 60) * 60 - i * 30; x < x1; x += 60) { h = E.mod(x / 30 * 7 + i * 5, 11); if (h > 3) continue; var a = Math.max(x, x0), b = Math.min(x + 60, x1); if (b > a) E.rect(a, y + 8 + i * 9, b - a, 9, h > 1 ? lit : mix(body, dark, .6)); }
    E.rect(x0, y + 25, w, 5, C.concD); E.rect(x0, y + 7, w, 3, dark); E.rect(x0 - (end ? 5 : 0), y, w + 5, 7, C.conc); E.rect(x0 - (end ? 5 : 0), y, w + 5, 3, C.white);
    for (x = Math.ceil((x0 + 30) / 180) * 180; x < x1; x += 180) { E.rect(x, y + 7, 8, 20, C.under, 2); E.rect(x, y + 7, 3, 20, C.concD, 1.5); }
    if (end) { E.rect(x0, y + 7, 4, 18, lit); E.rect(x0 + 40, y - 7, 6, 7, C.navy, 1); E.rect(x0 + 38, y - 9, 10, 4, C.navy, 2); }
    if (end && !(o && o.light === false)) {
      var c = x0 + 16; E.rect(c - 9, y - 4, 20, 4, C.concS); E.rect(c - 9, y - 4, 13, 4, C.conc);
      E.fill("M" + (c - 6) + " " + (y - 4) + "L" + (c - 4) + " " + (y - 28) + "H" + (c + 4) + "L" + (c + 6) + " " + (y - 4) + "Z", C.white); E.fill("M" + (c + 1) + " " + (y - 28) + "H" + (c + 4) + "L" + (c + 6) + " " + (y - 4) + "H" + (c + 2) + "Z", C.whiteS);
      E.rect(c - 7, y - 30, 14, 3, C.steel, 1); E.rect(c - 4, y - 37, 8, 7, C.warm); E.rect(c + 1, y - 37, 3, 7, mix(C.warm, C.box, .5)); E.rect(c - 6, y - 40, 12, 4, C.navy, 2);
    }
  };

  /* K.pier(x, y0, y1): one pier, x its middle, from under the deck (y0, 900) down to the water (y1); 80 wide, with its head and a ripple at its foot. Draw it before K.deck */
  K.pier = function (x, y0, y1) {
    var top = y0 + 20, d = "M" + n(x - 84) + " " + y0 + "H" + n(x + 84) + "V" + (top + 16) + "C" + n(x + 62) + " " + (top + 22) + " " + n(x + 40) + " " + (top + 44) + " " + n(x + 40) + " " + (top + 84) + "V" + y1 + "H" + n(x - 40) + "V" + (top + 84) + "C" + n(x - 40) + " " + (top + 44) + " " + n(x - 62) + " " + (top + 22) + " " + n(x - 84) + " " + (top + 16) + "Z";
    E.circ(x + 14, y1, 86, mix(C.sea, C.under, .4), 9);
    E.clip(d, function () { E.rect(x - 90, y0, 180, y1 - y0 + 2, C.concS);
      /* light and shade follow the flare of the head */
      E.fill("M" + n(x - 90) + " " + y0 + "H" + n(x - 52) + "V" + (top + 16) + "C" + n(x - 40) + " " + (top + 26) + " " + n(x - 26) + " " + (top + 48) + " " + n(x - 26) + " " + (top + 84) + "V" + y1 + "H" + n(x - 90) + "Z", C.conc);
      E.fill("M" + n(x + 90) + " " + y0 + "H" + n(x + 46) + "V" + (top + 16) + "C" + n(x + 36) + " " + (top + 26) + " " + n(x + 24) + " " + (top + 48) + " " + n(x + 24) + " " + (top + 84) + "V" + y1 + "H" + n(x + 90) + "Z", C.concD);
      /* the deck's shadow: 18 units of it show under the deck */
      E.rect(x - 90, y0, 180, 44, mix(C.under, C.concD, .3)); E.rect(x + 46, y0, 50, 44, mix(C.under, C.ink, .1));
    });
    E.circ(x, y1 + 1, 62, C.mark, 6); E.circ(x, y1 - 1, 40, mix(C.concD, C.under, .4), 3); E.rect(x - 40, y1 - 8, 80, 7, mix(C.concD, C.under, .4));
  };
})(window);
