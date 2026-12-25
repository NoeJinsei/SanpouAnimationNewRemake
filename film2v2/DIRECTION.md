# DIRECTION: film 2, version 2

This is the one direction everybody builds from. It overrides the three plans in `design/` and the study notes in `research/`
wherever they differ. `BRIEF.md` still binds. Where this file gives a number, use the number.

The whole film was first tried as grey boxes with exactly these numbers, at 619, 1080, 2160 and 3372 units wide. The grey
film is `shots/v2/director/grey.html` + `grey.js` (scratch, not in git): call `draw(t, W)` in it to see any moment. If your
scene does not line up with it, your scene is wrong or this file is; ask, do not guess.

**The film in one paragraph.** One level line runs from left to right. A Sanpou truck drives past the company's building
(01), through the building's end wall into the bright hall (02), where one brown 三豊運輸 box rides a belt into the next
truck. That truck drives out through the far end wall onto the expressway (03) and stays still in the picture while the
country goes by. We rise through a cloud and see the map (04). The map slides away until only sea is left, and we rise up
the water to the bay: bridge, quay, depot, Tokyo Tower, Fuji (05), which repeats exactly every 40 s.

**Who draws what**

| file | owner | contents |
|---|---|---|
| `js/kit.js` | kit artist, first | section 2: every shared drawing, the palette `K.C`, the shared motion `K.M` (section 7) |
| `js/s1.js` .. `js/s5.js` | one artist each | the scene's own layers, and movers that live only in that scene |
| `js/seams.js` | hand-over artist | section 4: the clips between scenes, truck 1, truck 2, the lead truck, both end walls, clouds of the rise |
| `js/film.js`, player | engineer | `F2T`, three framings, baking order, copy and caption timing |

A scene file never draws truck 1, truck 2 or the lead truck. A scene file never writes a colour or a building of its own if
the kit has one. Until `kit.js` is there, build with grey boxes of the kit's exact sizes.

---

# 1. The look

## View
| scene | view |
|---|---|
| 01, 02, 03, 05 | Straight side elevation. Verticals vertical, level tops, one face per object, no side faces, no tops of boxes, no vanishing lines. Depth comes from overlap, size, value and slower movement only. |
| 04 | Straight down. The map is a printed map. Trucks on it are seen from above. Houses on it are small flat signs. |

## Frame facts (measured on the live hero, in units; the picture is always 1080 high)
- Desktop pictures are **1943 to 3372 wide** (1440x900 is 2160, 1920x1080 is 2529, 1440x720 is 2700, 2560x1440 is 3372). Phones are **619 to 747** wide. An upright tablet is 1080.
- **Coordinates here are written for a 2160 frame and are always centred in the real width**: screen x = W/2 + (x - 1080).
- Buttons, desktop: y 685-757 (735-825 on a low laptop), and never right of x 838. Headline: right edge at most 1334, y 147-447. Sub-copy: right edge at most 1038, y 475-672.
- Buttons, phone: end at y 280 on a usual phone, **353 on a short one**. Tablet: y 486-550, right edge at centre + 40.
- The site's dark band begins at **y 740**, takes a tenth off white by 780, a fifth by 820, two fifths by 900. Below y 960 nothing is read: no detail there.

