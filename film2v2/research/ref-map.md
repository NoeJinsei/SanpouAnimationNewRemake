# ref-map: maps, water, sky, clouds, trees, hills, fields

Study of the two reference films. Grammar only: nothing here may be traced, and the palettes at the end are ours.
A = `h3DCdWyb0cc.mp4`, B = `KNwMiydCYA4.mp4`. Time in seconds. All sizes are px in a 1080-high frame = our units.
Hex values are read from decoded frames (error about +-3). "Measured" = compared between two frames. "Ours" = my proposal.

## 0. What makes all of it look 2D and clean
- Flat fills with crisp edges. Gradients only in the sky, in a haze foot, in open water and in a wheat field. No outlines round objects.
- 3 tones per object, seldom 4: base, one shade, one light. The tones differ in HUE (olive -> teal -> yellow-green), not only in brightness.
- Detail is grouped. Big empty areas (sea in A 178, water in B 3640) sit beside dense clusters (villages, forest). Nothing is spread evenly.
- Backgrounds hold still. In A 581-583 and A 265-268 clouds and hills moved 0 px in 2-3 s. Life comes from ONE or two things per shot.

## 1. Maps

### 1.1 Bright map (A 176-191): the closest model for our scene 04
Straight-down view, no tilt, no thickness, no scenery icons. Bottom to top:
1. Sea, one flat fill `#00c7ec`. No gradient.
2. Coast halo, 22-24 px wide on the sea side only, `#0ee8fd`, constant width, round joins.
3. Land border, 10 px, one darker relative of the land `#d49400`. Same line, same weight for inner borders.
4. Land base `#f5b71d`; the neighbouring country is only a hue step away, `#f6a236`.
5. Vegetation: dark band along the coast `#88920c`, then an even 35-50 px contour band `#abb00e`, then land.
6. 1-2 very large, soft-cornered relief patches per country, `#f8c736` (about 5 % lighter). No mountains, no trees.
7. Rivers 9-10 px in the halo colour, round caps. They join the halo without a seam.
8. Names straight on the land in a dark relative of it, `#9e4e02`, about 48 px bold. Sea names `#baf6ee`.
9. Route (blue): casing 20 px `#124e66`, core 10 px `#1a9efe`, round dot 28 px at each end.

### 1.2 Deep map (A 191-197, 544-553)
Sea `#001a4a`; second halo `#022a6a` about 30 px; first halo `#025282` 15 px; coast line `#369e62` 13 px; land `#367a32`;
patches `#2e6e2a` (20-30 rounded blobs, 40-160 px, about 8 % of brightness apart). Names `#9ae65e`, sea names `#1e56a2`.
We stay in daylight, but the RULE to take is: **two halos, each about half the contrast of the one before**, then nothing.

### 1.3 Wave marks
- One mark = one round-capped stroke. 1, 2 or 3 humps and never a straight tail.
- Bright map: stroke 13, period 50, rise +-6, lengths 57 / 100 / 190. Colour = the halo colour, exactly.
- Deep map: stroke 8, period 60, lengths 70 / 105 / 135 / 170, only just visible (`#013063` on `#001a4a`).
- Scattered in loose groups of 2-3 (offset 40-90 px in x, 25-35 px in y) with large gaps. About 10 marks per 1000 x 450 px.
  None within about 60 px of a coast, none touching a name.
- Measured: they DO NOT MOVE against the land (A 178-182 identical; A 192-195 the shift is exactly the camera zoom).
```js
function wave(g, x, y, humps, s = 1) {           // colour = halo colour
  g.lineWidth = 11 * s; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(x, y);
  for (let i = 0; i < humps; i++) g.bezierCurveTo(x+(i*50+14)*s, y-14*s, x+(i*50+30)*s, y+14*s, x+(i+1)*50*s, y);
  g.stroke(); }
```
Ours, ambient: each group slides +-7 px on one slow sine (period = a divisor of the loop, 8 or 10 s), a different phase per group. No fading in and out.

