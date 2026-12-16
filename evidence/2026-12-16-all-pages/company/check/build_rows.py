# Builds ../rows.json (company.html, network.html, receiving.html review, 2026-12-16).
# Each row: id, page, section, kind, now, draft, why, fact_source, needs_company_ok.
# Wording rows also carry "html": the draft with the site's <span class="nw"> break guards, ready to build,
# and "old_html": the exact markup in shots/site-mock/draft4 it replaces (used by apply_test.py).
import json, os

NW = lambda s: '<span class="nw">' + s + '</span>'
rows = []
def row(**k):
    rows.append(k)

# ---------------------------------------------------------------- company.html
row(id="company-01", page="company", section="page-head (lead under 会社案内)", kind="wording",
    now="昭和50年の創業以来、東京・板橋を拠点に、地域のお客様の荷物をお運びしてまいりました。",
    draft="本社（板橋）・志木営業所・入間営業所の3拠点で、輸送と倉庫保管を行っています。",
    html='<p class="page-head-lead">' + NW('本社（板橋）・') + NW('志木営業所・') + NW('入間営業所の') + NW('3拠点で、') + NW('輸送と倉庫保管を') + NW('行っています。') + '</p>',
    old_html='<p class="page-head-lead">昭和<span class="nw">50年</span>の創業以来、東京・板橋を拠点に、地域のお客様の荷物を<span class="nw">お運びしてまいりました。</span></p>',
    why="昭和50年 is already on this page three more times (the greeting's first line, 会社概要 創立, 沿革 1975), and the owner does not want to lean on the years. 「お運びしてまいりました」 is the register of household movers, not of a B2B carrier. The new lead states what the company is, in the site's fixed base list (COPY-STYLE §5) and the company-page wording 「…輸送と倉庫保管を行っています」 (§5). The references open a company page on the greeting or the table, not on a slogan (Kline, Marushou, Nagaoka); deleting the lead, as network.html and receiving.html do, is the other acceptable choice.",
    fact_source="3拠点 and their names: company.html 会社概要 拠点 row, feedback company.html t17; 輸送と倉庫保管: company.html meta description, COPY-STYLE §5.",
    needs_company_ok=True)

row(id="company-02", page="company", section="代表挨拶 (the 案10 sentence inside the greeting)", kind="wording",
    now="輸送の安全は、すべての業務の基本です。法令を守り、乗務前後の点呼と車両の点検を欠かさず続けることで、安全で確かな輸送に努めてまいります。",
    draft="輸送の安全は、すべての業務の基本です。法令を守り、乗務前後の点呼と車両の点検を確実に行い、安全で確かな輸送に努めてまいります。",
    html='<p data-draft="案10 代表挨拶（安全についての一文）">輸送の安全は、' + NW('すべての業務の') + NW('基本です。') + NW('法令を守り、') + '乗務前後の点呼と' + NW('車両の点検を') + NW('確実に行い、') + '安全で確かな輸送に' + NW('努めてまいります。') + '</p>',
    old_html='<p data-draft="案10 代表挨拶（安全についての一文）">輸送の安全は、すべての業務の基本です。法令を守り、乗務前後の点呼と車両の点検を欠かさず続けることで、安全で確かな輸送に<span class="nw">努めてまいります。</span></p>',
    why="「欠かさず」 on safety is ruled out: an administrative penalty about 点呼 at 入間 (安全規則第7条, 令和7年6月24日) is on record and must be published, and a signed 'never missed' would sit beside it. The new sentence is a commitment (〜行い、…努めてまいります) rather than a record. This is this project's own draft (案10, keep the attribute) but it is the sentence B-10 asks the company to approve, so the question must quote the new version.",
    fact_source="CLIENT-QUESTIONS B-10 and A-1 6③ (the sentence is listed there); the penalty: A-1 6.",
    needs_company_ok=True)

row(id="company-03", page="company", section="沿革 (2025 row)", kind="structure",
    now='<tr><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev">創業<span class="nw">50周年</span>、車両<span class="nw">32台</span>・<span class="nw">3拠点体制へ</span></p><p>…</p><p class="co-ev" data-draft="案13 沿革（2025年4月の代表取締役社長就任）"><span class="nw">4月</span>　<span class="nw">小松 雪惠が</span><span class="nw">代表取締役社長に就任</span></p></td></tr>',
    draft='<tr><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev">創業<span class="nw">50周年</span>、車両<span class="nw">32台</span>・<span class="nw">3拠点体制へ</span></p><p>(text as company-04)</p></td></tr>\n<tr data-draft="案13 沿革（2025年4月の代表取締役社長就任）"><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev"><span class="nw">4月</span>　<span class="nw">小松 雪惠が</span><span class="nw">代表取締役社長に就任</span></p></td></tr>',
    why="A change of president is its own entry on every history that has one (Marushou 「3代目　代表取締役　宇野政雄　就任」, Zenkei's handover line); hung under the 50th-anniversary paragraph it reads as a footnote, and on a 390 px phone it breaks 「4月　小松 雪惠が / 代表取締役社長に就任」. Same year, second row; no word changes. The data-draft moves from the <p> to the new <tr>.",
    fact_source="CLIENT-QUESTIONS B-13② (the old site's news item 「2025年4月 小松雪惠が代表取締役社長に就任」).",
    needs_company_ok=False)

