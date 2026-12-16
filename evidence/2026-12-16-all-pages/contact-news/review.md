# Contact, news (list and three notices) and 404: review of draft 4 (2026-12-16)

The draft copy (`shots/site-mock/draft4`) was not edited. The proposals are in `rows.json` (16 rows). They were tried in a
scratch copy, `shots/site-mock/cn-trial`, built by `shots/copy/cn_trial.py`. Line breaks were checked with `wraps.mjs`:
no overflow, no console errors, no word split at 390 or 1440 px.

Pictures:
- `before/` is draft 4 as it is.
- `before/404-styled/` shows the 404 page with its root paths made relative. The mock serves it from a subfolder, so
  `/assets/...` does not load there. On the real domain the root paths are correct and must stay.
- `after/` shows the trial.

Most of these pages are already right. They follow the conventions the reference carriers follow, and they do it more
carefully than most of them. Of the 16 rows, five are structure or layout, and the wording rows change only what a
Japanese business reader would notice.

## contact.html: strong; 7 rows

**Keep:**
- The page is built the way the references are built: phone numbers and hours first, then the form, the consent text and
  the confirmation step.
- Each number says what it is for. All three depots have their own FAX number.
- The form asks for the company before the person, and フリガナ is optional (done 2026-11-19).
- Only business enquiries see the quote fields. The 荷物の種類 example is 巻取紙.
- The failure messages are honest. The completion screen thanks the sender first and gives a 受付番号.
- The consent text is on the page itself (原文のまま, untouched).
- The aside phone box sits beside the form.

The completion screen is also kept as it is. kasuga1969.co.jp says a copy was mailed, but this site's auto-reply is off
by default (`private/form/app.php`), so it must not promise a copy.

**Change:**
- **contact-01, the page-head lead.** It loses the four-service list, which the form's type buttons repeat, and its
  「お気軽に」. It becomes 「輸送・保管のご相談やお見積もりのご依頼、採用についてのご質問を、お電話とフォームで受け付けています。」, the
  wording sitemap.html already uses for this page.
- **contact-03, the phone-section lead.** It now says which number is for what:
  「ご相談やお見積もりのご依頼は本社へ、志木営業所での入出庫のご予約は志木営業所へお電話ください。」. This follows juwa.com's
  「お問い合わせ内容により窓口が異なります」, and it removes the 承ります that the 入間 card repeats.
- **contact-04, the form intro (案9).** It drops from four sentences to three, using the same B-9 points. The no-time-frame
  caveat 「内容によっては…お時間をいただく場合がございます」 is cut. On a phone the intro goes from 7 lines to 5.
- **contact-05.** 「着地（お届け先）」 becomes 「着地（納品先）」. The style guide bans お届け in B2B text, so this needs no
  company approval.
- **contact-06 and contact-07, the two aside notes.** Both say plainly where things are:
  - the FAQ and the 流れ are on the 事業内容 page;
  - applications go to the entry form or the phone, and questions go to this form under 「採用」.
- **contact-02.** A third chip, 「採用へのご応募」, is added to the page index. On a phone an applicant otherwise meets the
  entry-form note only after the send button.

**Left as is, on purpose:**
- The 入間 card keeps 「ご相談・お見積もりは本社（03-3935-7741）で承ります。」. It is read on its own on a phone, and F-5
  (Iruma hours and uses) is still open.
- 「必須の項目は必ずご入力ください。」 stays. It is the common form wording, and no reader stumbles on it.

## news.html: fine; 2 rows (meta only)

**Keep:**
- The date formats are the conventional ones: 2026.06.20 in the list, 2026年8月13日（木） in body text.
- The three category labels and the titles that already state the fact.
- The empty state, and the year block that is easy to maintain.

**Change:** only the description (news-01 and news-02). 「採用募集」 says one thing twice, and 「拠点に関するお知らせ」 names a
kind of notice the list does not have.

**For the owner:** the list proves nothing about this month.
- The newest item is a summer closure that ended in August, and it still wears 「重要」.
- It is now 16 December, and there is no year-end closure notice.

Both are already asked (B-12③ removing 重要, B-12④ the year-end dates). They are worth chasing now, because the
year-end notice is due within days. The 2026-11-19 review's list of real news subjects (Pマーク renewal, the 18 m yard,
roll handling) is still the way to fill the list.

