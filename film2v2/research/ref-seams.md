# ref-seams: how the two reference films change scenes, and what to build from it

Study only. A = `h3DCdWyb0cc.mp4`, B = `KNwMiydCYA4.mp4`, both 1920x1080 at 60 fps, so 1 px = 1 of our units and f = frame.
Method: frame difference on every frame of A and the first 16.5 min of B (hard cuts, motion peaks); the rest of B from its
key frames (one per 5 s) and strips round each change; travel and speed of the moves by matching frames 2 f apart; about 25
frames read at full size. Items marked "eye" are read off the frame, not computed. Strips: `shots/v2/ref-seams/` (not in git).

## 1. The result in one paragraph
Film A cuts hard 88 times in 13 minutes: it is a talking film, and a cut is its normal change. Film B, in its 57-minute journey, showed
me one cut (to black, 5:20.5; I scanned every frame only up to 16:30): the other new lands arrive BEHIND A NEAR OBJECT while the camera keeps panning. In both films a
"move through" is never a camera in a 3D space. It is three flat tricks: (1) a flat COVER slides or grows across the frame and
the world behind it is different on its two sides; (2) a flat front layer with a HOLE grows while the picture in the hole
hardly moves; (3) one TALL picture is tilted, and a shared colour joins its two halves. The seam is always an edge that was
drawn anyway (a trunk, a hat, a letter, a cloud top). There is no dust, blur, flash or fade in the good ones.

## 2. Twenty-eight changes, classified
| # | film, time | from -> to | kind |
|---|---|---|---|
| 1 | A 0:05.6 | canyon -> jungle, blast at the same spot in both | match cut |
| 2 | A 0:17.3 | canal -> canal + harbour side by side, 25 f | panel slides in |
| 3 | A 0:36.9-37.9 | volcano -> forest through the lava column | **through an object, cover opens like a curtain** |
| 4 | A 0:38.6-39.7 | forest -> city; the forest's "sky" is a cloud bank | **cloud pass** |
| 5 | A 0:40-41.4 | city -> Earth through a ring | zoom into a detail, through a hole |
| 6 | A 0:43.1 | Earth -> title, a circle closes, 19 f | iris |
| 7 | A 0:53.0 | goggles close-up, white flash | flash (do not use) |
| 8 | A 0:59.6-61.1 | man -> empty sky; new objects then stand on the sky | tilt up to a plain field |
| 9 | A 1:10-1:12 | blackboard -> teacher and shelves, 84 f | pan along one wide picture |
| 10 | A 2:30.7, 2:42.6, 3:10.9 | unrelated shots | hard cut |
| 11 | A 2:39.5-40.7 | newsreader -> landscape through the letter O | **through a hole in a front layer** |
| 12 | A 2:48-2:50.5 | desk -> face, 2050 px, 136 f | tilt on one tall picture |
| 13 | A 3:58 and 7:25 | audience -> stage, 50 f and 46 f | tilt on one tall picture |
| 14 | A 4:06-4:07 | float in the water -> boat and lake | pull back from a detail |
| 15 | A 4:17.8 | man with a drill -> model landscape, 1304 px, 56 f | **tilt down, soft landing** |
| 16 | A 4:23.3 | drill bit -> shaft in the ground at the centre of the frame | match cut |
| 17 | A 4:55.5-56.3 | pink room -> night sky, the wall colour becomes the sky | **tilt through a shared colour** |
| 18 | A 7:50.1-50.5 | cross-section -> desert, circle opens on the same object | **iris on a match** |
| 19 | A 7:56-8:00 | blast -> crater; the smoke lifts and it is there | cover and clear |
| 20 | A 8:13.9-14.3 | two panels pushed off, next shot follows edge to edge, 26 f | push |
| 21 | A 8:23.6-24.0 | field -> crater behind a near helmet, 22 f | **wipe by a near shape** |
| 22 | A 9:52.6 | jungle -> craters through white, about 40 f | fade through white (do not use) |
| 23 | A 9:58.3-10:01 | craters -> sea, a wall of green puffs crosses right to left | wipe by a near shape, slow |
| 24 | A 10:04 | sea -> under the sea; the wavy waterline rises through the frame | tilt on one tall picture |
| 25 | A 11:15.17 | toy crane on a desk -> real crane on a site | **match cut on the subject** |
| 26 | A 11:46.7-48.3 | picture on a television -> the room | pull back out of a picture |
| 27 | B 7:51, 14:41, 16:53, 22:22, 24:54, 28:22, 31:24, 34:22, 48:13 | land to land behind a trunk, a big plant, a rock | wipe by a near shape |
| 28 | B 45:51 | bright sea -> inside a dark cave, behind hanging leaves and a trunk | **wipe, outside to inside** |
Also B 57:45 (coast -> valley, three near planes one after another, no single seam) and B 61:28-61:55 (old town ->
towers -> sky -> space: one crane up, no seam at all, a rocket carries the eye).

