
/* =====================================================================
 * Sanpou Journey — live web port of reference/sanpou-journey-video/
 *
 * This is a FAITHFUL port, not a re-creation. Every scene/component is a pure
 * function of `frame` (master 0..899, 30fps), exactly as the Remotion source.
 * The Remotion stubs (interpolate / spring / random / Easing) are ported
 * verbatim from reference/.../tests/remotion-stub.mjs — the same stub that
 * rendered previews/*.html, so this port matches those reference frames.
 *
 * JSX is transpiled to h(tag, props, ...children) -> HTML/SVG string; all
 * component logic (math, interpolate calls, .map loops) is copied unchanged.
 * mapData (JRMAP) is loaded as a global from mapdata.js.
 * Nothing under reference/ is modified — it is the source of truth.
 * ===================================================================== */
(function (root) {
  "use strict";

  /* ----------------------------------------------------------------- h() */
  // React style props that are unitless (numbers are NOT suffixed with px).
  var UNITLESS = { opacity: 1, zIndex: 1, fontWeight: 1, lineHeight: 1, flex: 1, flexGrow: 1, flexShrink: 1, order: 1, zoom: 1 };
  // camelCase SVG/HTML attribute -> serialized attribute name (only the ones used).
  var ATTR = {
    strokeWidth: "stroke-width", strokeDasharray: "stroke-dasharray", strokeDashoffset: "stroke-dashoffset",
    strokeLinecap: "stroke-linecap", strokeLinejoin: "stroke-linejoin", strokeOpacity: "stroke-opacity",
    fillOpacity: "fill-opacity", textAnchor: "text-anchor", fontFamily: "font-family", fontSize: "font-size",
    fontWeight: "font-weight", letterSpacing: "letter-spacing", clipPath: "clip-path", stopColor: "stop-color",
    stopOpacity: "stop-opacity", textRendering: "text-rendering", className: "class",
  };
  function esc(v) { return String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;"); }
  function kebab(p) { return p.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); }); }
  function styleStr(o) {
    var out = "";
    for (var k in o) {
      if (o[k] == null) continue;
      var v = o[k];
      if (typeof v === "number" && !UNITLESS[k]) v = v + "px";
      if (k === "backdropFilter") { out += "-webkit-backdrop-filter:" + v + ";backdrop-filter:" + v + ";"; continue; }
      if (k === "maskImage") { out += "-webkit-mask-image:" + v + ";mask-image:" + v + ";"; continue; }
      out += kebab(k) + ":" + v + ";";
    }
    return out;
  }
  // h(tag, props, ...children) -> markup string. String children are treated as
  // RAW markup (components return markup strings); content text has no &<> chars.
  function h(tag, props) {
    var children = [];
    for (var a = 2; a < arguments.length; a++) flat(arguments[a], children);
    var attrs = {};
    if (props) {
      for (var k in props) {
        if (k === "key" || k === "children" || props[k] == null || props[k] === false) continue;
        if (k === "style") { attrs.style = styleStr(props[k]); continue; }
        attrs[ATTR[k] || k] = String(props[k]);
      }
    }
    // Round 7: a group marked data-cache is a finished drawing that only ever moves as a whole (a building, a
    // cloud, Mt Fuji, a depot). It is given its own layer, so the browser draws it once and afterwards only
    // moves it or leaves it alone. Before, every frame in which anything moved was drawn again in full, still
    // scenery included, and that redrawing, not the script, was what the remake cost over the original
    // (measured with tools/trace-side.mjs: 13.6 ms a frame of raster work in scene 02 against 0.4 ms).
    // (a drawing that stands in a picture which already has its own layer says so with data-layer, and gets none)
    if (attrs["data-cache"] != null && attrs.style == null && attrs["data-layer"] == null) attrs.style = "will-change:transform";
    // A single filled shape's own opacity is written as fill-opacity: the picture is the same, and the browser
    // then needs no effect of its own for the shape (each one was a separate step in its paint and layer work:
    // scenes 01 and 02 had 150 of them, lit windows mostly). Shapes with a stroke, groups and text keep opacity.
    if (attrs.opacity != null && attrs.stroke == null && attrs["fill-opacity"] == null && (tag === "rect" || tag === "circle" || tag === "polygon" || tag === "path" || tag === "ellipse")) { attrs["fill-opacity"] = attrs.opacity; delete attrs.opacity; }
    return { t: tag, a: attrs, c: children };
  }
  /* --------------------------------------------- in-place stage patching */
  // Each frame the scene functions describe the full picture as virtual nodes;
  // mount() walks them against the live DOM and only touches what changed, so
  // static scenery (buildings, windows, map paths) is never rebuilt.
  var SVGNS = "http://www.w3.org/2000/svg";
  function createNode(v, svg) {
    if (typeof v === "string") return document.createTextNode(v);
    var inSvg = svg || v.t === "svg";
    var el = inSvg ? document.createElementNS(SVGNS, v.t) : document.createElement(v.t);
    for (var k in v.a) el.setAttribute(k, v.a[k]);
    el.__t = v.t; el.__a = v.a; el.__v = v;
    for (var i = 0; i < v.c.length; i++) el.appendChild(createNode(v.c[i], inSvg));
    return el;
  }
  function patchChildren(parent, list, svg) {
    var kids = parent.childNodes, i = 0;
    for (; i < list.length; i++) {
      var v = list[i], d = kids[i];
      if (!d) { parent.appendChild(createNode(v, svg)); continue; }
      if (typeof v === "string") {
        if (d.nodeType === 3) { if (d.nodeValue !== v) d.nodeValue = v; }
        else parent.replaceChild(document.createTextNode(v), d);
        continue;
      }
      if (d.nodeType !== 1 || d.__t !== v.t) { parent.replaceChild(createNode(v, svg), d); continue; }
      // the very same description as the one this node was last patched to (a drawing built once and kept):
      // nothing in it or under it can differ, so it is not walked again (round 7)
      if (d.__v === v) continue;
      d.__v = v;
      var oa = d.__a, na = v.a, k;
      for (k in na) if (oa[k] !== na[k]) d.setAttribute(k, na[k]);
      for (k in oa) if (!(k in na)) d.removeAttribute(k);
      d.__a = na;
      patchChildren(d, v.c, svg || v.t === "svg");
    }
    while (kids.length > list.length) parent.removeChild(parent.lastChild);
  }
  function mount(host, tree) {
    var list = [];
    flat(tree, list);
    patchChildren(host, list, false);
  }
  function flat(c, out) {
    if (c == null || c === false || c === true) return;
    if (Array.isArray(c)) { for (var i = 0; i < c.length; i++) flat(c[i], out); return; }
    out.push(typeof c === "number" ? String(c) : c);
  }
  // Array.from({length:n}).map((_,i)=>...) helper.
  function range(n, fn) { var a = []; for (var i = 0; i < n; i++) a.push(fn(i)); return a; }

  /* ------------------------------------------- Remotion stubs (verbatim) */
  // from reference/.../tests/remotion-stub.mjs — the renderer that built the previews.
  function interpolate(input, inputRange, outputRange, opts) {
    opts = opts || {};
    var extrapolateLeft = opts.extrapolateLeft, extrapolateRight = opts.extrapolateRight, easing = opts.easing;
    var x = input;
    if (x <= inputRange[0]) { if (extrapolateLeft === "clamp") x = inputRange[0]; }
    if (x >= inputRange[inputRange.length - 1]) { if (extrapolateRight === "clamp") x = inputRange[inputRange.length - 1]; }
    var i = 0;
    while (i < inputRange.length - 2 && x > inputRange[i + 1]) i++;
    var t = (x - inputRange[i]) / (inputRange[i + 1] - inputRange[i] || 1);
    if (easing && t >= 0 && t <= 1) t = easing(t);
    return outputRange[i] + (outputRange[i + 1] - outputRange[i]) * t;
  }
  function spring(o) {
    var frame = o.frame;
    if (frame < 0) return 0;
    var t = frame / 30;
    return 1 - Math.exp(-7 * t) * Math.cos(9 * t);
  }
  function random(seed) {
    var h0 = 0; var s = String(seed);
    for (var i = 0; i < s.length; i++) h0 = (Math.imul(31, h0) + s.charCodeAt(i)) | 0;
    h0 = Math.imul(h0 ^ (h0 >>> 16), 2246822507);
    h0 = Math.imul(h0 ^ (h0 >>> 13), 3266489909);
    return ((h0 ^ (h0 >>> 16)) >>> 0) / 4294967296;
  }
  var Easing = {
    cubic: function (t) { return t * t * t; },
    in: function (fn) { return fn; },
    out: function (fn) { return function (t) { return 1 - fn(1 - t); }; },
    inOut: function (fn) { return function (t) { return t < 0.5 ? fn(2 * t) / 2 : 1 - fn(2 - 2 * t) / 2; }; },
  };

  /* ------------------------------------------------- theme.ts (verbatim) */
  var COLORS = {
    ink: "#101F36", inkSoft: "#23344F", ink2: "#1C2840", inkDeep: "#0A1424",
    paper: "#f7f9fb", white: "#ffffff", verm: "#e16347", vermSoft: "#b26858",
    slate: "#64707F", slateLight: "#9AA4B0",
    cardGlass: "rgba(255,255,255,0.93)", hairline: "rgba(22,41,63,0.12)",
    textDim: "#64707d", textBody: "#4c5a68", textBright: "#233241",
    recessed: "#16243C", greyLand: "#2C3A52", liveGreen: "#1e9e66", liveGreenText: "#1d7a52",
    teal: "#2a7f8c", tealD: "#1a4f57", cardInk: "#16293f", cardMut: "#64707d", cardLine: "rgba(22,41,63,0.1)",
  };
  var FONTS = { jp: '"Noto Sans JP", sans-serif', lat: '"Archivo", sans-serif' };

  /* Daylight palette, after the original July 2026 day look: a clear blue sky with the sun top
   * right, white clouds, glass that reflects the sky, lamps off, and a pale blue haze between
   * the city tiers for depth (things further away sit lighter and bluer). */
  var DAY = {
    // one sky for every scene (round 3): deeper overhead, paling through the middle. The pale air low on the
    // horizon is drawn as flat bands by SkyAir(), so the horizon never changes value at a scene change.
    sky: "linear-gradient(to bottom, #3f95d9 0%, #57a9e1 9%, #72b9e6 17%, #92cbed 36%, #a6d5f1 46%, #b3dcf4 100%)",
    sun: "#ffd24d", sunGlow: "255,248,226",
    haze: "232,243,251", hazeK: [0.6, 0.42, 0.22],
    /* The tiers were too close in value to read as distance: the far tier has been given air and
       the near one weight, so the city has a front and a back instead of one pale wash. */
    hill: "#dbe8f3", deep: "#cfdcea", deepTop: "#dee8f3", deepWin: "rgba(255,255,255,0.45)",
    far: ["#9ab0d2", "#a4b8d8", "#8ea6ca"], farCap: "#8097b8",
    mid: ["#53709f", "#5d7cab", "#486595", "#527da2"], midCap: "#3a5276",
    frame: "rgba(22,41,63,0.22)", glass: "#c6ddf1", lit: "#eef7fe", warm: "#ffd98f", cool: "#dbeaf6",
    warmP: 0.045, litP: 0.13, coolP: 0.1,
    refl: "rgba(255,255,255,0.4)", shade: "rgba(22,41,63,0.1)", rim: "rgba(255,255,255,0.3)",
    cloud: "#eef5fb", cloudTop: "#ffffff", cloudShade: "rgba(176,206,232,0.45)", cloudO: 0.96,
    walk: "#c4c9cf", curb: "#9aa3ad", road: "#3a4149", roadEdge: "#2b313a", fence: "#9aa1a8", fencePost: "#8b93a0",
    pole: "#7d93b0", poleHead: "#5b6b82", utility: "#56688a", wire: "rgba(40,56,84,0.42)",
    truckBox: "#f7f9fb", marker: "#f0a23c",
    fuji: "#5f93c9", fujiCap: "#ffffff", sign: "#1d6a4c", signHead: "#17583e",
    // Fuji under the one sun: the flank away from it one tone down, a crest catching it one tone up, snow shading into periwinkle
    fujiShade: "#4d7db2", fujiLight: "#73a5d7", fujiCapShade: "#d9e4f5",
    cityDeep: "#a9bcd3", cityDeepTop: "#bccbde", cityWin: "rgba(236,243,250,0.5)",
    cityBack: ["#7089b1", "#7b93ba", "#65809f"], cityBackCap: "#57709a",
    cityFront: ["#5c78a5", "#66819f", "#516d9a"], cityFrontCap: "#43608c",
    office: "#eef3f8"
  };
  // the sun's bloom as a true radial gradient: strong at the disc, bleeding a long way into the sky; ids are
  // per scene (stages coexist in a dissolve)
  function GlowDef(id, rgb, a) {
    return h("radialGradient", { id: id },
      h("stop", { offset: "0", stopColor: "rgba(" + rgb + "," + (a * 1.5).toFixed(3) + ")" }),
      h("stop", { offset: "0.14", stopColor: "rgba(" + rgb + "," + (a * 1.1).toFixed(3) + ")" }),
      h("stop", { offset: "0.34", stopColor: "rgba(" + rgb + "," + (a * 0.5).toFixed(3) + ")" }),
      h("stop", { offset: "0.62", stopColor: "rgba(" + rgb + "," + (a * 0.16).toFixed(3) + ")" }),
      h("stop", { offset: "1", stopColor: "rgba(" + rgb + ",0)" }));
  }
  // vertical haze rising from a ground line (screen-space; per-scene ids)
  function HazeDef(id, k) {
    return h("linearGradient", { id: id, x1: "0", y1: "0", x2: "0", y2: "1" },
      h("stop", { offset: "0", stopColor: "rgba(" + DAY.haze + ",0)" }),
      h("stop", { offset: "0.7", stopColor: "rgba(" + DAY.haze + "," + (k * 0.55).toFixed(3) + ")" }),
      h("stop", { offset: "1", stopColor: "rgba(" + DAY.haze + "," + k.toFixed(3) + ")" }));
  }
  var FPS = 30, WIDTH = 1920, HEIGHT = 1080, DURATION = 900;
  var TIMELINE = { worldDur: 420, transitDur: 300, networkDur: 180, slide1Dur: 18, fade2Dur: 16 };
  var T_WORLD = {
    camRecvX: -200, camLoadX: 1900, panStart: 200, panEnd: 262,
    truckIn: [8, 62], doorOpen: [62, 80], parcels: [82, 168], recvCardIn: 48, recvDataIn: [78, 192],
    // (round 11) the rear doors are shut by the frame each scene holds on (185 and 391). Their closing used to run
    // three and two frames past it (doorClose [172, 188], doorsClose2 [382, 393]), so the hold stopped every door
    // dead a sixth open, left it ajar for the whole hold, and it shut as the truck drove off.
    doorClose: [169, 185], truckDepart: [188, 262],
    shutters: [266, 316], loadParcels: [308, 388], loadCardIn: 296, loadDataIn: [314, 392],
    doorsClose2: [380, 391], departs2: [414, 403, 392], departDur2: 50,
  };
  var T_TRANSIT = { convoyIn: [0, 70], cardIn: 40, chartSweep: [62, 210], countUps: [62, 210] };
  var T_NETWORK = {
    mapIn: [0, 26], prefs: [4, 56], routesDraw: [34, 78], pinPop: 60,
    mapRecede: [86, 112], logo: [96, 126], tagline: [116, 140], stats: [128, 174], holdFrom: 174,
  };
  /* The player's two paces (round 11). hero-glue.js plays every entrance ENTER_RATE (1.2) times as fast as a
     hold, and a scene's clock was simply its frame: so a scene ran a fifth faster while it entered and
     dropped to its own speed in the one frame its hold began. Where fast things are moving at that moment
     it showed as a lurch: in scene 03 the whole road went from 324 to 270 px/s in one frame, in scene 05
     the trucks from 72 to 60 and the plane, rolling out, from 100 to 78.
     (`node evidence/2026-11-17-finale-loop/check/handover-check.mjs round2` measures every scene's.)
     ENTER_PACE is the player's ENTER_RATE: keep the two the same.
     holdSettle: a hold's clock that sets off at the entrance's pace and settles to its own over n frames
     (hold = the frame the hold begins at). After that it is the frame plus a constant. */
  var ENTER_PACE = 1.2;
  function holdSettle(frame, hold, n) {
    var x = frame - hold; if (x <= 0) return frame;
    var u = x / n; return frame + (ENTER_PACE - 1) * (u < 1 ? x - n * (u * u * u - u * u * u * u / 2) : n / 2);
  }
  var easeOutCubic = function (t) { return 1 - Math.pow(1 - t, 3); };
  var easeInOutCubic = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var clamp01 = function (v) { return Math.max(0, Math.min(1, v)); };

  /* ----------------------------------------------- content.ts (verbatim) */
  var CONTENT = {
    brand: {
      nameLat: "Sanpou", nameJp: "三豊運輸", signSub: "物流センター", tagline: "大切な荷物を、きょうも確実に。",
      commitEyebrow: "RELIABLE DELIVERY, ACROSS EVERY REGION",
      commitBody: "関東一円から新潟まで。私たちは半世紀にわたり、一つひとつの荷物を確実に、安全に、時間どおりにお届けしてきました。",
    },
    scenes: {
      receiving: { no: "01 / RECEIVING", jp: "入荷", heading: "お預かりした荷物を、ていねいに検品。" },
      loading: { no: "02 / LOADING", jp: "積込", heading: "行き先ごとに仕分け、車両へ積み込む。" },
      transit: { no: "03 / TRANSIT", jp: "輸送", heading: "3拠点から、決まった時間に。" },
      network: { no: "04 / NETWORK", jp: "配送ネットワーク", heading: "1都6県、そして新潟市へ届ける。" },
    },
    receivingCard: {
      titleJp: "入庫品質", titleLat: "INBOUND QUALITY", ringTarget: 100, ringLabel: "全数検品",
      barHeights: [0.55, 0.7, 0.62, 0.85, 0.78, 1.0], barsLabel: "月次入庫量（直近6ヶ月）",
    },
    fleetCard: {
      titleJp: "車両ラインナップ", titleLat: "FLEET & PAYLOAD",
      rows: [{ label: "軽1BOX", fill: 0.35 }, { label: "2t車", fill: 0.6 }, { label: "4t車", fill: 0.82 }, { label: "13t車", fill: 1.0 }],
    },
    transitCard: {
      titleJp: "運行モニター", titleLat: "OPERATIONS MONITOR", livePill: "稼働中", chartLabel: "輸送量の推移（直近12週）",
      trend: [0.3, 0.38, 0.34, 0.46, 0.52, 0.48, 0.6, 0.66, 0.62, 0.74, 0.82, 0.92],
      onTimeLabel: "定時運行率", onTime: 99.8, routesLabel: "稼働ルート", routes: 24,
    },
    commitStats: [
      { to: 50, suffix: "年", label: "信頼の実績", sub: "YEARS OF SERVICE" },
      { to: 99.8, suffix: "%", label: "定時運行率", sub: "ON-TIME RATE", decimals: 1 },
      { to: 7, suffix: "", label: "都県をカバー", sub: "PREFECTURES" },
      { to: 32, suffix: "台", label: "保有車両", sub: "VEHICLES" },
    ],
  };

  /* expose engine internals; components/scenes are attached below */
  root.JourneyPort = {
    h: h, range: range, interpolate: interpolate, spring: spring, random: random, Easing: Easing,
    COLORS: COLORS, FONTS: FONTS, CONTENT: CONTENT, FPS: FPS, WIDTH: WIDTH, HEIGHT: HEIGHT, DURATION: DURATION,
    TIMELINE: TIMELINE, T_WORLD: T_WORLD, T_TRANSIT: T_TRANSIT, T_NETWORK: T_NETWORK,
    easeOutCubic: easeOutCubic, easeInOutCubic: easeInOutCubic, clamp01: clamp01,
    _components: {}, _scenes: {},
  };

  /* ============================ COMPONENTS ============================ */

  /* ---- Truck.tsx (faces right; anchor rear-bottom of cargo box at 0,96) */
  /* Weight for a driven truck. posAt(f) is its x at frame f. The body pitch (degrees) is its acceleration
     through a damped spring (convolution with the spring's impulse response), so it squats as it pulls away,
     dips its nose as it brakes and rocks back once after stopping; run (0..1) is its speed, for the road
     shake and the exhaust, so neither pops on or off when it starts or stops. */
  var PITCH_TAPS = (function () {
    var w = 0.3, z = 0.45, wd = w * Math.sqrt(1 - z * z), taps = [];
    for (var j = 0; j < 40; j++) taps.push(Math.exp(-z * w * j) * Math.sin(wd * j) / wd);
    return taps;
  })();
  function truckMotion(posAt, f) {
    var n = PITCH_TAPS.length, pos = [];
    for (var j = -1; j <= n; j++) pos.push(posAt(f - j));          // pos[j + 1] = x at frame f - j
    var acc = 0;
    for (var k = 0; k < n; k++) acc += (pos[k] - 2 * pos[k + 1] + pos[k + 2]) * PITCH_TAPS[k];
    var speed = Math.abs(pos[0] - pos[2]) / 2;
    var raw = -0.06 * acc, e2 = Math.exp(2 * raw / 1.6);              // soft limit: 1.6 * tanh(raw / 1.6)
    return { pitch: 1.6 * (e2 - 1) / (e2 + 1), run: clamp01(speed / 3) };
  }

  /* ---- The truck, round 4 (2026-11-15): drawn again from a blank page ----
     A Japanese medium-duty cab-over dry van in ONE straight-on side elevation, facing right.
     Local units. The rear plane of the cargo box is x 0, the caller's y is local y 96, the tyres stand on
     y 98, the box is 0..122 x 8..74 with its floor at y 71, the front bumper ends at x 177.6.
     Back to front: the contact shadow, the exhaust, the chassis, the two wheels, then the body (under-body
     gear, the box, the rear door leaf, the cab). The body bobs and pitches as one; the wheels never do.
     Two small things ride on the same props: the cab nods a little further than the box on `pitch` (it sits
     on its own mounts, hinged at the front), and the mud flaps trail back with `run`.
     The lettering (owner, 2026-11-14): 三豊運輸 is the big line, the roman name the small line under it.
     Everything static is built once and shared by every truck; the node list has the same shape on every
     frame. No refrigeration unit, no badge, no aerial, no number plate, nobody in the cab. */
  DAY.truckBoxLit = "#ffffff";      // the box: edges that catch the sun
  DAY.truckBoxShade = "#d5dfee";    // the box: white in shade (periwinkle)
  DAY.truckBoxSeam = "#c3cfe3";     // the box: seams between its frame and its panel
  DAY.truckAlu = "#e4eaf3";         // aluminium rails, posts and side guards
  DAY.truckDoor = "#eaeff6";        // rear door panel, seen when it swings open
  DAY.truckSteel = "#8496b0";       // wheels, tank, lock rods
  DAY.truckSteelLit = "#b9c5d6";
  DAY.truckSteelShade = "#55657f";
  DAY.truckCab = "#28395a";         // the cab: navy
  DAY.truckCabLit = "#46608f";
  DAY.truckCabShade = "#1c2a45";
  DAY.truckSeam = "#101b30";        // door seams on the navy
  DAY.truckFrame = "#1c2840";       // chassis, fenders, mirror
  DAY.truckFrameLit = "#2f3e5b";
  DAY.truckTyre = "#151f31";
  DAY.truckTyreLit = "#2b3a52";
  DAY.truckGlass = "#9dbddc";       // glass reflecting the sky
  DAY.truckGlassLit = "#d3e5f5";
  DAY.truckGlassShade = "#6f90b6";  // the seat back seen through it, and glass under the visor
  DAY.truckBumper = "#8a9bb5";      // the bumper: painted steel
  DAY.truckBumperLit = "#bcc8d9";
  DAY.truckBumperShade = "#5a6b87";
  DAY.truckLens = "#f1f5fa";
  DAY.truckExhaust = "#edf2f8";
  DAY.truckShadow = "rgba(10,20,36,0.28)"; // one level shape on the road
  DAY.parcelShade = "#dbe4f1";
  DAY.parcelTapeShade = "#c8523a";

  // a band between two radii, from angle a0 to a1 (degrees, clockwise on screen, 0 = right, -90 = up)
  function arcBand(cx, cy, r0, r1, a0, a1) {
    var q = function (r, a) { var t = a * Math.PI / 180; return (cx + r * Math.cos(t)).toFixed(2) + "," + (cy + r * Math.sin(t)).toFixed(2); };
    var big = a1 - a0 > 180 ? 1 : 0;
    return "M" + q(r1, a0) + " A" + r1 + "," + r1 + " 0 " + big + " 1 " + q(r1, a1) + " L" + q(r0, a1) + " A" + r0 + "," + r0 + " 0 " + big + " 0 " + q(r0, a0) + " Z";
  }
  var TRUCK_WHEELS = [50, 148], TRUCK_WHEEL_R = 11;   // rear (twin tyres: a dished rim), front
  var _truckArt = null;
  function truckArt() {
    if (_truckArt) return _truckArt;
    var ink = COLORS.ink, D = DAY;
    var n2 = function (v) { return Math.round(v * 100) / 100; };
    // a level rectangle as path data, its corners rounded by r
    var rd = function (x, y, w, hh, r) {
      if (!r) return "M" + x + "," + y + "h" + w + "v" + hh + "h" + (-w) + "z";
      var c = "a" + r + "," + r + " 0 0 1 ";
      return "M" + n2(x + r) + "," + y + "h" + n2(w - 2 * r) + c + r + "," + r + "v" + n2(hh - 2 * r) + c + (-r) + "," + r + "h" + n2(2 * r - w) + c + (-r) + "," + (-r) + "v" + n2(2 * r - hh) + c + r + "," + (-r) + "z";
    };
    var F = function (fill, d) { return h("path", { d: d, fill: fill }); };                                  // one colour, many shapes
    var FO = function (fill, d, w) { return h("path", { d: d, fill: fill, stroke: ink, strokeWidth: w, strokeLinejoin: "round" }); };
    var O = function (d, w) { return h("path", { d: d, fill: "none", stroke: ink, strokeWidth: w, strokeLinejoin: "round", strokeLinecap: "round" }); };
    var ring = function (rad, r, n, a0) { var d = ""; for (var i = 0; i < n; i++) { var a = (a0 || 0) + i * 2 * Math.PI / n, cx = Math.cos(a) * rad, cy = Math.sin(a) * rad; d += "M" + (cx - r).toFixed(2) + "," + cy.toFixed(2) + "a" + r + "," + r + " 0 1 0 " + (2 * r) + ",0a" + r + "," + r + " 0 1 0 " + (-2 * r) + ",0"; } return d; };
    var art = {};

    // the contact shadow: one level bar on the road, a little toward the side away from the sun
    art.shadow = F(D.truckShadow, "M-4,96H173a2.4,2.4 0 0 1 0,4.8H-4a2.4,2.4 0 0 1 0,-4.8z");

    // behind the wheels: the chassis rail, the under-run bar's bracket, the gearbox under the cab's back, the exhaust
    art.back = [
      F(D.truckFrame, rd(-1.5, 77, 131, 5.2, 1) + rd(0.8, 81, 2.4, 4.6) + rd(117, 80, 20, 9.4, 2) + "M36.8,87 A13.2,13.2 0 0 1 63.2,87 Z M134.6,87 A13.4,13.4 0 0 1 161.4,87 Z"),   // and the dark of the two wheel housings
      F(D.truckSteelShade, rd(16, 85.6, 21, 3, 1.5)),
      F(D.truckSteel, rd(12.4, 85, 5.6, 4.2, 1.2))
    ];

    // the wheels. Per axle: the tyre with the crescent of light on its shoulder and the rim's lip (shared),
    // the wheel's face, the turning hand holes, the hub. Rear: twin tyres, so the face sits deep in the rim.
    art.tyre = [
      h("circle", { r: TRUCK_WHEEL_R, fill: D.truckTyre }),
      F(D.truckTyreLit, arcBand(0, 0, 8.3, 10.1, -84, 6)),
      h("circle", { r: 7, fill: D.truckSteelLit })
    ];
    art.face = [
      [h("circle", { r: 5.9, fill: D.truckSteelShade }), F(D.truckSteel, arcBand(0, 0, 4.3, 5.9, 80, 190)), h("circle", { r: 4.3, fill: D.truckSteel })],
      [h("circle", { r: 5.9, fill: D.truckSteel })]
    ];
    art.holes = [F(D.truckFrame, ring(3.05, 0.8, 5, 0.3)), F(D.truckFrame, ring(4.2, 1.05, 5, 0))];
    art.hub = [
      [h("circle", { r: 1.9, fill: D.truckSteelLit }), h("circle", { r: 0.9, fill: D.truckSteelShade })],
      [h("circle", { r: 2.8, fill: D.truckSteelShade }), h("circle", { r: 1.9, fill: D.truckSteelLit })]
    ];

    // the mud flaps hang behind each wheel (each in its own group: they trail back at speed)
    art.flap = [F(D.truckTyre, rd(34.2, 85.6, 3.2, 8.8, 0.8)), F(D.truckTyre, rd(133, 79.6, 3.2, 14, 0.8))];

    // the body, part 1: the gear under the floor, then the cargo box
    var box = "M0,10 Q0,8 2,8 L116.5,8 Q122,8 122,13.5 L122,72 Q122,74 120,74 L2,74 Q0,74 0,72 Z";
    art.frontA = [
      F(D.truckFrame, "M34.2,87 A15.8,15.8 0 0 1 65.8,87 L63.2,87 A13.2,13.2 0 0 0 36.8,87 Z" + rd(69.6, 77, 2, 13) + rd(83.4, 77, 2, 13) + rd(122.5, 29.5, 5.2, 48)),   // rear mudguard, side guard stays, the dark gap behind the cab
      F(D.truckAlu, rd(65.5, 80.2, 23.5, 2.7, 1.2) + rd(65.5, 86.4, 23.5, 2.7, 1.2)),                         // side guard rails
      h("rect", { x: 91.4, y: 79.2, width: 11.6, height: 11.6, rx: 1.4, fill: D.truckFrameLit, stroke: ink, strokeWidth: 1.3 }),   // battery box
      F(D.truckSteelLit, rd(95.6, 81.2, 3.2, 2.2, 0.6)),                                                      // its latch
      h("rect", { x: 105.6, y: 78.6, width: 21.6, height: 12.6, rx: 3, fill: D.truckSteel, stroke: ink, strokeWidth: 1.3 }),      // fuel tank
      F(D.truckSteelLit, rd(106.6, 79.3, 19.6, 3.2, 1.6)),                                                    // its top in the sun
      F(D.truckSteelShade, rd(107, 87.6, 18.8, 2.9, 1.4)),
      F(D.truckFrame, rd(110, 78, 2.2, 13.8) + rd(120.2, 78, 2.2, 13.8)),                                     // tank straps
      F(D.truckFrameLit, rd(1.5, 74, 121, 3.2)),                                                              // the body's sub-frame
      F(D.marker, rd(8, 74.5, 5, 2.4, 1) + rd(60, 74.5, 5, 2.4, 1) + rd(110, 74.5, 5, 2.4, 1)),               // side marker lamps
      // the box
      F(D.truckBox, box),
      F(D.truckAlu, "M0,10 Q0,8 2,8 L116.5,8 Q122,8 122,13.5 L122,72 Q122,74 120,74 L117.6,74 L117.6,13.8 Q117.6,11.8 115.6,11.8 L0,11.8 Z" + rd(0, 70.6, 117.6, 3.4)),   // top rail and front corner post in one piece, bottom rail
      F(D.truckBoxShade, rd(4.6, 11.8, 113, 1.8) + rd(1.3, 11.8, 3.3, 58.8)),                                 // shade under the top rail; the rear frame, away from the sun
      F(D.truckBoxLit, rd(2, 9.3, 113.6, 1.4) + rd(119.2, 15.4, 1.5, 55)),                                    // the rail's top and the post's sunny edge
      F(D.truckBoxSeam, rd(4.6, 13.6, 1.3, 57) + rd(116.3, 13.6, 1.3, 57)),                                   // where the panel meets the rear frame and the corner post
      F(COLORS.verm, rd(5.9, 58, 110.4, 7)),                                                                  // the one stripe
      h("text", { x: 14, y: 38.4, fontFamily: FONTS.jp, fontSize: 19, fontWeight: 800, fill: ink, letterSpacing: 1.8, style: { textRendering: "geometricPrecision" } }, CONTENT.brand.nameJp),
      h("text", { x: 14.9, y: 50.4, fontFamily: FONTS.lat, fontSize: 7, fontWeight: 700, fill: D.truckCab, letterSpacing: 3.6, style: { textRendering: "geometricPrecision" } }, CONTENT.brand.nameLat.toUpperCase()),
      O(box, 2.6),
      F(D.truckSteel, rd(-1.7, 16, 3, 5.4, 0.6) + rd(-1.7, 38.3, 3, 5.4, 0.6) + rd(-1.7, 60.6, 3, 5.4, 0.6)),  // rear door hinges, seen edge-on
      // rear end: tail lamp and the end of the under-run bar
      h("rect", { x: -1.9, y: 75.6, width: 3.8, height: 6.6, rx: 1, fill: COLORS.verm, stroke: ink, strokeWidth: 1.2 }),
      F(D.truckBumperShade, rd(-3.2, 83.4, 7.8, 3.4, 1))
    ];

    // the near rear door, drawn fully open (hinge at x 0, reaching 24 to the right) and flipped behind the box by its group
    art.door = [
      h("rect", { x: 0, y: 12.8, width: 24, height: 58.6, rx: 1.2, fill: D.truckDoor, stroke: ink, strokeWidth: 1.6 }),
      F(D.truckBoxShade, rd(0.8, 13.6, 22.4, 2.2) + rd(0.8, 68.4, 22.4, 2.2)),                                 // its top and bottom rails
      F(D.truckSteel, rd(6.6, 13.6, 2, 57) + rd(15.4, 13.6, 2, 57)),                                          // lock rods
      F(D.truckFrame, rd(5.2, 44.6, 5.6, 2.8, 1.3) + rd(14, 44.6, 5.6, 2.8, 1.3) + rd(5.6, 15.4, 4, 2.2) + rd(14.4, 15.4, 4, 2.2) + rd(5.6, 66.6, 4, 2.2) + rd(14.4, 66.6, 4, 2.2)),   // their handles and keepers
      F(D.truckSteelShade, rd(0.8, 17.6, 4.6, 2.4) + rd(0.8, 39.9, 4.6, 2.4) + rd(0.8, 62.2, 4.6, 2.4))        // hinge straps
    ];

    // the body, part 2: the cab and everything on it
    var shell = "M127,80 L127,30.6 Q127,27.5 130.1,27.5 L163.2,27.5 Q165.9,27.5 166.7,29.9 L173.3,51 Q174.9,52 174.9,54.6 L174.9,77.6 Q174.9,80 172.5,80 L159.66,80 A13.6,13.6 0 0 0 136.34,80 Z";
    var glass = "M141.2,34.2 Q141.2,32.6 142.8,32.6 L160.4,32.6 L167.1,54 L157,54 L153.2,50 L142.8,50 Q141.2,50 141.2,48.4 Z";
    var bumper = "M166.8,68.8 Q166.8,67 168.6,67 L175.8,67 Q177.6,67 177.6,68.8 L177.6,78.2 L174.4,83.6 L168.6,83.6 Q166.8,83.6 166.8,81.8 Z";
    art.cab = [
      F(D.truckCab, shell),
      F(D.truckCabLit, rd(129, 28.7, 34.2, 1.5)),                                                             // the roof's edge in the sun
      F(D.truckCabShade, rd(128.2, 30.4, 2.3, 48.4) + "M130.5,66 H173.7 V78.8 H158.85 A13.6,13.6 0 0 0 137.15,78.8 H130.5 Z"),   // the back wall; the lower body, turned under
      F(D.truckFrame, arcBand(148, 87, 13.3, 16.2, -153, -27)),                                               // wheel-arch flare
      F(D.truckGlass, glass + "M163.9,32.4 L167.5,32.4 L173.05,50.2 L169.45,50.2 Z"),                         // door glass; the windscreen, seen from its edge
      F(D.truckGlassLit, "M149.4,32.6 L155.2,32.6 L149.6,50 L143.8,50 Z M165.5,37.6 L169.1,37.6 L171.4,45 L167.8,45 Z"),
      F(D.truckGlassShade, rd(145, 40, 7, 10, 1.6) + "M163.9,32.4 L167.5,32.4 L168.25,34.8 L164.65,34.8 Z"),  // the seat back; glass in the visor's shade
      h("path", { d: glass + "M157,32.6 L157,54", fill: "none", stroke: ink, strokeWidth: 1.5, strokeLinejoin: "round" }),
      h("path", { d: "M138,30.2 L138,72.76 A17.4,17.4 0 0 1 161.2,75.6 L170,75.6 L170,55.6", fill: "none", stroke: D.truckSeam, strokeWidth: 1.5, strokeLinejoin: "round" }),   // door seam
      F(ink, rd(140.3, 56.6, 2.6, 7.6, 1.3) + rd(130.8, 38.2, 3.3, 1.7) + rd(130.8, 50.6, 3.3, 1.7)),         // door handle, grab-handle mounts
      F(D.truckSteelLit, rd(131.5, 37, 1.9, 16.4, 0.95)),                                                     // grab handle
      O(shell, 2.4),
      FO(D.truckCabLit, "M158.2,25.3 L171.8,29.1 Q173,29.5 172.7,30.7 L172.3,32.5 L166,31.5 L158.2,28.7 Z", 1.5),   // the visor
      // lamps, step, bumper
      h("rect", { x: 170.8, y: 56, width: 4.8, height: 10, rx: 1.3, fill: D.truckLens, stroke: ink, strokeWidth: 1.2 }),   // the lamp cluster: head lamp
      F(D.marker, rd(171.4, 56.6, 3.6, 2.8, 0.7)),                                                            // and turn signal
      F(ink, rd(160.2, 77, 7.4, 6.6, 1)),                                                                     // the step
      F(D.truckSteelLit, rd(160.8, 80.6, 6, 1.8)),                                                            // its tread
      FO(D.truckBumper, bumper, 1.6),
      F(D.truckBumperLit, rd(167.6, 67.8, 9.2, 2.3, 1)),
      F(D.truckBumperShade, "M167.6,79.2 H176.2 L174,82.8 H168.6 Q167.6,82.8 167.6,81.8 Z"),
      h("rect", { x: 171.4, y: 72.2, width: 4.2, height: 3.6, rx: 0.9, fill: D.truckLens, stroke: ink, strokeWidth: 1.1 }),   // fog lamp
      // the mirror on its stays, and the small round one under it
      O("M167.9,33.4 L174.6,34 M173.2,50 L174.6,50", 1.5),
      h("rect", { x: 174.2, y: 32, width: 4, height: 14.6, rx: 1.6, fill: D.truckFrame, stroke: ink, strokeWidth: 1.3 }),
      F(D.truckGlass, rd(174.9, 33.6, 1.5, 11.4, 0.7)),
      h("circle", { cx: 176.3, cy: 50.2, r: 2, fill: D.truckFrame, stroke: ink, strokeWidth: 1.2 })
    ];
    return _truckArt = art;
  }
  function Truck(p) {
    var x = p.x, y = p.y, scale = p.scale == null ? 1 : p.scale, distance = p.distance || 0,
      doorOpen = p.doorOpen || 0, bob = p.bob || 0, opacity = p.opacity == null ? 1 : p.opacity, moving = !!p.moving;
    var pitch = p.pitch || 0, run = p.run == null ? (moving ? 1 : 0) : p.run, time = p.time;
    var art = truckArt();
    var rot = (((distance / scale) / TRUCK_WHEEL_R) * (180 / Math.PI)) % 360;
    // the near rear door swings out on its hinge to just past square: what shows is its width seen from the side
    var k = Math.max(0, Math.min(1, doorOpen)), e = k * k * (3 - 2 * k), swing = Math.sin(e * 100 * Math.PI / 180);
    var body = "translate(0, " + bob + ") rotate(" + pitch.toFixed(3) + " 92 80)";
    // the cab sits on its own mounts, hinged at the front: it nods a little further than the box
    var nod = "rotate(" + (pitch * 0.45).toFixed(3) + " 169 80)";
    // the mud flaps hang square when the truck stands and trail back as it runs
    var trail = (run * 6).toFixed(2);
    // exhaust from the pipe under the rear overhang: two puffs paced by the road while driving, two slow
    // wisps paced by the clock while standing; each one swells in and thins out, so none pops on or off
    var idle = time == null ? 0 : 1 - run;
    var puff = function (kk, drive) {
      var a = Math.min(kk * 5, 1) * (1 - kk);
      return drive
        ? h("circle", { cx: (12 - kk * 32).toFixed(2), cy: (87 - kk * 15).toFixed(2), r: (1.8 + kk * 5).toFixed(2), fill: DAY.truckExhaust, opacity: (a * 0.62 * run).toFixed(3) })
        : h("circle", { cx: (12 - kk * 27 - Math.sin(kk * 5) * 1.2).toFixed(2), cy: (87 - kk * kk * 25).toFixed(2), r: (1.4 + kk * 3.8).toFixed(2), fill: DAY.truckExhaust, opacity: (a * 0.7 * idle).toFixed(3) });
    };
    var frac = function (v) { return v - Math.floor(v); };
    return h("g", { transform: "translate(" + x + ", " + y + ") scale(" + scale + ") translate(0, -96)", opacity: opacity },
      art.shadow,
      h("g", null,
        puff(frac(distance / 90), true), puff(frac(distance / 90 + 0.5), true),
        puff(frac((time || 0) * 0.36), false), puff(frac((time || 0) * 0.36 + 0.5), false)),
      h("g", { transform: body }, art.back),
      TRUCK_WHEELS.map(function (cx, i) {
        return h("g", { transform: "translate(" + cx + ", 87)" },
          art.tyre, art.face[i],
          h("g", { transform: "rotate(" + rot.toFixed(2) + ")" }, art.holes[i]),
          art.hub[i]);
      }),
      h("g", { transform: body },
        h("g", { transform: "rotate(" + trail + " 35.8 86)" }, art.flap[0]),
        h("g", { transform: "rotate(" + trail + " 134.6 79.8)" }, art.flap[1]),
        art.frontA,
        h("rect", { x: 1.3, y: 12.6, width: 2.4, height: 58.8, fill: COLORS.recessed, opacity: e.toFixed(3) }),
        h("g", { transform: "scale(" + (-Math.max(swing, 0.001)).toFixed(4) + ", 1)", opacity: Math.min(1, e * 12).toFixed(3) }, art.door),
        h("g", { transform: nod }, art.cab))
    );
  }
  /* ---- Parcel (bottom-centre anchor): a carton with its tape, a hand hole, a label and "this way up" ---- */
  var _parcelArt = {};
  function parcelArt(size) {
    if (_parcelArt[size]) return _parcelArt[size];
    var w = size, hh = size * 0.88, ink = COLORS.ink, tw = Math.max(5, w * 0.115);
    var up = function (ax) { var y0 = hh * 0.9, y1 = hh * 0.62, a = w * 0.05; return "M" + ax + "," + y0 + " L" + ax + "," + y1 + " M" + (ax - a) + "," + (y1 + a) + " L" + ax + "," + y1 + " L" + (ax + a) + "," + (y1 + a); };
    return _parcelArt[size] = h("g", { transform: "translate(" + (-w / 2) + ", " + (-hh) + ")" },
      h("rect", { x: 0, y: 0, width: w, height: hh, rx: 2, fill: COLORS.paper }),
      h("rect", { x: 0, y: 0, width: w, height: hh * 0.14, rx: 2, fill: COLORS.white }),                    // top edge in the sun
      // flat 2D (owner, 2026-11-14): the carton is one face; the shaded strip down its left side is gone
      h("rect", { x: w * 0.19, y: hh * 0.24, width: w * 0.2, height: hh * 0.1, rx: hh * 0.05, fill: COLORS.inkSoft }),   // hand hole
      h("path", { d: up(w * 0.23) + up(w * 0.35), fill: "none", stroke: ink, strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round", opacity: 0.45 }),
      h("rect", { x: w / 2 - tw / 2, y: 0, width: tw, height: hh, fill: COLORS.verm }),                     // tape over the seam
      h("rect", { x: w / 2 - tw / 2, y: 0, width: tw * 0.28, height: hh, fill: DAY.parcelTapeShade }),
      h("rect", { x: w * 0.62, y: hh * 0.5, width: w * 0.3, height: hh * 0.38, rx: 1.5, fill: COLORS.white, stroke: "rgba(16,31,54,0.5)", strokeWidth: 1.2 }),   // label
      h("rect", { x: w * 0.655, y: hh * 0.565, width: w * 0.2, height: 2.6, fill: ink, opacity: 0.6 }),
      h("rect", { x: w * 0.655, y: hh * 0.66, width: w * 0.13, height: 2.6, fill: ink, opacity: 0.35 }),
      h("rect", { x: w * 0.655, y: hh * 0.75, width: w * 0.23, height: hh * 0.08, fill: ink, opacity: 0.8 }),
      h("rect", { x: 0, y: 0, width: w, height: hh, rx: 2, fill: "none", stroke: ink, strokeWidth: 2.2 })
    );
  }

  /* ---- scenery.tsx ---- */
  var SUPPLIER_W = 364;
  /* The supplier's building, round 3, flat: a modern office-and-dock unit drawn as ONE straight-on elevation.
     SUPPLIER_W is the width of the part of its front that is measured from the right end (the ground line
     and the right end are where they always were, so the truck meets it as before); the office front runs
     32 units further left, over the width its return face used to take. A point of the building at local x
     stands in the world at SUPPLIER_X + (x - 24) * scale.
     Colours: blue-grey for a third party's building. Every surface has a base and a shade (the base pushed
     toward navy) for the strip of shade under whatever overhangs it; pale aluminium carries the light. */
  DAY.supInk = "#26344f";                                                              // the outline
  DAY.supWall = "#abbdd9"; DAY.supWallShade = "#889fc4";                               // the hall: metal sandwich panels
  DAY.supJoint = "#96abcd"; DAY.supJointShade = "#768eb6";                             // their joints
  DAY.supBand = "#6d87b3"; DAY.supBandShade = "#59729f";                               // the hall's top band of panels
  DAY.supPod = "#6d87b3"; DAY.supPodShade = "#59729f";                                 // the office part: slate panels
  DAY.supPodJoint = "#5f79a6"; DAY.supPodJointShade = "#4d6692";
  DAY.supPlinth = "#4c628b"; DAY.supPlinthLight = "#677ea6"; DAY.supPlinthShade = "#3f547b";   // base course
  DAY.supAlu = "#e6edf6"; DAY.supAluLit = "#fafcfe"; DAY.supAluShade = "#c4d0e3";              // copings, sills, sun shades, canopies
  DAY.supFrame = "#3f5479"; DAY.supFrameShade = "#34476b";                                    // window and door frames
  DAY.supGlass = "#c9def2"; DAY.supGlassHi = "#ecf5fd"; DAY.supGlassIn = "#b4cce7"; DAY.supGlassShade = "#a3bedd";          // glass, sky in it, what stands behind it, glass in shade
  DAY.supWarmHi = "#ffeabf"; DAY.supWarmIn = "#f6cd84"; DAY.supWarmShade = "#f0c275";
  DAY.supBlind = "#eef3f9"; DAY.supBlindFold = "#dae3ef"; DAY.supBlindShade = "#cdd8e7";
  DAY.supPlate = "#eef3f9"; DAY.supPlateShade = "#ccd8e9"; DAY.supBar1 = "#5a739e"; DAY.supBar1Shade = "#4a628c"; DAY.supBar2 = "#9bafcb"; DAY.supBar2Shade = "#8499b8";
  DAY.supSteel = "#d3dcea"; DAY.supSteelLine = "#b8c5da"; DAY.supSteelShade = "#b1bed4"; DAY.supSteelLineShade = "#9aaac4";
  DAY.supSteelBar = "#8fa1bd"; DAY.supSteelBarShade = "#7a8dab";
  DAY.supDoor = "#566f9b"; DAY.supDoorShade = "#475f8a";
  DAY.supCanopyUnder = "#2c3d5e";
  DAY.supDock = "#7d92b5"; DAY.supRubber = "#1a2434";
  DAY.supInside = "#3a4e75"; DAY.supInsideFloor = "#5b7199"; DAY.supInsideStock = "#6c83aa"; DAY.supInsidePale = "#aebcd2";
  DAY.supSafety = "#f2c14e";
  DAY.supPallet = "#4f73b3"; DAY.supPalletDark = "#35508a";
  DAY.supCarton = "#d9dfe8"; DAY.supCartonTop = "#eef2f7"; DAY.supCartonTape = "#a9b5c8"; DAY.supPaperShade = "#dfe6ef";
  DAY.supGroundShade = "#a9b1bc";

  // the working dock (round 3): inside the open door, and the supplier's own forklift
  DAY.supIn = "#566b93"; DAY.supInDeep = "#3a4e75";                                    // the back wall in cool shade; deeper under the door head
  DAY.supInFloorLit = "#dfe6f0"; DAY.supInFloor = "#93a5c2";                           // the floor: where the sun falls in, and in the forklift's own shade
  DAY.supInRack = "#394b70"; DAY.supInRackNear = "#26344f";                            // racking in silhouette; the working rack by the door
  DAY.supInStock = "#93a5c4"; DAY.supInStockLit = "#b7c5db";                           // stock on the far racks, seen in shade
  DAY.supFkBody = "#b4c4dd"; DAY.supFkTrim = "#3f5479";                                // the forklift: blue-grey, slate
  DAY.supFkGlass = "#26344f"; DAY.supFkGlassHi = "#4c628b";                            // its cab: dark glass
  DAY.supFkMast = "#4c628b"; DAY.supFkMastLit = "#9bafcb"; DAY.supFkFork = "#1c2840";
  // A polygon clipped to a box, and a polygon as path data (the glass sheens here and the city's glazing use them).
  function _clipPoly(poly, x0, y0, x1, y1) {
    function cut(pts, inside, isect) {
      var o = [];
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length], ia = inside(a), ib = inside(b);
        if (ia) o.push(a);
        if (ia !== ib) o.push(isect(a, b));
      }
      return o;
    }
    function ix(X) { return function (a, b) { return [X, a[1] + (b[1] - a[1]) * (X - a[0]) / (b[0] - a[0])]; }; }
    function iy(Y) { return function (a, b) { return [a[0] + (b[0] - a[0]) * (Y - a[1]) / (b[1] - a[1]), Y]; }; }
    var q = cut(poly, function (v) { return v[0] >= x0; }, ix(x0));
    if (q.length) q = cut(q, function (v) { return v[0] <= x1; }, ix(x1));
    if (q.length) q = cut(q, function (v) { return v[1] >= y0; }, iy(y0));
    if (q.length) q = cut(q, function (v) { return v[1] <= y1; }, iy(y1));
    return q;
  }
  function _polyD(q) {
    if (q.length < 3) return "";
    var d = "";
    for (var i = 0; i < q.length; i++) d += (i ? "L" : "M") + Math.round(q[i][0] * 10) / 10 + "," + Math.round(q[i][1] * 10) / 10;
    return d + "Z";
  }

  /* Local units (x 1.9 on screen), ground at y 278. The front runs x -32..W; every edge of the building is
     vertical or horizontal and there is one face.
     Two rectangles under level flat roofs with nothing on them, standing side by side: on the left the
     office part, taller, in tall slate panels set out on the module of its glazing (a ribbon of five panes
     under a slim sun shade, a strip of three below); on the right the dock hall, lower, in broad horizontal
     bands of light metal panel under one darker band, with a slim canopy hung over the dock. A darker base
     course runs under both.
     Light, top right, shows three ways only: the flat tones themselves, a lighter top edge on what catches
     it (copings, sills, the canopies), and a level strip of shade straight under whatever stands proud
     (copings, sun shades, sills, canopies, the name plate); the strip takes each material it crosses exactly
     one tone down.
     The dock is open and at work. The door stands at street level with its shutter rolled up; the inside is
     drawn behind it (cool shade, racking in silhouette, the sun on the floor as one flat band); the
     supplier's forklift works the rack just inside; a roller conveyor on legs runs out of the door, along
     the front, to where the truck's rear stands, its rollers at the height of the truck's floor.
     Everything that stands still is built once, in two cached groups: what is behind the forklift, and what
     is in front of it (the working rack's frame, the foot of the shutter, the conveyor). SupplierBuilding()
     puts the forklift between the two on the ambient clock. */
  var SUP_FORK = 0.86;       // the forklift is drawn in its own units, this many of the building's (Sanpou's is 1.12: this one stands inside)
  var _supMemo = {};
  function supplierArt(x, y, scale) {
    var mk = x + "|" + y + "|" + scale;
    if (_supMemo[mk]) return _supMemo[mk];
    var D = DAY, INK = D.supInk, out = [], front = [];
    var G = 278, W = SUPPLIER_W, OX = W - 340;             // ground; the front's right end; where SUPPLIER_X falls
    var XL = -32, PW = 150, PT = 22, HT = 56, CAP = 6, BC = 262;   // the front's left end; where the two parts meet; office top; hall top; coping height; base course top
    var WY = 94, WH = 54, FW = 1.6;                        // upper windows: head, height; frame width
    var RX = -20, RW = 158, MOD = (RW - FW) / 5;           // the ribbon: left end, width; one pane plus one frame = the office's panel module
    var BAND = 82;                                         // foot of the hall's top band of darker panels
    var LINE = Math.round(22 / scale) / 10;                // loose objects carry the parcels' ink line (2.2 px on screen)
    function r1(v) { return Math.round(v * 10) / 10; }
    function R(rx0, ry0, w, hh, fill, rr) { return h("rect", { x: r1(rx0), y: r1(ry0), width: r1(w), height: r1(hh), rx: rr, fill: fill }); }
    function rd(rx0, ry0, w, hh) { return "M" + r1(rx0) + "," + r1(ry0) + "h" + r1(w) + "v" + r1(hh) + "h" + r1(-w) + "z"; }
    function fill(list, d, colour) { if (d) list.push(h("path", { d: d, fill: colour })); }

    // the strips of shade, each a level rectangle straight under what throws it: [x, y, width, height]
    var SH = [
      [XL, PT + CAP, PW - XL, 3.4], [PW, HT + CAP, W - PW, 3.4],        // under the two copings
      [RX, WY, RW, 6],                                                  // under the sun shade over the ribbon
      [RX - 2, WY + WH + 3, RW + 4, 2.8],                               // under its sill
      [238, WY, 84, 6], [236, WY + WH + 3, 88, 2.8],                    // the same pair at the window over the dock
      [RX - 1.5, 215, 3 * MOD + FW + 3, 2.8],                           // under the low strip window's sill
      [204, 174, 158, 7],                                               // under the dock canopy
      [158, 209, 46, 5.5],                                              // under the door canopy
      [-16, 66, 88, 2.6],                                               // under the name plate
      [162, 129, 38, 2.6]                                               // under the louvre's sill
    ];
    function castD(x0, y0, x1, y1) {
      var d = "";
      for (var i = 0; i < SH.length; i++) {
        var s = SH[i], ax = Math.max(x0, s[0]), ay = Math.max(y0, s[1]), bx = Math.min(x1, s[0] + s[2]), by = Math.min(y1, s[1] + s[3]);
        if (bx - ax > 0.05 && by - ay > 0.05) d += rd(ax, ay, bx - ax, by - ay);
      }
      return d;
    }
    // flat surfaces of one material, and whatever shade falls on them
    function tone(list, rects, colour, shade) {
      var d = "", s = "";
      rects.forEach(function (q) { d += rd(q[0], q[1], q[2], q[3]); s += castD(q[0], q[1], q[0] + q[2], q[1] + q[3]); });
      fill(list, d, colour); fill(list, s, shade);
    }
    /* glazing: n panes in a thin frame. Per pane: warm (a lit room), inside (what stands behind the glass, as
       [from, to, height] along the foot of the pane), hi (sky in the glass, as [offset, width, lean]: every pane
       gets its own), blind (how far a roller blind is down). The window head shades the top of each pane. */
    function glaze(list, gx, gy, w, hh, n, spec) {
      var pw = (w - FW * (n + 1)) / n, y0 = gy + FW, ph = hh - 2 * FW, y1 = y0 + ph;
      var warm = "", dark = "", wdark = "", hi = "", whi = "", shade = "", wshade = "", blind = "", fold = "", bshade = "", frame = [[gx, gy, w, FW], [gx, gy + hh - FW, w, FW]];
      for (var i = 0; i <= n; i++) frame.push([gx + i * (pw + FW), gy + FW, FW, ph]);
      for (i = 0; i < n; i++) {
        var s = spec[i] || {}, px = gx + FW + i * (pw + FW), px1 = px + pw, k, a, d;
        if (s.warm) warm += rd(px, y0, pw, ph);
        for (k = 0; s.inside && k < s.inside.length; k++) { a = s.inside[k]; d = rd(px + a[0] * pw, y1 - a[2], (a[1] - a[0]) * pw, a[2]); if (s.warm) wdark += d; else dark += d; }
        for (k = 0; s.hi && k < s.hi.length; k++) {
          a = s.hi[k]; var lean = ph * (a[2] == null ? 0.7 : a[2]);
          d = _polyD(_clipPoly([[px + a[0], y0], [px + a[0] + a[1], y0], [px + a[0] + a[1] - lean, y1], [px + a[0] - lean, y1]], px, y0, px1, y1));
          if (s.warm) whi += d; else hi += d;
        }
        d = castD(px, y0 + 2.2, px1, y1) + rd(px, y0, pw, 2.2);
        if (s.warm) wshade += d; else shade += d;
        if (s.blind) {
          blind += rd(px, y0, pw, s.blind);
          for (k = 8; k < s.blind - 4; k += 8) fold += rd(px, y0 + k, pw, 1.4);
          fold += rd(px, y0 + s.blind - 2.4, pw, 2.4);
          bshade += castD(px, y0 + 2.2, px1, y0 + s.blind) + rd(px, y0, pw, 2.2);
        }
      }
      list.push(R(gx, gy, w, hh, D.supGlass));
      fill(list, warm, D.warm); fill(list, dark, D.supGlassIn); fill(list, wdark, D.supWarmIn);
      fill(list, hi, D.supGlassHi); fill(list, whi, D.supWarmHi);
      fill(list, shade, D.supGlassShade); fill(list, wshade, D.supWarmShade);
      fill(list, blind, D.supBlind); fill(list, fold, D.supBlindFold); fill(list, bshade, D.supBlindShade);
      tone(list, frame, D.supFrame, D.supFrameShade);
    }
    // the pale aluminium surround of an upper window: a sun shade over it, a sill under it, a slim cheek each side
    function surround(gx, w) {
      fill(out, rd(gx - 2, WY - 4, w + 4, 4) + rd(gx - 2, WY + WH, w + 4, 3) + rd(gx - 2, WY, 2, WH) + rd(gx + w, WY, 2, WH), D.supAlu);
      out.push(R(gx - 2, WY - 4, w + 4, 1.4, D.supAluLit));
    }
    function carton(list, cx0, cy0, w, hh) {                                              // a plain carton: its top edge in the sun, a strip of tape
      list.push(h("rect", { x: cx0, y: cy0, width: w, height: hh, rx: 0.8, fill: D.supCarton, stroke: COLORS.ink, strokeWidth: LINE }));
      list.push(R(cx0 + LINE / 2, cy0 + LINE / 2, w - LINE, 2.4, D.supCartonTop), R(cx0 + w * 0.5 - 1.5, cy0 + LINE / 2, 3, hh - LINE, D.supCartonTape));
    }

    /* ---- the ground: one level strip of contact shade under the whole front ---- */
    out.push(R(XL - 7, G, W - XL + 14, 3.6, D.supGroundShade));

    /* ---- the outline: ink behind the whole silhouette (two rectangles and the step between their roofs) ---- */
    (function () {
      var OL = 2.4, OB = 1.2;
      fill(out, _polyD([[XL - OL, PT - OL], [PW + OL, PT - OL], [PW + OL, HT - OL], [W + OL, HT - OL], [W + OL, G + OB], [XL - OL, G + OB]]), INK);
    })();

    /* ---- the fronts: tall slate panels on the office part, light metal panels in broad bands on the hall ---- */
    tone(out, [[XL, PT + CAP, PW - XL, BC - PT - CAP]], D.supPod, D.supPodShade);
    (function () {
      var j = [[XL, 165.2, PW - XL, 1.6]];
      for (var i = 0; i <= 5; i++) j.push([RX + i * MOD, PT + CAP, FW, WY - 4 - PT - CAP], [RX + i * MOD, WY + WH + 3, FW, BC - WY - WH - 3]);
      tone(out, j, D.supPodJoint, D.supPodJointShade);
    })();
    tone(out, [[PW, BAND, W - PW, BC - BAND]], D.supWall, D.supWallShade);
    tone(out, [[PW, HT + CAP, W - PW, BAND - HT - CAP]], D.supBand, D.supBandShade);
    tone(out, [[PW, 93.2, W - PW, 1.6], [PW, 129.2, W - PW, 1.6], [PW, 165.2, W - PW, 1.6], [PW, 201.2, W - PW, 1.6], [PW, 237.2, W - PW, 1.6]], D.supJoint, D.supJointShade);
    tone(out, [[XL, BC, W - XL, G - BC]], D.supPlinth, D.supPlinthShade);
    out.push(R(XL, BC, W - XL, 1.8, D.supPlinthLight));
    // copings: a thin pale cap on each roof, its top edge in the sun
    fill(out, rd(XL, PT, PW - XL, CAP) + rd(PW, HT, W - PW, CAP), D.supAlu);
    fill(out, rd(XL, PT, PW - XL, 1.6) + rd(PW, HT, W - PW, 1.6), D.supAluLit);

    /* ---- office part ---- */
    // name plate: no lettering, two bars stand in for a name
    tone(out, [[-16, 50, 88, 16]], D.supPlate, D.supPlateShade);
    tone(out, [[-10, 55, 47, 6]], D.supBar1, D.supBar1Shade); tone(out, [[41, 55, 23, 6]], D.supBar2, D.supBar2Shade);
    // the ribbon: five panes across the front, under a slim sun shade
    glaze(out, RX, WY, RW, WH, 5, [
      { blind: 16, hi: [[38, 9]], inside: [[0, 0.55, 12]] },
      { hi: [[27, 4, 0.5], [38, 10, 0.5]], inside: [[0.35, 1, 17]] },
      { blind: 31 },
      { warm: 1, hi: [[43, 7]], inside: [[0, 0.45, 13]] },
      { hi: [[50, 14, 0.9]], inside: [[0.5, 1, 21], [0, 0.5, 10]] }]);
    surround(RX, RW);
    // the low strip of windows over the stores: the ribbon's first three bays again
    glaze(out, RX, 188, 3 * MOD + FW, 24, 3, [{ hi: [[24, 7]] }, { hi: [[11, 3.4, 0.5]] }, { hi: [[18, 5], [28, 3.4]] }]);
    tone(out, [[RX - 1.5, 212, 3 * MOD + FW + 3, 3]], D.supAlu, D.supAluShade);

    /* ---- hall ---- */
    // the window over the dock: the ribbon's little brother, same head and sill
    glaze(out, 238, WY, 84, WH, 3, [
      { blind: 22, hi: [[38, 7]] },
      { hi: [[24, 4, 0.5], [33, 9, 0.5]], inside: [[0.2, 0.85, 14]] },
      { warm: 1, hi: [[42, 7]], inside: [[0.45, 1, 18]] }]);
    surround(238, 84);
    // a ventilation louvre over the staff door: slats in a frame, a sill
    tone(out, [[164, 104, 34, 23]], D.supFrame, D.supFrameShade);
    fill(out, rd(166.4, 106.6, 29.2, 3) + rd(166.4, 111.4, 29.2, 3) + rd(166.4, 116.2, 29.2, 3) + rd(166.4, 121, 29.2, 3), D.supSteelBar);
    tone(out, [[162, 126.6, 38, 2.4]], D.supAlu, D.supAluShade);
    // staff door: a glazed leaf in a thin frame, a pull bar, a step, a slim canopy, a call panel beside it
    tone(out, [[164, 214, 34, G - 214]], D.supFrame, D.supFrameShade);
    tone(out, [[166, 216, 30, G - 216]], D.supDoor, D.supDoorShade);
    glaze(out, 169, 219.4, 24, 36, 1, [{ hi: [[27, 7]] }]);
    out.push(R(166, 268, 30, 10, D.supSteelBar), R(189.4, 257, 2.6, 9, D.supAlu, 1.3), R(161, 275, 40, 3, D.supPlinthLight));
    tone(out, [[158, 205, 46, 4]], D.supAlu, D.supAluShade);
    out.push(R(158, 205, 46, 1.4, D.supAluLit));
    out.push(R(202.4, 236, 6.4, 11, D.supAlu, 1), R(204, 238, 3.2, 3.2, D.supFrame));

    /* ---- the dock: an open door at street level, and what is inside ---- */
    var DX = 228, DW = 104, DH = 94, DY = G - DH, K = SUP_FORK;          // the clear opening: its left jamb, width and height; its head
    var RKX = 303.6, RKF = 46.4;                                          // the working rack: where a pallet's left end stands (building units); the top of its middle beams (forklift units)
    function B(bx, foot, w, ht) { return [bx, G - foot - ht, w, ht]; }   // a level rectangle, by the height of its foot above the ground
    function rds(list) { var d = ""; for (var k = 0; k < list.length; k++) d += rd(list[k][0], list[k][1], list[k][2], list[k][3]); return d; }
    function n2(v) { return Math.round(v * 100) / 100; }
    // a pallet seen from its end, and plain cartons with a strip of tape (forklift units; x from the pallet's left end, heights above the ground)
    function palletD(f) { return "M0," + n2(-f - 0.9) + "h28v0.9h-28z M0," + n2(-f - 3.5) + "h3v2.6h-3z M12.5," + n2(-f - 3.5) + "h3v2.6h-3z M25," + n2(-f - 3.5) + "h3v2.6h-3z M0," + n2(-f - 4.8) + "h28v1.3h-28z"; }
    function crates(list) {
      var body = "", top = "", tape = "";
      list.forEach(function (c) {
        var y0 = -(c[1] + c[3]);
        body += "M" + c[0] + "," + n2(y0) + "h" + c[2] + "v" + c[3] + "h" + (-c[2]) + "z";
        top += "M" + n2(c[0] + 0.55) + "," + n2(y0 + 0.55) + "h" + n2(c[2] - 1.1) + "v1.3h" + n2(1.1 - c[2]) + "z";
        tape += "M" + n2(c[0] + c[2] / 2 - 1) + "," + n2(y0 + 0.55) + "h2v" + n2(c[3] - 1.1) + "h-2z";
      });
      return [h("path", { d: body, fill: D.supCarton, stroke: COLORS.ink, strokeWidth: 1.1, strokeLinejoin: "round" }), h("path", { d: top, fill: D.supCartonTop }), h("path", { d: tape, fill: D.supCartonTape })];
    }
    // cool shade, and the sun lying on the floor as one flat band
    fill(out, rds([B(DX, 0, DW, DH)]), D.supIn);
    fill(out, rds([B(DX, 0, DW, 4.2)]), D.supInFloorLit);
    // racking along the back wall, in silhouette: stock on three levels of beams, a pallet of cartons on the floor of each bay
    (function () {
      var ux = [233, 262.6, 292.2], S = 0.9, rack = [], pallet = [], stock = [], lit = [];
      var PAT = [
        [[0.5, 0, 13, 12], [14.5, 0, 12.5, 9], [15.5, 9, 9.5, 8]],
        [[0.5, 0, 9, 15], [10.5, 0, 8.5, 10], [20, 0, 8, 13]],
        [[0.5, 0, 27, 8], [2, 8, 11, 9], [14, 8, 12, 7]],
        [[2, 0, 12, 11], [2, 11, 12, 8], [16.5, 0, 10.5, 14]],
        [[0.5, 0, 12.5, 11], [14, 0, 13.5, 8]],
        [[8, 0, 12, 10]]
      ];
      var LOAD = [
        [[0.6, 0, 13.4, 11.5], [14.6, 0, 13.4, 11.5], [0.6, 11.5, 13.4, 10], [15.6, 11.5, 9, 8]],
        [[0.6, 0, 27.4, 13], [3, 13, 11, 9], [15, 13, 11, 7]]
      ];
      var SET = [[0, 3, 4], [2, 1, 5]], FLOOR = [0, 1];     // which pattern stands on which level of each bay; the load on each floor pallet
      function put(list, cx, foot) { list.forEach(function (c) { stock.push(B(cx + c[0] * S, foot + c[1], c[2] * S - 0.8, c[3] - 0.8)); lit.push(B(cx + c[0] * S, foot + c[1] + c[3] - 2.4, c[2] * S - 0.8, 1.6)); }); }
      ux.forEach(function (u) { rack.push(B(u, 4.2, 2.2, DH - 4.2)); });
      [30, 52, 74].forEach(function (lv) { rack.push(B(ux[0], lv, ux[2] + 2.2 - ux[0], 2)); });
      [0, 1].forEach(function (c) {
        var cx = ux[c] + 2.9;
        pallet.push(B(cx + 0.4, 4.2, 24.8, 3));
        put(LOAD[FLOOR[c]], cx, 7.2);
        [32, 54, 76].forEach(function (lv, li) { put(PAT[SET[c][li]], cx, lv); });
      });
      fill(out, rds(rack), D.supInRack); fill(out, rds(pallet), D.supPalletDark);
      fill(out, rds(stock), D.supInStock); fill(out, rds(lit), D.supInStockLit);
    })();
    // the working rack just inside the door, seen from its end: the stock that stays (on the floor and on its
    // top beams); the forklift serves the beams between them
    out.push(h("g", { transform: "translate(" + RKX + ", " + G + ") scale(" + K + ")" },
      h("path", { d: palletD(0.5) + palletD(84.2), fill: D.supPallet }),
      crates([[0.8, 5.3, 13, 12], [14.2, 5.3, 13, 12], [0.8, 17.3, 13, 10.4], [14.2, 17.3, 13, 10.4], [0.8, 89, 13, 10], [15, 89, 11, 8.4]])));
    // deeper shade under the door head
    out.push(h("path", { d: rds([B(DX, DH - 16, DW, 16)]), fill: D.supInDeep, opacity: 0.55 }));
    // the door's portal: hood and jambs, down to the ground
    tone(out, [[DX - 6, DY - 8, DW + 12, 8], [DX - 6, DY, 6, DH], [DX + DW, DY, 6, DH]], D.supFrame, D.supFrameShade);
    // the canopy: a slim slab seen edge on, its top edge in the sun, a dark drip edge under it
    out.push(R(202.8, 163.8, 160.4, 11.4, INK));
    out.push(R(204, 165, 158, 7, D.supAlu), R(204, 165, 158, 1.6, D.supAluLit), R(204, 172, 158, 2, D.supCanopyUnder));
    /* ---- the yard: few things, each with the same ink line ---- */
    // empty pallets, three high
    (function () {
      var deck = "", py;
      for (var i = 0; i < 3; i++) { py = G - 7.2 * (i + 1); deck += rd(14, py, 40, 2.4) + rd(14, py + 5, 40, 2.2) + rd(14, py + 2.4, 6, 2.6) + rd(31, py + 2.4, 6, 2.6) + rd(48, py + 2.4, 6, 2.6); }
      out.push(h("rect", { x: 14, y: G - 21.6, width: 40, height: 21.6, fill: D.supPalletDark, stroke: COLORS.ink, strokeWidth: LINE }));
      fill(out, deck, D.supPallet);
    })();
    // a roll cage with two cartons in it, one of them the kind being loaded
    out.push(h("g", { transform: "translate(38, 0)" }, (function () {
      var c = [];
      carton(c, 72, 250.6, 22, 19);
      c.push(h("rect", { x: 74, y: 235.6, width: 18, height: 15, rx: 0.8, fill: COLORS.paper, stroke: COLORS.ink, strokeWidth: LINE }), R(74.6, 236.2, 16.8, 2.2, COLORS.white), R(81.4, 236.2, 3.2, 13.8, COLORS.verm));
      c.push(h("path", { d: "M69.4,226V270.6M96.6,226V270.6M69.4,227.2H96.6M69.4,246H96.6M67.4,270.6H98.6", fill: "none", stroke: COLORS.ink, strokeWidth: r1(2 + 2 * LINE) }));
      c.push(h("path", { d: "M69.4,227.2V270.6M96.6,227.2V270.6M69.4,227.2H96.6M69.4,246H96.6M68.6,270.6H97.4", fill: "none", stroke: D.supAlu, strokeWidth: 2 }));
      c.push(h("circle", { cx: 72.4, cy: 275, r: 2.6, fill: COLORS.ink }), h("circle", { cx: 93.6, cy: 275, r: 2.6, fill: COLORS.ink }));
      return c;
    })()));
    // a guide post at the door's left jamb (the conveyor line takes the right-hand side)
    [212.5].forEach(function (bx) {
      out.push(h("rect", { x: bx, y: 239, width: 7.4, height: G - 239, rx: 2, fill: D.supSafety, stroke: COLORS.ink, strokeWidth: LINE }));
      fill(out, rd(bx, 248.6, 7.4, 7) + rd(bx, 263, 7.4, 7), COLORS.ink);
    });

    /* ---- in front of the forklift: the working rack's frame, the foot of the rolled-up shutter ---- */
    fill(front, rds([B(RKX - 2.9, 0, 2.6, DH), B(RKX + 24.4, 0, 2.6, DH), B(RKX - 2.9, 37.5, 29.9, 2.4), B(RKX - 2.9, 70, 29.9, 2.4), B(RKX - 4.1, 0, 5, 1.4), B(RKX + 23.2, 0, 5, 1.4)]), D.supInRackNear);
    front.push(R(DX, DY, DW, 6, D.supSteelBar), R(DX, DY, DW, 2, D.supSteelBarShade), R(DX + DW / 2 - 7, DY + 2.4, 14, 2.4, D.supFrame, 1.2));
    /* ---- the roller conveyor: a pale aluminium bed on legs, carrying the ink line of the loose things in the
       yard; it comes out of the door and runs along the front to the truck's rear, its top at the height of
       the truck's floor, and a hinged plate bridges the last step ---- */
    (function () {
      var x0 = DX, x1 = 377, top = 8.4, ht = 4.6, legs = "", dots = "", r = 1.1, cy = r1(G - top + ht / 2 + 0.15), cx;
      [243.5, 272.2, 302, 329.3, 352, 373.4].forEach(function (lx) { legs += rd(lx - 1.1, G - top + ht, 2.2, top - ht) + rd(lx - 2.7, G - 1.2, 5.4, 1.2); });
      for (cx = x0 + 3.6; cx < x1 - 2; cx += 6.05) dots += "M" + r1(cx - r) + "," + cy + "a" + r + "," + r + " 0 1 0 " + (2 * r) + ",0a" + r + "," + r + " 0 1 0 " + (-2 * r) + ",0";
      fill(front, legs, COLORS.ink);
      fill(front, rd(375.6, G - top, 6.3, 1.8), D.supSteelBar);
      front.push(h("rect", { x: x0, y: r1(G - top), width: x1 - x0, height: ht, rx: 0.8, fill: D.supAlu, stroke: COLORS.ink, strokeWidth: LINE }));
      front.push(R(x0 + LINE / 2, G - top + LINE / 2, x1 - x0 - LINE, 0.9, D.supAluLit));
      fill(front, dots, D.supFrame);
    })();

    /* ---- the supplier's forklift: Sanpou's drawing in this building's blue-greys. Side-on and facing right,
       local to its front axle on the ground: a counterbalance truck with an enclosed cab (dark glass, nobody
       in it), a two-stage mast, a fork carriage ---- */
    var CI = COLORS.ink, BODY = "M-46,-11L-46,-23Q-46,-29 -40,-29L-11,-29L-7,-35L3,-35Q4.6,-35 4.6,-33.4L4.6,-9L-44,-9Q-46,-9 -46,-11Z", fk = {};
    fk.body = [
      h("path", { d: BODY, fill: D.supFkBody }),
      h("path", { d: "M-46,-11L-46,-23Q-46,-29 -40,-29L-34,-29L-34,-9L-44,-9Q-46,-9 -46,-11Z M-34,-13.4h38.6v4.4h-38.6z", fill: D.supFkTrim }),   // the counterweight and the chassis rail
      h("path", { d: "M-31,-22h23v3.8h-23z", fill: D.supSafety }),
      h("path", { d: BODY, fill: "none", stroke: CI, strokeWidth: 1.2, strokeLinejoin: "round" }),
      h("rect", { x: -39, y: -60, width: 33.6, height: 31, rx: 2.4, fill: D.supFkBody, stroke: CI, strokeWidth: 1.2 }),
      h("rect", { x: -36.2, y: -56.2, width: 28, height: 27.2, rx: 1, fill: D.supFkGlass }),
      h("path", { d: "M-21,-56.2h6.5l-9,27.2h-6.5z M-12,-56.2h2.4l-9,27.2h-2.4z", fill: D.supFkGlassHi }),
      h("rect", { x: -41, y: -62.6, width: 40, height: 4, rx: 1.4, fill: D.supFkTrim, stroke: CI, strokeWidth: 1 })
    ];
    fk.mast = [
      h("rect", { x: 3.7, y: -68, width: 5.6, height: 65.4, rx: 0.8, fill: CI }),
      h("rect", { x: 4.5, y: -67.2, width: 4, height: 63.8, fill: D.supFkMast }),
      h("rect", { x: 6.6, y: -66.2, width: 1.3, height: 61.8, fill: D.supFkMastLit })
    ];
    fk.carriage = [
      h("rect", { x: 8.5, y: -24, width: 2.8, height: 26, rx: 0.6, fill: D.supFkTrim, stroke: CI, strokeWidth: 1 }),
      h("path", { d: "M8.5,0H37.6V0.5L35.8,1.5H8.5Z", fill: D.supFkFork })
    ];
    fk.wheel = [7.5, 6].map(function (r) {
      return {
        tyre: [h("circle", { r: r, fill: D.truckTyre }), h("circle", { r: r1(r * 0.56), fill: D.supSteelBar })],
        bar: h("path", { d: "M" + r1(-r * 0.5) + ",-0.9h" + r1(r) + "v1.8h" + r1(-r) + "z M-0.9," + r1(-r * 0.5) + "h1.8v" + r1(r) + "h-1.8z", fill: D.supFrame }),
        hub: h("circle", { r: r1(r * 0.2), fill: D.supAlu })
      };
    });
    // what it carries: a pallet (its left end at x 0, its foot at y 0) with four of the supplier's plain cartons
    fk.load = [h("path", { d: palletD(0), fill: D.supPallet }), crates([[0.8, 4.8, 13, 11.4], [14.2, 4.8, 13, 11.4], [0.8, 16.2, 13, 10], [15, 16.2, 10, 8]])];

    return _supMemo[mk] = {
      at: "translate(" + x + ", " + y + ") scale(" + scale + ") translate(" + (-OX) + ", " + (-G) + ")",
      back: h("g", { "data-cache": "supplier-" + mk, "data-box": "-44 14 416 274" }, out),
      front: h("g", { "data-cache": "supdock-" + mk, "data-box": "226 182 158 100" }, front),
      fk: fk, ground: G, rackX: RKX, rackFoot: RKF,
      clip: h("clipPath", { id: "wSupDoor" }, h("rect", { x: DX, y: DY, width: DW, height: DH }))
    };
  }

  /* The supplier's forklift works the rack just inside the door: a round of 24.2 s on the ambient clock (t in
     seconds). It comes in from the hall with a pallet of cartons, raises it, sets it on the rack's middle
     beams, backs off, lowers its forks and reverses away; on its next visit it comes in empty and takes the
     pallet down again. So the rack is back where it began when the loop closes, and nothing ever pops.
     x is its front axle (building units), L the height of the fork tops (its own units); every move starts
     and stops with no jolt.
     The round is set to scene 01: the forklift is on its way in as the scene opens, lifts its pallet behind the
     line of cartons while the truck is loaded, and sets it on the rack and backs off while the scene holds
     (the rack is at the right of the door, which is the part a phone still shows by then). */
  var SUP_ROUND = 24.2;
  function supForkPose(t) {
    var T = SUP_ROUND, H = T / 2, u = ((t + 0.5) % T + T) % T;
    var S = function (a, b) { var k = clamp01((u - a) / (b - a)); return k * k * k * (k * (6 * k - 15) + 10); };
    return {
      u: u,
      x: 190 + 75.38 * (S(0, 3.5) - S(9.7, 12.1) + S(H, H + 3.5) - S(H + 9.7, H + 12.1)) + 28.5 * (S(5.5, 6.9) - S(7.3, 8.5) + S(H + 5.5, H + 6.9) - S(H + 7.3, H + 8.5)),
      L: 8 + 43.3 * S(3.1, 5.7) - 2.5 * S(6.9, 7.4) - 40.8 * S(8.3, 9.9) + 40.8 * S(H + 3.1, H + 5.7) + 2.5 * S(H + 6.9, H + 7.4) - 43.3 * S(H + 8.3, H + 9.9)
    };
  }
  function SupplierBuilding(p) {
    var x = p.x, y = p.y, scale = p.scale == null ? 1.9 : p.scale, t = p.time || 0;
    var art = supplierArt(x, y, scale), fk = art.fk, K = SUP_FORK, G = art.ground, H = SUP_ROUND / 2;
    // the forklift: its weight shows as a small pitch from its own acceleration while the forks are low
    var q = supForkPose(t), e = 0.05, acc = (supForkPose(t - e).x - 2 * q.x + supForkPose(t + e).x) / (e * e);
    var tilt = Math.max(-1.3, Math.min(1.3, -acc * 0.011)) * clamp01((30 - q.L) / 15);
    var at = "translate(" + q.x.toFixed(2) + ", " + G + ") scale(" + K + ")", rot = "rotate(" + tilt.toFixed(3) + " -16 -7)";
    var turn = function (r) { return "rotate(" + ((q.x / (r * K) * 57.2958) % 360).toFixed(1) + ")"; };
    // the pallet rides the forks, except while it stands in the rack (the forks set it down and pick it up at the same point)
    var inRack = q.u >= 6.9 && q.u < H + 7.3, foot = !inRack ? q.L - 3.5 : (q.u <= 7.4 || q.u >= H + 6.9) ? Math.max(q.L - 3.5, art.rackFoot) : art.rackFoot;
    var loadAt = inRack ? "translate(" + art.rackX + ", " + G + ") scale(" + K + ") translate(0, " + (-foot).toFixed(2) + ")" : at + " " + rot + " translate(11.3, " + (-foot).toFixed(2) + ")";
    var wheel = function (i, cx) {
      var w = fk.wheel[i], r = i ? 6 : 7.5;
      return h("g", { transform: "translate(" + cx + ", " + (-r) + ")" }, w.tyre, h("g", { transform: turn(r) }, w.bar), w.hub);
    };
    return h("g", { transform: art.at },
      h("defs", null, art.clip),
      art.back,
      h("g", { clipPath: "url(#wSupDoor)" },
        h("rect", { x: (q.x - 42).toFixed(2), y: G - 4.2, width: 52, height: 4.2, fill: DAY.supInFloor }),
        h("g", { transform: at },
          h("g", { transform: rot },
            fk.body,
            h("rect", { x: 5.3, y: (-(67.2 + (q.L - 8) * 0.5)).toFixed(2), width: 2.4, height: 54, fill: DAY.supFkMastLit, stroke: COLORS.ink, strokeWidth: 0.8 }),
            fk.mast,
            h("g", { transform: "translate(0, " + (-q.L).toFixed(2) + ")" }, fk.carriage)),
          wheel(0, 0), wheel(1, -33)),
        h("g", { transform: loadAt }, fk.load)),
      art.front
    );
  }
  /* ================= round 3: the city, drawn again from a blank page =================
     Flat pass. Every building is one straight-on elevation: one face, level top edges, an outline made of
     vertical and horizontal edges only. No side wall, no roof seen from above, no lit arris, no cast
     shadow from one building on another. Depth is overlap (two rows a tier, three tiers), value (every
     row a clear step toward the air colour), scale and the two haze bands.
     Nine Tokyo building types, each with its own silhouette, crown and window system:
       G  a glass curtain-wall tower: glass from edge to edge behind a mullion grid, a brighter band of
          sky across its top, two diagonal sheens one small step lighter than the glass, a plant floor
          with louvres, a plant room and an aerial on the roof
       M  an apartment slab: rows of balconies (sunlit balustrades, dark openings, a sliding door a bay)
          or, seen from its other side, open corridors with a zigzag escape stair in its own bay; a lift
          overrun and a water tank on the roof
       S  a tower that steps back unevenly as it rises: four stages, tall panes between piers, an aerial
       P  a pencil building on a narrow plot: two panes a floor, floors behind blank signs, separate
          blank blade signs on brackets, a stair head and an aerial
       D  a wide podium with an arcade and a railed roof terrace, a tower of two-storey bays standing on it
       C  a corner building: ribbon windows from end to end, a raised parapet with a blank plate over the
          corner entrance and its canopy
       L  a low block of shops under blank awnings; on its roof a fence, water tanks, a stair head
       B  a building carrying a large blank billboard on a braced steel frame, and a blank wall sign
       X  a building site: steel frame, upper floors wrapped in pale mesh, a hoarding (its tower crane is
          drawn by CityCranes)
     What is diagonal is only what is diagonal in a true elevation: stair flights, bracing, the crane's
     jib and ties, and the sheens inside glass.
     A tier is two rows (deep tier: one). Inside a row nothing overlaps, so a row can be drawn in any
     order; overlaps are between rows. Rows are COMPOSED by hand, building by building.
     Every building is drawn once and kept. What moves is drawn outside it, as pure functions of time:
     CityLights (a sheen sliding down one glass tower, single panes catching the sun, a lamp-lit room) and
     CityCranes (the mast, the jib slewing, the trolley and the hook).
     Colour: each wall material gives a face tone; shade is that colour pushed toward navy, light is it
     pushed toward white, and distance mixes everything toward the air colour. No outlines. */

  /* How tall the city stands, for every tier in every scene. base multiplies every height; amp widens
     (or narrows) how far a building stands above or below its row's usual roofline. */
  var SKYLINE_SIZE = { base: 1.12, amp: 1.15 };   // the owner's pick on the flat frames (2026-11-14): "City B", a step taller
  DAY.cityAir = "#bcd8ef";          // the air between the tiers: every tone is mixed toward it with distance
  DAY.cityNavy = "#1b2f55";         // what a shaded tone is pushed toward
  DAY.cityWhite = "#ffffff";        // what a lit tone is pushed toward; the sheen that slides down glass
  DAY.cityTile = "#a3b6d8";         // pale tile cladding (apartment slabs, low blocks)
  DAY.cityConcrete = "#7f96bf";     // concrete and panel walls
  DAY.cityDark = "#536c9d";         // dark panel walls
  DAY.cityCurtainFrame = "#3e6fb5"; // a curtain wall that reflects the sky: its frame
  DAY.cityCurtain = "#4f86cf";      // ... its glass
  DAY.cityCurtainSky = "#7fb0e6";   // ... the bright sky across its top
  DAY.cityNavyFrame = "#33507f";    // a dark curtain wall: its frame
  DAY.cityNavyGlass = "#47689f";    // ... its glass
  DAY.cityNavySky = "#6a93cb";      // ... the bright sky across its top
  DAY.cityMesh = "#d3deec";         // the mesh sheet round a building site
  DAY.cityPane = "#cfe2f4";         // window glass against a dark wall: it reflects the sky
  DAY.cityPaneSky = "#eef6fd";      // ... and the brightest part of that reflection
  DAY.cityPaneDark = "#5f7db0";     // window glass against a pale wall: the room behind shows
  DAY.cityPaneDarkSky = "#8fa9d2";  // ... the sky across its top
  DAY.cityBoard = "#e6f1fb";        // blank sign boards
  DAY.citySafety = "#f2c14e";       // safety yellow: the crane's jib tip and hook, the hoarding stripe
  DAY.cityWarmLit = "#fff1cf";      // a lamp-lit room at its brightest (its resting colour is DAY.warm)

  var CITY_MAT = {
    t: { f: DAY.cityTile, g: DAY.cityPaneDark, hi: DAY.cityPaneDarkSky },
    c: { f: DAY.cityConcrete, g: DAY.cityPane, hi: DAY.cityPaneSky },
    d: { f: DAY.cityDark, g: DAY.cityPane, hi: DAY.cityPaneSky },
    g: { f: DAY.cityCurtainFrame, g: DAY.cityCurtain, hi: DAY.cityCurtainSky },
    n: { f: DAY.cityNavyFrame, g: DAY.cityNavyGlass, hi: DAY.cityNavySky },
    m: { f: DAY.cityMesh, g: DAY.cityPaneDark, hi: DAY.cityPaneDarkSky, deep: 0.72 }
  };
  var CITY_MATS = { G: "g", M: "t", S: "c", P: "d", D: "c", C: "t", L: "t", B: "d", X: "m" };
  // a tier's drawing: u = scale of every part, air = how far its tones go toward the air (below zero: toward navy,
  // the nearest row carries the most weight), lod = how much is drawn
  var CITY_LOOK = {
    near: { u: 1, air: -0.3, lod: 2 },
    nearBack: { u: 0.94, air: 0.04, lod: 2 },
    far: { u: 0.78, air: 0.5, lod: 1 },
    farBack: { u: 0.72, air: 0.66, lod: 1 },
    deep: { u: 0.6, air: 0.82, lod: 0 }
  };
  // the two haze bands, the same in every scene: [strength at the ground, height]
  var CITY_HAZE = [[0.4, 430], [0.13, 270]];
  function CityHaze(id, baseY, i) { return h("rect", { x: 0, y: baseY - CITY_HAZE[i][1], width: 1920, height: CITY_HAZE[i][1], fill: "url(#" + id + ")" }); }

  var _cpMemo = {};
  function cityPal(mat, air) {
    var key = mat + "|" + air;
    if (_cpMemo[key]) return _cpMemo[key];
    var m = CITY_MAT[mat], W = DAY.cityWhite, N = DAY.cityNavy, f = m.f, g = m.g;
    var a = function (c) { return air > 0 ? mix(c, DAY.cityAir, air) : air < 0 ? mix(c, N, -air) : c; };
    return _cpMemo[key] = {
      front: a(f), shade: a(mix(f, N, 0.17)), deep: a(mix(f, N, m.deep || 0.6)),
      glass: a(g), hi: a(m.hi), sheen: a(mix(g, m.hi, 0.42)), board: a(DAY.cityBoard),
      lite: a(mix(f, W, 0.6)), trim: a(mix(f, N, 0.26)), safety: a(DAY.citySafety)
    };
  }
  // paint order inside one layer of a building
  var CITY_KEYS = ["front", "shade", "deep", "glass", "hi", "sheen", "board", "lite", "trim", "safety"];

  /* The drawing board for one building: a flat elevation. Local units: x along the front from its left
     edge, y up from the ground. Every shape of one tone goes into one path. */
  function cityCtx(X, baseY, u, lod) {
    var layers = [], cur, c = { u: u, lod: lod, t: Math.max(3, 3.6 * u), cp: Math.max(3, 4 * u), info: {} };
    var bx0 = 1e9, bx1 = -1e9, byT = 1e9;
    function r1(v) { return Math.round(v * 10) / 10; }
    function add(k, d) { cur[k] = (cur[k] || "") + d; }
    function ext(xa, xb, yt) { if (xa < bx0) bx0 = xa; if (xb > bx1) bx1 = xb; if (yt < byT) byT = yt; }
    c.layer = function () { cur = {}; layers.push(cur); };
    c.layer();
    // a rectangle: x, y are its left and its foot
    c.R = function (k, x, y, w, hh) {
      if (w < 0.8 || hh < 0.8) return;
      var xa = r1(X + x), yt = r1(baseY - y - hh);
      add(k, "M" + xa + "," + yt + "h" + r1(w) + "v" + r1(hh) + "h" + r1(-w) + "z");
      ext(xa, xa + w, yt);
    };
    // n rectangles in a row with a gap between them
    c.split = function (k, x, y, w, hh, n, gap) {
      var bw = (w - (n - 1) * gap) / n;
      for (var i = 0; i < n; i++) c.R(k, x + i * (bw + gap), y, bw, hh);
    };
    // a bar with round ends (a tank lying on its side)
    c.cap = function (k, x, y, w, hh) {
      if (w < hh) w = hh;
      var r = r1(hh / 2), xa = X + x, yt = baseY - y - hh;
      add(k, "M" + r1(xa + hh / 2) + "," + r1(yt) + "h" + r1(w - hh) + "a" + r + "," + r + " 0 0 1 0," + r1(hh) + "h" + r1(hh - w) + "a" + r + "," + r + " 0 0 1 0," + r1(-hh) + "z");
      ext(xa, xa + w, yt);
    };
    // a polygon through x, y pairs: only for what is diagonal in a true elevation
    c.P = function (k, p) {
      var d = "";
      for (var i = 0; i < p.length; i += 2) { d += (i ? "L" : "M") + r1(X + p[i]) + "," + r1(baseY - p[i + 1]); ext(X + p[i], X + p[i], baseY - p[i + 1]); }
      add(k, d + "z");
    };
    // a point of the building in the tier's coordinates
    c.at = function (x, y) { return [r1(X + x), r1(baseY - y)]; };
    // a pane the light layer may pick: kept in tier coordinates
    c.pane = function (x, y, w, hh) { (c.info.panes = c.info.panes || []).push([r1(X + x), r1(baseY - y - hh), r1(w), r1(hh)]); };
    c.done = function (pal) {
      var kids = [];
      for (var i = 0; i < layers.length; i++) for (var j = 0; j < CITY_KEYS.length; j++) {
        var k = CITY_KEYS[j];
        if (layers[i][k]) kids.push(h("path", { d: layers[i][k], fill: pal[k] }));
      }
      return kids;
    };
    c.top = function () { return byT; };
    c.box = function () { return Math.floor(bx0 - 1) + " " + Math.floor(byT - 1) + " " + Math.ceil(bx1 - bx0 + 3) + " " + Math.ceil(baseY - byT + 2); };
    return c;
  }
  /* Roof gear: flat silhouettes standing on a level roofline at height y. */
  function cityTank(c, x, y) {                       // a water tank on its legs
    var u = c.u, t = c.t;
    c.R("trim", x + 5 * u, y, t, 19 * u); c.R("trim", x + 25 * u - t, y, t, 19 * u);
    c.cap("lite", x, y + 17 * u, 30 * u, 17 * u);
  }
  function cityAerial(c, x, y, hgt) {                // a television aerial: a pole and two cross arms
    var u = c.u, t = c.t;
    c.R("trim", x - t / 2, y, t, hgt);
    c.R("trim", x - 9 * u, y + hgt * 0.56, 18 * u, t); c.R("trim", x - 5 * u, y + hgt * 0.8, 10 * u, t);
  }
  function cityRod(c, x, y, hgt) {                   // a lightning rod on its base
    var u = c.u, t = c.t;
    c.R("trim", x - 5 * u, y, 10 * u, 5 * u); c.R("trim", x - t / 2, y, t, hgt);
  }
  // the top of a wall: its coping in the sun, and the coping's shade on the wall under it
  function cityCope(c, x, y, w) { c.R("lite", x, y - c.cp, w, c.cp); c.R("shade", x, y - 2 * c.cp, w, c.cp); }
  function cityPlant(c, x, y, w, hh) {               // a plant room: a box, its louvre, its cap
    var u = c.u;
    c.R("shade", x, y, w, hh);
    if (c.lod > 1) c.R("deep", x + 5 * u, y + hh * 0.3, w - 10 * u, hh * 0.32);
    c.R("lite", x - 1.5 * u, y + hh - c.cp, w + 3 * u, c.cp);
  }

  /* G: the glass tower */
  function cityG(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, FL = 30 * u * (lod ? 1 : 1.5), i, j, y;
    var crown = lod ? Math.min(FL * 1.3, hh * 0.16) : 0, lob = lod ? Math.min(FL * 1.5, hh * 0.2) : 0, top = hh - crown, gh = top - lob;
    if (lod) {
      cityPlant(c, w * (v % 2 ? 0.46 : 0.12), hh, w * 0.4, FL * 0.8);
      if (Math.round(w / u) % 2) cityRod(c, w * (v % 2 ? 0.24 : 0.74), hh, FL * 1.7);             // on about every other tower, so the skyline is not a row of rods
    }
    c.R("front", 0, 0, w, hh);
    c.R("glass", 0, lob, w, gh);                                                                    // glass from edge to edge
    var sky = gh - Math.round(gh * 0.8 / FL) * FL;                                                  // the bright sky across its top, ending on a floor line
    if (sky < gh * 0.1) sky = gh * 0.2;
    c.R("hi", 0, top - sky, w, sky);
    // a sheen: a band on the light's diagonal, one small step lighter than the glass, clipped to the glass
    var sheen = function (yr, th) {
      var q = _clipPoly([[w, yr], [w, yr - th], [0, yr - th - w * 0.85], [0, yr - w * 0.85]], 0, lob, w, top - sky), p = [];
      for (j = 0; j < q.length; j++) p.push(q[j][0], q[j][1]);
      if (p.length > 5) c.P("sheen", p);
    };
    var s0 = lob + (gh - sky) * (v % 2 ? 0.8 : 0.66) + w * 0.42;
    sheen(s0, FL * 3.1);
    if (lod) sheen(s0 - FL * 4, FL * 0.9);
    if (lod) {
      if (v % 2) {                                                                                  // vertical fins, a band every fourth floor
        var nf = Math.max(3, Math.round(w / ((lod > 1 ? 21 : 30) * u)));
        for (i = 1; i < nf; i++) c.R("trim", i * w / nf - t / 2, lob, t, gh);
        for (y = lob + FL * 4; y < top - FL * 2; y += FL * 4) c.R("trim", 0, y - t / 2, w, t);
      } else {                                                                                      // floor bands, a mullion every other bay
        var step = FL * (lod > 1 ? 1 : 2), nv = Math.max(2, Math.round(w / (54 * u)));
        for (y = lob + step; y < top - 2; y += step) c.R("trim", 0, y - t / 2, w, t);
        for (i = 1; i < nv; i++) c.R("trim", i * w / nv - t / 2, lob, t, gh);
      }
      c.R("deep", 6 * u, top + crown * 0.26, w - 12 * u, crown * 0.36);                             // the louvres of the plant floor
      cityCope(c, 0, hh, w);
      c.split("deep", 7 * u, 0, w - 14 * u, lob - 9 * u, Math.max(2, Math.round(w / (42 * u))), 7 * u);   // the lobby between its columns
      c.R("lite", 0, lob - 9 * u, w, c.cp);                                                         // its canopy
    }
    c.info.glass = [c.at(0, top)[0], c.at(0, top)[1], w, gh];
  }
  /* M: the apartment slab. Even v: the balcony side. Odd v: the corridor side, with the escape stair in
     its own open bay. The core (lift, stairs) is a bay inside the front, never at an end. */
  function cityM(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, corridor = v % 2 === 1, i, b, r;
    var n = Math.max(3, Math.round((hh - 8 * u) / (30 * u * (lod ? 1 : 2)))), fh = (hh - 8 * u) / n;
    var mx = 7 * u, cw = lod ? (corridor ? 36 : 28) * u : 0, cx = Math.round(w * ((v >> 1) % 2 ? 0.24 : 0.6)), ry0 = corridor ? 0.36 : 0.44;
    var runs = lod ? [[mx, cx - 4 * u - mx], [cx + cw + 4 * u, w - mx - cx - cw - 4 * u]] : [[mx, w - 2 * mx]];
    if (lod) {                                                                                      // on the roof: the lift overrun, a water tank, an aerial
      c.R("shade", cx - 3 * u, hh, cw + 6 * u, fh * 0.85); c.R("lite", cx - 4.5 * u, hh + fh * 0.85 - c.cp, cw + 9 * u, c.cp);
      cityTank(c, cx > w * 0.5 ? w * 0.14 : w * 0.7, hh);
      if (lod > 1 && Math.round(w / u) % 3 === 0) cityAerial(c, cx > w * 0.5 ? cx - 22 * u : cx + cw + 22 * u, hh, 42 * u);
    }
    c.R("front", 0, 0, w, hh);
    for (i = 1; i < n; i++) {
      var y0 = i * fh, ry = y0 + fh * ry0, rh = fh * (1 - ry0) - t;                                 // the open part above the balustrade
      for (r = 0; r < runs.length; r++) {
        var rx = runs[r][0], rw = runs[r][1], nb = Math.max(1, Math.round(rw / (46 * u))), bw = (rw + 4 * u) / nb;
        if (lod > 1 && !corridor) {
          c.split("deep", rx, ry, rw, rh, nb, 4 * u);
          for (b = 0; b < nb; b++) {                                                                // the sliding door, its head in the shade of the slab above
            c.R("glass", rx + b * bw + 6 * u, ry, bw - 21 * u, rh * 0.72);
            if ((b + i + r) % 2) c.pane(rx + b * bw + 6 * u, ry, bw - 21 * u, rh * 0.72);
          }
        } else {
          c.R("deep", rx, ry, rw, rh);
          if (lod > 1) for (b = 0; b < nb; b++) c.R("glass", rx + b * bw + bw * 0.3, ry, 11 * u, rh * 0.84);   // a flat's door
        }
        if (lod) c.R("lite", rx - 2 * u, y0 + 3 * u, rw + 4 * u, ry - y0 - 3 * u);                  // the balustrade, in the sun
      }
    }
    if (!lod) return;
    for (r = 0; r < 2; r++) c.split("deep", runs[r][0], 0, runs[r][1], fh * 0.72, Math.max(1, Math.round(runs[r][1] / (62 * u))), 8 * u);   // the open ground floor between its columns
    cityCope(c, 0, hh, w);
    if (corridor) {                                                                                 // the stair bay: flights zigzag up it
      var th = Math.max(t, 5 * u);
      c.R("deep", cx, fh * 0.2, cw, hh - fh * 0.2 - 10 * u);
      for (i = 0; i < n - 1; i++) {
        var a = i % 2 ? cw - 3 * u : 3 * u, e2 = i % 2 ? 3 * u : cw - 3 * u, fy = i * fh + fh * 0.2;
        c.P("lite", [cx + a, fy, cx + e2, fy + fh, cx + e2, fy + fh + th, cx + a, fy + th]);
      }
    } else if (lod > 1) for (i = 1; i < n; i++) c.R("glass", cx + cw / 2 - 6 * u, i * fh + fh * 0.3, 12 * u, fh * 0.44);   // the core's own windows
  }
  /* S: the tower that steps back. Even v: it steps back mostly on its left; odd v: on its right. */
  function cityS(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, FL = 30 * u, s, b, f;
    var st = v % 2 ? [[0, 1, 0, 0.52], [0, 0.82, 0.52, 0.72], [0.15, 0.82, 0.72, 0.87], [0.15, 0.6, 0.87, 1]]
      : [[0, 1, 0, 0.5], [0.18, 1, 0.5, 0.71], [0.18, 0.8, 0.71, 0.87], [0.36, 0.8, 0.87, 1]];
    if (lod) cityRod(c, (st[3][0] + st[3][1]) / 2 * w, hh, FL * 1.6);
    for (s = 0; s < 4; s++) {
      var x = st[s][0] * w, sw = (st[s][1] - st[s][0]) * w, y0 = st[s][2] * hh, y1 = st[s][3] * hh;
      c.R("front", x, y0, sw, y1 - y0);
      if (!lod) continue;
      var pm = 5 * u, nb = Math.max(1, Math.round((sw - 2 * pm) / (25 * u))), bw = (sw - 2 * pm) / nb, step = FL * (lod > 1 ? 2 : 3), gap = Math.max(t, 5 * u);
      var a = s ? y0 + 9 * u : 40 * u, e = y1 - 11 * u, nfl = Math.max(1, Math.round((e - a) / step)), fl = (e - a + gap) / nfl;
      for (b = 0; b < nb; b++) for (f = 0; f < nfl; f++) {                                          // tall panes between piers
        var sx = x + pm + b * bw + bw * 0.22, hiH = lod > 1 && f === nfl - 1 ? Math.min(15 * u, (fl - gap) * 0.4) : 0;
        c.R("glass", sx, a + f * fl, bw * 0.56, fl - gap - hiH);
        if (hiH) c.R("hi", sx, a + f * fl + fl - gap - hiH, bw * 0.56, hiH);
        if (lod > 1 && s < 2 && (b + f) % 3 === 0) c.pane(sx, a + f * fl, bw * 0.56, fl - gap);
      }
      c.R("lite", x - 1.5 * u, y1 - c.cp, sw + 3 * u, c.cp); c.R("shade", x, y1 - 2 * c.cp, sw, c.cp);
      if (!s) {                                                                                     // the ground floor: tall openings under a fascia
        c.split("deep", pm + 3 * u, 0, sw - 2 * pm - 6 * u, 26 * u, Math.max(2, Math.round(sw / (48 * u))), 8 * u);
        c.R("lite", 0, 29 * u, sw, c.cp);
      }
    }
  }
  /* P: the pencil building */
  function cityP(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, n = Math.max(4, Math.round((hh - 10 * u) / (31 * u * (lod ? 1 : 2)))), fh = (hh - 10 * u) / n, i, y0;
    if (lod) {                                                                                      // on the roof: the stair head, an aerial
      c.R("shade", w * 0.08, hh, w * 0.5, 21 * u); c.R("lite", w * 0.08 - 1.5 * u, hh + 21 * u - c.cp, w * 0.5 + 3 * u, c.cp);
      if (v % 2 === 0) cityAerial(c, w * 0.78, hh, 46 * u);
    }
    c.R("front", 0, 0, w, hh);
    for (i = 1; i < n; i++) {
      y0 = i * fh;
      if (lod > 1 && (i + v) % 4 === 2) {                                                           // a floor behind a blank sign
        c.R("board", 4 * u, y0 + fh * 0.22, w - 8 * u, fh * 0.6);
        c.R("trim", 9 * u, y0 + fh * 0.42, (w - 18 * u) * 0.64, Math.max(t, 5 * u));
      } else if (lod) {
        c.split("glass", 5 * u, y0 + fh * 0.28, w - 10 * u, fh * 0.3, 2, t); c.split("hi", 5 * u, y0 + fh * 0.58, w - 10 * u, fh * 0.2, 2, t);
        if (lod > 1) c.pane(5 * u, y0 + fh * 0.28, (w - 10 * u - t) / 2, fh * 0.5);
      } else c.R("glass", 5 * u, y0 + fh * 0.3, w - 10 * u, fh * 0.4);
    }
    if (!lod) return;
    c.R("deep", 5 * u, 0, w - 10 * u, fh * 0.72); c.R("board", 2 * u, fh * 0.72, w - 4 * u, 7 * u);   // the shop at its foot, a blank fascia
    cityCope(c, 0, hh, w);
    if (lod > 1) {                                                                                  // the blade signs: separate blank boards on brackets, sky between them
      var sn = Math.min(4, Math.floor((n - 2) / 1.6)), sh = fh * 0.92;
      for (i = 0; i < sn; i++) {
        var sy = fh * 1.5 + i * fh * 1.6, dark = (i + v) % 2 === 0;
        c.R(dark ? "trim" : "board", w + 3 * u, sy, 14 * u, sh);
        c.R("trim", w, sy + sh * 0.5 - t / 2, 3 * u + 1, t);
        if (!dark) c.R("trim", w + 10 * u - t / 2, sy + 5 * u, t, sh - 10 * u);
      }
    }
  }
  /* D: the podium and the tower standing on it. Odd v: the tower stands toward the left. */
  function cityD(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, FL = 30 * u, ph = Math.min(hh * 0.42, 122 * u), i, r, y;
    var tw = w * 0.56, tx = v % 2 ? w * 0.07 : w * 0.37;
    if (lod) { cityPlant(c, tx + tw * 0.16, hh, tw * 0.46, FL * 0.75); if (Math.round(w / u) % 2) cityRod(c, tx + tw * 0.82, hh, FL * 1.5); }
    c.R("front", 0, 0, w, ph);
    c.R("front", tx, ph, tw, hh - ph);
    if (lod) {
      var gf = ph * 0.38, nb = Math.max(2, Math.round((w - 16 * u) / (40 * u)));
      c.split("deep", 8 * u, 0, w - 16 * u, gf - 5 * u, nb, 8 * u);                                 // the arcade between its piers
      c.R("lite", 3 * u, gf - 5 * u, w - 6 * u, c.cp);
      c.split("glass", 8 * u, gf + (ph - gf) * 0.22, w - 16 * u, (ph - gf) * 0.5, lod > 1 ? Math.max(3, Math.round((w - 16 * u) / (21 * u))) : nb, lod > 1 ? 4 * u : 7 * u);
      cityCope(c, 0, ph, w);
      if (lod > 1) {                                                                                // the rail of the roof terrace beside the tower
        var rx = v % 2 ? tx + tw + 7 * u : 4 * u, rw = v % 2 ? w - 4 * u - rx : tx - 11 * u, np = Math.max(2, Math.round(rw / (26 * u)));
        c.R("trim", rx, ph + 11 * u, rw, t);
        for (i = 0; i <= np; i++) c.R("trim", rx + i * (rw - t) / np, ph, t, 11 * u);
      }
    }
    var body = hh - ph - (lod ? FL * 1.1 : 0), rows = Math.max(1, Math.round(body / (FL * (lod ? 2 : 3)))), chh = body / rows;
    var nc = Math.max(2, Math.round(tw / (44 * u))), cw = tw / nc;
    for (r = 0; r < rows; r++) {
      y = ph + r * chh;
      if (!lod) { c.R("glass", tx + 5 * u, y + chh * 0.25, tw - 10 * u, chh * 0.5); continue; }
      for (i = 0; i < nc; i++) {                                                                    // one two-storey bay of the frame
        var gx = tx + i * cw + 4 * u, gw2 = cw - 8 * u, hi = (i * 2 + r * 3 + v) % 5 === 0;
        if (lod > 1) {
          var p2 = (chh - 10 * u - t) / 2;
          c.R("glass", gx, y + 5 * u, gw2, p2); c.R(hi ? "hi" : "glass", gx, y + 5 * u + p2 + t, gw2, p2);
          if ((i + r) % 2) c.pane(gx, y + 5 * u + p2 + t, gw2, p2);
        } else c.R("glass", gx, y + 5 * u, gw2, chh - 10 * u);
      }
    }
    if (lod) { if (lod > 1) c.R("deep", tx + 5 * u, hh - FL * 0.9, tw - 10 * u, FL * 0.45); cityCope(c, tx, hh, tw); }
  }
  /* C: the corner building. Its corner entrance is at the left end (v bit 1: at the right). */
  function cityC(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, cw = Math.min(w * 0.3, 56 * u), cx = (v >> 1) % 2 ? w - cw : 0, ox = cx ? 0 : cw, i;
    var gf = lod ? 40 * u : 0, n = Math.max(2, Math.round((hh - gf - 10 * u) / (30 * u * (lod ? 1 : 2)))), fh = (hh - gf - 10 * u) / n, crest = lod ? 23 * u : 0;
    if (lod) cityPlant(c, ox + (w - cw) * 0.36, hh, (w - cw) * 0.46, 19 * u);
    c.R("front", 0, 0, w, hh);
    if (lod) c.R("front", cx, hh, cw, crest);                                                       // the raised parapet over the corner
    var fw = w - 10 * u, ng = Math.max(2, Math.round(fw / (36 * u)));
    for (i = 0; i < n; i++) {                                                                       // a ribbon window from end to end
      var yb = gf + i * fh + fh * 0.3, bh = fh * 0.46;
      if (lod > 1) {
        c.split("glass", 5 * u, yb, fw, bh * 0.6, ng, t); c.split("hi", 5 * u, yb + bh * 0.6, fw, bh * 0.4, ng, t);
        c.R("lite", 3 * u, yb - t, w - 6 * u, t);
        if (i % 2 === 0) c.pane(5 * u + (i % ng) * (fw + t) / ng, yb, (fw - (ng - 1) * t) / ng, bh);
      } else c.R("glass", 5 * u, yb, fw, bh);
    }
    if (lod) {
      c.R("deep", cx + cw * 0.22, 0, cw * 0.56, gf - 10 * u);                                       // the entrance, on the corner
      c.R("lite", cx + cw * 0.08, gf - 10 * u, cw * 0.84, c.cp);                                    // its canopy
      c.split("deep", ox + 7 * u, 0, w - cw - 14 * u, gf - 12 * u, Math.max(1, Math.round((w - cw) / (46 * u))), 7 * u);
      if (lod > 1) {
        c.R("board", ox + 4 * u, gf - 12 * u, w - cw - 8 * u, 6 * u);
        c.R("board", cx + cw * 0.16, hh - 9 * u, cw * 0.68, crest - u);                               // a blank plate on the parapet
      }
      cityCope(c, ox, hh, w - cw); cityCope(c, cx, hh + crest, cw);
    }
  }
  /* L: the low block. Odd v: its roof gear the other way round. */
  function cityL(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, n = Math.max(2, Math.round((hh - 6 * u) / (31 * u))), fh = (hh - 6 * u) / n, i, b;
    var nb = Math.max(1, Math.round((w - 12 * u) / (52 * u))), bw = (w - 12 * u) / nb;
    if (lod) {                                                                                      // what stands on the roof
      var hx = w * (v % 2 ? 0.16 : 0.6), tx = w * (v % 2 ? 0.5 : 0.07);
      c.R("shade", hx, hh, 34 * u, 28 * u); c.R("deep", hx + 20 * u, hh, 9 * u, 19 * u);            // the stair head and its door
      c.R("lite", hx - 1.5 * u, hh + 28 * u - c.cp, 37 * u, c.cp);
      for (i = 0; i < (w > 190 * u ? 2 : 1); i++) cityTank(c, tx + i * 40 * u, hh);                 // water tanks on legs
      if (w > 215 * u) c.split("shade", w * (v % 2 ? 0.8 : 0.84) - 20 * u, hh, 38 * u, 12 * u, 2, 5 * u);   // condensers
      c.R("trim", 2 * u, hh + 13 * u, w - 4 * u, t);                                                // the roof fence: a rail on posts
      var np = Math.max(2, Math.round(w / (30 * u)));
      for (i = 0; i <= np; i++) c.R("trim", 2 * u + i * (w - 4 * u - t) / np, hh, t, 13 * u);
    }
    c.R("front", 0, 0, w, hh);
    if (!lod) return;
    c.split("deep", 7 * u, 0, w - 14 * u, fh * 0.74, nb, 8 * u);                                    // shop fronts
    for (b = 0; b < nb; b++) if ((b + v) % 3 !== 1) c.R((b + v) % 2 ? "board" : "trim", 6 * u + b * bw + 2 * u, fh * 0.6, bw - 4 * u, 8 * u);   // blank awnings
    for (i = 1; i < n; i++) for (b = 0; b < nb; b++) {                                              // windows in pairs, on one sill
      var wx = 6 * u + b * bw + bw * 0.13, ww = bw * 0.32, wy = i * fh + fh * 0.3, wh = fh * 0.48;
      c.R("glass", wx, wy, ww, wh); c.R("glass", wx + bw * 0.42, wy, ww, wh);
      if (lod > 1) { c.R("lite", wx - 2 * u, wy - t, bw * 0.74 + 4 * u, t); if ((b + i) % 2 === 0) c.pane(wx, wy, ww, wh); }
    }
    cityCope(c, 0, hh, w);
  }
  /* B: the building under a billboard */
  function cityB(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, n = Math.max(3, Math.round((hh - 8 * u) / (31 * u * (lod ? 1 : 2)))), fh = (hh - 8 * u) / n, i;
    var bwid = w * 0.92, bx = w * 0.04, bh = Math.min(80 * u, w * 0.5), gap = 25 * u, by = hh + gap;
    // the billboard: a blank board on a braced steel frame, standing on the roof
    var post = [bx + bwid * 0.12, bx + bwid * 0.5, bx + bwid * 0.88];
    for (i = 0; i < 3; i++) c.R("trim", post[i] - t / 2, hh, t, gap + 2);
    if (lod) for (i = 0; i < 2; i++) {
      var xa = post[i * 2] + (i ? -t / 2 : t / 2), xb = post[1] + (i ? t / 2 : -t / 2);
      c.P("trim", [xa, hh, xb, by - t, xb, by, xa, hh + t]);
    }
    c.R("board", bx, by, bwid, bh);
    c.R("trim", bx, by, bwid, t); c.R("trim", bx, by + bh - t, bwid, t); c.R("trim", bx, by, t, bh); c.R("trim", bx + bwid - t, by, t, bh);
    if (lod) {
      c.cap("trim", bx + 11 * u, by + bh * 0.46, bwid * 0.5, bh * 0.24);
      c.R("trim", bx + 11 * u, by + bh * 0.2, bwid * 0.3, Math.max(t, 6 * u)); c.R("trim", bx + 11 * u + bwid * 0.36, by + bh * 0.2, bwid * 0.2, Math.max(t, 6 * u));
    }
    c.R("front", 0, 0, w, hh);
    var sgx = w * 0.6, sgw = lod ? Math.max(17 * u, w * 0.13) : 0, lx = 6 * u, lw = (lod ? sgx - 6 * u : w - 6 * u) - lx, rx = sgx + sgw + 6 * u, rw = w - 6 * u - rx;
    for (i = 1; i < n; i++) {
      var wy = i * fh + fh * 0.26;
      if (lod > 1) {
        c.split("glass", lx, wy, lw, fh * 0.32, 2, 7 * u); c.split("hi", lx, wy + fh * 0.32, lw, fh * 0.2, 2, 7 * u);
        c.R("glass", rx, wy, rw, fh * 0.32); c.R("hi", rx, wy + fh * 0.32, rw, fh * 0.2);
        if (i % 2) c.pane(lx, wy, (lw - 7 * u) / 2, fh * 0.52);
      } else { c.R("glass", lx, wy, lw, fh * 0.5); if (lod) c.R("glass", rx, wy, rw, fh * 0.5); }
    }
    if (!lod) return;
    c.split("deep", 6 * u, 0, w - 12 * u, fh * 0.72, 2, 8 * u);
    c.R("board", sgx, hh * 0.24, sgw, hh * 0.62);                                                   // the wall sign, blank blocks
    var bl = (hh * 0.62 - 8 * u) / 3;
    for (i = 0; i < 3; i++) c.R("trim", sgx + 4.5 * u, hh * 0.24 + 7 * u + i * bl, sgw - 9 * u, bl - 6 * u);
    cityCope(c, 0, hh, w);
  }
  /* X: the building site. v: bit 0 moves the crane's mast, bit 1 turns its jib to the left. */
  var CITY_MAST = 150;                   // how far the crane's mast stands above the roofline, at scale 1
  function cityX(c, w, hh, v) {
    var u = c.u, lod = c.lod, t = c.t, cell = 32 * u * (lod > 1 ? 1 : 1.6), i, y;
    var nx = Math.max(2, Math.round(w / cell)), cwd = w / nx, ny = Math.max(3, Math.round(hh / cell)), chh = hh / ny;
    // the steel frame: dark between the floors, pale columns and beams inside it (none down its two ends), every
    // other column standing a stub above the last floor
    c.R("deep", 0, 0, w, hh);
    if (lod) {
      for (i = 1; i < nx; i++) c.R("lite", i * cwd - t / 2, 0, t, hh + (i % 2 ? 12 * u : 0));
      for (i = 1; i <= ny; i++) c.R("lite", 0, i * chh - t, w, t);
    }
    c.layer();
    // the mesh sheet: the upper floors up to the last one, whose steel is still bare; it steps down toward one end
    var m1 = Math.round(ny * 0.52) * chh, m2 = Math.round(ny * 0.26) * chh, m3 = Math.min(chh * 0.55, 22 * u), x2 = Math.round(nx * 0.4) * cwd, x3 = Math.round(nx * 0.72) * cwd, mtop = hh - (lod ? chh : 0);
    c.R("front", 0, m1, w, mtop - m1); c.R("front", x2, m2, w - x2, m1 - m2 + 1); c.R("front", x3, m3, w - x3, m2 - m3 + 1);
    if (lod) {
      for (i = 1; i < nx; i++) { var sx = i * cwd, sy = sx >= x3 - 1 ? m3 : sx >= x2 - 1 ? m2 : m1; c.R("trim", sx - t / 2, sy, t, mtop - sy); }
      for (y = m1 + 2 * chh; y < mtop - chh * 0.5; y += 2 * chh) c.R("trim", 0, y - t / 2, w, t);
      c.R("board", -3 * u, 0, w + 6 * u, 24 * u); c.R("safety", -3 * u, 15 * u, w + 6 * u, Math.max(t, 4 * u));   // the hoarding
    }
    var top = c.at(w * (v % 2 ? 0.34 : 0.62), hh + CITY_MAST * u);
    c.info.crane = [top[0], top[1], u, v, lod];
  }
  var CITY_TYPES = { G: cityG, M: cityM, S: cityS, P: cityP, D: cityD, C: cityC, L: cityL, B: cityB, X: cityX };

  /* A row, composed by hand: [type, x, width, height, variant, material] from left to right. x is the
     building's left edge, in the coordinates the row was composed in (dx moves them into the tier's own).
     ref is the row's usual roofline, for SKYLINE_SIZE. A building is pushed right if it would touch the
     one before it, so inside a row nothing overlaps and the drawing order cannot matter. */
  function cityRow(look, baseY, ref, dx, spec) {
    var items = [], cur = -1e9, u = look.u, S = SKYLINE_SIZE, i, j;
    for (i = 0; i < spec.length; i++) {
      var e = spec[i], t = e[0], w = e[2], xr = t === "P" ? 17 * u : 0;
      var x = Math.round(Math.max(e[1] + dx, cur + 2)), hh = Math.max(50, Math.round(e[3] * S.base + (e[3] - ref) * (S.amp - 1)));
      items.push({ t: t, x: x, w: w, h: hh, v: e[4] || 0, m: e[5] || CITY_MATS[t], x0: x - 6, x1: x + w + xr + 6, node: null, info: null, top: 0 });
      cur = x + w + xr;
    }
    var N = 1;                                      // the most buildings ever in view at once
    for (i = 0; i < items.length; i++) { var n = 0; for (j = i; j < items.length && items[j].x0 < items[i].x1 + 1985; j++) n++; if (n > N) N = n; }
    return { look: look, baseY: baseY, items: items, N: N + 1, cranes: null };
  }
  // one building: drawn once and kept. data-city names its type (the crane and the light layer are not in it)
  function cityNode(it, row) {
    if (it.node) return it.node;
    var look = row.look, c = cityCtx(it.x, row.baseY, look.u, look.lod);
    CITY_TYPES[it.t](c, it.w, it.h, it.v);
    it.info = c.info; it.top = c.top();
    return it.node = h("g", {
      "data-city": it.t, "data-roof": row.baseY - it.h, "data-layer": row.still ? "row" : null,
      "data-cache": "city-" + [it.t, it.x, it.w, it.h, it.v, it.m, row.baseY, look.u, look.air].join("_"), "data-box": c.box()
    }, c.done(cityPal(it.m, look.air)));
  }
  /* Draw a row. off is the tier's x offset on screen. Each building keeps its own slot in the list (its
     index modulo the slot count), so one entering or leaving the picture touches only its own slot and the
     list never changes length. */
  var CITY_EMPTY = h("g", null);
  function CityRow(row, off) {
    var it = row.items, N = row.N, out = null, i, j;
    for (i = 0; i < it.length; i++) if (it[i].x1 + off > -30 && it[i].x0 + off < 1950) {
      if (!out) { out = []; for (j = 0; j < N; j++) out.push(CITY_EMPTY); }
      out[i % N] = cityNode(it[i], row);
    }
    return out ? h("g", null, out) : CITY_EMPTY;      // a row wholly out of view (the far copy of scene 03's loop) is one empty group
  }
  /* The tower cranes of a row, each standing behind its building site: the mast and the arm (jib,
     counter-jib, ties, counterweight) are drawn once; slewing is the arm's width changing as it turns away
     from us, very slowly. The trolley runs along the jib and the hook rises and falls on their own slow
     phases. */
  var CITY_JIB = 185;                    // the jib's length at scale 1
  function cityArm(u, pal) {
    var t = Math.max(3, 3.6 * u), JL = CITY_JIB * u, CL = 54 * u, AP = 34 * u, steel = "", i;
    var n1 = function (v) { return Math.round(v * 10) / 10; };
    var R = function (x, y, w, hh) { return "M" + n1(x) + "," + n1(y) + "h" + n1(w) + "v" + n1(hh) + "h" + n1(-w) + "z"; };
    var Q = function (p) { var d = ""; for (var q = 0; q < p.length; q += 2) d += (q ? "L" : "M") + n1(p[q]) + "," + n1(p[q + 1]); return d + "z"; };
    var topY = function (x) { return -14 * u + (x / JL) * 9 * u; };                    // the jib's top chord, falling toward the tip
    steel += R(0, -t, JL - 15 * u, t + 1);
    steel += Q([2 * u, topY(0), JL - 15 * u, topY(JL - 15 * u), JL - 15 * u, topY(JL - 15 * u) + t, 2 * u, topY(0) + t]);
    var ns = 10, sg = (JL - 19 * u) / ns;
    for (i = 0; i < ns; i++) {
      var xa = 2 * u + i * sg, xb = xa + sg, up = i % 2 === 0;
      steel += Q([xa, up ? -t : topY(xa) + t, xa + t, up ? -t : topY(xa) + t, xb + t, up ? topY(xb) + t : -t, xb, up ? topY(xb) + t : -t]);
    }
    steel += Q([0, -AP, JL * 0.6, topY(JL * 0.6), JL * 0.6, topY(JL * 0.6) + t, 0, -AP + t]);        // tie to the jib
    steel += Q([0, -AP, -CL + 8 * u, -t - 2, -CL + 8 * u, -2, 0, -AP + t]);                          // tie to the counter-jib
    steel += R(-CL, -t - 1, CL, t + 2);
    return h("g", null,
      h("path", { d: steel, fill: pal.lite }),
      h("path", { d: R(-CL, 0, 15 * u, 15 * u), fill: pal.deep }),
      h("path", { d: R(JL - 15 * u, -t - 3 * u, 15 * u, t + 4 * u), fill: pal.safety }));
  }
  // the mast from the crane's head down to the roofline: two chords and a zigzag web (one bar when far away)
  function cityCraneMast(u, pal, lod) {
    var t = Math.max(3, 3.6 * u), hw = 6.5 * u, len = CITY_MAST * u, seg = 15 * u, d = "", k = 0, y;
    var n1 = function (v) { return Math.round(v * 10) / 10; };
    var R = function (x, y0, w, hh) { return "M" + n1(x) + "," + n1(y0) + "h" + n1(w) + "v" + n1(hh) + "h" + n1(-w) + "z"; };
    if (lod > 1) {
      d = R(-hw, 0, t, len) + R(hw - t, 0, t, len);
      for (y = len; y > seg * 0.5; y -= seg, k++) {
        var xa = k % 2 ? hw - t : -hw, xb = k % 2 ? -hw : hw - t, y1 = Math.max(0, y - seg);
        d += "M" + n1(xa) + "," + n1(y) + "h" + n1(t) + "L" + n1(xb + t) + "," + n1(y1) + "h" + n1(-t) + "z";
      }
    } else d = R(-Math.max(2.5, 4 * u), 0, Math.max(5, 8 * u), len);
    return h("path", { d: d, fill: pal.lite });
  }
  function cityCraneHead(u, pal) {
    var t = Math.max(3, 3.6 * u);
    return h("g", null,
      h("rect", { x: (-t / 2).toFixed(1), y: (-34 * u).toFixed(1), width: t.toFixed(1), height: (34 * u).toFixed(1), fill: pal.lite }),
      h("rect", { x: (-8.5 * u).toFixed(1), y: 0, width: (17 * u).toFixed(1), height: (6 * u).toFixed(1), fill: pal.deep }),
      h("rect", { x: (3 * u).toFixed(1), y: (5 * u).toFixed(1), width: (14 * u).toFixed(1), height: (13 * u).toFixed(1), fill: pal.board }),
      h("rect", { x: (9 * u).toFixed(1), y: (7 * u).toFixed(1), width: (8 * u).toFixed(1), height: (6 * u).toFixed(1), fill: pal.deep }));
  }
  // where something at x in a tier stands when the tier has moved by off; on a loop of length tile, its nearest copy
  function cityAt(x, off, tile) { x += off || 0; return tile ? ((x + 960) % tile + tile) % tile - 960 : x; }
  // (round 11) L = the loop the scene runs on, if it has one: the slewing, the trolley and the hook then each
  // go round a whole number of times in it (in the finale: once each, on their own phases)
  function CityCranes(row, time, off, tile, L) {
    if (!row.cranes) {
      row.cranes = [];
      row.items.forEach(function (it, i) {
        if (it.t !== "X") return;
        cityNode(it, row);
        var k = it.info.crane, pal = cityPal(it.m, row.look.air);
        row.cranes.push({ x: k[0], y: k[1], u: k[2], dir: (k[3] >> 1) % 2 ? -1 : 1, ph: i * 1.7 + it.x * 0.003, pal: pal, mast: cityCraneMast(k[2], pal, k[4]), arm: cityArm(k[2], pal), head: cityCraneHead(k[2], pal) });
      });
    }
    var wSlew = loopW(0.11, L), wTrolley = loopW(0.083, L), wHook = loopW(0.097, L);
    return h("g", null, row.cranes.map(function (k) {
      var u = k.u, t = Math.max(3, 3.6 * u), s = (0.76 + 0.2 * Math.sin(time * wSlew + k.ph)) * k.dir;
      var tr = (0.36 + 0.3 * (0.5 + 0.5 * Math.sin(time * wTrolley + k.ph * 2.1))) * CITY_JIB * u * s;
      var drop = (44 + 22 * Math.sin(time * wHook + k.ph * 1.3)) * u;
      return h("g", { transform: "translate(" + cityAt(k.x, off, tile).toFixed(1) + "," + k.y + ")" },
        k.mast,
        h("g", { transform: "scale(" + s.toFixed(4) + ",1)" }, k.arm),
        h("rect", { x: (tr - t / 2).toFixed(1), y: 0, width: t.toFixed(1), height: drop.toFixed(1), fill: k.pal.deep }),
        h("rect", { x: (tr - 4.5 * u).toFixed(1), y: drop.toFixed(1), width: (9 * u).toFixed(1), height: (8 * u).toFixed(1), fill: k.pal.safety }),
        k.head);
    }));
  }
  /* Window light: a thin layer over a tier, a pure function of time. def (in the coordinates the rows were
     composed in, dx as for the rows): sheen [[x, phase]] = the glass tower nearest x; glint [[x, height
     above the ground, period, phase]] and warm [[x, height, phase]] = the pane nearest that point. A row
     later in the list stands in front: nothing is lit behind it, and the sheen stops at its roofs. */
  function cityLights(rows, dx, def) {
    var L = { sheen: [], glint: [], warm: [] }, taken = [];
    rows.forEach(function (row) { row.items.forEach(function (it) { cityNode(it, row); }); });
    // the top of whatever stands in front of the span x0..x1 of row number ri (a row later in the list is in front)
    var cover = function (ri, x0, x1) {
      var top = 1e9;
      for (var j = ri + 1; j < rows.length; j++) rows[j].items.forEach(function (f) { if (f.x - 4 < x1 && f.x + f.w + 4 > x0 && f.top < top) top = f.top; });
      return top;
    };
    var near = function (x, y, glass, room) {
      var best = null, bd = 1e9;
      rows.forEach(function (row, ri) {
        row.items.forEach(function (it) {
          if (Math.abs(it.x + it.w / 2 - x) > 240) return;
          if (glass) {                                 // the glass of a tower, down to the roofs in front of it
            var dg = Math.abs(it.x + it.w / 2 - x), g = it.info.glass;
            if (g && dg < bd) { bd = dg; best = [g[0], g[1], g[2], Math.min(g[3], cover(ri, g[0], g[0] + g[2]) - 3 - g[1])]; }
            return;
          }
          (it.info.panes || []).forEach(function (p) {
            var dd = Math.abs(p[0] + p[2] / 2 - x) + Math.abs(p[1] + p[3] / 2 - (row.baseY - y));
            if (dd < bd && !(room && p[3] > p[2] * 1.6) && taken.indexOf(p) < 0 && cover(ri, p[0], p[0] + p[2]) > p[1] + p[3]) { bd = dd; best = p; }
          });
        });
      });
      if (best && !glass) taken.push(best);            // one light a pane
      return best;
    };
    (def.sheen || []).forEach(function (s) { var g = near(s[0] + dx, 0, true); if (g && g[3] > 40) L.sheen.push({ g: g, ph: s[1] }); });
    (def.glint || []).forEach(function (s) { var p = near(s[0] + dx, s[1]); if (p) L.glint.push({ r: p, T: s[2], ph: s[3] }); });
    (def.warm || []).forEach(function (s) { var p = near(s[0] + dx, s[1], false, true); if (p) L.warm.push({ r: p, ph: s[2] }); });
    return L;
  }
  // (round 11) loop = the loop the scene runs on, if it has one: the sheen's round, every glint's period and the
  // lamps' slow breath then each go into it a whole number of times
  function CityLights(L, time, off, tile, loop) {
    var sheenT = loopT(20, loop), warmT = loopT(31, loop), turn = loop ? 2 * Math.PI : 6.2832;
    return h("g", null,
      // the sheen: two bands of sky sliding down the glass on the light's diagonal, 11 s of travel in every 20
      L.sheen.map(function (s) {
        var g = s.g, p = ((((time + s.ph) % sheenT) + sheenT) % sheenT) / 11;
        if (p >= 1) return h("path", { d: "M0,0", fill: DAY.cityWhite, opacity: 0 });
        var xl = cityAt(g[0], off, tile), xr = xl + g[2], sl = g[2] * 0.85, yr = g[1] - 130 - sl + (g[3] + sl + 150) * p;
        var band = function (a, b) { return _polyD(_clipPoly([[xr, yr + a], [xr, yr + b], [xl, yr + b + sl], [xl, yr + a + sl]], xl, g[1], xr, g[1] + g[3])); };
        return h("path", { d: (band(0, 74) + band(92, 108)) || "M0,0", fill: DAY.cityWhite, opacity: (0.24 * Math.pow(Math.sin(Math.PI * p), 0.7)).toFixed(3) });
      }),
      // single panes that catch the sun and let it go, each on its own slow phase
      L.glint.map(function (s) {
        var k = Math.max(0, Math.sin(time * turn / loopT(s.T, loop) + s.ph));
        return h("rect", { x: cityAt(s.r[0], off, tile).toFixed(1), y: s.r[1], width: s.r[2], height: s.r[3], fill: DAY.lit, opacity: (0.92 * k * k * k).toFixed(3) });
      }),
      // a room with its lamp on: always warm, brightening and settling very slowly
      L.warm.map(function (s) {
        var k = 0.5 - 0.5 * Math.cos(time * turn / warmT + s.ph), wx = cityAt(s.r[0], off, tile).toFixed(1);
        return h("g", null,
          h("rect", { x: wx, y: s.r[1], width: s.r[2], height: s.r[3], fill: DAY.warm }),
          h("rect", { x: wx, y: s.r[1], width: s.r[2], height: s.r[3], fill: DAY.cityWarmLit, opacity: (0.8 * k).toFixed(3) }));
      }));
  }
  /* ---- scenes 01 and 02: the street's skyline, three tiers. Composed in scene 01's screen coordinates
     (scene 02 shows the same rows 1092 px further on for the near tier, 672 for the far, 378 for the deep).
     The tallest and strongest stand right of x 1150; left of it nothing rises into the headline; round
     Tokyo Tower (x 1500 to 1750) the near tier is left open and the far tier kept low. In scene 02 the
     glass tower and the building site frame the warehouse on the right. ---- */
  var _cityW = null;
  function cityWorld() {
    if (_cityW) return _cityW;
    var c = {
      deep: cityRow(CITY_LOOK.deep, GROUND, 320, -36, [
        ["M", -82, 152, 300, 0, "c"], ["G", 85, 99, 400, 0, "n"], ["S", 224, 124, 360, 0, "c"], ["D", 385, 185, 420, 0, "c"],
        ["M", 618, 172, 320, 0, "c"], ["G", 824, 96, 410, 1, "n"], ["S", 974, 118, 400, 0, "c"], ["G", 1099, 105, 500, 0, "n"],
        ["S", 1422, 106, 470, 0, "c"], ["M", 1544, 162, 280, 0, "c"], ["D", 1759, 175, 430, 0, "c"],
        ["G", 1967, 105, 520, 0, "n"], ["S", 2106, 124, 450, 0, "c"], ["M", 2268, 172, 330, 0, "c"],
        ["G", 2458, 96, 400, 1, "n"]]),
      farBack: cityRow(CITY_LOOK.farBack, GROUND, 400, -64, [
        ["G", 114, 132, 380, 1, "n"], ["S", 586, 144, 400, 0, "c"], ["G", 1188, 156, 612, 0, "g"],
        ["S", 1360, 132, 500, 0, "d"], ["S", 2096, 144, 420, 1, "c"]]),
      far: cityRow(CITY_LOOK.far, GROUND, 340, -64, [
        ["S", 3, 155, 400, 1, "c"], ["M", 234, 198, 330, 0, "t"], ["D", 434, 255, 400, 0, "c"], ["C", 726, 154, 330, 0, "t"],
        ["B", 901, 131, 300, 0, "c"], ["D", 1040, 235, 440, 0, "t"], ["M", 1278, 178, 340, 3, "c"],
        ["M", 1488, 208, 270, 0, "t"], ["X", 1737, 171, 420, 0, "m"], ["S", 1938, 157, 500, 1, "c"],
        ["C", 2154, 166, 360, 0, "t"], ["M", 2332, 178, 300, 0, "c"], ["G", 2512, 143, 470, 1, "g"]]),
      nearBack: cityRow(CITY_LOOK.nearBack, GROUND, 340, -104, [
        ["C", -24, 224, 340, 0, "c"], ["S", 376, 194, 380, 0, "d"], ["G", 615, 163, 400, 1, "n"], ["C", 808, 192, 300, 0, "c"],
        ["G", 1209, 171, 400, 0, "n"], ["S", 2016, 194, 390, 1, "c"], ["B", 2263, 157, 300, 0, "d"],
        ["G", 2522, 174, 600, 0, "n"], ["X", 2698, 229, 430, 0, "m"], ["S", 2956, 184, 420, 0, "c"]]),
      near: cityRow(CITY_LOOK.near, GROUND, 260, -104, [
        ["L", -164, 244, 150, 0, "t"], ["P", 156, 70, 310, 0, "d"], ["M", 264, 266, 300, 1, "t"], ["B", 570, 170, 240, 0, "c"],
        ["L", 746, 204, 130, 1, "t"], ["M", 1000, 240, 335, 0, "c"], ["P", 1396, 70, 300, 1, "d"],
        ["D", 1732, 308, 400, 1, "d"], ["L", 2046, 234, 150, 0, "t"], ["C", 2285, 205, 260, 0, "c"],
        ["M", 2546, 246, 300, 1, "t"], ["L", 2794, 244, 140, 1, "c"], ["B", 3040, 170, 250, 1, "d"]])
    };
    stillRows([c.farBack, c.far, c.nearBack, c.near]);       // scenes 01 and 02 draw these four rows as still pictures
    c.farLights = cityLights([c.farBack, c.far], -64, { sheen: [[1285, 0]] });
    c.nearLights = cityLights([c.nearBack, c.near], -104, {
      sheen: [[2633, 10]],
      glint: [[1110, 250, 13, 0.4], [1436, 190, 17, 2.6], [1870, 300, 11, 4.4], [2620, 430, 15, 1.2], [2960, 110, 19, 3.3]],
      warm: [[1905, 262, 0.8], [2870, 75, 3.6]]
    });
    return _cityW = c;
  }
  /* ---- scene 03: the city along the expressway, two tiers on a 3840 px loop (the scene only ever
     travels about 330 px of the far tier and 760 of the near one). Low where Mt Fuji stands behind it
     (the first 1500 px of the far tier, 1950 of the near), so the mountain reads whole above the roofs;
     the towers stand to the right of it. ---- */
  var CITY_TILE = 3840, _cityT = null;
  function cityTransit() {
    if (_cityT) return _cityT;
    var c = {
      farBack: cityRow(CITY_LOOK.farBack, ROAD_Y, 380, 0, [
        ["G", 135, 127, 300, 0, "n"], ["S", 668, 132, 330, 0, "c"], ["G", 1096, 124, 320, 1, "g"],
        ["G", 1562, 150, 540, 0, "g"], ["S", 1768, 132, 470, 0, "d"], ["G", 1994, 132, 430, 1, "n"],
        ["S", 2608, 132, 420, 0, "c"], ["G", 3152, 138, 470, 0, "g"], ["S", 3449, 127, 380, 1, "d"]]),
      far: cityRow(CITY_LOOK.far, ROAD_Y, 300, 0, [
        ["M", 32, 198, 280, 0, "c"], ["C", 256, 154, 320, 0, "t"], ["M", 442, 178, 250, 1, "c"], ["D", 625, 225, 340, 0, "t"],
        ["S", 864, 146, 330, 0, "c"], ["C", 1026, 154, 300, 0, "t"], ["M", 1212, 198, 290, 0, "c"],
        ["B", 1449, 131, 290, 0, "t"], ["D", 1655, 245, 470, 0, "c"], ["M", 1922, 188, 370, 0, "t"],
        ["S", 2123, 157, 500, 1, "c"], ["X", 2299, 171, 390, 0, "m"], ["M", 2492, 198, 300, 1, "c"],
        ["C", 2704, 166, 340, 0, "t"], ["B", 2889, 131, 260, 0, "c"], ["D", 3045, 245, 420, 1, "t"],
        ["M", 3312, 208, 280, 0, "c"], ["S", 3534, 146, 350, 0, "t"]]),
      nearBack: cityRow(CITY_LOOK.nearBack, ROAD_Y, 320, 0, [
        ["S", 86, 184, 330, 0, "d"], ["M", 696, 224, 290, 0, "d"], ["G", 1173, 152, 330, 1, "n"],
        ["S", 1458, 172, 330, 1, "d"], ["G", 1993, 171, 450, 0, "n"], ["X", 2201, 229, 380, 0, "m"],
        ["S", 2516, 194, 420, 0, "c"], ["G", 2945, 165, 400, 1, "n"], ["B", 3263, 157, 300, 0, "d"],
        ["S", 3518, 172, 340, 1, "c"]]),
      near: cityRow(CITY_LOOK.near, ROAD_Y, 240, 0, [
        ["L", -14, 244, 160, 0, "t"], ["M", 244, 246, 300, 0, "c"], ["P", 554, 70, 320, 0, "d"], ["L", 643, 224, 150, 1, "c"],
        ["C", 895, 205, 270, 0, "t"], ["L", 1106, 214, 160, 0, "c"], ["M", 1364, 251, 310, 1, "t"],
        ["P", 1684, 68, 310, 1, "d"], ["L", 1776, 224, 150, 0, "t"], ["M", 2074, 236, 290, 0, "c"],
        ["L", 2336, 234, 140, 1, "t"], ["D", 2622, 308, 430, 0, "d"], ["C", 2965, 205, 280, 0, "t"],
        ["M", 3214, 246, 300, 1, "c"], ["P", 3524, 70, 310, 0, "d"], ["L", 3613, 204, 150, 0, "t"]])
    };
    c.lights = cityLights([c.nearBack, c.near], 0, {
      sheen: [[1250, 4]],
      glint: [[385, 200, 13, 0.4], [597, 180, 17, 2.6], [1020, 170, 11, 4.4], [2790, 300, 15, 1.2], [2200, 210, 19, 3.3]],
      warm: [[1726, 200, 0.8], [2470, 80, 3.6]]
    });
    return _cityT = c;
  }
  /* ---- scene 05: the finale's city, round 4 (2026-11-15): composed again around the airliner's climb.
     When this was composed the plane left the runway along the line y = 968 - 0.56 (x - 614). (Round 5 made
     its climb steeper, see PLANE below: the plane is above that line everywhere now, so all of this holds
     with room to spare.) Everything it flies over stays under that line: between the airport and Tokyo Tower every roof
     is at least 50 px below it, right of the Tower at least 60 px, and nothing on a roof (rods, plant, the
     crane) comes nearer than 25 px. So the skyline is a low belt in front of Mt Fuji in two depths and two
     values (the pale far row shows where the nearer row is low), open sky over the depot where the plane
     climbs out, a few roofs stepping up toward the Tower, the Tower's own corridor kept low, and the knot of
     towers right of the Tower rising to the right, parallel to the climb. Heights are written as the stage
     y of the roof (F, B, N below), because the line is in stage coordinates. ---- */
  var _cityN = null;
  function cityFinale() {
    if (_cityN) return _cityN;
    var S = SKYLINE_SIZE;
    // a building's height in its row's own units, from the stage y its roof should stand at
    var at = function (roofY, baseY, ref) { return (baseY - roofY + ref * (S.amp - 1)) / (S.base + S.amp - 1); };
    var F = function (y) { return at(y, 1008, 300); }, B = function (y) { return at(y, 1010, 300); }, N = function (y) { return at(y, 1010, 220); };
    var c = {
      far: cityRow(CITY_LOOK.far, 1008, 300, 0, [
        ["S", -24, 104, F(838), 1, "c"], ["D", 262, 170, F(810), 1, "c"], ["G", 470, 82, F(826), 1, "g"],
        ["S", 1012, 96, F(812), 1, "c"], ["G", 1168, 82, F(724), 0, "g"], ["M", 1256, 160, F(800), 0, "c"],
        ["S", 1474, 118, F(566), 1, "t"], ["G", 1612, 140, F(492), 0, "g"], ["D", 1772, 190, F(392), 1, "c"]]),
      back: cityRow(CITY_LOOK.nearBack, 1010, 300, 0, [
        ["L", -30, 150, B(900), 0, "c"], ["M", 150, 188, B(862), 1, "t"], ["P", 384, 62, B(838), 0, "d"],
        ["C", 464, 142, B(882), 2, "c"],
        ["P", 1052, 60, B(792), 1, "c"], ["C", 1132, 106, B(756), 2, "d"],
        ["D", 1508, 186, B(610), 0, "d"], ["X", 1712, 190, B(590), 2, "m"]]),
      front: cityRow(CITY_LOOK.near, 1010, 220, 0, [
        ["M", 1494, 200, N(806), 0, "c"], ["L", 1712, 226, N(856), 1, "t"]])
    };
    c.lights = cityLights([c.far, c.back, c.front], 0, {
      sheen: [[1682, 2]],
      glint: [[244, 90, 13, 0.4], [530, 80, 17, 2.6], [1172, 190, 11, 4.4], [1600, 130, 15, 1.2], [1810, 90, 19, 3.3]],
      warm: [[1590, 300, 0.8], [1830, 60, 3.6]]
    });
    return _cityN = c;
  }
  /* Tokyo Tower, round 3: drawn again as ONE straight-on flat elevation, symmetric about its centre line.
     The far face stands exactly behind the near face, so there is one lattice, not two. Depth is shown by
     overlap and value only: what stands inside the tower (the lift shaft, the secondary bracing, the
     podium, the decks' corbels) is drawn behind the lattice and a tone down.
     - The ground: one level slab; a stepped footing under each leg; the low podium building that stands
       under the tower, between the legs, the legs overlapping its ends.
     - Two legs, each an open lattice column (two chords, X bracing, struts) you can see the sky through.
       A trussed arch (two chords and the posts between them) springs from leg to leg and is hung from
       the girder.
     - Above the girder: corner posts, one big X per panel with a gusset where it crosses, a rail closing
       each panel; behind them the lift shaft up the middle and a diamond of secondary bracing.
     - The two-storey main deck and the small top deck are flat boxes with glazing, each carried on a
       stepped corbel, each putting a level band of shade on the lattice just under it; then the antenna
       drum, the banded mast stepping in as it rises, the needle and its lamp.
     - Orange and white bands run over the whole height. Light shows as flat tone, a lighter top edge on
       the girder and the rails, and the shade under the decks; nothing has a lit or a shaded side.
     Coordinates: t = height as a fraction of the tower, a = px right of the centre line.
     Same props, place, height and footprint as before. Two cached groups, with the moving parts between
     and after them, all pure functions of p.time: a reflection crossing the main deck's glass, the lift
     car riding inside the lattice between the podium roof and the main deck, the aviation lamp at the tip. */
  var _ttMemo = {};
  DAY.towerOrange = "#e4553b";        // Tokyo Tower's own red-orange (nothing else uses it)
  DAY.towerOrangeLit = "#f08a6c";     // top edges that catch the sun
  DAY.towerOrangeShade = "#ab4a45";   // orange inside the tower and under the decks: pushed toward navy
  DAY.towerWhite = "#f5f8fc";         // white bands, deck panels, copings, footings
  DAY.towerWhiteShade = "#c6d3e9";    // white inside the tower and under the decks: periwinkle
  DAY.towerStone = "#dde4ed";         // the podium's wall
  DAY.towerSteel = "#b3bfd1";         // roofs, skirts, shade on the stone, the ground slab
  DAY.towerSteelShade = "#8693aa";    // the corbels under the decks
  DAY.towerGlass = "#364b70";         // deck and podium glazing
  DAY.towerGlassSky = "#7c9ac5";      // the sky reflected across the top of a pane
  DAY.towerLamp = "#c23f2f";          // the aviation lamp, resting
  DAY.towerLampLit = "#ffc4b2";       // the aviation lamp, lit
  function TokyoTower(p) {
    var cx = p.cx, baseY = p.baseY, H = p.h, time = p.time || 0, u = H / 770;
    var key = cx + "|" + baseY + "|" + H, m = _ttMemo[key];
    if (!m) {
      var r1 = function (v) { return Math.round(v * 10) / 10; };
      var PLZ = 2 * u, HT = H - PLZ, HW0 = 115 * u;                    // the ground slab; tower height; half width at the ground
      var T_G = 0.2, T_D0 = 0.42, T_D1 = 0.478, T_U1 = 0.737, T_U2 = 0.768;    // girder; main deck; top deck
      var Y = function (t) { return baseY - PLZ - t * HT; };
      var hw = function (t) {                                          // half width: a flare to the main deck, a straight taper above it
        if (t <= T_D0) return HW0 * Math.exp(-2.867 * t);
        if (t <= T_D1) return (34.5 - (t - T_D0) / (T_D1 - T_D0) * 3.5) * u;
        return (31 - Math.min(1, (t - T_D1) / (T_U1 - T_D1)) * 18) * u;
      };
      var both = function (fn) { fn(-1); fn(1); };                     // everything is drawn once each side of the centre line

      var lay = {};
      var add = function (k, q) {                                      // one closed shape into colour layer k, all wound one way so overlaps never cancel
        var n = q.length, ar = 0, s = "", i;
        for (i = 0; i < n; i += 2) ar += q[i] * q[(i + 3) % n] - q[(i + 2) % n] * q[i + 1];
        if (ar < 0) { var rv = []; for (i = n - 2; i >= 0; i -= 2) rv.push(q[i], q[i + 1]); q = rv; }
        for (i = 0; i < n; i += 2) s += (i ? "L" : "M") + r1(q[i]) + "," + r1(q[i + 1]);
        lay[k] = (lay[k] || "") + s + "z";
      };
      var bar = function (k, x0, y0, x1, y1, w) {                      // a straight member of width w
        var dx = x1 - x0, dy = y1 - y0, n = Math.sqrt(dx * dx + dy * dy) || 1, ox = -dy / n * w / 2, oy = dx / n * w / 2;
        var q = [x0 + ox, y0 + oy, x1 + ox, y1 + oy, x1 - ox, y1 - oy, x0 - ox, y0 - oy];
        add(k, q); return q;
      };
      var box = function (k, x, y, w, hh) { add(k, [x, y, x + w, y, x + w, y + hh, x, y + hh]); };
      var cbox = function (k, half, y, hh) { box(k, cx - half, y, 2 * half, hh); };      // a box centred on the tower's axis
      var strip = function (k, fa, fb, t0, t1, n) {                    // the area between two edges a = fa(t), a = fb(t)
        var q = [], i, t;
        for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; q.push(cx + fa(t), Y(t)); }
        for (i = n; i >= 0; i--) { t = t0 + (t1 - t0) * i / n; q.push(cx + fb(t), Y(t)); }
        add(k, q); return q;
      };
      var above = function (q, yc) {                                   // the part of a shape above the line y = yc (the level edge of a deck's shade)
        var o = [], n = q.length, i;
        for (i = 0; i < n; i += 2) {
          var x0 = q[i], y0 = q[i + 1], x1 = q[(i + 2) % n], y1 = q[(i + 3) % n], in0 = y0 <= yc, in1 = y1 <= yc;
          if (in0) o.push(x0, y0);
          if (in0 !== in1) o.push(x0 + (x1 - x0) * (yc - y0) / (y1 - y0), yc);
        }
        return o;
      };

      /* ---- the ground under the tower: one level slab; the feet and the podium stand on it ---- */
      cbox("gSh", HW0 + 22 * u, baseY - PLZ, PLZ);

      /* ---- behind the lattice, a tone down: the lift shaft up the middle and the secondary bracing ---- */
      var lw = function (t) { return (40 - 70 * t) * u; }, CO = 8 * u, CI = 6.4 * u, T_F = 0.016;   // a leg: its width, its two chords, the top of its footing
      var LJ = [T_F, 0.08, 0.14, T_G];
      var PW = function (t) { return (12 - 11 * (t - T_G)) * u; };                       // corner posts below the main deck
      var PU = function (t) { return (7.4 - 7 * (t - T_D1)) * u; };                      // and above it
      var JL = [T_G, 0.288, 0.345, T_D0], BL = ["o", "w", "o"];                          // panels and their bands, girder to main deck
      var JU = [T_D1, 0.5425, 0.607, 0.672, T_U1], BU = ["o", "w", "o", "w"];            // main deck to top deck
      strip("oS", function () { return -3 * u; }, function () { return 3 * u; }, 0.07, T_G, 1);
      var j;
      for (j = 0; j < 3; j++) (function (a, b, c) {                    // girder to main deck: the shaft, and a diamond between the posts
        var tm = (a + b) / 2, e = hw(tm) - PW(tm) / 2;
        strip(c + "S", function () { return -3 * u; }, function () { return 3 * u; }, a, b, 1);
        both(function (sd) { bar(c + "S", cx + sd * e, Y(tm), cx, Y(b), 3.2 * u); bar(c + "S", cx + sd * e, Y(tm), cx, Y(a), 3.2 * u); });
      })(JL[j], JL[j + 1], BL[j]);
      for (j = 0; j < 4; j++) (function (a, b, c) {                    // main deck to top deck: the shaft, and one strut across the middle of each panel
        var tm = (a + b) / 2, e = hw(tm) - PU(tm) / 2;
        strip(c + "S", function () { return -2.1 * u; }, function () { return 2.1 * u; }, a, b, 1);
        bar(c + "S", cx - e, Y(tm), cx + e, Y(tm), 2.6 * u);
      })(JU[j], JU[j + 1], BU[j]);
      both(function (sd) {                                             // in each leg: a strut across the middle of every bay
        for (var i = 0; i < 3; i++) { var tm = (LJ[i] + LJ[i + 1]) / 2; bar("oS", cx + sd * (hw(tm) - CO / 2), Y(tm), cx + sd * (hw(tm) - lw(tm) + CI / 2), Y(tm), 3 * u); }
      });

      /* ---- the podium: the low building under the tower, between the legs (no lettering) ---- */
      var PHW = 64 * u, PH = 46 * u, pl = cx - PHW, pr = cx + PHW, pb = Y(0), pt = pb - PH;
      box("wall", pl, pt, pr - pl, PH);
      box("whB", pl - 2.5 * u, pt - 1 * u, pr - pl + 5 * u, 5.5 * u);                                                // coping
      box("stB", pl, pt + 4.5 * u, pr - pl, 2.8 * u);                                                                // and its shade on the wall
      var wy = pt + 12 * u, wh2 = 11.5 * u, wx0 = pl + 8 * u, wx1 = pr - 8 * u;
      box("gl", wx0, wy, wx1 - wx0, wh2); box("sky", wx0, wy, wx1 - wx0, 4.2 * u);                                   // upper floor: one ribbon of glass
      for (j = 1; j < 6; j++) box("whB", wx0 + (wx1 - wx0) * j / 6 - 1.5 * u, wy, 3 * u, wh2);
      var cy2 = pt + 28.5 * u, ex0 = cx - 36 * u;
      box("gl", ex0, cy2, 72 * u, 5.5 * u); box("sky", ex0, cy2 + 5.5 * u, 72 * u, pb - cy2 - 5.5 * u);              // the glazed entrance, the canopy's shade across its top
      for (j = 1; j < 4; j++) box("whB", ex0 + 72 * u * j / 4 - 1.5 * u, cy2, 3 * u, pb - cy2);
      box("whB", pl - 3 * u, cy2 - 3.8 * u, pr - pl + 6 * u, 3.8 * u);                                               // canopy
      box("stB", pl, cy2, ex0 - pl, 2.6 * u); box("stB", ex0 + 72 * u, cy2, pr - ex0 - 72 * u, 2.6 * u);
      var sty = pt - 1 * u - 12 * u;                                                                                 // where the lift shaft meets the roof
      cbox("wall", 10 * u, sty, 12 * u); cbox("stB", 10 * u, sty + 9.4 * u, 2.6 * u); cbox("whB", 11.5 * u, sty - 2.6 * u, 2.6 * u);

      /* ---- the decks: flat boxes on the tower's axis, each on a stepped corbel that comes in to the lattice ---- */
      var glassRows = [];
      var deck = function (tb, tt, half, rows, panes, soffH) {
        var x0 = cx - half, y = Y(tt), tot = Y(tb) - Y(tt), sum = 0, post = 3.2 * u;
        rows.forEach(function (r) { sum += r[0]; });
        rows.forEach(function (r) {
          var hh = r[0] / sum * tot, kd = r[1];
          box(kd === "g" ? "gl" : kd === "w" ? "whB" : "stB", x0, y, 2 * half, hh);
          if (kd === "r") box("whB", x0 - 1.5 * u, y, 2 * half + 3 * u, 2.6 * u);                                    // the roof's coping
          if (kd === "g") {
            box("sky", x0, y, 2 * half, hh * 0.36);
            for (var i = 1; i < panes; i++) box("w", x0 + i * 2 * half / panes - post / 2, y, post, hh);             // mullions: in front of the moving reflection
            box("w", x0, y, post, hh); box("w", x0 + 2 * half - post, y, post, hh);
            glassRows.push([x0 + post, y, x0 + 2 * half - post, hh]);
          }
          y += hh;
        });
        var lat = hw(tb), s1 = lat + (half - lat) * 0.68, s2 = lat + (half - lat) * 0.3;
        cbox("stS", s1, Y(tb), soffH / 2); cbox("stS", s2, Y(tb) + soffH / 2, soffH / 2);
      };
      var SOFF = 10 * u, SOFT = 6 * u;
      deck(T_D0, T_D1, 66 * u, [[6, "r"], [13, "g"], [7, "w"], [11, "g"], [6, "s"]], 8, SOFF);
      deck(T_U1, T_U2, 22 * u, [[4.5, "r"], [10, "g"], [5, "s"]], 4, SOFT);

      /* ---- the lattice ---- */
      both(function (sd) {
        // a leg: two chords from its footing to the girder, three bays of X bracing, a strut at every joint
        strip("o", function (t) { return sd * hw(t); }, function (t) { return sd * (hw(t) - CO); }, T_F, T_G, 6);
        strip("o", function (t) { return sd * (hw(t) - lw(t)); }, function (t) { return sd * (hw(t) - lw(t) + CI); }, T_F, T_G, 6);
        for (var i = 0; i < 3; i++) {
          var a = LJ[i], b = LJ[i + 1];
          var oa = sd * (hw(a) - CO / 2), ob = sd * (hw(b) - CO / 2), ia = sd * (hw(a) - lw(a) + CI / 2), ib = sd * (hw(b) - lw(b) + CI / 2);
          bar("o", cx + oa, Y(a), cx + ib, Y(b), 3.4 * u);
          bar("o", cx + ia, Y(a), cx + ob, Y(b), 3.4 * u);
          bar("o", cx + oa, Y(a), cx + ia, Y(a), 3.6 * u);
        }
        // its footing: two steps of concrete, the lower one wider
        var f0 = hw(T_F) - lw(T_F) - 3 * u, f1 = hw(T_F) + 3 * u, fy = Y(T_F), fh = Y(0) - fy;
        box("w", cx + (sd < 0 ? -f1 : f0), fy, f1 - f0, fh * 0.56);
        box("wA", cx + (sd < 0 ? -f1 - 4 * u : f0 - 4 * u), fy + fh * 0.56, f1 - f0 + 8 * u, fh * 0.44);
      });
      /* the arch between the legs: a truss of two chords and the posts between them */
      var T_A0 = 0.078, T_A1 = 0.168, AD = 12 * u, AC = 3.2 * u;       // springing; crown; the truss's depth; its chords
      var archPt = function (th) { var t = T_A0 + (T_A1 - T_A0) * Math.sin(th), a = -Math.cos(th) * (hw(t) - lw(t)); return [cx + a, Y(t)]; };
      (function () {
        var N = 22, pts = [], i;
        for (i = 0; i <= N; i++) {
          var th = Math.PI * i / N, q = archPt(th), q0 = archPt(Math.max(0, th - 0.02)), q1 = archPt(Math.min(Math.PI, th + 0.02));
          var tx = q1[0] - q0[0], ty = q1[1] - q0[1], n = Math.sqrt(tx * tx + ty * ty) || 1;
          pts.push([q[0], q[1], ty / n, -tx / n]);                     // a point of the inner edge and the way out from it
        }
        var ring = function (o0, o1) {
          var a = [], b = [];
          pts.forEach(function (e) { a.push(e[0] + e[2] * o0, e[1] + e[3] * o0); b.unshift(e[0] + e[2] * o1, e[1] + e[3] * o1); });
          add("o", a.concat(b));
        };
        ring(0, AC); ring(AD - AC, AD);
        for (i = 1; i < N; i++) { var e = pts[i]; bar("o", e[0] + e[2] * AC / 2, e[1] + e[3] * AC / 2, e[0] + e[2] * (AD - AC / 2), e[1] + e[3] * (AD - AC / 2), 2.6 * u); }
      })();
      [-0.64, -0.3, 0.3, 0.64].forEach(function (lam) {                                                              // the hangers that carry the arch
        var q = archPt(Math.acos(-lam));
        bar("o", q[0], q[1] - 6 * u, q[0], Y(T_G), 3.6 * u);
      });
      bar("o", cx - hw(T_G), Y(T_G), cx + hw(T_G), Y(T_G), 7.4 * u);                                                 // the girder over the arch
      cbox("oL", hw(T_G), Y(T_G) - 3.7 * u, 2.2 * u);
      // a panel: two corner posts, one X, the rail that closes it. sh = the height above which a deck puts its shade on it
      var panel = function (a, b, c, pw, xw, rail, sh, gus) {
        var parts = [];
        both(function (sd) { parts.push(strip(c, function (t) { return sd * hw(t); }, function (t) { return sd * (hw(t) - pw(t)); }, a, b, 3)); });
        var ea = hw(a) - pw(a) / 2, eb = hw(b) - pw(b) / 2;
        var P = [[cx - ea, Y(a), cx + eb, Y(b)], [cx + ea, Y(a), cx - eb, Y(b)]];
        P.forEach(function (q) { parts.push(bar(c, q[0], q[1], q[2], q[3], xw)); });
        if (sh) parts.forEach(function (q) { var s = above(q, Y(sh)); if (s.length > 4) add(c + "A", s); });
        if (rail) {
          bar(c, cx - hw(b), Y(b), cx + hw(b), Y(b), rail);
          if (c === "o") cbox("oL", hw(b), Y(b) - rail / 2, 1.6 * u);
        }
        if (gus) {                                                     // the gusset plate where the X crosses
          var A = P[0], B = P[1], d1x = A[2] - A[0], d1y = A[3] - A[1], d2x = B[2] - B[0], d2y = B[3] - B[1];
          var den = d1x * d2y - d1y * d2x, s = ((B[0] - A[0]) * d2y - (B[1] - A[1]) * d2x) / den, gx = A[0] + d1x * s, gy = A[1] + d1y * s;
          var n1 = Math.sqrt(d1x * d1x + d1y * d1y), n2 = Math.sqrt(d2x * d2x + d2y * d2y);
          add(c, [gx + d1x / n1 * gus, gy + d1y / n1 * gus, gx + d2x / n2 * gus, gy + d2y / n2 * gus, gx - d1x / n1 * gus, gy - d1y / n1 * gus, gx - d2x / n2 * gus, gy - d2y / n2 * gus]);
        }
      };
      for (j = 0; j < 3; j++) panel(JL[j], JL[j + 1], BL[j], PW, 4.8 * u, j < 2 ? 5.6 * u : 0, j === 2 ? T_D0 - (SOFF + 15 * u) / HT : 0, 7.5 * u);
      for (j = 0; j < 4; j++) panel(JU[j], JU[j + 1], BU[j], PU, 3.8 * u, j < 3 ? 4.6 * u : 0, j === 3 ? T_U1 - (SOFT + 9 * u) / HT : 0, 0);

      /* ---- above the top deck: the antenna drum, the banded mast stepping in with two collars, the needle, the lamp's lantern ---- */
      var T_M = 0.8, MB = [T_M, 0.823, 0.846, 0.869, 0.892, 0.915], MC = ["o", "w", "o", "w", "o"];
      cbox("w", 8.5 * u, Y(T_M), Y(T_U2) - Y(T_M));
      cbox("wA", 8.5 * u, Y(T_M) + (Y(T_U2) - Y(T_M)) * 0.42, 2.4 * u);
      for (j = 0; j < 5; j++) cbox(MC[j], (6.2 - j * 0.62) * u, Y(MB[j + 1]), Y(MB[j]) - Y(MB[j + 1]));
      [T_M, 0.869].forEach(function (t) { cbox("wA", 11 * u, Y(t) - 2.2 * u, 4.4 * u); });
      cbox("wA", 2.1 * u, Y(0.99), Y(0.915) - Y(0.99));
      cbox("wA", 3.6 * u, Y(0.99) - 1 * u, 3 * u);

      var paint = function (list) { return list.map(function (e) { return h("path", { d: lay[e[0]], fill: e[1] }); }); };
      var bx = r1(cx - 162 * u) + " " + r1(baseY - H - 8 * u) + " " + r1(324 * u) + " " + r1(H + 10 * u);
      m = _ttMemo[key] = {
        back: h("g", { "data-cache": "towerA-" + key, "data-box": bx }, paint([
          ["gSh", DAY.towerSteel], ["oS", DAY.towerOrangeShade], ["wS", DAY.towerWhiteShade],
          ["wall", DAY.towerStone], ["stB", DAY.towerSteel], ["stS", DAY.towerSteelShade],
          ["gl", DAY.towerGlass], ["sky", DAY.towerGlassSky], ["whB", DAY.towerWhite]])),
        front: h("g", { "data-cache": "towerB-" + key, "data-box": bx }, paint([
          ["o", DAY.towerOrange], ["w", DAY.towerWhite], ["oA", DAY.towerOrangeShade], ["wA", DAY.towerWhiteShade], ["oL", DAY.towerOrangeLit]])),
        glass: glassRows[0],                                           // the main deck's upper glazing: x0, y, x1, height
        liftY0: sty - 2.6 * u - 20 * u, liftY1: Y(T_D0) + SOFF + 1 * u, tipY: Y(0.99) - 3 * u
      };
    }
    var n1 = function (v) { return String(Math.round(v * 10) / 10); };
    // the lift, inside the lattice: twenty seconds a round trip, long soft starts and landings, a wait at each end
    // (round 11: where the scene runs on a loop, p.loop, the round trip is half of it: the lift rides at the pace
    // it always had, seven seconds each way, and waits longer at each end; the reflection's round and the lamp's
    // swell go into the loop a whole number of times)
    var liftT = p.loop ? p.loop / 2 : 20, liftWait = (liftT - 14) / 2;
    var lt = ((time % liftT) + liftT) % liftT, lk = lt < 2 ? 1 : lt < 9 ? 1 - (lt - 2) / 7 : lt < 9 + liftWait ? 0 : lt < 16 + liftWait ? (lt - 9 - liftWait) / 7 : 1;
    lk = lk * lk * lk * (lk * (6 * lk - 15) + 10);
    var ly = m.liftY0 + (m.liftY1 - m.liftY0) * lk;
    // the sky's reflection crossing the main deck's upper glazing, then a pause
    var skyT9 = loopT(9, p.loop);
    var g = m.glass, sk = (((time - 3.5) % skyT9) + skyT9) % skyT9 / 5, sx = g[0] - 26 * u + (g[2] - g[0] + 52 * u) * sk;
    var cl = function (v) { return n1(Math.max(g[0], Math.min(g[2], v))); };
    // the aviation lamp at the tip: a slow swell, never a blink
    var lamp = 0.5 - 0.5 * Math.cos(time * loopW(2.1, p.loop)); lamp *= lamp;
    return h("g", { opacity: p.opacity == null ? 1 : p.opacity },
      m.back,
      h("polygon", { points: cl(sx + 6 * u) + "," + n1(g[1]) + " " + cl(sx + 22 * u) + "," + n1(g[1]) + " " + cl(sx + 16 * u) + "," + n1(g[1] + g[3]) + " " + cl(sx) + "," + n1(g[1] + g[3]), fill: "#ffffff", opacity: 0.34 }),
      h("g", { transform: "translate(" + n1(cx) + "," + n1(ly) + ")" },                      // the lift car: a white cab, its roof, one window
        h("rect", { x: n1(-7.5 * u), y: 0, width: n1(15 * u), height: n1(20 * u), fill: DAY.towerWhite }),
        h("rect", { x: n1(-7.5 * u), y: 0, width: n1(15 * u), height: n1(3.6 * u), fill: DAY.towerWhiteShade }),
        h("rect", { x: n1(-4 * u), y: n1(6.6 * u), width: n1(8 * u), height: n1(9 * u), fill: DAY.towerGlass })),
      m.front,
      h("circle", { cx: n1(cx), cy: n1(m.tipY), r: n1(3.4 * u), fill: DAY.towerLamp }),
      h("circle", { cx: n1(cx), cy: n1(m.tipY), r: n1(3.4 * u), fill: DAY.towerLampLit, opacity: lamp.toFixed(3) }));
  }
  /* (the round 2 building kit stood here; the city is drawn by the round 3 kit above the Tower) */
  /* ---- round 2 sky: the sun, its shafts of light, built clouds ---- */
  DAY.cloudLit = "#ffffff"; DAY.cloudShadeFlat = "#cfdff3";   // a cloud is two flat colours: lit, and one shade
  DAY.sunCore = "#ffe27a";
  DAY.hillNear = "#cfdfee";
  // mix two #rrggbb colours (t = 0 gives a, 1 gives b); every derived tone in round 2 comes from this, so
  // shades stay in their colour family instead of being greyed by a translucent black
  function mix(a, b, t) {
    var out = "#";
    for (var i = 1; i < 7; i += 2) {
      var x = parseInt(a.substr(i, 2), 16), y = parseInt(b.substr(i, 2), 16), v = Math.round(x + (y - x) * t);
      out += (v < 16 ? "0" : "") + v.toString(16);
    }
    return out;
  }
  /* ---- round 3 sky set: one sun, one fan of shafts, one cloud field, one flock and one mountain range,
     used by every scene ---- */
  DAY.shaft = "#ffffff"; DAY.sunHalo = "#ffedb2";
  /* ---- The finale's loop (round 11, 2026-11-17) ----
     The finale is what a visitor sits and watches, so it is one loop: the picture LOOP seconds from now is
     this same picture, for as long as anybody stays. Nothing is reset to make that so, so there is no seam
     and no special frame: every moving thing in the finale simply goes round a whole number of times in
     LOOP seconds. The plane's cycle is 26 s and the flocks come round every 52 s, so LOOP is 52.
     A part that other scenes use too is told the loop (`loop`); without it, it moves exactly as it always
     did, so scenes 01 to 04 are untouched.
       loopW  a rate (radians a second), moved to the nearest one that turns a whole number of times in L s
       loopT  a period (seconds), moved to the nearest one that goes into L s a whole number of times
     `node evidence/2026-11-17-finale-loop/check/loop-check.mjs round2` compares every node of the picture
     with the same node one loop later. Anything new that moves in the finale must pass it. */
  var LOOP = 52;
  function loopW(w, L) { return L ? 2 * Math.PI * Math.max(1, Math.round(w * L / (2 * Math.PI))) / L : w; }
  function loopT(T, L) { return L ? L / Math.max(1, Math.round(L / T)) : T; }
  var SUN_R = 42;                         // the sun's disc: the same size and finish in every scene
  /* Four shafts of light that fan from the sun itself (the sun is drawn over the point where they meet):
     clearly unequal widths, uneven gaps, steep to shallow. [start angle, width (radians), strength, phase].
     Plain white, hard edges, behind the clouds and every building. They sway and breathe very slowly;
     `k` (0..1) scales that motion (the map scene holds its sky still). */
  var SHAFTS = [[1.84, 0.12, 0.115, 0], [2.15, 0.27, 0.098, 1.9], [2.49, 0.13, 0.09, 3.7], [2.79, 0.2, 0.084, 5.2]];
  function LightShafts(p) {
    var ox = p.cx, oy = p.cy, time = p.time, k = p.k == null ? 1 : p.k, far = 2600, L = p.loop;
    var sway = (Math.sin(time * loopW(0.29, L)) * 0.012 + Math.sin(time * loopW(0.13, L) + 1.1) * 0.008) * k;
    var wWide = loopW(0.23, L), wFaint = loopW(0.41, L);
    return h("g", null, SHAFTS.map(function (s, i) {
      var a0 = s[0] + sway * (1 + i * 0.22), a1 = a0 + s[1] * (1 + 0.07 * k * Math.sin(time * wWide + s[3]));
      var o = s[2] * (1 - 0.16 * k * (0.5 + 0.5 * Math.sin(time * wFaint + s[3] * 1.7)));
      return h("polygon", { points: ox + "," + oy + " " + (ox + Math.cos(a0) * far).toFixed(1) + "," + (oy + Math.sin(a0) * far).toFixed(1) + " " + (ox + Math.cos(a1) * far).toFixed(1) + "," + (oy + Math.sin(a1) * far).toFixed(1), fill: DAY.shaft, opacity: o.toFixed(3) });
    }));
  }
  /* The sun: a bloom that bleeds into the sky, one flat halo, the disc and a lighter core. */
  function SkySun(p) {
    var cx = p.cx, cy = p.cy, r = SUN_R, pulse = Math.sin(p.time * loopW(0.5, p.loop));
    return h("g", null,
      h("circle", { cx: cx, cy: cy, r: (r * 7.4 + pulse * 7).toFixed(1), fill: "url(#" + p.gid + ")" }),
      h("circle", { cx: cx, cy: cy, r: (r * 1.34 + pulse * 1.2).toFixed(1), fill: DAY.sunHalo, opacity: 0.78 }),
      h("circle", { cx: cx, cy: cy, r: r, fill: DAY.sun }),
      h("circle", { cx: cx, cy: cy, r: r * 0.7, fill: DAY.sunCore })
    );
  }

  function FloatingParticles(p) {
    return null;
    var seed = p.seed, count = p.count == null ? 26 : p.count, x = p.x, y = p.y, width = p.width, height = p.height,
      time = p.time, baseOpacity = p.baseOpacity == null ? 0.5 : p.baseOpacity, tint = p.tint == null ? "rgba(245, 236, 234,0.55)" : p.tint;
    return h("g", null, range(count, function (i) {
      var rx = random(seed + "-x" + i), ry = random(seed + "-y" + i), rs = random(seed + "-s" + i), rp = random(seed + "-p" + i);
      var drift = 14 + rs * 26;
      var px = x + rx * width + Math.sin(time * (0.18 + rp * 0.22) + rp * 9) * drift;
      var py = y + ry * height + Math.cos(time * (0.12 + rs * 0.18) + rx * 7) * (drift * 0.55) - time * (2 + rs * 4) * 0.6;
      var wrapped = y + ((((py - y) % height) + height) % height);
      var tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * (0.7 + rp * 1.4) + i * 1.7));
      return h("circle", { cx: px, cy: wrapped, r: 0.9 + rs * 1.8, fill: tint, opacity: baseOpacity * tw });
    }));
  }

  /* The air low on the horizon: three broad flat bands, each paler than the one above it, with long slow
     edges. The same shapes at the same height in every scene. */
  DAY.skyAir = ["#b4dcf4", "#c1e3f6", "#cfeaf9"];
  var _skyAir = null;
  function SkyAir() {
    if (_skyAir) return _skyAir;
    return _skyAir = h("g", { "data-cache": "sky-air", "data-box": "0 480 1920 600" },
      h("path", { d: "M-10,514C420,492 900,522 1300,506S1750,498 1930,510V1090H-10Z", fill: DAY.skyAir[0] }),
      h("path", { d: "M-10,630C380,642 760,614 1180,630S1700,642 1930,624V1090H-10Z", fill: DAY.skyAir[1] }),
      h("path", { d: "M-10,744C500,730 980,754 1400,740S1800,732 1930,746V1090H-10Z", fill: DAY.skyAir[2] }));
  }

  /* Clouds (round 4, 2026-11-15). The owner's verdict on the round 3 clouds: "a bit odd … not that natural /
     professionally designed". They were piles of near-equal discs, each ringed with its own crescent, on a
     pill that stuck out underneath, and the big one stood as tall as it was wide. Every species is drawn
     again as ONE silhouette, two and a half to three times wider than tall:
       0  the large cumulus: one broad dome left of centre, a knuckle and a second, lower dome trailing right
       1  a fair-weather cumulus: a long low lobe on the left, the dome right of centre
       2  a smaller humped fair-weather cumulus: the dome left of centre, three steps down to the right
       3  a high streak                         4  the streak that lies across the foot of the sun
       5, 6  scraps: two small low clouds
     A cumulus is a row of lobes (ellipses; the big ones wider than tall, no two neighbours alike, the
     largest at the shoulder and the smallest at the ends) standing on a flat base that cuts through the end
     lobes. Its outline is the upper edge of the lobes taken together, so no lobe has an edge of its own.
     The whole silhouette is filled with the shade colour and ONE white shape lies on it: it shares the upper
     outline exactly and ends below in a line of three or four broad low swells. So the shade is a single
     flat area along the base, the cloud's own shaded lower forms, deep on the left (away from the sun) and
     thinning to nothing at the right end. Two paths per cloud, no crescents.
     The underside is the cloud's own base: level, with one shallow belly under the dome.
     A streak (round 10, 2026-11-16) is one long lens: a low back with one hump left of the middle and a
     slighter one toward the right, a nearly level underside, and both ends drawn out to a point, in one
     pale colour with no shade. It is written out whole as a path (3 has a second, shorter lens lying on
     its back; 4 is plain). The round 4 streaks were a row of low lobes on
     a level base with round ends, which read as a bar, and 3 carried a detached dash above it.
     Species are written in thousandths of the cloud's width; local space x 0..w, the underside at y = 0. */
  DAY.cloudLit3 = "#ffffff"; DAY.cloudShade3 = "#d1e4f6";       // near plane: white, and one cool shade close to white
  DAY.cloudFar = "#f3f8fd"; DAY.cloudFarShade = "#d4e6f6";      // far plane: the white a step toward the sky
  var CLOUDS = [
    // lobes [cx, cy, rx, ry], left to right. base [y where it cuts the first lobe, y where it cuts the last,
    // the underside drawn from right to left]. lit [lobe, angle, lobe, angle]: where the shade line leaves the
    // outline on the left and on the right (degrees on that lobe: 0 its right, -90 its top, -180 its left;
    // null = at the notch where the lobe begins). term: the shade line from right to left, as arcs that swell upward.
    { lobes: [[70, -52, 62, 58], [200, -130, 115, 105], [400, -175, 215, 185], [650, -190, 80, 76], [745, -120, 160, 128], [925, -55, 68, 58]],
      base: [-10, -10, "H720C680 -10 660 0 620 0H260C220 0 200 -10 160 -10"], lit: [1, null, 5, 30],
      term: "A72 20 0 0 0 855 -28A125 55 0 0 0 630 -55A175 82 0 0 0 320 -78A135 75 0 0 0" },
    { lobes: [[72, -46, 60, 52], [250, -92, 172, 98], [440, -150, 72, 68], [645, -150, 215, 180], [890, -85, 88, 80], [950, -38, 46, 40]],
      base: [-10, -10, "H910C870 -10 860 0 820 0H480C440 0 420 -10 380 -10"], lit: [1, null, 5, 20],
      term: "A165 37 0 0 0 705 -38A205 73 0 0 0 340 -58A150 58 0 0 0" },
    { lobes: [[110, -80, 98, 100], [330, -160, 200, 185], [600, -120, 140, 110], [800, -72, 105, 76], [935, -38, 55, 42]],
      base: [-10, -10, "H600C560 -10 550 0 510 0H190C150 0 140 -10 100 -10"], lit: [0, -160, 4, 25],
      term: "A215 39 0 0 0 615 -45A185 69 0 0 0 290 -72A160 74 0 0 0" },
    { path: "M0 -12C110 -24 240 -40 380 -46C520 -52 640 -44 760 -40C860 -36 940 -24 1000 -12C880 -4 700 0 500 0C300 0 120 -3 0 -12Z" +
        "M280 -38C380 -62 520 -76 660 -70C760 -66 830 -52 870 -34C740 -32 500 -30 280 -38Z", box: [0, -76, 1000, 0] },
    { path: "M0 -8C90 -18 200 -34 330 -44C430 -52 520 -50 600 -42C700 -36 760 -40 830 -34C900 -28 960 -18 1000 -10C900 -3 760 0 600 0C400 0 180 -1 0 -8Z", box: [0, -52, 1000, 0] },
    { lobes: [[140, -70, 120, 85], [430, -170, 200, 170], [730, -105, 190, 120], [905, -50, 85, 62]],
      base: [0, 0, ""], lit: [0, -180, 3, 20], term: "A270 35 0 0 0 520 -48A290 53 0 0 0" },
    { lobes: [[160, -80, 140, 92], [500, -162, 230, 172], [820, -70, 160, 85]],
      base: [0, 0, ""], lit: [0, -175, 2, 20], term: "A220 33 0 0 0 590 -55A330 53 0 0 0" }
  ];
  function skyR(v) { return Math.round(v * 10) / 10; }
  // a path written in thousandths of the width, at width w (an arc's flags and rotation are not lengths)
  function skyScale(d, s) {
    return d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, function (m, c, rest) {
      var n = rest.split(/[\s,]+/).filter(function (x) { return x !== ""; });
      return c + n.map(function (v, i) { return c === "A" && i % 7 > 1 && i % 7 < 5 ? v : skyR(v * s); }).join(" ");
    });
  }
  // a cumulus species as two paths in thousandths: the whole silhouette, and the lit shape that lies on it.
  // Where the two share the outline they are made of the very same arcs, so the edges agree at any size.
  var _cloudForm = [];
  function cloudForm(kind) {
    if (_cloudForm[kind]) return _cloudForm[kind];
    if (CLOUDS[kind].path) return _cloudForm[kind] = { sil: CLOUDS[kind].path, lit: "", box: CLOUDS[kind].box };   // a streak is written out whole
    var k = CLOUDS[kind], L = k.lobes, n = L.length, from = [], to = [], i, j, a, lo, hi, mid, RAD = Math.PI / 180;
    function at(l, t) { return [l[0] + l[2] * Math.cos(t), l[1] + l[3] * Math.sin(t)]; }
    function ang(l, p) { var t = Math.atan2((p[1] - l[1]) / l[3], (p[0] - l[0]) / l[2]); return t > Math.PI / 2 ? t - 2 * Math.PI : t; }
    function inside(l, p) { var u = (p[0] - l[0]) / l[2], v = (p[1] - l[1]) / l[3]; return u * u + v * v < 1; }
    function P(p) { return (Math.round(p[0] * 100) / 100) + " " + (Math.round(p[1] * 100) / 100); }
    function arc(l, t0, t1) { return "A" + l[2] + " " + l[3] + " 0 " + (t1 - t0 > Math.PI ? 1 : 0) + " 1 " + P(at(l, t1)); }
    function cut(l, y, side) { var v = (y - l[1]) / l[3]; return ang(l, [l[0] + side * l[2] * Math.sqrt(Math.max(0, 1 - v * v)), y]); }
    from[0] = cut(L[0], k.base[0], -1);                        // the base cuts the first lobe
    for (i = 0; i < n - 1; i++) {                              // a lobe's outline runs clockwise until it meets the next lobe
      a = from[i] + RAD;
      while (inside(L[i + 1], at(L[i], a)) && a < Math.PI / 2) a += RAD;
      while (!inside(L[i + 1], at(L[i], a)) && a < Math.PI / 2) a += RAD;
      lo = a - RAD; hi = a;
      for (j = 0; j < 24; j++) { mid = (lo + hi) / 2; if (inside(L[i + 1], at(L[i], mid))) hi = mid; else lo = mid; }
      to[i] = lo; from[i + 1] = ang(L[i + 1], at(L[i], lo));
    }
    to[n - 1] = cut(L[n - 1], k.base[1], 1);                   // and the base cuts the last one
    var lt = k.lit || [0, null, n - 1, 0], iL = lt[0], aL = lt[1] == null ? from[iL] : lt[1] * RAD, iR = lt[2], aR = lt[3] * RAD;
    var sil = "M" + P(at(L[0], from[0])), lit = "M" + P(at(L[iL], aL)), x0 = 1e9, x1 = -1e9, y0 = 1e9;
    for (i = 0; i < n; i++) {
      var ts = [from[i]];
      if (i === iL && aL > from[i] + 1e-6) ts.push(aL);
      if (i === iR) ts.push(aR);
      ts.push(to[i]);
      for (j = 0; j < ts.length - 1; j++) {
        // (a long arc is drawn in pieces of 100 degrees at most: rounded to a tenth of a pixel, a near half-ellipse would wander)
        var m = Math.ceil((ts[j + 1] - ts[j]) / (100 * RAD)) || 1, seg = "";
        for (a = 1; a <= m; a++) seg += arc(L[i], ts[j] + (ts[j + 1] - ts[j]) * (a - 1) / m, ts[j] + (ts[j + 1] - ts[j]) * a / m);
        sil += seg;
        if ((i > iL || (i === iL && ts[j] > aL - 1e-6)) && (i < iR || (i === iR && ts[j + 1] < aR + 1e-6))) lit += seg;
      }
      x0 = Math.min(x0, L[i][0] - L[i][2]); x1 = Math.max(x1, L[i][0] + L[i][2]); y0 = Math.min(y0, L[i][1] - L[i][3]);
    }
    return _cloudForm[kind] = { sil: sil + k.base[2] + "Z" + (k.more || ""), lit: k.lit ? lit + k.term + " " + P(at(L[iL], aL)) + "Z" : "", box: [x0, Math.min(y0, k.top || 0), x1, 0] };
  }
  var _cloud3Memo = {};
  function CloudShape(kind, w, far) {
    var key = kind + "|" + w + "|" + (far ? 1 : 0);
    if (_cloud3Memo[key]) return _cloud3Memo[key];
    var s = w / 1000, lit = far ? DAY.cloudFar : DAY.cloudLit3, shade = far ? DAY.cloudFarShade : DAY.cloudShade3, f = cloudForm(kind), b = f.box;
    var kids = f.lit ? [h("path", { d: skyScale(f.sil, s), fill: shade }), h("path", { d: skyScale(f.lit, s), fill: lit })] :
      [h("path", { d: skyScale(f.sil, s), fill: lit, fillOpacity: 0.86 })];
    // the box: the drawing with a pixel to spare at the sides and on top; its bottom is the cloud's underside
    return _cloud3Memo[key] = h("g", { "data-cache": "cloud3-" + key, "data-box": skyR(b[0] * s - 1) + " " + skyR(b[1] * s - 1) + " " + skyR((b[2] - b[0]) * s + 2) + " " + skyR((b[3] - b[1]) * s + 1.5) }, kids);
  }
  /* The cloud field: the same maths in every scene. A list is [x at time 0, underside y, width, species];
     plane 0 is the far one, 1 the near one. The wind blows right to left at one speed per plane; `shift` is
     extra travel on top of it (the expressway's scroll times a small parallax). A cloud wraps, and fades,
     only at the ends of the field, which lie outside every camera position. */
  var SKY_WIND = [3.2, 7], SKY_SPAN = 3600, SKY_X0 = -700;
  function CloudField(list, plane, time, shift) {
    return h("g", { "data-sky": list.id || "" }, list.map(function (c) {
      var wx = ((((c[0] - SKY_X0 - time * SKY_WIND[plane] - shift) % SKY_SPAN) + SKY_SPAN) % SKY_SPAN) + SKY_X0;
      var ed = clamp01(Math.min((wx - SKY_X0) / 60, (SKY_X0 + SKY_SPAN - wx) / 60));
      return h("g", { transform: "translate(" + wx.toFixed(2) + ", " + c[1] + ")", opacity: ed.toFixed(3) }, CloudShape(c[3], c[2], plane === 0));
    }));
  }
  /* Each scene's sky, composed (round 4: for the long low clouds). The owner's rule (2026-11-14): clouds
     stay in the sky. Every cloud's underside clears the roofs standing under it for as long as the scene
     rests on it, and nothing sits down behind the skyline; `node tools/cloud-check.mjs <side>` measures it.
     No cumulus covers the sun while a scene holds. The lists keep their layout (one cloud per entry,
     numbers only): tools/cloud-lift.py rewrites the undersides.
     How each sky is built: a few clouds, each a different species. The two big ones sit in the band above
     the site's headline (stage y 75 to 280), the larger one high on the left and the next one lower to its
     right; a far streak lies high in the sky to the left of the sun, and THE SUN STANDS CLEAR: no cloud
     crosses its disc or its ring while a scene rests (round 10: the streak used to lie across the sun,
     which read as a pale bar over it). In scenes 03 and 05 a far bank passes behind Mt Fuji's
     shoulders and a cumulus stands low between Fuji and the city. One scrap at most.
     SKY_WORLD serves scenes 01 and 02: after the pan the near plane stands about 690 px further left and
     the far plane about 190, so whatever is near the middle of scene 02's sky sits on the sun in scene 01
     (that is why scene 02's middle is left to the birds). Its far streak stands above Tokyo Tower's tip
     in both scenes and stops short of the tower block of scene 02 (roof at y 121). */
  var SKY_WORLD = {
    far: [[1180, 100, 500, 4]],
    near: [[100, 250, 480, 0], [640, 280, 380, 1], [1450, 200, 100, 5]]
  };
  var SKY_TRANSIT = {
    far: [[130, 262, 600, 3], [820, 108, 500, 4]],
    near: [[845, 372, 500, 0], [-40, 268, 420, 1], [1380, 196, 240, 2]]
  };
  var SKY_FINALE = {
    far: [[40, 392, 700, 3], [1040, 150, 480, 4]],
    near: [[110, 245, 480, 0], [820, 425, 500, 1], [1570, 268, 96, 6]],
    landFar: [],
    landNear: []
  };
  /* The finale's clouds (round 11). A cloud that drifts one way for ever cannot be part of a loop: it only
     comes back by leaving the picture and coming in again at the other side, which at a cloud's pace takes
     ten minutes (and long before that the sky the owner approved has slid away: the near clouds have left
     by the left edge and nothing has come to take their place). So in the finale the clouds go out and
     come home: from where they were composed they drift left with the wind, as they always did and at
     the pace they always had, slow to a stop half a loop later and drift back, starting and landing at
     rest. One sine a loop, both planes together, the near plane further than the far one.
     SKY_SWAY = how far each plane goes (px). Its fastest moment is SKY_SWAY x pi / LOOP px a second.
     Round 12 (the owner: "Cloud, a bit faster"): 75 and 165 px, which is 4.5 and 10 px/s at their fastest,
     1.4 times the steady drift they had before the loop (round 11 had 53 and 116 px: 3.2 and 7 px/s).
     Still one sine a loop. Two would double the speed with no more travel, but the clouds would turn back
     twice as often, and the turn is the one thing about them that is not real: further is better than
     more often. At the far end the big cloud on the left stands 71 px over the picture's edge (it was 22),
     every cloud is 184 px or more above the roofs under it at every second of the loop, the small one comes to
     rest 20 px to the right of Tokyo Tower's top deck (it was 65), and all of them move away from the sun. */
  var SKY_SWAY = [75, 165];
  // each list knows its own name (w-far, t-near, n-landFar ...), which CloudField writes on its group for the check
  [["w", SKY_WORLD], ["t", SKY_TRANSIT], ["n", SKY_FINALE]].forEach(function (e) { for (var k in e[1]) e[1][k].id = e[0] + "-" + k; });
  /* Birds (round 10, 2026-11-16). The owner's verdict on the round 3 birds: "the way the birds are flying is
     a bit odd". They were drawn head-on, wings out to both sides, and slid sideways at a walking pace, so
     they hung in the air; their wings beat up into a deep V; and the kite went round its circle without
     ever turning. The result to hold to: A BIRD GOES WHERE IT POINTS, at a pace its wings could give it.
     Each bird is one small solid thing (a body, a tail, two wings of two panels each) in its own axes,
     turned to its heading, banked and pitched, and seen from the ground: a little from below, so the wing
     nearer the viewer stands a little higher than the far one. Flying across, that is a side view: both
     wings rise above the body and fall below it together, and on set wings the near one stands up like a
     fin. Flying away or toward the viewer, the wings spread to both sides. The kite shows each of these
     in turn as it circles, because it really turns.
       the flock   flies across the sky the way the trucks drive. A few beats, then a glide on set wings:
                   it climbs a little while it beats and sinks while it glides, and its nose follows that
                   path. The downstroke is quicker than the upstroke and the hand trails the arm. Every
                   bird keeps its own time, so the group never beats together.
       the kite    soars in a slow circle, banked into the turn, and beats twice in a long while.
     All of them are one path. They are the only dark things in the sky, so each scene keeps them to the
     right of the headline or above it. */
  DAY.bird = "#34496b";
  /* The two kinds, at size 1, in the bird's own axes (a = forward, b = to its right, c = up).
     sh = where the wing is hinged [b, c]; root, wrist = the wing's leading and trailing edge there (a);
     tip = the wingtip (a); arm, hand = the lengths of the two panels; plan and side = the body from above
     and from the side, as [a, b] and [a, c] (a pair of pairs is a curve: [control, point]).
     look = how far above the horizon the viewer looks to see it (radians).
     beat: every = seconds for one beat-and-glide, flap = the share of it spent beating, beats = how many,
     mid, swing = the arm's and the hand's middle angle and swing while beating, set = the angles they are
     held at in the glide, lag = how far the hand trails the arm, climb = px gained while beating. */
  var BIRD_KIND = {
    gull: { sh: [1.5, 0.5], root: [3.4, -3], wrist: [3.6, -4.6], tip: -2.6, arm: 8, hand: 12, look: 0.3,
      plan: [[7.4, 0], [[5.6, 2.2], [1.6, 2.3]], [-4.6, 1.5], [-10.6, 3.3], [-9.4, 0], [-10.6, -3.3], [-4.6, -1.5], [1.6, -2.3], [[5.6, -2.2], [7.4, 0]]],
      side: [[7.4, 0], [[5.6, 2], [1.6, 2]], [-4.6, 1.1], [-10, 0.6], [-10, -0.4], [-4.6, -1.3], [1.6, -2.2], [[5.6, -2.1], [7.4, 0]]],
      beat: { every: 2.5, flap: 0.6, beats: 3, mid: [0.14, 0.02], swing: [0.52, 0.74], set: [0.3, 0.12], lag: 0.95, climb: 6 } },
    kite: { sh: [1.7, 0.5], root: [4, -3.6], wrist: [4.6, -5.6], tip: -1.6, arm: 9.5, hand: 12.5, look: 0.27,
      plan: [[8, 0], [[6, 2.4], [1.8, 2.5]], [-5, 1.7], [-13.4, 4.4], [-11.6, 0], [-13.4, -4.4], [-5, -1.7], [1.8, -2.5], [[6, -2.4], [8, 0]]],
      side: [[8, 0], [[6, 2.1], [1.8, 2.1]], [-5, 1.2], [-12.4, 0.6], [-12.4, -0.4], [-5, -1.4], [1.8, -2.3], [[6, -2.2], [8, 0]]],
      beat: { every: 9, flap: 0.2, beats: 2, mid: [0.14, 0.04], swing: [0.42, 0.5], set: [0.19, 0.03], lag: 0.9, climb: 0 } }
  };
  // one beat-and-glide (u in cycles): [arm angle, hand angle, how high it has climbed 0..1, its climb rate (a cycle)]
  function birdBeat(u, B) {
    var c = u - Math.floor(u), F = B.flap;
    if (c >= F) { var q = Math.PI * (c - F) / (1 - F); return [B.set[0], B.set[1], (1 + Math.cos(q)) / 2, -Math.PI / 2 * Math.sin(q) / (1 - F)]; }
    // the beats swell from the held wing and die back into it (no step in the wing's speed at either end)
    var s = Math.sin(Math.PI * c / F), E = s * s * (3 - 2 * s), ph = 2 * Math.PI * B.beats * c / F, p2 = ph - B.lag;
    var w1 = Math.sin(ph - 0.32 * Math.sin(ph)), w2 = Math.sin(p2 - 0.32 * Math.sin(p2));     // up first; the way down is the quicker
    return [B.set[0] + E * (B.mid[0] - B.set[0] + B.swing[0] * w1), B.set[1] + E * (B.mid[1] - B.set[1] + B.swing[1] * w2),
      (1 - Math.cos(Math.PI * c / F)) / 2, Math.PI / 2 * s / F];
  }
  // one bird at (x, y): s = size, al = heading (0 = flying to the right, a quarter turn = away from the viewer),
  // be = bank (right wing down), ga = pitch (nose up), t1 and t2 = the arm's and the hand's angle above level
  function birdD(K, x, y, s, al, be, ga, t1, t2) {
    var ca = Math.cos(al), sa = Math.sin(al), cb = Math.cos(be), sb = Math.sin(be), cg = Math.cos(ga), sg = Math.sin(ga);
    var se = Math.sin(K.look), ce = Math.cos(K.look);
    // forward, right and up in the world (x to the right, y away from the viewer, z up) ...
    var fx = ca * cg, fy = sa * cg, fz = sg, vx = -ca * sg, vy = -sa * sg, vz = cg;
    var rx = sa * cb - vx * sb, ry = -ca * cb - vy * sb, rz = -vz * sb;
    var ux = sa * sb + vx * cb, uy = -ca * sb + vy * cb, uz = vz * cb;
    // ... and on the screen: across = x, down = what lies further away, less what lies higher
    var Xa = fx * s, Xb = rx * s, Xc = ux * s, Ya = (fy * se - fz * ce) * s, Yb = (ry * se - rz * ce) * s, Yc = (uy * se - uz * ce) * s;
    function at(a, b, c) { return [x + a * Xa + b * Xb + c * Xc, y + a * Ya + b * Yb + c * Yc]; }
    // an outline: [point] = a straight edge to it, [control, point] = a curve. Every piece is written the same
    // way round on the screen, so where two of them overlap they add up and never cut a hole.
    function piece(pts) {
      var n = pts.length, area = 0, i, p, q, d;
      for (i = 0; i < n; i++) { p = pts[i][pts[i].length - 1]; q = pts[(i + 1) % n][pts[(i + 1) % n].length - 1]; area += p[0] * q[1] - q[0] * p[1]; }
      if (area < 0) {                                     // the other way round: the same edges, read backwards
        var rev = [[pts[n - 1][pts[n - 1].length - 1]]];
        for (i = n - 1; i > 0; i--) rev.push(pts[i].length > 1 ? [pts[i][0], pts[i - 1][pts[i - 1].length - 1]] : [pts[i - 1][pts[i - 1].length - 1]]);
        pts = rev;
      }
      d = "M" + skyR(pts[0][0][0]) + "," + skyR(pts[0][0][1]);
      for (i = 1; i < pts.length; i++) {
        p = pts[i];
        d += p.length > 1 ? "Q" + skyR(p[0][0]) + "," + skyR(p[0][1]) + " " + skyR(p[1][0]) + "," + skyR(p[1][1]) : "L" + skyR(p[0][0]) + "," + skyR(p[0][1]);
      }
      return d + "Z";
    }
    function body(list, flat) {
      return piece(list.map(function (e) {
        return typeof e[0] === "number" ? [flat ? at(e[0], e[1], 0) : at(e[0], 0, e[1])] :
          [flat ? at(e[0][0], e[0][1], 0) : at(e[0][0], 0, e[0][1]), flat ? at(e[1][0], e[1][1], 0) : at(e[1][0], 0, e[1][1])];
      }));
    }
    function wing(side) {
      var b0 = side * K.sh[0], c0 = K.sh[1], wb = b0 + side * K.arm * Math.cos(t1), wc = c0 + K.arm * Math.sin(t1);
      var tb = wb + side * K.hand * Math.cos(t2), tc = wc + K.hand * Math.sin(t2);
      return piece([[at(K.root[0], b0, c0)], [at(K.wrist[0], wb, wc), at(K.tip, tb, tc)], [at(K.wrist[1], wb, wc), at(K.root[1], b0, c0)]]);
    }
    return wing(-1) + body(K.plan, true) + body(K.side, false) + wing(1);
  }
  /* Where they fly. A group is [x at time 0, y, speed (px a second, + = flying right), birds, first bird,
     fall]: fall = how far it comes down for every px it travels (then y is its height where x = 1000).
     A kite is [centre x, y, radius, size]. On a desktop the headline stands over stage x 160 to 1075 from
     y 264 down, so a group keeps above that while it is left of 1075; the finale's two come down a little
     as they go, to pass under the sun's ring as well. `span` is the width a group flies before it comes round again
     (the finale's is two of the plane's cycles at the birds' speed, so a group always crosses Tokyo Tower
     nine seconds before the plane passes it, and they never meet).
     Round 11: a set with `loop` is the same picture every `loop` seconds: its groups' span is their speed
     times the loop, every rate its birds wander and beat at goes round a whole number of times in it, and
     its kite goes round `turns` times, standing at angle `turn0` when the set's clock is 0. The finale's
     kite turns four times a loop, twice in each of the plane's cycles, so it is in the same place at
     both of the plane's passes: the plane's wheels climb straight through the middle of the kite's
     circle 21.0 s into each cycle, with its body and its fin on the upper left of that line, and at that
     moment the kite is at the right-hand end of its circle, on the other side of the line and 59 px from
     it. (With an odd number of turns it is at opposite ends on the two passes, and at the left end the
     plane's body goes over it; before the loop the two simply met now and then.) */
  var BIRD_FORM = [[0, 0], [-40, -14], [-48, 17], [-84, -27], [-98, 29], [0, 0], [-42, 16], [-56, -13]];
  var BIRD_SETS = {
    w: { groups: [[985, 126, 40, 5, 0]], kite: [1730, 290, 76, 1.15] },
    t: { groups: [[1150, 250, 44, 5, 0]], kite: [900, 214, 70, 1.15] },
    n: { groups: [[744, 212, 52, 5, 0, 0.06], [-608, 212, 52, 3, 5, 0.06]], kite: [1250, 432, 84, 1.15], span: 52 * LOOP, loop: LOOP, turns: 4, turn0: 2.684 }
  };
  function DayBirds(p) {
    var set = BIRD_SETS[p.set], kt = set.kite, time = p.time, back = p.back || 0, span = set.span || 2920, d = "", L = set.loop;
    function wrap(x) { return ((((x - (p.shift || 0) + 500) % span) + span) % span) - 500 + back; }
    // the rates of the group's slow rise and fall, each bird's wander across and up and down, its heading, its
    // bank, and the kite's rise and fall (in a set that loops, each goes round a whole number of times a loop)
    var wLift = loopW(0.27, L), wX = loopW(0.43, L), wY = loopW(0.31, L), wHead = loopW(0.21, L), wBank = loopW(0.37, L), wKite = loopW(0.19, L);
    var G = BIRD_KIND.gull, B = G.beat, lift = Math.sin(time * wLift + 1), liftV = wLift * Math.cos(time * wLift + 1);
    set.groups.forEach(function (g) {
      var dir = g[2] < 0 ? -1 : 1, gx = wrap(g[0] + g[2] * time), v = Math.abs(g[2]), fall = g[5] || 0, gy = g[1] + fall * (gx - 1000);
      for (var i = 0; i < g[3]; i++) {
        var r = random(p.set + "-ba" + (g[4] + i)), r2 = random(p.set + "-bb" + (g[4] + i)), f = BIRD_FORM[g[4] + i];
        var every = loopT(B.every + r * 0.9, L), m = birdBeat(time / every + r2 * 5, B), climb = B.climb + r2 * 3;
        // its own way up and down: the group's slow rise and fall, its own wander, and the climb of its beats
        var vy = fall * g[2] - 9 * liftV - 5 * wY * Math.cos(time * wY + r2 * 9) - climb * m[3] / every;
        d += birdD(G, gx + dir * f[0] + Math.sin(time * wX + r * 9) * 7,
          gy + f[1] - lift * 9 - Math.sin(time * wY + r2 * 9) * 5 - climb * m[2],
          0.95 + r * 0.35, (dir < 0 ? Math.PI : 0) + 0.07 * Math.sin(time * wHead + r * 7),
          0.07 * Math.sin(time * wBank + r2 * 5), Math.atan2(-vy, v) * 0.9, m[0], m[1]);
      }
    });
    // the kite: round a level circle, seen from below, so the circle is a flat oval and the far side of it lies lower
    var Kk = BIRD_KIND.kite, a = L ? time * 2 * Math.PI * set.turns / L + set.turn0 : time * 0.42 + 0.8, far = Math.sin(a);
    var km = birdBeat(time / loopT(Kk.beat.every, L) + 0.3, Kk.beat);
    d += birdD(Kk, wrap(kt[0]) + Math.cos(a) * kt[2], kt[1] + far * kt[2] * Math.sin(Kk.look) + Math.sin(time * wKite) * 5,
      kt[3] * (1 - 0.07 * far), a + Math.PI / 2, -0.44 - 0.05 * Math.sin(a * 2 + 1), 0.03 * Math.sin(time * wKite + 1.4), km[0], km[1]);
    return h("path", { d: d, fill: DAY.bird });
  }
  // the same one node with nothing in it, for a moment when a scene's birds cannot be seen (the finale's,
  // under the map's panel): they are then not worked out at all
  var _noBirds = null;
  function DayBirdsNone() { return _noBirds || (_noBirds = h("path", { d: "", fill: DAY.bird })); }
  /* The distant mountain range (round 3; it replaces the two soft hill curves). A jagged far ridge and a
     lower, longer near ridge, pale and cool, each in two flat tones: the sun is top right, so every left
     face is one tone down. Far ridge: [x, height] corners; a summit shades everything from the valley on
     its left to a broken line running down from its top. Near ridge: a smooth line through its points.
     The same range stands low in scenes 03 and 05, where Mt Fuji rises behind it. Static, built once. */
  DAY.rangeFar = "#a9c2e6"; DAY.rangeFarShade = "#93b1dc"; DAY.rangeNear = "#9ab6e0"; DAY.rangeNearShade = "#84a4d4";
  var RANGE_FAR = [
    [-640, 30], [-560, 84], [-490, 140], [-430, 112], [-350, 190], [-290, 160], [-230, 206], [-170, 150],
    [-120, 118], [-40, 96], [30, 150], [78, 132], [150, 214], [205, 188], [262, 236], [330, 168], [392, 122], [450, 146],
    [520, 104], [600, 172], [668, 150], [742, 258], [800, 226], [846, 244], [930, 300], [1004, 232], [1052, 252], [1118, 198],
    [1160, 236], [1210, 276], [1290, 128], [1372, 164], [1440, 118], [1530, 206], [1590, 182], [1660, 270], [1730, 214], [1790, 232], [1880, 150],
    [1950, 110], [2030, 178], [2100, 146], [2190, 226], [2260, 196], [2330, 246], [2420, 160], [2500, 120], [2600, 60]
  ];
  var RANGE_NEAR = [[-660, 60], [-480, 84], [-300, 110], [-140, 70], [20, 112], [190, 78], [380, 128], [560, 92], [700, 60], [900, 104], [1090, 138], [1280, 86], [1470, 66], [1640, 118], [1830, 96], [2010, 132], [2200, 84], [2390, 110], [2620, 64]];
  var _rangeMemo = {};
  function MountainRange(p) {
    var key = p.x + "|" + p.baseY + "|" + p.s;
    if (_rangeMemo[key]) return _rangeMemo[key];
    var s = p.s, by = p.baseY, F = RANGE_FAR, N = RANGE_NEAR, i, j, a, b;
    function X(v) { return skyR(p.x + v * s); }
    function Y(v) { return skyR(by - v * s); }
    var fb = "M" + X(F[0][0]) + "," + by, fs = "";
    for (i = 0; i < F.length; i++) fb += "L" + X(F[i][0]) + "," + Y(F[i][1]);
    fb += "L" + X(F[F.length - 1][0]) + "," + by + "Z";
    for (i = 1; i < F.length - 1; i++) {
      if (!(F[i][1] > F[i - 1][1] && F[i][1] >= F[i + 1][1])) continue;            // a summit
      a = i - 1; while (a > 0 && F[a - 1][1] < F[a][1]) a--;                         // the valley on its left
      b = i + 1; while (b < F.length - 1 && F[b + 1][1] < F[b][1]) b++;              // and on its right
      var px = F[i][0], ph = F[i][1], lx = F[a][0], rw = F[b][0] - px;
      fs += "M" + X(lx + (px - lx) * 0.3) + "," + by + "L" + X(lx) + "," + Y(F[a][1]);
      for (j = a + 1; j <= i; j++) fs += "L" + X(F[j][0]) + "," + Y(F[j][1]);
      fs += "L" + X(px + rw * 0.2) + "," + Y(ph * 0.66) + "L" + X(px + rw * 0.04) + "," + Y(ph * 0.5) + "L" + X(px + rw * 0.34) + "," + by + "Z";
    }
    var P = N.map(function (q) { return [p.x + q[0] * s, by - q[1] * s]; });
    function seg(n) {                       // the smooth line from point n to point n + 1
      var p0 = P[n - 1] || P[n], p1 = P[n], p2 = P[n + 1], p3 = P[n + 2] || p2;
      return "C" + skyR(p1[0] + (p2[0] - p0[0]) / 6) + "," + skyR(p1[1] + (p2[1] - p0[1]) / 6) + " " + skyR(p2[0] - (p3[0] - p1[0]) / 6) + "," + skyR(p2[1] - (p3[1] - p1[1]) / 6) + " " + skyR(p2[0]) + "," + skyR(p2[1]);
    }
    var nb = "M" + skyR(P[0][0]) + "," + by + "L" + skyR(P[0][0]) + "," + skyR(P[0][1]), ns = "";
    for (i = 0; i < P.length - 1; i++) nb += seg(i);
    nb += "L" + skyR(P[P.length - 1][0]) + "," + by + "Z";
    for (i = 1; i < N.length - 1; i++) {
      if (!(N[i][1] > N[i - 1][1] && N[i][1] > N[i + 1][1])) continue;
      a = i - 1; while (a > 0 && N[a - 1][1] < N[a][1]) a--;
      var wl = P[i][0] - P[a][0];
      ns += "M" + skyR(P[a][0] + wl * 0.2) + "," + by + "L" + skyR(P[a][0]) + "," + skyR(P[a][1]);
      for (j = a; j < i; j++) ns += seg(j);
      ns += "Q" + skyR(P[i][0] - wl * 0.02) + "," + skyR((P[i][1] + by) / 2) + " " + skyR(P[i][0] + wl * 0.22) + "," + by + "Z";
    }
    return _rangeMemo[key] = h("g", { "data-cache": "range-" + key, "data-box": X(-670) + " " + Y(310) + " " + skyR(3300 * s) + " " + skyR(312 * s) },
      h("path", { d: fb, fill: DAY.rangeFar }), h("path", { d: fs, fill: DAY.rangeFarShade }),
      h("path", { d: nb, fill: DAY.rangeNear }), h("path", { d: ns, fill: DAY.rangeNearShade }));
  }
  // the range stands in front of whatever is handed in (Mt Fuji), in one group
  function RangeOver(p, behind) { return h("g", null, behind, MountainRange(p)); }
  /* Mt. Fuji, redrawn for round 2 (same place, width and height as before).
     Built in "cone space": f = -1..1 across the mountain at height v (0 summit, 1 base), so a
     constant f is a gully line and everything drawn along one fans out with the cone.
     - profile: an exponential flank (steep under the summit, flaring to the base), a narrow
       crater rim, and the far wall of the crater seen through the dip in the near rim
     - snow: a hem of fingers lying in the gullies, rock ridges rising between them, a few
       strips of snow left further down
     - one light, sun top right: the flank away from it is one tone down on a single line
       through snow and rock; each ridge on the sunlit side throws one band of shade to its
       left across both, and its crest catches a blade of light
     No outlines. The drawing is static, so it is built once per size. */
  var _fujiMemo = {};
  function FujiMountain(p) {
    var cx = p.cx, baseY = p.baseY, w = p.w == null ? 1100 : p.w, ht = p.ht == null ? 420 : p.ht;
    var key = cx + "|" + baseY + "|" + w + "|" + ht;
    if (_fujiMemo[key]) return _fujiMemo[key];
    var peakY = baseY - ht;
    var S = 0.04, C = 0.46, K = 1.45, EK = Math.exp(K) - 1;
    function hw(v) { return S + C * (Math.exp(K * Math.max(v, 0)) - 1) / EK; }      // half-width at height v
    function P(q) { return [cx + q[0] * hw(q[1]) * w, peakY + q[1] * ht]; }
    function n(x) { return Math.round(x * 10) / 10; }
    function pt(q) { return n(q[0]) + "," + n(q[1]); }
    // Catmull-Rom through pixel points, continuing from pts[0]; a sub-range keeps the full list's tangents
    function curve(pts, i0, i1) {
      var out = "";
      for (var i = i0 || 0; i < (i1 == null ? pts.length - 1 : i1); i++) {
        var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        out += "C" + pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + " " + pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + " " + pt(p2);
      }
      return out;
    }
    // an edge a -> b, straight in cone space (so it bends with the cone); bow > 1 hollows it toward b's gully line
    function edgeFV(a, b, bow, t) { var k = bow ? 1 - Math.pow(1 - t, bow) : t; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * t]; }
    function edgePts(a, b, bow) { var pts = [], N = 5; for (var j = 0; j <= N; j++) pts.push(P(edgeFV(a, b, bow, j / N))); return pts; }
    function edge(a, b, bow) { return curve(edgePts(a, b, bow)); }
    function chain(q) { var d = "M" + pt(P(q[0])); for (var i = 0; i < q.length - 1; i++) d += edge(q[i], q[i + 1]); return d + "Z"; }
    function line(q) { return q.slice(1).map(function (x) { return "L" + pt(P(x)); }).join(""); }

    // profile
    var KL = 0.43, KR = 0.4, SH = 0.024;     // where the snow leaves the left / right profile; the shoulders
    var rimL = [[-1, SH], [-0.8, 0], [-0.52, 0.007], [-0.3, 0.02]];                 // left shoulder -> the shade line
    var rimR = [[-0.3, 0.02], [0.08, 0.026], [0.36, 0.011], [0.64, 0.001], [0.86, 0.008], [1, SH]];
    function upL(v0, v1) { return edge([-1, v0], [-1, v1]); }
    function dnR(v0, v1) { return edge([1, v0], [1, v1]); }
    var body = "M" + pt(P([-1, 1])) + upL(1, 0.5) + upL(0.5, SH) + line(rimL) + line(rimR) + dnR(SH, 0.5) + dnR(0.5, 1) + "Z";
    var crater = "M" + [[-0.52, 0.007], [-0.2, 0.004], [0.2, 0.003], [0.64, 0.001], [0.36, 0.011], [0.08, 0.026], [-0.3, 0.02]].map(function (x) { return pt(P(x)); }).join("L") + "Z";

    // the snow hem, right to left: even = a finger tip in a gully, odd = the notch of a rock ridge
    var hem = [
      [1, KR], [0.78, 0.3], [0.62, 0.5], [0.46, 0.27], [0.33, 0.405], [0.2, 0.31], [0.07, 0.56], [-0.06, 0.285],
      [-0.18, 0.42], [-0.3, 0.245], [-0.44, 0.52], [-0.6, 0.3], [-0.74, 0.435], [-0.88, 0.315], [-1, KL]
    ];
    var MAIN = 9, BOW = 1.35;                // hem[MAIN] is the notch of the ridge the shade line runs down
    function hemFrom(i0) { var d = ""; for (var i = i0; i < hem.length - 1; i++) d += edge(hem[i], hem[i + 1], i % 2 ? BOW : 1 / BOW); return d; }
    var cap = "M" + pt(P([-1, KL])) + upL(KL, SH) + line(rimL) + line(rimR) + dnR(SH, KR) + hemFrom(0) + "Z";

    // the shade line: rim -> main notch -> base, the same line on snow and on rock
    var TB = [-0.225, 1];
    function onLine(v) { var t = (v - hem[MAIN][1]) / (TB[1] - hem[MAIN][1]); return [hem[MAIN][0] + (TB[0] - hem[MAIN][0]) * t, v]; }
    var shade = "M" + pt(P([-1, 1])) + upL(1, 0.5) + upL(0.5, SH) + line(rimL) + edge(rimL[3], hem[MAIN]) + edge(hem[MAIN], TB) + "Z";
    var capShade = "M" + pt(P([-1, KL])) + upL(KL, SH) + line(rimL) + edge(rimL[3], hem[MAIN]) + hemFrom(MAIN) + "Z";

    // a ridge on the sunlit side: one band of shade on the left of its crest. It starts in the snow above
    // the notch hem[i], follows the next finger's edge down to E, and carries on over the rock below.
    function ridge(i, va, df, vL, dfB, vB, vZ) {
      var N = hem[i], T = hem[i + 1], A = [N[0], va], L = [N[0] - df, vL], E = edgeFV(N, T, BOW, 0.6), B = [N[0] - dfB, vB], Z = [N[0], vZ];
      shade += chain([A, Z, B, E, L, A]);
      capShade += "M" + pt(P(A)) + edge(A, N) + curve(edgePts(N, T, BOW), 0, 3) + edge(E, L) + edge(L, A) + "Z";
    }
    ridge(3, 0.06, 0.13, 0.2, 0.105, 0.5, 0.88);
    ridge(7, 0.17, 0.085, 0.235, 0.08, 0.47, 0.7);
    ridge(1, 0.15, 0.1, 0.25, 0.085, 0.53, 0.78);
    // the sunlit face of a crest: a slim blade of light on its right
    function lit(a, b, df) { return chain([a, [a[0] + (b[0] - a[0]) * 0.3 + df, a[1] + (b[1] - a[1]) * 0.3], b, a]); }
    var light = lit(onLine(0.3), onLine(0.84), 0.06) + lit([0.46, 0.34], [0.46, 0.8], 0.055) + lit([0.78, 0.33], [0.78, 0.7], 0.05);
    // snow still lying in the gullies below the hem
    function sliver(fc, v0, v1, df) { var vm = v0 + (v1 - v0) * 0.3; return chain([[fc, v0], [fc + df, vm], [fc, v1], [fc - df, vm], [fc, v0]]); }
    cap += sliver(0.305, 0.44, 0.55, 0.018) + sliver(-0.2, 0.455, 0.585, 0.02) + sliver(0.6, 0.535, 0.65, 0.018);
    capShade += sliver(-0.455, 0.555, 0.665, 0.02) + sliver(-0.755, 0.47, 0.575, 0.02);

    return _fujiMemo[key] = h("g", { "data-cache": "fuji-" + key, "data-box": n(cx - w / 2 - 2) + " " + n(peakY - 4) + " " + n(w + 4) + " " + n(ht + 6) },
      h("path", { d: body, fill: DAY.fuji }),
      h("path", { d: shade, fill: DAY.fujiShade }),
      h("path", { d: light, fill: DAY.fujiLight }),
      h("path", { d: crater, fill: DAY.fujiCapShade }),
      h("path", { d: cap, fill: DAY.fujiCap }),
      h("path", { d: capShade, fill: DAY.fujiCapShade })
    );
  }

  function Vignette(p) {
    var opacity = p && p.opacity != null ? p.opacity : 0.5;
    return h("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse 78% 68% at 50% 46%, rgba(0,0,0,0) 58%, rgba(6,12,24,0.55) 100%)", opacity: opacity } });
  }

  /* AnimatedRoute is gone: the map draws its own corridors (casing, core, flow, travelling highlight). */
  /* ---- Warehouse.tsx ---- */
  /* The Sanpou distribution centre of scene 02, round 3: drawn again from a blank page as a working depot,
     in ONE straight-on elevation (every edge vertical or horizontal, one face).
     Local units (x 1.9 on screen), the ground at y 0, heights going up are negative y. WAREHOUSE_X is local
     x 0. Left to right: a long white hall of insulated panels (three dock doors under one slim canopy, the
     name on a raised band, a strip of high windows), a taller glazed office block, and a low open wing where
     the forklift works. WAREHOUSE_W is the length of the whole front; WAREHOUSE_BAYS are the left jambs of
     the three dock doors, BAY_W x BAY_H the clear opening (BAY_Y is its head). A truck stands with its rear
     15 px right of its door's right jamb (dockRear), so the doors are spaced one truck apart: every truck
     stands clear of the next door, and the last one stands clear of the wing. */
  var WAREHOUSE_W = 1020, WAREHOUSE_BAYS = [0, 276, 546], BAY_W = 74, BAY_H = 112, BAY_Y = -112;
  function bayWorldX(x, scale, i) { return x + WAREHOUSE_BAYS[i] * scale; }
  DAY.whWall = "#f7f9fb"; DAY.whWallShade = "#d7e1f0";                                  // the hall: white insulated panels, and white in shade
  DAY.whJoint = "#e0e7f1"; DAY.whJointShade = "#c2cfe3";                                // panel joints
  DAY.whTrim = "#23344f"; DAY.whTrimLit = "#42598a";                                    // copings and the canopy: navy
  DAY.whBase = "#2f4266"; DAY.whBaseLit = "#4a618c"; DAY.whBaseShade = "#25365a";       // the base course
  DAY.whSign = "#101f36"; DAY.whSignLit = "#33466b"; DAY.whSignRule = "#5b6c8c"; DAY.whSignSub = "#dfe4ec";
  DAY.whFrame = "#3a4f77"; DAY.whFrameShade = "#2c3e63";                                // door portals, window frames, conveyor frames
  DAY.whSteelLit = "#dfe6f0"; DAY.whSteelShade = "#5d6f8d"; DAY.whSteel = "#8496b0";    // rollers, leveller plates, wheel rims
  DAY.whShut = "#e7edf5"; DAY.whShutLine = "#c3cfe1"; DAY.whShutShade = "#cdd8e8"; DAY.whShutBar = "#7b8eab";
  DAY.whGlass = "#bcd6ef"; DAY.whGlassHi = "#e8f2fb"; DAY.whGlassIn = "#9bbbdd"; DAY.whGlassShade = "#a3c1e2";
  DAY.whBlind = "#eef3f9"; DAY.whBlindShade = "#d2dcea";
  DAY.whAlu = "#e6edf6"; DAY.whAluLit = "#ffffff"; DAY.whAluShade = "#c4d0e3";          // sun shades and sills
  DAY.whIn = "#5874a4"; DAY.whInShade = "#48628f";                                      // inside, in cool shade; deeper under the door head
  DAY.whFloor = "#93a8c8"; DAY.whFloorLit = "#e9eef6";                                  // the floor inside: in shade, and where the sun falls in
  DAY.whRack = "#3a5283"; DAY.whRackNear = "#273b66";                                   // racking in silhouette
  DAY.whStock = "#a8bbd8"; DAY.whStockLit = "#cad7ea";                                  // stock on the racks, seen in shade
  DAY.whNearStock = "#dbe4f1";
  DAY.whPallet = "#3f5f9e"; DAY.whPalletFar = "#34508a";
  DAY.whRubber = "#141d2e"; DAY.whSafety = "#f2c14e";
  DAY.whApron = "#d9dde3"; DAY.whApronShade = "#a9b1bc"; DAY.whApronJoint = "#c1c7cf";
  DAY.whFkBody = "#f4f7fb"; DAY.whFkGlass = "#2c416b"; DAY.whFkGlassHi = "#4c6798";     // the forklift: white, navy, dark glass
  DAY.whFkMast = "#44546f"; DAY.whFkMastLit = "#9aabc4"; DAY.whFkFork = "#1c2840";

  var WH_FORK = 1.12;        // the forklift is drawn in its own units, this many of the building's
  var _whArt = null;
  function warehouseArt() {
    if (_whArt) return _whArt;
    var D = DAY, INK = COLORS.ink, back = [], front = [], text = [];
    var X0 = -20, TX0 = 636, TX1 = 812, AX1 = WAREHOUSE_W + X0, HH = 232, TH = 305, AH = 136, BC = 14, FX0 = 818, T = TX0;
    var FW = 1.6, LINE = 1.2, bays = WAREHOUSE_BAYS, BW = BAY_W, BH = BAY_H;
    function r1(v) { return Math.round(v * 10) / 10; }
    // a level rectangle: its left, the height of its foot above the ground, its width, its height -> [x, y, w, h]
    function B(x, foot, w, ht) { return [x, -(foot + ht), w, ht]; }
    function rd(q) { return "M" + r1(q[0]) + "," + r1(q[1]) + "h" + r1(q[2]) + "v" + r1(q[3]) + "h" + r1(-q[2]) + "z"; }
    function rds(list) { var d = ""; for (var k = 0; k < list.length; k++) d += rd(list[k]); return d; }
    function fill(list, d, colour) { if (d) list.push(h("path", { d: d, fill: colour })); }

    // the strips of shade, each a level rectangle straight under (or beside) what throws it
    var SH = [
      B(X0, HH - 8, TX0 - X0, 3), B(TX0, TH - 8, TX1 - TX0, 3), B(TX1, AH - 8, AX1 - TX1, 3),   // under the three copings
      B(10, 165.4, 320, 3.6),                                                                   // under the name band
      B(X0 + 6, 117, TX0 - X0 - 12, 10),                                                        // under the dock canopy
      B(TX0 - 5, BC, 5, HH - BC - 5),                                                           // beside the office block, which stands proud
      B(420, 198.6, 192, 5.4), B(418, 168.8, 196, 2.6),                                         // under the high windows' sun shade and sill
      B(T + 46, 272, 116, 6), B(T + 46, 172, 116, 6),                                           // under the office sun shades
      B(T + 44, 226.8, 120, 2.6), B(T + 44, 126.8, 120, 2.6),                                   // under their sills
      B(T + 76, 50, 64, 6)                                                                      // under the entrance canopy
    ];
    bays.forEach(function (bx) { SH.push(B(bx - 6, 108.4, BW + 12, 3.6), B(bx + BW / 2 - 16, 139.8, 32, 2.2)); });   // under each shutter housing and number plate
    function cast(q) {
      var d = "";
      for (var k = 0; k < SH.length; k++) {
        var s = SH[k], ax = Math.max(q[0], s[0]), ay = Math.max(q[1], s[1]), bx = Math.min(q[0] + q[2], s[0] + s[2]), by = Math.min(q[1] + q[3], s[1] + s[3]);
        if (bx - ax > 0.05 && by - ay > 0.05) d += rd([ax, ay, bx - ax, by - ay]);
      }
      return d;
    }
    // flat surfaces of one material, and whatever shade falls on them (one tone down)
    function tone(list, rects, colour, shade) {
      var s = "";
      rects.forEach(function (q) { s += cast(q); });
      fill(list, rds(rects), colour); fill(list, s, shade);
    }
    /* glazing: n panes in a thin frame. Per pane: hi (sky in the glass, as [where it meets the head, width]),
       inside (what stands behind the glass, as [from, to, height] along the foot), blind (how far a blind is down). */
    function glaze(list, x, foot, w, ht, n, spec) {
      var pw = (w - FW * (n + 1)) / n, y0 = -(foot + ht) + FW, ph = ht - 2 * FW, lean = Math.min(ph * 0.62, pw * 0.55);
      var panes = [], frame = [[x, -(foot + ht), w, FW], [x, -foot - FW, w, FW]], hi = "", inside = "", blind = [], sd = "", k, a;
      for (k = 0; k <= n; k++) frame.push([x + k * (pw + FW), y0, FW, ph]);
      for (k = 0; k < n; k++) {
        var px = x + FW + k * (pw + FW), s = (spec && spec[k]) || {};
        panes.push([px, y0, pw, ph]);
        for (a = 0; s.hi && a < s.hi.length; a++) hi += "M" + r1(px + s.hi[a][0]) + "," + r1(y0) + "h" + r1(s.hi[a][1]) + "l" + r1(-lean) + "," + r1(ph) + "h" + r1(-s.hi[a][1]) + "z";
        for (a = 0; s.inside && a < s.inside.length; a++) inside += rd([px + s.inside[a][0] * pw, y0 + ph - s.inside[a][2], (s.inside[a][1] - s.inside[a][0]) * pw, s.inside[a][2]]);
        if (s.blind) blind.push([px, y0, pw, s.blind]);
        sd += cast([px, y0, pw, ph]);
      }
      fill(list, rds(panes), D.whGlass); fill(list, inside, D.whGlassIn); fill(list, hi, D.whGlassHi); fill(list, sd, D.whGlassShade);
      if (blind.length) tone(list, blind, D.whBlind, D.whBlindShade);
      tone(list, frame, D.whFrame, D.whFrameShade);
    }

    /* ---- the apron: the depot's own concrete in front of the docks, laid in bays, with one level strip of
       contact shade under the building ---- */
    fill(back, rd([X0 - 28, 0, AX1 - X0 + 40, 8.42]), D.whApron);
    (function () {
      var d = rd([X0 - 28, 6.9, AX1 - X0 + 40, 1.52]);
      for (var jx = X0 - 28; jx < AX1; jx += 92) d += rd([jx, 0, 1.6, 8.42]);
      fill(back, d, D.whApronJoint);
    })();
    fill(back, rd([X0 - 6, 0, AX1 - X0 + 12, 3]), D.whApronShade);

    /* ---- the outline: ink behind the whole silhouette (hall, office block, wing) ---- */
    (function () {
      var OL = 2.4, OB = 1.2, p = [[X0 - OL, -HH - OL], [TX0 - OL, -HH - OL], [TX0 - OL, -TH - OL], [TX1 + OL, -TH - OL], [TX1 + OL, -AH - OL], [AX1 + OL, -AH - OL], [AX1 + OL, OB], [X0 - OL, OB]];
      fill(back, "M" + p.map(function (v) { return r1(v[0]) + "," + r1(v[1]); }).join("L") + "Z", INK);
    })();

    /* ---- the fronts: white panels with broad joints; a navy base course, navy copings ---- */
    tone(back, [B(X0, BC, TX0 - X0, HH - 5 - BC), B(TX0, BC, TX1 - TX0, TH - 5 - BC), B(TX1, BH, AX1 - TX1, AH - 5 - BH), B(TX1, BC, FX0 - TX1, BH - BC)], D.whWall, D.whWallShade);
    (function () {
      var j = [B(X0, 51.2, TX0 - X0, 1.6), B(X0, 89.2, TX0 - X0, 1.6), B(X0, 165.2, TX0 - X0, 1.6), B(TX0, 99.2, TX1 - TX0, 1.6), B(TX0, 199.2, TX1 - TX0, 1.6)];
      // upright joints: four panels between one door's centre line and the next
      for (var b = 0; b < 2; b++) for (var k = 0; k < 4; k++) j.push(B(bays[b] + BW / 2 + (bays[b + 1] - bays[b]) * k / 4 - 0.8, BC, 1.6, 213 - BC));
      j.push(B(bays[2] + BW / 2 - 0.8, BC, 1.6, 213 - BC));
      tone(back, j, D.whJoint, D.whJointShade);
    })();
    (function () {
      var seg = [[X0, bays[0] - 3.4], [bays[0] + BW + 3.4, bays[1] - 3.4], [bays[1] + BW + 3.4, bays[2] - 3.4], [bays[2] + BW + 3.4, FX0]], base = [], lit = [];
      seg.forEach(function (s) { base.push(B(s[0], 0, s[1] - s[0], BC)); lit.push(B(s[0], BC - 1.6, s[1] - s[0], 1.6)); });
      tone(back, base, D.whBase, D.whBaseShade);
      fill(back, rds(lit), D.whBaseLit);
    })();
    fill(back, rds([B(X0, HH - 5, TX0 - X0, 5), B(TX0, TH - 5, TX1 - TX0, 5), B(TX1, AH - 5, AX1 - TX1, 5)]), D.whTrim);
    fill(back, rds([B(X0, HH - 1.5, TX0 - X0, 1.5), B(TX0, TH - 1.5, TX1 - TX0, 1.5), B(TX1, AH - 1.5, AX1 - TX1, 1.5)]), D.whTrimLit);
    // the one vermilion line: the hall's fascia, under the coping
    tone(back, [B(X0, 213, TX0 - X0, 5)], COLORS.verm, D.parcelTapeShade);

    /* ---- the name, on a raised band ---- */
    fill(back, rd(B(10, 169, 320, 40)), D.whSign);
    fill(back, rd(B(10, 207.5, 320, 1.5)), D.whSignLit);
    fill(back, rd(B(171, 177, 1.5, 24)), D.whSignRule);
    text.push(h("text", { x: 34, y: -179.6, fontFamily: FONTS.jp, fontSize: 26, fontWeight: 800, fill: COLORS.paper, letterSpacing: 1.5 }, CONTENT.brand.nameJp));
    text.push(h("text", { x: 191, y: -182.6, fontFamily: FONTS.jp, fontSize: 17, fontWeight: 700, fill: D.whSignSub, letterSpacing: 1.5 }, CONTENT.brand.signSub));
    /* ---- a strip of high windows on the hall, under a slim sun shade ---- */
    glaze(back, 420, 174, 192, 30, 6, [{ hi: [[19, 6]] }, { hi: [[22, 3], [28, 1.8]] }, { hi: [[18, 7]] }, {}, { hi: [[21, 5]] }, { hi: [[17.5, 3], [24, 5]] }]);
    tone(back, [B(418, 204, 196, 3), B(418, 171.4, 196, 2.6)], D.whAlu, D.whAluShade);
    fill(back, rd(B(418, 205.8, 196, 1.2)), D.whAluLit);

    /* ---- the office block: a tall stair window, two ribbons of office glazing, the staff entrance ---- */
    fill(back, rd(B(T + 10, 24, 24, 266)), D.whGlass);
    fill(back, "M" + (T + 26) + ",-290h6l-15,60h-6z M" + (T + 30) + ",-196h4v10l-9,36h-6z M" + (T + 24) + ",-110h7l-13,52h-7z", D.whGlassHi);
    fill(back, rds([B(T + 10, 48.8, 24, 2.4), B(T + 10, 98.8, 24, 2.4), B(T + 10, 148.8, 24, 2.4), B(T + 10, 198.8, 24, 2.4), B(T + 10, 248.8, 24, 2.4)]), D.whGlassIn);
    tone(back, [B(T + 8.4, 22.4, 1.6, 269.2), B(T + 34, 22.4, 1.6, 269.2), B(T + 8.4, 22.4, 27.2, 1.6), B(T + 8.4, 290, 27.2, 1.6)], D.whFrame, D.whFrameShade);
    glaze(back, T + 46, 232, 116, 46, 4, [{ hi: [[16, 7]], inside: [[0, 0.6, 12]] }, { blind: 17, hi: [[18, 5]] }, { hi: [[15.5, 3], [21, 4.5]], inside: [[0.35, 1, 16]] }, { blind: 26 }]);
    glaze(back, T + 46, 132, 116, 46, 4, [{ blind: 22 }, { hi: [[17, 6]], inside: [[0.2, 0.9, 14]] }, { hi: [[20, 4]] }, { hi: [[15.5, 6.5]], inside: [[0, 0.5, 18]] }]);
    tone(back, [B(T + 44, 278, 120, 3), B(T + 44, 229.4, 120, 2.6), B(T + 44, 178, 120, 3), B(T + 44, 129.4, 120, 2.6)], D.whAlu, D.whAluShade);
    fill(back, rds([B(T + 44, 279.8, 120, 1.2), B(T + 44, 179.8, 120, 1.2)]), D.whAluLit);
    glaze(back, T + 84, 0, 48, 50, 2, [{ hi: [[10, 4]] }, { hi: [[11, 3]] }]);
    fill(back, rd(B(T + 76, 56, 64, 4.4)), D.whTrim);
    fill(back, rd(B(T + 76, 59, 64, 1.4)), D.whTrimLit);

    /* ---- inside the three docks and the open wing: cool shade, racking in silhouette with stock on it,
       pallets of cartons on the floor, the sun lying on the floor as one flat band ---- */
    (function () {
      var open = bays.map(function (bx) { return [bx, BW, [bx + 3.6, bx + 35.9, bx + 68.2], bx + 70.4]; });
      open.push([FX0, AX1 - FX0, [826, 858.3, 890.6], 892.8]);
      var PAT = [
        [[0.5, 0, 13, 12], [14.5, 0, 12.5, 9], [15.5, 9, 9.5, 8]],
        [[0.5, 0, 9, 15], [10.5, 0, 8.5, 10], [20, 0, 8, 13]],
        [[0.5, 0, 27, 8], [2, 8, 11, 9], [14, 8, 12, 7]],
        [[2, 0, 12, 11], [2, 11, 12, 8], [16.5, 0, 10.5, 14]],
        [[0.5, 0, 12.5, 16], [14, 0, 13.5, 12]],
        [[8, 0, 12, 10]]
      ];
      var LOAD = [
        [[0.6, 0, 13.4, 11.5], [14.6, 0, 13.4, 11.5], [0.6, 11.5, 13.4, 10], [15.6, 11.5, 9, 8]],
        [[0.6, 0, 27.4, 13], [3, 13, 11, 9], [15, 13, 11, 7]],
        [[0.6, 0, 13.4, 11.5], [14.6, 0, 13.4, 11.5], [0.6, 11.5, 13.4, 10], [14.6, 11.5, 13.4, 10]]
      ];
      // which pattern stands where: per opening, per cell, the three beam levels; and the load on each floor pallet
      var SET = [[[0, 3, 1], [2, 4, 5]], [[4, 1, 2], [3, 0, 4]], [[1, 2, 3], [0, 5, 1]], [[3, 4, 0], [1, 2, 4]]], FLOOR = [[0, 1], [2, 0], [1, 2], [0, 2]];
      var wall = [], floor = [], rack = [], pallet = [], stock = [], lit = [], deep = [];
      function put(list, cx, foot) { list.forEach(function (c) { stock.push(B(cx + c[0], foot + c[1], c[2] - 0.8, c[3] - 0.8)); lit.push(B(cx + c[0], foot + c[1] + c[3] - 2.4, c[2] - 0.8, 1.6)); }); }
      open.forEach(function (o, oi) {
        wall.push(B(o[0], 0, o[1], BH)); floor.push(B(o[0], 0, o[1], 4.2)); deep.push(B(o[0], 94, o[1], BH - 94));
        o[2].forEach(function (ux) { rack.push(B(ux, 4.2, 2.2, 96)); });
        [38, 62, 86].forEach(function (lv) { rack.push(B(o[2][0], lv, o[3] - o[2][0], 2)); });
        [0, 1].forEach(function (c) {
          var cx = o[2][c] + 3.2;
          pallet.push(B(cx + 0.4, 4.2, 27.8, 3));
          put(LOAD[FLOOR[oi][c]], cx, 7.2);
          [40, 64, 88].forEach(function (lv, li) { put(PAT[SET[oi][c][li]], cx, lv); });
        });
      });
      fill(back, rds(wall), D.whIn); fill(back, rds(floor), D.whFloorLit);
      fill(back, rds(rack), D.whRack); fill(back, rds(pallet), D.whPalletFar);
      fill(back, rds(stock), D.whStock); fill(back, rds(lit), D.whStockLit);
      back.push(h("path", { d: rds(deep), fill: D.whInShade, opacity: 0.55 }));
    })();
    // the working rack in the wing, seen from its end: two pallets of stock that stay, and between them the slot the forklift serves
    (function () {
      var box = [];
      function crate(x, foot, w, ht) { box.push(h("rect", { x: r1(x), y: r1(-(foot + ht)), width: w, height: ht, rx: 0.6, fill: D.whNearStock, stroke: INK, strokeWidth: 1 })); }
      fill(back, rds([B(918.8, 0.4, 31.4, 4.6), B(918.8, 94.4, 31.4, 4.4)]), D.whPallet);
      crate(919.6, 5, 14.6, 12.6); crate(934.8, 5, 14.6, 12.6); crate(919.6, 17.6, 14.6, 11); crate(934.8, 17.6, 14.6, 11); crate(923.6, 28.6, 17, 10);
      crate(919.6, 98.8, 14.6, 10); crate(934.8, 98.8, 14.6, 8.4);
      back.push(box);
    })();

    /* ---- the dock doors: a navy portal (jamb guides and the shutter housing), a number plate above the canopy ---- */
    (function () {
      var frame = [], plate = "";
      bays.forEach(function (bx, i) {
        frame.push(B(bx - 3.4, 0, 3.4, BH), B(bx + BW, 0, 3.4, BH), B(bx - 6, BH, BW + 12, 9));
        plate += rd(B(bx + BW / 2 - 16, 142, 32, 16));
        text.push(h("text", { x: bx + BW / 2, y: -146, textAnchor: "middle", fontFamily: FONTS.lat, fontSize: 11.5, fontWeight: 800, fill: COLORS.paper, letterSpacing: 1 }, "0" + (i + 1)));
      });
      tone(back, frame, D.whFrame, D.whFrameShade);
      fill(back, plate, D.whSign);
    })();
    // the canopy over the docks: one slim navy slab seen edge on, its top edge in the sun
    fill(back, rd(B(X0 + 6, 127, TX0 - X0 - 12, 7)), D.whTrim);
    fill(back, rd(B(X0 + 6, 132.5, TX0 - X0 - 12, 1.5)), D.whTrimLit);

    /* ---- a roller conveyor in each dock, its rollers at the height of a truck's floor ---- */
    (function () {
      var rail = [], roll = "";
      bays.forEach(function (bx) {
        rail.push(B(bx, 4.4, BW, 4), B(bx + 8, 0, 2.6, 4.4), B(bx + 35.7, 0, 2.6, 4.4), B(bx + 63.4, 0, 2.6, 4.4));
        for (var k = 0; k < 8; k++) { var cx = r1(bx + 4.6 + k * 9.25); roll += "M" + r1(cx - 1.6) + ",-6.4a1.6,1.6 0 1 0 3.2,0a1.6,1.6 0 1 0 -3.2,0"; }
      });
      fill(back, rds(rail), D.whFrame); fill(back, roll, D.whSteelLit);
    })();

    /* ---- in front of what moves: dock bumpers, guide posts, the leveller plate that reaches the truck,
       the working rack's frame ---- */
    (function () {
      var rubber = [], cap = [], post = [], band = "", plate = [], hinge = [];
      bays.forEach(function (bx) {
        [bx - 9.6, bx + BW + 4.2].forEach(function (x) { rubber.push(B(x, 0.6, 5.4, 12)); cap.push(B(x, 11, 5.4, 1.6)); });
        [bx - 15.8, bx + BW + 11].forEach(function (x) {
          post.push(h("rect", { x: r1(x), y: -24, width: 4.6, height: 24, rx: 1.6, fill: D.whSafety, stroke: INK, strokeWidth: LINE }));
          band += rd(B(x, 7, 4.6, 3.8)) + rd(B(x, 15, 4.6, 3.8));
        });
        plate.push(B(bx + BW - 8, 6.6, 15.9, 1.8)); hinge.push(B(bx + BW + 3.4, 3.4, 3, 4.2));
      });
      fill(front, rds(rubber), D.whRubber); fill(front, rds(cap), D.whBaseLit);
      front.push(post); fill(front, band, INK);
      fill(front, rds(hinge), D.whSteelShade); fill(front, rds(plate), D.whSteelLit);
      fill(front, rds([B(915, 0, 3.4, 110), B(950.4, 0, 3.4, 110), B(915, 49.6, 38.8, 2.4), B(915, 91.6, 38.8, 2.4), B(913.6, 0, 6.2, 1.6), B(949, 0, 6.2, 1.6)]), D.whRackNear);
    })();

    /* ---- the sectional shutter, drawn closed with its foot on the ground and its left edge at x 0 ---- */
    var shutter = [], sd = "", k;
    for (k = 1; k < 6; k++) sd += rd([0, -BH + k * BH / 6 - 0.8, BW, 1.6]);
    shutter.push(h("rect", { x: 0, y: -BH, width: BW, height: BH, fill: D.whShut }));
    shutter.push(h("path", { d: sd, fill: D.whShutLine }));
    shutter.push(h("path", { d: rd([0, -BH, BW, 3.6]), fill: D.whShutShade }));
    shutter.push(h("path", { d: rd([10, -BH + 2 * BH / 6 + 5.4, 14, 7]) + rd([30, -BH + 2 * BH / 6 + 5.4, 14, 7]) + rd([50, -BH + 2 * BH / 6 + 5.4, 14, 7]), fill: D.whGlassIn }));
    shutter.push(h("path", { d: rd([0, -6, BW, 6]), fill: D.whShutBar }));
    shutter.push(h("path", { d: rd([0, -1.4, BW, 1.4]) + rd([31, -4.6, 12, 1.8]), fill: D.whRubber }));

    /* ---- the forklift, side-on and facing right: local to its front axle on the ground. A counterbalance
       truck with an enclosed cab (dark glass), a two-stage mast, a fork carriage ---- */
    var BODY = "M-46,-11L-46,-23Q-46,-29 -40,-29L-11,-29L-7,-35L3,-35Q4.6,-35 4.6,-33.4L4.6,-9L-44,-9Q-46,-9 -46,-11Z", fk = {};
    fk.body = [
      h("path", { d: BODY, fill: D.whFkBody }),
      h("path", { d: "M-46,-11L-46,-23Q-46,-29 -40,-29L-34,-29L-34,-9L-44,-9Q-46,-9 -46,-11Z M-34,-13.4h38.6v4.4h-38.6z", fill: D.whTrim }),   // the counterweight and the chassis rail
      h("path", { d: "M-31,-22h23v3.8h-23z", fill: D.whSafety }),
      h("path", { d: BODY, fill: "none", stroke: INK, strokeWidth: LINE, strokeLinejoin: "round" }),
      h("rect", { x: -39, y: -60, width: 33.6, height: 31, rx: 2.4, fill: D.whFkBody, stroke: INK, strokeWidth: LINE }),
      h("rect", { x: -36.2, y: -56.2, width: 28, height: 27.2, rx: 1, fill: D.whFkGlass }),
      h("path", { d: "M-21,-56.2h6.5l-9,27.2h-6.5z M-12,-56.2h2.4l-9,27.2h-2.4z", fill: D.whFkGlassHi }),
      h("rect", { x: -41, y: -62.6, width: 40, height: 4, rx: 1.4, fill: D.whTrim, stroke: INK, strokeWidth: 1 })
    ];
    fk.mast = [
      h("rect", { x: 3.7, y: -68, width: 5.6, height: 65.4, rx: 0.8, fill: INK }),
      h("rect", { x: 4.5, y: -67.2, width: 4, height: 63.8, fill: D.whFkMast }),
      h("rect", { x: 6.6, y: -66.2, width: 1.3, height: 61.8, fill: D.whFkMastLit })
    ];
    fk.carriage = [
      h("rect", { x: 8.5, y: -24, width: 2.8, height: 26, rx: 0.6, fill: D.whTrim, stroke: INK, strokeWidth: 1 }),
      h("path", { d: "M8.5,0H37.6V0.5L35.8,1.5H8.5Z", fill: D.whFkFork })
    ];
    fk.wheel = [7.5, 6].map(function (r) {
      return {
        tyre: [h("circle", { r: r, fill: D.truckTyre }), h("circle", { r: r1(r * 0.56), fill: D.whSteel })],
        bar: h("path", { d: "M" + r1(-r * 0.5) + ",-0.9h" + r1(r) + "v1.8h" + r1(-r) + "z M-0.9," + r1(-r * 0.5) + "h1.8v" + r1(r) + "h-1.8z", fill: D.whSteelShade }),
        hub: h("circle", { r: r1(r * 0.2), fill: D.whSteelLit })
      };
    });
    // what it carries: a pallet (its left end at x 0, its foot at y 0) with four cartons, taped like the ones on the conveyors
    fk.load = [
      h("path", { d: "M0,-0.9h28v0.9h-28z M0,-3.5h3v2.6h-3z M12.5,-3.5h3v2.6h-3z M25,-3.5h3v2.6h-3z M0,-4.8h28v1.3h-28z", fill: D.whPallet }),
      h("rect", { x: 0.8, y: -16.2, width: 13, height: 11.4, rx: 0.6, fill: COLORS.paper, stroke: INK, strokeWidth: 1.1 }),
      h("rect", { x: 14.2, y: -16.2, width: 13, height: 11.4, rx: 0.6, fill: COLORS.paper, stroke: INK, strokeWidth: 1.1 }),
      h("rect", { x: 0.8, y: -26.2, width: 13, height: 10, rx: 0.6, fill: COLORS.paper, stroke: INK, strokeWidth: 1.1 }),
      h("rect", { x: 15, y: -24.2, width: 10, height: 8, rx: 0.6, fill: COLORS.paper, stroke: INK, strokeWidth: 1.1 }),
      h("path", { d: "M6.3,-15.65h2v10.3h-2z M19.7,-15.65h2v10.3h-2z M6.3,-25.65h2v8.9h-2z M19,-23.65h2v6.9h-2z", fill: COLORS.verm })
    ];

    return _whArt = {
      back: h("g", { "data-cache": "wh-back", "data-box": (X0 - 30) + " " + (-TH - 4) + " " + (AX1 - X0 + 46) + " " + (TH + 14) }, back),
      text: text,
      front: h("g", { "data-cache": "wh-front", "data-box": "-18 -112 976 114" }, front),
      shutter: shutter, fk: fk,
      clips: [bays.map(function (bx, i) { return h("clipPath", { id: "wBay" + i }, h("rect", { x: bx, y: -BH, width: BW, height: BH })); }),
        h("clipPath", { id: "wFork" }, h("rect", { x: FX0, y: -BH, width: AX1 - FX0, height: BH }))]
    };
  }

  /* The forklift's round, a loop of 14 s on the ambient clock (t in seconds). It works the rack at the right
     of the wing: it drives in from the hall with a pallet of cartons, raises it, sets it on the rack's middle
     beams, backs off, lowers its forks and reverses away; on its next visit it comes in empty and takes the
     pallet down again. So the rack is back where it began when the loop closes, and nothing ever pops.
     x is its front axle (building units), L the height of the fork tops (its own units); every move starts
     and stops with no jolt. */
  function whForkPose(t) {
    var u = ((t - 9.5) % 14 + 14) % 14;
    var S = function (a, b) { var k = clamp01((u - a) / (b - a)); return k * k * k * (k * (6 * k - 15) + 10); };
    return {
      u: u,
      x: 770.14 + 100 * (S(0, 1.9) - S(5.3, 7) + S(7, 8.9) - S(12.3, 14)) + 36 * (S(2.6, 3.5) - S(3.85, 4.7) + S(9.6, 10.5) - S(10.85, 11.7)),
      L: 8 + 43.3 * S(1.5, 2.8) - 2.5 * S(3.5, 3.9) - 40.8 * S(4.4, 5.6) + 40.8 * S(8.5, 9.8) + 2.5 * S(10.5, 10.9) - 43.3 * S(11.4, 12.6)
    };
  }
  function Warehouse(p) {
    var x = p.x, y = p.y, scale = p.scale == null ? 1.9 : p.scale, shutterOpen = p.shutterOpen, t = p.time || 0, opacity = p.opacity == null ? 1 : p.opacity;
    var art = warehouseArt(), fk = art.fk, K = WH_FORK;
    // the shutters: a sectional door is heavy. It gathers speed, runs, slows into the housing and settles
    var doors = WAREHOUSE_BAYS.map(function (bx, i) {
      var s = clamp01(shutterOpen[i]), u = 1 - Math.pow(1 - s, 1 / 3), k = u / 0.86, f;
      if (k < 0.22) f = 1.3514 * k * k / 0.44;
      else if (k < 0.7) f = 1.3514 * (k - 0.11);
      else if (k < 1) f = 1 - 1.3514 * (1 - k) * (1 - k) / 0.6;
      else { var v = Math.sin(Math.PI * (u - 0.86) / 0.14); f = 1 + 0.014 * v * v; }
      return h("g", { clipPath: "url(#wBay" + i + ")" }, h("g", { transform: "translate(" + bx + ", " + (-(BAY_H - 6) * f).toFixed(2) + ")" }, art.shutter));
    });
    // the forklift: its weight shows as a small pitch from its own acceleration while the forks are low
    var q = whForkPose(t), e = 0.05, acc = (whForkPose(t - e).x - 2 * q.x + whForkPose(t + e).x) / (e * e);
    var tilt = Math.max(-1.3, Math.min(1.3, -acc * 0.0045)) * clamp01((30 - q.L) / 15);
    var at = "translate(" + q.x.toFixed(2) + ", 0) scale(" + K + ")", rot = "rotate(" + tilt.toFixed(3) + " -16 -7)";
    var turn = function (r) { return "rotate(" + ((q.x / (r * K) * 57.2958) % 360).toFixed(1) + ")"; };
    // the pallet rides the forks, except while it stands in the rack (the forks set it down and pick it up at the same point)
    var inRack = q.u >= 3.5 && q.u < 10.85, foot = !inRack ? q.L - 3.5 : (q.u <= 3.9 || q.u >= 10.5) ? Math.max(q.L - 3.5, 46.4) : 46.4;
    var loadAt = inRack ? "translate(918.8, 0) scale(" + K + ") translate(0, " + (-foot).toFixed(2) + ")" : at + " " + rot + " translate(11.3, " + (-foot).toFixed(2) + ")";
    var wheel = function (i, cx) {
      var w = fk.wheel[i], r = i ? 6 : 7.5;
      return h("g", { transform: "translate(" + cx + ", " + (-r) + ")" }, w.tyre, h("g", { transform: turn(r) }, w.bar), w.hub);
    };
    return h("g", { transform: "translate(" + x + ", " + y + ") scale(" + scale + ")", opacity: opacity },
      h("defs", null, art.clips),
      art.back, art.text,
      h("g", { clipPath: "url(#wFork)" },
        h("rect", { x: (q.x - 53).toFixed(2), y: -4.2, width: 63, height: 4.2, fill: DAY.whFloor }),
        h("g", { transform: at },
          h("g", { transform: rot },
            fk.body,
            h("rect", { x: 5.3, y: (-(67.2 + (q.L - 8) * 0.5)).toFixed(2), width: 2.4, height: 54, fill: DAY.whFkMastLit, stroke: COLORS.ink, strokeWidth: 0.8 }),
            fk.mast,
            h("g", { transform: "translate(0, " + (-q.L).toFixed(2) + ")" }, fk.carriage)),
          wheel(0, 0), wheel(1, -33)),
        h("g", { transform: loadAt }, fk.load)),
      doors,
      art.front
    );
  }
  /* Cartons riding the dock conveyors into the three trucks (world coordinates, drawn over the trucks and cut
     at each truck's rear plane, so a carton goes into its truck). One even flow per dock: the line starts from
     rest behind the door's left jamb, runs at V px a frame and comes to rest again; four cartons, evenly spaced,
     cross into the truck, and one more is left standing on the conveyor for the next load. Each dock runs a
     little after the one before it; every crossing falls inside T_WORLD.loadParcels, after the truck's doors
     are open and before they close. */
  function DockCartons(frame) {
    var V = 5.4, A = 10, GAP = 62, T0 = [320, 327, 335], LAG = [0, GAP, 2 * GAP, 3 * GAP, 3 * GAP + 50 + V * A / 2 + 62];
    var ramp = function (tau) { if (tau <= 0) return 0; if (tau >= A) return tau - A / 2; var u = tau / A; return A * (u * u * u - u * u * u * u / 2); };
    var y = (GROUND - 8.4 * B_SCALE).toFixed(2);
    return [0, 1, 2].map(function (bay) {
      var ts = T0[bay] - 36, te = T0[bay] + (3 * GAP + 50) / V;
      var lead = dockRear(bay) - V * (T0[bay] - ts - A / 2) + V * (ramp(frame - ts) - ramp(frame - te));
      return h("g", { clipPath: "url(#clipB" + bay + ")" },
        h("g", { clipPath: "url(#wDock" + bay + ")" },
          LAG.map(function (lag) { return h("g", { transform: "translate(" + (lead - lag - 25).toFixed(2) + ", " + y + ")" }, parcelArt(50)); })));
    });
  }
  /* ---- cards.tsx ---- */
  function KpiCard(p) {
    if (typeof window !== "undefined" && window.JX_CLEAN_HERO) return null;
    var x = p.x, y = p.y, width = p.width, title = p.title, eyebrow = p.eyebrow, enter = p.enter, bob = p.bob || 0, children = p.children, rightSlot = p.rightSlot, footer = p.footer;
    return h("div", { style: { position: "absolute", left: x, top: y, width: width, transform: "translateY(" + ((1 - enter) * 36 + bob) + "px) scale(" + (0.94 + 0.06 * enter) + ")", opacity: clamp01(enter * 1.6), transformOrigin: "50% 100%" } },
      h("div", { style: { position: "absolute", inset: -46, background: "radial-gradient(58% 58% at 50% 42%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.1) 45%, rgba(255,255,255,0) 72%)", pointerEvents: "none" } }),
      h("div", { style: { position: "relative", borderRadius: 16, padding: "26px 34px 30px", background: COLORS.cardGlass, border: "1px solid " + COLORS.hairline, boxShadow: "0 22px 52px rgba(22,41,63,0.22), 0 2px 6px rgba(22,41,63,0.08)", backdropFilter: "blur(9px)" } },
        h("div", { style: { width: 56, height: 4, borderRadius: 2, background: COLORS.teal, marginBottom: 14, transformOrigin: "0 50%", transform: "scaleX(" + clamp01((enter - 0.25) / 0.55) + ")" } }),
        h("div", { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between" } },
          h("div", null,
            h("div", { style: { fontFamily: FONTS.jp, fontSize: 26, fontWeight: 700, color: COLORS.cardInk, lineHeight: 1.2 } }, title),
            h("div", { style: { fontFamily: FONTS.lat, fontSize: 12.5, fontWeight: 700, color: COLORS.teal, letterSpacing: 3.5, marginTop: 6 } }, eyebrow)
          ),
          rightSlot || null
        ),
        h("div", { style: { marginTop: 22 } }, children || null),
        footer ? [h("div", { style: { height: 1, background: COLORS.cardLine, marginTop: 20 } }), h("div", { style: { fontFamily: FONTS.jp, fontSize: 12.5, color: "#7d8895", marginTop: 12, letterSpacing: 0.5 } }, footer)] : null
      )
    );
  }
  function Stat(p) {
    var to = p.to, progress = p.progress, suffix = p.suffix == null ? "" : p.suffix, decimals = p.decimals == null ? 0 : p.decimals, size = p.size == null ? 48 : p.size, color = p.color == null ? COLORS.teal : p.color;
    var e = easeInOutCubic(clamp01(progress));
    var v = to * e;
    var s = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US");
    return h("span", { style: { fontFamily: FONTS.lat, fontWeight: 900, fontSize: size, color: color, lineHeight: 1 } }, s + suffix);
  }
  function RingGauge(p) {
    var progress = p.progress, target = p.target, label = p.label, size = p.size == null ? 184 : p.size;
    var e = easeInOutCubic(clamp01(progress));
    var R = size / 2 - 15, C = 2 * Math.PI * R, pct = Math.round(target * e);
    return h("svg", { width: size, height: size, viewBox: "0 0 " + size + " " + size },
      h("circle", { cx: size / 2, cy: size / 2, r: R - 9, fill: "rgba(42,127,140,0.05)" }),
      h("circle", { cx: size / 2, cy: size / 2, r: R, fill: "none", stroke: "rgba(22,41,63,0.09)", strokeWidth: 14 }),
      h("circle", { cx: size / 2, cy: size / 2, r: R, fill: "none", stroke: COLORS.teal, strokeWidth: 14, strokeLinecap: "round", strokeDasharray: C, strokeDashoffset: C * (1 - (target / 100) * e), transform: "rotate(-90 " + (size / 2) + " " + (size / 2) + ")" }),
      h("text", { x: size / 2, y: size / 2 + 6, textAnchor: "middle", fontFamily: FONTS.lat, fontSize: 37, fontWeight: 800, fill: COLORS.cardInk }, pct + "%"),
      h("text", { x: size / 2, y: size / 2 + 32, textAnchor: "middle", fontFamily: FONTS.jp, fontSize: 14, fill: COLORS.textDim }, label)
    );
  }
  function BarChart(p) {
    var heights = p.heights, progress = p.progress, width = p.width == null ? 330 : p.width, height = p.height == null ? 150 : p.height;
    var n = heights.length, bw = 34, gap = (width - n * bw) / (n - 1);
    return h("svg", { width: width, height: height + 18, viewBox: "0 -18 " + width + " " + (height + 18), style: { overflow: "visible" } },
      h("defs", null,
        h("linearGradient", { id: "barGrad", x1: "0", y1: "0", x2: "0", y2: "1" },
          h("stop", { offset: "0", stopColor: "#37929e" }),
          h("stop", { offset: "1", stopColor: "#226b76" }))
      ),
      h("rect", { x: -14, y: -16, width: width + 28, height: height + 24, rx: 10, fill: "#f3f8fa", stroke: "rgba(22,41,63,0.08)", strokeWidth: 1 }),
      [0.25, 0.5, 0.75].map(function (g) { return h("line", { x1: 0, y1: height * g, x2: width, y2: height * g, stroke: "rgba(22,41,63,0.09)", strokeWidth: 1, strokeDasharray: "3 6" }); }),
      h("line", { x1: -6, y1: height - 1, x2: width + 6, y2: height - 1, stroke: "rgba(22,41,63,0.22)", strokeWidth: 1.5 }),
      heights.map(function (hf, i) { return h("line", { x1: i * (bw + gap) + bw / 2, y1: height - 1, x2: i * (bw + gap) + bw / 2, y2: height + 4, stroke: "rgba(22,41,63,0.2)", strokeWidth: 1.2 }); }),
      heights.map(function (hf, i) {
        var k = easeInOutCubic(clamp01((progress - i * 0.06) / 0.7));
        var hgt = hf * (height - 26) * k;
        var last = i === n - 1;
        return h("g", null,
          h("rect", { x: i * (bw + gap), y: height - hgt, width: bw, height: hgt, rx: 4.5, fill: last ? "url(#barGrad)" : "#c3dce1", stroke: last ? "none" : "rgba(22,41,63,0.08)", strokeWidth: 1 }),
          hgt > 10 ? h("rect", { x: i * (bw + gap) + 3, y: height - hgt + 3, width: bw - 6, height: 4, rx: 2, fill: "rgba(255,255,255," + (last ? 0.35 : 0.55) + ")" }) : null,
          h("text", { x: i * (bw + gap) + bw / 2, y: height - hgt - 8, textAnchor: "middle", fontFamily: FONTS.lat, fontSize: 13.5, fontWeight: 700, fill: last ? COLORS.cardInk : COLORS.cardMut, opacity: k }, Math.round(hf * 100 * k))
        );
      })
    );
  }
  function FleetBars(p) {
    var rows = p.rows, progress = p.progress, width = p.width == null ? 520 : p.width;
    var trackW = width - 174;
    return h("div", { style: { display: "flex", flexDirection: "column", gap: 19, width: width } },
      rows.map(function (rw, i) {
        var k = easeInOutCubic(clamp01((progress - i * 0.08) / 0.66));
        return h("div", { style: { display: "flex", alignItems: "center", gap: 18 } },
          h("div", { style: { fontFamily: FONTS.jp, fontSize: 18, color: COLORS.textBody, width: 96 } }, rw.label),
          h("div", { style: { position: "relative", width: trackW, height: 24, borderRadius: 8, background: "rgba(22,41,63,0.07)" } },
            h("div", { style: { position: "absolute", left: 0, top: 0, bottom: 0, width: trackW * rw.fill * k, borderRadius: 8, background: i === rows.length - 1 ? COLORS.teal : "rgba(42,127,140,0.38)", boxShadow: i === rows.length - 1 ? "0 0 " + (14 * k) + "px rgba(42,127,140," + (0.35 * k) + ")" : "none" } })
          ),
          h("div", { style: { fontFamily: FONTS.lat, fontSize: 16, fontWeight: 800, color: i === rows.length - 1 ? COLORS.tealD : COLORS.cardMut, width: 56, textAlign: "right" } }, Math.round(rw.fill * 100 * k) + "%")
        );
      })
    );
  }
  function TrendChart(p) {
    var points = p.points, progress = p.progress, width = p.width == null ? 430 : p.width, height = p.height == null ? 160 : p.height, time = p.time == null ? 0 : p.time;
    var e = easeInOutCubic(clamp01(progress));
    var n = points.length, step = width / (n - 1);
    var coords = points.map(function (v, i) { return { x: i * step, y: height - v * height }; });
    // smooth monotone-ish curve (Catmull-Rom -> cubic bezier)
    var dLine = "M" + coords[0].x.toFixed(1) + "," + coords[0].y.toFixed(1);
    for (var ci = 0; ci < n - 1; ci++) {
      var p0 = coords[Math.max(0, ci - 1)], p1 = coords[ci], p2 = coords[ci + 1], p3 = coords[Math.min(n - 1, ci + 2)];
      dLine += " C" + (p1.x + (p2.x - p0.x) / 6).toFixed(1) + "," + (p1.y + (p2.y - p0.y) / 6).toFixed(1) +
        " " + (p2.x - (p3.x - p1.x) / 6).toFixed(1) + "," + (p2.y - (p3.y - p1.y) / 6).toFixed(1) +
        " " + p2.x.toFixed(1) + "," + p2.y.toFixed(1);
    }
    var dArea = dLine + " L" + width + "," + height + " L0," + height + " Z";
    var tipX = width * e;
    var yAt = function (x) {
      if (x <= 0) return coords[0].y;
      if (x >= width) return coords[n - 1].y;
      var i = Math.min(n - 2, Math.floor(x / step));
      var f = (x - coords[i].x) / step;
      return coords[i].y + (coords[i + 1].y - coords[i].y) * f;
    };
    return h("svg", { width: width, height: height + 10, viewBox: "0 -6 " + width + " " + (height + 12), style: { overflow: "visible" } },
      h("defs", null,
        h("clipPath", { id: "trendClip" }, h("rect", { x: 0, y: -6, width: tipX, height: height + 12 })),
        h("linearGradient", { id: "trendFill", x1: "0", y1: "0", x2: "0", y2: "1" },
          h("stop", { offset: "0", stopColor: "rgba(42,127,140,0.24)" }),
          h("stop", { offset: "1", stopColor: "rgba(42,127,140,0.02)" }))
      ),
      h("rect", { x: -12, y: -10, width: width + 24, height: height + 18, rx: 10, fill: "#f3f8fa", stroke: "rgba(22,41,63,0.08)", strokeWidth: 1 }),
      [0.25, 0.5, 0.75].map(function (g) { return h("line", { x1: 0, y1: height * g, x2: width, y2: height * g, stroke: "rgba(22,41,63,0.09)", strokeWidth: 1, strokeDasharray: "3 6" }); }),
      h("line", { x1: -6, y1: height, x2: width + 6, y2: height, stroke: "rgba(22,41,63,0.22)", strokeWidth: 1.5 }),
      range(7, function (i) { return h("line", { x1: (width / 6) * i, y1: height, x2: (width / 6) * i, y2: height + 4, stroke: "rgba(22,41,63,0.18)", strokeWidth: 1.2 }); }),
      h("g", { clipPath: "url(#trendClip)" },
        h("path", { d: dArea, fill: "url(#trendFill)" }),
        h("path", { d: dLine, fill: "none", stroke: COLORS.teal, strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" }),
        coords.map(function (pt, pi) { return (pi % 2 === 1 && pi < n - 1) ? h("circle", { cx: pt.x, cy: pt.y, r: 3.4, fill: "#fff", stroke: COLORS.teal, strokeWidth: 2 }) : null; })
      ),
      e >= 0.999 ? h("circle", { cx: tipX, cy: yAt(tipX), r: 8 + ((time * 0.8) % 1) * 16, fill: "none", stroke: COLORS.teal, strokeWidth: 2, opacity: (1 - ((time * 0.8) % 1)) * 0.5 }) : null,
      h("circle", { cx: tipX, cy: yAt(tipX), r: 6 + (e >= 0.999 ? Math.sin(time * 3) * 0.8 : 0), fill: "#fff", stroke: COLORS.teal, strokeWidth: 3, opacity: Math.min(1, e / 0.06) })
    );
  }
  function StatusPill(p) {
    var label = p.label, time = p.time;
    var pulse = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(time * 3));
    return h("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "7px 18px", borderRadius: 999, background: "rgba(30,158,102,0.1)", border: "1px solid rgba(30,158,102,0.4)" } },
      h("div", { style: { width: 10, height: 10, borderRadius: 999, background: COLORS.liveGreen, opacity: pulse } }),
      h("span", { style: { fontFamily: FONTS.jp, fontSize: 16, fontWeight: 700, color: COLORS.liveGreenText } }, label)
    );
  }

  /* ---- SceneTitle.tsx ---- */
  function _merge(a, b) { var o = {}; for (var k in a) o[k] = a[k]; for (var k2 in b) o[k2] = b[k2]; return o; }
  function SceneTitle(p) {
    if (typeof window !== "undefined" && window.JX_CLEAN_HERO) return null;
    var no = p.no, heading = p.heading, enter = p.enter;
    var line = function (k, delay) { var pp = clamp01((k - delay) / (1 - delay)); var e = 1 - Math.pow(1 - pp, 3); return { opacity: e, transform: "translateY(" + ((1 - e) * 18) + "px)" }; };
    return h("div", { style: { position: "absolute", left: 110, top: 84 } },
      h("div", { style: _merge({ display: "flex", alignItems: "center", gap: 12 }, line(enter, 0)) },
        h("div", { style: { width: 10, height: 10, borderRadius: 999, background: COLORS.teal } }),
        h("span", { style: { fontFamily: FONTS.lat, fontSize: 15, fontWeight: 700, letterSpacing: 4, color: "#12314e", textShadow: "0 1px 10px rgba(255,255,255,0.55)" } }, "JOURNEY　輸送のながれ")
      ),
      h("div", { style: _merge({ fontFamily: FONTS.lat, fontSize: 17, fontWeight: 700, letterSpacing: 3.5, color: "rgba(16,31,54,0.6)", marginTop: 22 }, line(enter, 0.18)) }, no),
      h("div", { style: _merge({ fontFamily: FONTS.jp, fontSize: 44, fontWeight: 800, letterSpacing: -0.2, color: "#0d2036", marginTop: 10, maxWidth: 900, lineHeight: 1.4, textShadow: "0 1px 14px rgba(255,255,255,0.5)" }, line(enter, 0.32)) }, heading),
      h("div", { style: { width: 64, height: 4, borderRadius: 2, background: COLORS.teal, marginTop: 16, transformOrigin: "0 50%", transform: "scaleX(" + clamp01((enter - 0.55) / 0.45) + ")" } })
    );
  }

  /* ---- SceneCaption: short designed subline that replaces the data cards ---- */
  function SceneCaption(p) {
    if (typeof window !== "undefined" && window.JX_CLEAN_HERO) return null;
    var e = clamp01((p.enter == null ? 1 : p.enter) * 1.4);
    var rise = 1 - Math.pow(1 - e, 3);
    var bob = p.bob || 0;
    return h("div", { style: { position: "absolute", left: p.x, top: p.y, width: p.width || 660,
        display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right",
        opacity: rise, transform: "translateY(" + ((1 - rise) * 30 + bob) + "px)" } },
      h("div", { style: { display: "flex", alignItems: "center", gap: 12 } },
        h("span", { style: { fontFamily: FONTS.lat, fontSize: 15, fontWeight: 800, letterSpacing: 5, color: COLORS.tealD, textShadow: "0 1px 12px rgba(255,255,255,0.65)" } }, p.eyebrow),
        h("div", { style: { width: 30, height: 3, borderRadius: 2, background: COLORS.teal, opacity: 0.75 } })
      ),
      h("div", { style: { fontFamily: FONTS.jp, fontSize: 39, fontWeight: 800, color: "#0d2036", marginTop: 15, lineHeight: 1.5, letterSpacing: 0.5, textShadow: "0 2px 18px rgba(255,255,255,0.7), 0 0 48px rgba(255,255,255,0.45)" } }, p.text),
      h("div", { style: { width: 60, height: 4, borderRadius: 2, background: COLORS.teal, marginTop: 16, transformOrigin: "100% 50%", transform: "scaleX(" + clamp01((e - 0.35) / 0.5) + ")" } })
    );
  }

  /* ---- LogoReveal.tsx ---- */
  function LogoReveal(p) {
    var enter = p.enter, flash = p.flash;
    var e = clamp01(enter); var N = 14;
    return h("div", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "center", gap: 26 } },
      h("svg", { width: 560, height: 300, viewBox: "-280 -150 560 300", style: { position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", overflow: "visible", pointerEvents: "none" } },
        (flash > 0 && flash < 1) ? range(N, function (i) {
          var a = (i / N) * Math.PI * 2 + random("flash-a" + i) * 0.5;
          var dist = (60 + random("flash-d" + i) * 150) * (1 - Math.pow(1 - flash, 3));
          var rr = (1.6 + random("flash-r" + i) * 2.6) * (1 - flash * 0.6);
          return h("circle", { cx: Math.cos(a) * dist, cy: Math.sin(a) * dist * 0.6, r: rr, fill: i % 3 === 0 ? COLORS.vermSoft : "rgba(245, 236, 234,0.8)", opacity: (1 - flash) * 0.9 });
        }) : null,
        (flash > 0 && flash < 1) ? h("circle", { r: 40 + flash * 190, fill: "none", stroke: "rgba(178, 104, 88,0.5)", strokeWidth: 2, opacity: (1 - flash) * 0.7 }) : null
      ),
      h("div", { style: { display: "flex", alignItems: "center", gap: 24, transform: "scale(" + (0.7 + 0.3 * e) + ")", opacity: e } },
        h("img", { src: "assets/logo.png", alt: "", style: { width: 110, height: 110, objectFit: "contain", filter: "drop-shadow(0 10px 26px rgba(16,31,54,0.28))" } }),
        h("div", null,
          h("div", { style: { fontFamily: FONTS.jp, fontSize: 54, fontWeight: 800, color: "#0d2036", textShadow: "0 2px 16px rgba(255,255,255,0.5)", letterSpacing: 2 } }, CONTENT.brand.nameJp),
          h("div", { style: { fontFamily: FONTS.lat, fontSize: 14, fontWeight: 700, color: "rgba(16,31,54,0.55)", letterSpacing: 5, marginTop: 4 } }, "SANPOU UNYU　SINCE 1975")
        )
      )
    );
  }

  /* ---- scene 04: the 配送ネットワーク map, "open water" ------------------------------------------
     What it is
       the panel   the sea, flat, in the film's own sky blue. It covers the sky, the sun, the shafts and
                   the clouds while the map is up (scene 04 is a panel, not a view) and fades on the curve
                   the map leaves on, so the sky and the finale's world arrive together.
       the land    Japan as it really lies: every prefecture inside the frame is drawn (the map data always
                   held them; round 2 drew four and let the rest go). Every edge of the land is therefore
                   real coast, and the left of the frame, where the site's copy sits, is quiet land. Flat:
                   no edge copy under the silhouette, no shadow, no mask.
       the area    Sanpou white, the brightest thing on the panel: pure white where we deliver most, a
                   pale cool tint where we deliver least, crisp blue seams, names in a mid navy. The
                   depots' name cards are small navy signs with white lettering, like the warehouse's sign.
       the water   what moves round the land. An apron of shallow water stands off both coasts of the
                   service area: the Pacific coast (Ibaraki round to Kanagawa) and the Sea of Japan coast
                   (Niigata), and narrows away along the neighbours' coast. Broad flat bands of the same
                   water leave it, travel outward and dissolve into the sea: the shape of our coast,
                   carried out. It runs on the ambient clock, so it never stops while the scene holds.
                   The Pacific water is the bold one; the water off Niigata is slower and travels a
                   third as far, because the site's copy and its pale wash lie over that side.
       the answer  what tells you a truck has arrived. It is on the destination, not on the land: when a
                   corridor's truck stops at its place, the place dot opens into a target (the dot grows
                   and a vermilion ring stands round it), holds while the truck stands there, and closes
                   as the truck goes (MAP_ARRIVE). A prefecture never changes colour: it keeps its own
                   tint from the moment it is wiped in. (Until 2026-11-15 the whole prefecture stepped to
                   white instead. Most of the area is nearly white already, so that step was not read as
                   an arrival: the service area only looked patchy, differently at different moments.)
     Vermilion is the routes' alone: the dashes, the place dots, the stripe on the trucks that run them
     (and the depots' fascia line).
     Sequence (all inside the timings the player already drives):
       land    mapIn 0-26  the sea is there from the first frame; the land, the water and the map arrive
                           on it as one object (fading in, settling to full size)
       prefs   4-56        each prefecture is wiped in, white, by a band growing outward from the hub, in
                           rank order of distance from Itabashi, so the white spreads from Tokyo
       routes  34-78       seven curved corridors draw from the hub with a long soft landing, as dashed
                           lines whose dashes already travel outward; a place dot comes up at the end
                           of each
       trucks  51 on       a small truck comes out from behind the head office on each corridor, one
                           after another, runs to the place dot, stands there a moment and goes
                           (see MAP_RUN)
       depots  24-80       three miniature Sanpou depots arrive one at a time, head office first. Each
                           pops in larger than it rests (a quick rise, one overshoot under 4 %, a clean
                           settle), is set down onto its own place as it eases to its resting size, and
                           then its name card comes out of it. All three are down and named by frame 80:
                           the frame the player holds, and the frame scene 05 starts from.
     Never frozen while it holds: the water travels off both coasts, the dashes of all seven corridors
     travel outward, two to five trucks are on the road, and a place dot answers each truck that arrives.
     The depots stand still once they are down, as buildings do.
     Engine: the node list is the same shape on every frame; every id is prefixed nm4; the only clips are
     clipPaths with one rect child; no masks, filters, blur or gradients. Each water is ONE path (its fan,
     its reach and its tails together), drawn once in the land layer as the apron and once in each of its
     band layers; a band layer is only ever scaled and faded, and the land is a layer of its own, so
     nothing behind the map is drawn again while the water moves. A place's answer is a change of the two
     circles of its dot, in the map layer that is drawn again every frame anyway for the dashes and the
     trucks: no node is added for it. */
  DAY.map = {
    sea: "#5fabe4",           // the panel: the sea, in the sky's own blue
    shelf: "#b7d9f3",         // shallow water: the apron off our coast, and the bands that leave it
    land: "#a9bbdb",          // the rest of Japan: the blue-grey of the film's city
    landSeam: "#98acd1",      // prefecture lines and the coast line on that land
    heatLo: [214, 229, 247],  // covered, least delivered: a pale cool tint
    heatHi: [255, 255, 255],  // covered, most delivered: Sanpou white
    seam: "#6f97cc",          // the crisp seam round every covered prefecture
    label: "#2f4d78",         // the prefecture names: a mid navy
    route: "#e16347",         // the route line keeps the brand vermilion
    routeCase: "#ffffff",
    flow: "#ffffff",
    // the mini depots, flat: one white front, navy roof slab / base course / outline, the vermilion fascia line
    depotLit: "#fbfdff",
    depotBay: "#2c4469", depotShutter: "#b3c2dc", depotGlass: "#8ebfe8", depotGlassLit: "#d2e7f8",
    ink: "#13263f",
    dot: "#ffffff",           // the ring round a place dot
    card: "#1f3b66",          // the name cards: navy signs
    cardText: "#ffffff",
    cardRim: "#13263f",       // the sign's lower edge
  };
  // the four neighbours that touch our area and still fit inside the map box, so the plate's outline is
  // all real coast and real prefecture border — the other 20 grey shapes are dropped with their 33k of
  // path data (the original faded them out with a mask, which this build is not allowed to use)
  var MAP_NEIGHBOURS = [5, 9, 10, 12];
  var MAP_PAD = 38;
  function mapHeat(ht) {
    var lo = DAY.map.heatLo, hi = DAY.map.heatHi, t = Math.pow(ht, 0.75);
    var L = function (i) { return Math.round(lo[i] + (hi[i] - lo[i]) * t); };
    return "rgb(" + L(0) + "," + L(1) + "," + L(2) + ")";
  }
  var mr1 = function (v) { return Math.round(v * 10) / 10; };
  var easeOutQuart = function (t) { return 1 - Math.pow(1 - t, 4); };
  var easeOutQuint = function (t) { return 1 - Math.pow(1 - t, 5); };
  var bellEase = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2; };

  /* Every name sits inside its own shape, clear of the routes, the depots and the other names; the spots
     were found by searching each polygon for the point furthest from its border that also clears
     everything else (tools/… scratch search, 2026-11-14).
     One size for the two-character names: 15. 東京 and 埼玉, the two prefectures that hold the head office
     and both branch offices, were 11.5 (the smallest type on the map, about 12 px on a phone); they are 15
     like the rest now, each still inside its own shape (searched again, 2026-11-15: at 15 a name box stands
     3.2 units or more from its own border and from everything else; at 16 it does not fit).
       東京  in the wide part of west Tokyo, 3.2 u inside the border above and below; the Kanagawa truck
             passes its lower right corner without touching it
       埼玉  in the open west of Saitama, 6 u above the 入間 name card and left of where the Saitama truck
             stands (1.5 u lower than before the hub was opened up: the card under it stands lower now)
     at = the point a prefecture's wipe is aimed from the head office. It is where the name stood when the
     wipe was set, and it stays there when a name moves, so the wipe is exactly what it was. */
  var MAP_LABEL = {
    TOKYO: { x: 463.8, y: 792.8, f: 15, at: [456.4, 791.3] }, SAITAMA: { x: 418.7, y: 745.2, f: 15, at: [425.0, 733.8] },
    KANAGAWA: { x: 451.5, y: 830.6, f: 14 }, CHIBA: { x: 565.7, y: 851.7, f: 15 },
    IBARAKI: { x: 581.4, y: 715.6, f: 15 }, TOCHIGI: { x: 523.7, y: 628.1, f: 15 },
    // 新潟 stands in the open land south west of its place, clear of the phone's buttons now that the map is
    // higher; `at` keeps its wipe aimed from where the name used to stand
    GUNMA: { x: 411.4, y: 665.9, f: 15 }, NIIGATA: { x: 376.0, y: 592.0, f: 15, at: [397.0, 552.7] },
  };
  var ROUTE_ORDER = ["CHIBA", "IBARAKI", "TOCHIGI", "GUNMA", "NIIGATA", "KANAGAWA", "SAITAMA"];
  var ROUTE_END = {
    CHIBA: [551, 833], IBARAKI: [612, 672], TOCHIGI: [523, 657], GUNMA: [432, 684],
    NIIGATA: [403, 577], KANAGAWA: [470, 826], SAITAMA: [430, 718],
  };
  /* The corridors and the three name cards (2026-11-15). No corridor passes under a name card any more.
     The 志木営業所 card stands 33 to 48 u above the hub and is 53 u wide, so it lies across every bearing
     from -77 to -144 degrees: the two corridors that used to leave inside that arc, Niigata's and Gunma's,
     ran under it. A corridor can get past the card on two sides only:
       to the east   between the card's right edge and the Ibaraki corridor. Niigata's corridor goes there:
                     it leaves the hub on the bearing Tochigi's used to have, rounds the card's upper right
                     corner 4.4 u clear of it and sweeps on to the north west in one curve (no radius under
                     90 u). Tochigi's corridor moves over to make room: it leaves 16 degrees further east
                     and comes back to its place in one curve (no radius under 67 u).
       to the west   through the one gap between the 志木 card and the 入間 card, 11.4 u wide: room for one
                     corridor, and Saitama's is in it. So Gunma's corridor IS Saitama's as far as that gap
                     (the same curve exactly, so the two rows of dashes lie on each other: their patterns
                     are 0.3 u apart) and leaves it there as a road leaves a road, turning north along the
                     card's left edge and then on to its own place (no radius under 23 u).
     Chiba's, Ibaraki's, Kanagawa's and Saitama's corridors are what they were.
     ROUTE_DEP: the bearing an unchanged corridor leaves the hub on.
     ROUTE_BEND: dep / arr = the bearings a bent corridor leaves the hub and arrives at its place on,
     out / into = how far its two handles reach (map units); along / upto = the corridor it shares and how
     far along that corridor's own curve (0-1) it stays on it, after which out / arr / into shape its own
     branch. Measured on the drawn paths every 0.25 u: every corridor's centre line stays 3.4 u or more
     from every name card (its casing is 2.45 u to a side). */
  var ROUTE_DEP = { CHIBA: 48, IBARAKI: -36, SAITAMA: -170, KANAGAWA: 122 };
  var ROUTE_BEND = {
    NIIGATA: { dep: -62, out: 96, arr: -142, into: 94 },
    TOCHIGI: { dep: -50, out: 74, arr: -119, into: 39 },
    GUNMA: { along: "SAITAMA", upto: 0.62, out: 18, arr: -128, into: 40 },
  };
  /* The three bases, each standing ON its real place (map units; 1 u = 1.63 stage px). No base has a place
     dot or a stub any more: the building is the mark.
       本社（板橋）   stands on its own point in the north of Tokyo: the point is under its roof, so the
                     seven routes come out from behind the head office (unchanged)
       志木営業所    stands on its point in Saitama: the point is at its door, 3 u under its base line
                     (unchanged; only its dot is gone)
       入間営業所    stands on its point in Saitama, the point 1 u right of its middle. It used to stand
                     18 u west of the point, joined to it by a stub, because the Saitama corridor runs over
                     the point; now the corridor simply passes behind the building, in at its lower right
                     corner and out through its roof, as a road passes behind a depot. Its base line is
                     4 u lower than 志木's: just low enough to hide the corridor where it goes in.
     So the two branch depots stand side by side, 5 u apart, with the head office in front of them to the
     right: one group of three buildings instead of three marks, two dots, a stub and a corridor threaded
     between them, and the west of Saitama is left open for its name and for the corridor's last stretch.
     Every corner of both branch depots is inside Saitama, the head office's base is inside Tokyo.
     The bases are only 16 u and 25 u apart, so a depot can be no wider than 18 u at rest. Each one
     therefore arrives ENLARGED (big) about its own place (px = the pivot on its base line; for 入間 its
     right wall, so that it grows away from 志木), lifted a little (lift) so it clears what is already
     down, and is set down as it eases to resting size; only one is ever enlarged at a time. 入間 arrives
     1.8 times its size, not 1.9: at 1.9, where it stands now, its roof would reach the 志木 name card.
     Measured every 10 ms of the arrival: no depot, card or name ever overlaps another. t0 = the frame its
     arrival starts.
     Cards: 本社 to the east (the open wedge between the Ibaraki and Chiba corridors), 入間 to the west,
     志木 on a short post above its roof. No corridor passes behind a card: the corridors go round the 志木
     card on both sides (see ROUTE_BEND). card = [x, y, width], side = the edge it grows from: r = from
     its left edge rightwards, l = from its right edge leftwards, u = from the post outwards. */
  var MAP_BASES = [
    { id: "itabashi", nm: "本社（板橋）", hq: true, w: 23, cx: 508.5, by: 791.5, px: 505.4, big: 2.2, lift: [0, -2], t0: 24,
      card: [522.8, 778.6, 62], side: "r" },
    { id: "shiki", nm: "志木営業所", hq: false, w: 17.6, cx: 489.2, by: 766.5, px: 491.9, big: 2.0, lift: [0, -4], t0: 40,
      card: [460, 731.5, 53], side: "u", post: 489.2 },
    { id: "iruma", nm: "入間営業所", hq: false, w: 17.6, cx: 466.4, by: 770.6, px: 475.2, big: 1.8, lift: [-3.5, 0], t0: 56,
      card: [404.6, 757.1, 53], side: "l" },
  ];
  var CARD_F = 9, CARD_H = 12.5;
  // one depot's arrival, in frames from its t0: pop 0-9, set down 9-19, card 17-24. The next one starts
  // at 16, and passes its own resting size at 18, when this one is within 1 % of rest.
  var DEPOT_SETTLE = 9, DEPOT_DOWN = 19, DEPOT_CARD = [17, 24];
  /* 0 -> 1 as a well damped spring (damping ratio 0.72): 95 % at 4 frames, ONE overshoot of 3.8 % at 6,
     back within 0.2 % by 10 and exactly 1 from 14. Not a bounce: the second swing is under 0.2 %. */
  function depotPop(a) {
    if (a <= 0) return 0;
    var g = 1 - Math.exp(-0.5432 * a) * (Math.cos(0.5236 * a) + 1.0375 * Math.sin(0.5236 * a));
    return g + (1 - g) * clamp01((a - 10) / 4);
  }
  var mr2 = function (v) { return Math.round(v * 100) / 100; };
  var _mapInit = null;
  function mapInit() {
    if (_mapInit) return _mapInit;
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, info = {};
    JRMAP.covered.forEach(function (c) {
      var nums = c.d.match(/-?\d+(\.\d+)?/g) || [], bb = [Infinity, Infinity, -Infinity, -Infinity];
      for (var i = 0; i + 1 < nums.length; i += 2) {
        var x = Number(nums[i]), y = Number(nums[i + 1]);
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        if (x < bb[0]) bb[0] = x; if (x > bb[2]) bb[2] = x; if (y < bb[1]) bb[1] = y; if (y > bb[3]) bb[3] = y;
      }
      info[c.en] = { bb: bb };
    });
    var bounds = [x0 - MAP_PAD, y0 - MAP_PAD, x1 - x0 + MAP_PAD * 2, y1 - y0 + MAP_PAD * 2];
    var HUB = JRMAP.bases.itabashi;
    var order = JRMAP.covered.slice().sort(function (a, b) { return Math.hypot(a.cx - HUB.x, a.cy - HUB.y) - Math.hypot(b.cx - HUB.x, b.cy - HUB.y); });
    order.forEach(function (c, i) { info[c.en].rank = i; });
    JRMAP.covered.forEach(function (c) {
      var b = info[c.en].bb, span = 0, L = MAP_LABEL[c.en];
      [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]].forEach(function (q) { span = Math.max(span, Math.hypot(q[0] - HUB.x, q[1] - HUB.y)); });
      info[c.en].span = span + 28;
      info[c.en].deg = Math.atan2((L.at ? L.at[1] : L.y) - HUB.y, (L.at ? L.at[0] : L.x) - HUB.x) * 180 / Math.PI;
    });
    var land = JRMAP.covered.map(function (c) { return c.d; })
      .concat(MAP_NEIGHBOURS.map(function (i) { return JRMAP.greys[i]; }));
    _mapInit = { bounds: bounds, HUB: HUB, info: info, land: land };
    return _mapInit;
  }

  /* the seven corridors: one cubic each that leaves the hub on its own bearing and arrives at its place
     (aimed at it, or on the bearing ROUTE_BEND gives), except Gunma's, which is two cubics: Saitama's own
     curve as far as the gap between the two name cards, then its own branch, leaving on that curve's
     tangent. `d` is the path, `len` its length. */
  var _mapRoutes = null;
  function mapRoutes() {
    if (_mapRoutes) return _mapRoutes;
    var H = JRMAP.bases.itabashi, rad = Math.PI / 180;
    // the eight numbers of one cubic from the hub: as it always was, or bent
    var cubic = function (en) {
      var E = ROUTE_END[en], d = Math.hypot(E[0] - H.x, E[1] - H.y), b = ROUTE_BEND[en];
      if (b) return [H.x, H.y, mr1(H.x + Math.cos(b.dep * rad) * b.out), mr1(H.y + Math.sin(b.dep * rad) * b.out),
        mr1(E[0] - Math.cos(b.arr * rad) * b.into), mr1(E[1] - Math.sin(b.arr * rad) * b.into), E[0], E[1]];
      var a = ROUTE_DEP[en] * rad, ux = (E[0] - H.x) / d, uy = (E[1] - H.y) / d;
      return [H.x, H.y, mr1(H.x + Math.cos(a) * d * 0.45), mr1(H.y + Math.sin(a) * d * 0.45), mr1(E[0] - ux * d * 0.4), mr1(E[1] - uy * d * 0.4), E[0], E[1]];
    };
    var mr3 = function (v) { return Math.round(v * 1000) / 1000; };
    var measure = function (q) {
      var len = 0, px = q[0], py = q[1];
      for (var i = 1; i <= 48; i++) {
        var t = i / 48, m = 1 - t;
        var x = m * m * m * q[0] + 3 * m * m * t * q[2] + 3 * m * t * t * q[4] + t * t * t * q[6];
        var y = m * m * m * q[1] + 3 * m * m * t * q[3] + 3 * m * t * t * q[5] + t * t * t * q[7];
        len += Math.hypot(x - px, y - py); px = x; py = y;
      }
      return len;
    };
    var C = function (q) { return " C" + q[2] + "," + q[3] + " " + q[4] + "," + q[5] + " " + q[6] + "," + q[7]; };
    _mapRoutes = ROUTE_ORDER.map(function (en) {
      var E = ROUTE_END[en], b = ROUTE_BEND[en], segs;
      if (b && b.along) {
        // the shared corridor's curve cut at `upto` (de Casteljau: the same curve, not a copy of it)
        var q = cubic(b.along), t = b.upto, mix = function (u, v) { return u + (v - u) * t; };
        var ax = mix(q[0], q[2]), ay = mix(q[1], q[3]), bx = mix(q[2], q[4]), by = mix(q[3], q[5]), cx = mix(q[4], q[6]), cy = mix(q[5], q[7]);
        var dx = mix(ax, bx), dy = mix(ay, by), ex = mix(bx, cx), ey = mix(by, cy), fx = mr3(mix(dx, ex)), fy = mr3(mix(dy, ey));
        var tn = Math.hypot(ex - dx, ey - dy) || 1, tx = (ex - dx) / tn, ty = (ey - dy) / tn;
        segs = [[q[0], q[1], mr3(ax), mr3(ay), mr3(dx), mr3(dy), fx, fy],
          [fx, fy, mr2(fx + tx * b.out), mr2(fy + ty * b.out), mr2(E[0] - Math.cos(b.arr * rad) * b.into), mr2(E[1] - Math.sin(b.arr * rad) * b.into), E[0], E[1]]];
      } else segs = [cubic(en)];
      return { en: en, end: E, len: segs.reduce(function (s, q) { return s + measure(q); }, 0),
        d: "M" + H.x + "," + H.y + segs.map(C).join("") };
    });
    return _mapRoutes;
  }
  /* ---- the land of Japan round the service area, and the water that moves ----
     MAP_BOX is the map's own box on the stage. The land and the water are drawn in boxes laid out from that
     box at the map's own scale, so they are in register with the prefectures by construction.
     SWELL: reach = how far the apron of shallow water stands off our coast (map units; 1 u = 1.63 px),
     far = how many times its own size a band has grown, about the head office, when it has dissolved,
     period = seconds between two bands (the length of the scene's hold: the ambient clock steps back by
     exactly that when scene 05 begins, so the water does not jump there), rise = the part of its life in
     which a band comes up from nothing, fade = how its opacity falls as it travels, tol = how closely the water follows the coast, taperN / taperS = how far along the
     neighbours' coast, north and south, the apron narrows to nothing. */
  // The box's top is -77 (it was 12 until round 7, then -24): the map stands 89 px higher than it first did,
  // at full size. On the desktop framing the site lays a dark band over the foot of the hero, from stage y 713
  // down, and the hub, the three name cards and 東京 stood in it; 89 px clears the hub and all three cards
  // (東京 keeps 4 %). A phone has only 46 px above the name 新潟 before it meets the two buttons, so that name
  // moved down into the open part of Niigata's own land (MAP_LABEL.NIIGATA) and clears them by 17 px.
  // The reviewer's answer of 2026-11-16, measured by node tools/map-band.mjs <side>. Not the 13 % smaller map:
  // that would take the map truck's gap, tyres and windscreen back under the 3 stage px floor.
  var MAP_BOX = [535, -77, 850, 1056];
  var SWELL = { n: 3, reach: 24, far: 1.95, period: 34 / 9, rise: 0.04, fade: 1.25, tol: 2.4, taperN: 285, taperS: 100 };
  /* The same water off our other coast, Niigata's, on the Sea of Japan. It cannot grow about the head
     office: seen from there the sea lies beyond every line through that coast, so the straight side of
     the shape would show on open water. It grows about `piv`, a point far inland to the east (map units),
     found by search: seen from there every part of the coast moves out to sea (28 to 45 units at `far`,
     about a third of what the Pacific water travels), the straight west side of the shape lies over
     Toyama's land at every size (land to 1.20 times; `far` is 1.18) and the north side leaves the frame
     at the top. taperW / taperN = how far along Toyama's and Yamagata's coast the apron narrows to nothing
     (the first ends on a point of the coast in Toyama Bay, the second above the frame), lead = where in
     its turn the first band is when the scene starts, in turns, so that these bands never leave together
     with the Pacific ones. Two bands, not three: three would lie 10 units apart and read as stripes.
     The period is SWELL.period. */
  var SWELL_J = { n: 2, reach: 24, far: 1.18, piv: [630, 570], rise: 0.04, fade: 1.25, tol: 2.4, taperW: 58, taperN: 103, lead: 0.25 };
  var _mapGeo = null;
  function mapGeo() {
    if (_mapGeo) return _mapGeo;
    var M = mapInit(), B = M.bounds, k = Math.min(MAP_BOX[2] / B[2], MAP_BOX[3] / B[3]);
    var ox = (MAP_BOX[2] - B[2] * k) / 2, oy = (MAP_BOX[3] - B[3] * k) / 2;      // where the map's viewBox starts inside its box
    // the stage's edges in map units, with room for the map being a little smaller while it arrives and leaves
    var win = [B[0] - (MAP_BOX[0] + ox) / k - 80, B[1] - (MAP_BOX[1] + oy) / k - 80, B[0] + (1920 - MAP_BOX[0] - ox) / k + 80, B[1] + (1080 - MAP_BOX[1] - oy) / k + 80];
    var rings = JRMAP.covered.map(function (c) { return c.d; }).concat(JRMAP.greys).map(function (d) {
      var n = d.match(/-?\d+(\.\d+)?/g) || [], r = [];
      for (var i = 0; i + 1 < n.length; i += 2) {
        var x = Number(n[i]), y = Number(n[i + 1]);
        if (!r.length || r[r.length - 1][0] !== x || r[r.length - 1][1] !== y) r.push([x, y]);
      }
      if (r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]) r.pop();
      return r;
    });
    // a border between two prefectures is the same edge in both rings; an edge found only once is coast
    var ek = function (a, b) { var ka = a[0] + "," + a[1], kb = b[0] + "," + b[1]; return ka < kb ? ka + "|" + kb : kb + "|" + ka; };
    var used = {};
    rings.forEach(function (r) { for (var i = 0; i < r.length; i++) { var q = ek(r[i], r[(i + 1) % r.length]); used[q] = (used[q] || 0) + 1; } });
    var coast = [];
    rings.forEach(function (r, ri) {
      var n = r.length, isC = function (i) { return used[ek(r[i % n], r[(i + 1) % n])] === 1; }, start = -1, run = null;
      for (var i = 0; i < n; i++) if (!isC(i)) { start = i; break; }
      if (start < 0) { coast.push({ src: ri, pts: r.concat([r[0]]) }); return; }       // an island
      for (var j = 1; j <= n; j++) {
        var at = (start + j) % n;
        if (isC(at)) { if (!run) run = [r[at]]; run.push(r[(at + 1) % n]); }
        else if (run) { coast.push({ src: ri, pts: run }); run = null; }
      }
      if (run) coast.push({ src: ri, pts: run });
    });
    /* a box holding the part rc = [x0, y0, x1, y1] of the map at the map's own scale, as a child of the map's
       box: its place and size in pixels, and the svg that fills it. Nothing is drawn outside its own box. */
    var place = function (rc, kids) {
      return { left: mr2((rc[0] - B[0]) * k + ox), top: mr2((rc[1] - B[1]) * k + oy), width: mr2((rc[2] - rc[0]) * k), height: mr2((rc[3] - rc[1]) * k), k: k, rc: rc,
        svg: h("svg", { viewBox: [rc[0], rc[1], rc[2] - rc[0], rc[3] - rc[1]].join(" "), width: "100%", height: "100%", preserveAspectRatio: "none", style: { display: "block" } }, kids) };
    };
    return _mapGeo = { rings: rings, coast: coast, win: win, place: place };
  }
  // Douglas-Peucker on an open line: both ends stay
  function mapSimplify(pts, tol) {
    var keep = [], stack = [[0, pts.length - 1]];
    keep[0] = keep[pts.length - 1] = 1;
    while (stack.length) {
      var s = stack.pop(), a = pts[s[0]], b = pts[s[1]], worst = 0, at = -1;
      var dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy;
      for (var i = s[0] + 1; i < s[1]; i++) {
        var t = L2 ? Math.max(0, Math.min(1, ((pts[i][0] - a[0]) * dx + (pts[i][1] - a[1]) * dy) / L2)) : 0;
        var d = Math.hypot(pts[i][0] - a[0] - t * dx, pts[i][1] - a[1] - t * dy);
        if (d > worst) { worst = d; at = i; }
      }
      if (worst > tol) { keep[at] = 1; stack.push([s[0], at], [at, s[1]]); }
    }
    return pts.filter(function (_, i) { return keep[i]; });
  }
  var mapLine = function (pts) { return "M" + pts.map(function (p) { return p[0] + "," + p[1]; }).join("L"); };
  /* Everything still, built once.
       a water  one coast of ours and the one shape that travels from it, at its own size: that coast with
                `reach` of water all along it; from each end of it the same reach carried on along the
                neighbours' coast as discs that shrink to nothing, so the water narrows away instead of
                stopping in a round end; and a fan of triangles from the point the water grows about to
                every point of that coast. The fan makes the shape solid as seen from that point, so a
                copy of it grown about the point always covers the smaller copies whole (no inner edges);
                on the Pacific it also lays Tokyo Bay under shallow water.
                All of it is ONE path: every triangle, every disc and every piece of the reach (a
                rectangle along each stretch of coast and a disc at each corner, which together are the
                coast stroked 2 x reach wide with round joins) is drawn the same way round, so where two
                overlap they add and never cancel.
       band     that shape drawn at its largest (far times, about its point) in a box that holds all of
                it: a layer of it is only ever scaled down
       land     both aprons as one path (each water at its own size: a band starts exactly under it, so
                it never appears at an edge) and, on it, every prefecture that reaches into the frame */
  var _mapShore = null;
  function mapShore() {
    if (_mapShore) return _mapShore;
    var M = mapInit(), G = mapGeo(), C = DAY.map, HUB = M.HUB, nCov = JRMAP.covered.length;
    var pk = function (p) { return p[0] + "," + p[1]; };
    var disc = function (x, y, r) { return "M" + mr2(x - r) + "," + y + "a" + r + "," + r + " 0 1 1 " + mr2(r * 2) + ",0a" + r + "," + r + " 0 1 1 " + mr2(-r * 2) + ",0Z"; };
    // OWN = the prefectures whose coast it is, S = its numbers, piv = the point it grows about,
    // taper(p) = how far along the neighbours' coast the reach is carried on from the loose end p
    var water = function (OWN, S, piv, taper) {
      var R = S.reach, isOwn = function (c) { return c.src < nCov && OWN[JRMAP.covered[c.src].en]; };
      var own = G.coast.filter(isOwn).map(function (c) { return mapSimplify(c.pts, S.tol); });
      // the two loose ends of our coast: the end points that only one of our runs has
      var seen = {}, ends = [];
      own.forEach(function (r) { [r[0], r[r.length - 1]].forEach(function (p) { seen[pk(p)] = (seen[pk(p)] || 0) + 1; ends.push(p); }); });
      // from each, the neighbours' coast, run after run: a point every 3 units with the reach it carries
      var taken = {};
      var follow = function (from, len) {
        var out = [], d = 0, at = pk(from);
        for (;;) {
          var pts = null;
          for (var i = 0; i < G.coast.length && !pts; i++) {
            var c = G.coast[i], n = c.pts.length;
            if (isOwn(c) || taken[i]) continue;
            if (pk(c.pts[0]) === at) pts = c.pts; else if (pk(c.pts[n - 1]) === at) pts = c.pts.slice().reverse();
            if (pts) taken[i] = 1;
          }
          if (!pts) return out;
          for (var j = 0; j + 1 < pts.length; j++) {
            var a = pts[j], b = pts[j + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.ceil(L / 3));
            for (var q = 0; q < m; q++) {
              var t = q / m, dd = d + L * t;
              if (dd >= len) return out;
              out.push([mr2(a[0] + (b[0] - a[0]) * t), mr2(a[1] + (b[1] - a[1]) * t), mr2(R * (1 - dd / len))]);
            }
            d += L;
          }
          at = pk(pts[pts.length - 1]);
        }
      };
      var tails = ends.filter(function (p) { return seen[pk(p)] === 1; }).map(function (p) { return follow(p, taper(p)); });
      var d = "", bb = [piv[0], piv[1], piv[0], piv[1]];
      own.concat(tails).forEach(function (r) {
        for (var i = 0; i < r.length; i++) {
          var a = r[i], b = r[i + 1], rr = a.length > 2 ? a[2] : R;
          bb = [Math.min(bb[0], a[0] - rr), Math.min(bb[1], a[1] - rr), Math.max(bb[2], a[0] + rr), Math.max(bb[3], a[1] + rr)];
          if (!b) continue;
          // every triangle the same way round (clockwise on the screen), so two that overlap never cancel
          var cw = (a[0] - piv[0]) * (b[1] - piv[1]) - (a[1] - piv[1]) * (b[0] - piv[0]) > 0;
          d += "M" + piv[0] + "," + piv[1] + "L" + (cw ? a : b).slice(0, 2).join(",") + "L" + (cw ? b : a).slice(0, 2).join(",") + "Z";
        }
      });
      tails.forEach(function (r) { r.forEach(function (p) { if (p[2] > 0.3) d += disc(p[0], p[1], p[2]); }); });
      // the reach along our own coast: a disc at every point of it and a rectangle along every stretch,
      // each clockwise like the triangles and the discs
      own.forEach(function (r) {
        for (var i = 0; i < r.length; i++) {
          var a = r[i], b = r[i + 1];
          d += disc(a[0], a[1], R);
          if (!b) continue;
          var L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (a[1] - b[1]) / L * R, ny = (b[0] - a[0]) / L * R;
          d += "M" + mr2(a[0] - nx) + "," + mr2(a[1] - ny) + "L" + mr2(b[0] - nx) + "," + mr2(b[1] - ny) + "L" + mr2(b[0] + nx) + "," + mr2(b[1] + ny) + "L" + mr2(a[0] + nx) + "," + mr2(a[1] + ny) + "Z";
        }
      });
      // the box of the shape at its largest: its own box grown about its point, and 2 units to spare
      var far = bb.map(function (v, i) { return mr1(piv[i % 2] + (v - piv[i % 2]) * S.far + (i < 2 ? -2 : 2)); });
      var band = G.place(far, h("path", { d: d, fill: C.shelf, transform: "translate(" + piv[0] + "," + piv[1] + ") scale(" + S.far + ") translate(" + (-piv[0]) + "," + (-piv[1]) + ")" }));
      // its point inside that box, in pixels: the point the water grows about
      band.pivot = mr2((piv[0] - far[0]) * band.k) + "px " + mr2((piv[1] - far[1]) * band.k) + "px";
      return { d: d, band: band };
    };
    // the Pacific: north the water narrows away up the coast to the top of the frame; south it ends at the
    // tip of Izu, at the foot of the frame: so the last line of the fan, which is straight, is never over
    // open water
    var pacific = water({ TOKYO: 1, KANAGAWA: 1, CHIBA: 1, IBARAKI: 1 }, SWELL, [HUB.x, HUB.y], function (p) { return p[1] < HUB.y ? SWELL.taperN : SWELL.taperS; });
    // the Sea of Japan: west it narrows away into Toyama Bay, north up Yamagata's coast past the top
    var japan = water({ NIIGATA: 1 }, SWELL_J, SWELL_J.piv, function (p) { return p[0] < SWELL_J.piv[0] - 200 ? SWELL_J.taperW : SWELL_J.taperN; });
    var land = [];
    G.rings.forEach(function (r) {
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      r.forEach(function (p) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; });
      if (x1 > G.win[0] && x0 < G.win[2] && y1 > G.win[1] && y0 < G.win[3]) land.push(h("path", { d: mapLine(r) + "Z", fill: C.land, stroke: C.landSeam, strokeWidth: 1.1, strokeLinejoin: "round" }));
    });
    return _mapShore = { pacific: pacific.band, japan: japan.band, land: G.place(G.win, [h("path", { d: pacific.d + japan.d, fill: C.shelf }), land]) };
  }
  var mapLayer = function (P, more) {
    var st = { position: "absolute", left: P.left, top: P.top, width: P.width, height: P.height };
    for (var q in more) st[q] = more[q];
    return h("div", { style: st }, P.svg);
  };
  /* The water that moves: for each coast, n layers of its one still shape, 1/n of a turn apart. Each lives
     one turn (n x period seconds): it comes up under the apron at the apron's own size, grows about its
     point to `far` times that and fades to nothing on the way, then starts again unseen. All are one colour,
     so the order they lie in does not matter and no layer ever has to change places with another. The
     picture as a whole repeats every SWELL.period, on both coasts.
     Only transform and opacity change, so the browser moves finished layers and draws nothing again. */
  function MapSwell(time) {
    var sh = mapShore();
    var turn = function (S, band) {
      var p = time / (SWELL.period * S.n) + (S.lead || 0);
      return range(S.n, function (j) {
        var u = ((p + j / S.n) % 1 + 1) % 1;
        return mapLayer(band, { willChange: "transform, opacity", transformOrigin: band.pivot,
          transform: "scale(" + ((1 + (S.far - 1) * u) / S.far).toFixed(5) + ")", opacity: (Math.min(1, u / S.rise) * Math.pow(1 - u, S.fade)).toFixed(4) });
      });
    };
    return turn(SWELL, sh.pacific).concat(turn(SWELL_J, sh.japan));
  }
  /* A miniature Sanpou depot, drawn with its base line on y = 0 and centred on x = 0 so it can be scaled
     about its own place. A small version of the warehouse of scene 02 as ONE straight-on elevation: a
     white front the full width of the building, a level navy roof slab with nothing on it, the vermilion
     fascia line from wall to wall, dock bays between white piers on a navy base course with their
     shutters rolled half up, one navy outline. The head office is wider, has three bays and carries a
     glazed office floor (two panes, a diagonal of sky in each) at its right end.
     Every edge is vertical or horizontal; the only diagonals are the two sheens inside the glass.
     Nothing is thinner than 1.9 u (3.1 stage px) at resting size. No lettering.
     It throws no shadow on the map: the old one was a translucent parallelogram lying to one side, which is
     what a side face would throw. `cast` is kept in what is returned as a constant empty group, so the
     node list of the map is the same shape as before.
     Returns { art: the building, cast: an empty group, top: height of the main roof }. */
  var _depotMemo = {};
  function MiniDepot(w, hq) {
    var mk = w + "|" + (hq ? 1 : 0);
    if (_depotMemo[mk]) return _depotMemo[mk];
    var C = DAY.map, hw = w / 2, SW = 1.9, SL = 2.25, T = hq ? 11 : 10.6, OV = SW / 2;
    var P = function (a) { return a.map(function (q) { return mr2(q[0]) + "," + mr2(q[1]); }).join(" "); };
    var R = function (x, y, rwd, rh) { return "M" + mr2(x) + "," + mr2(y) + "h" + mr2(rwd) + "v" + mr2(rh) + "h" + mr2(-rwd) + "z"; };
    var yF0 = -T + (hq ? 2.2 : 2), yF1 = yF0 + 2.2, yB = -2.2;
    var bays = hq ? 3 : 2, inner = w - SW, pier = 1.9, bw = (inner - pier * (bays + 1)) / bays;
    var roll = Math.max(1.9, (yB - yF1) / 2);                 // how far down the shutters hang: half the opening
    var dBay = "", dShut = "";
    for (var i = 0; i < bays; i++) {
      var bx = -hw + OV + pier + i * (bw + pier);
      dBay += R(bx, yF1, bw, yB - yF1);
      dShut += R(bx, yF1, bw, roll);
    }
    var art = [
      h("rect", { x: -hw, y: -T, width: w, height: T, fill: C.depotLit }),
      h("rect", { x: -hw, y: mr2(yF0), width: w, height: 2.2, fill: C.route }),
      h("path", { d: dBay, fill: C.depotBay }),
      h("path", { d: dShut, fill: C.depotShutter }),
      h("rect", { x: mr2(-hw - OV), y: yB, width: mr2(w + SW), height: -yB, fill: C.ink }),
      // the outline: the two walls. The slab closes the top and the base course the bottom, in the same navy.
      h("path", { d: "M" + hw + "," + (-T) + "V0 M" + (-hw) + "," + (-T) + "V0", fill: "none", stroke: C.ink, strokeWidth: SW }),
      h("rect", { x: mr2(-hw - OV), y: mr2(-T - SL), width: mr2(w + SW), height: SL, fill: C.ink }),
    ];
    if (hq) {   // the office floor: two panes of glass, the sky in each as one diagonal, its own slab
      var ox = hw - 12, oy = -T - SL, oh = 3.8, g0 = ox + OV, g1 = hw - OV, pn = (g1 - g0 - SW) / 2, mx = (ox + hw) / 2;
      art.push(
        h("rect", { x: mr2(g0), y: mr2(oy - oh), width: mr2(g1 - g0), height: oh, fill: C.depotGlass }),
        h("polygon", { points: P([[g0, oy - oh], [g0 + pn, oy - oh], [g0, oy]]), fill: C.depotGlassLit }),
        h("polygon", { points: P([[g1 - pn, oy - oh], [g1, oy - oh], [g1 - pn, oy]]), fill: C.depotGlassLit }),
        h("path", { d: "M" + mr2(ox) + "," + mr2(oy) + "V" + mr2(oy - oh) + " M" + mr2(mx) + "," + mr2(oy) + "V" + mr2(oy - oh) + " M" + hw + "," + mr2(oy) + "V" + mr2(oy - oh), fill: "none", stroke: C.ink, strokeWidth: SW }),
        h("rect", { x: mr2(ox - OV), y: mr2(oy - oh - 2), width: mr2(hw - ox + 2 * OV), height: 2, fill: C.ink })
      );
    }
    return _depotMemo[mk] = { art: art, cast: h("g", null), top: T + SL };
  }
  /* ---- the routes: dashed corridors, and a truck running each ----
     The line   a corridor is a row of vermilion dashes with round ends on its white casing. The dashes
                travel outward from the head office, so the way the route goes reads without anything
                else. MAP_DASH: on / off = the dash pattern (with the round ends a dash is on + 3.2 u long
                and the gap off - 3.2 u), laps = how many dashes pass a point in one SWELL.period: a whole
                number, so the dashes are where they were when the ambient clock steps back by that
                period at the start of scene 05.
     The run    MAP_RUN, in seconds of the ambient clock (flowTime):
                  dep   when the corridor's truck first sets off, out of sight behind the head office.
                        It shows above the roof about 0.2 s later (below the building, on the two
                        corridors that run south, about 0.1 s later): never before its corridor has
                        finished drawing
                  run   how long the run takes: a soft start, a longer soft landing (mapRunEase)
                  stay  how long it stands at the place, its nose at the place dot
                  fade  how long it takes to go
                  runs  how many runs it makes in one SWELL.period: the two short corridors (Chiba,
                        Kanagawa) are served twice as often as the others
                  back  how far short of the dot it stops, if given. No corridor gives it now: every truck
                        stops where its box clears the dot (11 to 16 u short of it). Saitama's used to stop
                        24 u short, between the name 埼玉 and the 志木 name card; the name has moved
                        clear of the corridor's end, so the truck runs on to its place like the others.
                First seen, in order: Chiba, Gunma, Kanagawa, Niigata, Ibaraki, then Tochigi and Saitama,
                which leave late so that their runs fill the end of the hold; two that follow each other
                closely leave in different directions.
                The rule the numbers keep: the state of every truck repeats every SWELL.period from the
                moment the scene starts to hold (flowTime 80/30). A truck that has left by then simply
                cycles (run + stay + fade fits in its cycle); one that leaves later has gone again
                SWELL.period after that moment: dep + run + stay + fade <= 80/30 + SWELL.period.
                So nothing jumps when the player's clock steps back by that period where scene 05 begins. */
  var MAP_DASH = { on: 4.6, off: 6.2, laps: 8 };
  var MAP_RUN = {
    CHIBA:    { dep: 1.62, run: 1.33, stay: 0.25, fade: 0.30, runs: 2 },
    KANAGAWA: { dep: 2.13, run: 1.25, stay: 0.30, fade: 0.30, runs: 2 },
    GUNMA:    { dep: 1.85, run: 1.67, stay: 0.90, fade: 0.40, runs: 1 },
    NIIGATA:  { dep: 2.30, run: 2.42, stay: 0.90, fade: 0.40, runs: 1 },
    IBARAKI:  { dep: 2.65, run: 1.87, stay: 0.90, fade: 0.40, runs: 1 },
    TOCHIGI:  { dep: 3.83, run: 1.77, stay: 0.42, fade: 0.40, runs: 1 },
    SAITAMA:  { dep: 4.26, run: 1.60, stay: 0.20, fade: 0.36, runs: 1 },
  };
  /* A run's distance, 0 -> 1 over 0 -> 1 of its time: the speed comes up smoothly over the first 30 %,
     holds, and comes down smoothly over the last 42 % (a longer landing than start). */
  function mapRunEase(u) {
    var a = 0.3, b = 0.42, v = 1 / (1 - (a + b) / 2), x;
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    if (u < a) { x = u / a; return v * a * (x * x * x - x * x * x * x / 2); }
    if (u <= 1 - b) return v * (a / 2 + u - a);
    x = (u - (1 - b)) / b;
    return v * (a / 2 + 1 - b - a + b * (x - x * x * x + x * x * x * x / 2));
  }
  /* The map truck: THE FILM'S OWN TRUCK, SEEN FROM ABOVE, pointing right (+x), drawn about its own centre
     (round 8, 2026-11-16; the steering, the wheelbase model, the shadow and the size are round 7's and stay).
     Every Sanpou truck in the film is a white box with a navy cab and one vermilion stripe.
     From above that is, from the tail to the nose:
       the box      long and white inside ONE NAVY OUTLINE, 13.55 of the truck's 18 units. The vermilion
                    stripe is a band across its tail (1.75 long): the film's one small vermilion accent.
                    (The reviewer's verdict of 2026-11-16, replacing the drawing whose two long edges were
                    the stripe: with no dark edge along its sides that truck read as a pale capsule at true
                    phone size, and on this map vermilion means ROUTE, so a truck with vermilion flanks on
                    a vermilion dashed line blurred into the line. At 29 stage px the outline is worth more
                    than where exactly the stripe sits.)
       the cab      one navy block joined to the box, as wide as the box: its roof, then the pale windscreen
                    across it (1.6 long, 4.7 wide), then the bumper with its two corners cut: the nose
       the wheels   four short navy marks (1.9 long) standing 1.25 out at the corners: the rear pair near
                    the tail, the front pair beside the cab's roof
       the shadow   the same outline in flat navy, a little down and to the left of the truck whichever
                    way it points (the sun is top right)
     Few parts, mostly white. Round 7's drawing was an armature of dark parts: tyre blocks that read as two
     crossbeams, a dark nib of a cab, the stripe as a bar across the middle of the box.
     Drawn in d (18 long) and multiplied by k; 1 d = 2.45 stage px, so nothing is under 1.23 d (3 stage px).
     Four nodes, built once and shared by every truck, plus one node each for its shadow: as before.
     MAP_TRUCK: k = its size; hx / hy = half its length and width; axle = its front axle, ahead of its
     centre; base = from that axle back to the rear axle; stop = how far from the middle of the place dot
     its nose stops (the open target's edge is 7.9 u out); from / north / join = where it starts, under the
     head office, and how far it has run when it is on its corridor's line; show = between which distances
     run it comes up from nothing; cast / shade = where its shadow lies, in map units, and how dark it is. */
  var MAP_TRUCK = { k: 1.5, stop: 8.4, from: [2.5, 6.4], north: 3, join: 16, show: [0.5, 8], cast: [-1.3, 2.3], shade: 0.24 };
  MAP_TRUCK.hx = 9 * MAP_TRUCK.k; MAP_TRUCK.hy = 4.85 * MAP_TRUCK.k; MAP_TRUCK.axle = 5.65 * MAP_TRUCK.k; MAP_TRUCK.base = 12.1 * MAP_TRUCK.k;
  var _mapTruck = null;
  function MiniTruck() {
    if (_mapTruck) return _mapTruck;
    var C = DAY.map, k = MAP_TRUCK.k, n = function (v) { return mr2(v * k); };
    var R = function (x0, y0, x1, y1) { return "M" + n(x0) + "," + n(y0) + "H" + n(x1) + "V" + n(y1) + "H" + n(x0) + "Z"; };
    var Q = function (x0, y0, x1, y1, fill) { return h("rect", { x: n(x0), y: n(y0), width: n(x1 - x0), height: n(y1 - y0), fill: fill }); };
    // everything navy as one outline: the box, the cab with its cut corners, the four wheel marks
    var d = R(-9, -3.6, 4.55, 3.6)
      + "M" + n(4.55) + "," + n(-3.6) + "H" + n(7.8) + "L" + n(9) + "," + n(-2.4) + "V" + n(2.4) + "L" + n(7.8) + "," + n(3.6) + "H" + n(4.55) + "Z"
      + R(-7.4, -4.85, -5.5, -3.6) + R(-7.4, 3.6, -5.5, 4.85) + R(4.7, -4.85, 6.6, -3.6) + R(4.7, 3.6, 6.6, 4.85);
    return _mapTruck = { d: d, art: [
      h("path", { d: d, fill: C.ink }),
      Q(-7.75, -2.35, 3.3, 2.35, C.depotLit),       // the roof, inside the navy outline
      Q(-7.75, -2.35, -6, 2.35, C.route),           // the stripe: a band across the tail
      Q(6.15, -2.35, 7.75, 2.35, C.depotGlassLit)   // the windscreen
    ] };
  }
  /* Each corridor measured for its truck, once. From the numbers the line itself is drawn with (one cubic,
     or two for a corridor that shares another's road at first):
       at(s)     the point s map units along the corridor
       cut(k)    the corridor's own curve from the hub to k of its length (0-1), as a path: what is drawn
                 while the corridor is still growing, so its dashes keep their pattern from the hub
       travel    how far the truck runs: it stops MAP_TRUCK.stop short of the middle of the place dot
                 (or `back` short of the corridor's end, if MAP_RUN gives it)
       pose(s)   the truck when it has run s: [x, y, heading in degrees], x and y its centre.
                 It is steered, not turned to the tangent. Its front axle is on its track (the corridor,
                 joined from the point inside the head office where it starts), and its rear axle is
                 pulled along behind at the length of its wheelbase, as a real one's is: so it swings into
                 a bend a little after its nose has entered it, cuts the inside of it with its tail, and
                 straightens up a truck's length after the bend is over. Worked out once per corridor,
                 every 0.5 u, and looked up: the heading is a function of the distance run alone, so it
                 is continuous for as long as the truck is seen and it stands still when the truck does.
     and its timetable from MAP_RUN (every = the seconds between two of its departures). */
  var _mapRuns = null;
  function mapRuns() {
    if (_mapRuns) return _mapRuns;
    var N = 64, T = MAP_TRUCK, STEP = 0.5;
    return _mapRuns = mapRoutes().map(function (r) {
      var q = r.d.match(/-?\d+(\.\d+)?/g).map(Number), S = (q.length - 2) / 6, X = [], Y = [];
      for (var k = 0; k < S; k++) { X.push([q[6 * k], q[6 * k + 2], q[6 * k + 4], q[6 * k + 6]]); Y.push([q[6 * k + 1], q[6 * k + 3], q[6 * k + 5], q[6 * k + 7]]); }
      var B = function (P, t) { var m = 1 - t; return m * m * m * P[0] + 3 * m * m * t * P[1] + 3 * m * t * t * P[2] + t * t * t * P[3]; };
      // g = the place on the corridor as one number: the cubic it is on plus that cubic's own parameter
      var XY = function (g) { var k = Math.min(S - 1, Math.floor(g)); return [B(X[k], g - k), B(Y[k], g - k)]; };
      var cum = [0], p0 = XY(0);
      for (var i = 1; i <= N * S; i++) {
        var p1 = XY(i / N);
        cum.push(cum[i - 1] + Math.hypot(p1[0] - p0[0], p1[1] - p0[1])); p0 = p1;
      }
      var len = cum[N * S];
      var seek = function (s) {
        if (s <= 0) return 0;
        if (s >= len) return S;
        var lo = 0, hi = N * S;
        while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (cum[mid] <= s) lo = mid; else hi = mid; }
        return (lo + (s - cum[lo]) / (cum[hi] - cum[lo] || 1)) / N;
      };
      var mix = function (a, b, t) { return a + (b - a) * t; };
      var whole = function (k) { return " C" + X[k][1] + "," + Y[k][1] + " " + X[k][2] + "," + Y[k][2] + " " + X[k][3] + "," + Y[k][3]; };
      var cut = function (c) {
        var g = seek(len * c), k = Math.min(S - 1, Math.floor(g)), t = g - k, x = X[k], y = Y[k], d = "M" + X[0][0] + "," + Y[0][0];
        for (var j = 0; j < k; j++) d += whole(j);
        var ax = mix(x[0], x[1], t), ay = mix(y[0], y[1], t), bx = mix(x[1], x[2], t), by = mix(y[1], y[2], t), cx = mix(x[2], x[3], t), cy = mix(y[2], y[3], t);
        var dx = mix(ax, bx, t), dy = mix(ay, by, t), ex = mix(bx, cx, t), ey = mix(by, cy, t);
        return d + " C" + mr2(ax) + "," + mr2(ay) + " " + mr2(dx) + "," + mr2(dy) + " " + mr2(mix(dx, ex, t)) + "," + mr2(mix(dy, ey, t));
      };
      // the truck's track: its corridor, joined over the first `join` units from where it starts
      var up = (Y[0][1] - Y[0][0]) / (Math.hypot(X[0][1] - X[0][0], Y[0][1] - Y[0][0]) || 1) < -0.5;
      var fx = T.from[0], fy = up ? T.north : T.from[1];
      var track = function (s) {
        var p = XY(seek(s)), j = clamp01(s / T.join), off = 1 - j * j * (3 - 2 * j);
        return [p[0] + fx * off, p[1] + fy * off];
      };
      // its heading every STEP along the track: the rear axle dragged after the front one
      var n = Math.ceil(len / STEP), f0 = track(0), f1 = track(STEP), th = [Math.atan2(f1[1] - f0[1], f1[0] - f0[0])];
      var rx = f0[0] - Math.cos(th[0]) * T.base, ry = f0[1] - Math.sin(th[0]) * T.base;
      for (var m = 1; m <= n; m++) {
        var f = track(Math.min(len, m * STEP)), a = Math.atan2(f[1] - ry, f[0] - rx);
        rx = f[0] - Math.cos(a) * T.base; ry = f[1] - Math.sin(a) * T.base;
        while (a - th[m - 1] > Math.PI) a -= 2 * Math.PI;
        while (a - th[m - 1] < -Math.PI) a += 2 * Math.PI;
        th.push(a);
      }
      var pose = function (s) {
        var sf = Math.min(len, Math.max(0, s) + T.axle), u = sf / STEP, i = Math.min(n - 1, Math.floor(u));
        var a = th[i] + (th[i + 1] - th[i]) * Math.min(1, u - i), f = track(sf);
        return [f[0] - Math.cos(a) * T.axle, f[1] - Math.sin(a) * T.axle, a * 180 / Math.PI];
      };
      var tt = MAP_RUN[r.en];
      return { en: r.en, len: len, travel: len - (tt.back || T.hx + T.stop),
        dep: tt.dep, run: tt.run, stay: tt.stay, fade: tt.fade, every: SWELL.period / tt.runs,
        at: function (s) { return XY(seek(s)); }, cut: cut, pose: pose };
    });
  }
  /* Where corridor R's truck is at ambient time `time`: [x, y, opacity, heading in degrees], x and y the
     centre of the truck. One lookup: the place and the heading both come from R.pose. It starts wholly
     behind the head office, comes up from nothing as its nose comes out (MAP_TRUCK.show: by distance run,
     not by the clock), runs, stands with its nose short of the place dot, and goes where it stands.
     Not on the road: at its start, opacity 0. */
  function mapTruckAt(R, time) {
    var ph = time - R.dep, s = 0, gone = 0, T = MAP_TRUCK;
    if (ph >= 0) {
      ph = ph % R.every;
      if (ph < R.run) s = R.travel * mapRunEase(ph / R.run);
      else if (ph < R.run + R.stay + R.fade) {
        var fk = clamp01((ph - R.run - R.stay) / R.fade);
        s = R.travel; gone = fk * fk * (3 - 2 * fk);
      }
    }
    var p = R.pose(s), k = clamp01((s - T.show[0]) / (T.show[1] - T.show[0]));
    return [p[0], p[1], k * k * (3 - 2 * k) * (1 - gone), p[2]];
  }
  // for the close-up picture of the model and for checks
  root.JourneyPort._components.map = { truck: MiniTruck, depot: MiniDepot, runs: mapRuns, truckAt: mapTruckAt, timetable: MAP_RUN, dash: MAP_DASH, swell: SWELL };
  /* The place answers its truck. A place dot is two circles: a white disc (4.8 u) and the vermilion dot on
     it (2.8 u). When the corridor's truck stops, the dot opens into a target:
       the dot    grows to MAP_ARRIVE.dot
       the disc   grows to MAP_ARRIVE.ring and takes a vermilion outline MAP_ARRIVE.line thick, so a ring
                  stands round the dot with a band of white between them (2.6 u; ring 1.9 u: both over
                  the 3 stage px floor). Its outer edge is 7.9 u from the middle: the truck's nose stops
                  at 8.4 u (MAP_TRUCK.stop), so the target never touches the truck.
     Twice the size of the dot at rest (16 u across, about 16 px on a phone), in the route's own colour,
     flat: no glow, nothing that blinks.
     mapArrive(R, time) is how far open the place of corridor R is, 0 to 1, at ambient time `time`. It
     starts to open MAP_ARRIVE.lead seconds before the truck is at rest (the truck is at walking pace by
     then), on the curve the depots arrive on (depotPop: there in 4 frames, one overshoot under 4 %, then
     still), stays open while the truck stands, and closes over the truck's own fade. It is a function of
     the truck's own clock and nothing else, so it repeats with the truck and nothing jumps when that
     clock steps back at scene 05. Tokyo has no corridor and no place dot (the head office is there). */
  /* open (round 7): a place whose dot stands on its own name gets an OPEN ring: [where it starts, how far
     round it goes], in degrees, clockwise from east. Kanagawa's dot is on the last stroke of 川 (the dot's
     place and the name's place are both closed), so its ring is drawn from ten o'clock round by the top
     and the right to five o'clock, the side the truck arrives on, and left out where it would cross the
     name: no line of the ring crosses a stroke of a character. Every other place has a whole ring. */
  var MAP_ARRIVE = { dot: 3.4, ring: 6.95, line: 1.9, lead: 0.1, open: { KANAGAWA: [208, 214] } };
  function mapArrive(R, time) {
    var ph = time - R.dep;
    if (ph < 0) return 0;
    ph = ph % R.every;
    var dn = clamp01((ph - R.run - R.stay) / R.fade);
    return depotPop((ph - R.run + MAP_ARRIVE.lead) * FPS) * (1 - dn * dn * (3 - 2 * dn));
  }
  function CoverageMap(p) {
    var prefProgress = p.prefProgress, routeProgress = p.routeProgress, pinProgress = p.pinProgress,
      flowTime = p.flowTime, mapIn = p.mapIn == null ? 1 : p.mapIn;
    var M = mapInit(), C = DAY.map, HUB = M.HUB, routes = mapRoutes();
    // The land is not here any more: it is drawn once, under this, by mapShore(). This is what changes:
    // the covered prefectures as they are wiped in, the routes, the names, the depots and their cards.

    return h("svg", { viewBox: M.bounds.join(" "), width: "100%", height: "100%", style: { overflow: "hidden" } },
      h("defs", null,
        JRMAP.covered.map(function (cp) {
          var nf = M.info[cp.en], k = clamp01((prefProgress - nf.rank * 0.055) * 1.45), grow = bellEase(k) * nf.span;
          return h("clipPath", { id: "nm4w" + nf.rank },
            h("rect", { x: -grow, y: -2400, width: grow * 2, height: 4800,
              transform: "translate(" + HUB.x + "," + HUB.y + ") rotate(" + mr1(nf.deg) + ")" }));
        })
      ),
      h("g", null,
        JRMAP.covered.map(function (cp) {
          var nf = M.info[cp.en];
          return h("g", { clipPath: "url(#nm4w" + nf.rank + ")" },
            h("path", { d: cp.d, fill: mapHeat(cp.heat), stroke: C.seam, strokeWidth: 1.9, strokeLinejoin: "round" }));
        }),
        routes.map(function (r, i) {
          var raw = (routeProgress - i * 0.07) * 2.6;
          var draw = easeOutQuart(clamp01(raw)), flow = clamp01((raw - 1) * 2.2);
          var on = Math.min(1, draw * 4), DP = MAP_DASH.on + MAP_DASH.off;
          // while it grows, the corridor is its own curve cut at the growing end
          var d = draw < 1 ? mapRuns()[i].cut(draw) : r.d;
          // casing 4.9 u = 8.0 stage px, dashes 3.2 u = 5.2 px thick, 7.8 u long, 3 u apart: over the 3 px
          // floor on a phone. They move outward at laps x pattern / period = 22.9 u a second.
          // The place dot at the corridor's end opens into a target while its truck stands there (ak).
          var ak = mapArrive(mapRuns()[i], flowTime), AR = MAP_ARRIVE, rr = (4.8 + (AR.ring - 4.8) * ak) * flow;
          var gap = AR.open[r.en], round = 2 * Math.PI * rr;
          return h("g", null,
            h("path", { d: d, fill: "none", stroke: C.routeCase, strokeWidth: 4.9, strokeLinecap: "round", opacity: 0.88 * on }),
            h("path", { d: d, fill: "none", stroke: C.route, strokeWidth: 3.2, strokeLinecap: "round", opacity: on,
              strokeDasharray: MAP_DASH.on + " " + MAP_DASH.off,
              strokeDashoffset: mr2(-((flowTime * MAP_DASH.laps * DP / SWELL.period + i * 3.7) % DP)) }),
            h("circle", { cx: r.end[0], cy: r.end[1], r: mr2(rr), fill: C.routeCase, stroke: C.route, strokeWidth: mr2(AR.line * ak * flow),
              strokeDasharray: gap ? mr2(round * gap[1] / 360) + " " + mr2(round + 1) : null,
              transform: gap ? "rotate(" + gap[0] + " " + r.end[0] + " " + r.end[1] + ")" : null }),
            h("circle", { cx: r.end[0], cy: r.end[1], r: mr2((2.8 + (AR.dot - 2.8) * ak) * flow), fill: C.route })
          );
        }),
        JRMAP.covered.map(function (cp) {
          var nf = M.info[cp.en], L = MAP_LABEL[cp.en];
          var k = clamp01((prefProgress - nf.rank * 0.055) * 1.45);
          var e = easeOutQuart(clamp01((k - 0.45) / 0.55));
          return h("text", { x: L.x, y: mr1(L.y + L.f * 0.36 + (1 - e) * 4), textAnchor: "middle",
            fontFamily: FONTS.jp, fontWeight: 700, fontSize: L.f, fill: C.label, opacity: e }, cp.jp);
        }),
        // --- the trucks: over the names, under the depots (each comes out from behind the head office),
        // each turned to where it is going. Always seven, in the corridors' order; one that is not on the
        // road waits behind the head office with no opacity.
        h("g", null, mapRuns().map(function (R) {
          var q = mapTruckAt(R, flowTime), a = mr1(q[3]), K = MiniTruck(), T = MAP_TRUCK;
          return h("g", { transform: "translate(" + mr2(q[0]) + "," + mr2(q[1]) + ") rotate(" + a + ")", opacity: mr2(q[2]) },
            // the shadow keeps its place on the map while the truck turns over it
            h("path", { d: K.d, fill: DAY.map.ink, opacity: T.shade, transform: "rotate(" + (-a) + ") translate(" + T.cast[0] + "," + T.cast[1] + ") rotate(" + a + ")" }),
            K.art);
        })),
        // --- the three bases: place dots and stubs first, then the buildings, then the name cards ---
        (function () {
          var f = p.depotFrame == null ? 999 : p.depotFrame;
          var st = MAP_BASES.map(function (b) {
            var a = f - b.t0, D = MiniDepot(b.w, b.hq);
            var down = easeInOutCubic(clamp01((a - DEPOT_SETTLE) / (DEPOT_DOWN - DEPOT_SETTLE)));
            var cl = clamp01((a - DEPOT_CARD[0]) / (DEPOT_CARD[1] - DEPOT_CARD[0]));
            return { a: a, D: D, down: down, cl: cl,
              s: Math.max(0.001, depotPop(a) * (b.big - (b.big - 1) * down)),
              ox: b.lift[0] * (1 - down), oy: b.lift[1] * (1 - down) };
          });
          return h("g", null,
            // (the three empty place marks and the three empty shadow groups that stood here drew nothing:
            // they are gone, 18 nodes fewer)
            MAP_BASES.map(function (b, j) {
              var s = st[j];
              var tf = "translate(" + mr2(b.px + s.ox) + "," + mr2(b.by + s.oy) + ") scale(" + (Math.round(s.s * 1000) / 1000) + ") translate(" + mr2(b.cx - b.px) + ",0)";
              return h("g", { "data-depot": b.id, transform: tf, opacity: mr2(clamp01(s.a / 1.5)) }, s.D.art);
            }),
            MAP_BASES.map(function (b, j) {
              var s = st[j], W = b.card[2], x0 = b.card[0], y0 = b.card[1];
              var pk = b.side === "u" ? easeOutCubic(clamp01(s.cl / 0.4)) : 0;        // the post goes up first
              var r = easeOutQuart(b.side === "u" ? clamp01((s.cl - 0.25) / 0.75) : s.cl);
              // the visible part of the plate: it grows out of the edge that touches its building
              var gx = b.side === "u" ? b.post : b.side === "l" ? x0 + W : x0;
              var vx = mr2(gx - (gx - x0) * r), vw = mr2(W * r);
              var roof = b.by - s.D.top, pb = y0 + CARD_H + 1;
              return h("g", null,
                h("clipPath", { id: "nm4c" + j }, h("rect", { x: vx, y: y0, width: vw, height: CARD_H })),
                h("line", { x1: b.post || 0, y1: mr2(roof + 0.6), x2: b.post || 0, y2: mr2(roof + 0.6 - (roof + 0.6 - pb) * pk), stroke: C.ink, strokeWidth: 1.9, opacity: pk > 0 ? 1 : 0 }),
                // until it starts the card has no size at all (its text would otherwise still have a box):
                // it is folded onto the far end of where it will lie, a spot no depot ever covers
                h("g", { "data-card": b.id, opacity: mr2(clamp01(r * 6)), transform: r > 0 ? "translate(0,0) scale(1)" : "translate(" + mr2(b.side === "u" ? gx : 2 * x0 + W - gx) + "," + y0 + ") scale(0.001)" },
                  h("rect", { x: vx, y: y0 + 1.9, width: vw, height: CARD_H, rx: 2.4, fill: C.cardRim }),
                  h("rect", { x: vx, y: y0, width: vw, height: CARD_H, rx: 2.4, fill: C.card }),
                  h("g", { clipPath: "url(#nm4c" + j + ")" },
                    // textLength pins the name's width (9.3 u a character), so it sits the same in its plate at any zoom
                    h("text", { x: x0 + W / 2, y: mr2(y0 + CARD_H / 2 + CARD_F * 0.36), textAnchor: "middle", textLength: mr2(b.nm.length * 9.3), lengthAdjust: "spacing",
                      fontFamily: FONTS.jp, fontWeight: 700, fontSize: CARD_F, fill: C.cardText }, b.nm))));
            })
          );
        })()
      )
    );
  }
  /* ============================== SCENES ============================== */
  var GROUND = 880, B_SCALE = 1.9, T_SCALE = 2.0, SUPPLIER_X = 80, TRUCK_PARK_1 = 760, WAREHOUSE_X = 1980, WORLD_W = 4800;
  function dockRear(i) { return bayWorldX(WAREHOUSE_X, B_SCALE, i) + BAY_W * B_SCALE + 15; }

  /* Scene 01: cartons riding the supplier's roller conveyor into the truck (world coordinates). One even flow:
     three cartons stand waiting in the open door; the line starts from rest as the truck's rear door swings
     open, runs at V px a frame and comes to rest again. Five cartons, evenly spaced, cross the truck's rear
     plane (every crossing inside T_WORLD.parcels, after the door is open and before it closes), and one more
     comes to rest where the first one stood, ready for the next load.
     The scene draws the list twice: under the truck from the door's left jamb to where the truck's rear
     stands (so the truck drives in over the cartons that wait), and over the truck's open rear door, cut at
     its rear plane (so a carton goes into the truck). */
  function supplierJambX() { return SUPPLIER_X + (228 - 24) * B_SCALE; }
  function SupplierCartons(frame) {
    var V = 4.8, A = 12, GAP = 63, N = 5, ts = 68, rear = TRUCK_PARK_1;
    var X0 = SUPPLIER_X + (280 - 24) * B_SCALE + GAP;                 // the lead carton waits one gap right of the door's centre line
    var te = ts + A / 2 + (rear + 25 + (N - 1) * GAP - X0) / V;       // the line starts to slow when the last carton is inside the truck
    var ramp = function (tau) { if (tau <= 0) return 0; if (tau >= A) return tau - A / 2; var u = tau / A; return A * (u * u * u - u * u * u * u / 2); };
    var lead = X0 + V * (ramp(frame - ts) - ramp(frame - te)), y = (GROUND - 8.4 * B_SCALE).toFixed(2), lags = [];
    for (var i = 0; i < N; i++) lags.push(i * GAP);
    lags.push(V * (te - ts));                                         // the one that stays ends where the lead began
    return lags.map(function (lag) { return h("g", { transform: "translate(" + (lead - lag).toFixed(2) + ", " + y + ")" }, parcelArt(50)); });
  }
  /* ---- The street of scenes 01 and 02, round 6 (2026-11-15): drawn again from a blank page ----
     One straight-on elevation of a Tokyo back street, back to front:
       the utility poles and their lines (in the near city layer, 0.52x),
       the pavement (its far edge in the sun, one unbroken yellow tactile strip), the kerb stone, the
       concrete gutter with a drain grate here and there, the carriageway (asphalt, long centre dashes, the
       near lane one tone down: the film's dark anchor),
       the road lamps at the kerb, the vending corner at the back of the pavement (all with the camera, 1x),
       and the pedestrian guard fence on the near pavement (1.07x), a row of pipe hoops.

     What is seen, and so where things stand (the buildings and the trucks stand in front of all of it):
       scene 01 shows world x -200..1720; the supplier covers -30..730 and the parked truck 760..1114.
       A 390 px phone sees only 444..991 there: the dock and the truck's box. Scene 02 shows 1900..3820
       and the warehouse covers all of it. So the furniture is composed for the open stretch between the
       two buildings (the right of scene 01 on a desktop, and the pan), one of each and none behind a
       building: truck | lamp | vending corner | Tokyo Tower | pole, then one more lamp before the
       warehouse, and one at the far left of scene 01. The round 2 street had 11 lamps, 7 of them
       never seen.
       The poles are 640 apart, so one stands behind the truck's box where a phone sees its head and the
       lines above the truck (screen x 1158 in scene 01), the next right of the Tower (1798), and the one
       before it is hidden by the supplier; in scene 02 they are all behind the warehouse.
     What the site lays over the foot of the picture: a desktop has its caption on stage y 925..993 (x 160..575)
       and its progress track on 956..964; a phone has the track on 972..982 and the caption on 1027..1055.
       So the only pale paint on the road, the centre dashes, is on y 934..939, above both tracks, and the
       dashes repeat every 300 px: the camera travels 2100 px between the two scenes, a whole number of
       dashes, so in both scenes the caption's number and name (world x -40..56 and 2060..2156) stand
       over a gap. Everything under y 940 is dark and plain.
     Heights: a lamp is 277 px (the old one 192) and ends at y 617, under the site's sub-copy (it ends at
       610); a pole is 240 (the old one 176). Nothing here reaches a roofline.
     Everything is static: built once, the node list never changes shape. */
  // colours the other scenes read too (the expressway, the finale's road): unchanged
  DAY.poleLit = "#9fb2cb"; DAY.poleDark = "#4d5f7a"; DAY.lampLens = "#e3ebf4";
  DAY.utilityLit = "#7f92b2"; DAY.utilityDark = "#3f5175"; DAY.wireFlat = "#6b7da0"; DAY.guardBand = "#cdb84f";
  DAY.walkLit = "#d6dae0"; DAY.walkShade = "#a3abb6"; DAY.curbShade = "#7f8994"; DAY.tactile = "#dcc152";
  DAY.roadLine = "#757b82"; DAY.roadDash = "#b9bdc1";
  /* The route line (round 7): ONE dashed vermilion line runs through the film. It is the centre line of the
     street in scenes 01 and 02, the lane line of the expressway in scene 03, the seven corridors of the map in
     scene 04, the centre line of the road in the finale, and (on the site) the dashed track the little truck
     rides under the picture. On the roads it is road paint, the colour of the corridors: same dashes, same
     places as the pale line it replaces, nothing added. The edge lines of the roads stay pale. */
  DAY.routeLine = COLORS.verm;
  DAY.fgBand = "#222a37"; DAY.fgEdge = "#3b4759"; DAY.fgRail = "#1b2638"; DAY.fgRailLit = "#4b5b76";
  // the street's own
  DAY.stSteel = "#b3c0d5";         // lamp columns: galvanised steel (the expressway's gantry is the same metal)
  DAY.stSteelLit = "#e4eaf2";      // ... the side the sun is on
  DAY.stSteelShade = "#8898b4";    // ... the side away from it
  DAY.stSteelDark = "#4d5f7a";     // clamps, straps, the lens seen from the side
  DAY.stInk = "#26344f";           // the outline of things that are not Sanpou's
  DAY.vendWhite = "#f4f7fb";       // the white vending machine
  DAY.vendWhiteShade = "#d5dfee";  // ... white in shade (periwinkle)
  DAY.vendBlue = "#3d6fb0";        // the blue one
  DAY.vendBlueLit = "#6f9bd2";
  DAY.vendBlueShade = "#2b5690";
  DAY.vendGlass = "#c4d9ef";       // the display windows
  DAY.vendShelf = "#eef3f9";       // shelf strips, the small displays, the flaps' push plates
  DAY.vendDark = "#26344f";        // payment panels, flaps, feet, the bin's holes
  DAY.vendBin = "#c3cfe1";         // the bin for empties
  DAY.vendBottle = ["#2f4a7c", "#4f86c6", "#8dbbe6", "#f0b440", "#f7f9fb"];   // navy, blue, sky, amber, white: no vermilion on the street

  /* where things stand (world x, except the poles: near-city layer x) */
  var STREET = {
    LAMPS: [-176, 1150, 1770], LAMP_Y: 14,      // lamps stand at the kerb, 14 px in front of the building line
    VEND_X: 1178, VEND_Y: 2,                    // the vending corner: at the back of the pavement
    // POLE_OPEN (round 7): no lines are strung from this pole to the next one. That span is the one Tokyo
    // Tower stands behind while scene 01 holds (the pole behind the truck's box to the pole right of the
    // Tower), so the lines end at one pole and start again at the next and the Tower's outline is clean.
    // When the camera pans, the next span only comes in front of the Tower once the warehouse covers it.
    POLE_X0: -226, POLE_N: 6, POLE_GAP: 640, POLE_H: 240, POLE_OPEN: 2,
    DASH_X: 100, DASH_W: 130, DASH_P: 300, DASH_Y: 54,
    GRATES: [-350, 130, 640, 1420, 1960, 2550, 3070, 3600, 4100]   // drain grates: clear of where the trucks stand in both scenes
  };
  var _stArt = null;
  function streetArt() {
    if (_stArt) return _stArt;
    var D = DAY, G = GROUND, S = STREET, A = {}, i;
    var n1 = function (v) { return Math.round(v * 10) / 10; };
    var R = function (x, y, w, hh) { return "M" + n1(x) + "," + n1(y) + "h" + n1(w) + "v" + n1(hh) + "h" + n1(-w) + "z"; };
    var RR = function (x, y, w, hh, r) {
      var c = "a" + r + "," + r + " 0 0 1 ";
      return "M" + n1(x + r) + "," + n1(y) + "h" + n1(w - 2 * r) + c + r + "," + r + "v" + n1(hh - 2 * r) + c + (-r) + "," + r + "h" + n1(2 * r - w) + c + (-r) + "," + (-r) + "v" + n1(2 * r - hh) + c + r + "," + (-r) + "z";
    };
    var C = function (cx, cy, r) { return "M" + n1(cx - r) + "," + n1(cy) + "a" + r + "," + r + " 0 1 0 " + n1(2 * r) + ",0a" + r + "," + r + " 0 1 0 " + n1(-2 * r) + ",0z"; };
    // a polygon, moved by (ox, oy)
    var P = function (pts, ox, oy) { return "M" + pts.map(function (p) { return n1(p[0] + (ox || 0)) + "," + n1(p[1] + (oy || 0)); }).join("L") + "z"; };
    var F = function (fill, d) { return h("path", { d: d, fill: fill }); };
    var FO = function (fill, d, w) { return h("path", { d: d, fill: fill, stroke: D.stInk, strokeWidth: w, strokeLinejoin: "round" }); };

    /* =================================== the ground =================================== */
    // the street runs on 1000 px further than it did, and its centre dashes with it: the seam's camera goes that far
    var X0 = -400, XW = WORLD_W + 1800, dash = "", grate = "", shade = "";
    for (i = -1; i < 21; i++) dash += R(S.DASH_X + i * S.DASH_P, G + S.DASH_Y, S.DASH_W, 5);
    S.GRATES.forEach(function (gx) { grate += R(gx, G + 25.8, 46, 4.4); });
    // flat contact shadows on the paving, falling down and to the left: the lamps' feet, the vending corner
    S.LAMPS.forEach(function (lx) { shade += P([[-9, 0], [9, 0], [3, 3], [-17, 3]], lx, G + S.LAMP_Y); });
    shade += P([[-2, 0], [150, 0], [143, 5], [-11, 5]], S.VEND_X, G + S.VEND_Y);
    A.ground = [
      h("rect", { x: X0, y: G, width: XW, height: 17, fill: D.walk }),            // the paving
      F(D.walkLit, R(X0, G, XW, 2.5) + R(X0, G + 17, XW, 3)),                     // its far edge in the sun; the kerb stone's top
      h("rect", { x: X0, y: G + 7, width: XW, height: 5, fill: D.tactile }),      // the tactile strip, unbroken
      F(D.walkShade, shade),
      h("rect", { x: X0, y: G + 20, width: XW, height: 5, fill: D.curbShade }),   // the kerb's face
      h("rect", { x: X0, y: G + 25, width: XW, height: 6, fill: D.curb }),        // the concrete gutter
      h("rect", { x: X0, y: G + 31, width: XW, height: 73, fill: D.road }),       // the carriageway
      F(D.roadEdge, R(X0, G + 104, XW, 196) + grate),                             // the near lane, one tone down; the drain grates
      F(D.routeLine, dash)                                                        // the centre line: the route line
    ];

    /* =================================== the road lamps ===================================
       A tapered column on a bolted skirt, a straight arm raked up toward the road, a slim LED head that
       levels out, the lamp's switch box strapped to the column at hand height. Off in daylight.
       Local: x 0 is the column's axis, y 0 the paving it stands on. */
    var lampA = "", lampB = "", lampLit = "", lampShade = "", lampDark = "";
    S.LAMPS.forEach(function (lx) {
      var ly = G + S.LAMP_Y, Q = function (pts) { return P(pts, lx, ly); };
      lampA += Q([[-9, 0], [9, 0], [9, -6], [6, -11], [6, -24], [-6, -24], [-6, -11], [-9, -6]])                    // the skirt
        + Q([[-4.8, -24], [-3.2, -240], [3.2, -240], [4.8, -24]])                                                   // the column
        + Q([[-1.3, -245.3], [64.9, -269.9], [67.1, -264.1], [1.3, -238.7]]);                                       // the arm
      lampB += Q([[57.6, -273.4], [113.9, -279.2], [114.9, -274], [59.6, -261.6]])                                  // the head
        + RR(lx - 5.2, ly - 252, 10.4, 20, 2.4)                                                                     // the sleeve the arm is clamped in
        + RR(lx - 8.5, ly - 114, 17, 36, 2);                                                                        // the switch box
      lampLit += Q([[1.2, -25], [0.8, -239], [2.2, -239], [3.8, -25]])                                              // the column's sunny side
        + Q([[-0.6, -243.4], [65, -267.8], [65.7, -266], [0.1, -241.6]])                                            // the arm's top
        + Q([[58.6, -272.3], [113.5, -278], [113.8, -276.1], [58.9, -270.2]])                                       // the head's top
        + R(lx + 1, ly - 251, 3, 18)                                                                                // the sleeve's sunny side
        + R(lx - 7.5, ly - 113, 15, 2.6) + R(lx - 5, ly - 23, 10, 2.2);                                             // the box's top, the skirt's shoulder
      lampShade += Q([[-3.8, -25], [-2.2, -239], [-0.8, -239], [-1.4, -25]])                                        // the column's far side
        + R(lx - 7.5, ly - 110.4, 3.2, 31.4) + R(lx - 7.5, ly - 82.4, 15, 3.4)                                      // the box: its far side and foot
        + Q([[-8, -1], [8, -1], [8, -5.6], [-8, -5.6]]);                                                            // the skirt's flange
      lampDark += R(lx - 5.8, ly - 235.4, 11.6, 3.4)                                                                // the sleeve's clamp ring
        + R(lx - 6.4, ly - 119, 12.8, 3.4) + R(lx - 6.4, ly - 76.4, 12.8, 3.4)                                      // the box's two straps
        + R(lx + 2.6, ly - 100, 3, 7)                                                                               // its latch
        + Q([[72, -264.2], [111.6, -272.8], [111.1, -275.6], [71.5, -267]]);                                        // the lens, seen from the side
    });
    A.lamps = [FO(D.stSteel, lampA, 2), FO(D.stSteel, lampB, 2), F(D.stSteelShade, lampShade), F(D.stSteelLit, lampLit), F(D.stSteelDark, lampDark)];

    /* =================================== the vending corner ===================================
       Two plain machines seen square on (a wide white one, a narrower blue one a head lower) and the bin
       for empties. Each: a display window with three shelves of sample bottles and one diagonal of sky
       across the glass, a payment panel with its small display, the delivery flap with its push plate,
       feet. No lettering. Local: x 0 is the white machine's left side, y 0 the paving. */
    var vx = S.VEND_X, vy = G + S.VEND_Y, bot = ["", "", "", "", ""], shelf = "";
    var wins = [{ x: 5, y: -106, w: 56, hh: 56, n: 5, p: 10.4, o: 3.4, k: 0 }, { x: 75, y: -98, w: 40, hh: 52, n: 4, p: 9.5, o: 2.25, k: 2 }];
    wins.forEach(function (w) {
      var rh = w.hh / 3;
      for (var r = 0; r < 3; r++) {
        var top = w.y + r * rh;
        shelf += R(vx + w.x, vy + top + rh - 3.4, w.w, 3.4);
        for (var c = 0; c < w.n; c++) {
          var bx = vx + w.x + w.o + c * w.p, by = vy + top + 2.4, k = (c * 2 + r * 3 + w.k) % 5;
          bot[k] += R(bx + 2, by, 3, 3.2) + R(bx, by + 3, 7, rh - 8.8);       // a cap and a body
        }
      }
    });
    A.vending = h("g", { "data-cache": "street-vending", "data-box": (vx - 14) + " " + (vy - 116) + " 170 126" },
      FO(D.vendWhite, RR(vx, vy - 112, 66, 110, 3), 2),
      FO(D.vendBlue, RR(vx + 70, vy - 104, 50, 102, 3), 2),
      FO(D.vendBin, RR(vx + 126, vy - 46, 24, 44, 2.5), 2),
      F(D.vendWhiteShade, R(vx + 1, vy - 7, 64, 4) + R(vx + 5, vy - 46, 30, 2.2) + R(vx + 127, vy - 8, 22, 5)),          // the kick plate, the ledge under the window; the bin's foot
      F(D.vendBlueLit, R(vx + 72, vy - 102.6, 46, 2.2) + R(vx + 75, vy - 42, 16, 14)),                                   // the top edge in the sun; a plain panel
      F(D.vendBlueShade, R(vx + 71, vy - 8, 48, 5)),
      FO(D.vendGlass, R(vx + 5, vy - 106, 56, 56) + R(vx + 75, vy - 98, 40, 52), 1.5),                                   // the two windows
      bot.map(function (d, k) { return F(D.vendBottle[k], d); }),
      F(D.vendDark, RR(vx + 40, vy - 45, 20, 18, 2) + RR(vx + 8, vy - 23, 50, 15, 2.5) + R(vx + 5, vy - 2, 9, 2) + R(vx + 52, vy - 2, 9, 2)   // payment panel, flap, feet
        + RR(vx + 96, vy - 41, 16, 17, 2) + RR(vx + 76, vy - 21.4, 38, 14, 2.5) + R(vx + 74, vy - 2, 8, 2) + R(vx + 108, vy - 2, 8, 2)
        + C(vx + 133, vy - 31, 3.4) + C(vx + 143, vy - 31, 3.4)),                                                         // the bin's two holes
      F(D.vendShelf, shelf + R(vx + 43, vy - 42, 11, 5) + R(vx + 44, vy - 33.4, 12, 2) + R(vx + 11, vy - 20.6, 44, 2.6)   // shelf strips; a small display, the coin slot, the flap's push plate
        + R(vx + 99, vy - 38, 10, 4.6) + R(vx + 99, vy - 30, 10, 2) + R(vx + 79, vy - 19, 32, 2.6) + R(vx + 128, vy - 44.8, 20, 2.4)),
      h("path", { d: P([[38, -105.2], [50, -105.2], [27.4, -50.8], [15.4, -50.8]], vx, vy) + P([[97, -97.2], [105, -97.2], [85.6, -46.8], [77.6, -46.8]], vx, vy), fill: "rgba(255,255,255,0.36)" })   // one diagonal of sky on each glass
    );

    /* =================================== the utility poles (near city layer) ===================================
       電柱: a tapered concrete pole, one crossarm on two braces with an insulator at each end and one on the
       pole's tip, three conductors; a pole transformer on every other pole, a second short arm on the
       others; under that the heavier communication cable with its splice case; a yellow guard sleeve at
       the foot. Local: x 0 the pole's axis, y 0 the ground. */
    var T = -S.POLE_H, gp = S.POLE_GAP, dShaft = "", dLit = "", dDark = "", dBand = "", dW = "", dC = "";
    for (i = 0; i < S.POLE_N; i++) {
      var px = S.POLE_X0 + i * gp, Qp = function (pts) { return P(pts, px, G); };
      dShaft += Qp([[-5.5, 0], [-3.2, T], [3.2, T], [5.5, 0]]);
      dLit += Qp([[1.8, 0], [1, T + 2], [3.2, T + 2], [5.5, 0]])
        + R(px - 2.5, G + T - 8, 5, 8) + R(px - 21.5, G + T + 3, 5, 9) + R(px + 16.5, G + T + 3, 5, 9);             // three insulators
      dDark += R(px - 23, G + T + 12, 46, 5)                                                                        // the crossarm
        + Qp([[-17.5, T + 17], [-14, T + 17], [-3, T + 31], [-3, T + 35.4]]) + Qp([[17.5, T + 17], [14, T + 17], [3, T + 31], [3, T + 35.4]]);   // its braces
      if (i % 2 === 0) {
        dDark += RR(px - 11, G + T + 42, 22, 32, 3);                                                                // the transformer's tank
        dLit += R(px - 8.5, G + T + 39, 17, 3.4) + R(px - 7, G + T + 32.6, 4, 6.4) + R(px + 3, G + T + 32.6, 4, 6.4)   // its lid and two bushings
          + R(px + 6.4, G + T + 45.4, 2.8, 25.6);                                                                   // the tank's sunny side
        dShaft += R(px - 11, G + T + 55, 17.4, 3.2);                                                                // its hanger band
      } else {
        dDark += R(px - 14, G + T + 46, 28, 4.4);                                                                   // the low-voltage arm
        dLit += R(px - 13, G + T + 39, 4.4, 7) + R(px + 8.6, G + T + 39, 4.4, 7);
      }
      dBand += R(px - 6.2, G - 46, 12.4, 13) + R(px - 6.2, G - 27, 12.4, 13);                                       // the guard sleeve: yellow, a dark band, yellow
      dDark += R(px - 6.2, G - 33, 12.4, 6);
      if (i < S.POLE_N - 1 && i !== S.POLE_OPEN) {
        var nx = px + gp, mx = px + gp / 2;
        [[-19, 3, 40], [0, -8, 30], [19, 3, 40]].forEach(function (w) { dW += "M" + (px + w[0]) + "," + (G + T + w[1]) + "Q" + (mx + w[0]) + "," + (G + T + w[1] + w[2]) + " " + (nx + w[0]) + "," + (G + T + w[1]); });
        dC += "M" + px + "," + (G + T + 80) + "Q" + mx + "," + (G + T + 80 + 44) + " " + nx + "," + (G + T + 80);
        // the splice case hangs on the cable 46 px along (the cable has dropped 2*t*(1-t)*44 there)
        var tt = 46 / gp;
        dDark += RR(px + 33, n1(G + T + 80 + 2 * tt * (1 - tt) * 44 - 1), 26, 8, 3);
      }
    }
    A.poles = h("g", { "data-cache": "street-poles", "data-box": (S.POLE_X0 - 30) + " " + (G - S.POLE_H - 12) + " " + ((S.POLE_N - 1) * S.POLE_GAP + 60) + " " + (S.POLE_H + 14) },
      h("path", { d: dW, fill: "none", stroke: D.wireFlat, strokeWidth: 2 }),
      h("path", { d: dC, fill: "none", stroke: D.wireFlat, strokeWidth: 3.4 }),
      F(D.utility, dShaft), F(D.utilityDark, dDark), F(D.utilityLit, dLit), F(D.guardBand, dBand));

    /* =================================== the guard fence (foreground, 1.07x) ===================================
       横断防止柵: pipe hoops on the near pavement, each with one mid rail, a gap between one hoop and the
       next. The darkest thing in the picture; only the sun along each hoop's top is lighter. A desktop
       sees it down to y 1020 (the hoops' tops and shoulders), a phone all of it, under its caption: the
       mid rail (y 1021..1027) ends where that caption begins and the near kerb (1056) starts under it, so
       only the hoops' dark legs pass behind the words. */
    var FX0 = -600, FW = WORLD_W * 1.1 + 1200, hoop = "", mid = "", hi = "";
    for (i = 0; i < 34; i++) {
      var xl = FX0 + i * 192 + 16.5, xr = xl + 159;
      hoop += "M" + xl + ",1062V1020Q" + xl + ",1006 " + (xl + 14) + ",1006H" + (xr - 14) + "Q" + xr + ",1006 " + xr + ",1020V1062";
      mid += R(xl, 1021, 159, 6);
      hi += R(xl + 16, 1001.5, 127, 3);
    }
    A.fence = [
      h("path", { d: hoop, fill: "none", stroke: D.fgRail, strokeWidth: 9 }),
      F(D.fgRail, mid),
      F(D.fgRailLit, hi),
      h("rect", { x: FX0, y: 1056, width: FW, height: 24, fill: D.fgBand }),      // the near pavement, in shade
      h("rect", { x: FX0, y: 1056, width: FW, height: 4, fill: D.fgEdge })        // its kerb's top
    ];
    return _stArt = A;
  }
  /* ---- The seams (round 7, 2026-11-15): every scene change is one camera move ----
     Until now 02 -> 03 was a half-second dissolve between two still cameras and 03 -> 04 a dissolve onto a
     frozen frame. Both are camera moves now, with the change of picture at the move's fastest moment, where
     the eye cannot follow what is in the frame (the reference film does the same).

     02 -> 03   THE CAMERA GOES WITH THE TRUCKS. As the three trucks pull away from the docks the camera
                starts after them along the road, to the right: slowly, then fast. It overtakes them. At its
                fastest (master frame SEAM23.mc) the street gives way to the expressway, which is going by
                at the same speed, over SEAM23.cut (6 frames, 0.17 s); then the camera slows over a long
                landing until it rides with the convoy, as scene 03 always did.
                seam23X(m) is how far the camera has gone beyond its own path at master frame m, in px.
                Its speed rises as the square of the time from m0 to mc (v px a frame at the top) and
                falls as the cube of what is left from mc to m1: a long soft landing, 1.25 s.
                In scene 02 it is added to the camera, so every layer answers at its own depth; in scene 03
                it is added to the road's scroll, and the convoy, which keeps its own steady speed, is
                simply that much further ahead on the road until the camera has caught it up. No truck
                fades in or slides in from nowhere any more.
     03 -> 04   THE CAMERA RISES OFF THE ROAD TO THE MAP. The expressway, still running, goes down out of
                the frame and the map comes down into it from above, edge to edge, as one picture 2160 px
                tall passing a 1080 px window: seam34(f) gives the two layers' places at frame f of scene
                04's entrance (SEAM34.f1 frames, 0.94 s). It gathers speed over the first 0.4 of the move
                (as the cube of the time) and lands over the rest (as the fourth power of what is left);
                the edge between the two pictures crosses the frame at the top speed, 114 px a frame.
     04 -> 05   was already one move inside one scene (the map draws back and the land comes up). */
  /* ---- Nothing pops, and moves land softly (round 7) ----
     landEase(u, a): 0 -> 1 over 0 -> 1 as a camera moves: it gathers speed over the first `a` of the move
     (as the cube of the time) and lands over the rest (as the fourth power of what is left), so the
     landing is longer and softer than the start. It is the curve of the rise to the map (seam34) and of
     the player's camera between scenes; here it also carries the pan from scene 01 to scene 02 and the
     map's retreat before the finale, which were symmetric (in-out cubic): same frames, same distance.
     The two pops the motion check kept reporting:
       14600 ms  the three trucks at the docks moved a pixel in one step. Their idle bob and exhaust ran on
                 the frame clock while the sky ran on its own (which carries the 1.878 s the hold lets
                 pass): the scene has ONE ambient clock now, the sky's, so nothing steps when the hold ends.
       28700 ms  the finale was faded in as one group over the whole stage, and on the step its opacity
                 reached 1 the browser stopped drawing it through a buffer: every gradient shifted by one
                 level at once. The finale is not faded any more. It stands finished under the map's
                 panel, which is opaque, and is seen as the panel goes: one dissolve, not two, and nothing
                 for the browser to switch. While the map is up the finale is not drawn at all. */
  function landEase(u, a) {
    a = a || 0.35;
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    var k = 1 / (a * a * (0.75 + 0.25 * a));
    return u < a ? k * u * u * u : 1 - (3 * k * a * a / (4 * Math.pow(1 - a, 3))) * Math.pow(1 - u, 4);
  }
  var SEAM23 = { m0: 400, mc: 429, m1: 474, v: 118, cut: [426, 432] };
  function seam23X(m) {
    var S = SEAM23, a = S.mc - S.m0, b = S.m1 - S.mc;
    if (m <= S.m0) return 0;
    if (m <= S.mc) { var u = (m - S.m0) / a; return S.v * a * u * u * u / 3; }
    var q = 1 - Math.min(1, (m - S.mc) / b);
    return S.v * a / 3 + S.v * b * (1 - q * q * q * q) / 4;
  }
  var SEAM34 = { f1: 34, rise: 1080, a: 0.4 };
  function seam34(f) {
    var S = SEAM34;
    if (f >= S.f1) return null;
    var u = Math.max(0, f) / S.f1, a = S.a, k = 1 / (a * a * (0.75 + 0.25 * a));
    var e = u < a ? k * u * u * u : 1 - (3 * k * a * a / (4 * Math.pow(1 - a, 3))) * Math.pow(1 - u, 4);
    var y = S.rise * e;
    return { t: "transform:translate3d(0," + y.toFixed(2) + "px,0);will-change:transform;", n: "transform:translate3d(0," + (y - S.rise).toFixed(2) + "px,0);will-change:transform;" };
  }
  /* ---- A scene is a stack of pictures (round 7) ----
     A scene used to be ONE svg. The browser walks the whole of an svg to paint it whenever anything in it has
     changed, and something always has (a cloud, a truck's idle, a lit window): so every frame it walked the
     rows of buildings too, which never change. Now a scene is a short stack of pictures, back to front in the
     same order as before, so the picture is the same:
       a LIVE picture   an svg of its own with what moves or changes in it (PIC);
       a STILL picture  stillPic(x, ...): finished drawings (the rows of the city) in an svg of their own, in a
                        layer of its own. It is drawn once. The camera moves it by moving the layer (x px), which
                        costs nothing; a frame in which only other pictures change does not touch it at all.
     Rows in a still picture are marked with stillRows() where they are made, before any building of theirs is
     drawn: their buildings then get no layer each (the picture has one). ids are the document's, so a clip or a gradient defined in the first
     picture's defs serves the others too. */
  var PIC = { width: 1920, height: 1080, viewBox: "0 0 1920 1080", xmlns: "http://www.w3.org/2000/svg", style: { position: "absolute", left: 0, top: 0 } };
  var PIC_STILL = { width: 1920, height: 1080, viewBox: "0 0 1920 1080", xmlns: "http://www.w3.org/2000/svg", style: { position: "absolute", left: 0, top: 0, overflow: "visible" } };
  function stillPic(x, a, b) {
    return h("div", { style: { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, willChange: "transform", transform: "translate3d(" + x.toFixed(2) + "px,0,0)" } },
      h("svg", PIC_STILL, a, b));
  }
  function stillRows(rows) { for (var i = 0; i < rows.length; i++) rows[i].still = true; }
  // the street's paving, kerb, road and lamps: one finished drawing with a layer of its own
  function streetBase() { var A = streetArt(); return A.base || (A.base = h("g", { "data-cache": "street-base", "data-box": "-400 600 6600 400" }, A.ground, A.lamps)); }
  /* ---- Scene12World.tsx ---- */
  function sceneWorld(frame, tOverride) {
    // tOverride decouples ambient time from the choreography frame: hold `frame`
    // at a settled value (parcels delivered, KPI at final, truck parked) while
    // ambient (idle bob, particles, god-rays, clouds) keeps breathing — used for
    // the per-scene end-of-scene idle. Default (undefined) = identical to before.
    // one ambient clock for the whole scene: the player's when it gives one, else the frame clock plus the
    // time scene 02's hold let pass (1.878 s, eased in over frames the site only plays with its own clock)
    var fps = FPS, skyK = clamp01((frame - 300) / 91);
    var time = tOverride != null ? tOverride : frame / fps + 1.878 * skyK * skyK * (3 - 2 * skyK), skyTime = time;
    var cam = interpolate(frame, [T_WORLD.panStart, T_WORLD.panEnd], [T_WORLD.camRecvX, T_WORLD.camLoadX], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: function (u) { return landEase(u, 0.4); } });
    cam += seam23X(frame);        // the seam into scene 03: the camera goes after the trucks
    var panK = clamp01((frame - T_WORLD.panStart) / (T_WORLD.panEnd - T_WORLD.panStart));
    // truck positions as functions of frame, so truckMotion can read their acceleration
    var arriveAt = function (f) { return interpolate(f, [T_WORLD.truckIn[0], T_WORLD.truckIn[1]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }); };
    var departAt = function (f) { return interpolate(f, [T_WORLD.truckDepart[0], T_WORLD.truckDepart[1] + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }); };
    var departDeltaAt = function (i, f) { var k = clamp01((f - T_WORLD.departs2[i]) / T_WORLD.departDur2); return Math.pow(k, 2.2) * 1700; };
    var departDelta = function (i) { return departDeltaAt(i, frame); };
    var truck1At = function (f) { return -400 + (TRUCK_PARK_1 + 400) * arriveAt(f) + (dockRear(0) - TRUCK_PARK_1) * departAt(f) + departDeltaAt(0, f); };
    // the same paths for the weight model only: a truck enters already driving and keeps driving once it
    // has left the picture, so neither edge reads as a sudden stop (the drawn positions above are unchanged)
    var arriveRun = function (f) { var a = T_WORLD.truckIn; return f < a[0] ? (f - a[0]) * 3 / (a[1] - a[0]) : arriveAt(f); };
    var departRun = function (i, f) { var k = (f - T_WORLD.departs2[i]) / T_WORLD.departDur2; return k <= 0 ? 0 : k < 1 ? Math.pow(k, 2.2) * 1700 : 1700 + 1700 * 2.2 * (k - 1); };
    var truck1Run = function (f) { return -400 + (TRUCK_PARK_1 + 400) * arriveRun(f) + (dockRear(0) - TRUCK_PARK_1) * departAt(f) + departRun(0, f); };
    var arriveK = arriveAt(frame), departK = departAt(frame);
    var settleT = Math.max(0, frame - T_WORLD.truckIn[1]);
    var settleBob = Math.exp(-settleT / 9) * Math.sin(settleT / 2.2) * 3.4;
    // (round 11) the first truck comes in already driving. For the film's first eight frames (0.22 s) it used to
    // stand still with its cab inside the left edge of a desktop's picture, and then set off at full speed in one
    // frame. Before its arrival begins it is now drawn where the weight model always had it: running on at the
    // arrival's opening speed, so at frame 0 it is off the picture, and from frame 8 on nothing has changed.
    var truck1Early = frame < T_WORLD.truckIn[0], truck1X = truck1Early ? truck1Run(frame) : truck1At(frame);
    var truck1Moving = truck1Early || (arriveK > 0.02 && arriveK < 0.98) || (departK > 0.02 && departK < 0.98) || departDelta(0) > 1;
    var truck1M = truckMotion(truck1Run, frame);
    var truck1Bob = truck1M.run * Math.sin(frame * 1.15) * 1.3 + (1 - truck1M.run) * (settleBob + Math.sin(time * 1.4) * 0.35);
    var door1 = interpolate(frame, [T_WORLD.doorOpen[0], T_WORLD.doorOpen[1]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
      interpolate(frame, [T_WORLD.doorClose[0], T_WORLD.doorClose[1]], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) +
      interpolate(frame, [300, 316], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
      interpolate(frame, [T_WORLD.doorsClose2[0], T_WORLD.doorsClose2[1]], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    // scene 01's cartons on the supplier's conveyor; the strip in which they are drawn again over the truck
    // opens only once the truck has all but stopped (nothing stands there then, so nothing shows)
    var supCartons = SupplierCartons(frame), supOver = 58 * clamp01((frame - 56) / 4);
    var shutter = function (i) { return interpolate(frame, [T_WORLD.shutters[0] + i * 14, T_WORLD.shutters[0] + i * 14 + 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }); };
    var idleBob = function (i) { return Math.sin(time * 1.3 + i * 1.9) * 0.55; };
    var dockTruckDoor = function (i) { return interpolate(frame, [302 + i * 8, 318 + i * 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * interpolate(frame, [T_WORLD.doorsClose2[0], T_WORLD.doorsClose2[1]], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); };
    var recvEnter = spring({ frame: frame - T_WORLD.recvCardIn, fps: fps, config: { damping: 13, mass: 0.9 } });
    var recvExit = interpolate(frame, [T_WORLD.panStart - 6, T_WORLD.panStart + 16], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
    var recvData = clamp01((frame - T_WORLD.recvDataIn[0]) / (T_WORLD.recvDataIn[1] - T_WORLD.recvDataIn[0]));
    var loadEnter = spring({ frame: frame - T_WORLD.loadCardIn, fps: fps, config: { damping: 13, mass: 0.9 } });
    var loadData = clamp01((frame - T_WORLD.loadDataIn[0]) / (T_WORLD.loadDataIn[1] - T_WORLD.loadDataIn[0]));
    var cardBob = Math.sin(time * 1.1) * 5;
    var title1 = clamp01((frame - 8) / 34) * (1 - panK);
    var title2 = clamp01((frame - (T_WORLD.panEnd + 6)) / 34);
    var city = cityWorld();
    // the sky is composed once for the whole film: SKY_WORLD, drawn by CloudField (see the round 3 sky set).
    // It runs on its own clock. While scene 02 holds, the player lets ambient time run on (1.878 s); when
    // the trucks then leave, it hands this scene frame / 30 again, which is that much earlier, and the whole
    // sky would jump back. So from the departure on the sky adds that time back (eased in over frames the
    // site only ever plays with its own clock): clouds, birds and shafts carry straight through the seam.
    // (skyTime is the scene's one clock: see the top of this function)
    return h("div", { style: { position: "absolute", inset: 0, background: "#eaf5fc", overflow: "hidden" } },
      h("div", { style: { position: "absolute", inset: 0, background: DAY.sky } }),
      h("svg", { width: 1920, height: 1080, viewBox: "0 0 1920 1080", xmlns: "http://www.w3.org/2000/svg", style: { position: "absolute", inset: 0 } },
        h("defs", null,
          // scene 01's cartons: under the truck they show from the supplier's left jamb to where the truck's rear stands; over the truck's open door they are cut at its rear plane
          h("clipPath", { id: "wSupLine" }, h("rect", { x: supplierJambX(), y: -2000, width: TRUCK_PARK_1 - supplierJambX(), height: 4000 })),
          h("clipPath", { id: "clipT1" }, h("rect", { x: (truck1X - supOver).toFixed(2), y: -2000, width: Math.max(0, Math.min(truck1X, TRUCK_PARK_1) - truck1X + supOver).toFixed(2), height: 4000 })),
          // the conveyor cartons show from their dock's left jamb on (clipB then cuts them at the truck's rear)
          [0, 1, 2].map(function (i) { return h("clipPath", { id: "wDock" + i }, h("rect", { x: bayWorldX(WAREHOUSE_X, B_SCALE, i), y: -2000, width: 20000, height: 4000 })); }),
          [0, 1, 2].map(function (i) { return h("clipPath", { id: "clipB" + i }, h("rect", { x: -20000, y: -2000, width: 20000 + dockRear(i), height: 4000 })); }),
          HazeDef("wHazeFar", CITY_HAZE[0][0]), HazeDef("wHazeNear", CITY_HAZE[1][0]),
          GlowDef("wSun", DAY.sunGlow, 0.5)
        ),
        SkyAir(),
        // the shafts fan from the sun; the sun sits clear of Tokyo Tower's antenna while scene 1 holds (tower at screen x ~1624 there)
        LightShafts({ cx: 1772, cy: 104, time: skyTime }),
        SkySun({ cx: 1772, cy: 104, time: skyTime, gid: "wSun" }),
        h("g", { transform: "translate(" + (-cam * 0.08) + ", 0)" }, CloudField(SKY_WORLD.far, 0, skyTime, 0)),
        h("g", { transform: "translate(" + (-cam * 0.12) + ", 0)" }, MountainRange({ x: 194, baseY: GROUND, s: 1.4 })),
        h("g", { transform: "translate(" + (-cam * 0.18) + ", 0)" }, CityRow(city.deep, -cam * 0.18)),
        h("g", { transform: "translate(" + (-cam * 0.32) + ", 0)" },
          CloudField(SKY_WORLD.near, 1, skyTime, 0),
          DayBirds({ set: "w", time: skyTime, shift: cam * 0.1, back: cam * 0.32 }))
      ),
      // the stack goes on (see "A scene is a stack of pictures"): the two far rows, still; what moves in front
      // of them and the far haze, live; the two near rows, still, with the cranes that stand between them
      stillPic(-cam * 0.32, CityRow(city.farBack, -cam * 0.32), CityRow(city.far, -cam * 0.32)),
      h("svg", PIC,
        h("g", { transform: "translate(" + (-cam * 0.32) + ", 0)" },
          CityCranes(city.far, skyTime), CityLights(city.farLights, skyTime),
          TokyoTower({ cx: 1560, baseY: GROUND, h: 770, time: time, opacity: 0.95 })),
        CityHaze("wHazeFar", GROUND, 0)),
      stillPic(-cam * 0.52, CityRow(city.nearBack, -cam * 0.52)),
      h("svg", PIC, h("g", { transform: "translate(" + (-cam * 0.52) + ", 0)" }, CityCranes(city.nearBack, skyTime))),
      stillPic(-cam * 0.52, CityRow(city.near, -cam * 0.52)),
      // the last live picture: the near row's lit windows, the poles, the near haze, the street and all that works on it
      h("svg", PIC,
        h("g", { transform: "translate(" + (-cam * 0.52) + ", 0)" }, CityLights(city.nearLights, skyTime), streetArt().poles),
        CityHaze("wHazeNear", GROUND, 1),
        h("g", { transform: "translate(" + (-cam) + ", 0)" },
          // the street, round 6: the paving, the kerb and its gutter, the carriageway; the lamps at the kerb; the vending corner
          streetBase(), streetArt().vending,
          FloatingParticles({ seed: "world-a", x: 60, y: 240, width: 1700, height: 560, time: time, count: 24, baseOpacity: 0.4 }),
          FloatingParticles({ seed: "world-b", x: 2050, y: 240, width: 1700, height: 560, time: time, count: 24, baseOpacity: 0.4 }),
          SupplierBuilding({ x: SUPPLIER_X, y: GROUND, scale: B_SCALE, time: skyTime }),
          h("g", { clipPath: "url(#wSupLine)" }, supCartons),
          Warehouse({ x: WAREHOUSE_X, y: GROUND, scale: B_SCALE, shutterOpen: [shutter(0), shutter(1), shutter(2)], time: skyTime }),
          [1, 2].map(function (i) {
            var d = departDelta(i), m = truckMotion(function (f) { return departRun(i, f); }, frame);
            return Truck({ x: dockRear(i) + d, y: GROUND + 34, scale: T_SCALE * 0.97, doorOpen: dockTruckDoor(i), distance: d, bob: m.run * Math.sin(frame * 1.15 + i) * 1.3 + (1 - m.run) * idleBob(i), moving: d > 1, pitch: m.pitch, run: m.run, time: time + i * 1.7 });
          }),
          Truck({ x: truck1X, y: GROUND + 34, scale: T_SCALE, doorOpen: door1, distance: truck1X + 400, bob: truck1Bob, moving: truck1Moving, pitch: truck1M.pitch, run: truck1M.run, time: time }),
          h("g", { clipPath: "url(#clipT1)" }, supCartons),
          // cartons ride the dock conveyors into the three trucks
          DockCartons(frame)
        ),
        // the foreground: the pedestrian guard fence on the near pavement, the darkest thing in the picture, framing its foot
        h("g", { "data-cache": "street-fence", transform: "translate(" + (-cam * 1.07) + ", 0)" }, streetArt().fence)
      ),
      h("div", { style: { opacity: 1 - panK } }, SceneTitle({ no: CONTENT.scenes.receiving.no, heading: CONTENT.scenes.receiving.heading, enter: title1 })),
      title2 > 0 ? SceneTitle({ no: CONTENT.scenes.loading.no, heading: CONTENT.scenes.loading.heading, enter: title2 }) : null,
      recvExit > 0.01 ? h("div", { style: { opacity: recvExit, transform: "translateY(" + ((1 - recvExit) * -28) + "px)" } },
        SceneCaption({ x: 1170, y: 172, width: 680, eyebrow: "INBOUND QUALITY", text: "全数検品で、まちがいなくお預かり。", enter: recvEnter, bob: cardBob })
      ) : null,
      frame > T_WORLD.loadCardIn - 4 ? SceneCaption({ x: 1170, y: 172, width: 680, eyebrow: "FLEET & PAYLOAD", text: "軽1BOXから13t車まで、32台。", enter: loadEnter, bob: cardBob }) : null,
      Vignette({ opacity: 0.26 })
    );
  }

  /* ---- Scene3Transit.tsx ---- */
  var ROAD_Y = 856;
  /* ---- The expressway of scene 03, round 6 (2026-11-15): drawn again from a blank page ----
     Everything the road is made of, in one straight-on elevation, back to front:
       the far parapet (a concrete wall with a steel rail on short posts, a joint every 150 px),
       the deck (two lanes of asphalt with a solid edge line under the parapet and long expressway dashes
       between them, a hard shoulder of darker asphalt, an expansion seam across the lanes every 900 px),
       the near kerb,
       the lamp columns (two between one gantry and the next, on plinths of the parapet),
       the sign gantry (an open steel truss between two columns; the boards are bolted to its face and
       stand above and below it, each on two rails with a lamp at its foot), the trucks (not ours),
       the gantry's near column, which passes in front of the trucks, and the near guard rail (1.25x).
     The gantry is galvanised steel in daylight with a soft navy outline: it used to be a navy slab.
     The boards are as wide as a phone can show whole (it sees about 548 px of this scene), their
     lettering is solid white and larger than it was, the roman under each name as on the real signs.
     The words are exactly the old ones.

     What repeats: the parapet's joints and posts every 150 px, the dashes every 180, the guard rail's
     posts every 175; lamps, expansion joints and the gantry every 2700 (= GTILE), on the gantry's own
     schedule (its far column's left face is local x 0, as it always was). Static bands are drawn once
     and never move; what scrolls is built once and moved by one transform. The node list has the same
     shape on every frame. */
  DAY.expSteel = "#b3c0d5";        // the gantry: galvanised steel
  DAY.expSteelLit = "#e4eaf2";     // ... the side the sun is on, the tops of its chords
  DAY.expSteelShade = "#8898b4";   // ... the side away from it, the undersides
  DAY.expInk = "#26344f";          // its outline: the softer ink of things that are not Sanpou's (no darker than the old gantry was)
  var _expArt = null;
  function expresswayArt() {
    if (_expArt) return _expArt;
    var D = DAY, ink = D.expInk, RY = ROAD_Y, A = {}, i, d;
    var n1 = function (v) { return Math.round(v * 100) / 100; };
    var R = function (x, y, w, hh) { return "M" + n1(x) + "," + n1(y) + "h" + n1(w) + "v" + n1(hh) + "h" + n1(-w) + "z"; };
    var RR = function (x, y, w, hh, r) {
      var c = "a" + r + "," + r + " 0 0 1 ";
      return "M" + n1(x + r) + "," + n1(y) + "h" + n1(w - 2 * r) + c + r + "," + r + "v" + n1(hh - 2 * r) + c + (-r) + "," + r + "h" + n1(2 * r - w) + c + (-r) + "," + (-r) + "v" + n1(2 * r - hh) + c + r + "," + (-r) + "z";
    };
    var P = function (pts) { return "M" + pts.map(function (p) { return n1(p[0]) + "," + n1(p[1]); }).join("L") + "z"; };
    var F = function (fill, dd) { return h("path", { d: dd, fill: fill }); };
    var FO = function (fill, dd, w) { return h("path", { d: dd, fill: fill, stroke: ink, strokeWidth: w, strokeLinejoin: "round" }); };
    var T = function (x, y, size, weight, font, sp, s, anchor) {
      return h("text", { x: x, y: y, fontFamily: font, fontSize: size, fontWeight: weight, fill: COLORS.white, letterSpacing: sp, textAnchor: anchor || "start", style: { textRendering: "geometricPrecision" } }, s);
    };
    /* Rows (stage y). The site lays its own white text and its progress track over the foot of the picture:
       on a desktop the caption is on y 925..993 and the track on 956..964, on a phone the track is on 971..982
       and the caption on 1020..1055. So nothing pale runs along y 918..995: the paint (the far edge line and
       the lane dashes) is above it, the near lane ends at SY in a step of tone only, where the hard shoulder's
       darker asphalt begins, and the kerb begins at KY. */
    var PT = 826, RT = 806, SY = RY + 96, KY = RY + 140;   // the parapet's top, the rail's top, where the lanes end, where the kerb begins

    // ---- what never moves: the bands that run the whole width
    A.deck = [
      F(D.walk, R(0, PT, 1920, RY - PT) + R(0, KY, 1920, 1080 - KY)),            // the parapet's face; the near kerb
      F(D.poleDark, R(0, RT, 1920, 6)),                                          // the rail on the parapet
      F(D.walkLit, R(0, PT, 1920, 4) + R(0, KY, 1920, 3)),                       // their tops in the sun
      F(D.walkShade, R(0, RY - 6, 1920, 6)),                                     // the parapet's foot
      h("rect", { x: 0, y: RY, width: 1920, height: SY - RY, fill: D.road }),    // the deck: two lanes
      F(D.roadEdge, R(0, RY, 1920, 4) + R(0, SY, 1920, KY - SY)),                // the parapet's contact shade on it; the hard shoulder
      F(D.roadDash, R(0, RY + 4, 1920, 4))                                       // the solid edge line under the parapet
    ];
    // ---- what repeats every 150 px along the parapet: a joint, and half-way to the next a post of the rail
    var dj = "", dp = "";
    for (i = 0; i < 15; i++) { dj += R(i * 150 - 1.5, PT + 4, 3, RY - PT - 4); dp += R(i * 150 + 72, RT + 6, 6, PT - RT - 6); }
    A.parJoints = dj; A.railPosts = dp;
    // ---- the near guard rail (1.25x): its posts every 175 px, and the beam and the band that never move
    d = "";
    for (i = 0; i < 13; i++) d += R(i * 175 - 6, 998, 12, 56);
    A.fgPosts = d;
    A.fg = [
      h("rect", { x: 0, y: 1008, width: 1920, height: 28, fill: D.fgRail }),     // the beam: two ridges, each catching the light along its top
      F(D.fgRailLit, R(0, 1008, 1920, 3.5) + R(0, 1023, 1920, 3)),
      h("rect", { x: 0, y: 1046, width: 1920, height: 34, fill: D.fgBand }),     // the deck's outer edge, framing the foot of the picture
      F(D.fgEdge, R(0, 1046, 1920, 4))
    ];

    // ---- what repeats every 2700 px, behind the trucks (local x: 0 is the left face of the gantry's far column)
    var JOINTS = [-1200, -300, 600], LAMPS = [-1050, -450];
    var jSlit = "", wShade = "", wBody = "", wLit = "", lPole = "", lLit = "", lDark = "", lLens = "";
    JOINTS.forEach(function (x) {
      jSlit += R(x - 2, RY, 4, SY - RY);
      wShade += R(x - 5, PT, 10, RY - PT) + R(x - 1.5, KY + 3, 3, 1080 - KY - 3);   // the joint's cover plate on the parapet, and the joint in the kerb
    });
    var plinth = function (x0, x1, top) {
      wBody += R(x0, top, x1 - x0, PT - top + 4); wLit += R(x0, top, x1 - x0, 4);
      wShade += R(x0 - 1.5, PT + 4, 3, RY - PT - 4) + R(x1 - 1.5, PT + 4, 3, RY - PT - 4);
    };
    plinth(-18, 46, 808);                                                        // under the gantry's far column
    LAMPS.forEach(function (x) {
      plinth(x - 22, x + 22, 814);
      // a lamp column: a tapered steel shaft on a sleeve and a flange, one swept arm, a flat LED head (off: it is day)
      lPole += P([[x - 5.5, 808], [x - 4, 556], [x + 4, 556], [x + 5.5, 808]]) + R(x - 8, 782, 16, 26)
        + "M" + (x - 4) + ",557C" + (x - 4) + ",528 " + (x + 12) + ",509 " + (x + 40) + ",509L" + (x + 86) + ",509L" + (x + 86) + ",517L" + (x + 40) + ",517C" + (x + 19) + ",517 " + (x + 4) + ",534 " + (x + 4) + ",557z";
      lLit += R(x - 8, 782, 16, 4) + R(x + 3, 786, 5, 22);
      lDark += R(x - 10, 808, 20, 6) + P([[x - 5.5, 782], [x - 4.05, 557], [x - 1.05, 557], [x - 2.5, 782]]) + R(x - 8, 786, 3, 22) + "M" + (x + 76) + ",504L" + (x + 128) + ",507Q" + (x + 135) + ",507.5 " + (x + 135) + ",513L" + (x + 135) + ",515L" + (x + 76) + ",520z";
      lLens += P([[x + 86, 519.4], [x + 131, 515.4], [x + 131, 518.6], [x + 86, 522.6]]);
    });

    // the gantry: the truss between its two columns
    var CT = 14, C0 = 468, C1 = C0 + 56, X0 = -12, X1 = 1226, FC1 = 28, NC0 = 1178;   // chord depth, the two chords' tops, the truss's ends, the columns' inner faces
    var hp = (NC0 - FC1) / 24, web = "M" + FC1 + "," + C1;
    for (i = 1; i <= 24; i++) web += "L" + n1(FC1 + i * hp) + "," + (i % 2 ? C0 + CT : C1);
    var BA = { x: 150, y: C0 - 52, w: 450, hh: 218 }, BB = { x: 700, y: C0 - 20, w: 310, hh: 140 };   // the two boards (a phone shows A whole, clear of the site's buttons)
    var rails = [[226, BA], [512, BA], [742, BB], [956, BB]];                    // the rails each board is bolted to; they show above and below it
    var truss = R(X0, C0, X1 - X0, CT) + R(X0, C1, X1 - X0, CT) + R(X0, C0 + CT, 10, C1 - C0 - CT) + R(X1 - 10, C0 + CT, 10, C1 - C0 - CT)
      + P([[FC1, C0 + 146], [FC1, C0 + 160], [118, C1 + CT], [104, C1 + CT]]) + P([[NC0, C0 + 146], [NC0, C0 + 160], [1088, C1 + CT], [1102, C1 + CT]]);   // and the two knee braces
    var lamps = "";
    rails.forEach(function (r) {
      var x = r[0], b = r[1], yb = b.y + b.hh + 12;
      truss += R(x, b.y - 12, 12, b.hh + 24);
      lamps += P([[x - 5, yb], [x + 17, yb], [x + 22, yb + 12], [x - 10, yb + 12]]);   // a floodlight at the rail's foot, seen from behind
    });
    var farCol = R(0, C0 - 8, 28, 808 - C0) + R(-3, C0 - 14, 34, 8) + R(-8, 800, 44, 8) + P([[-8, 800], [0, 800], [0, 772]]) + P([[28, 772], [28, 800], [36, 800]]);
    var chordStrip = function (dy) { return R(X0 + 1.25, C0 + dy, -2.5 - X0, 3.5) + R(29.25, C0 + dy, X1 - 30.5, 3.5) + R(X0 + 1.25, C1 + dy, -2.5 - X0, 3.5) + R(29.25, C1 + dy, X1 - 30.5, 3.5); };
    var arrow = function (cx) { var y = BA.y; return P([[cx, y + 76], [cx + 17, y + 111], [cx + 5.5, y + 105], [cx + 5.5, y + 198], [cx - 5.5, y + 198], [cx - 5.5, y + 105], [cx - 17, y + 111]]); };

    A.back = [
      F(D.roadEdge, jSlit),
      F(D.walk, wBody), F(D.walkLit, wLit), F(D.walkShade, wShade),
      F(D.pole, lPole), F(D.poleLit, lLit), F(D.poleDark, lDark), F(D.lampLens, lLens),
      h("path", { d: web, fill: "none", stroke: ink, strokeWidth: 10.5, strokeLinejoin: "round" }),
      h("path", { d: web, fill: "none", stroke: D.expSteel, strokeWidth: 5.5, strokeLinejoin: "round" }),
      FO(D.expSteel, truss, 2.5),
      FO(D.expSteel, farCol, 2.5),
      F(D.expSteelLit, chordStrip(1.25) + R(20.75, C0 - 4.75, 6, 803.5 - C0)),
      F(D.expSteelShade, chordStrip(CT - 4.75) + R(1.25, C0 - 4.75, 7, 803.5 - C0)),
      FO(D.expSteelShade, lamps, 2.2),
      // the boards: green, a white line inside the edge, white lettering
      FO(D.sign, RR(BA.x, BA.y, BA.w, BA.hh, 12) + RR(BB.x, BB.y, BB.w, BB.hh, 12), 3),
      h("path", { d: RR(BA.x + 8, BA.y + 8, BA.w - 16, BA.hh - 16, 6) + RR(BB.x + 8, BB.y + 8, BB.w - 16, BB.hh - 16, 6), fill: "none", stroke: COLORS.white, strokeWidth: 3.5 }),
      F(COLORS.white, R(174, BA.y + 55, 402, 3.5) + arrow(510) + arrow(558)),
      h("rect", { x: 722, y: BB.y + 22, width: 9, height: 96, rx: 4.5, fill: COLORS.verm }),
      T(176, BA.y + 43, 28, 800, FONTS.jp, 2, "関越自動車道"),
      T(575, BA.y + 42, 17, 700, FONTS.lat, 2.2, "KAN-ETSU EXPWY", "end"),
      T(177, BA.y + 135, 58, 800, FONTS.jp, 6, "新潟"),
      T(180, BA.y + 177, 23, 700, FONTS.lat, 1, "Niigata"),
      T(335, BA.y + 135, 58, 800, FONTS.jp, 6, "前橋"),
      T(338, BA.y + 177, 23, 700, FONTS.lat, 1, "Maebashi"),
      T(746, BB.y + 75, 50, 800, FONTS.jp, 2, "板橋 出口"),
      T(748, BB.y + 113, 20, 700, FONTS.lat, 2.6, "ITABASHI EXIT")
    ];

    /* ---- in front of the trucks: the gantry's near column, on the kerb. Below the trucks' wheels it wears a
       dark painted jacket with a flared foot (the same dark steel as the guard rail): the site's white caption
       and its progress track lie over that stretch, and a pale column passing behind them made them hard to read. */
    var seg = function (x, w) { return R(x, C0 - 4.75, w, 703.5 - C0) + R(x, 713.25, w, 195); };
    A.front = [
      FO(D.expSteel, R(1178, C0 - 8, 36, 922 - C0) + R(1175, C0 - 14, 42, 8) + R(1173, 700, 46, 12), 2.5),
      F(D.expSteelLit, seg(1205.75, 7)),
      F(D.expSteelShade, seg(1179.25, 9)),
      FO(D.fgRail, P([[1173, 908], [1219, 908], [1219, 958], [1230, 994], [1230, 1004], [1162, 1004], [1162, 994], [1173, 958]]), 2.5),
      F(D.fgRailLit, R(1174.25, 909.25, 43.5, 4) + R(1210, 913.25, 5, 43) + RR(1189, 926, 13, 28, 2))   // its top edge and sunny side; the hand-hole cover
    ];
    return _expArt = A;
  }
  function sceneTransit(frame) {
    // (round 11) The hold begins at this scene's frame 55 (the player's entrance ends at master frame 475, and this
    // scene starts at 420). It sets off at the entrance's pace and settles to its own in a second and a half, so
    // the road, the skyline, the wheels and the sky no longer lose a sixth of their speed in one frame.
    frame = holdSettle(frame, 55, 45);
    var fps = FPS, time = frame / fps;
    // the seam from scene 02: `ahead` is how far the camera still has to come before it rides with the convoy.
    // The road's scroll is that much short of its steady 9 px a frame, so once the camera has landed the
    // scene is exactly the picture it always was at that moment (the clouds were composed against it).
    var SPEED = 9, ahead = seam23X(SEAM23.m1) - seam23X(TRANSIT_START + frame), scroll = frame * SPEED - ahead;
    var titleEnter = clamp01((frame - 10) / 36);
    var convoyIn = interpolate(frame, [T_TRANSIT.convoyIn[0], T_TRANSIT.convoyIn[1]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    var cardEnter = spring({ frame: frame - T_TRANSIT.cardIn, fps: fps, config: { damping: 13, mass: 0.9 } });
    var chartK = clamp01((frame - T_TRANSIT.chartSweep[0]) / (T_TRANSIT.chartSweep[1] - T_TRANSIT.chartSweep[0]));
    var cardBob = Math.sin(time * 1.1) * 5;
    var city = cityTransit();
    var TILE = 7000, GTILE = 2700;
    var wrap = function (v, tile) { return -(((v % tile) + tile) % tile); };
    // the expressway: where the gantry's local x 0 stands on the stage (the first of its two copies), and the
    // phases of what repeats on a short period
    var XW = expresswayArt(), xg = wrap(scroll + 2030, GTILE) + GTILE - 1300;
    var xPar = "translate(" + ((((xg % 150) + 150) % 150) - 150).toFixed(2) + ", 0)";
    var xFg = "translate(" + (-((((scroll * 1.25) % 175) + 175) % 175)).toFixed(2) + ", 0)";
    var convoy = [{ x: 120, scale: 1.8, lag: 0 }, { x: 620, scale: 1.88, lag: 8 }, { x: 1120, scale: 1.8, lag: 16 }, { x: 1600, scale: 1.72, lag: 24 }];
    return h("div", { style: { position: "absolute", inset: 0, background: "#eaf5fc", overflow: "hidden" } },
      h("div", { style: { position: "absolute", inset: 0, background: DAY.sky } }),
      h("svg", { width: 1920, height: 1080, viewBox: "0 0 1920 1080", xmlns: "http://www.w3.org/2000/svg", style: { position: "absolute", inset: 0 } },
        h("defs", null, HazeDef("tHazeFar", CITY_HAZE[0][0]), HazeDef("tHazeNear", CITY_HAZE[1][0]), GlowDef("tSun", DAY.sunGlow, 0.5)),
        SkyAir(),
        LightShafts({ cx: 1795, cy: 88, time: time }),
        SkySun({ cx: 1795, cy: 88, time: time, gid: "tSun" }),
        // the same sky as scenes 01 and 02: one wind, with the road's scroll on top of it as a small parallax
        CloudField(SKY_TRANSIT.far, 0, time, scroll * 0.012),
        CloudField(SKY_TRANSIT.near, 1, time, scroll * 0.035),
        RangeOver({ x: -200, baseY: ROAD_Y, s: 0.95 },
          FujiMountain({ cx: 440, baseY: 742, w: 1480, ht: 596 })
        ),
        [0, 1].map(function (rep) {
          var off = wrap(scroll * 0.18, CITY_TILE) + rep * CITY_TILE;
          return h("g", { transform: "translate(" + off + ", 0)" }, CityRow(city.farBack, off), CityRow(city.far, off));
        }),
        CityCranes(city.far, time, -scroll * 0.18, CITY_TILE),
        CityHaze("tHazeFar", ROAD_Y, 0),
        [0, 1].map(function (rep) {
          var off = wrap(scroll * 0.42, CITY_TILE) + rep * CITY_TILE;
          return h("g", { transform: "translate(" + off + ", 0)" }, CityRow(city.nearBack, off), CityRow(city.near, off));
        }),
        CityCranes(city.nearBack, time, -scroll * 0.42, CITY_TILE), CityLights(city.lights, time, -scroll * 0.42, CITY_TILE),
        CityHaze("tHazeNear", ROAD_Y, 1),
        DayBirds({ set: "t", time: time, shift: scroll * 0.05 }),
        (function () {
          var px = ((time * 38) % 2640) - 360;
          var pb = Math.sin(time * 0.85) * 5;
          return h("g", { transform: "translate(" + px + ", " + (148 + pb) + ")", opacity: 0.92 },
            h("line", { x1: -150, y1: -11, x2: -46, y2: -11, stroke: "rgba(255,255,255,0.5)", strokeWidth: 3, strokeLinecap: "round" }),
            h("line", { x1: -196, y1: -8, x2: -142, y2: -8, stroke: "rgba(255,255,255,0.28)", strokeWidth: 2, strokeLinecap: "round" }),
            h("g", { transform: "scale(0.34)" }, JetPlane({ x: 0, y: 0, rot: 0, gear: 0, opacity: 0.96 })));
        })(),
        FloatingParticles({ seed: "transit", x: 60, y: 240, width: 1800, height: 560, time: time, count: 28, baseOpacity: 0.42 }),
        XW.deck,
        h("path", { d: XW.parJoints, fill: DAY.walkShade, transform: xPar }),
        h("path", { d: XW.railPosts, fill: DAY.poleDark, transform: xPar }),
        // the lane line is the route line (see DAY.routeLine)
        h("line", { x1: -180, y1: ROAD_Y + 51, x2: 2100, y2: ROAD_Y + 51, stroke: DAY.routeLine, strokeWidth: 6, strokeDasharray: "72 108", strokeDashoffset: (scroll % 180).toFixed(2) }),
        [0, 1].map(function (rep) { return h("g", { transform: "translate(" + (xg + rep * GTILE).toFixed(2) + ", 0)" }, XW.back); }),
        convoy.map(function (c, i) {
          var ex = c.x + ahead;
          var drift = Math.sin(time * 0.5 + i * 1.4) * 12;
          // the trucks keep their own steady speed: while the camera is catching them up they are simply
          // ahead of it on the road, and once it rides with them only their slow drift is left to pitch on
          var m = truckMotion(function (f) { return c.x + Math.sin(f / fps * 0.5 + i * 1.4) * 12; }, frame);
          return Truck({ x: ex + drift, y: ROAD_Y + 18, scale: c.scale, distance: scroll, bob: Math.sin((frame - c.lag) * 0.9) * 1.5, opacity: 1, moving: true, pitch: m.pitch, run: 1 });
        }),
        [0, 1].map(function (rep) { return h("g", { transform: "translate(" + (xg + rep * GTILE).toFixed(2) + ", 0)" }, XW.front); }),
        h("path", { d: XW.fgPosts, fill: DAY.fgRail, transform: xFg }),
        XW.fg
      ),
      SceneTitle({ no: CONTENT.scenes.transit.no, heading: CONTENT.scenes.transit.heading, enter: titleEnter }),
      SceneCaption({ x: 1170, y: 152, width: 680, eyebrow: "ON-TIME OPERATIONS", text: "関東一円から新潟へ、毎日定時で。", enter: cardEnter, bob: cardBob }),
      Vignette({ opacity: 0.26 })
    );
  }

  /* ---- Airport + jet for the finale: lands from the left, departs to the right ---- */
  /* The airliner, round 4 (2026-11-15): drawn again from a blank page.
     A twin-engined narrow-body in one side elevation, facing right, about 224 px from nose to tail.
     Local units are stage px: +x toward the nose, y down, the tyres stand on y 0 when the plane rests on
     its gear, x 0 is the main gear. Unbranded, our own livery: a cool white fuselage that shades into
     periwinkle, a quiet blue belly, a blue fin and tail cone with one pale band, blue winglets. No
     lettering, no logo, none of Sanpou's colours.
     Back to front: the nose gear and its door, the main gear, the body (fin, fuselage, livery, windows,
     doors, glazing, the wing root fairing, the tailplane), the flaps and their track fairings (they slide
     out from under the wing), the wing, the spoilers, the pylon and the engine.
     What moves, all on the props (nothing here reads the clock):
       ext, nose   how far each leg hangs below its resting length (5 = hanging free, below 0 = squatting)
       tilt        the main bogie's angle to the ground (it hangs tail-low in the air)
       mainFold    0..1: the main legs swing inward into the belly, so from the side they shorten and the
                   wheels turn flat; noseFold 0..1: the nose leg swings forward into its bay; door: its door
       flap        0..1: the flaps run aft and down; spoil 0..1: the spoilers stand up; lamp: the strobe
     The static art is built once and shared by both slots and by scene 03's far-off jet. */
  DAY.planeBody = "#fbfcfe";        // the fuselage: cool white
  DAY.planeBodyShade = "#cfdaee";   // ... turned under, away from the sun (periwinkle)
  DAY.planeBelly = "#7c99c6";       // the belly and the wing root fairing: quiet blue paint
  DAY.planeTail = "#3d68a6";        // the fin, the tail cone, the winglet: the livery's one blue
  DAY.planeTailShade = "#2f548b";
  DAY.planeTailBand = "#93b8e4";    // the pale band across the fin and the tail cone
  DAY.planeWing = "#e3eaf5";        // the wing's upper surface, the tailplane
  DAY.planeWingLit = "#ffffff";     // leading edges in the sun, a spoiler standing up
  DAY.planeWingShade = "#b2c2dd";   // flaps let down, the wing root under the fuselage, the pylon
  DAY.planeSeam = "#a5b5d1";        // panel seams on white
  DAY.planeMetal = "#a9b7cd";       // the engine's lip and exhaust, gear legs, wheel hubs
  DAY.planeMetalLit = "#e1e8f1";
  DAY.planeMetalShade = "#687a9b";
  DAY.planeGlass = "#27395d";       // cabin windows, cockpit glazing
  DAY.planeGlassSky = "#7ea3d6";    // the sky across the top of the cockpit glazing
  DAY.planeTyre = "#18233a";
  DAY.planeLamp = "#b9cdea";        // the strobe's lens at rest (its flash is white)
  DAY.planeSmoke = "#f3f6fb";       // tyre smoke
  DAY.planeSmokeShade = "#d2dcec";
  DAY.planeShadow = "#0a1424";      // the contact shadow on the runway (drawn at low opacity)

  // the spoilers: each [hinge line x0, y0, x1, y1]; the panel reaches 4.6 px aft of it when it lies flat
  var PLANE_SPOIL = [[2.9, -28.4, 0.9, -24.2], [-1.9, -22.2, -15.9, -15.6]];
  var _planeArt = null;
  function planeArt() {
    if (_planeArt) return _planeArt;
    var D = DAY, ink = COLORS.ink, i, d;
    var n2 = function (v) { return Math.round(v * 100) / 100; };
    var rd = function (x, y, w, hh, r) {
      if (!r) return "M" + x + "," + y + "h" + w + "v" + hh + "h" + (-w) + "z";
      var c = "a" + r + "," + r + " 0 0 1 ";
      return "M" + n2(x + r) + "," + y + "h" + n2(w - 2 * r) + c + r + "," + r + "v" + n2(hh - 2 * r) + c + (-r) + "," + r + "h" + n2(2 * r - w) + c + (-r) + "," + (-r) + "v" + n2(2 * r - hh) + c + r + "," + (-r) + "z";
    };
    var F = function (fill, dd) { return h("path", { d: dd, fill: fill }); };
    var FO = function (fill, dd, w) { return h("path", { d: dd, fill: fill, stroke: ink, strokeWidth: w || 1.8, strokeLinejoin: "round" }); };
    var O = function (dd, w, col) { return h("path", { d: dd, fill: "none", stroke: col || ink, strokeWidth: w || 1.8, strokeLinejoin: "round", strokeLinecap: "round" }); };
    var A = {};

    /* ---- the body ---- */
    var FUS = "M84,-24 C98,-24 112,-26.5 117.2,-33 Q118.6,-35.2 117.4,-37.4 C113,-43 104,-47.8 95,-49.8 C91,-50.6 87,-51 82,-51 L-66,-51 L-99,-47.6 Q-106.5,-46.8 -106.5,-44.6 Q-106.5,-42.6 -101,-41.6 C-84,-38.4 -68,-24 -48,-24 Z";
    var FIN = "M-42,-50 Q-55,-51 -60.5,-55.6 L-91.4,-85.6 Q-93.8,-88 -97.4,-88 L-104,-88 Q-108.4,-88 -107.8,-83.8 L-99.5,-46.5 L-60,-46.5 Z";
    var win = "";
    for (i = 0; i < 11; i++) win += rd(n2(59 - 10.2 * i), -43.7, 5, 6.2, 1.8);
    A.body = h("g", null,
      // the fin: blue, one pale band from its root to its tip, the rudder's hinge line
      F(D.planeTail, FIN),
      F(D.planeTailBand, "M-64.8,-51 L-70.8,-51 L-107.3,-86.5 L-105.5,-87.7 L-102.9,-88 Z"),
      O("M-87.6,-50 L-102.8,-86.8", 1.3, D.planeTailShade),
      O(FIN, 1.8),
      FO(D.planeBodyShade, "M27,-50 L33,-50 L30.4,-55.4 L27.6,-55.4 Z", 1.2),                       // a blade aerial on the crown
      // the fuselage: white, its lower third in shade, the belly painted blue
      F(D.planeBody, FUS),
      F(D.planeBodyShade, "M117.2,-33 C112,-26.5 98,-24 84,-24 L-48,-24 C-58,-24 -67,-27.6 -75.6,-31.6 L-79,-36 C-70,-33.6 -62,-33.2 -54,-33.2 L92,-33.2 C103,-33.2 111,-33.1 117.2,-33 Z"),
      F(D.planeBelly, "M106,-26.4 C100,-24.8 92,-24 84,-24 L-48,-24 C-58,-24 -67,-27.6 -75.6,-31.6 L-77.4,-34 C-68,-29.6 -60,-28.4 -52,-28.4 L88,-28.4 C95,-28.4 101,-27.8 106,-26.4 Z"),
      // the livery: the tail cone in the fin's blue, cut on a slant, one pale band ahead of the cut
      F(D.planeTail, "M-54,-51 L-66,-51 L-99,-47.6 Q-106.5,-46.8 -106.5,-44.6 Q-106.5,-42.6 -101,-41.6 C-92.5,-40 -84.3,-35.6 -75.6,-31.6 Z"),
      F(D.planeTailShade, "M-101,-41.6 C-92.5,-40 -84.3,-35.6 -75.6,-31.6 L-71.8,-35.2 C-80,-39 -89,-42.6 -100,-44.8 Z"),
      F(D.planeTailBand, "M-50,-51 L-44.5,-51 L-68.2,-28.5 L-72.2,-30.1 Z"),
      F(D.planeGlass, win + rd(72.4, -43.6, 3.2, 4.2, 1) + rd(-78.4, -44.4, 3.2, 3.8, 1)),          // cabin windows, the windows in the two doors
      O(rd(70, -46.8, 8, 16.5, 2.4), 1.4, D.planeSeam),                                             // the forward door
      O(rd(-80.5, -46.6, 7.5, 12, 2.2), 1.4, D.planeTailBand),                                      // the aft door, on the blue
      // the cockpit glazing: windscreen and side window, the sky across its top, the post between them
      F(D.planeGlass, "M110.4,-41.4 L104.6,-45.2 L93.6,-45.2 Q92,-45.2 92,-43.6 L92,-41.2 Q92,-39.6 93.6,-39.6 L108.2,-39.6 Q110.9,-39.6 110.4,-41.4 Z"),
      F(D.planeGlassSky, "M104.6,-45.2 L93.6,-45.2 Q92,-45.2 92,-43.6 L92,-43 L107.9,-43 Z"),
      O("M101.2,-45.2 L102.6,-39.6", 1.5, D.planeBody),
      O(FUS, 1.8),
      F(D.planeGlass, rd(-107.8, -46.3, 2.6, 3.4, 1.2)),                                            // the exhaust of the unit in the tail
      FO(D.planeBelly, "M58,-26 C52,-20.8 44,-20 34,-20 L-14,-20 C-22,-20 -28,-21.6 -32,-26 Z", 1.6),   // the wing root fairing: the main gear folds away behind it
      FO(D.planeWing, "M-82,-45 L-98,-45.3 L-113,-42.2 L-106,-40.6 Z", 1.5),                    // the tailplane and its elevator's hinge line
      O("M-93.6,-44.6 L-109,-41.7", 1.2, D.planeSeam),
      h("circle", { cx: -99, cy: -83.6, r: 2.1, fill: D.planeLamp })                                // the strobe on the fin
    );

    /* ---- the gear. Nose leg: its pivot is the group's origin, the leg hangs down +y ---- */
    A.noseLeg = [F(D.planeMetalShade, rd(-2.1, -1, 4.2, 12, 1)), h("circle", { cx: 2.7, cy: 7.4, r: 1.6, fill: D.planeMetalLit })];   // the cylinder; the taxi lamp
    A.noseWheels = [
      h("circle", { cx: 1.9, cy: 0, r: 4.6, fill: D.planeTyre }),                                   // the far wheel of the pair
      h("circle", { cx: 0, cy: 0, r: 4.6, fill: D.planeTyre }),
      h("circle", { cx: 0, cy: 0, r: 2, fill: D.planeMetal }),
      h("circle", { cx: 0, cy: 0, r: 0.9, fill: D.planeMetalShade })];
    A.noseDoor = h("path", { d: rd(76.5, 0, 11.5, 6, 1.2), fill: D.planeBodyShade, stroke: ink, strokeWidth: 1.2, strokeLinejoin: "round" });   // hinged on the belly line
    // main leg: the same (the wing hides its top); the bogie's pivot is its own origin
    A.mainLeg = [F(D.planeMetalShade, rd(-2.3, -1, 4.6, 10.5, 1)),
      h("path", { d: rd(2.3, 1.6, 3.8, 8, 1), fill: D.planeBodyShade, stroke: ink, strokeWidth: 1.1, strokeLinejoin: "round" })];   // the cylinder; the door that rides on the leg
    A.bogie = [
      F(D.planeMetalShade, rd(-8, -1.3, 16, 2.6, 1.3)),
      h("circle", { cx: -6.5, cy: 0, r: 5.6, fill: D.planeTyre }), h("circle", { cx: 6.5, cy: 0, r: 5.6, fill: D.planeTyre }),
      F(D.planeMetal, "M-8.9,0a2.4,2.4 0 1 0 4.8,0a2.4,2.4 0 1 0 -4.8,0M4.1,0a2.4,2.4 0 1 0 4.8,0a2.4,2.4 0 1 0 -4.8,0"),
      F(D.planeMetalShade, "M-7.5,0a1,1 0 1 0 2,0a1,1 0 1 0 -2,0M5.5,0a1,1 0 1 0 2,0a1,1 0 1 0 -2,0")];

    /* ---- the flaps and their track fairings: under the wing, they run aft and down together ---- */
    var pod = function (tx, ty) { return "M" + (tx + 4) + "," + n2(ty - 1.6) + "L" + n2(tx - 2.5) + "," + n2(ty - 1.6) + "Q" + (tx - 6) + "," + n2(ty - 1.1) + " " + n2(tx - 6.8) + "," + n2(ty + 0.5) + "Q" + n2(tx - 3.5) + "," + n2(ty + 1.9) + " " + (tx + 4) + "," + n2(ty + 1.8) + "Z"; };
    A.flaps = [
      F(D.planeMetalShade, pod(-9.5, -26.1) + pod(-17.1, -19.7) + pod(-24.7, -15.8)),
      FO(D.planeWingShade, "M-1,-29.2 L-4,-23.4 L-22.2,-14.8 L-27.7,-14.8 L-11,-23.4 L-8.2,-29.2 Z", 1.3)];

    /* ---- the wing: swept and tapered, its tip nearest to us; the wells the spoilers lie in; the winglet ---- */
    var WING = "M40,-30 L-24,-10.5 L-36,-10.5 L-11,-23.4 L-8,-30 Z";
    d = "";
    for (i = 0; i < PLANE_SPOIL.length; i++) { var s = PLANE_SPOIL[i]; d += "M" + s[0] + "," + s[1] + "L" + s[2] + "," + s[3] + "L" + n2(s[2] - 4.6) + "," + s[3] + "L" + n2(s[0] - 4.6) + "," + s[1] + "Z"; }
    A.wing = h("g", null,
      F(D.planeWing, WING),
      F(D.planeWingLit, "M40,-30 L-24,-10.5 L-28.6,-10.5 L32.5,-30 Z"),                                 // the leading edge in the sun
      F(D.planeWingShade, "M38,-30 L-8,-30 L-8.8,-27 L29.2,-27 Z" + d),                             // the fuselage's shade on the root; the spoiler wells
      O("M-1,-29.4 L-4,-23.4 L-22.2,-14.8 L-27.7,-14.8", 1.2, D.planeSeam),                         // where the flaps begin
      O(WING, 1.6),
      FO(D.planeTail, "M-24.6,-10.7 L-36.2,-10.7 L-46,-23.6 L-41.6,-24.4 Z", 1.5));                   // the winglet

    /* ---- the pylon and the engine, slung ahead of the wing ---- */
    var NAC = "M49.6,-17.6 Q50.2,-21 46,-21 L25,-21 Q17.5,-20.6 15,-18 L15,-8.6 Q17.5,-5.6 25,-5 L45.4,-5 Q49.8,-5 49.6,-8.8 Z";
    A.engine = h("g", { transform: "translate(6,0)" },
      FO(D.planeWingShade, "M42,-21 L25,-21 L18,-25 L30,-28.6 Z", 1.4),                           // the pylon
      F(D.planeMetalShade, "M9.5,-15.4 L4.2,-13.3 L9.5,-11.2 Z"),                                   // the exhaust: plug, then the core's nozzle
      FO(D.planeMetal, "M15.4,-17.8 L9.5,-16.2 L9.5,-10.4 L15.4,-8.8 Z", 1.2),
      F(D.planeBody, NAC),
      F(D.planeBodyShade, "M15,-11.6 L49.6,-11.6 L49.6,-8.8 Q49.8,-5 45.4,-5 L25,-5 Q17.5,-5.6 15,-8.6 Z"),
      F(D.planeMetal, "M45.6,-21 Q50.2,-21 49.6,-17.6 L49.6,-8.8 Q49.8,-5 45.6,-5 Z"),              // the intake lip: bare metal
      F(D.planeMetalLit, "M45.6,-21 Q50.2,-21 49.6,-17.6 L49.6,-15.4 L45.6,-15.4 Z"),
      F(D.planeSeam, rd(31.4, -20.6, 1.4, 15.4)),                                                   // where the cowl opens
      O(NAC, 1.6));

    /* ---- on the runway: the contact shadow, the tyre smoke (a burst, and the streak the wheels drag out) ---- */
    A.clip = h("clipPath", { id: "nPlaneRunway" }, h("rect", { x: 22, y: 960, width: 682, height: 36 }));
    A.shadowD = "M-104,0 H112 a2.6,2.6 0 0 1 0,5.2 H-104 a2.6,2.6 0 0 1 0,-5.2 Z";
    A.puff = [
      F(D.planeSmoke, "M-17,0 Q-19,-7 -12,-9.5 Q-13.5,-17 -5,-18.5 Q0.5,-23.5 6.5,-19 Q13.5,-19 13.5,-12 Q19.5,-9 16.5,0 Z"),
      F(D.planeSmokeShade, "M-17,0 Q-19,-7 -12,-9.5 Q-8.5,-4.6 -1,-5.6 Q5,-1.6 16.5,0 Z")];
    A.streak = [
      F(D.planeSmoke, "M0,0 Q-5,-5.6 -15,-4.8 Q-28,-7.4 -43,-3 Q-53,-2.6 -62,0 Z"),
      F(D.planeSmokeShade, "M0,0 Q-14,-2 -30,-1.8 Q-46,-1.2 -62,0 Z")];
    return _planeArt = A;
  }
  function planeSpoilD(sp) {
    var dx = -4.6 + 1.9 * sp, dy = -5.2 * sp, d = "", i, r = function (v) { return Math.round(v * 100) / 100; };
    for (i = 0; i < PLANE_SPOIL.length; i++) { var s = PLANE_SPOIL[i]; d += "M" + s[0] + "," + s[1] + "L" + s[2] + "," + s[3] + "L" + r(s[2] + dx) + "," + r(s[3] + dy) + "L" + r(s[0] + dx) + "," + r(s[1] + dy) + "Z"; }
    return d;
  }
  var _planeCruise = {};
  function JetPlane(p) {
    // scene 03's far-off jet asks for one fixed pose (gear up, clean): built once per opacity
    var fixed = p.mainFold == null && p.gear === 0 && !p.x && !p.y && !p.rot;
    if (fixed && _planeCruise[p.opacity]) return _planeCruise[p.opacity];
    var A = planeArt(), D = DAY, f = function (v) { return String(Math.round(v * 100) / 100); };
    var mainFold = p.mainFold == null ? 1 - (p.gear == null ? 1 : p.gear) : p.mainFold;
    var noseFold = p.noseFold == null ? mainFold : p.noseFold, door = p.door == null ? 1 - mainFold : p.door;
    var rot = p.rot || 0, ext = p.ext == null ? 5 : p.ext, nose = (p.nose == null ? 5 : p.nose) * (1 - noseFold);
    var flap = p.flap || 0, tilt = (p.tilt || 0) - rot, mc = Math.cos(mainFold * 1.536);            // folded: turned 88 degrees away from us
    var node = h("g", { transform: "translate(" + f(p.x) + "," + f(p.y) + ") rotate(" + f(rot) + ")", opacity: p.opacity == null ? 1 : p.opacity },
      h("g", { transform: "translate(82,-25) rotate(" + f(-108 * noseFold) + ")" },
        h("rect", { x: -1.4, y: 10, width: 2.8, height: f(Math.max(0.5, 10.4 + nose)), fill: D.planeMetalLit }),
        A.noseLeg,
        h("g", { transform: "translate(0," + f(20.4 + nose) + ")" }, A.noseWheels)),
      h("g", { transform: "translate(0,-24.4) scale(1," + f(door) + ")" }, A.noseDoor),
      h("g", { transform: "translate(0,-22.5) scale(1," + f(mc) + ")" },
        h("rect", { x: -1.5, y: 8.5, width: 3, height: f(Math.max(0.5, 8.4 + ext)), fill: D.planeMetalLit }),
        A.mainLeg,
        h("g", { transform: "translate(0," + f(16.9 + ext) + ") rotate(" + f(tilt) + ")" }, A.bogie)),
      A.body,
      h("circle", { cx: -99, cy: -83.6, r: 2.1, fill: "#ffffff", opacity: f(p.lamp || 0) }),
      h("g", { transform: "translate(" + f(-6.5 * flap) + "," + f(3 * flap) + ")" }, A.flaps),
      A.wing,
      h("path", { d: planeSpoilD(p.spoil || 0), fill: D.planeWingLit, stroke: D.planeSeam, strokeWidth: 1.1, strokeLinejoin: "round" }),
      A.engine
    );
    if (fixed) _planeCruise[p.opacity] = node;
    return node;
  }

  /* The flight: one 26 s cycle, every value a pure function of the clock.
       0     .. 5.1   final approach: the sink rate eases off in the flare, the nose comes up
       5.1            the main wheels touch at x 330 (aft pair first): the bogie levels, the legs squat past
                      their resting length and come back; the nose is lowered, not dropped
       5.1   .. 8.1   rollout to the stand at x 474: spoilers up, a long soft stop, the nose dips on the brakes
       8.1   .. 13.45 the hold: flaps come up to the take-off setting, then it stands lined up (rounds 12
                      and 13: the time the quicker departure saves is spent here, so the cycle is still
                      26 s and the plane is in front of Tokyo Tower at the moment of the cycle it always was)
       13.45 .. 15.5  the take-off roll: the nose rises, the legs stretch as the wing takes the weight
       15.49          the wheels leave the runway at x 554; the path bends up over PLANE.BLEND px into a
                      straight climb of slope PLANE.SLOPE (42.6 degrees), the pitch leading it a little
       15.9  .. 17.2  the gear folds away; 17.8 .. 19.9 the flaps run in
       15.5  .. 23.9  the climb, gathering speed all the way (see below): 92 px/s over the ground as the
                      wheels leave, 131 to 151 across a phone's open sky (18.9 .. 21.4), 154 in front of
                      Tokyo Tower's mast (x 1360, 21.7), and away: out by the top edge, up and to the
                      left of the sun, at 23.9
       23.9  .. 26    off the picture
     x is where the main gear stands; y is the body's origin (see planeArt).

     The path, round 5 (2026-11-15), unchanged. The plane used to climb at slope 0.56, which took it across
     the middle of Tokyo Tower's lattice (y 444 .. 552 at the Tower's x), drawn behind it: the lattice cut
     through the fuselage and the window line, and it read as a crash. No climb an airliner could fly
     from this runway clears the Tower's top (y 168; that takes 48 degrees), so the plane climbs steeply
     enough to pass the Tower where the Tower is thinnest, and it is drawn in FRONT of it (the plane has
     one slot, the last thing drawn in the scene), so nothing is ever drawn across it:
       the climb line is y = 963 - 0.92 (x - 646.5) for the body's origin (the wheels hang 5 px lower);
       at the Tower's axis the fuselage is at y 237 .. 274, the engine's underside at y 300 and the
       fin's tip at y 187: all of it on the banded mast and the needle (y 176 .. 335, 5 to 14 px wide),
       which it covers a piece at a time, the needle's tip showing above it all the while.
       Over the antenna drum (x 1348 .. 1372, its collar's top at y 333) the plane's lowest point is
       y 310, over the top deck (x 1336 .. 1384, roof at y 362) y 322: the drum, the deck and the
       lattice are never touched;
       after the Tower it leaves by the top edge at x 1630 .. 1740, up and to the left of the sun: its
       nearest point (the engine's underside) passes 77 px from the sun's centre, 20 px outside the halo.
     The ground part is as it was up to the wheels' lift-off, and the path is nowhere lower than the
     round 4 one (0.92 / 185 > 0.56 / 120), so everything that was composed under that line (the depot,
     the roofs, the windsock: nothing within 30 px under the wheels) is further below the plane.

     The speed along it, round 12 (2026-11-17). The owner: "it should be sped up based on its acceleration
     when it is departing from the runway, kind of like an actual plane flying". Round 6 had slowed the
     climb for the sake of a phone (a phone sees only x 955 .. 1553 of this scene, and its open sky is the
     band under the two buttons down to the roofs, left of the Tower): the plane reached 95 px/s on the
     runway, then SLOWED to a steady 74 over the ground, held that for nearly nine seconds, and only then
     gathered speed. Now its speed only ever rises, from the brakes coming off to the top of the picture:
       the roll: the thrust of PLANE.ACC px/s2 comes on over half a second, as it always did;
       from PLANE.EASE_AT s on (the nose is coming up) more and more of the push goes into height: over
       PLANE.EASE_IN s the acceleration over the ground eases to PLANE.CLIMB_A px/s2 and stays there
       up the climb, so the wheels leave at 92 px/s and it crosses a phone's sky at 131 to 151;
       from PLANE.SURGE_AT s on (it is in front of Tokyo Tower by then, above a phone's buttons) the
       acceleration rises to PLANE.SURGE_A px/s2 over PLANE.SURGE_IN s and it climbs away: 220 px/s
       as the last of it leaves the picture (23.9 s into the cycle), 252 when it is switched off, well
       above the top edge.
     Round 13 (2026-11-19), the owner on round 12: "the plane could accelerate just a bit faster than what
     we have". The push now eases a little later (EASE_AT 1.5, it was 1.2) and to more (CLIMB_A 8, it was
     6; SURGE_A 50, it was 45): 92 px/s as the wheels leave (85 in round 12), 131 to 151 across a phone's
     sky (112 to 129), 154 at the Tower (131).
     The fast part comes after a phone's band on purpose (`node tools/plane-visible.mjs round2` says how
     long the plane is seen there). The quicker the departure, the longer PLANE.HOLD (the plane stands
     lined up): the cycle is 26 s as before and the plane passes the Tower at the same moment of it, so a
     flock still crosses nine seconds ahead of it and the kite is at the far end of its circle when it
     comes by (BIRD_SETS.n.turn0).
     The pitch belongs to the place, not to the clock: it is read at the moment of the old climb at
     which the plane stood at this x (planeOldS), so the nose rises over the same stretch of runway and
     sky as before, the tail is as clear of the runway as it was, and ROT keeps its meaning. */
  // (LIFT is the old clock's lift-off, 2.03 s into the roll with its thrust held: it fixes where the wheels leave,
  // PLANE.LIFT_X, and the pitch's clock. The wheels now leave PLANE.LIFT_T s after the brakes come off.)
  var PLANE = { T: 26, TD: 5.1, ROLL: 3, HOLD: 5.35, LIFT: 2.03, OUT: 11.1, GY: 968, TDX: 330, STAND: 474, SLOPE: 0.92, BLEND: 185, ROT: 3.6, HANG: 5, NOSE_X: 82,
    ACC: 62, EASE_AT: 1.5, EASE_IN: 1.4, CLIMB_A: 8, SURGE_AT: 8.3, SURGE_IN: 2, SURGE_A: 50 };
  PLANE.CLIMB = Math.atan(PLANE.SLOPE) * 180 / Math.PI;                                             // the climb angle, degrees
  function planeSS(a, b, v) { var t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); }
  function planeRoll(s) { return PLANE.STAND + 62 * (s * s / 2 - 0.5 * s + 0.25 * (1 - Math.exp(-2 * s))); }   // thrust comes on over half a second, then holds
  PLANE.LIFT_X = planeRoll(PLANE.LIFT);
  // an acceleration of 1 px/s2 that comes on over W s (a smooth step): the distance it has added w s after it began
  function planeGain(w, W) { if (w <= 0) return 0; var u = w / W; return w < W ? W * W * (Math.pow(u, 4) / 4 - Math.pow(u, 5) / 10) : 0.15 * W * W + (w - W) * w / 2; }
  // where the main gear is, s seconds after the brakes come off (round 12: its speed only ever rises)
  function planeRun(s) {
    var P = PLANE;
    return P.STAND + P.ACC * (s * s / 2 - 0.5 * s + 0.25 * (1 - Math.exp(-2 * s)))
      - (P.ACC - P.CLIMB_A) * planeGain(s - P.EASE_AT, P.EASE_IN) + (P.SURGE_A - P.CLIMB_A) * planeGain(s - P.SURGE_AT, P.SURGE_IN);
  }
  // the old clock on the runway: the moment of the roll as it was (planeRoll) at which the gear stood at x
  function planeRollS(x) { var lo = 0, hi = PLANE.LIFT; for (var i = 0; i < 44; i++) { var m = (lo + hi) / 2; if (planeRoll(m) < x) lo = m; else hi = m; } return (lo + hi) / 2; }
  // the moment the wheels leave the runway: the gear reaches PLANE.LIFT_X, where the path begins to bend up
  PLANE.LIFT_T = (function () { var lo = 0, hi = 6; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (planeRun(m) < PLANE.LIFT_X) lo = m; else hi = m; } return (lo + hi) / 2; })();
  // the moment of the old climb (the roll's thrust kept all the way up) at which the gear stood at x
  function planeOldS(x) { return 0.5 + Math.sqrt(Math.max(0, 2 * (x - PLANE.STAND) / 62 - 0.25)); }
  var PLANE_AWAY = { on: false, x: -460, y: 820, rot: 0, ext: 5, tilt: -12, nose: 5, mainFold: 0, noseFold: 0, door: 1, flap: 1, spoil: 0, hgt: 400, t2: -1, lamp: 0, opacity: 0 };
  var _planeAt = { time: null, q: null };
  function planeAt(time) {
    if (_planeAt.time === time) return _planeAt.q;
    var P = PLANE, ss = planeSS, t = ((time % P.T) + P.T) % P.T, tg = t - P.TD, s = tg - P.ROLL - P.HOLD, z, zn;
    var bump = function (v, c, w) { v = (v - c) / w; return Math.exp(-v * v); };
    var q = { on: true, x: 0, y: 0, rot: 0, ext: P.HANG, tilt: -12, nose: P.HANG, mainFold: 0, noseFold: 0, door: 1, flap: 1, spoil: 0, hgt: 0, t2: -1, lamp: 0, opacity: 1 };
    var HANG_LOW = P.HANG + 6.5 * Math.sin(12 * Math.PI / 180);                                     // how far the aft tyres hang below the body's resting line
    if (tg < 0) {
      // final approach: constant ground speed; sink 26 px/s far out, 9 px/s at the wheels' touch
      var tau = -tg, w = tau / (tau + 0.8); w *= w;
      q.x = P.TDX - 120 * tau;
      q.hgt = 9 * tau + 17 * (tau - (1 - Math.exp(-tau))) + 2.4 * Math.sin(t * 1.9) * w;
      q.rot = -2.2 - 4.3 * Math.exp(-tau * tau / 0.81) + 0.55 * Math.sin(t * 1.3 + 1) * w;
      q.y = P.GY - q.hgt - HANG_LOW;
    } else if (s < 0) {
      // on the runway: z = how far the body stands above its resting height, a damped spring that starts
      // with the approach's sink rate; first the bogie levels, then the legs take it
      var u = Math.min(1, tg / P.ROLL);
      q.x = P.TDX + (P.STAND - P.TDX) * (1 - Math.pow(1 - u, 2.5));
      z = Math.exp(-2.2 * tg) * (HANG_LOW * Math.cos(8 * tg) + (2.2 * HANG_LOW - 9) / 8 * Math.sin(8 * tg));
      q.ext = Math.min(z, P.HANG);
      q.tilt = z > P.HANG ? -Math.asin(Math.min(1, (z - P.HANG) / 6.5)) * 180 / Math.PI : 0;
      q.y = P.GY - z;
      q.rot = -6.5 * (1 - ss(0.12, 1.3, tg))                                                        // the nose is flown down
        + 0.9 * bump(tg, 1.52, 0.26)                                                                // the nose leg takes the weight and gives
        + 0.42 * ss(1.25, 1.9, tg) * (1 - ss(P.ROLL - 0.55, P.ROLL + 0.05, tg))                     // nose-down on the brakes
        - 0.28 * bump(tg, P.ROLL + 0.22, 0.2);                                                      // and the rebound as it stops
      q.spoil = ss(0.12, 0.5, tg) * (1 - ss(2.4, 3.2, tg));
      q.flap = 1 - 0.55 * ss(P.ROLL + 0.1, P.ROLL + 1.3, tg);        // (over the 1.2 s they always took; the plane then stands lined up)
      q.t2 = tg;
      zn = z + P.NOSE_X * Math.sin(-q.rot * Math.PI / 180);
      q.nose = Math.max(-3, Math.min(P.HANG, zn));
    } else if (s < P.OUT) {
      q.x = planeRun(s);
      // the pitch: thrust lifts the nose a touch, the rotation (both exactly as they were), then it follows
      // the path up (slowly enough that the tail stays 18 px clear of the runway, as it did), overshoots a
      // little and settles on the climb angle. After lift-off it is read by the place (se), not the clock.
      // (round 12) se, the old clock, is read by the place on the runway too (planeRollS), so the nose comes up and
      // the body rises on its legs over the same stretch of runway as before, whatever the speed along it.
      // sg = the old clock for what follows lift-off by time (gear, flaps).
      var se = s < P.LIFT_T ? planeRollS(q.x) : P.LIFT + planeOldS(q.x) - planeOldS(P.LIFT_X), sg = s - P.LIFT_T + P.LIFT;
      // (round 11: the climb's slight weave and the lamp below are read on the plane's own cycle, t, like the rest
      // of its flight, so every cycle is the same flight and the finale is a loop; they used to be read on the
      // scene's clock, which made each cycle a little different from the last)
      q.rot = -0.45 * ss(0.1, 0.7, s) - 9.6 * ss(1.2, 2.25, se) - (P.CLIMB - 8.65) * ss(2.05, P.ROT, se) + 1.4 * ss(P.ROT, P.ROT + 1.1, se) + 0.3 * Math.sin(t * 0.9) * ss(4.3, 5.4, se);
      if (s < P.LIFT_T) {
        z = P.HANG * ss(1.2, 2, se);
        q.ext = z; q.tilt = 0; q.y = P.GY - z;
        zn = z + P.NOSE_X * Math.sin(-q.rot * Math.PI / 180);
        q.nose = Math.max(-3, Math.min(P.HANG, zn));
      } else {
        var dd = q.x - P.LIFT_X;
        q.hgt = dd < P.BLEND ? P.SLOPE * dd * dd / (2 * P.BLEND) : P.SLOPE * (dd - P.BLEND / 2);
        q.y = P.GY - P.HANG - q.hgt;
        q.tilt = -12 * ss(P.LIFT, P.LIFT + 0.5, sg);
      }
      q.noseFold = ss(2.4, 3.4, sg); q.mainFold = ss(2.55, 3.7, sg); q.door = 1 - ss(3.3, 3.75, sg);    // positive climb: gear up
      q.flap = 0.45 * (1 - ss(4.3, 6.4, sg));
    } else q = PLANE_AWAY;
    if (q.on) q.lamp = Math.pow(Math.max(0, Math.sin(t * 5.2)), 8);
    _planeAt.time = time; _planeAt.q = q;
    return q;
  }
  var _planeAway = null;
  function planeAway() { return _planeAway || (_planeAway = JetPlane(PLANE_AWAY)); }
  /* ---- The ground of scene 05, round 4 (2026-11-15): drawn again from a blank page ----
     Everything here is one straight-on side elevation in stage coordinates, standing in layers behind one
     another, back to front: the airport (the tower and its wing, the terminal, the apron and what stands on
     it, the runway seen edge-on, the verge), the Sanpou depot, the pavement and the road, the trucks. The
     airliner is drawn after all of it and is not ours to change; its wheels run on y 968 (PLANE.GY).

     What the plane decides (its body's swept envelope, measured from planeAt over a whole cycle):
       on approach it comes in over the left edge with its top at y 832 (x 0) to 880 (x 300) and rolls with
       its fin at y 880; after x 554 it climbs, its tail lowest. So the terminal's whole roofline and the
       tower's cab stand ABOVE the plane (the plane always passes in front of the terminal's glass, never
       across its roofline), the apron right of the terminal is kept low, the windsock stands right of the
       runway's end and under the climb, and the depot steps up to the right under the line
       y = 998 - 0.56 (x - 614), 30 px under the wheels.
     What a phone sees is only x 942..1601 (its camera drifts, so the left edge is anywhere from 942 to
     994), so the depot's name reads across a navy band at the top of the office (round 14, 2026-12-15: the
     owner found the name written downward odd), in 36 px type from x 1000 to 1162, right of the phone's
     furthest left edge, and CENTRED on the office (round 15: the owner found it sat to the right). So the
     office is placed for the phone: it runs from x 986 to 1176 (centre 1081), the band and the glazing are
     centred on it with equal margins, and the roof plant stands over its middle. The office is one wide
     block, the way a Japanese logistics centre carries its
     name; the narrow stair core that held the downward name is gone.
     What moves, each a pure function of the clock (nothing pops, the node list never changes shape):
       the windsock (fills and flaps with the wind's strength), the radar on the tower's roof (seen from the
       side: it narrows and widens), the tower's lamp, a baggage train crossing the apron (one way, it comes
       in off the left edge and leaves behind the depot), the shutter of the depot's second dock, the truck
       that stands there and pulls out onto the road (the next one comes in along the far lane to take its
       place), and the through traffic: the far lane runs right, the near lane left, one speed per lane. */
  DAY.airApron = "#aebdd3";        // the airport's concrete, seen edge-on: the apron
  DAY.airApronLit = "#cbd6e6";     // ... its far edge in the sun
  DAY.airApronShade = "#94a6c2";   // ... the contact shade under the terminal and the vehicles
  DAY.airVerge = "#8ea2bf";        // the strip between the runway and the public pavement
  DAY.airRunway = "#4f5d74";       // the runway: asphalt, cooler and paler than the road
  DAY.airRunwayLit = "#6c7b93";    // ... its far edge
  DAY.airMark = "#dde5f0";         // runway paint (a worn white: the site's caption is read over it)
  DAY.airLamp = "#ffe6a3";         // runway edge lights
  DAY.airSteel = "#6f84a6";        // masts, stems, the legs of the jet bridges
  DAY.airWall = "#d9e1ee";         // the control tower and its wing: pale concrete
  DAY.airWallLit = "#f3f6fa";      // ... the side the sun is on
  DAY.airWallShade = "#b1bfd7";    // ... the side away from it, and under the cab
  DAY.airDeck = "#566d96";         // the cab's deck, window bands of the wing
  DAY.airDeckLit = "#8da3c6";
  DAY.airCab = "#2b406c";          // the control cab's tinted glass
  DAY.airCabSky = "#5c84bf";       // ... the sky across its upper half
  DAY.airCabHi = "#b3cdee";        // ... one reflection
  DAY.airCabShade = "#1f3157";     // ... under the roof's overhang
  DAY.airRoof = "#e9eef6";         // roofs: pale aluminium
  DAY.airRoofLit = "#ffffff";
  DAY.airRoofShade = "#b7c5dc";    // soffits
  DAY.airGlass = "#b0caec";        // the terminal's curtain wall, reflecting the sky
  DAY.airGlassHi = "#dce9f8";
  DAY.airGlassDeep = "#7f9fcc";    // the lower storey, where one sees in
  DAY.airGlassShade = "#90aed8";   // glass under the eave
  DAY.airPier = "#dfe6f1";         // piers and transoms: pale aluminium
  DAY.airPierShade = "#b4c2d9";
  DAY.airBase = "#7a8fb3";         // the terminal's base course
  DAY.airBaseLit = "#a0b3cf";
  DAY.airBaseDark = "#4a5f86";     // doors, openings, dark trim
  DAY.airGse = "#f1f4f9";          // ground vehicles: white
  DAY.airGseShade = "#c9d4e4";
  DAY.airGseDark = "#40506c";      // their chassis

  /* the little trucks' timetable (seconds on the finale's clock, stage px), on the finale's loop (round 11):
     far lane, running right at V px/s; near lane, running left at VN. A truck stands at the depot's second
     dock (its rear at X1), pulls out at T0 and joins the far lane; the next one comes in along the far lane
     and stops there GAP s later, and pulls out in its turn one loop (C s) after the first. Two trucks take
     turns, each on a round of two loops. One through truck runs between them, once a loop: 450 px behind
     the one that left, 450 px ahead of the one coming. The near lane's two trucks come round once a loop.
     (Until round 11 the timetable ran on 38 s, which does not go into the loop's 52. The first round, the
     one in the film as it was approved, is the same as it was: the first truck leaves at T0, the next
     stands there 18 s later, and the through truck and the near lane's first truck are where they were.
     The near lane's second truck is the one that came in at the right edge 41.8 s into the film, on its
     way into a phone's view: it is on that phase now. For the finale's first six seconds it used to be
     another lap of the same truck, down at the left under the caption's dark band and outside a phone's
     view; that lap is gone.) */
  var MINI = { V: 60, VN: 66, X0: 812, X1: 946, YS: 1011, SS: 0.82, YL: 1029, SL: 0.86, YN: 1050, T0: 14.2, C: LOOP, GAP: 18 };
  function miniRamp(w) { var k = Math.min(1, w / 3); return w < 3 ? MINI.V * 3 * (k * k * k - k * k * k * k / 2) : MINI.V * (w - 1.5); }   // px covered w seconds after a standing start
  function depotTruckAt(time, k) {
    var M = MINI, P = 2 * M.C, u = (((time - M.T0 - M.C * k) % P) + P) % P, d = 0, x = M.X1, pitch = 0, q;
    if (u < 20) {                                   // away: it squats as it pulls out, joins the lane and leaves by the right edge
      d = miniRamp(u); x = M.X1 + d;
      if (u < 3) { q = u / 3; pitch = -1.1 * 4 * q * (1 - q); }
    } else {
      var w = M.C + M.GAP - u;                      // seconds until it stands at the dock again
      if (w > 19) { d = 2000; x = -400; }           // waiting off the picture
      else if (w > 0) { d = miniRamp(w); x = M.X1 - d; if (w < 3) { q = w / 3; pitch = 0.9 * 4 * q * (1 - q); } }
      else pitch = -0.3 * Math.exp(3.2 * w) * Math.sin(-9 * w);   // it rocks back once and is still
    }
    var m = clamp01((d - 12) / 150); m = m * m * (3 - 2 * m);
    return { x: x, y: M.YS + (M.YL - M.YS) * m, s: M.SS + (M.SL - M.SS) * m, pitch: pitch };
  }
  // the shutter of the second dock: open while a truck stands there, down before it leaves
  function depotShutterAt(time) {
    var C = MINI.C, G = MINI.GAP, u = (((time - MINI.T0) % C) + C) % C, S = function (a, b) { var k = clamp01((u - a) / (b - a)); return k * k * k * (k * (6 * k - 15) + 10); };
    return S(G + 1, G + 3.2) - S(C - 3, C - 0.8);   // it goes up a second after the truck that has come in stands there, and comes down 3 s before that truck leaves
  }

  var _fgArt = null;
  function finaleGroundArt() {
    if (_fgArt) return _fgArt;
    var D = DAY, INK = COLORS.ink, A = {};
    function r1(v) { return Math.round(v * 10) / 10; }
    function R(x, y, w, hh) { return "M" + r1(x) + "," + r1(y) + "h" + r1(w) + "v" + r1(hh) + "h" + r1(-w) + "z"; }
    function RR(x, y, w, hh, r) {
      var c = "a" + r + "," + r + " 0 0 1 ";
      return "M" + r1(x + r) + "," + r1(y) + "h" + r1(w - 2 * r) + c + r + "," + r + "v" + r1(hh - 2 * r) + c + (-r) + "," + r + "h" + r1(2 * r - w) + c + (-r) + "," + (-r) + "v" + r1(2 * r - hh) + c + r + "," + (-r) + "z";
    }
    function C(cx, cy, r) { return "M" + r1(cx - r) + "," + r1(cy) + "a" + r + "," + r + " 0 1 0 " + r1(2 * r) + ",0a" + r + "," + r + " 0 1 0 " + r1(-2 * r) + ",0"; }
    function PG(pts) { return "M" + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join("L") + "Z"; }
    function F(list, fill, d) { list.push(h("path", { d: d, fill: fill })); }
    function FO(list, fill, d, w) { list.push(h("path", { d: d, fill: fill, stroke: INK, strokeWidth: w, strokeLinejoin: "round" })); }

    /* =================================== the airport =================================== */
    var a = [], AY = 946, RY = 968, VY = 982, GY = 1006;

    // ---- the ground, edge-on: apron, runway, verge
    F(a, D.airApron, R(0, AY, 760, VY - AY));
    F(a, D.airApronLit, R(0, AY, 760, 2.2));
    F(a, D.airVerge, R(0, VY, 760, GY - VY));

    // ---- the control tower's wing (it runs off the picture), then the shaft, the cab and what stands on its roof
    F(a, D.airWall, R(-4, 898, 128, 48) + R(62, 800, 28, 98));
    F(a, D.airWallLit, R(-4, 898, 66, 2.4) + R(90, 898, 34, 2.4) + R(84, 805, 6, 93));           // the wing's roof edge; the shaft's sunny side
    F(a, D.airWallShade, R(62, 800, 5.5, 98) + R(67.5, 800, 22.5, 5) + R(-4, 940, 128, 6));      // the shaft's far side, the shade under the collar; the wing's plinth
    F(a, D.airDeck, R(6, 910, 44, 13) + R(102, 910, 16, 13) + R(73, 824, 6, 13) + R(73, 853, 6, 13) + R(73, 880, 6, 13) + R(100, 928, 14, 18));   // the wing's windows, the stair slits, a door
    F(a, D.airDeckLit, PG([[20, 910], [27, 910], [22, 923], [15, 923]]) + PG([[40, 910], [43.5, 910], [38.5, 923], [35, 923]]));
    F(a, D.airWall, R(27.2, 910, 3.2, 13));                                                      // the window band's one mullion
    F(a, D.airWallShade, PG([[62, 800], [90, 800], [106, 782], [46, 782]]));                     // the collar under the deck, in its shade
    F(a, D.airDeck, R(30, 774, 92, 8.5));
    F(a, D.airDeckLit, R(30, 774, 92, 2.2));
    F(a, D.airCab, PG([[41, 774], [111, 774], [119, 738], [33, 738]]));                          // the cab: glass leaning out
    F(a, D.airCabSky, PG([[33, 738], [119, 738], [115.4, 754], [36.6, 754]]));
    F(a, D.airCabHi, PG([[102.5, 738], [112.5, 738], [107, 774], [97, 774]]) + PG([[62, 738], [66, 738], [62.4, 754], [58.4, 754]]));
    F(a, D.airCabShade, PG([[33, 738], [119, 738], [118.1, 742], [33.9, 742]]));
    F(a, D.airPier, PG([[52.9, 738], [56.1, 738], [60.1, 774], [56.9, 774]]) + PG([[74.4, 738], [77.6, 738], [77.6, 774], [74.4, 774]]) + PG([[95.9, 738], [99.1, 738], [95.1, 774], [91.9, 774]]));
    F(a, D.airRoof, R(26, 729, 100, 9));
    F(a, D.airRoofLit, R(26, 729, 100, 2.6));
    F(a, D.airRoofShade, R(26, 735.6, 100, 2.4) + R(58, 719, 30, 10));
    F(a, D.airRoof, R(58, 719, 30, 2.2));
    F(a, D.airSteel, R(71.4, 682, 3.2, 37) + R(102.4, 714, 3.2, 15) + R(67.5, 694, 11, 2.6));    // the mast and its yard, the radar's post
    a.push(h("circle", { cx: 73, cy: 679, r: 4.2, fill: D.towerLamp }));

    // ---- the terminal: one long roof rising to the right, the way the plane leaves; under it a curtain wall
    // of seven bold bays between piers, a transom, a base course; two jet bridges
    var TOP = [116, 828, 216, 772, 440, 750, 590, 766], BOT = [120, 832, 218, 784, 440, 762, 586, 771];
    function bz(P, t) { var u = 1 - t; return [u * u * u * P[0] + 3 * u * u * t * P[2] + 3 * u * t * t * P[4] + t * t * t * P[6], u * u * u * P[1] + 3 * u * u * t * P[3] + 3 * u * t * t * P[5] + t * t * t * P[7]]; }
    function yAt(P, x) { var lo = 0, hi = 1, m; for (var i = 0; i < 26; i++) { m = (lo + hi) / 2; if (bz(P, m)[0] < x) lo = m; else hi = m; } return bz(P, (lo + hi) / 2)[1]; }
    function line(P, x0, x1, dy) {      // the curve from x0 to x1 (either way) as points, moved down by dy
      var n = Math.max(2, Math.ceil(Math.abs(x1 - x0) / 9)), out = [];
      for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; out.push([x, yAt(P, x) + dy]); }
      return out;
    }
    var WX0 = 146, WX1 = 560, TR = 878, BASE = 922, NB = 7, BW = (WX1 - WX0) / NB, i, k;
    F(a, D.airPier, R(127, yAt(BOT, 129) - 2, 4, AY - yAt(BOT, 129) + 2) + R(577, yAt(BOT, 579) - 2, 4, AY - yAt(BOT, 579) + 2));   // the posts under the roof's two ends
    F(a, D.airGlass, PG([[WX0, TR]].concat(line(BOT, WX0, WX1, -3), [[WX1, TR]])));
    F(a, D.airGlassDeep, R(WX0, TR, WX1 - WX0, BASE - TR));
    (function () {
      // the sky in the glass: a few bold streaks, each inside its own bay
      var SPEC = [[], [[34, 12]], [], [[34, 6], [44, 11]], [], [[39, 10]], [[35, 15]]], d = "";
      SPEC.forEach(function (list, b) {
        list.forEach(function (s) {
          var xa = WX0 + b * BW, x0 = xa + s[0], x1 = x0 + s[1], y0 = yAt(BOT, x0), y1 = yAt(BOT, x1), lean = 0.27 * (TR - y0);
          d += PG([[x0, y0], [x1, y1], [x1 - lean, TR], [x0 - lean, TR]]);
        });
      });
      F(a, D.airGlassHi, d);
      F(a, D.airGlass, R(WX0, 900, WX1 - WX0, 3.2));                                             // the gallery's rail, seen through the lower glass
    })();
    F(a, D.airGlassShade, PG(line(BOT, WX0, WX1, 0).concat(line(BOT, WX1, WX0, 10))));           // the eave's shade on the glass
    (function () {
      var d = "", s = "";
      for (i = 0; i <= NB; i++) {
        var px = i === 0 ? WX0 : i === NB ? WX1 - 6 : WX0 + i * BW - 3, py = yAt(BOT, px + 3);
        d += R(px, py - 3, 6, BASE - py + 3); s += R(px, py, 6, 10);
      }
      F(a, D.airPier, d + R(WX0, TR, WX1 - WX0, 6));
      F(a, D.airPierShade, s + R(WX0, TR + 6, WX1 - WX0, 2.4));
    })();
    F(a, D.airBase, R(140, BASE, 426, AY - BASE));
    F(a, D.airBaseLit, R(140, BASE, 426, 2.4));
    F(a, D.airBaseDark, R(166, 929, 15, 17) + R(296, 927, 26, 19) + R(526, 929, 15, 17));        // doors onto the apron
    F(a, D.airApronShade, R(140, AY, 426, 3));
    F(a, D.airRoof, PG(line(TOP, 116, 590, 0).concat(line(BOT, 586, 120, 0))));
    F(a, D.airRoofLit, PG(line(TOP, 116, 590, 0).concat(line(TOP, 590, 116, 3.2))));
    F(a, D.airRoofShade, PG(line(BOT, 120, 586, -3).concat(line(BOT, 586, 120, 0))));
    [200, 404].forEach(function (rx) {
      // a jet bridge: the rotunda at the wall, the tunnel, the cab at its end, a leg on a wheeled bogie
      F(a, D.airGse, R(rx, 900, 14, 46) + R(rx + 14, 905, 50, 16) + RR(rx + 62, 901, 18, 25, 2));
      F(a, D.airRoofLit, R(rx + 14, 905, 48, 2));
      F(a, D.airGseShade, R(rx, 900, 3.6, 46) + R(rx + 14, 918.6, 48, 2.4) + R(rx - 2, 897, 18, 3.4));
      F(a, D.airDeck, R(rx + 19, 910, 40, 5) + R(rx + 66, 906, 10, 7));
      F(a, D.airGseDark, R(rx + 80, 904, 4, 20) + R(rx + 41, 939, 18, 3.6));
      F(a, D.airSteel, R(rx + 48, 921, 4, 18));
      F(a, D.truckTyre, C(rx + 45, 942.8, 3.1) + C(rx + 55, 942.8, 3.1));
    });

    // ---- the runway, seen edge-on like everything else: a strip, the paint as the camera sees it (the
    // threshold at each end, two touchdown marks, the aiming point where the wheels come down), its side line
    F(a, D.airRunway, R(22, RY, 682, VY - RY));
    F(a, D.airRunwayLit, R(22, RY, 682, 2));
    F(a, D.airMark, R(30, 971.2, 20, 4.6) + R(676, 971.2, 20, 4.6) + R(150, 971.2, 12, 4.6) + R(232, 971.2, 12, 4.6) + R(314, 971.2, 30, 4.6) + R(26, 977.6, 674, 3));
    (function () {
      var stem = "", lamp = "";
      for (i = 0; i < 8; i++) { var lx = 62 + i * 84; stem += R(lx - 1.5, 985, 3, 6); lamp += RR(lx - 3.6, 980, 7.2, 5.4, 2); }
      F(a, D.airSteel, stem); F(a, D.airLamp, lamp);                                            // edge lights on their stems, on the near side
    })();

    // ---- on the apron: a stair truck and a fuel bowser, parked (unbranded), in a row nearer the terminal
    // than the lane the baggage train runs in
    (function () {
      var Y = -4.6, sh = function (pts) { return pts.map(function (p) { return [p[0], p[1] + Y]; }); };
      F(a, D.airApronShade, R(310, 957.4 + Y, 46, 2.4) + R(596, 957.4 + Y, 50, 2.4));
      F(a, D.airGseDark, R(312, 950.6 + Y, 42, 3.6) + R(598, 950.6 + Y, 46, 3.6) + R(335.4, 931 + Y, 3.2, 20));
      F(a, D.airGse, RR(341, 938.6 + Y, 13, 12, 2) + PG(sh([[312, 950.6], [312, 946.4], [337, 926], [354, 926], [354, 930.6], [340, 930.6], [318.4, 950.6]])));
      F(a, D.airGseShade, PG(sh([[315.6, 950.6], [340.4, 930.6], [343.6, 930.6], [318.8, 950.6]])));
      F(a, D.airDeck, R(345, 941 + Y, 7, 4.6) + RR(631, 938.6 + Y, 13, 12, 2));
      F(a, D.airGse, RR(599, 936.6 + Y, 31, 14, 5));
      F(a, D.airRoofLit, R(604, 936.6 + Y, 21, 2.2));
      F(a, D.airGseShade, R(599, 943.6 + Y, 31, 3));
      F(a, D.airGlass, R(636, 941 + Y, 6.4, 4.6));
      F(a, D.truckTyre, C(320, 955.2 + Y, 3.5) + C(346, 955.2 + Y, 3.5) + C(606.5, 955.2 + Y, 3.5) + C(638, 955.2 + Y, 3.5));
    })();

    // ---- the windsock's mast, right of the runway's end and under the plane's climb
    F(a, D.airGseDark, R(723, 1002, 12, 4));
    F(a, D.airSteel, R(727.4, 942, 3.2, 61) + R(725, 942, 5.6, 14));
    A.airport = h("g", { "data-cache": "nAirport", "data-roof": "airport", "data-box": "0 672 762 336" }, a);

    // the baggage train, facing right: three carts and the tug. Local: its rear on the ground at 0,0
    (function () {
      var t = [], tyre = "", deck = "", white = "", blue = "";
      for (k = 0; k < 3; k++) {
        var cx = k * 20;
        deck += R(cx, -7.4, 16, 2.6) + R(cx + 16, -6.4, 4, 1.6);
        tyre += C(cx + 3.6, -2.4, 2.4) + C(cx + 12.4, -2.4, 2.4);
        if (k === 1) blue += RR(cx + 1, -15.4, 14, 8, 1.4); else white += RR(cx + 1, -15.4, 14, 8, 1.4);
      }
      F(t, D.airApronShade, R(-1, -1.2, 82, 2.4));
      F(t, D.airGseDark, deck + R(64, -16.6, 2.2, 7.4) + R(72.4, -16.6, 2.2, 7.4) + R(62.4, -18.4, 13.6, 2.4));
      F(t, D.airGse, white); F(t, D.airDeckLit, blue);
      F(t, D.whSafety, RR(60, -10, 20, 7.4, 2));
      F(t, D.truckTyre, tyre + C(65, -3, 3) + C(76, -3, 3));
      A.train = h("g", { "data-cache": "nBagTrain", "data-box": "-2 -20 84 22" }, t);
    })();

    /* =================================== the Sanpou depot ===================================
       Left to right: the dock hall (two docks under one slim canopy, the one vermilion fascia line), then the
       office, one wide block: the name band across its top, three ribbons of glazing, the staff entrances,
       and its roof plant at the right end. (Round 14: until then the office stepped up into a narrow stair
       core with the name written downward on it.) */
    var dp = [], HX0 = 752, HX1 = 986, HT = 928, OX1 = 1176, OT = 776, PX0 = 1057, PX1 = 1105, PT = 752;
    var SX = 993, SY = 784, SW = 176, SH = 50;                                                    // the name band: centred on the office, on the glazing's edges
    F(dp, INK, PG([[HX0 - 2, HT - 2], [HX1 - 2, HT - 2], [HX1 - 2, OT - 2], [PX0 - 2, OT - 2], [PX0 - 2, PT - 2], [PX1 + 2, PT - 2], [PX1 + 2, OT - 2], [OX1 + 2, OT - 2], [OX1 + 2, GY + 1.2], [HX0 - 2, GY + 1.2]]));
    F(dp, D.whWall, R(HX0, HT, HX1 - HX0, GY - HT) + R(HX1, OT, OX1 - HX1, GY - OT) + R(PX0, PT, PX1 - PX0, OT - PT));
    F(dp, D.whJoint, R(HX1, 873, OX1 - HX1, 2) + R(HX1, 915, OX1 - HX1, 2) + R(HX1, 961, OX1 - HX1, 2));                 // the office's floor lines
    F(dp, D.whWallShade,
      R(HX0, HT + 5, HX1 - HX0, 3) + R(HX1, OT + 5, OX1 - HX1, 3) + R(PX0, PT + 5, PX1 - PX0, 3)                                  // under the three copings
      + R(HX1 - 6, HT + 8, 6, GY - HT - 14)                                                                                      // beside the office, which stands proud of the hall
      + R(760, 967.5, 188, 4.5)                                                                                                  // under the dock canopy
      + R(SX, SY + SH, SW, 3.5) + R(1040, 967, 46, 3) + R(1112, 965.5, 34, 3));                                                  // under the name band, the entrance canopies
    F(dp, D.whTrim, R(HX0, HT, HX1 - HX0, 5) + R(HX1, OT, OX1 - HX1, 5) + R(PX0, PT, PX1 - PX0, 5)
      + R(758, 963, 192, 4.5) + R(1038, 963, 50, 4) + R(1110, 962, 38, 3.5));                                                    // copings; the canopies, seen edge-on
    F(dp, D.whTrimLit, R(HX0, HT, HX1 - HX0, 1.8) + R(HX1, OT, OX1 - HX1, 1.8) + R(PX0, PT, PX1 - PX0, 1.8) + R(758, 963, 192, 1.5) + R(1038, 963, 50, 1.4));
    F(dp, COLORS.verm, R(HX0, 937.5, HX1 - HX0, 4.5));                                                                             // the one vermilion line: the hall's fascia
    F(dp, D.parcelTapeShade, R(HX1 - 6, 937.5, 6, 4.5));                                                                           // ... where the office's shade falls on it
    F(dp, D.whBase, R(HX0, 1000, 770 - 3 - HX0, 6) + R(805, 1000, 96, 6) + R(939, 1000, 107, 6) + R(1080, 1000, 34, 6) + R(1144, 1000, OX1 - 1144, 6));
    F(dp, D.whBaseLit, R(HX0, 1000, 770 - 3 - HX0, 1.6) + R(805, 1000, 96, 1.6) + R(939, 1000, 107, 1.6) + R(1080, 1000, 34, 1.6) + R(1144, 1000, OX1 - 1144, 1.6));
    // the two docks: cool shade inside, stock on the floor, the sun lying on the floor; a navy portal, bumpers
    var DOCKS = [770, 904], DW = 32, DH = 32, DY = GY - DH;
    (function () {
      var inn = "", floor = "", stock = "", lit = "", deep = "", frame = "", rubber = "";
      DOCKS.forEach(function (dx, di) {
        inn += R(dx, DY, DW, DH); floor += R(dx, GY - 3.4, DW, 3.4); deep += R(dx, DY, DW, 6);
        var st = di ? [[3, 13, 12], [17, 12, 17], [18, 9, 8, 17]] : [[4, 12, 16], [18, 11, 11]];
        st.forEach(function (b) { var top = GY - 3.4 - b[2] - (b[3] || 0); stock += R(dx + b[0], top, b[1], b[2]); lit += R(dx + b[0], top, b[1], 2); });
        frame += R(dx - 3, DY - 2, 3, DH + 2) + R(dx + DW, DY - 2, 3, DH + 2) + R(dx - 5, DY - 6.5, DW + 10, 6.5);
        rubber += R(dx - 8, GY - 9.6, 4.4, 9) + R(dx + DW + 3.6, GY - 9.6, 4.4, 9);
      });
      F(dp, D.whIn, inn); F(dp, D.whFloorLit, floor); F(dp, D.whStock, stock); F(dp, D.whStockLit, lit);
      dp.push(h("path", { d: deep, fill: D.whInShade, opacity: 0.6 }));
      F(dp, D.whFrame, frame); F(dp, D.whRubber, rubber);
    })();
    // the office: three ribbons of glazing (six panes each, centred) under slim sun shades, a ground floor
    // window, the staff entrance, the roof plant's louvre
    (function () {
      var frame = "", glass = "", hi = "", blind = "", alu = "", aluLit = "", shade = "", inside = "";
      var HI = [[[1, 9, 5], [4, 4, 4]], [[0, 12, 4], [3, 8, 6], [5, 10, 5]], [[1, 13, 3], [2, 6, 7], [4, 11, 4]]];
      var BL = [[[2, 9], [5, 12]], [[1, 13], [4, 7]], [[3, 7], [5, 10]]];
      var IN = [[[0, 3, 7], [3, 13, 8]], [[2, 14, 9], [5, 4, 6]], [[1, 2, 6], [4, 4, 9]]];
      [844, 886, 928].forEach(function (y, fi) {
        frame += R(993, y, 176, 24);
        for (var k = 0; k < 6; k++) {
          var px = 996.25 + k * 28.75;
          glass += R(px, y + 3, 25.75, 18);
          HI[fi].forEach(function (s) { if (s[0] === k) hi += PG([[px + s[1], y + 3], [px + s[1] + s[2], y + 3], [px + s[1] + s[2] - 7, y + 21], [px + s[1] - 7, y + 21]]); });
          BL[fi].forEach(function (s) { if (s[0] === k) blind += R(px, y + 3, 25.75, s[1]); });
          IN[fi].forEach(function (s) { if (s[0] === k) inside += R(px + s[1], y + 21 - s[2], 9, s[2]); });
        }
        alu += R(990, y - 6, 182, 3.2) + R(990, y + 24, 182, 2.8);
        aluLit += R(990, y - 6, 182, 1.3);
        shade += R(992, y - 2.8, 178, 2.8) + R(992, y + 26.8, 178, 2.2);
      });
      frame += R(994, 973, 46, 24) + R(1046, 970, 34, 36) + R(1114, 968, 30, 38) + R(1063, 756, 36, 17);           // ground floor window, the two entrances, the roof plant's louvre
      glass += R(997, 976, 19, 18) + R(1019, 976, 18, 18) + R(1049, 973, 13, 33) + R(1064, 973, 13, 33) + R(1117, 971, 24, 35);
      hi += PG([[1006, 976], [1011, 976], [1005, 994], [1000, 994]]) + PG([[1055, 973], [1059, 973], [1052, 1006], [1049, 1006], [1049, 989]]) + PG([[1130, 971], [1136, 971], [1124, 1006], [1118, 1006]]);
      F(dp, D.whFrame, frame); F(dp, D.whGlass, glass); F(dp, D.whGlassIn, inside); F(dp, D.whGlassHi, hi);
      F(dp, D.whBlind, blind);
      F(dp, D.whWallShade, shade);
      F(dp, D.whAlu, alu + R(1066, 758.6, 30, 3) + R(1066, 763.6, 30, 3) + R(1066, 768.6, 30, 3));
      F(dp, D.whAluLit, aluLit);
    })();
    // the name band across the top of the office: navy, mounted proud of the wall, as on the warehouse of scene 02
    F(dp, D.whSign, R(SX, SY, SW, SH));
    F(dp, D.whSignLit, R(SX, SY, SW, 2));
    A.depot = h("g", { "data-cache": "nDepot", "data-roof": "depot", "data-box": "748 748 432 262" }, dp);
    A.name = h("text", { x: SX + SW / 2 + 3, y: 822.4, textAnchor: "middle", fontFamily: FONTS.jp, fontSize: 36, fontWeight: 800, fill: COLORS.paper, letterSpacing: 6, style: { textRendering: "geometricPrecision" } }, CONTENT.brand.nameJp);
    // the second dock's shutter, drawn closed with its top left corner at 0,0
    A.shutter = [
      h("path", { d: R(0, 0, DW, DH), fill: D.whShut }),
      h("path", { d: R(0, 8, DW, 2) + R(0, 16.5, DW, 2) + R(0, 25, DW, 2), fill: D.whShutLine }),
      h("path", { d: R(0, 0, DW, 3), fill: D.whShutShade }),
      h("path", { d: R(0, DH - 4.4, DW, 4.4), fill: D.whShutBar })
    ];
    A.clip = h("clipPath", { id: "nDepotDock" }, h("rect", { x: DOCKS[1], y: DY, width: DW, height: DH }));
    A.dock = { x: DOCKS[1], y: DY, lift: DH - 5 };

    /* =================================== the pavement and the road =================================== */
    var rd = [], dash = "";
    for (i = 0; i < 39; i++) dash += R(12 + i * 50, 1032.2, 26, 3.4);
    F(rd, D.walk, R(0, GY, 1920, 8));
    F(rd, D.walkLit, R(0, GY, 1920, 2));
    F(rd, D.curb, R(0, 1011.4, 1920, 2.6));
    F(rd, D.road, R(0, 1014, 1920, 40));
    F(rd, D.roadLine, R(0, 1016.6, 1920, 3) + R(0, 1049.4, 1920, 3));
    F(rd, D.routeLine, dash);                    // the centre line: the route line
    F(rd, D.roadEdge, R(0, 1054, 1920, 26));
    A.road = h("g", { "data-cache": "nRoad", "data-box": "0 1006 1920 74" }, rd);

    /* ---- the little truck: the truck of scenes 01-03 at a twentieth of the detail. A white box with the one
       vermilion stripe, a navy cab, two axles. No lettering at this size. Local: the box's rear top corner is
       0,0, the tyres stand on y 40, it is 90 long and faces right. ---- */
    var box = "M0,2 Q0,0 2,0 L58,0 Q60,0 60,2 L60,28 Q60,30 58,30 L2,30 Q0,30 0,28 Z";
    var shell = "M63.2,31 L63.2,9.4 Q63.2,7.2 65.4,7.2 L78.6,7.2 Q80.9,7.2 81.9,9.3 L86.2,18.4 Q88,19.4 88,21.6 L88,29 Q88,31 86,31 Z";
    var tw = [], tb = [];
    F(tw, D.truckFrame, R(1, 29.4, 85, 4.4));
    F(tw, D.truckTyre, C(17, 34, 6) + C(74, 34, 6));
    F(tw, D.truckSteelLit, C(17, 34, 3.3) + C(74, 34, 3.3));
    F(tw, D.truckSteelShade, C(17, 34, 1.4) + C(74, 34, 1.4));
    F(tb, D.truckAlu, R(27, 31.4, 36, 2.8));
    F(tb, D.truckFrame, R(60, 9, 3.6, 21));
    F(tb, D.truckBox, box);
    F(tb, D.truckAlu, R(0.8, 0.8, 58.4, 2.8));
    F(tb, D.truckBoxLit, R(1.6, 0.8, 56.8, 1.2));
    F(tb, D.truckBoxShade, R(0.8, 3.6, 2.6, 25.6));
    F(tb, COLORS.verm, R(3.4, 20.2, 55.8, 4.8));
    tb.push(h("path", { d: box, fill: "none", stroke: INK, strokeWidth: 1.7, strokeLinejoin: "round" }));
    F(tb, D.truckCab, shell);
    F(tb, D.truckCabLit, R(65.2, 8, 13.6, 1.3));
    F(tb, D.truckCabShade, "M64,24.8 H87.2 V29 Q87.2,30.2 86,30.2 H64 Z");
    F(tb, D.truckGlass, "M69,10.6 L79.4,10.6 L83.4,19.2 L69,19.2 Z");
    F(tb, D.truckGlassLit, "M73.8,10.6 L77.2,10.6 L74,19.2 L70.6,19.2 Z");
    tb.push(h("path", { d: shell, fill: "none", stroke: INK, strokeWidth: 1.6, strokeLinejoin: "round" }));
    F(tb, D.truckLens, R(85.6, 21, 2.8, 3.4));
    FO(tb, D.truckBumper, RR(84.6, 26.2, 5.4, 5.4, 1), 1.1);
    A.truck = {
      shadow: h("path", { d: "M-3,38.6H91a1.6,1.6 0 0 1 0,3.2H-3a1.6,1.6 0 0 1 0,-3.2z", fill: D.truckShadow }),
      wheels: h("g", { "data-cache": "nMiniWheels", "data-box": "0 27 90 14" }, tw),
      body: h("g", { "data-cache": "nMiniBody", "data-box": "-1 -1 92 35" }, tb)
    };
    return _fgArt = A;
  }
  // one little truck: x is its rear on the road, y the line its tyres stand on; dir -1 faces left
  function MiniRoadTruck(x, y, s, dir, pitch) {
    var T = finaleGroundArt().truck;
    return h("g", { transform: "translate(" + x.toFixed(2) + "," + y.toFixed(2) + ") scale(" + (dir * s).toFixed(4) + "," + s.toFixed(4) + ") translate(0,-40)" },
      T.shadow, T.wheels,
      h("g", { transform: "rotate(" + (Math.round((pitch || 0) * 1000) / 1000 || 0).toFixed(3) + " 17 34)" }, T.body));   // (never "-0.000": that is a write for nothing)
  }

  // the windsock: five rings of cloth from the mast's hoop at 727,949, streaming left (the plane takes off
  // into the wind). The wind's strength lifts it or lets it hang; a wave runs down it from the hoop to the tip
  // n turns in one loop of the finale, as a rate (radians a second): everything at the airport moves at such a rate
  function loopN(n) { return 2 * Math.PI * n / LOOP; }
  function windsockD(time) {
    var w = 0.74 + 0.16 * Math.sin(time * loopN(5) + 0.4) + 0.08 * Math.sin(time * loopN(14) + 2);
    var droop = (1 - w) * 64, x = 727, y = 949, seg = 7.4, red = "", white = "", top = [], bot = [], i;
    var r = function (v) { return Math.round(v * 10) / 10; };
    for (i = 0; i <= 5; i++) {
      var ang = (droop * (0.5 + 0.12 * i) + (0.8 + 2.3 * i) * (0.45 + 0.55 * w) * Math.sin(time * loopN(59) - i * 0.95)) * Math.PI / 180;
      var ca = Math.cos(ang), sa = Math.sin(ang), hw = 6.4 - 0.62 * i;
      if (i) { x -= seg * ca; y += seg * sa; }
      top.push([x - hw * sa, y - hw * ca]); bot.push([x + hw * sa, y + hw * ca]);
    }
    for (i = 0; i < 5; i++) {
      var d = "M" + r(top[i][0]) + "," + r(top[i][1]) + "L" + r(top[i + 1][0]) + "," + r(top[i + 1][1]) + "L" + r(bot[i + 1][0]) + "," + r(bot[i + 1][1]) + "L" + r(bot[i][0]) + "," + r(bot[i][1]) + "Z";
      if (i % 2) white += d; else red += d;
    }
    return [red, white];
  }
  function Airport(time) {
    var A = finaleGroundArt(), f = function (v) { return String(Math.round(v * 100) / 100); };
    var rw = 5 + 19 * Math.abs(Math.cos(time * loopN(12)));                      // the radar turns: its width is what we see of it
    var lamp = Math.pow(0.5 + 0.5 * Math.sin(time * loopN(19) + 1), 3);
    // the baggage train: 19 s from edge to edge at the pace it always had, then it waits behind the depot, so it
    // comes in once in each of the plane's cycles and always at the same moment of the flight: after the
    // touchdown, 3.8 s before the brakes come off for the take-off, so it runs along well behind the plane as
    // the plane rolls away (150 px or more from its tail). It is tied to PLANE.HOLD: when round 12 made the
    // plane stand longer, a train on its old time came up to 12 px behind the tail. (Left on a round of its
    // own, 19 s or a third of the loop, it drove along under the plane all through every second landing.)
    var trainRound = 48.4 * LOOP / 2, went = (((48.4 * (time - 4.3149 - PLANE.HOLD)) % trainRound) + trainRound) % trainRound;   // px since it last came in at the left edge
    var tx = -90 + Math.min(919.6, went);
    var blink = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(time * loopN(46)), 2);
    var sock = windsockD(time);
    return h("g", null,
      A.airport,
      h("rect", { x: f(104 - rw / 2), y: 707, width: f(rw), height: 7.4, rx: 2, fill: DAY.airRoof }),
      h("circle", { cx: 73, cy: 679, r: 4.2, fill: DAY.towerLampLit, opacity: f(lamp) }),
      h("g", { transform: "translate(" + f(tx) + ",965.4)" },
        A.train,
        h("circle", { cx: 69.2, cy: -20, r: 2, fill: DAY.marker, opacity: f(blink) })),
      h("path", { d: sock[0], fill: DAY.towerOrange }),
      h("path", { d: sock[1], fill: DAY.towerWhite })
    );
  }
  function FinaleDepot(time) {
    var A = finaleGroundArt(), open = depotShutterAt(time);
    return h("g", null,
      h("defs", null, A.clip),
      A.depot,
      A.name,
      h("g", { clipPath: "url(#nDepotDock)" },
        h("g", { transform: "translate(" + A.dock.x + "," + (A.dock.y - A.dock.lift * open).toFixed(2) + ")" }, A.shutter))
    );
  }
  function FinaleRoad(time) {
    // (round 11) the two depot trucks take turns, so each is on a round of two loops; but they are the same
    // drawing, so the picture is the same every loop. The two slots below swap trucks 20 s after each departure,
    // when the one that left is off the picture and the other stands at the dock: the first slot always holds
    // the truck that leaves next. Nothing is seen of the swap, and every node is then the same one loop later.
    var A = finaleGroundArt(), M = MINI, odd = ((Math.floor((time - M.T0 - 20) / M.C) % 2) + 2) % 2;
    var a = depotTruckAt(time, 1 - odd), b = depotTruckAt(time, odd);
    var far = M.V * M.C, near = M.VN * M.C;         // how far each lane's traffic runs in one loop (3120 and 3432 px): every truck comes round once a loop
    var through = ((((M.V * time - 247) % far) + far) % far) - 200;
    var n0 = 2140 - ((((M.VN * time + 300) % near) + near) % near), n1 = 2140 - ((((M.VN * time - 1008) % near) + near) % near);
    return h("g", null,
      A.road,
      MiniRoadTruck(M.X0, M.YS, M.SS, 1, 0),
      MiniRoadTruck(a.x, a.y, a.s, 1, a.pitch),
      MiniRoadTruck(b.x, b.y, b.s, 1, b.pitch),
      MiniRoadTruck(through, M.YL, M.SL, 1, 0),
      MiniRoadTruck(n0, M.YN, 1, -1, 0),
      MiniRoadTruck(n1, M.YN, 1, -1, 0)
    );
  }
  function AirportPlane(time) {
    // the plane's one slot, the last thing drawn in the scene: the plane through its whole cycle (it is in
    // front of everything, Tokyo Tower's mast included), with what it leaves on the runway: its contact
    // shadow and the smoke of the tyres
    var q = planeAt(time), A = planeArt(), P = PLANE, ss = planeSS, f = function (v) { return String(Math.round(v * 100) / 100); };
    var live = q.on;
    // the shadow: far to the left and faint while the plane is high, closing on the wheels and darkening as it comes down
    var k = clamp01(q.hgt / 130), sh = live ? 0.3 * Math.pow(1 - k, 1.7) : 0;
    // the smoke, t2 seconds after the wheels touched
    var t2 = q.t2, smoking = t2 >= 0 && t2 < 1.6, e = smoking ? 1 - Math.pow(1 - clamp01(t2 / 1.5), 2.2) : 0;
    var puffO = smoking ? 0.92 * ss(0, 0.07, t2) * (1 - ss(0.3, 1.5, t2)) : 0;
    var sx = smoking ? Math.min(q.x - 6, P.TDX + 54) : P.TDX, len = clamp01((sx - (P.TDX - 8)) / 62);
    var streakO = smoking ? 0.8 * ss(0.02, 0.14, t2) * (1 - ss(0.45, 1.35, t2)) : 0;
    return h("g", null,
      h("defs", null, A.clip),
      h("g", { clipPath: "url(#nPlaneRunway)" },
        h("path", { d: A.shadowD, fill: DAY.planeShadow, opacity: f(sh), transform: "translate(" + f(q.x - 0.7 * q.hgt - 4) + "," + (P.GY + 1.6) + ") scale(" + f(1 + 0.4 * k) + ",1)" })),
      h("g", { transform: "translate(" + f(sx - 9 * ss(0.5, 1.5, t2)) + "," + (P.GY + 1) + ") scale(" + f(Math.max(0.05, len)) + "," + f(0.7 + 1.5 * ss(0.2, 1.4, t2)) + ")", opacity: f(streakO) }, A.streak),
      h("g", { transform: "translate(" + f(P.TDX - 6 - 20 * e) + "," + f(P.GY + 1 - 3 * e) + ") scale(" + f(0.45 + 1.45 * e) + ")", opacity: f(puffO) }, A.puff),
      live ? JetPlane(q) : planeAway()
    );
  }
  /* ---- Scene4Network.tsx ---- */
  function sceneNetwork(frame, tOverride) {
    // tOverride: hold the choreography frame (e.g. map fully drawn, pre-recede) while
    // ambient time runs on (route-flow, pin pulse, city trucks) — for the map / finale idles.
    var fps = FPS, time = (tOverride != null ? tOverride : frame / fps);
    var titleEnter = clamp01((frame - 4) / 32) * (1 - clamp01((frame - T_NETWORK.mapRecede[0]) / 18));
    var mapIn = interpolate(frame, [T_NETWORK.mapIn[0], T_NETWORK.mapIn[1]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    var prefK = clamp01((frame - T_NETWORK.prefs[0]) / (T_NETWORK.prefs[1] - T_NETWORK.prefs[0]));
    var routeK = clamp01((frame - T_NETWORK.routesDraw[0]) / (T_NETWORK.routesDraw[1] - T_NETWORK.routesDraw[0]));
    var pinK = clamp01((frame - T_NETWORK.pinPop) / 18);
    // (round 11) `now`, the finale's own clock: one second a second. It stands still under the map (the finale
    // cannot be seen then, so nothing in it is worked out again while the map is up) and starts with the frame
    // the map begins to draw back. Through the rest of the entrance, which the player plays 1.2 times as fast as
    // a hold, it counts back from the hold's first frame at that pace, so the finale's world moves at its own
    // speed from the moment it is seen and nothing in it slows in one frame as the hold begins. From the hold's
    // first frame on it is the frame, as it always was: the hold and its loop are untouched.
    var HOLD = T_NETWORK.holdFrom, seen = Math.max(frame, T_NETWORK.mapRecede[0]);
    // ... and the map's clock, mapT (its water, its dashes, its trucks). The map's hold (frame 80, with its own
    // clock tOverride) sets off at the entrance's pace and settles to its own in a second and a half, so the
    // trucks, arriving just then, no longer lose two fifths of their speed in one frame. That leaves the clock
    // 0.15 s ahead; the finale's entrance (frame 80 on, no clock of its own) goes on from there at the hold's
    // pace, one second a second, so the water, the dashes and any truck still on its road go on unbroken and
    // at the same speed while the map draws back (the frame alone would run them a fifth faster from 27.8 s).
    var MAP_HOLD = T_NETWORK.pinPop + 20, MAP_SETTLE = 1.5;
    var mapT = tOverride != null ? holdSettle(time, MAP_HOLD / fps, MAP_SETTLE) : frame >= MAP_HOLD ? MAP_HOLD / fps + (ENTER_PACE - 1) * MAP_SETTLE / 2 + (frame - MAP_HOLD) / (fps * ENTER_PACE) : time;
    var now = seen >= HOLD ? seen / fps : HOLD / fps - (HOLD - seen) / (fps * ENTER_PACE);
    // the sky runs on that clock (skyStart = the clock at the frame the map begins to go). The clouds stand where
    // they were composed (sky0, the moment the sky was composed at) less how far they have gone out on the
    // loop's one sine: at rest when the map begins to draw back, at rest again when they are home
    var skyT = now, skyStart = HOLD / fps - (HOLD - T_NETWORK.mapRecede[0]) / (fps * ENTER_PACE);
    var sky0 = T_NETWORK.mapRecede[0] / fps, skyOut = (1 - Math.cos(2 * Math.PI * (skyT - skyStart) / LOOP)) / 2;
    var recede = interpolate(frame, [T_NETWORK.mapRecede[0], T_NETWORK.mapRecede[1]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: function (u) { return landEase(u, 0.35); } });
    var basesEnter = spring({ frame: frame - 14, fps: fps, config: { damping: 13, mass: 0.9 } });
    var overviewEnter = spring({ frame: frame - 26, fps: fps, config: { damping: 13, mass: 0.9 } });
    var logoEnter = spring({ frame: frame - T_NETWORK.logo[0], fps: fps, config: { damping: 12, mass: 0.9 } });
    var flash = clamp01((frame - T_NETWORK.logo[0]) / (T_NETWORK.logo[1] - T_NETWORK.logo[0]));
    var taglineK = interpolate(frame, [T_NETWORK.tagline[0], T_NETWORK.tagline[1]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    var statsK = clamp01((frame - T_NETWORK.stats[0]) / (T_NETWORK.stats[1] - T_NETWORK.stats[0]));
    var city = cityFinale();
    return h("div", { style: { position: "absolute", inset: 0, background: "#eaf5fc", overflow: "hidden" } },
      h("div", { style: { position: "absolute", inset: 0, background: DAY.sky } }),
      h("svg", { width: 1920, height: 1080, viewBox: "0 0 1920 1080", xmlns: "http://www.w3.org/2000/svg", style: { position: "absolute", inset: 0 } },
        h("defs", null,
          h("radialGradient", { id: "nHalo" }, h("stop", { offset: "0", stopColor: "rgba(255,255,255,0.22)" }), h("stop", { offset: "0.7", stopColor: "rgba(255,255,255,0.09)" }), h("stop", { offset: "1", stopColor: "rgba(255,255,255,0)" })),
          GlowDef("nSun", DAY.sunGlow, 0.5),
          HazeDef("nHazeFar", CITY_HAZE[0][0]), HazeDef("nHazeNear", CITY_HAZE[1][0])
        ),

        SkyAir(),
        h("ellipse", { cx: 960, cy: 520, rx: 940, ry: 500, fill: "url(#nHalo)" }),
        // the finale's sky, on its own clock (skyT, above). Round 10: its clock used to be the scene's clock
        // times how far the map had drawn back, so as the map left, the clouds ran through three seconds of
        // drift in well under one (23 px in 0.4 s) and the shafts swung into place.
        h("g", { opacity: clamp01((frame - 24) / 12).toFixed(3) },
          LightShafts({ cx: 1652, cy: 136, time: skyT, loop: LOOP }),
          SkySun({ cx: 1652, cy: 136, time: skyT, gid: "nSun", loop: LOOP })),
        CloudField(SKY_FINALE.far, 0, sky0, SKY_SWAY[0] * skyOut),
        CloudField(SKY_FINALE.near, 1, sky0, SKY_SWAY[1] * skyOut),
        // (30 circles that were never seen stood here: gone, round 7)
        FloatingParticles({ seed: "network", x: 80, y: 120, width: 1760, height: 840, time: time, count: 28, baseOpacity: 0.4 }),
        // the finale stands finished under the map's opaque panel and is seen as the panel goes; while the
        // map is up it is not drawn
        h("g", { display: recede > 0 ? "inline" : "none" },
          // (26 more unseen circles and a block that drew nothing stood here: gone, round 7)
          h("ellipse", { cx: 960, cy: 1000, rx: 1150, ry: 150, fill: "url(#nHalo)" }),
          CloudField(SKY_FINALE.landFar, 0, sky0, SKY_SWAY[0] * skyOut),
          CloudField(SKY_FINALE.landNear, 1, sky0, SKY_SWAY[1] * skyOut),
          recede > 0 ? DayBirds({ set: "n", time: now }) : DayBirdsNone(),
          FujiMountain({ cx: 380, baseY: 1008, w: 2020, ht: 706, capT: 0.3 }),
          MountainRange({ x: -60, baseY: 1008, s: 0.78 }),
          CityRow(city.far, 0),
          CityHaze("nHazeFar", 1008, 0),

          TokyoTower({ cx: 1360, baseY: 1008, h: 840, time: now, opacity: 0.97, loop: LOOP }),
          CityRow(city.back, 0), CityCranes(city.back, now, 0, 0, LOOP), CityRow(city.front, 0), CityLights(city.lights, now, 0, 0, LOOP),
          CityHaze("nHazeNear", 1010, 1),
          h("circle", { cx: 1652, cy: 136, r: 980, fill: "url(#nSun)", opacity: 0.13 }),
          Airport(now),
          FinaleDepot(now),
          FinaleRoad(now),
          AirportPlane(now)
        )
      ),
      // Scene 04's panel: the sea, over the sky and everything in it while the map is up. It fades on the
      // curve the map leaves on; once the map has gone it is not drawn at all (and its routes stop running).
      // In it, one object that arrives and leaves as the map always did: the water, the land, the map.
      h("div", { style: { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, overflow: "hidden", background: DAY.map.sea, opacity: (1 - recede).toFixed(3), display: recede < 1 ? "block" : "none" } },
        h("div", { style: { position: "absolute", left: MAP_BOX[0], top: MAP_BOX[1], width: MAP_BOX[2], height: MAP_BOX[3], opacity: mapIn.toFixed(3), transform: "scale(" + ((0.95 + 0.05 * mapIn) * (1 - recede * 0.08)) + ") translate(" + (recede * -36) + "px, " + ((1 - mapIn) * 34) + "px)", transformOrigin: "46% 46%" } },
          MapSwell(recede < 1 ? mapT : T_NETWORK.mapRecede[1] / fps),             // (round 11) once the map has gone its water is not worked out again
          mapLayer(mapShore().land, { willChange: "transform" }),
          h("div", { style: { position: "absolute", left: 0, top: 0, width: "100%", height: "100%" } },
            CoverageMap({ prefProgress: prefK, routeProgress: routeK, pinProgress: pinK, depotFrame: frame, flowTime: recede < 1 ? mapT : 0, mapIn: mapIn })))),
      recede < 0.96 ? h("div", { style: { opacity: 1 - recede, transform: "translateX(" + (recede * 60) + "px)" } },
        KpiCard({
          x: 1290, y: 140, width: 540, title: "主要拠点", eyebrow: "OUR BASES", enter: basesEnter, bob: Math.sin(time * 1.1) * 5,
          children: h("div", { style: { display: "flex", flexDirection: "column", gap: 22 } },
            ["itabashi", "shiki", "iruma"].map(function (id, i) {
              var b = JRMAP.bases[id];
              return h("div", { style: { display: "flex", alignItems: "center", gap: 18 } },
                h("div", { style: { width: 34, height: 34, borderRadius: 999, background: i === 0 ? COLORS.teal : "rgba(22,41,63,0.08)", color: i === 0 ? "#fff" : COLORS.cardInk, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.lat, fontWeight: 800, fontSize: 17, flexShrink: 0 } }, i + 1),
                h("div", null,
                  h("div", { style: { fontFamily: FONTS.jp, fontSize: 20, fontWeight: 700, color: COLORS.cardInk } }, b.nm, i === 0 ? h("span", { style: { fontFamily: FONTS.lat, fontSize: 12, fontWeight: 700, color: COLORS.teal, letterSpacing: 2, marginLeft: 12 } }, "HQ") : null),
                  h("div", { style: { fontFamily: FONTS.jp, fontSize: 13.5, color: "#64707d", marginTop: 4 } }, b.ad)
                )
              );
            })
          )
        }),
        KpiCard({
          x: 1290, y: 584, width: 540, title: "ネットワーク概況", eyebrow: "NETWORK OVERVIEW", enter: overviewEnter, bob: Math.sin(time * 1.1 + 1.4) * 5,
          children: h("div", { style: { display: "flex", justifyContent: "space-between", paddingRight: 8 } },
            [{ to: 3, suffix: "", jp: "物流拠点", en: "BASES" }, { to: 7, suffix: "", jp: "対応都県", en: "PREFECTURES" }, { to: 32, suffix: "台", jp: "保有車両", en: "VEHICLES" }].map(function (st) {
              return h("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-start" } },
                Stat({ to: st.to, progress: prefK, suffix: st.suffix, size: 44 }),
                h("div", { style: { fontFamily: FONTS.jp, fontSize: 15, fontWeight: 600, color: "#233241", marginTop: 10 } }, st.jp),
                h("div", { style: { fontFamily: FONTS.lat, fontSize: 10.5, fontWeight: 700, letterSpacing: 2, color: "#8b95a1", marginTop: 4 } }, st.en)
              );
            })
          )
        })
      ) : null,
      SceneTitle({ no: CONTENT.scenes.network.no, heading: CONTENT.scenes.network.heading, enter: titleEnter }),
      frame >= T_NETWORK.logo[0] - 2 && !window.JX_CLEAN_HERO ? h("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 218 } },
        LogoReveal({ enter: logoEnter, flash: flash }),
        h("div", { style: { marginTop: 52, fontFamily: FONTS.jp, fontSize: 76, fontWeight: 800, letterSpacing: 3, color: "#0d2036", textShadow: "0 2px 22px rgba(255,255,255,0.55)", opacity: taglineK, transform: "translateY(" + ((1 - taglineK) * 28) + "px)" } }, CONTENT.brand.tagline),
        h("div", { style: { marginTop: 22, fontFamily: FONTS.lat, fontSize: 17, fontWeight: 700, letterSpacing: 5, color: "#1a4f57", textShadow: "0 1px 10px rgba(255,255,255,0.5)", opacity: taglineK } }, CONTENT.brand.commitEyebrow),
        null
      ) : null,
      Vignette({ opacity: 0.18 })
    );
  }

  /* ============================ MASTER TIMELINE ============================ */
  /* JourneyVideo.tsx: TransitionSeries with slide(18f) then fade(16f). Sequences
   * overlap by the transition duration, so: WORLD [0,438), TRANSIT local0 at
   * master 420 -> [420,736), NETWORK local0 at master 720 -> [720,900). */
  var SLIDE = TIMELINE.slide1Dur, FADE = TIMELINE.fade2Dur;
  var TRANSIT_START = TIMELINE.worldDur + SLIDE - SLIDE; // 420
  var NETWORK_START = TRANSIT_START + (TIMELINE.transitDur + FADE) - FADE; // 720
  function layer(style, inner) { return h("div", { style: _merge({ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }, style) }, inner); }
  function renderMaster(frame) {
    frame = ((frame % DURATION) + DURATION) % DURATION;
    var parts = [];
    // WORLD
    // the street until the change of picture is over (SEAM23.cut), the expressway from its own frame 0:
    // it is there under the street, unseen, until the change begins
    if (frame < SEAM23.cut[1]) parts.push(layer({}, sceneWorld(frame)));
    // TRANSIT
    if (frame >= TRANSIT_START && frame < NETWORK_START + FADE) {
      var st = {};
      if (frame < SEAM23.cut[1]) { var s2 = clamp01((frame - SEAM23.cut[0]) / (SEAM23.cut[1] - SEAM23.cut[0])); st.opacity = s2 * s2 * (3 - 2 * s2); }
      if (frame >= NETWORK_START) { var f = clamp01((frame - NETWORK_START) / FADE); st.opacity = 1 - f; }
      parts.push(layer(st, sceneTransit(frame - TRANSIT_START)));
    }
    // NETWORK
    if (frame >= NETWORK_START) {
      var sn = {};
      if (frame < NETWORK_START + FADE) { var f2 = clamp01((frame - NETWORK_START) / FADE); sn.opacity = f2; }
      parts.push(layer(sn, sceneNetwork(frame - NETWORK_START)));
    }
    return parts;
  }

  /* scene-index seek beats used by the page scaffold (master frames). */
  var SCENES = [0, T_WORLD.panEnd, SEAM23.cut[1], NETWORK_START + 34];
  root.JourneyPort.SEAM23 = SEAM23; root.JourneyPort.SEAM34 = SEAM34; root.JourneyPort.seam34 = seam34;
  root.JourneyPort._components.city = { row: cityRow, draw: CityRow, cranes: CityCranes, look: CITY_LOOK, size: SKYLINE_SIZE, world: cityWorld, transit: cityTransit, finale: cityFinale };
  root.JourneyPort.renderMaster = renderMaster;
  root.JourneyPort.mount = mount;
  root.JourneyPort.SCENES = SCENES;
  root.JourneyPort.POSTER_FRAME = DURATION - 1;
  root.JourneyPort._scenes = { world: sceneWorld, transit: sceneTransit, network: sceneNetwork };
})(typeof window !== "undefined" ? window : globalThis);

