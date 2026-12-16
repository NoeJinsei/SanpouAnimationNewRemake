# build-A: draft4 -> draft5 (index, reasons, business, company)

Script: `evidence/2026-12-17-polish/build-A.py` (reads accepted.json entries with builder A, asserts each "now" string appears exactly once, replaces it).

## Built (8 of 8)
- P-01 reasons: POINT 02 body paragraph, new wording and guards (needs company OK; fallback in accepted.json).
- P-02 index: Point 02 body, 急な増便 -> 増便, with guards (needs company OK).
- P-03 reasons: check-list first item 軽1BOX〜13t車の32台を自社保有.
- P-04 business: FAQ 見積もり answer, plan-sentence dropped, 「にて」->「で」, guards.
- P-05 business: warehouse paragraph, guards only.
- P-06 business: FAQ 少量, guards only.
- P-07 business: FAQ 対応エリア, guards only.
- P-08 company: two 2025年 rows merged into one; the 4月 paragraph carries the data-draft marker.

## Could not be built
Nothing. network, receiving and fleet had no builder-A entries, so they are unchanged (network and fleet identical to draft4; receiving not diffed, not touched).

## Checks
- wraps.mjs draft5 on every changed text at 390 and 1440: no split word, no line opening on a particle, no 1-3 character last line, overflow 0, console errors 0.
  (390 index 1st line breaks after 32台を; business 荷物の種類や量 answer 5 lines; all clean.)
