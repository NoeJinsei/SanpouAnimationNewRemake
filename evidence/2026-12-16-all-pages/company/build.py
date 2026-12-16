# Builds the accepted and revised rows of rows.json into shots/site-mock/draft4, in company.html, network.html and
# receiving.html only. Re-runnable: it always starts from base/<page>.html, the draft4 pages as they were before this
# build (saved on the first run), and asserts every anchor is found exactly once.
#   python evidence/2026-12-16-all-pages/company/build.py
import json, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
DRAFT = os.path.join(ROOT, 'shots', 'site-mock', 'draft4')
BASE = os.path.join(HERE, 'base')
PAGES = ('company', 'network', 'receiving')

os.makedirs(BASE, exist_ok=True)
for p in PAGES:
    b = os.path.join(BASE, p + '.html')
    if not os.path.exists(b):
        shutil.copyfile(os.path.join(DRAFT, p + '.html'), b)

rows = {r['id']: r for r in json.load(open(os.path.join(HERE, 'rows.json'), encoding='utf-8'))}
# the pages use CRLF line ends: work in \n, write CRLF back
doc = {p: open(os.path.join(BASE, p + '.html'), encoding='utf-8', newline='').read().replace('\r\n', '\n') for p in PAGES}
built = {}


def swap(page, old, new, rid):
    n = doc[page].count(old)
    assert n == 1, (rid, page, old[:80], n)
    doc[page] = doc[page].replace(old, new)
    built[rid] = True


def sub1(page, pattern, new, rid, flags=re.S):
    s, n = re.subn(pattern, lambda m: new, doc[page], count=1, flags=flags)
    assert n == 1, (rid, page, pattern[:80])
    doc[page] = s
    built[rid] = True


F = lambda rid: rows[rid]['final']

# ---------------------------------------------------------------- company.html
# company-01: the lead under the h1 (the page description's own clause, no founding year)
swap('company', rows['company-01']['old_html'], F('company-01'), 'company-01')
# company-02: 案10, the safety sentence in the greeting, without 「欠かさず」
swap('company', rows['company-02']['old_html'], F('company-02'), 'company-02')

# company-03 + company-04: the 2025 row keeps the anniversary and its sentence (no 次の50年); the April
# appointment becomes its own row, carrying the 案13 marker on the <tr>
old2025 = ('<tr><th scope="row"><span class="co-y">2025年</span><span class="co-j">令和7年</span></th><td><p class="co-ev">創業<span class="nw">50周年</span>、車両<span class="nw">32台</span>・<span class="nw">3拠点体制へ</span></p>'
           + rows['company-04']['old_html']
           + '<p class="co-ev" data-draft="案13 沿革（2025年4月の代表取締役社長就任）"><span class="nw">4月</span>　<span class="nw">小松 雪惠が</span><span class="nw">代表取締役社長に就任</span></p></td></tr>')
new2025 = F('company-03').replace('(the sentence of company-04)', F('company-04'))
assert '(the sentence' not in new2025 and new2025.count('<tr') == 2
swap('company', old2025, new2025, 'company-03')
built['company-04'] = True

# company-05: the 2020 sentence
swap('company', rows['company-05']['old_html'], F('company-05'), 'company-05')
# company-06: the 2012 row is the event alone (the company's own row, t35)
old2012 = ('<tr><th scope="row"><span class="co-y">2012年</span><span class="co-j">平成24年</span></th><td><p class="co-ev">プライバシーマークの<span class="nw">付与認定</span></p>'
           + rows['company-06']['old_html'] + '</td></tr>')
swap('company', old2012, F('company-06'), 'company-06')
# company-08: the 2008 sentence, word for word, with break guards
swap('company', rows['company-08']['old_html'], F('company-08'), 'company-08')
# company-09: the 1975 and 1985 sentences, word for word, with break guards
n75, n85 = F('company-09').split('\n')
swap('company', '<p>地元の商店や工場の荷物を運ぶ地域配送から、三豊運輸の歩みが<span class="nw">始まりました。</span></p>', n75, 'company-09')
swap('company', '<p>事業の拡大に伴い、<span class="nw">関東1都6県</span>への輸送体制を整えました。<span class="nw">平成2年</span>の貨物自動車運送事業法の施行により、現在の一般貨物自動車運送事業の許可に移行しています。</p>', n85, 'company-09')

