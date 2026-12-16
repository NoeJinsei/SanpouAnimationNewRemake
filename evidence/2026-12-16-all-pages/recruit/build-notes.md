# 採用情報・募集要項・採用エントリー: build notes (2026-12-16, draft4)

Built by `build.py` (this folder) into `shots/site-mock/draft4`: `recruit.html`, `recruit-requirements.html`,
`recruit-entry.html` only. No shared CSS, partial or other page was touched. The three pages as they were
before the build are kept in `check/base/`; `build.py` always builds from that copy, so it can be re-run.
Every replacement is an exact match that must be found exactly once (twice for rq-05, which is in both tables).
Line endings stay CRLF like the rest of the site.

## Rows

**Built (21 of 24):** recruit-01 to recruit-16, recruit-requirements-01, -02, -03, -05, recruit-entry-01.
recruit-03 to -07 are the texts inside recruit-08's list, so they were built by putting recruit-08's whole
`<ol class="points">` in place (order 日帰り → 未経験 → 無理なく → 資格取得支援, with the accepted texts and
break guards of 03-07). rows.json now has `"built": true` on each.

**Not built (3), all `status: rejected` by the verifier, so there is no `final` to build:**
- recruit-17 (English eyebrows Flow / Entry) and recruit-requirements-06 (Entry): part of the open site-wide
  decision on English eyebrow labels; not to be done page by page.
- recruit-requirements-04 (drop the visit line from the 応募方法 rows): the sentence is the company's own
  returned text (t31).

## One markup fix beyond the rows

wraps.mjs on the first build showed recruit-02 at 390 px as 「当社は、 / 32台の自社車両を持つ運送・倉庫会社です。…」:
`text-wrap: pretty` left 「当社は、」 alone on the first line. The words are unchanged; the guards are now
`<span class="nw">当社は、32台の</span><span class="nw">自社車両を持つ</span>…`, which reads
「当社は、32台の / 自社車両を持つ運送・倉庫会社です。 / 板橋・志木・入間の3拠点で、 / 約35名が働いています。」.
(`WRAP_FIX` in build.py.)

## Checks

- **Line breaks** (`check/after-wraps.json`, result `check/after-wraps.txt`): every changed text at 390 and
  1440 px. No word split, no line starting with a particle, no 1-3 character line. Overflow 0 px and console
  errors 0 on all three pages at both widths.
- **Links** (`check/links.py`, result `check/links.txt`): 76 / 71 / 65 local links on the three pages; every
  file exists in draft4 and every `#anchor` is an id in its page (`#job=…` is read by `form.js`, not an id).
  The new ones: `network.html` (related card), `network.html#bases` (勤務地, both tables),
  `recruit-requirements.html#driver` / `#warehouse` (entry link cards). No id was removed from these pages.
- **Screenshots:** `after/` (desktop 1440 and phone 390, cut into pieces), beside `before/`.
- The hidden slot of recruit-15 has `hidden` and `data-pending`; the site's `[hidden] { display: none !important; }`
  keeps it off the screen (not in the screenshots).

## For the integration task (not done here; the site's docs are read only)

- CLIENT-QUESTIONS D-8 quotes the old POINT 02 sentence (recruit-04) and B-6 quotes the 案6 仕事内容 text with
  the vehicle list (recruit-10, rq-03, entry-01): update both quotes so the company approves the text it will see.
- CLIENT-QUESTIONS A-4 says no place is reserved for the applicants' harassment window: recruit-15 reserves one.
- CSS left unused: `.rec-up-lic` (recruit-11), `.rec-entry-cards` / `.rec-card-credit` (recruit-entry-01).
- Proposals to the company in one message (needs_company_ok): recruit-02, -04, -06/-07.

## Diffs, current → draft4 (lines only)

The footer's 「よくあるご質問」 link (`reasons.html#faq` → `business.html#faq`) is draft 3's FAQ move, which was
already in draft4 before this build.

### recruit.html

