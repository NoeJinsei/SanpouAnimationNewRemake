# Changes to the kit

Repairs after the independent check (2026-12-26):

- kit-city `K.cityRow05`: the far town over the bay is composed by hand (`ROW05`): four groups with a slim tower or a mast, low town between them, houses side by side so
  that every shade strip runs from its own roof to the ground, no water tanks, no sky gap on the bridge's cable. `K.farRow` is unchanged (scene 05's right side uses it).
- kit-city `farOne`, crown 2: the mast has a thicker foot and no crossbar (at this size it read as a cross).
- kit-sanpou `S.office`: indoors it has a flat lid and no air unit; its shade strip starts at x 226, right of the windows (it was 200).
- kit-sanpou `centreCore`: the core tower is the hall's outer wall: three broad panels, no storey lines, one group of three high windows at world y 236 to 300, the dock row's navy
  cap, vermilion stripe and a downpipe carried on across it. Edges and door unchanged (seams.js butts its cut against them).
- kit-sanpou `centreOffice` and `S.depot`: the shade begins right of the last window and of the sign (508 and 350), and cuts neither.
- kit-sanpou `S.dockIn`: no foot guards (their tops stuck out of truck 2's roof); the contact shadow is as wide as the frame.
- kit-sanpou `door`, room 2 (dock 6): three empty pallets in a stack instead of one leaning at the side.
- kit-handling, forklift: the forks end at 50 (60 before), 5 thick at the heel, 3.5 at a blunt tip.
- kit-core `C.carton[2]`: light board `#dcb996` instead of lilac (both replaced in the third repairs).
- kit-handling `K.rack`: new option `skip`, places left empty (level * 2 + place), for the racking behind the office.
- kit-sanpou `S.window`: the glass shows the morning sky (blue above, light blue `#cfe8f2` at the sill since the third repairs); one soft light in the middle pane, no warm strip.
- kit-core `K.M.B5`: .85 on upright pictures from 900 units wide (tablets), so scene 05 fills them; phones keep .7. s5.js has its own clouds for that size.
- KIT.md and the comment on `o.bake`: the lead truck is gone from both, `B5` is explained.
Second repairs (2026-12-26):

- kit-city `lay`: no cast shadow on the wall behind a front house any more; beside the house's own shade side it read as a second, see-through edge.
- kit-city `tones`: cream and pale have solid shade tones of their own (`SOLID`: `#cfb8a4`, `#a3b3d6`; `K.MAT` is unchanged) and the roof lip in shade is darker (.16 white, not .34).
- kit-city `blades`: a shop's hanging signs never have the colour of the shop itself (on the glass tower a green one beside a green shop looked see-through).
- kit-sanpou `S.office`: upstairs is one lit room behind the same posts as below (lamp, low cupboard with folders, white blind half down) instead of outdoor windows with sky in them; option `glow` is gone.
- kit-vehicles `face`: four larger holes in the truck's wheel, not six: at 30 pictures a second the six seemed to roll backwards on the expressway.
- kit-core `K.M`: the wide camera's walk sets off at 4.0 (3.4 under W 1860), `truck2` has its own path on the expressway, the hold stops short up to W 2060 (`shy`). See CHANGES-seams.md, round 8.
- kit-air `GULL`: a fuller beat, `swing` .86 / 1.12 (.52 / .74): seen from above the wings close to about 65 % of their span with the tips swept back, so the beat can be read; the glide is unchanged.

Third repairs (2026-12-26):

- kit-core `C.carton`: real cardboard, `#dfb588` `#cd9f72` `#d6a877`; the cream ones vanished on the hall's cream wall (contrast 1.24).
- kit-handling: a carton's side, and the side of a kraft paper roll, turns to a deeper brown (`boardS`, half way to `C.boxS`), not to violet; tape on that side likewise. `BOARD` is gone. White rolls keep the violet shade.
- kit-handling load 5: thinner stretch film (.12, right strip .25), so the boxes under it stay brown; the two glints are as they were.
- kit-handling `K.rack`: no post guard at the foot; it had the colour of the skirting behind it and the post seemed to stop there.
- kit-sanpou `centreDockFront` and the live `lamp`: dock numbers and lamps 12 higher (CAN - 32), 14 clear of a passing truck's roof. The two always move together.
- kit-sanpou `S.window`: the glass ends in `#cfe8f2` at the sill, not cream. The roof light in s2.js has to have the same colours.
- kit-city `flatsPlan`: the last 12 units of a block of flats are plain wall and the shade is exactly that wall: no window, balcony or outdoor unit is cut. From bays of 25 the door leaves 13 beside it, so plants and units stay.
- kit-city `build`: the plan's own shade edge holds up to .36 of the width (.28), so a stair house with two windows is shaded from the wall between them.
- kit-nature `K.fuji`: the summit is a crater's edge, straight pieces with firm corners: two unequal peaks, a wide shallow dip. Flanks, snow and size are unchanged.

Fourth repairs (2026-12-26):

- Every name stands on the middle of the lit front, not of front plus shade; measured on the letters' ink (the outlines of 三豊運輸 sit .026 of their size right of the middle given to `E.text`).
- kit-sanpou `centreOffice`: sign, window bands, entrance, mat and planting share the axis 254 (they were on 270); `signs.centre` is [24, -348, 460, 150].
- kit-sanpou `S.depot`: the shade begins at 360 (350); sign, window band, entrance and ground windows share the axis 219; `signs.depot` is [101, -124, 236, 54]. The left ground window keeps 6 clear of the parked truck.
- kit-handling `boxArt`, kit-vehicles `body`: the box's name on 44.5, the truck's two letterings on 99.5.
- kit-nature `K.quay`: `o.light = false` leaves only the beacon off the drawn corner; for scene 05's left end, where the far bridge's road stood on its lamp.
- kit-sanpou `S.window`, comment only: the big window stands over door 9 of the hall (it said 7).