# company-10: 本社へのアクセス keeps only the address and the route (phone, FAX and hours stay in 会社概要 and the card)
swap('company', '<li><a href="#access">本社アクセス</a></li>', '<li><a href="#access">本社へのアクセス</a></li>', 'company-10')
swap('company', '<h2 id="access-title">本社アクセス</h2>', '<h2 id="access-title">本社へのアクセス</h2>', 'company-10')
m = re.search(r'<tbody>\n<tr>.*?</tbody>', F('company-10'), re.S)
access_body = m.group(0)
old_access = '''<caption class="sr-only">本社の所在地と連絡先</caption>
<tbody>
<tr><th scope="row">名称</th><td>有限会社三豊運輸 本社</td></tr>
<tr><th scope="row">所在地</th><td><span class="nw">〒175-0083</span><br><span class="nw">東京都板橋区</span><span class="nw">徳丸3-35-9</span></td></tr>
<tr><th scope="row">電話番号</th><td><a href="tel:+81-3-3935-7741">03-3935-7741</a></td></tr>
<tr><th scope="row">FAX番号</th><td>03-3935-7544</td></tr>
<tr><th scope="row">受付時間</th><td><span class="nw">平日 9:00〜17:00</span></td></tr>
<tr><th scope="row">アクセス</th><td>東武東上線 東武練馬駅より車で数分。首都高速・関越自動車道へのアクセスも<span class="nw">良好です。</span></td></tr>
</tbody>'''
swap('company', old_access, '<caption class="sr-only">本社へのアクセス</caption>\n' + access_body, 'company-10')

# company-11: the 拠点一覧 lead goes (each card states its role)
swap('company', '\n' + rows['company-11']['old_html'], '', 'company-11')

# company-12: the three cards lose their drawings (network.html keeps them)
i = doc['company'].index('<section class="section band" id="bases"')
j = doc['company'].index('</section>', i)
sec = doc['company'][i:j]
sec2, n = re.subn(r'<figure class="base-pic">.*?</figure>\n', '', sec, flags=re.S)
assert n == 3, n
doc['company'] = doc['company'][:i] + sec2 + doc['company'][j:]
built['company-12'] = True

# company-13: 事業内容 one item per line
sub1('company', r'<td>一般貨物自動車<span class="nw">運送事業／</span>.*?</td>', F('company-13'), 'company-13')
# company-15: 配送対応エリア, the label the rest of the site uses
swap('company', rows['company-15']['old_html'], F('company-15'), 'company-15')

# ---------------------------------------------------------------- network.html
swap('network', rows['network-01']['old_html'], F('network-01'), 'network-01')
swap('network', '\n' + rows['network-02']['old_html'], '', 'network-02')
swap('network', rows['network-03']['old_html'], F('network-03'), 'network-03')

MAPLINK = '<p class="nb-maplink"><a class="link-arrow" href="fleet.html#equipment">倉庫設備・<span class="nw">荷役機器を見る</span></a></p>'


def card(page_id):
    i = doc['network'].index(f'<article class="nb-card" id="{page_id}"')
    j = doc['network'].index('</article>', i)
    return i, j


def tbody_of(final):
    return re.search(r'<tbody>.*?</tbody>', final, re.S).group(0)


for rid, cid in (('network-04', 'itabashi'), ('network-05', 'shiki')):
    i, j = card(cid)
    c = doc['network'][i:j]
    c, n = re.subn(r'<tbody>.*?</tbody>', lambda m: tbody_of(F(rid)), c, count=1, flags=re.S)
    assert n == 1
    # the link to the equipment table, right after the Google Maps link (before the 入庫のご案内 button on 志木)
    k = c.index('<p class="nb-maplink">')
    k = c.index('</p>\n', k) + len('</p>\n')
    c = c[:k] + MAPLINK + '\n' + c[k:]
    doc['network'] = doc['network'][:i] + c + doc['network'][j:]
    built[rid] = True

# network-06: 入間, same order as the other two (contact first, then what the depot is)
i, j = card('iruma')
c = doc['network'][i:j]
old = ('<tr><th scope="row">主な機能</th><td>ルート配送</td></tr>\n'
       '<tr><th scope="row">開設</th><td><span class="nw">1998年（平成10年）</span></td></tr>\n')
new = ('<tr><th scope="row">開設</th><td><span class="nw">1998年（平成10年）</span></td></tr>\n'
       '<tr><th scope="row">主な機能</th><td>ルート配送</td></tr>\n')
assert c.count(old) == 1
doc['network'] = doc['network'][:i] + c.replace(old, new) + doc['network'][j:]
built['network-06'] = True

# ---------------------------------------------------------------- receiving.html
# receiving-01: the hours get one home. #reserve gains a 休業日 row carrying id="hours" (old links from
# news-20260620.html and sitemap.html still land on the closing days); the #hours section and its index item go.
fin = F('receiving-01')
keep = {}
for label, pat in (('ご予約方法', r'<tr><th scope="row">ご予約方法</th>.*?</tr>'),
                   ('当日', r'<tr><th scope="row"><span class="nw">当日の</span><span class="nw">ご予約</span></th>.*?</tr>')):
    keep[label] = re.search(pat, doc['receiving']).group(0)
