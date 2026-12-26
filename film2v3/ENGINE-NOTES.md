# Engine notes, film 2 version 3

Files: `stage.js` (drawing, kept drawings), `kit-core.js` (`K.C`, `K.M`), `film.js` (running order), `seams.js` (0 to 27.9 and 35 to 39), `player.js` (clock, baking, page), `css/hero.css`, `hero.html` (in the site's hero), `index.html` (bare; `?t=` or `?from=`).

## Baking
`F2W.push({ scene: "s2", fn: function () { ... } })`: one kept drawing per job, made ahead on a scratch canvas. It must ask for exactly the key **and scale** used later: one key at two scales is baked again in every picture. A drawing of a hand-over belongs to the scene that comes in. `to:` = after that moment the job is left out.
- The player bakes the scene on screen, then the next one from `AHEAD` on (03 from 10 s, on a phone 11.5; 04 from 22.6; 05 from 28.4), at most 4 ms per idle moment. Scene 03 is first seen at 16 to 17.5; an ultra-wide screen (4500 units and more) sees it from the first picture on, so there it belongs to the opening.
- Bitmaps of scenes that have left the picture go back two a picture.
- Drawings are baked 1.05 times as large as shown on a sharp screen (`E.art`; it was 1.12: no visible difference, 12 % less memory).
- `prime()` and `primePage()` show the graphics card every kind of fill, clip and fading layer under the first picture. A new kind that is first met while the film runs costs 10 to 30 ms: `dropped.mjs` names it.
- `perf.mjs` prints what was baked in a running picture. Each one is a missing job, or a piece asked for while it is outside the picture.

## The page over the film (player.js, hero.css)
- The words leave at 5 s (4.6 under 1860 wide). Stopped, or with the keyboard on a button, they come back, but never onto a name (`away()`); the moments are worked out for the present width in `moments()` from `K.M`. It holds one number of scene 03, `ROADSIGN` = `SIGN` in s3.js: change both.
- Wide pictures: with the words the two buttons go down to a row under the road, above the caption (`.low`, `--drop`), and stay there, playing or stopped, until 01 comes again. With the keyboard on them they have a white ring. A pointer resting on one holds it up until 7 s.
- Upright tablets and phones turned sideways: they rise to the top (`.rise`, `--lift`); on phones under 768 turned sideways they stand at the lower left on the map. Upright phones: they stay where they are, but on low ones (picture wider than 660 units: 360 x 640, 375 x 667, 390 x 664) they rise like on tablets, off Mt Fuji's summit, the Tower's tip and 新潟市方面.
- The dark band under the caption is navy (`--band` in hero.css), and half as strong while the picture rises without a caption (`.between`).
- Where a button lands: `land()`. 02 at 10 (10.5 upright tablet); 03 when the hill is gone and, on a wide picture, the road sign is whole (21.95 at 2160); 04 at 27.9; 05 at 39. Stills: `rest()`; 05 = 46.2 wide, 46.55 under 1900, 45.5 phone, 45.9 upright tablet: the whole aircraft between the words and the Tower, no truck cut by the edge, the ferry clear of the trucks. **If the take-off or the road trucks of 05 change, look for these again.**
- The pale patch behind the words: at most four colours in a gradient and no mask (each cost over 100 ms at 5 s). Weaker than in version 2; `contrast.mjs` has room to spare.

## Tools (`FILM=<folder>` runs them on another copy; views: `views.mjs` or `--view=1120x800`)
| command | what it does |
|---|---|
| `still.mjs`, `strip.sh`, `hero-shot.mjs [--paused]` | pictures: bare, several on a sheet, with the page over them |
| `stage-check.mjs [from] [to] [--view=]` | tagged things that appear, vanish, jump, collide, or cross a name |
| `overlay-check.mjs [--view=]` | words and buttons against names, signs and trucks, every .1 s, nine sizes, playing and stopped, 7 s in all |
| `check.mjs [loop same speed motion player device odd]` | loop of 05; same moment, same picture; pops of every patch; the player |
| `contrast.mjs [--view=]` | words, buttons, caption against what is behind them |
| `perf.mjs phone 4`, `perf.mjs site 1` | the real player in real time, per scene; run it alone |
| `dropped.mjs phone 4 0 40` | pictures the browser dropped, programs made while it ran |
| `record.mjs` | the film as a video |

`check.mjs motion` finds single patches that change much from one picture to the next. A fast edge (a cloud at 26.4, a truck's edge at 15.7) shows there too: look at the two pictures before changing anything.

## Rules that cost time when broken
- Every picture must paint every point. Where two layers meet between two pixels the picture before shines through (`check.mjs same` finds it): the journey lays a plain ground under the kerb first.
- No state between pictures, no `ctx.filter`, no `shadowBlur`.
- At most 6 million pixels in the picture (`sharp`, `top`); a screen that cannot keep up gets fewer pixels, never fewer pictures.
- For the site: all scripts of `hero.html` in this order as one file; `whole()` shows the plain sky with words and links if anything is missing.
