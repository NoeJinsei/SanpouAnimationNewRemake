# DIRECTION: film 2, version 3

Read this, then `KIT.md` (the shared drawings) and `ENGINE-NOTES.md` (engine, tools). Where they disagree, this file wins.

**What it is.** The hero animation of the website of 有限会社三豊運輸, a small, proud road haulier and warehouse firm in Itabashi, Tokyo. Five scenes, about
39 s, then a finale that repeats every 40 s. Flat layered 2D on a canvas, 60 pictures a second, in the class of the Kurzgesagt films: rich, crisp, designed.

**What the owner said about version 2 (2026-12-26), the reason for this version**
1. Trucks must move more lively, with weight, as in his November film ("B", `films/remake-6.mp4`, stills in `shots/v3/prev/r*.jpg`).
2. The company sends out at most **four trucks at once: four** at the warehouse and **four** on the expressway.
3. Slightly darker overall theme, not night. B's colours: deep blue sky, dark road, navy cabs, blue-navy city.
4. The map: more polished and presentable ("not cute"), better truck motion, better truck model, better route lines.
5. The finale: livelier, city infrastructure, and **the airport and a plane that takes off** as in B. The bridge in the background is good, keep it.
6. Their warehouses are **not mega centres** (1,460 and 990 square metres; counter forklifts, reach forklifts, roll clamps for paper reels, flat storage and racks, a yard). **No conveyor
   belt anywhere.** The building must still look good.
7. "Not a copy of B: inspiration. More polished, innovative, right for a corporate hero, good transitions, good field of view, more detailed, cool, captivating. Miles better."

**The bar.** Your drawing is put beside version 2 (`film2v2/`) and beside B. If a stranger would not choose yours at once, it is not finished. Look at it at 100 % and 200 % yourself.

## 1. The film in one paragraph (the skeleton is built and runs: look at it first)
Wide opening (zoom .8): morning in a low town at the edge of the city, Mt Fuji far off, one small white Sanpou warehouse; a truck comes in from the left, three stand before their shutters.
The camera moves in and along (4 to 9.8 s), the shutters roll up one after another and warm light comes out of the bays; forklifts bring pallets into the four trucks (8 to 13.5).
Doors shut, lamps go green, and from the right the trucks pull away .3 s apart (14.4 to 15.3); the camera goes with them and the view widens. They drive through a **tunnel in a cut-open
hill** (17 to 21), out onto the expressway with Mt Fuji before them. The picture rises through cloud (25.1 to 27.9) to the map; the map draws back as the routes run out. The map slides away over the sea (35 to 37)
and the bay comes down from above (to 39): bridge, airport, city, Tokyo Tower. An airliner takes off.

Camera, trucks and times are functions in `js/kit-core.js` (`K.M`): `truckX(i, t)`, `BAY`, `GO`, `HILL`, `cam`, `zoom`, `lift`, `land`. **Nobody changes them alone**: if you need another number, say so in your report.
`K.M.near3(t, fn)` = the plane of the trucks (factor 1) in 01, 02 and 03. `K.M.layer(t, 1, f, fn, dx, flat)` = the layers of 01 and 02. `K.M.far3` = the far layers of 03. `K.M.layer5` = 05.

## 2. Who owns which file (write in no other; read all)
| file | what |
|---|---|
| `js/kit-vehicles.js`, `js/trucks.js` | the truck, cars, the four trucks' life |
| `js/s2.js`, `js/kit-sanpou.js`, `js/kit-handling.js` | the warehouse, its yard, loading, forklifts; the depot of 05 is the same firm |
| `js/s1.js` | the town and landscape behind the warehouse, from the opening to the hill |
| `js/s3.js`, `js/tunnel.js` | hill, tunnel, expressway |
| `js/s4.js` | the map |
| `js/kit-port.js`, `js/kit-air.js` | airport, airliner, monorail, ferris wheel, cranes, ships |
| `js/s5.js` | the finale, composed |
| `js/kit-core.js`, `js/seams.js`, `js/film.js`, `js/player.js`, `tools/`, html, css | the main session / the engineer |
| `js/kit-city.js`, `js/kit-nature.js`, `js/kit-tower.js`, `js/stage.js` | shared, already good. New functions may be **added at the end** in a block with your scene's name; never change an existing drawing |

Several people work at once. Edit with small exact replacements; never rewrite, format or `git` anything that is not yours. No commits. Scratch pictures go to `shots/v3/<your label>/`. Stop only browsers you started.

