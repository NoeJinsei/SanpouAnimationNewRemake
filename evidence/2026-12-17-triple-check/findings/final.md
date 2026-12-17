# Final pass on draft6 (key: final)

Builder X applied: the six site.css rows (design-01b, 02, 06, 07, 08, 11b) by `fix-X.py` (exact-string, each
matched once, CRLF kept), and facts-03 in the proposal (`build.py`, rebuilt). Builders A and B had already
applied their 18 rows (`fix-A.md`, `fix-B.md`). Then the full QA was run again on all 21 pages of draft6.

## What was checked (scripts and outputs in `qa/`)

- `fixes.mjs`: all 24 confirmed page rows present in draft6 (strings for markup rows, measured in the browser for
  CSS rows). draft6 24 / 24; draft5 0 / 24 (so every check really tells the two apart).
- `browser.mjs`: 21 pages x 320, 390, 768, 1024, 1440. Document width = viewport on every run (0 overflow),
  0 console errors or warnings, 0 failed requests, JSON-LD parses on all 20 pages that carry it, 0 missing
  in-page anchors, one h1 each. 404 tested from a relative-path copy (`qa/404rel/`). The only boxes outside the
  viewport are clipped by design: the hero stage and the map SVGs, the forms' off-screen honeypot, and the
  breadcrumb's last item on the three news articles (ellipsis). Identical to draft5 on every page and width.
- `static.py`: tag balance (well-formed), duplicate ids, heading order, img alt, labels, every local link,
  `#anchor`, image, stylesheet and script target: 0 issues (draft5 also 0).
- `verbatim.py` (the site's own `tools/check_verbatim.py` extractor, read-only): against current, the 代表挨拶
  differs only by proposal No.29's sentence; privacy body (144 blocks), both consent texts and both consent
  labels identical.
- Shared blocks (`blocks.cjs` on draft6): recruit-entry now in the recruiting phone-bar group (4 pages, one
  variant); every other block as in draft5.
- `wraps.mjs` on all 18 changed texts at 390 and 1440: overflow 0, no split word, no particle-led line.
- Proposal: `shots/copy/verify_proposal.py draft6` gives the same result as for draft5 (only No.23's hidden date
  slot, by design). Its text about the receiving phone button was updated to the new label 「志木に電話する」.

## Verdict per page

| page | verdict |
|---|---|
| index | clean (link cards top-aligned; footer 1100-1400 fixed) |
| business | clean (3PL guards; card titles in a row now level: 24/24 px at 1024, was 24/36) |
| reasons | clean (caption 新潟県新潟市方面) |
| fleet | clean |
| network | clean (志木 label column 88 px at 320, was 38; labels one line at 320/360/390) |
| receiving | clean (phone bar 「志木に電話する」) |
| safety | clean (policy item 3 guards) |
| company | clean (history years one line at 320; gap under 代表挨拶 24 / 40 px at 390 / 768, was 56 / 88) |
| terms | clean (倉庫の種類, 第575号、 guards) |
| recruit | clean (免許 guards) |
| recruit-requirements | clean (）で guards, both tables) |
| recruit-entry | clean (recruiting phone bar; driver card names the vehicles; フォークリフト guards) |
| news | clean |
| news-20260620 | clean |
| news-20260515 | clean |
| news-20260401 | clean (applicants' band links 採用情報を見る) |
| contact | clean |
| privacy | phones fixed; one low finding left above 768 px (final-01, owner's choice) |
| sitepolicy | clean (credit in one guard) |
| sitemap | clean (関東1都6県と新潟県新潟市方面) |
| 404 | clean (relative-path copy: 0 overflow, 0 errors) |

## Partials and sources that need the same change at integration

- `css-src/20-components.css` (design-02), `css-src/30-header-footer.css` (design-08), `css-src/55-info.css`
  (design-01b), `css-src/60-company.css` (design-06, design-07), `css-src/62-legal.css` (design-11b); then
  `tools/sync.py` regenerates site.css.
- `partials/form-entry.html` (proof-03: フォークリフト / （技能講習修了）).
- The recruiting phone bar and the applicants' band are draft variants that are not yet partials: when they
  become partials (`mobile-bar-recruit`, `cta-recruit`), recruit-entry.html takes the recruiting bar and the
  band keeps 採用情報を見る -> recruit.html. The receiving bar's label 「志木に電話する」 belongs to its own
  receiving variant.