row(id="company-04", page="company", section="沿革 (2025 row, sentence)", kind="wording",
    now="関東1都6県と新潟県新潟市方面への物流ネットワークを確立しました。次の50年に向け、人と設備への投資を続けています。",
    draft="関東1都6県と新潟県新潟市方面への物流ネットワークを確立しました。",
    html='<p>' + NW('関東1都6県と') + NW('新潟県新潟市方面への') + NW('物流ネットワークを') + NW('確立しました。') + '</p>',
    old_html='<p><span class="nw">関東1都6県</span>と新潟県新潟市方面への物流ネットワークを確立しました。次の<span class="nw">50年</span>に向け、人と設備への投資を<span class="nw">続けています。</span></p>',
    why="The greeting on the same page (word for word, cannot change) already closes on 「次の50年に向けて…着実に歩んでまいります」, so the page says 'the next 50 years' twice; a history row records what happened, and the references keep forward-looking lines out of it (the 'sounds template' pattern: 〜に向け／〜を目指して entries). It also drops one more mention of the years. The investment line is a claim, not an event, so it goes to the company rather than being cut silently.",
    fact_source="feedback company.html t37 (the company's own 2025 text, with 関東一円 later replaced by 関東1都6県 in the November pass).",
    needs_company_ok=True)

row(id="company-05", page="company", section="沿革 (2020 row, sentence)", kind="wording",
    now="輸送・保管・流通加工をひとつの窓口でお引き受けする体制を整え、物流業務をまとめて受託する3PLサービスを拡充しました。",
    draft="輸送・保管・流通加工をまとめて受託する3PLサービスを拡充しました。",
    html='<p>' + NW('輸送・保管・') + NW('流通加工を') + NW('まとめて受託する') + NW('3PLサービスを') + NW('拡充しました。') + '</p>',
    old_html='<p>輸送・保管・流通加工をひとつの窓口でお引き受けする体制を整え、物流業務をまとめて受託する<span class="nw">3PL</span>サービスを<span class="nw">拡充しました。</span></p>',
    why="「ひとつの窓口でお引き受け」 is already in the greeting a screen above (verbatim), and the wording study counted 窓口 9 times on 4 pages and お引き受け 21 times; the sentence said 'one window' and 'bundled contracting' for the same thing. History entries are one fact each (Kline, Zenkei, Nagaoka). It also ends the 1440 px split 「まとめ / て」.",
    fact_source="company.html 沿革 2020 row (event line unchanged); 3PL = 物流業務の一括受託 (COPY-STYLE §2).",
    needs_company_ok=True)

row(id="company-06", page="company", section="沿革 (2012 row, sentence)", kind="wording",
    now="個人情報を適切に取り扱う体制が認められ、プライバシーマークの付与認定を受けました。",
    draft="(delete the sentence; the row keeps its event line 「プライバシーマークの付与認定」)",
    html='<tr><th scope="row"><span class="co-y">2012年</span><span class="co-j">平成24年</span></th><td><p class="co-ev">プライバシーマークの<span class="nw">付与認定</span></p></td></tr>',
    old_html='<p>個人情報を適切に取り扱う体制が認められ、プライバシーマークの付与認定を<span class="nw">受けました。</span></p>',
    why="The sentence repeats the event line above it word for word (付与認定 twice in one cell). The company's own correction for this row was the event alone, with no sentence (t35 「2012平成24年 Pマーク（プライバシーマーク）認定」); one-line rows are what small carriers show (Kline, Zenkei). The registration number stays in 会社概要 認証.",
    fact_source="feedback company.html t35; C-8 (the first year is still being asked; the row's year does not change).",
    needs_company_ok=False)

row(id="company-07", page="company", section="沿革 (1998 row, sentence)", kind="wording",
    now="埼玉県入間市に営業所を開設し、関東北西部方面への配送体制を強化しました。",
    draft="埼玉県入間市に開設し、関東北西部方面への配送体制を強化しました。",
    html='<p>' + NW('埼玉県入間市に') + NW('開設し、') + NW('関東北西部方面への') + NW('配送体制を') + NW('強化しました。') + '</p>',
    old_html='<p>埼玉県入間市に営業所を開設し、関東北西部方面への配送体制を<span class="nw">強化しました。</span></p>',
    why="The event line directly above already says 「入間営業所を開設」; 「営業所を開設」 twice in two lines is the kind of echo a reader notices. The place and the purpose stay.",
    fact_source="company.html 沿革 1998 row; 入間 role 関東北西部エリアの配送拠点 (COPY-STYLE §5, feedback network.html t39).",
    needs_company_ok=True)

