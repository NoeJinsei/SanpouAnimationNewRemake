# ref-depth: how the two reference films make 2D depth and backgrounds

Study only. A = `h3DCdWyb0cc.mp4`, B = `KNwMiydCYA4.mp4`, both 1920x1080, so 1 px = 1 of our units (height 1080).
How it was measured: about 200 patches per frame pair matched by cross-correlation (match above 0.9), speeds in px/s.
Colours are medians of a 5x5 px spot in the frame, L = lightness 0-100; widths, percentages and opacities are read by eye off the frame.
Match failures on flat colour were dropped. "Factor" = speed of a layer / speed of the ordinary near layer in that shot.

## 1. The result in one paragraph
Depth is made of 6-9 flat drawings, each sliding at ONE speed. Every point of a building has the same speed: the castle
(400 x 380 px) reads 70, 71, 71, 71, 72 px/s in all its patches; the factory reads 107 px/s in 20 patches. Towers and
houses show two faces, but the faces never turn, widen or narrow. The far layers are not pinned to the view: in the city
pan the clouds go 47 px/s and the mountains 50 while the near bank goes 187. That is why the mountains are "over there".

## 2. Fourteen shots
Speeds are for a camera moving right (things go left). Layers far to near.

| # | shot (film, s) | camera | layers and speed px/s (factor) |
|---|---|---|---|
| 1 | World city, bay, castle (B 3672) | pan | clouds 47 (.25), mountains 50 (.27), palace 72 + castle hill 71 (.38), far pyramid 83 (.45), houses and fields 93 (.50), near land 107-113 (.59), shore 120-129 (.66), bridge 162-171 (.88), bush bank 187 (1) |
| 2 | World city, temples (B 3640) | same pan | clouds 47 (.21), hills 59-67, town 71-76 (.33), 87, 102-110, 120, 141-156 (.67), people and wall 222-245 (1) |
| 3 | Modern city, crane up (B 3690-3697) | up | sky clouds 157-163 (.55), middle towers 189-226 (.65-.78), nearer towers 263-287 (.9), nearest 297 (1) |
| 4 | Savannah (B 161) | pan | sky, stars 0, hills 38 (.13), far trees 79-89 (.28), 163-174 (.55), 215 (.7), 244-286, grass 304 (1) |
| 5 | Desert (B 350) | pan | clouds 30 (.10), dunes 80 (.27), then sand strips 96, 148, 177, 222, 246, 293 (1) |
| 6 | Baobabs (B 480) | pan | clouds 101 (.36), far trees 179 (.63), near trees 227 (.8), grass 275-300 (1) |
| 7 | Rocky coast (B 760) | pan | green hill 134 (.67), cliffs 174 (.87), beach 178-183 (.9), water edge 190-200 (1) |
| 8 | Wetland (B 1510) | pan | clouds and horizon 43 (.13), far trees 130 (.38), islets 133-148 (.42), 190, near grass 338 (1), trunk in front 369 (1.09) |
| 9 | Green plain (B 2000) | pan | clouds 100 (.28), far rocks 133 (.38), 149, 171-208, bushes 242-263 (.72), front bank 350 (1) |
| 10 | Pillars in cloud (B 2262) | pan | far pillars 42 (.4) and 49 (.46), near pillar 89 (.83), front rock 107 (1) |
| 11 | Tropical sea (B 3344) | pan | clouds 38-48 (.14), islands 66 (.21), sea 101 (.32), shoreline 203 (.64), beach 212 (.67), near plants 318 (1), trunk in front 400-450 (1.35) |
| 12 | Canal, ship, bridge (A 14.4, 212) | LOCKED | land, trees, bridge 0.0. Ship slides 66-69, -28 to -30 px/s along the canal, same drawing, no turn |
| 13 | Jungle and river (A 196) | LOCKED | everything 0.0 for the whole hold. Only the clouds drift: 20.1 px/s, all of them together |
| 14 | Valley with villages (A 144) | slow crane | far hills -8 px/s in y, middle 0 to +3, bottom +12; sideways only +-6 at the edges (about 0.9 %/s zoom) |

Also read full size: bay with pink mountains (A 126: 0.0 everywhere), canyon (A 1-5: a crane where the canyon goes down 57 px
in 5 s, the red side hill 35, the near red hill 13-20, the front ledge -5), harbour (A 17, 242), sea with dolphin (A 601),
mountain over a cut ground (A 266), pyramids (B 3602).