lines = [l for l in fin.split('\n') if l.startswith('<tr')]
assert len(lines) == 6, len(lines)
lines[1] = keep['ご予約方法']
lines[2] = keep['当日']
i = doc['receiving'].index('<section class="section" id="reserve"')
j = doc['receiving'].index('</section>', i)
s = doc['receiving'][i:j]
s, n = re.subn(r'<tbody>.*?</tbody>', lambda m: '<tbody>\n' + '\n'.join(lines) + '\n</tbody>', s, count=1, flags=re.S)
assert n == 1
doc['receiving'] = doc['receiving'][:i] + s + doc['receiving'][j:]
swap('receiving', '<li><a href="#hours"><span>営業時間・<span class="nw">休業日</span></span></a></li>\n', '', 'receiving-01')
sub1('receiving', r'\n<section class="section" id="hours" aria-labelledby="hours-title">.*?</section>\n', '\n', 'receiving-01')

# receiving-02: the 15:00 sentence under the timetable goes (it is in #reserve word for word)
sub1('receiving', r'<p class="rc-foot">.*?</p>\n', '', 'receiving-02')

# receiving-03 + receiving-04: the rules in arrival order, and the section on the heading-left grid of #reserve
# without the reused warehouse drawing
rules_new = ('<div class="container split split-4-8">\n<div class="sec-head">\n<h2 id="rules-title">ご来場時のお願い</h2>\n</div>\n<div>\n'
             + F('receiving-03') + '\n<p class="rc-rules-end">ご協力を<span class="nw">お願いいたします。</span></p>\n</div>\n</div>\n')
sub1('receiving', r'(?<=<section class="section band" id="rules" aria-labelledby="rules-title">\n)<div class="container">.*?</figure>\n</div>\n</div>\n',
     rules_new, 'receiving-03')
built['receiving-04'] = True

# receiving-07: the link label, since network-05 moves the specs to fleet.html
swap('receiving', rows['receiving-07']['old_html'], F('receiving-07'), 'receiving-07')

# ---------------------------------------------------------------- break guards the wraps check asked for
# (check/wraps-build.txt): 「配送対応エ / リア」 at 390 in the 会社概要 label; 「アクセス / も良好です。」 (板橋, both
# pages) and 「アクセス / が良好です。」 (志木) at 390 or 1440, lines starting with a particle.
GUARDS = [
    ('company', '<tr><th scope="row">配送対応エリア</th>', '<tr><th scope="row">配送対応<span class="nw">エリア</span></th>', 'company-15'),
    ('company', 'アクセスも<span class="nw">良好です。</span>', '<span class="nw">アクセスも</span><span class="nw">良好です。</span>', 'company-10'),
    ('network', 'アクセスも<span class="nw">良好です。</span>', '<span class="nw">アクセスも</span><span class="nw">良好です。</span>', 'network-04'),
    ('network', 'アクセスが<span class="nw">良好です。</span>', '<span class="nw">アクセスが</span><span class="nw">良好です。</span>', 'network-05'),
]
guard_notes = {}
for page, old, new, rid in GUARDS:
    swap(page, old, new, rid)
    guard_notes.setdefault(rid, []).append(f'break guard added after the wraps check: {old} -> {new}')

# ---------------------------------------------------------------- write
for p in PAGES:
    open(os.path.join(DRAFT, p + '.html'), 'w', encoding='utf-8', newline='').write(doc[p].replace('\n', '\r\n'))

NOT_BUILT = {
    'company-07': 'rejected by the verifier',
    'company-14': 'a question for the company (C-1), no build until it is answered',
    'company-16': 'one site-wide decision for the owner (English eyebrows); nothing to build on one page',
    'receiving-05': 'merged with company-16: one site-wide decision for the owner',
    'receiving-06': 'rejected by the verifier',
}
allrows = json.load(open(os.path.join(HERE, 'rows.json'), encoding='utf-8'))
for r in allrows:
    r['built'] = bool(built.get(r['id']))
    if not r['built']:
        r['not_built_why'] = NOT_BUILT.get(r['id'], 'not handled')
    else:
        r.pop('not_built_why', None)
    if r['id'] in guard_notes:
        r['build_note'] = guard_notes[r['id']]
json.dump(allrows, open(os.path.join(HERE, 'rows.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('built:', sorted(built))
print('not built:', [r['id'] for r in allrows if not r['built']])
