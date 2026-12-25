/* Film 2 in the site's hero: one clock, the site's own markup (scene buttons, progress truck, pause, caption, copy). */
(function () {
  "use strict";
  var T = window.F2T, host = document.getElementById("sanpou-journey"), fit = document.getElementById("sjxFit"); if (!host || !fit || !window.Film2) return;
  var START = [T.s1, T.s2, T.s3, T.s4, T.s5], LEN = [T.s2 - T.s1, T.s3 - T.s2, T.s4 - T.s3, T.s5 - T.s4, 18];
  /* the words clear as the camera sets off for the door */
  var COPY = 6;
  /* where a click lands (past the move that leads in), and the moment shown when nothing moves */
  var LAND = [.0, 1.0, 1.5, 1.5, 3.2], STILL = [2, 4.4, 3.6, 6.4, 9];
  var META = [["01", "入荷", "お預かりした荷物を、丁寧に検品します。"], ["02", "積込", "行き先ごとに仕分けて、車両に積み込みます。"], ["03", "輸送", "各拠点を出発し、それぞれの納品先へ向かいます。"], ["04", "配送ネットワーク", "配送エリアは、関東1都6県と新潟市方面です。"], ["05", "地域とともに", "創業以来、地域の物流を支えてきました。"]];
  var $ = function (i) { return document.getElementById(i); }, cv = document.createElement("canvas"), ghost = document.createElement("canvas");
  cv.className = "f2-canvas"; ghost.className = "f2-canvas f2-ghost"; cv.setAttribute("aria-hidden", "true"); ghost.setAttribute("aria-hidden", "true"); var st = $("sjxStage"); if (st) st.remove(); fit.appendChild(cv); fit.appendChild(ghost);
  var idxEl = $("sjxIndex"), btn = [].slice.call(idxEl.querySelectorAll("button")), fill = btn.map(function (b) { return b.querySelector(".hc-fill"); }), pause = $("sjxPause"), meta = $("hcMeta");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, t = 0, playing = !still, visible = true, raf = 0, last = 0, cur = -1, W = 0, H = 0, barW = 0, mt = 0;
  var top = Math.min(2, window.devicePixelRatio || 1), Q = top, slow = 0, cost = 0;
  var truck = document.createElement("span"); truck.className = "sjx-truck"; truck.setAttribute("aria-hidden", "true");
  truck.innerHTML = '<svg width="30" height="16" viewBox="0 0 30 16"><path d="M2 11h27v2H2z" fill="#1a3480"/><rect x=".5" y=".5" width="19.5" height="11" rx="1.2" fill="#fff" stroke="#1a3480"/><path d="M1 7.6h18.5v2.2H1z" fill="#ea4f39"/><path d="M21 3h5.4l3 3.8V12H21z" fill="#3f74d8"/><path d="M22.3 4.3h3.5l2.1 2.8h-5.6z" fill="#c9f3ff"/><circle cx="7" cy="13" r="2.7" fill="#17173b"/><circle cx="24.5" cy="13" r="2.7" fill="#17173b"/><circle cx="7" cy="13" r="1.1" fill="#dfe8f7"/><circle cx="24.5" cy="13" r="1.1" fill="#dfe8f7"/></svg>';
  idxEl.appendChild(truck);
  function size() { var r = fit.getBoundingClientRect(); W = r.width; H = r.height; barW = idxEl.clientWidth; if (W && H) Film2.size(cv, W, H, Q); }
  function sceneAt(x) { var i = 4; while (i && x < START[i]) i--; return i; }
  function draw() { if (W && H) Film2.draw(t); bar(); }
  function bar() {
    var i = sceneAt(t), f = playing ? Math.min(1, (t - START[i]) / LEN[i]) : 1; fill.forEach(function (e, k) { var w = k < i ? 100 : k === i ? f * 100 : 0; w = w.toFixed(2) + "%"; if (e.style.width !== w) e.style.width = w; });
    var li = (barW - 32) / 5, x = Math.max(0, Math.min(barW - 30, i * (li + 8) + li * f)); truck.style.transform = "translateX(" + x.toFixed(1) + "px)"; host.classList.toggle("copy-out", t > COPY); if (i !== cur) mark(i);
  }
  function mark(i) {
    var first = cur < 0; cur = i; btn.forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); }); host.classList.toggle("on-map", i === 3); host.classList.toggle("on-sign", i === 1 || i === 2);
    var put = function () { $("hcNo").textContent = META[cur][0]; $("hcScene").textContent = META[cur][1]; $("hcLead").textContent = META[cur][2]; meta.classList.remove("is-swapping"); }; clearTimeout(mt); if (first || still) put(); else { meta.classList.add("is-swapping"); mt = setTimeout(put, 300); }
  }
  function loop(n) {
    raf = 0; if (!playing || !visible) return; var d = last ? n - last : 16.7;
    if (last && d < 6.2) { raf = requestAnimationFrame(loop); return; }        /* 165 Hz and more: every other frame */
    last = n; t += Math.min(d, 100) / 1000; var c0 = performance.now(); draw(); cost = cost * .9 + (performance.now() - c0) * .1;
    /* a screen that cannot fill this many pixels in time gets fewer pixels, not fewer frames (only when it is the pixels that are slow) */
    if (d < 200 && cost < 9 && !ahead.length) { slow = slow * .95 + (d > 21 ? .05 : 0); if (slow > .4 && Q > 1) { Q = Math.max(1, Q - .25); slow = 0; size(); } }
    raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && playing && visible) { last = 0; raf = requestAnimationFrame(loop); } }
  var ICON = { pause: "M9 6v12M15 6v12", play: "M9 6l9 6-9 6z" };
  function setPlay(on) { playing = on; host.classList.toggle("is-static", !on); pause.setAttribute("aria-label", on ? "一時停止" : "再生"); pause.querySelector("path").setAttribute("d", on ? ICON.pause : ICON.play); if (on) kick(); else bar(); }
  function go(i) {
    /* the picture that was there fades off the new one */
    ghost.width = cv.width; ghost.height = cv.height; ghost.getContext("2d").drawImage(cv, 0, 0); ghost.style.transition = "none"; ghost.style.opacity = 1; void ghost.offsetWidth; ghost.style.transition = still ? "none" : "opacity .5s ease"; ghost.style.opacity = 0;
    t = START[i] + (playing ? LAND[i] : STILL[i]); draw(); kick();
  }
  btn.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
  pause.addEventListener("click", function () { setPlay(!playing); });
  new ResizeObserver(function () { size(); draw(); }).observe(fit);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting && !document.hidden; kick(); }, { threshold: .05 }).observe(host);
  document.addEventListener("visibilitychange", function () { visible = !document.hidden; kick(); });
  /* the graphics card prepares each kind of fill the first time it meets it, which holds the picture for a moment: let it meet them all now, under the first picture */
  function prime() {
    var c = cv.getContext("2d", { alpha: false }), a = ["#4f9be6", "#8fbcec", "#ffc9b0", "#ffd98f", "#fff0b4"], pt = [[40, 30], [300, 60], [260, 300], [60, 280]];
    function fills(n, clear) { var g = c.createLinearGradient(0, 0, 0, 300); for (var i = 0; i < n; i++) g.addColorStop(i / (n - 1), clear && !i ? "rgba(255,255,255,0)" : a[i]); return g; }
    c.setTransform(cv.height / 1080, 0, 0, cv.height / 1080, 0, 0);
    [2, 3, 4, 5].forEach(function (n) { [false, true].forEach(function (k) { [1, .5].forEach(function (o) { c.globalAlpha = o; c.fillStyle = fills(n, k); c.fillRect(0, 0, 500, 500); c.beginPath(); pt.forEach(function (p, i) { c[i ? "lineTo" : "moveTo"](p[0], p[1]); }); c.closePath(); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.lineJoin = "round"; c.stroke(); c.save(); c.clip(); c.fillRect(0, 0, 500, 500); c.restore(); }); }); }); c.globalAlpha = 1;
  }
  size(); prime(); if (still) { pause.style.display = "none"; t = START[4] + STILL[4]; host.classList.add("is-static"); } draw(); kick();
  /* every drawing that is kept as a bitmap is made ahead of time, one at a time in idle moments, so no scene starts with a hitch */
  var ahead = window.F2W, idle = window.requestIdleCallback || function (f) { return setTimeout(f, 50); };
  function warm(d) { do { if (!ahead.length) return; ahead.shift()(); } while (d && d.timeRemaining && d.timeRemaining() > 8); idle(warm); }
  idle(warm);
  window.F2Player = { go: go, play: setPlay, get t() { return t; }, set t(v) { t = v; draw(); }, get q() { return Q; }, seek: function (v) { if (playing) setPlay(false); host.classList.remove("is-static"); playing = false; pause.querySelector("path").setAttribute("d", ICON.pause); t = v; if (W && H) Film2.draw(t); var i = sceneAt(t), p = playing; playing = true; bar(); playing = p; } };
})();