What follows from the table:
- **Usual ladder:** clouds .15-.25, mountains .25-.30, town .35-.50, subject plane .55-.70, near road or bank .85-1, passing
  things in front 1.1-1.35. Neighbouring layers differ by 1.1-1.5 times. There is no gap from .1 straight to 1.
- **Ground is not one sheet.** It is 4-6 strips cut along drawn edges (shoreline, road, hill crest). The desert goes 80, 96,
  148, 177, 222, 246, 293: each strip starts behind the crest of the next one, so the slip between them is never seen.
- **Everything standing on a strip has that strip's speed**, with its shadow. Nothing slides on the ground.

## 3. How the camera moves
- **Most landscape holds in film A do not move the camera at all.** Life comes from clouds, water, one actor.
- Pans are steady: the clouds of shots 1-2 read 47.3, 45.0, 46.9, 46.1 px/s over 30 s. Near layer 185-350 px/s.
- **Stop, wait, go** (B 3675-3692, measured on the castle, a .38 layer): 72, then 50, 43, 36, 29, 20, 6, 0 px/s: an even
  slow-down of about 14 px/s per s over the last 3.5 s. It rests 2.5 s. Then the crane starts: 2, 16, 29, 42, 53 px/s, a ramp
  of about 26 px/s per s. No overshoot, no bounce, and never two camera directions at once.
- **Crane up in flat drawings:** the layers slide down at different speeds (sky .55, middle .7, near 1), new taller towers
  wait above the frame. The scene changes from old town to skyscrapers in one move with no cut. Sideways motion of +-6 to 10
  px/s at the edges shows a very small zoom-out (about 1 %/s) added on top; the drawings do not warp.
- **Crane by spreading strips** (A 1-5, A 144): horizon strips go up, near strips go down. That is "the camera rises" in 2D.
- Scene changes inside the pans of film B are a very near dark object (trunk 0.2-0.6 of the width, L 5-15) crossing the
  frame; behind it the world has changed. Film A does the same with a wall of green puffs crossing from the right (A 594).

## 4. Values and hue, near to far (measured)
Lightness goes from the darkest in front to the lightest at the horizon, and hue moves toward the colour of the low sky.

| shot | front -> far |
|---|---|
| Green plain | `#005f2e` L34, `#0eb75d` 65, `#19c765` 71, `#19d483` 75, `#20e290` 80, `#5fecb5` 85, haze `#98f2cc` 89, sky low `#65eff8` 87 |
| Jungle | `#002e43` L15, `#004f2b` 28, `#0e6b07` 38, `#40830b` 48, `#2ba956` 61, far wood `#008298` 50, far hill `#00c4d7` 72, foot `#29d0dc` 76, sky low `#50ebcb` 84 |
| Canal | `#002e3f` L15, `#135751` 32, `#007a63` 45, `#02866d` 50, far hill `#80d19f` 78, sky low `#d6f597` 92 |
| Desert | `#fb7b00` L65, `#fe9217` 70, `#fbab2c` 76, `#fec152` 82, dune foot `#fdd576` 87, sky low `#f6f0dd` 94 |
| City by the bay | bush `#005929` L32, land `#649939` 58, far land `#008656` 49, foothill `#1f3585` 24, mountain shade `#246b9b` 43, lit `#5988d7` 57, sky low about L85-90 |
| Pillars | front `#1c5972` L34, `#27667c` 40, `#207176` 43, far `#559595` 58, ghost pillar `#8fd6cd` 81, air `#b2e7e2` 88 |
| Mountain (A 266) | trees `#003335`, plain `#0c4657`, `#1a5362`, hill `#275a81`, violet hill `#4b3793`, far hill `#608ed6`, low sky `#a0c9ee` |

Numbers to build with:
- Step between two neighbouring ground layers: **L 4-10**. Step between the front layer and the next one: **L 15-30**.
- Front layer L 0-35. Subject plane L 45-75. Far hills L 70-80. Low sky L 84-94. The top of the sky is L 5-15 darker.
- Hue turns 10-40 degrees per few layers (yellow-green, green, teal, cyan). It is never the same green made paler.
- The lightest and the darkest large areas meet at the subject, not at the edges of the picture.

