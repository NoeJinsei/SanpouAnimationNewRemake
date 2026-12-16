# 採用情報・募集要項・採用エントリー: review (2026-12-16, draft4)

Pages: `recruit.html`, `recruit-requirements.html`, `recruit-entry.html` in `shots/site-mock/draft4`
(nothing edited). Pictures: `before/` (desktop 1440 and phone 390, cut into pieces). Line-break
measurements: `check/before-wraps.txt`. Proposals: `rows.json` (24 rows), built by
`check/build_rows.py`, which reads the exact current HTML from draft4.

Read first: the company's 84 corrections (four touch the recruit page: t23 土日祝, t25 志木営業所, t29
benefits without 制服貸与／退職金／デジタコ, t31 hours 9:00〜17:00), the October sample the company
reviewed (decoded from `docs/feedback/sanpou-feedback_2026-10-02.html`), COPY-STYLE, WORDING-CHANGES-2026-11,
CLIENT-QUESTIONS (A-4, B-6, B-7, D-1, D-8, D-11, E-1, E-5, F-3), the 2026-11-19 page review and the
2026-12-15 wording study.

**Who owns which text.** The four POINT texts, the 働く理由 lead, the 募集職種 line and every value in
the requirements tables come from the sample the company reviewed: changes to them are proposals
(`needs_company_ok: true`). The 仕事内容／契約期間／時間外労働／変更の範囲 rows, the licence note and STEP 04
are our drafts (案6, 案7). The ladder drawing, the flow, the 応募方法 band, the entry page's own text and
the form are this site's. The consent box on the entry form is 原文のまま and is not touched.

## The verdict in one paragraph

These three pages already do what most carrier recruit pages do not: real pay, hours and holidays in a
proper table with the legally required rows, a licence note that tells a young driver what his 普通免許
actually lets him drive, a career ladder drawn with the real vehicles, and an application form cut down
for drivers (phone required, e-mail optional, no address). Nothing here needs rebuilding. What a native
reader notices is smaller: the **body text of all four points breaks inside words** (on a phone and on
a desktop), the page opens with the one line that could sit on any company's site, the same sentence about
training and licences is printed two or three times on one page, and the closing sections of all three
pages repeat what is just above them. Nine of the 24 rows are deletions or moves, not new writing.

## recruit.html — 採用情報

**Strong, keep:**
- The ladder drawing 軽1BOX → 2t → 4t → 大型ウイング with real vehicles. Nothing like it on any of the 16
  reference sites (mitsuwa-ex.jp says the same thing in a sentence). It gets more room once the two notes
  under it go (recruit-11).
- POINT 03 「当社の配送は関東1都6県が中心で、日帰りの運行が基本です。…」: the one point that comes from the
  company's real shape. Its wording was settled in November; only its place changes (recruit-08).
- The licence note 「※2017年（平成29年）3月12日以降に取得した普通免許で運転できるのは、…」 — practical,
  exact, rare.
- The 職場見学 note box with how to ask (form field or phone) — kasuga1969.co.jp's phone hint is the only
  reference that is as practical.
- Every button names its job (「ドライバー職にエントリーする」), as mitsuwa-ex.jp's 「この職種にエントリーする」.

**What changes:**
- **Line breaks (recruit-03, -05, and the markup in every changed row).** None of the POINT paragraphs has
  phrase guards. Measured: 「先輩ドライ / バー」「続けた / い」「いただけるよ / う」「自宅に帰 / れる」
  「ペー / ス」「中 / 型」 at 390 px, and 「丁 / 寧」「腰 / を据えて」「支援制 / 度」 even at 1440 px. This is the
  most visible fault on the page.
- **The opening (recruit-02).** 「当社が何より大切にしているのは「人」です。…」 → 「当社は、自社車両32台を持つ
  運送・倉庫会社です。社員約35名が、板橋・志木・入間の3拠点で働いています。」 Size and place are what a
  job seeker joins (kitabutsu.com, mitsuwa-ex.jp give 社員数・台数 right after the catch line). If the
  company keeps 「人」 because it echoes the 代表挨拶, keep it.
- **Page-top lead (recruit-01).** Drops 「地域の物流を一緒に支えてくださる方」 (slogan) for the vehicle range.
- **POINT 02 (recruit-04).** The triad 「無理のない運行計画、相談しやすい人間関係、公正な評価」 and the closing
  「これからも働きやすい職場づくりを続けていきます」 → 「無理のない運行計画を組んでいます。10年、20年と勤続して
  いる社員もいます。」 The company should say whether to keep the two dropped items, ideally with an example.
