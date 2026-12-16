# The owner's decisions of 2026-12-16: build notes (draft4)

Built by `build.py` (this folder) into `shots/site-mock/draft4`. It changed two pages: `news-20260401.html` and
`sitepolicy.html`. No other page, no CSS, no script and nothing in `sanpou-site-v2` was touched. The site repo's
`git status` is clean. `build.py` always starts from `check/base/`, the two pages as they were in draft4 before
this build, so it can be re-run. Each replacement must match exactly once, and line endings stay CRLF.

Pictures: `after/` (draft4) and `before/` (`current`), desktop 1440 and phone 390, cut into pieces by
`shots/copy/pageshots.mjs`. The band is at the foot of `news-20260401-*-desktop-01.jpg` and in `*-phone-02.jpg`.

## 1. The recruiting contact band

**Where the quote band actually appears on recruiting pages.** The shared band (`<!-- shared:cta -->`, from
`partials/cta.html`) was on 16 of the 21 pages (not on 404, contact or the three recruit pages). The three recruit pages **never had it**, in `current` or on the
live site's `public_html`. Each of them ends on its own applicant block, and none of them says
「お見積もり」:

| page | how it ends | change |
|---|---|---|
| `recruit.html` | the `#apply` 応募方法 band (form buttons for each job, phone, 受付時間 平日 9:00〜17:00), then 関連ページ. The visit offer 「職場見学だけのご希望も歓迎します」 is the note box in 選考の流れ, directly above. | none |
| `recruit-requirements.html` | the `#apply` 応募方法 band (the same, and its lead already invites 職場を見学してみたい方). The visit line is also in both tables' 応募方法 rows. | none |
| `recruit-entry.html` | the form, with the phone box beside it (number, hours, 「職場見学だけのご希望も歓迎します。」, 募集要項を見る), then the 募集職種 link cards. | none: **no band needed** (see below) |
| `news-20260401.html` (2026年度 ドライバー・倉庫スタッフの募集を開始しました, the only recruiting notice) | **the shared quote band** 「お問い合わせ・お見積もり／輸送・保管のご相談やお見積もりは無料です。」 | **the applicants' band, built** |

**Why `recruit-entry.html` gets no band.** The page *is* the application. Its phone box and its form already
cover everything a band would offer: applying, phoning with the hours, and asking for a visit. A band under
the 募集職種 cards would show the same phone number a third time and send the reader to the form they have
just scrolled past. The same is true of the other two recruit pages: their own 応募方法 band is the
applicant band. A second band under it would repeat it word for word.

**What the recruiting notice now ends on.** The `shared:cta` block is replaced by a `shared:cta-recruit`
block with the same classes (`cta-band`, `cta-in`, `cta-head`, `cta-title`, `cta-lead`, `cta-tel`,
`cta-tel-*`, `cta-act`, `cta-btn`, `link-on-dark`), so it looks exactly like the other band. No CSS change was
needed. Every word comes from the recruit pages or the style guide:

| part | was | now | source |
|---|---|---|---|
| heading | お問い合わせ・お見積もり | 応募方法 | the section name on `recruit.html` and `recruit-requirements.html` (COPY-STYLE §3: a heading is the name of the section) |
| lead | 輸送・保管のご相談やお見積もりは無料です。まずはお気軽にお問い合わせください。 | フォームまたはお電話で受け付けています。職場見学だけのご希望も歓迎します。 | the first sentence of `recruit.html`'s 応募方法 lead, then the style guide's fixed phrase (COPY-STYLE §2) |
| phone label | お電話でのお問い合わせ | お電話での応募 | `recruit-entry.html`'s phone box heading |
| number, 受付時間 | 03-3935-7741 / 受付時間 平日 9:00〜17:00 (+ the 案2 note) | unchanged | the same phone line, and the same text `recruit-entry.html` shows |
| FAX | FAX 03-3935-7544 | removed | applications are taken by form or phone only (COPY-STYLE §6 応募の案内); the FAX number stays in the footer |
| button | お問い合わせフォーム → `contact.html#form` | 採用エントリーフォーム → `recruit-entry.html` | the style guide's button name 「採用エントリーフォームへ」 in the band's shorter form without 「へ」, as the band already writes 「お問い合わせフォーム」 (COPY-STYLE §3) |
| link | 採用情報を見る → `recruit.html` | unchanged | the article itself links only 募集要項 and the entry form, so this is not a repeat |
| eyebrow | Contact (aria-hidden) | unchanged | the site-wide English-label decision is still open, so it was not changed for one page |

The article's own text above the band already gives the full application sentence (with the phone number and
the hours). The band's lead therefore does not say it again: it states the two channels and adds the one thing
the article lacks, the visit offer.