## 5. The background as a place
- It is one long drawing with landmarks at fixed positions. In shots 1-2 the same three-peak range stays in view for 35 s and
  moves about 1650 px across the frame; towns, bays and hills enter in front of it in a fixed order. Things enter at the
  frame edge or from behind a nearer thing. Nothing far away changes shape.
- **Width needed for a layer = frame width + factor x near travel.** A near travel of 1200 px needs a mountain layer of
  only 320 extra px, a town layer of 500, a road layer of 1200.
- A far layer at factor 0 to .05 goes along with the viewer: that is the fault the owner named in version 1. Give Fuji and
  the skyline .20-.35 when the camera pans. When the camera holds, they must be exactly still (0.0 px).
- Two or three land shapes overlap between the subject and the horizon, so the eye can walk there: shore, field, town, hill.
- One path leads in: a river or a road winding from the bottom edge to the horizon, its width going from about 130 to 8 px
  (A 126: water 900 px wide at the front, 6 px at the top).
- The horizon sits at 15-22 % from the top in high views (A 15, 126, 196) and 40-50 % in eye-level pans. One view per shot.
- Far towns are kits: about 6 house drawings (two walls and a roof, 25-50 px), clusters of 4-20 on a darker ground patch.

## 6. Light
- **One light side for the whole shot, two flat tones per object.** Castle: lit `#f1cd68`, middle `#f4741b`, shade `#d94016`,
  deep shade `#95102c`. Factory: lit gable `#dff49d`, shade wall `#37aac9`. Pyramid: `#fef4e7` and `#51a9c1`. Shade is a
  different HUE (yellow to red, cream to blue), 15-35 L darker. It is not the same colour with black.
- **Light edge:** a strip 4-10 px wide along the top edge or the lit corner (near objects only), paler than the lit face.
  Tower edge `#5be3ff` on `#64aaf3`; roof ledge `#9fcaff` on `#0c89c1`. Not on far things. Not all the way round.
- **Sky:** one vertical gradient of 2-3 stops. Day city `#04b9f9` to `#52e1f7`; pyramids `#3bd1e8` to `#c6f3b3`;
  desert `#b5f8fb` to `#f6f0dd`. The low stop takes a warm or green tint from the land.
- **Sun:** hard disc 70 px across, `#fdfdfd`, one soft round glow of radius 130-150 px (`#92e2dc` at 65 px, gone at 150).
- **Light over everything** (A 15): from the sun corner a pale yellow veil at about 25-45 % over the far third only, plus 3-4 soft
  lens circles. It makes bridge and far shore melt together. We should use the veil and leave out the lens circles.
- **Haze is drawn at the foot, not over the layer:** a mountain or tower goes from its own colour to the air colour over its
  lowest 25-40 % (dune `#f7921d` to `#fdd576`; pillar `#559595` to `#88c5c4` to nothing). The top stays crisp.
- **Shadows on the ground:** one flat ellipse or long bar under every tree, house, animal and pier, no blur, a darker hue of the ground
  (desert `#6c372f`, meadow `#51ab89` on `#a5ca59`), 1.2-2.5 times the object's width, all to the same side.
- Windows: 5-20 % lit, `#fbe99b`; unlit `#1884ab` on a `#37aac9` wall. Each has a darker strip of about 1/3 on one side.
- Glow (blurred) is only for real light sources: the sun, lamps on the tower. 1-3 in a frame.

## 7. Water
- 3-4 flat tones, no texture: open `#00ccfc`, shallows `#6becfd` or `#44ecff`, deeper patches `#00aae9`, dark band along the bank
  `#29c2cf` or `#00aae9`, 15-40 px wide, copying the shape of the shore. The band is what makes land sit on water.
- **Lighter toward the horizon** (`#b1e8fc` at the far edge) with a 6-8 px light line on the horizon itself (`#06e6e4`).
- Dashes: rounded bars, flat to the horizon, 3-4 px high far away, 8-10 px near, 40-250 px long, in groups of 3-8, one tone
  lighter than the water (`#00c6ed` on `#07ace4`). Sparse. On the angled canal they follow the canal, two of them end to end.
- Sun glitter: 6-15 white rounded dots (20-45 x 16 px) in one loose cluster. They switch in small groups, they do not fade all over.
- Things in water: a pale ring or foam line 6-12 px round the base (`#7fe4fc`), a darker flipped shape under it. Mirror
  images of trees and clouds are flipped copies cut by a few horizontal slices (B 1510, 2690).