### 1.4 Halo, buildable
Draw once into a sprite, from the UNION of the land (so no halo shows between prefectures):
```js
g.lineJoin = g.lineCap = "round";
for (const [w, c] of [[124, HALO3], [80, HALO2], [44, HALO1]]) { g.lineWidth = w; g.strokeStyle = c; g.stroke(landUnion); }
g.fillStyle = LAND; g.fill(landUnion);           // the inner half of each stroke disappears under the land
```
(Seen widths 22 / 18 / 22 px; tested in Chrome, as are both other snippets.) No blur. Simplify the coast first: the reference has no jag shorter than about 12 px; run the `JRMAP` path through a
round-join stroke and drop points closer than 4 units. Tokyo Bay will close up with a wide halo: that is right, let it become all HALO1/2.

### 1.5 Routes and tags: motion
- Drawn on from its origin at 400-450 px/s, near constant speed with a short ease at both ends (A 191.5-192.3: about 400 px in 0.75 s). A slower solo
  route takes 2-2.5 s (A 177-179.5).
- The tag grows out of its own tip AFTER the line arrives: scale 0 -> 1 in about 0.25 s, transform origin = the tail's tip.
- The next route starts about when the previous tag lands. One at a time, never all together.
- Route body: casing 20 px `#8a1a8e`; inside it dots 11 px, pitch 14.8 px, `#fe6ac6`. Measured flow about 20-24 px/s along the path (one pitch in
  0.65 s). The dots fade over the last 12 px at each end, so nothing pops.
- Active route = same shape, one step brighter and warmer (A 549). The others stay as they are.
- Tags: pill 70 px high, full radius, flat, one colour, white bold text 34-36 px, a tapering tail 60-90 px to the exact point. No shadow, no outline.
- Camera on a map: a constant slow zoom of about 0.5 %/s (A 192-195), or a complete hold. Inset picture: grows from the tag in 0.4 s.

### 1.6 What this says about version 1's map
Version 1 has about 60 mountain icons and 150 trees on the map, routes and names cross them, clouds lie over the land, three pins stand on each
other. The reference has ZERO icons on its maps. Ours for scene 04:
- Relief by 2-4 large tone patches per prefecture plus one contour band; at most one small quiet group of ridge shapes where the real mountains are
  (west and north edge), in the land's own hue, never within 60 px of a route, a name or a pin.
- Served area = light warm land; not served = one quiet step cooler/darker of a single green, no detail at all.
- Route = vermilion casing 18-20 with a pale moving dash or dots inside; no icon under it. Truck icon 1.6-2 times the route width.
- Sea = flat, 2-3 halos, wave groups. No clouds on the map except the ones that pass as the scene change.

## 2. Water, seen from the side or from above

### 2.1 Horizon water (A 244-250, A 600)
- Base flat `#048ec3` / `#08ace6`. A 5-24 px bright line where water meets land or sky (`#3bd275`, `#00e0f0`): the cheapest strong cue.
- Marks are horizontal rounded bars, 9-13 px high, NOT waves. Near the horizon: many, 5-8 px high, 30-200 long. Nearer: fewer, thicker, longer.
- Contrast falls with distance from the lit line: bright `#4ed6a0` in the first two rows, then about half strength `#1fabb7`, then faint.
- Rows: bars come in pairs, one long and one short, gap 25 px (reads as a broken line).
- 3-5 big soft ellipses (300-600 x 80-120) one step darker `#006ea4` and one bluer `#0158cb`, partly out of frame: depth without lines.
- Motion, read from strips while the camera was still settling (so approximate): rows slide sideways independently, some left, some right, roughly
  15-60 px/s, their lengths change a little. Ours: 10-20 px/s.