## 3. Look
- **Flat 2D.** Straight side elevation in 01, 02, 03, 05; straight down in 04. Level tops, one face per object, no side faces, no perspective lines. Depth = overlap, size, value, slower layers. No layer changes its factor.
- **Colour.** `K.C` is already the new, deeper palette: use it and `K.MAT`. Measured goal of a frame's upper three quarters (what B has): mean brightness 160 to 178 of 255, darkest tenth near 110 to 125, saturation .34 to .42.
  Deep clear blue sky, dark blue-grey road, navy as the ground note, Sanpou white the brightest thing in the picture, warm light only from inside (bays, windows, tunnel lamps, the low sun of 05). Never dull or grey: darker **and** richer.
- **Vermilion** only on: Sanpou stripe, map routes, Tokyo Tower, small aviation and signal lamps.
- Sun upper left; shade on the right 15 to 20 %; shadows flat, to the right. Three tones per form (lit edge, body, shade). No outlines, no gradients on objects (skies, water and light pools may have them). No dust, no faint stripes, no light shafts, no blur.
- Nothing under 3 units thick (4 on a phone). Detail with purpose: what a visitor would recognise from a real Japanese logistics yard, expressway, harbour.
- Everything stands on something. Neighbours never share an edge or line up. At least 40 % of a sky empty.
- Letters: 三豊運輸 (never 株式会社, never 三豊運送), SANPOU small, 物流センター. No other words, brands, plates, faces or people. No Gマーク, no refrigerated trucks, no dashcams, no food cargo.
- The words of the site lie over 01 at the left until 5 s (headline x under 1334, y 147 to 447; sub-copy right edge 1038, y 475 to 672, both of a 2160 frame); two buttons stay at x under 838, y 685 to 757. Keep it quiet there; nothing named may rest there.
  On a phone (619 x 1080 units) the buttons end at y 280 to 353. The dark caption band starts at y 740 and is strong from 900.

## 4. Motion
- Weight and cause. Things with engines accelerate, lean, settle; nothing springs or overshoots its place. Things go where they point. Wheels turn by distance.
- Nothing appears, vanishes or fades: over the frame's edge (computed from the live width), or behind something solid, or through an opening.
- In every hold there is life at three depths at least, on unhurried, unequal clocks.
- Every picture is a pure function of t. No state, no `Math.random` (`E.rng(seed)`), no `ctx.filter`, no `shadowBlur`.
- 05: everything repeats exactly every 40 s from T = 39, place and speed.
- Cost: still things are baked (`E.art` + a job in `F2W`), at most about 45 image draws a picture on a desktop and 32 on a phone, script under 1.5 ms (3 ms for a phone with a processor 4x slower), bitmaps at most 4096 wide, 90 MB phone / 170 desktop for two scenes.

## 5. Checks before you report
`node film2v3/tools/still.mjs shots/v3/<label> <t,t,..> --view=site|wide|phone|tablet|big` and `W=900 sh film2v3/tools/strip.sh site <out.jpg> 3 <t> <t> ..`; look at the pictures with Read, also cropped at 200 %.
`node film2v3/tools/stage-check.mjs [from] [to] [--view=]` finds pops and collisions. Look at 1440x720, phone, tablet and 2560 wide every time. B's stills to compare: `shots/v3/prev/r*.jpg`; version 2's: `n*.jpg`.
Report in under 250 words: what is new, what you are not happy with, numbers you need changed in files that are not yours.

