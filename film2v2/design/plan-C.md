# Plan C: "One level line"

Art direction for film 2, version 2. 2026-12-26. Style frame: `plan-C.html` (Canvas, `?view=phone`, `?view=site`), picture `plan-C.jpg`.
Checked in pictures: scene 05 at 1920x1080, 1440x720 and 390x680. **Not yet tried in motion:** every timing below is arithmetic.

## 1. The idea
A company that carries things in good order. So the film is built on **one level line**.
- The line the tyres stand on is **y = 900 in scenes 01, 02, 03 and 05**. It never tilts and never changes height, on any screen.
- **Scenes 01 to 03 are one journey, left to right:** the truck drives past the centre, into its covered loading hall, the box crosses the hall, the
  next truck carries it out to the expressway. One view (straight elevation), one direction. The changes are real walls we pass.
- Then up through a cloud bank to the map (04), then down onto the bay (05), where the same line, the same trucks and the same building are waiting.
- White, navy and one vermilion belong to Sanpou. Everything else is quieter. A third or more of every frame is calm.

**View:** straight elevation everywhere except the map (straight down). No drawn side faces, no vanishing point, no tilted road.
Volume comes from a flat shade strip on the right of every solid thing, overlap, value and haze.

## 2. The frame, measured on the live page
| | desktop 2160 x 1080 | phone 619 x 1080 |
|---|---|---|
| headline | x 180-1260, y 215-441 | x 25-594, y 29-131, tag to 178 |
| sub-copy | x 180-990, y 477-631 | none seen |
| two buttons | x 180-804, y **685-757** | x 25-469, y **204-280** |
| caption, bar | from y 930; dark band fades in from 880 | from y 900 |

This gives the film its two fixed strips:
- **The truck corridor, desktop y 760-900**, between buttons and caption. A truck at k 1 is exactly 140 high. It is never covered, at any x.
- **The clear block, desktop x 820-2160**: everything named lives here (sign, box, hero truck, map names, depot, Tower).
- **Phone = the same drawing at zoom .76 about y 900**, with its own camera x. y' = 900 - .76 (900 - y). A sky point at y 130 lands at 315, below the buttons.
  Far layers may have their own sideways place on a phone (`dx`), fixed for the whole shot. Nothing is redrawn.
- Behind the buttons: only water, fields, racks or sky. Never a face, a letter, a landmark. The white button gets a solid background.

Engine: `E.view(cam, home)`, `E.layer(f, fn, zf)`, `E.art`, `E.put`, `E.tag` in `stage.js` do all of this. One addition: zoom must be taken about
y 900, so cam.y = 900 - 360 / z on desktop. `f` = share of the pan, `zf` = share of the zoom; both fixed for the shot.

## 3. Light and colour
**One light: the sun is upper left in every scene** (01 high, 03 high, 05 low). Lit side left, shade strip right (18-20 % of the width), ground shadows
fall to the right, flat, hard edge, about 80 % of the ground's lightness. Never grey, never black; darkest navy is `#1a2f5e`.

| shared colour | hex | shade |
|---|---|---|
| Sanpou white | `#fffdf6` | `#d3d9ec` |
| Sanpou navy (sign, roof band, letters) | `#23407a` | `#1a3164` |
| cab navy | `#2f4f94` | `#23407a`, lit edge `#6a8cd0` |
| vermilion (stripe, tape, route, Tower only) | `#e8502f` | `#c23f2c`, lit edge `#ff8f66` |
| steel, canopy | `#3a62a8` | `#6f97d4` lit lip |
| glass | `#7fb0dc` | `#4f7fbc` top reveal; lit pane `#ffdf9c` |
| tree | `#57a07a` / `#3f8f78` | `#3a8374` / `#2c7470`, light `#8cc48a` |
| concrete | `#f4eadb` | `#b7c0dc`, `#7f90c2`, under `#46599a` |
| tyre / hub | `#26375f` | `#dfe5f2`, `#a9b6d4` |

