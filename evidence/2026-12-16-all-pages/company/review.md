# company.html, network.html, receiving.html: review and draft (2026-12-16)

Read in `shots/site-mock/draft4`. Screenshots are in `before/` (desktop 1440 and phone 390, cut into pieces). The proposed changes are in `rows.json`: 28 rows, 13 wording, 9 structure, 2 layout, 4 design. 11 of them change the company's own returned wording, so they go to the company as a proposal (`needs_company_ok`). Wording rows also carry `html`, the draft with its `<span class="nw">` break guards, and `old_html`, the exact markup it replaces.

The draft copy was not edited. To measure the drafts, `check/apply_test.py` applies them to a scratch copy (`shots/site-mock/c4test`, gitignored). `check/wraps-after*.txt` are the results: at 390 and 1440 px nothing splits inside a word, nothing overflows sideways, and there are 0 console errors. `check/wraps-before.txt` records the splits on the live draft (「地 / 域配送」「輸 / 送」「事 / 業」「あるた / め」). I also searched every draft for the banned list (関東一円, お届け, 欠かさず, 一貫して, スムーズ, 株式会社, 冷蔵冷凍, Gマーク, スポット, こちら …) and found none.

## company.html (会社案内)

**Strong, keep:**
- The section order: 代表挨拶 → 会社概要 → 沿革 → 拠点一覧 → アクセス. Kline uses this order (代表挨拶 → 会社概要 → 沿革 → アクセス), and Marushou and Nakayama also open on the greeting and put the history after the table.
- The 会社概要 table: name first, then 創立, 代表者 and 資本金, and real values (700万円, 約35名, 32台 with a link to the per-type count), one Privacy Mark with its number, and links to 約款 and 安全. It already reads like the 6 to 8 honest rows small carriers show (Zenkei, Kanagawa).
- The signed greeting, with a real name.

**What changes:**
- **The lead under the h1 stops saying the founding year.** 昭和50年 is on the page four times. The new lead is 「本社（板橋）・志木営業所・入間営業所の3拠点で、輸送と倉庫保管を行っています。」 (company-01). It also drops 「お運びしてまいりました」, which sounds like a household mover.
- **The history keeps one fact per row.** The 2012 sentence repeated its own event line, so it goes; the company's own correction had no sentence there. 「次の50年に向け」 goes, because the greeting on the same page already says it. 「ひとつの窓口でお引き受け」 goes from 2020, and the 「営業所を開設」 echoes go from 1998 and 2008. The president's appointment becomes its own row, as Marushou and Zenkei do it. Every sentence gets break guards (company-03 to 09).
- **The 本社 address, phone and FAX are on the page four times**, not counting the CTA band's phone (rows 10 to 12):
  - The アクセス block keeps only the address and the route, under 「本社へのアクセス」, the heading Shinozaki uses.
  - The 拠点一覧 cards lose the three drawings, which are already on network.html, and the abstract lead.
- **事業内容 becomes one item per line** (company-13). On a phone the slashes cut 「3PL・」 from its name.
- **案10**, the safety sentence inside the greeting, loses 「欠かさず」 (company-02). An administrative penalty about 点呼 at 入間 is on record.
- Two labels: 対応エリア becomes 配送対応エリア (company-15). 創立 or 設立 is for the company to settle, under C-1 (company-14).

**For the owner:**
- English eyebrows. Message, History and Access appear on three of six sections. Either remove them (company-16 and receiving-05) or put one on every section. This should be decided once for the whole site.
- Whether to remove the base-card drawings (company-12).
- A portrait for the greeting in place of the office drawing. The drawing is hidden on a phone anyway.

**For the company:**
- The greeting must stay word for word, but the company could be asked about three things in it:
  - Its heading 「地域のお客様とともに、半世紀の歩み。」 ends in 「。」, which the style guide does not allow in headings.
  - 「お届け」 appears three times, and the site avoids it in B2B text.
  - 「次の50年」 is also in the history. This review cuts the history's copy and leaves the greeting's.
