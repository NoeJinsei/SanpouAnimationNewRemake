# 車両・設備 (fleet.html) and 安全への取り組み (safety.html): built into draft4 (2026-12-16)

All 20 rows of `rows.json` (17 accepted, 3 revised) are built into `shots/site-mock/draft4/fleet.html` and
`safety.html`, each with its row's `final` markup. No other file was touched (not the shared CSS, not the partials,
not the other pages). Every row now carries `"built": true`. **No row was left unbuilt.**

- Build: `python evidence/2026-12-16-all-pages/fleet-safety/build.py`. It keeps the two pages as they were before
  the build in `base/` and builds from there, so it can be run again. Every edit is an exact old -> new replacement
  that must match once, or the script stops without writing. The rows that live inside another row's final
  (fleet-05 and fleet-09 inside fleet-04's #types section; safety-05 and safety-06 inside safety-04's #training section)
  are checked to be present in the built page character for character. The files keep the site's CRLF line endings.
- Check against the reviewer's trial copy (`shots/site-mock/fs-trial`): the built pages differ from it in exactly the
  three revised rows (fleet-05, fleet-06, safety-09), where the verifier's final replaced the draft. Nothing else.
- Wrapping (`node shots/copy/wraps.mjs draft4 wraps.json` and `wraps-lead.json`, every changed text): no word split,
  no line starting with a particle, no line of 1-3 characters left alone; overflow 0 px and 0 console errors on both
  pages at 390 and at 1440. Clean on the first run, so nothing had to be re-guarded.
- Links (`python evidence/2026-12-16-all-pages/fleet-safety/linkcheck.py`): 72 local links on fleet, 70 on safety;
  every file exists in draft4 and every `#id` exists in its target. 0 problems. No id was removed by the build (the
  sections keep `#maintenance`, `#training` and their h2 ids; only classes went).
- Screenshots: `after/fleet-draft4-*.jpg`, `after/safety-draft4-*.jpg` (desktop 1440, phone 390), against
  `before/*-draft4-*.jpg`. The `after/*-fs-trial-*.jpg` files are the reviewer's measurement of the trial copy,
  referenced from `review.md`, and were left in place.

## Things to carry to integration (from the verifier's notes; not done here, outside these two pages)

- safety-11 changes the one card text for reasons.html (COPY-STYLE §3). business.html in draft4 still has the old
  「創業からの実績…」 card text, and COPY-STYLE §3 must change with it. fleet.html has no reasons card.
- safety-05 removes the sentence COPY-STYLE §2 uses as its example for お客様: that example needs another sentence.
- fleet-03 adds the data-pending name 基準年月: register it with the site's other pending slots.
- safety-03 and safety-04 leave the classes `sf-maint`, `sf-training`, `sf-sub` and `sf-fig` unused in the CSS.
- The owner decides whether safety stays text-only until the A-6 photos arrive (rows safety-03 and safety-04).
- needs_company_ok rows, to go in the ONE proposal: fleet-01, fleet-03 (the date itself), fleet-06 (with D-15),
  safety-01 (with F-4①), safety-02 and safety-06 (with D-14 and A-1 6③).

## Diff, current vs draft4 (lines only)

The two `よくあるご質問` link lines on each page (reasons.html#faq -> business.html#faq) were already in
draft4 before this build (the FAQ move of draft 3); everything else below is this build.

```diff
--- current/fleet.html
+++ draft4/fleet.html
@@ -137,15 +137,15 @@
 <div class="split split-6-6 is-middle fl-intro">
 <div>
 <div class="sec-head">
-<h2 id="lineup-title">保有車両ラインナップ</h2>
+<h2 id="lineup-title">保有車両</h2>
 <p class="sec-lead">小口配送から大口の幹線輸送まで対応できるよう、さまざまな車種を<span class="nw">そろえています。</span></p>
 </div>
-<p>荷姿・数量・納品条件に合わせて、適した車両を手配します。パワーゲート付きの車両も備えており、フォークリフトのない現場への納品にも<span class="nw">対応できます。</span></p>
+<p>荷姿・数量・納品条件に合わせて、<span class="nw">適した車両を</span><span class="nw">手配します。</span><span class="nw">パワーゲート付きの</span><span class="nw">車両も備えており、</span>フォークリフトのない<span class="nw">現場への納品にも</span><span class="nw">対応できます。</span></p>
 </div>
 <figure class="fig fig-3x2"><img src="assets/img/art-transport-960.jpg" srcset="assets/img/art-transport-480.jpg 480w, assets/img/art-transport-960.jpg 960w, assets/img/art-transport-1200.jpg 1200w" sizes="(min-width: 1248px) 588px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="640" alt="" decoding="async"><figcaption>関越自動車道の案内標識の下を走る三豊運輸の<span class="nw">トラック（イラスト）</span></figcaption></figure>
 </div>
 <figure class="lineup-fig fl-lineup" id="count" data-draft="案5 車種別の保有台数（旧サイトの内訳と2026年5月の増車）" aria-labelledby="count-title">
-<p class="fl-lineup-title" id="count-title">車種別の保有台数</p>
+<p class="fl-lineup-title" id="count-title">車種別の保有台数<span hidden data-pending="基準年月">（要入力：年月現在）</span></p>
 <ul class="lineup">
 <li class="lu lu-k">
 <svg class="lu-truck" viewBox="0 0 72 48" width="72" height="48" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><path class="lu-body" d="M4 8h40l16 14h8v16H4Z"/><path class="lu-win" d="M46 12h4l10 10H46Z"/><rect class="lu-stripe" x="4" y="28" width="64" height="4"/><circle class="lu-wheel" cx="16" cy="40" r="7"/><circle class="lu-wheel" cx="56" cy="40" r="7"/><circle class="lu-hub" cx="16" cy="40" r="2.5"/><circle class="lu-hub" cx="56" cy="40" r="2.5"/></svg>
@@ -174,11 +174,6 @@
 </ul>
 <figcaption class="lineup-cap"><span class="lineup-total">保有車両 合計 <b>32</b>台</span><span class="lineup-note">パワーゲート付きの車両は、<span class="nw">3tウイング車・</span><span class="nw">4tウイング車に</span><span class="nw">含まれています。</span>図は<span class="nw">車両の</span><span class="nw">大きさの目安です。</span></span></figcaption>
 </figure>
-<div class="note-box fl-consult">
-<p class="note-title">荷物に合った車両をご提案します</p>
-<p>「どの車種が合うか分からない」といった段階からご相談を承ります。荷物の種類・量と、納品先の条件をお聞かせ<span class="nw">ください。</span></p>
-<p><a class="link-arrow" href="contact.html?type=transport#form">車両について相談する</a></p>
-</div>
 </div>
 </section>
 
@@ -187,16 +182,23 @@
 <div class="sec-head">
 <h2 id="types-title">車種と主な用途</h2>
 </div>
+<div>
 <table class="ledger fl-types">
 <caption class="sr-only">車種と主な用途（保有車両 合計32台）</caption>
 <tbody>
-<tr><th scope="row"><span class="nw">軽1BOX車</span></th><td><p class="fl-load">最大積載量 <span class="nw">350kg</span></p><p>小回りが利き、狭い路地や住宅街への小口配送、書類・小物の輸送に<span class="nw">適しています。</span></p></td></tr>
-<tr><th scope="row"><span class="nw">2t</span>トラック</th><td><p class="fl-load">最大積載量 <span class="nw">2,000kg</span></p><p>市街地でのルート配送に使いやすいサイズの車両です。店舗納品や企業間配送など、幅広い<span class="nw">用途に</span><span class="nw">対応します。</span></p></td></tr>
-<tr><th scope="row"><span class="nw">4t</span>トラック</th><td><p class="fl-load">最大積載量 <span class="nw">4,000kg</span></p><p>中距離・中ロットの輸送に適した車種です。パレット貨物の輸送や、複数店舗への<span class="nw">ルート配送</span>などに<span class="nw">用いています。</span></p></td></tr>
-<tr><th scope="row"><span class="nw">13t</span>大型<span class="nw">ウイング車</span></th><td><p class="fl-load">最大積載量 <span class="nw">13,000kg</span></p><p>側面が大きく開くウイングボディで、積み下ろしを効率よく行えます。関東から新潟県新潟市方面への幹線輸送や、<span class="nw">大ロット</span>の貨物に<span class="nw">対応します。</span></p></td></tr>
-<tr><th scope="row"><span class="nw">パワーゲート</span><span class="nw">付き車</span></th><td><p class="fl-load">装備 <span class="nw">昇降テールゲート</span></p><p>油圧式の昇降ゲートで、重量物や大型の荷物を安全に、少ない負担で積み下ろしできます。フォークリフトのない現場でも荷役が<span class="nw">可能です。</span></p></td></tr>
+<tr><th scope="row"><span class="nw">軽1BOX車</span></th><td><p class="fl-load">最大積載量 <span class="nw">350kg</span></p><p><span class="nw">小回りが利き、</span><span class="nw">狭い路地や</span><span class="nw">住宅街への</span><span class="nw">小口配送、</span><span class="nw">書類・小物の</span><span class="nw">輸送に</span><span class="nw">適しています。</span></p></td></tr>
+<tr><th scope="row"><span class="nw">2t</span>トラック</th><td><p class="fl-load">最大積載量 <span class="nw">2,000kg</span></p><p><span class="nw">市街地での</span><span class="nw">ルート配送に</span><span class="nw">使いやすい</span><span class="nw">サイズの車両です。</span><span class="nw">店舗納品や</span><span class="nw">企業間配送など、</span><span class="nw">幅広い用途に</span><span class="nw">対応します。</span></p></td></tr>
+<tr><th scope="row"><span class="nw">4t</span>トラック</th><td><p class="fl-load">最大積載量 <span class="nw">4,000kg</span></p><p><span class="nw">中距離・</span><span class="nw">中ロットの</span><span class="nw">輸送に適した</span><span class="nw">車種です。</span><span class="nw">パレット貨物の</span><span class="nw">輸送や、</span><span class="nw">複数店舗への</span><span class="nw">ルート配送</span>などに<span class="nw">用いています。</span></p></td></tr>
+<tr><th scope="row"><span class="nw">13t</span>大型<span class="nw">ウイング車</span></th><td><p class="fl-load">最大積載量 <span class="nw">13,000kg</span></p><p>側面が大きく開く<span class="nw">ウイングボディで、</span><span class="nw">積み下ろしを</span><span class="nw">効率よく行えます。</span><span class="nw">関東から</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送や、</span><span class="nw">大ロットの貨物に</span><span class="nw">対応します。</span></p></td></tr>
+<tr><th scope="row"><span class="nw">パワーゲート</span><span class="nw">付き車</span></th><td><p class="fl-load">装備 <span class="nw">昇降テールゲート</span></p><p><span class="nw">油圧式の</span><span class="nw">昇降ゲートで、</span><span class="nw">重量物や</span><span class="nw">大型の荷物を</span><span class="nw">安全に、</span><span class="nw">少ない負担で</span><span class="nw">積み下ろしできます。</span><span class="nw">フォークリフトのない</span><span class="nw">現場でも</span><span class="nw">荷役が可能です。</span></p></td></tr>
 </tbody>
 </table>
+<div class="note-box fl-consult">
+<p class="note-title">荷物に合った車両をご提案します</p>
+<p>「どの車種が合うか分からない」といった段階からご相談を承ります。荷物の<span class="nw">種類・量と、</span><span class="nw">納品先の条件を</span><span class="nw">お聞かせください。</span></p>
+<p><a class="link-arrow" href="contact.html?type=transport#form">車両について相談する</a></p>
+</div>
+</div>
 </div>
 </section>
 
@@ -208,8 +210,8 @@
 <h2 id="equipment-title">倉庫設備・荷役機器</h2>
 <p class="sec-lead">倉庫は本社（板橋）と志木営業所の<span class="nw">2拠点</span>にあり、いずれも<span class="nw">常温です。</span></p>
 </div>
-<p>平置き・ラックでの保管に対応し、両拠点にカウンターフォーク・リーチフォークと、巻取紙の荷役に使うロールクランプを備えています。志木営業所には、パレットラックと検品スペースも<span class="nw">備えています。</span>保管から流通加工までを、ひとつの拠点で行える環境を<span class="nw">整えています。</span></p>
-<p class="biz-links"><a class="link-arrow" href="network.html">拠点・配送エリアを見る</a><a class="link-arrow" href="safety.html">安全への取り組みを見る</a></p>
+<p><span class="nw">両拠点とも、</span><span class="nw">巻取紙の荷役に使う</span><span class="nw">ロールクランプを</span><span class="nw">備えています。</span><span class="nw">志木営業所には</span><span class="nw">パレットラックと</span><span class="nw">検品スペースもあり、</span><span class="nw">保管から流通加工までを</span><span class="nw">ひとつの拠点で</span><span class="nw">行えます。</span></p>
+<p class="biz-links"><a class="link-arrow" href="network.html">拠点・配送エリアを見る</a><a class="link-arrow" href="contact.html?type=warehouse#form">倉庫保管について<span class="nw">相談する</span></a></p>
 </div>
 <figure class="fig crop-bay"><img src="assets/img/art-loading-bay-960.jpg" srcset="assets/img/art-loading-bay-480.jpg 480w, assets/img/art-loading-bay-960.jpg 960w, assets/img/art-loading-bay-1200.jpg 1200w" sizes="(min-width: 1248px) 588px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>倉庫の荷捌き場に並ぶ<span class="nw">トラック（イラスト）</span></figcaption></figure>
 </div>
@@ -232,11 +234,12 @@
 <table class="ledger fl-eq">
 <caption class="sr-only">志木営業所の倉庫設備・荷役機器</caption>
 <tbody>
-<tr><th scope="row">施設</th><td><span class="nw">倉庫 1,460㎡（442坪）</span><br><span class="nw">加工所 270㎡（82坪）</span></td></tr>
+<tr><th scope="row">倉庫面積</th><td><span class="nw">1,460㎡（442坪）</span></td></tr>
 <tr><th scope="row">軒高</th><td><span class="nw">5m以上</span></td></tr>
 <tr><th scope="row">保管方式</th><td>平置き・ラック</td></tr>
 <tr><th scope="row">温度帯</th><td>常温</td></tr>
 <tr><th scope="row">荷役機器</th><td><span class="nw">カウンターフォーク 1台</span><br><span class="nw">リーチフォーク 2台</span><br><span class="nw">ロールクランプ 3台</span></td></tr>
+<tr><th scope="row">加工所</th><td><span class="nw">270㎡（82坪）</span></td></tr>
 <tr><th scope="row">ヤード</th><td><span class="nw">全長18mの</span><span class="nw">トレーラーが</span><span class="nw">乗り入れ可能な</span><span class="nw">荷捌きヤード</span></td></tr>
 </tbody>
 </table>
@@ -326,7 +329,7 @@
 <p class="ft-h" id="ft-info">ご案内</p>
 <ul aria-labelledby="ft-info">
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
 </ul>
 </div>

--- current/safety.html
+++ draft4/safety.html
@@ -119,7 +119,7 @@
 <div class="container">
 <p class="en-label" lang="en" aria-hidden="true">Safety</p>
 <h1>安全への取り組み</h1>
-<p class="page-head-lead">乗務前後の対面点呼と健康チェック、<span class="nw">定期的な安全研修を</span><span class="nw">欠かしません。</span>安全を<span class="nw">ドライバー個人の</span>注意力に委ねず、<span class="nw">会社の仕組みとして</span><span class="nw">積み重ねています。</span></p>
+<p class="page-head-lead">乗務前後の対面点呼と<span class="nw">健康チェック、</span><span class="nw">車両の日常点検と</span><span class="nw">定期点検、</span><span class="nw">運転と荷扱いの研修を</span><span class="nw">行っています。</span><span class="nw">安全を、</span><span class="nw">ドライバー一人ひとりの</span><span class="nw">注意力だけに任せず、</span><span class="nw">会社として</span><span class="nw">守っています。</span></p>
 </div>
 </div>
 <nav class="breadcrumb" aria-label="パンくずリスト"><ol class="container"><li><a href="index.html">ホーム</a></li><li><a href="company.html">会社案内</a></li><li aria-current="page">安全への取り組み</li></ol></nav>
@@ -146,50 +146,47 @@
 </li>
 <li class="sf-item">
 <h3 class="sf-item-title">健康状態の確認</h3>
-<p>点呼の際に健康状態を確認し、体調に不安のある乗務員は乗務させないことを<span class="nw">徹底しています。</span></p>
+<p>点呼の際に健康状態を確認し、<span class="nw">体調に不安のある</span><span class="nw">乗務員は</span><span class="nw">乗務させません。</span></p>
 </li>
 </ul>
 </div>
 </section>
 
 <section class="section band" id="maintenance" aria-labelledby="maintenance-title">
-<div class="container split split-6-6 is-middle sf-maint">
-<div>
+<div class="container split split-4-8">
 <div class="sec-head">
 <h2 id="maintenance-title">車両の点検・整備</h2>
 </div>
-<h3 class="sf-sub">日常点検・定期点検</h3>
 <table class="ledger sf-checks">
-<caption class="sr-only">車両の点検</caption>
+<caption class="sr-only">車両の日常点検・定期点検</caption>
 <tbody>
 <tr><th scope="row">日常点検</th><td>始業前に<span class="nw">実施しています。</span></td></tr>
 <tr><th scope="row">定期点検</th><td>法令で定められた<span class="nw">3か月ごと</span>に<span class="nw">実施しています。</span></td></tr>
 </tbody>
 </table>
 </div>
-<figure class="fig crop-bay sf-fig"><img src="assets/img/art-loading-bay-960.jpg" srcset="assets/img/art-loading-bay-480.jpg 480w, assets/img/art-loading-bay-960.jpg 960w, assets/img/art-loading-bay-1200.jpg 1200w" sizes="(min-width: 1248px) 588px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>倉庫の荷捌き場に並ぶ<span class="nw">トラック（イラスト）</span></figcaption></figure>
-</div>
 </section>
 
 <section class="section" id="training" aria-labelledby="training-title">
-<div class="container split split-6-6 is-middle sf-training">
-<div>
+<div class="container split split-4-8">
 <div class="sec-head">
 <h2 id="training-title">安全教育・研修</h2>
-<p class="sec-lead">運転と荷扱いの両面から、従業員の安全意識と技能の向上に<span class="nw">取り組んでいます。</span></p>
+<p class="sec-lead">運転と荷扱いの両面から、<span class="nw">従業員の</span><span class="nw">安全意識と技能の</span><span class="nw">向上に</span><span class="nw">取り組んでいます。</span></p>
 </div>
 <ul class="sf-items is-stack">
 <li class="sf-item">
 <h3 class="sf-item-title">安全運転講習</h3>
-<p>ドライバーを対象に、定期的に安全運転講習を<span class="nw">行っています。</span></p>
+<p>ドライバーを対象に、定期的に<span class="nw">安全運転講習を</span><span class="nw">行っています。</span></p>
 </li>
 <li class="sf-item">
 <h3 class="sf-item-title">荷扱いの社内研修</h3>
-<p>荷物の性質に応じた積付けや養生について、社内研修を定期的に行っています。お客様からお預かりした商品を、破損のないよう<span class="nw">丁寧に</span><span class="nw">取り扱います。</span></p>
-</li>
-</ul>
-</div>
-<figure class="fig fig-3x2 sf-fig"><img src="assets/img/art-itabashi-exit-960.jpg" srcset="assets/img/art-itabashi-exit-480.jpg 480w, assets/img/art-itabashi-exit-960.jpg 960w, assets/img/art-itabashi-exit-1200.jpg 1200w" sizes="(min-width: 1248px) 588px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>「板橋 出口」の標識と三豊運輸の<span class="nw">トラック（イラスト）</span></figcaption></figure>
+<p>荷物の性質に応じた<span class="nw">積付けや養生について、</span><span class="nw">社内研修を</span><span class="nw">定期的に</span><span class="nw">行っています。</span><span class="nw">お預かりした荷物を</span><span class="nw">傷めずに運ぶための</span><span class="nw">研修です。</span></p>
+</li>
+<li class="sf-item">
+<h3 class="sf-item-title">同乗研修</h3>
+<p>入社後は、<span class="nw">先輩ドライバーによる</span><span class="nw">同乗研修で、</span><span class="nw">配送ルートや</span><span class="nw">荷物の扱い方を</span><span class="nw">学びます。</span></p>
+</li>
+</ul>
 </div>
 </section>
 
@@ -200,16 +197,16 @@
 </div>
 <div class="sf-policy">
 <p>貨物自動車運送事業輸送安全規則<span class="nw">第2条の8に</span><span class="nw">基づき、</span>輸送の安全に<span class="nw">関する</span><span class="nw">情報を</span><span class="nw">公表します。</span></p>
-<div class="note-box" data-pending-fallback="輸送の安全に関する目標・事故統計"><p>輸送の安全に関する目標及びその達成状況と、自動車事故報告規則<span class="nw">第2条に</span><span class="nw">規定する</span>事故に関する統計は、<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご案内しています。</span></p></div>
+<div class="note-box" data-pending-fallback="輸送の安全に関する目標・事故統計"><p><span class="nw">輸送の安全に関する</span><span class="nw">目標及びその</span><span class="nw">達成状況と、</span><span class="nw">自動車事故報告規則</span><span class="nw">第2条に</span><span class="nw">規定する事故に</span><span class="nw">関する統計は、</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご案内しています。</span></p></div>
 
 <div class="sf-box">
 <h3 class="sf-box-title">輸送の安全に関する<span class="nw">基本的な方針</span></h3>
 <ol class="sf-policy-list" data-draft="案1 輸送の安全に関する基本的な方針">
-<li>当社は、輸送の安全の確保が事業経営の根幹であることを深く認識し、代表取締役以下全従業員が一丸となって、安全最優先の意識を社内に<span class="nw">徹底します。</span></li>
-<li>貨物自動車運送事業法をはじめとする関係法令と社内の規程を遵守し、安全な輸送に<span class="nw">努めます。</span></li>
+<li>当社は、<span class="nw">輸送の安全の確保が</span><span class="nw">事業経営の根幹であることを</span><span class="nw">深く認識し、</span><span class="nw">代表取締役以下</span><span class="nw">全従業員が</span><span class="nw">一丸となって、</span><span class="nw">安全最優先の意識を</span><span class="nw">社内に徹底します。</span></li>
+<li><span class="nw">貨物自動車運送事業法を</span><span class="nw">はじめとする</span><span class="nw">関係法令と</span><span class="nw">社内の規程を</span><span class="nw">遵守し、</span><span class="nw">安全な輸送に</span><span class="nw">努めます。</span></li>
 <li>乗務の前後に対面点呼・<span class="nw">アルコールチェック・</span>健康状態の確認を行い、体調に不安のある乗務員は<span class="nw">乗務させません。</span></li>
-<li>始業前の日常点検と、法令で定められた<span class="nw">3か月ごと</span>の定期点検を確実に行い、車両を安全に運行できる状態に<span class="nw">保ちます。</span></li>
-<li>安全運転講習や荷扱いの社内研修を定期的に行い、従業員一人ひとりの安全意識と技能の向上に<span class="nw">努めます。</span></li>
+<li>始業前の日常点検と、<span class="nw">法令で定められた</span><span class="nw">3か月ごとの</span><span class="nw">定期点検を</span><span class="nw">確実に行い、</span><span class="nw">車両を安全に</span><span class="nw">運行できる状態に</span><span class="nw">保ちます。</span></li>
+<li><span class="nw">安全運転講習や</span><span class="nw">荷扱いの社内研修を</span><span class="nw">定期的に行い、</span><span class="nw">従業員一人ひとりの</span><span class="nw">安全意識と技能の</span><span class="nw">向上に</span><span class="nw">努めます。</span></li>
 <li>輸送の安全に関する取り組みを定期的に見直し、継続的な改善に<span class="nw">努めます。</span></li>
 </ol>
 <p class="sf-sign"><span hidden data-pending="安全方針の制定日"><span class="sf-date">制定日：要入力：年月日</span></span><span class="nw">有限会社三豊運輸</span>　<span class="nw">代表取締役 小松 雪惠</span></p>
@@ -219,9 +216,9 @@
 <h3 class="sf-box-title">安全方針に基づく<span class="nw">主な取り組み</span></h3>
 <ul class="info-checks" data-draft="案1 安全方針に基づく主な取り組み">
 <li>乗務前後の対面点呼と<span class="nw">アルコールチェック、</span><span class="nw">健康状態の確認</span></li>
-<li>始業前の日常点検と、<span class="nw">3か月ごと</span>の<span class="nw">定期点検</span></li>
+<li>始業前の日常点検と、<span class="nw">3か月ごとの定期点検</span></li>
 <li>定期的な安全運転講習</li>
-<li>積付け・養生に関する荷扱いの<span class="nw">社内研修</span></li>
+<li>積付け・養生に関する<span class="nw">荷扱いの社内研修</span></li>
 <li>新しく入社した乗務員への<span class="nw">同乗研修</span></li>
 </ul>
 </div>
@@ -287,7 +284,7 @@
 <ul class="link-cards">
 <li><a class="link-card" href="terms.html"><span class="link-card-title">運送約款・掲示事項</span><span class="link-card-text">貨物自動車運送事業法・倉庫業法に基づく掲示事項を<span class="nw">ご案内しています。</span></span></a></li>
 <li><a class="link-card" href="fleet.html"><span class="link-card-title">車両・設備</span><span class="link-card-text"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>までの車両と、<span class="nw">倉庫の設備です。</span></span></a></li>
-<li><a class="link-card" href="reasons.html"><span class="link-card-title">選ばれる理由</span><span class="link-card-text">創業からの実績や自社車両、安全の仕組みなど、<span class="nw">当社の強みを</span><span class="nw">ご紹介します。</span></span></a></li>
+<li><a class="link-card" href="reasons.html"><span class="link-card-title">選ばれる理由</span><span class="link-card-text"><span class="nw">自社車両や</span><span class="nw">安全の仕組み、</span><span class="nw">保管から配送までの</span><span class="nw">体制など、</span><span class="nw">当社の強みを</span><span class="nw">ご紹介します。</span></span></a></li>
 <li><a class="link-card" href="company.html#profile"><span class="link-card-title">会社概要</span><span class="link-card-text">所在地・許認可・認証などの<span class="nw">基本情報です。</span></span></a></li>
 </ul>
 </div>
@@ -360,7 +357,7 @@
 <p class="ft-h" id="ft-info">ご案内</p>
 <ul aria-labelledby="ft-info">
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
 </ul>
 </div>
```
