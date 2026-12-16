# 車両・設備 (fleet.html) and 安全への取り組み (safety.html): review and draft (2026-12-16)

Nothing on the site or in `shots/site-mock/draft4` was changed. The proposals were applied to a throwaway copy
(`shots/site-mock/fs-trial`, gitignored) only to measure them: `before/` is draft4, `after/` is the trial copy, desktop
1440 and phone 390. Every changed text was measured with `shots/copy/wraps.mjs`: no word split, no line starting
with a particle, 0 px sideways overflow, 0 console errors. `rows.json` has 20 rows. Each row also carries an `html`
field with the exact markup, line-break guards included. `shots/copy/fs_rows.py` builds both the rows and the trial
copy from one list.

Read first: the company's 84 corrections (fleet t1-t61, reasons t17), COPY-STYLE, WORDING-CHANGES-2026-11,
CLIENT-QUESTIONS (A-1 6, B-1, B-5, D-5, D-14, D-15, F-4), the 2026-11-19 page review, the 2026-12-15 wording study
and the draft 3 build notes. The reference sites are the 15 in the brief (ooishi, kanasen, meisho, nanso, kline,
hoko, kitabutsu, hamakyorex, karitsu and others).

## 車両・設備 (fleet.html)

**Verdict.** This is the strongest page of its kind in the reference set. Keep it as it is in substance. No
reference site has a per-type count table, drawn to scale, that adds up to its stated total, followed by two
warehouse spec tables with measured areas in both units. Only kline1999 comes close, and it has no warehouse.
Its Japanese is already plain. The weak points are small and local: words splitting on a phone, a paragraph that
repeats the tables under it, two tables that do not line up, and a warehouse half with no way to enquire.

**Must stay:** the head lead 「軽1BOXから13tの大型ウイング車まで、32台を自社で保有しています。」, the count figure and
its caption (「図は車両の大きさの目安です」), both warehouse tables with ㎡ and 坪, the 「全長18mのトレーラーが乗り入れ
可能な荷捌きヤード」 wording, the 「車両について相談する」 link, and no equipment claims (digital tachographs and dashcams
were struck out by the company).

**Changes (rows fleet-01 to fleet-09):**
- The h2 becomes 「保有車両」, the name the page index already uses (01).
- The count figure gets a hidden base-date slot for the B-5 answer (03). ooishi-express.com shows the common form:
  「40台(2019年3月末現在)」.
- The 「荷物に合った車両をご提案します」 box moves below 車種と主な用途 (04). A reader asks 「どの車種が合うか」 after
  reading what each type is for, not after reading the counts.
- The 13t row now ends 「…が主な用途です。」 (05). The 2t row also ends 「対応します」.
- The warehouse paragraph says only what the tables do not (06). New text: 「巻取紙の荷役には、両拠点ともロール
  クランプを使っています。志木営業所にはパレットラックと検品スペースもあり、保管から流通加工までをひとつの拠点で
  行えます。」. It replaces the forklift list, which is already in the tables, and the stock phrase 「…環境を整えています」.
- 志木's table begins with 倉庫面積, like 本社's, so the two tables line up row for row (07). Before, they were
  off by one line.
- The warehouse half now ends with 「倉庫保管について相談する」 in place of a link to the safety page (08).
- Line-break guards for the lead and the 用途 table (02, 09). On a phone 「住宅｜街」「使いや｜すい」「適し｜た」 split;
  on a desktop 「積み｜下ろし」.

**Open for the company (no new questions; all are already asked):**
- B-5: the base date; whether 2tトラック and 4tトラック are the same vehicles as 2t箱車 and 4tウイング車 (the table
  and the counts use different names); whether the パワーゲート row can fold into the caption (the power gate is
  said three times on the page); and the uses and loads of the 3t and 7t, which the 用途 table omits.
- D-15: the 志木 sentence. Row fleet-06 amends that proposal, so send them together.
- B-3: the roll-clamp and paper texts.

**For the owner:** the warehouse drawing (art-loading-bay) is also on safety, reasons, business and index. It can stay
here until photos arrive (A-6), because on this page it is at least about a warehouse.

## 安全への取り組み (safety.html)

**Verdict.** The skeleton is right and better than most of the references. Practices come first, then the policy and
the disclosures required by 輸送安全規則 第2条の8, which is the order hamakyorex and karitsu use. The policy is
signed, and the unfilled disclosures are hidden rather than invented. Three things hold the page back:
- The lead promises too much next to the record the page must publish.
- Two of the four sections are illustrated with trucks that show no inspection and no training.
- On a phone, words split all through the policy list.

