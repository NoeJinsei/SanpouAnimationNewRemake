# Legal and navigation pages: build notes (draft4, 2026-12-16)

Built by `build.py` (this folder) into `shots/site-mock/draft4`: privacy.html, sitepolicy.html, terms.html, sitemap.html only. The site (`sanpou-site-v2`) was not touched.

**Rows built: 42 of 44.** Every built row's anchor occurred exactly once in draft4; no layout row changes a visible character (checked by build.py). The four pages after the build are identical (line endings aside) to the verifier's scratch copy `shots/site-mock/legal-verify`.

## Rows not built

- **privacy-06** (privacy): Accepted as a deferral: the nw pass on the rest of the verbatim body waits for D-13; nothing changes in this pass.
- **privacy-07** (privacy): A question for the company (folded into CLIENT-QUESTIONS A-3 7), needs_company_ok; nothing on the page changes.

## Checks

- `node shots/copy/wraps.mjs draft4 evidence/2026-12-16-all-pages/legal-nav/wraps-input.json` (every changed text, plus the sitemap cards whose group lead was removed): output in `wraps-draft4.txt`. 390 and 1440 px, all four pages: overflow 0 px, console errors 0, no line splits a word, no line starts with a particle, no line of 1 to 3 characters left alone.
- `python links.py`: 345 internal links and in-page anchors on the four pages, 0 broken (61 external links not fetched). The new `privacy.html#desk`, `contact.html#tel` and `contact.html#form` resolve.
- The privacy body between the verbatim:privacy markers: the visible text of all 140 blocks is identical before and after the build (only spans, wbr and `id="desk"` were added), so the site's `check_verbatim.py` gate still holds.
- Screenshots: `before/` (draft4 before the build) and `after/*-draft4-*` (after). The `after/*-legal-try-*` shots are the reviewer's trial copy from before the verifier's revisions.

## Follow-ups carried from the review (not done here: outside these four pages)

- If sitepolicy-16 ships, drop 「仕様（RFC 9116）」 from COPY-STYLE §2.
- CLIENT-QUESTIONS B-4's 制作メモ still points at one 「営業時間・休業日」 row on terms.html; it is now two rows (terms-03). Show the company the two-row form under B-2/B-4.
- privacy-07 is a question to add to A-3 7 (needs_company_ok).
- The privacy body came from `check_verbatim.py --emit-privacy`: if regenerated, re-apply `id="desk"` and the nw spans.
- CSS (shared, not touched): ledger tables on phones could stack th above td (review.md, "CSS needs").

## This build only: draft4 before vs after

### privacy.html

```diff
--- draft4-before/privacy.html
+++ draft4/privacy.html
@@ -128,4 +128,5 @@
 <li><a href="#policy">基本方針</a></li>
-<li><a href="#handling">個人情報の取扱いについて</a></li>
-<li><a href="#requests">開示等の請求手続き</a></li>
+<li><a href="#handling" aria-label="個人情報の取扱いについて"><span><span class="nw">個人情報の</span><wbr><span class="nw">取扱いについて</span></span></a></li>
+<li><a href="#desk">苦情・相談窓口</a></li>
+<li><a href="#requests" aria-label="開示等の請求手続き"><span><span class="nw">開示等の</span><wbr><span class="nw">請求手続き</span></span></a></li>
 </ul>
@@ -141,12 +142,12 @@
 <p>　有限会社三豊運輸は、<span class="nw">物流事業（運送・</span><span class="nw">荷役等）を</span>メイン業務と<span class="nw">しております。</span></p>
-<p>当社業務に関連し、その活動を行うために多くの個人情報を運搬するものであるところ、特定個人情報を含む個人情報の保護が重大な責務と考え、情報主体をはじめ広く社会からの信頼を得るために、以下のとおり個人情報保護方針を定め、個人情報の保護に<span class="nw">努めます。</span></p>
+<p><span class="nw">当社業務に</span><span class="nw">関連し、</span><span class="nw">その</span><span class="nw">活動を</span><span class="nw">行うために</span><span class="nw">多くの</span><span class="nw">個人情報を</span><span class="nw">運搬するものであるところ、</span><span class="nw">特定個人情報を</span><span class="nw">含む</span><span class="nw">個人情報の</span><span class="nw">保護が</span><span class="nw">重大な責務と</span><span class="nw">考え、</span><span class="nw">情報主体をはじめ</span><span class="nw">広く</span><span class="nw">社会からの</span><span class="nw">信頼を</span><span class="nw">得るために、</span><span class="nw">以下のとおり</span><span class="nw">個人情報保護方針を</span><span class="nw">定め、</span><span class="nw">個人情報の</span><span class="nw">保護に</span><span class="nw">努めます。</span></p>
 <p class="lg-ki">記</p>
-<p>当社は、特定個人情報を含む個人情報の取扱いに関する法令、国が定める指針その他規範、社会秩序を遵守の上、当社において業務に従事する全ての者に対してその周知・徹底を図り、適切にこれを<span class="nw">取り扱います。</span></p>
+<p><span class="nw">当社は、</span><span class="nw">特定個人情報を</span><span class="nw">含む</span><span class="nw">個人情報の</span><span class="nw">取扱いに</span><span class="nw">関する</span><span class="nw">法令、</span><span class="nw">国が</span><span class="nw">定める</span><span class="nw">指針その他規範、</span><span class="nw">社会秩序を</span><span class="nw">遵守の上、</span><span class="nw">当社において</span><span class="nw">業務に</span><span class="nw">従事する</span><span class="nw">全ての者に対して</span><span class="nw">その</span><span class="nw">周知・徹底を</span><span class="nw">図り、</span><span class="nw">適切に</span><span class="nw">これを</span><span class="nw">取り扱います。</span></p>
 <ol class="lg-hang">
-<li>１、私たちは、利用目的を特定し、その目的の達成に必要な範囲内で個人情報を取り扱います。特定した個人情報を利用する際は本人の同意を得た利用目的の範囲内で行い、目的外利用を行わないための措置を<span class="nw">講じます。</span></li>
-<li>２、私たちは、個人情報の取得、利用、提供に関する管理規程を制定し、個人情報を適切に<span class="nw">取扱います。</span></li>
-<li>３、私たちは、個人情報の漏洩、滅失又は毀損等を防止及び是正するため、必要かつ適切な安全管理措置を<span class="nw">講じます。</span></li>
-<li>４、私たちは、当社が取り扱う個人情報に関する苦情・相談等の受付窓口を設置しお客様からご連絡があった場合、遅滞なく適切に<span class="nw">対応します。</span></li>
-<li>５、私たちは、お客様より受託業務によりお預かりし、運搬する個人情報について、お客様からの信頼に十分に応えるよう、安全かつ適切な管理を行い、また、運搬する以外の目的には使用<span class="nw">いたしません。</span></li>
-<li>６、私たちは、社内に個人情報管理委員会を設置し、個人情報の保護に関する社内体制の整備・改善、並びに全社的な教育啓蒙活動等を通して個人情報保護マネジメントシステムの継続的改善を<span class="nw">実施します。</span></li>
+<li><span class="nw">１、</span><span class="nw">私たちは、</span><span class="nw">利用目的を</span><span class="nw">特定し、</span><span class="nw">その</span><span class="nw">目的の</span><span class="nw">達成に</span><span class="nw">必要な</span><span class="nw">範囲内で</span><span class="nw">個人情報を</span><span class="nw">取り扱います。</span><span class="nw">特定した</span><span class="nw">個人情報を</span><span class="nw">利用する</span><span class="nw">際は</span><span class="nw">本人の同意を</span><span class="nw">得た</span><span class="nw">利用目的の</span><span class="nw">範囲内で</span><span class="nw">行い、</span><span class="nw">目的外利用を</span><span class="nw">行わないための</span><span class="nw">措置を</span><span class="nw">講じます。</span></li>
+<li><span class="nw">２、</span><span class="nw">私たちは、</span><span class="nw">個人情報の</span><span class="nw">取得、</span><span class="nw">利用、</span><span class="nw">提供に</span><span class="nw">関する</span><span class="nw">管理規程を</span><span class="nw">制定し、</span><span class="nw">個人情報を</span><span class="nw">適切に</span><span class="nw">取扱います。</span></li>
+<li><span class="nw">３、</span><span class="nw">私たちは、</span><span class="nw">個人情報の</span><span class="nw">漏洩、</span><span class="nw">滅失又は</span><span class="nw">毀損等を</span><span class="nw">防止及び</span><span class="nw">是正するため、</span><span class="nw">必要かつ適切な</span><span class="nw">安全管理措置を</span><span class="nw">講じます。</span></li>
+<li><span class="nw">４、</span><span class="nw">私たちは、</span><span class="nw">当社が</span><span class="nw">取り扱う</span><span class="nw">個人情報に</span><span class="nw">関する</span><span class="nw">苦情・相談等の</span><span class="nw">受付窓口を</span><span class="nw">設置し</span><span class="nw">お客様から</span><span class="nw">ご連絡があった</span><span class="nw">場合、</span><span class="nw">遅滞なく</span><span class="nw">適切に</span><span class="nw">対応します。</span></li>
+<li><span class="nw">５、</span><span class="nw">私たちは、</span><span class="nw">お客様より</span><span class="nw">受託業務により</span><span class="nw">お預かりし、</span><span class="nw">運搬する</span><span class="nw">個人情報について、</span><span class="nw">お客様からの</span><span class="nw">信頼に</span><span class="nw">十分に</span><span class="nw">応えるよう、</span><span class="nw">安全かつ</span><span class="nw">適切な</span><span class="nw">管理を</span><span class="nw">行い、</span><span class="nw">また、</span><span class="nw">運搬する</span><span class="nw">以外の</span><span class="nw">目的には</span><span class="nw">使用</span><span class="nw">いたしません。</span></li>
+<li><span class="nw">６、</span><span class="nw">私たちは、</span><span class="nw">社内に</span><span class="nw">個人情報管理委員会を</span><span class="nw">設置し、</span><span class="nw">個人情報の</span><span class="nw">保護に</span><span class="nw">関する</span><span class="nw">社内体制の</span><span class="nw">整備・改善、</span><span class="nw">並びに</span><span class="nw">全社的な</span><span class="nw">教育啓蒙活動等を</span><span class="nw">通して</span><span class="nw">個人情報保護</span><span class="nw">マネジメントシステムの</span><span class="nw">継続的改善を</span><span class="nw">実施します。</span></li>
 </ol>
@@ -164,5 +165,5 @@
 </div>
-<p>当社の個人情報保護方針に関するお問い合わせは、下記の連絡先までご連絡<span class="nw">下さい。</span></p>
+<p><span class="nw">当社の</span><span class="nw">個人情報保護方針に</span><span class="nw">関する</span><span class="nw">お問い合わせは、</span><span class="nw">下記の</span><span class="nw">連絡先まで</span><span class="nw">ご連絡下さい。</span></p>
 <div class="note-box lg-desk">
-<p class="note-title">連絡先　個人情報保護<span class="nw">管理者（本社事務所）</span></p>
+<p class="note-title"><span class="nw">連絡先</span>　<span class="nw">個人情報保護管理者</span><span class="nw">（本社事務所）</span></p>
 <p><span class="nw">電話: <a href="tel:+81-3-3935-7741">03-3935-7741</a></span>　<span class="nw">FAX:03-3935-7544</span></p>
@@ -228,3 +229,3 @@
 
-<h3>４．当社の個人情報の取扱いに関する苦情の申し出先</h3>
+<h3 id="desk">４．当社の個人情報の取扱いに関する苦情の申し出先</h3>
 <p>個人情報に関するお問合せや苦情、開示等のご請求につきましては、下記窓口で<span class="nw">受付けております。</span></p>
```

