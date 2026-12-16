# Build the accepted and revised rows of rows.json into shots/site-mock/draft4 (fleet.html, safety.html only).
#   python evidence/2026-12-16-all-pages/fleet-safety/build.py
# The pages as they were before this build are kept in base/ on the first run, so the build can be run again.
# Every edit is an exact old -> new replacement that must match once; the new markup is the row's "final".
import json, pathlib, re, shutil, sys, difflib

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
DRAFT = ROOT / 'shots/site-mock/draft4'
CURRENT = ROOT / 'shots/site-mock/current'
BASE = HERE / 'base'
ROWS = HERE / 'rows.json'
PAGES = ['fleet', 'safety']

BASE.mkdir(exist_ok=True)
for p in PAGES:
    if not (BASE / f'{p}.html').exists():
        shutil.copyfile(DRAFT / f'{p}.html', BASE / f'{p}.html')

rows = json.loads(ROWS.read_text(encoding='utf-8'))
R = {r['id']: r for r in rows}
text = {p: (BASE / f'{p}.html').read_text(encoding='utf-8') for p in PAGES}


def section(t, sid):
    return re.search(r'<section class="[^"]*" id="%s".*?</section>' % sid, t, re.S).group(0)


def final_lines(rid):
    return R[rid]['final'].split('\n')


# ---------------- the edits: (row id, page, old, new) ----------------
E = []

# fleet-01: h2
E.append(('fleet-01', 'fleet', '<h2 id="lineup-title">保有車両ラインナップ</h2>', R['fleet-01']['final']))

# fleet-02: lineup body paragraph (guards only)
E.append(('fleet-02', 'fleet',
          '<p>荷姿・数量・納品条件に合わせて、適した車両を手配します。パワーゲート付きの車両も備えており、フォークリフトのない現場への納品にも<span class="nw">対応できます。</span></p>',
          R['fleet-02']['final']))

# fleet-03: hidden base-date slot
E.append(('fleet-03', 'fleet', '<p class="fl-lineup-title" id="count-title">車種別の保有台数</p>', R['fleet-03']['final']))

# fleet-04 (+05, +09): remove the consult box from #lineup; #types becomes the row's final section
consult_old = '''<div class="note-box fl-consult">
<p class="note-title">荷物に合った車両をご提案します</p>
<p>「どの車種が合うか分からない」といった段階からご相談を承ります。荷物の種類・量と、納品先の条件をお聞かせ<span class="nw">ください。</span></p>
<p><a class="link-arrow" href="contact.html?type=transport#form">車両について相談する</a></p>
</div>
'''
E.append(('fleet-04', 'fleet', consult_old, ''))
types_final = R['fleet-04']['final']
types_final = types_final[types_final.index('<section'):]
E.append(('fleet-04', 'fleet', section(text['fleet'], 'types'), types_final))

# fleet-06: warehouse paragraph
E.append(('fleet-06', 'fleet',
          '<p>平置き・ラックでの保管に対応し、両拠点にカウンターフォーク・リーチフォークと、巻取紙の荷役に使うロールクランプを備えています。志木営業所には、パレットラックと検品スペースも<span class="nw">備えています。</span>保管から流通加工までを、ひとつの拠点で行える環境を<span class="nw">整えています。</span></p>',
          R['fleet-06']['final']))

# fleet-07: 志木 table rows
E.append(('fleet-07', 'fleet', R['fleet-07']['now'], R['fleet-07']['final']))

# fleet-08: links under the warehouse tables
E.append(('fleet-08', 'fleet', R['fleet-08']['now'], R['fleet-08']['final']))

# safety-01: head lead
E.append(('safety-01', 'safety',
          '<p class="page-head-lead">乗務前後の対面点呼と健康チェック、<span class="nw">定期的な安全研修を</span><span class="nw">欠かしません。</span>安全を<span class="nw">ドライバー個人の</span>注意力に委ねず、<span class="nw">会社の仕組みとして</span><span class="nw">積み重ねています。</span></p>',
          R['safety-01']['final']))

