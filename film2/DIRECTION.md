# Film 2: "One box, one day" (the second, complete remake; Opus 5.6; started 2026-12-25)

The owner's go, 2026-12-25: test whether Opus 5.6 "can build a complete 2d animation sequences, where the flow of
the scenes should be similar to what we made, but in even better quality and scene / sequences with maybe a
different camera angels and transitions and such … way better / innovative and fit for a corporate hero section …
make sure everything is smooth and with good clean and detailed designs." References: the two Kurzgesagt films in
`reference/kurzgesagt/` (sheets in `s/`; look at s/f1.png, s/a1.jpg, s/m1.jpg, s/m2.jpg, s/b3.jpg first). STUDY ONLY: nothing
traced, none of their characters. `round2/` (the finished first remake) is not touched. This film lives in `film2/`.

**This file overrides the older look rules** (`STYLE.md`, "the film is FLAT 2D", the one-blue `DAY` palette, camera path,
timings) FOR FILM 2 ONLY. Still binding: company facts, 三豊運輸 lettering, no people/faces, no other brands, no
readable plates, no removed services (refrigerated etc.), no captions or titles in the art, the site is read-only.

## Why the present film looks modest beside the references
One straight side view for every shot; one blue for everything; subjects small; nothing in the foreground; shade is
grey-blue; scenes are the same distance from the camera.

## What the references do (seen in the frames)
1. Every shot has a different ANGLE: high three-quarter aerials with a road or river winding to the horizon, cutaways,
   straight-down maps, close-ups.
2. Full colour with one key per scene (mint sky + deep green + magenta). Shade SHIFTS HUE (green to teal, orange to
   crimson, blue to violet); never grey, never black. No outlines: edges come from value and a thin lit rim.
3. Three clear planes: big dark saturated foreground shapes at the frame's edge, bright middle with the subject, pale
   cool ridges far away. The far things are flat silhouettes; near things have 3 to 4 tones.
4. Detail is REPEATED SMALL SHAPES in clusters (bushes, canopies, roofs, ripples), varied in size, never even rows.
5. Clouds: piled round tops on dead-flat bases, plus short round-ended streaks; 2 tones, sky colour in the shade.
6. The camera always drifts (slow push or pan with parallax); routes draw on; small loops everywhere; pop-ins overshoot a little.
7. Maps: saturated land, soft lighter patches, a glowing halo along the coast, small wave marks.

## The idea (what is new)
**One unbroken shot that follows one box through one working day.** A box with vermilion tape. Every scene change is a
physical camera move THROUGH something, never a fade: through the dock door, through the truck's closing doors, up
through the clouds, down into the bay. The light goes from fresh morning to a golden late afternoon (daylight
throughout: the owner has rejected night and blue hour).

| # | Site name | Shot | Key | Way out |
|---|---|---|---|---|
| 01 | 入荷 | High three-quarter aerial, morning. Green outskirts, a river, low hills, Fuji far off; a road winds to the Sanpou logistics centre on the RIGHT; trucks arrive along the road. Dark foliage frames the bottom corners. The left 45 % is quiet sky and land for the headline | mint/peach sky, deep green, white + vermilion building | push in to the centre, through the open dock door |
| 02 | 積込 | Inside, a wide cutaway: tall racking in deep rows, shafts of light from the roof, conveyors on two levels, paper rolls, a forklift at work. The camera travels with THE box along the conveyor; it is scanned, sorted, and rolls into the open back of a truck | deep blue-violet interior, warm light, vermilion tape | the truck's rear doors close and fill the frame with the white doors + 三豊運輸 |
| 03 | 輸送 | The doors ARE the truck ahead: the camera falls back behind it on the expressway, real perspective, road rushing under us, gantry signs (新潟 前橋 / 板橋 出口) passing overhead, trees and towns either side, Fuji ahead | bright noon blue, greens, sign green | the camera cranes up: road and trucks shrink, up through the clouds |
| 04 | 配送ネットワーク | Clouds part over the real map (JRMAP) from above: rich land, halo coast, waves, cloud shadows. Vermilion routes draw out from 板橋; small trucks run them; pins for 板橋・志木・入間 and prefecture names | turquoise sea, warm green land, vermilion routes | dive on Tokyo Bay through cloud |
| 05 | 地域とともに | Tokyo across the bay in golden light: Tokyo Tower, the skyline in layers, a white suspension bridge with Sanpou trucks crossing, water with reflections, boats, a plane, Fuji and a big low sun. Foreground greenery and a rooftop frame it. Loops for ever | gold/coral sky, violet-blue shade, teal water | loop; or back to 01 |

## How it is made
- Live Canvas 2D, own code, no libraries, no third-party requests. One picture = a pure function of time `t` (seconds), so
  it can be scrubbed, tested and recorded exactly. `film2/index.html?t=12.3` draws one still; without it, it plays.
- `engine.js`: easing, seeded random, colour mixing, sprite cache (static drawings are drawn once into bitmaps, then
  only moved), a pinhole camera `cam3` (x,y,z,yaw,pitch,fov) with `project`, faces drawn THROUGH the projection point by
  point (so a truck, a box or a building can be seen from any angle and still be flat vector art), lettering as
  outlines (`glyphs.js`, from Noto Sans JP Bold, OFL).
- Framing: the canvas fills the hero at any shape; every scene states its focus for wide and for tall screens, so a phone
  gets its own composition instead of a crop.
- Budget: 60 fps on a phone at 4x slowed CPU as measured for round 2; DPR capped at 2.
- The site's overlay (copy, buttons, dark band) stays as it is; headline in navy over scene 01's quiet left.

## Quality gate for every shot, before motion
Look at the still at 1920x1080, 1440x720 and 390x680 and ask: would this pass as a frame of the reference? Silhouettes
clear at thumbnail size; no empty flat area bigger than a quarter of the frame without a gradient or texture shapes;
nothing thinner than 2 px; nothing floating; perspective agrees between objects.
