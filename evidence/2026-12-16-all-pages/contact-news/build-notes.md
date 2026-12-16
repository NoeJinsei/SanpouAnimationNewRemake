# Contact, news and 404: build notes (draft 4, 2026-12-16)

Built by `build.py` (idempotent: a second run reports `already` for every row) into `shots/site-mock/draft4`.
Only contact.html, news-20260401.html, news-20260515.html, news-20260620.html and 404.html were changed.
news.html had no accepted row (news-01 and news-02 were rejected), so it is untouched by this build.

## Rows

| row | page | status | built | company OK needed |
|---|---|---|---|---|
| contact-01 | contact | rejected | no | yes |
| contact-02 | contact | accepted | yes |  |
| contact-03 | contact | revised | yes | yes |
| contact-04 | contact | accepted | yes |  |
| contact-05 | contact | accepted | yes |  |
| contact-06 | contact | rejected | no | yes |
| contact-07 | contact | revised | yes | yes |
| news-01 | news | rejected | no |  |
| news-02 | news | rejected | no |  |
| news-20260401-01 | news-20260401 | revised | yes |  |
| news-20260401-02 | news-20260401 | rejected | no |  |
| news-20260401-03 | news-20260401 | accepted | yes |  |
| news-20260515-01 | news-20260515 | accepted | yes |  |
| news-20260620-01 | news-20260620 | rejected | no | yes |
| news-20260620-02 | news-20260620 | accepted | yes |  |
| 404-01 | 404 | accepted | yes |  |

Every row marked accepted or revised was built (10 of 10). The rows not built are the ones the review rejected
(contact-01, contact-06, news-01, news-02, news-20260401-02, news-20260620-01); nothing accepted was left out.

## Notes for the integration task

- **contact-04 and contact-05 live in a shared partial on the real site** (`partials/form-contact.html`, synced into
  `contact.html`). The mock has no partial step, so only `contact.html` was edited here; when this goes to the site,
  change the partial and `docs/FORMS.md` §3 (which prints 「着地（お届け先）」). `private/form/app.php` prints only
  「着地」, so the mail and the confirmation table need nothing. The B-9 question in `CLIENT-QUESTIONS-ja.md` quotes
  the old 案9 wording and should be updated with it.
- **The pager rows (news-20260401-03, news-20260515-01, news-20260620-02)** replace `<nav class="ns-pager">` with a
  `<div class="ns-pager">` holding only the back button. Make the same change in `templates/news-detail.html` in the
  same commit. The CSS for `.ns-pager-list` is now unused on these pages; it was left in place (shared CSS).
- **contact-03 and contact-07 change the company's returned wording**: proposals, `needs_company_ok`.
- **404.html uses root paths** (`/assets/...`), which do not load from the mock's subfolder. Its wraps and its
  styled pictures were taken from a temporary copy with the paths made relative (`after/404-styled/`), deleted
  afterwards. On the real domain the root paths are correct and must stay.

## Checks

- `wraps.mjs draft4 wraps.json` (every changed text) at 390 and 1440 px: no word split, no line starting with a
  particle, no 1-3 character last line; overflow 0 and console errors 0 on contact and all three notices and news.
  404 checked from the styled copy: overflow 0, console errors 0, 390 px reads
  「お手数ですが、トップページまたは／サイトマップから、目的のページを／お探しください。」 (the split 「サイトマッ｜プ」 is gone).
- `linkcheck.py`: 451 local links and sources on the six pages, 0 broken (every file exists in draft4, every #id exists;
  the new chip `#recruit-note` resolves).
- Line endings kept as CRLF.
- Pictures: `before/` (draft 4 before this build), `after/*-draft4-*` (after), `after/404-styled/`.
  `after/*-cn-trial-*` are the reviewer's trial shots, kept.

## Diffs, current vs draft4 (lines only)

These diffs are current against draft4, so they also show the one change that was already in draft4 before this build: the FAQ links moved from reasons.html#faq to business.html#faq (2026-12-16; the footer on every page and the contact note). Everything else in them is this build.

### contact.html

