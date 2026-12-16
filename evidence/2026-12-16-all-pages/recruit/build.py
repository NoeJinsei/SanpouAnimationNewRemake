# Builds the accepted and revised rows of rows.json into shots/site-mock/draft4
# (recruit.html, recruit-requirements.html, recruit-entry.html only).
#   python evidence/2026-12-16-all-pages/recruit/build.py
# Re-runnable: the three pages as they were before this build are kept in check/base/ on the
# first run, and every run builds from that copy. Each replacement must match exactly once
# (or the stated number of times), or the script stops.
import json, pathlib, shutil, sys, re, difflib

sys.stdout.reconfigure(encoding='utf-8')
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
DRAFT = ROOT / 'shots/site-mock/draft4'
CURRENT = ROOT / 'shots/site-mock/current'
BASE = HERE / 'check/base'
PAGES = ['recruit', 'recruit-requirements', 'recruit-entry']

rows = json.loads((HERE / 'rows.json').read_text(encoding='utf-8'))
R = {r['id']: r for r in rows}
F = lambda rid: R[rid]['final']

BASE.mkdir(parents=True, exist_ok=True)
for p in PAGES:
    if not (BASE / f'{p}.html').exists():
        shutil.copy(DRAFT / f'{p}.html', BASE / f'{p}.html')
html = {p: (BASE / f'{p}.html').read_text(encoding='utf-8') for p in PAGES}


def block(page, start, end):
    """The exact text from the line that starts with `start` to the first line after it equal to `end`."""
    s = html[page]
    i = s.index(start)
    j = s.index('\n' + end + '\n', i) + len(end) + 2
    return s[i:j]


DRIVER_JOB_OLD = ('<span class="nw">軽1BOX・</span><span class="nw">2t・</span><span class="nw">4t・</span>'
                  '<span class="nw">大型ウイング車</span><span class="nw">による、</span><span class="nw">関東1都6県の</span>'
                  '<span class="nw">ルート配送・</span><span class="nw">定期便と、</span>'
                  '<span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span>')

# (page, row id, old, new, count)
EDITS = []
E = lambda *a: EDITS.append(a if len(a) == 5 else a + (1,))

# ---- recruit.html
E('recruit', 'recruit-01',
  '<p class="page-head-lead">ドライバー職と倉庫スタッフを募集しています。地元で長く働きたい方、地域の物流を一緒に支えてくださる方を<span class="nw">お待ちしています。</span></p>',
  F('recruit-01'))
E('recruit', 'recruit-02',
  '<p class="sec-lead">当社が何より大切にしているのは<span class="nw">「人」です。</span><span class="nw">社員が</span>安心して長く働ける<span class="nw">環境づくりに、</span>会社として<span class="nw">取り組んでいます。</span></p>',
  F('recruit-02'))
# recruit-03..07 are the texts inside recruit-08's list; recruit-08 replaces the whole <ol class="points">.
E('recruit', 'recruit-08 (with 03, 04, 05, 06, 07)', block('recruit', '<ol class="points">', '</ol>'), F('recruit-08') + '\n')
E('recruit', 'recruit-09', '<dd>資格・<span class="nw">経験不問（未経験歓迎）</span></dd>', '<dd>' + F('recruit-09') + '</dd>')
E('recruit', 'recruit-10', '<dt>仕事内容</dt><dd>' + DRIVER_JOB_OLD + '</dd>', '<dt>仕事内容</dt><dd>' + F('recruit-10') + '</dd>')
E('recruit', 'recruit-11', block('recruit', '<dl class="rec-up-lic">', '</dl>'), '')
E('recruit', 'recruit-12', '<li><span>経験を積みながら<span class="nw">大型車へ</span></span></li>', F('recruit-12'))
E('recruit', 'recruit-13',
  '<p class="sec-lead">エントリーフォーム、<span class="nw">または</span><span class="nw">お電話で</span><span class="nw">ご応募ください。</span>担当者より<span class="nw">面接日程を</span><span class="nw">ご案内します。</span></p>\n',
  '')
