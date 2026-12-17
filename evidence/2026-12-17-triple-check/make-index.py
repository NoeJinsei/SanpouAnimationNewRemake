# -*- coding: utf-8 -*-
"""Writes index.html, the review page of the triple check (draft5 -> draft6). Run: python make-index.py"""
import html, json, os, glob
HERE = os.path.dirname(os.path.abspath(__file__))
e = html.escape
conf = {c['id']: c for c in json.load(open(os.path.join(HERE, 'confirmed.json'), encoding='utf-8'))}

# per page: (page file, what was fixed: list of (ids, plain words))
PAGES = [
 ('index', [('design-02, design-08', 'Link-card titles now sit level at the top of each card in a row. The footer keeps every link on one line between 1024 and 1400 px (it now stacks up to 1100 and gives the link columns more room from 1100 to 1400).')]),
 ('business', [('design-03', 'The 3PL paragraph gets its line-break guards back (they were lost when draft 5 rewrote it).'),
               ('design-02', 'Card titles in the 関連ページ row level: 24 / 24 px from the card top at 1024 (was 24 / 36).')]),
 ('reasons', [('consistency-04', 'Photo caption reads 「新潟県新潟市方面への幹線輸送で利用する…」, the site\'s fixed area name (was 新潟市方面).')]),
 ('fleet', [('design-02', 'Link cards top-aligned (CSS only).')]),
 ('network', [('design-01a, design-01b', 'The 志木営業所 table no longer crushes its label column on small phones: 88 px at 320 (was 38, labels broke 主|な|機|能). Labels never wrap on phones.'),
              ('proof-09a', '「群馬県）と」 kept together, so no line opens with と.')]),
 ('receiving', [('consistency-02', 'The phone bar on this page calls 志木, and now says so: 「志木に電話する」 (was 「電話する」).')]),
 ('safety', [('proof-02', 'Policy item 3: 「乗務員」 no longer splits across lines at 1440.'), ('design-02', 'Link cards top-aligned (CSS only).')]),
 ('company', [('design-05, design-09', 'Guards on 「パワーゲート付き車など）」, 「物流アウトソーシング」 and the three 拠点 entries: no katakana split, one line each.'),
              ('design-06', 'The empty gap under 代表挨拶 on phones and tablets is gone: 24 / 40 px at 390 / 768 (was 56 / 88). Desktop unchanged.'),
              ('design-07', 'History years stay whole: 「1975年」 no longer breaks before 年 at 320.')]),
 ('terms', [('design-11a, proof-09c', 'Guards on 「倉庫の種類」 and 「運輸省告示第575号、」.')]),
 ('recruit', [('design-10', 'Guards moved so 「要普通自動車免許」 stays whole and 「（AT限定可）／」 follows it.'), ('design-02', 'Link cards top-aligned (CSS only).')]),
 ('recruit-requirements', [('proof-09b', '「平日 9:00〜17:00）で」 kept together in both 応募方法 cells, so no line opens with で.')]),
 ('recruit-entry', [('consistency-01', 'The phone bar is the recruiting one (電話・採用エントリー), like the other recruiting pages. It offered the customers\' inquiry form before.'),
                    ('facts-01', 'The driver card\'s title names the vehicles again: 「ドライバー職（軽1BOX／2t／4t／大型ウイング）の募集要項」, as on current.'),
                    ('proof-03', '「フォークリフト（技能講習修了）」 no longer splits inside 技能講習.')]),
 ('news', [('design-02', 'Link cards top-aligned (CSS only).')]),
 ('news-20260620', [('design-02', 'Link cards top-aligned (CSS only).')]),
 ('news-20260515', [('design-02', 'Link cards top-aligned (CSS only).')]),
 ('news-20260401', [('consistency-10, design-04', 'The applicants\' band links to 「採用情報を見る」 (recruit.html) again. The owner\'s FAQ-link decision was for the customers\' contact band; carrying it into the applicants\' band sent job seekers to three customer questions. The customers\' band keeps よくあるご質問.')]),
 ('contact', [('design-08', 'Footer only (all pages).')]),
 ('privacy', [('design-11b', 'On phones the 安全管理措置 heads now stand above their text, each on one line (they broke 「②個人データ | の取扱い | に係る規律 | の整備」). The words are untouched.')]),
 ('sitepolicy', [('design-13', '「撮影：M yanagisawa（2014年）」 kept on one line.')]),
 ('sitemap', [('consistency-03', '「関東1都6県と新潟県新潟市方面の配送対応エリアです。」 (と in place of ・, the wording used everywhere else).')]),
 ('404', [('design-02, design-08', 'Link cards and footer (CSS only).')]),
]
DETAIL = [
 ('design-01-shiki-table', 320, 'network: 志木営業所 table at 320 px'),
 ('design-02-link-cards', 1024, 'business: 関連ページ cards at 1024 px'),
 ('design-06-message-gap', 390, 'company: gap under 代表挨拶 at 390 px'),
 ('design-07-history', 320, 'company: 沿革 years at 320 px'),
 ('design-08-footer', 1180, 'footer at 1180 px'),
 ('design-11-measures', 390, 'privacy: 安全管理措置 at 390 px'),
]

