# Verifier pass (2026-12-16): writes status / final / verifier_note into ../rows.json, and adds the rows the
# first pass missed. Run once; re-running rewrites the same fields from this file.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
PATH = os.path.join(HERE, '..', 'rows.json')
rows = json.load(open(PATH, encoding='utf-8'))
by = {r['id']: r for r in rows}

def nw(*parts):
    return ''.join('<span class="nw">%s</span>' % p for p in parts)

V = {}

V['company-01'] = ('revised',
    '<p class="page-head-lead">' + nw('東京都板橋区に', '本社を置き、', '関東1都6県と', '新潟県新潟市方面への', '輸送と', '倉庫保管を', '行っています。') + '</p>',
    "Right to drop 昭和50年 (three more times on the page) and 「お運びしてまいりました」. Wrong in the new sentence: "
    "「3拠点で、輸送と倉庫保管を行っています」 reads as storage at all three depots, and 入間営業所 has no warehouse "
    "(its role is ルート配送; fleet.html: 倉庫は本社（板橋）と志木営業所の2拠点). That is the same distributive over-claim as "
    "'paper stored at both depots'. COPY-STYLE §7 says the lead says what the description says, and §5 names the "
    "会社案内 form 「…への輸送と倉庫保管を行っています」; the page's own description reads 「東京都板橋区に本社を置き、"
    "関東1都6県と新潟県新潟市方面への輸送と倉庫保管を行っています」. The final is that clause, year removed. Company text: proposal.")

V['company-02'] = ('accepted', by['company-02']['html'],
    "Needed: 「欠かさず」 cannot sit beside the published 点呼 penalty. 〜を確実に行い、…努めてまいります reads as a commitment "
    "because the 連用形 takes the tense of 努めてまいります. Still B-10's sentence, so B-10 and the list in A-1 6③ must quote "
    "the new text, and it stays unpublished until the company approves it. Mild 確実／確か echo, accepted.")

V['company-03'] = ('accepted',
    '<tr><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev">創業<span class="nw">50周年</span>、車両<span class="nw">32台</span>・<span class="nw">3拠点体制へ</span></p>(the sentence of company-04)</td></tr>\n'
    '<tr data-draft="案13 沿革（2025年4月の代表取締役社長就任）"><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev"><span class="nw">4月</span>　<span class="nw">小松 雪惠が</span><span class="nw">代表取締役社長に就任</span></p></td></tr>',
    "No word changes. The anniversary (1月31日) comes before April, so the order is chronological. The 代表取締役 against "
    "代表取締役社長 question stays open for the company. Check that the ?drafts outline shows on a <tr> carrying data-draft.")

V['company-04'] = ('revised',
    '<p>' + nw('関東1都6県と', '新潟県新潟市方面への', '物流ネットワークを', '確立しました。', '人と設備への', '投資も', '続けています。') + '</p>',
    "Dropping 「次の50年に向け」 is right: the greeting a screen above says it, and the owner does not want to lean on the years. "
    "Dropping the investment clause is not: the company returned it word for word in its own correction (feedback t37), "
    "and the hard rules forbid removing it. The final keeps it as its own sentence without the 50年 echo. Company text: proposal.")

V['company-05'] = ('accepted', by['company-05']['html'],
    "Same facts in one sentence: ひとつの窓口 survives in the greeting (verbatim) and 一括受託 is what 3PL means (COPY-STYLE §2). "
    "It ends the 「まとめ / て」 split. Company text: proposal.")

V['company-06'] = ('accepted', by['company-06']['html'],
    "The company's own row was the event alone (t35); the sentence only repeated 付与認定. The registration number stays in "
    "会社概要, and the year waits on C-8. Build note: the row html replaces the whole <tr>, not only the sentence.")

V['company-07'] = ('rejected', '',
    "Taste, and worse Japanese. 「埼玉県入間市に開設し、」 drops the object, so the sentence leans on the event line above it. "
    "In a 沿革 table the event line is a label and the sentence is read on its own. 「営業所を開設」 under 「入間営業所を開設」 "
    "is how such tables normally read, and the sentence wraps cleanly today.")