## 3. Numbers to build with
| move | length | travel | peak speed |
|---|---|---|---|
| tilt up to empty sky (A 0:59.6) | 94 f | 910 px | 2780 px/s |
| tilt desk to face (A 2:48) | 136 f | 2050 px | 2830 px/s |
| tilt down to a model (A 4:17.8) | 56 f | 1304 px | 2590 px/s |
| tilt room to sky (A 4:55) | 48 f | 1596 px | 5470 px/s |
| pan along a wide picture (A 1:10) | 84 f | 1458 px | 3470 px/s |
| near helmet, and the background behind it (A 8:23) | 22-26 f | 1454 / 399 px | 11490 / 2790 px/s |
- One hump of speed: slow start, one peak near the middle, long soft end. No second push, no overshoot, no bounce.
- In the A 8:23 wipe the near shape goes 3.6 times as far as the background. That difference is what makes it a wipe.
- Fast frames are SHARP. I saw no motion blur in the wipes; only the edge of the opened cover in #3 is a little soft (it is out of focus).
- The new scene is already moving when it is first seen, and still settling for 20-40 f after the seam. It never starts from rest.
- For our hero: 80-120 f per change, peak 2400-3000 units/s for the picture, 5000-6000 for a near cover. Their 22 f wipe is
  a joke beat; behind a company headline it would read as a jolt, and on a 2160-unit-wide picture it would judder.

## 4. The six best, frame by frame

**4a. Through a hole in the front layer (A 2:39.5-2:40.7): outside to inside.**
Front layer = big lettering. Back layer = a landscape seen between the letters from the first frame, greyed down.
f0: starts to grow. f30: the O is 0.23 of the frame wide. f35: 0.43. f40: 0.6. f45: 0.85. f50: wider than the frame (all eye).
So it grows about 5 times in 20 f. In the same 20 f the towers in the back layer keep the same distance from each other (93 of
320 in every tile): **the picture in the hole does not grow with the hole.** f48: white covers half the frame. f66: the last corner is gone (under 2 %).
Colour comes AFTER the move: the landscape goes from grey to full colour over the next 60 f. The hole's edge is one clean
curve; it leaves the bottom right corner last because the zoom is centred on the hole and not on the frame.

**4b. The cover opens (A 0:36.9-37.9): box or door to a new world.**
f0-30: the volcano grows, 1.2-1.4 times per 8 f; back mountains hardly change. f49: the bright column is as wide as the frame, with its own
drawing on it (streaks, bands: it is an illustration, not a flat fill). f50: a slit opens in the middle, 25 px wide, full height.
f53: the slit is 0.45 of the frame, edges wavy and different left and right. f56: gone. The forest behind is COMPLETE and
steady at its final size: only the cover moves. Full cover lasts about 2 f. That is why it does not feel like a fade.

**4c. The sky was a cloud all along (A 0:38.6-39.7): the cloud pass.** The most useful one in either film.
In the forest the turquoise behind the trees looks like open sky, with a few pale arcs on it. f0: high in the picture a
notch is visible: scalloped cloud edges and a darker blue behind them, with a small piece of the next scene in it. f10-24: we
move in, the trees leave at the sides, the turquoise now shows its rolled top edge. f36: cloud fills 0.87 of the frame, the notch
is 0.13. Then it falls: 0.80 at f42, 0.64 at f48, 0.49 at f51, 0.28 at f54, 0.04 at f57. It drops out at the bottom while the far
city grows only about 1.3 times. A small vehicle flies out of the cloud bank and carries the eye across the seam.
The cloud is two flat tones: the body, and a pale crescent along each roll. Nothing is transparent.

