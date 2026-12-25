# Scene 03: what differs from DIRECTION.md, and why

- **Five land layers instead of three:** mountains .09, far city .16, hills **.24 (new)**, land .34, verge **.5 (new)**, plus two pieces under the road at 1.
- **The land is one drawing 4700 long, not tiles A B A.** Left to right: fields, town, farms with terraces, river and bridge, tea hill, wood on the crest, farms, second town, wood,
  farms, third town. Its lines (`CREST`, `ROAD`, `NEAR`) are given by hand as places; between two places of one height they are level.
- **One road** runs through all of it and is the street of each town. Every house stands on a level piece of it (`ROAD(x) - 4`); trees behind a house stand 12 higher.
  Move a house and the level piece in `ROAD` must move with it.
- **Fields** are rows that share their dividing lines, a dark path between them; back rows lighter and bluer, front rows deeper.
- **Far city** is composed by hand in this file (`CITY`), not with `K.farRow`: low at both ends, no slanted tops, every end in a wood. The gas holder is gone. The small group under Fuji
  stands under its right foot, so its middle has open hills under it.
- **Towns:** four calm buildings in the back row (slate, sage, clay, air .2), trees between the rows, pale and cream only in front.
- **Fuji** centre x 665 (was 720), phone offset +265. The first right peak overlaps its flank.
- **The sign** is a cantilever on one post left of the board, with a footing, shadow and bush, drawn after the verge. x 2302; the post ends just above its upper arm (28 under
  the board's top edge). Desktop y 316 (was 330), foot still on the bank; on upright pictures .8 of the size, y 400, offset +115, so it stays
  off Fuji's snow and beside the middle of the truck. 関越自動車道 is 44 (was 38), 新潟 and 前橋 56 (was 50).
- **Verge trees:** tall ones only at x under 780, 1290 to 1345, 1960 to 2120 and from 2650, where none passes in front of a farm that is in view. Keep to this when adding any.
- **The sky** stretches down with the picture as it rises (640 + 1.6 x lift), so clouds stay on blue and never lie white on the pale horizon.
- **Clouds:** one large (440), one middle, one small far one, more for very wide pictures; an upright picture has its own list. Placed so that none sinks behind Fuji as we rise.
- **Under the road:** a pier every 720 (as in 05) on land, its head and footing, the far side of the bank in the light. 2160 long, repeating, in two pieces.
- **The rail moves with the road** (f 1, not .85): it stands on the deck.
- **The car** comes in once the end wall has left the frame (from 20.05 on at 2160 wide), at 240 units/s, until its nose is a truck's length (464) behind truck 2 (`GAP`; it was 280); then it drops back (see the last section).
  Pictures under 1600 wide have no car: at that distance it would stand cut by the frame.
- **Crop flags left out** (under 3 units). Marks sliding on the flooded fields take their place.
- `reach()` works out what the hall's end wall uncovers at today's width, so every piece is baked before it is seen and none for nothing.
- **Second town, front row:** no roof ends between y 606 and 648, because a truck's roof line lies there (636). Heights 78, 150, 88, 166, 82, 148; the three
  low ones (the sage shop and both ribbon buildings) have bare roofs for the same reason. Keep to this when changing any.
- **The tea bushes lean with the ground**, so their flat feet lie on the slope; the field's ground is the bushes' own green.
- **The river** comes out of a small wood on the crest and goes in behind bushes on the verge; both its ends are covered.
- **The mountains' shaded sides** end where the next peak's lit slope comes in front (they ended in upright cuts). The skylines' woods reach over the outermost buildings.
- **Clouds and the edges of the frame**: the sky moves now, so a cloud may be cut by the frame's edge on its way in or out. At 22.4 (button 03) at 2160 each shows a third or more.
- **Piers** stand whole on the grass on a footing with a lit top edge; the shadow starts under it.
- **The clouds are a layer of the country** (`SKYF`: f .035, .65 of the rise) and drift 6 units/s more by themselves: together 25 units/s, a little slower than Mt Fuji (27). They stood still in the
  picture before (f 0), which looked like a sky carried along by the camera. Places are given for T = 20. In the rise Fuji goes down a little faster than they do, so none sets behind it.
- **The far skyline at x 1380** has no roof above y 510: the board's lower edge (491) passes over it from 22 to 25 s and used to sit on its tallest roof. That roof (x 1586) now
  stands clear at the left of the post at 23.0, and the mountain behind (peak x 1652) stands clear at its right.
- **The land is baked in pieces 650 long** (was 1300), so that no single job holds a slow phone for long.
- **The land's picture** starts at y 500: no roof or crown in that layer may rise above y 504.
- **The ground under Fuji's foot** has the colour of the mountains' own ground, so no pale line opens under it while the picture rises.

**Repairs after the independent check (2026-12-26)**
- The mountains take the same share of the rise as Mt Fuji and the ground at its foot (`fy` .75, was .85): the range no longer sinks down in front of its own plain.
- On upright tablets (W 900 and more) the sign hangs on a longer post, x +190 and y 190 (`signAt`): it passes wholly above the site's two buttons and beside Fuji's snow. Phones and wide pictures as before.
- **No cloud on Fuji's snow**, at any moment from 18.3 to 26.6: the smallest gap is 259 units on wide pictures and 66 on upright ones. The small far cloud stands 60 further right than it did, or the first
  small cloud of the rise would have fallen across it at 26.0.
- **The land reaches both edges of a picture 5100 wide** (it was made for 3400): fields, a farm with its grove, two skylines, peaks, ridges and planting at both ends (`a` and `b` of each layer in `LAY`; `at` keeps the
  cuts of the pieces where they were). Narrower pictures do not bake the new ends (`reach`).
- There is no lead truck any more, at any width: only truck 2, the car and the sign.

**Repairs, third check (2026-12-26)**
- **The car never stands still in the frame**: once it has caught up it lifts off and falls back up to 22 units a second (`back` in `carX`), less where the picture has less room at its left, so its tail is never cut.
- **The road sign carries Niigata and Maebashi** (26 high) under the two names (50, were 56), as Japanese expressway signs do. The board, its arms and its post are unchanged.
- **Second town, back row:** the pale green block is brown now ("tea"): in green it looked see-through before the woods.

**Repairs, fourth check (2026-12-26)** (these replace what is said above about the same things)
- **No cloud hangs out from under the page's two buttons** while the picture is still. Phones (`CLOUDT`, picture under 850 units wide): the small cloud stands in the open sky above the buttons, the large one (base 268) below them,
  and the two outer ones stand 100 and 123 further out, so no crumb of them shows beside a button. Wide (`CLOUDS`): the left cloud is 84 lower (base 262), so on a phone held sideways it is whole, below the buttons.
- **Upright tablets have their own list** (`CLOUDB`): the large cloud stands about 90 units above the road sign's board, so it no longer shows behind it from 24 to 26.
- The clouds stay off Fuji's snow: about 200 units clear on wide pictures, 140 on phones. Keep off the button strip (102 to 176 units from the top on phones) when moving one.
