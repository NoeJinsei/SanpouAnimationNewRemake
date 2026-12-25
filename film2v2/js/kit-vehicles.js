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
  function shadow(x, w, y, hall) { R(x, y || -3, w, 8, E.rgba(C.ink, hall ? .18 : .26), 4); }

  /* ================================================================ the truck ================================================================ */
  var WHEEL = 18.5, REAR = 50, FRONT = 238, PIVOT = [144, -24];          // the box and the cab pitch about PIVOT
  var GLASS_LIT = mix(C.glass, C.white, .62), LAMP_RED = mix(C.verS, C.navy, .14), LAMP_AMBER = mix(C.warm, C.ver, .45);

  /* the tones that change with the light: 'day' outside, 'hall' inside (cooler white, every shade one step lighter) */
  var TONES = {
    day: { white: C.white, shade: C.whiteS, cab: C.cab, cabS: C.cabS, cabL: C.cabL, frame: C.navyS, steel: C.hubS, steelL: C.hub, rail: C.hub },
    hall: { white: "#f6f8fc", shade: mix(C.whiteS, "#f6f8fc", .12), cab: mix(C.cab, C.cabL, .12), cabS: mix(C.cabS, C.cab, .4), cabL: mix(C.cabL, C.white, .12), frame: mix(C.navyS, C.navy, .5), steel: mix(C.hubS, C.under, .2), steelL: "#f6f8fc", rail: mix(C.hubS, C.under, .3) }
  };

  /* one tyre with its rim, standing still (the face inside it turns); cx = the axle */
  function tyre(cx) {
    var cy = -WHEEL;
    O(cx, cy, WHEEL, C.tyre); F(band(cx, cy, 14, 17, 178, 285), mix(C.tyre, C.steel, .42));
    O(cx, cy, 12.4, C.hubS); F(band(cx, cy, 9, 12.4, 135, 315), C.hub);
  }
  /* the turning face of a wheel, about (0, 0): four holes round the hub. rear = the deep dish of the twin tyres. Never more than four: on the expressway the wheel turns
     35 degrees a picture on a screen that shows 30 a second, and with six holes (alike every 60 degrees) it seemed to roll backwards from 30 on; with four the limit is 45 */
  function face(rear) {
    O(0, 0, 9.8, rear ? mix(C.hubS, C.under, .34) : C.hub);
    for (var i = 0; i < 4; i++) O(Math.cos(i * TAU / 4) * 6.5, Math.sin(i * TAU / 4) * 6.5, 2.3, rear ? C.tyre : C.under);
    O(0, 0, 3.6, rear ? C.hub : C.hubS);
  }

  /* everything that never pitches: shadow, frame, gear between the axles, both tyres */
  function chassis(T) {
    var S = T.frame, S2 = mix(S, C.steel, .4);
    shadow(8, 290, 0, T === TONES.hall);
    R(26, -30, 8, 15, S); R(214, -30, 6, 13, S);                                                                     // no slit between a mud flap and its housing
    F("M26.6 -15V-18.5A23.4 23.4 0 0 1 73.4 -18.5V-15ZM214 -18.5A24 24 0 0 1 262 -18.5V-17H214Z", S);                    // the dark of the wheel housings, the rear mudguard
    R(219, -50, 50, 30, S);                                                                                      // behind the front arch, so that no sky shows when the cab lifts
    R(2, -40, 270, 12, S); R(0, -38, 217, 3.4, S2);                                                              // the frame rail and its lit flange
    R(204, -50, 15, 12, S);                                                                                  // gearbox and mounts, seen in the gap behind the cab
    R(4, -30, 5, 12, S); R(-4, -23, 17, 6, T.steel, 2); R(-4, -23, 17, 2.6, T.steelL, 1.3);                        // rear bumper bar on its bracket
    R(-1, -37, 7, 9, LAMP_RED, 2);                                                                               // tail lamp
    F("M22 -30L27 -30L27 -7Q27 -6 26 -6L21.5 -6Q20.6 -6 20.7 -7Z", C.tyre);                                       // rear mud flap
    R(82, -30, 4, 15, S); R(106, -30, 4, 15, S); R(76, -28.4, 42, 4.6, T.rail, 2); R(76, -18, 42, 4.6, T.rail, 2);   // side guard
    R(123, -31, 24, 20, S2, 3); R(123, -31, 24, 5, mix(S2, C.steelL, .45), 2.5); R(132, -23, 7, 4, T.steel, 1.5);         // tool box and its latch
    R(152, -31, 44, 21, T.steel, 6); F("M158 -31H190A6 6 0 0 1 196 -25H152A6 6 0 0 1 158 -31Z", T.steelL);                // fuel tank
    F("M152 -15.5H196A6 5.5 0 0 1 190 -10H158A6 5.5 0 0 1 152 -15.5Z", mix(T.steel, C.under, .4)); R(161, -33, 4, 23, S); R(183, -33, 4, 23, S);
    F("M208 -30H215V-6.6Q215 -6 214.4 -6H209.4Q208.8 -6 208.8 -6.8Z", C.tyre);                                     // front mud flap
    tyre(REAR); tyre(FRONT);
  }

  var CAB = "M217 -29V-114Q217 -120 223 -120H257Q265.5 -120 268.4 -112.4L284.6 -70Q288 -61 288 -52V-22H261.5A23.7 23.7 0 0 0 217 -29Z";
  var BOX = "M0 -137A3 3 0 0 1 3 -140H202A4 4 0 0 1 206 -136V-41A3 3 0 0 1 203 -38H3A3 3 0 0 1 0 -41Z";

  /* box and cab, without the rear shutter */
  function body(T) {
    var W = T.white, S = T.shade, soft = mix(W, S, .11), cab = T.cab, low = mix(cab, T.cabS, .5);
    /* ---- the box ---- */
    E.clip(BOX, function () {
      R(0, -140, 206, 102, W); R(5, -140, 50, 102, soft); R(103, -140, 48, 102, soft);              // four side panels: a step of tone at each joint
      R(5, -135, 201, 3.2, mix(W, S, .7)); R(0, -140, 206, 5, W);                                     // the lit top rail and the shade it throws
      R(0, -43, 206, 5, mix(W, S, .8));                                                              // bottom rail
      R(0, -135, 5, 97, mix(W, S, .55)); R(194, -135, 12, 97, S);                                     // rear corner post; the shade side
      R(0, -60, 206, 11, C.ver); R(194, -60, 12, 11, C.verS);
    });
    R(-6, -138.5, 8, 14, mix(S, C.concD, .3), 2);                               // housing of the rear shutter
    E.text("三豊運輸", 98.5, -110, 40, C.navy, 70); E.text("SANPOU", 99.8, -76, 15, C.navy, 420);      // both letterings stand with their middle on 99.5, the middle of the lit side (5 to 194)
    /* ---- the cab ---- */
    F("M219 -116V-131Q219 -134.4 222.6 -134Q247 -131.4 264 -117Z", mix(cab, T.cabL, .7)); F("M224.6 -116V-126.6Q224.6 -128.8 226.8 -128.6Q243 -126.8 256.6 -116Z", mix(cab, T.cabL, .3));   // wind deflector
    F(CAB, cab);
    E.clip(CAB, function () {
      R(217, -120, 60, 4.4, T.cabL); R(217, -120, 4, 92, mix(cab, T.cabL, .5));                          // lit roof edge and back edge
      R(217, -48, 75, 30, low);                                                                          // the lower body, turned under
      F("M268 -112L279.4 -70Q274.4 -69 274.4 -63V-20H292V-70L272 -120Z", T.cabS);                                // the front, away from the light
      F("M225 -112H259L274 -72V-48H225Z", mix(cab, T.cabL, .14));                                         // the door
      F(band(FRONT, -WHEEL, 22, 27.5, 180, 360), T.cabS);                                                 // wheel-arch lip
    });
    F("M226 -104Q226 -108.5 230.5 -108.5H255Q258 -108.5 259 -105.7L271.4 -72H252.5L248 -77H230Q226 -77 226 -81Z", C.glass);       // side window
    E.clip("M226 -104Q226 -108.5 230.5 -108.5H255Q258 -108.5 259 -105.7L271.4 -72H252.5L248 -77H230Q226 -77 226 -81Z", function () {
      F("M226 -109H262L263.4 -104H226Z", C.glassS); F("M241 -104H252L238 -72H227Z", GLASS_LIT);
    });
    F("M266.3 -104.8H271.9L284.5 -72.4Q285 -70.8 284.7 -70H279.4Z", mix(C.glass, C.white, .3)); F("M263.4 -112.4H269L272 -104.6H266.4Z", C.glassS);                 // the windscreen, seen from its edge; .6 over the cab line, so that no navy shows outside it
    F("M254 -121H263.6Q271.4 -121 274.2 -114L277.6 -105.2Q278.4 -103 276 -103.2L272 -103.6L271 -104.4L267 -112Q265 -117 259 -117H254Q252 -117 252 -119Q252 -121 254 -121Z", mix(T.cabS, T.frame, .55));   // sun visor
    R(229, -66, 11, 4, T.frame, 2);                                                                      // door handle
    R(220.4, -102, 3.4, 24, T.steelL, 1.7);                                                              // grab handle
    E.line("M272 -98L284 -98M277.5 -84L284 -84", T.frame, 3); R(282, -105, 8, 25, T.frame, 3.4); R(282, -103, 3.2, 21, mix(T.frame, T.cabL, .5), 1.6);        // mirror on its two stays
    E.clip(CAB, function () { F("M277.6 -58H290V-43H277.6Q275.6 -43 275.6 -45V-56Q275.6 -58 277.6 -58Z", mix(C.white, C.warm, .45)); R(275.6, -58, 5, 15, C.white, 2); F("M275.6 -47.6H290V-43H277.6Q275.6 -43 275.6 -45Z", LAMP_AMBER); });   // head lamp and indicator, cut by the cab's own curve
    R(261, -38, 15, 21, T.frame); R(264, -33.4, 11, 4, T.steel, 1); R(264, -23.6, 11, 4, T.steelL, 1);                                  // the steps up to the door
    F("M274 -38H285.5Q290 -38 290 -33.5V-23Q290 -16.6 283.6 -16.6H276Q274 -16.6 274 -18.6Z", T.steelL); F("M274 -24H290V-23Q290 -16.6 283.6 -16.6H276Q274 -16.6 274 -18.6Z", T.steel); F("M290 -33.6V-28.4H282.6Q280.6 -28.4 280.6 -31Q280.6 -33.6 282.6 -33.6Z", mix(T.steel, C.under, .5)); R(284.6, -33.6, 5.4, 5.2, C.white, 1.6);   // bumper with its fog lamp
  }
  /* the rear shutter seen from its edge; open 0..1: it runs up into its housing */
  function shutter(T, open) { var h = 88 * (1 - open) + 4; R(-5, -130, 7, h, mix(T.shade, C.concD, .16)); R(-6, -130 + h, 7, 4, mix(T.steel, C.under, .4), 1); }

  /* K.truck(x, y, k, o): the Sanpou 4-ton box truck, 290 long, 140 high at k 1.
       x, y   rear end of the box on the tyre line          k    size
       o.dist   distance driven, in the units of x: turns the wheels (one turn = 2 pi x K.truck.R x k)
       o.pitch  degrees, box and cab only: + = nose down (braking), - = nose up (pulling away)
       o.door   0 shut .. 1 open: the rear shutter, x -5 to 0, runs up into its housing; the opening is y -122 to -38
       o.light  'day' (default) or 'hall'
       o.bake   the largest k x zoom of the shot when the camera zooms (truck 1, 2: 1.6; truck 3: 1.25); without it, today's size
       o.live   true: no sprites, for use inside a scene's own E.art */
  K.truck = function (x, y, k, o) {
    k = k || 1; o = o || {};
    var light = o.light === "hall" ? "hall" : "day", T = TONES[light], turn = (o.dist || 0) / (WHEEL * k) % TAU, pitch = (o.pitch || 0) * Math.PI / 180, open = E.clamp(o.door || 0, 0, 1);
    if (o.live) {
      E.at(x, y, k, 0, function (c) {
        chassis(T); E.at(REAR, -WHEEL, 1, turn, function () { face(true); }); E.at(FRONT, -WHEEL, 1, turn, function () { face(false); });
        c.translate(PIVOT[0], PIVOT[1]); c.rotate(pitch); c.translate(-PIVOT[0], -PIVOT[1]); shutter(T, open); body(T);
      });
      return;
    }
    if (!E.seen(x - 14 * k, 320 * k)) return;
    var b = bakeAt(o.bake || k * E.lay.k), id = light + b;
    E.put(E.art("truck-chassis-" + id, [-6, -52, 306, 59], b, function () { chassis(T); }), x, y, k);
    E.put(E.art("truck-wheelR-" + b, [-11, -11, 22, 22], b, function () { face(true); }), x + REAR * k, y - WHEEL * k, k, turn);
    E.put(E.art("truck-wheelF-" + b, [-11, -11, 22, 22], b, function () { face(false); }), x + FRONT * k, y - WHEEL * k, k, turn);
    E.at(x + PIVOT[0] * k, y + PIVOT[1] * k, k, pitch, function (c) { c.translate(-PIVOT[0], -PIVOT[1]); shutter(T, open); });
    E.put(E.art("truck-body-" + id, [-8 - PIVOT[0], -141 - PIVOT[1], 300, 126], b, function (c) { c.translate(-PIVOT[0], -PIVOT[1]); body(T); }), x + PIVOT[0] * k, y + PIVOT[1] * k, k, pitch);
  };
  K.truck.R = WHEEL; K.truck.L = 290; K.truck.H = 140;

  /* K.smallTruck(x, y, k): the same truck far away (k .34 = 99 long): the same measures, only the shapes that still read, no letters.
     A still drawing, drawn live: bake it with what it stands in front of. */
  K.smallTruck = function (x, y, k) {
    E.at(x, y, k || .34, 0, function () {
      var T = TONES.day;
      R(6, -5, 292, 15, E.rgba(C.ink, .24), 7);
      R(2, -42, 278, 16, T.frame); R(92, -32, 92, 18, T.steel, 6);
      R(0, -140, 206, 102, C.white, 6); R(0, -140, 9, 102, mix(C.white, C.whiteS, .6), 4); F("M176 -140H200A6 6 0 0 1 206 -134V-44A6 6 0 0 1 200 -38H176Z", C.whiteS);
      R(0, -64, 206, 16, C.ver); R(176, -64, 30, 16, C.verS);
      F("M219 -116V-131Q219 -134.4 222.6 -134Q247 -131.4 264 -117Z", mix(T.cab, T.cabL, .6));
      F(CAB, T.cab); E.clip(CAB, function () { R(217, -120, 52, 9, T.cabL); F("M272 -68H292V-20H272Z", T.cabS); R(276, -60, 16, 13, C.warm, 3); });
      F("M227 -103H256L268 -68H227Z", C.glass); F("M242 -103H254L240 -68H228Z", GLASS_LIT);
      R(279, -108, 10, 30, T.frame, 4); R(272, -40, 18, 23, T.steelL, 5);
      [REAR, FRONT].forEach(function (cx) { O(cx, -WHEEL, 20, C.tyre); O(cx, -WHEEL, 10, C.hub); });
    });
  };

  /* ================================================================ the cars ================================================================ */
  /* the bodies are drawn 124 long and shown 1.1275 times that: 140 long, 52 high, the size a car has beside a 290 long truck */
  var CAR_K = 1.1275, CAR_R = 11, CAR_REAR = 25, CAR_FRONT = 99, DARK = mix(C.glassS, C.ink, .62), DARK_LIT = mix(DARK, C.glass, .5);
  var PAINT = [[MAT.pale[0], MAT.pale[1]], [MAT.pale[1], mix(MAT.pale[1], MAT.slate[1], .55)], [MAT.sage[0], MAT.sage[1]]];
  /* three bodies: 0 a compact hatchback, 1 a saloon, 2 a tall wagon. shell = the whole side, roof = what is left bright on top,
     glass = the side windows in one piece, post = where the pillar between the doors stands, mirror = its left end */
  var BODY = [
    { shell: "M2 -17V-29Q2 -33 5 -35L13 -42.6Q16 -45.6 21 -45.8Q46 -47 62 -45.4Q69 -44.6 75 -40.6L89 -31.4L112 -27.4Q121 -25.4 122.4 -18.6L122.8 -14.6Q122.8 -9 115 -9H10Q2 -9 2 -14.6Z",
      glass: "M13.5 -32.4L21 -40Q22.6 -41.6 25 -41.8Q46 -42.8 60.6 -41.4Q66 -40.8 70.4 -37.8L79.6 -31.4Q58 -29.6 13.5 -31Z", post: 47, mirror: 73, tail: "M0 -40H9V-26.6Q9 -25 7.4 -25H0Z", lamp: "M108 -28L109 -31H126V-21.4H121L112 -22.6Q108.6 -23.4 108 -28Z" },
    { shell: "M1.4 -16V-27Q1.6 -31.6 6 -32.2L20 -34.2L33 -41.6Q38 -44.2 44 -44.6Q58 -45.4 67 -43.6Q73 -42.4 78 -39L90 -31L112 -27.2Q121.4 -25.2 122.6 -18.4L123 -14.6Q123 -9 115 -9H9.4Q1.4 -9 1.4 -14.6Z",
      glass: "M25.6 -32.4L36.4 -38.9Q40.4 -41 45.4 -41.2Q58 -41.8 66 -40.2Q71 -39.2 75 -36.4L82 -31.2Q58 -29.6 25.6 -31Z", post: 54, mirror: 78, tail: "M0 -36H13L12 -27.4Q11.8 -26 10.4 -26H0Z", lamp: "M108 -27.8L109 -31H126V-21.2H121L112 -22.4Q108.6 -23.2 108 -27.8Z" },
    { shell: "M2 -17V-33L7.4 -43.4Q8.8 -46 12 -46H69Q75 -46 79.6 -42.4L93 -31.6L111 -28.6Q120.6 -26.8 122 -20L122.8 -14.6Q122.8 -9 115 -9H10Q2 -9 2 -14.6Z",
      glass: "M10 -32.6L13.4 -40.6Q14 -42 16 -42H67.4Q72 -42 75.4 -39.2L84 -31.6Q58 -30.4 10 -31.4Z", post: 44, mirror: 77.4, tail: "M0 -39H6.6Q8.2 -39 8.2 -37.4V-24.6Q8.2 -23 6.6 -23H0Z", lamp: "M106.6 -29.2L107.6 -32H126V-22.2H120.6L111 -23.2Q107.2 -24 106.6 -29.2Z" }
  ];
  /* body b in paint p with both tyres; everything but the turning wheel faces */
  function carBody(b, p) {
    var B = BODY[b], c = PAINT[p][0], s = PAINT[p][1], lit = mix(c, C.white, .55), arch = mix(C.tyre, C.ink, .4);
    shadow(5, 122, -2.6); R(10, -12, 104, 7, arch, 3);
    F(B.shell, c);
    E.clip(B.shell, function () {
      R(0, -47, 80, b === 1 ? 4.2 : 3.2, lit);                                                                  // the roof in the sun
      F("M0 -20Q60 -24.4 124 -19.6V-8H0Z", mix(c, s, .7)); R(0, -12.6, 124, 5, mix(s, C.under, .5));   // the flank turned under; the sill
      F("M0 -30.4Q60 -32 124 -27.4V-24.8Q60 -29.2 0 -27.8Z", lit);                                      // the shoulder line
      F(band(CAR_REAR, -CAR_R, 0, 12.6, 180, 360) + band(CAR_FRONT, -CAR_R, 0, 12.6, 180, 360), arch); R(CAR_REAR - 12.6, -11.2, 25.2, 4, arch); R(CAR_FRONT - 12.6, -11.2, 25.2, 4, arch);
    });
    F(B.glass, DARK); E.clip(B.glass, function () { F("M" + (B.post + 13) + " -47H" + (B.post + 21) + "L" + (B.post + 11) + " -28H" + (B.post + 3) + "Z", DARK_LIT); F("M24 -47H30L20 -28H14Z", DARK_LIT); R(B.post - 1.7, -47, 3.4, 20, mix(c, s, .5)); });
    R(B.post - 17, -26.6, 7, 2.8, s, 1.4); R(B.post + 4, -26.6, 7, 2.8, s, 1.4);                      // door handles, each at the left end of its door
    E.at(B.mirror, 0, 1, 0, function () { F("M1 -34.4H6Q8 -34.4 7.4 -32L6.6 -29.4H0Z", s); });   // mirror, on the front corner of the window
    E.clip(B.shell, function () { F(B.tail, LAMP_RED); E.at(-1.2, 1.2, 1, 0, function () { F(B.lamp, s); }); F(B.lamp, C.white); });
    [CAR_REAR, CAR_FRONT].forEach(function (cx) { O(cx, -CAR_R, CAR_R, C.tyre); O(cx, -CAR_R, 7.6, C.hubS); });
  }
  /* the turning face of a car's wheel: a pale cover with three long slots. Three, because a car that overtakes turns it 38 degrees a frame, and with five spokes the eye saw it roll
     backwards; slots and not spokes, because three spokes in a ring are a car maker's badge */
  function carFace() { O(0, 0, 7, C.hub); for (var i = 0; i < 3; i++) F(band(0, 0, 3.5, 6, i * 120 - 38, i * 120 + 38), C.under); O(0, 0, 1.7, C.hubS); }

  /* K.car(x, y, k, i, dist, bake): a quiet modern car, 140 long, 52 high at k 1.
       i      which one: 0 compact, 1 saloon, 2 wagon, each in its own colour; 3 to 8 the same bodies in the other two colours
       dist   distance driven, in the units of x (one turn = 2 pi x K.car.R x k)          bake   as for K.truck */
  K.car = function (x, y, k, i, dist, bake) {
    k = (k || 1) * CAR_K; i = E.mod(i || 0, 9);
    if (!E.seen(x - 4 * k, 134 * k)) return;
    var b = i % 3, p = (b + Math.floor(i / 3)) % 3, res = bakeAt(bake ? bake * CAR_K : k * E.lay.k), turn = (dist || 0) / (CAR_R * k) % TAU;
    E.put(E.art("car-" + b + p + "-" + res, [0, -48, 130, 55], res, function () { carBody(b, p); }), x, y, k);
    var w = E.art("car-wheel-" + res, [-8, -8, 16, 16], res, carFace);
    E.put(w, x + CAR_REAR * k, y - CAR_R * k, k, turn); E.put(w, x + CAR_FRONT * k, y - CAR_R * k, k, turn);
  };
  K.car.R = CAR_R * CAR_K; K.car.L = 140; K.car.H = 52;

  /* ================================================================ the map truck ================================================================ */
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