**4d. Tilt through a shared colour (A 4:55.5-56.3): road up into the sky, or sea up into a bay.**
From 4:55.0: f0-16 the room, still. f24: furniture is sinking. f40: half gone. f48: only pink wall, one band of gradient; that
same pink is the low end of a sky gradient. f56: stars, the new subject comes down from above. f80: at rest (eye).
The two scenes are one picture 1600 px taller than the frame. The empty middle band is about 0.8 of a frame high and has NO detail,
so nothing shows that the parts belong to different places. A 10:04 is the same move downward with a drawn edge (a waterline).

**4e. A near dark thing passes and the world is another one (B 45:51, B 16:53, A 8:23.6).**
B 45:51: sea and rocks, light. A nearly black plant (value under 15 %) comes in from the right. 25 f later it is in the middle: left of
it the bright sea, right of it the cave with warm light far inside. Holes between the leaves show sea on the left half and
cave on the right half: the seam runs through the solid trunk, straight down, hidden. 25 f later only cave.
B 16:53: the trunk is 0.12 of the frame wide and a second trunk follows at once: the eye takes both as "a new wood". The horizon of the
two lands is NOT at the same height (780 and 600): behind a full-height trunk nobody compares them.
A 8:23.6: the cover is the actor. The hat and head stay in the new shot as its foreground, so the wipe leaves something behind.

**4f. The subject stays, the world is swapped (A 11:15.17, A 7:50.1).**
A 11:15: crane, cable and load are the same drawing on the same pixels before and after (within 10 px); only their shadows are redrawn for the new ground. Desk, papers
and hands become ground, trees and tanks in one frame. The cut is hard and still feels continuous because the largest things in the frame do not change.
A 7:50: a ring appears round the shaft's end, about 12 f later it is 0.18 of the frame wide, 3 f more 0.34, 3 f more 0.66,
3 f more nearly everything: slow, then fast. Inside, the same object sits at the same point. White edge line, 5 px, constant width.

## 5. The four changes of our film, built from flat layers
Shared rules: one function of time per change; the next scene is a finished picture under the cover from the first frame, already
moving; the swap is an EDGE, never an opacity. Clock: change starts at f0.

**01 -> 02, outside to inside, from 4a. 110 f.** Two stacks.
- `front` = the building face with the open dock as a real hole (drawn as one path with the door cut out), then yard and buffers.
- `inside` = scene 02's opening picture, visible in the hole during the whole of scene 01's end, lit from inside, a little darker.
- `front` grows from 1 to S about the centre of the hole; `inside` grows only 0.94 -> 1.00. S = frame width / door width x 1.15,
  so desktop (2160) needs a door at least 330 wide at the start of the move, or S passes 7.5. On a phone (619) S is about 2.2.
- Land the floor line: the door sill leaves at the bottom exactly where the hall floor begins; the hall's floor is drawn lower than the frame.
- Speed: S as an exponent (S^e(t)), e = slow in, slow out. A plain linear scale looks like a sudden rush at the end.
- The sign: centre the zoom so that the name leaves WHOLE through the top edge before f45. Version 1 at 8.0 s has cut halves of
  三豊運輸 at the top and two cut trucks at the sides: keep the bays on both sides of the chosen door empty or closed.
- Only the door surround is seen large (jamb, header, bumpers, sill): draw a second, detailed sprite of it for S > 3; the swap is at
  a scale where both match. Side walls inside the hole are not drawn. No tunnel, no vanishing point: that is what looked 3D.
- Fallback without any zoom, and the most 2D of all: 4e. Pan right along the building to its cut end wall, a dark full-height wall
  300-500 wide; left of it the yard, right of it the hall. 100 f.

**02 -> 03, box, truck, expressway, from 4f + 4e. 120 f.** Side view, the truck is the actor and never leaves the frame.
- The box rolls in, the door closes over it (the door is a drawn part that slides). Beat of 12-18 f.
- The truck sets off to the right and the camera goes with it: the truck keeps its size and its place on screen (within 60 units); the
  hall slides left behind it, faster and faster. Wheels turn by distance.
