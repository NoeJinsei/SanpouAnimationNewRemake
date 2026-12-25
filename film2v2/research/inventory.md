# Inventory: the art of `round2/js/hero-port-b.js`, and how to use it on a canvas

**Proved.** `shots/v2/inventory/draw.html` + `node shots/v2/inventory/shoot.mjs` draws the Tower, a truck, the depot, four buildings and the airliner from the round 2 code on one plain canvas at 3x (`out-proof.png`), then every other drawing by itself (`out-*.png`). 0 errors. All pictures were looked at full size. `shots/` is not in git, so the code is at the end here.

## The decision: BAKE, do not ship round 2
1. `R2.load(src)` runs the round 2 file in a private window and hands its closed-over functions out (one inserted line).
2. `R2.bake(tree, paint)` makes a plain nested array: text becomes outlines (`F2GLYPHS`), colours go through `paint(hex)`.
3. A build script writes the arrays to one file, e.g. `film2v2/js/art.js`. At run time `paintArt()` (34 lines) draws them into sprites.
- **`paintArt` gives the same picture as `engine/vcanvas.js`: 0 to 0.002 % of points differ** over 46 drawings (gantry 0.137 % = its one text line that has no glyphs). So the film needs neither vcanvas (78 KB) nor round 2 (432 KB; 129 KB gzipped).
- Sizes: 33 baked drawings = 281 KB, 70 KB gzipped. The 21 worth keeping = 169 KB, 46 KB gzipped (the gantry alone is 34 KB: trim it).
- Baking needs no browser: `node shots/v2/inventory/node-bake.cjs` runs `load` and `bake` in plain Node (tested on Tower, depot, truck). Only `sprite` uses `document`.
- Cost: 0.6 to 5 ms a sprite, once (first one 40 ms: warm-up). Truck and Tower split into parts: 9 ms. A stamp is about 2 us to issue.
- vcanvas by itself also works. Traps: wrap the tree in `{t:"svg"}` with width, height, viewBox (a bare `g` gives a wrong box), and strip `data-cache` / `data-box` / `will-change` first or it caches bitmaps at the wrong scale. `R2.sprite` does both.
- Do not mutate a tree that round 2 returned: its parts are memoised and shared. `clean()` copies.
- Pass `time: null` to `Truck` for no exhaust wisps. Clip ids (`wBay0`, `wFork`, `nDepotDock`) are scoped per painted tree.

## Sprite rules
- `res` = device px per drawing unit AT THE SIZE USED: `canvasH / 1080 * zoomMax * k`. One sprite per size really used. A 5.7x bitmap drawn at 0.3x loses the SANPOU line; the same drawing baked for that size costs little.
- Set `imageSmoothingQuality = "high"`. Truck at k < 0.4: use the mini truck below; name still legible at k 0.6 (`out-parts.png`).
- Boxes in the table are measured to the pixel (nothing cut). Add 2 units of air on each side.
- Memory (w x h x res x res x 4 bytes): Tower H 840 at res 2 = 4 MB; warehouse 2015 x 600 at res 1.5 = 11 MB, at res 3 = 44 MB. Do not bake at 3x by habit.

