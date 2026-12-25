# Plan B: version 2 of the film as painted layers

Style frame of the most important shot (scene 05): `plan-B.html` (`?view=frame|site|phone&ss=1|2`), picture `plan-B.jpg`.
Everything measured on that frame is marked [drawn]. Scenes 01 to 04 are designed on paper: their numbers are placements to
build from, and each one still needs its own still before motion.

## 1. The system

**Units.** 1080 high always. Desktop frame 2160 x 1080, phone frame 619 x 1080. y runs down. "World" means units at zoom 1.
Placements below are the picture at rest: a layer's things stand at the given x when the camera is at the shot's `home`.

**Layers.** A shot is a stack of flat paintings, on `E.view(cam, home)` + `E.layer(f, fn)` of `js/stage.js`. A layer has ONE factor
`f` for the whole shot: `screenX = x - (cam.x - home.x) * f`. Nothing else may move a layer. Clouds and vehicles add their own
motion inside their layer. A painting is as wide as `frame + f * travel + 200`.

**Camera.** Pans and small zooms only, no perspective, no rotation. Lock, move, lock: at most two moves in a scene, one of them
usually the way out. Every hold is 0.0 units/s on every layer. Moves run on one S-curve, `bezier(.7,0,.3,1)`
(peak 3.3 times the mean speed), or for a follow "1.2 s in, constant, 2.8 s brake". No rebound. Zooms are interpolated by ratio
(`z = a * (b/a)^p`) on the gentler `bezier(.5,0,.5,1)` (peak twice the mean), because a ratio curve is felt more than a pan.

**Light.** One low sun at the upper LEFT in all five scenes. Lit tone left, shade strip on the right 15 to 45 % of the width,
always the same side. Shade is a shift towards blue-violet at 60 to 80 % of the luminance, never grey, never black.
Contact shadow: one flat dark bar 6 to 7 units high under everything that stands or rolls.

**Drawing.** No outlines. No gradients on walls (sky, water and haze only). 4 to 6 fills on a building. Nothing thinner than
3 units on desktop, 4 on a phone, except the hangers of the far bridge (1.6, they read as a tone). Haze only at the feet of
things. Corner radius 3 to 6. Detail lives in clusters (crown, sign, entrance, tree foot) with calm surfaces between.

**Depth slots.** Every mover has a slot number inside its layer. Two movers may share a screen area only when they are in
different slots, and then the nearer one may not cover a name. Named things (the company's name, the Tower, Fuji's peak, the
followed box, the depot's sign, the sun's disc) are tagged `keep` and are crossed by nothing, except where this file says so.

**Colour script.** Average saturation .30 to .40 (the drawn frame measures .37).

| Scene | Mood | Large tones | Accent |
|---|---|---|---|
| 01 | clear morning | `#4CC8F0` sky, `#8FD069` fields, cream building | vermilion stripe |
| 02 | bright hall | cream `#FFF3DC`, pale blue `#CFE0F2` | the one box, the forklift |
| 03 | noon on the road | `#3FB6EE` sky, `#5FB866` hills, blue road `#5A69AD` | green sign |
| 04 | the plan of it | sea `#18B4DE`, cream land `#FFF1D6` | vermilion = route only |
| 05 | golden late light | sky blue to peach, teal bay, violet shade | Tower, stripe |

Three tones appear in all five: navy `#1F3170` (name), cream-white `#FFFDF7` (truck box), vermilion `#EF5A38`.

**Running order.** 0 / 8.4 / 17 / 26.6 / 35.8 s; finale repeats every 40 s from 35.8. A scene button lands on the first settled
frame of its scene: 0 / 9.0 / 18.2 / 27.8 / 37.9 s. Captions change at the middle of the passage.

| Passage | Time | Device |
|---|---|---|
| 01 to 02 | 6.9 to 8.7 | the open dock door grows until it is the frame |
| 02 to 03 | 16.2 to 18.2 | the truck stays still on screen, the hall's end wall runs past behind it |
| 03 to 04 | 25.6 to 27.6 | up through one bank of cloud, onto the map |
| 04 to 05 | 34.9 to 37.9 | into Tokyo Bay until all is sea, then up the water to the city |

## 2. Scene 01, receiving (0 to 8.4 s)

**View.** Straight on, a country plain in the morning. The Sanpou logistics centre stands right of the middle, Fuji between it
and the headline. World 2700 x 1080. `home` = (1080, 540). Phone: zoom .92, centre x 1506, so it frames x 1170 to 1843.