```diff
--- current/recruit.html
+++ draft4/recruit.html
@@ -122 +122 @@
-<p class="page-head-lead">ドライバー職と倉庫スタッフを募集しています。地元で長く働きたい方、地域の物流を一緒に支えてくださる方を<span class="nw">お待ちしています。</span></p>
+<p class="page-head-lead"><span class="nw">軽1BOXから</span><span class="nw">大型ウイング車までの</span><span class="nw">ドライバー職と、</span><span class="nw">倉庫スタッフを</span><span class="nw">募集しています。</span></p>
@@ -141 +141 @@
-<p class="sec-lead">当社が何より大切にしているのは<span class="nw">「人」です。</span><span class="nw">社員が</span>安心して長く働ける<span class="nw">環境づくりに、</span>会社として<span class="nw">取り組んでいます。</span></p>
+<p class="sec-lead"><span class="nw">当社は、32台の</span><span class="nw">自社車両を持つ</span><span class="nw">運送・倉庫会社です。</span><span class="nw">板橋・志木・入間の</span><span class="nw">3拠点で、</span><span class="nw">約35名が</span><span class="nw">働いています。</span></p>
@@ -148,2 +148,2 @@
-<h3 class="point-title">未経験の方・<span class="nw">中途入社の方も歓迎</span></h3>
-<p class="point-text">当社には、運送業未経験で入社し、現在活躍している社員もいます。入社後は先輩ドライバーによる同乗研修で、配送ルートや荷物の扱い方を一から丁寧にお教えします。年齢や経歴、性別にかかわらず、「まじめに続けたい」という気持ちを大切に<span class="nw">しています。</span></p>
+<h3 class="point-title">日帰り中心で、<span class="nw">生活リズムを保てる運行</span></h3>
+<p class="point-text">当社の配送は<span class="nw">関東1都6県が</span><span class="nw">中心で、</span><span class="nw">日帰りの運行が</span><span class="nw">基本です。</span><span class="nw">業務を終えたら</span><span class="nw">自宅に帰れるので、</span><span class="nw">家族や趣味の時間も</span><span class="nw">確保しやすく</span><span class="nw">なります。</span><span class="nw">地元で腰を据えて</span><span class="nw">働きたい方に</span><span class="nw">向いています。</span></p>
@@ -153,2 +153,2 @@
-<h3 class="point-title">無理なく、<span class="nw">長く働ける職場</span></h3>
-<p class="point-text">入社した方に長く働き続けていただけるよう、無理のない運行計画、相談しやすい人間関係、公正な評価を大切にしています。<span class="nw">10年</span>、<span class="nw">20年</span>と勤続している社員も在籍しており、これからも働きやすい職場づくりを<span class="nw">続けていきます。</span></p>
+<h3 class="point-title">未経験の方・<span class="nw">中途入社の方も歓迎</span></h3>
+<p class="point-text">当社には、<span class="nw">運送業未経験で</span><span class="nw">入社し、</span><span class="nw">現在活躍している</span><span class="nw">社員もいます。</span><span class="nw">入社後は</span><span class="nw">先輩ドライバーによる</span><span class="nw">同乗研修で、</span><span class="nw">配送ルートや</span><span class="nw">荷物の扱い方を</span><span class="nw">一から丁寧に</span><span class="nw">お教えします。</span><span class="nw">年齢や経歴、</span><span class="nw">性別にかかわらず、</span><span class="nw">「まじめに続けたい」</span><span class="nw">という気持ちを</span><span class="nw">大切にしています。</span></p>
@@ -158,2 +158,2 @@
-<h3 class="point-title">日帰り中心で、<span class="nw">生活リズムを保てる運行</span></h3>
-<p class="point-text">当社の配送は<span class="nw">関東1都6県</span>が中心で、日帰りの運行が基本です。業務を終えたら自宅に帰れるので、家族や趣味の時間も確保しやすくなります。地元で腰を据えて働きたい方に<span class="nw">向いています。</span></p>
+<h3 class="point-title">無理なく、<span class="nw">長く働ける職場</span></h3>
+<p class="point-text"><span class="nw">無理のない</span><span class="nw">運行計画を</span><span class="nw">組んでいます。</span><span class="nw">10年、20年と</span><span class="nw">勤続している</span><span class="nw">社員もいます。</span></p>
@@ -163,2 +163,2 @@
-<h3 class="point-title">研修と資格取得支援で<span class="nw">ステップアップ</span></h3>
-<p class="point-text">入社後は同乗研修から始め、無理のないペースで独り立ちを目指していただけます。中型・大型免許やフォークリフト運転技能講習など、業務に必要な資格は、資格取得支援制度を利用して<span class="nw">取得できます。</span></p>
+<h3 class="point-title">資格取得支援で<span class="nw">ステップアップ</span></h3>
+<p class="point-text"><span class="nw">中型・大型免許や</span><span class="nw">フォークリフト</span><span class="nw">運転技能講習など、</span><span class="nw">業務に必要な資格は、</span><span class="nw">資格取得支援制度を</span><span class="nw">利用して</span><span class="nw">取得できます。</span></p>
@@ -190 +190 @@
-<div data-draft="案6 募集要項の追加項目（仕事内容）"><dt>仕事内容</dt><dd><span class="nw">軽1BOX・</span><span class="nw">2t・</span><span class="nw">4t・</span><span class="nw">大型ウイング車</span><span class="nw">による、</span><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span></dd></div>
+<div data-draft="案6 募集要項の追加項目（仕事内容）"><dt>仕事内容</dt><dd><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span></dd></div>
@@ -208 +208 @@
-<li><span>経験を積みながら<span class="nw">大型車へ</span></span></li>
+<li><span>免許を取得して<span class="nw">大型車へ</span></span></li>
@@ -210,4 +209,0 @@
-<dl class="rec-up-lic">
-<div><dt>応募に必要な免許</dt><dd><span class="nw">普通自動車</span><span class="nw">免許（AT限定可）</span></dd></div>
-<div><dt>免許・資格の取得</dt><dd>中型・大型免許や<span class="nw">フォークリフト</span><span class="nw">運転技能講習など、</span>業務に必要な資格は、資格取得支援制度を利用して<span class="nw">取得できます。</span></dd></div>
-</dl>
@@ -226 +222 @@
-<div><dt>応募資格</dt><dd>資格・<span class="nw">経験不問（未経験歓迎）</span></dd></div>
+<div><dt>応募資格</dt><dd>資格・<span class="nw">経験不問（未経験・</span><span class="nw">中途歓迎）</span></dd></div>
@@ -243 +238,0 @@
-<p class="sec-lead">エントリーフォーム、<span class="nw">または</span><span class="nw">お電話で</span><span class="nw">ご応募ください。</span>担当者より<span class="nw">面接日程を</span><span class="nw">ご案内します。</span></p>
@@ -256,0 +252,4 @@
+<div class="note-box rec-flow-note" hidden data-pending="応募者からの相談窓口（CLIENT-QUESTIONS A-4 3）">
+<p class="note-title">応募者の方からのハラスメント相談窓口</p>
+<p>要入力：担当部署・担当者・電話番号・受付時間</p>
+</div>
@@ -265 +264 @@
-<p class="sec-lead">フォームまたはお電話で<span class="nw">受け付けています。</span><span class="nw">応募するか</span><span class="nw">迷っている方、</span>職場を見学してみたい方からのご連絡も<span class="nw">お待ちしています。</span></p>
+<p class="sec-lead"><span class="nw">フォームまたは</span><span class="nw">お電話で</span><span class="nw">受け付けています。</span><span class="nw">応募するか</span><span class="nw">迷っている方からの</span><span class="nw">ご連絡も</span><span class="nw">お待ちしています。</span></p>
@@ -281 +280 @@
-<section class="section band" id="related" aria-labelledby="related-title">
+<section class="section" id="related" aria-labelledby="related-title">
@@ -287,0 +287 @@
+<li><a class="link-card" href="network.html"><span class="link-card-title">拠点・配送エリア</span><span class="link-card-text"><span class="nw">3拠点の所在地と、</span><span class="nw">配送対応エリアです。</span></span></a></li>
@@ -340 +340 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
```

