# Notes from the engineer

Label: engineer. The version 2 player, hero page, CSS, baking order and tools are built. I tested them on the grey film in a scratch copy, `shots/v2/engineer/` (ignored by git), at desktop and phone, contrast also on a tablet.

Run against the real `film2v2/`, only the player check has been done (desktop size). It passes except for the 404s of `s1..s5.js` and `seams.js`, which did not exist yet. Nothing is committed.

## Files (all in film2v2/)
- **`js/player.js`**: behaves as version 1, with your landings, still moments and `COPY` = 5.0.
  - `START` and `LEN` come from `F2T`, except the last bar. It fills in 18 s as on the site, because `F2T` gives no end for the finale.
  - Reduced motion rests on the finale at 48 s, as on the site and in version 1.
  - It also fixes three version 1 faults: a blank frame when the sharpness dropped, the clock running while the hero was scrolled out of view, and white text on white when hovering お問い合わせ.
- **`hero.html`**: same script order as `index.html`, then `player.js`.
- **`css/hero.css`**: the button is solid white. Paused on an upright tablet, the caption measured 3.66 where 4.5 is needed; the pale patch now stops higher and it passes.
- **`js/film.js`**: one small addition, `Film2.on`, the list of scenes in the current picture. The player reads it.
- **`tools/`**: `check`, `perf`, `profile`, `contrast`, `hero-shot`, `record`. Set `FILM=<folder>` to run any of them on another copy.

## Baking order, for the scene and hand-over artists
`F2W.push({ scene: "s2", fn: function () { ... } })`
- `scene` is a string, `"s1"` to `"s5"`. A drawing used in a hand-over belongs to the scene that comes in.
- `fn` makes one drawing, by `E.art` or by calling the kit function. What it draws goes to a scratch canvas.
- It must ask for exactly the key and scale used later. One key at two scales is baked again on every frame.
- `fn` may run several times.

How the player uses it:
- It bakes the present scene, then the next, one job per idle moment.
- A scene still leaving the picture keeps its bitmaps, and the next scene waits until it is out. So never more than two scenes' drawings are held, apart from anything drawn before its turn.
- On a click, the buttons, bar and caption answer at once. The old picture stands until the new scene is baked, then fades.
- In the grey test nothing was baked while the film ran.

## Tools
| command | what it does |
|---|---|
| `check.mjs [loop same speed motion player] [--view=site\|phone] [--from --to]` | About 15 s for everything on the grey film. `motion` looks at every 45-unit patch at 60 fps, so it finds small pops and prints time and place. `speed` needs `E.tag` "move" tags with ids that stay the same across 39 and 79. |
| `perf.mjs phone 4 --from= --to=` | Real time. Prints fps, script ms, image draws, MB, anything baked while playing, and bitmaps over 4096 wide, beside the limits. |
| `contrast.mjs [--view=]` | Desktop, phone and tablet, playing and paused, 24 s. |
| `hero-shot.mjs <dir> <t,t> [--view=site\|short\|big\|phone\|tablet] [--paused]` | Stills with the overlay on. |
| `record.mjs <out> --from=0 --to=12 [--view=]` | Records one piece into `shots/v2/rec-<view>/`. `record.mjs <out> --join` then makes the film and refuses if a piece is missing. Empty that folder before a new recording. |

`loop`, `same`, `speed`, `player` and `contrast` all pass on the grey film. `motion` fails there on real pops in the grey boxes and my test bitmaps, on one or two marginal single patches (20.55 s), and because grey holds do not move.

## Change needed in `stage.js` (one line in `E.art`; I did not touch it)
Now:
`var res = Math.max(.25, V.k * (scale || 1) * (V.k > 1 ? 1.12 : 1.4)), s = sprites[key];`
Should be:
`var bk = V.bk || V.k, res = Math.max(.25, bk * (scale || 1) * (bk > 1 ? 1.12 : 1.4)), s = sprites[key];`

The player already sets `V.bk`. Without this line, each time a slow phone drops its sharpness every drawing in view is baked again in one frame, which is a hitch. With it nothing is baked again. I have not tested the changed line. Without it everything still works.

