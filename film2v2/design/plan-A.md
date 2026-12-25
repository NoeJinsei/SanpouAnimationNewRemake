# Plan A: "Two scrolls"

Film 2, version 2, as layered 2D. Style frame of the last shot: `plan-A.html` (live drawing; `?x=0&w=2160` = desktop, `?x=955&w=619` = phone)
and `plan-A.jpg` (its picture, world x 120 to 2040). Units: picture 1080 high, desktop 2160 wide, phone 619.

What is proved and what is not: the style frame is drawn, shot and corrected (scene 05, desktop and phone crops). Everything else here is a
plan: positions and times were calculated against the measured overlay, not yet seen in motion. Section 9 lists the five things to test first.

## 1. The idea

**The film is painted on two scrolls, like a Japanese picture scroll.** The first is a long HORIZONTAL one: country road, through the hall, out onto
the expressway. The second is a tall VERTICAL one: expressway, sky, cloud, map. Water carries the map to the bay, and there the picture comes to rest.
1. **The work always goes left to right.** Every Sanpou truck and every box faces and moves right, toward the light. (Two exceptions, both with a job: the
   forklift carries a pallet back to the racks; the map's trucks follow their roads.) So the viewer never loses the direction, and we show the lettered
   right-hand side of the truck without ever mirroring it.
2. **The logistics centre is a building you pass THROUGH.** In at its left end (01), sorted inside (02), out at its right end (03). One building, one ground
   line. This removes the two weakest joins of version 1: no fade into an unrelated room, no blank white doors.
3. **One actor per scene:** 01 the arriving truck, 02 the box, 03 the leaving truck, 04 the vermilion roads, 05 the Tower, with our trucks below it.
4. **One big silhouette per scene, readable at 200 px:** a long white hall under Fuji; a box on a line; a truck against sky; a white land in a blue sea; the Tower.
5. **At least a third of every frame is rest** (sky, wall, water). Detail sits in one band.

### Laws for every shot
- View: straight elevation in 01, 02, 03, 05; straight down in 04. No receding side face anywhere. Volume = a flat shade strip on the LEFT, 14 to 30 % of the width.
- **One light for the whole film: upper right.** Right edges get a 4 unit cream strip, left strips are shade, contact shadows fall left.
- No outlines. No blur. Gradients only in sky, water and the haze at the feet of far things. Average saturation 0.30 to 0.40 (style frame: 0.35).
- A layer = one rigid drawing with its own ground and shadows and one factor `f`. `f` never changes in a shot. **Only the camera has easing.**
- Holds: camera at exactly 0. Moving: one main thing, the clouds, at most three small groups.
- Everything exists for the whole shot. Nothing is drawn or not drawn because of a time or a camera value.
- Traffic: seen from here, right-going traffic uses the FAR lane (Japan drives on the left). We only ever show the right-going carriageway, so
  nothing passes between the viewer and our truck and no vehicle ever meets another.

### Overlay, measured on the live page (units)
| | desktop 2160 | phone 619 |
|---|---|---|
| headline and sub (0 to 6 s) | x 180-1260 y 200-441; sub x 180-990 y 462-631 | x 25-594 y 13-178 |
| buttons (always) | x 180-804, y 670-757 | x 25-468, y 188-280 |
| caption, bar, pause | y 974-1050, dark band from about 880 | y 928-1070, band from about 880 |

Two facts used below: on a desktop everything that matters stays right of x 820; **on a phone the column x 480-619 is free right to the top of the
picture**, which is where the Tower stands.

### Running order (unchanged scene starts; loop 40 s)
| film s | what |
|---|---|
| 0 - 5.9 | 01: the truck comes home, stops in the drive-through bay |
| 5.9 - 8.9 | hand-over A, IN: the hall's front opens round us |
| 8.9 - 15.2 | 02: the box goes from the arrived truck into the leaving one |
| 15.2 - 18.2 | hand-over B, RIGHT: the camera goes out with the truck, past the hall's end wall |
| 18.2 - 25.2 | 03: the expressway |
| 25.2 - 27.8 | hand-over C, UP: sky, cloud bank, map |
| 27.8 - 34.5 | 04: roads out from Itabashi, every truck arrives |
| 34.5 - 38.4 | hand-over D, DOWN TO THE WATER, THEN UP: the sea of the map becomes the bay |
| 38.4 - 78.4 | 05: camera locked; repeats exactly every 40 s |

Camera curves: `S(u)=u<.5?8u^4:1-8(1-u)^4` for the push and the map zoom (interpolate zoom by RATIO, never linearly); quintic `E.smooth` for pans, with the end
stretched 1.4 times. No overshoot. At most one direction at a time.

## 2. Scene 01 入荷 (0 to 8.4)

**Picture.** The long white front of the logistics centre fills the right half, cut by the frame. A road runs in from the left at one level line and goes straight into
the building's left end. Behind: rice fields, a village, wooded hills, and Mt Fuji in the open sky between the headline and the building.

**World:** 3300 x 1080, x from -200. Ground line of road and hall **y 820**. Desktop camera centre x 1080; hall opening centred on x 1700.
**Phone:** camera centre 1290 (sees x 980-1600: end of the road, the hall's end portal, left part of the opening, Fuji above), panning to 1700 between 2.6 and 5.4 s with
the truck. In the first 6 s the phone's free picture is y 280-880: the opening (y 490-820) and the truck are inside it.

| # | layer (back to front) | f | contents: x, y, w, h (desktop frame) |
|---|---|---|---|
| 1 | sky | 0 | gradient; sun disc r 46 at 1960,150 |
| 2 | clouds | .12 + drift 6/s | cumulus A 330,190, 420 wide; cumulus B 1690,150, 220 wide; two wind streaks. None over Fuji or the sun |
| 3 | Mt Fuji | .16 | peak **1290,225**, w 900, h 430. Clear of the headline's right end (1260) and of the sign (left edge 1530): 104 units of sky between its flank and the sign |
| 4 | far ridges | .24 | two swells, crests y 560 and 590, haze foot |
| 5 | wooded hills, village | .40 | 14 houses in 3 groups (x 60-330, 700-960, 1010-1150), roofs y 600-660, trees between; empty fields under the sub-copy |
| 6 | paddies | .62 | blocks of four fields, y 665-770: three greens, one block as sky-coloured water |
| 7 | far verge, utility poles | .80 | low hedge y 770-800; three poles at x 90, 520, 950 (top y 560), wires end BEFORE the hall; never across Fuji |
| 8 | interior of the hall | special (section 7A) | scene 02's real first picture, seen only through the opening |
| 9 | **truck slot** | 1.0 | the arriving truck, wheels on y 820 |
| 10 | hall front | 1.0 | one path with the opening cut out: x 1200-2700, roof y 440, opening **x 1380-2020, y 490-820 (640 x 330)**; next door at 2110-2330 shut |
| 11 | near ground | 1.0 | apron y 820-880, white bay line, kerb |
| 12 | near verge | 1.15 | grass bank and an irrigation channel, y 880-1080, dark, calm under the caption |

**The hall front.** White wall, navy roof edge 14 high, vermilion stripe 8 high under it, one ribbon of windows, canopy over the opening. **Sign:** a panel standing on the
roof edge, x 1530-1870, y 330-410, navy, 三豊運輸 in white, em 62, about 290 wide, centred on the opening. (Its height and width are fixed by the push: see 7A.) Below it,
small on the canopy edge: 物流センター. Left end wall x 1200-1380 with a portal canopy sticking out 40 to the left: that is where trucks go in.

**Palette.** Sky `#3FA9E0` `#A5DCEC` `#F2F3D6`; Fuji `#6F97D0` / `#567FBD` / snow `#FFFFFF` / `#D5E0F2`; ridges `#9CCFDD` `#6FB5BF`; hills `#4C9C86` lit `#7ABF86`; paddies `#8CCB6E`
`#A9D873` `#C9E07C`, water `#BFE8EC`; verge `#2F8068`; near bank `#174F54`; wall `#FBFAF6`, shade `#B9C5E6`; navy `#1D3461`; vermilion `#EE5638`; road `#8C9BB8`; roofs `#5E7FA8` `#8096B8`, two warm
`#C98F6E`; plaster `#F6EBD8`.

**Moving things**
| thing | slot | path and time | why it never meets anything |
|---|---|---|---|
| arriving truck, k 2.35 (435 x 207 on screen, wheels y 820) | 9 | from x -470 (outside) at 0; 330 u/s; brakes from 3.9 to 5.7 s; rear stops at x 1482, cab end at 1917, centred in the opening. Behind the wall x 1200-1380 from 3.3 s, in the opening from 3.9 s | only vehicle on the only road; the front (10) is always in front of it, the hall's interior always behind it |
| one far kei-truck | 6, on a field road y 700 | x 1040 to 620, 24 u/s, all through the shot | stays between two village groups, under the copy's edge |
| two kites | 2 | circle r 44 round 1430,330 | in the gap between Fuji's flank and the sign; radius checked against both |

**Camera.** Desktop: exactly still 0 to 5.9. Then hand-over A.
**Ambient.** Clouds; water glint in the one flooded paddy (3 lenses, +-7 units); the truck's body dips 2 units as it stops and comes back once, no bounce.
**The phone sees the event:** truck enters its strip at about 3.4 s from behind its left edge, passes the wall, stands centred at 5.7 s under the sign.

## 3. Scene 02 積込 (8.4 to 17)

**Picture.** A clean, light hall seen like a shelf from the front: pale wall and racks in ONE blue-grey family, a long low belt, and one box in full colour. At the right the hall
ends in a wall with an opening, and beyond it is daylight, trees and sky. Inside and outside in one drawing.

**World:** x 0 to 3270 (hall) + 3270 on (outside). Floor line of truck and belt **y 826**. Belt top **y 772 = the truck's floor**, so the box never drops.

| # | layer | f | contents |
|---|---|---|---|
| 1 | back wall | .62 | cream-white panels y 0-790; clerestory strip y 60-150 with sky in it; dock numbers 1 to 4 on the wall between racks, never behind a post |
| 2 | roof | .62 | three flat trusses y 0-58, round lamps (pale discs, no glow) |
| 3 | racks | .74 | five racks 520 wide with 170 gaps, y 290-790, three beams; pallets with cartons in four sizes, all in tints of the wall's hue. Nothing brighter than L 78 |
| 4 | back floor | .86 | y 790-812, a painted walkway line |
| 5 | belt slot | 1.0 | belt x 900 to 2640: bed 772-792, rollers, legs every 180 to y 826. Scan arch 1560-1650 (back half drawn here) |
| 6 | boxes | 1.0 | see below |
| 7 | arch front half, trucks | 1.0 | arch top and a thin near post that ends at the belt's edge, below the box's face; arrived truck rear x 865-1300; leaving truck rear **x 2650**, cab end 3112, k 2.5 |
| 8 | end wall | 1.0 | cut wall x 3240-3270, y 0-560, opening y 560-826 with a navy frame; right of it scene 03's world |
| 9 | near floor and forklift lane | 1.0 | floor y 812-1080, lane lines y 880 and 950; forklift 780-930 |
| 10 | near stack | 1.2 | one pallet of wrapped goods at x 300 and one at 3000, tops at y 900: in the caption band, never above it |

**The box.** 150 x 116, warm carton, vermilion tape, 三豊運輸 em 31 across the face, face-on for its whole life. Its neighbours on the belt are 96 x 70, muted, plain, at least 260 away.
**Palette.** Wall `#EEF1F4`, panels `#E2E8F0`, racks `#A9BBD8` beams `#8FA5CC`, stock `#C3CDE0` `#B4C2DB` `#D5CDC6`, floor `#D3DAE6`, near floor `#A9B5CE`, lane yellow `#E9C46A`, belt `#5C78AE` top `#8AA6D8`, daylight
`#BFE3F2`; box `#D9A066` face `#E8B77E` tape `#EE5638`; forklift `#E9A93C` / `#C4822F`, mast navy. Average L about 78: the lightest interior that still lets white trucks read (they get the `#B9C5E6` shade strip).

**Moving things**
| thing | path and time | why it never meets anything |
|---|---|---|
| the box | on the belt at **300 u/s**; comes out from behind the arrived truck's cab (x 1300) at 9.0, through the arch at 9.9-10.2 (lamp turns green once and stays), reaches the leaving truck's rear at 13.3, slides on inside behind the truck's side wall, brakes and stops 230 deep at 14.4 | belt slot is its own; between it and the viewer there is only the arch's low post. Its name passes behind the truck's side just as the truck's own 三豊運輸 is centred: one name takes over from the other |
| four plain boxes | same belt, same speed, two ahead, two behind | equal speed = constant gaps. The two ahead are already in the truck when the shot opens or go in before the hero; the two behind stop with the belt at 14.4, still in view, and stay |
| forklift with one low pallet | near lane, faces and drives LEFT at 120 u/s; enters at the right frame edge at 9.3, leaves at the left edge by 14.0 (phone: in view about 10.6-12.4) | its roof is at y 780, the belt's top at 772: it can never cover a box or a name. Off frame at both ends, so it cannot pop |
| belt | rollers turn with the same 300 u/s, stop 14.4 | - |
| truck door | roller door comes down its rear edge 14.5-14.9; dock lamp turns from amber to green | box is 60 clear inside |

**Camera.** Lands from A at 8.9 already moving; matches the box: centre x from 1080 to **2670** (desktop) / **2880** (phone, the truck's centre) by 14.3. Peak about 400 u/s, box within 40 units of
its place on screen from 9.8 to 13.2 (screen x 1140 on desktop, 310 on the phone). Then locked 14.3-15.2.
**Ambient.** Box, belt, forklift. Racks, lamps and stock are pixel-still.

## 4. Scene 03 輸送 (17 to 26.6)

**Picture.** The truck, large, side on, exactly still in the frame; Japan goes past behind it. Fuji stands above its roof.
Truck k 2.5 = **462 x 220**, the same drawing at the same size as in 02. Desktop: screen x 1060-1522; phone: 78-540. Name about 200 wide on both.

**World** scrolls at V = **900 u/s** (road). Strip length: road 8300 + frame; town (f .20) 1500 + frame.

| # | layer | f (speed) | contents |
|---|---|---|---|
| 1 | sky, 3300 high | 0 sideways, .30 up | gradient; the cloud bank high above (7C) |
| 2 | clouds | .02 | three, one family |
| 3 | Mt Fuji | **.04** (36 u/s) | peak from screen 1520 to 1220 (phone 540 to 240), y 285, w 1000, h 380. Snow ends at y 450 |
| 4 | far ridges | .08 | crests y 590-620 |
| 5 | town | .20 | mid kit in blue-lilac, roofs y 560-640, a pylon line far away with NO wires |
| 6 | fields, houses, woods | .45 | one 4200 strip composed by hand: wood / 5 houses / paddies / a factory / wood / river with a girder bridge / houses. Tops below y 600, so the truck's roof has calm behind it |
| 7 | sound wall and far rail | .80 | wall sections with gaps, y 700-790; one sign (below) |
| 8 | deck, **truck slot** | 1.0 | road y 790-838, lane dashes; one plain van ahead |
| 9 | near barrier | 1.20 | solid parapet y 846-900, joint every 120, below the wheels' centres |
| 10 | near trees | - | none. Left out on purpose |

**The sign.** One green board on a cantilever post, on layer 7 only: board 360 x 116, y 440-556, "関越自動車道 / 新潟 前橋", em 44. In the desktop frame from 19.2 to 22.6, whole while it is
readable, passes BEHIND the truck, 55 above its roof; crosses only Fuji's lower blue flank, never the snow. On a phone it is below the buttons (280).
**Movers.** The truck: wheels by distance, body rocks 1.5 units on two slow sines, flaps. A plain slate van 640 ahead in the same lane at the same speed: gap constant by construction. Nothing overtakes. No
oncoming traffic is drawn: the other carriageway is on its own viaduct, out of the picture.
**Palette.** Scene 01's, one step clearer: sky `#2F9BDB` `#8FD3EC` `#E9F4E6`; town `#A9BBDF` `#C3D0EA`; woods `#2D7F74` `#459A78` `#86BF79`; deck `#7E8CAB`, dashes white; parapet `#E8EBF2` / `#B5BFDA`; sign `#1F7A5C`.
**Camera.** Sideways constant 900 from 18.2 to 25.2. No drift, no zoom.

## 5. Scene 04 配送ネットワーク (26.6 to 35.8)

**Picture.** A flat map, straight down, no scenery icons. Warm white service area, quiet green neighbours, blue sea with two halos. Then vermilion grows out of one point.
**Drawing.** `JRMAP`, coast simplified (no point closer than 4 map units, round joins). **A drawn map (略図): north of y 640 the height is pressed to .6** (`y' = 640 - (640-y)*.6`), so Kanto is
25 % larger while Niigata stays in place and in order. Kanto itself is not changed. This needs the owner's yes; without it the scale falls to 2.2 / 1.6 and the plan still works, tighter.
Desktop scale 2.65, map x 490 at screen **1380**; phone scale 2.0, at 309.

| end point (map x,y) | desktop | phone | | base (drawn 1.9x apart) | desktop | phone |
|---|---|---|---|---|---|---|
| 新潟市方面 424,512 | 1205,105 | 177,300 | | 板橋本社・倉庫 521,785 | 1462,693 | 371,744 |
| 群馬 428,690 | 1216,441 | 185,554 | | 志木営業所 495,766 | 1393,642 | 319,706 |
| 栃木 528,650 | 1481,335 | 385,474 | | 入間営業所 449,764 | 1271,637 | 227,702 |
| 茨城 584,712 | 1629,499 | 497,598 | | | | |
| 埼玉 462,728 | 1306,542 | 253,630 | | | | |
| 千葉 578,826 | 1613,801 | 485,826 | | 神奈川 490,826 | 1380,801 | 309,826 |

**Layers:** sea / halo 2 / halo 1 / land / contour band and two large soft patches a prefecture / prefecture lines 5 / roads / trucks / pins, names, cards. All one plane, all move together. Wave marks: 9 groups in the halo colour.
**Names** 30 em, straight on the land, printed on the map from the first frame. **Cards** are pills touching only their own pin: 板橋 above right, 入間 to the left, 志木 below on a short stem. 東京 at map 432,789.
**Roads, planned like a railway map so nothing collides:** one trunk north from Itabashi at map x 513, right of the Shiki pin. Branches leave it one at a time: 埼玉 (west, y 735), 茨城 (east, y 735), 群馬 (west,
y 712), 栃木 (north, y 700), 新潟 carries on alone. South: 千葉 leaves east-south-east, 神奈川 leaves south along the bay. 14 wide, white edge 3, pale dashes flowing outward at 22 u/s. No road under a card, pin or name.
**Trucks:** round 2's plan-view truck (white, navy edge, no vermilion), 36 long. Each has a travel TIME, not a speed.

| road | drawn (film s) | truck | arrives (ring opens) |
|---|---|---|---|
| 新潟 | 27.9 - 29.3 | 29.3 - 33.4 | 33.4, the last beat |
| 群馬 | 28.3 - 29.2 | 30.0 - 32.0 | 32.0 |
| 栃木 | 28.6 - 29.4 | 30.7 - 32.4 | 32.4 |
| 茨城 | 28.9 - 29.7 | 31.3 - 33.0 | 33.0 |
| 埼玉 | 29.2 - 29.7 | 31.9 - 32.8 | 32.8 |
| 千葉 | 29.4 - 30.0 | 29.9 - 31.4 | 31.4 |
| 神奈川 | 29.6 - 30.1 | 30.3 - 31.7 | 31.7 |

Starts from the hub onto the shared trunk are at least .6 s apart = more than two truck lengths, and the slower (longer) runs go first. Trucks come out from under the Itabashi pin's round base, a drawn yard 44 wide.
**Palette.** Sea `#56B3D9`, halos `#8FD3EA` `#72C4E3`; service area `#FFF3DF`, band `#FBE6C4`, lines `#E3C79B`; other land `#9CCFA8`, patch `#8FC49C`; names `#23407A`; roads `#EE5638`, dash `#FFD9CC`; pins navy, Itabashi vermilion with a white ring.
**Camera.** Settles 1.06 to 1.00 until 28.6, then exactly still to 34.5. **Ambient:** wave groups +-7 units, road dashes.

## 6. Scene 05 地域とともに (35.8 on; the style frame)

**Picture.** Open bay on the left; on the right one quay with our depot, Tokyo Tower and the city; Fuji between them; a low road bridge across the bottom with one clear row of Sanpou trucks. Late, clear, golden DAYLIGHT.
**Phone** centre x 1265 (sees 955-1575): Fuji upper left under the buttons, depot name whole, Tower in the free right column from tip to feet, one truck at a time passing whole. Checked in the style frame.

| # | layer | f (only for the arrival) | what stands where (x, y, w, h) |
|---|---|---|---|
| 1 | sky, sun | .20 | sun r 50 at **1868,226**, soft peach glow. Nothing passes within 60 |
| 2 | clouds | .30 | large 440,265 (w 550); small 820,175 (w 185); small 1670,300 (w 165); streaks 1010-1280,118-138 |
| 3 | plane | .30 | see below |
| 4 | Mt Fuji | .42 | peak **1100,296**, w 1213, h 400; foot in lilac to peach haze |
| 5 | far shore, far suspension bridge | .58 | shore y 664; pylons x 246 and 566, y 510-672, one tone, pale: stands above the buttons (670) |
| 6 | middle city | .74 | 10 blocks, two tones, tops y 290 to 590 falling toward the Tower |
| 7 | park wood | .85 | x 1300-1670, y 590-702, three greens, so the vermilion feet stand on green |
| 8 | **near city, Tower, depot, quay** | .85 | quay x 832 on, y 702-736. **Tower: axis 1480, feet y 700, tip 128, h 572**, base 212 wide. **Depot: hall 906-1122, roof 592; office 1120-1338, roof 493; name band 1130-1328, y 512-570, em 42, centred.** Blocks 1652 / 1790 / 1914 / 2036, roofs 508 / 412 / 480 / 358 |
| 9 | water | sheet from .58 to 1 | peach at the far shore to blue `#2C6FAB`; reflections as stacks of flat lenses |
| 10 | road bridge | 1.0 | far parapet 852; **vehicles stand on y 876**; near parapet 869-883; girder to 910; piers every 540 (x 240, 780, 1320, 1860) |

The Tower: nothing in front of it but two low trees beside its feet; 97 clear to the depot, 45 to the nearest block at the feet, open sky on both sides from the wood up. The bridge is a low band, 140 below the quay's edge.
**Palette.** Sky `#3A9AD6` `#79C3E8` `#B9DEF0` `#ECDFE6` `#FDD9C4` `#FFD0A0`; Fuji `#7F9DD2` / `#6685C0` / `#9BB4E0`, snow `#FFF8EC` / `#CDD6EF`; middle city `#A9BBDF` windows `#C3D0EA`; near: cream `#FBECD2`, teal glass `#2F86A6`/`#5FB6CC`, sand `#EECFA6`, slate `#5877B4`; Tower `#EE5638` /
shade `#C43C37` / back lattice `#9C3A48` / white `#FFFAF2`, `#CFD6EA`; trees `#2D7F74` `#459A78` `#86BF79`; quay `#BCB4CA`; bridge `#E8EBF2` `#B5BFDA` `#7486B8`. Shade is multiplied `#B4BFE8`, so white stays the lightest thing on the ground and navy stays navy.

**The 40 s loop.** Loop clock `p = ((T - 38.4) / 40) mod 1`. Everything is a function of `p` with a whole number of turns:
| thing | motion | turns in 40 s | clear of |
|---|---|---|---|
| row on the bridge | all at 130 u/s on a 2600 long belt, wrap at x -300 / 2300, outside both frames. Rear ends at p = 0: truck 372, car 842, truck 1130, car 1500, car 1640, truck 1850; plus a van at 2290 | 2 | one lane, one speed: gaps are constant for ever. Roofs at y 753, quay's foot at 742 |
| wheels | 53 turns exactly (5200 / 98.1 = 53.0 at k 1.42, r 15.6) | 53 | - |
| plane, 100 long, blue and white | x -160 to 2320 in 22.6 s (p .05 to .615), 110 u/s, y 96 to 38 on one slight curve, nose along the path; then outside the frame | 1 | Tower tip 128: passes at y 58, 50 clear. Sun's top 152: 90 clear. Large cloud's top 168. Above the phone's buttons (188) all the way |
| two kites | circle r 44 round 1345,362, half a turn apart, glide with a few beats | 6 | gap between Fuji's flank (x 1240) and the Tower's shaft (x 1440) |
| clouds | out and back on one sine, +-45 (large), +-28 (small) | 1 | small one: 1642-1698 centre, 60 from the Tower's shaft and from the sun |
| water marks, reflections | each lens +-7 sideways on its own phase | 4 or 5 | - |
| Tower lamp | slow swell, drawn on the mast's tip | 10 | - |
Check: the picture at T and at T + 40 is identical to the byte; the wrap points lie outside the desktop frame and outside 21:9 (make the belt 3400 and the speed 170 if the hero can be wider than 2160; 6800 / 98.1 is not whole, so use r 15.46: 70 turns).

## 7. The four hand-overs

Rule: an EDGE that was drawn anyway changes the world. No opacity, no full-frame flat colour, one speed hump, the next scene is running before it is seen.

### A. 01 to 02, IN through the hall's front (5.9 to 8.9)
Flat truck-in on two stacks: the front (layers 10-12) grows; the interior behind the opening hardly does. This is a picture growing, not a camera flying: no side walls, no tunnel.
| time | what |
|---|---|
| 5.7 | truck stands in the opening; copy starts to clear at 6.0 |
| 5.9 | camera starts. Front: `z = 3.7^S(u)`, u over 3.0 s, about the point (1700, **720**); at the same time that point travels from its screen place to the middle (desktop 1700 to 1080; phone is there already) |
| 5.9 - 8.9 | interior + truck: 0.94 to 1.00 about the same point. Sky, Fuji, hills: 1.00 to 1.05, with the pan by their own f |
| 7.0 | z 1.7: the sign (330-410, half-width 170) goes up out of the frame at z 1.85 to 2.3, about 5 frames; on the phone it is whole in width until then (145 half-width x 2.1 = 305 < 309) |
| 7.4 | peak, z 2 (half way in ratio) |
| 7.9 | jambs leave left and right on the desktop; canopy at the top; sill at the bottom (820 becomes 1090) |
| 8.4 | scene 02 owns the frame; its drawing has been there since 0 s |
| 8.9 | landed; the box is already coming out from behind the cab and the pan right begins under the landing |
The jambs, canopy and sill need a second, finer drawing for z > 2 (same shapes). Truck colour: outside light and hall light are the same drawing with the hall's shade tint clipped at the wall's inner edge.

### B. 02 to 03, RIGHT with the truck (15.2 to 18.2)
| time | what |
|---|---|
| 15.2 | truck pulls away: rear squat 1.2 degrees, then level. 0 to 900 u/s over 3.0 s, no gears |
| 15.4 - 16.3 | the camera catches up: the truck slides from its place to screen centre 1291 (phone 309) and stays there exactly |
| 16.2 - 17.1 | the end wall (30 thick, dark navy frame) crosses the frame from right to left behind the truck. Left of it: hall. Right of it: day, already moving at its own factors. Its opening is higher than the truck, so the name is never crossed |
| 17.0 | the caption changes; both worlds are in the picture and joined by a real wall |
| 17.1 - 18.2 | yard, gate, then the ramp's parapet rises into the near slot from the right: the yard's ground IS the expressway's deck line (y 826) |
No swap exists at all: it is one drawing. Only cost: hall layers clipped to the left, day layers to the right of the wall's x.

### C. 03 to 04, UP (25.2 to 27.8)
One picture 3300 high. Camera rises 2250, quintic, peak 2400 u/s at 26.4.
| time | what |
|---|---|
| 25.2 | road keeps running (900 u/s, slowing out of sight); truck, road, barrier sink by f 1; fields .75; town .6; Fuji .42; clouds .35 |
| 25.9 | truck gone, whole, through the bottom edge; Fuji sinks last in clear sky |
| 26.1 | the bank's lower edge comes in from above: a cloud drawn in SKY colours (`#8FCBE6` body, `#BFE2F0`, rims `#E4F4F9`), three rolls 700-900 wide, 1250 high in all, two parts at f 1.0 and 1.15 |
| 26.55 | it covers the frame for 3 to 4 frames, with its rolls as the picture. The map lies behind it from here on, fixed |
| 26.6 - 27.3 | its rolled top edge falls through the frame: first the Sea of Japan and Niigata, then Kanto, last Tokyo Bay |
| 27.8 | last wisp out at the bottom; roads begin at 27.9 |
Phone: same move; the bank's top edge has its lowest notch inside the middle 619.

### D. 04 to 05, the sea of the map becomes the bay (34.5 to 38.4)
| time | what |
|---|---|
| 34.5 - 35.8 | the map grows 1 to 2.6 (by ratio) about the sea south of Tokyo Bay's mouth (map 525,945). Land, names and roads leave over the top and the sides at full strength, still attached to the land |
| 35.2 - 35.9 | the sea turns from `#56B3D9` to `#4B98CA` while land is leaving; from 35.6 the frame is water with the same wave marks scene 05 uses |
| 35.75 | swap on a drawn edge: a long low swell, two tones with a pale crest, rises through the frame in 14 frames. Below its crest: scene 05's water |
| 35.7 - 38.4 | tilt up 1150, softest landing of the film (peak 900 u/s at 36.5, 1.6 s from peak to rest). From above come: bridge with trucks already driving (f 1), quay, depot and Tower feet (.85), city (.74), far shore (.58), Fuji (.42), clouds (.30), sun (.20) |
| 38.4 | every layer at 0.0. Loop starts |
At the start of the tilt the far shore is at y 664 - 1150 x .58 = -3: just outside the top, so the first picture is only water. The four moves go in, right, up, and down-then-up: no two neighbours alike.

## 8. The shared kits

| kit | proportions and tones | sizes |
|---|---|---|
| **Truck** | round 2's drawing without its ink line; name and SANPOU centred on the panel. Box 121 x 69, cab 59 wide, wheels r 11 (units of its own). White `#F8FAFC`, frame `#D6DFEE`, navy `#26375F` `#1A2744`, stripe vermilion. Never flipped | k 2.5 (02, 03), 2.35 (01), 1.42 (05), plan view 36 (04) |
| **Sanpou building** | white, navy roof edge, vermilion stripe, navy name panel, ribbon windows, canopy, dock doors. 01's front, 02's inside and 05's depot use the same parts and numbers | - |
| **Buildings** | near (6 types: balconies, curtain wall, ribbon, slots with setback, brick, shop): 5 to 6 tones, ground floor with shops, one roof object, cream right edge. Middle: 2 tones, one window idea. Far: 1 tone, no windows. Three constructions, never one scaled | near 110-150 wide |
| **Houses** | one kit: tiled roof (low hip or gable), plaster wall, one window pair, veranda. 3 widths, 3 roof tones, placed in groups by hand | 60-120 wide |
| **Trees** | round crown of 4 lobes on a forked trunk, three greens `#2D7F74` `#459A78` `#86BF79`, light cap upper right, flat shadow to the left; wood = same tones as a mass; cedar for hills; hedge | 30-90; none taller than a truck |
| **Clouds** | cumulus from 6 to 9 unequal lobes on a long tapering lens foot, never a cut pill. Three tones: rim `#FFFDF6`, body `#E6F1F3`, shade `#CFE3EE`. Five drawings, each once a shot. Streaks = lenses | 165-550 wide |
| **Box** | hero 150 x 116 with tape and name; plain ones 96 x 70 and 70 x 54 in greyed carton | - |
| **Forklift** | counterbalance type, closed cab with tinted glass (no empty seat, no person), body 118 x 92, mast 160, wheels r 17 / 13, forks 60; amber `#E9A93C`, shade `#C4822F`, navy mast. True arcs | 02 only |
| **Water marks** | one lens shape, tapered at both ends. No round-ended bars anywhere in the film | 5-13 high |

### Deliberately left out
Parked or background Sanpou trucks in 01; the second belt, the upper belt and all light shafts in 02; overtaking and oncoming cars, roadside trees and a second sign in 03; mountains, trees, clouds and Fuji on the map in 04; ships, near trees,
hangers in front of the trucks, lamps on the bridge and any second plane in 05. Each of them either broke in version 1 or takes the eye from the one actor.

## 9. Build order, tests, and what could go wrong
1. Kits (truck, building parts, trees, clouds, lens water), then 05 (its frame exists), then B and 03, then 02, then A and 01, then 04, C and D.
2. **Test first, as grey boxes in motion:** (a) A: does the growing front feel like 2D? If not, the fallback uses the same building: pan right past its left end wall with the truck (the wall is 180 wide, make it 460, dark) instead of growing. (b) 03: is 900 u/s behind a still truck calm enough on
   a 390 px phone? If not, 650. (c) D: the swell. (d) the map's pressed north, as two stills for the owner. (e) the card and pin positions at the phone crop.
3. Automatic checks: rectangles of name, Tower, Fuji's snow, sun and hero box against every nearer layer, every frame, both framings; every object's first and last visible frame lies at a frame edge or an occluder; layer speed / camera speed is constant; 0.0 in holds; share of near-white and of flat
   colour per frame; p = 0 against p = 1 byte for byte.
4. Known limits. A desktop hero wider than 2:1 shows more on both sides: draw every layer 300 wider than stated. In 05 the left truck passes behind the site's buttons for part of its way: the buttons end at y 757 and the truck's roof is at 753, so they only touch. The sign text in 03 must be read by a native reader.
