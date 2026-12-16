# The owner's decisions of 2026-12-17, applied to draft5

Mock only: `shots/site-mock/draft5` (gitignored). The real site `sanpou-site-v2` was read, never edited
(its `git status` is clean). Script that made every change: `shots/tmp-decisions/apply.py` (one run, refuses to
run twice); the copy before this pass: `shots/tmp-decisions/draft5-before/`. Full diff of this pass:
`draft5-decisions.diff` (beside this file, 20 pages). No fact added, removed or changed; no company wording touched.

## What changed

| # | decision | done in draft5 |
|---|---|---|
| 1 | Contact band, second link | 15 pages: `採用情報を見る` (recruit.html) became `<a class="link-arrow link-on-dark" href="business.html#faq"><span class="nw">よくあるご質問</span></a>` (buyer-02's wording). business.html: the link is gone, the band keeps the form button only (the FAQ is the section right above). |
| 2 | Structured data | index.html: one `WebSite` + `Organization` block (seo-ia-01). 19 inner pages (all but index and 404): one `BreadcrumbList` each, built from the page's own visible trail, so names and parents match it (fleet = ホーム › 事業内容 › 車両・設備; receiving = ホーム › 拠点・配送エリア › 入庫のご案内; safety, terms = ホーム › 会社案内 › …; news details = ホーム › お知らせ › the h1; recruit-requirements / -entry = ホーム › 採用情報 › …). All URLs are `https://{{DOMAIN}}/…`, the placeholder the site already uses. |
| 3 | Titles | 7 titles and their og:title (og:title = title, §7). Lengths: 16-21 characters before 「｜有限会社三豊運輸」, 25-30 in all, so the whole title fits what a phone result shows. I did not pad them to 30-35 before the company name: that would mean 40+ in all and words not on the page. |
| 4 | Home description | description and og:description without the founding year (og keeps its own pattern without the company name as subject). |
| 5 | Recruit job cards | Each card's `dl` has two rows after 仕事内容, `hidden data-pending="職種カードの給与・勤務時間（CLIENT-QUESTIONS D-11 ①③のお答え待ち。値は募集要項の表と同じ）"`: 給与 and 勤務時間, values copied from the requirements table (driver 「経験・保有免許・車種により決定」, warehouse 「経験・保有資格により決定」). Nothing shows. |
| 6 | One page per job | Not changed (waits for D-11 ⑦). |

### Touched lines, current → draft5 (titles and descriptions)

| page | what | current | draft5 |
|---|---|---|---|
| business.html | title / og:title | 事業内容｜有限会社三豊運輸 | 事業内容｜輸送・倉庫保管・流通加工・3PL｜有限会社三豊運輸 |
| fleet.html | title / og:title | 車両・設備｜有限会社三豊運輸 | 車両・設備｜32台の自社車両と倉庫設備｜有限会社三豊運輸 |
| network.html | title / og:title | 拠点・配送エリア｜有限会社三豊運輸 | 拠点・配送エリア｜板橋・志木・入間の3拠点｜有限会社三豊運輸 |
| company.html | title / og:title | 会社案内｜有限会社三豊運輸 | 会社案内｜東京都板橋区の運送会社｜有限会社三豊運輸 |
| safety.html | title / og:title | 安全への取り組み｜有限会社三豊運輸 | 安全への取り組み｜点呼・点検・研修｜有限会社三豊運輸 |
| recruit.html | title / og:title | 採用情報｜有限会社三豊運輸 | 採用情報｜ドライバー・倉庫スタッフの求人｜有限会社三豊運輸 |
| recruit-requirements.html | title / og:title | 募集要項｜有限会社三豊運輸 | 募集要項｜ドライバー・倉庫スタッフの求人｜有限会社三豊運輸 |
| index.html | description | 有限会社三豊運輸は、昭和50年（1975年）創業の運送会社です。本社（板橋）・志木営業所・入間営業所の3拠点と32台の自社車両で、関東1都6県と新潟県新潟市方面への輸送と倉庫保管をお引き受けしています。 | 有限会社三豊運輸は、輸送と倉庫保管をお引き受けする運送会社です。本社（板橋）・志木営業所・入間営業所の3拠点と32台の自社車両で、関東1都6県と新潟県新潟市方面に対応しています。 (89字) |
| index.html | og:description | 昭和50年（1975年）創業の運送会社です。本社（板橋）・…をお引き受けしています。 | 輸送と倉庫保管をお引き受けする運送会社です。本社（板橋）・志木営業所・入間営業所の3拠点と32台の自社車両で、関東1都6県と新潟県新潟市方面に対応しています。 |
| recruit.html | description | 有限会社三豊運輸の採用情報です。ドライバー職（軽1BOX〜大型ウイング）と倉庫スタッフを募集しています。未経験の方・… | 有限会社三豊運輸のドライバー職（軽1BOX〜大型ウイング）と倉庫スタッフの求人・採用情報です。未経験の方・中途入社の方も歓迎します。当社で働く理由、募集職種、選考の流れをご案内します。 (seo-ia-04 as written) |
| recruit.html | og:description | ドライバー職と倉庫スタッフを募集しています。未経験の方・中途入社の方も歓迎します。 | ドライバー職と倉庫スタッフの求人です。未経験の方・中途入社の方も歓迎します。 |
| recruit-requirements.html | description | (current) 有限会社三豊運輸の募集要項です。ドライバー職・倉庫スタッフそれぞれの仕事内容、雇用形態、給与、…応募方法をご案内します。 (draft5 before this pass) 有限会社三豊運輸の募集要項です。ドライバー職・倉庫スタッフそれぞれの仕事内容、給与・勤務時間・休日などの条件と、応募方法をご案内します。 | 有限会社三豊運輸の求人（ドライバー職・倉庫スタッフ）の募集要項です。それぞれの仕事内容、給与・勤務時間・休日などの条件と、応募方法をご案内します。 |
| recruit-requirements.html | og:description | ドライバー職・倉庫スタッフの募集要項です。 | ドライバー職・倉庫スタッフの求人の条件と応募方法です。 |

recruit-entry.html keeps its title and description (seo-ia-04: a form page is not a search landing page).

Home description, why this wording: it opens with what the company does (輸送と倉庫保管), then the three bases and
the 32 trucks, then the area; 「…に対応しています」 is the site's own FAQ phrasing for the area, and it avoids a
second 「お引き受け」 (overused, see the wording study). Every fact is the old description's.

### The JSON-LD, as built

index.html, before `</head>` (outside `shared:head-common`): seo-ia-01's block with two changes: `logo` points to
`assets/brand/logo.png` (the 1024 x 1024 company mark; the reviewer's `apple-touch-icon.png` is a 180 px app
icon), and the WebSite carries `"publisher":{"@id":"https://{{DOMAIN}}/#org"}` to tie the two. Name, 三豊運輸 as
alternateName, the 本社 address, TEL, FAX and the two 営業所 with their TEL and address are all in the site's
footer; no foundingDate, no staff count. Every inner page, for example fleet.html:

    <script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"ホーム","item":"https://{{DOMAIN}}/"},{"@type":"ListItem","position":2,"name":"事業内容","item":"https://{{DOMAIN}}/business.html"},{"@type":"ListItem","position":3,"name":"車両・設備","item":"https://{{DOMAIN}}/fleet.html"}]}</script>

