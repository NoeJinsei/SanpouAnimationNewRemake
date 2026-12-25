# How the two reference films move (label: ref-motion)

Measured 2026-12-26 on the 1080p60 files. A = `h3DCdWyb0cc` (megaproject, first 640 s), B = `KNwMiydCYA4` (one long
sideways journey). Method: block matching between frames at 60 fps, speeds per layer, slit-scans (one row or column of
pixels stacked over time). 1 reference px = 1 of our units (both pictures are 1080 high). Study only: numbers and grammar.
"Measured" = read off the frames. "For us" = my recommendation, not something the films prove.

## 1. The camera is locked, or it is making ONE clear move. It never drifts vaguely.
- A: of 338 seconds that could be read cleanly, 248 (73 %) have the camera **exactly still** (0 px, 0.00 % zoom); 37 are a
  pure slow push; 53 a pan, tilt or move. (302 more seconds were cuts, effects or too busy to read.)
- Slow pushes run at a **constant** rate: 0.4, 0.5, 0.75 or 1.0-1.1 % of scale per second, for 4-8 s. No easing you can see.
- Around the centre of the picture: no sideways slip during a push.
- This is most of the "2D" feel. The background does not breathe or follow the subject. It is a painting; things move on it.

**For us:** each scene = lock, move, lock. At most two camera moves per scene. During a lock the camera is constant to
the last decimal: no idle sway, no handheld, no "camera eases toward the truck".

## 2. Layers: fixed speeds, many of them, and the far ones hardly move
B, constant pan, horizontal px/s. Checked at 3672, 3673, 3674, 3675 s: the same set every time.

| plane (B 3672 s, bay with castle and bridge) | px/s | share of nearest |
|---|---|---|
| far mountains and the clouds behind them | 48 | 0.15 |
| far shore, castle hill | 72 | 0.22 |
| town on the slope, back row to front row | 78, 84, 90, 96, 102, 108, 114, 120 | 0.24 to 0.36 |
| near bank, bridge, mill | 166 to 186 | 0.50 to 0.56 |
| foreground tower, bushes, pole | 240 to 336 | 0.75 to 1.00 |

- Another place in the same film (3480 s): 35, 67, 125, 149, 277 = 0.13, 0.24, 0.45, 0.54, 1.00.
- **A slope of houses is not one layer.** Each row has its own speed set by how low it stands on the picture, so the hill
  turns gently instead of sliding as one card.
- Grassland (247 s): hills 10, middle trees 25, near ground 264 at y 900 rising to 313 at the bottom edge: the ground is
  graded by height, the horizon is almost still. Sky, stars and sun: 0.
- When the pan slows, all planes slow together and the ratios hold (tower and mill both at 0.54 of their speed at the
  same moment). One camera number drives everything: `x_layer = x_world - cam * factor`.
- Factors do not change with zoom, time or scene progress. Nothing is ever scaled or skewed to fake depth in a pan.

**For us:** 7 to 9 planes, table fixed per shot. Suggested: sky and sun 0; Fuji and high clouds 0.05-0.12; far hills or far
skyline 0.15-0.22; middle city in 3-4 rows 0.26 / 0.32 / 0.38 / 0.44; subject and its road 0.55-0.6; near verge 0.8; close
foreground 1.0-1.2. Normalise so the SUBJECT plane is the one the camera is described in.

## 3. Pan speeds and how a pan stops
- Cruise in B: nearest plane 276-336 px/s, subject plane 125-185 px/s, far plane 35-48 px/s. On the subject plane one screen
  width takes 10 to 15 s. It never feels slow because near objects cross in 6 s.
- **The stop is a straight-line brake.** Tower plane every 0.25 s: 303 288 273 259 245 230 214 199 182 166 ... 0. Speed
  falls by the same amount each step for about 4.5 s, then exactly 0. No rebound, no creep at the end.
- Lock of about 3 s. Then a tilt up, again a straight ramp: 11 29 45 63 75 92 99 115 px/s (65 px/s2), then constant
  190-290 px/s for the rest.

```js
// cruise v, brake over T seconds: distance = v*T/2
const brake = (t, v, T) => t <= 0 ? v*t : t >= T ? v*T/2 : v*t - v*t*t/(2*T);
```
**For us:** long pans = constant speed + 3.5-4.5 s linear brake (or ramp) at each rest. Both position and speed are
continuous at every join; store the speed at the scene change and hand it to the next scene.

## 4. Decisive moves: one strong S-curve, no blur, no bounce
- Split-screen divider sliding 955 px (A 207.6 s): fits `cubic-bezier(.8,0,.2,1)` over **1.22 s** (error 0.5 %). 5-95 % of the
  way in 0.58 s; the rest is a long soft start and landing.
