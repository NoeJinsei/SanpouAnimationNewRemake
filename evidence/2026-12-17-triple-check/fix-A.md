# fix-A: builder A, draft5 -> draft6

Script: `evidence/2026-12-17-triple-check/fix-A.py` (exact-string replacements, each matched exactly once). Only index, reasons, business, company, network, receiving, fleet, safety, contact were in scope; index, fleet and contact had no builder-A entry, so they are unchanged.

## Fixed (8 of 8 builder-A entries)
- design-01a network.html: 志木 営業所の営業時間 cell, `月曜日・火曜日・金曜日は、` split in two guards. The label column at 320 is now 88 px (was 38), 360 and 390 are 91 px. The `.nb-spec th { white-space: nowrap }` half (design-01b) is builder X's site.css; the widths above already hold without it in this measurement.
- design-03 business.html: 3PL paragraph guards only. 390 and 1440: no split word, no particle-start line (the 1440 second line starts コストや, the last line is お手伝いします。).
- design-05 company.html: パワーゲート付き車など） and 物流アウトソーシング (2020 title) each in one guard. 320 and 390 checked: no katakana split.
- design-09 company.html: the three 拠点 entries have the parenthesis in one guard; one line at 390 and 1440.
- proof-02 safety.html: policy item 3, guards only; 1440 breaks before 乗務員は, no split word.
- proof-09a network.html: `群馬県）と` in one guard; 1440 no longer opens a line with と.
- consistency-04 reasons.html: caption now 新潟県新潟市方面への幹線輸送で利用する…; wraps cleanly at 390 and 1440.
- consistency-02 receiving.html: bar label 志木に電話する (aria-label unchanged). One line, 111 px text in a 141 px button at 320, 360 and 390.

## Not fixed
Nothing from builder A. Entries marked builder X (site.css, proposal) and B were not touched here.

## Checks (draft6, my 9 pages)
- wraps.mjs draft6 at 390 and 1440 on every changed text: overflow 0, console errors 0, no split word, no particle-start line, no 1 to 3 character last line.
- All 9 pages at 320, 360, 390, 1440: overflow 0, console errors 0.
- Links of the 9 pages: every local file and `#anchor` exists. (The four `contact.html?type=...#form` links were flagged only by my checker, which does not strip the query string; the file exists.)
- Scripts: `chkA.cjs`, `chkA2.cjs`, `wA.json` in this folder.

