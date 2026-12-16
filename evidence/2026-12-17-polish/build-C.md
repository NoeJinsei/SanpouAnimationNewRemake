# build-C

Script: `evidence/2026-12-17-polish/build-C.py`.

## Built
- P-13, news-20260620: the notice opens with 「誠に勝手ながら、」 and a second sentence says that enquiries received during the closure are answered from 8月17日（月）. Text is exactly the `final` of accepted.json, with `<span class="nw">` guards.

## Not built
- Nothing. Pages news, news-20260401, news-20260515, 404, privacy, sitepolicy, terms and sitemap had no builder-C entry and are unchanged (confirmed by diff).
- P-13 needs the company's OK (`needs_company_ok`). The 志木 warehouse closure dates are also still to be asked.

## Checks
wraps.mjs draft5 (news-20260620): no split words, no line starting with a particle, no 1-3 character last line, overflow 0, console errors 0. At 390 px: 3 lines and 2 lines. At 1440 px: 2 lines and 1 line. All .html links on the page resolve.

## Diff (news-20260620.html, draft4 vs draft5)
```diff
--- site-mock/draft4/news-20260620.html	2026-12-16 21:37:08.232961800 +0900
+++ site-mock/draft5/news-20260620.html	2026-12-17 00:47:17.558702600 +0900
@@ -134,7 +134,8 @@
 <h1 class="ns-art-title" id="news-title">夏季休業の<span class="nw">ご案内（8月13日〜16日）</span></h1>
 </header>
 <div class="ns-art-body">
-<p><span class="nw">2026年8月13日（木）</span>から<span class="nw">8月16日（日）</span>まで、夏季休業とさせて<span class="nw">いただきます。</span></p>
+<p><span class="nw">誠に勝手ながら、</span><span class="nw">2026年8月13日（木）</span>から<span class="nw">8月16日（日）</span>まで、<span class="nw">夏季休業と</span><span class="nw">させていただきます。</span></p>
+<p><span class="nw">休業期間中に</span><span class="nw">いただいた</span><span class="nw">お問い合わせには、</span><span class="nw">8月17日（月）以降、</span><span class="nw">順次</span><span class="nw">対応いたします。</span></p>
 </div>
 <aside class="ns-related" aria-labelledby="related-title">
 <h2 class="ns-related-title" id="related-title">関連ページ</h2>
```
