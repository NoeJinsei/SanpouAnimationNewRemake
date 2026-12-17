# Builder B: draft6 -> draft7 (contact, recruit)

Script: `build-B.py` (run once on draft7; it moves existing markup byte for byte). Check: `chk-B.cjs`.
Only `contact.html` and `recruit.html` changed. The other 11 pages in B's list had no "B" entry, so they are the same as draft6. No wording, no fact, no CSS, no hero script was touched.

## rest-01 contact.html: form first, phones second
- The `<section ... id="tel">` block (draft6 lines 138-183, whole) now stands after the closing `</section>` of `#form`.
- Page index: `<li>` for `#tel` moved from first to second place; order is now フォームでの / お電話での / 採用へのご応募. The `nw` guards are unchanged.
- `#form` keeps `band`; `#tel` stays white and keeps `data-hide-mobile-bar`.
- Result: form section starts at y 476 (1440) and 470 (390), against 1365 and 1742 in draft6. Links to `contact.html#tel` still resolve.

## rest-02 recruit.html: the page ends on 応募方法
- `<section id="related">` moved to just before `#apply`; its class changed `section` -> `section band`.
- `#apply` class changed `section band rec-apply` -> `section rec-apply` (still `data-hide-mobile-bar`).
- Section order: why, jobs, flow, related, apply. Bands alternate (white, band, white, band, white). `</main>` follows `#apply`.

## Checks (draft7, 320 / 390 / 768 / 1440)
- Horizontal overflow 0 on both pages at all four widths.
- Console errors 0 on both pages at all four widths.
- In-page `#` anchors all resolve.
- `wraps.mjs` not run: no Japanese text was edited, only whole blocks moved.

## Diff
`diff -r shots/site-mock/draft6 shots/site-mock/draft7` shows only the two files above: the moved blocks, the class swaps and the one moved `<li>`.