# safety-02: 健康状態の確認
E.append(('safety-02', 'safety',
          '<p>点呼の際に健康状態を確認し、体調に不安のある乗務員は乗務させないことを<span class="nw">徹底しています。</span></p>',
          R['safety-02']['final']))

# safety-03: #maintenance section
E.append(('safety-03', 'safety', section(text['safety'], 'maintenance'), R['safety-03']['final']))

# safety-04 (+05, +06): #training section
E.append(('safety-04', 'safety', section(text['safety'], 'training'), R['safety-04']['final']))

# safety-07: policy fallback note (guards only)
E.append(('safety-07', 'safety', R['safety-07']['now'], R['safety-07']['final']))

# safety-08: policy items 1 and 4 (guards only)
now8, fin8 = R['safety-08']['now'].split('\n'), final_lines('safety-08')
E += [('safety-08', 'safety', a, b) for a, b in zip(now8, fin8)]

# safety-09: policy items 2 and 5 (wording rejected; guards only)
p9_old = ['<li>貨物自動車運送事業法をはじめとする関係法令と社内の規程を遵守し、安全な輸送に<span class="nw">努めます。</span></li>',
          '<li>安全運転講習や荷扱いの社内研修を定期的に行い、従業員一人ひとりの安全意識と技能の向上に<span class="nw">努めます。</span></li>']
E += [('safety-09', 'safety', a, b) for a, b in zip(p9_old, final_lines('safety-09'))]

# safety-10: 主な取り組み list (guards only)
now10, fin10 = R['safety-10']['now'].split('\n'), final_lines('safety-10')
E += [('safety-10', 'safety', a, b) for a, b in zip(now10, fin10)]

# safety-11: 選ばれる理由 card text
E.append(('safety-11', 'safety',
          '<span class="link-card-text">創業からの実績や自社車両、安全の仕組みなど、<span class="nw">当社の強みを</span><span class="nw">ご紹介します。</span></span>',
          R['safety-11']['final']))

# safety-05 and safety-06 live inside safety-04's final; fleet-05 and fleet-09 inside fleet-04's final.
INSIDE = {'safety-05': 'safety-04', 'safety-06': 'safety-04', 'fleet-05': 'fleet-04', 'fleet-09': 'fleet-04'}


def plain(s):
    return re.sub(r'\s+', '', re.sub(r'<[^>]+>', '', s))


built = {}
for rid, page, old, new in E:
    n = text[page].count(old)
    if n != 1:
        sys.exit(f'{rid}: old found {n} times in {page}: {old[:90]}')
    text[page] = text[page].replace(old, new)
    built[rid] = True

for rid, host in INSIDE.items():
    fin = R[rid]['final']
    # the row's final must be inside the host's built section, character for character
    t = text[R[rid]['page']]
    ok = built.get(host) and (t.count(fin) == 1 or all(t.count(l) == 1 for l in fin.split('\n')))
    if not ok:
        sys.exit(f'{rid}: final not found in the built page')
    built[rid] = True

for p in PAGES:  # the site's files use CRLF
    (DRAFT / f'{p}.html').write_text(text[p], encoding='utf-8', newline='\r\n')

for r in rows:
    r['built'] = bool(built.get(r['id'])) and r['status'] in ('accepted', 'revised')
ROWS.write_text(json.dumps(rows, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')

# unified diff current vs draft4, lines only
out = []
for p in PAGES:
    a = (CURRENT / f'{p}.html').read_text(encoding='utf-8').splitlines()
    b = (DRAFT / f'{p}.html').read_text(encoding='utf-8').splitlines()
    out.append('\n'.join(difflib.unified_diff(a, b, f'current/{p}.html', f'draft4/{p}.html', lineterm='')))
(HERE / 'diff.txt').write_text('\n\n'.join(out) + '\n', encoding='utf-8')
print('built', sum(1 for r in rows if r['built']), 'of', len(rows), 'rows')