Key per scene (sky top, sky low, ground, accent): 01 `#5cb8e8` `#eaf4ea` `#8fc97a` fresh morning. 02 no sky, wall `#e9f0f8`, floor `#d5dce9`, warm light `#fff3d6`.
03 `#4fb0e8` `#d8eff2` `#79bd7f` noon. 04 sea `#2fb1d6`, land `#fff1d6`. 05 `#57ade3` `#ffd09c`, water `#4b97bf`, late gold.
Average saturation: aim .30-.40 (style frame measures **.34**; the study gives .31 for the present finale and up to .47 for version 1).

## 4. Shared kits (draw these first)
Rule for all: no outlines, no gradients on walls, no shape under 3 units, corners 2-4 units, three levels of drawing (near, middle, far), never one drawing scaled.

**Truck.** The film's one truck, right-facing. k 1 = 290 long x 140 high. Origin: rear of box, tyre line.
- Box 206 x 102 (y -140 to -38), lit top 6, left edge 5, shade strip 10 at the front. 三豊運輸 38 high, centred at (100, -104). SANPOU 12 high at -73. Stripe 11 high at -60.
- Cab 73 wide, 98 high, navy, pale glass with one diagonal light. Chassis navy, tank, tool box, side guard. Wheels r 18.5 with six holes, so they read as turning.
- Parts: shadow, chassis, box + cab (pitches as one, max .7 degrees), rear door leaf, two wheels. Wheel angle = distance / 18.5, always.
- Sprites at k 1 (01, 05), 1.2 (03), 1.66 (02). Below k .5 use the small truck without letters. A truck never changes sprite while seen, except in 01 to 02,
  where one sprite baked at 1.66 is used from the first frame.

