# Mobile lens (390 px), all 21 pages of draft4

Method: Playwright at 390x844 (isMobile, touch) on every draft4 page (height in screens, sideways overflow, tap targets under 44 px, text under 13 px, fixed elements, tables, scroll boxes, anchors under the 60 px header, drawer, bar behaviour at the page end); the 149 phone shots; 18 live carrier pages opened at 390 px on 2026-12-17 (日本通運, ヤマト運輸, 佐川急便, 福山通運, 西濃運輸, トナミ運輸, 丸和, 鴻池運輸, 千葉通運, 豊興ロジスティクス, ロジクエスト, キユーソー流通システム, 丸正運輸, 名正運輸, MBK, 南総通運, 是則運輸倉庫, まことサービス). Raw numbers: `mobile-measure.json`.

## Five proposals (mobile.json)
1. recruit pages: the bar's form button should be 採用エントリー (medium).
2. The 8 entry buttons use `#job=` and open the entry page at the top; use `?job=…#form-area` (medium, markup only, tested).
3. Footer TEL links are 20 px high (low).
4. Drawer opens with the call block 255 px below the fold and the bar covered (low).
5. Map depot pins are 13 px (low, the list below the map is the safe route).

## Verdict per page
- index: 12 screens, in line with live carriers at 390 px (日本通運 11.9, 丸正 10.5, まこと 10.2 screens-worth of px). Hero CTAs reachable, cards stack cleanly, news rows are whole-row links (stretched ::after). Fine.
- company / fleet / network / receiving / safety: ledger tables become 358 px two-column rows, no sideways scroll; jump chips (2-up) work, anchors clear the header; the receiving page's live status and weekday strip are strong on a phone. Network: see proposal 5.
- business: 13 screens with four illustrated service blocks; long but chip-navigated; leave (design is the owner's).
- reasons / news / news-2026xxxx / sitemap / sitepolicy / terms / privacy: no sideways overflow, readable at 13 to 16 px; privacy is 15.7 screens by nature.
- recruit / recruit-requirements: proposals 1 and 2. The two job tables read well stacked; entry buttons are 48 px.
- recruit-entry / contact: inputs 358x48 at 16 px (no iOS zoom), tel/email/numeric keyboards set, radios and checkboxes sit in 48 px rows, steps shown, consent box is a focusable region with overscroll-behavior: contain, the bar steps aside over the form. Already very good.
- 404: the 1538 px overflow in my run is an artefact of the mock server (the page loads /assets from the server root, not draft4/assets); not a finding.

## Already good (keep)
Header 60 px with a 60x48 menu button; bar 56 px, hides over CTA bands and forms, hidden in short landscape, body padding 56 px (no footer link covered, 9 pages checked); drawer scroll lock, Esc, focus return; every internal anchor (about 70) lands below the header; no content text under 13 px (12 px only on English eyebrows, the header tagline and the メニュー label, a size 福山通運 and 佐川急便 also use); zero sideways overflow on 20 of 21 pages; every footer nav link and breadcrumb is 44 px high.

Not proposed (no evidence): consent box height (already scrollable, focusable, contained), page-index chip arrows.