| # | f | Layer | What and where (x, y, w, h) | Phone |
|---|---|---|---|---|
| 0 | 0 | sky, sun | sky full; sun disc r 50 at (250, 165), above the headline | sun at (1238, 300) |
| 1 | .18 | clouds | A (430, 96, 230, 72); B (1290, 120, 420, 110); C (1890, 210, 200, 62) | B and one 150 wide at (1190, 370) |
| 2 | .22 | Fuji | centre x 1010, peak y 236, foot y 640, half width 560 | own copy: centre 1500, peak y 300, half width 400 |
| 3 | .30 | three ridges | y 560 to 650, each 40 to 60 units of visible band | same |
| 4 | .42 | plain | hamlet of 5 houses (760 to 1090, 606 to 660), tree rows, a country road at y 668 | hidden by the depot |
| 5 | .55 | paddies | 9 field shapes, y 660 to 790, water in three of them | none |
| 6 | .65 | depot | building (1130, 480, 940, 366); sign board (1380, 516, 440, 64), centred on x 1600; open door (1480, 610, 336, 236); closed doors (1160, 650, 130, 196), (1310, 650, 130, 196), (1890, 650, 130, 196); office glazing strip (1160, 596, 280, 30) | sign, open door, truck |
| 7 | .65 | yard, slot 2 | asphalt y 846 to 880; the truck, base y 868 | same |
| 8 | .85 | public road | y 880 to 960, kerb, one low car, base y 936 | same |
| 9 | 1.0 | verge | grass edge y 960 to 1080, 5 bush clusters no higher than y 930 | bottom 120 |
| 10 | 1.25 | one near tree | crown (-60, 540, 230, 300), left edge, clear of the buttons | off frame |

The depot sign carries 三豊運輸 at 44 units with 物流センター at 22 under it, on navy. The phone shows it 404 units wide of 619.

**Palette.** Sky `#4CC8F0` to `#A9EBE6` to `#F3F6CF`; sun `#FFF9E0`; ridges `#8FD3E0 #5DB5C4 #3F9C8E`; plain `#8FD069 #6CBB4F`;
paddies `#A8D95B #D9E36B`, their water `#A9EBE6`; trees `#1D7048 #2E8F52 #59AE4B`, near `#0E4A47`; depot lit `#FFFAF2`, shade
`#BCC4EC`, trim `#FFFFFF`; asphalt `#7C88B8`, road `#5A69AD`; Fuji as the kit.

**Movers.**

| Mover | Slot | Path and speed | Why it meets nothing |
|---|---|---|---|
| Sanpou truck, 262 x 134 | 7 | x 290 at t 0, rolling right at 286/s; brakes from 1.4 s, stands at x 1190 at 4.9 s | only thing in the yard. Its tail ends at 1452, the open door begins at 1480. Its roof (y 734) is 154 below the sign |
| car, 122 x 56 | 8 | x 1500 at t 0, going left at 240/s, gone at 6.8 s | its roof is y 880, under the truck's wheels. Gone before the push |
| far van, 30 x 16 | 4 | x 640 at t 0, right at 20/s along y 668 | goes behind the depot after 24 s: never within the scene |
| clouds | 1 | right at 16/s, all alike | B's lower edge is y 230, above Fuji's peak at y 236; it starts right of it and moves away |
| two birds | between 5 and 6 | one level glide left to right, y 420, x 690 to 960 in 6.5 s | x stays under Fuji's flank, 180 below the peak, 170 left of the depot |

**Camera.** cam.x 960 to 1080 from 0.0 to 4.6 s, S-curve (26 u/s mean): the only pan, it opens the layers. Locked 4.6 to 6.9.
Then the push.

**Hold.** Truck settles 1.5 units on its springs once and stops. No exhaust. Clouds, birds, a light on the dock
frame changing from amber to green at 5.1 s, a slow glint over the paddies. Trees and grass are still.

**01 to 02, frame by frame (108 frames, 6.9 to 8.7 s).**
1. f 0: the interior of scene 02 has been behind the door hole since t 0, drawn at .94 of its size and clipped by the hole. The part
   it shows there is quiet on purpose: pale back wall, two rack bays, lit floor. No swap ever happens.
2. f 0 to 96: the depot layer, with its hole, is scaled about the hole's centre (1648, 728) by `S = 7^p`, p on the zoom curve (4 % a frame at its peak), while
   that centre slides to the frame's centre. Desktop needs 6.5 (2160/336), the phone 5.0 (1080/(236 x .92)). The depot and its hole are vector
   shapes in this passage, not a bitmap.
3. Everything behind the depot takes `S^.2`; the yard, truck and road take the depot's S and leave through the left and bottom.
4. The sign leaves through the top at S = 4.6 (about f 63) on desktop, never cut. On the phone it leaves by the sides within 25 frames.
5. f 40: the door frame is a cream border around the hall; the hall is already the larger half of the picture.
6. f 96: the hole's edge is outside the frame. The interior goes .94 to 1.00 over f 0 to 108 and is the last thing to stop.
   Floor line: both floors sit at y 846 at the end, so the ground never jumps.
Fallback if the growing sign looks heavy: pan right past the depot's full-height end wall, 420 wide.

## 3. Scene 02, loading (8.4 to 17 s)

