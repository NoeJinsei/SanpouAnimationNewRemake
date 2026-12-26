/* The 2D stage: flat layers, one camera that only pans and zooms, drawings kept as sprites. No projection anywhere.
   The view is always 1080 units high; V.W is its width (desktop 2160 at 2:1, phone about 620; V.tall = phone).

   THIS FILM uses E.place through K.M (kit-core.js) for all its layers.
   In general a scene is   E.view(cam, home)  then  E.layer(par, fn)  back to front.
     cam  = { x, y, z }: the world point at the middle of the frame, and the zoom (1 = one world unit is one view unit)
     home = { x, y }: where all layers line up with each other (the camera's resting place)
     par  = parallax: 0 a sky that never moves, 1 the subject's plane, 1.3 something near the lens. FIXED for the whole shot.
   Inside a layer you draw in WORLD units; what you place at x stays at x for ever.

   E.art(key, box, scale, draw)  a finished drawing: drawn once into a bitmap (box = [x, y, w, h] in its own units, draw() works in
     those units), returned as a sprite. scale = the largest size it is ever shown at (zoom x stamp scale). Keep boxes tight.
   E.put(sprite, x, y, k, rot, flip)  places its own (0, 0) at x, y.
   E.fill / E.rect / E.circ / E.line / E.poly / E.text  live drawing with flat colours or gradients.
   E.tag(id, x, y, w, h, kind)  tells the checking tools what is where: kind "keep" (never crossed: the name, the Tower), "move"
     (a mover: may not touch other movers of the same slot, may not appear or vanish inside the frame), slot as 7th argument.
     A mover that goes behind something: tag only the part still seen. It may end once it is a sliver (stage-check.mjs). */