row(id="company-08", page="company", section="沿革 (2008 row, sentence)", kind="wording",
    now="埼玉県志木市に営業所を開設するとともに倉庫業の登録を受け、輸送に加えて保管・流通加工へと事業を広げました。",
    draft="埼玉県志木市に開設するとともに倉庫業の登録を受け、保管・流通加工へと事業を広げました。",
    html='<p>' + NW('埼玉県志木市に') + NW('開設するとともに') + NW('倉庫業の登録を受け、') + NW('保管・流通加工へと') + NW('事業を') + NW('広げました。') + '</p>',
    old_html='<p>埼玉県志木市に営業所を開設するとともに倉庫業の登録を受け、輸送に加えて保管・流通加工へと事業を<span class="nw">広げました。</span></p>',
    why="Same echo as 1998 (「志木営業所を開設」 is the event line). 「輸送に加えて…へと広げました」 says 'in addition' twice. On a phone the sentence splits 「輸 / 送」 and 「事 / 業」, and on desktop 「流 / 通加工」; the new markup stops all three. The 倉庫業 claim is unchanged (A-2-8 still open).",
    fact_source="company.html 沿革 2008 row; WORDING-CHANGES-2026-11 (登録を受け); CLIENT-QUESTIONS A-2-8.",
    needs_company_ok=True)

row(id="company-09", page="company", section="沿革 (1975 and 1985 rows)", kind="layout",
    now="地元の商店や工場の荷物を運ぶ地域配送から、三豊運輸の歩みが始まりました。／事業の拡大に伴い、関東1都6県への輸送体制を整えました。平成2年の貨物自動車運送事業法の施行により、現在の一般貨物自動車運送事業の許可に移行しています。",
    draft='<p>地元の<span class="nw">商店や工場の</span><span class="nw">荷物を運ぶ</span><span class="nw">地域配送から、</span>三豊運輸の歩みが<span class="nw">始まりました。</span></p>\n<p>事業の拡大に伴い、<span class="nw">関東1都6県への</span><span class="nw">輸送体制を</span><span class="nw">整えました。</span><span class="nw">平成2年の</span><span class="nw">貨物自動車運送事業法の</span><span class="nw">施行により、</span>現在の<span class="nw">一般貨物自動車運送事業の</span><span class="nw">許可に</span><span class="nw">移行しています。</span></p>',
    why="Wording kept; only break guards added. Measured at 390 px today: 「地 / 域配送」, 「関東1都6県へ / の」, 「施行に / より」, 「一般貨物自動車運送 / 事業」 (check/wraps-before.txt).",
    fact_source="No fact touched.",
    needs_company_ok=False)

row(id="company-10", page="company", section="本社アクセス (#access) and the page index", kind="structure",
    now='<h2 id="access-title">本社アクセス</h2> … <table class="ledger co-access"><caption class="sr-only">本社の所在地と連絡先</caption><tbody><tr><th scope="row">名称</th><td>有限会社三豊運輸 本社</td></tr><tr><th scope="row">所在地</th>…</tr><tr><th scope="row">電話番号</th>…</tr><tr><th scope="row">FAX番号</th>…</tr><tr><th scope="row">受付時間</th>…</tr><tr><th scope="row">アクセス</th>…</tr></tbody></table>  (page index: <li><a href="#access">本社アクセス</a></li>)',
    draft='<h2 id="access-title">本社へのアクセス</h2> … <table class="ledger co-access">\n<caption class="sr-only">本社へのアクセス</caption>\n<tbody>\n<tr><th scope="row">所在地</th><td><span class="nw">〒175-0083</span><br><span class="nw">東京都板橋区</span><span class="nw">徳丸3-35-9</span></td></tr>\n<tr><th scope="row">アクセス</th><td>東武東上線 <span class="nw">東武練馬駅より</span><span class="nw">車で数分。</span><span class="nw">首都高速・</span><span class="nw">関越自動車道への</span>アクセスも<span class="nw">良好です。</span></td></tr>\n</tbody>\n</table>\n(page index: <li><a href="#access">本社へのアクセス</a></li>; the Google Maps link, the map and its credit stay as they are; id="access" stays, so sitemap.html#access still works)',
    why="The 本社 address, phone and FAX are on this page four times: 会社概要, the 本社 card in 拠点一覧, this table, and the footer, plus the CTA band's phone; the reception hours a fifth. Under 'one fact, one home' the access block keeps what it alone carries, the route, with the address beside it because a visitor reads them together. Shinozaki's table has exactly this: a 本社所在地 row followed by 本社へのアクセス, and 本社へのアクセス is also the clearer heading than the clipped 本社アクセス.",
    fact_source="All removed values remain on the page: 会社概要 (名称, 所在地, 電話・受付時間, FAX) and the 本社 card; route text from feedback company.html t50.",
    needs_company_ok=False)

row(id="company-11", page="company", section="拠点一覧 (#bases, lead)", kind="wording",
    now="役割の異なる3つの拠点が連携し、輸送・保管・流通加工をお引き受けしています。",
    draft="(delete the lead; each card already carries its role line)",
    html="",
    old_html='<p class="sec-lead">役割の異なる<span class="nw">3つの拠点</span>が連携し、輸送・保管・流通加工を<span class="nw">お引き受けしています。</span></p>',
    why="The three cards right under it each state their role (本社機能・配車管理・倉庫保管・運行拠点 / 倉庫保管・加工・在庫管理・運行拠点 / 関東北西部エリアの配送拠点), so the lead says it once more in the abstract; network.html prints nearly the same sentence (with 一貫して). The November pass cut 29 such 'this section is about…' leads; this one was missed. Office lists on the references open straight on the offices (Juwa, Saitama, Kline).",
    fact_source="Roles: COPY-STYLE §5, feedback network.html t28/t39. Nothing lost.",
    needs_company_ok=True)