### sitepolicy.html

```diff
--- draft4-before/sitepolicy.html
+++ draft4/sitepolicy.html
@@ -130,3 +130,3 @@
 <li><a href="#disclaimer">免責事項</a></li>
-<li><a href="#cookies">Cookie・外部サービス</a></li>
+<li><a href="#cookies" aria-label="Cookie・外部サービス"><span><span class="nw">Cookie・</span><wbr><span class="nw">外部サービス</span></span></a></li>
 <li><a href="#security">セキュリティ</a></li>
@@ -143,10 +143,10 @@
 <div class="lg-doc">
-<p>当サイトに掲載している文章、写真、イラスト、図、ロゴマークなどの著作権は、有限会社三豊運輸または正当な権利を持つ第三者に<span class="nw">帰属します。</span></p>
+<p><span class="nw">当サイトに</span><span class="nw">掲載している</span><span class="nw">文章、</span><span class="nw">写真、</span><span class="nw">イラスト、</span><span class="nw">図、</span><span class="nw">ロゴマークなどの</span><span class="nw">著作権は、</span><span class="nw">有限会社三豊運輸</span><span class="nw">または</span><span class="nw">正当な</span><span class="nw">権利を</span><span class="nw">持つ</span><span class="nw">第三者に</span><span class="nw">帰属します。</span></p>
 <p>私的使用や引用など、著作権法で認められている場合を除き、当社の許可なく複製、転載、<span class="nw">改変などを</span>行うことは<span class="nw">できません。</span></p>
-<p>ただし、「写真について」に記載した写真は、それぞれのライセンスの<span class="nw">条件に従って</span><span class="nw">利用できます。</span></p>
+<p><span class="nw">ただし、</span><span class="nw">「写真について」に</span><span class="nw">記載した写真は、</span><span class="nw">それぞれの</span><span class="nw">ライセンスの</span><span class="nw">条件に従って</span><span class="nw">利用できます。</span></p>
 <h3>イラスト・地図について</h3>
-<p>当サイトのイラストは、当サイトのために作成したもので、実際の施設や車両の様子をそのまま表したものでは<span class="nw">ありません。</span>イラストの説明には「（イラスト）」と<span class="nw">記載しています。</span></p>
-<p>拠点・配送エリアなどの地図は、国土地理院の<a class="ext" href="https://www.gsi.go.jp/kankyochiri/gm_jpn.html" target="_blank" rel="noopener noreferrer"><span class="nw">「地球地図日本」<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a>をもとに、有限会社三豊運輸が<span class="nw">加工して</span><span class="nw">作成しています。</span></p>
+<p><span class="nw">当サイトの</span><span class="nw">イラストは、</span><span class="nw">当サイトのために</span><span class="nw">作成したもので、</span><span class="nw">実際の</span><span class="nw">施設や</span><span class="nw">車両の</span><span class="nw">様子を</span><span class="nw">そのまま</span><span class="nw">表したものでは</span><span class="nw">ありません。</span><span class="nw">イラストの</span><span class="nw">説明には</span>「<span class="nw">（イラスト）」と</span><span class="nw">記載しています。</span></p>
+<p>拠点・配送エリアなどの地図は、国土地理院の<a class="ext" href="https://www.gsi.go.jp/kankyochiri/gm_jpn.html" target="_blank" rel="noopener noreferrer"><span class="nw">「地球地図日本」<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a>をもとに、<span class="nw">当社が加工して</span><span class="nw">作成しています。</span></p>
 <h3>写真について</h3>
-<p>次の写真は、ウィキメディア・<span class="nw">コモンズ（<span lang="en">Wikimedia</span></span> <span lang="en">Commons</span>）で公開されているものを、各ライセンスに基づいて使用しています。掲載にあたり縮小し、ページによっては表示の際に一部を<span class="nw">切り抜いています。</span></p>
+<p><span class="nw">次の</span><span class="nw">写真は、</span><span class="nw">ウィキメディア・</span><span class="nw">コモンズ（<span lang="en">Wikimedia</span></span> <span lang="en">Commons</span><span class="nw">）で</span><span class="nw">公開されている</span><span class="nw">ものを、</span><span class="nw">各ライセンスに</span><span class="nw">基づいて</span><span class="nw">使用しています。</span><span class="nw">掲載にあたり</span><span class="nw">縮小し、</span><span class="nw">ページによっては</span><span class="nw">表示の</span><span class="nw">際に</span><span class="nw">一部を</span><span class="nw">切り抜いています。</span></p>
 <ul class="lg-photos">
@@ -181,3 +181,3 @@
 <h3>フォントについて</h3>
-<p>当サイトの文字は、フォント「<span lang="en">Noto Sans JP</span>」と「<span lang="en">Zen Old Mincho</span>」で表示しています。どちらも<span class="nw" lang="en">SIL Open Font License 1.1</span>に基づいて使用しています。</p>
+<p><span class="nw">当サイトの</span><span class="nw">文字は、</span><span class="nw">フォント</span>「<span class="nw" lang="en">Noto Sans JP</span><span class="nw">」と</span>「<span class="nw" lang="en">Zen Old Mincho</span><span class="nw">」で</span><span class="nw">表示しています。</span><span class="nw">どちらも</span><span class="nw" lang="en">SIL Open Font License 1.1</span>に<span class="nw">基づいて</span><span class="nw">使用しています。</span></p>
 <ul class="lg-links">
@@ -197,11 +197,11 @@
 <h3>当サイトへのリンク</h3>
-<p>当サイトへのリンクは、原則として自由に設定していただいて<span class="nw">構いません。</span>ただし、次のようなリンクは<span class="nw">お断りします。</span></p>
+<p><span class="nw">当サイトへの</span><span class="nw">リンクは、</span><span class="nw">原則として</span><span class="nw">自由に</span><span class="nw">設定していただいて</span><span class="nw">構いません。</span><span class="nw">ただし、</span><span class="nw">次のような</span><span class="nw">リンクは</span><span class="nw">お断りします。</span></p>
 <ul class="lg-list">
-<li>当社または当サイトの信用を損なうおそれのあるサイトからの<span class="nw">リンク</span></li>
-<li>当サイトのページを、ほかのサイトの一部であるかのように表示する<span class="nw">リンク（フレーム</span>内での<span class="nw">表示など）</span></li>
-</ul>
-<p>当サイトのページのアドレス（URL）は、予告なく変更または削除する場合が<span class="nw">あります。</span></p>
+<li><span class="nw">当社または</span><span class="nw">当サイトの</span><span class="nw">信用を</span><span class="nw">損なう</span><span class="nw">おそれのある</span><span class="nw">サイトからの</span><span class="nw">リンク</span></li>
+<li><span class="nw">当サイトのページを、</span><span class="nw">ほかのサイトの</span><span class="nw">一部であるかのように</span><span class="nw">表示する</span><span class="nw">リンク（フレーム内での</span><span class="nw">表示など）</span></li>
+</ul>
+<p><span class="nw">当サイトの</span><span class="nw">ページの</span><span class="nw">アドレス</span><span class="nw">（URL）は、</span><span class="nw">予告なく</span><span class="nw">変更または</span><span class="nw">削除する</span><span class="nw">場合が</span><span class="nw">あります。</span></p>
 <h3>外部サイトへのリンク</h3>
-<p>当サイトから外部のサイト（国土交通省、<span class="nw">e-Gov法令検索、</span>Googleマップ、プライバシーマーク制度のサイトなど）へのリンクは、新しいウィンドウで<span class="nw">開きます。</span></p>
-<p>外部サイトへ移動する際は、当サイトのどのページから移動したかという情報を、リンク先に送らない設定にしています。リンク先のサイトの内容や情報の取扱いについては、各サイトの運営者にお問い合わせ<span class="nw">ください。</span></p>
+<p><span class="nw">当サイトから</span><span class="nw">外部の</span><span class="nw">サイト</span><span class="nw">（国土交通省、</span><span class="nw">e-Gov法令検索、</span><span class="nw">Googleマップ、</span><span class="nw">プライバシーマーク</span><span class="nw">制度の</span><span class="nw">サイトなど）へのリンクは、</span><span class="nw">新しいウィンドウで</span><span class="nw">開きます。</span></p>
+<p><span class="nw">外部サイトへ</span><span class="nw">移動する</span><span class="nw">際は、</span><span class="nw">当サイトのどの</span><span class="nw">ページから</span><span class="nw">移動したかという</span><span class="nw">情報を、</span><span class="nw">リンク先に</span><span class="nw">送らない</span><span class="nw">設定にしています。</span><span class="nw">リンク先の</span><span class="nw">サイトの内容や</span><span class="nw">情報の</span><span class="nw">取扱いについては、</span><span class="nw">各サイトの</span><span class="nw">運営者に</span><span class="nw">お問い合わせください。</span></p>
 </div>
@@ -216,4 +216,4 @@
 <div class="lg-doc">
-<p>当サイトの情報は、掲載時点で正確な内容となるよう努めていますが、その正確性や完全性を保証するものではありません。当サイトの利用によって生じた損害について、当社は責任を<span class="nw">負いかねます。</span></p>
-<p>当サイトの内容は、予告なく変更または削除する場合が<span class="nw">あります。</span></p>
+<p><span class="nw">当サイトの</span><span class="nw">情報は、</span><span class="nw">掲載時点で</span><span class="nw">正確な内容となるよう</span><span class="nw">努めていますが、</span><span class="nw">その</span><span class="nw">正確性や</span><span class="nw">完全性を</span><span class="nw">保証するものではありません。</span><span class="nw">当サイトの</span><span class="nw">利用によって</span><span class="nw">生じた</span><span class="nw">損害について、</span><span class="nw">当社は</span><span class="nw">責任を負いかねます。</span></p>
+<p><span class="nw">当サイトの</span><span class="nw">内容は、</span><span class="nw">予告なく</span><span class="nw">変更または</span><span class="nw">削除する</span><span class="nw">場合が</span><span class="nw">あります。</span></p>
 </div>
@@ -228,6 +228,6 @@
 <div class="lg-doc">
-<p>当サイトは、Cookie（クッキー）を使用していません。アクセス解析ツールや、広告を配信するための仕組みも<span class="nw">使用していません。</span></p>
-<p>文字の表示に使うフォントは当サイトのサーバーから配信しており、外部のフォント配信サービスは利用していません。Googleマップなどの外部の地図サービスは、ページに埋め込んでいません。各拠点の場所は、Googleマップへのリンク（外部サイト）で<span class="nw">ご案内しています。</span></p>
+<p><span class="nw">当サイトは、</span><span class="nw">Cookie</span><span class="nw">（クッキー）を</span><span class="nw">使用していません。</span><span class="nw">アクセス解析ツールや、</span><span class="nw">広告を</span><span class="nw">配信するための</span><span class="nw">仕組みも</span><span class="nw">使用していません。</span></p>
+<p><span class="nw">文字の</span><span class="nw">表示に</span><span class="nw">使う</span><span class="nw">フォントは、</span><span class="nw">外部の</span><span class="nw">配信サービスを</span><span class="nw">使わず、</span><span class="nw">当サイトの</span><span class="nw">サーバーから</span><span class="nw">配信しています。</span><span class="nw">Googleマップなどの</span><span class="nw">外部の</span><span class="nw">地図サービスは</span><span class="nw">ページに</span><span class="nw">埋め込まず、</span><span class="nw">各拠点の</span><span class="nw">場所を</span><span class="nw">Googleマップへの</span><span class="nw">リンク</span><span class="nw">（外部サイト）で</span><span class="nw">ご案内しています。</span></p>
 <h3>フォームでお預かりする情報</h3>
-<p>お問い合わせフォームおよび採用エントリーフォームでお預かりする個人情報は、<a href="privacy.html">個人情報保護方針</a>に基づいて取り扱います。また、不正な送信を防ぐため、送信の際に送信元の<span class="nw">IPアドレスを</span><span class="nw">取得します。</span></p>
+<p><span class="nw">お問い合わせフォームおよび</span><span class="nw">採用エントリーフォームで</span><span class="nw">お預かりする</span><span class="nw">個人情報は、</span><a href="privacy.html"><span class="nw">個人情報保護方針</span></a>に<span class="nw">基づいて</span><span class="nw">取り扱います。</span><span class="nw">また、</span><span class="nw">不正な</span><span class="nw">送信を</span><span class="nw">防ぐため、</span><span class="nw">送信の</span><span class="nw">際に</span><span class="nw">送信元の</span><span class="nw">IPアドレスを</span><span class="nw">取得します。</span></p>
 </div>
@@ -243,4 +243,4 @@
 <p>当サイトとの通信は、<span lang="en">HTTPS</span>により<span class="nw">暗号化しています。</span></p>
-<p>当サイトのセキュリティ上の問題（脆弱性）にお気づきの場合は、ファイル「<a href=".well-known/security.txt" lang="en">security.txt</a>」に記載した連絡先までお知らせください。このファイルは、脆弱性の連絡先を示すための<span class="nw">仕様（<span lang="en">RFC 9116</span>）に</span><span class="nw">沿って</span><span class="nw">公開しています。</span></p>
-<p>事業やサービスについてのご質問は、<a href="contact.html#form">お問い合わせフォーム</a>または<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">承ります。</span></p>
+<p><span class="nw">当サイトの</span><span class="nw">セキュリティ上の</span><span class="nw">問題（脆弱性）に</span><span class="nw">お気づきの</span><span class="nw">場合は、</span><span class="nw">ファイル</span>「<a href=".well-known/security.txt" lang="en">security.txt</a><span class="nw">」に</span><span class="nw">記載した連絡先まで</span><span class="nw">お知らせください。</span></p>
+<p><span class="nw">事業や</span><span class="nw">サービスについてのご質問は、</span><a href="contact.html#form"><span class="nw">お問い合わせフォーム</span></a><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">承ります。</span></p>
 </div>
@@ -259,6 +259,6 @@
 <tbody>
-<tr><th scope="row">パソコン</th><td>Google Chrome、Microsoft Edge、Safari、Mozilla Firefoxの<span class="nw">各最新版</span></td></tr>
+<tr><th scope="row">パソコン</th><td><span class="nw">Google Chrome、</span><span class="nw">Microsoft Edge、</span><span class="nw">Safari、</span><span class="nw">Mozilla Firefoxの</span><span class="nw">各最新版</span></td></tr>
 <tr><th scope="row"><span class="nw">スマートフォン・</span><wbr><span class="nw">タブレット</span></th><td>iOS、Androidの<span class="nw">標準ブラウザの</span><span class="nw">最新版</span></td></tr>
-<tr><th scope="row"><span lang="en">JavaScript</span></th><td>有効にしてご覧ください。無効の場合、フォームの送信、トップページのアニメーション、拠点・配送エリアの地図の操作などの<span class="nw">機能をご利用</span><span class="nw">いただけません。</span>また、メニューボタンを押すと、メニューの代わりにサイトマップのページが<span class="nw">開きます。</span></td></tr>
-<tr><th scope="row">文字の大きさ</th><td>ブラウザの拡大・縮小機能で変更できます。WindowsはCtrlキー、Macはcommandキーを押しながら、「＋」または「－」キーを<span class="nw">押してください。</span></td></tr>
+<tr><th scope="row"><span lang="en">JavaScript</span></th><td><span class="nw">有効にしてご覧ください。</span><span class="nw">無効の場合、</span><span class="nw">フォームの</span><span class="nw">送信、</span><span class="nw">トップページの</span><span class="nw">アニメーション、</span><span class="nw">拠点・配送エリアの</span><span class="nw">地図の</span><span class="nw">操作などの</span><span class="nw">機能をご利用</span><span class="nw">いただけません。</span><span class="nw">また、</span><span class="nw">メニューボタンを</span><span class="nw">押すと、</span><span class="nw">メニューの代わりに</span><span class="nw">サイトマップの</span><span class="nw">ページが</span><span class="nw">開きます。</span></td></tr>
+<tr><th scope="row"><span class="nw">文字の</span><span class="nw">大きさ</span></th><td><span class="nw">ブラウザの</span><span class="nw">拡大・縮小機能で</span><span class="nw">変更できます。</span><span class="nw">Windowsは</span><span class="nw">Ctrlキー、</span><span class="nw">Macは</span><span class="nw">commandキーを</span><span class="nw">押しながら、</span><span class="nw">「＋」</span><span class="nw">または「－」キーを</span><span class="nw">押してください。</span></td></tr>
 </tbody>
@@ -272,8 +272,8 @@
 <div class="sec-head">
-<h2 id="accessibility-title">アクセシビリティ<wbr>について</h2>
-</div>
-<div class="lg-doc">
-<p>当サイトは、<span class="nw">JIS X 8341-3:2016</span>の適合レベルAAに準拠することを<span class="nw">目標としています。</span>対象は当サイトのすべての<span class="nw">ページです（リンク先の</span>外部サイトは<span class="nw">対象外です）。</span></p>
-<p>トップページのアニメーションには、一時停止ボタンを設けています。端末で動きを減らす設定をしている場合は、アニメーションを再生せず、止まった画面を<span class="nw">表示します。</span></p>
-<p>お気づきの点がありましたら、<a href="contact.html#form">お問い合わせフォーム</a>または<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">お知らせください。</span></p>
+<h2 id="accessibility-title">アクセシビリティ</h2>
+</div>
+<div class="lg-doc">
+<p><span class="nw">当サイトは、</span><span class="nw">JIS X 8341-3:2016</span>の<span class="nw">適合レベルAAに</span><span class="nw">準拠することを</span><span class="nw">目標としています。</span><span class="nw">対象は</span><span class="nw">当サイトの</span><span class="nw">すべての</span><span class="nw">ページです（リンク先の</span><span class="nw">外部サイトは</span><span class="nw">対象外です）。</span></p>
+<p><span class="nw">トップページの</span><span class="nw">アニメーションには、</span><span class="nw">一時停止ボタンを</span><span class="nw">設けています。</span><span class="nw">端末で</span><span class="nw">動きを</span><span class="nw">減らす</span><span class="nw">設定をしている</span><span class="nw">場合は、</span><span class="nw">アニメーションを</span><span class="nw">再生せず、</span><span class="nw">止まった</span><span class="nw">画面を</span><span class="nw">表示します。</span></p>
+<p><span class="nw">お気づきの</span><span class="nw">点がありましたら、</span><a href="contact.html#form"><span class="nw">お問い合わせフォーム</span></a><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">お知らせください。</span></p>
 </div>
```