### recruit-requirements.html

```diff
--- current/recruit-requirements.html
+++ draft4/recruit-requirements.html
@@ -16 +16 @@
-<meta name="description" content="有限会社三豊運輸の募集要項です。ドライバー職・倉庫スタッフそれぞれの仕事内容、雇用形態、給与、勤務時間、休日・休暇、勤務地、応募資格、待遇・福利厚生、応募方法をご案内します。">
+<meta name="description" content="有限会社三豊運輸の募集要項です。ドライバー職・倉庫スタッフそれぞれの仕事内容、給与・勤務時間・休日などの条件と、応募方法をご案内します。">
@@ -122 +122 @@
-<p class="page-head-lead">ドライバー職・倉庫スタッフを募集しています。</p>
+<p class="page-head-lead"><span class="nw">ドライバー職・</span><span class="nw">倉庫スタッフの</span><span class="nw">仕事内容と、</span><span class="nw">給与・勤務時間・</span><span class="nw">休日などの</span><span class="nw">条件です。</span></p>
@@ -150 +150 @@
-<tr data-draft="案6 募集要項の追加項目（仕事内容）"><th scope="row">仕事内容</th><td><p><span class="nw">軽1BOX・</span><span class="nw">2t・</span><span class="nw">4t・</span><span class="nw">大型ウイング車</span><span class="nw">による、</span><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span></p></td></tr>
+<tr data-draft="案6 募集要項の追加項目（仕事内容）"><th scope="row">仕事内容</th><td><p><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span></p></td></tr>
@@ -158 +158 @@
-<tr><th scope="row">勤務地</th><td><ul class="ledger-list"><li><span class="nw">本社（東京都</span><span class="nw">板橋区）</span></li><li><span class="nw">志木営業所（埼玉県</span><span class="nw">志木市）</span></li><li><span class="nw">入間営業所（埼玉県</span><span class="nw">入間市）</span></li></ul><p class="note">※希望・適性を考慮のうえ<span class="nw">決定します</span></p></td></tr>
+<tr><th scope="row">勤務地</th><td><ul class="ledger-list"><li><span class="nw">本社（東京都</span><span class="nw">板橋区）</span></li><li><span class="nw">志木営業所（埼玉県</span><span class="nw">志木市）</span></li><li><span class="nw">入間営業所（埼玉県</span><span class="nw">入間市）</span></li></ul><p class="note">※希望・適性を考慮のうえ<span class="nw">決定します</span></p><p><a class="link-arrow" href="network.html#bases">各拠点の所在地</a></p></td></tr>
@@ -192 +192 @@
-<tr><th scope="row">勤務地</th><td><ul class="ledger-list"><li><span class="nw">本社（東京都</span><span class="nw">板橋区）</span></li><li><span class="nw">志木営業所（埼玉県</span><span class="nw">志木市）</span></li><li><span class="nw">入間営業所（埼玉県</span><span class="nw">入間市）</span></li></ul><p class="note">※希望・適性を考慮のうえ<span class="nw">決定します</span></p></td></tr>
+<tr><th scope="row">勤務地</th><td><ul class="ledger-list"><li><span class="nw">本社（東京都</span><span class="nw">板橋区）</span></li><li><span class="nw">志木営業所（埼玉県</span><span class="nw">志木市）</span></li><li><span class="nw">入間営業所（埼玉県</span><span class="nw">入間市）</span></li></ul><p class="note">※希望・適性を考慮のうえ<span class="nw">決定します</span></p><p><a class="link-arrow" href="network.html#bases">各拠点の所在地</a></p></td></tr>
@@ -271 +271 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
```

