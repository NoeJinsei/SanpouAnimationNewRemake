# seams.js: how it calls the scenes, and what differs from DIRECTION.md, and why

## Who draws what
- **seams.js draws** truck 1, truck 2, both wall sections (x 2820 and x 4700-4740) with their sills and footings,
  the canopy, the exit lamp of wide pictures, the clouds of the rise. It does **not** draw the core tower's face (scene 01) nor any plain car.
- **01, 02, 03** are drawn whole with `Film2.scene(n, T)` inside a clip: 01 left of world x 2820, 02 between 2820 and 4720, 03 right of 4720.
  `E.lay` is narrowed to the clip while a scene draws, so whatever lies behind a wall is neither drawn nor baked. Leave out what is outside `E.lay`.
- **02**: truck 2 is drawn after the scene, so its side covers the box (the scene clips the box at x 4146). The belt starts at x 2820, in the opening of the wall.
- **03**: carries the lift itself. The plain car must not come in before the hall has left the frame, or it comes out of the wall.
- **04 does not slide itself.** seams.js moves the whole sheet (`E.place` and `E.base` are shifted while it draws, so `E.lay` is right): down 26.1-27.9,
  left 35-37, sinking from 36.1.
- **05** draws water, marks, gulls and piers from 35.0 as an overlay, and the whole picture from `K.M.FULL5` (36.8). seams.js draws no gulls.

## Changed numbers
- **Landings in `player.js`** are the player's own notes. Button 02 may land from 10.4 on (it had to wait for truck 1, which stood behind the two buttons; now it stops outside). Button 03 must not land before the
  sign is whole (22.4 at 2160 wide): at 20.5 the hall still filled the left of a desktop picture. No timing of the film itself is changed.
- **There is no lead truck** any more, in any width: truck 2 is the only Sanpou truck on the expressway (`K.M.lead`, `leads`, `LEADW` are gone).
- **The canopy and the far jamb** are added to the end wall: a bare white strip did not read as a wall with a way out.
- **The three trucks are one drawing in one light ("day") from first to last.** Two lights cut at the wall ran the change through 三豊運輸 for almost a second.
- **Truck 2 sets off when `K.M.truck2` does** (`GO`, read from the path when the file loads): door, exit lamp and the lift of its nose follow it.
- **Both walls are flat sections**: a wall down to the head of the opening, a flush sill with steel joints, no plinth, no post in front of a truck.
  **The belt has no hood** (it had one): it lay over the lit office and was switched off with 28 px still in the picture.
- **Nothing on the end wall sticks out into the hall.** The exit lamp is a two-colour signal on the wall's own face over the opening; the shutter is rolled up inside the wall. The lamp is
  the same at every width; the signal on a post that scene 02 had for upright pictures is gone.
