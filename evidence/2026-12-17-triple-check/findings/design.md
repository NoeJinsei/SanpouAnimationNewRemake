# Design and structure QA: all 21 pages of draft5 (key "design")

## What was checked

- **Widths:** every page at 320, 390, 768, 1024 and 1440 px in Playwright (phone widths with touch and the mobile
  user agent, reduced motion). 404 was served from a root copy, so its `/assets` paths load.
- **Screenshots:** all 21 pages at 320, 768 and 1024, plus element shots. They are in
  `evidence/2026-12-17-triple-check/design-shots/` (`<page>-<width>-NN.jpg`, `z-*.png`). Earlier rounds already
  covered 390 and 1440 (`pageshots.mjs`), and those were measured again here.
- **Measured on every page × width (105 runs):**
  - horizontal overflow
  - text spilling out of its box
  - tap targets under 44 px
  - broken, stretched or upscaled images
  - console errors
  - a line-by-line walk of every text block for katakana, latin and number splits, kinsoku, particle-led lines and
    1-2 character widows
  - every button, chip, label and table head that wraps
- **Component survey (390 and 1440, all pages):** computed type, size, letter-spacing, height and radius of every
  button variant, h2, h3, eyebrow label and link-arrow, plus the padding of every section.
- **Link-card rows:** title alignment within each row at 768, 1024 and 1440.
- **Fixes:** every proposed fix was applied in the browser only, and measured again. No page was edited.
- **Live Japanese corporate sites opened in this run** (home at 1024, 会社概要 at 360):
  - 大和物流
  - 丸全昭和運輸
  - 篠崎運送倉庫
  - 中山運送
  - 西濃運輸
  - 福山通運
  - 南総通運
  - 名正運輸
  - 丸正運輸
  - 千葉通運

  Their 会社概要 tables on a 360 px phone either keep a fixed 110-121 px label column (中山, 西濃, 南総) or
  stack the label above the value (名正, 丸正). None of them lets a label break one character per line.

## Found clean

- No horizontal overflow at any width on any page (scrollWidth = viewport everywhere). The only box outside the
  viewport is the contact forms' off-screen honeypot, which is intended.
- 0 console errors on 21 pages × 5 widths.
- No broken, stretched or upscaled images.
- Tap targets:
  - Every control is at least 44 px tall, except three that are not real problems:
    - the service-card links (42 px), but the whole card is the hit area through `::before inset:0`;
    - the news titles (27 px), but the whole row is the hit area through `::after`;
    - inline links inside sentences, which are allowed.
  - The footer 「沿革」 link is 29 × 44 px.
- One component system, used the same way everywhere:
  - buttons: 48 px (`.btn`) and 56 px (`.btn-lg`), radius 4 px;
  - section padding: 96/96 on desktop and 64/64 on phones, on all 78 sections. The two exceptions (the first
    section on 募集要項, the sitemap top card) are deliberate;
  - section h2: Zen Old Mincho 36 / 26 px;
  - eyebrow labels: 13 / 12 px;
  - shared header, breadcrumb, in-page index, contact band and footer: identical on all pages.
- Focus ring: global `:focus-visible` (3 px accent, white on dark).
- Tablet range (768-1023) and 1024: every split layout reflows cleanly; tables, the 3PL diagram, the map, the
  forms and the receiving widget hold.

## Not proposed, and why

- **The header switches to the menu button below 1100 px.** 6 of the 10 live sites still show their full menu at
  1024. This is a deliberate breakpoint for a 7-item menu plus phone and contact, not an error.
- **Two-line buttons and in-page chips at 320.** Examples are 「ドライバー職に | エントリーする」 and
  「安全 | 教育・研修」. They break at the guards, which is normal at that width.
- **「3PL・ | 物流アウトソーシング」 heading at 1024 and 320.** It breaks at the guard, which is acceptable.
- **Mid-text breaks in the privacy body and the consent texts.** These texts are 原文のまま, and mid-word breaks in
  running Japanese body text are normal.
- **Uneven POINT card heights on 採用情報 (POINT 02 has 7 lines, POINT 01/03 have 2-3).** This is a content
  question, not a layout fault.

## Page by page

| page | verdict |
|---|---|
| index | Good at all widths. Only 事業内容 has a centred head among left-aligned ones (design-12). The link-card titles in the 会社案内 grid step by 12 px (design-02). |
| business | Good. The draft5 3PL paragraph breaks 担当\|者 and か\|ら at 1024 (design-03). The 関連ページ cards are misaligned (design-02). |
| reasons | Clean at all five widths. Only the shared card alignment applies (design-02, at 1024). |
| company | Several line-break faults: パワーゲー\|ト and アウトソーシン\|グ (design-05), 1975\|年 at 320 (design-07), 埼玉県入\|間市 at 320 (design-09). There is a residual 88 px gap under 代表挨拶 below 1024 (design-06). |
| fleet | Clean. Card alignment only (design-02). |
| network | **The worst layout fault on the site:** the 志木 table's labels break one character per line at 320-375, and at 360 every label breaks (design-01). Everything else is clean. |
| receiving | Clean at all five widths. |
| safety | Clean. Card alignment only (design-02). |
| recruit | Clean except 要普通自動車\|免許 at 320 (design-10). |
| recruit-requirements | Clean at all five widths. |
| recruit-entry | Clean. The form holds at every width, and the third job choice spans the row. |
| contact | Clean at all five widths. |
| news | Clean. Card alignment only (design-02). |
| news-20260401 | The applicants' band links よくあるご質問 to the customer FAQ (design-04). Otherwise clean. |
| news-20260515 | Clean. |
| news-20260620 | Clean. |
| sitemap | Clean at all five widths. |
| privacy | Body is 原文のまま. On phones the 安全管理措置 heads run to four lines (design-11, layout only). |
| sitepolicy | Clean except the photographer's name splitting at 1024 (design-13). |
| terms | Clean except 「倉庫の種\|類」 at 320 (design-11). |
| 404 | Clean (tested from a root copy so `/assets` paths resolve). |
| all pages (footer) | Two navigation links wrap between 1024 and about 1240 px (design-08). |