row(id="company-12", page="company", section="拠点一覧 (#bases, the three cards)", kind="design",
    now='<li class="base-card"><figure class="base-pic"><img src="assets/img/art-itabashi-exit-960.jpg" … alt=""><figcaption>「板橋 出口」の標識と三豊運輸のトラック（イラスト）</figcaption></figure><div class="base-body">…</div></li>  (and the same for 志木 art-warehouse and 入間 art-processing)',
    draft='<li class="base-card"><div class="base-body">…unchanged…</div></li>  (remove the three <figure class="base-pic"> blocks on company.html only; network.html keeps them)',
    why="The same three drawings with the same captions are on network.html, one click away, and none of them shows the actual depot; here they turn a compact office list into three tall picture cards (on a 390 px phone, three 3:2 pictures of about 240 px each, plus two-line captions). Company pages list offices as text blocks: 〒, address, TEL, FAX (Juwa, Saitama, Kline, Nagaoka). The cards keep the 入庫のご案内 link and the 拠点・配送エリアを見る button. When the company's own depot photos arrive (Nov-19 character 6), they belong on network.html first.",
    fact_source="No fact touched (images are decorative, alt=\"\").",
    needs_company_ok=False)

row(id="company-13", page="company", section="会社概要 (事業内容 row)", kind="layout",
    now="一般貨物自動車運送事業／倉庫業／流通加工／3PL・物流アウトソーシング",
    draft='<td><ul class="ledger-list"><li>一般貨物自動車運送事業</li><li>倉庫業</li><li>流通加工</li><li><span class="nw">3PL・</span><span class="nw">物流アウトソーシング</span></li></ul></td>',
    why="On a 390 px phone the slashes wrap into 「一般貨物自動車運送事業／ / 倉庫業／流通加工／3PL・ / 物流アウトソーシング」, so 3PL is cut from its own name. Japanese company tables put 事業内容 one item per line without marks (the typical form on 14 of 15 sites read), and this table already does that in its 拠点 and 許認可 rows with ledger-list. Same words.",
    fact_source="No fact touched.",
    needs_company_ok=False)

row(id="company-14", page="company", section="会社概要 (創立 row label)", kind="wording",
    now="創立",
    draft="設立 (only if 昭和50年（1975年）1月31日 is the date the 有限会社 was incorporated; if trading began earlier or the company was incorporated later, two rows: 創業 and 設立, as Marushou and Juwa show)",
    html="",
    old_html="",
    why="設立 is the row on 14 of 15 company tables read; 創立 appears nowhere else on this site, while 創業 is used everywhere else, so a business reader sees two words for what may be two facts. The date itself is the open question C-1, so only the company can settle the label.",
    fact_source="CLIENT-QUESTIONS C-1; 2026-11-19 review, convention 10.",
    needs_company_ok=True)

row(id="company-15", page="company", section="会社概要 (対応エリア row label)", kind="wording",
    now="対応エリア",
    draft="配送対応エリア",
    html='<tr><th scope="row">配送対応エリア</th>',
    old_html='<tr><th scope="row">対応エリア</th>',
    why="COPY-STYLE §2 fixes 配送対応エリア as the heading and label for this area, and network.html's h2, legend and table all use it; this row is the one place with the clipped form. A 表記ゆれ fix, which §0 allows on the company's text.",
    fact_source="COPY-STYLE §2 (配送対応エリア); network.html #area.",
    needs_company_ok=False)

row(id="company-16", page="company", section="section eyebrows (Message, History, Access)", kind="design",
    now='<p class="en-label" lang="en" aria-hidden="true">Message</p> … History … Access  (会社概要, 拠点一覧 and 関連ページ have none)',
    draft="(remove the three en-label paragraphs on this page; keep the page-head label 「Company」) — or, if the owner prefers eyebrows, give one to every h2 on the page",
    why="Three of the six h2s carry an English eyebrow and three do not, which on desktop looks like an omission (the 2026-11-19 review records it as the side effect of cutting roman labels to a closed vocabulary; the owner listed 'English eyebrow labels used unevenly' as open on 2026-12-16). The references that use eyebrows use them on every section or none (Marushou, Nakayama). The labels are aria-hidden, so nothing is lost to a screen reader.",
    fact_source="Design only.",
    needs_company_ok=False)