- **The bank was drawn again (round 5).** Three rows and, in front, whole clouds (`FRONT`), five outlines (`OUT`) of five to six broad domes. A row is one body: no cloud in it has a foot,
  one shade (`ROLL`) runs along under all of them and ends behind the next row, so no straight edge, hairline or crumb can show. The rows fall at 1.03, 1.05, 1.1 of the rise, the front clouds at 1.13.
  The top of row 0 must stay above y -905 at every x (it hides the map's clip line). A front cloud shows by a third of its width or is left out (`fronts()`).
- **How a cloud is lit** (`lit`): the body first, then a crescent on each dome, then each dome's own body **cut at that dome's outline** (moved whole it bit notches out of its neighbour's rim).
  In `OUT` the two flat end domes must reach well under their neighbours, or their far side shows as the end of an egg. Never fill a cloud white and lay the body over it: that leaves a light hairline at its edges.
- **One cloud comes first (two upright; until round 10 three)**. All are the kit's own `K.cloud`, so one sky has one kind of cloud.
- **The map comes in above the line where the bank is solid** (830 of the rise, 852 upright). There is no fade and no wipe edge anywhere. After any change to the
  bank check that no pixel of the line shows, at every width.
- **The slide to the sea brings map x 832 to the left edge at 37.0** (it was 815, which left a sliver of the coast's shallow water there). The number is `S.s4.map.seaEnd`; the slide is `K.M.sea5` and every
  file reads it there.
- **The rise to the bay begins at 35.85** (was 36.1), so the feet of the bridge come in while the coast is still in the picture and the plain half second between them is gone. `K.M` holds the moments
  (`SLIDE0`, `SLIDE1`, `RISE0`, `REST`, `FULL5`): change them only there. **From `FULL5` (36.8) scene 05 is drawn whole**, just before its deck comes into the picture (36.83 on the widest desktop); `K.M.layer5` carries the last
  19 units of the slide until 37.0. If `RISE0` or `REST` moves, `K.M.land(FULL5)` must stay under .36.
- **Truck 2, the camera: the hold ends at 14.9** (was 15.8), full speed at 18.0. The picture stands still for about .5 s, while the door closes and the lamp turns green. Caption 03 comes at 17.8 (`F2T.s3`).
- **Truck 1 stops before docks 6 to 8** (see CHANGES-s1.md): it dips from 6.4 (5.95 upright) while it brakes over 2.3 s, and settles.
- **The camera's hold on wide pictures under W 1860** (a tablet lying down) stops up to 72 units short (`K.M.cam`, from 10.4 to 14.5): the frame ends before the end wall and not on a splinter of what lies outside.
  From 1860 to 2060 it stops 32 to 95 short, so that the frame ends on the wall itself, with its lamp.
- **The end wall reaches y -400**: at W 4500 and more its top stood in the picture during the walk.
- Pitch of the trucks: truck 1 dips while it brakes, truck 2 lifts its nose .52 pulling away and settles a little when the box comes aboard.

- **The road leaves the hall over an abutment** (`abutment`, world x 4740 to 4804, bush to 4860, foot at 986): it covers the half pier head and the shadow of scene 03's pier at 4680, which hung in the open.
  So scene 03 must **not** move a pier to between 4740 and 4960; its present rhythm (360 + 720 n) is right.
- **No ship between map and bridge** (it was a plan view on the bay's water, seen from the side in the next second). Coast, gulls and piers carry the way: at no moment is there water alone.

## film.js and player.js
- **When the next scene's drawings are made (`AHEAD`)**: 11.6, 22.1, 28.4, apart from the landings, and with a pause of 34 to 70 ms after every job that took time. The map's pieces were all made
  between 21.70 and 21.90, right at the landing on 03: two gaps of 33 to 50 ms in every run on the slowed phone. Now none from 11 to 25.
- **The map's outlines are worked out once at page start** (`outlines()`: `s4.map.land`, `runs`, `tiles`), before anything moves. 70 ms on the slowed phone; they used to fall into scene 03.
- **A job may carry `to`**, the film time after which its drawing is not needed. The clouds of the rise were all baked a second time at 27.9, and for every click on 04.
- **`imageSmoothingQuality` is "medium"** (was "high"). With "high" Chrome draws every image that is enlarged, if only by 5 %, with a shader of its own, and the graphics
  card made that shader the first time it was needed: 75 and 60 ms at 9.15 and 9.25, and again at 37.3. The pictures are the same (60 dB and more apart where an image
  is enlarged, identical everywhere else). Showing the drawings beforehand did not help and is not in.
- **The drawings of the next scene wait until the camera has landed** (`early()` in player.js, the `LAND` times). Three of scene 03 take 31 to 47 ms on the slowed phone
  and were made in the middle of the way into the hall.
- **`prime()` also shows a plain shape inside a clip that is off the pixel grid**: that fill was first met at 36.6 (the feet of the piers) and held a desktop for 42 to 58 ms.
- **Baking takes 4 ms of jobs per idle moment, and at least one job every .2 s** (was one job, every .4 s). On a machine that is never idle scene 02 was ready 10 s after
  a click on 01, but it is on screen after 7; now everything is ready within about 1 s of any click.
- **`E.lay` reaches 8 units past the clip on both sides** while a scene draws (`between`). Scene 02 clips the forklift with a rectangle that starts at `lay.l`; when that was exactly the frame's edge,
  the edge was a soft one, a way of drawing the graphics card met for the first time at 17.13: 42 ms, in every run on a desktop. Now gone. In a scene, let a clip begin outside the picture.
- Clips of the hand-overs are set in whole pixels without a scale (`cut`).

## Round 8 (2026-12-26): the independent check
- **The camera sets off with truck 1** (`K.M.cam`: 4.0 on wide pictures, 3.4 under W 1860, was 5.6), goes along behind it and passes it as it brakes. The truck is whole in every frame (13 units of room at the least, at W 1943) and never
  slides back in; the top speed is 598 instead of 696. The way is as long as before, so nothing after 10.2 has moved. The core tower comes in about .5 s earlier.
- **Truck 2 is no longer nailed to its place in the frame** (`out2`, `out2T` in kit-core.js): it gains 84 units (34 upright) by 22 and gives a third back by 26. The camera's path is unchanged; truck2 must start when the camera does (`GO`).
- **The box is felt**: truck 2's tail sits down .4 degree when it lands (14.12 to 14.72), .12 for each carton; then the door (14.32 to 14.72), then the lamp (14.65 to 14.9). A still of the hold belongs at 14.87, not at 14.6.
- **The bank reaches from -2700 to 2700** (it ended at 2140, inside ultra-wide pictures): two more clouds a row, the shade carried on outward from both ends of the old one, two more front clouds, four pieces a row. Row 1's box begins at -1100: a dome was cut flat.
  The lowest place of row 0's top is -936 (it must stay above -905).
- **The front clouds** differ in outline, width (440 to 820) and height (bases over 66 units), with uneven gaps, and do not overlap.
- **The sill has no bright strips** at its ends: they read as a drawing fault.

## Round 9 (2026-12-26): the third check
- **The first camera move is one long ramp** (`K.M.cam`): wide 3.6 to 7.2, under W 1860 3.2 to 7.2. It sped up, coasted at 230 and sped up again. Top speed 543 (518), was 598; the place at 10.2 is the same, so nothing later moves.
  Truck 1 keeps 27 units to the frame's edge at W 1801, 10 at W 1861 (it was cut by 6 there), 50 at W 1943.
- **Truck 2 pulls out ahead of the camera** (`out2`, `out2T`): both set off at 14.9, the truck is at speed at 17.5 (17.86 upright), so it leads by 136 units of the frame (37 upright) as it goes through the wall, and drifts back to
  its old place by 26. This replaces the gain between 18 and 22 of round 8. The camera's path is unchanged: everything in scene 03 hangs on it.

## Round 10 (2026-12-26): the fourth check
- **One near cloud comes first in the rise on wide pictures** (`SMALL`), 290 wide, falling at 1.17, 460 to the left of the middle: clear of Mt Fuji's snow and of every cloud of scene 03 from 25.95 to 26.65 at 1801, 2160, 2531 and 3372 units.
  The small one (170 wide) fell almost twice as fast as scene 03's equally small cloud beside it and overtook it; the large one at the right edge ran over a cloud of scene 03 at most widths, not only over 3400. **A cloud that falls fast must look near, so never small.**
