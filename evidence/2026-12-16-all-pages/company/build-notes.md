# company.html, network.html, receiving.html: build notes (draft4, 2026-12-16)

`build.py` (this folder) builds the accepted and revised rows of `rows.json` into `shots/site-mock/draft4`, in these
three pages only. It starts every run from `base/<page>.html`, the draft4 pages as they were before this build, so it
can be run again. Every anchor must be found exactly once, or the script stops. The pages keep their CRLF line ends.
No other page, no CSS and no partial was touched.

## What was built: 24 of 29 rows

- **company.html (13 rows):** company-01 to 06, 08 to 13, 15.
  - The lead without the founding year.
  - 案10 without 「欠かさず」.
  - The 沿革:
    - 2025: the April appointment is its own row, and 次の50年 is gone.
    - 2020 and 2012: one fact per row.
    - 1975, 1985 and 2008: break guards only, the wording unchanged.
  - 本社へのアクセス keeps only the address and the route.
  - 拠点一覧 loses its lead and the three drawings.
  - 事業内容 has one item per line.
  - The label 配送対応エリア.
- **network.html (6 rows):** network-01 to 06.
  - The paragraph under the map.
  - The 拠点案内 lead goes, and so does 「まずはお気軽に」.
  - The three depot tables are in one order: 所在地, アクセス, 電話, FAX, 営業時間, then the depot's facts.
  - 軒高, 保管方式, 温度帯 and 荷役機器 now live on fleet.html only. Both warehouse cards link there with
    「倉庫設備・荷役機器を見る」 (fleet.html#equipment).
- **receiving.html (5 rows):** receiving-01 to 04 and 07.
  - The hours have one home. #reserve gains a 休業日 row that carries `id="hours"`, so the old links from
    news-20260620.html and sitemap.html still land on the closing days. The #hours section and its page-index item
    are gone.
  - The repeated 15:00 sentence under the timetable is gone.
  - The rules are in arrival order: 10分前, 25t, waiting, office, leaving.
  - #rules uses the heading-left grid of #reserve, without the reused warehouse drawing.
  - The link label 「志木営業所の詳細」.

`rows.json` now has `"built": true/false` on every row and `not_built_why` on the five that were not built. The four
rows that took an extra break guard carry a `build_note`.

## Rows not built (5)

| row | why |
|---|---|
| company-07 | Rejected by the verifier. 「埼玉県入間市に開設し、」 drops the object; the current sentence wraps cleanly. |
| company-14 | Not a change: a question for the company (C-1, 創立 / 設立 / 創業). Nothing is built until they answer. |
| company-16 | One site-wide decision for the owner (English eyebrows on every section, or on none). It cannot be built on one page. |
| receiving-05 | Merged with company-16, the same site-wide decision. |
| receiving-06 | Rejected by the verifier. A 志木 CTA band would print the 志木 number a fourth time and repeat the call box word for word, and it needs a `tools/sync.py` variant. |

## Break guards added beyond the rows' finals (found by the wraps check)

- **company-15:** the 会社概要 label split as 「配送対応エ / リア」 at 390 px. It is now
  `配送対応<span class="nw">エリア</span>`, the same guard network.html uses for this label.
- **company-10, network-04:** the 板橋 アクセス cell put 「も良好です。」 at the start of a line (company at 390 and
  1440). It is now `<span class="nw">アクセスも</span><span class="nw">良好です。</span>`, on both pages so that
  the cell is the same on both.
- **network-05:** the 志木 アクセス cell put 「が良好です。」 at the start of a line at 1440. It is now
  `<span class="nw">アクセスが</span><span class="nw">良好です。</span>`.

No wording changed in any of these.

## Checks

- **Wraps:** `node shots/copy/wraps.mjs draft4 check/wraps-build.json`, output in `check/wraps-build.txt`. It
  covers 40 changed or moved texts on the three pages.
  - At 390 and 1440 px: overflow 0 px and 0 console errors on every page.
  - Nothing splits inside a word, no line starts with a particle, and no line is left with 1 to 3 characters.
  - One break was left as it is. 「月曜日・火曜日・ / 金曜日は、」 at 390 in #reserve breaks between two items of a
    list, not inside a word.
- **Links:** all 294 `href` and `src` references on the three pages resolve: files in draft4, in-page and cross-page
  ids, srcset files, and the `aria-labelledby` / `aria-controls` targets. No id is duplicated.
  - Every link from any draft4 page to `company.html#…`, `network.html#…` or `receiving.html#…` still finds its id.
- **Screenshots:** `after/` (desktop 1440 shown at 960, and phone 390), against `before/`.

## Left for other builders or the integration (not my files)

- **contact.html line 153 and sitemap.html line 220** still say 「本社アクセス」 for `company.html#access`. The
  verifier asked for 「本社へのアクセス」 in the same build (company-10). Whoever owns those pages should change them.
- **sitemap.html line 197** lists `receiving.html#hours` as 「営業時間・休業日」. The link still works, because it
  lands on the 休業日 row, but that section no longer exists. The row says to delete the line.
  news-20260620.html line 140 can stay as it is.
- **index.html line 314:** the link card 「拠点・アクセス」 (「3拠点の所在地と、本社へのアクセスです。」) points at
  `company.html#access`, which now holds only the head office's address and route. The three depots are in #bases,
  just above. It is worth a look when index.html is next edited.
- **CSS:** `.rc-rules-wrap`, `.rc-foot`, `.rc-hours-note` and `.base-pic` / `.base-card .base-pic` are no longer used
  on any draft4 page. Remove them from `site.css` when the shared CSS is next edited. It was not touched here.
- **For the company:**
  - The B-4 question and its 制作メモ list of places quote the old 「志木営業所の営業時間」 table, so they need the new
    #reserve rows.
  - B-10 and A-1 6③ must quote the new 案10 sentence.
- **For the owner:** network-04 and network-05 (the spec rows moving to fleet.html) and company-12 (the base-card
  drawings) were built as accepted, but the verifier records them as his call (PROPOSALS §4). They are easy to undo:
  take the row out of `build.py` and run it again.

## Unified diffs, current against draft4

These are lines only (python difflib, one line of context). Each page's diff also shows the earlier FAQ-link change
(`reasons.html#faq` to `business.html#faq`), which was already in draft4 before this build.

### company.html

```diff
--- current/company.html
+++ draft4/company.html
@@ -121,3 +121,3 @@
 <h1>会社案内</h1>
-<p class="page-head-lead">昭和<span class="nw">50年</span>の創業以来、東京・板橋を拠点に、地域のお客様の荷物を<span class="nw">お運びしてまいりました。</span></p>
+<p class="page-head-lead"><span class="nw">東京都板橋区に</span><span class="nw">本社を置き、</span><span class="nw">関東1都6県と</span><span class="nw">新潟県新潟市方面への</span><span class="nw">輸送と</span><span class="nw">倉庫保管を</span><span class="nw">行っています。</span></p>
 </div>
@@ -132,3 +132,3 @@
 <li><a href="#bases">拠点一覧</a></li>
-<li><a href="#access">本社アクセス</a></li>
+<li><a href="#access">本社へのアクセス</a></li>
 <li><a href="#related">関連ページ</a></li>
@@ -150,3 +150,3 @@
 <p>大手にはない小回りと、地域に根ざした顔の見える対応。これが私たちの強みです。<span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで<span class="nw">32台</span>の車両と、板橋・志木・入間の<span class="nw">3拠点</span>、そして<span class="nw">約35名</span>の一人ひとりが、現場で判断し、動き、責任を持って荷物を運びます。輸送だけでなく、倉庫保管・流通加工・<span class="nw">3PL</span>までをひとつの窓口でお引き受けできるのも、長年地域の物流を担ってきたからこその<span class="nw">総合力です。</span></p>
-<p data-draft="案10 代表挨拶（安全についての一文）">輸送の安全は、すべての業務の基本です。法令を守り、乗務前後の点呼と車両の点検を欠かさず続けることで、安全で確かな輸送に<span class="nw">努めてまいります。</span></p>
+<p data-draft="案10 代表挨拶（安全についての一文）">輸送の安全は、<span class="nw">すべての業務の</span><span class="nw">基本です。</span><span class="nw">法令を守り、</span>乗務前後の点呼と<span class="nw">車両の点検を</span><span class="nw">確実に行い、</span>安全で確かな輸送に<span class="nw">努めてまいります。</span></p>
 <p>物流を取り巻く環境は大きく変化していますが、「人を大切にし、荷物を大切に運ぶ」という基本はこれからも変わりません。次の<span class="nw">50年</span>に向けて、関東の暮らしと産業を支える物流会社として、社員とともに着実に歩んでまいります。今後とも変わらぬご愛顧を賜りますよう、よろしくお願い<span class="nw">申し上げます。</span></p>
@@ -176,5 +176,5 @@
 <tr><th scope="row">保有車両</th><td><p><span class="nw">32台</span>（<span class="nw">軽1BOX〜13t車</span>／<span class="nw">ウイング車・</span>パワーゲート<span class="nw">付き車など）</span></p><p><a class="link-arrow" href="fleet.html#count">車種別の台数</a></p></td></tr>
-<tr><th scope="row">事業内容</th><td>一般貨物自動車<span class="nw">運送事業／</span><span class="nw">倉庫業／</span><span class="nw">流通加工／</span><span class="nw">3PL・</span><span class="nw">物流アウトソーシング</span></td></tr>
+<tr><th scope="row">事業内容</th><td><ul class="ledger-list"><li>一般貨物自動車<span class="nw">運送事業</span></li><li>倉庫業</li><li>流通加工</li><li><span class="nw">3PL・</span><span class="nw">物流アウトソーシング</span></li></ul></td></tr>
 <tr data-draft="案3 紙関連の事業（取扱品）"><th scope="row">主な取扱品</th><td><span class="nw">一般貨物、</span><span class="nw">印刷物、</span><span class="nw">原紙（平判・</span><span class="nw">巻取紙）、</span><span class="nw">原料など</span></td></tr>
-<tr><th scope="row">対応エリア</th><td><span class="nw">関東1都6県</span>（<span class="nw">東京都・</span><span class="nw">埼玉県・</span><span class="nw">神奈川県・</span><span class="nw">千葉県・</span><span class="nw">茨城県・</span><span class="nw">栃木県・</span><span class="nw">群馬県</span>）と<span class="nw">新潟県新潟市方面</span></td></tr>
+<tr><th scope="row">配送対応<span class="nw">エリア</span></th><td><span class="nw">関東1都6県</span>（<span class="nw">東京都・</span><span class="nw">埼玉県・</span><span class="nw">神奈川県・</span><span class="nw">千葉県・</span><span class="nw">茨城県・</span><span class="nw">栃木県・</span><span class="nw">群馬県</span>）と<span class="nw">新潟県新潟市方面</span></td></tr>
 <tr><th scope="row">許認可</th><td><ul class="ledger-list"><li>一般貨物自動車<span class="nw">運送事業許可</span></li><li>倉庫業登録</li></ul><p class="co-ledger-links"><a class="link-arrow" href="terms.html">運送約款・掲示事項</a><a class="link-arrow" href="safety.html#policy">輸送の安全に<span class="nw">関する情報</span></a></p></td></tr>
@@ -196,9 +196,10 @@
 <tbody>
-<tr><th scope="row"><span class="co-y">1975年</span><span class="co-j">昭和50年</span></th><td><p class="co-ev">東京・板橋にて創業</p><p>地元の商店や工場の荷物を運ぶ地域配送から、三豊運輸の歩みが<span class="nw">始まりました。</span></p></td></tr>
-<tr data-draft="案13 沿革（1985年の免許の名称）"><th scope="row"><span class="co-y">1985年</span><span class="co-j">昭和60年</span></th><td><p class="co-ev">一般区域貨物自動車運送事業の<span class="nw">免許を取得</span></p><p>事業の拡大に伴い、<span class="nw">関東1都6県</span>への輸送体制を整えました。<span class="nw">平成2年</span>の貨物自動車運送事業法の施行により、現在の一般貨物自動車運送事業の許可に移行しています。</p></td></tr>
+<tr><th scope="row"><span class="co-y">1975年</span><span class="co-j">昭和50年</span></th><td><p class="co-ev">東京・板橋にて創業</p><p>地元の<span class="nw">商店や工場の</span><span class="nw">荷物を運ぶ</span><span class="nw">地域配送から、</span>三豊運輸の歩みが<span class="nw">始まりました。</span></p></td></tr>
+<tr data-draft="案13 沿革（1985年の免許の名称）"><th scope="row"><span class="co-y">1985年</span><span class="co-j">昭和60年</span></th><td><p class="co-ev">一般区域貨物自動車運送事業の<span class="nw">免許を取得</span></p><p>事業の拡大に伴い、<span class="nw">関東1都6県への</span><span class="nw">輸送体制を</span><span class="nw">整えました。</span><span class="nw">平成2年の</span><span class="nw">貨物自動車運送事業法の</span><span class="nw">施行により、</span>現在の<span class="nw">一般貨物自動車運送事業の</span><span class="nw">許可に</span><span class="nw">移行しています。</span></p></td></tr>
 <tr><th scope="row"><span class="co-y">1998年</span><span class="co-j">平成10年</span></th><td><p class="co-ev">入間営業所を開設</p><p>埼玉県入間市に営業所を開設し、関東北西部方面への配送体制を<span class="nw">強化しました。</span></p></td></tr>
-<tr><th scope="row"><span class="co-y">2008年</span><span class="co-j">平成20年</span></th><td><p class="co-ev">志木営業所を開設</p><p>埼玉県志木市に営業所を開設するとともに倉庫業の登録を受け、輸送に加えて保管・流通加工へと事業を<span class="nw">広げました。</span></p></td></tr>
-<tr><th scope="row"><span class="co-y">2012年</span><span class="co-j">平成24年</span></th><td><p class="co-ev">プライバシーマークの<span class="nw">付与認定</span></p><p>個人情報を適切に取り扱う体制が認められ、プライバシーマークの付与認定を<span class="nw">受けました。</span></p></td></tr>
-<tr><th scope="row"><span class="co-y">2020年</span><span class="co-j">令和2年</span></th><td><p class="co-ev"><span class="nw">3PL・</span>物流アウトソーシング<span class="nw">事業を本格化</span></p><p>輸送・保管・流通加工をひとつの窓口でお引き受けする体制を整え、物流業務をまとめて受託する<span class="nw">3PL</span>サービスを<span class="nw">拡充しました。</span></p></td></tr>
-<tr><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev">創業<span class="nw">50周年</span>、車両<span class="nw">32台</span>・<span class="nw">3拠点体制へ</span></p><p><span class="nw">関東1都6県</span>と新潟県新潟市方面への物流ネットワークを確立しました。次の<span class="nw">50年</span>に向け、人と設備への投資を<span class="nw">続けています。</span></p><p class="co-ev" data-draft="案13 沿革（2025年4月の代表取締役社長就任）"><span class="nw">4月</span>　<span class="nw">小松 雪惠が</span><span class="nw">代表取締役社長に就任</span></p></td></tr>
+<tr><th scope="row"><span class="co-y">2008年</span><span class="co-j">平成20年</span></th><td><p class="co-ev">志木営業所を開設</p><p><span class="nw">埼玉県志木市に</span><span class="nw">営業所を開設するとともに</span><span class="nw">倉庫業の登録を受け、</span><span class="nw">輸送に加えて</span><span class="nw">保管・流通加工へと</span><span class="nw">事業を</span><span class="nw">広げました。</span></p></td></tr>
+<tr><th scope="row"><span class="co-y">2012年</span><span class="co-j">平成24年</span></th><td><p class="co-ev">プライバシーマークの<span class="nw">付与認定</span></p></td></tr>
+<tr><th scope="row"><span class="co-y">2020年</span><span class="co-j">令和2年</span></th><td><p class="co-ev"><span class="nw">3PL・</span>物流アウトソーシング<span class="nw">事業を本格化</span></p><p><span class="nw">輸送・保管・</span><span class="nw">流通加工を</span><span class="nw">まとめて受託する</span><span class="nw">3PLサービスを</span><span class="nw">拡充しました。</span></p></td></tr>
+<tr><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev">創業<span class="nw">50周年</span>、車両<span class="nw">32台</span>・<span class="nw">3拠点体制へ</span></p><p><span class="nw">関東1都6県と</span><span class="nw">新潟県新潟市方面への</span><span class="nw">物流ネットワークを</span><span class="nw">確立しました。</span><span class="nw">人と設備への</span><span class="nw">投資も</span><span class="nw">続けています。</span></p></td></tr>
+<tr data-draft="案13 沿革（2025年4月の代表取締役社長就任）"><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev"><span class="nw">4月</span>　<span class="nw">小松 雪惠が</span><span class="nw">代表取締役社長に就任</span></p></td></tr>
 </tbody>
@@ -212,3 +213,2 @@
 <h2 id="bases-title">拠点一覧</h2>
-<p class="sec-lead">役割の異なる<span class="nw">3つの拠点</span>が連携し、輸送・保管・流通加工を<span class="nw">お引き受けしています。</span></p>
 </div>
@@ -216,3 +216,2 @@
 <li class="base-card">
-<figure class="base-pic"><img src="assets/img/art-itabashi-exit-960.jpg" srcset="assets/img/art-itabashi-exit-480.jpg 480w, assets/img/art-itabashi-exit-960.jpg 960w, assets/img/art-itabashi-exit-1200.jpg 1200w" sizes="(min-width: 1248px) 384px, (min-width: 1024px) 31vw, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>「板橋 出口」の標識と三豊運輸の<span class="nw">トラック（イラスト）</span></figcaption></figure>
 <div class="base-body">
@@ -228,3 +227,2 @@
 <li class="base-card">
-<figure class="base-pic"><img src="assets/img/art-warehouse-960.jpg" srcset="assets/img/art-warehouse-480.jpg 480w, assets/img/art-warehouse-960.jpg 960w, assets/img/art-warehouse-1200.jpg 1200w" sizes="(min-width: 1248px) 384px, (min-width: 1024px) 31vw, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>倉庫の搬入口に着いた<span class="nw">トラック（イラスト）</span></figcaption></figure>
 <div class="base-body">
@@ -241,3 +239,2 @@
 <li class="base-card">
-<figure class="base-pic"><img src="assets/img/art-processing-960.jpg" srcset="assets/img/art-processing-480.jpg 480w, assets/img/art-processing-960.jpg 960w, assets/img/art-processing-1200.jpg 1200w" sizes="(min-width: 1248px) 384px, (min-width: 1024px) 31vw, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>営業所の前に止まる三豊運輸の<span class="nw">トラックと荷物（イラスト）</span></figcaption></figure>
 <div class="base-body">
@@ -261,3 +258,3 @@
 <p class="en-label" lang="en" aria-hidden="true">Access</p>
-<h2 id="access-title">本社アクセス</h2>
+<h2 id="access-title">本社へのアクセス</h2>
 </div>
@@ -266,10 +263,6 @@
 <table class="ledger co-access">
-<caption class="sr-only">本社の所在地と連絡先</caption>
+<caption class="sr-only">本社へのアクセス</caption>
 <tbody>
-<tr><th scope="row">名称</th><td>有限会社三豊運輸 本社</td></tr>
 <tr><th scope="row">所在地</th><td><span class="nw">〒175-0083</span><br><span class="nw">東京都板橋区</span><span class="nw">徳丸3-35-9</span></td></tr>
-<tr><th scope="row">電話番号</th><td><a href="tel:+81-3-3935-7741">03-3935-7741</a></td></tr>
-<tr><th scope="row">FAX番号</th><td>03-3935-7544</td></tr>
-<tr><th scope="row">受付時間</th><td><span class="nw">平日 9:00〜17:00</span></td></tr>
-<tr><th scope="row">アクセス</th><td>東武東上線 東武練馬駅より車で数分。首都高速・関越自動車道へのアクセスも<span class="nw">良好です。</span></td></tr>
+<tr><th scope="row">アクセス</th><td>東武東上線 <span class="nw">東武練馬駅より</span><span class="nw">車で数分。</span><span class="nw">首都高速・</span><span class="nw">関越自動車道への</span><span class="nw">アクセスも</span><span class="nw">良好です。</span></td></tr>
 </tbody>
@@ -375,3 +368,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

### network.html

```diff
--- current/network.html
+++ draft4/network.html
@@ -229,3 +229,3 @@
 <div class="split split-4-8 nb-sum">
-<p class="nb-sum-text">本社（板橋）・志木営業所・入間営業所の<span class="nw">3拠点</span>を起点に、定期便をはじめとする配送を行っています。首都高速・<span class="nw">関越自動車道への</span>アクセスが<span class="nw">よい立地を</span>生かし、<span class="nw">関東1都6県</span>への<span class="nw">配送から</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送まで</span><span class="nw">対応しています。</span></p>
+<p class="nb-sum-text"><span class="nw">本社（板橋）・</span><span class="nw">志木営業所・</span><span class="nw">入間営業所の</span><span class="nw">3拠点から、</span><span class="nw">定期便などの</span><span class="nw">配送を</span><span class="nw">行っています。</span><span class="nw">首都高速・</span><span class="nw">関越自動車道への</span>アクセスが<span class="nw">よい立地を</span>生かし、<span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送にも</span><span class="nw">対応しています。</span></p>
 <div>
@@ -235,3 +235,3 @@
 </dl>
-<p class="note nb-sum-note">※上記エリア外への輸送についても、<span class="nw">まずはお気軽に</span><span class="nw">ご相談ください。</span></p>
+<p class="note nb-sum-note">※上記エリア外への輸送についても、<span class="nw">ご相談ください。</span></p>
 </div>
@@ -245,3 +245,2 @@
 <h2 id="bases-title">拠点案内</h2>
-<p class="sec-lead">役割の異なる<span class="nw">3つの拠点</span>が連携し、輸送・保管・流通加工を<span class="nw">一貫して</span><span class="nw">お引き受けしています。</span></p>
 </div>
@@ -258,2 +257,3 @@
 <p class="nb-maplink"><a class="link-arrow ext" href="https://www.google.com/maps/search/?api=1&amp;query=%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%9D%BF%E6%A9%8B%E5%8C%BA%E5%BE%B3%E4%B8%B83-35-9" target="_blank" rel="noopener noreferrer">Googleマップで<span class="nw">本社（板橋）の場所を見る<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a></p>
+<p class="nb-maplink"><a class="link-arrow" href="fleet.html#equipment">倉庫設備・<span class="nw">荷役機器を見る</span></a></p>
 </div>
@@ -263,11 +263,7 @@
 <tr><th scope="row">所在地</th><td><span class="nw">〒175-0083</span><br><span class="nw">東京都板橋区</span><span class="nw">徳丸3-35-9</span></td></tr>
+<tr><th scope="row">アクセス</th><td>東武東上線 <span class="nw">東武練馬駅より</span><span class="nw">車で数分。</span><span class="nw">首都高速・</span><span class="nw">関越自動車道への</span><span class="nw">アクセスも</span><span class="nw">良好です。</span></td></tr>
 <tr><th scope="row">電話番号</th><td><a href="tel:+81-3-3935-7741">03-3935-7741</a></td></tr>
 <tr><th scope="row">FAX番号</th><td><span class="nw">03-3935-7544</span></td></tr>
+<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row">営業時間</th><td>倉庫 <span class="nw">平日 9:00〜17:00</span><br>（<span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日は休業</span>）</td></tr>
 <tr><th scope="row">施設</th><td>倉庫 <span class="nw">990㎡（300坪）</span></td></tr>
-<tr><th scope="row">軒高</th><td><span class="nw">4m以上</span></td></tr>
-<tr><th scope="row">保管方式</th><td>平置き・ラック</td></tr>
-<tr><th scope="row">温度帯</th><td>常温</td></tr>
-<tr><th scope="row">荷役機器</th><td><span class="nw">カウンター</span><span class="nw">フォーク 1台</span><br><span class="nw">リーチ</span><span class="nw">フォーク 2台</span><br><span class="nw">ロール</span><span class="nw">クランプ 1台</span></td></tr>
-<tr><th scope="row">アクセス</th><td>東武東上線 <span class="nw">東武練馬駅より</span><span class="nw">車で数分。</span><span class="nw">首都高速・</span><span class="nw">関越自動車道への</span>アクセスも<span class="nw">良好です。</span></td></tr>
-<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row">営業時間</th><td>倉庫 <span class="nw">平日 9:00〜17:00</span><br>（<span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日は休業</span>）</td></tr>
 </tbody>
@@ -286,2 +282,3 @@
 <p class="nb-maplink"><a class="link-arrow ext" href="https://www.google.com/maps/search/?api=1&amp;query=%E5%9F%BC%E7%8E%89%E7%9C%8C%E5%BF%97%E6%9C%A8%E5%B8%82%E4%B8%8A%E5%AE%97%E5%B2%A12-11-30" target="_blank" rel="noopener noreferrer">Googleマップで<span class="nw">志木営業所の場所を見る<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a></p>
+<p class="nb-maplink"><a class="link-arrow" href="fleet.html#equipment">倉庫設備・<span class="nw">荷役機器を見る</span></a></p>
 <p class="nb-receiving"><a class="btn btn-outline btn-arrow btn-block" href="receiving.html">入庫のご案内（予約・受付時間）</a></p>
@@ -292,14 +289,10 @@
 <tr><th scope="row">所在地</th><td><span class="nw">〒353-0001</span><br><span class="nw">埼玉県志木市</span><span class="nw">上宗岡2-11-30</span></td></tr>
+<tr><th scope="row">アクセス</th><td><span class="nw">首都高速・</span><span class="nw">外環自動車道・</span><span class="nw">関越自動車道への</span><span class="nw">アクセスが</span><span class="nw">良好です。</span></td></tr>
 <tr><th scope="row">電話番号</th><td><a href="tel:+81-48-487-6181">048-487-6181</a></td></tr>
 <tr><th scope="row">FAX番号</th><td><span class="nw">048-487-6184</span></td></tr>
+<tr><th scope="row">営業時間</th><td data-draft="案4 入庫のご案内（志木営業所の営業時間）">事務所 <span class="nw">平日 9:00〜17:30</span><br>倉庫 <span class="nw">平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span><br><span class="nw">月曜日・火曜日・金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span><br>（<span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日は休業</span>）</td></tr>
+<tr><th scope="row">開設</th><td><span class="nw">2008年（平成20年）</span></td></tr>
 <tr><th scope="row">施設</th><td>倉庫 <span class="nw">1,460㎡（442坪）</span><br>加工所 <span class="nw">270㎡（82坪）</span></td></tr>
 <tr><th scope="row">主な機能</th><td><span class="nw">入出庫・</span><span class="nw">ピッキング・</span><span class="nw">検品・</span><span class="nw">梱包・</span><span class="nw">セット組み</span></td></tr>
-<tr><th scope="row">開設</th><td><span class="nw">2008年（平成20年）</span></td></tr>
-<tr><th scope="row">軒高</th><td><span class="nw">5m以上</span></td></tr>
-<tr><th scope="row">保管方式</th><td>平置き・ラック</td></tr>
-<tr><th scope="row">温度帯</th><td>常温</td></tr>
-<tr><th scope="row">荷役機器</th><td><span class="nw">カウンター</span><span class="nw">フォーク 1台</span><br><span class="nw">リーチ</span><span class="nw">フォーク 2台</span><br><span class="nw">ロール</span><span class="nw">クランプ 3台</span></td></tr>
 <tr><th scope="row">ヤード</th><td><span class="nw">全長18mの</span><span class="nw">トレーラーが</span><span class="nw">乗り入れ可能な</span><span class="nw">荷捌きヤード</span></td></tr>
-<tr><th scope="row">アクセス</th><td><span class="nw">首都高速・</span><span class="nw">外環自動車道・</span><span class="nw">関越自動車道への</span>アクセスが<span class="nw">良好です。</span></td></tr>
-<tr><th scope="row">営業時間</th><td data-draft="案4 入庫のご案内（志木営業所の営業時間）">事務所 <span class="nw">平日 9:00〜17:30</span><br>倉庫 <span class="nw">平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span><br><span class="nw">月曜日・火曜日・金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span><br>（<span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日は休業</span>）</td></tr>
 </tbody>
@@ -325,4 +318,4 @@
 <tr><th scope="row">FAX番号</th><td><span class="nw">04-2936-2200</span></td></tr>
+<tr><th scope="row">開設</th><td><span class="nw">1998年（平成10年）</span></td></tr>
 <tr><th scope="row">主な機能</th><td>ルート配送</td></tr>
-<tr><th scope="row">開設</th><td><span class="nw">1998年（平成10年）</span></td></tr>
 </tbody>
@@ -403,3 +396,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

### receiving.html

```diff
--- current/receiving.html
+++ draft4/receiving.html
@@ -132,3 +132,2 @@
 <li><a href="#rules"><span>ご来場時の<span class="nw">お願い</span></span></a></li>
-<li><a href="#hours"><span>営業時間・<span class="nw">休業日</span></span></a></li>
 </ul>
@@ -190,3 +189,2 @@
 </table>
-<p class="rc-foot">受付は<span class="nw">16:30まで</span>です。当社の積み込みもありますので、なるべく<span class="nw">15:00まで</span>に<span class="nw">お越しください。</span></p>
 </div>
@@ -212,3 +210,3 @@
 </table>
-<p class="rc-place-links"><a class="link-arrow ext" href="https://www.google.com/maps/search/?api=1&amp;query=%E5%9F%BC%E7%8E%89%E7%9C%8C%E5%BF%97%E6%9C%A8%E5%B8%82%E4%B8%8A%E5%AE%97%E5%B2%A12-11-30" target="_blank" rel="noopener noreferrer">Googleマップで<span class="nw">志木営業所の場所を見る<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a><a class="link-arrow" href="network.html#shiki">志木営業所の<span class="nw">設備と仕様</span></a></p>
+<p class="rc-place-links"><a class="link-arrow ext" href="https://www.google.com/maps/search/?api=1&amp;query=%E5%9F%BC%E7%8E%89%E7%9C%8C%E5%BF%97%E6%9C%A8%E5%B8%82%E4%B8%8A%E5%AE%97%E5%B2%A12-11-30" target="_blank" rel="noopener noreferrer">Googleマップで<span class="nw">志木営業所の場所を見る<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a><a class="link-arrow" href="network.html#shiki">志木営業所の<span class="nw">詳細</span></a></p>
 </div>
@@ -227,7 +225,8 @@
 <tbody>
-<tr><th scope="row">予約枠</th><td>午前は<span class="nw">8:00・</span><span class="nw">8:30・</span><span class="nw">9:00</span>の予約枠が<span class="nw">あります。</span></td></tr>
+<tr><th scope="row">予約枠</th><td>午前は<span class="nw">8:00・</span><span class="nw">8:30・</span><span class="nw">9:00の</span><span class="nw">予約枠が</span><span class="nw">あります。</span></td></tr>
 <tr><th scope="row">ご予約方法</th><td>前日までに、<span class="nw">お電話（志木営業所</span> <span class="nw"><a href="tel:+81-48-487-6181">048-487-6181</a>）で</span><span class="nw">ご予約ください。</span></td></tr>
 <tr><th scope="row"><span class="nw">当日の</span><span class="nw">ご予約</span></th><td>当日のご予約は、<span class="nw">9:00以降</span>の<span class="nw">ご入場で</span><span class="nw">お受けします。</span></td></tr>
-<tr><th scope="row">受付時間</th><td><span class="nw">16:30まで。</span>当社の積み込みもありますので、なるべく<span class="nw">15:00まで</span>に<span class="nw">お越しください。</span></td></tr>
-<tr><th scope="row">昼休憩</th><td><span class="nw">水曜日・</span><span class="nw">木曜日は</span><span class="nw">12:00〜13:00</span>が昼休憩のため、入出庫が<span class="nw">できません。</span><span class="nw">月曜日・</span><span class="nw">火曜日・</span><span class="nw">金曜日は、</span>昼の時間帯も入出庫が<span class="nw">可能です。</span></td></tr>
+<tr><th scope="row">受付時間</th><td><span class="nw">16:30まで。</span>当社の積み込みも<span class="nw">ありますので、</span>なるべく<span class="nw">15:00までに</span><span class="nw">お越しください。</span></td></tr>
+<tr><th scope="row">昼休憩</th><td><span class="nw">水曜日・</span><span class="nw">木曜日は</span><span class="nw">12:00〜13:00が</span><span class="nw">昼休憩のため、</span><span class="nw">入出庫が</span><span class="nw">できません。</span><span class="nw">月曜日・</span><span class="nw">火曜日・</span><span class="nw">金曜日は、</span><span class="nw">昼の時間帯も</span><span class="nw">入出庫が</span><span class="nw">可能です。</span></td></tr>
+<tr id="hours"><th scope="row">休業日</th><td><span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日</span><br><span class="nw">ゴールデンウィーク・</span><span class="nw">夏季休業・</span><span class="nw">年末年始の</span>受付日は、<span class="nw">お電話で</span><span class="nw">ご確認ください。</span></td></tr>
 </tbody>
@@ -238,3 +237,3 @@
 <section class="section band" id="rules" aria-labelledby="rules-title">
-<div class="container">
+<div class="container split split-4-8">
 <div class="sec-head">
@@ -242,10 +241,9 @@
 </div>
-<div class="split split-7-5 rc-rules-wrap">
 <div>
 <ol class="rc-rules" data-draft="案4 入庫のご案内（旧サイト2023年7月更新の内容）">
-<li><span class="nw">8:00より前</span>は当社の積み込みがあるため、ご予約時刻の<span class="nw">10分前</span>までは<span class="nw">ご入場</span><span class="nw">いただけません。</span></li>
-<li>ご入場後は、事務所で受付表にご記入のうえ、伝票を<span class="nw">フォークリフト</span>の担当者に<span class="nw">お渡しください。</span></li>
-<li>ご退場の前に、終了時刻を受付表に<span class="nw">ご記入ください。</span></li>
+<li><span class="nw">8:00より前は</span><span class="nw">当社の積み込みが</span><span class="nw">あるため、</span><span class="nw">ご予約時刻の</span><span class="nw">10分前までは</span><span class="nw">ご入場</span><span class="nw">いただけません。</span></li>
 <li><span class="nw">9:00以降</span>に<span class="nw">25t</span>クラスの大型車両で<span class="nw">お越しの場合は、</span><span class="nw">ご入場の前に</span><span class="nw">ご連絡ください。</span></li>
 <li>時間内にご到着いただいた<span class="nw">場合でも、</span><span class="nw">混雑状況によっては</span><span class="nw">お待ちいただく</span><span class="nw">ことが</span><span class="nw">あります。</span></li>
+<li><span class="nw">ご入場後は、</span><span class="nw">事務所で</span><span class="nw">受付表に</span><span class="nw">ご記入のうえ、</span><span class="nw">伝票を</span><span class="nw">フォークリフトの</span><span class="nw">担当者に</span><span class="nw">お渡しください。</span></li>
+<li>ご退場の前に、終了時刻を受付表に<span class="nw">ご記入ください。</span></li>
 </ol>
@@ -253,25 +251,5 @@
 </div>
-<figure class="fig fig-3x2"><img src="assets/img/art-warehouse-960.jpg" srcset="assets/img/art-warehouse-480.jpg 480w, assets/img/art-warehouse-960.jpg 960w, assets/img/art-warehouse-1200.jpg 1200w" sizes="(min-width: 1248px) 486px, (min-width: 1024px) 40vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>倉庫の搬入口に着いた<span class="nw">トラック（イラスト）</span></figcaption></figure>
-</div>
-</div>
-</section>
-
-<section class="section" id="hours" aria-labelledby="hours-title">
-<div class="container split split-4-8">
-<div class="sec-head">
-<h2 id="hours-title">志木営業所の<span class="nw">営業時間・</span><span class="nw">休業日</span></h2>
-</div>
-<div>
-<table class="ledger" data-draft="案4 入庫のご案内（旧サイト2023年7月更新の内容）">
-<caption class="sr-only">志木営業所の営業時間</caption>
-<tbody>
-<tr><th scope="row">事務所</th><td><span class="nw">平日 9:00〜17:30</span></td></tr>
-<tr><th scope="row">倉庫</th><td><span class="nw">平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span><br><span class="nw">月曜日・</span><span class="nw">火曜日・</span><span class="nw">金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が</span><span class="nw">可能です。</span></td></tr>
-<tr><th scope="row">休業日</th><td><span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日</span></td></tr>
-</tbody>
-</table>
-<p class="note rc-hours-note"><span class="nw">ゴールデンウィーク・</span><span class="nw">夏季休業・</span><span class="nw">年末年始</span>の営業については、お電話で<span class="nw">お問い合わせ</span><span class="nw">ください。</span></p>
-</div>
-</div>
-</section>
+</div>
+</section>
+
 </main>
@@ -344,3 +322,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

