# Draft 3: the exact markup changes for whoever builds them into the site (2026-12-16)

Generated from the draft 3 mock (`shots/site-mock/draft3/`, a copy of `sanpou-site-v2/public_html`; the site itself was not touched).
Lines starting `-` are the site as it is; `+` is the draft. Keep every `<span class="nw">` as written: they stop Japanese lines
breaking inside a word on a phone (iPhone Safari ignores word-break: auto-phrase). Keep every `data-draft` attribute.
Most of the wording is the company's own, so these go to the company as a proposal first.

**The FAQ moved from reasons.html to business.html (owner, 2026-12-16).** Every page's footer link changes from
`reasons.html#faq` to `business.html#faq` (21 pages, shown once below for index.html; the others are the same one-line change).
Change the shared partials too, or the next sync puts the old link back: `partials/footer.html` line 46 and
`partials/page-template.html` line 231 (both say `reasons.html#faq`). The sitemap entry moves from 選ばれる理由 to 事業内容.

## index.html

```diff
@@ -158 +158 @@
-<p class="sec-lead">物流に関わる業務を、<span class="nw">ひとつの窓口で</span><span class="nw">お引き受けしています。</span>輸送・倉庫保管・<span class="nw">流通加工は、</span>いずれかひとつだけのご依頼も<span class="nw">承ります。</span></p>
+<p class="sec-lead">輸送・倉庫保管・<span class="nw">流通加工は、</span><span class="nw">いずれかひとつだけでも、</span><span class="nw">組み合わせても</span><span class="nw">ご依頼いただけます。</span></p>
@@ -164 +164 @@
-<p class="card-text"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで、<span class="nw">32台の</span>自社車両で定期便・ルート配送・幹線輸送に<span class="nw">対応します。</span></p>
+<p class="card-text">定期便・ルート配送から<span class="nw">幹線輸送まで、</span><span class="nw">自社の車両で</span><span class="nw">対応しています。</span></p>
@@ -170 +170 @@
-<p class="card-text">本社（板橋）と志木営業所の<span class="nw">2拠点</span>で、入庫から保管・ピッキング・出荷まで<span class="nw">お引き受けします。</span></p>
+<p class="card-text">本社（板橋）と志木営業所の倉庫で、入庫から保管・ピッキング・出荷まで<span class="nw">お引き受けします。</span></p>
@@ -196 +196 @@
-<p class="more-row"><a class="link-arrow" href="reasons.html#faq">よくあるご質問</a></p>
+<p class="more-row"><a class="link-arrow" href="business.html#faq">よくあるご質問</a></p>
@@ -201,3 +201,3 @@
-<h3 class="point-title">創業から半世紀の輸送実績</h3>
-<p class="point-text">昭和<span class="nw">50年</span>の創業以来、関東を中心にお客様の荷物を運び続けてきました。長くお取引いただいているお客様が多いことが、当社の<span class="nw">誇りです。</span></p>
-<a class="link-arrow" href="company.html#history">沿革を見る</a>
+<h3 class="point-title">印刷物・原紙の輸送と保管</h3>
+<p class="point-text">紙に特化した<span class="nw">配送部門で、</span><span class="nw">印刷物や</span><span class="nw">原紙（平判・巻取紙）</span><span class="nw">などのパレット輸送と、</span><span class="nw">平判・巻取紙の保管を</span><span class="nw">承っています。</span></p>
+<a class="link-arrow" href="fleet.html#equipment">倉庫設備・<span class="nw">荷役機器を見る</span></a>
@@ -214 +214 @@
-<p class="point-text">乗務前後の対面点呼と健康チェック、車両の定期点検を欠かさず行っています。安全は、すべての業務の<span class="nw">基本です。</span></p>
+<p class="point-text">乗務前後の対面点呼と<span class="nw">健康チェック、</span><span class="nw">車両の日常点検と</span><span class="nw">3か月ごとの定期点検を</span><span class="nw">行っています。</span></p>
@@ -220,2 +220,2 @@
-<p class="point-text">板橋・志木の倉庫での保管・流通加工から輸送までを、当社で一貫してお引き受けします。工程間の受け渡しが社内で完結するため、在庫管理から納品まで<span class="nw">スムーズに</span><span class="nw">対応できます。</span></p>
-<a class="link-arrow" href="business.html">事業内容を見る</a>
+<p class="point-text">保管・流通加工した荷物を、<span class="nw">そのまま</span><span class="nw">当社の車両で</span><span class="nw">運びます。</span><span class="nw">在庫のことも</span><span class="nw">配送のことも、</span><span class="nw">同じ窓口で</span><span class="nw">ご相談いただけます。</span></p>
+<a class="link-arrow" href="business.html#threepl"><span class="nw">3PL</span>の対応内容</a>
@@ -292 +292 @@
-<p class="sec-lead">未経験の方、中途入社の方も歓迎します。ドライバー職は日帰りの運行が基本で、入社後は先輩ドライバーとの同乗研修から<span class="nw">始められます。</span><span class="nw">倉庫スタッフ（入出庫・</span>ピッキング・流通加工）は、資格・経験を<span class="nw">問いません。</span>業務に必要な資格は、資格取得支援制度を利用して<span class="nw">取得できます。</span></p>
+<p class="sec-lead">未経験の方、中途入社の方も歓迎します。ドライバー職は日帰りの運行が基本で、入社後は先輩ドライバーとの同乗研修から<span class="nw">始められます。</span>倉庫スタッフ（入出庫・ピッキング・<span class="nw">流通加工）は、</span><span class="nw">資格も経験も</span><span class="nw">問いません。</span>業務に必要な資格は、資格取得支援制度を利用して<span class="nw">取得できます。</span></p>
@@ -306 +306 @@
-<p class="sec-lead">昭和<span class="nw">50年</span>（<span class="nw">1975年</span>）に東京・板橋で創業しました。現在は<span class="nw">3つの拠点</span>と<span class="nw">約35名</span>の従業員で、地域の物流を<span class="nw">担っています。</span></p>
+<p class="sec-lead">昭和<span class="nw">50年</span>（<span class="nw">1975年</span>）に東京・板橋で<span class="nw">創業しました。</span>現在は<span class="nw">3拠点で、</span><span class="nw">約35名が</span><span class="nw">働いています。</span></p>
@@ -313 +313 @@
-<li><a class="link-card" href="company.html#history"><span class="link-card-title">沿革</span><span class="link-card-text">昭和<span class="nw">50年</span>の創業から現在までの歩みです。</span></a></li>
+<li><a class="link-card" href="company.html#history"><span class="link-card-title">沿革</span><span class="link-card-text">創業から現在までの歩みです。</span></a></li>
@@ -403 +403 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
```