V['company-08'] = ('revised',
    '<p>' + nw('埼玉県志木市に', '営業所を開設するとともに', '倉庫業の登録を受け、', '輸送に加えて', '保管・流通加工へと', '事業を', '広げました。') + '</p>',
    "Keep the break guards and drop the rewording. 「開設するとともに」 with no object reads as clipped, for the same reason as "
    "company-07. 「輸送に加えて…へと広げました」 is ordinary Japanese, not a double 'in addition'. The final is the company's "
    "sentence word for word, with guards that stop 「輸 / 送」「事 / 業」「流 / 通加工」. No wording change, so not a proposal.")

V['company-09'] = ('accepted', by['company-09']['draft'], "Guards only, wording unchanged. The 1985 row's tr-level 案13 marker stays.")

V['company-10'] = ('revised', by['company-10']['draft'],
    "Right: the address, phone, FAX and hours stay in 会社概要 (phone with 受付時間) and the 本社 card, so nothing leaves the page. "
    "This is convention 5's own wording, and the description already says 本社へのアクセス. The first pass missed two more labels: "
    "contact.html line 153 (link 「本社アクセス」 to company.html#access) and sitemap.html line 220 (「本社アクセス」). Both become "
    "「本社へのアクセス」 in the same build, or the site carries two names for one section.")

V['company-11'] = ('accepted', '(delete <p class="sec-lead"> under 拠点一覧)',
    "A 'this section is about…' lead that the November pass missed. Each card states its role, and nothing is lost. "
    "Company text: proposal.")

V['company-12'] = ('accepted', by['company-12']['draft'],
    "Owner's design call. Here it leaves no hole: the cards become text blocks, so PROPOSALS §9's objection to pulling "
    "pictures does not apply. Check the card height at 1024 to 1199 px, as the review notes.")

V['company-13'] = ('revised',
    '<td><ul class="ledger-list"><li>一般貨物自動車<span class="nw">運送事業</span></li><li>倉庫業</li><li>流通加工</li><li><span class="nw">3PL・</span><span class="nw">物流アウトソーシング</span></li></ul></td>',
    "Right idea. The draft dropped the guard the current markup has inside the 11-character first item: with no guard, "
    "「一般貨物自動車運送事業」 can break anywhere in a narrow phone cell. The final keeps the split point the 許認可 row "
    "already uses (一般貨物自動車／運送事業…).")

V['company-14'] = ('revised',
    '(no build until C-1 is answered) Add to C-1: if trading began on the date the 有限会社 was incorporated, label the row 設立 '
    '(or 創業 to match the rest of the site; the company chooses); if the two dates differ, two rows 創業 … / 設立 …. Then add the '
    'word to COPY-STYLE §2.',
    "A question, not a change. The draft contradicts the 2026-11-19 ruling (convention 10: 創業 if the dates are the same). "
    "Both labels are correct Japanese, so offer the company both and do not pick 設立 for them.")

V['company-15'] = ('accepted', by['company-15']['html'],
    "表記ゆれ against COPY-STYLE §2 (配送対応エリア as heading and label), which §0 allows on company text. network.html "
    "uses the same list under the same label.")

V['company-16'] = ('revised',
    '(owner decision, once for the whole site; nothing to build on this page alone) Either the en-label goes from every section '
    'h2 and only the page-head label stays, or every h2 gets one from the closed vocabulary.',
    "The 2026-11-19 review records the unevenness as the deliberate result of cutting roman labels from 103 words to 56 "
    "('not an oversight'). The owner reopened it on 2026-12-16 ('English eyebrow labels used unevenly'). Removing three on "
    "one page while other pages keep theirs would make the site less consistent, not more. Merged with receiving-05.")

V['network-01'] = ('accepted', by['network-01']['html'],
    "Every fact stays on the same screen: 関東1都6県 in the lead, the panel and the table beside it. 「3拠点から」 is the "
    "COPY-STYLE §5 form. Tying the highway access to 新潟市方面への幹線輸送 is the more logical reading (関越). "
    "Company text: proposal.")

V['network-02'] = ('accepted', '(delete <p class="sec-lead"> under 拠点案内)',
    "「一貫して」 is on the stock-filler list, and the sentence near-copies company.html's. It also implied the three depots "
    "share 流通加工, which is still open with the company (流通加工 at 志木 only?). Company text: proposal.")