# ---------------------------------------------------------------- network.html
row(id="network-01", page="network", section="配送対応エリア (text under the map)", kind="wording",
    now="本社（板橋）・志木営業所・入間営業所の3拠点を起点に、定期便をはじめとする配送を行っています。首都高速・関越自動車道へのアクセスがよい立地を生かし、関東1都6県への配送から新潟県新潟市方面への幹線輸送まで対応しています。",
    draft="本社（板橋）・志木営業所・入間営業所の3拠点から、定期便などの配送を行っています。首都高速・関越自動車道へのアクセスがよい立地を生かし、新潟県新潟市方面への幹線輸送にも対応しています。",
    html='<p class="nb-sum-text">' + NW('本社（板橋）・') + NW('志木営業所・') + NW('入間営業所の') + NW('3拠点から、') + NW('定期便などの') + NW('配送を') + NW('行っています。') + NW('首都高速・') + NW('関越自動車道への') + 'アクセスが' + NW('よい立地を') + '生かし、' + NW('新潟県新潟市方面への') + NW('幹線輸送にも') + NW('対応しています。') + '</p>',
    old_html='<p class="nb-sum-text">本社（板橋）・志木営業所・入間営業所の<span class="nw">3拠点</span>を起点に、定期便をはじめとする配送を行っています。首都高速・<span class="nw">関越自動車道への</span>アクセスが<span class="nw">よい立地を</span>生かし、<span class="nw">関東1都6県</span>への<span class="nw">配送から</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送まで</span><span class="nw">対応しています。</span></p>',
    why="「関東1都6県と新潟県新潟市方面」 is on this first screen four times (the lead, the map panel, this paragraph, the table beside it, which lists all seven prefectures); this paragraph is the one that can drop it. 「3拠点を起点に」 was already judged stiff in the November pass (起点・拠点, WORDING-CHANGES), and 「〜をはじめとする」 is written-report filler. Every fact stays: 3拠点, 定期便, highway access, 幹線輸送 to 新潟市方面; 関東1都6県 stays in the table right beside it.",
    fact_source="network.html #area (lead, map panel 主な輸送, table); highway access: feedback company.html t50 and network.html cards.",
    needs_company_ok=True)

row(id="network-02", page="network", section="拠点案内 (#bases, lead)", kind="wording",
    now="役割の異なる3つの拠点が連携し、輸送・保管・流通加工を一貫してお引き受けしています。",
    draft="(delete the lead; the role line under each card name says it)",
    html="",
    old_html='<p class="sec-lead">役割の異なる<span class="nw">3つの拠点</span>が連携し、輸送・保管・流通加工を<span class="nw">一貫して</span><span class="nw">お引き受けしています。</span></p>',
    why="「一貫して」 is on the project's list of stock filler, and the sentence is a near copy of company.html's 拠点一覧 lead. The three cards that follow each name their role in the line under the heading. Office pages on the references go straight to the offices (Shinozaki, Juwa, Saitama).",
    fact_source="Roles: feedback network.html t28/t39, COPY-STYLE §5. Nothing lost.",
    needs_company_ok=True)

row(id="network-03", page="network", section="配送対応エリア (note under the table)", kind="wording",
    now="※上記エリア外への輸送についても、まずはお気軽にご相談ください。",
    draft="※上記エリア外への輸送も、ご相談に応じます。",
    html='<p class="note nb-sum-note">※上記エリア外への輸送も、' + NW('ご相談に') + NW('応じます。') + '</p>',
    old_html='<p class="note nb-sum-note">※上記エリア外への輸送についても、<span class="nw">まずはお気軽に</span><span class="nw">ご相談ください。</span></p>',
    why="「まずはお気軽に」 is the boilerplate the wording study and stop-ai-slop-jp flag, and the same page ends on the CTA band's 「まずはお気軽にお問い合わせください」. A note under a coverage table states the rule plainly; 「ご相談に応じます」 is the usual form on carrier coverage pages and keeps the offer.",
    fact_source="network.html (the existing note); no fact added.",
    needs_company_ok=True)

row(id="network-04", page="network", section="本社（板橋） card table and side column", kind="structure",
    now="所在地／電話番号／FAX番号／施設／軒高／保管方式／温度帯／荷役機器／アクセス／営業時間 (10 rows)",
    draft='<tbody>\n<tr><th scope="row">所在地</th><td><span class="nw">〒175-0083</span><br><span class="nw">東京都板橋区</span><span class="nw">徳丸3-35-9</span></td></tr>\n<tr><th scope="row">アクセス</th><td>東武東上線 <span class="nw">東武練馬駅より</span><span class="nw">車で数分。</span><span class="nw">首都高速・</span><span class="nw">関越自動車道への</span>アクセスも<span class="nw">良好です。</span></td></tr>\n<tr><th scope="row">電話番号</th><td><a href="tel:+81-3-3935-7741">03-3935-7741</a></td></tr>\n<tr><th scope="row">FAX番号</th><td><span class="nw">03-3935-7544</span></td></tr>\n<tr data-draft="案2 営業時間・休業日（倉庫）"><th scope="row">営業時間</th><td>倉庫 <span class="nw">平日 9:00〜17:00</span><br>（<span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日は休業</span>）</td></tr>\n<tr><th scope="row">施設</th><td>倉庫 <span class="nw">990㎡（300坪）</span></td></tr>\n</tbody>\n+ in .nb-side, after the Google Maps link: <p class="nb-maplink"><a class="link-arrow" href="fleet.html#equipment">倉庫設備・<span class="nw">荷役機器を見る</span></a></p>',
    why="Two fixes. ORDER: what locates and reaches a depot first (address, route, phone, FAX, hours), then what it has; today the route sits ninth, below the forklift count, and the hours last (the references put access right after the address: Marushou, Zenkei; Shinozaki's 本社へのアクセス follows 本社所在地). ONE HOME: 軒高, 保管方式, 温度帯 and 荷役機器 are printed word for word in fleet.html #equipment, so when the company answers C-3/C-4 two pages must change; the 2026-11-19 ruling (convention 5) gives the full spec to fleet.html and one 施設 line to the depot card, with a link. The link text is the one draft 3 already uses on index.html.",
    fact_source="All values unchanged; the four moved rows stay on fleet.html #equipment (C-3, C-4).",
    needs_company_ok=False)