### terms.html

```diff
--- draft4-before/terms.html
+++ draft4/terms.html
@@ -144,4 +144,4 @@
 <tbody>
-<tr data-draft="案2 運送約款（標準貨物自動車運送約款の使用）"><th scope="row">運送約款</th><td><p>当社は、国土交通大臣が定める標準貨物自動車運送<span class="nw">約款（平成2年</span>運輸省告示<span class="nw">第575号、</span>最終改正 <span class="nw">令和7年</span>国土交通省告示<span class="nw">第193号）を</span><span class="nw">使用しています。</span></p><p class="lg-ref"><a class="link-arrow ext" href="https://www.mlit.go.jp/jidosha/jidosha_tk4_000009.html" target="_blank" rel="noopener noreferrer">国土交通省：<span class="nw">標準運送約款<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a></p></td></tr>
-<tr data-draft="案2 受付日時"><th scope="row">受付日時</th><td>平日 <span class="nw">9:00〜17:00</span><span class="ledger-sub">土日祝・夏季休業・年末年始を<span class="nw">除きます。</span></span></td></tr>
+<tr data-draft="案2 運送約款（標準貨物自動車運送約款の使用）"><th scope="row">運送約款</th><td><p><span class="nw">当社は、</span><span class="nw">国土交通大臣が</span><span class="nw">定める</span><span class="nw">標準貨物自動車運送約款</span><span class="nw">（平成2年</span><span class="nw">運輸省告示</span><span class="nw">第575号、</span><span class="nw">最終改正</span> <span class="nw">令和7年</span><span class="nw">国土交通省告示</span><span class="nw">第193号）を</span><span class="nw">使用しています。</span></p><p class="lg-ref"><a class="link-arrow ext" href="https://www.mlit.go.jp/jidosha/jidosha_tk4_000009.html" target="_blank" rel="noopener noreferrer">国土交通省：<span class="nw">標準運送約款<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a></p></td></tr>
+<tr data-draft="案2 受付日時"><th scope="row">受付日時</th><td>平日 <span class="nw">9:00〜17:00</span><span class="ledger-sub">土日祝・夏季休業・<span class="nw">年末年始を</span><span class="nw">除きます。</span></span></td></tr>
 <tr><th scope="row">保険料率</th><td data-pending-fallback="保険料率">保険料率は、<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a></span>／<span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご案内しています。</span></td></tr>
@@ -164,3 +164,4 @@
 <tr data-draft="案2 倉庫寄託約款（標準倉庫寄託約款の使用）"><th scope="row"><span class="nw">倉庫</span><wbr><span class="nw">寄託約款</span></th><td><p>当社は、国土交通大臣が定める標準倉庫寄託約款を<span class="nw">使用しています。</span></p><p class="lg-ref"><a class="link-arrow ext" href="https://www.mlit.go.jp/seisakutokatsu/freight/butsuryu05100.html" target="_blank" rel="noopener noreferrer">国土交通省：<span class="nw">倉庫業法・</span><span class="nw">標準倉庫寄託約款<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a></p></td></tr>
-<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row"><span class="nw">営業時間・</span><wbr><span class="nw">休業日</span></th><td><ul class="ledger-list"><li><span class="nw">本社（板橋）：</span><span class="nw">平日 9:00〜17:00</span></li><li><span class="nw">志木営業所：</span><span class="nw">事務所 平日 9:00〜17:30、</span><span class="nw">倉庫 平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span></li></ul><p><span class="nw">月曜日・火曜日・金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span>休業日は土曜日・日曜日・祝日です。<span class="nw">ゴールデンウィーク・</span>夏季休業・年末年始の営業については、お電話でお問い合わせ<span class="nw">ください。</span></p></td></tr>
+<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row">営業時間</th><td><ul class="ledger-list"><li><span class="nw">本社（板橋）：</span><span class="nw">平日 9:00〜17:00</span></li><li><span class="nw">志木営業所：</span><span class="nw">事務所 平日 9:00〜17:30、</span><span class="nw">倉庫 平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span><span class="ledger-sub"><span class="nw">月曜日・火曜日・金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span></span></li></ul></td></tr>
+<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row">休業日</th><td>土曜日・日曜日・祝日<span class="ledger-sub"><span class="nw">ゴールデンウィーク・</span><span class="nw">夏季休業・</span><span class="nw">年末年始の</span>営業については、<span class="nw">お電話で</span><span class="nw">お問い合わせください。</span></span></td></tr>
 <tr><th scope="row">倉庫の種類</th><td data-pending-fallback="倉庫の種類"><span class="nw">事業所ごとの</span><span class="nw">倉庫の種類は、</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご案内しています。</span></td></tr>
```

