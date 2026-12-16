# build-B

Built: P-09, P-10, P-11, P-12 (script build-B.py). Not built: none. safety.html and recruit-entry.html needed no accepted change (untouched). P-11 and P-12 need no wording change beyond the accepted text; P-11 is flagged needs_company_ok. P-12's text lives in partials/form-contact.html on the real site (integration note).

Checks: wraps.mjs draft5 at 390/1440: no split word, no particle line start, no short last line, overflow 0, console errors 0. Links/anchors on the five pages resolve (job= presets handled by form.js via ?job=, target #form-area exists in recruit-entry.html).

## recruit.html
```diff
--- draft4/recruit.html	2026-12-17 00:11:24.009462400 +0900
+++ draft5/recruit.html	2026-12-17 00:47:23.285854500 +0900
@@ -174,7 +174,7 @@
 <div class="rec-head-row">
 <div class="sec-head">
 <h2 id="jobs-title">募集職種</h2>
-<p class="sec-lead">ドライバー職・倉庫スタッフとも正社員の募集です。<span class="nw">パート・アルバイトについても</span><span class="nw">ご相談いただけます。</span></p>
+<p class="sec-lead"><span class="nw">パート・アルバイトについても</span><span class="nw">ご相談いただけます。</span></p>
 </div>
 <a class="link-arrow" href="recruit-requirements.html">募集要項を見る</a>
 </div>
@@ -191,7 +191,7 @@
 <div data-draft="案6 募集要項の追加項目（仕事内容）"><dt>仕事内容</dt><dd><span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span></dd></div>
 <div><dt>応募資格</dt><dd><span class="nw">要普通自動車</span><span class="nw">免許（AT限定可）／</span><span class="nw">中型・大型免許</span><span class="nw">歓迎（取得支援あり）</span><span class="note" data-draft="案6 募集要項の追加項目（免許の注記）">※<span class="nw">2017年（平成29年）</span><span class="nw">3月12日以降に</span><span class="nw">取得した</span><span class="nw">普通免許で</span><span class="nw">運転できるのは、</span><span class="nw">車両総重量</span><span class="nw">3.5t未満・</span><span class="nw">最大積載量</span><span class="nw">2t未満の</span><span class="nw">車両です。</span></span></dd></div>
 </dl>
-<p class="btn-row"><a class="btn btn-arrow" href="recruit-entry.html#job=driver">ドライバー職にエントリーする</a><a class="btn btn-outline btn-arrow" href="recruit-requirements.html#driver">募集要項を見る</a></p>
+<p class="btn-row"><a class="btn btn-arrow" href="recruit-entry.html?job=driver#form-area">ドライバー職にエントリーする</a><a class="btn btn-outline btn-arrow" href="recruit-requirements.html#driver">募集要項を見る<span class="sr-only">（ドライバー職）</span></a></p>
 </div>
 </div>
 
@@ -222,7 +222,7 @@
 <div data-draft="案6 募集要項の追加項目（仕事内容）"><dt>仕事内容</dt><dd><span class="nw">入出庫・</span><span class="nw">ピッキング・</span><span class="nw">検品・</span><span class="nw">梱包・</span><span class="nw">ラベル貼付・</span><span class="nw">セット組み</span><span class="nw">などの</span><span class="nw">倉庫内作業</span></dd></div>
 <div><dt>応募資格</dt><dd>資格・<span class="nw">経験不問（未経験・</span><span class="nw">中途歓迎）</span></dd></div>
 </dl>
-<p class="btn-row"><a class="btn btn-arrow" href="recruit-entry.html#job=warehouse">倉庫スタッフにエントリーする</a><a class="btn btn-outline btn-arrow" href="recruit-requirements.html#warehouse">募集要項を見る</a></p>
+<p class="btn-row"><a class="btn btn-arrow" href="recruit-entry.html?job=warehouse#form-area">倉庫スタッフにエントリーする</a><a class="btn btn-outline btn-arrow" href="recruit-requirements.html#warehouse">募集要項を見る<span class="sr-only">（倉庫スタッフ）</span></a></p>
 </div>
 </div>
 </article>
@@ -265,7 +265,7 @@
 <div class="rec-apply-panel">
 <div class="rec-apply-web">
 <p class="rec-apply-label">フォームで応募する</p>
-<p class="rec-apply-btns"><a class="btn btn-lg btn-block btn-arrow" href="recruit-entry.html#job=driver">ドライバー職にエントリーする</a><a class="btn btn-lg btn-block btn-arrow" href="recruit-entry.html#job=warehouse">倉庫スタッフにエントリーする</a></p>
+<p class="rec-apply-btns"><a class="btn btn-lg btn-block btn-arrow" href="recruit-entry.html?job=driver#form-area">ドライバー職にエントリーする</a><a class="btn btn-lg btn-block btn-arrow" href="recruit-entry.html?job=warehouse#form-area">倉庫スタッフにエントリーする</a></p>
 </div>
 <div class="rec-apply-tel">
 <p class="rec-apply-label">お電話で応募する</p>
```

## recruit-requirements.html
```diff
--- draft4/recruit-requirements.html	2026-12-16 21:37:08.234965900 +0900
+++ draft5/recruit-requirements.html	2026-12-17 00:47:23.286355400 +0900
@@ -141,7 +141,7 @@
 <h2 id="driver-title">ドライバー職</h2>
 <p class="rec-rq-sub"><span class="nw">軽1BOX／</span><span class="nw">2t／</span><span class="nw">4t／</span><span class="nw">大型ウイング</span></p>
 </div>
-<p class="rec-rq-act"><a class="btn btn-arrow" href="recruit-entry.html#job=driver">ドライバー職にエントリーする</a><a class="link-arrow" href="recruit.html#driver">ドライバー職の<span class="nw">仕事内容</span></a></p>
+<p class="rec-rq-act"><a class="btn btn-arrow" href="recruit-entry.html?job=driver#form-area">ドライバー職にエントリーする</a><a class="link-arrow" href="recruit.html#driver">ドライバー職の<span class="nw">仕事内容</span></a></p>
 </div>
 <div class="rec-rq-body">
 <table class="ledger rec-ledger">
@@ -175,7 +175,7 @@
 <h2 id="warehouse-title">倉庫スタッフ</h2>
 <p class="rec-rq-sub"><span class="nw">入出庫・</span><span class="nw">ピッキング・</span><span class="nw">流通加工</span></p>
 </div>
-<p class="rec-rq-act"><a class="btn btn-arrow" href="recruit-entry.html#job=warehouse">倉庫スタッフにエントリーする</a><a class="link-arrow" href="recruit.html#warehouse">倉庫スタッフの<span class="nw">仕事内容</span></a></p>
+<p class="rec-rq-act"><a class="btn btn-arrow" href="recruit-entry.html?job=warehouse#form-area">倉庫スタッフにエントリーする</a><a class="link-arrow" href="recruit.html#warehouse">倉庫スタッフの<span class="nw">仕事内容</span></a></p>
 </div>
 <div class="rec-rq-body">
 <table class="ledger rec-ledger">
@@ -211,7 +211,7 @@
 <div class="rec-apply-panel">
 <div class="rec-apply-web">
 <p class="rec-apply-label">フォームで応募する</p>
-<p class="rec-apply-btns"><a class="btn btn-lg btn-block btn-arrow" href="recruit-entry.html#job=driver">ドライバー職にエントリーする</a><a class="btn btn-lg btn-block btn-arrow" href="recruit-entry.html#job=warehouse">倉庫スタッフにエントリーする</a></p>
+<p class="rec-apply-btns"><a class="btn btn-lg btn-block btn-arrow" href="recruit-entry.html?job=driver#form-area">ドライバー職にエントリーする</a><a class="btn btn-lg btn-block btn-arrow" href="recruit-entry.html?job=warehouse#form-area">倉庫スタッフにエントリーする</a></p>
 </div>
 <div class="rec-apply-tel">
 <p class="rec-apply-label">お電話で応募する</p>
```

## contact.html
```diff
--- draft4/contact.html	2026-12-16 21:37:08.230953400 +0900
+++ draft5/contact.html	2026-12-17 00:47:23.287355300 +0900
@@ -295,7 +295,7 @@
 <div class="form-row">
 <label class="form-label" for="f-message">お問い合わせ内容<span class="form-badge is-req">必須</span></label>
 <textarea class="form-textarea" id="f-message" name="message" rows="8" maxlength="3000" required aria-describedby="h-message e-message" data-preset-param="area" data-preset-format="配送エリア：{v}" data-msg-required="お問い合わせ内容を入力してください。"></textarea>
-<p class="form-hint" id="h-message">ご相談の内容やご希望の時期などを、<span class="nw">3,000文字以内で</span><span class="nw">ご記入ください。</span></p>
+<p class="form-hint" id="h-message"><span class="nw">ご相談の内容や</span><span class="nw">開始のご希望時期、</span><span class="nw">保管の場合は</span><span class="nw">保管期間などを、</span><span class="nw">3,000文字以内で</span><span class="nw">ご記入ください。</span></p>
 <p class="form-error" id="e-message"></p>
 </div>
 
```