## The table (units = the drawing's own; x0 y0 x1 y1 measured; "parts" = bitmap split needed for motion)
| Drawing | Call (line) | Anchor and box | Moves | Verdict |
|---|---|---|---|---|
| Tokyo Tower | `TokyoTower({cx,baseY,h,time})` 1748 | foot centre 0,0; H 840: -150 -839 150 0 | lift car, glass glint, lamp | **REUSE + repair** (below) |
| Mt Fuji | `FujiMountain({cx,baseY,w,ht})` 2430 | base centre; any w, ht. 1480 x 596, owner approved | still | **REUSE**, repaint per key |
| Range | `MountainRange({x,baseY,s})` 2378 | s .78: -515 -234 2040 0 | still | redraw: angular grey facets, fights soft hills |
| Building kit, 9 types | `cityNode(item,row)` 1438 | left foot 0,0; P 70 .. D 308 wide, 200 to 600 high | panes, crane | **REUSE shapes, new materials**; nearest row richer |
| Tower crane | `CityCranes(row,time)` 1512 | on building X, top +150 | jib, trolley, hook | reuse, far only; one per city |
| Sanpou warehouse | `Warehouse({x,y,scale,shutterOpen[3],time})` 2832 | scale 1.9: -92 -584 1923 16 | 3 shutters, forklift | **REUSE** for an elevation in scene 01 or the dock |
| Depot | `FinaleDepot(time)` 5389 | stage x 750-1178, y 750-1007.5; ground 1006 | shutter | **REUSE** in scene 05 (name centred, owner's choice) |
| Truck, side | `Truck({x,y,scale,distance,doorOpen,bob,pitch,time})` 478 | rear plane x 0, tyres y 98 of 0..102; 177.6 long; scale 1.9 = 352 x 179 | wheels, body, cab nod, door, flaps | **REUSE**, the film's one truck. Best drawing here |
| Small truck | `MiniRoadTruck(x,y,s,dir,pitch)` 5337 | rear foot 0,0; -5 -41 93 2 | body pitch | reuse under 100 units long; no name |
| Forklift | `warehouseArt().fk` 2550 (parts) | front axle 0,0 on ground; -47 -75 40 0 | wheels, mast, carriage, load | **REDRAW richer** for scene 02; keep parts and pose maths |
| Carton | `parcelArt(size)` 524 | bottom centre; 52 x 46 at size 50 | none | REDRAW: white box, only face-on; scene 02 needs brown kit + the 三豊運輸 box |
| Conveyor | inside `supplierArt` 863, `warehouseArt` 2730 | bed 285 long at 1.9, rollers r 1.6 | none | REDRAW: 9 units high, a detail, never a subject |
| Racking, stock | inside `warehouseArt` 2675 | 3 levels, silhouettes | none | drop as art; the stock patterns (PAT, LOAD) are a good start |
| Supplier building | `SupplierBuilding({x,y,scale,time})` 938 | scale 1.9: -120 -491 680 7 | forklift | drop (not in film 2). Window recipe (blinds, sheen, stock) worth copying |
| Street lamp | `streetArt().lamps` 4083 | stage coords, 126 x 281 | none | drop (city street only) |
| Vending, wires, fence | `streetArt()` 4022 | 152 x 113; poles 640 apart | none | drop vending; **poles are good for scene 01's country road** |
| Sign gantry | `expresswayArt().back/.front` 4420 | -20 402 1232 1004, two green boards | none | **REUSE** in a side view; near column is a separate layer in front of the trucks |
| Expressway lamp, deck | `expresswayArt()` 4420 | lamp 159 x 352 | none | lamp reuse; deck redraw |
| Airliner | `JetPlane({x,y,rot,gear,flap,...})` 4784 | main gear 0,0; -114 -89 119 0 | gear, flaps, spoilers | **REUSE** (unbranded). One bitmap, gear up, for scene 05 |
| Flight maths | `planeAt(time)` 4902 | 26 s cycle | all | drop: tied to the runway |
| Airport | `Airport(time)` 5364 | -4 675 760 1006 | train, sock, radar | drop (film 2 has no airport) |
| Birds | `birdD(K,x,y,s,al,be,ga,t1,t2)` 2270, `birdBeat` | one path string a frame, 20 to 35 wide | wings, turn | **REUSE as is** (`new Path2D(d)` every frame is cheap); owner's note is answered in it |
| Clouds | `CloudShape(kind,w,far)` 2154, 7 kinds | left foot, underside y 0; about .36 w high | drift | REDRAW richer: 2 tones, clean outline. Film 2 v1's three tones are closer; kinds 3, 4 (streaks) drop |
| Map truck | `MiniTruck()` 3682 | centre 0,0; 27 x 14.6 | turns | reuse at a small size, rules proved; steering `mapRuns` 3715 / `mapTruckAt` 3779 is the good part |
| Map depot | `MiniDepot(w,hq)` 3566 | foot centre; 26 wide = 28 x 19 | none | redraw larger: thick ink pictogram |
| Motion helpers | `truckMotion` 302, `whForkPose` 2823, `mapRunEase` 3644 | pure functions of time | | copy the maths |

**Nothing in round 2 exists for:** trees, fields, houses, river, bay water, boats, suspension bridge, truck from the rear or three-quarter, warehouse interior, box in the hand of the camera. Those are new drawings, and the kit above sets the hand they must match.

## What the full-size pictures show
- **Two hands in one cast.** Truck, depot, warehouse, plane, forklift, gantry carry a navy ink outline (truck 2.4 to 2.6 units at scale 1.9 = about 5 film units). Tower, city, Fuji, clouds have none. Beside each other at 3x this is the most visible inconsistency. Pick ONE for v2. Recommendation: **no outline**, as in the reference films. `cmp-ink.png` (left with, right without) shows the truck holds up: the cab still separates by value. Do it in `clean()`: drop `stroke` when it is `#101F36`. Then give the white box a periwinkle edge (`#c3cfe3`) where it stands on pale sky or white wall. Depot and warehouse: their outline is a filled ink polygon behind, the first ink-coloured path in the tree; remove that node. In the depot match it by its place, not by colour alone: the navy name band is the same ink colour.
- **The name sits left on the truck's box** (and left of centre over the warehouse's bays), not centred on its face as the brief asks: move both when baking.
- **City "near" look is dull on purpose and wrong here.** `CITY_LOOK.near.air = -0.3` mixes everything toward navy, so glass and white turn grey (`cmp-air.png`). Use `air: 0` for the near row and .25 / .5 / .75 going back.
- **One blue key.** `out-materials.png` is the same kit with six new materials (cream, teal, coral, lilac, sand, indigo): it looks like a different, much richer set, with no redrawing. A blanket tint over old colours (`bD-gold`) goes muddy: change materials, do not tint.
- For the atmosphere set `DAY.cityAir` (what distance mixes toward) to the scene's horizon colour and `DAY.cityNavy` (what shade mixes toward) to its shadow colour, BEFORE the first building of that key is made. `cityPal` memoises by material + air, so give each scene its own material names or load the file once per key (6 ms).
- Kit buildings are grids of equal rectangles. Good at 300 units high and below. A building over 450 units high or in the front row needs: a ground floor with awnings, 3 to 5 windows with blinds or plants, one roof object, one lighter edge toward the sun. Billboard bars on type B and P read as lettering bars; fine far away, leave blank near.
- **Tower: floor reached, five faults at 3x to repair** (`zoom-tower.png`): (1) diagonal ends poke past the rails as little points, under the main deck and white over orange at each joint; clip panels to `[Y(b), Y(a)]` in `panel()`; (2) the outer hangers end in square stubs beside the arch: stop them on its upper chord, line 1895; (3) the arch is 22 straight pieces: `N = 44` (line 1881); (4) the lift car shows cut up behind the X: leave the lift out, or run it only from girder to deck; (5) a hairline between glass rows: overlap boxes by .5. To go past it: a second, finer bracing between the X's (two more thin struts a panel), a lit and a shaded chord on each post (1 tone), railings on both decks, deck windows with 2 warm panes, stairs zigzag in one leg, trees round the feet.
- Fuji: at 3x the snow edges are slightly faceted where curve pieces meet; invisible at film size. Keep.
- Latin letters: round 2 asks for Archivo, which is not in `vendor/fonts`, so its film shows a system font. The outlines (Noto Sans JP Bold) look better. Missing glyphs: **B and H** (ITABASHI EXIT). Add with `film2/tools/make-glyphs.py` into a v2 copy.
- Text anchor middle counts the trailing letter-spacing, as SVG does; the depot's `+3` corrects for it. `outline()` keeps that.

