# seams.js: how it calls the scenes, and what differs from DIRECTION.md, and why

## Who draws what
- **seams.js draws** truck 1, truck 2, the lead truck, both wall sections (x 2820 and x 4700-4740) with their sills and footings,
  the canopy, the exit lamp of wide pictures, the clouds of the rise. It does **not** draw the core tower's face (scene 01) nor any plain car.
- **01, 02, 03** are drawn whole with `Film2.scene(n, T)` inside a clip: 01 left of world x 2820, 02 between 2820 and 4720, 03 right of 4720.
  `E.lay` is narrowed to the clip while a scene draws, so whatever lies behind a wall is neither drawn nor baked. Leave out what is outside `E.lay`.
- **02**: truck 2 is drawn after the scene, so its side covers the box (the scene clips the box at x 4146). The belt starts at x 2820, in the opening of the wall.
- **03**: carries the lift itself. The plain car must not come in before the hall has left the frame, or it comes out of the wall.
- **04 does not slide itself.** seams.js moves the whole sheet (`E.place` and `E.base` are shifted while it draws, so `E.lay` is right): down 26.1-27.9,
  left 35-37, sinking from 36.1.
- **05** draws water, marks, gulls and piers from 35.0 as an overlay, and the whole picture from 37.0. seams.js draws no gulls.

## Changed numbers
- **Landings in `player.js`**: button 02 lands at **11.6** (was 10.4), button 03 at **21.7** (was 20.5). At 10.4 truck 1 stood behind the two buttons;
  at 20.5 the hall still filled the left of a desktop picture, so 03 opened on 02. No timing of the film itself is changed.
- **The lead truck is not drawn on upright pictures** (`V.tall`): there it could only ever be a truck cut by the frame.
- **The canopy and the far jamb** are added to the end wall: a bare white strip did not read as a wall with a way out.
- **The three trucks are one drawing in one light ("day") from first to last.** Two lights cut at the wall ran the change through 三豊運輸 for almost a second.
- **Truck 2 sets off when `K.M.truck2` does** (`GO`, read from the path when the file loads): door, exit lamp and the lift of its nose follow it.
- **Both walls are flat sections**: a wall down to the head of the opening, a flush sill with steel joints, no plinth, no post in front of a truck.
  **The belt has no hood** (it had one): whatever hung over it read as a load on truck 1's roof, lay over the lit office and was switched off with 28 px still in the picture.
- **Nothing on the end wall sticks out into the hall.** The exit lamp is a two-colour signal on the wall's own face over the opening; the shutter is rolled up inside the wall. The lamp is
  drawn from W 1380 up (`POST_W`, the same number as in s2.js): below it scene 02 has its signal on a post.
- **The bank was drawn again (round 5).** Three rows and, in front, whole clouds (`FRONT`), five outlines (`OUT`) of five to six broad domes. A row is one body: no cloud in it has a foot,
  one shade (`ROLL`) runs along under all of them and ends behind the next row, so no straight edge, hairline or crumb can show. The rows fall at 1.03, 1.05, 1.1 of the rise, the front clouds at 1.13.
  The top of row 0 must stay above y -905 at every x (it hides the map's clip line). A front cloud shows by a third of its width or is left out (`fronts()`).
- **How a cloud is lit** (`lit`): the body first, then a crescent on each dome, then each dome's own body **cut at that dome's outline** (moved whole it bit notches out of its neighbour's rim).
  In `OUT` the two flat end domes must reach well under their neighbours, or their far side shows as the end of an egg. Never fill a cloud white and lay the body over it: that leaves a light hairline at its edges.
- **Three clouds come first (two upright)**. The small ones are the kit's own `K.cloud`, in the outlines scene 03 does not show then; only the large one, cut by the edge, has the bank's modelling.
- **The map comes in above the line where the bank is solid** (830 of the rise, 852 upright). There is no fade and no wipe edge anywhere. After any change to the
  bank check that no pixel of the line shows, at every width.
- **The slide to the sea brings map x 832 to the left edge at 37.0** (it was 815, which left a sliver of the coast's shallow water there). s4.js has the same number;
  s5.js still slides by 815.
- Pitch of the trucks: truck 1 dips .62 degrees braking, truck 2 lifts its nose .52 pulling away and settles a little when the box comes aboard.

- **The road leaves the hall over an abutment** (`abutment`, world x 4740 to 4804, bush to 4860, foot at 986): it covers the half pier head and the shadow of scene 03's pier at 4680, which hung in the open.
  So scene 03 must **not** move a pier to between 4740 and 4960; its present rhythm (360 + 720 n) is right.
- **A cargo ship leads from the map to the bridge** (`ship`, 36.25 to about 37.6): the map's ship seen nearer, on scene 05's water at x 1652, y 1846 at 37.0, sailing up at 105 units a second.
  It comes in over the right edge with the slide and sinks out over the lower one. It is drawn over scene 05, so nothing of s5.js may come nearer than x 1588 to 1722 there: the gull at 1560 is 26 clear.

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
