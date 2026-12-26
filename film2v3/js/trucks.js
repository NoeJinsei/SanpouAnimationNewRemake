/* The four Sanpou trucks, from the first picture to the rise (0 to 27.9): K.M.truckX says where they are, this file how they carry their weight.

   Everything is a pure function of t. The forces on a truck (engine, clutch, gear changes, brakes, the pallets set into it) go through damped springs as a sum over the last 1.2 seconds (taps);
   the road goes in at each axle by itself, so a joint in the deck is felt by the front axle first and .35 s later by the rear one.

   Read from other files, all optional:
     S.loaded(i, t)    how much weight is aboard truck i, 0 .. 1 (s2.js): the body sinks a little at each step and stays down
     S.mouth = [x0, x1]   where the light of the tunnel begins and ends (tunnel.js), world x; S.lampStep, S.lampAt = the ceiling lamps: one every lampStep, one of them at lampAt */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, K = root.K, M = K.M, S = root.F2S = root.F2S || {}, TAU = Math.PI * 2;
  var REAR = 50, FRONT = 238, FULL = M.SPEED;
  var N = 36, H = .034;
  /* what is left of a push j steps ago in a spring of w radians a second, damping z; the sum is 1, so a steady force moves it by that force */
  function spring(w, z) { var wd = w * Math.sqrt(1 - z * z), l = [], s = 0, i; for (i = 0; i < N; i++) { l.push(Math.exp(-z * w * (i + .5) * H) * Math.sin(wd * (i + .5) * H)); s += l[i]; } return l.map(function (v) { return v / s; }); }
  var BODY = spring(7.6, .3), CAB = spring(12.5, .24), FLAP = spring(9.5, .2), SINK = spring(9, .2);
  function hump(x, w) { if (x <= 0 || x >= w) return 0; x = Math.sin(Math.PI * x / w); return x * x; }
  function ring(s, w, z) { return s <= 0 || s > 1.6 ? 0 : Math.exp(-z * s) * Math.sin(w * s); }

  /* ---- the moments of each truck ---- */
  var GEAR = [1.02, 1.98], START = -.62, CLOSE = 22.5;                                  /* gear changes and the starting of the engine, seconds from pulling away; CLOSE = when truck 2 pulls up to the one before it */
  function stop() { return M.stop0(); }                            /* truck 0 brakes in this time (K.M: arriveT, arrive) */
  /* the push on the body, 1 = the engine's full pull, minus = braking. The clutch bites once, hard; then the truck gathers itself while it still gains speed. At a gear change the pull lets go for a
     moment (the nose nods) and takes hold again, softer each time */
  function force(i, s) {
    var g = s - M.GO[i], q, a, b;
    if (g > -.1) {
      a = E.sine(g, 0, .2) * (1.45 - 1.2 * E.sine(g, .26, .82)) * (1 - E.sine(g, .9, 2.8));
      for (q = 0; q < 2; q++) { b = g - GEAR[q]; a += (.36 - .02 * q) * hump(b - .2, .36) - (.3 - .06 * q) * hump(b, .3); }
      if (i === 2) a += .62 * hump(s - CLOSE, .55) - .3 * hump(s - CLOSE - 1.75, .7); return a;
    }
    if (i || s > 9) return 0;
    q = stop(); b = E.sine(s, q[0] - .05, q[0] + .5) * (1 - E.sine(s, q[1] - .52, q[1] - .3)); return -b * (.82 + .16 * E.lin(s, q[0], q[1]));      /* the brakes hold until it stands, then let go: one rock back */
  }

  /* ---- the road. Height of the body over an axle that stands at world x, driving v units a second ---- */
  function texture(x, i) { return .5 * Math.sin(x / 64 + i * 2.1) + .34 * Math.sin(x / 27.3 + i * 4.4) + .2 * Math.sin(x / 141 + i); }
  function kick(x, at, v, a) { var d = x - at; return d <= 0 || d > v * 1.3 ? 0 : a * ring(d / v, 15.5, 5.2); }
  function axle(x, v, i) {
    if (v < 4) return 0; var y = 1.35 * texture(x, i) * Math.pow(v / FULL, .8), h = M.HILL, m = mouth(), j;
    y += kick(x, m[0], v, 3) + kick(x, m[1], v, 2.6);                                    /* the sills of the tunnel */
    if (x > h.b + 200) { j = Math.floor(x / 480) * 480; if (j > h.b) y += kick(x, j, v, 3) + (j - 480 > h.b ? kick(x, j - 480, v, 3) : 0); }      /* the joints of the deck */
    return y;
  }
  var MOUTH = [3508, 4492]; function mouth() { return S.mouth || MOUTH; }      /* as in tunnel.js: IN, OUT; the lamps below: STEP, LAMP0 */

  /* the convoy breathes: each truck gains and loses ground on clocks of its own once they run together, and truck 2 closes up to the one before it. Never less than 120 between two */
  var DRIFT = [[22, .93, 3.5, 7, 1.71, 3.8], [22, .86, .5, 7, 1.83, .4], [22, 1.01, 1.6, 7, 1.62, 6.2], [22, .79, .8, 7, 1.77, 1.6]];
  function drift(i, t) { var d = DRIFT[i]; return t < 18 ? 0 : (d[0] * Math.sin(t * d[1] + d[2]) + d[3] * Math.sin(t * d[4] + d[5])) * E.smooth(t, 18, 22) + (i === 2 ? 40 * E.smooth(t, CLOSE, CLOSE + 2.5) : 0); }
  function place(i, t) { return M.truckX(i, t) + drift(i, t); }
  S.speed = function (i, t) { return (place(i, t + .02) - place(i, t - .02)) / .04; };

  function aboard(i, t) { return S.loaded ? E.clamp(S.loaded(i, t) || 0, 0, 1) : 0; }

  /* everything about truck i at t */
  function pose(i, t) {
    var x = place(i, t), v = Math.max(0, S.speed(i, t)), j, f, s, body = 0, cab = 0, fl = 0, sink = 0, late = 0, q, go = M.GO[i], g = t - go;
    if (i === 0 && t < 10 || g > -.2 && g < 5 || i === 2 && t > CLOSE && t < CLOSE + 5) {
      for (j = 0; j < N; j++) { f = force(i, t - j * H); body += f * BODY[j]; cab += f * CAB[j]; fl += f * FLAP[j]; }
    }
    /* empty it rides high; every load presses it down where it is set in, at the tail, and it comes level again as the load rolls forward */
    s = aboard(i, t); if (s > 0 && g < 1.5) { for (j = 0; j < N; j++) { q = aboard(i, t - j * H); sink += q * SINK[j]; if (j > 11) late += q / (N - 12); } } else sink = late = s;
    var yr = axle(x + REAR, v, i), yf = axle(x + FRONT, v, i), run = v / FULL, e = t - go - START, on = e > 0 || i === 0 && t < stop()[1] + .5, off = i === 0 ? t - stop()[1] - .5 : -1;
    var shake = .34 * ring(e, 27, 4.6) + .26 * ring(off, 24, 6);                                /* the engine catches, or dies: the truck shudders once */
    var hum = on ? .2 * Math.sin(TAU * (8.7 + .5 * i) * t) * (1 - E.lin(v, 40, 160)) : 0;
    return {
      x: x, v: v, on: on,
      pitch: -2.7 * Math.tanh(1.02 * body) - .3 * sink - 1.4 * Math.tanh(1.5 * (sink - late)) - (yf - yr) / 188 * 57.3 * .85 + shake,
      nod: -1.7 * Math.tanh(cab - .4 * body) - .22 * (yf - .5 * yr) * run + .8 * shake,
      heave: (yr + yf) / 2 + 3.2 - 6.8 * sink - .9 * Math.abs(Math.tanh(body)) + hum,
      sway: 36 * Math.tanh((15 * run * run + 17 * fl + 3.2 * run * Math.sin(t * 13 + i * 2) + 2.2 * run * Math.sin(t * 21.7 + i)) / 36)
    };
  }
  S.pitch = function (i, t) { return pose(i, t).pitch; };

  /* ---- doors and lamps ---- */
  function doorOpen(i, t) { var a = i ? 0 : 8.6; return (i ? 1 : E.smooth(t, a, a + .9)) * (1 - E.smooth(t, M.GO[i] - 1.35, M.GO[i] - .62)); }
  function braking(i, t) { var g = t - M.GO[i], q = stop(); return Math.max(E.lin(g, START, START + .08) * (1 - E.lin(g, -.1, 0)), i ? 0 : E.lin(t, q[0] - .1, q[0]) * (1 - E.lin(t, q[1] + .5, q[1] + .6))); }
  function flash(s, a, b, d) { if (s < a || s > b) return 0; s = E.mod(s - a, d) / d; return E.lin(s, 0, .1) * (1 - E.lin(s, .5, .64)); }
  function blinking(i, t) { return Math.max(flash(t - M.GO[i], START + .1, .9, .62), i ? 0 : flash(t, stop()[0] - 1.1, stop()[1] + .1, .62)); }

  /* ---- exhaust. One thin breath as the engine catches, while the truck still stands: a blue-grey wisp that leaves the pipe, is drawn out backwards and closes from its root. Gone in BREATH seconds, before
     the truck moves, so nothing is ever left lying on the road. None at the gear changes, none on the expressway: the body tells the effort ---- */
  var BREATH = .46, WISP = [[-3, 0, 4.6, 0], [-10, -1.5, 6, .06], [-18, -4.5, 5, .14], [-25, -8.5, 3.6, .22]];      /* the lobes: place behind the pipe once it is out, radius, when it comes (parts of BREATH) */
  function exhaust(i, t) {
    var u = (t - M.GO[i] - START) / BREATH, c = E.ctx, x, n, j, q, r, s; if (u <= 0 || u >= 1) return; x = place(i, t) - 3; if (!E.seen(x - 40, 50)) return;
    for (n = 0; n < 2; n++) {
      c.fillStyle = n ? "#c3cee3" : "#93a4c6"; c.beginPath(); s = .35 + .65 * E.out(u, 0, .6) * (1 - .4 * E.sine(u, .5, .94));
      for (j = 0; j < 4; j++) { q = WISP[j]; r = q[2] * E.out(u, q[3], q[3] + .3) * (1 - E.sine(u, .4 + .4 * q[3], .94)) - n * 1.1; if (r <= .3) continue; c.save(); c.translate(x + q[0] * s - 5 * u, M.LINE - 21 + q[1] * s - 7 * u - n * 1.1); c.scale(1.35, 1); c.moveTo(r, 0); c.arc(0, 0, r, 0, TAU); c.restore(); }
      c.fill();
    }
  }

  /* where the light of the tunnel lies on a truck whose rear is at x: warm, warmX, glint and beam for K.truck */
  function light(o, x) {
    var m = mouth(), step = S.lampStep || 123, at = S.lampAt || 3570, l;
    o.beam = E.lin(x + 290, m[0] - 330, m[0] - 230) * (1 - E.lin(x, m[1] + 60, m[1] + 100));
    if (x + 290 < m[0] || x - 6 > m[1]) return;
    o.pool = o.beam * E.lin(x + 330, m[0], m[0] + 130) * (1 - E.lin(x + 400, m[1] - 60, m[1] + 60));
    o.warm = 1; if (x < m[0] || x + 292 > m[1]) o.warmX = [m[0] - x, m[1] - x];
    o.glint = []; for (l = at + Math.ceil((x - 30 - at) / step) * step; l < x + 300; l += step) if (l > m[0] && l < m[1]) o.glint.push(l - x);
  }

  /* the size the sprites are made for: the closest the camera comes. One for the whole journey, so nothing is made again on the way */
  function sharp() { return Math.min(1.25, M.B() * Math.max(M.z2(), M.z3())); }
  S.trucks = function (t) {
    M.near3(t, function (c, l) {
      if (l.b < 700) return; var i, p, o, x;                                              /* the road has gone out of the picture below */
      for (i = 0; i < 4; i++) exhaust(i, t);
      for (i = 0; i < 4; i++) { x = place(i, t); if (!E.seen(x - 12, x + 290 > mouth()[0] - 330 && x < mouth()[1] + 100 ? 540 : 316)) continue;      /* near the tunnel its light lies on the road ahead of it */
        p = pose(i, t); o = { dist: p.x, speed: p.v, pitch: p.pitch, nod: p.nod, heave: p.heave, sway: p.sway, door: doorOpen(i, t), brake: braking(i, t), blink: blinking(i, t), bake: sharp() }; light(o, p.x);
        K.truck(p.x, M.LINE, 1, o); E.tag("truck" + i, x - 6, 720, 296, 140, "move", "road"); E.tag("truck" + i + "-name", x + 14, 745, 178, 82, "keep"); }
    });
  };
  /* baked before they are needed: the truck by day with every look of its wheels, and the same under the tunnel's lamps */
  var JOBS = root.F2W = root.F2W || [];
  [["s1", 0], ["s1", 200], ["s1", 300], ["s2", 0], ["s2", 200], ["s2", 300], ["s2", 540, 1], ["s3", 540], ["s3", 540, 1]].forEach(function (j) { JOBS.push({ scene: j[0], fn: function () { E.base(); K.truck(60, 700, 1, { bake: sharp(), speed: j[1], warm: j[2] || 0, pool: j[2] || 0 }); } }); });
})(window);
