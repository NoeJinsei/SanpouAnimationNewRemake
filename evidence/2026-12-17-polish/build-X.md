# build-X: shared parts and site.css (draft5), 2026-12-17

Script: `build-X.py` (run once on draft5 after build-A/B/C; every replacement asserts its anchor count). The HTML
part ran first; the CSS part was re-run alone after one anchor assumed LF line ends (site.css is CRLF like the pages).
A copy of draft5 before this step is in `shots/tmp-draft5-pre-X/` (gitignored).

## Built (9 of 9)
- P-14 index: the よくあるご質問 row moved from #reasons to #service; site.css `.page-home :is(#reasons, #service) .more-row + .more-row`.
- P-15 index: `<ul class="lineup home-fleet-art" aria-hidden="true">` with the six `svg.lu-truck` copied from fleet.html #count;
  `.home-fleet-head { align-items: start; margin-bottom: 0; }`, the phone 24px margin rule removed, the new rules appended.
- P-16 recruit, recruit-requirements, news-20260401: block renamed `shared:mobile-bar-recruit`, aria-label 電話・採用エントリー,
  form half `recruit-entry.html#form-area` 「採用エントリー」.
- P-17 receiving: block renamed `shared:mobile-bar-receiving`, tel `+81-48-487-6181`, `aria-label="志木営業所に電話する"`.
- P-18, P-19, P-20, P-21, P-22: appended to site.css under 「polish pass 2026-12-17 (draft5)」.

## Measured (draft4 -> draft5, Playwright, `shots/tmp-draft5-pre-X/measure-x.mjs`)
- #fleet band 359 -> 453 px (1440), 425 -> 475 px (390); six silhouettes at 1440, four at 390.
- #service rows 12 px apart; #reasons keeps one row.
- お知らせ list 803 -> 960 px wide, 「お知らせ一覧」 at x 120 under the heading (1440); phone unchanged.
- fl-types table 1016 -> 972 px at 390; desktop unchanged (697).
- company external link 358 x 68 -> 340 x 44 at 390; `::after` content none.
- footer tel links 91 x 20 -> 91 x 49 at 390, footer height unchanged (1196); desktop unchanged.
- 「なし・取得予定」 175 -> 358 px wide at 390; desktop unchanged.
- phone bars: recruit pages 「電話する」 + 「採用エントリー」; receiving dials 048-487-6181; every other page unchanged.

## Partials and sources for the integration task (sanpou-site-v2, read only here)
- new `partials/mobile-bar-recruit.html`, new `partials/mobile-bar-receiving.html` (sync.py stops on a marker without a file);
  markers changed on recruit.html, recruit-requirements.html, news-20260401.html, receiving.html; an editing-note line in
  `templates/news-detail.html` (a recruiting notice uses `shared:mobile-bar-recruit` and `shared:cta-recruit`).
- `partials/form-contact.html` (P-12, built by B).
- css-src: 45-home.css (P-14, P-15, P-20), 50-services.css (P-18), 20-components.css (P-19), 30-header-footer.css (P-22),
  65-recruit.css (P-21).
- unchanged: partials/mobile-bar.html, header.html, drawer.html, footer.html, cta.html.
