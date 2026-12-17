# Layout review: service and company pages (key "service")

Pages: business, reasons, company, network, fleet, safety, receiving (draft6). Reviewed 2026-12-17.

How it was measured. I took full-page shots with `pageshots.mjs draft6` and saved them to `../before/`. I measured the
outlines with the capture's own `extract()` (from `shots/layout/crawl.mjs`) at the same views: 1440x900, and 390x844 as a
phone. The measurement script also lists sections, padding, image boxes, the first contact call and the closing blocks.
All numbers are in `service-outline-draft6.json`. For comparison I used the capture's `outlines.json` (34 company pages
and 34 services pages) and its reference pieces. Because the capture has no safety pages, I read five live carrier
safety pages for this review (`service-safety-refs.json`). The hero is not on these pages, so no finding is a hero
item.

## The site-wide frame: within the standard, stays

| item | ours | references | verdict |
|---|---|---|---|
| header | 88 px PC / 60 SP, contact button in the header | median 100 / 60; contact button in the header on 25 of 38 | stays |
| title band | 280 px PC (41 % of the first screen) / 180-275 SP, one drawing | 20 of 34 company pages have no band of 220 px or more; small carriers 150-460 px; large bands median 632 | stays (compact group, content starts at y ≈ 570). Title jump: service-11 |
| breadcrumb + in-page chips | on all seven | in-page anchor rows on long company pages: marushou-unyu, niigata-unyu, sankyo-unyu, yachiyo-exp, yahagi-unyu, yoshikawa-trans | stays |
| section padding | 96 px PC / 64 SP, white and pale bands alternating | sub-pages PC median 80 (Q3 100-110), SP median 48-60 (Q3 60-67) | stays (upper middle of the range) |
| heading-left / content-right (split-4-8) | most text sections | a common JP form (niigata-unyu 企業理念: label left, list right; refs/niigata-unyu/company-pc-01.jpg) | stays. Sticky label: service-05 |
| contact band before the footer | on all seven | 27 of 38 end on one; on services pages the call sits at median 77 % of the page | stays |
| footer | 601 PC / 1,196 SP | median 675 PC / 774 SP (Q3 1,199) | PC stays; phone at the top of the range: service-06 |
| image placement | zigzag on PC, full width above the text on SP | the dominant pattern (services PC left 129 / right 148; SP full 179) | stays |
| page length PC | 4,325-7,185 | services median 4,936 (Q3 8,104), company 4,250 (Q3 6,488) | within range; business and company in the upper quarter |
| page length SP | 6,081-10,964 | services median 5,987 (Q3 8,455) | within range; business is longer than 26 of 33 services pages |

Where the pages fall short is pictures, not structure: too few, and the same drawings reused (service-01).

## business (事業内容): within the standard

Stays: band, then chips, then 事業概要, then four services as a zigzag (01-04 with alternating band colours), then the
3PL scope diagram, ご依頼の流れ, FAQ, 関連ページ, and the contact band. That is exactly the reference order (intro first on
30 of 34 services pages; flow, FAQ and contact from the middle to the end). The first contact call is at 20 % of the page
(the per-service 相談する links), against a reference median of 77 %. Earlier is better for B2B, and the references'
lower quartile is 34 %, so this stays. Each service has an image (588x392) beside its text, and on a phone the image
sits under the heading and lead. The page is 7,185 px PC (inside the IQR) and 10,964 px SP (upper quarter, mostly the
3PL diagram at 923 px and the flow steps at 1,196).

Not within: the 3PL picture is 2:1 in a series of 3:2 (service-08); the #warehouse text runs about 430 px past its
picture (service-09); the drawings are shared with three other pages (service-01).

## reasons (選ばれる理由): within the standard

Stays: 数字で見る (four stat cards), then the four reasons (intro split with a real road photo, then four POINT cards
with pictures alternating left and right), then 品質と安全 links, then the contact band. 5,120 px PC / 6,944 SP, mid-range.
The stat cards before the reasons are fine: they are the facts the reasons rest on.

