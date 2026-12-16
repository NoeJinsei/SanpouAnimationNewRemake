# Cross-site pass over all 21 pages (draft4, 2026-12-16)

After the five groups built their pages into `shots/site-mock/draft4` (company, contact-news, fleet-safety, legal-nav,
recruit; index, reasons and business carry draft 3), one pass looked at the site as a whole: the same fact said the
same way, the shared parts, the English labels, and draft 3 against everything the groups changed.
**The website (`sanpou-site-v2`) was not touched.** Everything here is in the draft copy.

- Build: `python evidence/2026-12-16-all-pages/cross-site/build.py`. It starts from `cross-site/base/` (draft4 as the
  groups left it, all 21 pages and `site.css`), so it can be run again. Every edit is an exact replacement that must be
  found the stated number of times, or the script stops without writing. Line endings are kept.
- 46 edits on 21 pages, plus two CSS rules appended to `draft4/assets/css/site.css`.
- Pictures of the pages this pass touched: `cross-site/after/` (desktop 1440, phone 390, cut into pieces).

## What changed and why

| id | page(s) | now | draft | why |
|---|---|---|---|---|
| X-01 | business | 選ばれる理由 card: 「創業からの実績や自社車両、安全の仕組みなど、当社の強みをご紹介します。」 | 「自社車両や安全の仕組み、保管から配送までの体制など、当社の強みをご紹介します。」 | safety-11 changed this card; COPY-STYLE §3 says one card has one text on every page. business still led with the founding year. |
| X-02 | terms, reasons | two cards to safety.html#policy: 「輸送の安全に関する情報／安全方針と、法令に基づく公表事項です。」 and 「安全方針・公表事項／輸送の安全に関する基本的な方針と、公表事項です。」 | both 「安全方針・公表事項／輸送の安全に関する基本的な方針と、法令に基づく公表事項です。」 | Same card, same text. The title is the section's own name (h2 and page index). |
| X-03 | contact, sitemap | link 「本社アクセス」 | 「本社へのアクセス」 | company-10 renamed the section; two links still had the old name. |
| X-04 | sitemap | 「保有車両ラインナップ」; a link 「営業時間・休業日」 to receiving.html#hours; contact lists 2 sections | 「保有車両」; the #hours line removed; 「採用へのご応募」 (contact.html#recruit-note) added | The sitemap lists each page's own sections. fleet-01 renamed its h2, receiving-01 folded #hours into the reservation table (the id now sits on its 休業日 row, so old links still land), contact-02 added a third chip. |
| X-05 | company | description 「…会社案内です。昭和50年（1975年）創業、東京都板橋区に本社を置き、…」 | 「…会社案内です。東京都板橋区に本社を置き、…」 | The description says what the lead says (COPY-STYLE §7); company-01 took the founding year out of the lead. The year stays in the greeting, the profile table and the history. |
| X-06 | company | 「Googleマップで本社の場所を見る」 | 「Googleマップで本社（板橋）の場所を見る」 | network.html already uses this label for the same link. |
| X-07 | business | 「配送エリアを見る」 | 「拠点・配送エリアを見る」 | Every other link to network.html says this (page name + を見る, as 「車両・設備を見る」 beside it). |
| X-08 | index | 「拠点・アクセス」 card links company.html#access | links company.html#bases | The card promises the 3 depots and the 本社 access. Since company-10/12 the #access section holds only the 本社 route; #bases is the 拠点一覧, with the access right after it. |
| X-09 | business, company, receiving, reasons, recruit, recruit-requirements, sitemap | 13 English labels over sections: Flow, FAQ / Message, History, Access / Access / Reasons / Flow, Entry / Entry / Business, Company, Recruit | removed | ONE rule for English labels (below). |
| X-10 | all 21 (shared drawer) | the menu's ご案内 group: お知らせ, お問い合わせ, … | お知らせ, **よくあるご質問**, お問い合わせ, … | The footer of every page already links the FAQ (business.html#faq since draft 3); the phone menu did not. Now both carry the same ご案内 items, in the same order. |
| X-11 | recruit-entry (CSS) | on a phone and a tablet the 3rd job choice 「未定・相談したい」 sat alone in half a row and broke over two lines | it takes the whole row | The recruit group's CSS note. The label itself is not changed: its value is what the server and the mail carry. |
| X-12 | sitepolicy (CSS) | on a phone the 推奨環境 table left about 13 characters a line for the answers (the JavaScript answer ran to 11 lines) | below 768 px the label stands above its answer (6 lines) | The legal-nav group's CSS note, kept to this one table. company.html #profile and terms keep side-by-side rows: their answers are short. |