```diff
--- current/contact.html
+++ draft4/contact.html
@@ -131,2 +131,3 @@
 <li><a href="#form"><span>フォームでの<span class="nw">お問い合わせ</span></span></a></li>
+<li><a href="#recruit-note"><span>採用への<span class="nw">ご応募</span></span></a></li>
 </ul>
@@ -138,3 +139,3 @@
 <h2 id="tel-title">お電話でのお問い合わせ</h2>
-<p class="sec-lead">輸送・保管のご相談やお見積もりのご依頼は、<span class="nw">本社で</span><span class="nw">承ります。</span></p>
+<p class="sec-lead"><span class="nw">ご相談や</span><span class="nw">お見積もりのご依頼は</span><span class="nw">本社へ、</span><span class="nw">入出庫のご予約は</span><span class="nw">志木営業所へ</span><span class="nw">お電話ください。</span></p>
 </div>
@@ -187,3 +188,3 @@
 <h2 class="form-title" id="form-title" tabindex="-1">フォームでのお問い合わせ</h2>
-<p class="form-intro" data-draft="案9 お問い合わせページの案内文">お問い合わせ内容を確認のうえ、担当者よりご連絡いたします。内容によっては、ご回答までにお時間をいただく場合がございます。<span class="nw">土日祝・</span><span class="nw">夏季休業・</span><span class="nw">年末年始</span>にいただいたお問い合わせには、翌営業日以降にご連絡いたします。なお、<span class="nw">営業・勧誘</span>を目的としたご連絡は<span class="nw">ご遠慮ください。</span></p>
+<p class="form-intro" data-draft="案9 お問い合わせページの案内文"><span class="nw">内容を確認のうえ、</span><span class="nw">担当者より</span><span class="nw">ご連絡いたします。</span><span class="nw">土日祝・</span><span class="nw">夏季休業・</span><span class="nw">年末年始に</span><span class="nw">いただいた</span><span class="nw">お問い合わせは、</span><span class="nw">翌営業日以降の</span><span class="nw">対応となります。</span><span class="nw">営業・勧誘を</span><span class="nw">目的とした</span><span class="nw">ご連絡は</span><span class="nw">ご遠慮ください。</span></p>
 <ol class="form-steps" id="form-steps" aria-label="お問い合わせの手順" hidden data-js-show>
@@ -275,3 +276,3 @@
 <div class="form-sub">
-<label class="form-sublabel" for="f-delivery">着地（お届け先）</label>
+<label class="form-sublabel" for="f-delivery">着地（納品先）</label>
 <input class="form-input" type="text" id="f-delivery" name="delivery" maxlength="100" placeholder="例：東京都板橋区" aria-describedby="e-delivery">
@@ -363,3 +364,3 @@
 <p>よくあるご質問や、お問い合わせから<span class="nw">業務開始までの</span><span class="nw">流れも</span><span class="nw">ご覧いただけます。</span></p>
-<p class="ct-note-links"><a class="link-arrow" href="reasons.html#faq">よくあるご質問</a><a class="link-arrow" href="business.html#flow">ご依頼の流れ</a></p>
+<p class="ct-note-links"><a class="link-arrow" href="business.html#faq">よくあるご質問</a><a class="link-arrow" href="business.html#flow">ご依頼の流れ</a></p>
 </div>
@@ -367,3 +368,3 @@
 <p class="note-title">採用へのご応募について</p>
-<p>採用へのご応募は、<span class="nw">採用エントリーフォーム</span>でも受け付けています。採用に関するご質問は、フォームのお問い合わせ種別で<span class="nw">「採用」を</span><span class="nw">お選びください。</span></p>
+<p><span class="nw">採用へのご応募は、</span><span class="nw">採用エントリーフォームでも</span><span class="nw">受け付けています。</span><span class="nw">採用に関する</span><span class="nw">ご質問は、</span><span class="nw">このフォームの</span><span class="nw">お問い合わせ種別で</span><span class="nw">「採用」を</span><span class="nw">お選びください。</span></p>
 <p class="ct-note-links"><a class="link-arrow" href="recruit-entry.html">採用エントリーフォームへ</a><a class="link-arrow" href="recruit-requirements.html">募集要項を見る</a></p>
@@ -420,3 +421,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html" aria-current="page">お問い合わせ</a></li>
```

### news-20260401.html

