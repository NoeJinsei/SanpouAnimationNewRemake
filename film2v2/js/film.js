/* The running order. Scenes register as F2S.s1 .. F2S.s5 = function (t, T) { ... } with t = seconds since the scene's start, T = film seconds.
   Hand-overs register in F2J as { from, to, draw(T) } and own the picture between those two film times: they may call the scenes themselves.
   Every picture is a pure function of T. */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, S = root.F2S = root.F2S || {}, J = root.F2J = root.F2J || []; root.F2W = root.F2W || [];
  var T = root.F2T = { s1: 0, s2: 8.2, s3: 18.3, s4: 26.6, s5: 37.2, loopAt: 39, loop: 40 }, N = ["s1", "s2", "s3", "s4", "s5"];
  var film = root.Film2 = {
    on: {},
    size: function (canvas, w, h, dpr) {
      var W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      V.k = H / 1080; V.W = 1080 * W / H; V.tall = V.W < 1500; V.px = 1 / V.k; film.canvas = canvas; film.ctx = canvas.getContext("2d", { alpha: false });
    },
    sceneAt: function (t) { var i = 4; while (i && t < T[N[i]]) i--; return i; },
    /* draw one scene for the film time t; hand-overs use this too */
    scene: function (n, t) { var keep = E.scene; E.scene = n; film.on[n] = 1; E.base(); if (S[n]) S[n](t - T[n], t); else { E.ctx.fillStyle = "#9db4cc"; E.ctx.fillRect(0, 0, V.W, 1080); } E.base(); E.scene = keep; },
    draw: function (t) {
      film.on = {};      /* the scenes this picture is made of (the player reads it: they keep their drawings) */
      var c = film.ctx; E.setCtx(c); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "medium"; E.base(); if (E.tags) E.tags = [];
      for (var i = 0; i < J.length; i++) if (t >= J[i].from && t < J[i].to) { E.scene = "j" + i; J[i].draw(t); E.base(); return; }
      film.scene(N[film.sceneAt(t)], t);
    }
  };
})(window);