(function (root) {
  "use strict";
  /* round corners for browsers without them (Safari and iOS 15 and older, Firefox before 112, Chrome before 99): the whole film stopped at the first one. One radius for all corners, as the kit uses it */
  if (root.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    r = Math.min(+r || 0, Math.abs(w) / 2, Math.abs(h) / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath();
  };
  var E = {}, V = E.V = { W: 1920, H: 1080, k: 1, tall: false }, ctx = null;
  E.setCtx = function (c) { ctx = E.ctx = c; };

  /* ---------- numbers ---------- */
  var clamp = E.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lerp = E.lerp = function (a, b, t) { return a + (b - a) * t; };
  E.lin = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  E.smooth = function (t, a, b) { t = clamp((t - a) / (b - a), 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
  E.sine = function (t, a, b) { t = clamp((t - a) / (b - a), 0, 1); return .5 - .5 * Math.cos(Math.PI * t); };
  E.out = function (t, a, b) { t = clamp((t - a) / (b - a), 0, 1); return 1 - Math.pow(1 - t, 3); };
  E.inn = function (t, a, b) { t = clamp((t - a) / (b - a), 0, 1); return t * t * t; };
  /* a small overshoot, for things that pop in */
  E.pop = function (t, a, d) { t = (t - a) / (d || .5); if (t <= 0) return 0; if (t >= 1) return 1; var s = 1.9, u = t - 1; return u * u * ((s + 1) * u + s) + 1; };
  E.rng = function (seed) { var s = seed >>> 0 || 1; return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  E.mod = function (a, n) { return ((a % n) + n) % n; };
  /* keyframes with C1 (monotone-ish Catmull-Rom) interpolation: [[t, v, v2, ...], ...] -> array; used by cameras */
  E.track = function (keys) {
    var n = keys.length, m = keys[0].length - 1;
    var tan = keys.map(function (k, i) {
      var a = keys[Math.max(0, i - 1)], b = keys[Math.min(n - 1, i + 1)], out = [];
      for (var j = 1; j <= m; j++) {
        if (i === 0 || i === n - 1) { out.push(0); continue; }
        var d0 = (k[j] - a[j]) / (k[0] - a[0]), d1 = (b[j] - k[j]) / (b[0] - k[0]);
        if (d0 * d1 <= 0) { out.push(0); continue; }
        var h0 = k[0] - a[0], h1 = b[0] - k[0], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0;
        out.push((w1 + w2) / (w1 / d0 + w2 / d1));
      }
      return out;
    });
    return function (t) {
      if (t <= keys[0][0]) return keys[0].slice(1);
      if (t >= keys[n - 1][0]) return keys[n - 1].slice(1);
      var i = 0; while (keys[i + 1][0] < t) i++;
      var a = keys[i], b = keys[i + 1], h = b[0] - a[0], s = (t - a[0]) / h, s2 = s * s, s3 = s2 * s, o = [];
      for (var j = 0; j < m; j++) o.push((2 * s3 - 3 * s2 + 1) * a[j + 1] + (s3 - 2 * s2 + s) * h * tan[i][j] + (-2 * s3 + 3 * s2) * b[j + 1] + (s3 - s2) * h * tan[i + 1][j]);
      return o;
    };
  };

  /* ---------- colour ---------- */
  var hexc = {}, mixc = {};
  function rgb(h) { var r = hexc[h]; if (!r) { var n = parseInt(h.slice(1), 16); r = hexc[h] = [n >> 16, n >> 8 & 255, n & 255]; } return r; }
  E.mix = function (a, b, t) {
    if (t <= 0) return a; if (t >= 1) return b;
    var q = (t * 64 + .5) | 0, key = a + b + q, v = mixc[key]; if (v) return v;
    var A = rgb(a), B = rgb(b); t = q / 64;
    var n = (1 << 24) | (Math.round(lerp(A[0], B[0], t)) << 16) | (Math.round(lerp(A[1], B[1], t)) << 8) | Math.round(lerp(A[2], B[2], t));
    return mixc[key] = "#" + n.toString(16).slice(1);
  };
  E.rgba = function (h, a) { var r = rgb(h); return "rgba(" + r[0] + "," + r[1] + "," + r[2] + "," + a + ")"; };
  E.vgrad = function (y0, y1, stops) { var g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; };
  E.glow = function (x, y, r, col, a) { var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, E.rgba(col, a)); g.addColorStop(.45, E.rgba(col, a * .38)); g.addColorStop(1, E.rgba(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };


  /* ---------- shapes ---------- */
  var paths = {};
  var P2 = E.path2 = function (d) { return typeof d === "string" ? paths[d] || (paths[d] = new Path2D(d)) : d; };
  E.fill = function (d, col, a) { if (a !== undefined) ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.fill(P2(d)); if (a !== undefined) ctx.globalAlpha /= a || 1; };
  E.rect = function (x, y, w, h, col, r) { ctx.fillStyle = col; if (r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); } else ctx.fillRect(x, y, w, h); };
  E.circ = function (x, y, r, col, ry) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, r, ry === undefined ? r : ry, 0, 0, 6.2832); ctx.fill(); };
  E.poly = function (p, col) { ctx.fillStyle = col; ctx.beginPath(); for (var i = 0; i < p.length; i++) ctx[i ? "lineTo" : "moveTo"](p[i][0], p[i][1]); ctx.closePath(); ctx.fill(); };
  E.line = function (d, col, w, cap) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = cap || "round"; ctx.lineJoin = "round"; if (typeof d === "string") ctx.stroke(P2(d)); else { ctx.beginPath(); for (var i = 0; i < d.length; i++) ctx[i ? "lineTo" : "moveTo"](d[i][0], d[i][1]); ctx.stroke(); } };
  E.at = function (x, y, k, rot, fn, flip) { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (k !== 1 || flip) ctx.scale(flip ? -k : k, k); fn(ctx); ctx.restore(); };
  E.clip = function (d, fn) { ctx.save(); ctx.clip(P2(d)); fn(ctx); ctx.restore(); };
  E.hgrad = function (x0, x1, stops) { var g = ctx.createLinearGradient(x0, 0, x1, 0); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; };

  /* the company name and the few other words, as outlines (glyphs.js); x is the middle, y the middle of the letters */
  var words = {};
  function word(str, track) {
    var key = str + track, w = words[key]; if (w) return w; var d = "", x = 0, G = root.F2GLYPHS;
    for (var i = 0; i < str.length; i++) { var g = G[str[i]]; if (!g) { x += 500; continue; } g.p.forEach(function (p) { for (var j = 0; j < p.length; j += 2) d += (j ? "L" : "M") + (p[j] + x) + " " + p[j + 1]; d += "Z"; }); x += g.a + track; }
    return words[key] = { p: new Path2D(d), w: x - track };
  }
  /* size = the em in units; track = extra space between letters in thousandths of it; returns the width */
  E.text = function (str, x, y, size, col, track, align) {
    var w = word(str, track || 0), k = size / 1000; ctx.save(); ctx.translate(x - (align === "left" ? 0 : align === "right" ? w.w * k : w.w * k / 2), y + 372 * k); ctx.scale(k, k); ctx.fillStyle = col; ctx.fill(w.p, "evenodd"); ctx.restore(); return w.w * k;
  };

  /* ---------- sprites ---------- */
  var sprites = {}, bytes = 0;
  E.art = function (key, box, scale, draw) {
    var bk = V.bk || V.k, res = Math.max(.25, bk * (scale || 1) * (bk > 1 ? 1.05 : 1.4)), s = sprites[key]; if (s && Math.abs(s.res / res - 1) < .02) { s.used = E.scene; return s; }
    if (s) bytes -= s.c.width * s.c.height * 4;
    var c = s ? s.c : document.createElement("canvas"); c.width = Math.max(1, Math.ceil(box[2] * res)); c.height = Math.max(1, Math.ceil(box[3] * res)); bytes += c.width * c.height * 4;
    var g = c.getContext("2d"), keep = ctx; g.setTransform(res, 0, 0, res, -box[0] * res, -box[1] * res); ctx = E.ctx = g; try { draw(g); } finally { ctx = E.ctx = keep; }
    return sprites[key] = { c: c, x: box[0], y: box[1], w: c.width / res, h: c.height / res, res: res, key: key, used: E.scene };
  };
  E.put = function (s, x, y, k, rot, flip) {
    if (k === undefined) k = 1;
    if (!rot && !flip) { var L = x + s.x * k, T = y + s.y * k, w = s.w * k, h = s.h * k; if (L > lay.r || L + w < lay.l || T > lay.b || T + h < lay.t) return; ctx.drawImage(s.c, L, T, w, h); return; }
    ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(flip ? -k : k, k); ctx.drawImage(s.c, s.x, s.y, s.w, s.h); ctx.restore();
  };
  /* scenes far from the one on screen give their bitmaps back; most = at most so many at a time (the graphics card has work with each). Returns whether some are still to go */
  E.drop = function (keepScenes, most) { for (var k in sprites) { var s = sprites[k]; if (s.used && keepScenes.indexOf(s.used) < 0) { if (most === 0) return true; if (most) most--; bytes -= s.c.width * s.c.height * 4; s.c.width = s.c.height = 1; delete sprites[k]; } } return false; };
  /* one kept drawing given back at once; returns whether there was one */
  E.free = function (key) { var s = sprites[key]; if (!s) return false; bytes -= s.c.width * s.c.height * 4; s.c.width = s.c.height = 1; delete sprites[key]; return true; };
  E.mem = function () { return { mb: +(bytes / 1048576).toFixed(1), n: Object.keys(sprites).length }; };

  /* ---------- the camera: pan and zoom, nothing else ---------- */
  var cam = { x: 960, y: 540, z: 1 }, home = { x: 960, y: 540 }, lay = E.lay = { l: 0, r: 1920, t: 0, b: 1080, k: 1, ox: 0, oy: 0 };
  function setLay(k, ox, oy) { lay.k = k; lay.ox = ox; lay.oy = oy; lay.l = -ox / k; lay.r = (V.W - ox) / k; lay.t = -oy / k; lay.b = (1080 - oy) / k; }
  E.base = function () { ctx.setTransform(V.k, 0, 0, V.k, 0, 0); setLay(1, 0, 0); };
  E.view = function (c, h) { cam = E.cam = { x: c.x, y: c.y, z: c.z || 1 }; home = h || c; E.base(); };
  /* zpar: how much of the zoom this layer takes (default: the same as its parallax, so near things grow faster than far ones) */
  E.layer = function (par, fn, zpar) {
    var k = 1 + (cam.z - 1) * (zpar === undefined ? par : zpar), cx = home.x + (cam.x - home.x) * par, cy = home.y + (cam.y - home.y) * par, ox = V.W / 2 - cx * k, oy = 540 - cy * k;
    ctx.save(); ctx.setTransform(V.k * k, 0, 0, V.k * k, V.k * ox, V.k * oy); setLay(k, ox, oy); fn(ctx, lay); ctx.restore(); E.base();
  };
  /* a layer given directly: view place = world place x k + (ox, oy). The scenes use this through K.M (kit-core.js) */
  E.place = function (k, ox, oy, fn) { ctx.save(); ctx.setTransform(V.k * k, 0, 0, V.k * k, V.k * ox, V.k * oy); setLay(k, ox, oy); fn(ctx, lay); ctx.restore(); E.base(); };
  E.seen = function (x, w) { return x + w > lay.l && x < lay.r; };

  /* ---------- for the checking tools ---------- */
  E.tags = null;
  E.tag = function (id, x, y, w, h, kind, slot) {
    if (!E.tags) return; var a = x * lay.k + lay.ox, b = a + w * lay.k, l = lay.l * lay.k + lay.ox, r = lay.r * lay.k + lay.ox;
    /* a hand-over shows this scene only beside a wall (E.lay is narrower than the frame then): what is behind the wall is not in the picture */
    l = l > 1 ? l + 8 : -1e9; r = r < V.W - 1 ? r - 8 : 1e9; a = Math.max(a, l); b = Math.min(b, r); if (b <= a) return;
    E.tags.push({ wall: [l, r], id: id, x: a, y: y * lay.k + lay.oy, w: b - a, h: h * lay.k, kind: kind || "move", slot: slot || "" });
  };

  root.F2 = E;
})(window);