- A hull fades into the water colour over its lower third (vertical gradient to the water's colour) and gets a green-white line at the waterline with one
  small hump that travels. Use this for bridge piers and quay walls (30-60 px fade).
### 2.2 Rivers and bays from above (A 12-17, A 216, A 578, B 3640, B 3672)
- 2 tones: open water `#44ecff` and a band along the shore `#0dd2ff`, 25-60 px, following the coast loosely, not at constant width.
- River: outer edge LIGHT `#2ee69a`, inner bed darker `#26ceaa`; edge about 1/5 of the width. Narrows from 100 px in front to 10 px far away.
- B style: water `#00ccfc`. Under every bank a displaced copy of the bank's outline, 12-20 px lower, `#00aae9` (its reflection). On the lit side a 4-6 px
  pale edge `#9be9ff`, broken, not all the way round.
- Glints: 5-9 white capsules 18-30 x 11 in one loose cluster, at two or three places only, never spread out.
- Streaks parallel to the flow, 6 px, 30-190 long, only 8-10 % from the water colour (`#40e8d0` on `#4aeeee`), moving with the current.
### 2.3 Mirror and beach (B 2606-2742, B 3400)
- Calm sea: clouds mirrored below the horizon at about 50 % strength, bottom edge cut into small vertical steps. For Tokyo Bay: mirror the
  skyline as ONE simplified silhouette, 25-35 % strength, broken by 5-7 horizontal gaps.
- Sky and water gradients run opposite ways: sky darkest at the top, palest at the horizon; water palest at the horizon, deepest in front.

## 3. Sky and clouds

### 3.1 Sky
Vertical gradient of 2-3 stops with a HUE change, palest and warmest at the horizon:
- A 578 `#1adaee` -> `#50ebcb` | A 272 `#92cae4` -> `#c2e2f2` | B 3600 `#42d4e7` -> `#5ee0e0` -> `#d6eea6` | B 3672 `#00b6fa` -> `#8ef2ee`
- B 3515 (late light, still day) pink `#fa9cc0` -> peach -> cream. Good model for a gold finale without dusk.
Sun: a plain white disc of 70 px with a soft glow of 230 px radius (B 3600), or a disc of 75 px inside 1-2 flat pale rings (A 578).
### 3.2 Four cloud kinds. One family per shot
1. **Shelf cloud** (A 578, 600): a pill 550-600 x 28-32 as flat base; 3-5 circles of clearly different sizes on it (radii about 30, 45, 60, 85), the
   biggest off centre, at 60-75 % of the length; 2 small bumps standing apart at the other end. A second, smaller copy in the shade tone in front,
   shifted down and to the side, with its own thin pill sticking out 80 px. Light `#d7f9eb`, shade `#99f6f6`.
2. **Cumulus** (B 3534, 3600): one outline of 9-14 arcs, no two neighbours equal, tall side 2-2.5 times the low side. White is only a THICK RIM along the lit
   upper edge, 30-90 px, with a wavy inner border; the body is one pale tone of the SKY `#b4f7f4`; the base dissolves in a long low wedge.
3. **Wind cloud** (B 3400, 3640, 3672): comma and brush shapes, all leaning one way (20-30 degrees), round head, long thin tail; 2 tones
   `#9df4fe` / `#e9fbfe`; two or three straight 8 px dashes parallel to the lean, near the tail only.
4. **Ribbon** (A 247, 272): one long tapering band 500-900 px, thickest 45, pale cream `#d6ead6` at half strength, high in the sky.
- Shade is always a tint of the sky it hangs in. Never grey, never lilac in a day sky.
- Amount: 2 large, 2-3 small, 3-6 dashes in a whole 1920 px sky. At least 40 % of the sky empty.
- Clouds near the horizon are smaller, flatter, paler. Partly hidden by hills is fine; by buildings is not (owner's rule).
- Motion: hold, or 4-10 px/s, all one way. Larger = nearer = faster. Never change shape.
Compare version 1: every cloud there is the same dome with the same loose white dashes under it, repeated in all scenes. Draw 5 shapes by hand (2 of kind
2, 2 of kind 1 or 3, 1 ribbon) and use each once per shot.

## 4. Hills, mountains, ridges
- 4-6 planes. Each has one flat tone and one long soft outline: 2-3 swells per 1920 px with unequal heights, crests never above each other.
- Tones step evenly from sky colour to ground colour. A 578 back to front: `#00c4d7`, `#008298`, `#2ba956`, `#57ae2b`, `#4e9a0e`, `#025a22`.
- **Haze foot**: the far ridge fades to the horizon colour in its lower 40-60 px, so the next plane cuts out clean. The only gradient allowed here.
- Forest edge: the crest line is a row of half circles r 12-22, in groups of 4-9 with smooth stretches between (A 578). Not along the whole ridge.
- Warm-cool order can turn: gold far hills behind green near ones (A 146: `#fcd460`, `#fc9520`, `#aaa242`, `#729a42`), haze still lightest at the back.
- **Snow mountain (A 247, 272), the model for how to shade Fuji, not its shape:** body = vertical gradient `#6a5eb6` -> `#6286d2` (the foot melts into the sky);
  lit ridge = one white band 20-26 px along one upper edge, tapering, round end; snow = 4-6 separate angular patches with rounded corners (r 8), larger
  and denser toward the top, none in a row of equal teeth; the far side = a single wide plane one tone lighter. 4 tones in all.
- Mountain group (B 3672): base `#246b9b`; lit planes run down from each peak like tongues `#5b8ad9`, the tip of each `#b98cf5`. Foothills `#1d3685`.

## 5. Trees and bushes: one kit, five sizes
| size | use | build |
|---|---|---|
| 12-30 px | far cover | half-ellipse with flat bottom, 1 tone; clusters of 3-7 that overlap; 2 tones in one field (`#468e02`, `#4e9a0e`) |
| 30-70 | tree row | round crown of 3-4 circles + straight stub trunk 8-14 px, all crowns touching, trunks purple or navy `#3b3a86` |
| 80-160 | park tree | 2-3 overlapping rounded lobes, each its own green (`#128a1e`, `#3a9632`), trunk forks once, `#b86008` (A 677) |
| 80-250 | conifer | 2-4 stacked bells with drooping, slightly curved hems; lower bell a darker blue-green; one side strip light (`#027a42`/`#02664a`, B 3600 `#72a648`) |
| 250+ | near frame | one silhouette of 15-25 uneven bumps, 3 tones as big pools, darkest at the bottom `#064632`, `#0a5e3a`, `#32761a`, light cap `#5e9612` at the top only |
- **Bush mass, "scallop" recipe (A 146, 578):** base silhouette, then 10-20 small groups of 3-4 arcs filled one step lighter, open at the lower side
  (like fish scales), scattered over the upper two thirds. Reads as forest at a cost of two fills.
```js
function scallop(g, x, y, r, light) {            // light cap on a dark mass; the lower edge is bitten by the next bumps
  g.fillStyle = light; g.beginPath();
  g.arc(x - r, y, r * .8, Math.PI, 0); g.arc(x + r * .5, y + r * .1, r, Math.PI * 1.1, .2);
  g.quadraticCurveTo(x + r, y - r * .1, x + r * .5, y + r * .35); g.quadraticCurveTo(x, y - r * .1, x - r * .4, y + r * .4);
  g.quadraticCurveTo(x - r, y - r * .2, x - r * 1.8, y); g.fill(); }
```
- Every tree that stands alone has a flat contact ellipse, 1.2 times the crown's width, 0.25 high, one step darker than its ground (A 677). No blur.
- Near-frame plants are almost silhouettes (`#001d28`, `#003e4b`), cover at most a third of the width, cut by the frame edge, and hide nothing named.
- Wind: only near plants, about the foot, +-1 degree, 4-5 s, phases apart. Far trees never move.

## 6. Fields, ground, villages
- Ground = one flat colour + 3-6 lens-shaped patches one step darker or lighter (300-700 x 40-90). No texture, no speckle.
- Crop field (B 3672): slightly bowed quadrilateral 200 x 55, top `#fea83e`, front edge 9 px `#fe7e02`, bumps along the far edge every 20 px, 8-10 small
  strokes inside, a darker green shadow 8 px below. Always in blocks of 4 with one path between: that reads as farmland at once.
- Striped field (B 3534): green mound with 5-6 wide stripes, only 4 % apart, converging. Wheat (B 3515): gradient `#feeb53` -> `#fcd100`, seed strokes
  6 x 14 px, a tufted upper edge, side cut `#e89800`. **Rice paddies for scene 01 (ours):** the 4-block layout in fresh green with 1-2 blocks as pale sky water.
- Roads across country (A 146): 26 px, one tone, tapering with distance, side roads half as wide, rounded corners, no centre line under 30 px width.
- Villages: 8-20 houses in tight groups of the same 2-3 drawings, two roof tones, one light and one shade wall, a few green dots between. 3-6 groups with
  empty land between them. One view and one light for all.

## 7. Depth and pan (measured in B, px moved in 0.5 s, near plane = 1.00)
| shot | cirrus | cloud | far hill | far bushes | middle | near bush | front |
|---|---|---|---|---|---|---|---|
| plain, 1893 s | 0.04 | 0.19 | 0.24 | 0.47 | 0.59 | 0.73 | 1.00 (170 px) |
| village, 3535 s | - | 0.12 | 0.15 | - | 0.35 (town) | 0.61 (bank) | 1.00 (132 px) |
| savanna, 300 s | - | - | 0.10 | - | - | - | 1.00 (147 px) |
| beach, 3405 s | 0.27 | 0.33 | - | 1.00 | 1.00 | 1.00 | 1.00 (111 px) |
- Take 6-7 factors: sky 0, high cloud .04, cloud .15, Fuji .12-.2, far hills .25, town .45, subject .7, near frame 1.0. Fixed for the whole shot.
- A continuous sheet (sea, sand, flat ground) moves as ONE piece; objects standing on it take its speed. Different speeds on one floor look like sliding.

## 8. Starting palettes (ours, daylight, vermilion kept for the route)
- **Scene 04 map:** sea `#18B4DE`; halos `#7FE3F2` / `#4CCDEB` / `#2BBFE3`; served land `#FFF1D6`, contour band `#FBE3B8`, patch `#FFF8E8`, border 6 px `#E8C48C`; other
  land `#8CCF9A`, patch `#7FC48F`, border `#6DB583`; names `#23407A`; sea marks = halo 1; route `#E8452C`, inner dash `#FFD9CC`.
- **Scene 01 country:** sky `#4CC8F0` -> `#A9EBE6` -> `#F3F6CF`; ridges `#8FD3E0`, `#5DB5C4`, `#3F9C8E`; plains `#8FD069`, `#6CBB4F`; forest `#2E8F52`, `#1D7048`, light `#59AE4B`;
  near `#0E4A47`; paddies `#A8D95B`, `#D9E36B`, water block `#A9EBE6`.
- **Scene 05 bay, late gold:** sky `#7CCBEE` -> `#FFE3B0` -> `#FFC98A`; water, pale at the horizon `#FFD9A8` -> `#7FB4D8` -> `#4B7FC0`; cloud light `#FFF6E4`, shade `#F8D3C4`.

## 9. Checks before a frame is called done
1. Grey it out: 5 or more clear value steps from sky to near frame, no two neighbouring planes equal.
2. Count: map icons 0 under routes and names; cloud shapes all different; no mark smaller than 5 px; no line thinner than 4 px on a phone's framing.
3. Two frames 2 s apart: the far background has not moved unless the camera did.
4. Every water edge has its light line or its reflection band; every standing object has a contact shape.
5. All sea, land, halo, forest and cloud art is static: draw into sprites once, and move only wave groups, bars, dashes and near plants per frame.