All 20 blocks parse as JSON (Python and the browser's JSON.parse); none contains `</`.

## Checks (all PASS)

- `wraps.mjs draft5` on the band link on all 16 band pages and the recruit cards (`wraps.txt`): one line, 0 overflow,
  0 console errors at 390 and 1440.
- `shots/tmp-decisions/verify.mjs` (`verify.json`): all 20 pages at 390 and 1440 **with the site's CSP sent as a
  header** (index with its `style-src-attr 'unsafe-inline'`): 0 CSP violations, 0 console errors, overflow 0; every
  internal link and `#anchor` on every page resolves (business.html#faq exists); no band links to recruit.html any
  more; business.html's band has the form button only; both pending slots per card are `display: none`, 0 boxes.
  `csp-sanity.mjs`: the same header blocks a deliberately injected inline script (1 violation), so the header was
  live and the JSON-LD passed under it.
- `slot-revealed-wraps.txt`: with `hidden` removed in the browser, 給与 and 勤務時間 wrap at their nw guards (390:
  「月給 25万円〜38万円（経験・保有免許・ / 車種により決定）」), overflow 0. Ready for the day D-11 is answered.
- The site's own `tools/check_copy.py` on 10 touched draft5 pages: PASS, 0 hits (2 warnings, both in the
  company's verbatim greeting, as before).
- Pictures (`after/`): `band-index-*`, `band-company-*`, `band-business-*` (desktop and phone; business shows the
  band without the second link), `band-index-current-*` (before), `recruit-jobs-*` (cards unchanged on screen), and
  full pages `index|recruit|company|business-draft5-*`.

## Integration notes (for the separate site task; nothing done in sanpou-site-v2)

**1. The band.** Change the link in `partials/cta.html` l.16, `partials/page-template.html` l.180 and
`templates/news-detail.html` l.267, then `python3 tools/sync.py`. business.html cannot differ inside
`<!-- shared:cta -->`: sync.py writes the same partial into every page. Two ways: (a) in `sync.py render()`, for
block `cta` drop an `<a>` whose href points at the page itself (`business.html#…` on business.html), the same kind
of per-page pass `mark_current` already does for the nav blocks; or (b) a second partial `cta-nofaq.html` used by
business.html only (two copies to keep in step). (a) is the smaller and keeps one band.

**2. JSON-LD.** The CSP itself needs no change: a `type="application/ld+json"` block is a data block, never run,
so `script-src 'self'` does not apply (measured above). What does need changing:
- `tools/qa/csp.mjs` l.6-7 and l.45: the static gate FAILS any `<script>` without src, "inline code or JSON-LD"
  by name. Allow `type="application/ld+json"` whose body parses as JSON and has no `</`; keep failing every other
  inline script. Same sentence in `docs/QA.md` l.164.
- `docs/SPEC.md` l.27 and l.425, `docs/SECURITY.md` l.30 and l.58 say "no inline scripts": add "except JSON-LD data
  blocks (not executed)".
- `docs/CLIENT-QUESTIONS-ja.md` l.105 (制作メモ) says JSON-LD is not used for that safety reason: rewrite to say the
  data blocks are used and why they are safe (seo-ia-01).
- `docs/DEPLOY-ja.md` §3-2 table: list the JSON-LD among the `{{DOMAIN}}` places (the `grep … | sed` on l.137 already
  replaces them, since they sit in `public_html/*.html`).
- Put the home block in `public_html/index.html` head, NOT in `partials/head-common.html` (shared by every page).
  The BreadcrumbList goes in each page's head; for new pages add it to `templates/news-detail.html` (with the news
  title as the last item) and `partials/page-template.html`.
- Not affected: `check_headers.py` (CSP unchanged), `check_hero.py` (only checks `partials/hero.html`),
  `check_copy.py` and `check_verbatim.py` (skip script content), `qa/links.mjs` (title and description
  uniqueness still holds: all new titles differ).
- After launch, run Google's Rich Results Test on the home page and one inner page.

**3. The title rule (COPY-STYLE §7), new text to replace the first bullet:**

> - **title**：「ページ名｜有限会社三豊運輸」の形です。「事業内容」「車両・設備」「拠点・配送エリア」「会社案内」「安全への取り組み」「採用情報」「募集要項」の7ページは、ページ名と会社名のあいだに、そのページの内容を表す短い語を入れます（「ページ名｜内容を表す短い語｜有限会社三豊運輸」。全体で30字程度まで。ページの見出しか、ページにある事実の語だけを使い、語を詰め込みません）。採用情報・募集要項には「求人」を入れます（description にも入れます）。トップページは案11です。og:title は title と同じにします。

**4.** The home description is production text (meta tags were not part of the company's 84 corrections), so
nothing goes into the company proposal; `proposal/build.py`, `提案書.*` and `verify-notes.md` were not touched.
The reviewers marked seo-ia-01/03/04/05 "needs_company_ok": showing them the new titles and description is the
owner's call.

**5.** The pending slot: when D-11 ①③ is answered, set the values (if they differ from the table) and delete
`hidden` and `data-pending` on the two `<div>`s per card, as DEPLOY-ja does for the other pending items. Holidays
stay off the cards until D-1 (週休2日制 vs 年間休日105日) is settled (recruit-01).