V['network-03'] = ('revised',
    '<p class="note nb-sum-note">※上記エリア外への輸送についても、<span class="nw">ご相談ください。</span></p>',
    "Dropping 「まずはお気軽に」 is fine: the same page's CTA band says it again. COPY-STYLE §1 allows it once per section, "
    "so this is polish, not a rule fix. 「…輸送も、ご相談に応じます。」 turns an invitation into a stiff statement and changes the "
    "company's sentence more than needed. The final keeps their words minus the boilerplate. 上記 still points at the list "
    "directly above (PROPOSALS §6). Company text: proposal.")

V['network-04'] = ('accepted', by['network-04']['draft'],
    "Values verified against fleet.html #equipment: 990㎡（300坪）, 4m以上, 平置き・ラック, 常温, カウンターフォーク 1台, "
    "リーチフォーク 2台, ロールクランプ 1台. fleet-07 keeps them all. Still the owner's call: PROPOSALS §4 says removing rows "
    "from a page is his decision even when the site keeps them. Build together with receiving-07: receiving.html links "
    "network.html#shiki as 「志木営業所の設備と仕様」.")

V['network-05'] = ('accepted',
    '<tbody>\n<tr><th scope="row">所在地</th><td><span class="nw">〒353-0001</span><br><span class="nw">埼玉県志木市</span><span class="nw">上宗岡2-11-30</span></td></tr>\n'
    '<tr><th scope="row">アクセス</th><td><span class="nw">首都高速・</span><span class="nw">外環自動車道・</span><span class="nw">関越自動車道への</span>アクセスが<span class="nw">良好です。</span></td></tr>\n'
    '<tr><th scope="row">電話番号</th><td><a href="tel:+81-48-487-6181">048-487-6181</a></td></tr>\n'
    '<tr><th scope="row">FAX番号</th><td><span class="nw">048-487-6184</span></td></tr>\n'
    '<tr><th scope="row">営業時間</th><td data-draft="案4 入庫のご案内（志木営業所の営業時間）">事務所 <span class="nw">平日 9:00〜17:30</span><br>倉庫 <span class="nw">平日 8:00〜12:00／</span><span class="nw">13:00〜16:30</span><br><span class="nw">月曜日・火曜日・金曜日は、</span><span class="nw">12:00〜13:00も</span><span class="nw">入出庫が可能です。</span><br>（<span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日は休業</span>）</td></tr>\n'
    '<tr><th scope="row">開設</th><td><span class="nw">2008年（平成20年）</span></td></tr>\n'
    '<tr><th scope="row">施設</th><td>倉庫 <span class="nw">1,460㎡（442坪）</span><br>加工所 <span class="nw">270㎡（82坪）</span></td></tr>\n'
    '<tr><th scope="row">主な機能</th><td><span class="nw">入出庫・</span><span class="nw">ピッキング・</span><span class="nw">検品・</span><span class="nw">梱包・</span><span class="nw">セット組み</span></td></tr>\n'
    '<tr><th scope="row">ヤード</th><td><span class="nw">全長18mの</span><span class="nw">トレーラーが</span><span class="nw">乗り入れ可能な</span><span class="nw">荷捌きヤード</span></td></tr>\n'
    '</tbody>\n+ <p class="nb-maplink"><a class="link-arrow" href="fleet.html#equipment">倉庫設備・<span class="nw">荷役機器を見る</span></a></p> in .nb-side, after the Google Maps link and before the 入庫のご案内 button',
    "The draft's 「(unchanged)」 営業時間 cell is written out in full in the final: the current cell, with its 案4 marker on the "
    "<td>. Values verified against fleet.html (5m以上, 平置き・ラック, 常温, 1/2/3台). Same owner's call and same receiving-07 "
    "dependency as network-04.")

V['network-06'] = ('accepted', by['network-06']['draft'],
    "Pure order, no fact touched. Build only with network-04/05: on its own it buys nothing. The cell contents of 所在地, "
    "電話番号 and FAX番号 are unchanged.")