- Map zoom-outs (A 557.8 and 567.5 s): **1.6 s** each. Zoom rate every 0.15 s: 0.9 4.5 11 21 38 . . 36 20 9.5 2.6 0 %/s: it
  doubles, peaks in the middle, halves. Symmetric.
- After one of them a second, tiny move carries on: 0.9 %/s fading to 0 over 3 s. The map lands but is not dead.
- Longest gentle push (A 622-631 s): 9 s, 9 % in all, rates 0.5 1.0 1.4 1.7 1.6 1.4 1.0 0.5: a plain sine ease.
- Large paper pushed into view (A 162.6 s, 180 px): 2.6 s, peak at 45 %, landing tail 1.3 s. Weight = a longer tail, not a bounce.
- **No motion blur**, even at the peak (checked at full size at 568.35 s and 365.0 s). Edges stay clean.

```js
const S = t => t<.5 ? 8*t**4 : 1-8*(1-t)**4;            // close to bezier(.8,0,.2,1)
const zoom = (a,b,k) => a*Math.pow(b/a,k);               // interpolate scale by ratio, never linearly
```
**For us** the web page is calmer than a voice-over film: use the same curve about 1.5 times longer (1.8-2.6 s) for moves inside
a scene, and only once per scene.

## 5. The camera takes over from a moving object (the best trick for our truck and box)
A 360.6-370 s, a load lowered into a shaft:
- Load on screen: 242 238 230 192 128 33 0 px/s. It enters already moving, then comes to rest in the frame within 1.4 s
  and stays **exactly** still for the next 5 s.
- At the same time the ground starts at 0 and gains 84 px/s2: 28 48 69 89 111 131 151 173 ... 358, about 650 by 369 s.
- Other planes share that ramp: sun 0.34, far hills and huts about 0.7, derrick 0.84, ground 1.0.
- So the story object looks as if it never stopped; the world flows past it. Only its small parts still live (hook sways,
  rocks tumble in the wall behind it).
- The cut comes **while the world is still at full speed**. There is no stop before a scene change.

**For us:** scene 02 to 03. The box (then the truck) moves, the camera matches it over 1.4 s, it sits still in the frame and the
warehouse, dock and street run past. The truck itself never slides: only wheels and a 1-2 unit body rock move.

## 6. Changing place inside one pan (B, 3458-3467 s and 3676-3690 s)
- One thick, dark, near group (trunk + leaves + rock, 400-900 px wide) crosses at the 1.0 plane. Behind it the far planes of the old
  place end and those of the new place begin. The nearest planes of both places overlap in the dark group.
- About 6-7 s from "first new thing seen" to "old thing gone"; pan speed does not change during it.
- The new place's sky is simply its own painted layer behind the group; nothing cross-fades.
- A 598.5-601.5 s, wipe by a bank of cloud: front edge crosses at a **constant** ~1500 px/s (1.26 s), full cover for 0.6 s, back edge
  leaves in ~1.1 s. The old shot keeps living under it and the new one is already in motion when uncovered.
- City rising (B 3684-3700 s): as the camera tilts up, each new tower comes up from **below the frame edge or behind the one in
  front** on its own ease-out, then is carried down with the rest. Never by fading, never by growing out of clear ground.

**For us:** 01 to 02 can pass behind the depot's own door frame or gate; 02 to 03 behind the truck's box or the dock wall; 03 to 04 behind an
overpass or gantry; 04 to 05 by map zoom S-curve. Cover must be full for at least 0.4 s. On a phone the picture is only 619 units
wide, so a cover of 700+ units hides everything there and one of 2200+ is needed on desktop: compose both.

## 7. What moves in a hold (camera locked)
Share of the picture that changes from one frame to the next: canal with ship 3.1 %, bay with train 2.6 %, desert crowd 2.2 %,
valley 1.6 %, map 0.3 %. Everything else is **pixel-still**: trees, buildings, hills, water surface.
- **One** main mover: ship 60 px/s, train about 240 px/s on screen, both at perfectly constant speed.
- Clouds 20 px/s, all together, constant, in one direction. No shape change.
- 2-4 tiny ones: white boat dots creeping along the river (3-6 px/s), 8-10 small birds over ONE village, 4-5 glints that open and
  shut (~0.5 s each), palms with a barely visible sway, window or flame flicker. Clustered, not sprinkled.
- Flags: one wave per 1.0-1.1 s, travelling along the cloth, the pole fixed. Two flags are out of step.
- A hovering aircraft bobs 2-3 px and drifts 9 px/s.
- Diagrams in A sometimes freeze fully (82-100 % identical frames). Ours should not: keep the 1-3 %.