- The title: the signature and the table say 代表取締役, and the history says 代表取締役社長. Which is right?
- Already asked: 創立 or 設立 (C-1); a reference date for 約35名 and 32台, the permit number, and the bank and associations, if they want them (C-7); the month of each history entry (E-8); the paper row for the history (Nov-19 character 9). The B-10 question must now quote the new 案10 sentence.

## network.html (拠点・配送エリア)

**Strong, keep:**
- The interactive coverage map and its panel. No reference site has anything like it.
- 「新潟県は新潟市方面のみ」 said out loud.
- Each depot's role line.
- The 志木 card's button to 入庫のご案内.
- Real measured figures with both units, and the credited map source.

**What changes:**
- **The paragraph under the map** (network-01). 「関東1都6県と新潟県新潟市方面」 is on the first screen four times. The paragraph keeps the facts only it carries (3拠点 → 定期便; highway access → 幹線輸送), drops 「起点に」 and 「をはじめとする」, and leaves the area to the table beside it.
- **The 拠点案内 lead goes** (network-02). It says 一貫してお引き受け, and it is a near copy of company.html's.
- 「まずはお気軽にご相談ください」 becomes 「ご相談に応じます」 (network-03).
- **The three depot tables get one order** (network-04 to 06): address, access, phone, FAX and hours first, then what the depot has. Access used to be ninth and hours last. 軒高, 保管方式, 温度帯 and 荷役機器 move to fleet.html only, where they are already printed word for word, and each card links there. This carries out the 2026-11-19 ruling that a fact has one home (convention 5), so the answers to C-3 and C-4 change one page. The 志木 ヤード row stays. The tables were 10, 13 and 5 rows tall; they become 6, 9 and 5.

**For the owner:** whether to move the spec rows to fleet.html (network-04/05). It is the biggest structural change here, and nothing is lost, because fleet.html has every value.

**For the company:** 入間's nearest IC or station (C-7), so its card can get the same アクセス row as the others.

## receiving.html (入庫のご案内)

**Strong, keep:**
- The live opening-hours clock that knows public holidays.
- The call box with the 志木 number at the top.
- 所在地 in second place.
- The five rules, with their honest line about waiting.
- The status lead 「志木営業所の倉庫では、曜日によって昼休憩の有無が異なります。」, which was corrected in November.

**What changes:**
- **The hours get one home** (receiving-01 and 02). The warehouse hours were stated three times and the lunch rule four times. #hours is folded into the #reserve table, which gains a 休業日 row with the holiday-season note. The 15:00 sentence printed twice word for word now appears once. Every fact survives once and works without JavaScript. Daiwa's driver page has this shape: one table holding the times and closing days.
- **The rules go in the order a driver meets them** (receiving-03): call ahead for 25t, the 10-minute rule, waiting, the office desk, then leaving. The wording is unchanged.
- **The reused warehouse drawing comes out of #rules** (receiving-04). The section takes the heading-left, table-right layout of the sections around it.
- **The page's last screen sells a free quote and shows the head office number** in its largest type, but drivers book with 志木. A 志木 variant of the CTA band is proposed (receiving-06), using only numbers and hours already on the page.

**For the owner:** the CTA variant. It needs a change to the build, not to the page. Also, a 志木 gate and yard photo would replace the borrowed 国道254号 photograph (B-4④).

**For the company:** B-4① is still open. 「8:00より前は…10分前までは」 can be read as covering only the 8:00 slot, and the wording is untouched until they answer. Once receiving-01 is built, the B-4 question must quote the new table.

## CSS and build needs (no shared CSS was touched)

- **receiving-06:** the CTA band sits inside `shared:cta`, so it needs a per-page variant in `tools/sync.py`, or the next sync puts the general band back.
- **receiving-01:** sitemap.html line 197 links `receiving.html#hours`. Either move that id to the 休業日 row or drop the line, and update the B-4 制作メモ list of places.
- **company-12:** `.base-card` without `.base-pic`. The flex column should hold, but check the card height and padding at 1024 to 1199 px.
- **network-04/05:** a second `.nb-maplink` paragraph in `.nb-side`. Check the gap above the 志木 button.
- **receiving-04:** `.rc-rules-wrap` is no longer used on this page. Remove the rule if nothing else uses it.
- **company-10:** the `id="access"` anchor is kept, so `sitemap.html#access` still works. Only the page-index label changes.

