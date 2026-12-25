# Scene 05: where the drawing differs from DIRECTION.md, and why

- **Everything on the open water slides in with the map.** From 35.0 the gulls, piers, marks and water patches move with the map's own slide
  and its rise. The moments (`SLIDE0`, `SLIDE1`, `RISE0`, `FULL5`, `REST`) and the slide itself (`sea5`) are read from `K.M`; s5.js writes none of them. Nothing appears on the way. Whatever would cross the frame's left edge at rest is left out
  for good (`edge()`), so nothing lies on the land and nothing is switched on when the whole scene takes over (`FULL5`). Piers end at y 1480 (was 1520). `S.s5` reads the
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
- **The depot's name is 46 high** (was 44): 20.3 css px on a 390 phone. It is the kit's own lettering (`S.depot` in `kit-sanpou.js`); nothing is painted over it here any more.
- **The four soft fills (sky, glow round the sun, far water, the gold on it) are small bitmaps, stretched** (`AIR`, `air()`), not gradients filled live. Traced on the graphics card: the glow
  (a radial gradient of more than four colours) made it build a new shader in the middle of the rise, 125 to 175 ms without a picture at 37.2 to 37.5. They are made by the processor
  (`willReadFrequently`) and drawn with the plain filter ("low"): the "high" filter has a shader of its own when it enlarges and brought the hitch back. Costs four image draws a frame.
- **Airliner and birds on upright pictures** fly through the open band between the buttons and the Tower's tip: airliner y 74 over the Tower, climbing .06; birds from y 116 to 60,
  edge to edge, the last one out just before the loop ends. The airliner runs one second ahead of the direction's table, so that it is whole in the paused picture (48.0) at 1943 too.
  The flock keeps at least 18 below cloud c1 and its birds stay apart in the flatter line of upright pictures. On wide pictures the birds set off from y 470 (was 430) at 17.5 s of the loop (was 20), under cloud c1 and over the sun.
- **The gulls are one flock with one direction** (`HEAD`, .34 right of straight up): six on a slanting line from the largest (nearest to us) to the smallest, which points at the gap in the bridge,
  and three further off, left of them, for wide pictures (clear of the two buttons). They fly where they point. On a phone the line is in the picture from 36.05, so the sea there is never empty.
- **The sun's path runs on down the open water** (`SUNLOW`, y 944 to 1830), paler and more broken the further it is from the deck: on wide pictures it leads from the map's sea up to the sun. Other marks keep out of its lane.
- **The city on the right is baked in two pieces** (`quay3` up to x 1993, `quay4` from 1990): a phone sees only the first and its job is 11 ms (was 34) on the slowed phone. Wide pictures always show both, so there they are one drawing (`city`), and the park and the Tower another (`park`): 40 image draws at most in the finale at 2160 wide (was 42), 51 at 3372. Far town and far bridge are one piece each: two image draws fewer on a desktop.
- **Mt Fuji** stands on y 652 (width 1470, height 416), under the water line, so its foot is never seen; the peak stays at y 236.
- **The sun's disc** is drawn on wide pictures only (upright ones would cut it at the edge, or never see it); its glow is one gradient of radius 900 (upright 1000) that ends in nothing.
- **The small truck** is backed up to the depot's door from the right (x 1208 to 1293, size .29, was .34): it stands wholly before the plain wall between the door and the first window, so door, cartons, windows and entrance are free. White box, vermilion stripe, navy cab: the colours of the building it stands at. The dock hall throws a flat shade on the
  office wall beside it, before which the white truck stands out.
- **The open sea** (before 37.0 and under the deck): groups of one to four marks with calm stretches between, four larger light places with a waved edge, no mark that pokes out behind a pier,
  none under a gull; piers have a tide band (drawn here, not in the kit).
- **The sun's path under the deck** (`SUNLOW`): cream at the deck, going over to a clear light aqua further down (never a grey mixture with the sea); five of its seven marks end well before
  the pier at x 540, two pass behind it and come out on the other side.

**Repairs after the independent check (2026-12-26)** (these replace what is said above about the same things)
- **Three of the thirteen vehicles are Sanpou's** (p 250, 2050, 4000), the other ten plain cars: a 2160 picture shows the name on the road once, now and then twice. On wide pictures trucks are .8 and cars .85 of the size on the same
  line (`size`): the name passes wholly under the two buttons, or on a low window wholly behind them. 65 and 91 whole wheel turns there, 52 and 77 on upright pictures. At 48.0 no truck is behind the buttons and one is whole on a phone.
