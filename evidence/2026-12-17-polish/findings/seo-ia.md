# seo-ia: search and information architecture, draft4 (21 pages)

Method: parsed title, description, og tags, headings, breadcrumbs, JSON-LD, links, sitemap.xml and robots.txt of all 21 pages
in `shots/site-mock/draft4`; checked every internal link and anchor; opened 14 live Japanese carrier sites in this run
(光和, 丸正運輸, 名正運輸, 豊興ロジスティクス, ロジクエスト, 南総通運, キユーソー流通システム, 是則運輸倉庫, 千葉通運,
ハマキョウレックス, 福山通運, MARUWA group page, and the Google Search Central docs on titles, snippets, breadcrumbs,
site names and sitemaps). Findings: `seo-ia.json` (7).

## What is already good (do not touch)

- Titles: every page 13 to 38 characters, the form 「ページ名｜有限会社三豊運輸」, og:title equal to title. This is the
  form 光和, 名正運輸, ハマキョウレックス and 福山通運 use; nothing is cut off.
- Descriptions: 59 to 111 characters on all 21 pages, one or two natural sentences, each says what the page contains;
  news descriptions equal their og:description by rule. The home title 「東京・板橋の運送・倉庫保管」 (B-11) is in the same
  place-then-service pattern as 南総通運 and 名正運輸.
- One h1 per page, no skipped levels; page names are the same in the h1, the breadcrumb, the sitemap page and the menus.
  The repeated h2 「お問い合わせ・お見積もり」 and 「関連ページ」 are the same band on purpose and are fine.
- Breadcrumbs on all 19 inner pages, with aria-current, three levels where the parent matters (news, recruit).
- Internal links: no broken file or anchor links (the `?type=` and `#job=` forms are query/hash parameters read by the
  form, not missing ids). Every page is linked from every other page's footer; the three news pages from news.html,
  the top page and sitemap.html. No orphan.
- og:image 1200 x 630 with width, height and a real alt text; canonical on every page; lang="ja"; noindex until launch
  with crawling left open so the noindex is seen (robots.txt explains it); 404 is noindex and not in the sitemap;
  sitemap.xml lists exactly the 20 public pages; news pages have og:type article, published_time and `<time datetime>`.

## Per page

| page | verdict |
|---|---|
| index | Title and structure good. Description leans on the founding year (seo-ia-05). h1 still says お届けします (seo-ia-07). Needs WebSite/Organization data (seo-ia-01). |
| business, fleet, network, company, safety | Title is the bare page name (seo-ia-03). Breadcrumb data (seo-ia-02). Descriptions good. |
| reasons, receiving, terms, privacy, sitepolicy, sitemap, contact, news, 404 | Good as they are; breadcrumb data only. `receiving` already adds （志木営業所）to its title, which is the right idea. |
| recruit, recruit-requirements | The word 求人 is missing from titles and descriptions (seo-ia-04). |
| recruit-entry | Fine as a form page; title unchanged. |
| news-2026xxxx | Titles are the real news titles with the company name; good. Breadcrumb data only. |
| sitemap.xml | lastmod identical for all pages (seo-ia-06). |

## Changes proposed (7; fewer, stronger ones listed first)

1. seo-ia-01 JSON-LD WebSite + Organization on the top page. The stated reason for no JSON-LD (the strict CSP) was
   tested in Chromium with the site's own CSP: no violation. Needs the 制作メモ in CLIENT-QUESTIONS to be reworded.
2. seo-ia-02 BreadcrumbList on 19 pages, repeating the visible trail.
3. seo-ia-03 five titles with a few descriptive words (needs COPY-STYLE §7 amended).
4. seo-ia-04 求人 in the recruiting titles and the recruit description.
5. seo-ia-05 top-page description without the year.
6. seo-ia-06 true lastmod values at launch.
7. seo-ia-07 h1 without 「お届けします」 (owner's hero thread; low).

Seen and left alone, with reasons: the nav label 入庫のご案内（志木） versus the title （志木営業所） (the long form is only
for the search result; the short one fits the header); `<title data-draft>` attributes (a launch step, listed in the
build notes); the Cloudflare Pages alternative would serve /business and redirect business.html (only the alternative
host; the real host is the rental server with .htaccess).

Not done on purpose: JobPosting data (needs salary, hours and the answers to the company's open questions, so it is
the company's call), and any change to the 代表挨拶, the privacy policy body or the consent texts.