## The three notices: good; 6 rows

**Keep:**
- Date and label above the title.
- The title repeated as the H1.
- One fact per notice in a plain past-tense sentence.
- A 関連ページ box.
- The fixed description opening 「有限会社三豊運輸からのお知らせです。」.

**Change:**
- **The 2026.04.01 body (案12, rows news-20260401-01 and -02).** It now uses the style guide's fixed application
  sentence and adds the next step, 「担当者より面接日程をご案内します。」. The description follows the body.
- **The 2026.06.20 body (news-20260620-01).** It gets the closure notice's missing half, what happens to enquiries:
  「休業期間中にいただいたお問い合わせには、休業明けより順次ご連絡いたします。」. This is the B-12⑤ sentence already put to the
  company, ready to drop in when they answer. It is not a new question.
- **All three notices: the 前の／次のお知らせ cards come out** (news-20260401-03, news-20260515-01, news-20260620-02).
  - With an archive of three, they repeat the 「最近のお知らせ」 list directly below them. On a phone the same titles
    appear five times in a row.
  - The list and 「お知らせ一覧へ戻る」 stay.
  - **Change `templates/news-detail.html` the same way**, or the next notice brings the cards back.

**For the company, connected to a question already open:** 「志木営業所に大型ウイング車を2台増車しました」 (2026.05) is hard to
square with 「車両32台」 in the 2025 history and on every page. If 2 trucks were added to 32, the fleet would be 34 unless
2 were retired. This belongs to the question already waiting on the base date of the vehicle count. Add one line to it;
do not change any number.

## 404.html: good; 1 row

**Keep:**
- The heading, the apology under it and the reasons as a list (all fixed by the style guide §7).
- The two buttons, the phone box and the 主なページ cards.
- The root-absolute paths.

**Change:** 404-01 adds line-break guards only. On a 390 px phone the last sentence broke inside a word (「サイトマッ｜プ」).
The words stay the same.

## The CTA band (shared; not part of these pages)

The band's lead, 「輸送・保管のご相談やお見積もりは無料です。まずはお気軽にお問い合わせください。」, also sits under the
recruiting notice, where it speaks to the wrong reader. This is a partial (`partials/cta.html`), so it belongs to whoever
reviews the shared parts. It is not proposed here.

## Needs the company's OK (needs_company_ok: true)

Rows contact-01, contact-03, contact-06, contact-07 and news-20260620-01 (B-12⑤). Send them as one proposal, as with draft
3.

Everything else falls into one of these groups:
- this project's 案 text (案9, 案12);
- a style-table fix (お届け);
- meta;
- structure;
- line-break guards.

## CSS

None needed. The pager's `.ns-back` keeps its spacing inside `<div class="ns-pager">`, and the third chip wraps onto its
own row on a phone (checked).

## Tested markup (with the `<span class="nw">` guards), for whoever builds it

```html
<p class="page-head-lead"><span class="nw">輸送・保管の</span><span class="nw">ご相談や</span><span class="nw">お見積もりのご依頼、</span><span class="nw">採用についての</span><span class="nw">ご質問を、</span><span class="nw">お電話とフォームで</span><span class="nw">受け付けています。</span></p>
<p class="sec-lead"><span class="nw">ご相談や</span><span class="nw">お見積もりのご依頼は</span><span class="nw">本社へ、</span><span class="nw">志木営業所での</span><span class="nw">入出庫のご予約は</span><span class="nw">志木営業所へ</span><span class="nw">お電話ください。</span></p>
<p class="form-intro" data-draft="案9 お問い合わせページの案内文"><span class="nw">内容を確認のうえ、</span><span class="nw">担当者より</span><span class="nw">ご連絡いたします。</span><span class="nw">土日祝・</span><span class="nw">夏季休業・</span><span class="nw">年末年始に</span><span class="nw">いただいた</span><span class="nw">お問い合わせは、</span><span class="nw">翌営業日以降の</span><span class="nw">対応となります。</span><span class="nw">営業・勧誘を</span><span class="nw">目的とした</span><span class="nw">ご連絡は</span><span class="nw">ご遠慮ください。</span></p>
<p><span class="nw">よくあるご質問と、</span><span class="nw">お問い合わせから</span><span class="nw">業務開始までの</span><span class="nw">流れを、</span><span class="nw">事業内容のページに</span><span class="nw">載せています。</span></p>
<p><span class="nw">採用へのご応募は、</span><span class="nw">採用エントリーフォーム</span><span class="nw">またはお電話で</span><span class="nw">受け付けています。</span><span class="nw">採用についての</span><span class="nw">ご質問は、</span><span class="nw">このフォームの</span><span class="nw">お問い合わせ種別で</span><span class="nw">「採用」を</span><span class="nw">お選びください。</span></p>
<p data-draft="案12 お知らせの本文"><span class="nw">募集している</span><span class="nw">職種と条件は、</span><span class="nw">募集要項に</span><span class="nw">載せています。</span><span class="nw">エントリーフォーム、</span><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募ください。</span><span class="nw">担当者より</span><span class="nw">面接日程を</span><span class="nw">ご案内します。</span></p>
<p data-draft="案12 お知らせ（休業の定型文）"><span class="nw">休業期間中に</span><span class="nw">いただいた</span><span class="nw">お問い合わせには、</span><span class="nw">休業明けより</span><span class="nw">順次</span><span class="nw">ご連絡いたします。</span></p>
```