### recruit-entry.html

```diff
--- current/recruit-entry.html
+++ draft4/recruit-entry.html
@@ -321 +321 @@
-<div class="container">
+<div class="container split split-4-8">
@@ -326,13 +326,3 @@
-<ul class="grid-2 rec-entry-cards">
-<li class="svc-card">
-<figure class="svc-pic"><img src="assets/img/nerima-ic-960.jpg" srcset="assets/img/nerima-ic-480.jpg 480w, assets/img/nerima-ic-960.jpg 960w, assets/img/nerima-ic-1200.jpg 1200w, assets/img/nerima-ic-1600.jpg 1600w" sizes="(min-width: 1248px) 588px, (min-width: 768px) 48vw, calc(100vw - 32px)" width="960" height="720" alt="" loading="lazy" decoding="async"><figcaption class="rec-card-credit">関越自動車道 <span class="nw">練馬ICの入口（東京都</span><span class="nw">練馬区）</span><span class="credits">写真：Asanagi（CC0／<span lang="en">Wikimedia Commons</span>）</span></figcaption></figure>
-<h3 class="card-title">ドライバー職</h3>
-<p class="card-text" data-draft="案6 募集要項の追加項目（仕事内容）"><span class="nw">軽1BOX・</span><span class="nw">2t・</span><span class="nw">4t・</span><span class="nw">大型ウイング車</span><span class="nw">による、</span><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span></p>
-<a class="link-arrow card-link" href="recruit-requirements.html#driver">ドライバー職の募集要項</a>
-</li>
-<li class="svc-card">
-<figure class="svc-pic"><img src="assets/img/art-processing-960.jpg" srcset="assets/img/art-processing-480.jpg 480w, assets/img/art-processing-960.jpg 960w, assets/img/art-processing-1200.jpg 1200w" sizes="(min-width: 1248px) 588px, (min-width: 768px) 48vw, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption class="rec-card-credit">倉庫の搬入口に置かれた荷物と三豊運輸の<span class="nw">トラック（イラスト）</span></figcaption></figure>
-<h3 class="card-title">倉庫スタッフ</h3>
-<p class="card-text" data-draft="案6 募集要項の追加項目（仕事内容）"><span class="nw">入出庫・</span><span class="nw">ピッキング・</span><span class="nw">検品・</span><span class="nw">梱包・</span><span class="nw">ラベル貼付・</span><span class="nw">セット組み</span><span class="nw">などの</span><span class="nw">倉庫内作業</span></p>
-<a class="link-arrow card-link" href="recruit-requirements.html#warehouse">倉庫スタッフの募集要項</a>
-</li>
+<ul class="link-cards">
+<li><a class="link-card" href="recruit-requirements.html#driver"><span class="link-card-title">ドライバー職の募集要項</span><span class="link-card-text" data-draft="案6 募集要項の追加項目（仕事内容）"><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span></span></a></li>
+<li><a class="link-card" href="recruit-requirements.html#warehouse"><span class="link-card-title">倉庫スタッフの募集要項</span><span class="link-card-text" data-draft="案6 募集要項の追加項目（仕事内容）"><span class="nw">入出庫・</span><span class="nw">ピッキング・</span><span class="nw">検品・</span><span class="nw">梱包・</span><span class="nw">ラベル貼付・</span><span class="nw">セット組み</span><span class="nw">などの</span><span class="nw">倉庫内作業</span></span></a></li>
@@ -389 +379 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
```