### sitemap.html

```diff
--- draft4-before/sitemap.html
+++ draft4/sitemap.html
@@ -142,3 +142,2 @@
 <h2 id="sm-business-title">事業・サービス</h2>
-<p class="sec-lead">輸送・配送から倉庫保管、流通加工、<span class="nw">3PL</span>までの事業と、<span class="nw">車両・拠点の</span><span class="nw">ご案内です。</span></p>
 </div>
@@ -159,3 +158,3 @@
 <h3 class="lg-sm-title"><a href="reasons.html">選ばれる理由</a></h3>
-<p class="lg-sm-desc">数字で見る当社の体制と、お客様に<span class="nw">選ばれる理由です。</span></p>
+<p class="lg-sm-desc">数字で見る当社の体制と、印刷物・原紙の輸送や自社車両、<span class="nw">安全の仕組みなど、</span><span class="nw">4つの強みです。</span></p>
 <ul class="lg-sm-sub">
@@ -164,3 +163,2 @@
 <li><a href="reasons.html#quality">品質と安全を支える体制</a></li>
-
 </ul>
@@ -169,3 +167,3 @@
 <h3 class="lg-sm-title"><a href="fleet.html">車両・設備</a></h3>
-<p class="lg-sm-desc"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで保有する<span class="nw">32台</span>の車両と、倉庫の設備・<span class="nw">荷役機器です。</span></p>
+<p class="lg-sm-desc"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで保有する<span class="nw">32台</span>の車両と、<span class="nw">倉庫の設備・</span><span class="nw">荷役機器です。</span></p>
 <ul class="lg-sm-sub">
@@ -208,3 +206,2 @@
 <h2 id="sm-company-title">会社情報</h2>
-<p class="sec-lead">会社概要や沿革、安全への取り組みと、<span class="nw">法令に基づく</span><span class="nw">掲示事項です。</span></p>
 </div>
@@ -250,3 +247,2 @@
 <h2 id="sm-recruit-title">採用</h2>
-<p class="sec-lead">ドライバー職・倉庫スタッフの<span class="nw">募集についての</span><span class="nw">ご案内です。</span></p>
 </div>
@@ -255,3 +251,3 @@
 <h3 class="lg-sm-title"><a href="recruit.html">採用情報</a></h3>
-<p class="lg-sm-desc">ドライバー職・倉庫スタッフの仕事と、当社で働く理由、<span class="nw">選考の流れです。</span></p>
+<p class="lg-sm-desc">ドライバー職・倉庫スタッフの仕事と、<span class="nw">当社で働く理由、</span><span class="nw">選考の流れです。</span></p>
 <ul class="lg-sm-sub">
@@ -267,3 +263,3 @@
 <h3 class="lg-sm-title"><a href="recruit-requirements.html">募集要項</a></h3>
-<p class="lg-sm-desc">職種ごとの仕事内容、勤務時間、給与、休日・休暇などの<span class="nw">募集条件です。</span></p>
+<p class="lg-sm-desc">職種ごとの仕事内容、勤務時間、給与、<span class="nw">休日・休暇などの</span><span class="nw">募集条件です。</span></p>
 <ul class="lg-sm-sub">
@@ -286,12 +282,7 @@
 <h2 id="sm-info-title">ご案内</h2>
-<p class="sec-lead">お知らせ・お問い合わせと、<span class="nw">当サイトの</span><span class="nw">ご利用に</span><span class="nw">関するページです。</span></p>
 </div>
 <ul class="lg-sm-pages">
-<li class="lg-sm-page">
-<h3 class="lg-sm-title"><a href="contact.html">お問い合わせ</a></h3>
-<p class="lg-sm-desc">輸送・保管のご相談やお見積もりのご依頼を、お電話と<span class="nw">フォームで</span><span class="nw">受け付けています。</span></p>
-</li>
 <li class="lg-sm-page is-wide">
 <h3 class="lg-sm-title"><a href="news.html">お知らせ</a></h3>
-<p class="lg-sm-desc">休業日や採用など、当社からのお知らせです。</p>
+<p class="lg-sm-desc">休業日や増車、採用など、<span class="nw">当社からのご案内を</span><span class="nw">掲載しています。</span></p>
 <ul class="lg-sm-sub">
@@ -302,2 +293,10 @@
 </li>
+<li class="lg-sm-page is-wide">
+<h3 class="lg-sm-title"><a href="contact.html">お問い合わせ</a></h3>
+<p class="lg-sm-desc">輸送・保管のご相談やお見積もりのご依頼を、お電話と<span class="nw">フォームで</span><span class="nw">受け付けています。</span></p>
+<ul class="lg-sm-sub">
+<li><a href="contact.html#tel">お電話でのお問い合わせ</a></li>
+<li><a href="contact.html#form">フォームでのお問い合わせ</a></li>
+</ul>
+</li>
 <li class="lg-sm-page">
@@ -308,2 +307,3 @@
 <li><a href="privacy.html#handling">個人情報の取扱いについて</a></li>
+<li><a href="privacy.html#desk">苦情・相談窓口</a></li>
 <li><a href="privacy.html#requests">開示等の請求手続き</a></li>
@@ -313,3 +313,3 @@
 <h3 class="lg-sm-title"><a href="sitepolicy.html">サイトポリシー</a></h3>
-<p class="lg-sm-desc">著作権、リンク、Cookie・外部サービス、推奨環境など、当サイトの<span class="nw">ご利用に関する</span><span class="nw">注意事項です。</span></p>
+<p class="lg-sm-desc">著作権、リンク、<span class="nw">Cookie・外部サービス、</span>推奨環境など、当サイトの<span class="nw">ご利用に関する</span><span class="nw">注意事項です。</span></p>
 <ul class="lg-sm-sub">
```