**View.** Side view of one bright hall, floor line y 846, left to right: rack bay with forklift, infeed machine, conveyor, scanner
arch, dock wall with the truck standing inside the dock lane. World 4300 x 1080. `home` = (1080, 540). Phone zoom .95.

| # | f | Layer | What and where | Phone |
|---|---|---|---|---|
| 0 | .45 | back wall | cream panels, high windows y 90 to 250 every 420, daylight bands on the wall (flat, still), roof beams y 0 to 80 | same |
| 1 | .55 | racks | 6 bays of 300, y 270 to 760, three shelves each, cartons in muted tones; gaps 60 | same |
| 2 | .70 | forklift aisle | floor band y 760 to 846; stop block and pallet place at x 640 to 760; forklift, base y 838 | not framed after 10 s |
| 3 | .85 | the line | infeed machine (780, 610, 200, 236); belt top y 767, x 980 to 2300, legs every 220; scanner arch (1560, 560, 150, 286) standing BEHIND the belt; telescopic end 2300 to 2380 | same |
| 4 | .85 | cartons on the belt, slot over 3 | see movers | same |
| 5 | .85 | truck | 2.2 x kit: (2360, 551, 576, 295), base y 846, rear opening at x 2360, load floor y 767 = belt top | whole truck at rest |
| 6 | .85 | dock wall | (3480, 0, 520, 1080): full height, out of frame until the way out | same |
| 7 | 1.0 | floor front | y 846 to 1080, one yellow lane line, two bollards at y 930 | same |

There is nothing nearer than the truck: no pillar, no hanging lamp in front.

*Unit rule for this scene:* x values of layers 3 to 6 are in the plane of the box; the camera's x is given in that plane too
(so `f .85` layers use 1.0 and the others are divided by .85: .53, .65, .82, 1.0, 1.18). The ladder is the same.

**Palette.** Wall `#FFF3DC`, panel joints `#F1DFC4`, windows `#CDEBFA`; rack uprights `#7FA0D8`, shelves `#B9CBEA`; quiet cartons
`#E3C39A #D9B48A #EBD3B0`; belt `#53639F` with rollers `#A9B6E4`; floor `#CFDCEE`, its front `#B9C9E3`; forklift `#F5B73C` / shade
`#C98632`; the box: lit `#E9AE72`, shade `#BC7E68`, tape `#EF5A38`, name `#1F3170`.

**Movers.**

| Mover | Slot | Path, start, speed | Why it meets nothing |
|---|---|---|---|
| the box, 150 x 110, name on its face | 4 | x 1000 at 8.9 s (it has just come out of the infeed machine), right at a constant 280/s; its tail crosses the truck's rear edge at 13.8 s; it rolls on 20 inside and stops, hidden by the truck's side wall | the only carton on the belt between 980 and 2380 |
| two plain cartons, 120 x 80 | 4 | 640 and 1010 AHEAD of the box, same speed; in the truck by 11.5 and 10.2 s; 120 + 120 + 150 fits the 405 of the truck's box | same speed on the same belt, gaps 520 and 250, so distances never change |
| scanner light | 3 | bar of light travels down inside the arch while the box is behind x 1560 to 1710 | the arch stands behind the belt; the box passes in front of it, never under a bar |
| forklift, 210 x 190 | 2 | comes from behind the rack end at x 90 at 8.4 s with a pallet, right to x 470 at 11.0 s (S-curve), lowers the forks 30 to 0 by 11.7, backs left and is behind the rack again at 14.2 s | its whole range is x 90 to 760; the machine begins at 780 and the box starts right of the machine |
| rear shutter of the truck | 5 | a 10-unit edge comes down from y 556 to 767, 14.9 to 15.5 s | after the box is in; the telescopic belt end has withdrawn 80 units (14.4 to 14.9) |
| the truck | 5 | leaves at 16.2 s | nothing else is in the lane |

**Camera.** Settled at 1080 from 8.7 to 9.4 s. Follow: 1080 to 2340 from 9.4 to 15.6 s (1.2 s in, 300/s, 2.8 s brake). The box
travels from screen x 1000 to about 1250 and is never nearer than 300 to an edge. Phone: centre = middle of the box from
9.0 s, then lands on x 2636 at 15.0 s, which frames the whole truck.
Locked 15.6 to 16.2: the shutter is down, the name on the truck side is read.

**Hold.** Scanner lamp, the forklift's return. Racks, lamps and windows are pixel-still.

**02 to 03 (120 frames, 16.2 to 18.2 s).** The truck is the constant: same drawing, same size, same screen place
(x 1100 to 1676, base y 846 on desktop; x 47 to 595 on the phone) from here to 25.6 s.
1. 16.2: the truck squats 2 units and the WORLD starts to slide left behind it. Wheels turn by distance / radius from the first frame.
2. World speed: 0 to 5500/s by 17.0 on an ease-in, back to the cruising 420/s by 18.2 on a longer ease-out. One hump.
3. 16.5: the dock wall (520 wide, full height, `#BCC4EC` with a navy base) enters at the right edge. Right of the wall the
   expressway is already there, clipped to `x > wall right`, with its own layers running at their own factors.