So: nothing named (name, Tower, Fuji's peak, box, depot, map names) may rest at x < 850 on desktop, or above y 365 on a phone. No truck may **stop** behind the buttons. A truck may pass behind them.

**Three framings**, chosen by width, never by device:
| | W | drawing scale B |
|---|---|---|
| wide | 1500 and more | 1 |
| tall (phone and tablet) | under 1500 | .74 in 01-03, .70 in 05, both taken about the LINE |

The phone is the same drawing with its own camera path, plus a fixed sideways offset for a few far layers (given per scene). `V.tall` in `stage.js` must become W < 1500.

**The LINE: y 860.** Every tyre in 01, 02, 03 and 05 stands on y 860. Every zoom is taken about y 860, so the ground never moves up or down.

**Paint area.** Paint every layer for a frame 3400 wide plus its own travel, and from **y -330 to 1170** (the phone and the zoom show that much). Nothing is allowed to start or end inside it.

## Light
- The sun is **upper left** in every scene. The lit edge is left and top. The shade strip is on the **right, 15 to 20 % of the width**. Cast shadows fall right, one flat shape, hard edge, about 80 % of the ground's lightness, never black.
- Shade is a hue shift toward blue-violet, never grey and never a darker version of the same hue.
- Each form has **three tones: lit edge, body, shade**. Objects under 60 units high have two.
- Daylight in 01, 02, 03, 04. Late gold in 05. No night, no light shafts, no lens flare, no dust, no haze sheets over objects.

## Core palette (`K.C`)
| thing | colours |
|---|---|
| Sanpou white | `#fffdf6`, shade `#d3d9ec` |
| Sanpou navy | `#23407a`, shade `#1a3164` |
| cab navy | `#2f4f94`, shade `#23407a`, lit edge `#6a8cd0` |
| vermilion | `#e8502f`, shade `#c23f2c`, lit `#ff8f66`. Only: stripe, tape, routes, Tower |
| steel | `#3a62a8`, lip `#6f97d4` |
| glass | `#7fb0dc`, shade `#4f7fbc`, warm pane `#ffdf9c` |
| concrete | `#f4eadb`, shade `#b7c0dc`, deep `#7f90c2`, under a deck `#46599a` |
| road | `#7d8bb3`, line `#f4eadb`, edge `#6877a4` |
| trees | `#57a07a` / `#3f8f78`, dark `#3a8374` / `#2c7470`, light spots `#8cc48a`, trunk `#5a5480` |
| tyre, hub | `#26375f`, `#dfe5f2` / `#a9b6d4` |
| forklift | `#f2b632`, shade `#d39224` (the only strong yellow in the film) |
| the box | `#dba56f`, shade `#bd8558`, lit `#edc292` |
| plain cartons | `#e6d3bc` `#d9c2aa` `#cfc6cf` |
| letters | navy `#23407a` on white, `#fffdf6` on navy |
| darkest allowed | `#1a2f5e` |

City materials (body / shade), seven, and no others: cream `#efe3cf/#cfc3c9`, pale blue `#dfe6f2/#b9c4de`, clay `#d9a58c/#b57f7c`, sage `#9dbfae/#7a9ca0`, slate `#8fa3cf/#6c7fb3`, glass blue `#7fb0cf/#5a86b5`, tea `#b99a86/#93788a`. In each city pale blue, slate and cream make 60 % of the buildings; clay and tea at most one in six each.

## Key per scene
| | sky top, sky low | grounds, far to near | rest |
|---|---|---|---|
| 01 | `#5cb8e8`, `#eaf4ea` | haze `#a9d3dc`, hills `#6fae9c` `#5aa58e`, village `#a6d47f`, paddies `#8fc97a` with `#c6e08a` and one sky-coloured `#bfe8ec`, hedge `#6fb56f` | Fuji `#8fa9d8/#7590c8`, snow `#fdfdff/#dbe4f4` |
| 02 | none | back wall `#e9f0f8`, roof zone `#b9cbe6`, floor back `#d5dce9`, floor front `#c9d3e6`, front edge `#c3cee2` | window light `#fff3d6`, racking `#8fa5cc` |
| 03 | `#4fb0e8`, `#d8eff2` | haze `#a9d3dc`, far city `#c3d0ea/#afc0e2`, fields `#79bd7f` `#9ed08a`, near bank `#4f9e6a` | Fuji as 01 |
| 04 | none | sea `#3a9fc8`, shallow `#5bb6d3`, marks `#7cc6dc`; land `#fff1d6`, borders `#e6c795`; other land `#a5d3a8`, borders `#93c69a` | names navy |
| 05 | `#57ade3`, `#ffd09c` at the horizon | far shore `#c9cbe0`, city `#8fa6d8` family, quay `#bcb4ca`, water `#7fbcd4` at the horizon to **`#3a9fc8`** at y 900 and below | Fuji `#8c9bd2/#7484c0`, snow `#fff3e4/#d9d6ee` |

The sea of 04 and the lower water of 05 are **the same colour, exactly**. Average saturation of any frame .30 to .40.

## Drawing rules
1. No outlines. No gradient on a wall, a truck or a tree. Gradients only in the sky and in 05's water.
2. Corner radius 2 on buildings, 4 on vehicles and signs, 6 on the box edges at most.
3. **Nothing thinner than 3 units on screen, 4 on the phone.** Below that, leave it out. No fine stripes, hatch, scattered dots or dashes.
4. A building is filled by **4 to 6 windows across**, in one idea per building. One pane in five is warm; never two warm panes touching.
5. Every roof has a crown: tank, plant box, step, rail, mast or roof garden.
6. Neighbours differ in at least three of: tone, height (15 % or more), width, crown, window idea.
7. Two shapes either overlap by a fifth of the smaller one, or stand 20 units apart. Never edge touching edge, never two outlines lined up.
8. At least 40 % of every sky stays empty. The one busiest place in a frame is where the subject is, and the subject has quiet flat colour behind it.
9. Everything that stands has a foot: a flat shadow shape touching it, 4 to 8 high at k 1.
10. Every road, river, rail, wall and quay either leaves the frame or ends in a drawn end.

## Motion rules
1. Only the camera and things with an engine ease. Ambient things run at constant speed or on one sine.
2. **A layer's factor f never changes.** In 01 and 02 a layer's zoom is 1 + (z - 1) f. Sky and Fuji do not zoom at all.
3. Wheels turn by distance / radius. Trucks pitch at most .7 degrees and settle once. No bounce, no spring, no overshoot of position (`E.pop` is forbidden).
4. Everything visible is either on stage from the first frame its scene is seen, or enters over the frame edge, or through a drawn opening. The same for leaving. Edge means **the live frame width**: spawn and wrap points are computed from W, never fixed.
5. No fading in or out of an object, ever. No opacity animation except the lamp's colour change.
6. In a hold every sprite sits on whole device pixels.

---

# 2. Shared kits (`js/kit.js`)

Signatures are fixed so that scenes can be written at once. (x, y) is the foot on the left, y the ground line, k the size.

| call | exact proportions at k 1 | base to draw from |
|---|---|---|
| `K.truck(x, y, k, {dist, pitch, door, light})` | below | round 2's truck construction, without its ink outline |
| `K.car(x, y, k, i, dist)` | 124 x 46, wheels r 11, three quiet bodies (`#dfe6f2` `#b9c4de` `#9dbfae`), dark glass, no round toy shapes | plan C `car`, lower and longer |
| `K.sanpou.*` | below | plan C `depot` |
| `K.bld(x, y, w, h, family, mat, crown, seed)` | families: flats, offices, ribbon, glass, shop, house | plan B `bld`, plan A `roofKit`, colours above |
| `K.farRow(...)` | silhouettes of two tones, no windows | plan C `farCity` |
| `K.tower(cx, y, H)` | below | plan A `tower`, plan B rear legs, checked beside round 2's |
| `K.fuji(cx, y, w, h, key)` | below | round 2 `FujiMountain`: silhouette and snow tongues kept |
| `K.cloud(x, y, w, i, key)` | below | new |
| `K.tree(x, y, r, i)`, `K.conifer`, `K.hedge(x0, x1, y, h)` | round tree: three lobes, body and shade, two light spots, trunk `#5a5480`, foot shadow | plan C, warmth of plan B |
| `K.box(x, y)` | 94 x 72, below | plan C |
| `K.carton(x, y, w, h, i)` | plain, one tape line in its own shade, no letters | plan C |
| `K.forklift(x, y, {fork, dist, load})` | 140 long with load, 90 high, below | round 2 `whForkPose` for the parts; drawn again |
| `K.deck(x0, x1)` | the road deck of 03 and 05, below | plan C `deckBack`, `deckFront` |
| `K.plane(x, y, k, angle)`, `K.bird(...)` | round 2 `JetPlane` with gear up and no name; round 2 `birdD` and `birdBeat` unchanged | round 2 |
| `K.mark(x, y, w)` | water mark: a lens, pointed and thin at both ends, 5 high at most | plan A `lens` |

**Truck.** 290 long, 140 high, facing right, origin at the rear of the box on the tyre line. Box x 0-206, y -140 to -38: lit top 5, rear corner post 5, shade strip 12 at the front, three faint panel joints as a tone step, not lines. **三豊運輸: letter size 40, centre (99.5, -110). SANPOU: letter size 15, centre (99.5, -76): the middle of the lit side (5 to 194), not of the whole box. Stripe: y -60 to -49, full width of the box.** Cab x 217-290, y -120 to -22: raked windscreen, one tinted side window with one diagonal light, mirror, step, lamp, bumper. Gap of 11 between box and cab with the chassis seen through it. Chassis, tank, tool box and side guard between the axles. Wheels r 18.5 at x 50 and 238, whole and visible, hub with six holes. Parts that move: chassis (never), box + cab (pitch), rear door leaf, two wheels. Bake at k 1 and k 1.6 and, for the truck at the back of the hall, k 1.25. While the camera zooms, draw the k 1.6 sprite reduced; a truck never changes sprite in view. `light`: 'day' or 'hall' (hall: whites `#f6f8fc`, shades one step lighter). No plates, no aerials, no other lettering.

**Sanpou building, the same parts in 01, 02 and 05:** white wall; navy roof band 10 high; vermilion stripe 6 high directly under it; navy sign panel with white letters, centred on the face it is on; steel canopy 8 high over the doors; dock doors with navy frames, numbered 1, 2, 3 .. in white on a small navy tab above each; shut door = `#b9c6e2` slats 9 apart, open door = warm `#ffdf9c` inside with two plain cartons. Draw the three buildings on one sheet and compare them before any scene uses them.

**Tokyo Tower.** `H` from the feet to the tip; feet spread .29 H; main deck at .45 H, top deck at .74 H. Straight elevation. Four main bands, alternating vermilion and white: **white bands stay white (`#fffdf6/#d3d9ec`), they are not paled into the sky.** Two rails per leg, lit left and shaded right; panel diagonals clipped to the rails; rear legs in `#a8413a`; the arch in at least 44 steps with its hangers ending on the upper chord; both decks with glass, rail and two warm panes; plinths and a low base building; aerial mast with its beacon. It is judged beside round 2's Tower at the same size and must be the better drawing. If it is not, repair round 2's own drawing (the five faults are listed in `research/inventory.md`) and use that.

**Fuji.** One drawing. Long concave flanks, flat notched summit, snow in 5 tongues of uneven length joined to the cap (**no loose snow pieces**), lit left face and shade right face divided by one broken ridge line. Its foot is always hidden by a nearer layer; it never stops in the air.

**Clouds.** Four outlines, each used once per scene. Wide and low: 280 to 340 wide, 60 to 90 high, three to five unequal domes, base gently uneven, one shade area low on the right in the sky's own tint. No ruler-flat base, no needle ends, no dashes, no strips across the sun, Fuji or the Tower. Every base is above every roof it passes.

**The box.** 94 x 72. Vermilion tape band 12 high, 6 under the top edge, with a short tab over the left edge. 三豊運輸 letter size 19, navy, centred at (44.5, 46), the middle of the lit side. It is the only thing in the hall with tape or letters except the trucks.

**Forklift.** Closed cab with dark tinted glass, so no empty seat can be seen; counterweight at the left, mast at the right, wheels r 13 and 10, forks 60 long. Parts: body, mast, carriage with load, wheels.

**Road deck.** Seen from the side: rail y 822-846 (posts 150 apart), road y 828-868, kerb y 868-874, face of the deck `#f4eadb` y 868-908 with one shade line at the bottom, underside `#46599a` y 908-922. Expansion joint every 480. The tyre line 860 lies on the road. The rail is **behind** the vehicles; nothing is in front of them.

---

# 3. The scenes

Tables give x, y in world units. "Phone" gives what a 619-wide phone sees.
f = the layer's factor. Layers are listed from far to near, and that is the draw order.

## Scene 01, 入荷 (0 to 8.2)
Morning. A high horizon with flat bands of country rising behind the building. World x -700 to 2820. The camera is still until 5.6 s, then walks right (section 7). No zoom before 8.5, when the sign has gone.

| layer | f | contents |
|---|---|---|
| sky | 0 | gradient; clouds: i1 at (300, 120) 330 w, i2 at (1330, 105) 290 w, i3 at (2350, 225) 260 w, all moving right at 6 units/s |
| Fuji | .18 | `K.fuji(1720, base 448, w 760, h 262)`, peak at x 1720, y 186. Phone offset -60 |
| haze | .26 | y 440-500 |
| hills | .34 | two wooded ridges, tops between y 462 and 500, bumps of unequal width, no Fuji foot visible |
| village | .5 | y 520-620. Houses 54-90 wide, 34-46 high in four groups standing along a lane: x 60-300, 690-800, 1680-1920, 2230-2400. Slate and tea roofs. Trees in groups of 2 to 5 behind them, a shrine wood at x 880-1000 |
| paddies | .65 | y 600-730. 10 to 12 level blocks of unequal length in two rows, one of them water (sky colour), one irrigation channel, a line of six poles 330 apart that **ends at a last pole at x 960** |
| hedge | .82 | y 706-780, hedge and low trees, tops uneven. Three taller trees r 34 at x -380, 150, 900 |
| **centre** | 1 | below |
| yard and road | 1 | yard `#cfd8e6` y 780-838, road y 838-876, front edge and grass y 876 down, plain |

**The Sanpou centre.** Office face x 1090-1630, y 476-846, wall white. Sign panel x 1114-1574, y 498-648, centred on the lit front (1090-1598), not on the whole block: 三豊運輸 letter size 92 at (1344, 556); 物流センター letter size 34 at (1344, 620). Under it a band of six windows y 676-716 and a glass entrance x 1294-1394. Dock face x 1630-2630, y 560-846, cream wall `#f4eadb`, roof band and stripe along the whole top; canopy y 726; eight doors 72 x 92, first at x 1666, 116 apart, numbered 1 to 8. Doors 2 and 5 are open and warm. **The core tower** (end wall 1): x 2630-2820, y -330 to 846, white, navy edge 14 wide at its right, one column of narrow windows. It is taller than the frame, so its top is never seen. Nothing stands in front of the building except the truck.

**Movers**
| what | path | time, speed | clear of |
|---|---|---|---|
| truck 1 (seams) | tyres 860, rear x -250 at t 0 | 352 units/s from t 0; brakes 8.2 to 9.5, stops with its rear at 2864 | its roof (720) is 72 below the sign's bottom edge; nothing else on this road |
| two birds | from the right frame edge at y 130, flying left and up, out over the top edge at x 1560 | from 1.0, 95 units/s, a few beats then a glide, pointing where they go | never over the headline (x under 1334); above Fuji and above the third cloud |

**Ambient:** clouds; water in the wet field: three marks sliding 8 units on a 6 s sine; grass tips on the front edge do not move; the dock lamp over door 5 goes from amber to green once at 4.6.
**Phone:** building x 85-512, sign x 139-480 at y 592-703, letters 68 high; truck passes under it from 3.0 to 5.2; Fuji's peak at x 531, y 361.
**Still for pause and reduced motion:** 4.9 s.

## Scene 02, 積込 (8.2 to 18.3)
A bright, calm, side-on hall. One pale blue family; the box and the forklift are the only strong colours. World x 2820 to 4700.

| layer | f | contents |
|---|---|---|
| roof zone and windows | .8 | roof `#b9cbe6` above y 60 with one steel truss line; below it a row of high windows 200 x 64 at y 300, 260 apart, `#fff3d6` |
| racking | .88 | bays 180 wide, four levels, shelves at y 440, 520, 600, 680, posts 8 wide. Pallets with 1 to 3 plain cartons, about one place in five empty, no two neighbouring bays the same. Colours stay within 12 % lightness of the wall |
| back lane | .94 | floor y 742-822. Glass office x 3340-3580, y 512-742 (desk lamp, plants, nobody). Truck 3: `K.truck(3860, 742, .8)`, standing. Dock doors 6 and 7 behind it at x 3880 and 4080 |
| belt | 1 | belt top y 822, x 2820 to 4136, 24 high, steel side, legs every 160, floor under it y 846. Its left end comes **through a hatch with strips in the core tower's wall**, its right end is a flap 60 long that draws back |
| scan hood | 1 | **behind the box**: one post x 3340-3360 at the back of the belt, arm x 3230-3390 at y 660-690, one lamp |
| the box and cartons | 1 | always the nearest thing on the belt. **Nothing is ever drawn over the box** except truck 2's side wall when it is inside |
| trucks | 1 | truck 1 at rest, rear 2864; truck 2 at rest, rear 4140 |
| front floor | 1 | y 876 down, `#c3cee2`, one navy dock line. Empty |

**Movers**
| what | path | time, speed | clear of |
|---|---|---|---|
| the box | belt, front edge x = 3450 at 9.9 | 210 units/s from the first frame, slows 13.75 to 14.2, front ends at 4305 | already riding the belt when the hall is first seen. On screen it stands still at x 1024-1174 from 10.4 to 13.0 |
| two plain cartons | belt, 300 and 560 ahead of the box, 60 x 52 | same speed; go into truck 2 first | the box has 200 clear units before and behind it |
| forklift | back lane, behind the belt; x 3400, in front of the office | stands with a pallet until 9.0; drives 378 right (9.0 to 11.6, top speed 204); lowers 24 (11.6 to 12.1); backs 378 left without the load (12.1 to 14.4) and stands | its wheels are at screen y 675, the box's top at 684: they never touch. It serves truck 3's open rear; the load is clipped at truck 3's rear plane (x 3860) and stays |
| truck 2's rear | | flap draws back 14.2-14.8; door comes down 14.7-15.3; lamp above the dock turns green 15.4; truck 2 leaves 15.8 | the box is clipped at x 4146 and is no longer drawn once the door is shut |
| hood lamp | | blue to green when the box is under it (about 9.5), stays green | |

**Ambient:** the belt's side marks move with the belt; one warm pane in the office; the dock lamp. Nothing else.
**Phone:** the box stands at x 330-475, y 690-801, from 10 to 13; truck 2 at rest x 87-537 with its name whole; truck 3 is off to the left by then.
**Still:** 14.6 s.

## Scene 03, 輸送 (18.3 to 26.6)
Noon. The truck stands still in the picture and the country passes. Positions are **screen x at T = 20** in the 2160 frame; a layer then moves left at f x 544 units/s (phone f x 527). Far layers do not zoom.

| layer | f | contents |
|---|---|---|
| sky | 0 | clouds i1 (1250, 130) 320 w, i4 (1950, 210) 280 w, i2 (120, 160) 280 w |
| Fuji | .05 | `K.fuji(720, base 600, w 1300, h 410)`, peak y 190. Phone offset +240, and there the snow ends at y 455 |
| haze and hills | .09 | y 560-640, one ridge |
| far city | .16 | roofs between y 480 and 600, two tones, no windows, three groups with gaps of 150-300; one gas holder, one mast |
| fields and town | .34 | y 640-830. Bands of green, six farm houses, two rows of `K.bld` 70-130 high, trees in groups, one small river that passes under the road with both banks drawn. Two different tiles of 2000, laid A B A |
| the sign | .5 | board 440 x 170, x 2230, y 330-500, on one post x +220, 14 wide, foot at y 830. Green `#1f7a5c`, white edge 5. 関越自動車道 size 38; under a white rule 新潟 and 前橋 size 50. **One sign in the whole scene.** Phone: x 2350 |
| rail | .85 | posts 150 apart |
| deck and trucks | 1 | `K.deck`; under it a near bank `#4f9e6a` from y 922 down, plain, with a hedge top every 900 |

**Movers**
| what | path | time, speed | clear of |
|---|---|---|---|
| truck 2 (seams) | screen x 1001-1465, y 636-860, k 1.6 | the world goes 0 to 544 from 15.8 to 18.2, then steady | nothing overlaps it, ever |
| lead Sanpou truck (seams) | same lane, ahead | comes in over the right edge about 20, settles at x 1641-2105 by 22.8 | gap of 176. On the phone it is out of the picture |
| one plain car | same lane, behind truck 2 | comes in over the left edge at 19.5, settles at x 520-712 by 24 | never nearer than 280 to the truck. Not on the phone |

No oncoming traffic, no overtaking: we look at one carriageway from its middle. **Ambient:** wheels, truck pitch .15 degrees on a 1.7 s sine, clouds 6 units/s, two crop flags.
**The sign** is whole in the frame from about 21.9 to the end, crosses Fuji's right flank only below y 330 and never reaches the snow.
**Phone:** truck x 87-537, y 643-860; Fuji's peak at x 97-264, y 364; sign y 468-594 passes above the truck from 22.5 on.
**Still:** 23.0 s.

## Scene 04, 配送ネットワーク (26.6 to 37)
Round 2's accepted arrangement of the map, redrawn. Land shapes are `JRMAP`, undistorted. **Everything printed (land, borders, names, houses, cards, white road beds, place dots) is there from the first glimpse.** Only the vermilion and the trucks move.

| | wide | phone | tablet (W 900-1499) |
|---|---|---|---|
| scale s | 2.4 | 1.8 | 1.8 |
| 板橋 (505.4, 779.1) sits at | x W/2 + 380, y 640 | x W/2 + 35, y 745 | x W/2 + 260, y 745 |

All further numbers are map units. Names: navy, letter size 15, centre given: 新潟市方面 (368, 600), 群馬 (411.4, 665.9), 栃木 (523.7, 628.1), 茨城 (592, 739), 埼玉 (418.7, 745.2), 千葉 (576, 836), 東京 (463.8, 792.8), 神奈川 (444, 840) at 14.
Houses (one flat sign: navy roof, white wall, one door): 板橋 23 x 19.5 at (497, 772); 志木 17.6 x 14 at (480.4, 752.5); 入間 17.6 x 14 at (457.6, 756.6). 志木 and 入間 stand where the owner accepted them in the present film.
Cards (white, radius 2, navy letters size 8): 板橋本社・倉庫 (524, 779, 62 x 11.5); 志木営業所 (463, 733, 47 x 11), touching its own roof by a post 4 wide; 入間営業所 (408, 758.6, 48 x 11), left of its house.
Roads: the seven curves of round 2 (`ROUTE_END`, `ROUTE_DEP`, `ROUTE_BEND`; Gunma shares Saitama's road to .62). White bed 6.2 wide, vermilion 4.2 wide, solid, round ends. Place dots r 5 navy.
All of this was measured: no road touches a name or a card, no name touches another, every prefecture's name lies inside its own prefecture.

Sea: one flat colour, a lighter shallow band 9 wide along the coast (a drawn outline of the coast, not a blur), 14 to 18 `K.mark` 40 to 90 long, all sliding 12 units on a 9 s sine. One small ship from above at (668, 800), 20 long, moving up at 1.5 map units/s with two short marks behind it. No mountains, no Fuji, no trees, no clouds, no shadows of clouds, no grid, no compass.

**Movers.** The vermilion runs out along its bed, then its truck comes out from under the 板橋 house and drives to the place with `mapRunEase`, steered by `mapTruckAt`. The truck is round 2's plan view (27 long, navy outline, vermilion only as a band across the tail). When it stands there, the dot opens to a ring (r 5 to 7.9 in .4 s, no overshoot) and both stay as they are.

| place | road | truck leaves | runs for |
|---|---|---|---|
| 千葉 | 28.1-28.8 | 29.0 | 1.6 |
| 神奈川 | 28.4-29.0 | 29.3 | 1.5 |
| 埼玉 | 28.7-29.5 | 29.7 | 2.0 |
| 群馬 | 29.0-30.0 | 30.9 | 2.3 |
| 栃木 | 29.3-30.3 | 30.4 | 2.3 |
| 茨城 | 29.6-30.7 | 31.0 | 2.4 |
| **新潟市方面** | 29.9-31.4 | 31.6 | 3.1, lands last at 34.7 |

**Still:** 34.9 s.

## Scene 05, 地域とともに (37 on, still from 39.0, repeats 39.0 to 79.0 and so on)
Late, golden, calm. The camera never moves after 39.0. Phone: same drawing at .70 about y 860, camera centre x 1480.

| layer | rise factor fy | contents |
|---|---|---|
| sky, sun | 0, .88 | gradient, `#ffd09c` only below y 420. Sun r 46 at (400, 330), `#fffbee` with one ring. Clouds i1 (-250, 95) 300 w, i2 (2060, 190) 280 w, i3 (700, 262) 150 w; each moves 14 units out and back on one sine a loop |
| Fuji | .9 | `K.fuji(1010, base 632, w 1420, h 396)`, peak y 236. Phone offset +210 |
| far shore | .94 | y 600-640, hills x -900 to 800, and one low pale bridge with two small towers at x -350 to 450, top y 566 |
| city | .97 | feet y 664. Left group low, x -700 to 640, tops y 600-560. Middle, x 716-1160: heights 110-166. **Open sky from x 1530 to 1830: only trees 30 high there.** Right group x 1840-2860, heights 200-330 with the highest at x 1930; three rows deep, `K.bld` families all five, crowns on all |
| quay | 1 | y 664-694, stone, from x 660 to the right out of the frame. Its left end is a drawn corner with a small light beacon. Trees r 22 in two groups, x 1540-1610 and 1830-1900 |
| **Sanpou depot** | 1 | office x 1220-1520, y 514-664; sign panel x 1243-1479, y 540-594, 三豊運輸 letter size 46 at (1361, 567), centred on the lit front (1220-1502); six windows and the entrance below. Dock hall x 1142-1220, y 560-664, one numbered door, a small truck (k .34, no letters) standing at it. No tree in front |
| **Tokyo Tower** | 1 | `K.tower(1720, 664, 520)`: tip y 144, feet x 1645-1795. Nothing behind it but sky, low trees and the last low slope of Fuji, nothing in front of it |
| water | 1 | horizon y 640; marks 60-140 long, each sliding on its own sine, whole number of turns a loop |
| water bus | 1 | 122 x 38, y 668-706, white with one blue band, a short wake |
| deck and traffic | 1 | `K.deck`. Piers 80 wide every 720 from x -900, from y 900 to 1520 with a ripple at the foot |

**The loop.** L = 40 s, u = (T - 39) / 40.
| what | path | rule |
|---|---|---|
| road | one lane, left to right, pattern 6000 long, 150 units/s, one pattern a loop | x = mod(p + 6000 u + 1500, 6000) - 1500 |
| Sanpou trucks k 1 | p = 0, 880, 1960, 2900, 3980, 5060 | wheels turn 52 whole times a loop |
| cars | p = 480, 1400, 2480, 3420, 4560, 5600 | wheels turn 87 whole times; at least 80 clear before and behind |
| water bus | x = mod(300 + 3700 u + 800, 3700) - 800 | off the widest frame when it wraps |
| airliner | 150 long, along y = 300 - .115 (x + 700), nose up 6.6 degrees, in front of the clouds' layer | starts at x -780 at u L = 0 at 90 units/s and gathers speed at 2.96 units/s2; gone at x 2900 after 28 s. Its line passes 133 above Fuji and 122 above the Tower's tip; it leaves over the top edge |
| birds, five | from the left edge (-760, 430) in a straight climb to the top edge at x 700 | leave at 20 s, 90 units/s, gone by 39.4. Never near the sun, Fuji or the Tower |
| Tower beacon, 2 warm panes | | sine, 10 and 8 turns a loop |

Before 39.0 every one of these runs on the same formulas (u is simply negative), so the loop's start cannot be seen.
**Phone:** sign x 150-315, y 636-674; Tower x 425-530, tip y 359; Fuji's peak x 73-182, y 423. The airliner crosses at y 335 to 265.
**Still:** 48 s.

---

# 4. The hand-overs, frame by frame

All five scenes join by a move through something. There is no fade, no white-out, no colour change, no blur.

## 01 to 02: past the core tower
| T | what |
|---|---|
| 5.0 | the headline and its pale patch begin to leave (`COPY` = 5.0, gone by 6.3) |
| 4.0 | the camera sets off to the right (3.4 under W 1860), goes along behind the truck and overtakes it as it brakes: 230 units/s from 5.4, 598 by 7.2 |
| 7.1 | the core tower's right edge comes in over the right frame edge; the finished hall is seen beyond it: lit, belt running, box on it, forklift standing |
| 8.2 | the edge is at mid-frame, truck 1 passes **in front of** the wall. Its size and place on screen barely change. Caption 01 becomes 02 |
| 8.5-10.4 | zoom 1 to 1.6 about y 860 (phone 1 to 2.095). At 2160 the sign has left the frame by then |
| 8.8-10.2 | the camera slows to 210 units/s; the box comes to rest at x 1024 |

How: for every frame, eX = screen x of world x 2820. Clip to the left of eX and draw scene 01; clip to the right of eX and draw scene 02, both with the same camera; then draw truck 1, unclipped, on top. Draw truck 1 twice where it straddles eX: 'day' sprite clipped left, 'hall' sprite clipped right.

## 02 to 03: out through the far end wall
| T | what |
|---|---|
| 15.8 | truck 2 sets off. The camera goes with it; on the expressway the truck gains some 80 units of the frame (35 on a phone) from 19 to 22 and gives a third of them back by 26 (`K.M.truck2`). No zoom |
| 17.9-18.7 | the end wall (x 4700-4740) passes behind the truck. It is a wall seen edge on: 40 wide, pale, from the top of the frame down to y 700, so the opening is higher than the truck. Its navy edge is on the right |
| 18.3 | caption 02 becomes 03 |
| 20.5-22 | the wall leaves over the left edge |

How: as above, with wX = screen x of world x 4720, scene 02 at the left and 03 at the right, truck 2 twice ('hall' left, 'day' right). The road and the hall floor meet at y 860 with a drawn sill under the wall.

## 03 to 04: up through the cloud
Lift(T) = 2300 x smooth(T, 25.1, 27.9). Scene 03 goes down by Lift x fy: Fuji .75, haze .85, city .92, fields .95, all others 1.
| T | what |
|---|---|
| 25.1 | the picture begins to rise |
| 25.8-26.3 | the road is gone; four small clouds (260-320 wide) come down through the sky; Fuji's peak is still in the picture |
| 26.2-26.8 | the cloud bank comes in: it hangs from y -690 (its lower edge) to y -1190 (its upper edge), over the full width, body `#d3ebf3`, second tone `#bfe0ee`, crowns `#fffdf6`. Its upper edge has a dip 170 deep and 300 wide, at W/2 + 250 (phone W/2) |
| 26.5-27.4 | above the bank's upper edge the finished map is already seen, first in the dip: sea, coast, 新潟市方面. The bank falls like a curtain |
| 26.6 | caption 03 becomes 04 |
| 27.9 | the bank is gone and the map, which slid down its last 120 units (26.1-27.9), stands still |

The bank covers about half of the picture at most. The trucks and the map are never seen together.

## 04 to 05: over the sea and up the bay
| T | what |
|---|---|
| 35.0-37.0 | the map slides left, eased, until only sea is left: to map x 815 at the frame's left edge (the land reaches x 808 further north, and it comes into view as we rise). No zoom |
| 36.1 | the picture begins to rise up the water: scene 05 comes down by 1500 x (1 - land(T, 36.1, 39.0)). First to come in are the feet of the bridge piers, with ten white gulls (44 wide, wings spread, y 1460-2050) and larger water marks between them. Three gulls stand at x 1330 to 1600, y 1850-2000, so that the phone is not bare at 36.4 |
| 37.0 | the last coast left at about 36.5; the slide ends. From here scene 05 paints its own water; it is the same colour, so nothing changes |
| 37.1-37.5 | the deck with its trucks passes. Caption 04 becomes 05 at 37.2 |
| 37.5-38.2 | quay, depot, the Tower from its feet to its tip, Fuji, sun |
| 39.0 | rest. The loop begins |

Until 37.0 scene 05 draws only piers, gulls and marks on top of the map's sea.

---

# 5. Every fault of version 1, and the rule that prevents it

D1 to D10 are the drawing rules and M1 to M6 the motion rules of section 1.

| where | fault | prevented by |
|---|---|---|
| all | background slides with the view, layers change speed or go the wrong way | M2: one fixed factor per layer; only flat pans |
| all | things warp, turn, look like book pages; mixed views in one picture | section 1 View: one elevation per scene, no projection |
| all | things switch on, vanish, change drawing at a distance | M4, M5; one sprite per thing in view |
| all | objects sort wrongly and pass through each other | fixed draw order per scene; the "clear of" column |
| all | five palettes and five hands | `kit.js` only; one core palette, seven city materials |
| all | light and shade disagree, shadows as hard black shapes, missing contact shadows | Light rules; D9 |
| all | thin lines flicker, dust, streaks, faint stripes | D3; no light shafts |
| all | springy landings | M3; `E.pop` forbidden |
| 01 | truck switches on at the left edge | it is half in the frame at t 0, spawn from the live width |
| 01 | truck on the wrong side, overtaking, trees in the lane | one road, one truck, one lane |
| 01 | truck never docks; docked trucks at shut doors | truck 1 drives into the hall and is seen to stop there; no other trucks outside |
| 01 | sign chopped, letters change with distance, sign behind the copy | sign at one size until it has left; copy leaves at 5.0, camera sets off at 5.6 |
| 01 | jerky dive into the door, flash of flat indigo, placeholder interior | side pass along a wall; the finished hall is on the other side |
| 01 | toy town scattered, block of flats under Fuji | villages in groups on a lane; no flats in 01 |
| 01 | road and river end in nothing | D10 |
| 01 | clouds in streaks, clouds behind roofs | cloud kit |
| 01 | bare phone picture | phone camera of its own; sign, truck and Fuji all inside 619 units |
| 02 | forklift appears at 9.40, vanishes at 14.40 | on stage from first sight to last, stands still at both ends |
| 02 | forklift crosses the name, goes to a shut door, no driver in an open seat | back lane; job at truck 3's open rear; closed dark cab |
| 02 | scanner jumps in front of the box, post hides it | hood entirely behind the belt |
| 02 | cartons vanish at the belt's end or pop up on it; belt ends in the air | through the wall hatch at one end, into the truck at the other; legs to the floor |
| 02 | box floats to the truck's floor; door closes through the belt | belt level with the box floor; flap draws back before the door comes down |
| 02 | rotating hall, whipping camera | pan and one zoom, at most 696 units/s |
| 02 | racks like books, night-club light, empty floor | four plain levels, pale daylight hall, second working dock |
| 02 | near rolls blur past, polygon circles | nothing nearer than the trucks; true arcs |
| 02 | name cut by door leaves | name on the box side only |
| 02-03 | hard cut at 17.0, white door standstill, no departure seen | truck 2 is seen loading, closing, leaving; wall passes behind it |
| 03 | trees vanish, giant trees, see-through tree | M4, M5; tree sizes from the kit |
| 03 | red car through a truck, yellow car | one lane, one quiet car, fixed distances |
| 03 | gantry over Fuji and vanishing, repeated signs | one sign, below the snow, still in view when we rise |
| 03 | intersecting houses, side-view trees on top-view ground | composed tiles; one elevation |
| 03 | buttons over the name | trucks rest at x 1001 and 1641 |
| 03-04, 04-05 | white-outs, star hole made of circles, the same trick twice | cloud curtain once; sea slide and rise once |
| 04 | names under buttons, cut names | the measured table; names right of x 850, below y 365 |
| 04 | 新潟 truck never arrives | its own timetable; lands last at 34.7 |
| 04 | cards on wrong pins, tangle at the hub, twin routes | round 2's accepted, measured roads and cards |
| 04 | mountains on routes, chopped clouds, stains, lost Fuji | none of them on the map |
| 04 | labels shrinking, springy pins | printed from the first glimpse, never scaled |
| 04 | unreadable trucks, trucks sliding sideways | round 2's plan truck and steering |
| 04 | jagged coast, empty right side | coast paths baked at the size used; shallow band, ship, marks |
| 05 | Tower crude, floating, pylon-like, on the depot's roof, pale | Tower kit; 125 units of open ground between depot and Tower |
| 05 | cables across the name, letters cut by hangers | our bridge has no cables and lies below the depot |
| 05 | traffic on the right, same spacing, wrong wheel speed | one lane, uneven gaps, wheel rule |
| 05 | plane through Fuji, Tower, clouds, button | one straight measured line above them all |
| 05 | lamps floating, no waterline, floating buildings | D9; ripples at pier feet; feet on the quay |
| 05 | one-box city, dissolving towers, see-through reflections | five families, D6, no reflections |
| 05 | capsule glitter, streaks on the sun, loose snow, V-stroke birds, ship like debris | lens marks, cloud kit, Fuji kit, bird kit, water bus |
| 05 | Tower's tip under a phone button | tip at y 359, buttons end at 353 at worst |
| 05 | violet picture, vermilion everywhere | gold only low in the sky; vermilion list |
| overlay | caption late, dark band over white, buttons in the busiest place | captions change in mid-passage; LINE at 860; left third quiet |
| overlay | clear button over a busy picture | the white button gets a solid ground in this film's own stylesheet |

---

# 6. Acceptance checks

A reviewer needs stills only. Take each at 2160, 3372 and 619 wide, with the hero's overlay on. One "no" sends the scene back.

**Every scene**
1. Squint: the subject is found first, and it is not under a button or in the dark band.
2. Name any object: which row of the tables is it? If none, it goes.
3. No shape under 3 units (4 on the phone); no outline; no gradient on an object.
4. Every shade strip is on the right, every cast shadow falls right.
5. Every standing thing has a foot. Every line ends in something or leaves the frame.
6. 三豊運輸 is whole, level, uncrossed, and at least 20 css px high on a 1440x900 desktop and on a 390 phone wherever it is meant to be read (01 sign, truck in 03, 05 depot). Truck lettering in 01 and 05 is at least 16.
7. Placed beside a still of `films/remake-6.mp4` at 44 s it is not the poorer drawing.
8. Neighbouring scenes side by side: same truck, same white, same navy, same trees.

| scene | stills | must be true |
|---|---|---|
| 01 | 0, 2.6, 4.9, 6.6, 7.6 | at 0 the truck's nose is in the frame at the left; the headline has only sky and Fuji's empty side behind it; the sign is whole until 7.8; the roof of the truck never touches the sign |
| 01-02 | 7.4, 8.2, 8.8, 9.4 | left of the wall it is a complete picture of 01, right of it a complete picture of 02; the box is whole at 8.8 and 9.4 and not behind the cab |
| 02 | 10.4, 11.6, 13.2, 14.6, 15.6 | nothing overlaps the box before it enters the truck; forklift wheels above the box's top edge; the forklift is in every still from first sight until it leaves over the left edge standing still; at 14.6 the box is inside, at 15.6 the door is shut and the lamp green |
| 02-03 | 17.8, 18.3, 18.8 | truck 2 has the same place and size in all three; the wall is behind it |
| 03 | 20.5, 22, 23.5, 25 | one sign, whole at 22 and 23.5 (desktop), off the snow; two trucks and one car, apart; no repeat of a house group within one frame |
| 03-04 | 25.8, 26.2, 26.6, 27.0 | never more than 85 % of the frame in one tone; at 27.0 sea, coast and names are readable above the cloud |
| 04 | 27.9, 30, 32, 34.9 | all names and cards already there at 27.9; no road under a name; seven trucks standing at seven rings at 34.9 |
| 04-05 | 36, 36.6, 37, 37.4, 38 | from 36.1 a coast, pier or gull is always in view; no colour step at the edge of the two waters |
| 05 | 39, 48, 60, 72, 79 | 39 and 79 identical; the Tower whole from feet to tip in clear sky; the depot's name free of trees; no two vehicles touch; the plane, when seen, is clear of everything |

**By script (engineer)**
- Picture at T equals picture at T + 40 for T = 39, 45, 52, 61, 70; difference 0. Speed of every mover the same just before and after 39 and 79.
- Same T twice gives the same picture. No frame differs from both neighbours by a jump (no pop) anywhere from 0 to 82 s.
- Every tagged mover's first and last visible frame touches a frame edge or its listed opening, at W 619, 747, 1080, 1943, 2160, 2700 and 3372.
- Every "keep" rectangle (names, box, Tower, Fuji's peak, depot) is crossed by nothing drawn later.
- Slowed phone (4x): under 6 ms of drawing a frame, at most 40 image draws, no single bitmap wider than 4096, at most 90 MB of bitmaps on the phone and 160 on the desktop; only the present scene and the next one are kept.
- Copy, buttons and caption keep the contrast they need, also when paused in any scene.

**Order of work.** 1 kit sheet (truck, three Sanpou buildings, Tower beside round 2's, Fuji, clouds, trees, box, forklift) is looked at and passed. 2 One still of each scene at 2160 and 390 px. 3 Motion of the scenes. 4 Hand-overs. 5 Checks. 6 Recording.

---

# 7. The shared motion, as code (goes into `kit.js` as `K.M`)

```js
// a path made of speeds: knots [time, speed]; speed eases between knots; before the first knot it is constant
function walk(x0, k) {
  return function (t) {
    if (t <= k[0][0]) return x0 + (t - k[0][0]) * k[0][1];
    var x = x0, i, h, u;
    for (i = 0; i + 1 < k.length; i++) {
      h = k[i + 1][0] - k[i][0]; u = Math.min(1, (t - k[i][0]) / h);
      x += h * (k[i][1] * u + (k[i + 1][1] - k[i][1]) * (u * u * u - u * u * u * u / 2));
      if (t < k[i + 1][0]) return x;
    }
    return x + (t - k[i][0]) * k[i][1];
  };
}
LINE = 860
camWide = walk(1080, [[5.6,0],[7,696],[8.8,696],[10.2,210],[12.9,210],[14.5,0],[15.8,0],[18.2,340]])
camTall = walk(1360, [[4.4,0],[5.8,432],[8.6,432],[10.4,210],[11.4,247],[13.2,247],[14.5,0],[15.8,0],[18.2,340]])
B       = tall ? .74 : 1                                  // 01 to 03
zoom    = t => Math.pow(tall ? 1.55 / .74 : 1.6, smooth(t, 8.5, 10.4))
truck1  = walk(-250, [[0,352],[8.2,352],[9.5,0]])         // rear of the box, world x
truck2  = walk(4140, [[15.8,0],[18.2,340]])
lead    = t => truck2(t) + (640 + 1180 * (1 - smooth(t, 17.7, 22.8))) / 1.6
box     = walk(3450, [[9.9,210],[13.75,210],[14.2,0]])    // its FRONT edge
fork    = walk(3400, [[9,0],[9.8,204],[10.9,204],[11.6,0],[12.1,0],[12.8,-204],[13.6,-204],[14.4,0]])
lift    = t => 2300 * smooth(t, 25.1, 27.9)
land    = (t, a, b) => { u = clamp((t - a) / (b - a)); return 1 - Math.pow(1 - u, 3) * (1 + 3 * u); }

// scenes 01 and 02: a layer with factor f. home = 1080 (tall 1360) in scene 01, 3800 in scene 02
k  = B * (1 + (zoom(t) - 1) * f)                          // sky and Fuji: k = B
sx = W / 2 + B * dx + (x - home - (cam(t) - home) * f) * k      // dx = the phone offset, 0 on wide
sy = LINE + (y - LINE) * k
// scene 03, far layers (x = the screen place at T = 20 in the 2160 frame)
sx = W / 2 + B * (x + dx - 1080 - f * 1.6 * (cam(t) - cam(20)))
sy = LINE + (y - LINE) * B + lift(t) * fy
// scene 03, deck and trucks: as scenes 01 and 02 with f = 1, plus lift(t)
// scene 05: sx = W / 2 + B5 * (x + dx - (tall ? 1480 : 1080)), sy = LINE + (y - LINE) * B5 - 1500 * (1 - land(t, 36.1, 39)) * fy, B5 = tall ? .7 : 1
```

`F2T = { s1: 0, s2: 8.2, s3: 18.3, s4: 26.6, s5: 37.2, loopAt: 39, loop: 40 }`; captions change on these marks.
Scene buttons land on 0, 10.4, 20.5, 27.9 and 39.0, with the old picture held until the new one is baked.
`F2J` has two entries: 0 to 27.9 (the journey: seams.js decides which of 01, 02, 03 and 04 are in view) and 35.0 to 39.0.
Between them scene 04 and, from 39.0, scene 05 draw alone.

---

# 8. For the owner, one line each (the main session says these with the first frames)
- The airport is not in this film; the airliner still climbs over the bay.
- 志木 and 入間 stand a little apart on the map, as in the present film, so that their names can be read.
- The wording of the expressway sign (関越自動車道, 新潟, 前橋) should be read by a native speaker.
- The headline leaves at 5.0 s in this film (6.0 in the first version), so that it is gone before the building moves behind it.

---

# 9. Notes from the main session (these win over the text above)

- `kit.js` is several files, loaded in this order: `kit-core.js` (done: `K.C`, `K.MAT`, `K.M` with the motion of section 7 and one layer function per scene),
  `kit-vehicles.js` (truck, car, small truck, map truck), `kit-handling.js` (forklift, the box, cartons, pallet, belt, racking bay), `kit-air.js` (airliner,
  birds, gulls, water bus), `kit-tower.js` (Tokyo Tower), `kit-sanpou.js` (the three Sanpou buildings), `kit-city.js` (city buildings, houses, far rows),
  `kit-nature.js` (Fuji, clouds, trees, hedges, ridges, water marks, road deck). Each adds its functions to `K`. They may use one another at draw time, not at load time.
- **The level of finish is `design/plan-B.jpg` or better**: its trees, its Tower, its building variety, its warmth. Clean does not mean bare. Rule 3 (no
  fine stuff) is about noise, not about leaving things empty.
- **How drawings are made.** Static things are plain functions that draw live into the current context at (x, y, k); the scene bakes groups of them with
  `E.art(key, box, scale, draw)` and stamps them with `E.put`. Moving things (truck, car, forklift, box, plane, boat, birds, map truck) keep their own sprites
  inside the kit and are called every frame; their scale argument for `E.art` is the largest size they are shown at. No `ctx.filter`, no `shadowBlur`, no
  `Math.random`: use `E.rng(seed)`. No state between frames.
- **Tags.** Moving things call `E.tag(id, x, y, w, h, "move", slot)` and named things (signs, Tower, Fuji's snow, the box) call it with `"keep"`, in the scene
  file, every frame. `tools/stage-check.mjs` reads them.
- Look at single drawings with `tools/bench.mjs`, at the film with `tools/still.mjs` and `tools/strip.sh` (views: wide 1920x1080, site 1440x720, phone).
- **The kit is drawn and passed.** Its calls are in `KIT.md` (read it; it also changes the car's size and three numbers). The engineer's tools and the baking
  queue `F2W` are in `ENGINE-NOTES.md`. The kit seen together: `shots/v2/onehand/a.png` (finale), `b.png` (hall), `c.png` (countryside).
- **Composition is the scene artist's job, and those three sheets are the floor.** What the main session wants better than them:
  - *01*: the country must not be ruled into straight horizontal bands. Overlapping soft hills and terraces with curved upper edges, a lane or stream that
    winds between them, paddies whose edges follow the ground, a bigger village with trees among the houses, a foothill range that really carries Fuji's foot,
    a flowering or leafy edge along the bottom. Still one elevation, still level where the truck drives. More life on the left third, quiet behind the headline.
  - *02*: the hall is too pale and its upper half is empty. Roof trusses and purlins with real structure, hanging lamps, a second paler racking row behind
    for depth, wall panels, soft pools of window light on the wall and floor (flat shapes, not beams), an upper conveyor or gallery with cartons moving on it,
    floor lanes, waiting pallets, a wall clock. Warmer whites. The subject (box, belt, truck 2) must still win at a squint. The forklift must not stand
    in front of the glass office where it looks stuck: give it its own clear piece of wall or racking at rest, and its working path in open floor.
  - *03*: the land passes with rhythm: town, open fields, river, wood, town. It must be as rich as 05.
  - *05*: the lower water and the sky deserve the light of `design/plan-B.jpg`: a sun path on the water, warmth low in the sky, a few big quiet cloud shapes.
- Coordinates of the direction that turn out wrong may be changed by the scene's artist, if the clearances and the hand-overs still hold; write every change
  into `film2v2/CHANGES-<scene>.md` with the reason.
- Gulls and piers of 04 to 05 must not pop in at 36.1: have them on the sea from the start of the slide, or out of the frame. Scene 02 is not drawn at all once
  the end wall is past the left edge. Truck 1 may not rest behind the buttons at the moment button 02 lands (move that landing if needed).