## 2026-12-17: the owner's picks from alternatives.md (lead A, POINT 01 A, 02 A, 03 A, 04 B)

- Built word for word in `shots/site-mock/draft4/recruit.html` by `shots/copy/apply_recruit_alt.py`; rows
  `recruit-alt-01..05` in `rows.json` (`check/alt_rows.py`; the rows they replace carry `superseded_by`). POINT order kept
  (日帰り first). Every changed sentence has `<span class="nw">` guards; 「まじめに続けたい」という気持ちを is now one guard
  (it started a line with と at both widths).
- Wraps (`check/alt-wraps.txt`, 390 and 1440): no word split, no line starting with a particle, no 1-3 character last
  line, overflow 0 px, console errors 0. Links (`check/links.py`): 0 problems. Shots retaken in `after/`.
- Lines elsewhere that repeat a changed one, left as they are (none contradicts the page): the meta description
  (ドライバー職（軽1BOX〜大型ウイング）と倉庫スタッフを募集…未経験の方・中途入社の方も歓迎します。), og:description, the 募集職種
  lead (…とも正社員の募集です。, now said twice with the new lead), and the recruit band of index.html (未経験の方、中途入社の方も
  歓迎します。ドライバー職は日帰りの運行が基本で、…). COPY-STYLE §7 would have the meta description follow the lead: the owner's call.
- Added to the company proposal (`../proposal/`), replacing the earlier items for the same lines.

