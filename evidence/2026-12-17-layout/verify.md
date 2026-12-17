# Adversarial check of the layout findings (draft6), 2026-12-17

Three review files went in, with 35 findings: `home-hero.json` (13), `service.json` (12) and `rest.json` (10).
I measured every finding again on draft6 with the real fixed header, at 1440x900 and 390x844, plus 1920, 1366, 1024
and 375 for the hero (`verify-tools/measure.cjs` -> `measure-draft6.json`). I counted every claimed pattern again
from the reference data (`verify-tools/refstats.py`, reading `refs/outlines.json` and `shots/layout/top-rows.json`).
I also applied every fix I accepted in a browser on top of draft6, without editing draft6, and measured the result
(`verify-tools/tryfix.cjs` -> `tryfix.json`, with crops in `verify-tools/shots/`). I checked prior decisions in the
site's git history and in the earlier review pages.

## Result

| | count | ids |
|---|---|---|
| Confirmed, to build in draft7 | **11** findings (13 entries: two are split into an HTML half and a CSS half) | home-hero-02, -04, -05, -06, -08; service-03, -10; rest-01, -02, -03, -05 |
| Confirmed, not built: owner, company or hero | **10** | home-hero-01, -03, -10 (hero), -11 (hero, keep); service-01, -02, -04, -12; rest-04, -10 (keep) |
| Rejected | **14** | home-hero-07, -09, -12, -13; service-05, -06, -07, -08, -09, -11; rest-06, -07, -08, -09 |

Builders: A 4 entries (index x2, safety, company), B 2 (contact, recruit), X 7 (site.css), NONE 10.
Severity of what gets built: 3 medium (home-hero-02, rest-01, rest-02) and the rest low. Nothing is high.

**Answer to the owner's question, after the check:** the frame of every page is within the Japanese corporate
standard. That covers the header, the hero's height and copy position, the sub-page title band, the breadcrumb, the
section rhythm, the contact band before the footer, and the footer. The page orders are within it too. The fixes
that remain are small. On the home page, the phone order inside two sections, one image side and the order of
company and recruit. Contact starts its form 1.5 to 2 screens down. Recruit does not end on its entry block. The
sitemap is long, and one privacy column sits empty. The one large gap is pictures: no own photos anywhere, and none
on the safety page. Layout cannot close that gap; it needs the company's photos.

## Corrections made while confirming

- **home-hero-04: the finder's CSS does not work.** `.home-recruit > figure` has specificity (0,1,1) and loses to
  `.split-6-6 > :first-child` (0,2,0), so nothing moves. I tested a corrected selector,
  `.home-recruit.split-6-6 > figure`, and the picture moves to the right at 1440 and 1024. The evidence is restated
  per site: 33 of 38 reference top pages put inline pictures on both sides below the hero, and none puts them on
  the left only.
- home-hero-01: news sits in the lower half on 7 of 24 sites, not 6 (yatagawa-logi was missed). I added that the
  current place was a deliberate change made on 2026-11-19 (site commit d2fbc9a). That change came from the earlier
  survey, and it is why I kept this finding as the owner's call at low severity: the current place is a minority,
  but it is inside the standard.
- home-hero-08: of the 12 reference tops whose headings show both company and recruit, 9 put company first. The
  finder's numbers were medians only.
- service-01: on my count, company pages carry a median of 6 pictures (q1 3) and services pages 9 (q1 5). The
  finder gave 8 (IQR 4-12). The conclusion holds: company, fleet, safety and receiving are all below q1.
- rest-10: the finder's reference figures for the phone footer were wrong. The correct figures: top pages median
  699 and q3 1,086; company pages median 774 and q3 1,201; services pages q3 1,202. Our 1,196 is at the upper
  quartile, at the edge but within.
- rest-05 is limited to privacy.html, because `.lg-sec` exists only there. I added the site's usual `min-height: 760px`
  guard to the sticky rule.
- service-10: I added the CSS half the finder left implicit. The map well is `var(--band)` and would disappear
  inside the band-coloured #bases.
- home-hero-02 and -05 change the same site.css rule (line 1093), which the fix replaces as a whole. Build them
  together.

