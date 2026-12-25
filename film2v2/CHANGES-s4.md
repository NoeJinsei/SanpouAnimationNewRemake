# Scene 04, the map: what differs from DIRECTION.md, and why

Drawn in `js/s4.js`. Coordinates are map units. Nothing in the kit was changed.

**The picture**
- The wide picture stands 40 units higher (the head office at y 600, not 640): the site's dark band no longer lies on 千葉 and 神奈川. The phone is unchanged.
- **The roads are a fan, not a knot**: 千葉 east and round the head of Tokyo Bay on land, 神奈川 south-west, 埼玉 west, and four to the north. 群馬 no longer
  shares 埼玉's road: with a shared road the two trucks, two rings and the fork could not be kept apart.
- **The head office has a yard** (45 x 35.5, pale stone). The roads begin at its edge, the building (30 x 25.4, was 23 x 19.5) stands in it, the trucks come out
  from under the building and cross it.
- **Bases**: 志木営業所 at (463.5, 729.5) with its card above, 入間営業所 at (431, 758) with its card below, both between their roads; the head office's card at
  (540, 767.5). Each card hangs on its house by one navy post. On upright pictures the cards are larger (letters 10, not 8.5), because there they are the smallest words.
- 新潟市方面 at (412, 574), its name level beside it. The other names moved by up to 8 units with the roads.
- A truck stops 11.5 before its place, so that a clean piece of road stays between its nose and the ring. Both its axles keep to the road.
- Smallest gap between a truck (full width with wheels) and any name, card, house, ring or other truck, at every .02 s: 1.8 map units.

**The drawing**
- The ranges are drawn again (third round): each of Japan's real ranges has a zigzag crest, spurs left and right in turn, and ends that run out to a tip; one face
  is lit, one is in shade. No edge over 7.5 units runs within 10 degrees of level or upright (the generator checks it). They keep clear of coasts and rivers. The served area's high ground is close to the paper, so that the area reads as one shape.
- The shallow water is the coast seen with half-closed eyes: wide in the bays, narrow off the capes; Tokyo, Ise and Mikawa Bays are all shallow. The same for the strip of low land.
- Eight rivers with real bends, each starting as a point (the Tenryu in Lake Suwa) and running out through the coast line into the shallows. The upper Tone runs on under the four northern roads and joins the lower one at (544, 748): one river under a fan of bridges.
- Coasts and borders cleaned of thorns and fold-backs; the head of Tokyo Bay is one curve (moved by up to 3 units), the Tone's border is generalised by up to 6. The borders
  under the yard, the cards and the fan (Tokyo with Saitama and Chiba, Saitama with Chiba and Ibaraki) are not drawn: only crumbs of them showed.
- The water marks have scene 05's proportions and do not follow the map's scale. None crosses map x 832 (`SEAEND`).
- The ship is at (712, 812), heading -1.22 (up the coast).

**Times.** Order of departure: 千葉 29.0, 神奈川 29.3 (runs 1.3 s), 埼玉 29.8 (runs 1.6 s), 群馬 30.0, 栃木 30.6, 茨城 31.1, 新潟市方面 31.6, which still lands last at 34.7.

**For the hand-overs**
- The scene is one still sheet. It never slides or sinks by itself; `seams.js` does that.
- On pictures wider than about 2250 the frame reaches past map x 832, where scene 05's water begins. Scene 04 calls `S.s5(T - 37.2, T)` there,
  so that water moves from the first glimpse.

The data block (coasts, ranges, shallows) is generated; the generator is scratch and not in git, the points in `s4.js` can be edited by hand.

**Third round (2026-12-26)**
- `SEAEND` = 832 is the end of the map's own sea, exported as `S.s4.map.seaEnd`; `seams.js` already uses the same number, `s5.js` must too.
- Border west of 入間 moved 9 units away from the card (the point where 東京, 神奈川 and 山梨 meet is now 434, 800). The posts of the cards start under the wall
  beside the door (入間) and at the yard's edge (head office).
- Low land: in 神奈川 the strip runs out to nothing at the head of Sagami Bay, because the name and the ring stand 3 units from that coast; it widens again on both
  sides. In 千葉 the inner land ends in a curve of radius 11.
