/* Film 2: the running order. Scenes register themselves in F2S; draw(t) paints the picture for the moment t (seconds). */
(function (root) {
  "use strict";
  var E = root.F2, V = E.V, S = root.F2S = root.F2S || {}; root.F2W = [];
  /* where each scene starts; the last one runs on for ever */
  var T = root.F2T = { s1: 0, s2: 8.4, s3: 17, s4: 26.6, s5: 35.8, loop: 40 };
  var film = root.Film2 = {
    size: function (canvas, w, h, dpr) {
      var W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      V.k = H / 1080; V.W = 1080 * W / H; V.tall = V.W < 1080; V.px = 1 / V.k; film.canvas = canvas; film.ctx = canvas.getContext("2d", { alpha: false });
    },
    draw: function (t) {
      var c = film.ctx; E.setCtx(c); c.setTransform(V.k, 0, 0, V.k, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.imageSmoothingEnabled = true;
      var n = t < T.s2 ? "s1" : t < T.s3 ? "s2" : t < T.s4 ? "s3" : t < T.s5 ? "s4" : "s5"; film.scene = n;
      if (S[n]) S[n](t - T[n], t); else { c.fillStyle = "#89a"; c.fillRect(0, 0, V.W, 1080); }
    }
  };
})(window);
