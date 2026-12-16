# Builds rows.json for the recruit pages from the draft4 HTML (read only) and the proposals below.
# Run: python -X utf8 evidence/2026-12-16-all-pages/recruit/check/build_rows.py
import json, re, os

ROOT = 'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake'
D4 = ROOT + '/shots/site-mock/draft4/'
OUT = ROOT + '/evidence/2026-12-16-all-pages/recruit/rows.json'

def read(p):
    return open(D4 + p, encoding='utf-8').read()

R, RQ, EN = read('recruit.html'), read('recruit-requirements.html'), read('recruit-entry.html')

def grab(src, start, end):
    i = src.index(start)
    j = src.index(end, i) + len(end)
    return src[i:j]

def plain(h):
    return re.sub(r'<[^>]+>', '', h)

def must(src, s):
    assert s in src, s[:80]
    return s

rows = []
def add(**k):
    rows.append(k)

# ---------- recruit.html ----------
head_lead = grab(R, '<p class="page-head-lead">', '</p>')
add(id='recruit-01', page='recruit', section='page-head lead', kind='wording',
    now=plain(head_lead),
    draft='軽1BOXから大型ウイング車までのドライバー職と、倉庫スタッフを募集しています。地元で長く働きたい方をお待ちしています。',
    why='「地域の物流を一緒に支えてくださる方」 is the abstract slogan the wording study counted (study §7, 「地域の物流を担っています」); the reference notes list 「物流の未来」-type lines as the ones that could sit on any company. mitsuwa-ex.jp opens its recruit lead with the trucks a reader would drive (「大型トラックで…も、普通免許のハイエースで…も。」); the vehicle range also makes the lead say what the page description already says. Markup: <span class="nw">軽1BOXから</span><span class="nw">大型ウイング車までの</span><span class="nw">ドライバー職と、</span><span class="nw">倉庫スタッフを</span><span class="nw">募集しています。</span><span class="nw">地元で長く</span><span class="nw">働きたい方を</span><span class="nw">お待ちしています。</span>',
    fact_source='Vehicle range: 募集職種 row 「ドライバー職（軽1BOX／2t／4t／大型ウイング）」 (client sample of 2026-10-02, kept) and recruit.html meta description 「ドライバー職（軽1BOX〜大型ウイング）」. 「地元で長く働きたい方」 is the current lead\'s own phrase.',
    needs_company_ok=False)

why_lead = grab(R, '<p class="sec-lead">当社が何より', '</p>')
add(id='recruit-02', page='recruit', section='#why 三豊運輸で働く理由 lead', kind='wording',
    now=plain(why_lead),
    draft='当社は、自社車両32台を持つ運送・倉庫会社です。社員約35名が、板橋・志木・入間の3拠点で働いています。',
    why='The two sentences are the only ones on the page that fit any employer (2026-11-19 review, character 8; wording study §7: 大切 7 times on the site). kitabutsu.com and mitsuwa-ex.jp follow their one line with a count (社員80名, トラック約100台) and mitsuwa says plainly 「大きな会社ではありません」: the size a job seeker joins is the concrete fact here. No years in business (the owner\'s rule). If the company wants to keep 「人」 because it echoes the 代表挨拶 (「人を大切にし、荷物を大切に運ぶ」), keep the current text. Markup: 当社は、<span class="nw">自社車両32台を持つ</span><span class="nw">運送・倉庫会社です。</span><span class="nw">社員約35名が、</span><span class="nw">板橋・志木・入間の</span><span class="nw">3拠点で</span><span class="nw">働いています。</span>',
    fact_source='32台 自社保有: feedback t9/t10/t12 (corrected from 51). 約35名: feedback README 「employees 約35名」 (base date is CLIENT-QUESTIONS D-2, pending). 板橋・志木・入間の3拠点: COPY-STYLE §5. 運送・倉庫会社: the site header sub 「東京・板橋の運送・倉庫会社」.',
    needs_company_ok=True)

# Points
pts = re.findall(r'<li class="point">.*?</li>', R, flags=re.S)
assert len(pts) == 4
p1, p2, p3, p4 = pts

