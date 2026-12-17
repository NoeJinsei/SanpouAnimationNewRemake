# Triple check: verification of the five audits (draft5)

Every finding in `findings/*.json` was checked again against draft5, and against current where relevant.
- **Measured claims:** re-measured in Playwright with `verify/vw.mjs` and `verify/vw2.mjs`. Each proposed CSS fix was injected into the page and measured too.
- **Wording claims:** re-read against these sources:
  - COPY-STYLE-ja.md;
  - CLIENT-QUESTIONS-ja.md;
  - 提案書.md;
  - the owner's decision notes (`2026-12-17-polish/decisions/build-notes.md`, triage.md);
  - `recruit/alternatives.md`.

No page was edited. `confirmed.json` was written by `verify/make_confirmed.py`.

## Counts

| audit | findings | confirmed | real but deferred to integration | rejected |
|---|---|---|---|---|
| consistency | 13 | 5 (01, 02, 03 minimal part only, 04 caption part only, 10 merged with design-04) | 2 (12, 13) | 6 (05, 06, 07, 08, 09, 11) |
| design | 13 | 12 (01, 02, 03, 04 merged, 05, 06, 07, 08, 09, 10, 11, 13) | 0 | 1 (12) |
| proof | 9 | 3 (02, 03, 09) | 0 | 6 (01, 04, 05, 06, 07, 08) |
| facts | 3 | 2 (01, 03) | 0 | 1 (02) |
| tech | 5 | 0 | 4 (01, 02 merged with consistency-12, 03, 05) | 1 (04) |
| **total** | **43** | **22 (21 once consistency-10 and design-04 are merged), written as 25 rows** | **6** | **15** |

Three findings became more than one row in `confirmed.json`, so each builder gets only its own files:
- design-01: markup (A) and site.css (X);
- design-11: terms (B) and privacy CSS (X);
- proof-09: network (A), recruit-requirements (B) and terms (B).

**By builder:**
- A: 8 rows
- B: 10 rows
- X: 7 rows. Six are site.css; one is the proposal sentence, facts-03.

**By severity:**
- 7 medium. These are:
  - the entry page's phone bar;
  - the applicants' band link;
  - the 志木 table at 320-375 (two rows);
  - card title alignment;
  - the draft5 3PL paragraph;
  - パワーゲー|ト.
- 18 low.
- None high. design-01 was filed as high. It was lowered to medium because it is pre-existing and only appears below 390 px; at 390 all three tables are identical.

None of the confirmed rows changes a fact, the wording of company text, or an owner decision. Most are guards, CSS or a link target.
- **Small text changes:**
  - consistency-02: a label;
  - consistency-03: と for ・;
  - consistency-04: adds 新潟県;
  - facts-01: puts the vehicle types back on the entry page;
  - facts-03: one sentence in the proposal.
- **Changes the audits got wrong:**
  - design-05's "same guard in the 2020 body sentence": the body has no アウトソーシング. That part was dropped.
  - consistency-01: the fix keeps the shared recruit bar byte for byte (`recruit-entry.html#form-area`), so the block still matches its partial, instead of a page-only `#form-area`.
  - consistency-10 / design-04: the fix restores draft4's own link (採用情報を見る -> recruit.html), not a new one.

## Main reasons for rejection

- **Already tracked for the company. Repeating them adds nothing.**
  - consistency-05: 雪恵 and the 9:30 hours are CLIENT-QUESTIONS A-3 items 1 and 4.
  - The 0120-700-779 hours the audit called a mismatch belong to JIPDEC (the 認定個人情報保護団体), not to Sanpou. That half was a false positive.
  - consistency-07: 2tトラック / 4tトラック is already a question in 提案書.md (line 241).
- **The finding goes against an owner decision or a documented choice.**
  - consistency-06: the descriptive-title rule names exactly 7 pages. recruit-entry was left out on purpose (seo-ia-04).
  - facts-02: the home description wording was built on his "without the year" decision, with its reason written down. The proposed fix also added a new phrase (東京・板橋).
- **Taste, or the audit itself calls it optional.**
  - consistency-08: company's in-page index lists its 関連ページ, which leads to its child pages 安全 and 約款.
  - consistency-09: home summary versus detail wording.
  - design-12: one centred section head.
  - proof-05: 職場見学のみ. COPY-STYLE fixes the phrase 「職場見学だけのご希望も歓迎します」, not the word のみ.
- **The rewrite would change company text or its meaning.**
  - proof-01: 「倉庫の前に止まるトラックと荷物」 reads normally, with the clause modifying トラック. It is also current's text.
  - proof-04: 資格取得支援制度 is a proper name, and the body was kept "unchanged" with the owner's ★ pick.
  - proof-07: 健康チェック is the company's own word in No.6, No.20 and No.34, which are already waiting on question 6③.
  - proof-08: 自社のドライバー contrasts with 傭車. 当社 would lose that, and the paragraph is pending D-4/D-6.
  - proof-06: 別ウィンドウ is in the verbatim consent text. Adding a 31st question to the company for a cosmetic difference costs more than it gives.
- **No rule is broken.**
  - consistency-11: the 志木 card's 「受付時間 平日 9:00〜17:30」 is exactly the phone's hours.
  - tech-04: every description is within COPY-STYLE §7's 70-120 characters.
- **Partly rejected:**
  - consistency-03: the seven other sitemap descriptions are not link cards, so §3's rule does not apply.
  - consistency-04: index's prefecture list 新潟県（新潟市方面） sits under the full-form sentence and beside the map legend.

## Real, but for the integration task (not draft6)

- **tech-01:** replace `{{DOMAIN}}` (canonicals, og, JSON-LD, sitemap.xml, robots.txt) and remove noindex at launch.
- **tech-02 / consistency-12:** set every `<lastmod>` in sitemap.xml at launch. All 20 still say 2026-11-04.
- **tech-03:** teach `tools/csp.mjs` and `check_headers.py` to skip `application/ld+json`. The owner already knows.
- **tech-05:** strip unanswered `[data-pending]` / `data-draft` before launch. The source would otherwise show internal question ids such as D-11 and 33 「要入力」. They are hidden on screen, as he decided.
- **consistency-13:** update COPY-STYLE §3, the 選ばれる理由 card text, and §7, the title rule. The new §7 text is already in decisions/build-notes.md.

## Only the owner or the company can decide

- **The owner:**
  - consistency-10 / design-04: the applicants' band link. The verifier's fix restores draft4's 採用情報を見る. Show it to him, because it sits beside his band decision.
  - design-12: the one centred section head on the home page. Taste only, not built.
  - consistency-02: whether the receiving bar should dial 志木 at all. That is P-17, still waiting for the company's OK. The label fix only makes it visible.
- **The company (already listed; nothing new to add):**
  - P-17, the 志木 number on the receiving page's bar;
  - A-3 items 1 and 4 (雪恵, the 9:30 hours);
  - the 2tトラック / 4tトラック question;
  - question 6③, the safety sentences with 健康チェック;
  - Q24, the reply date in the summer notice. facts-03 only makes the proposal's opening honest about it.