4. 16.9: the wall is behind the truck. At its right edge the truck's light changes from hall to daylight: two versions of the
   truck clipped at the wall's edge, so the change travels along the body like real sun.
5. 17.2: the wall has left on the left. Floor y 846 = road y 846.
6. Repeating posts are 400 apart or more so that they never appear to run backwards at top speed (92 units a frame).

## 4. Scene 03, the expressway (17 to 26.6 s)

**View.** Side view, driving with the truck. Traffic keeps left, so with the truck going right its left side is the far
side: behind it are the shoulder and a low sound wall, in front of it the median. Oncoming traffic would be between us and the truck, so the shot
is seen from the median and none is drawn. World: a tracking shot, 420 units/s, about 4600 units of road between 17.2 and 27.6
plus the tilt. `home` = the camera's x at 18.2 s.

In a tracking shot the far factors are much smaller than in a pan, or Fuji would leave the picture (.20 x 4600 = 920 units).

| # | f | Layer | What and where at 18.2 s | Phone |
|---|---|---|---|---|
| 0 | 0 | sky, sun | sky painted from y -1500 to 660; sun (330, 180) | sun left out |
| 1 | .02 | clouds | 5, between y 90 and 330 | 2 |
| 2 | .02 | Fuji | centre x 760, peak y 262, foot y 640, half width 540 (moves 90 in the scene) | own copy, centre x 1240, peak y 330 |
| 3 | .06 | far ridge | y 560 to 650 | same |
| 4 | .12 | wooded hills | y 590 to 700 | same |
| 5 | .22 | towns | clusters of 6 to 9 small houses and two blocks of flats, tops not above y 560, gaps of field between clusters | same |
| 6 | .75 | sound wall | panels y 742 to 800, a clear strip in every third one, planting behind; panel joints every 400 | same |
| 7 | 1.0, slot behind the truck | sign gantry, lamps | see below | same |
| 8 | 1.0 | road | surface y 800 to 900, lane dashes 120 long, every 400, white `#EEF2FF` (vermilion is kept for the truck) | same |
| 9 | 1.0 | the truck | (1100, 551, 576, 295) on screen | (47, 551, 548, 280) |
| 10 | 1.2 | median rail | y 905 to 960, below the truck's wheels, posts every 480; in front of it the median's low planting | same |

**The sign.** One green gantry (`#1F9A6B`, white type), board 620 x 170, y 250 to 420, posts behind the truck. It reads
関越自動車道 / 新潟 前橋 with a white arrow. It enters at 18.9 s at the right edge and has left on the
left at 25.5 s at 420/s, before the tilt; it is whole on screen for 3.7 s. Lower edge y 420, truck roof y 551: it passes 131 above the name. On the phone the board is redrawn 340 wide with
the two place names stacked, and the road runs at 240/s: it is whole for 1.2 s and partly there for 4.0 s. A second, blue, board (新潟 only) is not needed.

**Palette.** Sky `#3FB6EE` to `#9BE0F2` to `#EAF6DA`; ridge `#8CC4E4`, hills `#3E9C86 #5FB866 #8CCB6A`; houses from the kit; road `#5A69AD`,
shoulder `#7C88B8`; rail `#D5DCF4` / shade `#97A4D4`; bank `#1D7048 #2E8F52`.

**Movers.**

| Mover | Slot | Path and speed on screen | Why it meets nothing |
|---|---|---|---|
| our truck | 9 | still, 1.2 units of body travel on a 2.6 s sine; wheels 420/r | the rest of the world goes round it |
| second Sanpou truck, the same size | 9 | same lane, ahead: enters nothing, it is at x 1900 at 18.2 (it was behind the dock wall) and draws ahead at 40/s, out at 24.7 | starts 224 ahead and only gains |
| two cars on a country road, 34 x 15 | 5 | right along y 716 at 20/s over the land, 700 apart | the only movers in the town layer; behind the sound wall's planting when it is high, never above it |
| clouds | 1 | right at 16/s | those near Fuji sit left of the peak by 160 or more at 18.2 and are at y 90 to 160, above it |
| three birds | 3 | flying right, x 1480 to 1760, y 470, from 20 to 25 s | beneath the board's edge by 40, above the hills; they are in the far layer, behind the sign and the posts |

**Camera.** None but the ride, 18.2 to 25.6. The truck does not drift on screen.

**03 to 04 (120 frames, 25.6 to 27.6 s).** Upward.
1. 25.6: the camera leaves the truck and rises 1500 units, S-curve, peak 2500/s near f 60; the bank does the work of hiding from f 34 on. Road x 1, towns x .75, hills x .55, Fuji x .35,
   sky x .25. The ride goes on underneath, so nothing brakes.