P1_HTML = ('<p class="point-text">当社には、<span class="nw">運送業未経験で</span><span class="nw">入社し、</span>'
           '<span class="nw">現在活躍している</span><span class="nw">社員もいます。</span><span class="nw">入社後は</span>'
           '<span class="nw">先輩ドライバーによる</span><span class="nw">同乗研修で、</span><span class="nw">配送ルートや</span>'
           '<span class="nw">荷物の扱い方を</span><span class="nw">一から丁寧に</span><span class="nw">お教えします。</span>'
           '<span class="nw">年齢や経歴、</span><span class="nw">性別にかかわらず、</span><span class="nw">「まじめに続けたい」</span>'
           '<span class="nw">という気持ちを</span><span class="nw">大切にしています。</span></p>')
P2_HTML = ('<p class="point-text"><span class="nw">無理のない</span><span class="nw">運行計画を</span>'
           '<span class="nw">組んでいます。</span><span class="nw">10年、20年と</span><span class="nw">勤続している</span>'
           '<span class="nw">社員もいます。</span></p>')
P3_HTML = ('<p class="point-text">当社の配送は<span class="nw">関東1都6県が</span><span class="nw">中心で、</span>'
           '<span class="nw">日帰りの運行が</span><span class="nw">基本です。</span><span class="nw">業務を終えたら</span>'
           '<span class="nw">自宅に帰れるので、</span><span class="nw">家族や趣味の時間も</span><span class="nw">確保しやすく</span>'
           '<span class="nw">なります。</span><span class="nw">地元で腰を据えて</span><span class="nw">働きたい方に</span>'
           '<span class="nw">向いています。</span></p>')
P4_TITLE = '<h3 class="point-title">資格取得支援で<span class="nw">ステップアップ</span></h3>'
P4_HTML = ('<p class="point-text"><span class="nw">中型・大型免許や</span><span class="nw">フォークリフト</span>'
           '<span class="nw">運転技能講習など、</span><span class="nw">業務に必要な資格は、</span><span class="nw">資格取得支援制度を</span>'
           '<span class="nw">利用して</span><span class="nw">取得できます。</span></p>')

def text_of(li):
    return re.search(r'<p class="point-text">.*?</p>', li, flags=re.S).group(0)

add(id='recruit-03', page='recruit', section='#why POINT 01 text', kind='layout',
    now=plain(text_of(p1)),
    draft=P1_HTML,
    why='Wording kept (it names the training and what is taught). The paragraph has no phrase guards, so it splits inside words: measured at 390 px 「先輩ドライ / バー」「続けた / い」, at 1440 px 「丁 / 寧」 (check/before-wraps.txt). Same text, phrase spans only.',
    fact_source='Unchanged text (client sample POINT 01, as reworded and settled in WORDING-CHANGES-2026-11).',
    needs_company_ok=False)

add(id='recruit-04', page='recruit', section='#why POINT 02 text', kind='wording',
    now=plain(text_of(p2)),
    draft='無理のない運行計画を組んでいます。10年、20年と勤続している社員もいます。',
    why='The wording study (§6) names this exact triad 「無理のない運行計画、相談しやすい人間関係、公正な評価」 as an AI-like three; 「相談しやすい人間関係」 and 「公正な評価」 are the stock 「風通しの良い職場」 type the references mark as template, and 「これからも働きやすい職場づくりを続けていきます」 is a closing value line. What a reader can hold the company to stays: the operating plan and the 10- and 20-year staff. Ask the company whether to keep either dropped item, ideally with one concrete example. Markup is in recruit-08. 「在籍しており」 becomes plain 「います」, as kankyu.co.jp\'s staff lines read.',
    fact_source='無理のない運行計画 and 10年・20年の勤続: client sample POINT 02 (basis asked in CLIENT-QUESTIONS D-8). Dropped: 相談しやすい人間関係, 公正な評価 (client sample, value claims, not facts).',
    needs_company_ok=True)