V['receiving-01'] = ('revised',
    '#reserve tbody (the section keeps data-draft="案4 …"):\n'
    '<tr><th scope="row">予約枠</th><td>午前は<span class="nw">8:00・</span><span class="nw">8:30・</span><span class="nw">9:00の</span><span class="nw">予約枠が</span><span class="nw">あります。</span></td></tr>\n'
    '<tr><th scope="row">ご予約方法</th>(unchanged)</tr>\n'
    '<tr><th scope="row"><span class="nw">当日の</span><span class="nw">ご予約</span></th>(unchanged)</tr>\n'
    '<tr><th scope="row">受付時間</th><td><span class="nw">16:30まで。</span>当社の積み込みも<span class="nw">ありますので、</span>なるべく<span class="nw">15:00までに</span><span class="nw">お越しください。</span></td></tr>\n'
    '<tr><th scope="row">昼休憩</th><td><span class="nw">水曜日・</span><span class="nw">木曜日は</span><span class="nw">12:00〜13:00が</span><span class="nw">昼休憩のため、</span><span class="nw">入出庫が</span><span class="nw">できません。</span><span class="nw">月曜日・</span><span class="nw">火曜日・</span><span class="nw">金曜日は、</span><span class="nw">昼の時間帯も</span><span class="nw">入出庫が</span><span class="nw">可能です。</span></td></tr>\n'
    '<tr id="hours"><th scope="row">休業日</th><td><span class="nw">土曜日・</span><span class="nw">日曜日・</span><span class="nw">祝日</span><br><span class="nw">ゴールデンウィーク・</span><span class="nw">夏季休業・</span><span class="nw">年末年始の</span>受付日は、<span class="nw">お電話で</span><span class="nw">ご確認ください。</span></td></tr>\n'
    'Then delete <section id="hours"> and its page-index item. The id moves to the 休業日 row, so both old links still land on the '
    'closing days: news-20260620.html line 140 (「志木営業所の営業時間・休業日」) and sitemap.html line 197. Delete the sitemap line, '
    'since its section is gone. Remove .rc-hours-note from the CSS if nothing else uses it.',
    "Verified: every fact survives once for a JavaScript reader. 8:00 and the per-day times are in the live caption "
    "(receiving.js 「…曜日の受付時間：8:00〜…」), or in #rcPlain without JS. 事務所 9:00〜17:30 is in .rc-call-hrs and #place. "
    "休業日, which PROPOSALS §5 says must not vanish, gets its own row. Two misses fixed: (1) news-20260620.html also links "
    "receiving.html#hours, not only the sitemap, so the id goes on the 休業日 row rather than being dropped; (2) the B-4 "
    "制作メモ list of places and the B-4 question both quote 「志木営業所の営業時間」's 倉庫 row, so they must be rewritten "
    "when this is built. With JS on, the holiday note now reads the same in the widget and in the row: a deliberate "
    "fallback for no-JS readers. All of it is 案4, this project's draft.")

V['receiving-02'] = ('accepted', '(delete <p class="rc-foot"> under the timetable)',
    "The 15:00 sentence was printed twice word for word (PROPOSALS §5, row 1). 16:30 stays in the live state text and in "
    "#reserve. 案4 scope.")

V['receiving-03'] = ('revised',
    '<ol class="rc-rules" data-draft="案4 入庫のご案内（旧サイト2023年7月更新の内容）">\n'
    '<li><span class="nw">8:00より前は</span><span class="nw">当社の積み込みが</span><span class="nw">あるため、</span><span class="nw">ご予約時刻の</span><span class="nw">10分前までは</span><span class="nw">ご入場</span><span class="nw">いただけません。</span></li>\n'
    '<li><span class="nw">9:00以降</span>に<span class="nw">25t</span>クラスの大型車両で<span class="nw">お越しの場合は、</span><span class="nw">ご入場の前に</span><span class="nw">ご連絡ください。</span></li>\n'
    '<li>時間内にご到着いただいた<span class="nw">場合でも、</span><span class="nw">混雑状況によっては</span><span class="nw">お待ちいただく</span><span class="nw">ことが</span><span class="nw">あります。</span></li>\n'
    '<li><span class="nw">ご入場後は、</span><span class="nw">事務所で</span><span class="nw">受付表に</span><span class="nw">ご記入のうえ、</span><span class="nw">伝票を</span><span class="nw">フォークリフトの</span><span class="nw">担当者に</span><span class="nw">お渡しください。</span></li>\n'
    '<li>ご退場の前に、終了時刻を受付表に<span class="nw">ご記入ください。</span></li>\n</ol>',
    "Arrival order is the right idea: today the call-ahead comes after 'how to leave'. But the draft misread the 25t rule. "
    "It says 「ご入場の前に」 (before entering the yard), not before setting off, so it belongs after the arrival-time rule, "
    "and putting a rule that applies to a few trucks first puts an edge case at the top of a numbered list. Final order: "
    "when you may enter (10分前), 25t call before entering, waiting, office desk, leaving. Wording is word for word, and "
    "the 「あるた / め」 guard is kept. The office rule gets guards as well: measured at 390 px it split 「ご記入 / のうえ」 and 「担当 / 者」, which the first pass missed. B-4① is still open.")