## Diffs draft5 vs draft6 (these 6 files only)
### network.html
```diff
236c236
< <div><dt>配送対応<span class="nw">エリア</span></dt><dd><span class="nw">関東1都6県</span>（<span class="nw">東京都・</span><span class="nw">埼玉県・</span><span class="nw">神奈川県・</span><span class="nw">千葉県・</span><span class="nw">茨城県・</span><span class="nw">栃木県・</span><span class="nw">群馬県</span>）と<span class="nw">新潟県新潟市方面</span></dd></div>
---
> <div><dt>配送対応<span class="nw">エリア</span></dt><dd><span class="nw">関東1都6県</span>（<span class="nw">東京都・</span><span class="nw">埼玉県・</span><span class="nw">神奈川県・</span><span class="nw">千葉県・</span><span class="nw">茨城県・</span><span class="nw">栃木県・</span><span class="nw">群馬県）と</span><span class="nw">新潟県新潟市方面</span></dd></div>
295c295
< <tr><th scope="row">営業時間</th><td data-draft="案4 入庫のご案内（志木営業所の営業時間）">事務所 <span class="nw">平日 9:00〜17:30</span><br>倉庫 <span class="nw">平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span><br><span class="nw">月曜日・火曜日・金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span><br>（<span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日は休業</span>）</td></tr>
---
> <tr><th scope="row">営業時間</th><td data-draft="案4 入庫のご案内（志木営業所の営業時間）">事務所 <span class="nw">平日 9:00〜17:30</span><br>倉庫 <span class="nw">平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span><br><span class="nw">月曜日・火曜日・</span><span class="nw">金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span><br>（<span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日は休業</span>）</td></tr>
```
### business.html
```diff
221c221
< <p><span class="nw">3PL</span>は、物流業務を一括して受託する<span class="nw">サービスです。</span>担当者が<span class="nw">コストや業務効率の</span><span class="nw">改善をご提案し、</span>運用の設計から<span class="nw">お手伝いします。</span></p>
---
> <p><span class="nw">3PL</span>は、物流業務を一括して受託する<span class="nw">サービスです。</span><span class="nw">担当者が</span><span class="nw">コストや業務効率の</span><span class="nw">改善をご提案し、</span><span class="nw">運用の設計から</span><span class="nw">お手伝いします。</span></p>
```
### company.html
```diff
173c173
< <tr><th scope="row">拠点</th><td><ul class="ledger-list"><li>本社（東京都板橋区）</li><li>志木営業所（埼玉県志木市）</li><li>入間営業所（埼玉県入間市）</li></ul></td></tr>
---
> <tr><th scope="row">拠点</th><td><ul class="ledger-list"><li>本社<span class="nw">（東京都板橋区）</span></li><li>志木営業所<span class="nw">（埼玉県志木市）</span></li><li>入間営業所<span class="nw">（埼玉県入間市）</span></li></ul></td></tr>
177c177
< <tr><th scope="row">保有車両</th><td><p><span class="nw">32台</span>（<span class="nw">軽1BOX〜13t車</span>／<span class="nw">ウイング車・</span>パワーゲート<span class="nw">付き車など）</span></p><p><a class="link-arrow" href="fleet.html#count">車種別の台数</a></p></td></tr>
---
> <tr><th scope="row">保有車両</th><td><p><span class="nw">32台</span>（<span class="nw">軽1BOX〜13t車</span>／<span class="nw">ウイング車・</span><span class="nw">パワーゲート付き車など）</span></p><p><a class="link-arrow" href="fleet.html#count">車種別の台数</a></p></td></tr>
202c202
< <tr><th scope="row"><span class="co-y">2020年</span><span class="co-j">令和2年</span></th><td><p class="co-ev"><span class="nw">3PL・</span>物流アウトソーシング<span class="nw">事業を本格化</span></p><p><span class="nw">輸送・保管・</span><span class="nw">流通加工を</span><span class="nw">まとめて受託する</span><span class="nw">3PLサービスを</span><span class="nw">拡充しました。</span></p></td></tr>
---
> <tr><th scope="row"><span class="co-y">2020年</span><span class="co-j">令和2年</span></th><td><p class="co-ev"><span class="nw">3PL・</span><span class="nw">物流アウトソーシング</span><span class="nw">事業を本格化</span></p><p><span class="nw">輸送・保管・</span><span class="nw">流通加工を</span><span class="nw">まとめて受託する</span><span class="nw">3PLサービスを</span><span class="nw">拡充しました。</span></p></td></tr>
```
### safety.html
```diff
209c209
< <li>乗務の前後に対面点呼・<span class="nw">アルコールチェック・</span>健康状態の確認を行い、体調に不安のある乗務員は<span class="nw">乗務させません。</span></li>
---
> <li>乗務の前後に対面点呼・<span class="nw">アルコールチェック・</span>健康状態の確認を行い、<span class="nw">体調に不安のある</span><span class="nw">乗務員は</span><span class="nw">乗務させません。</span></li>
```
### reasons.html
```diff
157c157
< <figure class="fig fig-3x2 rs-photo"><img src="assets/img/kanetsu-higashimatsuyama-960.jpg" srcset="assets/img/kanetsu-higashimatsuyama-480.jpg 480w, assets/img/kanetsu-higashimatsuyama-960.jpg 960w, assets/img/kanetsu-higashimatsuyama-1200.jpg 1200w, assets/img/kanetsu-higashimatsuyama-1600.jpg 1600w" sizes="(min-width: 1248px) 588px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="641" alt="" loading="lazy" decoding="async"><figcaption>新潟市方面への幹線輸送で利用する<span class="nw">関越自動車道（埼玉県</span><span class="nw">東松山市付近）</span><span class="credits">写真：M yanagisawa（CC0／<span lang="en">Wikimedia Commons</span>）</span></figcaption></figure>
---
> <figure class="fig fig-3x2 rs-photo"><img src="assets/img/kanetsu-higashimatsuyama-960.jpg" srcset="assets/img/kanetsu-higashimatsuyama-480.jpg 480w, assets/img/kanetsu-higashimatsuyama-960.jpg 960w, assets/img/kanetsu-higashimatsuyama-1200.jpg 1200w, assets/img/kanetsu-higashimatsuyama-1600.jpg 1600w" sizes="(min-width: 1248px) 588px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, calc(100vw - 32px)" width="960" height="641" alt="" loading="lazy" decoding="async"><figcaption>新潟県新潟市方面への幹線輸送で利用する<span class="nw">関越自動車道（埼玉県</span><span class="nw">東松山市付近）</span><span class="credits">写真：M yanagisawa（CC0／<span lang="en">Wikimedia Commons</span>）</span></figcaption></figure>
```
### receiving.html
```diff
345c345
< <a class="mb-tel" href="tel:+81-48-487-6181" aria-label="志木営業所に電話する"><svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M8.6 3.75 4.75 4.6C4.75 12.6 11.4 19.25 19.4 19.25l.85-3.85-4.1-1.8-2.05 2.05c-2.6-1.15-4.6-3.15-5.75-5.75L10.4 7.85Z"/></svg><span>電話する</span></a>
---
> <a class="mb-tel" href="tel:+81-48-487-6181" aria-label="志木営業所に電話する"><svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M8.6 3.75 4.75 4.6C4.75 12.6 11.4 19.25 19.4 19.25l.85-3.85-4.1-1.8-2.05 2.05c-2.6-1.15-4.6-3.15-5.75-5.75L10.4 7.85Z"/></svg><span>志木に電話する</span></a>
```
