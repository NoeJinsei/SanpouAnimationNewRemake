# Layout review: recruit, contact, news, legal and utility pages (draft6), 2026-12-17

Scope: recruit, recruit-requirements, recruit-entry, contact, news, news-20260401, news-20260515, news-20260620,
404, privacy, sitepolicy, terms, sitemap. Nothing in draft6 or draft7 was edited; every fix below was tried in the
browser only (Playwright, injected CSS or a DOM move) and measured.

## How it was measured

- Our pages: full-page shots at 1440 and 390 in `before/` (`<page>-draft6-desktop|phone-NN.jpg`). 404 is served
  from a root copy of draft6 (`404-draft6-*-root.jpg`), because its `/assets` paths do not resolve under
  `/shots/site-mock/`. The outline of every page (sections with y, height and padding, headings, images with
  placement, contact/entry links with y and % of the page, fixed elements, page height, header and footer) is in
  `findings/rest-outline-draft6.json`.
- References: `refs/outlines.json` covers top, company, services and recruit pages only. For the page types in this
  group I ran the same kind of capture on the same reference list: same-origin links labelled お問い合わせ,
  お知らせ, 個人情報保護方針 and サイトマップ, measured at 1440x900 and at 390x844 with an iPhone UA. That gave
  32 contact, 24 news, 27 privacy and 14 sitemap pages. The raw data and first-screen shots are in
  `refs/_rest/`, which holds other companies' pages: keep it out of the public repo like the rest of `refs/`.
  Medians and quartiles are in `findings/rest-ref-stats.txt`, scripts in `findings/rest-tools/`.
- The same caveat as the main capture: the numbers come from heuristics. A form's y is the top of the first real
  form on the page; a title band is the largest full-width block with a background directly under the header.

| page type | refs height 1440 (med / q3) | ours 1440 | refs height 390 (med / q3) | ours 390 | other |
|---|---|---|---|---|---|
| contact | 2,933 / 3,793 | 4,280 | 3,108 / 4,613 | 5,981 | form top: refs 527 / 461 px median, **ours 1,365 / 1,742** |
| news (list) | 2,591 / 4,176 | 2,360 | 3,494 / 4,610 | 3,277 | title band refs 306, ours 280 |
| privacy | 3,930 / 5,536 | 9,488 | 5,136 / 7,894 | 13,185 | the length comes from the content (P-mark items), not the layout |
| sitemap | 3,800 / 4,799 | **5,746** | 4,662 / 5,780 | **7,697** | |
| recruit (from outlines.json) | 4,275 | 5,763 | 4,908 | 8,627 | last entry CTA: refs 92-99 % of the page, **ours 74 %** |

## Shared frame (all 13 pages): within the standard, keep

- **Title band 280 px at 1440, 180-246 px at 390, with the same skyline drawing on every sub-page.** The
  utility-page references have a median of 280 (contact), 306 (news) and 250 (privacy). Company and recruit
  references run taller (company median 430, q1 312), so for those ours is in the lower quartile but still in range.
  One shared band height across all sub-pages is itself the Japanese norm. Keep.
- **Breadcrumb under the band, then the page-index chips:** common on Japanese sub-pages. Keep.
- **Section padding 96 / 64 px** against the reference median of 80 / 50: a little airy, but inside the IQR. Keep.
- **Dark contact band before the footer** on news, legal and sitemap pages: 12 of 14 sitemaps and 13 of 32 contact
  pages have one; on privacy pages it is less common (4 of 27) but does no harm and keeps the site consistent.
  Correctly absent on contact, recruit-entry and recruit-requirements, which end on their own form or entry block.
- **Footer** 601 px at 1440 (refs median 582). At 390 it is 1,196 px, exactly the reference q3, so it is at the
  upper edge but within. An optional accordion for the phone footer is in rest-10.
- No console errors on any page (404 checked from the root copy). No horizontal overflow in any proposal.

## Per page

### recruit: mostly within the standard; two order and image points
Stays: the order 働く理由 (lead, picture, four POINT cards), 募集職種 (zig-zag job cards: photo left, drawing
right), 選考の流れ (four steps plus the 見学 note), 応募方法. The entry link in the page index is at 7 %. Each job card
has its own エントリー button (42 %, 58 %). The recruit mobile bar shows the phone number and the entry link.
Not within the standard:
- **rest-02 (medium):** the page ends on 関連ページ, not on エントリー. Move #related above #apply and swap the band
  class. This makes the page match recruit-requirements and the owner's stated premise.