V['receiving-04'] = ('accepted', by['receiving-04']['draft'],
    "Design. Taking the drawing out leaves no hole, because the section re-flows to the split-4-8 of #reserve, so "
    "PROPOSALS §9's reason for waiting does not apply. The 国道254号 photo and its CC BY-SA credit stay in #place, so the "
    "credit check still gates it. With #hours gone the bands run status / place (band) / reserve / rules (band) / CTA: check "
    "the alternation into the CTA band.")

V['receiving-05'] = ('revised', '(see company-16: one site-wide decision for the owner; nothing to build on this page alone)',
    "Same as company-16. 「Access」 is part of the closed roman vocabulary the 2026-11-19 pass chose on purpose.")

V['receiving-06'] = ('rejected', '',
    "The problem is plausible (the shared band's big number is the head office), but this fix makes the page worse by its "
    "own rule. (1) It prints 048-487-6181 a fourth time (rc-call, #place, #reserve and now the band). (2) Its title "
    "「志木営業所へのご予約・お問い合わせ」 is word for word the rc-call label. (3) Its lead 「入出庫のご予約は、前日までにお電話で"
    "ご連絡ください。」 is word for word the rc-call note: the duplication receiving-02 removes, reintroduced. (4) Its link "
    "「志木営業所の設備と仕様」 points at a card that network-05 strips of its specifications. (5) It needs a per-page variant "
    "in tools/sync.py, a build change outside this pass. The page also serves shippers storing at 志木, for whom the general "
    "quote band is right. Raise it with the owner as an idea, not as a draft.")

for r in rows:
    if r['id'] in V:
        s, f, n = V[r['id']]
        r['status'], r['final'], r['verifier_note'] = s, f, n
r = by['company-08']; r['needs_company_ok'] = False  # final is the company's own wording, guards only

added = [{
    'id': 'receiving-07', 'page': 'receiving', 'section': '所在地・お問い合わせ (#place, the link to network.html#shiki)',
    'kind': 'wording', 'added_by_verifier': True,
    'now': '志木営業所の設備と仕様',
    'draft': '志木営業所の詳細',
    'html': '<a class="link-arrow" href="network.html#shiki">志木営業所の<span class="nw">詳細</span></a>',
    'old_html': '<a class="link-arrow" href="network.html#shiki">志木営業所の<span class="nw">設備と仕様</span></a>',
    'why': 'If network-05 is built, the 志木 card no longer carries 軒高, 保管方式, 温度帯 or 荷役機器, so a link promising 設備と仕様 '
           'lands on a card without them. 「志木営業所の詳細」 is the label network.html itself uses for the same anchor (map panel). '
           'The 18m yard, the reason a driver follows this link, is still on the card.',
    'fact_source': 'network.html #shiki and its map tab link 「志木営業所の詳細」. No fact touched.',
    'needs_company_ok': False,
    'status': 'accepted',
    'final': '<a class="link-arrow" href="network.html#shiki">志木営業所の<span class="nw">詳細</span></a>',
    'verifier_note': 'Build only together with network-05; without it the current label is accurate.',
}]
ids = {r['id'] for r in rows}
for a in added:
    if a['id'] in ids:
        rows = [a if r['id'] == a['id'] else r for r in rows]
    else:
        rows.append(a)
missing = [r['id'] for r in rows if 'status' not in r]
assert not missing, missing
json.dump(rows, open(PATH, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
from collections import Counter
print(Counter(r['status'] for r in rows), len(rows))
