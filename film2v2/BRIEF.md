# Film 2, version 2: the same film as true layered 2D

Every agent working on this reads this file first. Started 2026-12-25.

## The owner's verdict on version 1 (`film2/`, recordings `films/film2-1.mp4`, `films/film2-1-phone.mp4`)
His words: "good looking, but there are several erros / glitches and inconsistencies that is present in the vid, like the
overall city designs (tokyo tower not being polished and detailed like what we had before) and elements like forklift
appearing from thin air in the ware house, boxes and other elements overlapping other elements. Background unpolished
and seems like it is tracking the pov of the camera rather than an actual background. and many more regarding quality
and consistencies / overlapping, etc. Also the animation looks pretty 3d ish with lack in quality. I want it to look
more polihed and clean and consistent with 2d animation. … Above direction itself is fine but the one you made now
needs heavy refinements. You can also check references from the same youtube channel and other sources as well."
He also asked for: absolute certainty about quality, smoothness, design, scene transitions, and "whether it is
appropriate for a corporate logistics website".

## What stays (the direction he accepted)
Five scenes, in order: 01 入荷 (countryside with the Sanpou logistics centre, Mt Fuji, trucks arriving), 02 積込 (inside:
racking, conveyor, forklift, one 三豊運輸 box with vermilion tape followed into a truck), 03 輸送 (expressway, Sanpou
trucks, signs, Fuji), 04 配送ネットワーク (the map: three bases, vermilion routes, small trucks), 05 地域とともに (Tokyo Bay:
Tokyo Tower, skyline, bridge with Sanpou trucks, Fuji, plane, a perfect loop). One continuous film: every scene
change is a move THROUGH something, never a plain fade. Rich colour, one key per scene. The site's overlay (headline,
buttons, caption, progress bar) is unchanged.

## The cause, and the decision
Version 1 is a 3D pinhole camera flying through faces. That is why it looks 3D, why backgrounds slide with the view,
why things pop in at the edge of the view and why objects sort in front of each other wrongly. Version 2 has
**NO 3D CAMERA AND NO PROJECTION.** It is made the way 2D animation is made:

1. **A shot is a stack of flat painted layers** (sky, far, middle, subject, near) that belong to one wide drawn world. The
   camera only pans, and zooms a little. Each layer has ONE fixed parallax factor for the whole shot. The far
   background is a place, not something that follows the viewer.
2. **Every object is an illustration drawn from one fixed view** (straight elevation, or one drawn three-quarter view kept by
   the whole shot). It moves by sliding, growing, or its own parts turning (wheels, forks, doors). It never rotates in
   space and its proportions never warp. Within one shot everything shares the same view and the same light.
3. **Nothing appears from nowhere.** Everything is on stage from the first frame of its shot, or enters from outside the
   frame, or comes out of a door or from behind something. Nothing pops, fades in, or disappears in view.
4. **Everything has a place.** Named things (the company name, the Tower, Fuji's peak, the followed box, the depot) are
   never crossed by another object. Paths of moving things are planned so they never run through each other: each lane,
   aisle, belt and flight path has its own depth slot. Things touch the ground they stand on, with a contact shadow.
5. **One cast, one hand.** The same truck, building kit, tree kit, cloud kit, line weight, corner radius, palette and window
   rhythm in every scene. A truck is the same drawing everywhere at different sizes.
6. **Detail at the level of the best frames of `round2/`** (the present film: Tokyo Tower with its lattice, decks and arch, the
   building kit, the depot, the airliner) or better, in the reference films' colour and light. Study
   `films/remake-6.mp4` at 44 s: that Tower is the floor, not the ceiling.
7. **Motion as in good 2D animation**: long eased camera moves that settle softly, things with weight, overlapping action,
   quiet ambient loops in every hold. 60 fps. No springy interface-style bounces.

## Still binding (company and owner rules)
- Name 三豊運輸 only (never 株式会社, never 三豊運送); horizontal and centred on the face it is on, readable on a phone, never
  crossed, never mirrored. Lettering outlines are in `film2/js/glyphs.js`.
- Must not draw or imply: refrigerated trucks, food, paper slitting, Gマーク, dashcams, same-day delivery, other companies'
  names or logos, readable number plates, people or faces, data cards or titles inside the art. Copy is never changed.
- Real facts in the map: `JRMAP` (`film2/js/map-data.js`), bases 板橋本社・倉庫, 志木営業所, 入間営業所; area 関東1都6県 and 新潟市方面.
- Vermilion is scarce: the brand stripe, the tape, the routes, the Tower. On the map vermilion means ROUTE.
- Daylight throughout. Golden late light is allowed in scene 05; no night, no blue hour, no dark cyber look. The deep
  indigo warehouse of version 1 is allowed to become lighter and friendlier; it must not read as a night club.
- Clouds stay in the sky, natural shapes, never sunk behind roofs. No faint stripes or dust that read as noise.
- Things go where they point. The sun, the Tower and the name are never crossed by streaks or birds in an ugly way.
- Reference material (`reference/`) is study only: take the grammar, never copy a design, a character or a frame. It is
  never committed. `sanpou-site-v2`, `original/`, `round2/` and `film2/` are READ ONLY.
- No new libraries. Plain JavaScript and Canvas 2D (or SVG drawn into sprites). Nothing loaded from outside.
- The repository is public: no private details in any file.

## Framing facts
- The picture is always 1080 units high; width follows the hero (desktop 1440x720 = 2160 x 1080 units; phone 390x680
  = 619 x 1080 units). A phone gets its own framing of the same world: the subject must be readable in that narrow strip.
- The site's overlay, desktop: headline block over the left 45 % of scene 01's first 6 s; two buttons at about x 180-800,
  y 670-740 units; a dark band over the bottom ~200 units with the caption at the left and the progress bar at the right.
  Phone: copy at the top ~45 % during the first 6 s, buttons under it, caption band at the bottom.
  See `film2/hero.html` running at http://127.0.0.1:8791/film2/hero.html (server is up; do not start another).
- Present running order: 0 / 8.4 / 17 / 26.6 / 35.8 s, then a finale that repeats exactly every 40 s.

## Tools
- Study frames: `ffmpeg -v error -ss <s> -i <file> -frames:v 1 out.png`; contact sheets with `-vf "fps=N,scale=640:-1,tile=6x4"`.
  Reference films: `reference/kurzgesagt/h3DCdWyb0cc.mp4` (13 min, a megaproject: water, cities, engineering) and
  `KNwMiydCYA4.mp4` (63 min, human history); both 1080p60. Put scratch images in `shots/v2/<your label>/` (ignored by git).
- Drive a page: Playwright through `tools/pw.mjs` (`import { launch, BASE } from "../../tools/pw.mjs"`), Chrome channel. Close your
  browser when done; never kill processes that are not yours. Keep each command under about a minute.