- **rest-04 (medium, owner):** no photos of people, depots or the company's own trucks. Real recruit pages lead with
  staff photos. The 3:2 slots are already the right size; fill them when photos exist, and do not use stock people.
- rest-08 (low): at 1440 the 2-line lead sits beside a 426 px picture. Change split-6-6 to split-7-5.
- rest-07 (low): three nested boxes on a phone leave the step-up text 286 px wide. Bleed `.rec-up` to the card's
  edges.

### recruit-requirements: within the standard, keep
Table-first 募集要項 with a sticky photo on the right at 1440. The photo is hidden on a phone. Each job has its own
エントリー button above its table, and the page ends on 応募方法. This is the standard Japanese 募集要項 build. The
only weak point is the reused 練馬 IC photo (see rest-04).

### recruit-entry: within the standard, keep
The step bar 入力 > 確認 > 完了, 必須/任意 tags, field widths sized to their content, a privacy summary box plus a
consent checkbox, and a centred confirm button. The phone card is on the right at 1440 (sticky) and above the form
on a phone. That is the common Japanese entry-form build. The form starts at 0.63 screens at 1440 and 0.84
screens on a phone.

### contact: one ordering issue
- **rest-01 (medium, owner):** the three depot phone cards come first, so the form starts at 1.5 screens at 1440
  and 2.0 screens on a phone. The reference median is 0.59 / 0.55 screens, and only 5 of 21 (1440) and 8 of 22
  (390) put phone numbers above the form. Move the form section above the phone section, keep its band, and swap
  the two page-index chips: the form top goes to 628 / 550 px. The aside keeps the 本社 number next to the form.
  (`after-proposals/contact-proposal-*.jpg` was shot with the bands swapped as well. The recommended version keeps
  the band on the form so the white card stays on grey.) Stays: the depot cards themselves, the form build, the
  aside notes, no contact band at the end.

### news (list): within the standard, keep
2,360 px against the reference median of 2,591. Rows of date, category tag and title, with a year heading. The
ご案内 cards and the contact band follow. Nothing to change.

### news-20260401 / 20260515 / 20260620: within the standard
The article column is 720 px of text (42 characters a line), with a sticky 最近のお知らせ on the right at 1440 that
moves below the article on a phone. There is a related box and a back-to-list button, and the 2026-04-01 article
has the 応募方法 band. Optional rest-09 (low, owner): drop the 三豊運輸のご案内 band from the article pages only, to
shorten the tail on a phone (the article is about 15 % of the page there).

### privacy: within the standard on content, one low layout point
The length (9,488 / 13,185 px) comes from the P-mark text, not the layout. The 792 px measure, about 50 characters
a line, reads better than the 1,000 px reference median. rest-05 (low): the left heading column sits empty for up to
4,000 px. Make `.lg-sec .sec-head` sticky at 1024 px and up (the same pattern as .nb-side and .ns-recent). The
P-mark block and the 記 / 制定 block stay as placed.

### sitepolicy: within the standard on order, rhythm too heavy
rest-06 (low): seven short sections switch background six times with 96 px padding each. Drop the band fills and the
top padding of following sections on this page: 5,453 -> 4,877 px. No rules between sections (COMPONENTS.md).

### terms: within the standard, keep
Three sections, each with a short explanation on the left and a ledger table on the right, then laws and related
links. The table layout fits 掲示事項. Keep, and use the sticky heading from rest-05 for consistency.

### sitemap: outside the standard on size
rest-03 (medium): 5,746 / 7,697 px against a reference q3 of 4,799 / 5,780. Stack each group heading above its cards
and use 3 columns from 1100 px, with 56 px padding (40 px on a phone) and 2-column anchor lists on a phone:
4,739 / 6,593 px. CSS only, nothing removed. Going further on a phone (hiding the anchor lists) is the owner's call.

### 404: within the standard, keep
An apology heading, the likely causes, two buttons (トップページ, サイトマップ), a phone box, and 主なページ cards plus
text links. That is the full set a Japanese corporate 404 usually has, and the page is short (2,132 px).

## Verdict for this group
The utility and legal pages are within the Japanese corporate standard: band height, breadcrumb, form builds, the
news article layout and the 404 all match what the references do. Three changes would help most:
1. **contact: put the form before the depot phone cards (rest-01).** It is the only page in the group where a
   visitor's main task sits well outside the reference range, and on a phone it is two screens down.
2. **recruit: end on エントリー (rest-02),** then fill the image slots with real staff and depot photos when they
   exist (rest-04).
3. **sitemap: compact the grid (rest-03),** CSS only.