**For the integration task: the partial (`sanpou-site-v2`, read only here).**
- Add `partials/cta-recruit.html` holding the exact block between `<!-- shared:cta-recruit -->` and
  `<!-- /shared:cta-recruit -->` in `draft4/news-20260401.html`. **`tools/sync.py` needs no change**:
  `load_partials()` loads every `partials/*.html` by its file name, and the marker pattern
  (`shared:[a-z0-9-]+`) accepts `cta-recruit`. If the marker is left on a page without the partial file, sync
  stops with "no partial for shared:cta-recruit".
- In `public_html/news-20260401.html`, rename the two markers `shared:cta` → `shared:cta-recruit`, then run
  sync.
- `templates/news-detail.html` uses `shared:cta`, which is right for most notices. Add one line to its
  editing note (lines 18-30): for a recruiting notice (badge 採用), change the two markers to
  `shared:cta-recruit`.
- `tools/qa/func.mjs` (the phone bar hides while `.cta-band` is on screen), `lineprobe.mjs` and
  `textcorpus.mjs` select `.cta-band` / `.cta-title` / `.cta-lead` by class, so they apply to the variant
  unchanged.
- Not changed, noted only: the phone bar on the notice still says 「お問い合わせ」 (→ `contact.html#form`). It is
  hidden while the band is on screen. Giving recruiting pages their own phone bar would be a second
  `mobile-bar` variant; nobody has asked for that.

## 2. 「フォントについて」 removed from `sitepolicy.html`

The `<h3>フォントについて</h3>` block was removed. It was the last part of the 著作権 section: one paragraph
naming Noto Sans JP and Zen Old Mincho under SIL Open Font License 1.1, and two links to
`assets/fonts/OFL-*.txt`. The section now ends with the photo credits.

- **The licence files stay** (`draft4/assets/fonts/OFL-noto-sans-jp.txt`, `OFL-zen-old-mincho.txt` are still
  there). The OFL asks for the notice to travel with the font files, not for a credit on a page. The
  site's own `PROPOSALS-NOT-YET-APPLIED.md` §7 reached the same view and left the decision to the owner.
  `tools/check_headers.py` checks that the file is *served*, not that it is linked, so it is unaffected.
- **No link pointed at it.** The block had no `id`. The page index lists the seven `<h2>` sections only
  (著作権 … アクセシビリティ), and the sitemap links the same seven anchors. A search of every draft4 page for a
  link to `OFL-` or `#font` finds none (`check/links.txt`).
- **What stays:** the Cookie・外部サービス section still says that the fonts are served from the site's own
  server rather than a font service. That is a statement about privacy and network traffic, not a credit, and
  it is still true. The meta description and og:description never mentioned fonts.

## 3. 採用情報's points

The order built in draft4 (日帰り → 未経験 → 無理なく → 資格取得支援) is kept; nothing on `recruit.html` changed. The
alternatives he asked for are in `../recruit/alternatives.md` (not built): three versions each for the page lead
and the four point headings, with first sentences where they matter, a pick for each and the reasons.

## Checks

- **Line breaks** (`check/wraps.json`, result `check/after-wraps.txt`, `shots/copy/wraps.mjs`), at 390 and
  1440 px. The new band reads 「応募方法」 / 「フォームまたはお電話で受け付けています。 / 職場見学だけのご希望も歓迎します。」
  (one line at 1440) / 「お電話での応募」 / 「受付時間 平日 9:00〜17:00（土日祝・夏季休業・ / 年末年始を除く）」 (as on
  every other page) / 「採用エントリーフォーム」 / 「採用情報を見る」. No word is split, no line starts with a particle,
  and there is no 1-3 character line. The text that now ends sitepolicy's 著作権 section was checked too, and
  so was each page's h1 (サイトポリシー on one line; the notice's 2026年度 ドライバー・／倉庫スタッフの募集を開始しました,
  unchanged). Overflow is 0 px and console errors are 0 on both pages at both widths.
  (For the notice, wraps.mjs's smallest-element rule picks up the breadcrumb for the h1 snippet; the h1 was
  read from the after shots instead.)
