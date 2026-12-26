/* The page pictures "work": stage and loader. The film's kits (film2v3/js, never changed) are loaded as they are; for a few of their inner pieces a door is opened here, in memory only (OPEN).
   A picture = Art.pic(name, { w, h, T, draw(t) }): w x h stage units (1620 x 1080 = 3:2), T = length of its loop in seconds (left out = a still), draw must be a pure function of t with draw(T) = draw(0).
   In draw: Art.at(k, x, y, fn) = a flat layer: world point (0, 0) stands at stage place x, y, k times as large. */
(function (root) {
  "use strict";
  var KIT = "../../film2v3/js/", OPEN = {
    "kit-vehicles.js": "root.KV={TONES:TONES,wheel:wheel,tyreLight:tyreLight,flap:flap,mirror:mirror,cab:cab,CAB:CAB,box:box,chassis:chassis,doors:doors,RED:LAMP_RED,AMBER:LAMP_AMBER,band:band};",
    "kit-handling.js": "root.KH={loaded:loaded,toneOf:toneOf,toneFor:toneFor,upMark:upMark,carton:carton,reel:reel,WOOD:WOOD,WOOD_S:WOOD_S,WOOD_D:WOOD_D,F:F,G:G};",
    "kit-sanpou.js": "root.KS={T:T,H:H,I:I,roofLine:roofLine,signPanel:signPanel,plant:plant,vent:vent,band:band,pane:pane,door:door,tab:tab,rail:rail,pipe:pipe,guard:guard,vending:vending,board:board,extinguisher:extinguisher,bin:bin,canopy:canopy,entrance:entrance,hallLamp:hallLamp,planting:planting,shine:shine,leaf:leaf,bike:bike,post:post};",
    "s1.js": "root.KT={home:home,cherry:cherry,azalea:azalea,SKY:SKY,FLOWER:FLOWER,LEAF:LEAF,range:range,pole:pole};"
  };
  var LIST = ["glyphs", "stage", "kit-core", "kit-vehicles", "kit-handling", "kit-air", "kit-tower", "kit-sanpou", "kit-city", "kit-nature", "kit-port", "kit-bay", "s1"].map(function (n) { return KIT + n + ".js"; }).concat(["words.js", "vehicles.js", "indoor.js", "outdoor.js", "yard.js"]);
  var A = root.Art = { pics: {}, pic: function (n, o) { o.w = o.w || 1620; o.h = o.h || 1080; A.pics[n] = o; } };
  A.at = function (k, x, y, fn) { root.F2.place(k, x, y, fn); };
  A.draw = function (name, width, t) {
    var p = A.pics[name], E = root.F2, V = E.V, c = document.getElementById("c"), W = width, H = Math.round(width * p.h / p.w), g;
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } c.style.width = W + "px"; g = c.getContext("2d", { willReadFrequently: false });
    V.W = p.w; V.H = p.h; V.k = V.bk = W / p.w; V.tall = false; E.scene = "x"; E.setCtx(g); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H); E.base(); p.draw(t || 0); return [W, H];
  };
  A.ready = LIST.reduce(function (p, f) {
    return p.then(function () { return fetch(f); }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (s) {
      var n = f.split("/").pop(), o = OPEN[n]; if (o) { var i = s.lastIndexOf("})(window)"); s = s.slice(0, i) + o + s.slice(i); }
      var e = document.createElement("script"); e.textContent = s + "\n//# sourceURL=" + n; document.body.appendChild(e);
    });
  }, Promise.resolve()).then(function () { var q = new URLSearchParams(location.search); if (q.has("pic")) A.draw(q.get("pic"), +(q.get("w") || 1200), +(q.get("t") || 0)); return true; });
})(window);
