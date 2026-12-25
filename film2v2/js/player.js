/* Film 2, version 2, in the site's hero: one clock, the site's own markup (scene buttons, progress truck, pause, caption, copy).

   BAKING ORDER. A scene file (or seams.js) may push jobs:  F2W.push({ scene: "s2", fn: function () { ... } })
     scene = the scene that needs the drawing ("s1" .. "s5"; a drawing used in a hand-over belongs to the scene that comes in).
     to    = (optional) the film time after which the drawing is not needed any more: then the job is left out.
     fn    = makes ONE kept drawing (a few at most): call E.art(...), or simply call the kit function; what it draws goes to a scratch canvas.
             It must ask for exactly the key and scale the scene asks for later, and may run more than once (a drawing that is there costs nothing).
   The player bakes the scene on screen, then the next one, a little per idle moment, and gives back the bitmaps of every other scene (E.drop).
   A click on a scene bakes it first, with the old picture held. Scenes without jobs work too: they bake in their first frame. */
(function () {
  "use strict";
  var T = window.F2T, E = window.F2, J = window.F2J, host = document.getElementById("sanpou-journey"), fit = document.getElementById("sjxFit"); if (!host || !fit || !window.Film2) return;
  var N = ["s1", "s2", "s3", "s4", "s5"], START = N.map(function (n) { return T[n]; });
  /* how long each scene's stretch of the progress bar takes; the finale runs on for ever, its bar is full after the site's own 18 s */
  var LEN = [T.s2 - T.s1, T.s3 - T.s2, T.s4 - T.s3, T.s5 - T.s4, 18];
  /* film seconds: when the words leave; where a click lands while the film runs; the picture shown when it does not (paused, reduced motion) */
  var COPY = 5, LAND = [0, 11.6, 21.7, 27.9, T.loopAt], STILL = [4.9, 14.6, 23, 34.9, 48];
  /* while the film runs, the drawings of the next scene are made from here on: after the picture has settled, well before they are first seen */
  var AHEAD = [0, 11.6, 22.1, 28.4, T.loopAt];
  var META = [["01", "入荷", "お預かりした荷物を、丁寧に検品します。"], ["02", "積込", "行き先ごとに仕分けて、車両に積み込みます。"], ["03", "輸送", "各拠点を出発し、それぞれの納品先へ向かいます。"], ["04", "配送ネットワーク", "配送エリアは、関東1都6県と新潟市方面です。"], ["05", "地域とともに", "創業以来、地域の物流を支えてきました。"]];
  var $ = function (i) { return document.getElementById(i); }, cv = document.createElement("canvas"), ghost = document.createElement("canvas");
  cv.className = "f2-canvas"; ghost.className = "f2-canvas f2-ghost"; cv.setAttribute("aria-hidden", "true"); ghost.setAttribute("aria-hidden", "true"); var st = $("sjxStage"); if (st) st.remove(); fit.appendChild(cv); fit.appendChild(ghost);
  var idxEl = $("sjxIndex"), btn = [].slice.call(idxEl.querySelectorAll("button")), fill = btn.map(function (b) { return b.querySelector(".hc-fill"); }), pause = $("sjxPause"), meta = $("hcMeta");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, t = 0, playing = !still, inView = true, raf = 0, last = 0, cur = -1, W = 0, H = 0, barW = 0, mt = 0;
  var top = Math.min(2, window.devicePixelRatio || 1), Q = top, slow = 0, cost = 0;
  var truck = document.createElement("span"); truck.className = "sjx-truck"; truck.setAttribute("aria-hidden", "true");
  truck.innerHTML = '<svg width="30" height="16" viewBox="0 0 30 16"><path d="M2 11h27v2H2z" fill="#1a3480"/><rect x=".5" y=".5" width="19.5" height="11" rx="1.2" fill="#fff" stroke="#1a3480"/><path d="M1 7.6h18.5v2.2H1z" fill="#ea4f39"/><path d="M21 3h5.4l3 3.8V12H21z" fill="#3f74d8"/><path d="M22.3 4.3h3.5l2.1 2.8h-5.6z" fill="#c9f3ff"/><circle cx="7" cy="13" r="2.7" fill="#17173b"/><circle cx="24.5" cy="13" r="2.7" fill="#17173b"/><circle cx="7" cy="13" r="1.1" fill="#dfe8f7"/><circle cx="24.5" cy="13" r="1.1" fill="#dfe8f7"/></svg>';
  idxEl.appendChild(truck);
  /* V.bk = the size drawings are baked for. It stays at full sharpness when only the canvas gets fewer pixels (Q), so that nothing has to be baked again */
  function size() { var r = fit.getBoundingClientRect(); W = r.width; H = r.height; barW = idxEl.clientWidth; if (W && H) { Film2.size(cv, W, H, Q); E.V.bk = E.V.k * top / Q; stage = ""; } }
  function sceneAt(x) { return Film2.sceneAt(x); }
  function draw() { if (W && H) { Film2.draw(t); tidy(); } bar(); }

  /* ---------- the kept drawings ---------- */
  var queue = [], stage = "", hold = 0, asked = false, idle = window.requestIdleCallback || function (f) { return setTimeout(f, 50); };
  var bench = document.createElement("canvas"); bench.width = bench.height = 1; bench = bench.getContext("2d");
  function jobs(names) { return (window.F2W || []).filter(function (e) { return names.indexOf(e.scene) >= 0 && !(e.to <= t); }); }
  /* the scenes that keep their drawings at film time x: the present one, the next one, and the hand-overs still to come between them */
  function wanted(x) {
    var i = sceneAt(x), end = i < 3 ? START[i + 2] : Infinity, keep = N.slice(i, i + 2);
    J.forEach(function (j, k) { if (j.to > x && j.from < end) keep.push("j" + k); });
    return keep;
  }
  /* after each picture: has a scene come or gone? A scene that is still leaving the picture keeps its drawings, and the next one waits until it is out */
  function tidy() {
    var keep = wanted(t), old = Object.keys(Film2.on).filter(function (n) { return keep.indexOf(n) < 0; }), key = keep + "|" + old; if (key === stage) { ask(); return; } stage = key;
    E.drop(keep.concat(old)); queue = jobs(old.length ? [keep[0]] : keep.slice(0, 2)); queue.sort(function (a, b) { return a.scene < b.scene ? -1 : a.scene > b.scene ? 1 : 0; }); ask();
  }
  function bake(e) { var s = E.scene; E.setCtx(bench); E.base(); E.scene = e.scene; try { e.fn(); } catch (x) { console.error("bake " + e.scene, x); } E.scene = s; }
  /* never while the camera crosses into a scene: the drawings of the scene after it wait until it has landed (AHEAD), and there are seconds to spare there */
  function early() { var i = sceneAt(t); return running() && queue[0].scene !== N[i] && t < AHEAD[i]; }
  /* up to 4 ms of jobs per idle moment (most cost nothing, a large one has the moment to itself); on a machine that is never idle at least every .2 s. The graphics card has its own share
     of a drawing to do after the script is through: so while the film runs a job that took time is followed by a pause for a few pictures. Without it the map's pieces, all made
     in one tenth of a second, held a phone twice for 40 to 50 ms */
  function ask() {
    if (asked || hold || !queue.length || early()) return; asked = true;
    idle(function () {
      asked = false; var a = performance.now(), n = 0, c = a; while (!hold && queue.length && !early() && c - a < 4) { bake(queue.shift()); n = performance.now() - c; c += n; if (n > 1.2 && running()) break; }
      if (c - a > 1.2 && running()) { asked = true; setTimeout(function () { asked = false; ask(); }, Math.min(70, 34 + 3 * (c - a))); } else ask();
    }, { timeout: 200 });
  }

  function bar() {
    var i = sceneAt(t), f = playing ? Math.min(1, (t - START[i]) / LEN[i]) : 1; fill.forEach(function (e, k) { var w = k < i ? 100 : k === i ? f * 100 : 0; w = w.toFixed(2) + "%"; if (e.style.width !== w) e.style.width = w; });
    var li = (barW - 32) / 5, x = Math.max(0, Math.min(barW - 30, i * (li + 8) + li * f)); truck.style.transform = "translateX(" + x.toFixed(1) + "px)"; host.classList.toggle("copy-out", t > COPY); if (i !== cur) mark(i);
  }
  function mark(i) {
    var first = cur < 0; cur = i; btn.forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); }); host.classList.toggle("on-map", i === 3); host.classList.toggle("on-sign", i === 1 || i === 2);
    var put = function () { $("hcNo").textContent = META[cur][0]; $("hcScene").textContent = META[cur][1]; $("hcLead").textContent = META[cur][2]; meta.classList.remove("is-swapping"); }; clearTimeout(mt); if (first || still) put(); else { meta.classList.add("is-swapping"); mt = setTimeout(put, 300); }
  }
  function running() { return playing && inView && !document.hidden && !hold; }
  function loop(n) {
    raf = 0; if (!running()) return; var d = last ? n - last : 16.7;
    if (last && d < 6.2) { raf = requestAnimationFrame(loop); return; }        /* 165 Hz and more: every other frame */
    last = n; t += Math.min(d, 100) / 1000; var c0 = performance.now(); draw(); cost = cost * .9 + (performance.now() - c0) * .1;
    /* a screen that cannot fill this many pixels in time gets fewer pixels, not fewer frames (only when it is the pixels that are slow) */
    if (d < 200 && cost < 9 && !queue.length) { slow = slow * .95 + (d > 21 ? .05 : 0); if (slow > .4 && Q > 1) { Q = Math.max(1, Q - .25); slow = 0; size(); draw(); } }
    raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && running()) { last = 0; raf = requestAnimationFrame(loop); } }
  var ICON = { pause: "M9 6v12M15 6v12", play: "M9 6l9 6-9 6z" };
  function setPlay(on) { playing = on; host.classList.toggle("is-static", !on); pause.setAttribute("aria-label", on ? "一時停止" : "再生"); pause.querySelector("path").setAttribute("d", on ? ICON.pause : ICON.play); if (on) kick(); else bar(); }

  /* a click: the buttons, the bar and the caption answer at once; the old picture stands until the new scene's drawings are made, then fades off the new one */
  function go(i) {
    t = playing ? LAND[i] : STILL[i]; bar(); E.drop(wanted(t)); queue = jobs([N[i]]);
    if (!queue.length) { show(); return; }
    var me = hold = Math.random();
    setTimeout(function work() { if (hold !== me) return; var a = performance.now(); while (queue.length && performance.now() - a < 12) bake(queue.shift()); if (queue.length) setTimeout(work, 0); else show(); }, 0);
  }
  function show() {
    hold = 0; ghost.width = cv.width; ghost.height = cv.height; ghost.getContext("2d").drawImage(cv, 0, 0); ghost.style.transition = "none"; ghost.style.opacity = 1; void ghost.offsetWidth; ghost.style.transition = still ? "none" : "opacity .5s ease"; ghost.style.opacity = 0;
    stage = ""; draw(); kick();
  }
  btn.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
  pause.addEventListener("click", function () { setPlay(!playing); });
  new ResizeObserver(function () { size(); hold = 0; draw(); kick(); }).observe(fit);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { inView = e[e.length - 1].isIntersecting; kick(); }, { threshold: .05 }).observe(host);
  document.addEventListener("visibilitychange", kick);
  /* the graphics card prepares each kind of fill the first time it meets it, which holds the picture for a moment: let it meet them all now, under the first picture */
  function prime() {
    var c = cv.getContext("2d", { alpha: false }), a = ["#4f9be6", "#8fbcec", "#ffc9b0", "#ffd98f", "#fff0b4"], pt = [[40, 30], [300, 60], [260, 300], [60, 280]];
    function fills(n, clear) { var g = c.createLinearGradient(0, 0, 0, 300); for (var i = 0; i < n; i++) g.addColorStop(i / (n - 1), clear && !i ? "rgba(255,255,255,0)" : a[i]); return g; }
    c.setTransform(cv.height / 1080, 0, 0, cv.height / 1080, 0, 0);
    [2, 3, 4, 5].forEach(function (n) { [false, true].forEach(function (k) { [1, .5].forEach(function (o) { c.globalAlpha = o; c.fillStyle = fills(n, k); c.fillRect(0, 0, 500, 500); c.beginPath(); pt.forEach(function (p, i) { c[i ? "lineTo" : "moveTo"](p[0], p[1]); }); c.closePath(); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.lineJoin = "round"; c.stroke(); c.save(); c.clip(); c.fillRect(0, 0, 500, 500); c.restore(); }); }); }); c.globalAlpha = 1;
    /* a plain shape inside a clip that does not lie on whole pixels: the feet of the piers, first seen at 36.6 */
    c.globalAlpha = 1; c.save(); c.beginPath(); c.rect(20.3, 20.3, 400.4, 300.4); c.clip(); a.forEach(function (o, i) { c.fillStyle = o; c.beginPath(); c.ellipse(80 + i * 60, 120, 40, 9, 0, 0, 6.2832); c.fill(); c.beginPath(); c.moveTo(40 + i * 60, 200); c.lineTo(90 + i * 60, 190); c.lineTo(70 + i * 60, 240); c.closePath(); c.fill(); }); c.restore();
  }
  /* the outlines of the map are worked out once and kept: 20 ms on a desktop, 70 on a slow phone. Here nothing moves yet; the first map drawing would otherwise do it in the middle of scene 03 */
  function outlines() { var m = window.F2S.s4 && window.F2S.s4.map; if (m) { E.setCtx(bench); E.base(); m.land(); m.runs(); m.tiles(); } }
  size(); if (W && H) { prime(); outlines(); } if (still) { pause.style.display = "none"; t = STILL[4]; host.classList.add("is-static"); } draw(); kick();
  /* for the tools. seek = the picture at v as it looks while the film plays; baking = jobs left, scenes kept, bitmaps */
  window.F2Player = {
    go: go, play: setPlay, get t() { return t; }, set t(v) { hold = 0; t = v; draw(); kick(); }, get q() { return Q; }, get baking() { return { left: queue.length, hold: !!hold, stage: stage, mem: E.mem() }; },
    seek: function (v) { hold = 0; host.classList.remove("is-static"); pause.querySelector("path").setAttribute("d", ICON.pause); t = v; if (W && H) Film2.draw(t); playing = true; bar(); playing = false; }
  };
})();