add(id='recruit-05', page='recruit', section='#why POINT 03 text', kind='layout',
    now=plain(text_of(p3)),
    draft=P3_HTML,
    why='Wording kept (rewritten and settled in November; it is the one point that comes from the company\'s real shape). Splits inside words at both widths: 390 px 「自宅に帰 / れる」「確保しやす / く」, 1440 px 「腰 / を据えて」. Phrase spans only.',
    fact_source='Unchanged text. Open with the company: CLIENT-QUESTIONS B-6 asks whether the 新潟市方面 runs are day trips (the page says 日帰りの運行が基本).',
    needs_company_ok=False)

add(id='recruit-06', page='recruit', section='#why POINT 04 heading', kind='wording',
    now='研修と資格取得支援でステップアップ',
    draft='資格取得支援でステップアップ',
    why='Training is POINT 01\'s subject; with recruit-07 the point is only about licences, so the heading names that. Headings as names of the thing (wording study §5). Markup is in recruit-08.',
    fact_source='資格取得支援制度: client sample POINT 04 and 待遇・福利厚生 (feedback t29).',
    needs_company_ok=True)

add(id='recruit-07', page='recruit', section='#why POINT 04 text', kind='wording',
    now=plain(text_of(p4)),
    draft='中型・大型免許やフォークリフト運転技能講習など、業務に必要な資格は、資格取得支援制度を利用して取得できます。',
    why='「入社後は…同乗研修」 is on this page three times (POINT 01, POINT 04, the ladder path) and the 2026-11-19 review (character 8) asked to cut the repeats. 「目指していただけます」 is an over-honorific a native reader trips on (目指せます is the normal form). The 独り立ち step stays in the ladder drawing, which shows it better. Markup is in recruit-08.',
    fact_source='Sentence kept word for word from the current text (client sample POINT 04). The removed sentence\'s facts remain on the page: 同乗研修 (POINT 01, ladder), 独り立ち (ladder path).',
    needs_company_ok=True)

new_points = ('<ol class="points">\n'
  '<li class="point">\n<p class="point-no" lang="en">Point <b>01</b></p>\n'
  '<h3 class="point-title">日帰り中心で、<span class="nw">生活リズムを保てる運行</span></h3>\n' + P3_HTML + '\n</li>\n'
  '<li class="point">\n<p class="point-no" lang="en">Point <b>02</b></p>\n'
  '<h3 class="point-title">未経験の方・<span class="nw">中途入社の方も歓迎</span></h3>\n' + P1_HTML + '\n</li>\n'
  '<li class="point">\n<p class="point-no" lang="en">Point <b>03</b></p>\n'
  '<h3 class="point-title">無理なく、<span class="nw">長く働ける職場</span></h3>\n' + P2_HTML + '\n</li>\n'
  '<li class="point">\n<p class="point-no" lang="en">Point <b>04</b></p>\n' + P4_TITLE + '\n' + P4_HTML + '\n'
  '<a class="link-arrow" href="#driver-step">ドライバー職の<span class="nw">ステップアップ</span></a>\n</li>\n'
  '</ol>')
add(id='recruit-08', page='recruit', section='#why order of the four points', kind='structure',
    now='Point 01 未経験の方・中途入社の方も歓迎 / Point 02 無理なく、長く働ける職場 / Point 03 日帰り中心で、生活リズムを保てる運行 / Point 04 研修と資格取得支援でステップアップ',
    draft=new_points,
    why='日帰り is the only point that comes from this company\'s shape (Kanto-centred area, three depots); on a phone it is below the first two screens (2026-11-19 review, character 8, still open). kankyu.co.jp leads its recruit page with 「毎日大切な人に「ただいま」と言える仕事」, i.e. getting home, and mitsuwa-ex.jp with the route a driver gets. The HTML assumes recruit-03..07; if any is turned down, put that point\'s current text back inside the same order. Owner decision (order only, no fact changes).',
    fact_source='No new text; order of existing points.',
    needs_company_ok=False)