## current vs draft4 (everything that differs from the untouched copy)

This includes the earlier draft 3 changes that draft4 already carried (shared header, footer, FAQ links), not only this build.

### privacy.html

```diff
--- current/privacy.html
+++ draft4/privacy.html
@@ -128,4 +128,5 @@
 <li><a href="#policy">基本方針</a></li>
-<li><a href="#handling">個人情報の取扱いについて</a></li>
-<li><a href="#requests">開示等の請求手続き</a></li>
+<li><a href="#handling" aria-label="個人情報の取扱いについて"><span><span class="nw">個人情報の</span><wbr><span class="nw">取扱いについて</span></span></a></li>
+<li><a href="#desk">苦情・相談窓口</a></li>
+<li><a href="#requests" aria-label="開示等の請求手続き"><span><span class="nw">開示等の</span><wbr><span class="nw">請求手続き</span></span></a></li>
 </ul>
@@ -141,12 +142,12 @@
 <p>　有限会社三豊運輸は、<span class="nw">物流事業（運送・</span><span class="nw">荷役等）を</span>メイン業務と<span class="nw">しております。</span></p>
-<p>当社業務に関連し、その活動を行うために多くの個人情報を運搬するものであるところ、特定個人情報を含む個人情報の保護が重大な責務と考え、情報主体をはじめ広く社会からの信頼を得るために、以下のとおり個人情報保護方針を定め、個人情報の保護に<span class="nw">努めます。</span></p>
+<p><span class="nw">当社業務に</span><span class="nw">関連し、</span><span class="nw">その</span><span class="nw">活動を</span><span class="nw">行うために</span><span class="nw">多くの</span><span class="nw">個人情報を</span><span class="nw">運搬するものであるところ、</span><span class="nw">特定個人情報を</span><span class="nw">含む</span><span class="nw">個人情報の</span><span class="nw">保護が</span><span class="nw">重大な責務と</span><span class="nw">考え、</span><span class="nw">情報主体をはじめ</span><span class="nw">広く</span><span class="nw">社会からの</span><span class="nw">信頼を</span><span class="nw">得るために、</span><span class="nw">以下のとおり</span><span class="nw">個人情報保護方針を</span><span class="nw">定め、</span><span class="nw">個人情報の</span><span class="nw">保護に</span><span class="nw">努めます。</span></p>
 <p class="lg-ki">記</p>
-<p>当社は、特定個人情報を含む個人情報の取扱いに関する法令、国が定める指針その他規範、社会秩序を遵守の上、当社において業務に従事する全ての者に対してその周知・徹底を図り、適切にこれを<span class="nw">取り扱います。</span></p>
+<p><span class="nw">当社は、</span><span class="nw">特定個人情報を</span><span class="nw">含む</span><span class="nw">個人情報の</span><span class="nw">取扱いに</span><span class="nw">関する</span><span class="nw">法令、</span><span class="nw">国が</span><span class="nw">定める</span><span class="nw">指針その他規範、</span><span class="nw">社会秩序を</span><span class="nw">遵守の上、</span><span class="nw">当社において</span><span class="nw">業務に</span><span class="nw">従事する</span><span class="nw">全ての者に対して</span><span class="nw">その</span><span class="nw">周知・徹底を</span><span class="nw">図り、</span><span class="nw">適切に</span><span class="nw">これを</span><span class="nw">取り扱います。</span></p>
 <ol class="lg-hang">
-<li>１、私たちは、利用目的を特定し、その目的の達成に必要な範囲内で個人情報を取り扱います。特定した個人情報を利用する際は本人の同意を得た利用目的の範囲内で行い、目的外利用を行わないための措置を<span class="nw">講じます。</span></li>
-<li>２、私たちは、個人情報の取得、利用、提供に関する管理規程を制定し、個人情報を適切に<span class="nw">取扱います。</span></li>
-<li>３、私たちは、個人情報の漏洩、滅失又は毀損等を防止及び是正するため、必要かつ適切な安全管理措置を<span class="nw">講じます。</span></li>
-<li>４、私たちは、当社が取り扱う個人情報に関する苦情・相談等の受付窓口を設置しお客様からご連絡があった場合、遅滞なく適切に<span class="nw">対応します。</span></li>
-<li>５、私たちは、お客様より受託業務によりお預かりし、運搬する個人情報について、お客様からの信頼に十分に応えるよう、安全かつ適切な管理を行い、また、運搬する以外の目的には使用<span class="nw">いたしません。</span></li>
-<li>６、私たちは、社内に個人情報管理委員会を設置し、個人情報の保護に関する社内体制の整備・改善、並びに全社的な教育啓蒙活動等を通して個人情報保護マネジメントシステムの継続的改善を<span class="nw">実施します。</span></li>
+<li><span class="nw">１、</span><span class="nw">私たちは、</span><span class="nw">利用目的を</span><span class="nw">特定し、</span><span class="nw">その</span><span class="nw">目的の</span><span class="nw">達成に</span><span class="nw">必要な</span><span class="nw">範囲内で</span><span class="nw">個人情報を</span><span class="nw">取り扱います。</span><span class="nw">特定した</span><span class="nw">個人情報を</span><span class="nw">利用する</span><span class="nw">際は</span><span class="nw">本人の同意を</span><span class="nw">得た</span><span class="nw">利用目的の</span><span class="nw">範囲内で</span><span class="nw">行い、</span><span class="nw">目的外利用を</span><span class="nw">行わないための</span><span class="nw">措置を</span><span class="nw">講じます。</span></li>
+<li><span class="nw">２、</span><span class="nw">私たちは、</span><span class="nw">個人情報の</span><span class="nw">取得、</span><span class="nw">利用、</span><span class="nw">提供に</span><span class="nw">関する</span><span class="nw">管理規程を</span><span class="nw">制定し、</span><span class="nw">個人情報を</span><span class="nw">適切に</span><span class="nw">取扱います。</span></li>
+<li><span class="nw">３、</span><span class="nw">私たちは、</span><span class="nw">個人情報の</span><span class="nw">漏洩、</span><span class="nw">滅失又は</span><span class="nw">毀損等を</span><span class="nw">防止及び</span><span class="nw">是正するため、</span><span class="nw">必要かつ適切な</span><span class="nw">安全管理措置を</span><span class="nw">講じます。</span></li>
+<li><span class="nw">４、</span><span class="nw">私たちは、</span><span class="nw">当社が</span><span class="nw">取り扱う</span><span class="nw">個人情報に</span><span class="nw">関する</span><span class="nw">苦情・相談等の</span><span class="nw">受付窓口を</span><span class="nw">設置し</span><span class="nw">お客様から</span><span class="nw">ご連絡があった</span><span class="nw">場合、</span><span class="nw">遅滞なく</span><span class="nw">適切に</span><span class="nw">対応します。</span></li>
+<li><span class="nw">５、</span><span class="nw">私たちは、</span><span class="nw">お客様より</span><span class="nw">受託業務により</span><span class="nw">お預かりし、</span><span class="nw">運搬する</span><span class="nw">個人情報について、</span><span class="nw">お客様からの</span><span class="nw">信頼に</span><span class="nw">十分に</span><span class="nw">応えるよう、</span><span class="nw">安全かつ</span><span class="nw">適切な</span><span class="nw">管理を</span><span class="nw">行い、</span><span class="nw">また、</span><span class="nw">運搬する</span><span class="nw">以外の</span><span class="nw">目的には</span><span class="nw">使用</span><span class="nw">いたしません。</span></li>
+<li><span class="nw">６、</span><span class="nw">私たちは、</span><span class="nw">社内に</span><span class="nw">個人情報管理委員会を</span><span class="nw">設置し、</span><span class="nw">個人情報の</span><span class="nw">保護に</span><span class="nw">関する</span><span class="nw">社内体制の</span><span class="nw">整備・改善、</span><span class="nw">並びに</span><span class="nw">全社的な</span><span class="nw">教育啓蒙活動等を</span><span class="nw">通して</span><span class="nw">個人情報保護</span><span class="nw">マネジメントシステムの</span><span class="nw">継続的改善を</span><span class="nw">実施します。</span></li>
 </ol>
@@ -164,5 +165,5 @@
 </div>
-<p>当社の個人情報保護方針に関するお問い合わせは、下記の連絡先までご連絡<span class="nw">下さい。</span></p>
+<p><span class="nw">当社の</span><span class="nw">個人情報保護方針に</span><span class="nw">関する</span><span class="nw">お問い合わせは、</span><span class="nw">下記の</span><span class="nw">連絡先まで</span><span class="nw">ご連絡下さい。</span></p>
 <div class="note-box lg-desk">
-<p class="note-title">連絡先　個人情報保護<span class="nw">管理者（本社事務所）</span></p>
+<p class="note-title"><span class="nw">連絡先</span>　<span class="nw">個人情報保護管理者</span><span class="nw">（本社事務所）</span></p>
 <p><span class="nw">電話: <a href="tel:+81-3-3935-7741">03-3935-7741</a></span>　<span class="nw">FAX:03-3935-7544</span></p>
@@ -228,3 +229,3 @@
 
-<h3>４．当社の個人情報の取扱いに関する苦情の申し出先</h3>
+<h3 id="desk">４．当社の個人情報の取扱いに関する苦情の申し出先</h3>
 <p>個人情報に関するお問合せや苦情、開示等のご請求につきましては、下記窓口で<span class="nw">受付けております。</span></p>
@@ -414,3 +415,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

### sitepolicy.html

```diff
--- current/sitepolicy.html
+++ draft4/sitepolicy.html
@@ -130,3 +130,3 @@
 <li><a href="#disclaimer">免責事項</a></li>
