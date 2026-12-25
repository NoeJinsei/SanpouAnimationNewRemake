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
  var T = window.F2T, E = window.F2, J = window.F2J, host = document.getElementById("sanpou-journey"), fit = document.getElementById("sjxFit"); if (!host || !fit) return;
  var N = ["s1", "s2", "s3", "s4", "s5"], START;
  /* THE FILM IS WHOLE OR IT IS NOT SHOWN. One file that did not arrive (a dropped connection) used to leave ten seconds of an empty slab in the middle of the film. One name out of every file, each defined in that file alone;
     if one is missing, the pale sky stands with the words and the two links from the first moment (.no-film in hero.css) */
  function whole() { var K = window.K, S = window.F2S; return E && window.Film2 && T && S && J && J.length && window.F2GLYPHS && window.JRMAP && K && K.C && K.truck && K.forklift && K.plane && K.tower && K.sanpou && K.house && K.fuji && N.every(function (n) { return S[n]; }); }
  if (!whole()) { host.classList.add("no-film"); return; }
  START = N.map(function (n) { return T[n]; });
  /* how long each scene's stretch of the progress bar takes; the finale runs on for ever, its bar is full after the site's own 18 s */
  var LEN = [T.s2 - T.s1, T.s3 - T.s2, T.s4 - T.s3, T.s5 - T.s4, 18];
  /* film seconds: when the words leave; the stretches in which they stay away even when the film is stopped, because they would lie on a name (AWAY, wide pictures):
     0 the office's sign and then the first truck, whose name slides under the two buttons until 9.7: this stretch takes the buttons along, see hero.css
     1 the road sign (it comes to the headline at 23.8 on a very wide picture, at 23.6 at 1024 x 768) and the map with 新潟市方面 and 群馬
     2 truck 3 in the hall (its name reaches the small copy at 12.5 on a very wide picture), then truck 2 and the hall's end wall with its signal
     The stills of 02 and 03 lie outside. Where a click lands while the film runs (land); the picture shown when it does not (rest: paused, reduced motion) */
  var COPY = 5, AWAY = [[COPY, 9.75], [23.6, 36.3], [12.4, 19.4]], LAND = [0, 12, 22.4, 27.9, T.loopAt], STILL = [4.9, 14.87, 0, 34.9, 48];
  /* under 1860 wide the block reaches further into the picture: its small copy comes to the office's wall at 4.6 and to the sign at 4.8 (from 1860 on at 5.2 and 5.35 at the earliest), so words and buttons leave at 4.6 there */
  function soon() { return !E.V.tall && E.V.W < 1860 ? .4 : 0; }
  /* on upright tablets and low upright phones (.rise) the map's 新潟市方面 lies between the words and the buttons, half washed out by the patch, so there too the words stay away on the map and the buttons keep to the top */
  function away(k) { return (!E.V.tall || k === 1 && E.V.W > 850) && t > AWAY[k][0] - (k ? 0 : soon()) && t < AWAY[k][1]; }
  /* while the film runs, the drawings of the next scene are made from here on: after the picture has settled, well before they are first seen. Scene 03 is first seen past the end wall
     (what lies in dock door 9 is the hall's own country, drawn by s2.js): at 16.4 or later on an upright picture, but at 13.05 at 2160 wide and at 11.25 at 3372, so a wide picture begins as soon as the camera is in (10.5) */
  var AHEAD = [0, 11.6, 22.6, 28.4, T.loopAt];
  /* a frame is judged by its width in units: a phone is about 620 (a very low one up to 930), an upright tablet 1010 to 1420, wide pictures 1800 to 3370, an ultra-wide screen 4530 (its window made low: 5060).
     button 02 opens where the box, the forklift, truck 3 and truck 2 all stand whole and free of the page's buttons: 12 on a wide picture (12.2 on a narrower one, which would cut the name on truck 2),
     11.1 on an upright tablet (the first moment truck 3 is whole), 10.4 on a phone, and on an ultra-wide picture: over 4000 it still has truck 1 outside with its whole name then, and cut in two at 12.
     button 03 never opens on a road sign cut by the frame, nor on the end of the hall. A wide picture opens at 22.4: the whole sign is in, its post free between the two trucks, the hall out;
     a narrower one a little later, when the sign is in there too, an ultra-wide one .11 later, when the end wall's canopy is out. An upright one opens on the open road before the sign comes (it enters at 21.3 at the earliest, the hall is gone at 19.5) */
  function land(i) { var W = E.V.W, tall = E.V.tall; return i === 1 ? (tall ? (W > 800 ? 11.1 : 10.4) : W > 4000 ? 10.4 : W < 2000 ? 12.2 : LAND[1]) : i === 2 ? (tall ? 20.6 : LAND[2] + (W > 4400 ? .11 : Math.max(0, (2160 - W) / 544))) : LAND[i]; }
  /* the still pictures. 03: the same moment as land(), for the same reasons (at 23 the sign's post grew out of the cab; on an upright picture the sign would stand among the words that are back). 02: on a
     wide picture the same moment too, from 2500 to 3700 11.3, clear of the words (at 11.5 a splinter of the expressway stood behind the end wall); upright 14.87: the box is aboard, the rear door shut, the truck about to set off.
     01 on a wide picture 4: the first truck stands whole at the docks (at 4.9 a narrow one cut its name at the edge). 05 on a wide picture 57: the plane whole in the sky between the words and the Tower (at 48 it lay behind the headline);
     over 4000 57.7, when all three trucks stand whole with their names (at 57 one was cut at the left edge; at 3440 x 1440 there are 28 px to spare at either side). Upright and wider than 800 45: nothing on the bridge and
     no boat is cut by the edge there (at 48 the boat was) */
  function rest(i) { return !E.V.tall && i === 0 ? 4 : !E.V.tall && i === 4 ? (E.V.W > 4000 ? 57.7 : 57) : i === 4 && E.V.W > 800 ? 45 : i === 1 && !E.V.tall ? (E.V.W > 2500 && E.V.W < 3700 ? 11.3 : land(1)) : i === 2 ? land(2) : STILL[i]; }
  var META = [["01", "入荷", "お預かりした荷物を、丁寧に検品します。"], ["02", "積込", "行き先ごとに仕分けて、車両に積み込みます。"], ["03", "輸送", "各拠点を出発し、それぞれの納品先へ向かいます。"], ["04", "配送ネットワーク", "配送エリアは、関東1都6県と新潟市方面です。"], ["05", "地域とともに", "創業以来、地域の物流を支えてきました。"]];
  var $ = function (i) { return document.getElementById(i); }, cv = document.createElement("canvas"), ghost = document.createElement("canvas");
  cv.className = "f2-canvas"; ghost.className = "f2-canvas f2-ghost"; cv.setAttribute("aria-hidden", "true"); ghost.setAttribute("aria-hidden", "true"); var st = $("sjxStage"); if (st) st.remove(); fit.appendChild(cv); fit.appendChild(ghost);
  var idxEl = $("sjxIndex"), btn = [].slice.call(idxEl.querySelectorAll("button")), fill = btn.map(function (b) { return b.querySelector(".hc-fill"); }), pause = $("sjxPause"), meta = $("hcMeta"), copy = host.querySelector(".hc-content"), cta = copy && copy.querySelector(".hc-cta");
  var calmly = matchMedia("(prefers-reduced-motion: reduce)"), still = calmly.matches, t = 0, playing = !still, full = still, ran = true, inView = true, raf = 0, last = 0, cur = -1, W = 0, H = 0, barW = 0, mt = 0, dead = false;
  var dpr = sharp(), top = dpr, Q = top, slow = 0, trial = null, fixed = false, cost = 0, calm = still ? 9 : 0, held = 0, warm = [];
  var truck = document.createElement("span"); truck.className = "sjx-truck"; truck.setAttribute("aria-hidden", "true");
  /* the film's own truck, small: its cab, white, stripe and tyres (K.C); the cab one step lighter, because it drives on the dark band */
  truck.innerHTML = '<svg width="30" height="16" viewBox="0 0 30 16"><path d="M2 11h27v2H2z" fill="#23407a"/><rect x=".5" y=".5" width="19.5" height="11" rx="1" fill="#fffdf6" stroke="#23407a"/><path d="M1 7.4h18.5v2.4H1z" fill="#e8502f"/><path d="M21 1.9h5.2q.9 0 1.4.8l1.6 3.1q.3.6.3 1.3V12H21z" fill="#4468b4"/><path d="M23.6 3.3h2.5q.5 0 .8.5l1.5 3.2h-4.8z" fill="#d3e6f7"/><circle cx="6.5" cy="13" r="2.7" fill="#17233f"/><circle cx="24.6" cy="13" r="2.7" fill="#17233f"/><circle cx="6.5" cy="13" r="1.15" fill="#dfe5f2"/><circle cx="24.6" cy="13" r="1.15" fill="#dfe5f2"/></svg>';
  idxEl.appendChild(truck);
  /* V.bk = the size drawings are baked for. It stays at full sharpness when only the canvas gets fewer pixels (Q), so that nothing has to be baked again */
  /* top = pixels per point at full sharpness: 2 at the most, and never more than 6 million pixels in the picture (a 5K screen has 8.3: it ran at 7 to 15 frames a second until it had stepped down) */
  function sharp() { return Math.min(2, window.devicePixelRatio || 1); }
  function size() { var r = fit.getBoundingClientRect(); W = r.width; H = r.height; barW = idxEl.clientWidth; dpr = sharp(); if (W && H) { var was = top; top = Math.min(dpr, Math.max(1, Math.sqrt(6e6 / (W * H)))); if (Q === was || Q > top) Q = top; Film2.size(cv, W, H, Q); E.V.bk = E.V.k * top / Q; stage = ""; lift(); } }
  /* the buttons may rise to where the headline stands (hero.css): --lift is how far that is. .rise = they do so whenever the words are gone: upright tablets, and upright phones so low that their picture is wider than 850 units.
     There the buttons lay on Mt Fuji's snow, on the top of the Tower and, for the whole of the map, on 新潟市方面. And phones turned sideways: there they lay on 三豊運輸 on truck 3 for the whole hold of 02. On these they go
     to 6 px from the top: at the headline's own height (20 to 68 px) they hid the summit of Mt Fuji in scene 03 */
  var sideways = matchMedia("(max-width: 1099.98px) and (max-height: 500px) and (orientation: landscape)");
  function lift() { if (!cta) return; var side = !E.V.tall && sideways.matches; host.classList.toggle("rise", side || E.V.tall && E.V.W > 850); host.style.setProperty("--lift", cta.offsetTop + (side ? copy.offsetTop - 6 : 0) + "px"); }
  function sceneAt(x) { return Film2.sceneAt(x); }
  function draw() { if (dead) return; if (W && H && paint(t)) tidy(); bar(); }
  /* a browser that cannot draw the film shows the site's own pale sky with the words and the two links, never a black or half drawn picture (.no-film in hero.css): the canvases go, and the caption and the scene buttons, which would do nothing */
  function paint(x) {
    if (dead) return false; try { Film2.draw(x); return true; } catch (e) { console.error("the film cannot be drawn", e); }
    dead = true; queue = []; warm = []; clearTimeout(mt); cv.remove(); ghost.remove(); host.classList.remove("copy-out", "no-copy", "at-office", "on-map", "on-sign", "on-bay", "is-static"); host.classList.add("no-film"); return false;
  }

  /* ---------- the kept drawings ---------- */
  var queue = [], stage = "", old = [], loose = false, hold = 0, asked = false, idle = window.requestIdleCallback || function (f) { return setTimeout(f, 50); };
  var bench = document.createElement("canvas"); bench.width = bench.height = 1; bench = bench.getContext("2d");
  function jobs(names) { return (window.F2W || []).filter(function (e) { return names.indexOf(e.scene) >= 0 && !(e.to <= t); }); }
  /* the scenes that keep their drawings at film time x: the present one, the next one, and the hand-overs still to come between them */
  function wanted(x) {
    var i = sceneAt(x), end = i < 3 ? START[i + 2] : Infinity, keep = N.slice(i, i + 2);
    J.forEach(function (j, k) { if (j.to > x && j.from < end) keep.push("j" + k); });
    return keep;
  }
  /* after each picture: has a scene come or gone? A scene that is still leaving the picture keeps its drawings, and on a phone the next one waits until it is out (a desktop has the
     memory for three, and its wide picture sees the next scene sooner). Bitmaps that are not needed any more go two a picture: all at once they held a phone for 50 ms */
  function tidy() {
    var keep = wanted(t); old = Object.keys(Film2.on).filter(function (n) { return keep.indexOf(n) < 0; }); var key = keep + "|" + old; if (key === stage) { if (loose) loose = E.drop(keep.concat(old), 2); ask(); return; } stage = key;
    loose = E.drop(keep.concat(old), 2); queue = jobs(old.length && E.V.tall ? [keep[0]] : keep.slice(0, 2)); queue.sort(function (a, b) { return a.scene < b.scene ? -1 : a.scene > b.scene ? 1 : 0; }); ask();
  }
  function bake(e) { var s = E.scene; E.setCtx(bench); E.base(); E.scene = e.scene; try { e.fn(); } catch (x) { console.error("bake " + e.scene, x); } E.scene = s; }
  /* never while the camera crosses into a scene: the drawings of the scene after it wait until it has landed (AHEAD), and there are seconds to spare there */
  function early() { var i = sceneAt(t); return running() && queue[0].scene !== N[i] && t < (i === 1 && !E.V.tall ? 10.5 : AHEAD[i]); }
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

  /* full = a chosen still is shown (a button while the film is stopped, reduced motion): its stretch of the bar is filled. The pause button leaves the bar and its truck where they are */
  function bar() {
    if (dead) return; var i = sceneAt(t), f = full ? 1 : Math.min(1, (t - START[i]) / LEN[i]); fill.forEach(function (e, k) { var w = k < i ? 100 : k === i ? f * 100 : 0; w = w.toFixed(2) + "%"; if (e.style.width !== w) e.style.width = w; });
    var li = (barW - 32) / 5, x = Math.max(0, Math.min(barW - 30, i * (li + 8) + li * f)); truck.style.transform = "translateX(" + x.toFixed(1) + "px)"; host.classList.toggle("copy-out", t > COPY - soon()); host.classList.toggle("no-copy", away(0) || away(1) || away(2)); host.classList.toggle("at-office", away(0)); if (i !== cur) mark(i);
  }
  function mark(i) {
    var first = cur < 0; cur = i; btn.forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); }); host.classList.toggle("on-map", i === 3); host.classList.toggle("on-sign", i === 1 || i === 2); host.classList.toggle("on-bay", i === 4);
    var put = function () { $("hcNo").textContent = META[cur][0]; $("hcScene").textContent = META[cur][1]; $("hcLead").textContent = META[cur][2]; meta.classList.remove("is-swapping"); }; clearTimeout(mt); if (first || still) put(); else { meta.classList.add("is-swapping"); mt = setTimeout(put, 300); }
  }
  function running() { return playing && inView && !document.hidden && !hold && !dead; }
  function loop(n) {
    raf = 0; if (!running()) return; var d = last ? n - last : 16.7;
    if (last && d < 6.2) { raf = requestAnimationFrame(loop); return; }        /* 165 Hz and more: every other frame */
    last = n;
    /* the first picture is held until its drawings, and those of the way into the hall, have reached the graphics card and the page has come to rest (seven frames in time after the last of them, 1.2 s at the most).
       Without this the first truck jumped: one frame of 75 to 150 ms in the first half second */
    if (calm < 7) {
      held = held || n; calm = d < 25 ? calm + 1 : 0; if (warm.length && (calm > 1 || n - held > 150)) { warm.shift()(); held = n; calm = 0; } else if (n - held > 1200) calm = 9; if (paint(t)) tidy(); raf = requestAnimationFrame(loop); return;
    }
    t += Math.min(d, 50) / 1000; if (t > 1) while (film.length) film.pop().remove(); var c0 = performance.now(); draw(); cost = cost * .9 + (performance.now() - c0) * .1;
    if (d < 200 && cost < 9 && !queue.length) sharpness(d);
    raf = requestAnimationFrame(loop);
  }
  /* a screen that cannot fill this many pixels in time gets fewer pixels, not fewer frames, but only if that helps. A phone saving its battery draws every page 30 times a second whatever is on it: it used to
     lose three quarters of its pixels for nothing, for the rest of the visit. So the gap between pictures is measured before a step and after it. A step that makes it 15 % shorter stays; if two steps (one alone
     may be too small to show) do not, the pixels come back and stay until the size changes. A trial belongs to one scene: they do not cost the same */
  function step(q) { Q = q; trial.n = trial.sum = 0; size(); draw(); }
  function sharpness(d) {
    slow = slow * .95 + (d > 21 ? .05 : 0);
    if (!trial) { if (slow > .4 && Q > 1 && !fixed) trial = { q: Q, i: cur, was: 0, n: 0, sum: 0 }; return; }
    if (trial.i !== cur) { if (Q !== trial.q) step(trial.q); trial = null; return; }
    if (++trial.n <= 5) return; trial.sum += Math.min(d, 80); if (trial.n < (trial.was ? 35 : 20)) return;      /* the first five belong to the change itself */
    var gap = trial.sum / (trial.n - 5);
    if (!trial.was) { if (gap < 19) { trial = null; slow = 0; } else { trial.was = gap; step(Math.max(1, Q - .25)); } }
    else if (gap < trial.was * .85) { trial = null; slow = 0; }
    else if (Q > 1 && trial.q - Q < .4) step(Math.max(1, Q - .25));
    else { fixed = true; step(trial.q); trial = null; }
  }
  /* a click, or a tool, during the first second: what is still to be warmed up is done at once, the old picture stands meanwhile */
  function settle() { if (warm.length) { while (warm.length) warm.shift()(); if (W && H) paint(t); } calm = 9; }
  function kick() { if (!raf && running()) { last = 0; raf = requestAnimationFrame(loop); } }
  var ICON = { pause: "M9 6v12M15 6v12", play: "M9 6l9 6-9 6z" };
  function setPlay(on) { playing = on; full = false; host.classList.toggle("is-static", !on); pause.setAttribute("aria-label", on ? "一時停止" : "再生"); pause.querySelector("path").setAttribute("d", on ? ICON.pause : ICON.play); if (on) kick(); else bar(); }

  /* a click: the buttons, the bar and the caption answer at once; the old picture stands until the new scene's drawings are made, then fades off the new one */
  function go(i) {
    settle(); full = !playing; t = playing ? land(i) : rest(i); bar(); E.drop(wanted(t)); queue = jobs([N[i]]);
    if (!queue.length) { show(); return; }
    var me = hold = Math.random();
    setTimeout(function work() { if (hold !== me) return; var a = performance.now(); while (queue.length && performance.now() - a < 12) bake(queue.shift()); if (queue.length) setTimeout(work, 0); else show(); }, 0);
  }
  function show() {
    hold = 0; var g = ghost.getContext("2d"), o = +getComputedStyle(ghost).opacity;
    if (ghost.width !== cv.width || ghost.height !== cv.height) { ghost.width = cv.width; ghost.height = cv.height; o = 0; }
    /* a second click while the last fade still runs: what is on screen is the old ghost at o over the picture; keep that mixture, or the picture jumps */
    g.globalAlpha = o > .02 ? 1 - o : 1; g.drawImage(cv, 0, 0); ghost.style.transition = "none"; ghost.style.opacity = 1; void ghost.offsetWidth; ghost.style.transition = still ? "none" : "opacity .5s ease"; ghost.style.opacity = 0;
    stage = ""; draw(); kick();
  }
  btn.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
  pause.addEventListener("click", function () { setPlay(!playing); });
  /* a chosen still is chosen for the width: turned sideways, a phone gets the other one */
  function refit() { if (trial) Q = trial.q; trial = null; fixed = false; slow = 0; size(); hold = 0; if (full) t = rest(sceneAt(t)); draw(); kick(); }
  new ResizeObserver(refit).observe(fit);
  /* the page zoomed, or the window dragged to a sharper screen: the box may keep its size, the picture needs other pixels */
  (function watch() { var q = matchMedia("(resolution: " + (window.devicePixelRatio || 1) + "dppx)"); if (q.addEventListener) q.addEventListener("change", function () { refit(); watch(); }, { once: true }); })();
  /* "reduce motion" switched while the page is open: the still of the present scene, with the words; switched off again, the film goes on if it was running before */
  if (calmly.addEventListener) calmly.addEventListener("change", function () {
    still = calmly.matches; pause.style.display = still ? "none" : ""; if (still) { ran = playing; setPlay(false); go(sceneAt(t)); } else if (ran) { settle(); setPlay(true); }
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { inView = e[e.length - 1].isIntersecting; kick(); }, { threshold: .05 }).observe(host);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && !running() && !hold) draw(); kick(); });
  /* the graphics card was reset (a driver update, a crash, waking up): every kept drawing has come back empty, and the picture with them. All of them are made again; once more a little later, because the
     canvases do not all come back in the same moment */
  function renew() { hold = 0; ghost.style.transition = "none"; ghost.style.opacity = 0; E.drop([]); size(); draw(); kick(); }
  cv.addEventListener("contextrestored", function () { renew(); setTimeout(renew, 300); });
  if (cta) new ResizeObserver(lift).observe(copy);
  /* the graphics card prepares each kind of fill the first time it meets it, which holds the picture for a moment: let it meet them all now, under the first picture */
  function prime() {
    var c = cv.getContext("2d", { alpha: false }), a = ["#4f9be6", "#8fbcec", "#ffc9b0", "#ffd98f", "#fff0b4"], pt = [[40, 30], [300, 60], [260, 300], [60, 280]];
    function fills(n, clear) { var g = c.createLinearGradient(0, 0, 0, 300); for (var i = 0; i < n; i++) g.addColorStop(i / (n - 1), clear && !i ? "rgba(255,255,255,0)" : a[i]); return g; }
    c.setTransform(cv.height / 1080, 0, 0, cv.height / 1080, 0, 0);
    [2, 3, 4, 5].forEach(function (n) { [false, true].forEach(function (k) { [1, .5].forEach(function (o) { c.globalAlpha = o; c.fillStyle = fills(n, k); c.fillRect(0, 0, 500, 500); c.beginPath(); pt.forEach(function (p, i) { c[i ? "lineTo" : "moveTo"](p[0], p[1]); }); c.closePath(); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.lineJoin = "round"; c.stroke(); c.save(); c.clip(); c.fillRect(0, 0, 500, 500); c.restore(); }); }); }); c.globalAlpha = 1;
    /* a plain shape inside a clip that does not lie on whole pixels: the feet of the piers, first seen at 36.6 */
    c.globalAlpha = 1; c.save(); c.beginPath(); c.rect(20.3, 20.3, 400.4, 300.4); c.clip(); a.forEach(function (o, i) { c.fillStyle = o; c.beginPath(); c.ellipse(80 + i * 60, 120, 40, 9, 0, 0, 6.2832); c.fill(); c.beginPath(); c.moveTo(40 + i * 60, 200); c.lineTo(90 + i * 60, 190); c.lineTo(70 + i * 60, 240); c.closePath(); c.fill(); });
    /* and a kept drawing inside such a clip: first seen at 12.8, where it cost 30 ms */
    var m = document.createElement("canvas"); m.width = m.height = 40; m.getContext("2d").fillRect(4, 4, 30, 30); c.drawImage(m, 3.4, 90.4, 50.3, 50.3); c.globalAlpha = .5; c.drawImage(m, 5.4, 160.4, 70.3, 70.3); c.globalAlpha = 1; c.rotate(.1); c.drawImage(m, 5, 230, 50.3, 50.3); c.restore();
  }
  /* and for the page itself: a layer that fades has its own program too, first asked for when the words leave at 5 s (20 ms on a desktop, several times that on a phone, just as the camera sets off). Two layers,
     as good as clear, lie over the first picture and the first second of the film: one between whole pixels like the patch behind the words, one that is a piece of text like the words themselves */
  var film = [];
  function primePage() {
    ["inset:0;transform:translate(3.4px,3.4px) scale(.913);background:linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.001))", "left:16px;top:78px;color:rgba(255,255,255,.01)"].forEach(function (css, i) {
      var e = document.createElement("span"); e.setAttribute("aria-hidden", "true"); e.style.cssText = "position:absolute;pointer-events:none;will-change:opacity,transform;opacity:.5;" + css; if (i) e.textContent = "\u30fb"; fit.appendChild(e); film.push(e);
    });
  }
  /* the outlines of the map are worked out once and kept: 20 ms on a desktop, 70 on a slow phone. Here nothing moves yet; the first map drawing would otherwise do it in the middle of scene 03 */
  function outlines() { var m = window.F2S.s4 && window.F2S.s4.map; if (m) { E.setCtx(bench); E.base(); m.land(); m.runs(); m.tiles(); } }
  /* the first picture comes first; what the way into the hall needs is made ready under it, one thing at a time, before the film sets off (loop). It used to come before the picture, which was on screen .12 s later
     on a desktop and up to .5 s later on a slow phone */
  if (!still) primePage();
  warm = [function () { if (W && H) prime(); }, outlines, function () { if (W && H) paint(6.8); }, function () { if (W && H) paint(8.2); }];
  size(); if (still) { pause.style.display = "none"; t = rest(4); host.classList.add("is-static"); } draw(); kick();
  /* for the tools. seek = the picture at v as it looks while the film plays; baking = jobs left, scenes kept, bitmaps */
  window.F2Player = {
    go: go, play: setPlay, get t() { return t; }, set t(v) { hold = 0; settle(); t = v; draw(); kick(); }, get q() { return Q; }, get land() { return N.map(function (n, i) { return land(i); }); }, get still() { return N.map(function (n, i) { return rest(i); }); }, get baking() { return { left: queue.length, hold: !!hold, stage: stage, mem: E.mem() }; },
    seek: function (v) { hold = 0; settle(); host.classList.remove("is-static"); pause.querySelector("path").setAttribute("d", ICON.pause); t = v; playing = full = false; if (W && H) paint(t); bar(); }
  };
})();