- Links/anchors on the 7 pages: every internal link resolves; the only flags were `contact.html?type=...#form` links, a false positive of my path check (contact.html exists, #form id present on it).

## Diffs (draft4 vs draft5)
```diff
--- draft4/index.html	2026-12-16 21:37:08.230953400 +0900
+++ draft5/index.html	2026-12-17 00:47:17.886522500 +0900
@@ -206,7 +206,7 @@
 <li class="point">
 <p class="point-no" lang="en">Point <b>02</b></p>
 <h3 class="point-title"><span class="nw">32台</span>すべてが自社車両</h3>
-<p class="point-text"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで<span class="nw">32台</span>を自社で保有しています。繁忙期や急な増便にも、自社の車両とドライバーで<span class="nw">対応します。</span></p>
+<p class="point-text"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで<span class="nw">32台</span>を<span class="nw">自社で保有しています。</span><span class="nw">繁忙期の増便にも、</span><span class="nw">自社の車両と</span><span class="nw">ドライバーで</span><span class="nw">対応します。</span></p>
 <a class="link-arrow" href="fleet.html">車両・設備を見る</a>
 </li>
 <li class="point">
--- draft4/reasons.html	2026-12-16 21:37:08.233967100 +0900
+++ draft5/reasons.html	2026-12-17 00:47:17.891027300 +0900
@@ -150,7 +150,7 @@
 <div class="container">
 <div class="split split-6-6 is-middle rs-intro">
 <div class="sec-head">
-<h2 id="reasons-title">三豊運輸が選ばれる<span class="nw">4つの理由</span></h2>
+<h2 id="reasons-title">三豊運輸が選ばれる<span class="nw">4つの理由</span></h2>
 <p class="sec-lead">多くのお客様に、<span class="nw">長年にわたり</span>お取引を続けて<span class="nw">いただいております。</span></p>
 </div>
 <figure class="fig fig-3x2 rs-photo"><img src="assets/img/kanetsu-higashimatsuyama-960.jpg" srcset="assets/img/kanetsu-higashimatsuyama-480.jpg 480w, assets/img/kanetsu-higashimatsuyama-960.jpg 960w, assets/img/kanetsu-higashimatsuyama-1200.jpg 1200w, assets/img/kanetsu-higashimatsuyama-1600.jpg 1600w" sizes="(min-width: 1248px) 588px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="641" alt="" loading="lazy" decoding="async"><figcaption>新潟市方面への幹線輸送で利用する<span class="nw">関越自動車道（埼玉県</span><span class="nw">東松山市付近）</span><span class="credits">写真：M yanagisawa（CC0／<span lang="en">Wikimedia Commons</span>）</span></figcaption></figure>
@@ -178,9 +178,9 @@
 <p class="point-no" lang="en">Point <b>02</b></p>
 <h3 class="rs-title"><span class="nw">32台</span>すべてが<span class="nw">自社車両</span></h3>
 <div class="rs-body">
-<p><span class="nw">軽1BOX</span>から<span class="nw">13t</span>の大型ウイング車まで、<span class="nw">32台</span>すべてを自社で保有し、乗務するのも自社のドライバーです。繁忙期の増便にも、外部の傭車に頼らず自社の車両とドライバーで対応できるため、品質のばらつきを抑え、お約束した便を<span class="nw">お守りします。</span>パワーゲート付きの車両もご用意して<span class="nw">います。</span></p>
+<p><span class="nw">軽1BOX</span>から<span class="nw">13tの大型</span><span class="nw">ウイング車まで、</span><span class="nw">32台すべてを</span><span class="nw">自社で保有し、</span><span class="nw">自社のドライバーが</span><span class="nw">乗務しています。</span><span class="nw">繁忙期の増便にも、</span><span class="nw">傭車に頼らず</span><span class="nw">自社の車両と</span><span class="nw">ドライバーで</span><span class="nw">対応できるため、</span><span class="nw">品質のばらつきを</span><span class="nw">抑え、</span><span class="nw">お約束した便を</span><span class="nw">お守りします。</span></p>
 <ul class="info-checks">
-<li><span class="nw">軽1BOX〜13t車</span>まで<span class="nw">32台</span>を自社保有</li>
+<li><span class="nw">軽1BOX〜13t車の</span><span class="nw">32台を</span><span class="nw">自社保有</span></li>
 <li>パワーゲート付きの車両も<span class="nw">ご用意</span></li>
 </ul>
 <p class="rs-more"><a class="link-arrow" href="fleet.html">車両・設備を見る</a></p>
--- draft4/business.html	2026-12-16 21:37:08.230453200 +0900
+++ draft5/business.html	2026-12-17 00:47:17.908034500 +0900
@@ -131,7 +131,7 @@
 <li><a href="#warehouse">倉庫保管</a></li>
 <li><a href="#processing">流通加工</a></li>
 <li><a href="#threepl"><span class="nw">3PL</span></a></li>
-<li><a href="#flow">ご依頼の流れ</a></li>
+<li><a href="#flow">ご依頼の流れ</a></li>
 <li><a href="#faq">よくあるご質問</a></li>
 </ul>
 </nav>
@@ -177,7 +177,7 @@
 <figure class="fig fig-3x2 biz-svc-fig"><img src="assets/img/art-warehouse-960.jpg" srcset="assets/img/art-warehouse-480.jpg 480w, assets/img/art-warehouse-960.jpg 960w, assets/img/art-warehouse-1200.jpg 1200w" sizes="(min-width: 1248px) 588px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>倉庫の搬入口に着いた<span class="nw">トラック（イラスト）</span></figcaption></figure>
 <div class="biz-svc-body">
 <p>志木営業所を中心に、荷姿や出荷頻度に<span class="nw">合わせて</span><span class="nw">置き場所を決め、</span><span class="nw">お預かりした商品を</span><span class="nw">保管します。</span><span class="nw">在庫数の管理や</span><span class="nw">棚卸しも行います。</span></p>
-<p>どちらの倉庫も、平置き・ラックでの保管に対応しています。本社（板橋）の倉庫は小回りの利く立地で、頻繁に管理が必要な商品の保管にも<span class="nw">向いています。</span>志木営業所には<span class="nw">全長18m</span>の<span class="nw">トレーラーが</span><span class="nw">乗り入れ可能な</span><span class="nw">荷捌きヤード</span>があり、小口から大口まで、幅広い<span class="nw">荷量に</span><span class="nw">対応できます。</span></p>
+<p><span class="nw">どちらの倉庫も、</span><span class="nw">平置き・ラックでの</span><span class="nw">保管に</span><span class="nw">対応しています。</span><span class="nw">本社（板橋）の倉庫は</span><span class="nw">小回りの利く</span><span class="nw">立地で、</span><span class="nw">頻繁に管理が</span><span class="nw">必要な商品の</span><span class="nw">保管にも</span><span class="nw">向いています。</span><span class="nw">志木営業所には</span><span class="nw">全長18mの</span><span class="nw">トレーラーが</span><span class="nw">乗り入れ可能な</span><span class="nw">荷捌きヤードがあり、</span><span class="nw">小口から大口まで、</span><span class="nw">幅広い荷量に</span><span class="nw">対応できます。</span></p>
 <dl class="biz-spec">
 <div><dt>主な対応内容</dt><dd><ul class="biz-tags"><li>常温保管・長期保管</li><li>入出庫管理・棚卸し</li><li>在庫管理</li><li>ピッキング・仕分け</li></ul></dd></div>
 <div data-draft="案3 紙関連の事業（保管品）"><dt>主な保管品</dt><dd><ul class="biz-tags"><li>一般貨物</li><li>平判・巻取紙</li><li>原料</li><li>一時保管品など</li></ul></dd></div>
@@ -293,7 +293,7 @@
 </div>
 </div>
 </section>
-
+
 <section class="section" id="faq" aria-labelledby="faq-title">
 <div class="container split split-4-8">
 <div class="sec-head">
@@ -301,9 +301,9 @@
 <p class="sec-lead">このほかのご質問も、<span class="nw">お気軽に</span><span class="nw">お問い合わせください。</span></p>
 </div>
 <div class="faq">
-<details class="faq-item"><summary><span>少量の荷物でも<span class="nw">ご依頼いただけますか？</span></span></summary><div class="faq-answer"><div><p>はい、承ります。<span class="nw">軽1BOX</span>での小口配送から<span class="nw">13t車</span>での大口輸送まで、荷量に合わせた車両を<span class="nw">ご提案します。</span></p><p><a class="link-arrow" href="fleet.html">車両・設備を見る</a></p></div></div></details>
-<details class="faq-item"><summary>対応エリアはどこまでですか？</summary><div class="faq-answer"><div><p><span class="nw">関東1都6県</span>（<span class="nw">東京都・</span><span class="nw">埼玉県・</span><span class="nw">神奈川県・</span><span class="nw">千葉県・</span><span class="nw">茨城県・</span><span class="nw">栃木県・</span><span class="nw">群馬県</span>）と、新潟県新潟市方面に<span class="nw">対応しています。</span>エリア外への輸送についても、まずは<span class="nw">ご相談ください。</span></p><p><a class="link-arrow" href="network.html">拠点・配送エリアを見る</a></p></div></div></details>
-<details class="faq-item"><summary><span>お見積もりに<span class="nw">費用はかかりますか？</span></span></summary><div class="faq-answer"><div><p>お見積もりは無料です。荷物の種類や量、配送エリア、頻度などをお伺いしたうえで、輸送・保管の方法とあわせてお見積もりを<span class="nw">ご提示します。</span>お問い合わせフォームまたはお電話にて<span class="nw">ご相談ください。</span></p><p><a class="link-arrow" href="contact.html#form">お問い合わせフォームへ</a></p></div></div></details>
+<details class="faq-item"><summary><span>少量の荷物でも<span class="nw">ご依頼いただけますか？</span></span></summary><div class="faq-answer"><div><p>はい、承ります。<span class="nw">軽1BOXでの</span><span class="nw">小口配送から</span><span class="nw">13t車での</span><span class="nw">大口輸送まで、</span><span class="nw">荷量に合わせた</span><span class="nw">車両を</span><span class="nw">ご提案します。</span></p><p><a class="link-arrow" href="fleet.html">車両・設備を見る</a></p></div></div></details>
+<details class="faq-item"><summary>対応エリアはどこまでですか？</summary><div class="faq-answer"><div><p><span class="nw">関東1都6県</span>（<span class="nw">東京都・</span><span class="nw">埼玉県・</span><span class="nw">神奈川県・</span><span class="nw">千葉県・</span><span class="nw">茨城県・</span><span class="nw">栃木県・</span><span class="nw">群馬県</span>）と、<span class="nw">新潟県新潟市方面に</span><span class="nw">対応しています。</span><span class="nw">エリア外への</span><span class="nw">輸送についても、</span><span class="nw">まずは</span><span class="nw">ご相談ください。</span></p><p><a class="link-arrow" href="network.html">拠点・配送エリアを見る</a></p></div></div></details>
+<details class="faq-item"><summary><span>お見積もりに<span class="nw">費用はかかりますか？</span></span></summary><div class="faq-answer"><div><p>お見積もりは無料です。<span class="nw">荷物の種類や量、</span><span class="nw">配送エリア、</span><span class="nw">頻度などを</span><span class="nw">お伺いしたうえで</span><span class="nw">ご提示します。</span><span class="nw">お問い合わせフォーム</span><span class="nw">またはお電話で</span><span class="nw">ご相談ください。</span></p><p><a class="link-arrow" href="contact.html#form">お問い合わせフォームへ</a></p></div></div></details>
 </div>
 </div>
 </section>
--- draft4/company.html	2026-12-16 21:37:08.230453200 +0900
+++ draft5/company.html	2026-12-17 00:47:17.909034300 +0900
@@ -199,8 +199,7 @@
 <tr><th scope="row"><span class="co-y">2008年</span><span class="co-j">平成20年</span></th><td><p class="co-ev">志木営業所を開設</p><p><span class="nw">埼玉県志木市に</span><span class="nw">営業所を開設するとともに</span><span class="nw">倉庫業の登録を受け、</span><span class="nw">輸送に加えて</span><span class="nw">保管・流通加工へと</span><span class="nw">事業を</span><span class="nw">広げました。</span></p></td></tr>
 <tr><th scope="row"><span class="co-y">2012年</span><span class="co-j">平成24年</span></th><td><p class="co-ev">プライバシーマークの<span class="nw">付与認定</span></p></td></tr>
 <tr><th scope="row"><span class="co-y">2020年</span><span class="co-j">令和2年</span></th><td><p class="co-ev"><span class="nw">3PL・</span>物流アウトソーシング<span class="nw">事業を本格化</span></p><p><span class="nw">輸送・保管・</span><span class="nw">流通加工を</span><span class="nw">まとめて受託する</span><span class="nw">3PLサービスを</span><span class="nw">拡充しました。</span></p></td></tr>
-<tr><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev">創業<span class="nw">50周年</span>、車両<span class="nw">32台</span>・<span class="nw">3拠点体制へ</span></p><p><span class="nw">関東1都6県と</span><span class="nw">新潟県新潟市方面への</span><span class="nw">物流ネットワークを</span><span class="nw">確立しました。</span><span class="nw">人と設備への</span><span class="nw">投資も</span><span class="nw">続けています。</span></p></td></tr>
-<tr data-draft="案13 沿革（2025年4月の代表取締役社長就任）"><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev"><span class="nw">4月</span>　<span class="nw">小松 雪惠が</span><span class="nw">代表取締役社長に就任</span></p></td></tr>
+<tr><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev">創業<span class="nw">50周年</span>、車両<span class="nw">32台</span>・<span class="nw">3拠点体制へ</span></p><p><span class="nw">関東1都6県と</span><span class="nw">新潟県新潟市方面への</span><span class="nw">物流ネットワークを</span><span class="nw">確立しました。</span><span class="nw">人と設備への</span><span class="nw">投資も</span><span class="nw">続けています。</span></p><p class="co-ev" data-draft="案13 沿革（2025年4月の代表取締役社長就任）"><span class="nw">4月</span>　<span class="nw">小松 雪惠が</span><span class="nw">代表取締役社長に就任</span></p></td></tr>
 </tbody>
 </table>
 </div>
```