Not within: the four POINT pictures are business's drawings again (service-01). The page itself needs no layout change.

## company (会社案内): within the standard, with two image issues

Stays: 代表挨拶, 会社概要 (table), 沿革, 拠点一覧, アクセス, 関連ページ, then the band. The references put the overview or
message first and history and access late (message at 0.12, history at 1.0, access at 0.8 of the page). Ours matches,
except that 拠点一覧 sits between 沿革 and アクセス, which is a normal variant. A ledger 会社概要 table in a 4-8 split is the
core of nearly every reference company page. 6,993 px PC is longer than 26 of 34 reference company pages, mostly
because of the full greeting and the 7-row history. This is content, not chrome, and it stays.

Not within: the greeting's portrait slot holds a drawing of a building (service-04); the アクセス map shows three bases at
regional scale under the 本社 heading (service-10); the long table columns leave the h2 alone at the top (service-05).

## network (拠点・配送エリア): within the standard

Stays: 配送対応エリア with the interactive map (792x800) and its side panel, then the three base cards (picture left,
ledger right, the same card each time). For a list of comparable bases, one repeated card is better than a zigzag, so
the all-left pictures are right here. The first call (配送エリアについて相談する) is in the panel at 21 % of the page.

Considered and kept: on a phone, the panel's 拠点一覧 accordion repeats the base cards that follow. Hiding it would
break the phone hint text, which names it (「下の拠点一覧から選んで」). The map pins are hard to tap at 358 px, so the
accordion is the phone's way in. No change.

Not within: the base pictures are generic drawings (入間 is shown by the 流通加工 drawing). Real depot photos are the norm
for 拠点 pages (service-01).

## fleet (車両・設備): within the standard, one redundant picture

Stays: 保有車両 (text, then the six-truck lineup with counts), 車種と主な用途 (ledger), 倉庫設備・荷役機器 (text, picture,
two spec tables), 関連ページ, then the band. The silhouette lineup is the best single graphic on these seven pages: it
carries the 32台 breakdown at a glance.

Not within: a third copy of the highway drawing pushes the lineup down by about 300 px (service-07, can be done now
with no new assets); the 2:1 equipment picture (service-08); no photos of the trucks themselves (service-01).

## safety (安全への取り組み): order within the standard, the rest is not

Order stays. Measures first (点呼, 点検, 教育) and the 安全方針・公表事項 last is how meisho-unyu (01 ハード, 02 ソフト,
03 公表), yachiyo-exp (取組内容, then 運輸安全マネジメント) and marushou-unyu do it. nishitama-unsou and sankyo-unyu put the
policy first, so both orders are standard. The 公表 content is all present and labelled.

Not within: no pictures at all, against 2-20 on the five live safety pages read (service-02); three adjacent sections
use three different components, and #maintenance is 58 % padding (service-03); on a phone, 40 % of the page is the
closing blocks (service-06).

## receiving (入庫のご案内): within the standard for its reader

Stays: 受付時間の確認 (the live widget and 志木's number) first, then 所在地 (ledger plus a photo of the route 254
bypass), then 予約と受付時間, then ご来場時のお願い. That is task-first order for a driver, and the first call is at 10 % of
the page, which is right.

Not within: the page closes on the sales band and the 本社 number (service-12, already open as design-02 / P-17, needs
the company's answer).

## Priorities

1. Photos (service-01, -02, -04). The one gap between these pages and live Japanese carrier sites that layout cannot
   close. It needs one shoot at 本社 and 志木 and a decision on the president's portrait.
2. No-asset fixes that can go into draft7 now: service-03 (safety components), -07 (fleet duplicate drawing), -08
   (3:2 ratio), -10 (company map moved to 拠点一覧), -05 and -09 (sticky label and picture), -11 (title anchored),
   -06 (phone closing blocks, shared).
3. Everything else on these seven pages is within the standard and should stay as built.