-<li><a href="#cookies">Cookie・外部サービス</a></li>
+<li><a href="#cookies" aria-label="Cookie・外部サービス"><span><span class="nw">Cookie・</span><wbr><span class="nw">外部サービス</span></span></a></li>
 <li><a href="#security">セキュリティ</a></li>
@@ -143,10 +143,10 @@
 <div class="lg-doc">
-<p>当サイトに掲載している文章、写真、イラスト、図、ロゴマークなどの著作権は、有限会社三豊運輸または正当な権利を持つ第三者に<span class="nw">帰属します。</span></p>
+<p><span class="nw">当サイトに</span><span class="nw">掲載している</span><span class="nw">文章、</span><span class="nw">写真、</span><span class="nw">イラスト、</span><span class="nw">図、</span><span class="nw">ロゴマークなどの</span><span class="nw">著作権は、</span><span class="nw">有限会社三豊運輸</span><span class="nw">または</span><span class="nw">正当な</span><span class="nw">権利を</span><span class="nw">持つ</span><span class="nw">第三者に</span><span class="nw">帰属します。</span></p>
 <p>私的使用や引用など、著作権法で認められている場合を除き、当社の許可なく複製、転載、<span class="nw">改変などを</span>行うことは<span class="nw">できません。</span></p>
-<p>ただし、「写真について」に記載した写真は、それぞれのライセンスの<span class="nw">条件に従って</span><span class="nw">利用できます。</span></p>
+<p><span class="nw">ただし、</span><span class="nw">「写真について」に</span><span class="nw">記載した写真は、</span><span class="nw">それぞれの</span><span class="nw">ライセンスの</span><span class="nw">条件に従って</span><span class="nw">利用できます。</span></p>
 <h3>イラスト・地図について</h3>
-<p>当サイトのイラストは、当サイトのために作成したもので、実際の施設や車両の様子をそのまま表したものでは<span class="nw">ありません。</span>イラストの説明には「（イラスト）」と<span class="nw">記載しています。</span></p>
-<p>拠点・配送エリアなどの地図は、国土地理院の<a class="ext" href="https://www.gsi.go.jp/kankyochiri/gm_jpn.html" target="_blank" rel="noopener noreferrer"><span class="nw">「地球地図日本」<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a>をもとに、有限会社三豊運輸が<span class="nw">加工して</span><span class="nw">作成しています。</span></p>
+<p><span class="nw">当サイトの</span><span class="nw">イラストは、</span><span class="nw">当サイトのために</span><span class="nw">作成したもので、</span><span class="nw">実際の</span><span class="nw">施設や</span><span class="nw">車両の</span><span class="nw">様子を</span><span class="nw">そのまま</span><span class="nw">表したものでは</span><span class="nw">ありません。</span><span class="nw">イラストの</span><span class="nw">説明には</span>「<span class="nw">（イラスト）」と</span><span class="nw">記載しています。</span></p>
+<p>拠点・配送エリアなどの地図は、国土地理院の<a class="ext" href="https://www.gsi.go.jp/kankyochiri/gm_jpn.html" target="_blank" rel="noopener noreferrer"><span class="nw">「地球地図日本」<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a>をもとに、<span class="nw">当社が加工して</span><span class="nw">作成しています。</span></p>
 <h3>写真について</h3>
-<p>次の写真は、ウィキメディア・<span class="nw">コモンズ（<span lang="en">Wikimedia</span></span> <span lang="en">Commons</span>）で公開されているものを、各ライセンスに基づいて使用しています。掲載にあたり縮小し、ページによっては表示の際に一部を<span class="nw">切り抜いています。</span></p>
+<p><span class="nw">次の</span><span class="nw">写真は、</span><span class="nw">ウィキメディア・</span><span class="nw">コモンズ（<span lang="en">Wikimedia</span></span> <span lang="en">Commons</span><span class="nw">）で</span><span class="nw">公開されている</span><span class="nw">ものを、</span><span class="nw">各ライセンスに</span><span class="nw">基づいて</span><span class="nw">使用しています。</span><span class="nw">掲載にあたり</span><span class="nw">縮小し、</span><span class="nw">ページによっては</span><span class="nw">表示の</span><span class="nw">際に</span><span class="nw">一部を</span><span class="nw">切り抜いています。</span></p>
 <ul class="lg-photos">
@@ -181,3 +181,3 @@
 <h3>フォントについて</h3>
-<p>当サイトの文字は、フォント「<span lang="en">Noto Sans JP</span>」と「<span lang="en">Zen Old Mincho</span>」で表示しています。どちらも<span class="nw" lang="en">SIL Open Font License 1.1</span>に基づいて使用しています。</p>
+<p><span class="nw">当サイトの</span><span class="nw">文字は、</span><span class="nw">フォント</span>「<span class="nw" lang="en">Noto Sans JP</span><span class="nw">」と</span>「<span class="nw" lang="en">Zen Old Mincho</span><span class="nw">」で</span><span class="nw">表示しています。</span><span class="nw">どちらも</span><span class="nw" lang="en">SIL Open Font License 1.1</span>に<span class="nw">基づいて</span><span class="nw">使用しています。</span></p>
 <ul class="lg-links">
@@ -197,11 +197,11 @@
 <h3>当サイトへのリンク</h3>
-<p>当サイトへのリンクは、原則として自由に設定していただいて<span class="nw">構いません。</span>ただし、次のようなリンクは<span class="nw">お断りします。</span></p>
+<p><span class="nw">当サイトへの</span><span class="nw">リンクは、</span><span class="nw">原則として</span><span class="nw">自由に</span><span class="nw">設定していただいて</span><span class="nw">構いません。</span><span class="nw">ただし、</span><span class="nw">次のような</span><span class="nw">リンクは</span><span class="nw">お断りします。</span></p>
 <ul class="lg-list">
-<li>当社または当サイトの信用を損なうおそれのあるサイトからの<span class="nw">リンク</span></li>
-<li>当サイトのページを、ほかのサイトの一部であるかのように表示する<span class="nw">リンク（フレーム</span>内での<span class="nw">表示など）</span></li>
-</ul>
-<p>当サイトのページのアドレス（URL）は、予告なく変更または削除する場合が<span class="nw">あります。</span></p>
+<li><span class="nw">当社または</span><span class="nw">当サイトの</span><span class="nw">信用を</span><span class="nw">損なう</span><span class="nw">おそれのある</span><span class="nw">サイトからの</span><span class="nw">リンク</span></li>
+<li><span class="nw">当サイトのページを、</span><span class="nw">ほかのサイトの</span><span class="nw">一部であるかのように</span><span class="nw">表示する</span><span class="nw">リンク（フレーム内での</span><span class="nw">表示など）</span></li>
+</ul>
+<p><span class="nw">当サイトの</span><span class="nw">ページの</span><span class="nw">アドレス</span><span class="nw">（URL）は、</span><span class="nw">予告なく</span><span class="nw">変更または</span><span class="nw">削除する</span><span class="nw">場合が</span><span class="nw">あります。</span></p>
 <h3>外部サイトへのリンク</h3>
-<p>当サイトから外部のサイト（国土交通省、<span class="nw">e-Gov法令検索、</span>Googleマップ、プライバシーマーク制度のサイトなど）へのリンクは、新しいウィンドウで<span class="nw">開きます。</span></p>
-<p>外部サイトへ移動する際は、当サイトのどのページから移動したかという情報を、リンク先に送らない設定にしています。リンク先のサイトの内容や情報の取扱いについては、各サイトの運営者にお問い合わせ<span class="nw">ください。</span></p>
+<p><span class="nw">当サイトから</span><span class="nw">外部の</span><span class="nw">サイト</span><span class="nw">（国土交通省、</span><span class="nw">e-Gov法令検索、</span><span class="nw">Googleマップ、</span><span class="nw">プライバシーマーク</span><span class="nw">制度の</span><span class="nw">サイトなど）へのリンクは、</span><span class="nw">新しいウィンドウで</span><span class="nw">開きます。</span></p>
+<p><span class="nw">外部サイトへ</span><span class="nw">移動する</span><span class="nw">際は、</span><span class="nw">当サイトのどの</span><span class="nw">ページから</span><span class="nw">移動したかという</span><span class="nw">情報を、</span><span class="nw">リンク先に</span><span class="nw">送らない</span><span class="nw">設定にしています。</span><span class="nw">リンク先の</span><span class="nw">サイトの内容や</span><span class="nw">情報の</span><span class="nw">取扱いについては、</span><span class="nw">各サイトの</span><span class="nw">運営者に</span><span class="nw">お問い合わせください。</span></p>
 </div>
@@ -216,4 +216,4 @@
 <div class="lg-doc">
-<p>当サイトの情報は、掲載時点で正確な内容となるよう努めていますが、その正確性や完全性を保証するものではありません。当サイトの利用によって生じた損害について、当社は責任を<span class="nw">負いかねます。</span></p>
-<p>当サイトの内容は、予告なく変更または削除する場合が<span class="nw">あります。</span></p>
+<p><span class="nw">当サイトの</span><span class="nw">情報は、</span><span class="nw">掲載時点で</span><span class="nw">正確な内容となるよう</span><span class="nw">努めていますが、</span><span class="nw">その</span><span class="nw">正確性や</span><span class="nw">完全性を</span><span class="nw">保証するものではありません。</span><span class="nw">当サイトの</span><span class="nw">利用によって</span><span class="nw">生じた</span><span class="nw">損害について、</span><span class="nw">当社は</span><span class="nw">責任を負いかねます。</span></p>
+<p><span class="nw">当サイトの</span><span class="nw">内容は、</span><span class="nw">予告なく</span><span class="nw">変更または</span><span class="nw">削除する</span><span class="nw">場合が</span><span class="nw">あります。</span></p>
 </div>
