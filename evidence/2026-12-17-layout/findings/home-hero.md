# Layout review: home page, hero section, and the shared header, footer, contact band and phone bar (draft6)

Method: full-page shots of draft6 (`../before/index-draft6-desktop-0[1-4].jpg`, `-phone-0[1-6].jpg`). I measured the outline in Playwright with the real fixed header at 1440x900, 390x844, 1024x768 and 768x1024 (raw numbers in `home-hero-outline.json`), and the hero at 13 viewport sizes. Everything was compared with `../refs/outlines.json`, `summary.md`, `analysis-top-raw.txt` and the reference pieces (yahagi-unyu, meisho-unyu, nomura-unso, tonami). The findings with their exact fixes are in `home-hero.json` (13 items: 4 medium, 9 low, none high).

Note on the shots: `pageshots.mjs` sets the header to `position: static` and hides the phone bar, but the body keeps its `padding-top` (88 / 60 px) and `padding-bottom` (56 px). The white strips at the top and bottom of every `before/` shot are therefore artefacts of the shot, not of the page. On a real screen, the bottom of the phone page and the first desktop screen are correct.

## Measured outline (draft6 index)

| | 1440x900 | 390x844 | reference median |
|---|---|---|---|
| header | 88 px, fixed, tel + contact button | 60 px, fixed, メニュー button | 100 PC (21/38 fixed, 25/38 contact button) / 60 SP |
| hero | y 88, h 720, bottom 90 % of screen | y 60, h 680, bottom 88 % | 90 % PC / 83 % SP |
| sections after hero | 7 (service 854, reasons 820, network 869, fleet 453, recruit 635, company 833, news 391) | 7 (1885, 1420, 1333, 475, 934, 1006, 530) | 6 headed sections; height median 678 PC (IQR 425-900), 716 SP |
| section padding | 96 px | 64 px | 80 PC / 50 SP |
| first contact call | in hero, 0.61 screens; header button; contact band at 84 % | in hero; bottom bar 電話する / お問い合わせ | in hero on 6/26; contact band before footer on 27/38 |
| footer | 601 px | 1,196 px | 582 PC / 699 SP (ours ranks 30th of 37 on SP, beside tonami 1,196) |
| total height | 6,775 px (22nd of 38) | 10,208 px (34th of 38) | 6,259 PC / 7,126 SP; small firms 6,064 / 6,228 |

## index: verdict

**Within the standard overall on PC. Two things are outside it: where the news sits, and the phone order inside three sections.** The phone page is long: an eighth block, and a fleet band that repeats POINT 02.

**Within the standard, keep:**
- The hero's size and place, at every size measured (bottom at 79-92 % of the screen from 320x568 to 1920x1080; reference 70-110 %, median 90 %). The phone hero ends exactly where the bottom bar starts, so the scene caption is never covered (home-hero-11).
- Copy on the left over the picture, with a primary and a secondary button in the hero (buttons in the hero on 10 of 34 references). Scene caption and progress bar along the bottom edge.
- Services directly after the hero (the first section on 12 of 38 references, second only to news). Four image cards in a row on PC, stacked full-width on a phone (the SP norm: 167 full-width placements in the references).
- Reasons as a side heading plus 2x2 cards. Network as map plus area list plus bases. Company as heading plus link cards. News as heading on the left with the list on the right.
- Section rhythm: white and grey bands alternate cleanly. Every PC section height is inside the reference IQR (news at 391 is a list and just under it). Padding of 96 / 64 is a little roomier than the median 80 / 50, which is fine.
- The contact band right above the footer (27 of 38) with phone and form side by side, and the phone bar hiding while the band is on screen.

**Outside the standard, or weaker than it:**
1. **News is last** (78 % of the page). In the references news is most often the first thing after the hero: 14 of 38 PC, median position 0.0 among sites that have news, and only 6 of 24 put it in the lower half. The 重要 holiday notice is 5.9 screens down on PC and 9.2 on a phone. Fix: move it under the hero as a short band (home-hero-01). Owner's call; keeping it is defensible at three posts a year.
2. **Phone order in network:** the map comes after the section's exit button, 801 px into the section (home-hero-02). **Recruit:** the picture comes after the buttons (home-hero-05). **Reasons:** the button comes before the cards (home-hero-06). All three are CSS-order fixes, and the PC layouts do not change.
3. **The fleet band repeats POINT 02** (32台, 軽1BOX to 13t) and is the eighth block. It is the main reason the phone page is 10,208 px, 34th of 38. Taking it off the home page is the simplest cut, because fleet.html stays linked from POINT 02 and the footer (home-hero-03). Owner's call.
4. **Every PC picture sits on the left** (map, recruit, company); the references alternate (right 262 / left 201). Flip recruit to the right (home-hero-04).
5. Small items: recruit comes before company, where the references put company first (0.46 against 0.75; home-hero-08). The services footer links are stacked one under the other instead of side by side (home-hero-07). A blank 92 px strip below the hero at 1440x900, which is within the standard (yahagi-unyu has the same) and is filled if news moves up (home-hero-09). The company figure is the only night picture and its top does not line up with the cards (home-hero-13).

If 01, 03 and 08 are all taken, the order becomes hero, news, services, reasons, network, company, recruit, contact. That is exactly the reference spine (hero, news, services, strengths, access/company, recruit, contact).

## Hero section: verdict (recommendations only, the film is not edited)

**Within the standard in size, place, copy position and buttons. Keep them.** The film is the one thing no reference has (16 sliders, 10 videos, 8 stills, no drawn animation): a differentiator in a standard frame.

The one hero point outside the standard is in the mock, not the decision. The mock still shows the site's original overlay: a 720x361 copy block with a 3-line sub over a wash .86 opaque at the left edge, left up for the whole loop. The references carry a headline plus one sentence. The owner has already chosen the fix in the film project: the faint patch with copy that clears after the opening (`round2/css/hero-copy.css` then `round2/css/light/patch-faint.css`). Carry it in at integration (home-hero-10). The headline wording is still open, and it is the owner's call, not a layout question.

## Shared header: verdict

**Within the standard, keep.** It is 88 px and fixed on PC (reference median 100, fixed on 21 of 38), and has two tiers: utility links, then the main nav with phone number, hours and a contact block. The phone number in the header is a minority choice (3 of 38) but suits a phone-first B2B client. On a phone it is 60 px and fixed (median 60) with a labelled メニュー button. 車両・設備 is not in the main nav; that is fine while POINT 02 and the footer link to it, and it matters if home-hero-03 is taken.

## Shared footer: verdict

**Within the standard, keep.** It is 601 px on PC (median 582) and contains the logo, all three bases with TEL and FAX, four sitemap columns, the Privacy Mark, the legal links and ©. That matches the reference content list (copyright 30/37, contact 28, address 15, tel 11, about 21 links). On a phone it is 1,196 px, the upper quartile but not an outlier (tonami 1,196, yoshikawa-trans 1,199, yamazen 1,203).

## Contact band: verdict

**Within the standard in place and content.** One weakness (home-hero-12): its navy (#0a1424) is almost the footer's (#0f2137), with no edge between them, so the last call and the footer merge into one 1,112 px dark block (about 1,830 px on a phone). Add a hairline at least, or better a band tone of its own.

## Phone bar: verdict

**Within the standard, keep.** A bottom bar with 電話する and お問い合わせ (13 of 38 references anchor one to the bottom). It hides while the contact band is on screen and returns over the footer, and the body's 56 px bottom padding stops it covering the © line. On 375x667 and 360x740 the hero's bottom edge meets the bar exactly.