```diff
--- draft4/recruit.html (before the picks)
+++ draft4/recruit.html
@@ -123 +123 @@
-<p class="page-head-lead"><span class="nw">軽1BOXから</span><span class="nw">大型ウイング車までの</span><span class="nw">ドライバー職と、</span><span class="nw">倉庫スタッフを</span><span class="nw">募集しています。</span></p>
+<p class="page-head-lead"><span class="nw">ドライバー職と</span><span class="nw">倉庫スタッフを、</span><span class="nw">正社員で</span><span class="nw">募集しています。</span></p>
@@ -149,2 +149,2 @@
-<h3 class="point-title">日帰り中心で、<span class="nw">生活リズムを保てる運行</span></h3>
-<p class="point-text">当社の配送は<span class="nw">関東1都6県が</span><span class="nw">中心で、</span><span class="nw">日帰りの運行が</span><span class="nw">基本です。</span><span class="nw">業務を終えたら</span><span class="nw">自宅に帰れるので、</span><span class="nw">家族や趣味の時間も</span><span class="nw">確保しやすく</span><span class="nw">なります。</span><span class="nw">地元で腰を据えて</span><span class="nw">働きたい方に</span><span class="nw">向いています。</span></p>
+<h3 class="point-title"><span class="nw">仕事を終えたら、</span><span class="nw">自宅に帰れる働き方</span></h3>
+<p class="point-text"><span class="nw">ドライバー職の</span><span class="nw">運行は</span><span class="nw">関東1都6県が</span><span class="nw">中心で、</span><span class="nw">日帰りが</span><span class="nw">基本です。</span><span class="nw">家族や趣味の時間も</span><span class="nw">確保しやすく</span><span class="nw">なります。</span><span class="nw">地元で腰を据えて</span><span class="nw">働きたい方に</span><span class="nw">向いています。</span></p>
@@ -154,2 +154,2 @@
-<h3 class="point-title">未経験の方・<span class="nw">中途入社の方も歓迎</span></h3>
-<p class="point-text">当社には、<span class="nw">運送業未経験で</span><span class="nw">入社し、</span><span class="nw">現在活躍している</span><span class="nw">社員もいます。</span><span class="nw">入社後は</span><span class="nw">先輩ドライバーによる</span><span class="nw">同乗研修で、</span><span class="nw">配送ルートや</span><span class="nw">荷物の扱い方を</span><span class="nw">一から丁寧に</span><span class="nw">お教えします。</span><span class="nw">年齢や経歴、</span><span class="nw">性別にかかわらず、</span><span class="nw">「まじめに続けたい」</span><span class="nw">という気持ちを</span><span class="nw">大切にしています。</span></p>
+<h3 class="point-title"><span class="nw">未経験の方も、</span><span class="nw">経験のある方も歓迎</span></h3>
+<p class="point-text"><span class="nw">ドライバー職・</span><span class="nw">倉庫スタッフとも、</span><span class="nw">未経験の方と</span><span class="nw">中途入社の方を</span><span class="nw">歓迎しています。</span><span class="nw">運送業未経験で</span><span class="nw">入社し、</span><span class="nw">現在活躍している</span><span class="nw">社員もいます。</span><span class="nw">ドライバー職の方には、</span><span class="nw">入社後、</span><span class="nw">先輩ドライバーによる</span><span class="nw">同乗研修で、</span><span class="nw">配送ルートや</span><span class="nw">荷物の扱い方を</span><span class="nw">一から丁寧に</span><span class="nw">お教えします。</span><span class="nw">年齢や経歴、</span><span class="nw">性別にかかわらず、</span><span class="nw">「まじめに続けたい」という気持ちを</span><span class="nw">大切にしています。</span></p>
@@ -160 +160 @@
-<p class="point-text"><span class="nw">無理のない</span><span class="nw">運行計画を</span><span class="nw">組んでいます。</span><span class="nw">10年、20年と</span><span class="nw">勤続している</span><span class="nw">社員もいます。</span></p>
+<p class="point-text"><span class="nw">10年、20年と</span><span class="nw">勤続している</span><span class="nw">社員もいます。</span><span class="nw">ドライバー職の</span><span class="nw">運行は、</span><span class="nw">無理のない計画で</span><span class="nw">組んでいます。</span></p>
@@ -164 +164 @@
-<h3 class="point-title">資格取得支援で<span class="nw">ステップアップ</span></h3>
+<h3 class="point-title"><span class="nw">大型免許も</span><span class="nw">フォークリフトも、</span><span class="nw">取得を支援</span></h3>
```