- **Links** (`check/links.py`, result `check/links.txt`): 72 local links on the notice and 73 on sitepolicy.
  Every file exists in draft4 and every `#anchor` is an id on its page. The new one is `recruit-entry.html`
  (the band's button). Nothing links to the removed block or to the licence files.
- **Wording scan:** the site's own `tools/check_copy.py`, run read-only on the two draft4 pages: PASS, 0
  warnings.
- **Pictures:** `after/` against `before/`. The band has the same layout, now with three lines in the phone box
  instead of four.

## Diffs, current → draft4

Full files: `check/diff-current-draft4-news-20260401.diff`, `check/diff-current-draft4-sitepolicy.diff`.
This build's own changes only: `check/diff-this-build-*.diff`. The other hunks in the current → draft4 diffs
come from earlier draft4 work: the footer FAQ link (draft 3's move), the notice's 案12 text and the removed
前／次 pager (contact-news group), and the `nw` guards, index and heading changes on sitepolicy (legal-nav
group).

### news-20260401.html (whole diff)

```diff
--- current/news-20260401.html
+++ draft4/news-20260401.html
@@ -101,0 +102 @@
+<li><a href="business.html#faq">よくあるご質問</a></li>
@@ -137 +138 @@
-<p data-draft="案12 お知らせの本文">募集職種と条件は、<span class="nw">募集要項の</span><span class="nw">ページを</span><span class="nw">ご覧ください。</span><span class="nw">エントリーフォーム、</span>または<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募いただけます。</span></p>
+<p data-draft="案12 お知らせの本文"><span class="nw">募集職種と条件は、</span><span class="nw">募集要項の</span><span class="nw">ページを</span><span class="nw">ご覧ください。</span><span class="nw">エントリーフォーム、</span><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募ください。</span><span class="nw">担当者より</span><span class="nw">面接日程を</span><span class="nw">ご案内します。</span></p>
@@ -144,4 +145 @@
-<nav class="ns-pager" aria-label="前後のお知らせ">
-<ul class="ns-pager-list">
-<li class="ns-pager-next"><a href="news-20260515.html"><span class="ns-pager-k">次のお知らせ<span class="sr-only">：</span></span><span class="ns-pager-t">志木営業所に大型ウイング車を<span class="nw">2台</span><span class="nw">増車しました</span></span></a></li>
-</ul>
+<div class="ns-pager">
@@ -149 +147 @@
-</nav>
+</div>
@@ -175 +173 @@
-<!-- shared:cta -->
+<!-- shared:cta-recruit -->
@@ -180,2 +178,2 @@
-<h2 class="cta-title" id="ctaTitle">お問い合わせ・お見積もり</h2>
-<p class="cta-lead">輸送・保管のご相談やお見積もりは無料です。<wbr>まずはお気軽にお問い合わせください。</p>
+<h2 class="cta-title" id="ctaTitle">応募方法</h2>
+<p class="cta-lead"><span class="nw">フォームまたは</span><span class="nw">お電話で</span><span class="nw">受け付けています。</span><span class="nw">職場見学だけの</span><span class="nw">ご希望も</span><span class="nw">歓迎します。</span></p>
@@ -184 +182 @@
-<p class="cta-tel-label">お電話でのお問い合わせ</p>
+<p class="cta-tel-label">お電話での応募</p>
@@ -187 +184,0 @@
-<p class="cta-fax">FAX <span class="nw">03-3935-7544</span></p>
@@ -190 +187 @@
-<a class="btn btn-lg cta-btn" href="contact.html#form"><svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M3.75 5.75h16.5v12.5H3.75Z"/><path d="m3.75 6.5 8.25 6.75 8.25-6.75"/></svg><span><span class="nw">お問い合わせ</span><span class="nw">フォーム</span></span></a>
+<a class="btn btn-lg cta-btn" href="recruit-entry.html"><svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M3.75 5.75h16.5v12.5H3.75Z"/><path d="m3.75 6.5 8.25 6.75 8.25-6.75"/></svg><span><span class="nw">採用エントリー</span><span class="nw">フォーム</span></span></a>
@@ -195 +192 @@
-<!-- /shared:cta -->
+<!-- /shared:cta-recruit -->
@@ -242 +239 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
```

### sitepolicy.html (this build's hunk; the whole current → draft4 diff is in `check/`)

```diff
@@ -181,6 +181,0 @@   (current → draft4; draft4 before this build had the same six lines at 182-187)
-<h3>フォントについて</h3>
-<p>当サイトの文字は、フォント「<span lang="en">Noto Sans JP</span>」と「<span lang="en">Zen Old Mincho</span>」で表示しています。どちらも<span class="nw" lang="en">SIL Open Font License 1.1</span>に…</p>
-<ul class="lg-links">
-<li><a class="link-arrow" href="assets/fonts/OFL-noto-sans-jp.txt"><span lang="en">Noto Sans JP</span>の<span class="nw">ライセンス（英文）</span></a></li>
-<li><a class="link-arrow" href="assets/fonts/OFL-zen-old-mincho.txt"><span lang="en">Zen Old Mincho</span>の<span class="nw">ライセンス（英文）</span></a></li>
-</ul>
```

The current → draft4 diff for sitepolicy has 19 other hunks, all from the legal-nav group's earlier draft4
build: `nw` guards on every paragraph, the index entry Cookie・外部サービス with its guarded label, the h2
「アクセシビリティについて」 → 「アクセシビリティ」, and the footer FAQ link.

### recruit.html, recruit-requirements.html, recruit-entry.html

Not touched by this build. Their current → draft4 diffs are the recruit group's, in
`../recruit/build-notes.md`.
