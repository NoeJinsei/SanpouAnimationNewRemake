# Scene 05: where the drawing differs from DIRECTION.md, and why

- **Everything on the open water slides in with the map.** From 35.0 the gulls, piers, marks and water patches move with the map's own slide
  (35.0 to 37.0, map x 832 to the frame's left edge) and its rise. Nothing appears at 36.1. Whatever would cross the frame's left edge at rest is left out
  for good (`edge()`), so nothing lies on the land and nothing is switched on at 37.0. Piers end at y 1480 (was 1520). `S.s5` reads the
  place where the map's sea ends from `S.s4.map.seaEnd` (832), so the map and the open water slide as one sheet. Its open water may be drawn at any earlier time (`S.s5.water`):
  pictures wider than 2328 see a strip of it beside the map from 26.6 on, and it moves there too.
- **The city, quay, bridge and the far shore with its town take the full rise (factor 1), not .97 and .94.** They all stand on the quay or in the same water; with a rise of its own
  the far town sank behind the bridge while the picture came down, and sky showed under the deck.
- **The sky's colours come down too (.92).** With a sky that stands still the city rises in front of flat blue and the gold arrives behind it late.
- **Sun** r 56 with a ring of 84 (was 46), same place. A path of light on the water under it, before and in front of the deck.
- **Clouds**: every cloud is either out of the frame or at least 40 % in it at 1943, 2160, 2529, 2700 and 3372, over its whole sway. Wide: three of the kit's at x -50, 1930
  and 1322, three large pale ones (mixed toward the sky's colour) at -650 (only on 3372), 528 (30 clear of the sun's ring) and 2176. Upright: two above the buttons, one low at the left;
  nothing white behind the buttons. The Tower's sky stays empty.
- **The far bridge** stands at x 238 and 566 (was -350 to 450), so that the sun and its path lie in the middle of its span. Low far hills under the far town and behind the park.
- **Mt Fuji's foot** takes on the warm colour of the low sky (a soft gradient inside its own drawing).
- **Traffic**: trucks p 250, 1040, 1960, 2720, 3560, 4350; cars 710, 1510, 2410, 4020, 4860, 5300, 5860; gaps at least 90. At 48.0, the paused picture, no truck stands
  behind the buttons and one truck is whole on a phone. Truck wheels turn 52 and car wheels 77 whole times a loop. Between the last truck and the first lies a stretch of 1900 with
  cars only: that is where the water bus crosses (next line).
- **Water bus** at y 713 and size .9 (was 706 and 1), x = mod(-160 + 4400 u + 1000, 4400) - 1000, 110 units a second (was 92.5). It crosses every picture up to 3372 wide wholly inside the stretch
  without trucks (nearest truck at 3372: 98 clear, at 2160: 320), so it never looks loaded on a truck. The start may lie from -220 to -120; move a truck and this has to be worked out again.
  Its own clock is the way it has gone divided by its wake's speed, so the foam lies still on the water; the clock starts afresh far outside the frame. No bay marks in its lane (y 706 to 726).
- **The town on the quay is laid out here** (`MIDDLE`, `STREET`, `TALL`, drawn with `K.cityParts.lay`), not by `K.cityRow05("middle" / "right")`. Reasons: every roof tank, cube and stair now stands wholly before one
  wall or wholly free (rule D7); the pale block is 140 high (was 160) and the slate one 132 (was 150), so that both snow tongues of Mt Fuji end 20 clear in the flank; no two wall edges line up.
  Heights of the left row: 126, 140, 112, 146, 118, 132. The billboard of the right row is gone (it straddled three walls).
- **One ground shadow for each group on the quay** (`cast`), slanted at both ends; the kit's own shadows of the row and of the depot stay out. No upright ends, no double patch.
- **The depot's name is 46 high** (was 44): 20.3 css px on a 390 phone. Painted over the kit's own lettering in the same panel; it can go when `S.depot` in `kit-sanpou.js` has 46.
- **The four soft fills (sky, glow round the sun, far water, the gold on it) are small bitmaps, stretched** (`AIR`, `air()`), not gradients filled live. Traced on the graphics card: the glow
  (a radial gradient of more than four colours) made it build a new shader in the middle of the rise, 125 to 175 ms without a picture at 37.2 to 37.5. They are made by the processor
  (`willReadFrequently`) and drawn with the plain filter ("low"): the "high" filter has a shader of its own when it enlarges and brought the hitch back. Costs four image draws a frame.
- **Airliner and birds on upright pictures** fly through the open band between the buttons and the Tower's tip: airliner y 74 over the Tower, climbing .06; birds from y 116 to 60,
  edge to edge, the last one out just before the loop ends. The airliner runs one second ahead of the direction's table, so that it is whole in the paused picture (48.0) at 1943 too.
  The flock keeps at least 18 below cloud c1 and its birds stay apart in the flatter line of upright pictures. On wide pictures the birds set off from y 470 (was 430) at 17.5 s of the loop (was 20), under cloud c1 and over the sun.
- Gulls 53 wide (was 44): at 44 they read as specks on a desktop.
- **Mt Fuji** stands on y 652 (width 1470, height 416), under the water line, so its foot is never seen; the peak stays at y 236.
- **The sun's disc** is drawn on wide pictures only (upright ones would cut it at the edge, or never see it); its glow is one gradient of radius 900 (upright 1000) that ends in nothing.
- **The small truck** is backed up to the depot's door from the right (x 1198, was 1088): the door, its cartons and the neighbour's entrance are free. The dock hall throws a flat shade on the
  office wall beside it, before which the white truck stands out.
- **The open sea** (before 37.0 and under the deck): groups of one to four marks with calm stretches between, four larger light places with a waved edge, no mark that pokes out behind a pier,
  none under a gull; piers have a tide band (drawn here, not in the kit).
- **The sun's path under the deck** (`SUNLOW`): cream at the deck, going over to a clear light aqua further down (never a grey mixture with the sea); five of its seven marks end well before
  the pier at x 540, two pass behind it and come out on the other side.