wh_dd = must(R, '<div><dt>応募資格</dt><dd>資格・<span class="nw">経験不問（未経験歓迎）</span></dd></div>')
add(id='recruit-09', page='recruit', section='#warehouse 応募資格', kind='wording',
    now='資格・経験不問（未経験歓迎）',
    draft='資格・経験不問（未経験・中途歓迎）',
    why='The same requirement reads 未経験・中途歓迎 on the 募集要項 page; the 2026-11-19 review (convention 5) found exactly this as a fact that has already drifted between two copies. Made identical to the requirements table. Markup: 資格・<span class="nw">経験不問（未経験・</span><span class="nw">中途歓迎）</span>.',
    fact_source='Client sample 応募資格: 「学歴・年齢・性別不問／未経験・中途歓迎」 (applies to both jobs); recruit-requirements.html #warehouse 応募資格.',
    needs_company_ok=False)

drv_job = grab(R, '<div data-draft="案6 募集要項の追加項目（仕事内容）"><dt>仕事内容</dt><dd><span class="nw">軽1BOX・', '</dd></div>')
JOB_DRAFT_TEXT = '関東1都6県のルート配送・定期便と、新潟県新潟市方面への幹線輸送'
JOB_DRAFT_SPANS = ('<span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span>'
                   '<span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span>')
add(id='recruit-10', page='recruit', section='#driver 仕事内容 (案6)', kind='wording',
    now=plain(drv_job).replace('仕事内容', '', 1),
    draft=JOB_DRAFT_TEXT,
    why='The vehicle list stands directly above in the card\'s sub-line 「軽1BOX／2t／4t／大型ウイング」, so the row says it twice in a few centimetres; on the requirements page it is a third time under 募集職種. Saitama-haisou.co.jp and kankyu.co.jp keep 仕事内容 to what the work is. Our draft (案6), so free to change; keep data-draft. Markup: ' + JOB_DRAFT_SPANS + '.',
    fact_source='案6 (CLIENT-QUESTIONS B-6, awaiting approval); vehicles stay in the sub-line and the 募集職種 row.',
    needs_company_ok=False)

lic = grab(R, '<dl class="rec-up-lic">', '</dl>')
add(id='recruit-11', page='recruit', section='#driver-step ladder, the two notes under it', kind='structure',
    now=lic,
    draft='（削除：<dl class="rec-up-lic">…</dl> をまるごと削除。直後の </figure> は残す）',
    why='Both notes repeat text in the same card or the same page: 「応募に必要な免許」 is the 応募資格 row 20 px above it in the same card, and 「免許・資格の取得」 is POINT 04 word for word. The 2026-11-19 review (character 8): let the ladder drawing stand alone; nothing like it appears in any reference site read.',
    fact_source='No fact leaves the page: 普通自動車免許（AT限定可） stays in 応募資格; the 資格取得支援制度 sentence stays in POINT 04.',
    needs_company_ok=False)

add(id='recruit-12', page='recruit', section='#driver-step ladder path, third step', kind='wording',
    now='経験を積みながら大型車へ',
    draft='免許を取得して大型車へ',
    why='The ladder\'s lead just above already says 「経験を積みながら大型車へステップアップすることもできます」, so the third box repeats it. With recruit-11 the licence support needs one place on the drawing; this is that place. Markup: <span>免許を取得して<span class="nw">大型車へ</span></span>.',
    fact_source='中型・大型免許 via 資格取得支援制度: POINT 04 (client sample) and 応募資格 「中型・大型免許歓迎（取得支援あり）」.',
    needs_company_ok=False)

flow_lead = grab(R, '<p class="sec-lead">エントリーフォーム、', '</p>')
add(id='recruit-13', page='recruit', section='#flow 選考の流れ lead', kind='structure',
    now=flow_lead,
    draft='（削除：この <p class="sec-lead"> を削除。en-label・h2・右の「採用エントリーフォームへ」は残す）',
    why='The lead is STEP 01 and STEP 02 written out a second time, directly above them. The 2026-11-19 pass already cut the 「this section is about…」 leads on eight pages for the same reason; mitsuwa-ex.jp and kasuga1969.co.jp let the numbered flow speak.',
    fact_source='Same facts remain in STEP 01–02 and in the 応募方法 section.',
    needs_company_ok=False)