```diff
--- current/news-20260401.html
+++ draft4/news-20260401.html
@@ -136,3 +136,3 @@
 <p><span class="nw">2026年度の</span><span class="nw">ドライバー・</span><span class="nw">倉庫スタッフの</span><span class="nw">募集を開始しました。</span></p>
-<p data-draft="案12 お知らせの本文">募集職種と条件は、<span class="nw">募集要項の</span><span class="nw">ページを</span><span class="nw">ご覧ください。</span><span class="nw">エントリーフォーム、</span>または<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募いただけます。</span></p>
+<p data-draft="案12 お知らせの本文"><span class="nw">募集職種と条件は、</span><span class="nw">募集要項の</span><span class="nw">ページを</span><span class="nw">ご覧ください。</span><span class="nw">エントリーフォーム、</span><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募ください。</span><span class="nw">担当者より</span><span class="nw">面接日程を</span><span class="nw">ご案内します。</span></p>
 </div>
@@ -143,8 +143,5 @@
 </article>
-<nav class="ns-pager" aria-label="前後のお知らせ">
-<ul class="ns-pager-list">
-<li class="ns-pager-next"><a href="news-20260515.html"><span class="ns-pager-k">次のお知らせ<span class="sr-only">：</span></span><span class="ns-pager-t">志木営業所に大型ウイング車を<span class="nw">2台</span><span class="nw">増車しました</span></span></a></li>
-</ul>
+<div class="ns-pager">
 <p class="ns-back"><a class="btn btn-outline btn-arrow" href="news.html">お知らせ一覧へ戻る</a></p>
-</nav>
+</div>
 </div>
@@ -241,3 +238,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

### news-20260515.html

```diff
--- current/news-20260515.html
+++ draft4/news-20260515.html
@@ -143,9 +143,5 @@
 </article>
-<nav class="ns-pager" aria-label="前後のお知らせ">
-<ul class="ns-pager-list">
-<li class="ns-pager-prev"><a href="news-20260401.html"><span class="ns-pager-k">前のお知らせ<span class="sr-only">：</span></span><span class="ns-pager-t"><span class="nw">2026年度</span> ドライバー・倉庫スタッフの<span class="nw">募集を開始しました</span></span></a></li>
-<li class="ns-pager-next"><a href="news-20260620.html"><span class="ns-pager-k">次のお知らせ<span class="sr-only">：</span></span><span class="ns-pager-t">夏季休業の<span class="nw">ご案内（8月13日〜16日）</span></span></a></li>
-</ul>
+<div class="ns-pager">
 <p class="ns-back"><a class="btn btn-outline btn-arrow" href="news.html">お知らせ一覧へ戻る</a></p>
-</nav>
+</div>
 </div>
@@ -242,3 +238,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

### news-20260620.html

```diff
--- current/news-20260620.html
+++ draft4/news-20260620.html
@@ -142,8 +142,5 @@
 </article>
-<nav class="ns-pager" aria-label="前後のお知らせ">
-<ul class="ns-pager-list">
-<li class="ns-pager-prev"><a href="news-20260515.html"><span class="ns-pager-k">前のお知らせ<span class="sr-only">：</span></span><span class="ns-pager-t">志木営業所に大型ウイング車を<span class="nw">2台</span><span class="nw">増車しました</span></span></a></li>
-</ul>
+<div class="ns-pager">
 <p class="ns-back"><a class="btn btn-outline btn-arrow" href="news.html">お知らせ一覧へ戻る</a></p>
-</nav>
+</div>
 </div>
@@ -240,3 +237,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

### 404.html

```diff
--- current/404.html
+++ draft4/404.html
@@ -135,3 +135,3 @@
 </ul>
-<p>お手数ですが、トップページまたはサイトマップから、目的のページを<span class="nw">お探しください。</span></p>
+<p>お手数ですが、<span class="nw">トップページまたは</span><span class="nw">サイトマップから、</span><span class="nw">目的のページを</span><span class="nw">お探しください。</span></p>
 <p class="btn-row"><a class="btn btn-arrow" href="/">トップページへ</a><a class="btn btn-outline btn-arrow" href="/sitemap.html">サイトマップを見る</a></p>
@@ -217,3 +217,3 @@
 <li><a href="/news.html">お知らせ</a></li>
-<li><a href="/reasons.html#faq">よくあるご質問</a></li>
+<li><a href="/business.html#faq">よくあるご質問</a></li>
 <li><a href="/contact.html">お問い合わせ</a></li>
```
