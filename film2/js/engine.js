/* Film 2 engine: flat vector art seen by a real camera, on a 2D canvas. No libraries.
   Units: the view is always 1080 high; V.W is its width (1080 x aspect). World units are metres, y up, z away. */
(function (root) {
  "use strict";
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

  /* ---------- sprites: a drawing made once, then only moved ----------
     draw(c) works in a box w x h; the anchor (ax, ay) is the point that is placed. */
  var sprites = {};
  E.sprite = function (key, w, h, ax, ay, res, draw) {
    var s = sprites[key]; if (s) return s;
    var c = document.createElement("canvas"); c.width = Math.ceil(w * res); c.height = Math.ceil(h * res);
    var g = c.getContext("2d"); g.scale(res, res); var keep = ctx; ctx = E.ctx = g; draw(g); ctx = E.ctx = keep;
    return sprites[key] = { c: c, w: w, h: h, ax: ax, ay: ay };
  };
  E.clearSprites = function () { sprites = {}; };
  E.stamp = function (s, x, y, k, flip) {
    var w = s.w * k, h = s.h * k; if (w < .4) return;
    if (x - s.ax * k > V.W || x - s.ax * k + w < 0 || y - s.ay * k > V.H || y - s.ay * k + h < 0) if (!flip) return;
    if (flip) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); ctx.drawImage(s.c, -s.ax * k, y - s.ay * k, w, h); ctx.restore(); }
    else ctx.drawImage(s.c, x - s.ax * k, y - s.ay * k, w, h);
  };

  /* ---------- the camera ---------- */
  var C = E.C = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, f: 1000, near: .3 }, cy, sy, cp, sp, cr, sr, ox, oy;
  /* fov is the angle seen across the 1080 height; ox, oy move the picture's centre */
  E.cam = function (x, y, z, yaw, pitch, fov, shiftX, shiftY, roll) {
    C.x = x; C.y = y; C.z = z; C.yaw = yaw; C.pitch = pitch; C.roll = roll || 0; C.f = 540 / Math.tan(fov * Math.PI / 360);
    cy = Math.cos(yaw); sy = Math.sin(yaw); cp = Math.cos(pitch); sp = Math.sin(pitch); cr = Math.cos(C.roll); sr = Math.sin(C.roll);
    ox = V.W / 2 + (shiftX || 0); oy = 540 + (shiftY || 0);
  };
  /* aim: yaw and pitch that look from a to b */
  E.aim = function (x, y, z, tx, ty, tz) { var dx = tx - x, dz = tz - z; return [Math.atan2(dx, dz), Math.atan2(ty - y, Math.sqrt(dx * dx + dz * dz))]; };
  function view(x, y, z) {
    x -= C.x; y -= C.y; z -= C.z;
    var X = x * cy - z * sy, Z = x * sy + z * cy, Y = y * cp - Z * sp; Z = Z * cp + y * sp;
    if (sr) { var t = X * cr - Y * sr; Y = X * sr + Y * cr; X = t; }
    return [X, Y, Z];
  }
  E.view = view;
  E.proj = function (x, y, z) { var v = view(x, y, z), k = C.f / v[2]; return [ox + v[0] * k, oy - v[1] * k, v[2], k]; };
  E.depth = function (x, y, z) { return view(x, y, z)[2]; };
  E.horizon = function () { return oy + Math.tan(C.pitch) * C.f; };
  E.centre = function () { return [ox, oy]; };

  function clipNear(v) {
    var n = C.near, out = [], i, a, b, t, all = true;
    for (i = 0; i < v.length; i++) if (v[i][2] < n) { all = false; break; }
    if (all) return v;
    for (i = 0; i < v.length; i++) {
      a = v[i]; b = v[(i + 1) % v.length];
      if (a[2] >= n) out.push(a);
      if ((a[2] >= n) !== (b[2] >= n)) { t = (n - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, n]); }
    }
    return out;
  }
  function trace(v) {
    var k, i; if (v.length < 3) return false;
    k = C.f / v[0][2]; ctx.moveTo(ox + v[0][0] * k, oy - v[0][1] * k);
    for (i = 1; i < v.length; i++) { k = C.f / v[i][2]; ctx.lineTo(ox + v[i][0] * k, oy - v[i][1] * k); }
    ctx.closePath(); return true;
  }
  /* a flat polygon in the world. pts: [[x,y,z],...]. seal: a hairline in the same colour, closes the seam to a neighbour */
  var PX = new Float64Array(256), PY = new Float64Array(256);
  E.poly = function (pts, fill, seal) {
    var n = pts.length, i, p, x, y, z, X, Y, Z, k, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, near = C.near, W = V.W;
    for (i = 0; i < n; i++) {
      p = pts[i]; x = p[0] - C.x; y = p[1] - C.y; z = p[2] - C.z; X = x * cy - z * sy; Z = x * sy + z * cy; Y = y * cp - Z * sp; Z = Z * cp + y * sp;
      if (Z < near || sr) return slow(pts, fill, seal);
      k = C.f / Z; PX[i] = X = ox + X * k; PY[i] = Y = oy - Y * k; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
    }
    if (x1 < -2 || x0 > W + 2 || y1 < -2 || y0 > 1082 || n < 3) return;
    ctx.beginPath(); ctx.moveTo(PX[0], PY[0]); for (i = 1; i < n; i++) ctx.lineTo(PX[i], PY[i]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    /* the hairline costs more than the face: only where a seam could be seen */
    if (seal && x1 - x0 + y1 - y0 > 200) { ctx.strokeStyle = fill; ctx.lineWidth = seal === true ? 1 : seal; ctx.lineJoin = "round"; ctx.stroke(); }
  };
  function slow(pts, fill, seal) {
    var v = []; for (var i = 0; i < pts.length; i++) v.push(view(pts[i][0], pts[i][1], pts[i][2]));
    v = clipNear(v); if (v.length < 3) return;
    ctx.beginPath(); trace(v); ctx.fillStyle = fill; ctx.fill();
    if (seal) { ctx.strokeStyle = fill; ctx.lineWidth = seal === true ? 1 : seal; ctx.lineJoin = "round"; ctx.stroke(); }
  }
  /* one more outline in the path being drawn; true if any of it can be in the picture */
  function quick(pts) {
    var n = pts.length, i, p, x, y, z, X, Y, Z, k, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (i = 0; i < n; i++) {
      p = pts[i]; x = p[0] - C.x; y = p[1] - C.y; z = p[2] - C.z; X = x * cy - z * sy; Z = x * sy + z * cy; Y = y * cp - Z * sp; Z = Z * cp + y * sp;
      if (Z < C.near || sr) { var v = []; for (i = 0; i < n; i++) v.push(view(pts[i][0], pts[i][1], pts[i][2])); return trace(clipNear(v)); }
      k = C.f / Z; PX[i] = X = ox + X * k; PY[i] = Y = oy - Y * k; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
    }
    if (x1 < 0 || x0 > V.W || y1 < 0 || y0 > 1080 || x1 - x0 + y1 - y0 < .5 || n < 3) return false;
    ctx.moveTo(PX[0], PY[0]); for (i = 1; i < n; i++) ctx.lineTo(PX[i], PY[i]); return true;
  }
  /* many polygons, one colour, one fill */
  E.polys = function (list, fill, seal) {
    ctx.beginPath(); var any = false;
    for (var j = 0; j < list.length; j++) { if (quick(list[j])) any = true; }
    if (!any) return; ctx.fillStyle = fill; ctx.fill(); if (seal) { ctx.strokeStyle = fill; ctx.lineWidth = seal === true ? 1 : seal; ctx.stroke(); }
  };
  /* an open line in the world; w is its width in metres (at least min px) */
  E.line3 = function (pts, col, w, min, dash) {
    for (var i = 0; i + 1 < pts.length; i++) {
      var a = view(pts[i][0], pts[i][1], pts[i][2]), b = view(pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]), n = C.near, t;
      if (a[2] < n && b[2] < n) continue;
      if (a[2] < n) { t = (n - a[2]) / (b[2] - a[2]); a = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, n]; }
      if (b[2] < n) { t = (n - b[2]) / (a[2] - b[2]); b = [b[0] + (a[0] - b[0]) * t, b[1] + (a[1] - b[1]) * t, n]; }
      var ka = C.f / a[2], kb = C.f / b[2], ax = ox + a[0] * ka, ay = oy - a[1] * ka, bx = ox + b[0] * kb, by = oy - b[1] * kb;
      var wa = Math.max(min || 1, w * ka) / 2, wb = Math.max(min || 1, w * kb) / 2, dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy) || 1; dx /= L; dy /= L;
      ctx.beginPath(); ctx.moveTo(ax - dy * wa, ay + dx * wa); ctx.lineTo(bx - dy * wb, by + dx * wb); ctx.lineTo(bx + dy * wb, by - dx * wb); ctx.lineTo(ax + dy * wa, ay - dx * wa);
      ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    }
  };
  /* a sprite standing in the world at a point; size: metres per sprite unit */
  E.stand = function (s, x, y, z, size, flip) { var v = view(x, y, z); if (v[2] < C.near * 2) return; var k = C.f / v[2]; E.stamp(s, ox + v[0] * k, oy - v[1] * k, k * size, flip); };

  /* ---------- a face: a flat sheet somewhere in the world that is drawn on in its own metres ----------
     o = its corner, u and v = unit vectors along its width and height (v usually up) */
  function Face(o, u, v) { this.o = o; this.u = u; this.v = v; }
  Face.prototype.at = function (a, b) { var o = this.o, u = this.u, v = this.v; return [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b]; };
  /* seen from the front? (u x v points at the viewer) */
  Face.prototype.seen = function () {
    var u = this.u, v = this.v, o = this.o, n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    return (C.x - o[0]) * n[0] + (C.y - o[1]) * n[1] + (C.z - o[2]) * n[2] < 0;
  };
  Face.prototype.poly = function (p, fill, seal) { var q = []; for (var i = 0; i < p.length; i++) q.push(this.at(p[i][0], p[i][1])); E.poly(q, fill, seal); };
  Face.prototype.rect = function (a, b, w, h, fill, seal) { this.poly([[a, b], [a + w, b], [a + w, b + h], [a, b + h]], fill, seal); };
  Face.prototype.rects = function (l, fill) { var s = this; E.polys(l.map(function (r) { return [s.at(r[0], r[1]), s.at(r[0] + r[2], r[1]), s.at(r[0] + r[2], r[1] + r[3]), s.at(r[0], r[1] + r[3])]; }), fill); };
  function rr(a, b, w, h, r) { var p = [], c = [[a + w - r, b + r, -90], [a + w - r, b + h - r, 0], [a + r, b + h - r, 90], [a + r, b + r, 180]]; c.forEach(function (q) { for (var i = 0; i <= 4; i++) { var g = (q[2] + i * 22.5) * Math.PI / 180; p.push([q[0] + Math.cos(g) * r, q[1] + Math.sin(g) * r]); } }); return p; }
  Face.prototype.round = function (a, b, w, h, r, fill, seal) { this.poly(rr(a, b, w, h, Math.min(r, w / 2, h / 2)), fill, seal); };
  Face.prototype.disc = function (a, b, r, fill, n, r2) { var p = []; n = n || 20; for (var i = 0; i < n; i++) { var g = i / n * Math.PI * 2; p.push([a + Math.cos(g) * r, b + Math.sin(g) * (r2 || r)]); } this.poly(p, fill); };
  /* lettering as outlines: size = metres per em, (a, b) = left end of the baseline; returns the width */
  E.textWidth = function (s, size, gap) { var w = 0; for (var i = 0; i < s.length; i++) w += (root.F2GLYPHS[s[i]] || { a: 300 }).a * size / 1000 + (i ? gap || 0 : 0); return w; };
  Face.prototype.text = function (s, a, b, size, fill, gap) {
    var k = size / 1000; ctx.beginPath();
    for (var i = 0; i < s.length; i++) {
      var g = root.F2GLYPHS[s[i]]; if (!g) { a += size * .3; continue; }
      for (var j = 0; j < g.p.length; j++) { var r = g.p[j], v = []; for (var m = 0; m < r.length; m += 2) { var q = this.at(a + r[m] * k, b - r[m + 1] * k); v.push(view(q[0], q[1], q[2])); } trace(clipNear(v)); }
      a += g.a * k + (gap || 0);
    }
    ctx.fillStyle = fill; ctx.fill(); return a;
  };
  Face.prototype.textC = function (s, a, b, size, fill, gap) { return this.text(s, a - E.textWidth(s, size, gap) / 2, b, size, fill, gap); };
  /* lettering flat on the screen, centred on (x, y); size in units per em */
  var gp = {};
  E.label = function (s, x, y, size, fill, gap) {
    var w = E.textWidth(s, size, gap), k = size / 1000; x -= w / 2; ctx.fillStyle = fill;
    for (var i = 0; i < s.length; i++) { var c = s[i], g = root.F2GLYPHS[c]; if (!g) { x += size * .3; continue; }
      var p = gp[c]; if (!p) { p = gp[c] = new Path2D(); g.p.forEach(function (r) { for (var m = 0; m < r.length; m += 2) m ? p.lineTo(r[m], r[m + 1]) : p.moveTo(r[0], r[1]); p.closePath(); }); }
      ctx.save(); ctx.translate(x, y + size * .37); ctx.scale(k, k); ctx.fill(p); ctx.restore(); x += g.a * k + (gap || 0); }
    return w;
  };
  E.face = function (o, u, v) { return new Face(o, u, v); };

  /* a box: corner (x, y, z), size (w, h, d), turned by yaw about its own centre. Returns its faces (named by
     where they look when yaw = 0) with .seen(). front looks at -z (at the viewer), left at -x. */
  E.box = function (x, y, z, w, h, d, yaw, px, pz) {
    var c = Math.cos(yaw || 0), s = Math.sin(yaw || 0); if (px == null) { px = x + w / 2; pz = z + d / 2; }
    function P(X, Y, Z) { X -= px; Z -= pz; return [px + X * c + Z * s, Y, pz - X * s + Z * c]; }
    var X = [c, 0, -s], Z = [s, 0, c], Y = [0, 1, 0], nX = [-c, 0, s], nZ = [-s, 0, -c];
    return {
      front: new Face(P(x, y, z), X, Y), back: new Face(P(x + w, y, z + d), nX, Y),
      left: new Face(P(x, y, z + d), nZ, Y), right: new Face(P(x + w, y, z), Z, Y),
      top: new Face(P(x, y + h, z), X, Z), bottom: new Face(P(x, y, z + d), X, nZ), w: w, h: h, d: d, P: P
    };
  };
  /* a plain box in three tones: [front, side, top] */
  E.block = function (x, y, z, w, h, d, tones, yaw, px, pz) {
    var b = E.box(x, y, z, w, h, d, yaw, px, pz);
    if (b.top.seen()) b.top.rect(0, 0, w, d, tones[2], true);
    if (b.back.seen()) b.back.rect(0, 0, w, h, tones[0], true);
    if (b.left.seen()) b.left.rect(0, 0, d, h, tones[1], true);
    if (b.right.seen()) b.right.rect(0, 0, d, h, tones[3] || tones[1], true);
    if (b.front.seen()) b.front.rect(0, 0, w, h, tones[0], true);
    return b;
  };
  /* a flat ribbon on the ground along a line of [x, z] points */
  var RB = new WeakMap();   /* a line's ribbons never change: built once */
  E.ribbon = function (pts, half, y, fill, off) {
    var L = [], R = [], o = off || 0, key = half + "," + y + "," + o, kept = RB.get(pts); if (!kept) RB.set(pts, kept = {}); if (kept[key]) return E.polys(kept[key], fill, .8);
    for (var i = 0; i < pts.length; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz) || 1, nx = dz / l, nz = -dx / l;
      L.push([pts[i][0] + nx * (o - half), y, pts[i][1] + nz * (o - half)]); R.push([pts[i][0] + nx * (o + half), y, pts[i][1] + nz * (o + half)]);
    }
    /* piece by piece: a ribbon that passes behind the viewer must be clipped quad by quad */
    var q = []; for (i = 0; i + 1 < pts.length; i++) q.push([L[i], L[i + 1], R[i + 1], R[i]]);
    E.polys(kept[key] = q, fill, .8);
  };
  /* smooth line through points (Catmull-Rom), n steps per part */
  E.curve = function (p, n) {
    var o = []; for (var i = 0; i + 1 < p.length; i++) {
      var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
      for (var s = 0; s < n; s++) { var t = s / n, t2 = t * t, t3 = t2 * t, q = []; for (var j = 0; j < b.length; j++) q.push(.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)); o.push(q); }
    } o.push(p[p.length - 1].slice()); return o;
  };
  /* walk along a line: returns {len, at(s) -> [x, z, heading]} */
  E.path = function (pts) {
    var acc = [0]; for (var i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var len = acc[acc.length - 1];
    function raw(s) { s = clamp(s, 0, len); var a = 0, b = acc.length - 1; while (b - a > 1) { var m = (a + b) >> 1; if (acc[m] <= s) a = m; else b = m; } var t = (s - acc[a]) / (acc[b] - acc[a] || 1); return [lerp(pts[a][0], pts[b][0], t), lerp(pts[a][1], pts[b][1], t)]; }
    return { len: len, pts: pts, raw: raw, at: function (s, half) { half = half || 1; var p = raw(s), a = raw(s - half), b = raw(s + half); return [p[0], p[1], Math.atan2(b[0] - a[0], b[1] - a[1])]; } };
  };
  root.F2 = E;
})(window);