def shots(page):
    fs = sorted(glob.glob(os.path.join(HERE, 'after', f'{page}-draft6-*.jpg')))
    if not fs:
        return ''
    d = [os.path.basename(f) for f in fs if '-desktop' in f]
    p = [os.path.basename(f) for f in fs if '-phone' in f]
    link = lambda xs, tag: ' '.join(f'<a href="after/{x}">{tag} {i + 1}</a>' for i, x in enumerate(xs))
    return f'<p class="shots">After shots: {link(d, "desktop")} &middot; {link(p, "phone")}</p>'

o = []
w = o.append
w('''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Triple check of all 21 pages: draft 6 (2026-12-17)</title>
<style>
body { font: 16px/1.65 system-ui, "Segoe UI", "Hiragino Sans", "Noto Sans JP", sans-serif; color: #1c2533; margin: 0; background: #f6f7f9; }
main { max-width: 1120px; margin: 0 auto; padding: 32px 24px 80px; }
h1 { font-size: 28px; line-height: 1.3; margin: 0 0 8px; }
h2 { font-size: 22px; margin: 48px 0 12px; padding-top: 12px; border-top: 2px solid #1c3d5a; }
h3 { font-size: 18px; margin: 0 0 6px; }
table { border-collapse: collapse; width: 100%; background: #fff; font-size: 14px; margin: 8px 0; }
th, td { border: 1px solid #d5dbe3; padding: 7px 9px; vertical-align: top; text-align: left; }
th { background: #e9eef4; }
.pg { background: #fff; border: 1px solid #d5dbe3; border-radius: 6px; padding: 14px 18px; margin: 12px 0; }
.pg ul { margin: 4px 0; padding-left: 20px; font-size: 15px; }
.id { font-size: 12px; color: #5a6676; font-family: ui-monospace, Consolas, monospace; }
.shots { font-size: 13px; background: #f1f4f8; border-radius: 4px; padding: 5px 10px; margin: 8px 0 0; }
.box { background: #fff; border-left: 4px solid #1c3d5a; padding: 12px 16px; margin: 12px 0; }
.lead { font-size: 17px; }
code { font-size: 13px; background: #eef1f5; padding: 0 3px; border-radius: 3px; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-items: start; background: #fff; border: 1px solid #d5dbe3; border-radius: 6px; padding: 12px; margin: 12px 0; }
.pair h3 { grid-column: 1 / -1; }
.pair figure { margin: 0; } .pair figcaption { font-size: 13px; color: #4a5767; }
.pair img { max-width: 100%; height: auto; border: 1px solid #d5dbe3; }
li { margin: 3px 0; }
</style>
</head>
<body>
<main>
<h1>Triple check of all 21 pages: draft 6</h1>
<p class="lead">17 December 2026. <b>Nothing on the website has been changed.</b> Draft 5 was checked again from five
angles, every finding was verified, and the confirmed fixes were built into a new copy,
<code>shots/site-mock/draft6</code>. Open any page at <code>http://127.0.0.1:8791/shots/site-mock/draft6/&lt;page&gt;.html</code>.</p>
<div class="box"><b>The verdict.</b> Draft 5 was sound: the five audits found nothing high, no wrong fact, no
broken link and no page error. They found 43 small things; the verifier confirmed 22, and all 22 are fixed in draft 6.
Most are line breaks on small phones, a phone bar and a band link that had been carried to the wrong page, and some pre-existing
layout details. No fact, no company wording (except one line in the proposal, see below) and no owner decision was
changed. The full QA was run again on all 21 pages of draft 6 and is clean. One small layout point is left for you
(the privacy table on desktop, below).</div>
''')