## 8. Shapes, texture, edges
- **No outlines anywhere.** Edges are crisp, 1-2 px of antialiasing at all depths. Far things are not blurred, they are simpler.
- **Detail goes down with distance:** near tree 4-5 tones and 60+ leaf shapes; middle tree 3 tones; far tree 1-2 tones, a
  scalloped outline; farthest wood one bumpy edge. Same for houses: near ones windows and mouldings, far ones two walls and a roof.
- Mountains: 3-5 tones with big smooth patches (A 126: shade `#3d668f`, middle `#8183b5`, snow or light `#ebadc9`). About 8-12
  patches per mountain, following the slope. No fine lines. For Fuji: white cap on the lit shoulder, lit `#be85e0`, shade
  `#8c5bc6`, foot `#657fcc` as in A 266, but in our own colours and shapes.
- Woods: circles 60-250 px near, 15-40 px far, 3 tones from the same family, the light one on the sun side.
- Ground texture: 5-15 long flat ovals per screen, one step darker or lighter (L 3-6). Rounded bars and tufts in small groups. No
  noise, no grain, no stripes, no dust.
- Clouds, two families that never mix in one shot: (a) flat base bar with 3-5 domes, 2 tones, plus loose rounded bars (A 196, 601);
  (b) brush shapes with a long swept tail, white on a paler inner tone, at 60-90 % (B 3672, 3632). Low ones are smaller.
- Corner radius: small things are round (4-10 px), buildings crisp (0-3 px).

## 9. Faults in the references that we should not take over
- Crossed landmarks: bars and wires run over the city (B 3682). Ours must not touch the Tower, Fuji or the name.
- Every hue at full strength (B 3690). For a company site keep the value ladder and lower the strength of far layers.
- Camera bob of 3-10 px in B (someone walking). Not for us.
- A soft blur on the front ledge in A 147. Out of place beside crisp shapes; leave the front layer sharp.

## 10. Build sheet for film 2 version 2
```
layer = { sprite, f, x0, y0, drift }                       // f fixed for the whole shot
screenX = x0 - camX * f + drift * t                        // drift only for clouds
screenY = y0 - camY * f                                    // the same f in y
zoom    : scale of the finished stack, at most 1 %/s; never per object
```
| scene | layers (far to near) and f |
|---|---|
| 01 | sky 0 / clouds .18 + drift / Fuji .22 / hills .30 / town and fields .42 / depot, yard, trucks .65 / road .85 / verge 1.0 / one tree in front 1.25 |
| 02 | back wall .45 / racks .55 / conveyor and forklift aisle .70 / dock and truck .85 / post in front 1.2 |
| 03 | sky 0 / clouds .15 / Fuji .20 / hills .28 / city .38 / sound wall .75 / road and trucks 1.0 / near rail 1.2 |
| 05 | sky 0 / clouds .18 / Fuji .22 / far skyline .30 / skyline .38 / Tokyo Tower .45 / bay in 3 strips .5-.7 / bridge and trucks .80 / quay 1.0 |

- Scene 03 rides with the trucks: the road travels past, but keep the ratios (road 300 px/s: city 114, hills 84, Fuji 60).
  If Fuji must stay in frame longer, slow the whole camera; do not set Fuji to 0.
- Holds: every layer at 0.0 px/s. Alive: clouds 15-20 px/s, water dashes, one or two vehicles, light in windows.
- Stops: 3-3.5 s even slow-down, 1-2.5 s rest, about 2 s ramp into the next move. One direction at a time.
- Seams: a near dark mass of f 1.3 or more covers the whole frame before anything behind it changes.
- Starting palette, daylight: sky `#2bb8ee` to `#d2f3ea`; far hill `#8fcfd8`; hill `#5fb3b0`; field `#79c06a`; subject green
  `#3f9a5b`; front `#0f4a4a`; bay `#2fc3ea`, shallows `#7fe2f4`, bank band `#1f9fcc`; shade of white walls `#9fb9dc`.
- Checks: (1) grey version of each still: the front is darkest, the low sky lightest, each neighbour 4-10 L apart. (2) Speed
  of 5 patches on one building differs by less than 1 px/s. (3) In a hold everything but the listed actors measures 0.0.