**Must stay:** 「乗務員一人ひとりの体調と酒気帯びの有無を、点呼で確認しています。」 (the style guide's own example),
the 点呼 and 点検 facts, the standard wording of policy item 1, the signature, every data-pending block as it is
(goals, statistics, 制定日, 公表日, and the 行政処分 box), and the 第2条の8 sentence.

**Changes (rows safety-01 to safety-11):**
- The head lead loses 「欠かしません」 (01). The page must publish a 点呼 penalty (令和7年6月24日, 入間営業所, 第7条),
  so it cannot also claim the 点呼 is never missed. The second sentence is the amended F-4① wording from draft 3's
  reasons POINT 03, so the company approves one sentence for both pages. The first sentence now names this page's
  own three sections, so it is not a copy of POINT 03.
- 「…乗務させないことを徹底しています」 becomes 「…乗務させません」, for the same reason (02).
- 車両の点検・整備 and 安全教育・研修 use the same heading-left layout as 点呼・健康管理 (03, 04). The redundant h3
  and both unrelated drawings go, as the 2026-11-19 review asked (character 6).
- 同乗研修, listed in the policy box but described nowhere on the page, becomes the third training item (06). Its
  wording is recruit.html's own.
- 「…丁寧に取り扱います」 becomes 「お預かりした荷物を傷めずに運ぶための研修です。」 (05).
- Policy items 2 and 5 no longer end 「努めます」, which three of the six items did (09). This is 案1 text, so it is
  free to change.
- The 選ばれる理由 card text is stale after draft 3, which no longer leads with 創業からの実績 (11). It becomes
  「自社車両や安全の仕組み、保管から配送までの体制など、当社の強みをご紹介します。」. This text holds whichever way
  B-3 is answered. COPY-STYLE §3 makes it the one text for every card to reasons.html, so the style guide and every
  page with that card change with it.
- Line-break guards (07, 08, 10). On a phone 「代表取締｜役」「安全最｜優先」「車｜両」「事｜故」 split.

**Open for the owner:**
- Taking the two drawings off leaves the page text-only between the head image and the footer (see
  `after/safety-fs-trial-desktop-01.jpg`). I recommend it: hoko-exp and kitabutsu read as serious with less. When the
  company's photos arrive (A-6 lists both slots), put a photo of a daily check and of a training session back as
  split-6-6. If he prefers to keep pictures until then, row 03 and row 04 can keep their figures and still drop the h3.
- The safety head lead is the one place the F-4 sentence appears outside 選ばれる理由. Draft 3 already changed it
  there, so send the safety version to the company in the same F-4 reply.

**Open for the company (already asked; listed so nothing is re-raised):**
- A-1 6. The 行政処分 box is a launch blocker: the site cannot go live until the 講じた措置 and 講じようとする措置
  texts are in and it is published. The 2026-11-19 note about a "fabricated" penalty concerned an earlier sample block.
  This one copies the MLIT record.
- A-1 6③: that every practice sentence (including the new 同乗研修 item) matches what they actually do.
- B-1: frequencies and who runs the training. Until those arrive, the items say only 「定期的に」, which the references
  flag as thin, so they are the cheapest improvement left on this page.
- The 制定日. The 2026-11-19 review calls it the cheapest unblock: the signed policy is hidden only for want of a date.
- The phone fallback for the goals and statistics. The 2026-11-19 review says it must not be how the page ships.
- E-3: any certifications or environmental work, which would go on this page only if the company gives them.

## Verifier

Every row was checked against the untouched copy (`shots/site-mock/current`) and draft4, the company's 84 corrections,
CLIENT-QUESTIONS (A-1 6③/7, A-6, B-1, B-3, B-5, C-3, C-4, D-14, D-15, F-4), COPY-STYLE (fixed terms, §3 card texts,
the 3-in-a-row ending rule), WORDING-CHANGES-2026-11 (to tell the company's text from the site's own) and the
2026-11-19 review. The rows that say "text unchanged" were checked by stripping the tags: all are identical. The revised
texts were measured with `wraps.mjs` on a scratch copy (`shots/site-mock/fs-verify`, gitignored): no word split, no line
starting with a particle, 0 px overflow, 0 console errors, at 390 and 1440.

**Counts: 20 rows. 17 accepted, 3 revised, 0 rejected outright, 0 added.** In two of the revised rows the wording
change was rejected and only the line-break guards were kept.

- **fleet-05, the wording rejected, guards kept.** 「…に対応します」 → 「…が主な用途です」 changes a fact: it goes from what
  the 13t can do to what it is mainly used for, which nobody has confirmed. It also put 輸送 twice in one clause, and the
  ending it tried to avoid occurs in two rows that are not next to each other, which the style guide allows. One guard
  was added: 「関東から」 broke as 「関東 / から」 at 1440.
- **safety-09, the wording rejected, guards kept.** 「…遵守し、安全な輸送に努めます」 and 「…の向上に努めます」 are the
  standard wording of a 輸送安全方針 and are already natural. Items 2 and 5 are not next to each other, so the rule
  against three identical endings in a row was not broken. The change helped no reader, and it would have reopened 案1
  while the company is still approving it (A-1 7).
- **fleet-06, reworded.** The cut is right, but 「巻取紙の荷役には、両拠点ともロールクランプを使っています」 turned
  "each depot has a clamp" into "roll paper is handled at both depots". That is one step from the paper-at-both-depots
  claim the site does not make, and B-3 is still open. The final keeps the company's framing: 「両拠点とも、巻取紙の
  荷役に使うロールクランプを備えています。」 Send it as the amended D-15 proposal.

**To carry through when building (in the row notes):**
- fleet-04, fleet-05 and fleet-09 are one edit. fleet-04's final is the whole #types section.
- safety-04, safety-05 and safety-06 are one edit.
- safety-11 changes the one card text for reasons.html. It must change in the same edit on business.html (draft4 still
  has 「創業からの実績…」) and in COPY-STYLE §3.
- safety-05 removes the sentence COPY-STYLE §2 uses as its example for お客様.
- fleet-03 adds a data-pending name (基準年月), which must be registered with the site's other pending slots.
- safety-03 and safety-04 leave the classes sf-maint, sf-training, sf-sub and sf-fig unused.

**Still the owner's or the company's:**
- The owner decides whether safety goes text-only until the A-6 photos arrive.
- The company approves these in ONE proposal: F-4① together with safety-01, D-14 and A-1 6③ together with safety-02
  and safety-06, B-5 for fleet-03, and D-15 together with fleet-06.