w('<h2>How it was checked</h2>')
w('''<ol>
<li><b>Five audits of draft 5, each on all 21 pages</b> (findings in <code>findings/</code>):
<ul>
<li><b>Consistency</b>: shared blocks compared byte for byte, every link card and its text, breadcrumbs, titles, the sitemap, every phone number, address and figure across pages, the fixed terms (13 findings).</li>
<li><b>Design</b>: every page at 320, 390, 768, 1024 and 1440 px, line by line for split words and particle-led lines, tap targets, the component system, link-card rows (13 findings). Screenshots in <code>design-shots/</code>.</li>
<li><b>Japanese proofreading</b>: every visible string, meta text, alt text and label, read against COPY-STYLE-ja and the two Japanese writing skills (9 findings).</li>
<li><b>Facts</b>: every text against current, the 84 corrections, the questions list and the proposal (3 findings).</li>
<li><b>Tech</b>: links and anchors, HTML well-formedness, JSON-LD, meta tags, images, console, overflow, keyboard focus, forms (5 findings).</li>
</ul></li>
<li><b>The verifier</b> re-measured or re-read every one of the 43 findings: 22 confirmed (written as 25 rows), 6 real but for the integration task, 15 rejected with reasons (<a href="verify.md">verify.md</a>, <a href="confirmed.json">confirmed.json</a>).</li>
<li><b>Three builders</b> applied the confirmed rows: A (9 customer pages, <a href="fix-A.md">fix-A.md</a>), B (recruiting, news and legal pages, <a href="fix-B.md">fix-B.md</a>), X (site.css and the proposal, <code>fix-X.py</code>).</li>
<li><b>The QA re-run on draft 6</b> (scripts and results in <code>qa/</code>):
<ul>
<li>sideways overflow at 320, 390, 768, 1024 and 1440 px: 0 on all 21 pages (105 runs; 404 from a relative-path copy);</li>
<li>console errors and warnings: 0; failed requests: 0;</li>
<li>every local link, <code>#anchor</code>, image, stylesheet and script target exists; HTML well-formed (tag balance), ids unique, one h1 per page;</li>
<li>JSON-LD parses on all 20 pages that carry it;</li>
<li>the texts that must stay word for word, against current: the privacy policy body (144 blocks) and both consent texts identical; the 代表挨拶 differs only by proposal No.29's sentence;</li>
<li>every confirmed fix is present: 24 of 24 page rows in draft 6 (0 of 24 in draft 5, so the checks really tell them apart); the CSS rows measured in the browser;</li>
<li>every changed sentence wraps cleanly at 390 and 1440 px (18 texts).</li>
</ul></li>
<li><b>Live sites opened by the audits:</b> for layout, ten Japanese carriers on a 360 px phone and at 1024 px
(大和物流, 丸全昭和運輸, 篠崎運送倉庫, 中山運送, 西濃運輸, 福山通運, 南総通運, 名正運輸, 丸正運輸, 千葉通運); for wording,
mitsuwa-ex.jp, meisho-unyu.co.jp, kline1999.jp, kankyu.co.jp, anzen-yuso.co.jp, kasuga1969.co.jp, shinozaki.co.jp,
hishiki-unso.co.jp and iwasa-butsuryu.co.jp, plus job listings found by search.</li>
</ol>''')

w('<h2>What was found and fixed, page by page</h2>')
w('<p>Each page lists its fixes (the code is the finding\'s id). The after shots show each page at 1440 px (desktop) and 390 px (phone).</p>')
for page, fixes in PAGES:
    w(f'<div class="pg"><h3>{e(page)}.html</h3><ul>')
    for ids, words in fixes:
        w(f'<li>{e(words)} <span class="id">{e(ids)}</span></li>')
    w('</ul>')
    if page == '404':
        w('<p class="shots">After shots (from the relative-path copy): <a href="after/detail/404-draft6-desktop.jpg">desktop</a> &middot; <a href="after/detail/404-draft6-phone.jpg">phone</a></p>')
    else:
        w(shots(page))
    w('</div>')