@@ -228,6 +228,6 @@
 <div class="lg-doc">
-<p>当サイトは、Cookie（クッキー）を使用していません。アクセス解析ツールや、広告を配信するための仕組みも<span class="nw">使用していません。</span></p>
-<p>文字の表示に使うフォントは当サイトのサーバーから配信しており、外部のフォント配信サービスは利用していません。Googleマップなどの外部の地図サービスは、ページに埋め込んでいません。各拠点の場所は、Googleマップへのリンク（外部サイト）で<span class="nw">ご案内しています。</span></p>
+<p><span class="nw">当サイトは、</span><span class="nw">Cookie</span><span class="nw">（クッキー）を</span><span class="nw">使用していません。</span><span class="nw">アクセス解析ツールや、</span><span class="nw">広告を</span><span class="nw">配信するための</span><span class="nw">仕組みも</span><span class="nw">使用していません。</span></p>
+<p><span class="nw">文字の</span><span class="nw">表示に</span><span class="nw">使う</span><span class="nw">フォントは、</span><span class="nw">外部の</span><span class="nw">配信サービスを</span><span class="nw">使わず、</span><span class="nw">当サイトの</span><span class="nw">サーバーから</span><span class="nw">配信しています。</span><span class="nw">Googleマップなどの</span><span class="nw">外部の</span><span class="nw">地図サービスは</span><span class="nw">ページに</span><span class="nw">埋め込まず、</span><span class="nw">各拠点の</span><span class="nw">場所を</span><span class="nw">Googleマップへの</span><span class="nw">リンク</span><span class="nw">（外部サイト）で</span><span class="nw">ご案内しています。</span></p>
 <h3>フォームでお預かりする情報</h3>
-<p>お問い合わせフォームおよび採用エントリーフォームでお預かりする個人情報は、<a href="privacy.html">個人情報保護方針</a>に基づいて取り扱います。また、不正な送信を防ぐため、送信の際に送信元の<span class="nw">IPアドレスを</span><span class="nw">取得します。</span></p>
+<p><span class="nw">お問い合わせフォームおよび</span><span class="nw">採用エントリーフォームで</span><span class="nw">お預かりする</span><span class="nw">個人情報は、</span><a href="privacy.html"><span class="nw">個人情報保護方針</span></a>に<span class="nw">基づいて</span><span class="nw">取り扱います。</span><span class="nw">また、</span><span class="nw">不正な</span><span class="nw">送信を</span><span class="nw">防ぐため、</span><span class="nw">送信の</span><span class="nw">際に</span><span class="nw">送信元の</span><span class="nw">IPアドレスを</span><span class="nw">取得します。</span></p>
 </div>
@@ -243,4 +243,4 @@
 <p>当サイトとの通信は、<span lang="en">HTTPS</span>により<span class="nw">暗号化しています。</span></p>
-<p>当サイトのセキュリティ上の問題（脆弱性）にお気づきの場合は、ファイル「<a href=".well-known/security.txt" lang="en">security.txt</a>」に記載した連絡先までお知らせください。このファイルは、脆弱性の連絡先を示すための<span class="nw">仕様（<span lang="en">RFC 9116</span>）に</span><span class="nw">沿って</span><span class="nw">公開しています。</span></p>
-<p>事業やサービスについてのご質問は、<a href="contact.html#form">お問い合わせフォーム</a>または<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">承ります。</span></p>
+<p><span class="nw">当サイトの</span><span class="nw">セキュリティ上の</span><span class="nw">問題（脆弱性）に</span><span class="nw">お気づきの</span><span class="nw">場合は、</span><span class="nw">ファイル</span>「<a href=".well-known/security.txt" lang="en">security.txt</a><span class="nw">」に</span><span class="nw">記載した連絡先まで</span><span class="nw">お知らせください。</span></p>
+<p><span class="nw">事業や</span><span class="nw">サービスについてのご質問は、</span><a href="contact.html#form"><span class="nw">お問い合わせフォーム</span></a><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">承ります。</span></p>
 </div>
@@ -259,6 +259,6 @@
 <tbody>
-<tr><th scope="row">パソコン</th><td>Google Chrome、Microsoft Edge、Safari、Mozilla Firefoxの<span class="nw">各最新版</span></td></tr>
+<tr><th scope="row">パソコン</th><td><span class="nw">Google Chrome、</span><span class="nw">Microsoft Edge、</span><span class="nw">Safari、</span><span class="nw">Mozilla Firefoxの</span><span class="nw">各最新版</span></td></tr>
 <tr><th scope="row"><span class="nw">スマートフォン・</span><wbr><span class="nw">タブレット</span></th><td>iOS、Androidの<span class="nw">標準ブラウザの</span><span class="nw">最新版</span></td></tr>
-<tr><th scope="row"><span lang="en">JavaScript</span></th><td>有効にしてご覧ください。無効の場合、フォームの送信、トップページのアニメーション、拠点・配送エリアの地図の操作などの<span class="nw">機能をご利用</span><span class="nw">いただけません。</span>また、メニューボタンを押すと、メニューの代わりにサイトマップのページが<span class="nw">開きます。</span></td></tr>
-<tr><th scope="row">文字の大きさ</th><td>ブラウザの拡大・縮小機能で変更できます。WindowsはCtrlキー、Macはcommandキーを押しながら、「＋」または「－」キーを<span class="nw">押してください。</span></td></tr>
+<tr><th scope="row"><span lang="en">JavaScript</span></th><td><span class="nw">有効にしてご覧ください。</span><span class="nw">無効の場合、</span><span class="nw">フォームの</span><span class="nw">送信、</span><span class="nw">トップページの</span><span class="nw">アニメーション、</span><span class="nw">拠点・配送エリアの</span><span class="nw">地図の</span><span class="nw">操作などの</span><span class="nw">機能をご利用</span><span class="nw">いただけません。</span><span class="nw">また、</span><span class="nw">メニューボタンを</span><span class="nw">押すと、</span><span class="nw">メニューの代わりに</span><span class="nw">サイトマップの</span><span class="nw">ページが</span><span class="nw">開きます。</span></td></tr>
+<tr><th scope="row"><span class="nw">文字の</span><span class="nw">大きさ</span></th><td><span class="nw">ブラウザの</span><span class="nw">拡大・縮小機能で</span><span class="nw">変更できます。</span><span class="nw">Windowsは</span><span class="nw">Ctrlキー、</span><span class="nw">Macは</span><span class="nw">commandキーを</span><span class="nw">押しながら、</span><span class="nw">「＋」</span><span class="nw">または「－」キーを</span><span class="nw">押してください。</span></td></tr>
 </tbody>
@@ -272,8 +272,8 @@
 <div class="sec-head">
-<h2 id="accessibility-title">アクセシビリティ<wbr>について</h2>
-</div>
-<div class="lg-doc">
-<p>当サイトは、<span class="nw">JIS X 8341-3:2016</span>の適合レベルAAに準拠することを<span class="nw">目標としています。</span>対象は当サイトのすべての<span class="nw">ページです（リンク先の</span>外部サイトは<span class="nw">対象外です）。</span></p>
-<p>トップページのアニメーションには、一時停止ボタンを設けています。端末で動きを減らす設定をしている場合は、アニメーションを再生せず、止まった画面を<span class="nw">表示します。</span></p>
-<p>お気づきの点がありましたら、<a href="contact.html#form">お問い合わせフォーム</a>または<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">お知らせください。</span></p>
+<h2 id="accessibility-title">アクセシビリティ</h2>
+</div>
+<div class="lg-doc">
+<p><span class="nw">当サイトは、</span><span class="nw">JIS X 8341-3:2016</span>の<span class="nw">適合レベルAAに</span><span class="nw">準拠することを</span><span class="nw">目標としています。</span><span class="nw">対象は</span><span class="nw">当サイトの</span><span class="nw">すべての</span><span class="nw">ページです（リンク先の</span><span class="nw">外部サイトは</span><span class="nw">対象外です）。</span></p>
+<p><span class="nw">トップページの</span><span class="nw">アニメーションには、</span><span class="nw">一時停止ボタンを</span><span class="nw">設けています。</span><span class="nw">端末で</span><span class="nw">動きを</span><span class="nw">減らす</span><span class="nw">設定をしている</span><span class="nw">場合は、</span><span class="nw">アニメーションを</span><span class="nw">再生せず、</span><span class="nw">止まった</span><span class="nw">画面を</span><span class="nw">表示します。</span></p>
+<p><span class="nw">お気づきの</span><span class="nw">点がありましたら、</span><a href="contact.html#form"><span class="nw">お問い合わせフォーム</span></a><span class="nw">または</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">お知らせください。</span></p>
 </div>
@@ -349,3 +349,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

### terms.html

