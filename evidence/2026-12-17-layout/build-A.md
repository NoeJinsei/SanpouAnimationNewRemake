# Builder A: draft6 -> draft7 (index, safety, company)

Script: `build-A.py` (idempotent only on a fresh draft6 copy; CRLF kept). Check: `check-A.mjs`, `wraps-A.json`.
Business, reasons, network, fleet, receiving: no entry for A, byte-identical to draft6.

## Applied (4 of 4)
- **home-hero-06** (index): `<p class="more-row">…選ばれる理由を見る…</p>` moved out of `#reasons .sec-head` to just after `</ol>`, inside `.split`. Needs CSS half home-hero-06-css (X): until it lands, the button is a third child of the split grid.
- **home-hero-08** (index): `#company` section moved before `#recruit`; classes swapped (`#company` -> `section`, `#recruit` -> `section band`). Order now: service, reasons(band), network, fleet(band), company, recruit(band), news, CTA.
- **service-03** (safety): `#maintenance` table.ledger.sf-checks replaced by `<ul class="sf-items">` with two `li.sf-item` (日常点検 / 定期点検); same words and `nw` guards; section keeps `band`.
- **service-10** (company): `figure.co-map` moved from `#access` to `#bases`, between `.sec-head` and `ul.base-cards`. `#access` container is now `split split-4-8` (sec-head, then one div with table + Maps link); inner `split split-6-6` wrapper removed. Needs CSS half service-10-css (X) for the centred map.

## Diffs (draft6 vs draft7, whitespace-trimmed)
- index.html: line 198 `more-row` removed; re-added after `</ol>` (l.225); recruit block (l.292-310) now after company; company `class="section band"` -> `"section"`; recruit `"section"` -> `"section band"`.
- safety.html l.162-168: table (7 lines) -> one `<ul class="sf-items">` line.
- company.html: figure.co-map (12 lines) moved from l.269-281 to l.214-225; l.255 `container` -> `container split split-4-8`; `<div class="split split-6-6">` and its closing `</div>` removed.

## Checks (draft7, 8 pages x 320/390/768/1440)
Overflow 0 and console errors 0 everywhere; internal links and #anchors all resolve. Div/section/figure tags balanced in all three edited files. wraps.mjs on safety items at 390 and 1440: no split words, no particle-initial lines. Page heights at 1440 now: index 8554, company 7511, safety 4636 (company grows with the map move; wider CSS pending from X).
No Japanese wording changed; hero section and scripts untouched.