2. A cloud bank lies in the sky painting's own layer (f 1) from y -620 up: two tones, `#FFFDF6` and `#DCEBF4`, a rolled UPPER and lower edge
   of 11 lobes of different sizes. By f 34 its lower edge has come down past the middle.
3. f 40: the bank's upper edge comes down from the top. What is above that edge is not sky but the map, already drawn, first seen in a dip of the
   edge placed inside the middle 619 units, so the phone sees it at the same frame.
4. f 40 to 75: the bank drops from .87 of the frame to .04. The map is there at 1.08 and settles to 1.00 by f 120, the last thing to stop.
5. No opacity change anywhere: the bank is an opaque shape and the map is behind it.

## 5. Scene 04, the network (26.6 to 35.8 s)

**View.** Straight down on a flat map, no horizon, no scenery drawings on it. Map from `JRMAP`.
Placement, both framings the same scale and height: `x = X0 + (mx - 505) * 1.45`, `y = 290 + (my - 490) * 1.45`;
X0 = 1230 desktop, 330 phone. Desktop land then runs x 853 to 1447: the buttons (180 to 800) and the caption stand on open sea.

| # | f | Layer | What |
|---|---|---|---|
| 0 | 1 | sea | `#18B4DE`, wave marks `#2BBFE3` in groups of three, 34 to 60 long |
| 1 | 1 | coast halos | three outlines of the land, 30, 18 and 8 wide: `#2BBFE3 #4CCDEB #7FE3F2` |
| 2 | 1 | other land | `#8CCF9A`, second tone `#7FC48F` |
| 3 | 1 | served land | `#FFF1D6`, a `#FBE3B8` band inside its right-hand edges, borders `#E8C48C`, 3 wide |
| 4 | 1 | names | 東京 埼玉 千葉 茨城 栃木 群馬 神奈川 新潟市方面, `#23407A`, 26 units, 30 for 新潟市方面; printed from the first frame |
| 5 | 1 | routes | casing `#FFFFFF` 18, line `#E8452C` 11, pale dash `#FFD9CC` moving outward at 22/s |
| 6 | 1 | map trucks | round2's plan view, 30 long, white with one navy outline, no lettering, no vermilion |
| 7 | 1 | bases | three marks and three name cards, above everything |

All factors are 1: a map is one sheet. It does not get parallax.

**Places on the desktop frame** (phone = x - 900):

| Place | x, y | Route leaves the hub towards |
|---|---|---|
| 板橋本社・倉庫 (hub, disc r 16) | 1231, 709 | card to the right (1262, 690, 206, 40) |
| 志木営業所 (r 10) | 1211, 696 | card left (986, 656, 154, 40), leader from the dot up and left at y 676 |
| 入間営業所 (r 10) | 1175, 696 | card left (986, 716, 154, 40), leader down and left at y 736 |
| 新潟市方面 end | 1113, 322 | north, first bend at (1218, 600) |
| 栃木 end | 1263, 522 | north-north-east |
| 群馬 end | 1118, 580 | north, then west at y 600 |
| 埼玉 end | 1168, 635 | north-west, above the 志木 leader (y 676) |
| 茨城 end | 1345, 612 | north-east, above the 板橋 card (top y 690) |
| 千葉 end | 1313, 783 | south-east, below the card (bottom y 730) |
| 神奈川 end | 1185, 806 | south |

On the phone 新潟市方面 is at y 322, 59 under the buttons; the lowest name is at y 850, above the caption band.

**Movers.**

| Thing | Times |
|---|---|
| bases | 27.8 / 28.15 / 28.5: disc grows 0 to 1 in .35 s from under its card's leader, no bounce; the card slides 16 out of the disc |
| routes draw outward | 新潟 28.6 (1.4 s), 千葉 28.95, 栃木 29.3, 神奈川 29.65, 茨城 30.0, 群馬 30.35, 埼玉 30.7 (.9 to 1.1 s each) |
| trucks leave the hub | 新潟 29.6 at 84/s; 千葉 29.9, 栃木 30.3, 神奈川 30.6, 茨城 31.0 at 55; 群馬 31.7 at 60; 埼玉 32.4 at 55 |
| trucks arrive | 千葉 32.0, 神奈川 32.6, 茨城 33.8, 栃木 33.8, 埼玉 34.2, 群馬 34.6, 新潟 34.6; each place's ring opens once |

*Why trucks never meet:* one truck a route; a route is used outward only; northbound departures are .7 s apart, which is 38 units for a truck of
30; southbound ones leave the other side of the disc. Each comes out from under the hub disc (layer 7), so none appears on the open map.
A truck's nose never overtakes the route's drawn end: at 1.0 s after a route starts the end is ahead by its full length less 0 to 30.
Its heading is the tangent of the path at its middle, turned at no more than 90 degrees a second.

**Camera.** 1.08 to 1.00 as part of the passage, then locked 27.6 to 34.9.
**Hold.** Dashes, wave marks breathing 6 units on a 5 s sine, the trucks. Nothing else.