## Rejected, with reasons

| id | reason |
|---|---|
| home-hero-07 (two links stacked under the service cards) | Taste, with no reference count. The stacking was a deliberate choice (site.css line 1021 comment). |
| home-hero-09 (92 px blank strip under the hero) | Within the standard by the finding's own evidence (yahagi-unyu has the same strip). It disappears anyway if the owner takes home-hero-01. |
| home-hero-12 (contact band and footer both navy) | No reference count behind "set apart by colour or photo". It is a judgement on colour, not on layout. |
| home-hero-13 (company figure is a night picture, tops 16 px apart) | Measured at 14 px. A misalignment that small is taste. The palette point has no reference basis, and the picture's place in the greeting is already covered by service-04. |
| service-05 (sticky heading on every split-4-8) | The finding's own table rates split-4-8, with the heading left above a long column, as a standard JP form. A sticky heading is not a reference pattern. The legal-page case, where the reference norm differs, is kept as rest-05. |
| service-06 (hide link-card descriptions and compact the footer on phones) | Each block is within the standard, and the footer is at the sub-page q3. Hiding the descriptions is an editorial cut, not a layout fix. |
| service-07 (remove the art-transport drawing from fleet #lineup) | It conflicts with service-01: fleet already has fewer pictures than the q1 of services pages (5), and removing one widens the gap. The drawing shows the company's trucks under 保有車両. The drawings the owner let go (2026-12-16) were different: they showed nothing related to their section. Replace it with a truck photo when there is one (service-01). |
| service-08 (2:1 pictures in a 3:2 series) | The 2:1 crop is deliberate: `.crop-bay` hides the drawn Tokyo Tower of art-loading-bay (site.css line 370). A 3:2 crop would show the Tower again. |
| service-09 (sticky picture in business #warehouse) | The finding itself says uneven zigzag lengths are normal. It is taste. |
| service-11 (the h1 sits at different heights in the title band) | No reference basis. A title centred vertically in a fixed band is the common build. The difference only shows when moving between pages. |
| rest-06 (no band alternation on sitepolicy) | The evidence is first screens only, and the finder notes that alternation further down was not measured. |
| rest-07 (step-up panel on phones) | Taste, with no reference count. |
| rest-08 (recruit intro split 7-5) | One reference site, so it would copy that site rather than follow the standard. Taste. |
| rest-09 (drop the ご案内 cards from news articles) | Within the standard by its own numbers (article pages 2,671-2,772 px at 1440 against a median of 2,591, and under q3 on a phone). It would remove a block for no standard-based reason. |

## Owner and company items (not built)

- **home-hero-03, the fleet band on the home page (medium).** It repeats POINT 02. Only 2 of 38 reference home
  pages have a fleet section. The phone page is 10,208 px, above the reference q3 of 9,044. The band was rebuilt in
  draft5 as the answer to his own "looks unfinished" item, so it is his decision.
- **home-hero-01, news under the hero (low).** Optional, as explained above.
- **service-01, service-02, service-04 and rest-04: photos.** These are the company's own trucks, depots, staff,
  safety practice and a portrait for the greeting (or no portrait). All are already on his list (polish triage
  item 7, and the 2026-12-16 review).
- **service-12, the receiving page's closing band.** It waits for P-17.
- **Hero (recommendations only, nothing edited):** home-hero-11 keeps the hero's size and place as they are. Its
  bottom is at 84-92 % of the screen at every size, against a reference median of 90 % on PC and 83 % on phones.
  home-hero-10 carries the owner's chosen faint patch and copy-clearing into the site at integration. The headline
  wording is still his open question.

## Build notes for A, B and X

- A and X both touch index.html's #reasons (home-hero-06), and A and X both touch company #bases (service-10).
  Each half is a separate entry, and both halves must land in draft7 before shots are taken.
- After the builds, check that the backgrounds still alternate. With home-hero-08 the home page order is: network
  (white), fleet (band), company (white), recruit (band), news (white), then the navy contact band.
- In my browser tests no fix changed a word, and none caused horizontal overflow or a console error, at 1440, 1024
  or 390.