row(id="network-05", page="network", section="志木営業所 card table and side column", kind="structure",
    now="所在地／電話番号／FAX番号／施設／主な機能／開設／軒高／保管方式／温度帯／荷役機器／ヤード／アクセス／営業時間 (13 rows)",
    draft='<tbody>\n<tr><th scope="row">所在地</th><td><span class="nw">〒353-0001</span><br><span class="nw">埼玉県志木市</span><span class="nw">上宗岡2-11-30</span></td></tr>\n<tr><th scope="row">アクセス</th><td><span class="nw">首都高速・</span><span class="nw">外環自動車道・</span><span class="nw">関越自動車道への</span>アクセスが<span class="nw">良好です。</span></td></tr>\n<tr><th scope="row">電話番号</th><td><a href="tel:+81-48-487-6181">048-487-6181</a></td></tr>\n<tr><th scope="row">FAX番号</th><td><span class="nw">048-487-6184</span></td></tr>\n<tr><th scope="row">営業時間</th><td data-draft="案4 入庫のご案内（志木営業所の営業時間）">(unchanged)</td></tr>\n<tr><th scope="row">開設</th><td><span class="nw">2008年（平成20年）</span></td></tr>\n<tr><th scope="row">施設</th><td>倉庫 <span class="nw">1,460㎡（442坪）</span><br>加工所 <span class="nw">270㎡（82坪）</span></td></tr>\n<tr><th scope="row">主な機能</th><td><span class="nw">入出庫・</span><span class="nw">ピッキング・</span><span class="nw">検品・</span><span class="nw">梱包・</span><span class="nw">セット組み</span></td></tr>\n<tr><th scope="row">ヤード</th><td><span class="nw">全長18mの</span><span class="nw">トレーラーが</span><span class="nw">乗り入れ可能な</span><span class="nw">荷捌きヤード</span></td></tr>\n</tbody>\n+ the same fleet.html#equipment link in .nb-side, after the Google Maps link and before the 入庫のご案内 button',
    why="Same two fixes as network-04. The ヤード row stays here because it answers a depot question (can my 18m trailer get in), the one a driver or shipper asks of 志木 in particular; it is also on fleet.html, which is acceptable for the depot's one distinctive fact. 13 rows become 9, so the three cards stop being 10 / 13 / 5 rows tall.",
    fact_source="All values unchanged; 軒高, 保管方式, 温度帯, 荷役機器 stay on fleet.html #equipment (C-3, C-4, C-5).",
    needs_company_ok=False)

row(id="network-06", page="network", section="入間営業所 card table", kind="structure",
    now="所在地／電話番号／FAX番号／主な機能／開設",
    draft='<tbody>\n<tr><th scope="row">所在地</th>…</tr>\n<tr><th scope="row">電話番号</th>…</tr>\n<tr><th scope="row">FAX番号</th>…</tr>\n<tr><th scope="row">開設</th><td><span class="nw">1998年（平成10年）</span></td></tr>\n<tr><th scope="row">主な機能</th><td>ルート配送</td></tr>\n</tbody>',
    why="The same row order as the other two cards (contact, then 開設, then what the depot does), so a reader comparing the three finds each row in the same place. When the company sends 入間's nearest IC (C-7), an アクセス row goes under 所在地 as on the other two.",
    fact_source="No fact touched.",
    needs_company_ok=False)

row(id="network-07", page="network", section="拠点案内 card heading lines", kind="layout",
    now="Googleマップで本社（板橋）の場所を見る (wraps 「Googleマップで / 本社（板橋）の場所を見る」 on a phone)",
    draft="(no change proposed now; listed so the build does not 'fix' it into something worse: the break falls between two whole phrases and reads fine)",
    why="Checked on the 390 px screenshots and kept. Recorded so a later pass does not add a CSS rule for it.",
    fact_source="—",
    needs_company_ok=False)

