# Changes to the player and the hero's layout (js/player.js, css/hero.css, tools)

## Round 6 (2026-12-26): the independent check
- **The words and buttons hang from the buttons' lower edge** on wide pictures (`bottom: 33.2%` = 721 units on every screen; it was the middle at 45 %, which put them at 723 to 834). They now end where the trucks' roofs
  begin (719), so the name on the trucks stays whole at 8.8 to 9.1 s and through the whole finale (a graze at 9.2 to 9.9). Low screens: smaller gaps, and buttons of 44 or 40 px, so that they do not climb into the office's sign.
- **The pale patches hang from the same line, in pixels like the words.** The one behind the small copy ends above the trucks' roofs: the name on the arriving truck no longer turns grey.
- **Landscape tablets (768 to 1099)** have the two patches of the wide picture (the second a little stronger) and no second wash: the small copy is readable over the village, and the truck, the sign and the map keep their
  colours when the film is stopped. **A phone turned sideways** has one patch, behind the headline.
- **Landings and stills by width** (`land(i)`, `rest(i)`): 02 lands at 12 on wide pictures (12.2 under 2000, 10.4 over 3100), 11.1 on upright tablets, 10.4 on phones; its still is the same moment on wide pictures, 11.5 over 2500,
  14.6 upright. The still of 03 is the landing's own moment: 22.4 on wide pictures (at 23 the sign's post grew out of the cab), 20.6 upright, before the sign comes (on a tablet it now stands high, where the words are when the film is stopped). If the sign, truck 2 or truck 3 move in time, look at these again.
- **Stopped while the camera walks past the office (6.3 to 8.8 s, wide pictures), the words stay away** (`no-copy`), also with the keyboard on the buttons: they used to lie over the company's name. The buttons stay.
- **A second click during the fade** keeps the mixture that is on screen (a jump of 40 levels before, under 1 now).
- **Pause leaves the bar and its truck where they are.** Only a chosen still fills its stretch.
- **Sharpness follows the screen** (page zoom, another monitor), and **"reduce motion" works when it is switched while the page is open**; switched off, the film goes on if it was running. A chosen still is chosen again when the frame changes its shape.
- **check.mjs player** tests all of this; **contrast.mjs** also stops at 6.2 to 8.9, 11.5, 12 and 16.4 and leaves out words that are not shown.

## Round 7 (2026-12-26)
- **Upright tablets:** the block stands 28 px higher and the small copy runs over two wide lines, so the buttons end at 351 of 820 (they ended at 417): truck 3's name (12.5) and the scan hood (10.4) stand free, and stopped on the
  map 新潟市方面 (276 to 293) lies between the words and the buttons instead of under them. The patch is in pixels and ends with the words; the second wash, which paled the whole map from 1000 px on, is gone here too.
- **The first picture comes first.** Fills, map outlines and the way into the hall (`warm`) are made ready under it, one a frame, before the film sets off; they used to be made before it. First picture on a slowed phone at
  .75 s (1.1 to 1.6 before), on a desktop at .72 (.85), its longest frame 300 to 390 ms (490); the rest is the browser's own first use of the graphics card, and nothing moves in it. A click in that time does what is left at once (`settle`).
- **Ultra-wide pictures:** button 02 lands at 10.4 only over 4000 units, where truck 1 stands outside with its whole name (from 3100 on it used to land there too, on half a truck: a 2560 x 1440 screen); its still is 11.5 from 2500 to 3700,
  else the landing's moment. Button 03 lands .11 later over 4400, when the end wall's canopy is out.
- **At 1024 x 768** the shorter hold of scene 02 leaves both buttons right: 02 at 12.2 has the forklift, truck 3, the box and truck 2 whole, 03 at 23.06 the whole sign, the hall gone.
- **tools/views.mjs is the one list of frames for all tools** (still, strip, hero-shot, stage-check, check, contrast): wide, site, short, land (1024 x 768), tablet, phone, big (2560 x 1440), low (2560 x 940), ultra (3440 x 1440),
  most (3440 x 918, 5062 units, the widest there is), or 1120x800. The hero is at most 820 px high, so `ultra` is 4531 units wide. `W=1700 sh strip.sh ...` makes wider tiles. perf.mjs tells the standing first picture apart from the film.
- **Seen at those widths and left to seams.js:** the cloud bank of the rise is drawn 4200 units wide; at `ultra` and `most` it ends inside the picture at 26.2 to 27.2.

## Round 8 (2026-12-26): the second independent check
- **The keyboard brings the words back, a mouse or a finger does not** (`:focus-visible` in hero.css instead of `:focus-within`). A clicked button keeps the focus, also after the browser's Back: the headline and the full patch
  then lay over the running film for ever. The site's and round2's own rules are outweighed, not edited. Each frame shape now gives two patches, `--patch-faint` and `--patch-full`; two rules choose between them (same gradients as before).
