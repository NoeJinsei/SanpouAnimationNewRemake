# The home page 車両・設備 band removed (owner, 2026-12-17)

His answer to the layout review: "Yes, remove it". The band repeated POINT 02 (軽1BOX〜13t, 32台) and only 2 of
38 reference top pages have a fleet section. Removed from draft7/index.html; 車両・設備 stays linked from POINT 02,
the menu and the footer (no link pointed at #fleet). The section shading was re-alternated so no two neighbours
share a colour: 事業内容 (white), 選ばれる理由 (band), 拠点・配送エリア (white), 会社案内 (band), 採用 (white),
お知らせ (band, class added), contact band (navy). Phone page now 9,825 px tall as shot (10,240 before; references
upper quartile 9,044). Checked at 390 and 1440: no overflow, no console errors. After shots in this folder.

For the integration: remove the same section from index.html, add `band` to `.home-news`, and swap `band` between
#company and #recruit as above.
