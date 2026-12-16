# Design lens: visual design and layout, all 21 pages (draft4)

Looked at: all 149 screenshot pieces in `shots-draft4` (desktop and phone), the 18 reference sheets, and 13 live
pages opened in this run (top pages of 中山運送, 大和物流, 丸全昭和運輸, 篠崎運送倉庫, ハマキョウレックス, 首都圏物流, 三鷹倉庫;
subpages: 首都圏物流 募集要項 / 車両紹介 / 沿革, 篠崎運送倉庫 会社概要 / 車両一覧, 中山運送 会社概要). 服部運輸倉庫 timed out.
Measured on draft4 in a real browser (Playwright): contrast of every text node on 18 pages at both widths, tap
heights on a phone, line breaks of every text block, and each proposal applied in the browser only (no file edited).

Ten findings in `design.json`. The two that matter most: **design-01** (the 車両・設備 band on the top page, the
"looks unfinished" item the owner raised) and **design-02** (on 入庫のご案内 the phone bar dials the head office, not 志木).

## Already good, keep it

- **Contrast**: 0 AA failures on 18 pages at 390 and 1440 (only the hero animation's caption is flagged, which is
  the hero thread). One accent (teal), navy ink, pale bands: coherent on every page.
- **Shared parts**: header, page head band, breadcrumb, in-page index (every chip 48px tall on both widths),
  contact band, footer: identical everywhere and well built.
- **Signature pieces that no reference matches**: the vehicle line-up with counts (fleet), the 3PL diagram
  (business), the live 受付時間 widget (receiving), the driver step-up chart (recruit). These are better than
  anything on the 13 live pages.
- **Forms**: step indicator, full-width choices on a phone, consent box, side help: at the level of 大和物流.
- **Line breaks**: a scan of every text block on 19 pages at both widths found one katakana word split (design-03)
  and no other real fault. The `.nw` work holds.
- No horizontal overflow at 390 on any page measured.

## Page by page

| page | verdict |
|---|---|
| index | Strong. Fix the fleet band (design-01); move 「お知らせ一覧」 under its heading (design-07). |
| business | Good: alternating rows, 3PL diagram, steps, FAQ. Nothing to change in layout; pictures repeat (design-04). |
| reasons | Good. POINT 02 splits ドライバー on both widths (design-03). Only page mixing a road photo with the illustrations in one band (design-04). |
| company | Good. Repeated 2025年 row in 沿革 (design-10); orphaned chevron on the map link on a phone (design-06). |
| fleet | Best page of the site (line-up figure, two warehouse tables). On a phone the 車種と主な用途 table is cramped (design-05). |
| network | Good map and depot cards; double icons on the three map links (design-06). |
| receiving | Well designed for its reader, but its phone bar and bottom band call the head office (design-02). |
| safety | Clean, text-led, right for the subject. No change. |
| recruit | Clear structure and the step-up chart is good; the weakest point against every reference is the lack of people (design-04). |
| recruit-requirements | Tables are clear on both widths; a 1,000px empty side column on desktop (design-08). |
| recruit-entry | Good form. One orphan choice on a phone (design-09). |
| contact | Good. No change. |
| news, news-20260401/0515/0620 | Clean list and article layout with a side list; no change. |
| sitemap | Clear grouped cards; no change. |
| privacy, sitepolicy, terms | Readable legal layout; X-12 already fixed the one cramped table. No change. |
| 404 | Consistent with the site; no change. |

## Not proposed, and why

- The recruit band shows its picture after the buttons on a phone (`order: -1` at l.1092). Live sites split on
  this (中山運送 picture first, 大和物流 text first), so there is no clear evidence; left as designed.
- Rewrapping 選ばれる理由 POINT 01 on the top page: tried in the browser and the result (印刷物|や) was worse
  than the current breaks. Left as it is.
