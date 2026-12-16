# Legal and navigation pages: privacy, sitepolicy, terms, sitemap (2026-12-16)

The four pages were reviewed for wording, structure, layout and design against the company's feedback, the style guide, the open questions, the 2026-11-19 findings and 15 live Japanese carrier and warehouse sites. The changes are in `rows.json`: 40 rows, and only 1 of them needs the company's approval. The pictures are in `before/` (draft4 as it is) and `after/` (the rows applied).

The rows were tried in a scratch copy, `shots/site-mock/legal-try` (gitignored). That copy was rebuilt by `python shots/legal-nav/changes.py`, which checks that every "now" occurs exactly once in draft4 and that no layout row changes a character. **draft4 and the site were not touched.**

`wraps.mjs` was run on all four pages before and after the changes, at 390 and 1440 px. Both runs showed no sideways overflow and no console errors. After the changes, none of the changed texts breaks inside a word.

## The main finding: words split on a phone

Most of what a Japanese reader would notice on these pages is not the wording. It is lines breaking inside words on a 390 px phone. Examples:

- privacy: 「目／的外利用」, 「お預／かりし」, 「システ／ム」
- sitepolicy: 「イラ／スト」, 「当サ／イト」, 「アニメーショ／ン」
- sitemap: 「Cookie・外部／サービス」
- page-index chips: 「個人情報の取扱いに／ついて」

sitepolicy is the worst: almost no paragraph on it had `nw` guards.

Hand-placed `nw` spans only moved the breaks somewhere else. The layout rows therefore wrap each phrase, BudouX-style: a break is allowed only after 、。, at a change from hiragana to a non-hiragana character, before （「, and never after a お/ご prefix. Runs over 14 characters are left free to break, so nothing overflows a narrow table cell. This holds at any phone width, not only at 390.

The existing spans are kept, and the text does not change by a single character.

## privacy.html (個人情報保護方針)

**Strong, keep:**
- The page has the standard shape: the 前文, 「記」, six pledges, the 制定／最終改訂 dates with the 代表's name, the P-mark figure with its registration number, the 窓口 blocks, and the JIPDEC 認定個人情報保護団体 block. This is the shape Kokyo, Marushou and Fujilogi use, and only Fujilogi among the sites read gives the JIPDEC block as fully as this page does.
- The 安全管理措置 table (組織的・人的・物理的・技術的) is clear and correctly set as a table.
- The title 個人情報保護方針 is what most of the 11 sites use.

**Changes. The text is verbatim, so every row except privacy-07 changes markup only:**
- Two page-index chips get break guards (privacy-01, privacy-02).
- A 4th chip, 「苦情・相談窓口」, links to the h3 「４．」 (privacy-02 and 02b). Its label is taken from the policy's own words. The 窓口 is what most visitors come for: Daiwa has 「8. お問い合わせ窓口」. On a phone the four chips sit in a 2 x 2 grid.
- The contact box title gets break guards (privacy-03).
- The 前文, 「記」 and the six pledges get break guards (privacy-04, privacy-05).

**Open, for the company (already queued, so do not re-ask):**
- A-3 1-3: 雪恵／雪惠, 代表取締役社長, 「運搬業務ため」.
- A-3 4: 9:30〜17:00 against 9:00〜17:00.
- A-3 7: the shorter purpose list and the two titles 管理者／管理責任者.
- D-13: half-width katakana and mixed number and phone formats.

**New, to add to A-3 7 rather than as a new question:** the procedure is printed twice, word for word: 請求書, both 本人確認 paragraphs, 手数料 and 回答方法 (privacy-07, needs_company_ok). Daiwa and Fujilogi state it once.

**Wait until D-13 is answered:** the rest of the verbatim body still splits words on a phone, for example 「ご／請求」, 「郵／便小為替」, 「ご／本人様」 (privacy-06). Do that markup pass together with D-13, so the body is touched once.

**Considered and left:**
- A lead under the h1. The 前文 does that job: on the reference sites the policy opens directly with its 前文.
- Taking the sales CTA band (「お見積もりは無料です」) off this page. It is a shared partial, so removing it is a decision for the whole site, not for this page.

## sitepolicy.html (サイトポリシー)

**Strong, keep:**
- The Cookie section: 「当サイトは、Cookie（クッキー）を使用していません。アクセス解析ツールや、広告を配信するための仕組みも使用していません。」 Almost no corporate site can say this. Its words are also quoted in CLIENT-QUESTIONS A-5 and DEPLOY §6-0, so they stay.
- The plain 著作権, リンク and 免責 clauses (the forms Meitetsu and Hamakyorex use).
- The photo credits: the CC BY-SA credit for 国道254号 must stay.
- The 推奨環境 table: carried-over content, restored on 2026-11-19. Do not cut it.
- The accessibility section.