w('<h2>Before and after, the layout fixes</h2>')
w('<p>These changes only show at widths the page shots do not use, so here they are side by side (draft 5 left, draft 6 right).</p>')
for name, wd, label in DETAIL:
    w(f'<div class="pair"><h3>{e(label)}</h3>')
    for v, t in (('draft5', 'before (draft 5)'), ('draft6', 'after (draft 6)')):
        f = f'after/detail/{name}-{v}-{wd}.jpg'
        w(f'<figure><a href="{f}"><img src="{f}" alt="{e(label)}, {t}" loading="lazy"></a><figcaption>{t}</figcaption></figure>')
    w('</div>')

w('<h2>The proposal to the company</h2>')
w('''<p>One sentence was added to its opening (facts-03). It said that no fact had been added or changed, but No.45
adds the date when inquiries are answered after the summer closure. It now says so:
「ただし No.45 では、休業中のお問い合わせへの対応日（8月17日（月）以降）を、お問い合わせのページの決まりに沿って書き加えています。」
Its question about the receiving page's phone button now quotes the new label 「志木に電話する」. Rebuilt with
<code>build.py</code>: still 47 wording items and 30 questions. Every item checked again: each 現在の文 is in current and
each ご提案 in draft 6 (only No.23's date waits on Q11, by design). The proposal stays out of git.</p>''')

w('<h2>Checked and clean</h2>')
w('''<ul>
<li>All facts (phones, addresses, 32台 and its breakdown, 約35名, hours, areas, dates) agree on every page and with current. Nothing the company removed has come back.</li>
<li>Every shared block (header, menu, footer, contact bands, phone bars) is identical where it should be; the four recruiting pages now share one phone bar.</li>
<li>Breadcrumbs, titles, descriptions, og tags and the structured data agree on all pages.</li>
<li>The Japanese reads as a normal corporate site: no typos, particle errors or wrong honorifics were found; the fixed terms are kept.</li>
<li>The owner's decisions are all still in place (one English label per page, the FAQ on 事業内容 and in the phone menu, specs on 車両・設備 only, 日帰り first and the ★ recruit lines, the applicants' band, no font block, the band's FAQ link, JSON-LD, descriptive titles with 求人, the home description without the year, hidden pay slots).</li>
</ul>''')

w('<h2>Left for you, and for later</h2>')
w('''<div class="box"><b>For you (one choice).</b> On desktop and tablet, one head in the privacy policy's 安全管理措置 table
still breaks before a particle: 「②個人データの取扱い ｜ に係る規律の整備」. It was there before (current has it too). The words
must stay as they are, so only the layout can change. <b>A:</b> use the phone layout on every screen (each head on its
own line above its text; measured: all seven heads on one line at 768 to 1440 px). <b>B:</b> leave it. Details in
<code>findings/final.json</code>.</div>
<p><b>For the company:</b> nothing new beyond the proposal sentence above. The consent text's 「別ウィンドウで開きます」
(every other link says 「新しいウィンドウで開きます」) was judged not worth a 31st question, because the consent text is kept word for word.</p>
<p><b>For the integration task</b> (not defects in the draft):</p>
<ul>
<li>apply the CSS in the site's sources, not in site.css: <code>css-src/20-components.css</code>, <code>30-header-footer.css</code>, <code>55-info.css</code>, <code>60-company.css</code>, <code>62-legal.css</code>, then <code>tools/sync.py</code>;</li>
<li><code>partials/form-entry.html</code> gets the フォークリフト guard; the recruiting phone bar and the applicants' band become partials, with recruit-entry on the recruiting bar;</li>
<li>replace the <code>{{DOMAIN}}</code> placeholder in canonical, og and structured data, sitemap.xml and robots.txt;</li>
<li>update the dates in sitemap.xml (all still 2026-11-04);</li>
<li>allow the ld+json blocks in the site's CSP check (already noted with your JSON-LD decision);</li>
<li>the hidden 要入力 placeholders stay hidden until the company's answers come in;</li>
<li>COPY-STYLE-ja still lists the old 選ばれる理由 card text; update it with the descriptive-title change.</li>
</ul>''')
w('</main>\n</body>\n</html>\n')
open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8', newline='\n').write('\n'.join(o))
print('ok')