### The rule for English labels (X-09)

**An English label names a page.** It stands over every page title, over each band of the top page (each band leads to
a page: Service, Reason, Network, Fleet, Recruit, Company, News) and over the contact band (Contact). Sections inside
a page carry none. Numbered markers over a series (Point 01, Step 01, Job 01, 01 Transport) are numbering, not labels,
and stay.

Why this rule: the 11-19 pass kept labels to a closed vocabulary, which left company.html with three labels on six
sections, business with two of nine, recruit with two of four. The owner, three group reviewers and the draft 3
review all saw it as uneven. The other way to make it even (a label on every section) would bring back the 47 words
the 11-19 pass removed, and a Japanese reader gets nothing from them: they are `aria-hidden` and never read aloud.
After this pass every page has exactly one label at its head, the top page has its eight, and nothing else.
**This is a decision for the owner** (see the review page); undoing it is one script line.

## Shared parts, checked (header, menu, footer, contact band, breadcrumbs, phone bar)

Compared on all 21 pages: every shared block is identical apart from the current-page marker, and 404.html differs
only in its root paths (`/…`), which the real domain needs.

- **Header**: 「有限会社三豊運輸／東京・板橋の運送・倉庫会社」, the three small links (入庫のご案内（志木）, 安全への取り組み,
  サイトマップ), 「受付 平日 9:00〜17:00」 as COPY-STYLE §4 sets for the header, six global items in the order a buyer
  reads them (事業内容, 選ばれる理由, 拠点・配送エリア, 会社案内, 採用情報, お知らせ) and the お問い合わせ button. This is the
  standard Japanese corporate header; nothing to change.
- **Menu (drawer)**: one change, X-10. The groups (事業・サービス, 会社情報, 採用, ご案内) match the footer and the sitemap.
- **Footer**: the three depots with address, TEL and FAX; 「お電話の受付時間（本社）」; four columns; the Privacy Mark
  with its number; the legal links; 「© 2026 有限会社三豊運輸」. Correct and complete.
- **Contact band**: 「お問い合わせ・お見積もり」, the phone in large type with 受付時間 and FAX, the form button and
  「採用情報を見る」. Left as it is. One open point: on the recruiting notice (news-20260401) its lead
  「輸送・保管のご相談やお見積もりは無料です。」 speaks to a customer, not an applicant (raised by contact-news). The band is
  a shared block, so a different band on that one page needs a per-page variant in the site's `tools/sync.py`:
  an owner decision, not built.
- **Breadcrumbs**: 「ホーム ＞ …」 on every page; the middle step follows the menu groups (車両・設備 under 事業内容,
  入庫のご案内 under 拠点・配送エリア, 安全への取り組み and 運送約款・掲示事項 under 会社案内, the recruit pages under 採用情報,
  notices under お知らせ). 「ホーム」 in the trail and 「トップページ」 in the menu and sitemap are both the usual Japanese forms;
  left.
- **Phone bar**: 「電話する」 and 「お問い合わせ」 (to the form). Standard; left.

### Partials in `sanpou-site-v2/partials/` that need the same change (read only here)

| partial | change | from |
|---|---|---|
| `drawer.html` | add `<li><a href="business.html#faq">よくあるご質問</a></li>` after お知らせ in the ご案内 group | X-10 |
| `form-contact.html` | the 案9 intro (three sentences) and 「着地（納品先）」 | contact-04, contact-05 (and `docs/FORMS.md` §3) |
| `footer.html`, `header.html`, `mobile-bar.html`, `head-common.html`, `cta.html`, `form-entry.html` | no change | |
| `cta.html` (only if the owner wants it) | a per-page variant for the recruiting notice, through `tools/sync.py` | open |

Outside `partials/`: `templates/news-detail.html` loses the 前の／次のお知らせ pager (contact-news, same commit as the
three notices).

### CSS

Appended to `draft4/assets/css/site.css` (in the site they belong in `css-src/68-forms.css` and `css-src/62-legal.css`):

```css
@media (max-width: 1247.98px) {
  .page-recruit-entry #row-job .form-choices-3 > .form-choice:nth-child(3):last-child { grid-column: 1 / -1; }
}
@media (max-width: 767.98px) {
  .page-sitepolicy #environment .ledger :is(tr, th, td) { display: block; width: auto; }
  .page-sitepolicy #environment .ledger th { padding-bottom: 6px; border-bottom: 0; }
  .page-sitepolicy #environment .ledger td { padding-top: 10px; }
}
```

