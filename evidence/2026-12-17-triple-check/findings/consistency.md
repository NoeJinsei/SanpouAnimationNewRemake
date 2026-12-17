# Cross-page consistency audit of draft5 (key: consistency)

No page was edited. 13 findings in `consistency.json`: 1 medium, 12 low, none high.
Scripts used (read-only, in `evidence/2026-12-17-triple-check/`): `blocks.cjs` (shared blocks compared byte for byte after removing aria-current), `cards.cjs` (every link-card grouped by target), `links.cjs` (every internal href and #anchor), `heads.cjs`, `meta.cjs`, `g.cjs`.

## Checked and clean

- **Shared blocks, 21 pages:** head-common, header, drawer, footer, contact band and phone bar are identical on every page apart from the current-page marker. 404.html differs only by root-relative paths (/assets, /index.html), which the real domain needs. aria-current="page" is on the right item on every page, and "true" marks the parent section on child pages (fleet -> 事業内容, news items -> お知らせ, receiving -> 拠点, safety and terms -> 会社案内, recruit children -> 採用情報), matching the breadcrumbs.
- **Deliberate variants only:** contact band without the FAQ link on business.html; applicants' band on news-20260401; recruit phone bar on recruit, recruit-requirements and news-20260401; Shiki phone bar on receiving. The one undeliberate variant is recruit-entry (consistency-01).
- **Link-card descriptions:** 29 targets, every card for the same target has identical text on every page (only terms -> contact and the sitemap, see consistency-03, differ).
- **Breadcrumbs:** visible trail, JSON-LD BreadcrumbList, `<title>` and h1 agree on all 20 pages that have one (receiving's trail says 入庫のご案内, title adds （志木営業所）, nav says （志木）, as COPY-STYLE s2 prescribes). og:title equals title everywhere. Canonical and og:url match the file name.
- **Sitemap:** sitemap.html and sitemap.xml list all 20 pages; every one of the ~95 anchor links on sitemap.html resolves to an existing id and every label matches the current heading or a deliberate shortening. Footer groups match the sitemap groups.
- **Facts:** phone and fax numbers of all three bases, postcodes and addresses (32 + 25 + 24 occurrences, one form each), 32台 and its breakdown (11+9+3+3+2+4 = 32), 3拠点, 約35名, 昭和50年／1975年, 1都6県 list, 990 / 1,460 / 270 ㎡, 志木 and 入間 opening years, 志木 and 本社 hours across network, receiving, terms and contact, 募集開始 2026年4月1日 vs the news item, 夏季休業 dates and weekdays, JSON-LD organisation data. All agree.
- **Terms:** no 弊社, 関東一円, 問合せ (outside the verbatim privacy text), お見積り, 運転手, ウィング, 荷主様 (outside the 3PL diagram), 最大積載 without 量, 入庫・出庫, 受付：, 申し訳ありません, full-width digits or ～ outside privacy. 私たち, お届け and 頂 appear only in the verbatim greeting, the privacy policy and the home headline (the owner's open copy question).
- **Targets of parameter links:** contact.html?type=… and recruit-entry.html?job=… values all map to a data-preset on the form; no duplicate ids on any page; one English label per page plus the contact band's, as ruled.

## Verdict per page

| page | verdict |
|---|---|
| 404.html | clean |
| business.html | clean (card text and area wording identical to the rest) |
| company.html | page-index lists 関連ページ, unlike the other pages (consistency-08) |
| contact.html | Shiki hours lack the 事務所 qualifier (consistency-11) |
| fleet.html | vehicle names differ between lineup and use table, pre-existing (consistency-07) |
| index.html | home wording differs from detail pages in places (consistency-04, -09) |
| network.html | clean |
| news.html | clean |
| news-20260401.html | applicants' band links to the customer FAQ (consistency-10) |
| news-20260515.html | clean |
| news-20260620.html | clean |
| privacy.html | verbatim variants 雪恵 / 9:30 hours, already on the company's list (consistency-05) |
| reasons.html | caption short area form (consistency-04); bare title (consistency-06) |
| receiving.html | phone bar number differs from header and band (consistency-02) |
| recruit-entry.html | general phone bar instead of the recruit one (consistency-01); title without 求人 (consistency-06) |
| recruit-requirements.html | clean |
| recruit.html | clean (step-up uses 2t車 / 4t車, see consistency-07) |
| safety.html | clean |
| sitemap.html | descriptions differ from card text, one 関東1都6県・新潟 wording (consistency-03) |
| sitepolicy.html | clean |
| terms.html | clean |
| sitemap.xml | stale lastmod (consistency-12) |