- **Upright tablets: the two buttons rise into the sky when the words have gone** (24 px from the top; the distance `--lift` is measured by player.js). Mt Fuji's snow, the hall's clock and the road sign stand free. They move
  only when no word can be read: up after the words, down before them; at once for the keyboard; never with reduced motion; a press does not move them.
- **Paused on the map (26.4, when its first name comes out of the clouds, to 36.3 s, wide pictures) the words stay away**, as at the office (`AWAY`): they lay on 新潟市方面 and 群馬.
- **Stills:** 01 is 4.0 and 05 is 57 on wide pictures (4.9 cut the truck's name at 1024, 48 had the plane behind the headline); upright ones as before. If the first truck, the plane or the bridge's trucks move in time, look again.
- **A phone turned sideways has its own dark band:** the site's began at one hard line there, across the map and the bridge.
- **A reset of the graphics card** (driver update, crash, waking up): all kept drawings are made again (`renew`), and once more .3 s later. The hero used to lose the city, or to stay black when paused. A paused picture is also drawn again
  when the page comes back into view.
- **Sharpness goes down only if that helps** (`sharpness`): the gap between pictures is measured before and after a step; if two steps do not make it 15 % shorter, the pixels come back and stay until the size changes.
  A phone in battery saving (30 pictures a second whatever is drawn) used to end at a quarter of its pixels.
- **check.mjs:** `player` also tests the clicked link, the Tab key and the words on the map; the new `device` resets a real graphics card (playing and paused) and holds a phone at 30 pictures a second. **contrast.mjs** also stops at 4 and 57.

## Round 9 (2026-12-26): the camera sets off earlier in scene 01
- **Words and buttons leave together, before the office reaches them:** at 5 s, at 4.6 under 1860 units (`soon`), and from that moment to 8.8 the words stay away when the film is stopped too (`AWAY[0]` was 6.3 to 8.8; the small copy meets the
  sign at 5.35 at the earliest, at 4.8 at 1024 x 768). Measured on 19 window sizes.
- **The two buttons keep off the office** (`at-office`, wide pictures): away while the film plays past it, back at 8.8. A pointer on them or the keyboard keeps them. Stopped there, they stand in the headline's place in the open sky.
  On a phone turned sideways they used to lie on 三豊運輸 from 6 to 8 s.
- **Upright phones with a low picture (over 850 units wide, 375 x 553) let the buttons rise like the tablets** (`.rise`, set by player.js; `--lift` is now the way to the headline's place): 新潟市方面, Mt Fuji's snow and the top of the Tower stand free.
  Stopped on the map the words stay away there and the buttons stay at the top, also in the still of 04.
- **Still of 02 on upright pictures: 14.87** (was 14.6: rear door half way down).
- **Landscape windows of 768 to 999:** the small copy is 15 px in lines of 24 characters. At 18 px its second line lay on the office's wall and roof for the whole opening.
- **check.mjs player** follows the buttons past the sign (stopped and playing); **contrast.mjs** stops at 4.55, 4.95 and 14.87 and leaves out buttons that are not shown.

## Round 10 (2026-12-26): the third independent check
- **Phones turned sideways (667 x 375 to 1099 wide, up to 500 high): the two buttons stand at the top once the words have gone** (`.rise`, 6 px from the top, 44 px high; `lift()` in player.js). Under the words they lay on 三豊運輸 on truck 3 from
  12.6 to 17 s. Not at the headline's own height: there the white one hid Mt Fuji's summit. They come back at the top after the office, so nobody sees them travel; when the film is stopped with the words, they go down first, then the words come.
- **The buttons come back at 9.75** (`AWAY[0]`, was 8.8): the first truck's name slid under them from 8.9 to 9.6. Free at every size from 1024 x 768 to 3440 x 1440.
- **Two more stretches without words when the film is stopped** (`AWAY`, wide pictures): 12.4 to 19.4 (the name on truck 3, then the hall's end wall) and from 23.6 on (the road sign; joined to the map's stretch, which ends at 36.3 as before). The stills of
  02 (10.4 to 12.2) and 03 (22.4 to 23.4) lie outside and keep their words. If truck 3 or the sign move in time, look again.
- **Upright tablets: the words stay away from 23.6 to 36.3 too, also in the still of 04**: 新潟市方面 stood half washed out between the small copy and the button.
- **Browsers without canvas roundRect** (Safari / iOS 15 and older, Firefox before 112, Chrome before 99) get one at the top of stage.js. **And if the film cannot be drawn at all** (`paint()` in player.js), the canvases, the dark band, the caption and
  the scene buttons go, and the site's pale sky stands with the words and the two links (`.no-film`): it used to be a half black hero.
- **Small phones turned sideways have their own patch:** the line under the headline stood on Mt Fuji at 2.3 : 1 when stopped, now 6.2.
- **check.mjs:** `player` stops at 18 moments for the words and also watches the first truck's name under the buttons; the new `odd` runs three sideways phones against every name in the film, a browser without roundRect, and one that cannot draw.
  **contrast.mjs** also stops at 9.7, 9.9, 12.35, 19.5, 20.6, 23.5 and 25.3.

## Round 11 (2026-12-26): the return of the words and buttons, measured again
- **`check.mjs player` and `player.js` agree on 9.75** (`AWAY[0]`; the test that was reported as failing at 9.2 expected them back earlier; its moments had been brought to 9.75 by the time this was looked at). 9.75 stands: with today's scene 01 the first truck's name lies where the buttons stand from 9.35 to 9.55
  (1366 x 768, 1280 x 720), so back at 9.2 would be too early. No failures at site, short, land, tablet and phone. No code changed in this round.

## Round 12 (2026-12-26): five faults from the independent check
- **Upright tablets, finale:** the small copy runs over three narrower lines there only (`.on-bay`, set by player.js in scene 05): they end near x 450, left of Tokyo Tower's mast, which used to rise through both lines. The block keeps its
  height, so the buttons stand at exactly the same place (offsetTop 275 in every scene). Its still is 45 (`rest(4)`, upright and over 800 units): nothing on the bridge and no boat is cut there; 48 had half a boat at the left edge.
- **Still of 02 from 2500 to 3700 units: 11.3** (was 11.5: a splinter of the expressway stood behind the end wall). **Still of 05 over 4000 units: 57.7** (was 57: a truck and its name were cut at the left edge). If the trucks, the plane or the
  box move in time, look again.
- **Small phones turned sideways (up to 767 wide):** caption, bar and pause button in one row, with a short dark band, as from 768 on. The bar used to lie across the road, and its little truck drove in the traffic. Up to 650 wide the
  two buttons are tighter: at 568 x 320 the white one covered 新潟 of 新潟市方面 on the map and the edge of the office's sign.
- **A film that did not load whole is not started** (`whole()` at the top of player.js: one name out of every file): the pale sky stands with the words and the links from the first moment. One missing file used to leave ten seconds of an empty
  slab. **For the integration into the site: ship the film as ONE file**, so that it is there whole or not at all (not done here).
- **Tools.** `check.mjs odd` adds 568 x 320, follows the bar against everything that drives, and blocks each of the 18 files in turn; `device` loads the page again when the server refused a file; the clicked link's place is measured on the page, not in the window.
  `perf.mjs` asks the player whether the film is whole. **contrast.mjs looks at the whole page**: on phones turned sideways the captions lie below the window and had never been measured (they were 4.2 : 1 inside the clouds; now 5.6), and it stops at 11.3, 45 and 57.7.

## Round 13 (2026-12-26): a comment
- **`AHEAD` in player.js** said that scene 03 is first seen through "door 7". The door is number 9 now, and what lies in it is scene 02's own country, so the comment says that and names the end wall alone.
  Its moments were measured again and still hold (16.4 upright, 13.05 at 2160 wide, 11.25 at 3372). No code changed.

## Round 14 (2026-12-26): speed measured again, over the whole film
- **Every scene runs at the screen's own rate** (105 pictures a second here) on a phone with the processor 4x slower and on a desktop at 1x and 4x; no gap over 10 ms once the film runs. The new `tools/dropped.mjs` asks the browser which
  pictures it really dropped: 0 of 4203 from 0 to 40 s, on both. The graphics card in this computer is fast; what a weak one would have to do is small (each point is painted about 2 to 4 times a picture), and with no graphics card at all
  the phone's picture still takes 4 to 13 ms.
- **Three hitches that perf.mjs could not see are gone** (`dropped.mjs` found them). The words leaving at 5 s asked the card for two new programs (20 and 8 ms on this computer, two pictures dropped): two layers as good as clear now ask for them under the
  first picture (`primePage`). A kept drawing cut by a clip asked for one at 6.9 (desktop) or 12.8 (phone), 27 ms: now in `prime`. The glow round the evening sun was worked out in one go at 28.7 (11 ms on a desktop, 30 on a slow phone,
  two pictures dropped): now in six steps (`glowRows` in s5.js), the same pixels.
- **A click on a scene button:** the film runs again after 10 to 40 ms on a desktop, 30 to 110 ms on a slow phone, under the old picture; no long frame after that.
- **perf.mjs** prints the median gap and counts from 17 ms.