No other shared CSS was needed. Rules the groups left unused (not removed here, shared CSS): `.rc-rules-wrap`,
`.sf-maint`, `.sf-training`, `.sf-sub`, `.sf-fig`, `.rec-up-lic`, `.rec-entry-cards`, `.rec-card-credit`,
`.ns-pager-list`.

### Buttons and links

All links to one page now use one label pattern (page name + を見る; 「…について相談する」 for the enquiry links; 「…へ」
for the forms), except where the context names a part of the page on purpose (「倉庫設備・荷役機器を見る」, 「入庫のご案内
（予約・受付時間）」 in the 志木 card). Link cards to the same page carry the same title and text on every page (checked for
all 20 destinations: one title and one text each). Button styles: filled for the one main action of a block, outline for the second, arrow links in
text; this was already consistent.

## Index, reasons and business (draft 3) against what the groups changed

- Fixed here: X-01 (business's reasons card), X-02 (reasons' policy card), X-07 (business's network link), X-08 (the
  top page's 拠点・アクセス card).
- Checked and consistent: the F-4① second sentence is the same on reasons POINT 03 and the safety lead (one sentence for
  the company to approve); 「両拠点とも、巻取紙の荷役に使うロールクランプを備えています」 (fleet-06) agrees with reasons'
  「巻取紙用のロールクランプ（板橋・志木）」 and the paper reason's link to fleet.html#equipment; the top page's recruit band
  agrees with the reordered points (日帰り, 同乗研修, 資格取得支援); 志木's hours, lunch rule and closing days read the same on
  network, receiving and terms; 32台, 約35名, 3拠点, 軽1BOX〜13t and the two warehouses (本社・志木) are stated the same way
  everywhere; 入間 is 「関東北西部エリアの配送拠点」 everywhere.
- Not changed, and why: the hero's tag 「昭和50年創業　…」, its sub 「昭和50年の創業から半世紀、…」 and the top page's
  description (「…昭和50年（1975年）創業の運送会社です。」) still lean on the founding year. They belong to the owner's
  hero-copy thread (the headline question is open), so they are listed for him, not changed.

## Checks (all on draft4 after this pass)

- `node shots/copy/wraps.mjs draft4 cross-site/wraps-all.json` (every changed text plus the h1 of every page, 21 pages,
  390 and 1440 px): `cross-site/wraps-all.txt`. **Overflow 0 px and 0 console errors on 20 pages at both widths**; no
  changed text splits inside a word. 404.html shows overflow and 6 errors in the mock only because its root paths
  (`/assets/…`) do not resolve from a subfolder; a copy with relative paths measured **0 px and 0 errors** at both
  widths (`cross-site/wraps-404-relative.txt`). On the real domain the root paths are right and stay.
- `python cross-site/linkcheck.py`: **21 pages, 1,606 local links, 0 broken** (files and #ids; `cross-site/linkcheck.txt`).
- Unchanged by this pass: the privacy body (verbatim block identical), the greeting (identical apart from the removed
  label above it), the consent texts, every `data-draft` and `data-pending` count on every page.
- Searched all 21 pages for the banned words (関東一円, 株式会社, 三豊運送, 冷蔵, Gマーク, デジタコ, ドラレコ, 食品, スポット,
  スリッター, 欠かさ, スムーズ, 一貫, 安心): none. 「お届け」 is left only in the greeting (verbatim) and the hero headline
  (the owner's open question).

## Left open

- For the owner: the label rule (X-09) and the drawer's FAQ link (X-10) are built and can be undone line by line; the
  contact band on the recruiting notice; the hero's founding-year lines and the top page's description.
- Docs to update when this is built (read only here): COPY-STYLE §3 (the reasons card text from safety-11; the
  safety.html#policy card text from X-02), §2 (the お客様 example sentence safety-05 removed; the 「仕様（RFC 9116）」 row if
  sitepolicy-16 ships), and the CLIENT-QUESTIONS quotes the groups list (B-4, B-6, B-9, B-10, D-8, D-15, F-4①, A-1 6③,
  the A-4 memo).
- The site's own `tools/check_copy.py` and `run_gates.sh` were not run (they live in the site, which is read only
  here); run them when this is built.
