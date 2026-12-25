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
- On pictures wider than about 2250 the frame reaches past map x 832, where scene 05's water begins. If `S.s5.water` is true, scene 04 calls `S.s5(T - 37.2, T)` there
  and that water moves from the first glimpse; otherwise it calls `S.s5(-2.2, 35)` and the water stands still until 35.0. Scene 05 must let its open water be drawn before 35.0 and set the flag.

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
- Waiting for `s5.js`: its water must be drawable before 35.0 (remove the early return, set `S.s5.water = true`) and use `S.s4.map.seaEnd` instead of 815. Tried on a patched copy: the right-hand sea then
  moves from the first glimpse and 35.0 cannot be seen.
