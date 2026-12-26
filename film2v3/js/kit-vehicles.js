/* The kit's vehicles: K.truck, K.car, K.smallTruck, K.mapTruck. Proportions: DIRECTION.md section 2. Light from the upper left.
   (x, y) is always the rear end on the tyre line, facing right; k the size. Moving vehicles are kept as sprites and called every frame.

   WHICH BITMAP. A sprite is baked at the size it is shown at now, rounded up to a step of STEPS. When the camera zooms while a
   vehicle is in view, pass o.bake = the largest size of that shot (truck 1, 2 and 3: see K.truck): then it keeps one bitmap throughout. */
(function (root) {
  "use strict";
  var E = root.F2, K = root.K, C = K.C, MAT = K.MAT, mix = E.mix, F = E.fill, R = E.rect, O = E.circ, TAU = Math.PI * 2;
  var STEPS = [.35, .5, .75, 1, 1.25, 1.6, 2.1, 3, 4.8];
  function bakeAt(size) { for (var i = 0; i < STEPS.length; i++) if (size <= STEPS[i] + .012) return STEPS[i]; return size; }

  /* a band between two radii as a path, from angle a0 to a1 in degrees, clockwise, 0 = right, -90 = up */
  function band(cx, cy, r0, r1, a0, a1) {
    function q(r, a) { a *= Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(2) + " " + (cy + r * Math.sin(a)).toFixed(2); }
    var big = a1 - a0 > 180 ? 1 : 0;
    return "M" + q(r1, a0) + "A" + r1 + " " + r1 + " 0 " + big + " 1 " + q(r1, a1) + "L" + q(r0, a1) + "A" + r0 + " " + r0 + " 0 " + big + " 0 " + q(r0, a0) + "Z";
  }

  /* ================================================================ the truck ================================================================ */
  /* Version 3: a 4-ton aluminium wing body. What hangs on the springs (frame, box, cab, with everything bolted to them) moves as one about PIVOT; the wheels stay on the road, the cab nods a little on
     its own mounts. Order: shadow, frame and box (one sprite), wheels, doors, cab, small live things (lamps, mirror, mud flaps): four images a truck. */
  var WHEEL = 18.5, REAR = 50, FRONT = 238, PIVOT = [144, -24], CABPIN = [246, -30];
  var LAMP_RED = mix(C.verS, C.navy, .14), LAMP_AMBER = mix(C.warm, C.ver, .45);

  /* the tones that change with the light: 'day' outside, 'gold' in the low sun of scene 05 (the day's truck; only its edges and the light in the glass are warm), 'hall' inside (cooler white, every shade one step lighter),
     'warm' under the lamps of the tunnel */
  var TONES = {
    day: { white: C.white, soft: "#eef0f3", shade: "#bfc7dd", rail: "#1c3160", railL: "#6f8fc6", cab: "#1d3363", cabS: "#13224a", cabL: "#6c8dc6", door: "#253f76", low: "#182b56", frame: "#111d3d", frameL: "#2f4674",
      glass: "#6fa6d2", glassS: "#35619b", in: "#1d3560", lit: "#cfe3ee", steel: "#8d9bbd", steelL: "#e3e8f2", steelS: "#5f6f98", ver: C.ver, verS: C.verS },
    warm: { white: "#fffaf0", soft: "#f8ecd8", shade: "#d3c0c2", rail: "#1c2c58", railL: "#ffc873", cab: "#1d3060", cabS: "#132146", cabL: "#f2b56a", door: "#2a3f74", low: "#182851", frame: "#101a38", frameL: "#5e577a",
      glass: "#7f9cc0", glassS: "#3a5487", in: "#1b2d57", lit: "#ffe2a8", steel: "#a39bb0", steelL: "#ffe6bd", steelS: "#655f85", ver: "#f0562e", verS: "#bd3f2b", edge: "#ffd78f" }
  };
  TONES.hall = (function (d) { var h = {}, n; for (n in d) h[n] = d[n]; h.white = "#f3f5f9"; h.soft = "#e8ecf3"; h.shade = "#ccd3e5"; h.cab = mix(d.cab, d.cabL, .1); h.cabS = mix(d.cabS, d.cab, .4); h.door = mix(d.door, d.cabL, .08); h.frame = mix(d.frame, d.frameL, .3); return h; })(TONES.day);

  TONES.gold = (function (d) { var h = {}, n; for (n in d) h[n] = d[n]; h.shade = "#cdc1cf"; h.rail = "#1f3059"; h.railL = "#f6d8a2"; h.cabL = "#edcb98"; h.rear = "#fbe0ae"; h.steelL = "#f1e6d6"; h.glass = "#80a4c6"; h.lit = "#fbdfae"; return h; })(TONES.day);

  /* the turning part of a wheel, about (0, 0): tyre, rim, four long holes, four pairs of nuts. rear = the deep dish of the twin tyres.
     smear 0..3: the faster it turns, the more the holes run together into a ring, as the eye sees it. Never more than four of anything: on the expressway the wheel turns 28 degrees a picture
     (56 on a screen that shows 30 a second), and with six holes it seemed to roll backwards */
  function wheel(rear, smear) {
    var disc = rear ? "#7182a8" : C.hub, hole = rear ? "#16223f" : "#33436f", ring = mix(disc, hole, .42), s = smear / 3, i;
    O(0, 0, WHEEL, C.tyre); O(0, 0, 13.6, "#2a3657"); O(0, 0, 12.2, C.hubS); O(0, 0, 10.4, disc);
    if (smear) F(band(0, 0, 5.3, 8.9, 0, 359.9), mix(disc, ring, s));
    if (smear < 3) for (i = 0; i < 4; i++) F(band(0, 0, 5.3 - .3 * s, 8.9 + .3 * s, i * 90 + 21 - 12 * s, i * 90 + 69 + 12 * s), mix(hole, ring, s));
    O(0, 0, 4.6, rear ? "#4a5a86" : C.hubS);
    if (smear < 2) for (i = 0; i < 4; i++) O(Math.cos(i * TAU / 4) * 7, Math.sin(i * TAU / 4) * 7, 1.15, rear ? "#b9c3da" : "#8291b4");
    O(0, 0, 2.7, rear ? C.hub : "#eef1f7");
  }
  /* the light on a tyre does not turn with it: one arc, upper left */
  function tyreLight(cx) { var c = E.ctx; c.strokeStyle = "#475680"; c.lineWidth = 2.2; c.lineCap = "round"; c.beginPath(); c.arc(cx, -WHEEL, 16, Math.PI * 1.02, Math.PI * 1.56); c.stroke(); }

  /* frame, tank, tool box, side guard, bumper bar: on the springs, behind the wheels */
  function chassis(T) {
    var S = T.frame, L = T.frameL;
    F(band(REAR, -WHEEL, 0, 24, 196, 344), S); F("M212 -36V-18.5A26 26 0 0 1 264 -18.5V-36Z", S);                 // the dark of the wheel housings
    R(216, -50, 54, 32, S);                                                                                    // behind the front arch, so that no road shows when the cab lifts
    R(74, -31, 140, 15, mix(S, T.rail, .35)); R(92, -20, 118, 3.4, S);                                                 // the far side of the truck, in its own shade
    R(0, -40, 274, 11, S); R(3, -36.6, 212, 2.4, L);                                                             // the frame rail and its lit flange
    R(204, -52, 15, 14, S); R(208, -108, 7, 60, S, 2); R(208, -108, 2.4, 58, L, 1.2); R(206.6, -112, 9.6, 8, T.rail, 2); R(206.6, -112, 9.6, 2.4, T.railL, 1.2);      // gearbox mounts and the air intake behind the cab
    R(5, -30, 17, 5, T.steelS, 2); R(5, -30, 17, 1.8, T.steel, .9);                                                        // the tail pipe
    R(4, -30, 5, 9, S); R(-3, -24, 18, 5.4, T.steel, 2); R(-3, -24, 18, 2.2, T.steelL, 1.1);                       // rear bumper bar on its bracket
    R(84, -30, 4, 18, S); R(108, -30, 4, 18, S); R(78, -28, 41, 4.2, T.steelL, 2); R(78, -18.4, 41, 4.2, T.steelL, 2); R(78, -16, 41, 1.8, T.steel, .9);       // side guard
    R(122, -30, 25, 19.5, T.rail, 2.5); R(122, -30, 25, 4, L, 2); R(131.5, -23.6, 7, 4, T.steel, 1.5);                                                             // tool box and its latch
    R(151, -30, 46, 20.5, T.steel, 6); F("M157 -30H191A6 6 0 0 1 197 -24H151A6 6 0 0 1 157 -30Z", T.steelL); F("M151 -15.5H197A6 6 0 0 1 191 -9.5H157A6 6 0 0 1 151 -15.5Z", T.steelS);      // fuel tank
    R(160, -32, 4, 23, S); R(183, -32, 4, 23, S); R(170, -33.4, 7, 4, S, 1.5);
  }

  var CAB = "M217 -31V-116.5Q217 -122.5 223 -122.5H256Q265.6 -122.5 269 -114.2L283.4 -74.5Q286.9 -64.6 287.4 -54L288 -36V-21H263.6A26 26 0 0 0 217 -31Z";
  var BOX = "M0 -137.5A2.5 2.5 0 0 1 2.5 -140H202A4 4 0 0 1 206 -136V-40.5A2.5 2.5 0 0 1 203.5 -38H2.5A2.5 2.5 0 0 1 0 -40.5Z";
  var DOORGLASS = "M228.4 -105.4Q228.4 -109.8 232.8 -109.8H256Q259.4 -109.8 260.6 -106.6L273 -74.6Q273.6 -73 272 -73H254.6L249.6 -78.4H231.6Q228.4 -78.4 228.4 -81.6Z";

  /* the wing body: navy frame of rails and posts, the white wing above, the white side gate with its latches below */
  function box(T) {
    var W = T.white;
    E.clip(BOX, function () {
      R(0, -140, 206, 102, T.rail);                                                                 // the frame of rails and posts
      R(0, -140, 206, 2.2, T.railL); R(0, -140, 1.8, 98, T.rear || mix(T.rail, T.railL, .6));                  // its edge in the sun
      R(4.6, -134.6, 197, 69.2, W);                                                                 // the wing
      R(4.6, -134.6, 197, 2.6, T.shade);                                                              // shade of the roof hinge
      R(4.6, -131.6, 197, 1.4, W); if (T.edge) { R(4.6, -134.6, 197, 5, T.edge); R(4.6, -134.6, 3, 69.2, T.edge); R(4.6, -63, 187, 2, T.edge); }        // under the lamps: the lit edges are warm, the white stays white
      R(4.6, -63, 197, 19, W);                                                                       // the side gate
      R(4.6, -65.4, 197, 2.4, mix(T.shade, T.rail, .3));                                            // the joint between the two
      R(191.6, -134.6, 10, 69.2, T.shade); R(191.6, -63, 10, 19, T.shade); R(4.6, -46.6, 187, 2.6, mix(W, T.shade, .75));      // the side turned from the sun; the foot of the gate
      R(4.6, -60, 187, 11, T.ver); R(191.6, -60, 10, 11, T.verS);
    });
    [[38, 1], [102, 0], [166, 1]].forEach(function (h) { var x = h[0]; R(x - 3, -139, 6, 6.4, T.rail, 1.2); R(x - 3, -139, 6, 2, T.railL, 1); R(x - 2.6, -68.4, 5.2, 8.6, T.steelS, 1.2); R(x - 2.6, -68.4, 5.2, 2.6, T.steelL, 1.2); });      // hinges of the wing, latches of the gate
    [16, 101, 188].forEach(function (x) { R(x - 4, -42.6, 8, 3, LAMP_AMBER, 1.2); });                                                          // side marker lamps in the lower rail
    E.text("三豊運輸", 98.5, -110, 40, C.navy, 70); E.text("SANPOU", 99.8, -76.4, 15, C.navy, 420);      // both letterings stand with their middle on 98.5, the middle of the lit side
  }

  /* the cab: tall flat front, big door glass with a dipping sill, black windscreen pillar, lamps wrapped round the corner */
  function cab(T) {
    F("M219 -119V-134.6Q219 -138 222.4 -137.6Q247 -134.6 263 -120Z", T.cab); F("M219 -119V-134.6Q219 -138 222.4 -137.6Q247 -134.6 263 -120H259Q244 -131.8 223.4 -134Q222.4 -134 222.4 -133V-119Z", T.cabL);              // wind deflector, its edge in the sun
    F(CAB, T.cab);
    E.clip(CAB, function () {
      R(217, -53, 75, 34, T.low);                                                                      // the lower body, turned under
      F("M266 -124L281 -76Q276.6 -72 276.6 -64V-20H292V-124Z", T.cabS);                                    // the front, away from the light
      F("M225.6 -114.6H261.6L275 -76Q276.6 -71 276.6 -66V-53H225.6Z", T.door);                               // the door, a tone lighter
      R(217, -122.5, 42, 3, T.cabL); R(217, -122.5, 2.6, 92, mix(T.cab, T.cabL, .62));                         // lit roof edge and back edge
      R(225.6, -66.4, 51, 2, mix(T.door, T.cabL, .5));                                                      // the crease of the door
      R(223.8, -114.6, 2, 66, T.cabS); R(225.6, -54.2, 51, 1.8, T.cabS);                                   // the joint round the door
      F(band(FRONT, -WHEEL, 21, 28.6, 180, 360), T.frame); F(band(FRONT, -WHEEL, 28.6, 30.4, 196, 300), mix(T.low, T.cabL, .45));      // wheel arch: dark lip, lit rim
    });
    /* the door glass: dark cab inside, seat and wheel against the light of the far window, one broad reflection */
    F(DOORGLASS, T.glass);
    E.clip(DOORGLASS, function () {
      R(226, -112, 50, 7.4, T.glassS); F("M226 -86H234V-96Q234 -99.6 237.4 -99.6H241Q244 -99.6 244.4 -96.4L246 -84V-70H226Z", T.in);         // head lining, seat
      F("M247 -72L250 -80.6L280 -78V-70Z", T.in); E.line("M253.4 -91L257.4 -79", T.in, 2.6);                                               // dashboard, steering wheel
      F("M247.6 -110.4H257.6L246 -72H236Z", T.lit, .62); F("M260.6 -110.4H263L251.6 -72H249Z", T.lit, .5);
      R(248.4, -112, 2.4, 42, T.cabS);                                                                                             // the bar of the quarter light
    });
    /* the windscreen from its edge: black pillar, a deep slice of glass that catches the sky, sun visor over it */
    F("M262.4 -116.4L266.6 -117.6L283.6 -71.6L278.4 -68.4Z", T.frame);
    F("M268.2 -113.4L270 -112.2L283.4 -75.2Q284.6 -71.8 285 -68.6L281.4 -69Z", T.lit); F("M268.2 -113.4L270 -112.2L274.2 -100.6H272Z", T.glass);
    F("M252 -124.4H262.6Q270.4 -124.4 273.6 -117L277 -108.6Q277.8 -106.4 275.4 -106.4H272.6Q271 -106.4 270.2 -108L266.4 -115.4Q264.4 -119.8 259 -119.8H252Q250 -119.8 250 -122Q250 -124.4 252 -124.4Z", T.frame); F("M252 -124.4H262.6Q267.6 -124.4 270.8 -121.4Q266.6 -122.2 262 -122.2H250.2Q250.4 -124.4 252 -124.4Z", T.railL);
    R(229.4, -61.4, 12, 4, T.frame, 2); R(229.4, -61.4, 12, 1.6, mix(T.door, T.cabL, .7), .8);                                              // door handle
    R(220, -104, 3, 27, T.steelL, 1.5);                                                                                                  // grab handle
    /* head lamp: a clear unit round the corner with its daylight bar, the indicator behind it */
    E.clip(CAB, function () { F("M269.4 -51.6Q269.4 -53.4 271.2 -53.4H291V-40H274.6Q273.2 -40 272.6 -41.4Z", T.frame); F("M271.4 -51.4H275.6V-42.4H274.8Z", LAMP_AMBER); F("M277.2 -51.4H291V-42H277.2Z", mix(T.steelL, C.warm, .35)); R(277.2, -45, 14, 3, C.white); R(277.2, -51.4, 3.4, 9.4, mix(T.steelL, C.white, .6)); });
    /* steps and bumper */
    F("M264.4 -38H277V-17H266.4Q265.6 -28 264 -32Z", T.frame); R(267.4, -34.4, 9, 3, T.steel, 1); R(268, -24.6, 9, 3, T.steelL, 1);
    F("M274.4 -38H286.4Q290 -38 290 -34.4V-22.6Q290 -15.6 283 -15.6H276.4Q274.4 -15.6 274.4 -17.6Z", T.steelL); F("M274.4 -24.6H290V-22.6Q290 -15.6 283 -15.6H276.4Q274.4 -15.6 274.4 -17.6Z", T.steel); F("M290 -34.6V-28H282.4Q280.2 -28 280.2 -31.3Q280.2 -34.6 282.4 -34.6Z", T.steelS); R(284.6, -33.4, 5.4, 4, C.white, 1.2);
  }

  /* the rear doors. Shut they are seen from the edge. The near one swings right round, through its whole width (DOORW, square to the box at half way), until it is seen from the edge again: open it is a
     leaf LEAF wide at the corner post, x -8 to 0, and behind the box there is nothing in the way of a load.
     One drawing for the whole swing: the edge with its hinges narrows as the leaf turns (gone at half way), the face with its lock bars widens beside it from nothing; so no part of it is ever switched on */
  var DOORW = 40, LEAF = 7.6;
  function doors(T, open) {
    var a = open * Math.PI, cos = Math.cos(a), face = DOORW * Math.sin(a), e = cos < 0 ? -LEAF * cos : 4.6 * cos, c = E.ctx;
    R(-4.6, -136, 5, 95, T.shade); R(-4.6, -136, 1.6, 95, T.rear || T.white); [-126, -90, -54].forEach(function (y) { R(-5.6, y, 6.4, 5, T.steelS, 1); });
    if (open < .002) return;
    if (face > .1) {
      c.save(); c.translate(.4 - e, 0); c.scale((face + .4) / DOORW, 1);
      R(-DOORW, -137, DOORW, 97, T.rail, 2); R(-DOORW + 3, -134, DOORW - 5, 91, mix(T.white, T.shade, .42)); R(-DOORW + 3, -134, DOORW - 5, 3, mix(T.white, T.shade, .85)); R(-DOORW + 3, -60, DOORW - 5, 11, T.ver); R(-8, -134, 6, 91, T.shade); R(-8, -60, 6, 11, T.verS);
      [-29, -17].forEach(function (x) { R(x, -138, 3, 99, T.steelS); R(x - 1.6, -88, 6.2, 7, T.rail, 1); }); R(-30, -86, 20, 3, T.steelS, 1.5);
      c.restore();
    }
    if (cos < -.02) {      /* the edge of the open leaf: its frame, its white skin turned to the sun, the three hinges that carry it */
      c.save(); c.scale(-cos, 1); var n = LEAF;
      R(-n, -137, n, 97, T.rail, 1.6); R(-n + 1.8, -135, n - 4, 93, T.white); R(-n + 1.8, -60, n - 4, 11, T.ver); [-127, -91, -55].forEach(function (y) { R(-n + 2.6, y, n - .6, 6.4, T.steelS, 1.2); R(-n + 2.6, y, n - .6, 2, T.steelL, 1); });
      c.restore();
    }
  }

  /* the mirror on its two stays, and a mud flap hanging from its top corner; both lag behind the truck by a (radians, plus = swung back) */
  function mirror(T, a) { E.at(273, -102, 1, a * .22, function () { E.line("M-1 .4H11.4M4.4 16.4H11.4", T.frame, 2.6); R(9.4, -7, 8, 28, T.frame, 3); R(9.4, -5, 2.8, 24, mix(T.frame, T.cabL, .62), 1.4); }); }
  function flap(x, y, h, a) { E.at(x, y, 1, a, function () { F("M-3 0H3.4L4 " + (h - 1) + "Q4 " + h + " 3 " + h + "H-3Q-4 " + h + " -4 " + (h - 1) + "Z", C.tyre); R(-3.4, h - 7, 7, 2, "#46547c"); }); }

  /* K.truck(x, y, k, o): the Sanpou 4-ton wing truck, 290 long, 140 high at k 1.
       x, y   rear end of the box on the tyre line          k    size
       o.dist   distance driven, in the units of x: turns the wheels (one turn = 2 pi x K.truck.R x k)
       o.speed  units a second: over about 90 the holes of the wheels run together (optional)
       o.pitch  degrees, everything on the springs: + = nose down (braking), - = nose up (pulling away)
       o.nod    degrees, the cab on its own mounts, on top of pitch           o.heave  units the body is lifted (+) or pressed down (-); the wheels stay on the road
       o.sway   degrees, mud flaps and mirror: + = hanging back
       o.door   0 shut .. 1 open: the rear door swings right round, 40 wide at .5; open it is a leaf seen from the edge, x -8 to 0, y -137 to -40. The opening of the box is y -134 to -42
       o.brake, o.blink, o.beam   0..1: tail lamps, indicators, head lamp.   o.pool  0..1: the flat pool of light the head lamp throws on the road ahead (x 296 to 520)
       o.warm   0..1: lit by the lamps of the tunnel; o.warmX = [x0, x1]: only this stretch of the truck, in its own units (a truck half in the tunnel is half lit)
       o.glint  [x, ..]: tunnel lamps overhead, in the truck's own units: each lays a bright mark on the roof rail
       o.light  'day' (default), 'gold' (scene 05) or 'hall'
       o.bake   the largest k x zoom of the shot when the camera zooms; without it, today's size
       o.live   true: no sprites, for use inside a scene's own E.art */
  var STEPX = 123;      /* from lamp to lamp in the tunnel (tunnel.js) */
  K.truck = function (x, y, k, o) {
    k = k || 1; o = o || {};
    if (!o.live && !E.seen(x - 46 * k, 570 * k)) return;
    var light = TONES[o.light] ? o.light : "day", T = TONES[light], turn = (o.dist || 0) / (WHEEL * k) % TAU, rad = Math.PI / 180, pitch = (o.pitch || 0) * rad, open = E.clamp(o.door || 0, 0, 1), sway = (o.sway || 0) * rad,
      warm = E.clamp(o.warm || 0, 0, 1), smear = o.speed ? E.clamp(Math.round((Math.abs(o.speed) / k - 60) / 110), 0, 3) : 0, b = bakeAt(o.bake || k * E.lay.k), id = "-" + b;
    function stamp(name, bx, draw, tone) { if (o.live) { draw(TONES[tone]); return; } var s = E.art("truck-" + name + "-" + tone + id, bx, b, function () { draw(TONES[tone]); }); E.ctx.drawImage(s.c, s.x, s.y, s.w, s.h); }      /* straight to the canvas: E.put would judge by the layer's own units and leave it out */
    function lit(name, bx, draw) {
      if (warm > .99 && !o.warmX) { stamp(name, bx, draw, "warm"); return; }
      stamp(name, bx, draw, light); if (warm <= .01) return;
      var c = E.ctx, w = o.warmX; c.save(); if (w) { c.beginPath(); c.rect(w[0], -170, w[1] - w[0], 190); c.clip(); } c.globalAlpha *= warm; stamp(name, bx, draw, "warm"); c.restore();
    }
    function hung(c) { c.translate(PIVOT[0], PIVOT[1] - (o.heave || 0)); c.rotate(pitch); c.translate(-PIVOT[0], -PIVOT[1]); }
    /* the white side under the tunnel's lamps: each lamp opens a bright field on it, between two fields a little shade hangs from the roof. Only the shade is laid on, so the navy letters keep their depth */
    function fields(g) {
      var c = E.ctx, w = o.warmX, a = w ? Math.max(4.6, w[0]) : 4.6, z = w ? Math.min(191.6, w[1]) : 191.6, j, m; if (z <= a) return;
      c.save(); c.beginPath(); c.rect(a, -129.6, z - a, 64); c.clip(); c.fillStyle = E.rgba("#8a5048", .11); c.beginPath();
      for (j = 0; j < g.length; j++) { m = g[j] + STEPX / 2; c.moveTo(m - 40, -130); c.quadraticCurveTo(m - 13, -104, m - 4, -62); c.lineTo(m + 4, -62); c.quadraticCurveTo(m + 13, -104, m + 40, -130); c.closePath(); } c.fill(); c.restore();
    }
    function turning(cx, rear) {
      if (o.live) { E.at(cx, -WHEEL, 1, turn, function () { wheel(rear, 0); }); return; }
      E.put(E.art("truck-wheel" + (rear ? "R" : "F") + smear + id, [-19, -19, 38, 38], b, function () { wheel(rear, smear); }), cx, -WHEEL, 1, turn || 1e-9);
    }
    E.at(x, y, k, 0, function (c) {
      if (o.pool > .01) { c.save(); c.globalAlpha *= o.pool; stamp("pool", [290, -8, 236, 22], pool, "day"); c.restore(); }
      R(8, -4, 292, 9, E.rgba(C.ink, light === "hall" ? .24 : .42), 4.5);
      c.save(); hung(c); lit("load", [-5, -141, 281, 133], function (T) { chassis(T); box(T); }); if (o.glint) fields(o.glint); flap(24.6, -31, 16.6, sway); flap(211.6, -31, 16.6, sway * .8); c.restore();
      turning(REAR, true); turning(FRONT, false); tyreLight(REAR); tyreLight(FRONT);
      c.save(); hung(c);
      doors(warm > .5 && !o.warmX ? TONES.warm : T, open);
      R(-3.6, -36.6, 7, 9, o.brake > .02 ? mix(LAMP_RED, "#ff5a3a", o.brake) : LAMP_RED, 1.6); R(-3.6, -28.6, 7, 3.4, o.blink > .02 ? mix(LAMP_AMBER, "#ffd36a", o.blink) : LAMP_AMBER, 1.2);
      if (o.brake > .02) { O(-1, -32, 13, E.rgba("#ff6a45", .2 * o.brake)); O(-1, -32, 7.6, E.rgba("#ff7a50", .4 * o.brake)); R(-2.6, -35.2, 4.6, 5.6, mix(LAMP_RED, "#ffd9b8", o.brake), 1.4); }
      if (o.blink > .02) { O(-.4, -27, 7, E.rgba("#ffc95e", .42 * o.blink)); R(-2.8, -28.4, 5.4, 3, "#fff0c4", 1.2); }
      if (o.glint) o.glint.forEach(function (g) { var a = Math.max(3, g - 34), z = Math.min(203, g + 34); if (z > a + 6) R(a, -140.6, z - a, 4.2, "#fffbe6", 2.1); });
      c.translate(CABPIN[0], CABPIN[1]); c.rotate((o.nod || 0) * rad); c.translate(-CABPIN[0], -CABPIN[1]);
      lit("cab", [215, -139, 77, 125], cab); if (o.glint) o.glint.forEach(function (g) { var a = Math.max(224, g - 24), z = Math.min(261, g + 24), e; if (z > a + 5) R(a, -123.4, z - a, 3.8, "#fff0c0", 1.9); e = (g - 200) / 90; if (e > 0 && e < 1) { c.save(); c.clip(E.path2(DOORGLASS)); e = 222 + 46 * e; E.poly([[e, -112], [e + 11, -112], [e - 3, -70], [e - 14, -70]], E.rgba("#fff3cf", .75)); c.restore(); } }); mirror(T, sway);
      if (o.blink > .02) { O(273.4, -47, 7, E.rgba("#ffc95e", .4 * o.blink)); F("M271.4 -51.4H275.6V-42.4H274.8Z", "#fff0c4"); R(231, -70, 6, 3, mix(LAMP_AMBER, "#ffe7a6", o.blink), 1.5); } else R(231, -70, 6, 3, LAMP_AMBER, 1.5);
      if (o.beam > .02) { O(286, -46.8, 13, E.rgba("#ffe9ad", .24 * o.beam)); O(286, -46.8, 8, E.rgba("#fff3cc", .5 * o.beam)); R(277.2, -51.4, 10, 9.4, E.rgba("#fffdf0", o.beam), 1.6); }
      c.restore();
    });
  };
  /* the pool of light on the road: strongest a little way ahead of the bumper, thinning out; the only soft thing about the truck */
  function pool() { var c = E.ctx; [[404, 108, 9, .34], [390, 80, 6.2, .5], [376, 50, 3.6, .6]].forEach(function (p) { var g = c.createLinearGradient(p[0] - p[1], 0, p[0] + p[1], 0); g.addColorStop(0, E.rgba("#ffdf94", 0)); g.addColorStop(.22, E.rgba("#ffdf94", p[3])); g.addColorStop(1, E.rgba("#ffdf94", 0)); O(p[0], 3, p[1], g, p[2]); }); }
  K.truck.R = WHEEL; K.truck.L = 290; K.truck.H = 140; K.truck.DOOR = LEAF;

  /* K.smallTruck(x, y, k): the same truck far away (k .3 = 87 long): the same measures and the same livery, only the shapes that still read; the name as large as the wing takes it. light = 'gold' in scene 05.
     A still drawing, drawn live: bake it with what it stands in front of. */
  K.smallTruck = function (x, y, k, light) {
    E.at(x, y, k || .34, 0, function () {
      var T = TONES[light] || TONES.day;
      R(6, -5, 292, 13, E.rgba(C.ink, .28), 6);
      R(2, -42, 278, 18, T.frame); R(78, -32, 40, 9, T.steelL, 3); R(126, -32, 72, 20, T.steel, 6); R(126, -32, 72, 7, T.steelL, 3.5);
      R(0, -140, 206, 102, T.rail, 4); R(0, -140, 206, 5, T.railL, 2.5); R(6, -133, 194, 88, T.white); R(188, -133, 12, 88, T.shade);
      R(6, -63, 194, 14, T.ver); R(188, -63, 12, 14, T.verS);
      E.text("三豊運輸", 97, -98.5, 45, C.navy, 8);
      F("M219 -119V-134.6Q219 -138 222.4 -137.6Q247 -134.6 263 -120Z", T.cab); F("M219 -138L226 -137.4Q249 -134 264 -120H252Q240 -129 219 -131Z", T.cabL);
      F(CAB, T.cab); E.clip(CAB, function () { R(217, -53, 75, 34, T.low); R(217, -122.5, 44, 5, T.cabL); F("M266 -124L281 -76Q276.6 -72 276.6 -64V-20H292V-124Z", T.cabS); R(273, -53, 18, 12, mix(C.warm, C.white, .4), 2); });
      F(DOORGLASS, T.glass); E.clip(DOORGLASS, function () { F("M226 -84H240V-70H226Z", T.in); F("M246 -111H259L247 -72H234Z", T.lit); });
      F("M263 -117L270 -114L285 -70H279Z", T.lit);
      R(281, -112, 10, 32, T.frame, 4); R(273, -38, 17, 21, T.steelL, 4); R(273, -26, 17, 9, T.steel, 3);
      [REAR, FRONT].forEach(function (cx) { O(cx, -WHEEL, 25, T.frame); O(cx, -WHEEL, 18.5, C.tyre); O(cx, -WHEEL, 10.8, C.hub); O(cx, -WHEEL, 4.4, C.hubS); });
    });
  };

  /* ================================================================ the cars ================================================================ */
  /* the bodies are drawn 124 long and shown 1.1275 times that: 140 long, 52 high, the size a car has beside a 290 long truck */
  var CAR_K = 1.1275, CAR_R = 11, CAR_REAR = 25, CAR_FRONT = 99, DARK = "#1b2b52", DARK_LIT = "#4f7bb0", TRIM = "#1d2947";
  /* body, shade, edge in the sun: pearl white, slate blue, deep green */
  var PAINT = [["#e3e8f1", "#a4afca", "#ffffff"], ["#5f79ab", "#40558a", "#a3b7da"], ["#3d8f82", "#28666b", "#8cc7b4"]];
  /* the same three in the low sun of scene 05: only the edge that takes the light is warm */
  var GOLDEDGE = ["#ffeac0", "#e6cfae", "#d3dcae"];
  /* three bodies: 0 a compact hatchback, 1 a saloon, 2 a tall family van. shell = the whole side, glass = the side windows in one piece, screen = the windscreen from its edge,
     post = the pillar between the doors, doors = the door joints, seat = the head rests, mirror = its left end, line = height of the shoulder at the tail and at the nose */
  var BODY = [
    { shell: "M3 -16L3.4 -27Q3.6 -31 6 -33.6L13 -43.4Q15 -46 19 -46H58Q66 -46 72 -42.2L90 -30.8Q106 -28.8 114 -25.8Q121 -23 121.8 -16V-12Q121.8 -8.6 118 -8.6H7Q3 -8.6 3 -12Z",
      glass: "M12 -32.6L17.6 -41Q18.8 -42.8 21 -42.8H57.4Q63.6 -42.8 68.4 -39.6L79.4 -32Q79 -31.4 78 -31.4H13Q11.4 -31.4 12 -32.6Z", screen: "M64.4 -44.4Q68.6 -43.8 71.4 -42L88.6 -31H83.4L69 -40.9Q66.6 -42.6 63 -43.2Z",
      post: 47, doors: [47, 82], seat: [30, 55], mirror: 74, tail: "M0 -38H8.6L7.4 -27.4Q7.2 -26 5.8 -26H0Z" },
    { shell: "M2 -14L2.4 -27Q2.8 -31 7 -31.6L21 -33.2L35 -42.4Q39 -45 45 -45H61Q69 -45 75 -41.6L93 -31Q108 -28.8 115.4 -25.8Q122 -23 122.4 -16V-12Q122.4 -8.6 118.6 -8.6H6Q2 -8.6 2 -12Z",
      glass: "M28.6 -32.6L38 -39.6Q40.4 -41.8 45 -41.8H60.4Q67 -41.8 71.6 -39L82 -32.4Q81.6 -31.6 80.6 -31.6H29.4Q27.8 -31.6 28.6 -32.6Z", screen: "M67 -43.6Q71.6 -43 74.4 -41.3L91.6 -31.2H86.2L72 -40.2Q69.6 -41.8 65.6 -42.4Z",
      post: 56, doors: [36, 56, 85], seat: [44, 63], mirror: 77, tail: "M0 -31.6H13.6L12.4 -27Q12 -25.6 10.4 -25.6H0Z" },
    { shell: "M2.4 -14V-36L5.6 -44Q6.6 -46.2 9.4 -46.2H76Q82 -46.2 86 -42.8L99 -30.8Q111 -28.8 116.4 -25.6Q122 -22 122.2 -15V-12Q122.2 -8.6 118.4 -8.6H6.2Q2.4 -8.6 2.4 -12Z",
      glass: "M9 -32.8L12 -41.6Q12.6 -43 14.4 -43H75Q79 -43 82 -40.4L90.6 -32.6Q90.4 -31.8 89.4 -31.8H10Q8.6 -31.8 9 -32.8Z", screen: "M79.6 -45Q83 -44.4 85.4 -42.5L97.8 -31H93L82.8 -40.8Q81 -42.8 78 -43.6Z",
      post: 62, doors: [36, 62, 91], seat: [24, 47, 70], mirror: 85, tail: "M0 -42H6.4L7 -40V-26Q7 -24.6 5.6 -24.6H0Z" }
  ];
  /* body b in paint p; everything but the turning wheels */
  function carBody(b, p, gold) {
    var B = BODY[b], c = PAINT[p][0], s = PAINT[p][1], l = gold ? GOLDEDGE[p] : PAINT[p][2], i;
    R(4, -2.8, 122, 6.4, E.rgba(C.ink, .4), 3.2); R(10, -13, 104, 8, TRIM, 3);
    F(B.shell, c);
    E.clip(B.shell, function () {
      R(0, -47, 124, 2.6, l);                                                                       // the roof in the sun
      F("M0 -21.6Q60 -24.4 124 -19V-8H0Z", s);                                                       // the flank turned under
      F("M0 -30.6H84Q108 -29 124 -23V-20.8Q108 -26.4 84 -28.2H0Z", l);                               // the shoulder in the sun
      R(0, -12.8, 124, 5, TRIM);                                                                    // the sill and the feet of the bumpers
      B.doors.forEach(function (x) { R(x - .7, -31, 1.4, 18.4, mix(s, TRIM, .45)); });
      [CAR_REAR, CAR_FRONT].forEach(function (x) { O(x, -CAR_R, 13.2, TRIM); });
    });
    F(B.glass, DARK);
    E.clip(B.glass, function () {
      B.seat.forEach(function (x) { R(x - 3, -39.4, 6, 10, mix(DARK, C.ink, .55), 2.4); });
      F("M" + (B.post + 14) + " -47H" + (B.post + 22) + "L" + (B.post + 12) + " -28H" + (B.post + 4) + "Z", DARK_LIT); F("M" + (B.post - 17) + " -47H" + (B.post - 6) + "L" + (B.post - 16) + " -28H" + (B.post - 27) + "Z", DARK_LIT); F("M" + (B.post - 21) + " -47H" + (B.post - 19) + "L" + (B.post - 29) + " -28H" + (B.post - 31) + "Z", DARK_LIT);
      R(B.post - 1.5, -47, 3, 20, TRIM);
    });
    F(B.screen, "#a9cbe2");
    for (i = 0; i < B.doors.length - 1; i++) R(B.doors[i] + 3, -26.4, 7, 2.2, mix(s, TRIM, .5), 1.1); if (B.doors.length < 3) R(B.doors[0] - 11, -26.4, 7, 2.2, mix(s, TRIM, .5), 1.1);
    F("M" + (B.mirror + 1.4) + " -35.2H" + (B.mirror + 6) + "Q" + (B.mirror + 8.4) + " -35.2 " + (B.mirror + 7.8) + " -32.4L" + (B.mirror + 7) + " -30H" + B.mirror + "Z", mix(s, TRIM, .3));
    E.clip(B.shell, function () {
      F(B.tail, mix(C.verS, C.navy, .1)); R(0, -29.4, 5, 2.4, "#ff9a7a");
      F("M104 -28.4L124 -24V-19H115Q107 -21 104 -28.4Z", TRIM); F("M106.6 -26.6L124 -22.4V-20.4H115.6Q109.4 -21.8 106.6 -26.6Z", "#fbf6e4");
      R(116.4, -16.4, 8, 3, mix(s, TRIM, .6), 1);
    });
  }
  /* the wheel: tyre, rim, a pale cover with three long slots. Three, because a car that overtakes turns it 38 degrees a frame, and with five spokes the eye saw it roll
     backwards; slots and not spokes, because three spokes in a ring are a car maker's badge */
  function carFace(fast) {
    var ring = mix(C.hub, "#33436f", .5); O(0, 0, CAR_R, C.tyre); O(0, 0, 7.8, C.hubS); O(0, 0, 6.9, C.hub); if (fast) F(band(0, 0, 3.4, 6, 0, 359.9), ring);
    for (var i = 0; i < 3; i++) F(band(0, 0, 3.4, 6, i * 120 - 38, i * 120 + 38), fast ? mix(ring, "#33436f", .6) : "#33436f"); O(0, 0, 1.8, C.hubS);
  }
  function carWheel(res, fast) { return E.art("car-wheel" + (fast ? "F" : "") + "-" + res, [-11.5, -11.5, 23, 23], res, function () { carFace(fast); }); }

  /* K.car(x, y, k, i, dist, bake, o): a quiet modern car, 140 long, 52 high at k 1.
       i      which one: 0 compact, 1 saloon, 2 wagon, each in its own colour; 3 to 8 the same bodies in the other two colours
       dist   distance driven, in the units of x, growing as it drives (one turn = 2 pi x K.car.R x k)          bake   as for K.truck
       o.left   true: it drives to the left; x is still its left end (now the nose), and the wheels turn the other way
       o.gold   true: in the low sun of scene 05
       o.speed  units a second over the road: when it is fast the slots of the wheels run together into a ring, but one still sees them turn */
  K.car = function (x, y, k, i, dist, bake, o) {
    k = (k || 1) * CAR_K; i = E.mod(i || 0, 9);
    if (!E.seen(x - 4 * k, 134 * k)) return;
    var b = i % 3, p = (b + Math.floor(i / 3)) % 3, res = bakeAt(bake ? bake * CAR_K : k * E.lay.k), turn = (dist || 0) / (CAR_R * k) % TAU, left = !!(o && o.left), x0 = left ? x + 124.2 * k : x, d = left ? -k : k, gold = !!(o && o.gold);
    E.put(E.art("car-" + b + p + (gold ? "g" : "") + "-" + res, [0, -48, 128, 53], res, function () { carBody(b, p, gold); }), x0, y, k, 0, left);
    var w = carWheel(res, o && Math.abs(o.speed) / k > 330);
    E.put(w, x0 + CAR_REAR * d, y - CAR_R * k, k, left ? -turn : turn); E.put(w, x0 + CAR_FRONT * d, y - CAR_R * k, k, left ? -turn : turn);
  };
  /* K.carWheel(x, y, r, dist, speed): only the wheel, about its middle, r = its radius: for a bus or a van whose body is baked elsewhere. dist grows to the right and falls to the left */
  K.carWheel = function (x, y, r, dist, speed) { var k = r / CAR_R; E.put(carWheel(bakeAt(k * E.lay.k), Math.abs(speed || 0) / k > 330), x, y, k, (dist || 0) / r % TAU); };
  /* THE OTHER TWO OF THE ROAD, the same drawing in scene 03 and in 05; each scene gives its own paint p and draws the turning wheels itself (K.coach.W = the two axles, .R the radius, .L, .H the size).
     Units as K.truck's: a coach is a little longer than our 4-ton truck and nearly as high, the timber lorry two thirds of it. p: body, shade, light (the edge in the sun), glass, belt, beltL (coach), wood [3] (lorry) */
  var SKYGLASS = "#a9cbe2", LAMPW = "#fbf6e4";
  K.coach = function (p) {
    var SHELL = "M0 -13V-112Q0 -122 10 -122H266Q281 -122 286.4 -108L299 -66Q300 -62 300 -56V-16Q300 -11 295 -11H3Q0 -11 0 -13Z", joint = mix(p.shade, TRIM, .45), i, x;
    R(6, -3, 296, 8, E.rgba(C.ink, .4), 4); R(12, -17, 276, 11, TRIM, 4); R(66, -128, 96, 8, p.shade, 2.5); R(66, -128, 96, 2.6, p.light, 1.3);
    F(SHELL, p.body);
    E.clip(SHELL, function () {
      R(0, -35, 300, 20, mix(p.body, p.shade, .55)); R(0, -50, 300, 12, p.belt); R(0, -38, 300, 3.4, p.beltL);                                                 // luggage flaps, the coloured band
      F("M266 -123L288 -66V-10H304V-123Z", E.rgba(p.shade, .7)); R(0, -122, 272, 3.6, p.light); R(0, -122, 3, 72, p.light);                                       // the front turned from the sun; the roof's and the tail's edge in it
      R(0, -17, 300, 8, TRIM); [92, 130, 196].forEach(function (x) { R(x, -34, 1.6, 17, joint); R(x + 7, -25, 9, 2.6, joint, 1.3); });
      [142.6, 185].forEach(function (x) { R(x, -114, 1.6, 97, joint); }); R(174, -58, 8, 3, joint, 1.5); [215, 262].forEach(function (x) { R(x, -34, 1.6, 17, joint); });       // the door in the side and its handle
      K.coach.W.forEach(function (x) { O(x, -K.coach.R, 21.4, TRIM); });
      R(0, -34, 4.4, 15, C.verS, 1.4); R(0, -56, 3.4, 5, C.verS, 1);
    });
    /* the long band of glass: five panes with their posts, head rests, one broad light on each */
    R(8, -110, 222, 46, DARK, 4);
    for (i = 0; i < 5; i++) { x = 11 + i * 43.8; E.clip("M" + x + " -107H" + (x + 41) + "V-67H" + x + "Z", function () { R(x, -107, 41, 40, i ? p.glass : mix(p.glass, DARK, .5)); R(x, -107, 41, 8, mix(p.glass, DARK, .55)); [9, 28].forEach(function (d) { R(x + d, -80, 9, 16, mix(p.glass, DARK, .6), 3); }); if (i) { F("M" + (x + 20) + " -107h11l-14 40h-11Z", mix(p.glass, SKYGLASS, .46)); F("M" + (x + 34) + " -107h3l-14 40h-3Z", mix(p.glass, SKYGLASS, .46)); } }); }
    /* the driver's window and the windscreen from its edge */
    var DW = "M236 -110H260Q266 -110 268.4 -104.4L280.4 -70Q281.6 -64 277 -64H240Q236 -64 236 -68Z"; F(DW, DARK); E.clip(DW, function () { R(236, -101, 48, 40, p.glass); F("M239 -64V-79Q239 -84 244 -84H248Q252 -84 252.6 -80L255 -64Z", DARK); E.line("M262 -82L267 -69", DARK, 3); F("M254 -110h9l-15 46h-9Z", mix(p.glass, SKYGLASS, .5)); });
    F("M269 -114.6L275 -116.6Q280 -113 282.6 -106L296.4 -64L289 -61.6Z", DARK); F("M274 -113L276.4 -112.4Q279 -109 280.4 -105L294 -65.4L290.4 -64.4Z", SKYGLASS);
    E.line("M280 -115H299", TRIM, 3); R(295, -114, 8, 27, TRIM, 3); R(295, -112, 2.8, 23, mix(TRIM, p.light, .4), 1.4);                                                                   // the mirror
    E.clip(SHELL, function () { F("M280 -37Q280 -39 282 -39H302V-26H287Q284.6 -26 283.6 -28.4Z", TRIM); R(288, -36.4, 14, 8, LAMPW, 2); R(283, -36.4, 3.6, 7, mix(C.warm, C.ver, .45), 1.4); });
    R(272, -21, 29, 9, mix(p.shade, TRIM, .25), 3); R(272, -21, 29, 2.8, mix(p.shade, p.light, .5), 1.4);
  };
  K.coach.W = [60, 238]; K.coach.R = 16.5; K.coach.L = 303; K.coach.H = 122; K.coach.BOX = [-4, -130, 312, 137];
  K.logs = function (p) {
    var CABS = "M157 -14V-78Q157 -84 163 -84H183Q189.4 -84 192 -77.6L203.4 -50Q205 -46 205 -41V-18Q205 -14 201 -14Z", joint = mix(p.shade, TRIM, .45), GL = "M165 -73.6Q165 -76 167.4 -76H181.6Q184.6 -76 185.8 -73L194 -52.6Q195 -50 192.4 -50H167.4Q165 -50 165 -52.4Z";
    R(5, -3, 200, 7, E.rgba(C.ink, .4), 3.5); R(2, -27, 152, 7, C.steel); R(2, -27, 152, 2, C.steelL); R(2, -20, 160, 8, C.navy); R(60, -14, 92, 4, C.hubS, 2);
    [[3, 148, 0], [9, 145, 1], [5, 149, 2], [13, 139, 0]].forEach(function (q, j) { var l = q[0], w = q[1] - l, y = -39 - j * 11.8, c = p.wood[q[2]]; R(l, y, w, 11.8, c, 3.6); R(l + 4, y + 1.2, w - 6, 2.4, mix(c, "#fff0d2", .42), 1.2); R(l + 2, y + 8, w - 3, 3.4, mix(c, C.trunk, .32), 1.6); O(l + 3.6, y + 5.9, 5.8, "#f0d6aa"); O(l + 3.6, y + 5.9, 2.4, mix(c, C.trunk, .1)); });
    [28, 112, 149].forEach(function (x) { R(x, -80, 5.4, 58, C.steel, 1.4); R(x, -80, 1.8, 56, C.steelL, .9); }); K.logs.W.forEach(function (x) { O(x, -K.logs.R, 19.4, TRIM); }); R(0, -27, 4.6, 10, C.verS, 1.4);
    F(CABS, p.body);
    E.clip(CABS, function () {
      F("M184 -86L200 -46V-10H210V-86Z", E.rgba(p.shade, .8)); R(157, -29, 50, 16, mix(p.shade, TRIM, .3)); R(157, -84, 28, 3, p.light); R(157, -84, 2.6, 56, p.light); R(162, -46.6, 34, 2, p.light);
      R(161.4, -79, 1.6, 52, joint); E.line("M187.6 -79L198 -53V-29", joint, 1.6, "butt"); R(166, -42, 9, 2.8, TRIM, 1.4); O(K.logs.W[1], -K.logs.R, 20, TRIM);
    });
    F(GL, p.glass); E.clip(GL, function () { R(163, -77, 34, 6, mix(p.glass, DARK, .55)); F("M165 -49V-61Q165 -65 169 -65H171.6Q174.6 -65 175 -62L177 -49Z", DARK); E.line("M184 -62L187.6 -52", DARK, 2.6); F("M178 -77h7.4l-10.6 28h-7.4Z", mix(p.glass, SKYGLASS, .6)); });
    F("M187.6 -80.6L191 -80Q193 -78 194 -75.4L203 -52L199 -50Z", DARK); F("M191 -78Q192 -76.6 192.8 -74.6L201.4 -52.4L199.6 -51.8L190 -77.4Z", SKYGLASS);
    E.line("M191 -77H203", TRIM, 2.4); R(200, -77, 6.4, 19, TRIM, 2.4); R(200, -75.4, 2.2, 16, mix(TRIM, p.light, .4), 1.1);
    E.clip(CABS, function () { F("M191 -40Q191 -41.4 192.4 -41.4H206V-31H196Q194.4 -31 193.6 -32.6Z", TRIM); R(196.4, -39.4, 10, 6.4, LAMPW, 1.8); R(192.8, -39.4, 2.6, 5.4, mix(C.warm, C.ver, .45), 1.2); });
    R(194, -22, 12.6, 9, mix(p.shade, TRIM, .2), 2.6); R(194, -22, 12.6, 2.6, mix(p.shade, p.light, .5), 1.3);
  };
  K.logs.W = [35, 178]; K.logs.R = 15; K.logs.L = 206; K.logs.H = 86; K.logs.BOX = [-4, -90, 214, 96];
  K.car.R = CAR_R * CAR_K; K.car.L = 140; K.car.H = 52;

  /* ================================================================ the map truck ================================================================ */
  var GLASS_LIT = mix(C.glass, C.white, .62);
  /* K.mapTruck(x, y, heading, k): the same truck from straight above, 27 long at k 1 (map units), about its own middle.
       heading   DEGREES, 0 = to the right, 90 = down the map (what round 2's mapTruckAt returns)
     One navy outline round everything, so it is an object at 40 units; vermilion only as a band across the tail, because on the map
     vermilion means route. The shadow falls right and down whichever way it points. Drawn live: seven fills, sharp at every angle. */
  var MAP = "M-13.5 -4.6Q-13.5 -5.4 -12.7 -5.4H-11.1V-6.1Q-11.1 -6.7 -10.5 -6.7H-8.9Q-8.3 -6.7 -8.3 -6.1V-5.4H7V-6.1Q7 -6.7 7.6 -6.7H9.3Q9.9 -6.7 9.9 -6.1V-5.4H10.9Q13.5 -5 13.5 -2.4V2.4" +
    "Q13.5 5 10.9 5.4H9.9V6.1Q9.9 6.7 9.3 6.7H7.6Q7 6.7 7 6.1V5.4H-8.3V6.1Q-8.3 6.7 -8.9 6.7H-10.5Q-11.1 6.7 -11.1 6.1V5.4H-12.7Q-13.5 5.4 -13.5 4.6Z";
  K.mapTruck = function (x, y, heading, k) {
    k = k || 1; var a = (heading || 0) * Math.PI / 180;
    E.at(x + 1.5 * k, y + 2.2 * k, k, a, function () { R(-13.5, -5.4, 27, 10.8, E.rgba(C.ink, .24), 2); });
    E.at(x, y, k, a, function () {
      F(MAP, C.navyS);
      R(-11.7, -3.6, 16.5, 7.2, C.white, .5); F("M-11.2 -3.6H-9.1V3.6H-11.2Q-11.7 3.6 -11.7 3.1V-3.1Q-11.7 -3.6 -11.2 -3.6Z", C.ver);
      R(6.2, -3.8, 3.6, 7.6, C.cab, .5); F("M9.4 -3.7H9.6Q11.9 -3.3 11.9 -1.6V1.6Q11.9 3.3 9.6 3.7H9.4Z", GLASS_LIT);
    });
  };
})(window);