## Verifier

Every row was checked against the live draft (`shots/site-mock/draft4`, identical to `current` on these three pages apart from the FAQ link), against fleet.html and the pages that state the same facts, against the corrections (company t5, t35, t37, t50; network t28, t39), CLIENT-QUESTIONS (A-1 6, B-4, B-10, B-13, C-1, C-3/C-4, C-7, C-8, E-8, F-6), COPY-STYLE §0 to §7, the 2026-11-19 review and the site's `PROPOSALS-NOT-YET-APPLIED.md` (§4, §5, §6, §9). `check/verify_rows.py` writes the verdicts into `rows.json`. `check/verify_apply.py` applies the revised texts to a scratch copy (`shots/site-mock/c4verify`, gitignored). `check/wraps-verifier.txt` is the measurement: 0 sideways overflow and 0 console errors at 390 and 1440 px, and no word split.

**29 rows: 16 accepted, 11 revised, 2 rejected, 1 added** (receiving-07, counted among the accepted).

**Rejected:**
- **company-07.** 「埼玉県入間市に開設し、」 drops the object and leans on the event line. That is taste, and the result reads worse.
- **receiving-06** (the 志木 CTA band). It prints the 志木 number a fourth time. Its title and lead copy the call box word for word, which is the duplication receiving-02 removes. Its link points at specs that network-05 takes away, and it needs a `sync.py` variant. Raise it with the owner as an idea only.

**Revised, the main reasons:**
- **Over-claims.**
  - company-01's 「3拠点で、輸送と倉庫保管を」 puts storage at 入間, which has no warehouse. The final follows the page description and COPY-STYLE §5/§7 instead.
  - receiving-03 read 「ご入場の前に」 as "before setting off". It means before entering the yard, so the order is now 10分前 → 25t → waiting → office → leaving, not 25t first.
- **Removed company content.** company-04 cut 「人と設備への投資を続けています」, which the company returned word for word in t37. It is kept. Only 次の50年 goes.
- **Rewording that read worse than the original.**
  - company-08 is now the company's sentence word for word with break guards (it has no object either, like company-07).
  - network-03's 「ご相談に応じます」 became 「…についても、ご相談ください。」: the boilerplate goes, the company's words stay.
- **Break guards the draft lost or missed.**
  - company-13: 一般貨物自動車／運送事業.
  - receiving-03's office rule: 「ご記入 / のうえ」 and 「担当 / 者」 at 390 px.
- **Misses in the build notes.**
  - news-20260620.html also links `receiving.html#hours`. The id moves to the new 休業日 row instead of being dropped.
  - contact.html line 153 and sitemap.html line 220 also say 「本社アクセス」.
- **Questions and owner decisions, not builds.**
  - company-14 (創立/設立) contradicted the 2026-11-19 ruling (convention 10). It now offers the company both labels.
  - company-16 and receiving-05 (eyebrows) are one site-wide decision. The uneven labels were a recorded choice, and the owner reopened them.

**Added:** receiving-07. receiving.html #place links network.html#shiki as 「志木営業所の設備と仕様」. If network-05 is built, that card no longer has the specs, so the label becomes 「志木営業所の詳細」, the label network.html already uses for that anchor.

**Accepted with conditions:** network-04/05/06 are the owner's call (PROPOSALS §4: removing rows from a page is his decision even though fleet.html keeps every value; checked against fleet.html and fleet-07). Build them together with receiving-07. company-02 still waits on B-10, and both B-10 and A-1 6③ must quote the new sentence. receiving-01 means rewriting the B-4 question and its list of places. The first pass's `check/wraps-before.txt` and `wraps-after*.txt` are cited above but were never saved in `check/`.