**For us:** budget per hold: 1 main mover + clouds + at most 3 small groups, changing 1-3 % of the picture. Water: a few glint strokes in
place, not a scrolling texture. Do not sway every tree. If an effect cannot be named ("what is that?"), it is noise.

## 8. How things enter
- **Already there** when the shot begins, and the pan or cut reveals them. This is the normal case for scenery and cast.
- **From behind something**: the train (B 3679.4 s) slides out from behind the mill. Its nose shows just as the pan is in its last 1.3 s of
  braking. The eye passes from the camera to the train with no dead time.
- **From outside the frame**, at speed: hand and drill in 0.25 s, then settle. Heavy things slower (section 4).
- Labels only: pill grows from a thin upright bar to about 20 % too wide in 0.2 s, holds, settles to width by 0.65 s. This springy move
  is used on **graphics, never on objects of the world**.
- Nothing in the world fades in or scales up from zero in the open.

**For us:** forklift comes out of an aisle or round a rack end; trucks through the gate or from behind the building; plane from off the top
or side. Any prop first visible in mid-frame at a time other than a cut is a bug (test: for every object, first visible frame
must be shot start, frame edge, or an occluder's edge).

## 9. Routes and pins on a map (A 184-196 s, 556-572 s)
- Order, about: canal line draws 0.3 s; its label pops at its end 0.2-0.3 s later; next route starts 0.3-0.4 s after that and draws in
  0.9 s; its label arrives as the tip arrives.
- First routes one by one, later short ones overlap (each starts when the last is ~70 % done). Five routes in 3.5 s.
- Dots on a route: one every **0.16 s**; the band runs 1-2 dots ahead, so the dots seem dropped by a moving tip.
- In the landscape version (A 198 s) the road draws at steady speed far to near, with dashes already in place; the pin rises from
  the finished line only after the tip has passed.
- When the map zooms, labels leave before the move and new ones are in place when it lands. Land and line only during the zoom.

**For us:** zoom lands, then 板橋, 志木, 入間 (0.35 s apart), then routes from the bases, 0.9-1.4 s each, starts 0.35 s apart, trucks set off
only when their road is complete. Vermilion tips lead. Then hold at least 3 s with only the trucks moving.

## 10. Rhythm
- A: shots 6.3 s median (quarter under 3.8 s, a tenth over 16 s).
- Inside a shot: lock 0.5-1 s, action, lock. One action at a time; the next begins in the landing tail of the previous (last
  20-30 %), not after a pause and not together.
- Same kind of thing repeated: 0.15 s apart (dots) to 0.35 s (places). Never all at once, never random.

## Build sheet for film 2 v2 (recommendation)
| scene | camera | main mover | hand-off |
|---|---|---|---|
| 01 | lock 0-3 s behind the headline; pan or push 2.5-4 s to the depot, straight brake | truck through the gate at constant speed, 1.5 s brake at the dock | through the door frame at full camera speed |
| 02 | arrives at speed, brakes 3 s; lock; then matches the box in 1.4 s | conveyor and box at one constant speed; forklift out of an aisle, eases 0.8 s | truck wall covers the frame at least 0.4 s |
| 03 | truck fixed in frame, world flows: near 300, road 170-280, city 60-110, Fuji 5-15 units/s | other vehicles +-20-40 units/s against ours | overpass or gantry covers |
| 04 | S-curve zoom out 2-2.4 s, then rest with 0.9 to 0 %/s tail over 3 s | routes, then trucks | S-curve zoom in 2-2.4 s |
| 05 | 4.5 s brake or tilt, then **locked** for the 40 s loop | bridge trucks constant speed; plane; one or two ships | loop |

## Checks worth writing
1. Camera lock: in a hold, difference of two frames 1 s apart must be 0 outside the listed movers.
2. Parallax: measured layer speed / camera speed is one constant per layer for the whole shot, including ramps.
3. Speed graph of the camera at 60 fps: no step larger than 5 % of peak from frame to frame except at a covered cut.
4. First-visible test of section 8, and movers' speed constant to 1 % while cruising.

## Limits
Speeds at fast zoom peaks were not readable (blocks move too far); the peak is inferred from both sides. Route and label times are
read from 6-12 frames per second sheets, so +-0.1 s. Small-mover speeds (dots, birds) are by eye. Transitions were only
looked at for their motion. Working scripts and sheets: `shots/v2/ref-motion/` (`lib.py`, `hist.py` = speeds per layer, `track.py`,
`zoom.py`, `slow.py` = is the camera locked, `fit.py` = fit a bezier); not in git.