- **Tokyo Tower is 555 high on wide pictures** (`high`; was 520, still 520 on upright ones). 570 was asked for; with it the airliner could not pass over the tip and stay whole inside the frame.
- **The airliner** (.9 of the size on wide pictures) climbs in, levels off over the Tower and leaves whole by the right edge at every width; it always points along its way. Its way is long enough for a frame 4800 wide.
- **Short phones** (upright, W 690 to 900): airliner and birds fly above the buttons, under the clouds (`short`).
- **Clouds**: all are the warm "gold" drawing, the far ones only lightly toned. They drift 30 (far) or 50 (near) to each side on one sine a loop (was 14). `whole` leaves out any cloud that would show less than 40 % at an edge at today's width.
  Upright tablets have their own list, made for `K.M.B5` = .85.
- **Piers end at y 1290** (was 1480, still below the frame at rest): the deck follows sooner, and they read as a bridge.
- **Pictures wider than 3400 (`ENDS`)**: the town steps down to trees and a beacon on the quay's drawn end; low land carries the far shore out of the frame on both sides; more water marks and piers; the water bus has a longer way,
  the birds a flatter line. None of it is made for other screens.
- **The sun's glow is written pixel by pixel** with the last fraction of its alpha settled by chance: no fan of faint arcs in the plain sky.
- **The gulls have no limit to the right any more**: the ship between map and bridge is gone (seams.js), so world x 1588 to 1722 need not stay free. Their places are unchanged.

**Repairs, second check (2026-12-26)** (these replace what is said above about the same things)
- **The city goes on behind the park** (`back`, `townBack`): one far row from x 1500 to 1990 in two tones close to the low sky, tops 60 to 150 over the quay, all under the Tower's main deck; seed 8 of twelve looked at, because
  nothing tall stands close beside the Tower's legs. A strip 30 high under it keeps the bay's water out of its gaps. The low ridge behind it is paler. One image draw more.
- **The water bus is 1.45 of the kit's size** (`BUS`, was .9), 177 long, on y 733 (was 713), 115 units a second; 104 clear of the nearest Sanpou truck at 3400 wide, 293 at 2160. At 48.0 (the paused picture) its stern stands
  at x 825, just clear of the buttons. No bay marks from y 720 to 746.
- **Gulls**: 110 a second (was 58), each with its own turn of up to .06 from `HEAD`; the offsets put seven of the nine in the middle of their beats from 36.0 to 37.3, two glide.
- **Pictures wider than 3400 (`ENDS`)**: the airliner's way begins and ends 130 outside the frame at any width (it used to appear inside a 5062 one); its height over the Tower is unchanged. The water bus's way follows the frame too.
  Over 5240 the birds get a line of their own and every vehicle is drawn a second time 6000 further on when it is in view (`road`); its second tag ends in "+", so stage-check at 5120x820 lists a change of name, not a pop.
- Cloud c5 is 22 lower: the airliner passes over it without touching.

**The stopped picture, looked at again (2026-12-26): no change to the scene.** It is 57 on wide pictures (airliner whole, right of the headline and left of the Tower; one Sanpou truck whole below the buttons) and 48 on upright ones
(one truck whole; no airliner in the frame then, unlike what the older notes above say of 48.0). It hangs on the airliner's path (`plane`), the vehicles' places and `busAt`: if one of them moves in time, look at `rest(4)` in player.js again.

**Repairs, third check (2026-12-26)** (these replace what is said above about the same things)
- **Clouds**: on phones both are the plain "gold" drawing (b4 had a cold tint); upright tablets have c4 alone (b4 lay behind the two buttons); b1, at the left of very wide pictures, has .25 of its tint (was .55) and reads as a cloud.
- **The far row behind the park has no gaps** (`townBack`): two low blocks, 604 high, at x 1612 and 1822; the end of Mt Fuji's slope showed there as a brown scrap on both sides of the Tower.
- **The park has no pine any more**: its branches stood in front of the next tree's crown. Two round trees are left.
- **The birds' gaps breathe**: all but the first drift up to 9 along and 5 across their way (.6 of that on upright pictures), in whole turns of the loop. The phases were searched for: no two birds' boxes (40 x 32) touch on any screen
  while they are in the picture, and none touches the cloud above them.

**Repairs, fourth check (2026-12-26)** (these replace what is said above about the same things)
- **The far row behind the park has the horizon's colour** (`townBack`: #ccc8de and #b9b8d6, were a pinkish beige close to the sky): a little deeper than the far shore across the bay, the same family as the row behind the towers.
  The ridge behind it is #d8d0de, still lighter than the row. Shapes, heights and seed are unchanged.

**Repairs, fifth check (2026-12-26)** (these replace what is said above about the same things)
- **No beacon on the quay's left end** (`quay1`: `light: false`): its lamp stood under the end of the far bridge's cable. The corner and the mooring post stay; the beacon at the right end (`quayEnd`, very wide pictures) stays.
- **The dock hall's shade on the depot's wall ends at x 1238** (was 1247): the sign and the window row are wider now and begin at 1243, and the shade covered the sign's lower left corner.
- The tag `s5-depot-sign` reads its box from `K.sanpou.signs.depot` (foot 1142, 664), so it follows the kit.