- **POINT 04 (recruit-06, -07).** 「入社後は…同乗研修」 is on the page three times; 「目指していただけます」 is
  over-polite. POINT 04 becomes the licence point only.
- **Order (recruit-08).** 日帰り first. Owner's call; already proposed on 2026-11-19 and still open.
- **Repeats cut:** the ladder's two notes (recruit-11), the flow lead that restates STEP 01–02 (recruit-13),
  the visit offer said twice in two adjacent sections (recruit-14), the vehicle list said twice in one card
  (recruit-10), and the ladder's third step repeating its own lead (recruit-12).
- **Consistency:** 倉庫スタッフ 応募資格 「未経験歓迎」 → 「未経験・中途歓迎」 as on the requirements page
  (recruit-09; this exact drift was found on 2026-11-19).
- **Design (recruit-16):** 関連ページ is grey after a grey band, so the two merge into one band with a large
  empty gap; drop its band (as safety.html does) and add the 拠点・配送エリア card so the cards are 2 × 2
  instead of 2 + 1.
- **New hidden slot (recruit-15)** for the applicants' harassment consultation window (legal duty since
  2026-10-01, CLIENT-QUESTIONS A-4 3, a launch condition, and no place reserved for it yet).

## recruit-requirements.html — 募集要項

**Strong, keep:** the table itself. Rows are in the order Hello Work and the references use (仕事内容 →
応募資格 → 雇用形態 → 給与 …, done on 2026-11-19), values are figures and not 「委細面談」 (hishiki-unso.co.jp's
failing), notes use ※ for honest variation (as mitsuwa-ex.jp's 「※経験・車種により異なる」), and the
legally required rows (契約期間, 時間外労働, 変更の範囲) are there. One table per job is right (Google
しごと検索, D-11⑦) even though most rows are the same: do not merge them.

**What changes:**
- Lead and description say what the page holds (rq-01, rq-02).
- 仕事内容 stops repeating the vehicle list that is in the 募集職種 row directly above (rq-03; 案6).
- The visit offer is printed three times; the 応募方法 rows keep the style guide's application sentence and
  drop it (rq-04, needs the company).
- 勤務地 links to the depot addresses (rq-05). A driver's first question is the commute.
- English eyebrow on 応募方法 only (rq-06), with the site-wide decision.

## recruit-entry.html — 採用エントリー

**Strong, keep:** phone first on a phone (the aside is above the form), the short form with phone
required and e-mail optional, 「未定・相談したい」 as a job choice, the visit hint on the free-text field,
the confirm step, the reference number, and a different message per failure. It is better than every
entry form read (kitabutsu.com pastes a 3,000-character policy under the form; hishiki-unso.co.jp asks for
a résumé download). The page-top lead already gives the next step, which is what mitsuwa-ex.jp's
「担当者より…ご連絡します」 does.

**What changes:**
- The page ends on two large pictures under the submit button that repeat the 採用情報 cards (a screen and
  a half on a phone). Keep the section and its links, as two link cards (recruit-entry-01).
- Wording on this page is left as it is. The form's labels, hints and error messages follow COPY-STYLE §6
  and were settled in November.

## Open items

**For the owner:**
1. Order of the points: 日帰り first (recruit-08)?
2. English eyebrow labels: remove them from section heads on all pages, or add them to all (recruit-17,
   rq-06). This is the site-wide open item.
3. Whether to send the company the four proposals that touch its text in one message, as on the other
   pages (recruit-02, -04, -06/-07, rq-04).
4. The page still has no person in it (wording study §8). The fix is the company's material, not our
   writing: E-5 (先輩社員の声) and E-1 (よくあるご質問). Nothing is drafted for either.

**For the company (already asked; do not ask twice):**
- D-1: 「週休2日制（土日祝）」 and 「年間休日105日」 cannot both be true. Every page here prints both.
- A-4: the passive-smoking measure (hidden row in both tables, legally required), the requirements'
  last-updated date, and the applicants' harassment window (recruit-15 holds its place).
- D-11: whether pay and hours apply to warehouse staff; whether part-time is really recruited (the entry
  form has no way to say so); fixed overtime; travel allowance and bonus; car commuting per depot.
- F-3②: whether warehouse staff can be placed at 入間 (its role is 配送拠点 only).
- B-6: who drives the 新潟市方面 runs and whether they are day trips (POINT 03 says 日帰りの運行が基本).
- B-7: the real selection steps (STEP 04 is our draft) and what to bring to the interview.
- D-8: basis for 「10年、20年と勤続」.
**New for the company, from this review:** only the four wording proposals above.

## CSS needs (not in these pages' HTML; for the integration task)

- `.form-choices-3` on a phone: 「未定・相談したい」 wraps to two lines in a half-width box (measured
  「未定・ / 相談したい」 at 390). Let the third job choice span the row below 400 px, or use one column for
  the job choices on a phone. Do not change the label: its value is what the server and the mail carry.
- `.rec-up-lic` becomes unused if recruit-11 is taken.
- recruit-entry-01 reuses `.link-cards` inside `.rec-entry-jobs`; the old `.rec-entry-cards` /
  `.rec-card-credit` rules become unused.
- `.rec-rq-meta` (募集開始：2026年4月1日) sits alone on the right above the first table; left-aligned
  under the page index would read as part of the posting. Nit.

## Rules this review held to

No fact added, removed or changed (the only things dropped are two value claims in POINT 02, as a
proposal). Nothing the company removed comes back. No 「お届け」, no 「欠かさず」, no years in business, no
「関東一円」. Every changed sentence has its `<span class="nw">` markup written out in the row (`draft` for
layout and structure rows, in `why` for wording rows). `data-draft` attributes stay; `data-pending` blocks
are not touched; the consent text is not touched.

## Verifier

Every row was checked against draft4 and `current` (they differ only in the footer FAQ link), the
company's corrections (t23, t25, t29, t31), CLIENT-QUESTIONS (A-4, B-6, D-8, D-11, F-3), COPY-STYLE §0–§8,
WORDING-CHANGES-2026-11, the 2026-11-19 review and its keep-list, and the measured breaks in
`check/before-wraps.txt`. The result is written into `rows.json` (`status`, `final`, `verifier_note`) by
`check/verify_rows.py`. If `build_rows.py` is run again, run `verify_rows.py` after it.

**24 rows: 16 accepted, 5 revised, 3 rejected, 0 added.**

The verifier found no fact added, removed or changed in any accepted row. No removed item comes back, and
no fixed term is broken. The four POINT texts are word for word where the row says "spans only".

**Revised (the idea was right, the wording was not):**
- recruit-01: the second sentence goes as well. Once 日帰り is POINT 01, 「地元で長く働きたい方を
  お待ちしています」 repeats 「地元で腰を据えて働きたい方に向いています」 a few centimetres lower.
- recruit-02: 「社員約35名」 → 「約35名」. The company's figure is 従業員数, and 社員 narrows it.
  The word order now follows the site's own lines (「32台の自社車両」, 「3拠点で、約35名が働いています」).
- recruit-15: the hidden slot's title becomes 「応募者の方からのハラスメント相談窓口」. The draft's
  「応募者の方の」 stacked two の.
- recruit-requirements-02: the description mixed と and 、 in one list. It now reads 「仕事内容、…条件と、
  応募方法」.
- recruit-requirements-05: the link to the depot addresses now uses the site's own ledger-cell pattern
  (company.html 「車種別の台数」) and goes to `network.html#bases`, in place of a new sentence styled as a
  ※ note.

**Rejected, and why:**
- recruit-requirements-04 (drop 「職場見学だけのご希望も歓迎します」 from both 応募方法 rows). The line is
  the company's own. Correction t31 returned that row with only the hours changed. The repeat comes from two
  separate postings, and the review itself keeps those complete on purpose (D-11⑦). Every other row repeats
  across the two tables in the same way, so the cut helps a reader very little. It would also cost a
  proposal to the company.
- recruit-17 and recruit-requirements-06 (English eyebrows). These belong to the open site-wide decision. The
  2026-11-19 keep-list records that the roman labels were cut on purpose from 103 words to 56, and that the
  uneven result comes from that rule. Hold them for the owner's single decision for all pages; do not build
  them page by page.

**Notes for building (none of them changes a page):**
- CLIENT-QUESTIONS quotes texts these rows change. Update each quote with its row, so the company is asked
  about what it will see:
  - B-6 quotes the 案6 仕事内容 with the vehicle list (recruit-10, rq-03, entry-01).
  - D-8 quotes POINT 02's old sentence (recruit-04).
  - The A-4 memo says no slot was prepared (recruit-15).
- Build recruit-06 only together with recruit-07. The recruit-08 HTML assumes recruit-03 to 07 as accepted.
- The company proposals to send together: recruit-02, -04, -06/-07. rq-04 has dropped out of that list.