E('recruit', 'recruit-14',
  '<p class="sec-lead">フォームまたはお電話で<span class="nw">受け付けています。</span><span class="nw">応募するか</span><span class="nw">迷っている方、</span>職場を見学してみたい方からのご連絡も<span class="nw">お待ちしています。</span></p>',
  F('recruit-14'))
E('recruit', 'recruit-15',
  '<span class="nw">お知らせください。</span></p>\n</div>\n',
  '<span class="nw">お知らせください。</span></p>\n</div>\n' + F('recruit-15') + '\n')
E('recruit', 'recruit-16', block('recruit', '<section class="section band" id="related"', '</section>'), F('recruit-16') + '\n')

# ---- recruit-requirements.html
E('recruit-requirements', 'recruit-requirements-01',
  '<p class="page-head-lead">ドライバー職・倉庫スタッフを募集しています。</p>', F('recruit-requirements-01'))
E('recruit-requirements', 'recruit-requirements-02',
  '<meta name="description" content="有限会社三豊運輸の募集要項です。ドライバー職・倉庫スタッフそれぞれの仕事内容、雇用形態、給与、勤務時間、休日・休暇、勤務地、応募資格、待遇・福利厚生、応募方法をご案内します。">',
  '<meta name="description" content="' + F('recruit-requirements-02') + '">')
E('recruit-requirements', 'recruit-requirements-03',
  '<th scope="row">仕事内容</th><td><p>' + DRIVER_JOB_OLD + '</p></td></tr>',
  '<th scope="row">仕事内容</th><td><p>' + F('recruit-requirements-03') + '</p></td></tr>')
E('recruit-requirements', 'recruit-requirements-05',
  '<p class="note">※希望・適性を考慮のうえ<span class="nw">決定します</span></p></td></tr>',
  F('recruit-requirements-05'), 2)

# ---- recruit-entry.html
E('recruit-entry', 'recruit-entry-01',
  block('recruit-entry', '<section class="section rec-entry-jobs" id="jobs"', '</section>'), F('recruit-entry-01') + '\n')

# ---- break-guard fixes found by wraps.mjs after the first build (markup only, the words are the rows')
WRAP_FIX = [
    # 390 px: text-wrap: pretty left 「当社は、」 alone on the first line; tie it to the next phrase.
    ('recruit', 'wrapfix recruit-02',
     '<p class="sec-lead">当社は、<span class="nw">32台の自社車両を持つ</span>',
     '<p class="sec-lead"><span class="nw">当社は、32台の</span><span class="nw">自社車両を持つ</span>', 1),
]
EDITS += WRAP_FIX

built = {}
for page, rid, old, new, n in EDITS:
    c = html[page].count(old)
    if c != n:
        sys.exit(f'STOP {rid}: anchor found {c} times in {page}.html, expected {n}')
    html[page] = html[page].replace(old, new)
    built[rid] = True
    print(f'ok  {rid:42s} {page}.html  x{n}')

for p in PAGES:
    (DRAFT / f'{p}.html').write_text(html[p], encoding='utf-8', newline='\r\n')  # the site's files are CRLF

# ---- built flags in rows.json
done_ids = set()
for rid in built:
    done_ids.update(re.findall(r'recruit(?:-requirements|-entry)?-\d+', rid))
done_ids.update(['recruit-03', 'recruit-04', 'recruit-05', 'recruit-06', 'recruit-07'])
for r in rows:
    r['built'] = r['id'] in done_ids
(HERE / 'rows.json').write_text(json.dumps(rows, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print('built:', sorted(i for i in done_ids), '\nnot built:', [r['id'] for r in rows if not r['built']])

# ---- diffs current vs draft4 (lines only), for build-notes.md
out = []
for p in PAGES:
    a = (CURRENT / f'{p}.html').read_text(encoding='utf-8').splitlines()
    b = (DRAFT / f'{p}.html').read_text(encoding='utf-8').splitlines()
    d = list(difflib.unified_diff(a, b, f'current/{p}.html', f'draft4/{p}.html', n=0, lineterm=''))
    out.append(f'### {p}.html\n\n```diff\n' + '\n'.join(d) + '\n```\n')
(HERE / 'check/diffs.md').write_text('\n'.join(out), encoding='utf-8')
print('diffs written to check/diffs.md')
