/* Scene 05, 地域とともに: Tokyo Bay in late gold. It comes down into the picture from 36.1, rests from 39.0 and repeats exactly every 40 s.

   S.s5(t, T) may be called at any time from the map's first sight on (26.6; S.s5.water says so to s4.js). Until 37.0 it draws only what lies on the
   open water (gulls, piers, marks) and lays it over the map's sea, which has the same colour; from 37.0 it paints the whole picture.

   Everything that stands is one entry of STILLS, baked once (F2W) and stamped. Everything that moves runs on U = 0..1, the place in the 40 s
   loop, through whole numbers of turns, so the picture at T and at T + 40 are the same picture. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, C = K.C, M = K.M, mix = E.mix, TAU = Math.PI * 2, S = root.F2S = root.F2S || {}, JOBS = root.F2W = root.F2W || [];
  var LOOP = 40, REST = 39, SKYLOW = "#ffd09c", CREAM = "#ffedc0", NAME = "三豊運輸", LOWAIR = "#fbeac6", TOP = "#4fa9e2", WATER0 = "#8cc3d2";
  var U = 0;                                                      /* place in the loop, set at the start of every picture */
  function wave(n, ph) { return Math.sin(TAU * (n * U + ph)); }   /* n whole turns a loop */

  /* a long flat lens on the water: pointed at both ends, h high in the middle */
  function lens(x, y, w, h, col) {
    var g = E.ctx; g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + w * .3, y - h * .66, x + w * .62, y - h * .66, x + w, y); g.bezierCurveTo(x + w * .72, y + h * .66, x + w * .34, y + h * .66, x, y); g.fill();
  }

  /* ================================================== the still drawings ================================================== */
  /* the far suspension bridge: two towers either side of the sun's path, all of it as pale as the shore it stands before */
  function bridge(x0, x1) {
    var A = 238, B = 566, D = 618, top = 556, lit = "#fff3dd", body = "#ecdfe0", shade = "#b9b6d6", hang = "#d6cfe3", x, i;
    function cable(a, y0, b, y1, low) { var d = "M" + a + " " + y0 + "Q" + (a + b) / 2 + " " + low + " " + b + " " + y1; E.line(d, body, 3.4, "butt"); }
    /* the road: leaves the picture's far shore at the left, reaches ours behind the houses at the right */
    E.rect(x0, D, x1 - x0, 7, lit); E.rect(x0, D + 5, x1 - x0, 4, shade);
    for (x = -742; x < A - 90; x += 64) if (x > x0 && x < x1) { E.rect(x, D + 9, 9, 21, body); E.rect(x + 6, D + 9, 3, 21, shade); lens(x - 9, 649, 27, 4.6, shade); }
    if (x1 < A) return;
    /* the hangers follow the cable; 26 apart so that they never close up into a grey */
    for (x = A + 26; x < B - 12; x += 26) { var q = (x - A) / (B - A), y = top + 8 + (D - top - 16) * 4 * q * (1 - q); if (D - y > 8) E.rect(x - 1.5, y, 3, D - y, hang); }
    for (x = A - 26; x > A - 92; x -= 26) { i = (A - x) / 110; E.rect(x - 1.5, top + 8 + (D - top - 8) * i * (1.25 - .25 * i), 3, D - (top + 8 + (D - top - 8) * i * (1.25 - .25 * i)), hang); }
    for (x = B + 26; x < B + 92; x += 26) { i = (x - B) / 110; E.rect(x - 1.5, top + 8 + (D - top - 8) * i * (1.25 - .25 * i), 3, D - (top + 8 + (D - top - 8) * i * (1.25 - .25 * i)), hang); }
    cable(A, top + 6, B, top + 6, D * 2 - top - 24); cable(A, top + 6, A - 116, D, (top + D) / 2 + 12); cable(B, top + 6, B + 116, D, (top + D) / 2 + 12);
    [A, B].forEach(function (c) {
      E.rect(c - 20, 642, 40, 8, shade, 2); E.rect(c - 20, 642, 32, 4, body, 2);
      E.rect(c - 9, top, 18, 88, body); E.rect(c - 9, top, 4, 88, lit); E.rect(c + 4, top, 5, 88, shade);
      E.rect(c - 12, top - 4, 24, 6, lit, 1.5); E.rect(c + 5, top - 4, 7, 6, shade, 1.5); E.rect(c - 11, D - 3, 22, 14, body); E.rect(c + 4, D - 3, 7, 14, shade);
    });
  }
  /* a kit cloud far down in the sky: the same outline, its white and its shade drawn together toward the air around it */
  function farCloud(w, i, air, a) { K.cloud(0, 0, w, i, air === LOWAIR ? "gold" : "day"); var g = E.ctx; g.globalCompositeOperation = "source-atop"; g.fillStyle = E.rgba(air, a); g.fillRect(-10, -w, w + 20, w + 20); g.globalCompositeOperation = "source-over"; }
  function cloudBox(w) { return [-6, -.31 * w, w + 12, .33 * w]; }

  /* Mt Fuji stands in the warm air over the bay: toward its foot it takes on the colour of the low sky */
  function fuji() {
    K.fuji(1010, 652, 1470, 416, "gold"); var g = E.ctx; g.globalCompositeOperation = "source-atop"; g.fillStyle = E.vgrad(420, 652, [[0, E.rgba("#ffcfae", 0)], [.45, E.rgba("#ffcfae", .16)], [1, E.rgba("#ffd3a8", .62)]]); g.fillRect(270, 220, 1484, 440); g.globalCompositeOperation = "source-over";
  }

  /* the far shore: low wooded hills, and the town on them */
  function shore() { K.ridge(-980, 800, 650, 44, "#c4c8e0", 4, "gold", true); E.rect(-960, 622, 1740, 28, mix("#c4c8e0", C.steel, .17)); K.cityRow05("left"); }

  /* THE TOWN ON THE QUAY, laid with the kit's own hand: [x, w, h, family, mat, crown, seed]. Every crown on a roof stands either wholly before the wall behind it or wholly free
     of it, and the two long snow tongues of Mt Fuji (tips at 744, 497 and 1000, 483) end 20 clear of every roof: do not raise the pale or the slate block */
  var MIDDLE = [[718, 92, 126, "flats", "cream", "tank", 3], [792, 78, 140, "offices", "pale", "stair", 9], [852, 64, 112, "shop", "clay", "rail", 4], [902, 92, 146, "glass", "sage", "plant", 1], [976, 100, 118, "ribbon", "cream", "garden+rail", 4], [1056, 104, 132, "flats", "slate", "chill", 11]];
  var STREET = [[1846, 94, 206, "flats", "cream", "tank", 3], [1922, 66, 120, "shop", "sage", "cube", 5], [2012, 128, 154, "ribbon", "pale", "garden+rail", 2], [2112, 74, 104, "shop", "clay", "dish", 2], [2206, 128, 178, "offices", "slate", "chill", 6], [2308, 112, 130, "flats", "pale", "stair", 8], [2446, 122, 160, "ribbon", "cream", "cube", 4], [2544, 68, 108, "shop", "slate", "drum", 5], [2632, 126, 184, "flats", "pale", "tank", 8], [2732, 112, 136, "offices", "clay", "garden", 9], [2818, 74, 112, "shop", "cream", "chill", 4]];
  var TALL = [[1926, 116, 330, "glass", "glass", "frame", 1], [2020, 104, 258, "flats", "clay", "drum", 4], [2102, 114, 302, "offices", "cream", "step", 4], [2196, 110, 232, "ribbon", "slate", "cube", 7], [2284, 108, 316, "glass", "sage", "plant", 3], [2356, 126, 246, "offices", "pale", "mast", 10], [2462, 104, 286, "flats", "cream", "tank", 6], [2546, 128, 222, "offices", "tea", "vault", 8], [2652, 116, 306, "glass", "slate", "chill", 2], [2748, 100, 244, "ribbon", "cream", "drum", 5], [2816, 96, 284, "offices", "pale", "mast", 3]];
  function townAir() { return { air: mix(SKYLOW, "#ffffff", .2), t: .03, foot: false }; }
  /* one shadow for a whole group on the quay's coping: a flat shape thrown to the right, so it begins and ends on a slant, never with an upright edge */
  function cast(x0, x1, over) { E.poly([[x0, 664], [x1, 664], [x1 + over, 669], [x0 + 16, 669]], E.rgba(C.navy, .2)); }
  function townLeft() { cast(718, 1520, 6); K.cityParts.lay(MIDDLE, 664, townAir()); }
  function townRight() {
    K.farRow(1990, 2866, 664, 190, 286, [mix(K.MAT.slate[0], "#c9cbe0", .66), mix(K.MAT.slate[1], "#c9cbe0", .56)], 14);
    K.cityParts.lay(TALL, 664, { air: mix(K.MAT.slate[0], "#ffffff", .5), t: .24, foot: false }, STREET); cast(1846, 2902, 0); K.cityParts.lay(STREET, 664, townAir());
  }

  function park() { K.hedge(1520, 1900, 664, 24, 6, 1, "gold"); }

  /* the depot, and a small truck backed up to its door. The dock hall throws its shade on the office wall beside it: before that shade the white truck stands out */
  function depot() {
    /* its own ground shadow stays out: the whole group has one (cast) */
    E.clip("M1100 440H1528V663H1520V664H1142V663H1100Z", function () { K.sanpou.depot(1142, 664, { open: 1 }); });
    /* the name one size up: 46 is 20.3 css pixels on a phone, and 20 is the least it may have */
    E.rect(1262, 545, 216, 44, C.navy); E.text(NAME, 1370, 567, 46, C.white, 50);
    E.poly([[1220, 566], [1247, 588], [1247, 660], [1220, 660]], mix(C.white, C.whiteS, .82)); K.smallTruck(1198, 664, .34);
  }

  /* a pier of the deck, with the dark band that the tide leaves above its foot */
  function pier() { K.pier(0, 900, 1480); E.rect(-40, 1446, 14, 26, mix(C.conc, C.concD, .42)); E.rect(-26, 1446, 50, 26, mix(C.concS, C.concD, .5)); E.rect(24, 1446, 16, 26, mix(C.concD, C.under, .35)); }

  /* [key, box, draw] */
  var ART = {
    fuji: [[270, 228, 1484, 428], fuji],
    town1: [[-730, 520, 832, 146], shore], town2: [[98, 520, 690, 146], shore],
    far: [[1000, 590, 940, 60], function () { K.ridge(1000, 1930, 650, 34, "#c0c4de", 9, "gold", true); }],
    bridge: [[90, 548, 644, 106], function () { bridge(88, 736); }], viaduct: [[-740, 614, 834, 40], function () { bridge(-742, 96); }],
    /* our shore in three pieces: the houses and the Sanpou depot; the park the Tower stands in; the city. The same hedge runs through all of them */
    quay1: [[654, 440, 876, 262], function () { K.quay(660, 1564, 664); townLeft(); park(); depot(); }],
    quay2: [[1528, 600, 280, 102], function () { K.quay(1500, 1864, 664, { end: false }); park(); K.tree(1602, 664, 22, 1, "gold"); K.pine(1575, 664, 44, false, "gold"); K.tree(1557, 664, 24, 0, "gold"); }],
    quay3: [[1804, 272, 1098, 430], function () { K.quay(1780, 2906, 664, { end: false }); park(); townRight(); K.tree(1890, 664, 24, 0, "gold"); K.tree(1840, 664, 21, 2, "gold"); }],
    pier: [[-172, 896, 380, 606], pier]
  };
  function tower() { K.tower(0, 0, 520); }
  /* clouds: [key, x, base y, width, outline, tint, how much of it] ; wide pictures and upright ones each have their own sky */
  var SKY = {
    wide: [["b1", -650, 552, 360, 2, LOWAIR, .55], ["b2", 2176, 270, 380, 3, "#d9efe9", .42], ["b3", 528, 316, 280, 2, "#e6f1da", .45], ["c1", -50, 88, 300, 1], ["c2", 1930, 128, 270, 2], ["c3", 1322, 246, 190, 3]],
    tall: [["b4", 1110, -244, 440, 3, "#a9dcf2", .5], ["b5", 540, 430, 380, 0, LOWAIR, .5], ["c4", 1610, -205, 270, 1]]
  };

  /* THE AIR: the scene's four soft fills (sky, glow round the sun, far water, the sun's light on it) are kept as small bitmaps and stretched. Filled live, the graphics card
     meets each of them for the first time in the fastest part of the rise and stops the film there for an eighth of a second. They are made by the processor
     (willReadFrequently), so making them does not stop it either. air(name) gives the bitmap; q = its pixels per unit */
  var AIR = {
    sky: [4, 640, 1, function (g) { var a = g.createLinearGradient(0, 0, 0, 632); [[0, TOP], [.27, "#7cc6e8"], [.5, "#bbe2df"], [.67, "#efe9c6"], [.84, "#ffdda8"], [1, SKYLOW]].forEach(function (s) { a.addColorStop(s[0], s[1]); }); g.fillStyle = a; g.fillRect(0, 0, 4, 640); }],
    skyt: [4, 970, 1, function (g) { var a = g.createLinearGradient(0, 0, 0, 962); [[0, TOP], [.27, "#7cc6e8"], [.5, "#bbe2df"], [.67, "#efe9c6"], [.84, "#ffdda8"], [1, SKYLOW]].forEach(function (s) { a.addColorStop(s[0], s[1]); }); g.fillStyle = a; g.fillRect(0, 0, 4, 970); }],
    glow: [2000, 1330, .4, function (g) { var a = g.createRadialGradient(1000, 1000, 0, 1000, 1000, 1000); [[0, .85], [.22, .45], [.45, .2, "#fff2d4"], [.7, .07, "#fff6e4"], [1, 0, "#fff6e4"]].forEach(function (s) { a.addColorStop(s[0], E.rgba(s[2] || "#ffeab8", s[1])); }); g.fillStyle = a; g.fillRect(0, 0, 2000, 1330); }],
    bay: [4, 260, 1, function (g) { var a = g.createLinearGradient(0, 0, 0, 260); [[0, WATER0], [.28, "#6db8cf"], [1, C.sea]].forEach(function (s) { a.addColorStop(s[0], s[1]); }); g.fillStyle = a; g.fillRect(0, 0, 4, 260); }],
    gold: [1240, 124, .5, function (g) { g.scale(1, .2); var a = g.createRadialGradient(620, 0, 0, 620, 0, 620); a.addColorStop(0, E.rgba("#ffdcae", .95)); a.addColorStop(.35, E.rgba("#ffe6c2", .55)); a.addColorStop(.6, E.rgba("#e6f6e4", .3)); a.addColorStop(1, E.rgba("#dcf5ea", 0)); g.fillStyle = a; g.fillRect(0, 0, 1240, 620); }]
  }, made = {};
  function air(n) { var a = AIR[n], c = made[n], g; if (c) return c; c = made[n] = document.createElement("canvas"); c.width = Math.round(a[0] * a[2]); c.height = Math.round(a[1] * a[2]); g = c.getContext("2d", { willReadFrequently: true }); g.scale(a[2], a[2]); a[3](g); return c; }
  /* stretched with the plain filter: the "high" one is a shader of its own that nothing else in the film uses, so it would be the same hitch again */
  function lay(c, sx, sy, sw, sh, x, y, w, h) { var g = E.ctx, q = g.imageSmoothingQuality; g.imageSmoothingQuality = "low"; g.drawImage(c, sx, sy, sw, sh, x, y, w, h); g.imageSmoothingQuality = q; }
  function layAll(n, x, y, w, h) { var c = air(n); lay(c, 0, 0, c.width, c.height, x, y, w, h); }
  /* what carries on beyond a strip in one flat colour is drawn first and reaches 12 and more under it: two edges that only meet leave a dark hair line */
  /* a strip: one column of colours from y0 on, stretched over the whole width of the picture */
  function strip(n, y0, y1) { var c = air(n), l = E.lay, a = Math.max(0, Math.floor(l.t - y0) - 1), b = Math.min(c.height, Math.ceil(Math.min(l.b, y1) - y0) + 1); if (b > a) lay(c, 1, a, 2, b - a, l.l - 2, y0 + a, l.r - l.l + 4, b - a); }

  function scale() { return M.B5(); }
  function still(k) { return E.art("s5-" + k, ART[k][0], scale(), ART[k][1]); }
  function towerArt() { return E.art("s5-tower" + (V.tall ? "-t" : ""), K.towerBox(0, 0, 520), scale(), tower); }
  function cloudArt(c) { return E.art("s5-" + c[0], cloudBox(c[3]), scale(), function () { if (c[5]) farCloud(c[3], c[4], c[5], c[6]); else K.cloud(0, 0, c[3], c[4], "gold"); }); }
  /* stamps a still drawing if any of it is in the picture; what is never in this picture is never baked */
  function put(k, x, y) { var b = ART[k][0], l = E.lay; x = x || 0; y = y || 0; if (b[0] + x > l.r || b[0] + b[2] + x < l.l || b[1] + y > l.b || b[1] + b[3] + y < l.t) return; E.put(still(k), x, y); }
  function shows(x0, x1, dx) { var c = V.tall ? 1480 - (dx || 0) : 1080, h = V.W / 2 / scale() + 20; return x1 > c - h && x0 < c + h; }

  Object.keys(ART).forEach(function (k) { JOBS.push({ scene: "s5", fn: function () { var b = ART[k][0]; if (k === "pier" || shows(b[0], b[0] + b[2], k === "fuji" ? 210 : 0)) still(k); } }); });
  Object.keys(AIR).forEach(function (n) { JOBS.push({ scene: "s5", fn: function () { if (n !== (V.tall ? "sky" : "skyt")) layAll(n, 0, 0, 1, 1); } }); });
  JOBS.push({ scene: "s5", fn: towerArt });
  ["wide", "tall"].forEach(function (s) { SKY[s].forEach(function (c) { JOBS.push({ scene: "s5", fn: function () { if ((s === "tall") === V.tall && shows(c[1] - 40, c[1] + c[3] + 40)) cloudArt(c); } }); }); });
  JOBS.push({ scene: "s5", fn: function () { E.place(scale(), 0, 0, function () { E.lay.l = -1e4; E.lay.r = 1e4; K.truck(0, 860, 1, {}); }); } });
  [0, 1, 2, 4, 5, 6, 7].forEach(function (i) { JOBS.push({ scene: "s5", fn: function () { E.place(scale(), 0, 0, function () { E.lay.l = -1e4; E.lay.r = 1e4; K.car(0, 860, 1, i, 0); }); } }); });
  JOBS.push({ scene: "s5", fn: function () { K.plane(0, 0, 1, 0); K.waterBus(0, 0, .9, 0); } });

  /* ================================================== the water ================================================== */
  /* marks on the open water below the deck: loose groups of one to four, no two alike, with whole stretches left calm: [x, y, w, turns, phase, dark] */
  var CALM = [[1240, 1180, 300, 90], [330, 1330, 330, 120], [2060, 1350, 320, 110], [880, 1660, 340, 110], [1720, 1780, 300, 130], [1180, 2060, 330, 120], [380, 2050, 330, 150], [1950, 2260, 340, 130], [1450, 2520, 300, 130], [700, 2560, 340, 140], [1130, 1790, 120, 70], [1680, 1605, 140, 45]];   /* the last two lie under gulls */
  var OPEN = (function () {
    var r = E.rng(505), o = [], row = 0, y, x, i, m, q, a, ph, n, w, X, Y;
    function calm(x, y) { return CALM.some(function (c) { var u = (x - c[0]) / c[2], v = (y - c[1]) / c[3]; return u * u + v * v < 1; }); }
    /* the piers stand at -900 + 720 i, 40 to each side of their middle. A mark (which slides 13 to each side) either shows well beside a shaft or keeps clear of it */
    function besidePier(X, w, Y) {
      var c = -900 + 720 * Math.round((X + w / 2 + 900) / 720), l = c - 40, e = c + 40; if (Y > 1500) return X;
      if (Y > 1455 ? X - 13 < c + 116 && X + w + 13 > c - 104 : X - 13 < e && X + w + 13 > l && (l - X - 13 < 34 && l - X > -13 || X + w - 13 - e < 34 && X + w - e > -13 || X > l && X + w < e)) { var g = Y > 1455 ? 122 : 40; return X + w / 2 < c ? c - g - 31 - w : c + g + 31; }
      return X;
    }
    for (y = 966; y < 3300; y += (y < 1200 ? 62 : 104) + r() * 40, row++) for (x = -720 + (row % 2) * 300 + r() * 200; x < 2860; x += 420 + r() * 420) {
      m = 1 + Math.floor(r() * 3.6); a = r() < .28; ph = r(); n = 2 + Math.floor(r() * 3); X = x; Y = y;
      for (i = 0; i < m; i++) {
        w = 50 + 140 * Math.pow(r(), 1.2); q = besidePier(X, w, Y);
        if (!calm(q + w / 2, Y) && !(Y < 1130 && q < 640 && q + w > 180) && !o.some(function (p) { return Math.abs(p[1] - Y) < 10 && p[0] < q + w + 40 && p[0] + p[2] > q - 40; })) o.push([q, Y, w, n, ph + i * .08, a]);
        X += -90 + r() * 200; Y += 12 + r() * 14;
      }
    }
    return o;
  })();
  /* larger calm places in the sea, lighter, with a gently waved edge: [x, y middle, w, h, phase, seed] */
  var POOL = [[1130, 1640, 620, 62, .15, 3], [1300, 2200, 760, 78, .55, 8], [240, 1790, 700, 70, .8, 5], [1980, 1840, 640, 66, .35, 11]].map(function (p) {
    var r = E.rng(p[5] * 97), N = 9, up = [], dn = [], i, u, e;
    for (i = 1; i < N; i++) { u = i / N; e = Math.pow(Math.sin(Math.PI * u), .7) * p[3] / 2; up.push([u * p[2] + (r() - .5) * 30, -e * (.62 + .5 * r())]); dn.unshift([u * p[2] + 26 + (r() - .5) * 30, e * (.62 + .5 * r())]); }
    var q = [[0, 0]].concat(up, [[p[2] + 26, 2]], dn), c = q.length, d = "M" + (q[0][0] + q[1][0]) / 2 + " " + (q[0][1] + q[1][1]) / 2;
    for (i = 1; i <= c; i++) { var a = q[i % c], b = q[(i + 1) % c]; d += "Q" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " " + ((a[0] + b[0]) / 2).toFixed(1) + " " + ((a[1] + b[1]) / 2).toFixed(1); }
    p[6] = d + "Z"; return p;
  });
  /* broad quiet patches of deeper and lighter water: [x, y, w, h, 0 deep / 1 light, phase] */
  var PATCH = [[-560, 1010, 760, 30, 0, .1], [700, 990, 460, 20, 1, .4], [940, 1062, 820, 34, 0, .7], [1560, 1016, 620, 24, 1, .2], [2120, 1070, 640, 30, 0, .5], [-120, 1102, 520, 24, 1, .9], [260, 1230, 900, 40, 0, .3], [1500, 1290, 760, 34, 1, .6],
    [560, 1420, 620, 30, 1, .15], [1180, 1560, 820, 40, 0, .8], [120, 1700, 560, 28, 1, .35], [600, 1960, 900, 44, 0, .05], [1700, 2080, 760, 36, 0, .65], [200, 2280, 700, 34, 1, .25], [1200, 2360, 820, 40, 0, .9], [1000, 2700, 760, 38, 1, .4], [1300, 3000, 700, 38, 0, .1]];
  var PATHLOW = "#9bdde6", DEEP = mix(C.sea, C.steel, .13), LIGHT = mix(C.sea, C.shallow, .42), DARKMARK = mix(C.sea, C.steel, .3);
  /* the gulls over the water between the map and the bay: [x, y at 37.0, size, beat's own offset]. They fly up the picture at 58 units a second */
  var GULLS = [[1452, 1935, 1.15, .1], [1356, 2010, 1, .52], [1560, 2030, .95, .8], [760, 1590, 1.1, .3], [866, 1655, .95, .66], [420, 1850, 1.2, .9], [1700, 1610, 1, .2], [1822, 1690, .9, .45], [2060, 1900, 1.1, .7], [1130, 1790, 1.05, .05]];

  /* Before 37.0 all of this slides in beside the map, whose last land lies just left of the place that ends at the frame's left edge. So nothing
     on the open water may cross that edge at rest: edge(x) keeps such things out for good, and nothing lies on the land or is switched on at 37.0 (the broad
     patches right under the deck are cut at it: they come into view when that edge is already at the frame's own) */
  function edge() { return (V.tall ? 1480 : 1080) - V.W / 2 / M.B5(); }
  function openWater(T) {
    var l = E.lay, L = edge(), g = E.ctx, x, i, y, b; if (l.t < 960) deckShade(T < 37 ? L : l.l);
    g.save(); g.beginPath(); g.rect(Math.max(l.l, L), l.t, l.r - l.l, l.b - l.t); g.clip();
    PATCH.forEach(function (p) { if (p[1] > 1080 && p[0] < L + 20) return; x = p[0] + 16 * wave(1, p[5]); if (E.seen(x, p[2]) && p[1] < l.b + 40 && p[1] > l.t - 40) lens(x, p[1], p[2], p[3], p[4] ? LIGHT : DEEP); });
    g.restore();
    POOL.forEach(function (p) { if (p[0] < L + 30 || p[1] - 50 > l.b || p[1] + 50 < l.t) return; x = p[0] + 14 * wave(1, p[4]); if (E.seen(x, p[2] + 30)) E.at(x, p[1], 1, 0, function () { E.fill(p[6], LIGHT); }); });
    OPEN.forEach(function (m) { if (m[0] < L + 16 || m[1] > l.b + 6 || m[1] < l.t - 6) return; x = m[0] + 13 * wave(m[3], m[4]); if (E.seen(x, m[2])) K.mark(x, m[1], m[2], m[5] ? DARKMARK : C.mark); });
    /* the sun's path goes on in front of the deck, broken into fewer and broader pieces */
    SUNLOW.forEach(function (m) { x = m[0] + 12 * wave(m[3], m[4]); if (m[0] > L + 14 && E.seen(x, m[2]) && m[1] > l.t - 6 && m[1] < l.b + 6) lens(x, m[1], m[2], 6.4, mix(PATHLOW, "#fff0c8", m[5])); });
    for (i = 0; i < 6; i++) if (-900 + i * 720 + 90 > L) put("pier", -900 + i * 720, 0);
    if (T < REST) for (i = 0; i < GULLS.length; i++) { b = GULLS[i]; y = b[1] - 58 * (T - 37); if (b[0] < L + 40 || y > l.b + 40 || y < l.t - 40 || !E.seen(b[0] - 30, 60)) continue; K.gull(b[0], y, b[2] * 1.2, T / 2.5 + b[3], -Math.PI / 2 + .1 * Math.sin(T * .9 + i)); E.tag("s5-gull" + i, b[0] - 24, y - 16, 48, 32, "move", "gulls"); }
  }
  /* the sun's path: [x, y, w, turns, phase, how bright] */
  var SUN = [[368, 648, 74], [340, 654, 104], [376, 661, 60], [318, 669, 170], [352, 678, 92], [296, 688, 196], [348, 699, 128], [286, 711, 150], [330, 724, 222], [268, 738, 170], [340, 753, 190], [262, 769, 252], [370, 786, 150], [250, 804, 226]].map(function (m, i) { return [m[0], m[1], m[2], 2 + (i * 5) % 6, (i * .37) % 1, 1 - i * .028]; });
  var SUNLOW = [[258, 944, 206], [322, 966, 330], [214, 990, 246], [340, 1016, 118], [262, 1044, 372], [300, 1076, 160], [228, 1112, 216]].map(function (m, i) { return [m[0], m[1], m[2], 2 + (i * 3) % 5, (i * .29) % 1, .92 - i * .1]; });
  /* marks on the bay between the shore and the deck */
  var BAY = (function () { var r = E.rng(77), o = [], y, x, row = 0; for (y = 658; y < 818; y += 13 + (y - 650) * .07, row++) for (x = -720 + (row % 2) * 170 + r() * 160; x < 2860; x += 300 + r() * 260) { var w = 46 + (y - 650) * .35 + r() * 40; if (y < 712 && x + w > 640 || x + w > 190 && x < 560) continue; o.push([x, y, w, 2 + Math.floor(r() * 5), r()]); } return o.filter(function (m) { return m[1] < 706 || m[1] > 726; }); })();   /* none in the water bus's lane: its foam would cut holes in them */

  function bayWater() {
    var l = E.lay, x;
    if (l.b < 640) return; E.rect(l.l, 880, l.r - l.l, l.b - 880, C.sea); strip("bay", 640, 900);
    /* the low sun lies on the far water */
    if (l.l < 1020) layAll("gold", -220, 640, 1240, 124);
    BAY.forEach(function (m) { x = m[0] + 9 * wave(m[3], m[4]); if (E.seen(x, m[2])) K.mark(x, m[1], m[2], "#a4d9e0"); });
    SUN.forEach(function (m) { x = m[0] + (4 + (m[1] - 640) * .06) * wave(m[3], m[4]); if (E.seen(x, m[2])) lens(x, m[1], m[2], 3.4 + (m[1] - 640) * .017, mix(CREAM, "#fffaf0", E.clamp((m[5] - .6) * 2, 0, 1))); });
  }
  /* the quay stands in its own dark water */
  var FOOT = (function () { var r = E.rng(91), o = [], x = 640, i = 0; while (x < 2960) { o.push([x, 150 + r() * 180, i++ % 2 ? 5 : 9, r(), 2 + Math.floor(r() * 3)]); x += 170 + r() * 170; } return o; })();
  function quayFoot() {
    var l = E.lay, g = E.ctx, a = mix("#6db8cf", C.steel, .34); if (l.r < 660) return; E.rect(660, 692, l.r - 660, 8, a);
    g.save(); g.beginPath(); g.rect(660, 690, l.r - 660, 30); g.clip();
    FOOT.forEach(function (f) { var x = f[0] + 8 * wave(f[4], f[3]); if (E.seen(x, f[1])) lens(x, 700, f[1], f[2], a); }); g.restore();
  }
  /* the deck's shade on the water in front of it */
  function deckShade(x0) { var l = E.lay, x, a = mix(C.sea, C.steel, .3); E.rect(x0, 916, l.r - x0, 22, a); for (x = Math.floor(l.l / 370) * 370 - 370; x < l.r; x += 370) lens(x + 12 * wave(2, x / 971), 938, 520, 15, a); }

  /* ================================================== what moves ================================================== */
  /* one lane, one pattern of 6000 a loop; whole turns of every wheel */
  /* uneven gaps, and at 48.0 (the picture shown when paused or without motion) no truck stands behind the two buttons, while one is whole on a phone.
     Between the last truck and the first there is a stretch of 1900 with cars only: the water bus (110 units a second, the road 150) crosses the picture in exactly
     that stretch, at every width up to 3372, so no truck ever drives under it. BUS0 may lie from -220 to -120; move a truck and this has to be worked out again */
  var TRUCKS = [250, 1040, 1960, 2720, 3560, 4350], CARS = [[710, 0], [1510, 4], [2410, 2], [4020, 1], [4860, 5], [5300, 7], [5860, 6]], BUS0 = -160, BUSWAY = 4400;
  function lane(p) { return E.mod(p + 6000 * U + 1500, 6000) - 1500; }
  function traffic() {
    TRUCKS.forEach(function (p, i) { var x = lane(p); if (!E.seen(x - 10, 320)) return; K.truck(x, 860, 1, { dist: 52 * TAU * K.truck.R * U + p, pitch: .13 * wave(23, i * .23) }); E.tag("s5-truck" + i, x, 720, 290, 140, "move", "road"); });
    CARS.forEach(function (c, i) { var x = lane(c[0]); if (!E.seen(x - 10, 160)) return; K.car(x, 860, 1, c[1], 77 * TAU * K.car.R * U + c[0]); E.tag("s5-car" + i, x, 808, 140, 52, "move", "road"); });
  }
  /* upright pictures have the site's buttons above and the Tower's tip below: both flyers keep to the band of sky between them */
  function plane() {
    var s = E.mod(U * LOOP + 1, LOOP), x = -780 + 90 * s + 1.48 * s * s, a = V.tall ? -.06 : -.115, y = V.tall ? 74 - .06 * (x - 1720) : 300 - .115 * (x + 700); if (s > 28.6 || !E.seen(x - 80, 160)) return;
    K.plane(x, y, 1, a); E.tag("s5-plane", x - 75, y - 38, 150, 76, "move", "sky");
  }
  /* five birds, a loose slanting line; each on its own beat (16 whole beats a loop) */
  var FLOCK = [[0, 0, .1], [-58, 26, .43], [-100, -12, .71], [-122, 48, .27], [-166, 10, .88]];
  /* wide pictures: from (-760, 470), under the first cloud and over the sun, out over the top edge. Upright ones: level through the open band, from edge to edge,
     the last bird out just before the loop ends; the airliner is well ahead of them by then */
  function birds() {
    var l = E.lay, x0 = -760, y0 = 470, s0 = 17.5, a = Math.atan2(-430, 1460), k = 1, L; if (V.tall) { L = V.W / M.B5(); x0 = edge() - 70; y0 = 116; a = Math.atan2(-56, L + 140); s0 = 39.3 - (L + 206) / 90; k = .6; }
    var d = 90 * (U * LOOP - s0); if (d < -200) return;
    FLOCK.forEach(function (b, i) { var x = x0 + d * Math.cos(a) + b[0], y = y0 + d * Math.sin(a) + b[1] * k; if (y < l.t - 40 || !E.seen(x - 24, 48)) return; K.bird(x, y, 1, a, 16 * U + b[2]); E.tag("s5-bird" + i, x - 20, y - 16, 40, 32, "move", "sky"); });
  }

  /* ================================================== the picture ================================================== */
  /* the sky comes down with the sun, so that the gold always lies on the horizon and never turns up over the roofs late; above its top it goes on in one blue */
  function sky(T) {
    var l, B = M.B5(), end = Math.min(1080, 860 - 220 * B - 1500 * (1 - M.land(T, 36.1, REST)) + 4); if (end <= 0) return;
    M.layer5(T, .92, function () { l = E.lay; var y0 = V.tall ? -330 : 0; if (l.t < y0) E.rect(l.l, l.t, l.r - l.l, y0 + 12 - l.t, TOP); strip(V.tall ? "skyt" : "sky", y0, (end - l.oy) / l.k); });
  }

  /* the warm air round the sun: one glow that dies away without an edge (the water hides it below the horizon). On upright pictures the sun itself stands
     outside the frame or would be cut by its edge, so only its warmth comes in */
  function sunAir() {
    var r = V.tall ? 1000 : 900; layAll("glow", 400 - r, 330 - r, 2 * r, 1.33 * r);
  }

  S.s5 = function (t, T) {
    U = E.mod(T - REST, LOOP) / LOOP;
    var B = M.B5(), full = T >= 37;
    if (!full) {
      /* still joined to the map: the same slide to the left (35.0 to 37.0), the same rise. The map's sea ends at map x 832 (s4.js says where) */
      var sea = (S.s4 && S.s4.map && S.s4.map.seaEnd || 832) - 505.4;
      var px = V.tall ? V.W / 2 + (V.W >= 900 ? 260 : 35) + 1.8 * sea : V.W / 2 + 380 + 2.4 * sea, off = px * (1 - E.smooth(T, 35, 37)) / B;
      E.place(B, V.W / 2 + B * (off - (V.tall ? 1480 : 1080)), M.LINE - M.LINE * B - 1500 * (1 - M.land(T, 36.1, REST)), function () { openWater(T); });
      return;
    }
    sky(T);
    M.layer5(T, .88, function () { sunAir(); if (!V.tall) { E.circ(400, 330, 84, E.rgba("#fffbee", .42)); E.circ(400, 330, 56, "#fffbee"); E.tag("s5-sun", 344, 274, 112, 112, "keep"); } });
    M.layer5(T, .84, function () { SKY[V.tall ? "tall" : "wide"].forEach(function (c, i) { var x = c[1] + 14 * wave(1, i * .19); if (E.seen(x, c[3])) E.put(cloudArt(c), x, c[2]); }); plane(); });
    M.layer5(T, .9, function () { put("fuji"); E.tag("s5-fuji", 900, 236, 220, 160, "keep"); }, 210);
    M.layer5(T, .9, birds);
    M.layer5(T, 1, function () { put("far"); put("town1"); put("town2"); });   /* it stands in the same water as the bridge: the same rise */
    M.layer5(T, 1, function () {
      bayWater(); put("viaduct"); put("bridge"); quayFoot(); put("quay3"); put("quay1"); put("quay2");
      E.put(towerArt(), 1720, 664); K.towerLights(1720, 664, 520, U * LOOP); E.tag("s5-tower", 1645, 144, 150, 520, "keep"); E.tag("s5-depot-sign", 1252, 540, 236, 54, "keep");
      /* its clock is the way it has gone since it set out (92.5 a second at k 1 is the speed its wake is made for), so the foam lies still on the water; it starts afresh far outside the picture */
      var way = E.mod(BUS0 + BUSWAY * U + 1000, BUSWAY), bx = way - 1000; if (E.seen(bx - 160, 300)) { K.waterBus(bx, 713, .9, way / (92.5 * .9)); E.tag("s5-bus", bx, 679, 110, 35, "move", "water"); }
      openWater(T); K.deck(E.lay.l - 10, E.lay.r + 10); traffic();
    });
  };
  S.s5.water = true;                                              /* its open water can be drawn at any earlier time, moving */
})(window);