**Sanpou building.** The same parts in 01, 02 and 05: navy roof band 10, vermilion stripe 6 under it, white wall, navy sign panel with white letters centred on its face, steel canopy
8 high, numbered navy-framed dock doors 42 x 44 at a 56 step (shut `#b9c6e2` slats, open = warm light and cartons), navy-topped office block at the left with a glass door.
**City kit.** Four constructions, seven quiet materials: *flats* (balcony trays 25 apart, one plant in eight), *offices* (windows in threes between pilasters, dark reveal on the right),
*ribbon* (level bands), *glass* (fins, three light bands at one angle). Each ends in something: tank, plant box, step, mast, roof garden. Neighbours differ in height by
15 % or more and in material. Far tier: two tones, no windows. Low country houses: one kit, tiled roofs in slate and tea brown only, four sizes, in rows along lanes.
**Trees.** Round (three lobes, two tones, two light spots), conifer (three bells, split light), hedge (uneven bumps). r 20-30 in the middle, r 60-80 near. Trunk plum-grey `#5a5480`. Flat oval at the foot.
**Clouds.** Four different outlines, each used once per shot, two tones (light, and one soft shade area low on the right in the sky's own tint), base slightly uneven, at least 40 % of the sky empty. No dashes.
**Box.** 150 x 120, brown `#dba56f`, shade strip `#bd8558`, lit top edge `#edc292`. Vermilion tape: one band 20 wide across the top fifth, one 26 high label tab. 三豊運輸 30 high, navy, centred below. Other cartons are
muted (`#e6d3bc` `#d9c2aa` `#cfc6cf`), have no tape and no letters.
**Forklift.** 210 long with load, 170 high, yellow `#f2b632` / `#d39224`, navy mast, dark tinted cab glass (so no empty seat shows), counterweight, two wheels r 22 / 17. Parts: body, mast, carriage, load, wheels.

## 5. Running order
| film s | picture | camera |
|---|---|---|
| 0-4.0 | 01 locked, truck crosses the corridor | still |
| 4.0-8.4 | with the truck along the building, push 1 to 1.66 | right |
| 8.4-10.4 | 02, truck brakes in the hall, camera walks on | right, constant |
| 10.4-15.1 | 02, the box | right, slows to a breath |
| 15.1-17.1 | next truck leaves, end wall passes | right, gathers speed |
| 17.1-24.5 | 03 | truck still in frame, world passes |
| 24.5-26.9 | up through the cloud bank | up |
| 26.9-34.4 | 04 locked | still |
| 34.4-37.8 | down onto the bay | picture slides down |
| 38.0-78.0 | 05 locked, exact 40 s loop | still |

Scene marks stay 0 / 8.4 / 17 / 26.6 / 35.8 s. The caption changes with its mark, not 300 ms after it.

---
## Scene 01 入荷 (0-8.4)
**World** X -400 to 2740, y 0 to 1080, z 1. The centre stands at the right, fields and a village at the left under the copy, Fuji over the roof.

| back to front | f / zf | what, x, y, w x h (home position) |
|---|---|---|
| sky | 0 / 0 | `#5cb8e8` to `#b7e2ee` at 420 to `#eaf4ea` at 620. Sun disc r 44 at (980, 130), above the copy, one pale ring |
| clouds | .12 / .10 | A (60, 180) 310 w; B (1700, 200) 300 w; C small (1290, 110) 170 w |
| Fuji | .18 / .15 | peak **(1480, 250)**, w 1100, foot 610 in haze. Clear of the headline's right end (1260) |
| ridges | .26 / .2 | two planes, crests y 560-600, `#a9d3dc`, `#7dbfb8`, tree edge on the nearer one |
| village and fields | .45 / .4 | ground from y 610, `#a6d47f`. Houses only x 60-420 (y 634-676) and x 830-1040; four paddy blocks x 420-800, y 640-760 (two green, one sky water). Very low contrast behind the sub-copy |
| hedge row, utility poles | .75 / .8 | poles 170 high at x 130, 560, 990, no wires across anything named; hedge y 770 |
| **the centre** | 1 / 1 | *Office face* X 1100-1700, y 570-900, sign panel 480 x 150 centred at (1400, 672): 三豊運輸 100 high (430 wide), 物流センター 40 high under it. *Dock face* X 1700-2400, y 600-900, six doors 01-06, canopy y 742, doors 2 and 5 open and lit. *Core block* X 2400-2740, y 260-900, navy `#23407a`, white corner strip, stair window |
| yard, road | 1 / 1 | yard y 868-884 pale concrete; road y 884-930 `#7382ad`, kerb, dashes 60 / 90 |
| near verge | 1.15 / 1.1 | y 930-1080 grass `#4f9e6a`, low shrubs, nothing above y 925 |

**Phone** (camera X 1400, shows 992-1808): the office face with the whole sign (330 units wide), Fuji (dx -90) above the roof with its peak at y 406, trees, the road. Truck enters at 2.7 s.
**Moving things**
| thing | slot | path | why it is safe |
|---|---|---|---|
| Truck 1 | road, y 900 | rear X = -60 + 300 t, at t 0 already half in frame at the left | alone on the road for the whole scene. Top at y 760, sign bottom 747 |
| clouds | sky | +6 units/s | B stays right of Fuji's peak by 300 |
| three birds | sky | (1130, 90) to (2200, 40), 90 units/s | above Fuji by 150 |
| forklift inside door 5 | behind the wall | 60 units back and forth, eased | seen only through the opening |

**Camera** Locked 0-4.0. Then the truck's place on screen eases from rear x 1140 to 1080 (phone 70) by 6.5 s: the camera simply travels at the truck's speed.
Zoom 1 to 1.66, even in ratio, 4.6-7.4, about y 900, so the tyre line stays where it is. The sun and Fuji grow by less than a sixth of that.
**Hold** clouds, truck, birds. Trees, houses and water are still.

### 01 to 02: past the wall, into the hall
1. 6.3-7.7: the sign leaves by the left edge while we are already moving; it is never cut by a zoom and never crossed.
2. 5.8: the navy core block enters from the right; the hall's open front follows it at 7.2. At z 1.66 it is 564 wide and taller than the frame (top y -162). It passes **behind the truck**, which keeps its size and place.
3. 8.37: the truck's nose reaches the block's right edge, which is the open front of the covered hall. Left of the edge: yard and sky. Right of it: scene 02, complete, lit, at final size, already moving at the same speed.
4. 9.3: the truck is inside. No cover, no fade, no swap: it is one drawn building.
Joined by position (tyre line), speed (498 units/s of screen travel throughout) and colour (navy block, white wall, same canopy steel on both sides).

---
## Scene 02 積込 (8.4-17.1)
**World** H 0 to 3230, y 0 to 1080; H = 0 at the core block's right edge (H = 1.66 (X - 2740)). A bright daytime hall, open to the yard in front.

| back to front | f | what |
|---|---|---|
| back wall | .78 | panels `#e9f0f8` / `#dfe8f3`, high windows y 130-210 every 420, daylight `#fff3d6`; roof beams y 0-90 `#b9cbe6` |
| racks | .86 | straight on, base y 800, four levels to y 230, bays 250 wide, uprights `#9db6dc`, beams `#c3d2ea`. Cartons on pallets in the muted set, two empty bays in nine. No side of a rack is ever seen |
| forklift lane | 1 | floor y 800-832 `#d5dce9`, tyres on y 818 |
| fire piers A, B | 1 | white `#f4f7fb` with navy number, floor to roof. A: H 860-1140. B: H 1860-2140 |
| platform | 1 | top y **832** = the truck's floor, face y 832-884 `#aebfdb`, yellow edge 5, rollers 12 apart |
| scan hood | 1 | post at the back edge H 1350-1390, hood H 1290-1470, y 590-650, one lamp. No near post |
| box and cartons | 1 | on the rollers, base y 832 |
| trucks | 1 | tyres y 900. Truck 1 stops with its rear at H 232, front 713. Truck 2 rear at H **2320**, front 2801, box floor meets the platform's end |
| end wall | 1 | H 2830-3230, y 0-1080, navy, white corner strip: the twin of the core block |
| floor in front | 1.1 | y 884-1080 `#c3cee2`, one walkway line, two soft light pools. Empty |

**Phone** (zoom 1.26 = .76 x 1.66): box centre at x 230, box 114 wide, its name 92 wide. The forklift ahead of it is inside the strip.
**Moving things**
| thing | slot | path | why it is safe |
|---|---|---|---|
| Truck 1 | front lane | 498 units/s, brakes 9.0-10.6 in an even slow-down, body dips .6 degrees and settles once | leaves the frame at the left as we walk on |
| **the box** | platform | centre H = 640 + 400 (t - 10.15). It is first seen coming out from **behind truck 1's cab** (cab top y 698, box top 712). Under the hood at 12.0, lamp blue to green once, stays green. Inside truck 2 at 14.59, sliding behind the truck's side wall | alone: 420 clear units before and behind. Nothing is ever nearer than it |
| two plain cartons | platform | same speed, centre 570 ahead and 1140 ahead; both go into truck 2 (13.2, 11.7) | fixed spacing |
| forklift with a pallet | lane, behind the platform | nose leaves pier A at 10.2, 400 units/s, keeps 270 or more ahead of the box, eases down from 11.9, wholly behind pier B by 12.9 | the box reaches pier B at 13.2. Enters and leaves behind piers wider than itself |
| truck 2's door | truck | 14.65-15.0, one flat leaf drawn from 58 wide to 0; its lock bar turns | the platform ends 6 units before the hinge. No letters on the leaf |

**Camera** 498 units/s until 10.2, eases to 400 by 10.8 with the box at x 1283, then follows it. From 14.0 it slows, lowest about 90 units/s at 15.0 when the door shuts, then gathers with truck 2. It breathes; it does not stop.
Truck 2 comes to rest in the frame with its rear at x 1080 (phone 70).
**Ambient** nothing else: the hall is tidy. One light in the office window behind the racks.

### 02 to 03: the end wall
1. 15.1: truck 2 pulls away, nose lifts .5 degrees, 0 to 480 units/s in 2.0 s. The camera keeps it at rear x 1080. From here it never leaves the frame until 25.3.
2. The end wall comes in from the right at 13.4 with the walk; when truck 2 stands still it is just ahead of its nose (x 1590-1990), with daylight at the frame's right edge. It then passes **behind** the truck. Centre of wall at centre of truck: 17.08.
3. Right of the wall: scene 03. Its layers hang on the same camera, so they stand while the truck stands and gather speed with it. Its road at the same y, same colour, same dashes as the hall's drive.
4. The truck's light changes from hall to daylight at the wall's edge: two versions of one sprite, clipped at that edge.
5. 19.0 Fuji is clear of the wall; 20.0 the wall has left at the left. 17.3-19.3 zoom 1.66 to 1.2 (phone stays 1.26), and the land opens.

---
## Scene 03 輸送 (17.1-24.5)
The truck stands still in the frame. The world passes at 480 units/s in the road's plane.

| back to front | f | speed | what (screen place at 19.3 s) |
|---|---|---|---|
| sky | 0 | 0 | `#4fb0e8` to `#a9dcee` to `#d8eff2`; sun disc (300, 120) |
| clouds | .03 | 14 | A (980, 190), B (1720, 260), D long and flat (520, 130) |
| Fuji | .04 | 19 | peak x 720 to 580 over the scene, y 230, w 1500, h 420. Whole for the whole scene |
| ridges | .09 | 43 | two planes, y 560-640 |
| far town | .16 | 77 | flat tones, y 590-660, heights to 120, gap under Fuji |
| fields, houses, woods | .34 | 163 | hand-made strip 3400 long: paddies, two rows of houses with tiled roofs, one shrine wood, a school-like block, a river with a bank path; y 650-800 |
| sign strip | .5 | 240 | one cantilever sign, foot behind the sound wall. Green board 440 x 170 at y 330-500: 関越自動車道, 新潟 前橋 |
| hedge, low sound wall | .85 | 408 | y 800-868, panels 90 wide, gaps of clear rail |
| far rail, carriageway | 1 | 480 | the **deck kit of scene 05**: rail y 846, road 868-905 |
| vehicles | 1 | | see below |
| near parapet | 1 | 480 | y 903-942, then a green bank to 1080 |

**Vehicles, k 1.2** Hero truck x 1130-1478, y 732-900. Second Sanpou truck x 1660-2008, far lane (tyres y 886), same speed. It is slower at first: it comes in over the right frame edge at 17.6 and is level by 21.0. One plain blue car comes in over the left edge at 18.5
and settles at x 830-1010. Smallest gap 120. No oncoming traffic: the other carriageway is behind the sound wall.
**Phone** zoom 1.26: the hero truck alone, x 70-435, and Fuji (dx) with its peak at x 90, y 390.
**The sign** enters at the right at 20.2, is whole from 22.0, and is at x 1104 when we leave: 390 or more units from Fuji's peak. It is above the trucks (bottom 500, truck top 732). On a phone the board is 300 wide, enters at 21.9, whole 23.2-24.6; it may pass Fuji's flank, never its peak.
**Life** wheels, a 1.5 unit body movement on each truck out of step, clouds, a flock over the wood. Speed is shown by the road's dashes and rail posts only. No smoke, no speed lines.

### 03 to 04: up through a cloud bank
The sky of scene 03 is drawn 1900 units taller than the frame. All layers slide **down**; f in height: road 1, land .95, town .92, ridges .85, Fuji .75, clouds .8. No zoom.
1. 24.5 the camera lifts. The road, then the trucks, go out at the bottom, whole, by 25.4. Travel 1900, one S-curve to 26.9, peak about 1600 units/s near 25.7.
2. 25.3 the under-rolls of the bank come in from the top. The bank is a finished drawing: three rows of large unequal rolls, `#f4fbfc`, `#d3ebf3`, `#a9d3e8`, opaque, in two halves (travel 1 and 1.15).
3. 25.6-25.9 the bank fills at most 85 % of the frame. A notch between the halves (desktop x 1180-1560, phone x 180-430) already shows sea and coast: the map stands finished behind it, names included.
4. 25.9-26.5 the bank's upper edge falls through the frame. 26.6 only two corners are left, 26.9 none.
5. The map slides its last 120 units down and lands at 26.9. Lower third stays `#a9d3e8` or darker under the caption band. No frame is without a readable shape.

---
## Scene 04 配送ネットワーク (26.9-34.4)
**View** straight down, flat, locked. The service area fills the clear block.
Placing: desktop X = 1330 + 1.95 (mx - 505.4), Y = 700 + 1.95 (my - 779.1); phone X = 330 + 1.42 (...), Y = 700 + 1.42 (...). `JRMAP` outlines are simplified to steps of 6 units and rounded; Tokyo Bay is drawn by hand.

| back to front | what |
|---|---|
| sea | `#2fb1d6`; three coast bands 14 / 28 / 44 wide `#8fe0ef` `#5fcbe4` `#43bddd`. Wave marks in groups of two or three, sway 7 units |
| other land | `#a5d3a8`, two large soft relief patches, no border lines |
| service area | `#fff1d6`, one relief patch `#fbe3b8`, prefecture lines 4 wide `#e6c795` |
| relief | three joined ranges as flat shapes `#e9d3a4`, and Fuji once: four tones, 90 wide at (1140, 880), touched by nothing. No loose hills, no trees, no clouds |
| routes | 14 wide `#e8502f`, 22 wide `#fff8ea` edge under it, moving dashes `#ffd9cc` |
| places | ring r 13 navy on white, name 34 high `#23407a` (phone 28) |
| trucks | plan view, 34 x 15, navy edge all round, white box, navy cab, vermilion only as a band at the tail |
| bases | navy pins with cards 150 x 36, white, navy letters 23. 板橋 is larger, with the Sanpou roof band |

**Places, desktop** (all right of x 1040)
| | ring | name or card | route from 板橋 (1330, 700) |
|---|---|---|---|
| 新潟市方面 | 1171, 179 | right, 1195-1370 | north trunk to (1338, 560), then north-west |
| 群馬 | 1179, 526 | left, 1085-1155 | leaves the trunk at (1338, 560), west |
| 栃木 | 1374, 448 | right | own lane, leaves the hub north by east |
| 茨城 | 1483, 569 | right | north-east |
| 千葉 | 1436, 799 | right | south-east through (1372, 748) |
| 神奈川 | 1220, 805 | left, 1090-1200 | south-west through (1250, 716) |
| 東京, 埼玉 | | (1296, 756), (1210, 572) | no route: the bases stand there |
| 志木営業所 | dot 1284, 662 | card 1180-1320, y 606-642, own tail | |
| 入間営業所 | dot 1214, 662 | card 1040-1190, y 650-686, own tail | |
| 板橋本社・倉庫 | dot 1330, 700 | card 1400-1595, y 682-718, own tail | |

志木 and 入間 are drawn a little further from 板橋 than they are (about 2 times), so that each card belongs to one dot. No route runs west between 埼玉's name and 神奈川's road, so that side is free for them.
**Phone** same arrangement, hub (330, 700): 新潟 ring (214, 321) and its name at y 308-336, under the buttons (280); 茨城 (442, 605) and 千葉 (408, 772) with names to the right, inside 619; cards 122 x 32.
**Moving things** Routes draw outward from the hub: trunk 27.2-28.0, 群馬 27.9-28.6, 新潟 27.9-29.2, 栃木 28.4-29.2, 茨城 28.8-29.5, 千葉 29.2-29.8, 神奈川 29.5-30.1. A truck starts only when its road is complete:
新潟 29.3 (arrives **33.4**, the last beat), 群馬 30.3 (33.2, always 130 behind the 新潟 truck on the trunk), 栃木 29.6 (32.0), 茨城 29.9 (31.9), 千葉 30.1 (31.5), 神奈川 30.4 (31.9).
Each comes out from behind the hub pin, one truck per road, slows, stops 16 short of its ring, and the ring opens once (.4 s, no bounce).
**Names and cards** are printed on the map from the first glimpse to the last. Nothing pops, grows or fades.
**Hold** 33.4-34.4: dashes and wave marks only.

### 04 to 05: down onto the bay
Water joins the two pictures, so the two changes in a row are not alike.
1. 34.4 the map starts to slide down and grows 1 to 1.9 about Tokyo Bay (1388, 809), all of it, names at their printed size on it. It leaves at the bottom.
2. 34.9 a **wave front** comes in at the top and runs down the frame: a drawn edge of long unequal swells, foam line 10 wide `#eef9f8`, shade line `#8fd0df`. Below it the map, above it scene 05's water `#4b97bf` with its own marks. The front moves faster than the map and passes the bottom at 35.7. The two seas never have to match in colour, because an edge divides them.
3. 35.6 the bridge comes down from the top, trucks running; then the water strip, the quay, the depot, the Tower's feet, the city, Fuji, the sky. The company comes first, the view after it.
4. Travel 1350, one S-curve 34.4-37.8 with 45 % of its time in the landing. In height: bridge, water, quay, depot and Tower **1.00**, city .97, far city .94, ridges .90, Fuji .86, clouds .80, sky 0. The steps are small, so the bridge never crosses the depot or the Tower on the way.
5. 37.8 rest. 38.0 the loop begins.

---
## Scene 05 地域とともに (38-78, then for ever)
This is the picture the visitor looks at longest. It is drawn: `plan-C.html`. **World** x -700 to 3000, y -300 to 2430 (water runs down for the arrival; the piers stand in it at y 1190 with a foam ring).

| back to front | height f | what, x, y, w x h |
|---|---|---|
| sky | 0 | `#57ade3`, `#8fcdec` 30 %, `#cfe6ee` 54 %, `#f6ead8` 70 %, `#ffe0b4` 84 %, `#ffd09c` at y 760. Sun r 50 at (400, 340), two pale rings |
| clouds | .80 | (600, 372) 315 w, goes behind Fuji; (1286, 318) 125 w; (1836, 236) 340 w; long flat one (110, 150) 300 w |
| Fuji | .86 | peak **(1010, 262)**, w 1420, h 402. Lit snow `#fff9ee`, shade snow `#cbd3f1`, body `#6f8bd0` to a warm haze foot |
| ridges | .90 | `#c9cbe0`, `#aebfdb`, y 600-660 |
| far bridge | .94 | pale suspension bridge x 16-786, masts at 236 and 566, top y 514, deck y 632. The quiet landmark of the bay: low, two tones, no lamps |
| far shore, far city | .94 | y 620-668 left; silhouettes to 262 high at the right, two tones, no windows |
| city | .97 | left group x 716-1170, 92-166 high, under Fuji's shoulders. Right group x 1836-2510, up to 336 high. **Between x 1560 and 1836 nothing is above 105**: the Tower's pocket |
| Tokyo Tower | 1 | centre x **1700**, foot y 696, height 560, tip y 136 |
| Sanpou depot | 1 | x 1142-1520, y 546-692; sign panel 210 x 48 centred on the hall at x 1370, letters 39 |
| trees, lamps, quay | 1 | quay top y 700, wall to 726. Trees never in front of the depot's doors or the Tower's arch |
| water | 1 | y 664 down. Sun path under the sun, broken reflections of depot and Tower, few tapered marks |
| boat | 1 | water bus 122 long, waterline y 752 |
| far rail, road | 1 | rail y 846, road y 868-905 |
| trucks, cars | 1 | tyres y 900 |
| near parapet, haunched girder, piers | 1 | y 903-942, girder to 1036, piers every 720 |

**Tokyo Tower.** Better than the present film's: four trussed legs with their own bracing and the pair behind in maroon `#93383f`, a clean 60-step arch with an even web and hangers that stop on it, a trussed girder, a shaft drawn twice (vermilion, white) and
clipped to its bands so no joint shows, lit chord left and shade chord right, horizontals, a cool back face and a lift core seen through the gaps, two-storey deck with bracket, railing and two warm panes, upper deck, seven-step antenna, a foot building, real plinths. Its whole outline from the arch up is against sky.
**Phone** camera x 1480, zoom .76: truck, depot with its whole sign (160 wide), Tower from foot to tip (tip y 319, buttons end at 280), Fuji (dx +210) with its peak over the depot. The sun is out of frame. Checked in the style frame.
**Moving things: each one goes round a whole number of times in 40 s**
| thing | slot | path and speed | why it never meets anything |
|---|---|---|---|
| road convoy | bridge, one lane, to the right | pattern 4800 long, **240 units/s = 2 rounds**. Rear places: trucks 560, 1232, 1840, 3060, 4120; plain cars 330, 1010, 1614, 2420, 2640, 3560, 3800, 4560 | one speed, smallest gap 70. We see one carriageway of the bridge, so no truck ever passes in front of another. Truck top 760, quay foot 726 |
| wheels | | radius rounded so 9600 units is a whole number of sixths of a turn | |
| water bus | between quay and bridge | pattern 2800, **70 units/s = 1 round**, to the right | top y 712, below the quay's edge; no other boat |
| airliner | front of the sky | enters left at 4 s, y = 330 - .178 (x + 150), 130 units/s, gone by 24 s; nose on its path | 30 above the sun's disc, 110 above Fuji's peak, 100 above the Tower's tip |
| five gulls | sky | 25-40 s: (-80, 250), (838, 214), (1250, 120), out at the top at x 1560. Three beats, then a glide, blended | plane has left; 40 above Fuji; they leave before the Tower |
| clouds | sky | out and home on one sine, 25-45 units | never reach the Tower, the sun or a roof |
| water marks, sun path | water | 7 units on whole cycles (4 or 5 a loop) | static otherwise |
| light on the glass tower | city | one soft band down the glass, 30-33 s | |

Phone's own plane: above the buttons, from (-100, 165) to (720, 60), 6-17 s. Gulls are left out there.
**Camera** none. The picture is locked from 37.8 for ever; that is what makes the background a place.
**Loop test** every node at T and T + 40 identical; no thing starts or stops inside the frame.

---
## 6. Left out on purpose
- The camera flying anywhere, turned views, trucks seen from the back or above on a road, the swinging rear doors as a cover, white-outs.
- A second conveyor, upper conveyors, paper rolls in front, light shafts, dust, screens. The hall has one line of goods, so it can be read.
- Oncoming traffic, other lorries, red cars, any car near a truck's tail. Ships with containers in finale: one small water bus is enough.
- Trees and mountains scattered on the map, clouds on the map, pins that jump.
- A big suspension bridge in front of the city; lamps that float; blinking lights by day; wires across anything.
- People, plates, other names, invented certificates. A forklift with an empty seat (its glass is dark).
- A third Fuji idea: Fuji is the same drawing in 01, 03, 05, in three keys.

## 7. Order of work and how to prove it
1. Kits from `plan-C.html` into `kit.js` (truck, building, city, trees, clouds, Fuji, Tower, deck). 2. Scene 05 whole. 3. The hall and box. 4. Scene 01 and the wall. 5. Scene 03. 6. Map. 7. Cloud bank and wave front. 8. Phone passes.
Checks, automatic, on every frame at 1440 and 390 wide: (a) an object's first and last frame is at a frame edge or an occluder's edge; (b) name rectangles, Tower, Fuji's peak and box meet nothing nearer; (c) two movers of one slot keep their gap;
(d) each layer's speed divided by the camera's is one constant; (e) no pixel but the listed movers changes in a hold; (f) tyre line at y 900 to half a unit in 01, 02, 03, 05; (g) T and T + 40 equal; (h) no change has a frame above 85 % of one tone.

## 8. Risks, said plainly
- **Elevation can look like the present film.** What makes it different: landscape depth, a real interior, one unbroken journey, the bay, new drawings with no ink outline. If 01 to 03 feels flat, enrich the middle layers; do not tilt the view.
- The sign takes 1.4 s to leave the frame in 01. If that reads as cut, move it 150 units further left.
- The end of scene 02 is dense (box in, door, departure within 2.5 s). If it feels hurried, let the truck leave .3 s later; the caption mark can follow.
- Scene 03 is the plainest. Its quality rests on the hand-made land strip (3400 units); give it as much time as the city.