## reasons.html

```diff
@@ -16 +16 @@
-<meta name="description" content="有限会社三豊運輸が選ばれる理由として、創業以来の輸送実績、32台すべてが自社車両であること、乗務前後の点呼と車両の定期点検による安全管理、保管から配送までをひとつの窓口でお引き受けする体制をご紹介します。よくあるご質問も掲載しています。">
+<meta name="description" content="有限会社三豊運輸が選ばれる理由として、印刷物・原紙の輸送と保管、32台すべてが自社車両であること、乗務前後の点呼と車両の定期点検による安全管理、保管から配送までをひとつの窓口でお引き受けする体制をご紹介します。">
@@ -24 +24 @@
-<meta property="og:description" content="三豊運輸が選ばれる理由として、半世紀の輸送実績、32台すべてが自社車両であること、点呼と定期点検による安全管理、保管から配送までをひとつの窓口でお引き受けする体制をご紹介します。">
+<meta property="og:description" content="三豊運輸が選ばれる理由として、印刷物・原紙の輸送と保管、32台すべてが自社車両であること、点呼と定期点検による安全管理、保管から配送までをひとつの窓口でお引き受けする体制をご紹介します。">
@@ -131 +130,0 @@
-<li><a href="#faq">よくあるご質問</a></li>
@@ -141 +139,0 @@
-<li class="figure"><p class="figure-label">創業</p><p class="figure-value"><span class="num">1975</span><span class="unit">年</span></p><p class="figure-note">昭和<span class="nw">50年</span></p></li>
@@ -144,0 +143 @@
+<li class="figure"><p class="figure-label">創業</p><p class="figure-value"><span class="num">1975</span><span class="unit">年</span></p><p class="figure-note">昭和<span class="nw">50年</span></p></li>
@@ -154,0 +154 @@
+<p class="sec-lead">多くのお客様に、<span class="nw">長年にわたり</span>お取引を続けて<span class="nw">いただいております。</span></p>
@@ -160 +160 @@
-<figure class="rs-pic is-office"><img src="assets/img/art-office-800.jpg" srcset="assets/img/art-office-400.jpg 400w, assets/img/art-office-800.jpg 800w" sizes="(min-width: 1248px) 352px, (min-width: 1024px) 28vw, (min-width: 768px) 38vw, calc(100vw - 72px)" width="800" height="1000" alt="事務所の建物（イラスト）" loading="lazy" decoding="async"></figure>
+<figure class="rs-pic"><img src="assets/img/art-warehouse-960.jpg" srcset="assets/img/art-warehouse-480.jpg 480w, assets/img/art-warehouse-960.jpg 960w, assets/img/art-warehouse-1200.jpg 1200w" sizes="(min-width: 1248px) 352px, (min-width: 1024px) 28vw, (min-width: 768px) 38vw, calc(100vw - 72px)" width="960" height="640" alt="倉庫の搬入口に着いたトラック（イラスト）" loading="lazy" decoding="async"></figure>
@@ -163 +163 @@
-<h3 class="rs-title">創業から半世紀の<span class="nw">輸送実績</span></h3>
+<h3 class="rs-title">印刷物・原紙の輸送と保管</h3>
@@ -165 +165 @@
-<p>当社は昭和<span class="nw">50年</span>（<span class="nw">1975年</span>）の創業以来、<span class="nw">約50年</span>にわたり関東を中心にお客様の荷物をお運びしてまいりました。時代や景気が移り変わるなかで事業を続けてこられたのは、長くお取引いただいているお客様のおかげです。これからも一便一便を大切に、ご信頼にお応えして<span class="nw">まいります。</span></p>
+<p>紙に特化した<span class="nw">配送部門で、</span>印刷物や<span class="nw">原紙（平判・巻取紙）</span><span class="nw">などをパレットで</span><span class="nw">輸送し、</span><span class="nw">平判・巻取紙の</span>保管も<span class="nw">承っています。</span></p>
@@ -167,5 +167,5 @@
-<li>創業 昭和<span class="nw">50年</span>（<span class="nw">1975年</span>）</li>
-<li>長年お取引いただいている<span class="nw">お客様が多数</span></li>
-<li>地域に根ざした、<span class="nw">顔の見える対応</span></li>
-</ul>
-<p class="rs-more"><a class="link-arrow" href="company.html#history">沿革を見る</a></p>
+<li>印刷物・原紙の<span class="nw">パレット輸送</span></li>
+<li>平判・巻取紙の保管</li>
+<li>巻取紙用の<span class="nw">ロールクランプ</span><span class="nw">（板橋・志木）</span></li>
+</ul>
+<p class="rs-more"><a class="link-arrow" href="fleet.html#equipment">倉庫設備・<span class="nw">荷役機器を見る</span></a></p>
@@ -196 +196 @@
-<p>乗務前後の対面点呼と健康チェック、車両の定期点検、定期的な安全研修を欠かしません。安全をドライバー個人の注意力に委ねず、会社の仕組みとして積み重ねて<span class="nw">います。</span></p>
+<p>乗務前後の対面点呼と<span class="nw">健康チェック、</span><span class="nw">車両の定期点検、</span><span class="nw">定期的な安全研修を</span><span class="nw">行っています。</span><span class="nw">安全を、</span><span class="nw">ドライバー一人ひとりの</span><span class="nw">注意力だけに任せず、</span><span class="nw">会社として</span><span class="nw">守っています。</span></p>
@@ -207 +207 @@
-<figure class="rs-pic"><img src="assets/img/art-warehouse-960.jpg" srcset="assets/img/art-warehouse-480.jpg 480w, assets/img/art-warehouse-960.jpg 960w, assets/img/art-warehouse-1200.jpg 1200w" sizes="(min-width: 1248px) 352px, (min-width: 1024px) 28vw, (min-width: 768px) 38vw, calc(100vw - 72px)" width="960" height="640" alt="倉庫の搬入口に着いたトラック（イラスト）" loading="lazy" decoding="async"></figure>
+<figure class="rs-pic"><img src="assets/img/art-loading-bay-960.jpg" srcset="assets/img/art-loading-bay-480.jpg 480w, assets/img/art-loading-bay-960.jpg 960w, assets/img/art-loading-bay-1200.jpg 1200w" sizes="(min-width: 1248px) 352px, (min-width: 1024px) 28vw, (min-width: 768px) 38vw, calc(100vw - 72px)" width="960" height="640" alt="倉庫の荷捌き場に並ぶトラック（イラスト）" loading="lazy" decoding="async"></figure>
@@ -212 +212 @@
-<p>倉庫保管・流通加工から輸配送までを、当社一社で一貫してお引き受けします。工程間の受け渡しを社内で行うため責任の所在が明確で、在庫管理から納品までをスムーズにつなぐことができます。「物流のどこから相談すればよいか分からない」という場合も、まずはお声がけ<span class="nw">ください。</span></p>
+<p>保管・流通加工した荷物を、<span class="nw">そのまま</span><span class="nw">当社の車両で</span><span class="nw">運びます。</span><span class="nw">その間の受け渡しを</span><span class="nw">社内で行うため、</span><span class="nw">責任の所在が</span><span class="nw">明確です。</span><span class="nw">「物流のどこから</span><span class="nw">相談すればよいか</span><span class="nw">分からない」</span><span class="nw">という場合も、</span><span class="nw">お声がけください。</span></p>
@@ -217 +217 @@
-<p class="rs-more"><a class="link-arrow" href="business.html">事業内容を見る</a></p>
+<p class="rs-more"><a class="link-arrow" href="business.html#threepl"><span class="nw">3PL</span>の対応内容</a></p><p class="rs-more"><a class="link-arrow" href="contact.html#form">お問い合わせフォームへ</a></p>
@@ -240,14 +239,0 @@
-<section class="section band" id="faq" aria-labelledby="faq-title">
-<div class="container split split-4-8">
-<div class="sec-head">
-<p class="en-label" lang="en" aria-hidden="true">FAQ</p>
-<h2 id="faq-title">よくあるご質問</h2>
-<p class="sec-lead">このほかのご質問も、<span class="nw">お気軽に</span><span class="nw">お問い合わせください。</span></p>
-</div>
-<div class="faq">
-<details class="faq-item"><summary>少量の荷物でもご依頼いただけますか？</summary><div class="faq-answer"><div><p>はい、承ります。<span class="nw">軽1BOX</span>での小口配送から<span class="nw">13t車</span>での大口輸送まで、荷量に合わせた車両を<span class="nw">ご提案します。</span></p><p><a class="link-arrow" href="fleet.html">車両・設備を見る</a></p></div></div></details>
-<details class="faq-item"><summary>対応エリアはどこまでですか？</summary><div class="faq-answer"><div><p><span class="nw">関東1都6県</span>（<span class="nw">東京都・</span><span class="nw">埼玉県・</span><span class="nw">神奈川県・</span><span class="nw">千葉県・</span><span class="nw">茨城県・</span><span class="nw">栃木県・</span><span class="nw">群馬県</span>）と、新潟県新潟市方面に<span class="nw">対応しています。</span>エリア外への輸送についても、まずは<span class="nw">ご相談ください。</span></p><p><a class="link-arrow" href="network.html">拠点・配送エリアを見る</a></p></div></div></details>
-<details class="faq-item"><summary>お見積もりに費用はかかりますか？</summary><div class="faq-answer"><div><p>お見積もりは無料です。荷物の種類や量、配送エリア、頻度などをお伺いしたうえで、輸送・保管の方法とあわせてお見積もりを<span class="nw">ご提示します。</span>お問い合わせフォームまたはお電話にて<span class="nw">ご相談ください。</span></p><p><a class="link-arrow" href="contact.html#form">お問い合わせフォームへ</a></p></div></div></details>
-</div>
-</div>
-</section>
@@ -322 +308 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
```