**Changes:**
- Break guards on almost every paragraph and on the Cookie chip.
- The h2 「アクセシビリティについて」 becomes 「アクセシビリティ」, matching its chip and the sitemap (sitepolicy-02).
- In the map credit, 「有限会社三豊運輸が加工して」 becomes 「当社が加工して」 (sitepolicy-06, COPY-STYLE §1).
- The font and map paragraph is rewritten (sitepolicy-14). It had four negative endings in a row: 使用していません ×2, 利用していません, 埋め込んでいません. Now it is two sentences that say what the site does, with the same four facts.
- The RFC 9116 sentence is cut (sitepolicy-16). This is finding 14 of 2026-11-19; none of the five reference site policies cites an RFC. If this is taken, drop the 「仕様（RFC 9116）」 row from COPY-STYLE §2.

**Open, for the owner:**
- Should the 「フォントについて」 block stay at all? A licence statement on a carrier's site reads like a developer's note, but the 11-19 review's cut was half undone. It is kept here, with break guards only.
- A 制定日 line waits for the launch date (A-5 6).

**Considered and rejected:**
- A consent-by-use line (Hamakyorex: 「このサイトポリシーにご同意いただいたものとみなします」). It would add a condition the company never set.
- Merging the two 「予告なく変更または削除する場合があります」 sentences. They are about two different things, URLs and content, and each sits where Daiwa and Meitetsu put it.

## terms.html (運送約款・掲示事項)

**Strong, keep:**
- The page is a short notice set out in tables. It has a one-line legal basis in the head, and each part opens by saying that the 許可 or 登録 exists. The 約款 are linked to MLIT, not posted as PDFs (decided 2026-10-29). It has the e-Gov links and four related cards.
- This is already tidier than Fujilogi's bare PDF list, and it follows Daiwa's pattern of a lead line plus groups.
- The two parallel sec-leads stay parallel. A legal notice should read the same way twice.

**Changes:**
- Break guards in the 運送約款 cell (it split 「…運送／約款」 and 「国土／交通省」) and in the 受付日時 sub-line (terms-01, terms-02).
- The 営業時間・休業日 cell becomes two rows, 「営業時間」 and 「休業日」 (terms-03).
  - The lunch-hour sentence moves under the 志木 entry, word for word as on receiving.html. Placed under the list, it read as applying to 本社 too.
  - The holiday sentence moves under 「休業日」.
  - Both rows keep data-draft 案2. B-2 and B-4 ask the company to approve this draft, so show them the new form.

**Open, for the company (all already asked, nothing to write until they answer):**
- A-2 1: the insurance rate.
- A-2 2: the warehouse type. These two rows still say 「お電話でご案内」.
- A-2 3: 甲／乙 and the new standard 寄託約款.
- **A-2 8: the 倉庫業 registration.** MLIT's list does not show the company. The whole 「倉庫業」 section, starting 「当社は倉庫業の登録を受けて」, depends on this answer.
- The line 「同じ内容を本社および各営業所にも掲示しています。」 is added only after the company confirms the notices are posted in its offices.

## sitemap.html (サイトマップ)

**Strong, keep:**
- トップページ as its own band at the top (done on 2026-11-19).
- One short purpose line under the h1, as on Juwa.
- Groups that mirror the drawer and footer, a description and section links on every page card, and the legal pages last.
- This is the page the menu button opens when JavaScript is off, so completeness matters more than brevity.