apply_lead = grab(R, '<p class="sec-lead">フォームまたはお電話で', '</p>')
add(id='recruit-14', page='recruit', section='#apply 応募方法 lead', kind='wording',
    now=plain(apply_lead),
    draft='フォームまたはお電話で受け付けています。応募するか迷っている方からのご連絡もお待ちしています。',
    why='The visit offer is now said in the note box of the section above (「職場見学だけのご希望も歓迎します」, with how to ask), one screen higher. One fact, one home per page. The welcome to people still deciding stays: kasuga1969.co.jp and mitsuwa-ex.jp keep exactly this kind of line next to the buttons. Markup: <span class="nw">フォームまたは</span><span class="nw">お電話で</span><span class="nw">受け付けています。</span><span class="nw">応募するか</span><span class="nw">迷っている方からの</span><span class="nw">ご連絡も</span><span class="nw">お待ちしています。</span>',
    fact_source='Site text (WORDING-CHANGES-2026-11, recruit.html). 職場見学 stays in the #flow note box.',
    needs_company_ok=False)

flow_note_end = '</div>\n</div>\n</section>\n\n<section class="section band rec-apply"'
must(R, '<p class="note-title">職場見学だけのご希望も<span class="nw">歓迎します</span></p>')
add(id='recruit-15', page='recruit', section='#flow, after the 職場見学 note box (new hidden slot)', kind='structure',
    now='（なし。応募者のためのハラスメント相談窓口の枠はページにない）',
    draft='<div class="note-box rec-flow-note" hidden data-pending="応募者からの相談窓口（CLIENT-QUESTIONS A-4 3）">\n<p class="note-title">応募者の方のハラスメント相談窓口</p>\n<p>要入力：担当部署・担当者・電話番号・受付時間</p>\n</div>',
    why='Since 2026-10-01 every employer must set a harassment consultation window for job applicants and make it known (CLIENT-QUESTIONS A-4 3; a launch condition). The memo there says no slot was built, so it is easy to forget. juwa.com, logiquest.co.jp and daiichi-kamotsu.co.jp already show 就活ハラスメント／求職者等向けハラスメント相談窓口 links; the reference notes call it a reader expectation for 2026 pages. Hidden until the company answers; no fact written.',
    fact_source='None (hidden data-pending placeholder). Content to come from the company (A-4 3).',
    needs_company_ok=False)

rel = grab(R, '<section class="section band" id="related"', '</section>')
REL_NEW = ('<section class="section" id="related" aria-labelledby="related-title">\n'
  '<div class="container split split-4-8">\n<div class="sec-head">\n<h2 id="related-title">関連ページ</h2>\n</div>\n'
  '<ul class="link-cards">\n'
  '<li><a class="link-card" href="fleet.html"><span class="link-card-title">車両・設備</span><span class="link-card-text"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>までの車両と、<span class="nw">倉庫の設備です。</span></span></a></li>\n'
  '<li><a class="link-card" href="network.html"><span class="link-card-title">拠点・配送エリア</span><span class="link-card-text"><span class="nw">3拠点の所在地と、</span><span class="nw">配送対応エリアです。</span></span></a></li>\n'
  '<li><a class="link-card" href="safety.html"><span class="link-card-title">安全への取り組み</span><span class="link-card-text">点呼・健康管理、車両の点検・整備、安全教育と、輸送の安全に<span class="nw">関する情報です。</span></span></a></li>\n'
  '<li><a class="link-card" href="company.html"><span class="link-card-title">会社案内</span><span class="link-card-text">代表挨拶・会社概要・沿革と、<span class="nw">本社（板橋）・</span><span class="nw">志木営業所・</span><span class="nw">入間営業所の</span><span class="nw">3拠点を</span><span class="nw">ご案内します。</span></span></a></li>\n'
  '</ul>\n</div>\n</section>')
add(id='recruit-16', page='recruit', section='#related 関連ページ', kind='design',
    now=rel,
    draft=REL_NEW,
    why='Two changes. (1) The section follows the grey 応募方法 band and is grey too, so the two run together into one band with a large empty gap (desktop-03 and phone-05 screenshots); safety.html already drops the band on 関連ページ when the section before it is grey. (2) Three cards leave one card alone on the second row on desktop; a fourth card, 拠点・配送エリア, gives 2 × 2 and answers what a job seeker asks next: where the depots are and how he would get there (kasuga1969.co.jp puts the drive time beside the address). Card text is the style guide\'s canonical line, no new sentence.',
    fact_source='COPY-STYLE §3 canonical link-card texts (車両・設備, 拠点・配送エリア, 安全への取り組み, 会社案内).',
    needs_company_ok=False)