## business.html

```diff
@@ -16 +16 @@
-<meta name="description" content="有限会社三豊運輸の事業内容です。関東1都6県と新潟県新潟市方面への輸送・配送のほか、倉庫保管、流通加工、3PL（物流業務の一括受託）をお引き受けしています。">
+<meta name="description" content="有限会社三豊運輸の事業内容です。関東1都6県と新潟県新潟市方面への輸送・配送のほか、倉庫保管、流通加工、3PL（物流業務の一括受託）をお引き受けしています。ご依頼の流れと、よくあるご質問も掲載しています。">
@@ -122 +122 @@
-<p class="page-head-lead">輸送・配送から倉庫保管、流通加工、<span class="nw">3PL</span>まで、物流に関わる業務を<span class="nw">ひとつの窓口で</span><span class="nw">お引き受けしています。</span></p>
+<p class="page-head-lead">輸送・配送から倉庫保管、流通加工、<span class="nw">3PL</span>まで、物流業務を<span class="nw">お引き受けしています。</span></p>
@@ -133,0 +134 @@
+<li><a href="#faq">よくあるご質問</a></li>
@@ -143,2 +144 @@
-<p class="lead">当社は輸送に加え、保管・流通加工・在庫管理までを含めた物流業務に対応し、お客様の業務効率の向上とコストの適正化を<span class="nw">お手伝いしています。</span></p>
-<p><span>輸送・倉庫保管・<span class="nw">流通加工は、</span>いずれかひとつだけのご依頼も<span class="nw">承ります。</span>仕入れから<span class="nw">保管・加工・配送</span>までをまとめたご依頼にも<span class="nw">お応えします。</span></span>本社（板橋）・志木営業所・入間営業所の<span class="nw">3拠点</span>から、<span class="nw">関東1都6県</span>と新潟県新潟市方面への輸送を<span class="nw">行っています。</span></p>
+<p><span>輸送・倉庫保管・<span class="nw">流通加工は、</span><span class="nw">いずれかひとつだけでも、</span><span class="nw">組み合わせても</span><span class="nw">ご依頼いただけます。</span></span><span class="nw">本社（板橋）・</span><span class="nw">志木営業所・</span><span class="nw">入間営業所の</span><span class="nw">3拠点から、</span><span class="nw">関東1都6県と</span><span class="nw">新潟県新潟市方面への</span><span class="nw">輸送を行っています。</span></p>
@@ -158 +158 @@
-<p><span class="nw">関東1都6県</span>と新潟県新潟市方面への輸送に対応しています。定期便・ルート配送を中心に、荷量・納期・荷姿に合わせた輸送方法を<span class="nw">ご提案します。</span><span data-draft="案3 紙関連の事業（専属配送・紙の輸送）">大手企業様の専属配送のほか、紙に特化した配送部門で、印刷物や<span class="nw">原紙（平判・</span><span class="nw">巻取紙）</span>などのパレット輸送も<span class="nw">承っています。</span></span></p>
+<p>定期便・ルート配送を中心に、<span class="nw">荷量・納期・荷姿に</span>合わせた輸送方法を<span class="nw">ご提案します。</span><span data-draft="案3 紙関連の事業（専属配送・紙の輸送）"><span class="nw">大手企業様の</span><span class="nw">専属配送のほか、</span><span class="nw">紙に特化した配送部門で、</span><span class="nw">印刷物や</span><span class="nw">原紙（平判・巻取紙）</span><span class="nw">などのパレット輸送も</span><span class="nw">承っています。</span></span></p>
@@ -178 +178 @@
-<p>志木営業所を中心に、荷姿や出荷頻度に応じたレイアウトで、お預かりした商品を丁寧に保管します。在庫数の管理や棚卸しにも<span class="nw">対応しています。</span></p>
+<p>志木営業所を中心に、荷姿や出荷頻度に<span class="nw">合わせて</span><span class="nw">置き場所を決め、</span><span class="nw">お預かりした商品を</span><span class="nw">保管します。</span><span class="nw">在庫数の管理や</span><span class="nw">棚卸しも行います。</span></p>
@@ -200 +200 @@
-<p>納品先ごとの要件に合わせて、丁寧に仕上げます。保管と同じ拠点で作業を行うため、拠点間の横持ち輸送を<span class="nw">抑えられます。</span></p>
+<p><span class="nw">梱包やラベルなどは、</span>納品先ごとの指定に<span class="nw">合わせて</span><span class="nw">仕上げます。</span>保管と同じ<span class="nw">拠点で</span><span class="nw">作業するため、</span><span class="nw">拠点間の</span><span class="nw">横持ち輸送を</span><span class="nw">減らせます。</span></p>
@@ -205 +205 @@
-<p class="biz-links"><a class="link-arrow" href="contact.html?type=processing#form">流通加工について<span class="nw">相談する</span></a></p>
+<p class="biz-links"><a class="link-arrow" href="fleet.html#equipment">倉庫設備・<span class="nw">荷役機器を見る</span></a> <a class="link-arrow" href="contact.html?type=processing#form">流通加工について<span class="nw">相談する</span></a></p>
@@ -215 +215 @@
-<p class="biz-lead">輸送・保管・流通加工を、ひとつの窓口で<span class="nw">まとめて</span><span class="nw">お引き受けします。</span></p>
+<p class="biz-lead">輸送・保管・流通加工を、<span class="nw">まとめて当社に</span><span class="nw">お任せいただけます。</span></p>
@@ -219 +219 @@
-<p><span class="nw">3PL</span>は、物流業務を一括して受託する<span class="nw">サービスです。</span>担当者がコストや業務効率の改善をご提案し、運用の設計から<span class="nw">お手伝いします。</span>物流を当社にお任せいただくことで、お客様には本業に専念して<span class="nw">いただけます。</span></p>
+<p><span class="nw">3PL</span>は、物流業務を一括して受託する<span class="nw">サービスです。</span>担当者が<span class="nw">コストや業務効率の</span><span class="nw">改善をご提案し、</span>運用の設計から<span class="nw">お手伝いします。</span></p>
@@ -221 +221 @@
-<div><dt>主な対応内容</dt><dd><ul class="biz-tags"><li>物流業務の一括受託</li><li>物流コストの改善提案</li><li>担当者による運用設計</li><li>繁忙期の増車対応</li></ul></dd></div>
+<div><dt>主な対応内容</dt><dd><ul class="biz-tags"><li>物流業務の一括受託</li><li>繁忙期の増車対応</li></ul></dd></div>
@@ -292 +292,16 @@
-<p class="btn-row"><a class="btn btn-arrow" href="contact.html#form"><span><span class="nw">お問い合わせ</span><span class="nw">フォームへ</span></span></a><a class="btn btn-outline btn-arrow" href="reasons.html#faq">よくあるご質問を見る</a></p>
+<p class="btn-row"><a class="btn btn-arrow" href="contact.html#form"><span><span class="nw">お問い合わせ</span><span class="nw">フォームへ</span></span></a></p>
+</div>
+</div>
+</section>
+
+<section class="section" id="faq" aria-labelledby="faq-title">
+<div class="container split split-4-8">
+<div class="sec-head">
+<p class="en-label" lang="en" aria-hidden="true">FAQ</p>
+<h2 id="faq-title">よくあるご質問</h2>
+<p class="sec-lead">このほかのご質問も、<span class="nw">お気軽に</span><span class="nw">お問い合わせください。</span></p>
+</div>
+<div class="faq">
+<details class="faq-item"><summary><span>少量の荷物でも<span class="nw">ご依頼いただけますか？</span></span></summary><div class="faq-answer"><div><p>はい、承ります。<span class="nw">軽1BOX</span>での小口配送から<span class="nw">13t車</span>での大口輸送まで、荷量に合わせた車両を<span class="nw">ご提案します。</span></p><p><a class="link-arrow" href="fleet.html">車両・設備を見る</a></p></div></div></details>
+<details class="faq-item"><summary>対応エリアはどこまでですか？</summary><div class="faq-answer"><div><p><span class="nw">関東1都6県</span>（<span class="nw">東京都・</span><span class="nw">埼玉県・</span><span class="nw">神奈川県・</span><span class="nw">千葉県・</span><span class="nw">茨城県・</span><span class="nw">栃木県・</span><span class="nw">群馬県</span>）と、新潟県新潟市方面に<span class="nw">対応しています。</span>エリア外への輸送についても、まずは<span class="nw">ご相談ください。</span></p><p><a class="link-arrow" href="network.html">拠点・配送エリアを見る</a></p></div></div></details>
+<details class="faq-item"><summary><span>お見積もりに<span class="nw">費用はかかりますか？</span></span></summary><div class="faq-answer"><div><p>お見積もりは無料です。荷物の種類や量、配送エリア、頻度などをお伺いしたうえで、輸送・保管の方法とあわせてお見積もりを<span class="nw">ご提示します。</span>お問い合わせフォームまたはお電話にて<span class="nw">ご相談ください。</span></p><p><a class="link-arrow" href="contact.html#form">お問い合わせフォームへ</a></p></div></div></details>
@@ -378 +393 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
```

## sitemap.html

```diff
@@ -154,0 +155 @@
+<li><a href="business.html#faq">よくあるご質問</a></li>
@@ -159 +160 @@
-<p class="lg-sm-desc">数字で見る当社の体制と、お客様に選ばれる理由、<span class="nw">よくあるご質問です。</span></p>
+<p class="lg-sm-desc">数字で見る当社の体制と、お客様に<span class="nw">選ばれる理由です。</span></p>
@@ -164 +165 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+
@@ -395 +396 @@
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
```

## The other pages (footer link only)

404.html, company.html, contact.html, fleet.html, network.html, news-20260401.html, news-20260515.html, news-20260620.html, news.html, privacy.html, receiving.html, recruit-entry.html, recruit-requirements.html, recruit.html, safety.html, sitepolicy.html, terms.html

