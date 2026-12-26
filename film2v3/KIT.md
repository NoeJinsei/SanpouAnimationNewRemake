# The kit, call by call

Written by the art director who made the drawings agree. `kit-*.js` files.

```
Load order: kit-core, kit-vehicles, kit-handling, kit-air, kit-tower, kit-sanpou, kit-city, kit-nature. Unless said otherwise (x, y) is the foot on the left and y the ground line. "Draws live" = bake it with E.art. "Own sprite" = call it every frame. key = "day" (default) or "gold" (scene 05).

== kit-core.js ==
K.C: the palette (white, whiteS, navy, navyS, cab, cabS, cabL, ver, verS, verL, steel, steelL, glass, glassS, warm, conc, concS, concD, under, road, roadLine, roadEdge, tree, treeS, treeD, treeDS, treeL, trunk, tyre, hub, hubS, fork, forkS, box, boxS, boxL, carton[3], ink, sea, shallow, mark, land, border, other, otherB).
K.MAT: { cream, pale, clay, sage, slate, glass, tea }, each [body, shade].
K.M: the shared motion.
  Values and paths: walk(x0, knots) returns f(t); LINE = 860; cam(t); B(); B5() = scene 05's scale: 1 wide, .85 upright from 900 units (tablets), .7 phones; zoom(t); truck1(t); truck2(t); box(t) = the box's FRONT edge; fork(t); lift(t); land(t, a, b).
  Layers: layer(t, scene, f, fn, dx, flat); far3(t, f, fy, fn, dx); near3(t, fn); layer5(t, fy, fn, dx).

== kit-vehicles.js == (rear end on the tyre line, facing right, except mapTruck)
K.truck(x, y, k, o): the 4-ton wing truck, 290 x 140 at k 1. Own sprites, four images a truck. K.truck.R 18.5, .L 290, .H 140, .DOOR 40.
  o.dist = way driven in the units of x (turns the wheels). o.speed = units a second: over about 60 the holes of the wheels run together step by step; always give it when it drives.
  o.pitch degrees, all that hangs on the springs: + nose down (braking), - nose up (pulling away); 2.7 is the most it should do. o.nod degrees, the cab on its own mounts, on top of pitch, up to 1.7.
  o.heave units the body rides higher (+) or lower (-), the wheels stay on the road: empty +3.2, loaded -3.6. o.sway degrees, mud flaps and mirror hanging back: 15 at full speed, up to 34.
  o.door 0 shut .. 1 open: the rear doors swing back and cover x -40 to 0, y -137 to -40; the opening is y -134 to -42.
  o.brake, o.blink, o.beam 0..1 = lamps; o.pool 0..1 = the head lamps' light on the road ahead (x 296 to 520).
  o.warm 0..1 = under the tunnel's lamps: the white stays white, its edges turn gold; o.warmX = [x0, x1] = only this stretch of the truck. o.glint = [x, ..] = where the lamps are, in the truck's units: each lays a bright mark on
    the roof, a clear field on the side (a little shade between two, lamps 123 apart) and one gleam that runs over the door glass. Lay no veil or glow OVER a truck that is lit this way: it turns brown.
  o.light 'day' (default) or 'hall'. o.bake = the largest k x zoom of the shot when the camera zooms. o.live = true: no sprites, for use inside a scene's own E.art.
K.car(x, y, k, i, dist, bake, o): 140 long, 52 high at k 1. Own sprites, three images. K.car.R 12.4025, .L 140, .H 52.
  i = 0 compact, 1 saloon, 2 family van; 3 to 8 the same bodies in the other two colours. dist = way driven, always growing. bake as for K.truck.
  o.left = true: it drives to the left; x is still its left end (now the nose), its wheels turn the other way. No mirroring, no baking of whole cars needed any more.
  o.speed = units a second over the road: over 330 x k the slots run into a ring that is still seen to turn. The wheel has three slots: with five it seemed to roll backwards.
K.carWheel(x, y, r, dist, speed): only the wheel, about its middle, r its radius: for a bus, van or lorry whose body is baked elsewhere. dist grows to the right, falls to the left. One image.
K.smallTruck(x, y, k): k defaults to .34 (99 long). No letters. Draws live: bake it.
K.mapTruck(x, y, heading, k): plan view about its own middle, 27 long at k 1 in map units. heading in DEGREES, 0 right, 90 down the map. Draws live.

== trucks.js == S.trucks(t): the four trucks from 0 to 27.9. Where they are is K.M.truckX; this file gives them weight. Damped springs over the real acceleration of the path, two gear changes (.98 and 1.92 s after pulling away: the
  nose dips, the cab nods, a new burst of exhaust), brakes, every load of S.loaded(i, t) (the tail goes down, comes level), the engine's start .62 s before pulling away, the road at each axle by itself (joints of the deck, sills of the tunnel).
  Exhaust: puffs that stay with the air, swell and close up again, put together on one small canvas a truck. None in the tunnel. Reads S.mouth, S.lampStep, S.lampAt from tunnel.js.

== kit-handling.js ==
All face right, foot on the left at (x, y). No conveyor anywhere. Everything but the forklifts draws live: bake it.
K.forklift(x, y, { kind, fork, dist, load, tilt, beacon, k, flip, tint, bake }): own sprites, two images; call it every frame.
  kind = counter (gas bottle, forks) | clamp (roll clamp for a standing reel) | reach (narrow, for the racks). Body x 0..72 (reach 0..50), mast to 98, load from K.forklift.HEEL[kind] + 2, 60 wide.
  fork = height of the load's foot above the floor (28 = the sill of a truck at a bay). dist = distance driven, turns the wheels. load = 0..10 as K.pallet, 'reel0'..'reel2' for the clamp, null = none.
  tilt = degrees, + = nose down. beacon = seconds: the roof lamp turns. k = size. flip = it faces left, x is then its rear at the right. tint = [colour, 0..1]: it stands far back in the hall's haze.
  bake = largest zoom of the shot (1.3). Every pair of kind and load, with its k and tint, needs its own job in F2W (s2.js does it).
K.pallet(x, y, i, o): a pallet 60 wide with load i 0..10 (-1 empty), up to 58 high. o.foot false = no contact shadow.
K.carton(x, y, w, h, i, o)   K.reel(x, y, w, h, i, o): a wrapped reel standing.   K.reelEnd(x, y, r, i, o): a reel lying, its end to us; (x, y) = where it touches the ground; o.chock 1 left, 2 right, 3 both.
K.jack(x, y): the hand pallet jack.   K.rack(x, y, i, { end, pale, tint, skip }): one racking bay 180 wide, 334 high, beams at 62, 142, 222, 302.
o.tint = [colour, amount] on pallet, carton, reel, reelEnd and rack: the light of the place it stands in. Far things take more of it, the machines at the openings take none.

== kit-air.js == (angles = direction of travel on the screen in RADIANS, Math.atan2(dy, dx); 0 = right, negative = climbing)
K.plane(x, y, k, angle): (x, y) = middle of the body; k 1 (default) = 150 long, about 75 high; angle -.115 = nose up 6.6 degrees. Own sprite.
K.bird(x, y, k, heading, beat): small dark bird; (x, y) = its body; k 1 = 28 long, up to 44 tip to tip; heading -2.8 = left and climbing; beat = seconds / 2.5 + the bird's own offset (16 whole turns in 40 s). It rises and sinks up to 7 by itself. Draws live, call every frame.
K.gull(x, y, k, beat, heading): white gull from above; k 1 = 44 tip to tip; a fixed beat is a fixed pose (.72 = gliding); without heading it points up the picture. Draws live, call every frame.
K.waterBus(x, y, k, t): goes right, 122 x 38 at k 1; (x, y) = stern at the waterline, t = seconds. Wake about 120 to the left; made for 92.5 k units/s, for another speed pass t = distance gone / (92.5 k); repeats every 40 s.
(No ship here: the two seen from above are drawn in s4.js and seams.js.)

== kit-tower.js ==
K.tower(cx, y, H, t): the whole Tower. cx = middle, y = ground, H = ground to lamp. Leave t out for the still drawing (bake it); with t in seconds it also draws the lights.
K.towerLights(cx, y, H, t): only the beacon and the two warm panes, over the baked Tower. Loops exactly over 40 s.
K.towerBox(cx, y, H): returns [x, y, w, h] for E.art and the "keep" tag.
Use: E.put(E.art('tower', K.towerBox(0, 0, 520), 1, function () { K.tower(0, 0, 520); }), 1720, 664); K.towerLights(1720, 664, 520, t);
On phones (E.V.tall) the steel is drawn thicker: bake again if E.V.tall changes.

== kit-sanpou.js == (all draw live: bake them)
The warehouse of 01 and 02, one place, drawn by s2.js. All its parts are called at (0, 846) and lie at the world's own x.
K.sanpou.front(0, 846, x0, x1): the building with its yard, world x 1112 to 3514; x0, x1 = the piece being baked. The four openings and the long windows are left empty (transparent). Nothing stands on the hall's roof: one level line.
K.sanpou.hall(0, 846): the far end of the hall seen through them, world x 1370 to 3320, in a layer of factor .94: far racks, lamps, floor, the open yard door by bay 4.
K.sanpou.hallNear(i, 0, 846): the goods just inside opening i. 0 flat storage, 1 paper reels, 2 a high rack, 3 the way to the yard. Box [SPOT[i] - 160, -152, 330, 155].
K.sanpou.SPOT[i] = the middle of that view in the hall's own x. K.sanpou.AISLE = the floor line of the machines far back.
  Order: hall, far machines, hallNear, forklifts, shutters, front, light on the ground, signal.
K.sanpou.shutter(): 150 x 150, foot at (0, 0).   K.sanpou.signal(i, 846, go): lamp of bay i, live, go 0 amber .. 1 green.
K.sanpou.house = { sign, left, right, doorW, doorH, ribbon }: its measures. Opening i = the 150 left of K.M.BAY[i].
K.sanpou.depot(x, y, { open }): the depot of 05, 378 long, at (1142, 664). Box [-6, -184, 396, 192]. A small truck before the door: K.smallTruck(x + 66, y, .29).
K.sanpou.signs = { depot: [101, -124, 236, 54] }, from its foot, for E.tag "keep".
s2.js gives the others S.loaded(i, t) = weight aboard truck i and S.bay(i, t) = how far shutter i is up.

== kit-city.js == (all draw live)
K.bld(x, y, w, h, family, mat, crown, seed, o): one building, h to the top of the wall.
  family: flats | offices | ribbon | glass | shop | house.
  mat: cream pale clay sage slate glass tea.
  crown: tank drum cube plant stair garden mast board step chill vault frame dish; "+rail" with any; two together such as "stair+cube"; or none.
  o: { air: "#hex", t: 0..1, foot: false, base: false, seen: [x0, x1] }.
K.house(x, y, w, h, i, { air, t, foot }): Japanese house; w = its walls (eaves about .1 h more each side), h = up to the ridge, i 0..9 (type = i % 5; even i slate roof, odd i tea roof).
K.farRow(x0, x1, y, hMin, hMax, tones, seed): far silhouettes; tones = [body, shade] or [body, shade, body, shade] with a paler row behind.
K.gasHolder(x, y, r, tones): x = its middle.
K.street(items, x, y, o): lays and draws a row by rules D6 and D7. items = [{ w, h, f: family, m: mat, c: crown, s: seed, gap }], all but w and h optional. Returns [{ x, y, w, h }].
K.cityRow05(): the far town across the water of 05, feet on y 664, drawn before the water. The town on the quay is laid out in s5.js (MIDDLE, STREET, TALL) with K.cityParts.lay.
K.cityBox05 = { left: [-706, 524, 1352, 142] }, for E.art.
K.cityParts = { bush(x, y, w, h, P, s), tones(mat, shade, o), lay(list, y, o, before), crowns: [names] }.

== kit-nature.js == (all draw live)
K.fuji(cx, y, w, h, key): cx = middle of the summit, y = the line of its foot (must be hidden by a nearer layer), w = full width there. Snow ends at .345 h on the left and .325 h on the right outline, always inside the cone's one smooth curve; longest tongue .635 h.
K.cloud(x, y, w, i, key): x = left end, y = base, w 280 to 340 for a full cloud, i 0..3 the outline; about .27 w high.
K.tree(x, y, r, i, key): x = the trunk's middle; 2.2 r high and wide; i 0..8 (crown shape i % 3, green floor(i / 3)).
K.bush(x, y, r, i, key): x = its middle; about 2.9 r wide, 1.2 r high; i 0..2 the green.
K.conifer(x, y, h, i, key): x = its middle; about .34 h wide; i 0..2 the green, odd ones slimmer.
K.pine(x, y, h, flip, key): x = its middle; about .95 h wide; flip mirrors the shape, never the light.
K.hedge(x0, x1, y, h, seed, i, key): stands on y, tops up to h, both ends rounded. Under 2 h long it becomes one clump.
K.ridge(x0, x1, y, h, col, seed, key, ends): wooded hill line filled down to y; ends = true brings the crest down to y at both ends, otherwise the ends must be off frame or hidden.
K.paddies(x0, x1, y0, y1, seed, { water, channel }): two rows of rice blocks, about 130 from y0 to y1, painting their whole ground. water = index of the wet block (default 2, -1 none); channel: false leaves out the irrigation channel. Returns [{ x, y, w, h, kind }].
K.grass(x0, x1, y, seed, { h, col }): front turf edge at y, clumps up to 15 high; h = depth below (300).
K.mark(x, y, w, col): water mark, a lens w long from x, y its middle, 3 to 5 high; col defaults to K.C.mark. Cheap enough for every frame.
K.rail(x0, x1): far rail of the road, y 822 to 846, posts 150 apart on the world grid.
K.deck(x0, x1, { rail }): road deck, y 822 to 922, tyres on 860; rail: false leaves the rail out.
K.quay(x0, x1, y, { end, light }): NEW. Stone quay of 05, top edge at y (664), 30 high; blocks and fenders on the world grid, so it can be baked in pieces side by side without a seam. The left end x0 is a drawn corner with a light beacon 40 high and a mooring post; end: false cuts it upright (use it for every piece but the first). Box for E.art: [x0 - 6, y - 42, w + 8, 74]. Draw it after the water and BEFORE the city rows, depot, Tower and trees.
K.pier(x, y0, y1): 80 wide, head 168 wide, x = its middle, from y0 (900) down to the water at y1, with a ripple at its foot. Draw it before K.deck.
```