## The code (as run in the proof; two measuring helpers left out)
Load order for the kit: `engine/vcanvas.js` (only for `R2.sprite`), `film2/js/glyphs.js`, `round2/js/hero-port-a.js` (JRMAP), then this.
```js
/* R2: brings the drawings of round2/js/hero-port-b.js (h() trees) into Canvas 2D sprites. No fonts, no DOM.
   Needs, loaded before it: engine/vcanvas.js (VCanvas), film2/js/glyphs.js (F2GLYPHS), a global JRMAP (only for the map). */
var R2 = (function () {
  "use strict";
  var NAMES = ("h DAY COLORS CONTENT mix TokyoTower FujiMountain MountainRange Truck truckArt truckMotion parcelArt warehouseArt Warehouse whForkPose " +
    "WH_FORK CITY_MAT supplierArt SupplierBuilding supForkPose cityRow cityNode cityPal CITY_LOOK CITY_MATS SKYLINE_SIZE CityCranes CloudShape birdD birdBeat BIRD_KIND " +
    "streetArt STREET expresswayArt finaleGroundArt FinaleDepot Airport MiniRoadTruck JetPlane planeAt planeArt MiniTruck MiniDepot").split(" ");
  // the file keeps everything in one closure: hand the wanted functions out through one inserted line, on a private window
  function load(src) {
    var tail = "root.JourneyPort._scenes = {", at = src.lastIndexOf(tail);
    if (at < 0) throw new Error("anchor not found");
    src = src.slice(0, at) + "root.JourneyPort._kit = {" + NAMES.map(function (n) { return n + ":" + n; }).join(",") + "};\n  " + src.slice(at);
    var w = { JX_CLEAN_HERO: true };
    new Function("window", src)(w);
    return w.JourneyPort._kit;
  }
  var MISSING = [];
  function esc(n) { return String(Math.round(n * 100) / 100); }
  // one <text> as outlines (same face the film uses, Noto Sans JP Bold), honouring anchor and letter-spacing
  function outline(n) {
    var a = n.a, s = n.c.join(""), size = +a["font-size"], ls = +(a["letter-spacing"] || 0), k = size / 1000, w = 0, d = "", i;
    var miss = s.split("").filter(function (c) { return c !== " " && !F2GLYPHS[c]; });
    if (miss.length) { MISSING.push(s + " (" + miss.join("") + ")"); return n; }                      // left as text: add the glyph with film2/tools/make-glyphs.py
    for (i = 0; i < s.length; i++) w += (s[i] === " " ? .3 * size : F2GLYPHS[s[i]].a * k) + ls;
    var x = +a.x - (a["text-anchor"] === "middle" ? w / 2 : a["text-anchor"] === "end" ? w : 0), y = +a.y;
    for (i = 0; i < s.length; i++) {
      if (s[i] === " ") { x += .3 * size + ls; continue; }
      F2GLYPHS[s[i]].p.forEach(function (r) { for (var m = 0; m < r.length; m += 2) d += (m ? "L" : "M") + esc(x + r[m] * k) + "," + esc(y + r[m + 1] * k); d += "Z"; });
      x += F2GLYPHS[s[i]].a * k + ls;
    }
    var o = { d: d, fill: a.fill }; if (a.opacity) o.opacity = a.opacity;
    return { t: "path", a: o, c: [] };
  }
  /* a clean copy of a tree: bitmap caching off (the sprite IS the cache), text to outlines, every #colour through paint(hex) */
  function clean(n, paint) {
    if (n == null || typeof n === "string" || typeof n === "boolean") return n;
    if (Array.isArray(n)) return n.map(function (c) { return clean(c, paint); });
    if (n.t === "text") n = outline(n);
    var a = {}, k;
    for (k in n.a) if (k.slice(0, 5) !== "data-" && !(k === "style" && /will-change/.test(n.a[k]))) a[k] = n.a[k];
    if (paint) ["fill", "stroke", "stop-color"].forEach(function (p) { if (a[p] && a[p][0] === "#") a[p] = paint(a[p].length === 4 ? "#" + a[p][1] + a[p][1] + a[p][2] + a[p][2] + a[p][3] + a[p][3] : a[p]); });
    return { t: n.t, a: a, c: n.c.map(function (c) { return clean(c, paint); }) };
  }
  /* tree -> { c: canvas, w, h, ax, ay }: the shape E.stamp() of film2/js/engine.js takes. box = [x0, y0, x1, y1] in the
     drawing's own units, (ax, ay) = where its own 0,0 (or `origin`) falls in the box, res = device px per unit. */
  function sprite(tree, box, res, opt) {
    opt = opt || {};
    var w = box[2] - box[0], hh = box[3] - box[1], c = document.createElement("canvas"), o = opt.origin || [0, 0];
    c.width = Math.ceil(w * res); c.height = Math.ceil(hh * res);
    var g = c.getContext("2d"); g.setTransform(res, 0, 0, res, 0, 0);
    VCanvas.render(g, { t: "svg", a: { width: String(w), height: String(hh), viewBox: box[0] + " " + box[1] + " " + w + " " + hh }, c: [].concat(clean([tree], opt.paint)) }, { width: w, height: hh, res: res });
    return { c: c, w: w, h: hh, ax: o[0] - box[0], ay: o[1] - box[1], res: res };
  }
  // a clean tree as plain nested arrays: this is what gets baked to a file and painted by paint.js
  function bake(n, paint) { return (function f(n) { return [n.t, n.a, n.c.filter(function (c) { return c && typeof c === "object"; }).map(f)]; })({ t: "g", a: {}, c: [].concat(clean([n], paint)) }); }
  return { bake: bake, missing: MISSING, load: load, clean: clean, sprite: sprite };
})();
```
Use: `K = R2.load(await (await fetch("/round2/js/hero-port-b.js")).text())`, then
`R2.bake(K.TokyoTower({cx:0,baseY:0,h:840,time:0}))`, `R2.bake(K.FinaleDepot(30))`, `R2.bake(K.JetPlane({x:0,y:0,rot:0,gear:0}))`.
```js
  // one building of the kit: type, width, height, look (near .. deep), material, variant. Foot at 0,0, left edge at x 0.
  function building(t, w, hh, look, mat, v) {
    var row = { look: K.CITY_LOOK[look || "near"], baseY: 0, items: [], N: 2 }, it = { t: t, x: 0, w: w, h: hh, v: v || 0, m: mat || K.CITY_MATS[t] };
    return K.cityNode(it, row);
  }
  K.CITY_LOOK.n = { u: 1, air: 0, lod: 2 }; K.CITY_MAT.cream = { f: "#f3dcb8", g: "#6f7fb8", hi: "#9fb0de" };  // teal #2f8f9a #46b3b4 #9fe0d2,
  building("D", 300, 380, "n", "cream");   // coral #e58f77 #ffe3bd #fff3dc, lilac #a99bd8 #f7e6c8 #fff6e4, sand #d8b48f #5f6aa6 #8d9ad0, indigo #4a4f96 #6a78c4 #b3b8ee
```
The painter, all the run time needs (`c` already scaled and moved so that the box's corner is at 0,0):
```js
/* the whole runtime a baked drawing needs: node = [tag, attrs, children]; no vcanvas, no round 2 code */
function paintArt(c, n, st) {
  st = st || { fill: "#000", stroke: "none", o: 1, fo: 1, so: 1, w: 1, cap: "butt", join: "miter", clips: {} };
  if (Array.isArray(n[0])) { n.forEach(function (k) { paintArt(c, k, st); }); return; }
  var t = n[0], a = n[1], v = function (k, d) { return a[k] == null ? d : +a[k]; }, p, s;
  if (a.display === "none" || t === "text") return;                         // text never reaches here: bake turns it to outlines
  if (t === "defs") { n[2].forEach(function (k) { if (k[0] === "clipPath") st.clips[k[1].id] = k[2]; }); return; }
  s = { fill: a.fill || st.fill, stroke: a.stroke || st.stroke, o: st.o * v("opacity", 1), fo: v("fill-opacity", st.fo), so: v("stroke-opacity", st.so), w: v("stroke-width", st.w), cap: a["stroke-linecap"] || st.cap, join: a["stroke-linejoin"] || st.join, clips: st.clips };
  c.save();
  (a.transform || "").replace(/(\w+)\(([^)]*)\)/g, function (m, f, q) {
    q = q.trim().split(/[\s,]+/).map(Number);
    if (f === "translate") c.translate(q[0], q[1] || 0); else if (f === "scale") c.scale(q[0], q[1] == null ? q[0] : q[1]);
    else { c.translate(q[1] || 0, q[2] || 0); c.rotate(q[0] * Math.PI / 180); c.translate(-(q[1] || 0), -(q[2] || 0)); }
  });
  function shape(t, a) {
    var p = new Path2D(), v = function (k) { return +(a[k] || 0); };
    if (t === "path") return new Path2D(a.d);
    if (t === "rect") { var r = Math.min(+(a.rx || a.ry || 0), v("width") / 2, v("height") / 2); p.roundRect(v("x"), v("y"), v("width"), v("height"), r); }
    else if (t === "circle") p.arc(v("cx"), v("cy"), v("r"), 0, 7);
    else if (t === "ellipse") p.ellipse(v("cx"), v("cy"), v("rx"), v("ry"), 0, 0, 7);
    else if (t === "line") { p.moveTo(v("x1"), v("y1")); p.lineTo(v("x2"), v("y2")); }
    else { var q = a.points.trim().split(/[\s,]+/); for (var i = 0; i < q.length; i += 2) p.lineTo(+q[i], +q[i + 1]); if (t === "polygon") p.closePath(); }
    return p;
  }
  var clip = /#([^)]+)/.exec(a["clip-path"] || "");
  if (clip) { p = new Path2D(); st.clips[clip[1]].forEach(function (k) { p.addPath(shape(k[0], k[1])); }); c.clip(p); }
  if (t === "g") n[2].forEach(function (k) { paintArt(c, k, s); });
  else {
    p = shape(t, a);
    if (s.fill !== "none") { c.globalAlpha = s.o * s.fo; c.fillStyle = s.fill; c.fill(p, a["fill-rule"] || "nonzero"); }
    if (s.stroke !== "none") { c.globalAlpha = s.o * s.so; c.strokeStyle = s.stroke; c.lineWidth = s.w; c.lineCap = s.cap; c.lineJoin = s.join; c.setLineDash((a["stroke-dasharray"] || "").split(/[\s,]+/).filter(Boolean).map(Number)); c.stroke(p); }
  }
  c.restore();
}
```
The truck in parts, wheels turning, body pitching on its own (`out-parts.png`, five sizes; `g(tf, ...)` = `h("g",{transform:tf},...)`):
```js
  function truckParts(paint) {
    var a = K.truckArt(), flaps = [g("rotate(6 35.8 86)", a.flap[0]), g("rotate(6 134.6 79.8)", a.flap[1])], b = [-6, 0, 186, 102], o = { origin: [0, 98], paint: paint }, r = 1.9 * RES, w = [-12, -12, 12, 12];
    return { shadow: R2.sprite(a.shadow, b, r, o), under: R2.sprite(h("g", null, a.back), b, r, o), body: R2.sprite(h("g", null, flaps, a.frontA, a.cab), b, r, o), door: R2.sprite(h("g", null, a.door), [-2, 0, 28, 80], r, { origin: [0, 0], paint: paint }),
      tyre: [0, 1].map(function (i) { return R2.sprite(h("g", null, a.tyre, a.face[i], a.hub[i]), w, r, { paint: paint }); }), holes: [0, 1].map(function (i) { return R2.sprite(h("g", null, a.holes[i]), w, r, { paint: paint }); }) };
  }
  // x = the box's rear plane, y = the line the tyres stand on, k = film units per truck unit (1.9 = scene size), roll = distance driven, bob in truck units, pitch in degrees
  function drawTruck(c, T, x, y, k, roll, bob, pitch) {
    var at = function (s, px, py) { c.drawImage(s.c, px - s.ax, py - s.ay, s.w, s.h); };
    c.save(); c.translate(x, y); c.scale(k, k);
    at(T.shadow, 0, 0); c.save(); c.translate(92, -18 + bob); c.rotate(pitch * Math.PI / 180); at(T.under, -92, 18); c.restore();
    [50, 148].forEach(function (cx, i) { at(T.tyre[i], cx, -11); c.save(); c.translate(cx, -11); c.rotate(roll / k / 11); at(T.holes[i], 0, 0); c.restore(); });
    c.save(); c.translate(92, -18 + bob); c.rotate(pitch * Math.PI / 180); at(T.body, -92, 18); c.restore(); c.restore();
  }
```