**Changes:**
- The four group leads are removed (sitemap-01a to 01d). They repeated the card next to them almost word for word, for example 「輸送・配送から倉庫保管、流通加工、3PLまでの事業と…」 directly above 「輸送・配送から倉庫保管、流通加工、3PLまでの事業内容と…」. None of the four sitemaps read has group leads.
- The 選ばれる理由 card no longer says 「選ばれる理由です」 under the heading 「選ばれる理由」 (sitemap-02). It now names draft 3's four reasons, without 32台, which the 車両・設備 card already carries.
- A blank line left by the FAQ move is removed (sitemap-03).
- In ご案内, お知らせ now comes before お問い合わせ, the drawer's order (sitemap-04).
  - Both cards are full width, which removes the empty half beside お問い合わせ.
  - お問い合わせ gets its two sections as links (#tel and #form).
  - お知らせ no longer ends 「…のお知らせです」.
- privacy's new 「苦情・相談窓口」 link is added (sitemap-05; take it only together with privacy-02).
- A break guard in the サイトポリシー card (sitemap-06).

**Considered and left:**
- Making the single card at the end of each odd group (入庫のご案内, 運送約款・掲示事項, 採用エントリー) full width. A wide card shows its links in one column, so the hole only moves inside the card.
- The en-label on 「ご案内」, which the other three groups have. The kicker vocabulary was closed on purpose, and the 11-19 review said not to reopen it.

## CSS needs (shared CSS, not done here)

1. **Ledger tables on phones** (sitepolicy 推奨環境, terms). The th is 7em wide, which leaves about 13 characters for the text, so the JavaScript cell takes 11 lines. Below 768 px, put the th above the td: for example `.page-sitepolicy .ledger tr, .page-terms .ledger tr { display: block }` with th and td as blocks and th at `width: auto`. Stacking is a common phone layout for this kind of table. Check the result against company.html #profile, which uses the same class.
2. Nothing else. The 4-chip page-index and the full-width sitemap cards use classes that already exist (`.page-index`, `.lg-sm-page.is-wide`).

## Whoever builds this into the site

- Copy the `draft` HTML exactly.
- Every changed sentence carries its `nw` spans; keep them.
- Keep every `data-draft`.
- The privacy body must still pass `check_verbatim`. Only attributes and spans change there, and privacy-02b adds `id="desk"` to the h3 「４．」.
- sitemap-04 and sitemap-05 are sitemap-only. The drawer and footer partials need no change.

## Verifier

Every row was checked against draft4 and current, the company's corrections (none of them touch these four pages), CLIENT-QUESTIONS (A-2, A-3, A-5, B-2, B-3, B-4, D-13, F-7), COPY-STYLE §0 to §3, WORDING-CHANGES-2026-11, the 2026-11-19 review and the site's `PROPOSALS-NOT-YET-APPLIED.md` §7.

**Counts:** 44 rows. 40 were proposed: 34 accepted, 6 revised, 0 rejected. The verifier added 4 rows (`added_by_verifier`), and all 4 are accepted. No fact is added, removed or changed. The privacy text is unchanged except for markup.

**Why nothing was rejected.** Almost every row is markup only: the words stay and only the `nw` spans change. The five wording rows each rest on a written rule or a real fact:
- the 当社 rule (sitepolicy-06);
- no ending three times running (sitepolicy-14);
- a card does not repeat its heading (sitemap-02, sitemap-04);
- the 11-19 finding 14 (sitepolicy-16).

The one structural question for the company, privacy-07, was narrowed rather than dropped.

**Revised (the idea was right, the execution was off):**
- **privacy-04, privacy-05, sitepolicy-15.** These were meant to stop words breaking, but their segmenter made new breaks inside words: 「取り｜扱う」, 「お問い｜合わせ」, 「取り｜扱います」 and 「遵守の｜上、」. It also left 「採用エントリーフォームでお預かりする」 unguarded. All fixed.
- **sitepolicy-14.** 「フォントも、」 had nothing to be 「も」 with, and 「AではなくB」 is a contrast tell. The sentence is now 「フォントは、外部の配信サービスを使わず、当サイトのサーバーから配信しています。」. The facts are the same.
- **sitemap-04.** The お知らせ description repeated the three post titles listed directly under it, and it would go stale with the next post. It is now 「休業日や増車、採用など、当社からのご案内を掲載しています。」. The reorder and the two contact links stay.
- **privacy-07.** It stays a question added to A-3 7, not a new one. The proposed 「６．のとおりです」 one-liner was dropped because the two parts are not identical: only 「開示等の請求手続きのご案内」 names 代理人様 as a requester, so a pointer line would lose a fact.

**Added (clear misses that the after-run of wraps.mjs still showed):**
- privacy-08: 「…お問い合わせ／は、」
- sitepolicy-20: the two refused-link items (「おそれの／ある」, 「一部で／ある」, 「（フレーム内／での」)
- sitepolicy-21: 「Microsoft／Edge」, 「Mozilla／Firefox」
- sitemap-07: 「当社で働く／理由」 and 「休日・／休暇」 at both widths, and 「倉庫の／設備」 on a phone

**Corrections to the review above:**
- The meta description says 「アクセシビリティ方針」, not 「アクセシビリティ」 (sitepolicy-02 is still accepted).
- The sitepolicy security section and the font/map paragraph are v2's own text. The finished site had neither. So shortening them is not a rewrite of carried-over content, which is what got convention 14 reverted on 11-19.

**Follow-ups for whoever builds this:**
- If sitepolicy-16 ships, drop 「仕様（RFC 9116）」 from COPY-STYLE §2.
- Update B-4's 制作メモ, which still points at one 「営業時間・休業日」 row on terms.html.
- If F-7 is answered yes, the Cookie paragraph is replaced and needs its own guards.
- The privacy body came from `check_verbatim.py --emit-privacy`. If it is ever regenerated, put the id and the spans back after it.
- privacy-06: if the site launches before D-13 is answered, do the remaining `nw` pass anyway.

**Do not re-run `shots/legal-nav/changes.py`.** It rewrites rows.json and would wipe the verifier fields.

**Checks:**
- The revised and added finals were applied to a second scratch copy, `shots/site-mock/legal-verify` (gitignored), by `shots/legal-nav/verify_apply.py`.
- `wraps.mjs legal-verify` was run at 390 and 1440 px: no split inside a word, 0 px overflow, 0 console errors.
- The rows as they stood before this pass are saved in `shots/legal-nav/rows.before-verify.json`.
