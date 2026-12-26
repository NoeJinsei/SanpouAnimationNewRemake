/* Film 2, version 3, in the site's hero: one clock, the site's own markup (scene buttons, progress truck, pause, caption, copy).

   BAKING ORDER. A scene file (or seams.js) may push jobs:  F2W.push({ scene: "s2", fn: function () { ... } })
     scene = the scene that needs the drawing ("s1" .. "s5"; a drawing used in a hand-over belongs to the scene that comes in).
     to    = (optional) the film time after which the drawing is not needed any more: then the job is left out.
     fn    = makes ONE kept drawing (a few at most): call E.art(...), or simply call the kit function; what it draws goes to a scratch canvas.
             It must ask for exactly the key and scale the scene asks for later, and may run more than once (a drawing that is there costs nothing).
   The player bakes the scene on screen, then the next one, a little per idle moment, and gives back the bitmaps of every other scene (E.drop).
   A click on a scene bakes it first, with the old picture held. Scenes without jobs work too: they bake in their first frame. */
(function () {
  "use strict";
  var T = window.F2T, E = window.F2, K = window.K, J = window.F2J, host = document.getElementById("sanpou-journey"), fit = document.getElementById("sjxFit"); if (!host || !fit) return;
  var N = ["s1", "s2", "s3", "s4", "s5"], START;
  /* THE FILM IS WHOLE OR IT IS NOT SHOWN. One file that did not arrive (a dropped connection) used to leave ten seconds of an empty slab in the middle of the film. One name out of every file, each defined in that file alone;
     if one is missing, the pale sky stands with the words and the two links from the first moment (.no-film in hero.css) */
  function whole() { var K = window.K, S = window.F2S; return E && window.Film2 && T && S && J && J.length && window.F2GLYPHS && window.JRMAP && K && K.C && K.truck && K.forklift && K.port && K.bay && K.plane && K.tower && K.sanpou && K.house && K.fuji && S.trucks && S.tunnel && N.every(function (n) { return S[n]; }); }
  if (!whole()) { host.classList.add("no-film"); return; }
  START = N.map(function (n) { return T[n]; });
  /* how long each scene's stretch of the progress bar takes; the finale runs on for ever, its bar is full after the site's own 18 s */
  var LEN = [T.s2 - T.s1, T.s3 - T.s2, T.s4 - T.s3, T.s5 - T.s4, 7];
  /* THE WORDS leave at COPY. On wide pictures the two buttons go down with them, to a row under the road just above the caption (.low in hero.css), and stay there, playing or stopped, until 01 comes again: up in the
     picture they would lie on the names of the trucks in every other scene. Upright pictures and phones turned sideways keep them at the top.
     The words come back when the film is stopped, but never onto a name (away): the moments are worked out for the present width (moments), from the movements in K.M:
     hall = the hall's sign comes under the words; gone = the tunnel hill has left the picture; road = the road sign comes to the headline; see3 = scene 03 is first seen past the hill; whole = the road sign stands whole in a wide picture, 30 units clear of its edge */
  var COPY = 5, AT = {}, wordsR = 0, copyR = 0;
  function moments() {
    var M = K.M, V = E.V, B = M.B(), sign = K.sanpou.house.sign[0], x; AT = { hall: 27, gone: 0, road: 27, see3: 27, whole: 0 };
    function sx(q, w) { return V.W / 2 + (w - M.cam(q)) * B * M.zoom(q); }
    for (x = 26.9; x >= 0; x = +(x - .05).toFixed(2)) {
      if (sx(x, M.HILL.mid + 150) < V.W) AT.see3 = x;      /* the right slope at its highest: slopes() in seams.js */
      if (!AT.gone && sx(x, M.HILL.b + 100) > 0) AT.gone = x + .05;
      if (!AT.whole && V.W / 2 - 1080 - .575 * (M.cam(x) - M.cam(20)) + window.F2S.signX + 475 > V.W) AT.whole = x + .05;
      if (x > 3 && sx(x, sign) < copyR + 24) AT.hall = x; if (x > 17 && V.W / 2 + B * ((V.tall ? 115 : 0) - 1080 - .575 * (M.cam(x) - M.cam(20)) + window.F2S.signX - 70) < wordsR + 24) AT.road = x;
    }
  }
  /* under 1860 wide the block reaches further into the picture: its small copy comes to the office's wall a little sooner, so words and buttons leave at 4.6 there */
  function soon() { return !E.V.tall && E.V.W < 1860 ? .4 : 0; }
  function left() { return t > COPY - soon(); }
  /* 36.9 to 38.2: the whole bay comes down through the picture. Upright tablets and low upright phones (.rise): the road sign and the map's 新潟市方面 lie where the words are */
  function away() { return left() && (t > 36.9 && t < 38.2 || (E.V.tall ? E.V.W > 850 && t > Math.min(23.6, AT.road) && t < 38.2 : t > AT.hall && t < AT.gone || t > AT.road && t < 38.2)); }
  /* while the film runs, the drawings of the next scene are made from here on: after the picture has settled, well before they are first seen. Scene 03 is first seen past the hill at 16 to 17.5
     (from the first picture on where the screen is ultra-wide: then its drawings belong to the opening, see wanted) */
  var AHEAD = [0, 10, 22.6, 28.4, T.loopAt];
  /* WHERE A CLICK LANDS while the film runs. 02: the trucks are being loaded, all four of them whole on a wide picture, two on a phone, three on an upright tablet. 03: the hill has left the picture; on a wide one the road
     sign is whole too, on an upright one two trucks are and the sign has not come yet */
  function land(i) { var W = E.V.W, tall = E.V.tall; return i === 1 ? (tall && W > 800 ? 10.5 : 10) : i === 2 ? (tall ? AT.gone + .65 : Math.max(AT.gone + .1, 22.1 + (2160 - W) * .00145)) : [0, 0, 0, 27.9, T.loopAt][i]; }
  /* THE STILL PICTURES (a button while the film is stopped, reduced motion). 01: the first truck stands whole between the town and its bay. 05: the aircraft is clear in the sky, beside the words and the Tower */
  function rest(i) { return i === 0 ? (E.V.tall ? 4.9 : 4) : i === 2 && !E.V.tall ? Math.max(land(2), Math.min(AT.whole, 24.6)) : i === 3 ? 34.9 : i === 4 ? (E.V.tall ? (E.V.W > 850 ? 45.9 : 45.5) : E.V.W < 1900 ? 46.55 : 46.2) : land(i); }
  var META = [["01", "入荷", "お預かりした荷物を、丁寧に検品します。"], ["02", "積込", "行き先ごとに仕分けて、車両に積み込みます。"], ["03", "輸送", "各拠点を出発し、それぞれの納品先へ向かいます。"], ["04", "配送ネットワーク", "配送エリアは、関東1都6県と新潟市方面です。"], ["05", "地域とともに", "創業以来、地域の物流を支えてきました。"]];
  var $ = function (i) { return document.getElementById(i); }, cv = document.createElement("canvas"), ghost = document.createElement("canvas");
  cv.className = "f2-canvas"; ghost.className = "f2-canvas f2-ghost"; cv.setAttribute("aria-hidden", "true"); ghost.setAttribute("aria-hidden", "true"); var st = $("sjxStage"); if (st) st.remove(); fit.appendChild(cv); fit.appendChild(ghost);
  var idxEl = $("sjxIndex"), btn = [].slice.call(idxEl.querySelectorAll("button")), fill = btn.map(function (b) { return b.querySelector(".hc-fill"); }), pause = $("sjxPause"), meta = $("hcMeta"), copy = host.querySelector(".hc-content"), cta = copy && copy.querySelector(".hc-cta"), foot = host.querySelector(".hc-bottom");
  var calmly = matchMedia("(prefers-reduced-motion: reduce)"), still = calmly.matches, t = 0, playing = !still, full = still, ran = true, inView = true, raf = 0, last = 0, cur = -1, W = 0, H = 0, barW = 0, truckW = 60, post = [0, 0, 0, 0, 0, 0], at = -1, state = [], mt = 0, dead = false;
  var dpr = sharp(), top = dpr, Q = top, slow = 0, trial = null, fixed = false, cost = 0, calm = still ? 9 : 0, held = 0, warm = [];
  /* THE LINE OF THE CONTROL STRIP (hero.css). rail = the road over the five names, run = its driven part, truck = the film's own truck seen from the side. The cab is K.truck's own outline, door glass and colours (kit-vehicles.js),
     at .2055 of its size; the box with its stripe, the frame and the wheels stand on whole points, so that they are sharp at 60 x 30. Because it drives on navy, a fine light edge runs round what is navy itself. Both move by transform alone */
  var rail = span("sjx-rail"), run = document.createElement("span"), truck = span("sjx-truck"); run.className = "sjx-run"; run.innerHTML = "<i></i>"; rail.appendChild(run);
  function span(c) { var e = document.createElement("span"); e.className = c; e.setAttribute("aria-hidden", "true"); return e; }
  /* its name in the film's own letters (glyphs.js) */
  (function () {
    var d = "", k = .0097, CAB = "M217 -21V-116.5Q217 -122.5 223 -122.5H256Q265.6 -122.5 269 -114.2L283.4 -74.5Q286.9 -64.6 287.4 -54L288 -36V-21Z", FIN = "M219 -119V-134.6Q219 -138 222.4 -137.6Q247 -134.6 263 -120Z", edge = '" fill="none" stroke="#9db3d8" stroke-width="9" stroke-linejoin="round"/>';
    "三豊運輸".split("").forEach(function (c, i) { window.F2GLYPHS[c].p.forEach(function (q) { for (var j = 0; j < q.length; j += 2) d += (j ? "L" : "M") + (2 + i * 9.8 + q[j] * k).toFixed(2) + " " + (12.9 + q[j + 1] * k).toFixed(2); d += "Z"; }); });
    function wheel(x) { return '<circle cx="' + x + '" cy="25.8" r="4.2" fill="#36435f"/><circle cx="' + x + '" cy="25.8" r="2.5" fill="#d2d8e7"/><circle cx="' + x + '" cy="25.8" r=".9" fill="#7f8fb2"/>'; }
    truck.innerHTML = '<svg viewBox="0 0 60 30" focusable="false"><path d="M1 21h44v4H1z" fill="#48608f"/><path d="M16 22h8v2h-8z" fill="#8f9dbe"/><rect x="26" y="22" width="14" height="4" rx="1" fill="#c1c8dc"/><rect width="43" height="22" rx="1" fill="#3a5388"/><path d="M1 1h41v20H1z" fill="#fefcf5"/><path d="M41 1h1v20h-1z" fill="#c1c8dc"/>'
      + '<path d="M1 15h40v3H1z" fill="#e8502f"/><path d="M41 15h1v3h-1z" fill="#c23f2c"/><path d="' + d + '" fill="#182c58" fill-rule="evenodd"/><g transform="translate(.6 30) scale(.2055)"><path d="' + FIN + edge + '<path d="' + CAB + edge + '<path d="' + FIN + '" fill="#1d3363"/><path d="M219 -138L226 -137.4Q249 -134 264 -120H252Q240 -129 219 -131Z" fill="#6c8dc6"/><path d="' + CAB
      + '" fill="#1f3768"/><path d="M217 -52H287.4L288 -36V-21H217Z" fill="#16284f"/><path d="M228.4 -105.4Q228.4 -109.8 232.8 -109.8H256Q259.4 -109.8 260.6 -106.6L273 -74.6Q273.6 -73 272 -73H232Q228.4 -73 228.4 -77Z" fill="#8fc0e2"/><path d="M246 -109.8H257L245 -73H234Z" fill="#dcecf5"/><path d="M264 -117L270 -114L285 -70H279Z" fill="#dcecf5"/><path d="M274 -54h14v13h-14z" fill="#fff0c4"/><path d="M270 -37h20v16h-20z" fill="#d2d8e7"/></g>'
      + '<path d="M44.6 25.8a4.9 4.9 0 0 1 9.8 0z" fill="#0b1427"/>' + wheel(10.5) + wheel(49.5) + '</svg>';
  })();
  idxEl.appendChild(rail); idxEl.appendChild(truck);
  /* V.bk = the size drawings are baked for. It stays at full sharpness when only the canvas gets fewer pixels (Q), so that nothing has to be baked again */
  /* top = pixels per point at full sharpness: 2 at the most, and never more than 6 million pixels in the picture (a 5K screen has 8.3: it ran at 7 to 15 frames a second until it had stepped down) */
  function sharp() { return Math.min(2, window.devicePixelRatio || 1); }
  /* where the five stretches begin and the line ends; and, for phones, where the name under them begins */
  function posts() { barW = idxEl.clientWidth; truckW = truck.offsetWidth; post = btn.map(function (b) { return b.parentNode.offsetLeft; }).concat(barW); at = -1; if (cur >= 0) under(); }
  /* and not so far to the right that the name runs out of its row: 9 px before it (hero.css), 9 after it */
  function under() { if (innerWidth >= 768) return; var g = document.createRange(); g.selectNodeContents($("hcScene")); host.style.setProperty("--at", Math.max(0, Math.min(post[cur], Math.floor(foot.clientWidth - 2 * parseFloat(getComputedStyle(foot).paddingLeft) - g.getBoundingClientRect().width - 18))) + "px"); }
  function size() { var r = fit.getBoundingClientRect(); W = r.width; H = r.height; posts(); dpr = sharp(); if (W && H) { var was = top; top = Math.min(dpr, Math.max(1, Math.sqrt(6e6 / (W * H)))); if (Q === was || Q > top) Q = top; Film2.size(cv, W, H, Q); E.V.bk = E.V.k * top / Q; stage = ""; lift(); } }
  /* the buttons may rise to where the headline stands (hero.css): --lift is how far that is. .rise = they do so whenever the words are gone: upright tablets and phones (left where they were, the buttons floated in the middle of the sky under an empty place, and on low phones they lay on Mt Fuji's snow
     and on 新潟市方面). And phones turned sideways: there they lay on 三豊運輸 on truck 3 for the whole hold of 02. On these they go
     to 6 px from the top: at the headline's own height (20 to 68 px) they hid the summit of Mt Fuji in scene 03 */
  var sideways = matchMedia("(max-width: 1099.98px) and (max-height: 500px) and (orientation: landscape)");
  function lift() {
    if (!cta || !H) return; var side = !E.V.tall && sideways.matches, row = side && innerWidth >= 768, last = cta.lastElementChild, k = 1080 / H, x0 = fit.getBoundingClientRect().left, g = document.createRange(), r = function (s) { var m = 0; [].forEach.call(copy.querySelectorAll(s), function (e) { g.selectNodeContents(e); m = Math.max(m, (g.getBoundingClientRect().right - x0) * k); }); return m; };
    host.classList.toggle("rise", side && !row || E.V.tall); host.style.setProperty("--lift", cta.offsetTop + (side ? copy.offsetTop - 6 : 0) + "px");
    /* --drop = how far the buttons go down: into the control strip, over the caption (--cta-in under its upper edge) or, where there is none, to the middle of its height; on phones turned sideways under 768 to 7 px above it */
    var h = cta.offsetHeight, m = getComputedStyle(cta).transform, now = m && m !== "none" ? new DOMMatrix(m).f : 0, y = row || !side && innerWidth < 1100 ? (foot.offsetHeight - h) / 2 : !side && innerWidth >= 1100 ? parseFloat(getComputedStyle(host).getPropertyValue("--cta-in")) : -7 - h;
    /* to a whole point on the page, whatever fraction the block stands on: else both edges of the buttons are blurred */
    host.style.setProperty("--drop", (Math.round(foot.getBoundingClientRect().top + scrollY + y) - (cta.getBoundingClientRect().top - now + scrollY)).toFixed(2) + "px");
    /* row = a phone turned sideways, 768 and wider: into the row of the caption, to end 22 px before the bar */
    host.style.setProperty("--shift", (row ? foot.offsetLeft + idxEl.offsetLeft - 22 - (copy.offsetLeft + (last.offsetParent === copy ? 0 : cta.offsetLeft) + last.offsetLeft + last.offsetWidth) : 0) + "px"); wordsR = r(".hc-line"); copyR = r(".hc-sub"); moments();
  }
  /* a pointer that rests on a button keeps it where it is for two seconds more: it must not slip away under a click */
  var mouse = matchMedia("(hover: hover)");
  function low() { if (E.V.tall || sideways.matches && innerWidth < 768 || !left()) return false; return host.classList.contains("low") || t > 7 || !running() || !(mouse.matches && cta.matches(":hover")); }
  function sceneAt(x) { return Film2.sceneAt(x); }
  function draw() { if (dead) return; if (W && H && paint(t)) tidy(); bar(); }
  /* a browser that cannot draw the film shows the site's own pale sky with the words and the two links, never a black or half drawn picture (.no-film in hero.css): the canvases go, and the caption and the scene buttons, which would do nothing */
  function paint(x) {
    if (dead) return false; try { Film2.draw(x); return true; } catch (e) { console.error("the film cannot be drawn", e); }
    dead = true; queue = []; warm = []; clearTimeout(mt); cv.remove(); ghost.remove(); host.classList.remove("copy-out", "no-copy", "low", "on-map", "on-sign", "on-bay", "is-static"); host.classList.add("no-film"); return false;
  }

  /* ---------- the kept drawings ---------- */
  var queue = [], stage = "", old = [], loose = false, hold = 0, asked = false, idle = window.requestIdleCallback || function (f) { return setTimeout(f, 50); };
  var bench = document.createElement("canvas"); bench.width = bench.height = 1; bench = bench.getContext("2d");
  function jobs(names) { return (window.F2W || []).filter(function (e) { return names.indexOf(e.scene) >= 0 && !(e.to <= t); }); }
  /* the scenes that keep their drawings at film time x: the present one, the next one, and the hand-overs still to come between them */
  function wanted(x) {
    var i = sceneAt(x), end = i < 3 ? START[i + 2] : Infinity, keep = N.slice(i, i + 2); if (!i && AT.see3 < 12) keep.push("s3");
    J.forEach(function (j, k) { if (j.to > x && j.from < end) keep.push("j" + k); });
    return keep;
  }
  /* after each picture: has a scene come or gone? A scene that is still leaving the picture keeps its drawings. Bitmaps that are not needed any more go two a picture: all at once they held a phone for 50 ms */
  function tidy() {
    var keep = wanted(t); old = Object.keys(Film2.on).filter(function (n) { return keep.indexOf(n) < 0; }); var key = keep + "|" + old; if (key === stage) { if (loose) loose = E.drop(keep.concat(old), 2); ask(); return; } stage = key;
    loose = E.drop(keep.concat(old), 2); queue = jobs(keep); queue.sort(function (a, b) { return a.scene < b.scene ? -1 : a.scene > b.scene ? 1 : 0; }); ask();
  }
  function bake(e) { var s = E.scene; E.setCtx(bench); E.base(); E.scene = e.scene; try { e.fn(); } catch (x) { console.error("bake " + e.scene, x); } E.scene = s; }
  /* never while the camera crosses into a scene: the drawings of the scene after it wait until it has landed (AHEAD), and there are seconds to spare there */
  function early() { var i = sceneAt(t); return running() && queue[0].scene !== N[i] && t < (i === 1 && E.V.tall ? 11.5 : AHEAD[i]); }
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

  /* The truck stands where the film is, playing, stopped or in a chosen still, so it never jumps when play is pressed. The middle of the truck runs with the time, so it is always over the stretch of the present scene. In the last one it brakes from the first moment and comes to rest with its bumper at the end of the line, 7 s after the
     scene began: from there on nothing here changes any more, however long the finale goes round. The driven part ends under its front bumper. Standing still, it stands on whole points */
  function bar() {
    if (dead) return; var i = sceneAt(t), f = Math.min(1, (t - START[i]) / LEN[i]);
    var a = i ? post[i] - truckW / 2 : 0, z = i < 4 ? post[i + 1] - truckW / 2 : barW - truckW, x = a + (z - a) * (i < 4 ? f : f * (2 - f)); x = running() && f < 1 ? Math.round(x * 20) / 20 : Math.round(x);
    if (x !== at) { at = x; truck.style.transform = "translateX(" + x + "px)"; run.style.transform = "translateX(" + (i === 4 && f === 1 ? 0 : (x + truckW * .97 - barW).toFixed(2)) + "px)"; }
    fill.forEach(function (e, k) { var w = k < i ? 100 : k === i ? Math.round(f * 50) * 2 : 0; if (state[k] !== w) { state[k] = w; e.style.width = w + "%"; } });
    host.classList.toggle("copy-out", left()); host.classList.toggle("no-copy", away()); host.classList.toggle("low", low()); if (i !== cur) mark(i);
  }
  /* after a click the truck drives to its new place instead of being there: the drawing inside it (and inside the driven part) is set back by the way it has jumped and closes up, on the compositor, whether the film
     runs, waits for its drawings or stands still. Not with reduced motion */
  function glide(from) {
    var d = from - at, o = { duration: 520, easing: "cubic-bezier(.2, .7, .15, 1)" }; if (still || !truck.animate || Math.abs(d) < 2) return;
    [truck.firstChild, run.firstChild].forEach(function (e) { var m = getComputedStyle(e).transform, k = m && m !== "none" ? new DOMMatrix(m).e : 0; e.getAnimations && e.getAnimations().forEach(function (a) { a.cancel(); }); e.animate([{ transform: "translateX(" + (d + k) + "px)" }, { transform: "translateX(0)" }], o); });
  }
  function mark(i) {
    var first = cur < 0; cur = i; btn.forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); }); host.classList.toggle("on-map", i === 3); host.classList.toggle("on-sign", i === 1 || i === 2); host.classList.toggle("on-bay", i === 4);
    var put = function () { $("hcNo").textContent = META[cur][0]; $("hcScene").textContent = META[cur][1]; $("hcLead").textContent = META[cur][2]; under(); meta.classList.remove("is-swapping"); }; clearTimeout(mt); if (first || still) put(); else { meta.classList.add("is-swapping"); mt = setTimeout(put, 300); }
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
     lose three quarters of its pixels for nothing, for the rest of the visit. So the gap between pictures is measured before a step and after it. One step, as large as the gap asks for (each new size is made anew: 40 to 58 ms). If it makes the gap 15 % shorter, or good, it stays;
     if not, the pixels come back and stay until the size changes. A trial belongs to one scene: they do not cost the same */
  function step(q) { Q = q; trial.n = trial.sum = 0; size(); draw(); }
  function sharpness(d) {
    slow = slow * .95 + (d > 21 ? .05 : 0);
    if (!trial) { if (slow > .4 && Q > 1 && !fixed) trial = { q: Q, i: cur, was: 0, n: 0, sum: 0 }; return; }
    if (trial.i !== cur) { if (Q !== trial.q) step(trial.q); trial = null; return; }
    if (++trial.n <= 5) return; trial.sum += Math.min(d, 80); if (trial.n < (trial.was ? 35 : 20)) return;      /* the first five belong to the change itself */
    var gap = trial.sum / (trial.n - 5);
    if (!trial.was) { if (gap < 19) { trial = null; slow = 0; } else { trial.was = gap; step(Math.max(1, Math.min(Q - .25, Math.floor(4 * Q * Math.sqrt(16 / gap)) / 4))); } }
    else if (gap < Math.max(18, trial.was * .85)) { trial = null; slow = 0; }
    else { fixed = true; step(trial.q); trial = null; }
  }
  /* a click, or a tool, during the first second: what is still to be warmed up is done at once, the old picture stands meanwhile */
  function settle() { if (warm.length) { while (warm.length) warm.shift()(); if (W && H) paint(t); } calm = 9; }
  function kick() { if (!raf && running()) { last = 0; raf = requestAnimationFrame(loop); } }
  var ICON = { pause: "M9 6v12M15 6v12", play: "M9 6l9 6-9 6z" };
  function setPlay(on) { playing = on; full = false; host.classList.toggle("is-static", !on); pause.setAttribute("aria-label", on ? "一時停止" : "再生"); pause.querySelector("path").setAttribute("d", on ? ICON.pause : ICON.play); if (on) kick(); else bar(); }

  /* a click: the buttons, the bar and the caption answer at once; the old picture stands until the new scene's drawings are made, then fades off the new one */
  /* 05 while the finale is there already: it stays. It has no end, and only another scene or the pause button leaves it */
  function go(i) {
    if (i === 4 && t >= T.loopAt && !hold && !still) return;
    settle(); var was = at; full = !playing; t = playing ? land(i) : rest(i); bar(); glide(was); E.drop(wanted(t)); queue = jobs([N[i]]);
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
  /* the strip has its own widths: they may change without the picture, or after it */
  new ResizeObserver(function () { posts(); bar(); }).observe(idxEl);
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
  /* the three pieces of the tunnel hill are the largest drawings of the opening (30 to 55 ms each on a slow phone): made while it plays they held the first truck three times */
  function hill() { if (!W || !H) return; var s = E.scene; E.setCtx(bench); E.base(); E.scene = "s2"; try { window.F2S.tunnel(16.5); window.F2S.tunnelFront(16.5); } catch (x) { console.error("bake the hill", x); } E.scene = s; }
  if (!still) primePage();
  warm = [function () { if (W && H) prime(); }, outlines, function () { if (W && H) paint(6.8); }, function () { if (W && H) paint(8.2); }, hill];
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { posts(); bar(); lift(); });
  size(); if (still) { pause.style.display = "none"; t = rest(4); host.classList.add("is-static"); } draw(); kick();
  /* for the tools. seek = the picture at v as it looks while the film plays; baking = jobs left, scenes kept, bitmaps */
  window.F2Player = {
    go: go, play: setPlay, get t() { return t; }, set t(v) { hold = 0; settle(); t = v; draw(); kick(); }, get q() { return Q; }, get land() { return N.map(function (n, i) { return land(i); }); }, get still() { return N.map(function (n, i) { return rest(i); }); }, get baking() { return { left: queue.length, hold: !!hold, stage: stage, mem: E.mem() }; },
    seek: function (v) { hold = 0; settle(); host.classList.remove("is-static"); pause.querySelector("path").setAttribute("d", ICON.pause); t = v; playing = full = false; if (W && H) paint(t); bar(); }
  };
})();
