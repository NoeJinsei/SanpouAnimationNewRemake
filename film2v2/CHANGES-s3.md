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
- **The car** comes in once the end wall has left the frame, at 240 units/s, and stops 280 behind truck 2.
- **Crop flags left out** (under 3 units). Marks sliding on the flooded fields take their place.
- `reach()` works out what the hall's end wall uncovers at today's width, so every piece is baked before it is seen and none for nothing.
- **Second town, front row:** no roof ends between y 606 and 648, because the lead truck's roof line (636) runs across it for the whole hold. Heights 78, 150, 88, 166, 82, 148; the three
  low ones (the sage shop and both ribbon buildings) have bare roofs for the same reason. Keep to this when changing any.
- **The tea bushes lean with the ground**, so their flat feet lie on the slope; the field's ground is the bushes' own green.
- **The river** comes out of a small wood on the crest and goes in behind bushes on the verge; both its ends are covered.
- **The mountains' shaded sides** end where the next peak's lit slope comes in front (they ended in upright cuts). The skylines' woods reach over the outermost buildings.
- **Clouds** stand so that none shows less than a third of its width at the frame's edge at 1943, 2160, 2529, 2700 or 3372, nor at 619, 747 or 1080.
- **Piers** stand whole on the grass on a footing with a lit top edge; the shadow starts under it.
- **Clouds drift left** at 6 units/s, with the country and slower than Fuji (they went right, so the sky seemed to be carried along). Places are given for T = 22.
- **The far skyline at x 1380** has no roof above y 510: the board's lower edge (491) passes over it from 22 to 25 s and used to sit on its tallest roof. That roof (x 1586) now
  stands clear at the left of the post at 23.0, and the mountain behind (peak x 1652) stands clear at its right.
- **The land's picture** starts at y 500: no roof or crown in that layer may rise above y 504.
- **The ground under Fuji's foot** has the colour of the mountains' own ground, so no pale line opens under it while the picture rises.