## Faults in DIRECTION.md, found by the checks
1. **36.1 s, the gulls and pier feet pop in.** At 36.1 the top of the frame is already world y 1500 (scene 05 is 1500 up). The gulls at y 1500 to 2050 and the last 20 units of the piers (they end at 1520) are therefore inside the frame the moment they are first drawn. Three ways out:
   - put the gulls above y 1450 and end the piers by 1500;
   - fly the gulls in over an edge;
   - have them on the sea from the start of the slide, coming in with it.
2. **10.4 s on desktop, the landing of button 2: truck 1 stands right behind the two buttons.** The direction forbids this ("No truck may stop behind the buttons").
3. **20.5 s, the landing of button 3: the hall's end wall may still be in view**, since it leaves between 20.5 and 22. If scene 02 is drawn then, a click on 03 has to bake its drawings in the first frame, under the held picture. Scene 02 should not be drawn at all once the wall is past the left edge.

## Changes of round 4 (player.js, stage.js, hero.css, tools)
- **The clock starts when the picture is ready.** The first picture is held until seven frames have arrived in time (0.5 to 0.8 s on a processor 4x slower, 1.2 s at the most); 6.8 and 8.2 are drawn once under it.
  A long frame moves the clock by .05 s at most. Before, the first truck jumped in the first half second; now 8 runs of 8 have no long frame after the start.
- **Landings** (`F2Player.land` gives them for the present width, `F2Player.still` the stills; the present numbers and reasons are above `land()` in player.js and in CHANGES-player.md). Button 02: 10.4 on a phone, 11.1 on an upright tablet, 12 wide (12.2 under 2000), 10.4 over 3100. Button 03: 20.6 upright, before the sign comes; wide 22.4, plus `(2160 - W) / 544`
  under 2160, so that the sign always stands whole (22.85 is not enough at 1801 and less). If the sign or `F2T.s3` moves, measure again when the sign is whole and when the hall is gone.
- **Next scene's drawings (`AHEAD`)**: 11.6 (10.5 on wide pictures, which see scene 03 from 13.05 at 2160 and from 11.25 at 3372), 22.6, 28.4. A desktop makes them while the last scene is still going out; a phone waits.
- **Bitmaps are given back two a picture** (`E.drop(keep, most)`): all at once they held the landing on scene 03 for 40 to 58 ms on a phone.
- **The pale patch behind the words has its own shape and no mask** (hero.css). Two things held the picture for 120 to 140 ms when the words leave at 5 s: a mask made of three gradients, and a
  CSS gradient with five colours. Keep to four. The site's second wash (`.hc-scrim-sign`) is off on wide screens.
- **E.tag** cuts a tag at the wall of a hand-over; **stage-check** accepts a mover that ends as a sliver, at such a wall, or just outside the frame. It still finds a real pop (tried). `FILM=<folder>` works for still and stage-check too;
  contrast and hero-shot take a size, `--view=1120x800`.

## Round 5 (player.js, hero.css, perf.mjs)
- **Never more than 6 million pixels in the picture** (`top` in player.js): a 5K screen ran at 7 to 15 frames a second for the first 1.5 s of a run, until the sharpness had stepped down. Now 120 from the start, at 1.69.
- **perf.mjs** starts 1.5 s before `--from` and counts from `--from` on. The 100 to 200 ms frames it used to show there were its own jump. After a real click the film is held under the old picture until it runs in time
  (measured on all five buttons: 45 to 100 ms on a desktop, at most .27 s on a phone with a processor 4x slower), so no viewer sees one. `perf.mjs big` = 2560 x 1440.
- **Images a picture:** 40 at 2160 wide, 46 at 2400, 55 at 3372. That is fine: script stays under 1 ms and the film at the screen's own rate even at 55. The guide is now 44 on a desktop, 60 on a very wide one, 30 on a phone.
- **The pale patch goes with the words** over 1440 wide (it lay left of them, over the valley). **Buttons are 166 wide on small landscape tablets**, clear of the name on the box and on the truck.