## Verifier

Every row was checked against draft 4 and the untouched `current` copy, the company's 84 corrections, the open
questions (`CLIENT-QUESTIONS-ja.md`), the style guide's fixed terms and 原文のまま rules, and receiving.html /
recruit-requirements.html, where the same facts are stated. The revised texts were rebuilt in a scratch copy
(`shots/site-mock/cn-verify`, built by `shots/copy/cn_verify.py`) and checked with `wraps.mjs`. There is no overflow and
no console error, and no word splits at 390 or 1440 px. The verdicts are written into `rows.json` by
`shots/copy/cn_verdicts.py`.

**Counts:**
- 16 rows: 7 accepted, 3 revised, 6 rejected. No rows were added.
- Still needs the company's OK: contact-03 and contact-07, both revised. contact-01, contact-06 and news-20260620-01
  were rejected, so they leave the proposal.

**Accepted:**
- contact-02 (the third chip)
- contact-04 (案9, our own text)
- contact-05 (お届け → 納品先)
- the three pager removals, which the 2026-11-19 review already asked for (item 16)
- 404-01 (line-break guards)

**Revised:**
- **contact-03.** 志木営業所 was said twice in one clause. It now reads 「入出庫のご予約は志木営業所へ」.
- **contact-07.** Only 「この」 and a line-break guard are kept. 「でも受け付けています」 stays.
- **news-20260401-01.** Only the style guide's fixed application sentence (§6) is kept. The first sentence stays as it
  is.

**Main reasons for rejection:**
- **The draft changed a condition.**
  - contact-07's 「でも」 → 「またはお電話で」 would say this form does not take applications. The consent text on this
    very form (原文のまま) says it does: its stated purpose includes 「採用応募者への連絡」.
  - contact-01 narrowed the lead from four services to 「輸送・保管」, and 採用 from お問い合わせ to ご質問.
- **The text was already natural.**
  - contact-01's lead is the standard contact-page sentence, and お気軽に appears once on the page, which §1 allows.
  - contact-06's 「流れもご覧いただけます」 is idiomatic.
  - news-01 and news-02: 「採用募集」 is a common compound, and a list page's description should name kinds of notice,
    not this month's items, which will age with the next notice.
  - news-20260401-02 needs no change once the body's first sentence is kept.
- **It went beyond what was asked.** news-20260620-01 attaches B-12⑤ to a past closure, but B-12⑤ asks about future
  notices (「今後の休業のお知らせに」). It also cut that sentence short, so the company would not be approving the
  wording it was asked about. It belongs in the year-end notice (B-12④) and in the template.

**Notes for the builder and the proposal:**
- contact-05: the label is printed in `partials/form-contact.html` and `docs/FORMS.md` §3. `private/form/app.php`
  prints only 「着地」 (line 80), so the mail needs no change.
- The pager removal must go into `templates/news-detail.html` in the same commit.
- contact-04 lives in the shared partial `partials/form-contact.html`.
- The "For the company" note on 増車 and 32台 needs no new line. B-5 already asks it word for word: 「2026年5月に大型
  ウイング車を2台増車したあとの内訳と…合計は32台のままでよろしいでしょうか」.