# ---------------------------------------------------------------- receiving.html
row(id="receiving-01", page="receiving", section="入出庫の予約と受付時間 (#reserve) and 営業時間・休業日 (#hours)", kind="structure",
    now="#reserve: 予約枠／ご予約方法／当日のご予約／受付時間（16:30まで。当社の積み込みもありますので、なるべく15:00までにお越しください。）／昼休憩. Then a separate section #hours 「志木営業所の営業時間・休業日」: 事務所 平日 9:00〜17:30／倉庫 平日 8:00〜12:00／13:00〜16:30 月曜日・火曜日・金曜日は、12:00〜13:00も入出庫が可能です。／休業日 土曜日・日曜日・祝日, and the note 「ゴールデンウィーク・夏季休業・年末年始の営業については、お電話でお問い合わせください。」",
    draft='#reserve tbody:\n<tr><th scope="row">予約枠</th><td>午前は<span class="nw">8:00・</span><span class="nw">8:30・</span><span class="nw">9:00の</span><span class="nw">予約枠が</span><span class="nw">あります。</span></td></tr>\n<tr><th scope="row">ご予約方法</th>(unchanged)</tr>\n<tr><th scope="row"><span class="nw">当日の</span><span class="nw">ご予約</span></th>(unchanged)</tr>\n<tr><th scope="row">受付時間</th><td><span class="nw">16:30まで。</span>当社の積み込みも<span class="nw">ありますので、</span>なるべく<span class="nw">15:00までに</span><span class="nw">お越しください。</span></td></tr>\n<tr><th scope="row">昼休憩</th><td><span class="nw">水曜日・</span><span class="nw">木曜日は</span><span class="nw">12:00〜13:00が</span><span class="nw">昼休憩のため、</span><span class="nw">入出庫が</span><span class="nw">できません。</span><span class="nw">月曜日・</span><span class="nw">火曜日・</span><span class="nw">金曜日は、</span><span class="nw">昼の時間帯も</span><span class="nw">入出庫が</span><span class="nw">可能です。</span></td></tr>\n<tr><th scope="row">休業日</th><td><span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日</span><br><span class="nw">ゴールデンウィーク・</span><span class="nw">夏季休業・</span><span class="nw">年末年始の</span>受付日は、<span class="nw">お電話で</span><span class="nw">ご確認ください。</span></td></tr>\nThen delete <section id="hours"> and its page-index item 「営業時間・休業日」. (sitemap.html line 197 links receiving.html#hours: move that id to the 休業日 <tr>, or drop the sitemap line.)',
    why="The warehouse hours are on this page three times and the lunch rule four (the #status lead, the live timetable, #reserve 昼休憩, #hours 倉庫); the 2026-11-19 review asked for one home (convention 12) and stopped only because the text is 案4. Every fact survives once in #reserve, which works without JavaScript: 16:30 and 15:00, the 水・木 break and the 月・火・金 exception, the closing days, and the holiday-season note (worded as the live widget words it). The office hours stay in the call box and the 所在地 table. Daiwa's driver page is this shape: one table per site, times and closing days in the same table, no separate prose block. The B-4 question quotes the old 倉庫 row, so its 制作メモ list of places must be updated with the build.",
    fact_source="receiving.html 案4 (old site 入庫案内, 2023年7月更新); CLIENT-QUESTIONS B-4, F-6; no value changed.",
    needs_company_ok=False)

row(id="receiving-02", page="receiving", section="受付時間の確認 (#status, line under the timetable)", kind="structure",
    now="受付は16:30までです。当社の積み込みもありますので、なるべく15:00までにお越しください。",
    draft="(delete <p class=\"rc-foot\">; the same two facts are the 受付時間 row of #reserve, two sections down)",
    why="Printed twice word for word on one page (here and #reserve 受付時間). The live timetable above it already draws the day ending at 16:30; the 15:00 request is a planning rule and belongs with the booking rules. One fewer block on the phone's first two screens, where the driver wants the state and the phone number.",
    fact_source="Both facts remain in #reserve (案4).",
    needs_company_ok=False)

row(id="receiving-03", page="receiving", section="ご来場時のお願い (#rules, order)", kind="structure",
    now="01 8:00より前は…10分前まではご入場いただけません。 02 ご入場後は、事務所で受付表に… 03 ご退場の前に… 04 9:00以降に25tクラスの大型車両でお越しの場合は… 05 時間内にご到着いただいた場合でも、混雑状況によっては…",
    draft='<ol class="rc-rules" data-draft="案4 入庫のご案内（旧サイト2023年7月更新の内容）">\n<li><span class="nw">9:00以降</span>に<span class="nw">25t</span>クラスの大型車両で<span class="nw">お越しの場合は、</span><span class="nw">ご入場の前に</span><span class="nw">ご連絡ください。</span></li>\n<li><span class="nw">8:00より前は</span><span class="nw">当社の積み込みが</span><span class="nw">あるため、</span><span class="nw">ご予約時刻の</span><span class="nw">10分前までは</span><span class="nw">ご入場</span><span class="nw">いただけません。</span></li>\n<li>時間内にご到着いただいた<span class="nw">場合でも、</span><span class="nw">混雑状況によっては</span><span class="nw">お待ちいただく</span><span class="nw">ことが</span><span class="nw">あります。</span></li>\n<li>ご入場後は、事務所で受付表にご記入のうえ、伝票を<span class="nw">フォークリフト</span>の担当者に<span class="nw">お渡しください。</span></li>\n<li>ご退場の前に、終了時刻を受付表に<span class="nw">ご記入ください。</span></li>\n</ol>',
    why="The five rules, word for word, in the order a driver meets them: before setting off (25t), arriving (10 minutes), waiting (混雑), at the office (受付表・伝票), leaving (終了時刻). Today the call-ahead rule comes fourth, after the driver has already been told how to leave. Daiwa's driver table runs in the same order (入場口 → 受付場所 → 呼出方法). Also fixes the 390 px split 「あるた / め」 in the 8:00 rule.",
    fact_source="receiving.html 案4; B-4① (whether 10分前 applies to every slot) is still open and the sentence is unchanged.",
    needs_company_ok=False)