- The hall ENDS in a wall end and a door frame, 400-600 wide, full height, value under 25 %. It passes BEHIND the truck, so the name on
  the box is never crossed. Left of its middle: hall. Right of it: the expressway with its far, middle and road layers already running
  at their scene 03 speeds. At peak the wall goes 5000-6000 units/s: about 25 f from edge to edge on desktop.
- The floor line of the hall and the road line under the wheels are the same y. The contact shadow is the truck's, not the ground's.
- The light on the truck changes with the wall edge, by clipping a day version and a hall version of the same sprite at that edge.
- White doors filling the frame (version 1, 16.2-17.2 s) is 4b, but there the cover is empty white for 55 f and the name is split in
  two halves. If a cover is wanted, it needs its own drawing and must open again after 2-4 f, not 55.

**03 -> 04, road up through clouds to the map, from 4c + 4d. 120 f.** One tall picture, then a reveal.
- Scene 03's sky is drawn 1500 units taller than the frame. High up stands a CLOUD BANK with a rolled top edge. From below it is just
  the pale upper sky. Tilt up: road x1, hills x0.55, Fuji x0.35. Peak 2600 units/s at about f45. A bird or the plane rises with us.
- f45-60: cloud fills 0.85 or more of the frame but is never blank: two tones, crescents along the rolls, two rolls at different speeds.
- The map lies behind the bank from f40, so it is first seen over the bank's edge in the notch (0.10-0.15 of the frame), not
  through a fade. From f60 the bank drops out at the bottom and the two side banks go left and right: 0.87 -> 0.04 in 25-35 f.
- The map settles 1.08 -> 1.00 over the last 50 f; the last wisps leave the corners by f110. Names and routes start only after that.
- Phone: the notch must lie inside the middle 619 units.
- Version 1 is more than 85 % near-white for about 90 f here and 76 f at the next change (upper 60 % of the frame, recording
  `films/film2-1.mp4`). That is a fade to white with outlines on it. Limit: never more than 8 f without a readable shape in the frame.

**04 -> 05, map down to the bay, from 4d + 4f. 110 f.** The bridge between the two pictures is WATER, not cloud (03 -> 04 already used cloud).
- Grow the map 1 -> 2.6 about Tokyo Bay until its sea fills the frame: about f45. Labels leave with the zoom, they are not faded.
- The bay picture of scene 05 has a foreground of the same sea colour with the same wave marks at the same size, one frame high and
  otherwise empty. The swap is behind a drawn shore line or the first roll of a wave edge that rises through the frame (A 10:04), about 6 f.
- Then the picture tilts up along that water: the bridge deck, the skyline, Tokyo Tower and Fuji come down from the top edge, far things
  slowest (Fuji x0.35, Tower x0.6, bridge x0.9). 1300 units, 60 f, softest landing of the film: 40 f from peak to rest.
- The colour turns from map turquoise to evening teal during the empty water, before the skyline is in: no colour jump on a visible object.
- The loop of the finale starts after the landing, at zero camera speed.

Order of directions: in, right, up, down-then-up. Four different moves, one each: no two neighbours alike.

## 6. Checks for every change
1. Contact sheet every 4 f, desktop and phone. In each tile you can name the place: the old one, the cover, or the new one.
2. No tile is a mix of two transparent pictures. No tile is one flat colour. Longest cover without a readable shape: 8 f.
3. The cover has an edge, two tones and its own detail, and it is a thing that belongs to one of the two scenes.
4. Speed curve printed per layer: one peak, no jump at the seam, 0 at both ends, each layer's factor constant through the move.
5. Company name: whole, or completely outside the frame. Nothing crosses it. The Tower and Fuji's peak likewise.
6. The first frame after the seam is a picture that could be held: subject placed, nothing popping in afterwards.
7. Clicking a scene button lands on the settled frame and does not play half a change. Pausing in the middle gives a clean picture.
8. Fits the company: no flashes, no spins, no shake, no iris rings, no panels. A cover is a door, a wall, a cloud or water.