**04 to 05 (180 frames, 34.9 to 37.9 s).** Into Tokyo Bay, then up its water.
1. The bay's most open point in `JRMAP` is (532.5, 818), frame (1270, 766), phone (370, 766). It is 13.0 map units from the nearest shore, 18.9 on screen.
   So the zoom that leaves only sea is 1207/18.9 = 64 on desktop and 623/18.9 = 33 on the phone. A zoom of 2.6 would still be full of land.
2. 34.9 to 36.3: `z = 64^p` (phone 33^p) on the zoom curve about that point, the point sliding to the frame's centre. Names, discs, cards, trucks, line widths and halos
   KEEP their size and only move apart: no huge letters, no giant discs. Coast shapes are vector, culled to the frame.
3. 36.2 to 36.4: only sea. The halo steps have gone outward, the wave marks are the bay's own marks: same colour `#18B4DE`, same drawing.
4. The switch of scene happens here on two identical pictures (sea + marks). From 36.2 to 37.2 the sea's tone goes from `#18B4DE` to the bay's `#2A7FB8`
   while there is only water, so no object is ever seen changing colour.
5. 36.3 to 37.9: the camera of scene 05 rises 1060 units (phone 1260) on `bezier(.5,0,.1,1)`. The feet of the bridge's piers (y 1052) are the first shape, 3 frames in; then
   the bridge with its trucks, the quay, the Tower from its feet to its tip, Fuji, the sky. The longest landing of the film.
6. Everything in scene 05 is already running on the loop's clock when it comes into view.

## 6. Scene 05, with the region (35.8 s, then every 40 s) [drawn]

**View.** Tokyo Bay from the water, straight on. World 2160 x 1080 at rest, painted from x -900 to 3300 and down to y 2200 (water).
`home` = (1080, 540). Phone: zoom .8, centre (1512, 477): it frames x 1125 to 1899.
The only camera move is the rise, so `f` acts vertically; the spread is small because a rise with a wide spread would drag the bridge across the Tower.

| # | f | Layer | What and where (x, y, w, h) | Phone |
|---|---|---|---|---|
| 0 | .90 | sky, sun | disc r 54 at (372, 262), one ring r 78, glow r 420 | sun off frame |
| 1 | .90 | thin high cloud | 5 lens shapes, y 60 to 240, none at the sun or over the Tower's tip | 2 |
| 2 | .90 | clouds | (487, 141, 193, 60), (995, 360, 145, 45), (1423, 183, 117, 37), (1483, 210, 462, 96), (1968, 136, 262, 87), (-60, 330, 342, 100) | big one, plus two of its own at (1812, 262) and (1200, 330) |
| 3 | .90 | Fuji | centre 782, peak y 270, foot 664, scale .83 x .66 | own copy: centre 1532, peak y 230, scale .70 x .73, between Tower and sign |
| 4 | .90 | far hills, far shore | y 584 to 656; thin shore line at y 648 | behind the city |
| 5 | .91 | far skyline | 24 flat blocks, tops y 430 to 640, two tones and a window rhythm | same |
| 6 | .91 | white bay bridge | deck y 638 to 652, x 330 to 970; pylons x 520 and 760, tops y 538 | off frame |
| 7 | .92 | container port | island x -900 to 372, y 660 to 674; three gantry cranes at x -10, 126, 262 | off frame |
| 8 | .93 | city | left group x 962 to 1224, heights 128 to 172; right group x 1510 to 2290, heights 262 to 400 | right group |
| 9 | .95 | the Tower | foot centre (1330, 760), scale .715, tip y 160 | whole: tip at screen y 287, 24 below the buttons |
| 10 | .96 | small houses, trees, the depot | houses x 972 to 1188; depot (1474, 564, 356, 208): hall with three doors 172 wide, office 184 wide, sign board (1653, 576, 170, 48) centred on the office | depot whole, sign 136 wide |
| 11 | .97 | quay | (912, 774) to the right edge, y 774 to 819, rail and stone courses | same |
| 12 | .98 | bay water | y 655 to 2200; marks, the sun's path x 330 to 520, level reflection shapes y 832 to 910 | same |
| 13 | 1.0 | bay road | deck y 900 to 912, parapet 912 to 930, haunched girder, piers at x 330 + 560 n, 60 wide; lamps no higher than y 783 | same |
| 14 | 1.0 | two planted banks | below y 954 at both bottom corners, extended down to y 1180 | right corner |

*The rule of the frame:* nothing on the road is higher than y 765, so the Tower, the depot and its sign stand clear above the traffic. The Tower has sky on
both sides from y 160 to 570. The depot stands beside the Tower, 14 units clear of its foot.