row(id="receiving-04", page="receiving", section="ご来場時のお願い (#rules, layout)", kind="design",
    now='<div class="container"><div class="sec-head"><h2>ご来場時のお願い</h2></div><div class="split split-7-5 rc-rules-wrap"><div>(list, ご協力を…)</div><figure class="fig fig-3x2"><img src="assets/img/art-warehouse-960.jpg" …><figcaption>倉庫の搬入口に着いたトラック（イラスト）</figcaption></figure></div></div>',
    draft='<div class="container split split-4-8">\n<div class="sec-head">\n<h2 id="rules-title">ご来場時のお願い</h2>\n</div>\n<div>\n(the <ol> of receiving-03)\n<p class="rc-rules-end">ご協力を<span class="nw">お願いいたします。</span></p>\n</div>\n</div>',
    why="The drawing is the site's most reused picture (company and network cards, reasons, and here) and shows a generic 'Sanpou 物流センター', not the 志木 gate; on a phone it puts 300 px of decoration between the rules and the hours a driver is scrolling for. With it gone the section takes the heading-left, table-right layout of #reserve and #status around it, so the page reads as one set of rules. The real gate and yard photo (B-4④, Nov-19 character 6) goes here when it exists.",
    fact_source="Design only (decorative image, alt=\"\").",
    needs_company_ok=False)

row(id="receiving-05", page="receiving", section="所在地・お問い合わせ (#place, eyebrow)", kind="design",
    now='<p class="en-label" lang="en" aria-hidden="true">Access</p>',
    draft="(remove; it is the only section eyebrow on the page)",
    why="One of five h2s carries an English eyebrow and four do not; the same unevenness as company-16. Decide once with the owner for the whole site.",
    fact_source="Design only.",
    needs_company_ok=False)

row(id="receiving-06", page="receiving", section="the CTA band at the foot of the page (shared:cta)", kind="structure",
    now="お問い合わせ・お見積もり／輸送・保管のご相談やお見積もりは無料です。まずはお気軽にお問い合わせください。／お電話でのお問い合わせ 03-3935-7741／受付時間 平日 9:00〜17:00（土日祝・夏季休業・年末年始を除く）／FAX 03-3935-7544／お問い合わせフォーム／採用情報を見る",
    draft='<section class="cta-band" aria-labelledby="ctaTitle" data-hide-mobile-bar>\n<div class="container cta-in">\n<div class="cta-head">\n<p class="en-label" lang="en" aria-hidden="true">Contact</p>\n<h2 class="cta-title" id="ctaTitle">志木営業所への<span class="nw">ご予約・お問い合わせ</span></h2>\n<p class="cta-lead">入出庫のご予約は、前日までにお電話で<span class="nw">ご連絡ください。</span></p>\n</div>\n<div class="cta-tel">\n<p class="cta-tel-label">志木営業所</p>\n<p class="cta-tel-num"><a href="tel:+81-48-487-6181">(phone icon svg as now)048-487-6181</a></p>\n<p class="cta-tel-hrs" data-draft="案4 入庫のご案内（志木営業所の営業時間）">事務所 平日 <span class="nw">9:00〜17:30</span></p>\n<p class="cta-fax">FAX <span class="nw">048-487-6184</span></p>\n</div>\n<div class="cta-act">\n<a class="btn btn-lg cta-btn" href="contact.html#form">(mail icon svg as now)<span><span class="nw">お問い合わせ</span><span class="nw">フォーム</span></span></a>\n<a class="link-arrow link-on-dark" href="network.html#shiki">志木営業所の<span class="nw">設備と仕様</span></a>\n</div>\n</div>\n</section>',
    why="This page is read by other carriers' drivers and dispatchers. Its last screen offers a free quote and puts the head office number in its largest type, while bookings go to 志木 (048-487-6181) and the head office desk closes at 17:00 against 志木's 17:30: a driver who calls the big number reaches the wrong office. Daiwa's driver page carries no sales block at all. The variant uses only numbers and hours already on this page. It sits inside the shared:cta markers, so it needs a per-page variant in tools/sync.py, not a page edit (listed under CSS/build needs).",
    fact_source="receiving.html rc-call and #place (048-487-6181, FAX 048-487-6184, 事務所 平日 9:00〜17:30, 案4); rule 「前日までにお電話」 from #reserve.",
    needs_company_ok=False)

row(id="receiving-07", page="receiving", section="受付時間の確認 (#status, lead)", kind="wording",
    now="志木営業所の倉庫では、曜日によって昼休憩の有無が異なります。",
    draft="(keep)",
    html="",
    old_html="",
    why="Kept on purpose: it is the one sentence that tells a driver why the timetable has day buttons, and it was corrected in November (ねじれ removed). Listed so it is not rewritten again.",
    fact_source="WORDING-CHANGES-2026-11 receiving.html.",
    needs_company_ok=False)

# drop pure 'keep' / 'no change' rows from the change list: they go to review.md instead
rows = [r for r in rows if not r["draft"].startswith("(keep)") and not r["draft"].startswith("(no change")]
out = os.path.join(os.path.dirname(__file__), "..", "rows.json")
with open(out, "w", encoding="utf-8", newline="\n") as f:
    json.dump(rows, f, ensure_ascii=False, indent=1)
print(len(rows), "rows ->", os.path.abspath(out))
