# Facts and fidelity: draft5, all 21 pages (key "facts")

The audit covered every visible text, meta tag, alt text and JSON-LD block in draft5. Each was compared with current (which is byte-identical to `sanpou-site-v2/public_html`), the 84 corrections, CLIENT-QUESTIONS-ja.md and 提案書.md. No page was edited. The working files are in `shots/facts-audit/` (gitignored): `extract.py`, `proposal_check.py`, `render.mjs`, and the per-page text diffs in `diff/`.

## What was checked, site-wide

- **Things the company removed.** Gマーク, デジタコ/ドラレコ, 冷蔵/冷凍/定温/コールドチェーン, 当日・緊急スポット便, チャーター, 食品, 値札, 幹線輸送の中継, センター倉庫, 51台, 50名, 8:00〜18:00, 制服, 退職金, シフト制, スリッター, 関東一円/関東全域, 株式会社, 三豊運送: none of these is in draft5. 「当日のご予約」 (receiving) and 「お届け」 are the only hits. 「お届け」 appears only in the verbatim greeting (Q30) and in the open hero headline (F-2), as on current.
- **Numbers and contact facts, compared token by token, page by page.** Phones and FAX for all three bases, postal codes, addresses, 32台, 約35名, 昭和50年/1975年, the 2012 P-mark, hours (平日 9:00〜17:00, 志木 事務所 9:00〜17:30, 倉庫 8:00〜12:00／13:00〜16:30, the Mon/Tue/Fri lunch slot), ㎡/坪, 軒高, forklift and roll-clamp counts, salary, working hours and the 2017 licence note all match current. Every number that left a page still has a home on the site:
  - the network specs moved to fleet (the owner's decision);
  - the FAQ moved to business, word for word apart from P-04;
  - 約50年 went with No.18;
  - the RFC 9116 and font-licence numbers went with removed sentences (sitepolicy-16 and the owner's font decision).
  - 8月17日 is the one number added anywhere (No.45; see facts-03).
- **JSON-LD (new).** The Organization block's name, phone, FAX and three addresses all match the pages. The breadcrumb names match the visible breadcrumbs.
- **Verbatim texts.** These were diffed on the rendered textContent:
  - **代表挨拶**: identical except the No.29 sentence and the dropped English eyebrow "Message".
  - **Privacy policy body**: identical. Only the page index gained a 苦情・相談窓口 link, pointing to an id on the unchanged heading ４．…苦情の申し出先.
  - **Consent texts** on both forms: identical.
- **data-draft attributes.** The values are kept on every page. recruit-entry moved 案6 from a p to a span. terms has a second 案2 row because No.37 split one row into two. On receiving, one 案4 table was a duplicate and was removed; its facts live on in #reserve, which carries 案4.
- **data-pending.** All 14 data-pending and 1 data-pending-part elements are hidden at 1440 and 390 px (checked by rendering), and no 要入力 is visible on any page.
  - New in draft5 and hidden: the fleet base date, the recruit pay and hours slots, and the recruit harassment desk.
  - The hidden pay slots match the requirements tables.
  - The Q1 disposal record in the hidden safety box matches the proposal.
  - No page script errors.
- **Proposal.** All 47 rows were checked by script.
  - 現在の文 is present in current and ご提案 is present in draft5 for every row.
  - Rows that are deferred by design are shown as such: No.23 has a hidden date, No.33 has no change yet, and No.37 is described in prose, which matches terms.
  - Every quoted site text in Q2, Q13, Q20, Q24 and Q28 is in draft5.
  - Every sentence corrected by the company that changed between current and draft5 is in the proposal: t37 → No.30, t17 → No.20/34.
  - Every CLIENT-QUESTIONS quote that changed is in the proposal. The exception is the B-6 job text, which Q13 explains in prose.
  - Every other change is company-neutral (the site's own wording, structure, owner decisions), or it is a polish item flagged false with a reason.

## Per page

| page | verdict |
|---|---|
| index | Clean on facts. The changes are No.1-9 plus owner decisions (FAQ link, description without the year). The description's area sentence departs from COPY-STYLE §5 (facts-02, low). |
| business | Clean. No.10-16. The FAQ moved here intact, apart from P-04 (a duplicate clause cut, kept in Step 03). 仕入れ is gone pending Q18, as No.11 says. |
| reasons | Clean. No.17-21. The founding year stays in the number band. The reasons card description is the same on every page. |
| fleet | Clean. No.22 and No.24. The No.23 date is hidden. Every spec moved over from network has the same values. |
| network | Clean. No.25-27. The specs moved to fleet (owner decision). Rows reordered, no value changed. |
| receiving | Clean. A duplicate hours table was removed, and every fact is still on the page (the call box, the clock, #reserve). The 休業日 wording matches the Q20 list. |
| company | Clean. No.28-32. The greeting is verbatim apart from No.29. The deleted 2012 sentence was the site's own addition (the company's correction t35 was the event alone). The access table's phone, FAX and hours are in the base card above. |
| safety | Clean. No.34-36. The second sentence of the 積付け paragraph is the site's own wording and is quoted in Q2. Pending boxes stay hidden. |
| terms | Clean. No.37 is built as described (two rows, lunch note under 志木, GW note under 休業日). |
| recruit | Clean. No.38-44 and the ★ lines. The licence requirement stays in the driver card. 職場見学 stays in the flow. The hidden pay slots match the requirements page. |
| recruit-requirements | Clean. The vehicle types stay in the driver heading (Q13). The descriptive title has 求人 (owner decision). |
| recruit-entry | Consent is verbatim. The vehicle types disappeared from this page, and Q13's reason does not hold here (facts-01, low). |
| news | Clean (menu and CTA link only). |
| news-20260401 | Clean. The 案12 sentence follows COPY-STYLE §6 (Q24). The applicants' band carries the right phone number and hours (owner decision). |
| news-20260515 | Clean (navigation only). |
| news-20260620 | No.45 is built as proposed. The added 8月17日（月） is correct (a Monday, not a holiday) and disclosed, but the proposal's opening says no fact was added (facts-03, low). |
| contact | Clean. No.46-47. The note is the Q28 text. The label changes (納品先, 保管期間 prompt) are style fixes. Consent is verbatim. |
| privacy | Clean. The body is verbatim. Only the page index gained a 苦情・相談窓口 link (an id on the unchanged heading). |
| sitepolicy | Clean. The font block was removed (owner decision). The RFC sentence was cut as the site's own text (sitepolicy-16). |
| sitemap | Clean. The descriptions follow the moved FAQ and the new POINT 01. |
| 404 | Clean (menu link only). |