add(id='recruit-17', page='recruit', section='#flow and #apply English eyebrow labels', kind='design',
    now='<p class="en-label" lang="en" aria-hidden="true">Flow</p> … <p class="en-label" lang="en" aria-hidden="true">Entry</p>',
    draft='（削除：#flow の「Flow」と #apply の「Entry」の en-label を削除。ページ見出しの「Recruit」、Point／Job／Step の番号は残す）',
    why='On this page two of the five sections carry an English eyebrow and three do not (働く理由, 募集職種, 関連ページ), which reads as unfinished; the reference notes list mixed-in English labels on a regional carrier as a template tell. This is the site-wide open item 「English eyebrow labels used unevenly」, so the owner should decide it once for all pages; this row is the recruit-page half of that decision.',
    fact_source='No text content.',
    needs_company_ok=False)

# ---------- recruit-requirements.html ----------
rq_lead = grab(RQ, '<p class="page-head-lead">', '</p>')
add(id='recruit-requirements-01', page='recruit-requirements', section='page-head lead', kind='wording',
    now=plain(rq_lead),
    draft='ドライバー職・倉庫スタッフの仕事内容と、給与・勤務時間・休日などの条件です。',
    why='The current lead repeats the 採用情報 page\'s first sentence and tells nothing about this page. The style guide (§7) wants the lead and the description to say what the page holds; kasuga1969.co.jp and kankyu.co.jp use one plain line above the job list. Markup: <span class="nw">ドライバー職・</span><span class="nw">倉庫スタッフの</span><span class="nw">仕事内容と、</span><span class="nw">給与・勤務時間・</span><span class="nw">休日などの</span><span class="nw">条件です。</span>',
    fact_source='Row labels of the two tables on this page.',
    needs_company_ok=False)

desc = re.search(r'<meta name="description" content="([^"]+)">', RQ).group(1)
add(id='recruit-requirements-02', page='recruit-requirements', section='meta description', kind='wording',
    now=desc,
    draft='有限会社三豊運輸の募集要項です。ドライバー職・倉庫スタッフの仕事内容と、給与・勤務時間・休日などの条件、応募方法をご案内します。',
    why='The description is nine nouns in a list (style guide §7 rules out a bare noun list) in an order that is not the table\'s; it should say the same as the new lead (§7).',
    fact_source='Row labels and the 応募方法 section of this page.',
    needs_company_ok=False)

add(id='recruit-requirements-03', page='recruit-requirements', section='#driver table, 仕事内容 row (案6)', kind='wording',
    now='軽1BOX・2t・4t・大型ウイング車による、関東1都6県のルート配送・定期便と、新潟県新潟市方面への幹線輸送',
    draft=JOB_DRAFT_TEXT,
    why='The same vehicle list is in the heading\'s sub-line and in the 募集職種 row directly above; the 仕事内容 row is the third copy in one screen. Same change as recruit-10 so the 案6 text stays identical on all three pages. Markup: ' + JOB_DRAFT_SPANS + '.',
    fact_source='案6 (CLIENT-QUESTIONS B-6).',
    needs_company_ok=False)

apply_row = grab(RQ, '<tr><th scope="row">応募方法</th>', '</tr>')
assert RQ.count(apply_row) == 2
add(id='recruit-requirements-04', page='recruit-requirements', section='both tables (#driver, #warehouse), 応募方法 row', kind='wording',
    now=plain(apply_row).replace('応募方法', '', 1),
    draft='エントリーフォーム、またはお電話（03-3935-7741／平日 9:00〜17:00）でご応募ください。担当者より面接日程をご案内します。',
    why='The visit offer is printed three times on this page (two rows and the 応募方法 section lead under them). The row keeps the style guide\'s canonical application sentence (§6) so each table stays a complete posting, as on mitsuwa-ex.jp and saitama-haisou.co.jp; the welcome to visitors lives once, in the section that has the buttons. Markup: keep the current spans up to 「ご案内します。」 and drop the three spans after it.',
    fact_source='Company correction t31 (hours 9:00〜17:00) and COPY-STYLE §6. 職場見学 stays in the #apply lead on this page.',
    needs_company_ok=True)