- The Tone widens to its mouth and ends inside the shallows, which are wider round the cape. The mouths of the Shinano and the Fuji are cut clean.
- Trucks: the soft start is over while they are under the head office (18 % of the run, was 30 %), and a cab is drawn only from 1.6 units out, so no thread
  of navy stands along the wall. The Niigata/Gunma border runs under Niigata's road instead of beside it.
- One more group of water marks at (614, 893), so that the phone's sea moves too.

**Fourth round (2026-12-26)**
- The Gunma river and the Tone are one river now: it shows in the open wedges between the northern roads and passes under them.
- Borders go behind the ranges, foot and all, and come out on the other side; where one only peeped out for a moment along the same range it stays behind (`BEHIND`, worked out from `HILL`).
  The small range between 群馬 and 栃木 moved 5.5 units west, clear of Niigata's road; the Itoigawa range no longer leaves a crumb on the served side.
- The ship is drawn in `s4.js` (`ship`), because only this scene has one: a container ship 31 long and 8.3 wide (was 20 x 5), blunt bow, square stern, four rows of containers, bridge aft,
  bow wave beside the hull. `K.ship` in `kit-air.js` is no longer called by anything.
- The head office's roof has a lit lip, and the four northern trucks are first drawn when 3.2 units are out (was 1.6), so that the first piece seen already shows the windscreen.
- The sea right of the map on pictures wider than about 2250 is scene 05's own water, moving from the first glimpse. `seaEnd` is read by `K.M.sea5` (kit-core.js), and the moments of the slide and the rise come from `K.M`
  (`SLIDE0`, `SLIDE1`, `RISE0`); s4.js writes none of them.

**Repairs after the independent check (2026-12-26)** (these replace what is said above about the same things)
- 茨城 stands just above its ring at (607, 651), like 栃木; it was 65 units away from it.
- 入間営業所's card hangs left of its house on a level post, partly over the land of the neighbours; so there is room to draw the border between 東京 and 埼玉 from the west tip to the head office's yard (arc 2 is out of `HIDDEN`,
  its first bend smoothed). 東京 moved to (459, 795.5), in the middle of its own land. The small range that lay under the card moved by (7, 22).
- Upright pictures: cards 14.2 high with letters 11 (was 13 and 10).
- Sado is other land (green, like Izu Oshima): the company names 新潟市方面, not the island.
- The head office has a gate in its side wall; the 千葉 truck drives out of it.
- Smallest gap of a truck to a card, name or house: 1.8 on wide pictures, 1.2 on a phone (both 千葉 to the head office's card).
- **The west coast runs out of the picture.** Honshu used to end in an upright edge at map x -530, which a picture wider than about 4200 showed. The coast now goes on down to the south-west and leaves by the
  lower left corner (to x -775; a picture 5100 wide sees to -715), with its shallows, its low land, one border (arc 93) and one range. Narrower pictures are the same to the pixel.

**Repairs, second check (2026-12-26)** (these replace what is said above about the same things)
- **The trucks run under the head office's yard** (order: roads, rings, trucks, yard, building). They come out along their roads from under its edge; none touches the building's walls or roof any more.
  `shown` measures against `YARD`, one `LEAST` (2.5) for all roads. The times are unchanged; the first cab is seen .2 to .4 s later. The gate in the building's side is only a detail now.
- **Low phones** (`low()`: upright, 690 to 960 units wide, which is a phone with its browser bars in view or a small one) have their own cards, `CARD.low`: letters 12.8 (was 11), 16.4 high, grown away from the roads;
  神奈川 is 14 there (was 13). Smallest gap of a truck to a card: 1.2, as before. The map's pieces carry the letter size in their key, so a change of shape bakes them again. `S.s4.map.names` is a function now.
- **Upright pictures 900 to 1056 wide** (375 x 553, 768 x 1024): the map stands up to 64 units further left; the edge cut the head office's card and 茨城's ring.
- **The ship** starts further left on pictures under about 1880 wide (`shipX`), so the edge does not cut it; where that would be in the coast's shallows there is none.

**Repairs, third check (2026-12-26)**
- **A phone turned on its side** (a wide picture under 453 css px high, `side()`) has its own cards, `CARD.side`: letters 13.8, about 10 css px on an 844 x 390 screen (were 6), grown away from the buildings. The height is read from
  the page and not from `V.k`: that counts the screen's own pixels, so a real phone with two or three of them to a css px would have kept the small cards. Desktops and tablets are unchanged.
