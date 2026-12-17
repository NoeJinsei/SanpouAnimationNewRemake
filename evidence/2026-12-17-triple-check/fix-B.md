# fix-B: builder B, draft5 -> draft6

All 10 confirmed entries with builder B applied by fix-B.py (exact-string replaces, each asserted to match the expected count). Nothing skipped.

| id | page | fix |
|---|---|---|
| consistency-01 | recruit-entry | phone bar replaced by the recruiting bar, byte for byte from recruit.html (採用エントリー, href recruit-entry.html#form-area) |
| consistency-10+design-04 | news-20260401 | applicants band link back to 採用情報を見る -> recruit.html |
| design-11a | terms | th 倉庫の種類 wrapped in nw |
| design-10 | recruit | 要普通自動車免許 / （AT限定可）／ guards moved |
| design-13 | sitepolicy | 撮影：M yanagisawa（2014年） in one nw |
| proof-09b | recruit-requirements | both 応募方法 cells: で moved into the preceding nw |
| proof-09c | terms | 運輸省告示第575号、 one nw |
| proof-03 | recruit-entry | フォークリフト / （技能講習修了） guards |
| consistency-03 | sitemap | 関東1都6県と / 新潟県新潟市方面の (dot removed, と added) |
| facts-01 | recruit-entry | driver card title carries 軽1BOX／2t／4t／大型ウイング; card text unchanged |

## Checks (chk-B.cjs, wr-B.json, wraps.mjs draft6)
- 11 pages at 320, 390, 1440: sideways overflow 0, console errors 0.
- Changed texts: no split word, no particle-start line, no 1-3 char last line. Examples: recruit 390 first line 要普通自動車免許（AT限定可）／; recruit-requirements 1440 line ends ...17:00）でご応募ください。; terms 1440 （平成2年運輸省告示第575号、 intact; sitepolicy one line at 390/1440; entry card title 3 lines at 320 ending 募集要項, 1 line at 390 and 1440; 禁止 none.
- Phone bar: recruit, recruit-requirements, recruit-entry, news-20260401 = 電話・採用エントリー; the other pages 電話・お問い合わせ.
- Links: every internal file and #id target exists on the 11 pages and the 404 (the only hits of the quick script were ?job= query links, which exist).
- Not touched: 404 and privacy, news, news-20260515, news-20260620 had no entries.
- Observation, not changed (not in confirmed.json): terms 1440 breaks 「国土交通省告示 | 第193号」 inside the same citation; harmless, same pattern as the fixed one.

## Diffs draft5 vs draft6 (builder B pages only; long lines shortened)
```diff
--- recruit (draft5)
+++ recruit (draft6)
@@ -195 +195 @@
-<div><dt>応募資格</dt><dd><span class="nw">要普通自動車</span><span class="nw">免許（AT限定可）／</span><span class="nw">中型・大型免許</span><span class="nw">歓迎（取得支援あり）</span><span class="note" data-draft="案6 募集要項の追加項目（免許の注記）">※<span class="nw">2017年（平成29年）</span><span class="nw">3月12日以降に</span><span class="nw">取得した</span><span class="nw">普通免許で</span><span class="nw">運転できるのは、</spa...
+<div><dt>応募資格</dt><dd><span class="nw">要普通自動車免許</span><span class="nw">（AT限定可）／</span><span class="nw">中型・大型免許</span><span class="nw">歓迎（取得支援あり）</span><span class="note" data-draft="案6 募集要項の追加項目（免許の注記）">※<span class="nw">2017年（平成29年）</span><span class="nw">3月12日以降に</span><span class="nw">取得した</span><span class="nw">普通免許で</span><span class="nw">運転できるのは、</spa...
--- recruit-requirements (draft5)
+++ recruit-requirements (draft6)
@@ -164 +164 @@
-<tr><th scope="row">応募方法</th><td><p><span class="nw">エントリーフォーム、</span><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）</span>で<span class="nw">ご応募ください。</span><span class="nw">担当者より</span><span class="nw">面接日程を</span><span class="nw">ご案内します。</span><span class="nw">職場見学だけの</s...
+<tr><th scope="row">応募方法</th><td><p><span class="nw">エントリーフォーム、</span><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募ください。</span><span class="nw">担当者より</span><span class="nw">面接日程を</span><span class="nw">ご案内します。</span><span class="nw">職場見学だけの</s...
@@ -198 +198 @@
-<tr><th scope="row">応募方法</th><td><p><span class="nw">エントリーフォーム、</span><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）</span>で<span class="nw">ご応募ください。</span><span class="nw">担当者より</span><span class="nw">面接日程を</span><span class="nw">ご案内します。</span><span class="nw">職場見学だけの</s...
+<tr><th scope="row">応募方法</th><td><p><span class="nw">エントリーフォーム、</span><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募ください。</span><span class="nw">担当者より</span><span class="nw">面接日程を</span><span class="nw">ご案内します。</span><span class="nw">職場見学だけの</s...
--- recruit-entry (draft5)
+++ recruit-entry (draft6)
@@ -231 +231 @@
-<label class="form-choice" for="f-license-5"><input type="checkbox" id="f-license-5" name="license[]" value="フォークリフト" aria-describedby="e-license"><span><span class="nw">フォークリフト（技能</span><span class="nw">講習修了）</span></span></label>
+<label class="form-choice" for="f-license-5"><input type="checkbox" id="f-license-5" name="license[]" value="フォークリフト" aria-describedby="e-license"><span><span class="nw">フォークリフト</span><span class="nw">（技能講習修了）</span></span></label>
@@ -329 +329 @@
-<li><a class="link-card" href="recruit-requirements.html#driver"><span class="link-card-title">ドライバー職の募集要項</span><span class="link-card-text" data-draft="案6 募集要項の追加項目（仕事内容）"><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span></span></a></li>
+<li><a class="link-card" href="recruit-requirements.html#driver"><span class="link-card-title"><span class="nw">ドライバー職</span><span class="nw">（軽1BOX／2t／</span><span class="nw">4t／大型ウイング）の</span><span class="nw">募集要項</span></span><span class="link-card-text" data-draft="案6 募集要項の追加項目（仕事内容）"><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span cl...
@@ -400,2 +400,2 @@
-<!-- shared:mobile-bar -->
-<nav class="mobile-bar" id="mobileBar" aria-label="電話・お問い合わせ">
+<!-- shared:mobile-bar-recruit -->
+<nav class="mobile-bar" id="mobileBar" aria-label="電話・採用エントリー">
@@ -403 +403 @@
-<a class="mb-form" href="contact.html#form"><svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M3.75 5.75h16.5v12.5H3.75Z"/><path d="m3.75 6.5 8.25 6.75 8.25-6.75"/></svg><span>お問い合わせ</span></a>
+<a class="mb-form" href="recruit-entry.html#form-area"><svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M3.75 5.75h16.5v12.5H3.75Z"/><path d="m3.75 6.5 8.25 6.75 8.25-6.75"/></svg><span>採用エントリー</span></a>
@@ -405 +405 @@
-<!-- /shared:mobile-bar -->
+<!-- /shared:mobile-bar-recruit -->
--- news-20260401 (draft5)
+++ news-20260401 (draft6)
@@ -189 +189 @@
-<a class="link-arrow link-on-dark" href="business.html#faq"><span class="nw">よくあるご質問</span></a>
+<a class="link-arrow link-on-dark" href="recruit.html"><span class="nw">採用情報を見る</span></a>
--- terms (draft5)
+++ terms (draft6)
@@ -147 +147 @@
-<tr data-draft="案2 運送約款（標準貨物自動車運送約款の使用）"><th scope="row">運送約款</th><td><p><span class="nw">当社は、</span><span class="nw">国土交通大臣が</span><span class="nw">定める</span><span class="nw">標準貨物自動車運送約款</span><span class="nw">（平成2年</span><span class="nw">運輸省告示</span><span class="nw">第575号、</span><span class="nw">最終改正</span> <span class="nw">令和7年</span><span class="nw">国土交...
+<tr data-draft="案2 運送約款（標準貨物自動車運送約款の使用）"><th scope="row">運送約款</th><td><p><span class="nw">当社は、</span><span class="nw">国土交通大臣が</span><span class="nw">定める</span><span class="nw">標準貨物自動車運送約款</span><span class="nw">（平成2年</span><span class="nw">運輸省告示第575号、</span><span class="nw">最終改正</span> <span class="nw">令和7年</span><span class="nw">国土交通省告示</span><span class="...
@@ -169 +169 @@
-<tr><th scope="row">倉庫の種類</th><td data-pending-fallback="倉庫の種類"><span class="nw">事業所ごとの</span><span class="nw">倉庫の種類は、</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご案内しています。</span></td></tr>
+<tr><th scope="row"><span class="nw">倉庫の種類</span></th><td data-pending-fallback="倉庫の種類"><span class="nw">事業所ごとの</span><span class="nw">倉庫の種類は、</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご案内しています。</span></td></tr>
--- sitepolicy (draft5)
+++ sitepolicy (draft6)
@@ -159 +159 @@
-<p class="credits">撮影：<span lang="en">M</span> <span class="nw"><span lang="en">yanagisawa</span>（2014年）</span></p>
+<p class="credits">撮影：<span class="nw"><span lang="en">M yanagisawa</span>（2014年）</span></p>
--- sitemap (draft5)
+++ sitemap (draft6)
@@ -179 +179 @@
-<p class="lg-sm-desc">板橋・志木・入間の<span class="nw">3拠点</span>と、<span class="nw">関東1都6県</span>・<span class="nw">新潟県新潟市方面</span>の<span class="nw">配送対応エリアです。</span></p>
+<p class="lg-sm-desc">板橋・志木・入間の<span class="nw">3拠点</span>と、<span class="nw">関東1都6県と</span><span class="nw">新潟県新潟市方面の</span><span class="nw">配送対応エリアです。</span></p>
```