loc_note = '<p class="note">※希望・適性を考慮のうえ<span class="nw">決定します</span></p></td></tr>'
assert RQ.count(loc_note) == 2
add(id='recruit-requirements-05', page='recruit-requirements', section='both tables, 勤務地 row', kind='structure',
    now=loc_note,
    draft='<p class="note">※希望・適性を考慮のうえ<span class="nw">決定します</span></p><p class="note">各拠点の所在地は<a href="network.html">拠点・<span class="nw">配送エリア</span></a>で<span class="nw">ご覧いただけます。</span></p></td></tr>',
    why='The row names three places a reader cannot locate; the first thing a driver checks is the commute. kasuga1969.co.jp puts the address and 「刈谷駅から車で10分」 in the row; this site keeps addresses in one home (network.html, 2026-11-19 convention 5), so the row links there instead of copying them. Link text names the page (style guide §3).',
    fact_source='No new fact; link to network.html.',
    needs_company_ok=False)

add(id='recruit-requirements-06', page='recruit-requirements', section='#apply English eyebrow label', kind='design',
    now='<p class="en-label" lang="en" aria-hidden="true">Entry</p>',
    draft='（削除。recruit-17 と同じ判断に従う）',
    why='Same open site-wide item as recruit-17: the 応募方法 section is the only one on this page with an English eyebrow. Decide once for all pages.',
    fact_source='No text content.',
    needs_company_ok=False)

# ---------- recruit-entry.html ----------
jobs = grab(EN, '<section class="section rec-entry-jobs" id="jobs"', '</section>')
EN_NEW = ('<section class="section rec-entry-jobs" id="jobs" aria-labelledby="entry-jobs-title">\n'
  '<div class="container split split-4-8">\n<div class="sec-head">\n<h2 id="entry-jobs-title">募集職種</h2>\n'
  '<p class="sec-lead">給与や勤務時間、休日などの条件は、<span class="nw">募集要項で</span><span class="nw">ご確認いただけます。</span></p>\n</div>\n'
  '<ul class="link-cards">\n'
  '<li><a class="link-card" href="recruit-requirements.html#driver"><span class="link-card-title">ドライバー職の募集要項</span><span class="link-card-text" data-draft="案6 募集要項の追加項目（仕事内容）">' + JOB_DRAFT_SPANS + '</span></a></li>\n'
  '<li><a class="link-card" href="recruit-requirements.html#warehouse"><span class="link-card-title">倉庫スタッフの募集要項</span><span class="link-card-text" data-draft="案6 募集要項の追加項目（仕事内容）"><span class="nw">入出庫・</span><span class="nw">ピッキング・</span><span class="nw">検品・</span><span class="nw">梱包・</span><span class="nw">ラベル貼付・</span><span class="nw">セット組み</span><span class="nw">などの</span><span class="nw">倉庫内作業</span></span></a></li>\n'
  '</ul>\n</div>\n</section>')
add(id='recruit-entry-01', page='recruit-entry', section='#jobs 募集職種 (below the form)', kind='structure',
    now=jobs,
    draft=EN_NEW,
    why='Under the form the page ends on two 588 px pictures (a borrowed road photo and an illustration) that repeat the 採用情報 cards; on a phone they are a screen and a half of scrolling after the submit button. None of the entry forms read (mitsuwa-ex.jp, kitabutsu.com, hishiki-unso.co.jp) puts picture cards under the form; they end on the form or a short link back. The same two links stay, as the site\'s own link-card component (the 関連ページ pattern), so the section is a quiet way back to the conditions. The 案6 text follows recruit-10.',
    fact_source='No new text: heading and lead unchanged; card texts are 案6 (B-6); links unchanged.',
    needs_company_ok=False)

with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(rows, f, ensure_ascii=False, indent=1)
print(len(rows), 'rows ->', OUT)
for r in rows:
    print(r['id'], r['kind'], r['needs_company_ok'])