## Notes

I put the real cast together in three pictures made of kit calls, plus sheet-drawn flat grounds, sky, water and sun. I looked at them at 1x and 2x, fixed the kit files and shot again after each round. Beside design/plan-B.jpg my finale sheet is the cleaner drawing, and I judge the kit ready for the scenes. plan-B still has fuller colour in its lower water and foreground; that is left to the scene 05 artist. No movement was checked and no speed was measured: these are stills at 2160 wide only, with no phone framing. All kit files pass a syntax check.

WHAT DID NOT LOOK LIKE ONE HAND, AND WHAT I CHANGED
1. Cars were too small beside the truck. K.car is now 1.1275 times larger: 140 long, 52 high, wheel radius 12.4025 (was 124 / 46 / 11). THIS CHANGES NUMBERS IN DIRECTION.md:
   - Scene 05: car wheels turn 77 whole times a loop, not 87. Use dist = distance driven and it follows by itself.
   - Scene 05: by the direction's own numbers, all truck and car gaps stay at 190 or more.
   - Scene 03: let the plain car settle at screen x 497, not 520, so that it keeps 280 clear of the truck (it is 224 wide on screen at k 1.6).
2. There were two ways of drawing bushes. The city's bushes and roof gardens (kit-city) are now drawn as K.hedge is: a sunlit rim at the upper left, dark at the ground. The planters of the Sanpou buildings lost their yellow-lime green and use the same two greens. Roof trees got a proper sunlit patch instead of a dot.
3. City colours were too grey beside the trucks and the Tower. K.MAT cream, clay, sage, slate and glass are a little fuller, and the air tint on scene 05's rows went from .07 to .03. These differ slightly from the hex values in DIRECTION.md section 1; use K.MAT, never the written hex.
4. Trees in "gold" light turned beige. They now stay green with warm tops.
5. The office in the hall was as strong as the box. It now has its own quieter steel blue, so the box and the forklift read first.
6. Vehicle shadows were heavier than all others. They are lighter outside, and lighter still when light is 'hall'.
7. Tokyo Tower's deck glass was darker than any other glass. It is now closer to the shared glass colour.
8. The far town across the bay is a little paler.
9. The bridge pier had light hairlines at its head. They are gone, and the head now has its own shaded side.
10. The quay had no drawing at all. NEW: K.quay (coping, stone blocks, fenders, and a drawn left end with a small light beacon and a mooring post).