## 6. Notes from the main session after the first drawing (2026-12-26; these win)
The first drawing is far better than version 2. The skeleton stays. Map B (navy, slate, cool white) was chosen; its source is in `map-source/`. What must get better:
- **Buttons.** On wide pictures the two buttons of the page glide down with the leaving headline to a place below the road, y about 885 to 955 (in the dark band, above the caption), and stay there; back up with the words. So from about 6 s on nothing of the page lies over trucks, names or the airport. Phones keep them at the top. (player.js, hero.css)
- **Ground below the road in 01 and 02** (y 876 down) is a flat teal field: design it. Kerb and footpath with joints, a clipped hedge or low planting, the near planting of `S.s1front` growing out of it, one calm rhythm; no flat empty block, no hard slanted end before the hill. (s2.js draws the ground, s1.js the strip: s1.js's artist does both.)
- **Above the warehouse roof** too many thin horizontal things meet: solar panels like blue dashes, viaduct, train, roof rail. Clear it: a clean roof line, the viaduct clearly behind and above or gone behind the hall, train readable as a train.
- **Tunnel light** turns the trucks brown and their names dull. Sanpou white must stay white with a warm edge.
- **03**: brightness up a little (goal 160 to 170), hill and city must not feel heavy. Turning wheels on all cars.
- **05**: cars of the two lanes overlap in pairs and look like collisions: more distance between the lanes or far fewer cars. The glow round the sun goes greenish where yellow meets blue: go through cream and pale rose instead. The first aircraft must be rolling when the scene comes to rest and off the ground by about 43. The terminal needs calmer ground behind it (bridge deck and cables, monorail and roof meet). Lower water: more light and life.
- **Map**: the head office mark must read as the small warehouse from above, not as an app icon; the rest of Japan a touch lighter and richer so it is evening-blue, not night; places, names and cards one size larger where there is room; lines and trucks are the heroes.
- **Cost**: smooth pictures decide, not the count of images; but keep to at most 60 draws and 180 MB on a desktop at 2x, 36 and 90 MB on a phone.

## 7. Notes after the second review (these win over section 6)
All findings are in `shots/v3/review2.md`, by owner. On top of them, from the main session:
- **Behind the warehouse (01, 02)**: viaduct, green belt, navy roof and vermilion line lie on each other as four full-width bars. The green belt goes. The city stands directly behind the roof: flats, houses, tree crowns of very different heights rise from behind it, some in front of the viaduct so that its line is broken, Fuji's foot and the blue city behind. The first drawing had this richness (`shots/v3/a1.jpg`), without its thin roof clutter. The train stays an event seen through the gaps.
- **Planting in front (01, 02)**: the big dark sweeps are too plain. Take the hand of scene 03's near bank (fresh green, azalea bushes with pink and white, see `shots/v3/c2.jpg`): one family through the whole film.
- **Ferris wheel (05)**: out of the climb line, to the right among the city, whole and elegant. Its old place becomes calm water, low trees, or low buildings. **City (05)**: fuller: two or three haze layers of towers behind the depot, round the Tower and to the right, stepped heights, so it reads as Tokyo Bay; deck traffic a little livelier (single cars at clear distances, never pairs).
- **Exhaust**: none on the expressway; at the start one small thin blue-grey breath per truck.
- **Forklift turns**: one machine at every moment, one cab, one roof.

## 8. The owner's notes on version 3 (2026-12-26; these win over 7)
"This version is really good personally." Everything not named here stays exactly as it is. His words:
- Map: "Because its blue and white it looks like its the arctic, so try to adjust the design / appropriate coloring for here along with the polishing of the orange lines as well, I think it could be improved a bit more with how it looks and shaped."
- Finale: "the city buildings and those sections could be improved with its design and the way it looks"; "The city buildings should have more lights I think and a bit more taller buildings as well, with building design / detail polishings."
- Tokyo Tower: "the middle deck (box thing), on top of it you see the smaller bar handle thing? that thing is cut by the right side I think so it needs to have a consistent design". Cause: the rail on the deck's roof is drawn in `C.whiteS` on its right part, which is the colour of the sky behind it, so it seems to end.

Results to reach:
- **Map**: at first sight Japan in a mild season: land that looks like land (greens, warm earth, wheat, wood), sea that looks like sea. No ice blue, no snow-white areas, no white ridges like glaciers; only Fuji may have a cap. Still a premium corporate map (not cute, no trees), still deep enough to stand between 03 and 05, the service area clearly the brightest and warmest land, names and cards in full contrast.
- **Route lines**: vermilion, the one accent. Drawn like fine cartography: courses that follow the real roads in long even curves (Kan-etsu to the north-west, Tohoku, Joban, the bay side to Chiba, Tomei side to Kanagawa), no kinks, no S that wanders, no stubby ends; they leave the head office in an ordered way, not from random places under its roof; clean thickness, casing, ends and places; flow of light that reads as movement. Trucks sit well on them and keep the driving they have.
- **City**: buildings with real architecture: different crowns, set-backs, fins, cores, balconies, podiums, roof gardens, helipads, sky lobbies; several clearly taller towers in a composed skyline round Tokyo Tower (which stays the hero, nothing tall straight behind its body); warm lit windows in many buildings, also in the haze layers, a few that go on and off in the 40 s loop, roof beacons; low sun light on the left faces. It is late golden afternoon, not night. Flat straight-on elevations (one thin shaded side strip as the film does), no real building copied, no names, no signs.

## 9. The choice (main session, after the rival round; wins over 8)
Taken into the film: map "warm paper and forest" and city "architect's skyline". The losers stay in film2v3m1, m3, c2 (read only, to take ideas from). The judges' lists: `shots/v31/judges.json` (mapOwner, mapArt, cityOwner, cityArt).
- **Map, final look**: service area warm wheat, still clearly the brightest and warmest land, with two or three large quiet areas of young rice green (from m3, a third of its contrast, no small tiles) so that it is farmland and never desert; its hills olive to soft wood green, no whitish ridges. Outer land: fresh, deep Japanese woodland (between m2 and m3: more blue-green, no army olive, no near-black valleys). One clear blue sea (m3's), joined to C.sea. Fuji known at first sight. Lake Kasumigaura. 神奈川 wholly on the light land.
- **Lines**: m2's thickness, dark fine edge and cream casing. Four ordered exits, each square to its side of the yard. 栃木 to 茨城 one wide even arc, 茨城 with visible line before and behind the parked truck: no hook. Light: tapered bright streaks, evenly spaced, one outward pace, seen at phone size. Round growing tips. End places with a centre dot, through places plain.
- **City, final look**: c1's composition with c2's warmth in moderation: warm left edges, lit floors, lobbies and crowns with a logic (no confetti), about 8 to 9 % lit; haze towers with different crowns that fade into the sky; soft warm glints in the water below; quiet behind the ferris wheel; crane and slanted tower apart; clean depot roof.

## 10. The building marks on the map (owner, 2026-12-26; wins over all above)
"For the company / warehouse logos or graphics on the map scene, it looks kind of odd (does it represent the building view from above?) I think this looks a bit confusing regarding what it is so maybe it needs some changes with how it looks there." The rest of the film "looks very nice" and stays as it is.
Result to reach: at first glance, at 100 % on desktop and phone, anyone sees "this is the company's building", and which of the three is the head office. The company's building as the viewer already knows it from scenes 02 and 05 (straight front view: white walls, navy roof edge with the vermilion line, dock doors, office windows, 三豊運輸 on its navy band), reduced to a few large, clean shapes. No view from above, no parking bays, no roof ridges. 志木 and 入間 are clearly smaller sisters of the same family.

## 11. Whole-film check, map framing, loop, scene bar (owner, 2026-12-26; wins over all above)
His words: "Do a thorough consistency / scene, and design checks for this video overall." "For the map scene on pc I feel like the main section is a bit skewed to the right side, having the left section of the map kind of feel like its open. Try to adjust the way this is shown on the pc wide screen." "for the final sections make sure it can be looped smoothly (when the animation ends to the end on the website it should be able to loop there unless the user clicks on the bottom scene selector kind of bar)." "that scene selector bar and the small model of the truck could also be remade into something more appropriate / visually a better version graphically and fit for our website and that doesnt overlap completely the colors of the video in the back."
Results to reach:
- **Map on wide screens** (tablet landscape to ultra-wide): the light service area is the balanced middle of the picture, with land on one side and sea on the other in good proportion, no large empty side; the headline has left by then, only the two buttons and the caption lie at the lower left and must not cover the service area, a name, a mark or a route. Phones stay as they are.
- **Finale**: goes on for ever, every 40 s the same, with no step in the picture, the page, the bar or the speed; only a click on another scene (or pause) leaves it. The bar shows a calm, finished state while it loops.
- **Scene bar and its truck**: made anew as a first-class, corporate control that belongs to the site (its navy, white, vermilion accent, its type, its square-ish shapes) and to the film (its truck). It has its own quiet ground, so that it is clear over town, hall, road, map and sea alike and never melts into the picture; the five scenes are told apart, the present one is obvious, done and still to come differ, and it invites a click. The truck is the film's truck, small but well drawn, driving along the line, wheels on it. Same five buttons and aria labels, keyboard focus, touch height 44 px or more, reduced motion, forced colours, pause button in the same family. No new wording beyond the scene names already on the page.
- **Consistency**: the same thing looks the same in every scene (our truck, our warehouse, sign, colours of roof edge and stripe, light direction, shadows, line weights, skies, clouds, road furniture, water, trees); each scene is as finished as the best one.
