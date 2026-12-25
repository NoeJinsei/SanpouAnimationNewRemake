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
K.truck(x, y, k, { dist, pitch, door, light, bake, live }): 290 x 140 at k 1. Own sprite.
  dist = distance driven in the units of x (turns the wheels).
  pitch = degrees, box and cab only; + nose down (braking), - nose up (pulling away).
  door = 0 shut .. 1 open; rear opening y -122 to -38.
  light = 'day' (default) or 'hall' (also a lighter shadow).
  bake = the largest k x zoom of the shot when the camera zooms (truck 1, truck 2: 1.6; truck 3: 1.25).
  The wheel face has four holes: with six it seemed to roll backwards at 30 pictures a second.
  live = true draws without sprites, for use inside a scene's own E.art.
  Constants: K.truck.R 18.5, K.truck.L 290, K.truck.H 140.
K.car(x, y, k, i, dist, bake): CHANGED SIZE, 140 long, 52 high at k 1. Own sprite.
  i = 0 compact, 1 saloon, 2 wagon; 3 to 8 the same bodies in the other two colours.
  The wheel is a cover with three slots: never five spokes (they rolled backwards in 03), never three spokes in a ring (a car maker's badge).
  dist and bake as for K.truck (pass the shot's k x zoom; the extra size is added inside).
  Constants: K.car.R 12.4025, K.car.L 140, K.car.H 52.
K.smallTruck(x, y, k): k defaults to .34 (99 long). No letters. Draws live.
K.mapTruck(x, y, heading, k): plan view about its own middle, 27 long at k 1 in map units. heading in DEGREES, 0 right, 90 down the map. Draws live.

== kit-handling.js ==
K.forklift(x, y, { fork, dist, load }): faces right, wheels on y. Body x 0..70, mast to 77, load x 80..140, 90 high. Own sprites.
  fork = height of the pallet's foot above the ground (0 floor, 54 carrying, 30 the floor of a truck drawn at .8).
  dist = distance driven, right is plus.  load = 0..10, or null / false for bare forks.
K.forkLoad(x, y, i): the pallet with load i exactly as the forks carry it. To set it down: from that moment call K.forklift with load null and, after it, K.forkLoad(x + 80, y - fork, i) with x and fork as they were then.
K.box(x, y): THE box, 94 x 72. On the belt y = 822. Own sprite.
K.carton(x, y, w, h, i): plain carton, i 0..8. Hand hole and arrows only from 56 x 48 up. Draws live.
K.pallet(x, y, i, { pale, foot }): 60 wide, 8 high, load i 0..10 (-1 = empty) up to 50 high. pale 0..1 fades it toward the wall; foot: false = no shadow. Draws live. K.PALLETS = 11.
K.belt(x0, x1, dist, { y, foot, back }): belt top at y (822), body 21 high, floor at y + foot (38). First leg at x0 + 100, then every 160. The last 60 before x1 are the flap. dist = how far it has run to the right; back 0..1 = flap drawn back. Call every frame.
K.hood(x, y, lamp): scan hood behind the belt; draw it BEFORE K.belt. x = left end of its 160 long arm, y = the belt's top line, post at x + 110..130, foot plate x + 102..138. lamp 0 blue .. 1 green. Draws live.
K.rack(x, y, i, { end, pale, skip }): one racking bay, 180 from post to post. y = floor (742 in the hall); beam tops 62 / 142 / 222 / 302 above it, posts 334 high, stock up to 360. i 0..7; end: true draws the last post at the right too; pale defaults to .42; skip = places left empty, level * 2 + place (0..9). Draws live. K.RACKS = 8.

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

== kit-sanpou.js == (all draw live)
K.sanpou.centre(x, y, { doors, lamps }): the centre of 01, 1730 long, at (1090, 846). doors = { n: open 0..1 } (default 2 and 5 open); lamps = { n: go } (default 2 green, 5 amber). Box [-6, -1176, 1740, 1184].
K.sanpou.centreParts, all taking the centre's own (x, y): core(x, y); dock(x, y); door(x, y, n, open) with n 1..8, open 0..1 (door 3 opens on a tall stack, 6 on a clear floor, all others on two cartons); dockFront(x, y, lamps); office(x, y); lamp(x, y, n, go) with go 0 amber .. 1 green, -1 unlit.
  Also doorX(n) = local x of a door; doorW 72; doorH 92.
  Order: core, dock, door x 8, dockFront, office, then a live lamp.
K.sanpou.window(x, y): high hall window 200 x 64; (x, y) = its lower left corner. Box [-10, -70, 220, 80].
K.sanpou.office(x, y): glass office in the hall, 240 x 230, two lit rooms behind the same posts. Box [-6, -254, 258, 262].
K.sanpou.dockIn(x, y, n, open, go): dock door from inside, opening 100 x 124; open 0..1; go 0 amber, 1 green, -1 unlit (default: green when open, unlit when shut). Box [-26, -178, 154, 184] (no foot guards).
K.sanpou.depot(x, y, { open }): depot of 05, 378 long, at (1142, 664); open 0..1 (default 1). Box [-6, -184, 396, 192]. The name is 46 high = 20.3 css px on a 390 phone, not smaller. A small truck before the door: K.smallTruck(x + 66, y, .29), clear of door and windows.
K.sanpou.signs = { centre: [24, -348, 460, 150], depot: [101, -124, 236, 54] }, from the building's foot, for E.tag "keep".
K.sanpou.hallWall = { window, office, dockIn }: the same three functions.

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

Files changed: kit-core.js (K.MAT only), kit-vehicles.js, kit-sanpou.js, kit-city.js, kit-nature.js, kit-tower.js, all in film2v2/js/. kit-air.js and kit-handling.js are unchanged. I did not edit DIRECTION.md, so the numbers under 1 and 3 above should be passed on or added to its section 9. Nothing was committed.

FOR THE SCENE ARTISTS (seen while composing)
- Scene 05 order: far town "left", water, K.quay, city "middle" and "right", depot, Tower, trees. The quay goes BEFORE the buildings so that their shadows fall on its coping.
- A clear sky ramp matters more than any single drawing. The one in my sheet works: #57ade3, #86c9e6 at .3, #c3e3dc at .52, #f3ebc4 at .68, #ffdca6 at .86, #ffd09c at 1. It goes with a soft glow behind the sun and a few cream K.mark lines on the water under it (colour #ffedc0).
- The lower water of 05, the front grass of 01 and the hall's upper wall are bare in my sheets. They are the scenes' own to compose.