I tried a flat haze on Mt Fuji's foot and took it out again: it showed hard edges and greyed the mountain.

Files changed: kit-core.js (K.MAT only), kit-vehicles.js, kit-sanpou.js, kit-city.js, kit-nature.js, kit-tower.js, all in film2v3/js/. kit-air.js and kit-handling.js are unchanged. I did not edit DIRECTION.md, so the numbers under 1 and 3 above should be passed on or added to its section 9. Nothing was committed.

FOR THE SCENE ARTISTS (seen while composing)
- Scene 05 order: far town "left", water, K.quay, city "middle" and "right", depot, Tower, trees. The quay goes BEFORE the buildings so that their shadows fall on its coping.
- A clear sky ramp matters more than any single drawing. The one in my sheet works: #57ade3, #86c9e6 at .3, #c3e3dc at .52, #f3ebc4 at .68, #ffdca6 at .86, #ffd09c at 1. It goes with a soft glow behind the sun and a few cream K.mark lines on the water under it (colour #ffedc0).
- The lower water of 05, the front grass of 01 and the hall's upper wall are bare in my sheets. They are the scenes' own to compose.

== kit-port.js == (all K.port.<name>; (x, y) = foot on the left, y = ground; t = seconds, everything repeats exactly in 40 s; nothing carries a name)
BAKE: still drawings draw live; give E.art the box K.port.BOX.<name> (foot at 0, 0). "...Live" = only what moves, over the baked part. Everything marked [own] keeps its own bitmap: call it every picture.
Airport
  terminal(x, y): 720 long (roof tips -16 .. 738), 96 high. BOX.terminal. Its two warm halls lie at x + 102..270 and + 342..462, a third at + 534..630.
  bridge(x, y): boarding bridge 75 long, cab at its right end. To meet a parked plane of size k at px: x = px + 60 k - 69, drawn before the plane. BOX.bridge.
  controlTower(x, y[, t]): 72 wide, 200 high, middle at x + 34; controlTowerLive(x, y, t) = radar and red lamp. Goes behind the terminal.
  hangar(x, y): 270 long (doors x + 18..196), 70 high, a tail in its lit hall. mast(x, y, h = 104): floodlights. BOX.hangar, BOX.mast.
  apron(x0, x1, y): apron and runway, 32 deep below y, marks and lamps on the world's grid (bakes in pieces). Parked things stand on y + STAND (6), a rolling plane on y + RUNWAY (23). Put K.quay at y + APRON (32).
  windsock(x, y, t): mast 40 high, sock 38 long to the right. Live, about 15 fills.
  car(kind, x, y, k, flip) [own, 1 draw]: "train" (tug and four baggage carts, 128 long) | "fuel" 62 | "stairs" 50 (top 21 up) | "tug" 32 | "lift" 54 (platform with a container, for the freighter's door). (x, y) = the rear; flip = drives to the left.
  way(t, x0, x1, x2, from): x of a vehicle that sets out from x0, waits 7 s at x1, ends at x2, once in 40 s. x0 and x2 must be hidden (behind the hangar, the parked plane, the frame's edge).
Airliners
  planeSide(x, y, k, o) [own, 2 draws]: (x, y) = the ground under the main wheels (in the air the wheels themselves); k 1 = 170 long (93 behind the wheels, 85 before them), 64 high; flies to the right.
    o.i 0 navy tail | 1 sage tail | 2 freighter (o.cargo: its door is open; the lift goes to x + 12 k). o.pitch (radians, nose up), o.gear 1..0, o.flap 0..1, o.air 0..1, o.h (height, for its shadow on the ground), o.spin (way rolled),
    o.t (strobes and red lamp), o.lamp (landing lights).
  takeoff(s, { x0, y, k, up, a, vr, a2, bend }): the whole departure as a pure function of the seconds since the brakes went off; hand its result on: q = takeoff(..); planeSide(q.x, q.y, k, { pitch: q.pitch, gear: q.gear, flap: q.flap,
    air: q.air, h: q.h, spin: q.spin, t: t, lamp: true }). Defaults: 9.0 s and 440 units to the wheels leaving at 107 a second; it leaves the nose where it goes. up = final slope (.75 looks right; .9 = B's 42 degrees).
  jetFar(x, y, k, a) [own, 1 draw]: a small jet far off, 46 long, a = its direction (negative = climbing).
City
  beam(x0, x1, y, h = 58): the monorail's beam, y = its top, posts 132 apart on the grid. monorail(x, y, dist) [own, 1 draw]: six cars, K.port.MONO = 300 long, x = left end, y = the beam's top; dist < 0 = it goes left (lamps). Draw after the beam.
  ferrisWheel(cx, y, r = 104, t, still) [own, 1 draw + 6 fills]: hub r + 22 up; half a turn in 40 s, cabins hang level. still = false when ferrisWheelStill(cx, y, r) is baked elsewhere (box about [-.5 r - 14, -r - 28, r + 40, r + 34]).
  landmark(x, y, i, { air, t }): 0 = 74 wide 372 high, glass between two blades; 1 = 62 wide 338 high with a needle. BOX.landmark[i]. landmarkLive(x, y, i, t) = the red lamps. beacon(x, y, r, t, ph): any red lamp.
  site(x, y, w = 120, h = 170): a building going up. towerCraneStill(x, y, h = 200) = the mast (box [-6, -h - 2, 24, h + 4]); towerCraneLive(x, y, h, t, load) [own, 1 draw]: it reaches 140 to the right (seen long and short), 46 to the left, 36 over h.
  traffic(x0, x1, y, t, dir, seed) [own, 2 or 3 draws]: small cars and lorries, call it before viaduct(x0, x1, y, h = 60, bare): elevated road, posts 118 apart, lamps on it unless bare; y = the top of its parapet. lamp(x, y, h = 40).
Harbour
  harbour(x, y, t, d) [own, 3 draws]: crane, moored ship and stacks in the only right order. x = the edge of the quay, y = its top (water 30 lower); d -1 = ship and open water to the left (the ship lies x - 398 .. x - 6), 1 = to the right. 186 high.
    Its parts: gantryCraneStill(x, y, h, d) / gantryCraneLive(x, y, h, t, d, sink), box K.port.craneBox(h, d); containers(x, y, cols, rows, seed, w, h, min); box1(x, y, w, h, i).
    Every 20 s it lifts a container out of the hold and sets it down BEHIND the front stack: never leave out the stack (2 high) or the ship.
  containerShip(x, y, t, { k, move }) [own, 1 draw]: 390 long, 106 high, stern at x, y = waterline; move = under way (t = way gone / 92.5). tugBoat(x, y, k, t) [own, 1 draw]: 78 long, going right.
Two of these on one line need care: the ferris wheel and the control tower want open sky behind their upper half. A whole tried arrangement (2160 x 1080, 14 s of motion): shots/v3/port/sheet.js, pictures sheet-a.jpg and sheet-b.jpg beside it.

== kit-bay.js == (all K.bay.<name>; the city of scene 05. Everything but live() is a bake job: call it inside E.art)
Straight front elevations: a cream sunlit edge and one warm bay on the left, one shaded strip on the right, lit windows laid on last. Offices light whole floors or a stretch of one, flats and hotels rooms one above the other.
  town([[kind, x, w, h, haze 0..1, seed, theme, variant], ..], y, { air }) back to front; draw(kind, x, y, w, h, { t, air, seed, c, v }) = one of them. y = the ground.
    Towers: sail crest deco (variant 1: a lit dome) gate diagrid mansion round fins stack portal slant vault media cove steps garden. Houses: flats office pencil brick hall store inn podium market.
    Glass themes: azure teal dusk bronze steel pane. Stone: cream pale clay rose navy sage.
  haze([[x, w, h, crown 0..12], ..], y, { w: [wall colour at 400, 264, 136 and 0 up], lamp }, { seed, from, calm: [x0, x1] }): a row of silhouettes, blue high up, rose at the ground. from = no windows under this height; calm = hardly a light there (behind the wheel).
  veil(x0, x1, y, colour, [[height, alpha], ..]): warm low air over what the bitmap holds so far. grove(x0, x1, y, h, [two greens], seed): a far park.
  lamps(fn, most, may): runs the drawing fn once without showing it and gives the groups of windows that change (three rooms, a floor); live(lamps, s) [own, 0 image draws] draws those that are on at the moment s of the 40 s loop.
Composition rules (s5.js: TOWERS, HOUSES, HAZEA, HAZEB, EAST, LAST): nothing tall behind the Tower's body; no tower over 384 (the Tower's upper deck is at 412); red lamps only on the highest roofs; low, plain blocks behind the wheel (wheelBack); the quay
crane's mast stands in the gap between two towers; the building crane has 110 free to its right; a tall phone's picture ends 108 right of the Tower (skyEnd leaves out what lies beyond).