```diff
--- current/terms.html
+++ draft4/terms.html
@@ -144,4 +144,4 @@
 <tbody>
-<tr data-draft="案2 運送約款（標準貨物自動車運送約款の使用）"><th scope="row">運送約款</th><td><p>当社は、国土交通大臣が定める標準貨物自動車運送<span class="nw">約款（平成2年</span>運輸省告示<span class="nw">第575号、</span>最終改正 <span class="nw">令和7年</span>国土交通省告示<span class="nw">第193号）を</span><span class="nw">使用しています。</span></p><p class="lg-ref"><a class="link-arrow ext" href="https://www.mlit.go.jp/jidosha/jidosha_tk4_000009.html" target="_blank" rel="noopener noreferrer">国土交通省：<span class="nw">標準運送約款<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a></p></td></tr>
-<tr data-draft="案2 受付日時"><th scope="row">受付日時</th><td>平日 <span class="nw">9:00〜17:00</span><span class="ledger-sub">土日祝・夏季休業・年末年始を<span class="nw">除きます。</span></span></td></tr>
+<tr data-draft="案2 運送約款（標準貨物自動車運送約款の使用）"><th scope="row">運送約款</th><td><p><span class="nw">当社は、</span><span class="nw">国土交通大臣が</span><span class="nw">定める</span><span class="nw">標準貨物自動車運送約款</span><span class="nw">（平成2年</span><span class="nw">運輸省告示</span><span class="nw">第575号、</span><span class="nw">最終改正</span> <span class="nw">令和7年</span><span class="nw">国土交通省告示</span><span class="nw">第193号）を</span><span class="nw">使用しています。</span></p><p class="lg-ref"><a class="link-arrow ext" href="https://www.mlit.go.jp/jidosha/jidosha_tk4_000009.html" target="_blank" rel="noopener noreferrer">国土交通省：<span class="nw">標準運送約款<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a></p></td></tr>
+<tr data-draft="案2 受付日時"><th scope="row">受付日時</th><td>平日 <span class="nw">9:00〜17:00</span><span class="ledger-sub">土日祝・夏季休業・<span class="nw">年末年始を</span><span class="nw">除きます。</span></span></td></tr>
 <tr><th scope="row">保険料率</th><td data-pending-fallback="保険料率">保険料率は、<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a></span>／<span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご案内しています。</span></td></tr>
@@ -164,3 +164,4 @@
 <tr data-draft="案2 倉庫寄託約款（標準倉庫寄託約款の使用）"><th scope="row"><span class="nw">倉庫</span><wbr><span class="nw">寄託約款</span></th><td><p>当社は、国土交通大臣が定める標準倉庫寄託約款を<span class="nw">使用しています。</span></p><p class="lg-ref"><a class="link-arrow ext" href="https://www.mlit.go.jp/seisakutokatsu/freight/butsuryu05100.html" target="_blank" rel="noopener noreferrer">国土交通省：<span class="nw">倉庫業法・</span><span class="nw">標準倉庫寄託約款<svg class="ico-ext" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M14 4.75h5.25V10M19.25 4.75 11 13M10 5.75H4.75v13.5h13.5V14"/></svg></span><span class="sr-only">（新しいウィンドウで開きます）</span></a></p></td></tr>
-<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row"><span class="nw">営業時間・</span><wbr><span class="nw">休業日</span></th><td><ul class="ledger-list"><li><span class="nw">本社（板橋）：</span><span class="nw">平日 9:00〜17:00</span></li><li><span class="nw">志木営業所：</span><span class="nw">事務所 平日 9:00〜17:30、</span><span class="nw">倉庫 平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span></li></ul><p><span class="nw">月曜日・火曜日・金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span>休業日は土曜日・日曜日・祝日です。<span class="nw">ゴールデンウィーク・</span>夏季休業・年末年始の営業については、お電話でお問い合わせ<span class="nw">ください。</span></p></td></tr>
+<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row">営業時間</th><td><ul class="ledger-list"><li><span class="nw">本社（板橋）：</span><span class="nw">平日 9:00〜17:00</span></li><li><span class="nw">志木営業所：</span><span class="nw">事務所 平日 9:00〜17:30、</span><span class="nw">倉庫 平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span><span class="ledger-sub"><span class="nw">月曜日・火曜日・金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span></span></li></ul></td></tr>
+<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row">休業日</th><td>土曜日・日曜日・祝日<span class="ledger-sub"><span class="nw">ゴールデンウィーク・</span><span class="nw">夏季休業・</span><span class="nw">年末年始の</span>営業については、<span class="nw">お電話で</span><span class="nw">お問い合わせください。</span></span></td></tr>
 <tr><th scope="row">倉庫の種類</th><td data-pending-fallback="倉庫の種類"><span class="nw">事業所ごとの</span><span class="nw">倉庫の種類は、</span><span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご案内しています。</span></td></tr>
@@ -261,3 +262,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```

### sitemap.html

```diff
--- current/sitemap.html
+++ draft4/sitemap.html
@@ -142,3 +142,2 @@
 <h2 id="sm-business-title">事業・サービス</h2>
-<p class="sec-lead">輸送・配送から倉庫保管、流通加工、<span class="nw">3PL</span>までの事業と、<span class="nw">車両・拠点の</span><span class="nw">ご案内です。</span></p>
 </div>
@@ -154,2 +153,3 @@
 <li><a href="business.html#flow">ご依頼の流れ</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 </ul>
@@ -158,3 +158,3 @@
 <h3 class="lg-sm-title"><a href="reasons.html">選ばれる理由</a></h3>
-<p class="lg-sm-desc">数字で見る当社の体制と、お客様に選ばれる理由、<span class="nw">よくあるご質問です。</span></p>
+<p class="lg-sm-desc">数字で見る当社の体制と、印刷物・原紙の輸送や自社車両、<span class="nw">安全の仕組みなど、</span><span class="nw">4つの強みです。</span></p>
 <ul class="lg-sm-sub">
@@ -163,3 +163,2 @@
 <li><a href="reasons.html#quality">品質と安全を支える体制</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
 </ul>
@@ -168,3 +167,3 @@
 <h3 class="lg-sm-title"><a href="fleet.html">車両・設備</a></h3>
-<p class="lg-sm-desc"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで保有する<span class="nw">32台</span>の車両と、倉庫の設備・<span class="nw">荷役機器です。</span></p>
+<p class="lg-sm-desc"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで保有する<span class="nw">32台</span>の車両と、<span class="nw">倉庫の設備・</span><span class="nw">荷役機器です。</span></p>
 <ul class="lg-sm-sub">
@@ -207,3 +206,2 @@
 <h2 id="sm-company-title">会社情報</h2>
-<p class="sec-lead">会社概要や沿革、安全への取り組みと、<span class="nw">法令に基づく</span><span class="nw">掲示事項です。</span></p>
 </div>
@@ -249,3 +247,2 @@
 <h2 id="sm-recruit-title">採用</h2>
-<p class="sec-lead">ドライバー職・倉庫スタッフの<span class="nw">募集についての</span><span class="nw">ご案内です。</span></p>
 </div>
@@ -254,3 +251,3 @@
 <h3 class="lg-sm-title"><a href="recruit.html">採用情報</a></h3>
-<p class="lg-sm-desc">ドライバー職・倉庫スタッフの仕事と、当社で働く理由、<span class="nw">選考の流れです。</span></p>
+<p class="lg-sm-desc">ドライバー職・倉庫スタッフの仕事と、<span class="nw">当社で働く理由、</span><span class="nw">選考の流れです。</span></p>
 <ul class="lg-sm-sub">
@@ -266,3 +263,3 @@
 <h3 class="lg-sm-title"><a href="recruit-requirements.html">募集要項</a></h3>
-<p class="lg-sm-desc">職種ごとの仕事内容、勤務時間、給与、休日・休暇などの<span class="nw">募集条件です。</span></p>
+<p class="lg-sm-desc">職種ごとの仕事内容、勤務時間、給与、<span class="nw">休日・休暇などの</span><span class="nw">募集条件です。</span></p>
 <ul class="lg-sm-sub">
@@ -285,12 +282,7 @@
 <h2 id="sm-info-title">ご案内</h2>
-<p class="sec-lead">お知らせ・お問い合わせと、<span class="nw">当サイトの</span><span class="nw">ご利用に</span><span class="nw">関するページです。</span></p>
 </div>
 <ul class="lg-sm-pages">
-<li class="lg-sm-page">
-<h3 class="lg-sm-title"><a href="contact.html">お問い合わせ</a></h3>
-<p class="lg-sm-desc">輸送・保管のご相談やお見積もりのご依頼を、お電話と<span class="nw">フォームで</span><span class="nw">受け付けています。</span></p>
-</li>
 <li class="lg-sm-page is-wide">
 <h3 class="lg-sm-title"><a href="news.html">お知らせ</a></h3>
-<p class="lg-sm-desc">休業日や採用など、当社からのお知らせです。</p>
+<p class="lg-sm-desc">休業日や増車、採用など、<span class="nw">当社からのご案内を</span><span class="nw">掲載しています。</span></p>
 <ul class="lg-sm-sub">
@@ -301,2 +293,10 @@
 </li>
+<li class="lg-sm-page is-wide">
+<h3 class="lg-sm-title"><a href="contact.html">お問い合わせ</a></h3>
+<p class="lg-sm-desc">輸送・保管のご相談やお見積もりのご依頼を、お電話と<span class="nw">フォームで</span><span class="nw">受け付けています。</span></p>
+<ul class="lg-sm-sub">
+<li><a href="contact.html#tel">お電話でのお問い合わせ</a></li>
+<li><a href="contact.html#form">フォームでのお問い合わせ</a></li>
+</ul>
+</li>
 <li class="lg-sm-page">
@@ -307,2 +307,3 @@
 <li><a href="privacy.html#handling">個人情報の取扱いについて</a></li>
+<li><a href="privacy.html#desk">苦情・相談窓口</a></li>
 <li><a href="privacy.html#requests">開示等の請求手続き</a></li>
@@ -312,3 +313,3 @@
 <h3 class="lg-sm-title"><a href="sitepolicy.html">サイトポリシー</a></h3>
-<p class="lg-sm-desc">著作権、リンク、Cookie・外部サービス、推奨環境など、当サイトの<span class="nw">ご利用に関する</span><span class="nw">注意事項です。</span></p>
+<p class="lg-sm-desc">著作権、リンク、<span class="nw">Cookie・外部サービス、</span>推奨環境など、当サイトの<span class="nw">ご利用に関する</span><span class="nw">注意事項です。</span></p>
 <ul class="lg-sm-sub">
@@ -394,3 +395,3 @@
 <li><a href="news.html">お知らせ</a></li>
-<li><a href="reasons.html#faq">よくあるご質問</a></li>
+<li><a href="business.html#faq">よくあるご質問</a></li>
 <li><a href="contact.html">お問い合わせ</a></li>
```