**Palette.** Sky `#2F97E0 #4EB4EA #94D9EC #D8EEDD #FFE8B8 #FFCF92` (top to horizon); sun `#FFFBEA`; water `#FFE2AB #D9E6C4 #86CFD2 #3FA9CC #2A7FB8 #1D5A99`
(horizon to front); sun path `#FFFBE6 #FFEFB4`; Fuji lit rock `#8EA4E4`, shade `#6B83CF #5B72C2`, snow `#FFFDF6` / shade `#C6CDF3`, warm fold `#FFE6CC`;
haze `#FFD9AC` at 40 % at the feet only; quay `#FFF0D0 #B8A8D6`; bridge `#4157A6 #3A4A97 #C9BEE6`.

**Movers and the 40 s loop.** Clock `s = (t - 35.8) mod 40`. Each row returns to the same place at the same speed after 40 s.

| Mover | Slot | Path and speed | In 40 s | Why it meets nothing |
|---|---|---|---|---|
| road, far lane (right-going): 5 Sanpou trucks + 3 cars | 13a, base y 905 | 150/s, pattern 3000 long. Offsets: trucks 0, 640, 1180, 1950, 2560; cars 370, 1530, 2330 | 2 patterns | one speed in the lane, smallest gap 86 |
| road, near lane (left-going): 4 low cars, never a truck | 13b, base y 914 | 140/s, pattern 2800. Offsets 0, 760, 1540, 1880 | 2 patterns | roofs at y 858; the names on the trucks end at y 825, so a car passes the wheels, never a name |
| small ship, 84 x 30 | between 7 and 8, base y 768 | left from x 1000 (hidden behind the houses) at 32/s, from s 1 to 36, out at the left edge; it waits out of sight | once | alone on the water; the port's island ends at y 674; its roof is y 743 |
| airliner, 180 x 66 | front of 2 | right, x -240 to 2400 at 100/s from s 4 to 30.4, centre y 94, nose 2 degrees up; out of sight for the rest | once | passes 33 above the Tower's tip (y 160), 14 above the nearest cloud (y 141), 57 above the sun's ring. Phone: its own path at y -72, above the buttons |
| three gulls, 36 wide | front of 9 | one flat ellipse, centre (1160, 446), 70 x 24, thirds of a turn apart | 2 turns | right end x 1248, Tower deck begins at 1278; top y 409 under the cloud (405); bottom 483 above the tallest far spire (488) |
| clouds | 2 | out and home: `A (1 - cos(2 pi s/40))`, A = 60 left one, 15 to the left for the one by the Tower, 30, 30, 60 | one sine | bounding boxes checked against each other, the sun's ring, the peak and the Tower at every 1/60 s |
| crane trolley | 7 | 40 units along the beam, sine | 2 | inside its own crane |
| water marks, sun path | 12 | 6 units sideways, sine, phase by place | 5 | fixed places |
| Tower lamp | 9 | brightness, sine | 10 | |

The rows for the airliner, the gulls, the ship, the clouds and the traffic gaps were checked with a short script at 60 steps a second over the 40 s: no two of them
touch, none touches the sun, Fuji's peak, the Tower, the far spire or the depot sign, and the state at 40 s equals the state at 0. The drawn shapes themselves still
need `E.tag` checks in the build. The wheel angle is taken from the wrapped position (`x / r`), so it repeats too; the wrap is at x -400, out of sight.

On the phone at least part of a Sanpou truck is in the frame at every moment; there are short moments with no truck whole.

**Hold.** Main mover: the far lane. Then clouds (peak 9/s), the ship, the plane for 26 of 40 s, gulls. Trees, buildings, Fuji and the quay are pixel-still.
Reduced motion shows s = 13, the drawn frame's arrangement: plane left of the Tower, three trucks whole.

## 7. Shared kits

**Truck** (drawn once, k = 1 in 01 and 05, 2.2 in 02 and 03). 262 x 134. Box 184 x 100, corner 5, its floor 32 above the road; gap 6; cab 69 wide, 98 high, windscreen
raked, roof deflector rising to the box's height; wheels r 20, two axles at 44 and 218, five nuts so that turning is seen; tank, side guard, step, rear lamp.
Tones: box `#FFFDF7` / `#C6CDF0`; stripe `#EF5A38` / `#C43F46`, 13 high, low on the box; cab `#3557B4` / `#26408F`, top light `#7F9FE6`; glass `#9FD4F6 #E2F5FF`; frame `#22336B`; hub
`#C8D2F2`. Name 三豊運輸 `#1F3170`, 35 high, centred on the box side. When a truck faces left the body is mirrored and the name is written again, never mirrored.

**Buildings.** Five families, each with [lit, shade, trim, glass, glass in shade, warm window]:

| Tone | Values |
|---|---|
| cream | `#FFEDCB #C0A9D3 #FFFAF0 #7F9FDC #6A6FB6 #FFD577` |
| peach | `#FFC19B #B57FAE #FFE3C8 #8F7CC0 #79589F #FFE49A` |
| teal | `#4DBDB9 #2B7FA8 #B4F0DC #A2EBD9 #57B4C6 #FFF0B8` |
| blue | `#6EA6EC #4967BD #BFE0FF #A9D4FB #6D92DC #FFE9A6` |
| indigo | `#5C70C6 #3D4597 #A9B8F2 #8FA6EA #6272C4 #FFD98A` |
| lilac | `#C9B4EC #8D78CA #EFE4FF #8A80CF #6B5CB0 #FFF0BD` |
| sand | `#EFC894 #A8859F #FFE8C4 #7D86BF #665F9E #FFE08A` |
| white | `#FFFAF2 #BCC4EC #FFFFFF #7FB2E6 #6883CB #FFD982` |
| mint | `#A5DFC4 #5A9FB2 #E2FBE9 #5B9FB9 #417A9F #FFF0B0` |

Families: stepped tower (setbacks at 1/3 and 2/3, mast), glass slab (grid + one diagonal light), office grid, flats with balconies and plants, banded low office.
Storey 30 to 34, window at least 14 wide. Every roof has a crown: plant room, tank, mast, roof garden or aerial. One window in five is warm. Neighbours differ in at least
three of tone, height, width, crown, window idea. They overlap by a fifth or stand 20 apart; edges never kiss.

**Tower.** 840 units tall at scale 1, base 300, sides bending in as on the real one. Orange `#FF8A58 #F05C3A #C23F45 #8F3458`, white `#FFFDF6 #F4EEFC #C3C6EE`. Four legs with an
arch, two sizes of cross bracing, two-storey main deck with windows and rail, top deck, banded mast, lamp. It is one drawing used once.

**Trees.** Round tree: 5 to 7 lobes, three greens and one crescent of light at the upper left of 3 lobes, trunk `#7C4A6B` / shade; 84 to 130 high beside houses.
Greens `#1D5A63 #2C8066 #57AD62 #A5CF62`, `#23526B #2A7570 #469C6C #8FC36B`, `#2F6B5E #5A9A52 #94C255 #DBE071`. Pine: leaning trunk with 5 flat pads, two in the whole finale. Planted in threes
with different sizes, never a row at one spacing.

**Clouds.** Three shapes, 7 to 11 lobes, one wide low silhouette, nearly level base; `#FFFAEE` with one lower mass in the sky's shade tone (peach low in the sky, pale blue high) and
a smaller lilac one on the big cloud. Never below a roofline.

**The box.** 150 x 110: front face lit, 14-unit shade strip right, vermilion tape across the top edge and 26 down the front, 三豊運輸 28 high under it, one label corner without writing.
Quiet cartons have pale tape and no name.

**Forklift.** 210 x 190 with the mast: counterweight body 104 long, two different wheels (r 21 front, r 17 rear), roof on four posts, mast in front, forks 58 long. Yellow
`#F5B73C`, shade `#C98632`, mast `#53639F`, tyres `#22336B`. The seat is seen from the side behind the frame; no driver is drawn because the film has no people. It turns nowhere on screen: it
comes forward and goes back.

**Fuji.** Concave flanks from a curve through 11 points, a crater with one dip, ragged snow of 7 unequal tongues, shade side right, one fold of warm light. 01, 03 and 05 use the same drawing.

## 8. Left out on purpose

- Any projected or turning camera, side faces of buildings, vanishing roads, tunnels. This is what made version 1 look 3D.
- Dust, light rays, faint stripes, lens effects, blur, grain, exhaust.
- Outlines round shapes, gradients on walls, reflections that mirror a drawing (they mirrored the name).
- Near things that pass in front of the subject: pillars in the hall, lamps or trees over a truck, trucks in the near lane of the finale.
- People, plates, other companies' names, refrigerated trucks, food, data cards and titles in the art.
- An airport. The plane crosses high and that is enough.
- Night or an indigo hall. Golden light is in scene 05 only.
- Scenery icons on the map, and vermilion for anything on it but a route.

## 9. Checks before the picture is shown

1. A still of each settled frame, desktop and phone, with the overlay drawn on it, at 1:1 and at 200 px wide (the drawn frame reads at 200 px and in grey).
2. `E.tag` on every mover and every `keep`, whole film at 60 steps a second: no touch, nothing appears or vanishes inside the frame.
3. Each layer's speed in each hold: 0.0. Each passage: one hump of speed, no 8 frames without a readable shape.
4. Finale: picture at s = 2.1 against s = 42.1, 0 differing pixels.
5. Text contrast of headline, buttons and caption over scene 01 at 0 and 6 s, and the caption over all five.

**What could go wrong, said now.** The sign growing with the depot in 01 to 02 is the riskiest frame of the film; build that passage first, at both framings. The 64 times zoom into the bay
is fast (5 % a frame on average, about 10 % at its peak); if it feels violent on a phone, start the rise at 24 times and let the northern shore of the map be the edge the bridge replaces. Scene 02 has to be
as rich as the finale with far fewer colours: give it its own style frame before any motion.
