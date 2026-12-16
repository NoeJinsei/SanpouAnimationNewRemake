# Builds the accepted and revised rows of rows.json into the draft copy shots/site-mock/draft4,
# only in privacy.html, sitepolicy.html, terms.html and sitemap.html. The site itself is never touched.
#
#   python evidence/2026-12-16-all-pages/legal-nav/build.py          apply (refuses if an anchor is missing)
#   python evidence/2026-12-16-all-pages/legal-nav/build.py --check  only report, write nothing
#
# Each row's "final" replaces an anchor that occurs exactly once in the page. The anchors are the "old" strings of
# shots/legal-nav/changes.py (read from its source; that script is NOT run, it would rewrite rows.json) and, for the
# four rows the verifier added, the ones in shots/legal-nav/verify_apply.py (copied below). Line endings of the page
# are kept as they are (the pages mix CRLF and LF). Layout rows must not change a visible character.
# rows.json gets "built": true/false (and "build_note" when false).
import html, json, re, sys
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')
ROOT = Path(__file__).resolve().parents[3]
DRAFT = ROOT / 'shots' / 'site-mock' / 'draft4'
HERE = Path(__file__).resolve().parent
ROWS = HERE / 'rows.json'
CHECK = '--check' in sys.argv
PAGES = ['privacy', 'sitepolicy', 'terms', 'sitemap']

# --- the anchors of the proposed rows: exec changes.py up to its "apply" part (definitions and add() calls only)
src = (ROOT / 'shots' / 'legal-nav' / 'changes.py').read_text(encoding='utf-8')
cut = src.index('# ---------------------------------------------------------------- apply')
ns = {}
exec(compile(src[:cut], 'changes.py (anchors only)', 'exec'), ns)
OLD = {c['id']: c['old'] for c in ns['C']}
plain = ns['plain']

# --- the anchors of the verifier's added rows (from verify_apply.py): one anchor per line of the final
ADDED = {
    'privacy-08': ['<p>当社の個人情報保護方針に関するお問い合わせは、下記の連絡先までご連絡<span class="nw">下さい。</span></p>'],
    'sitepolicy-20': ['<li>当社または当サイトの信用を損なうおそれのあるサイトからの<span class="nw">リンク</span></li>',
                      '<li>当サイトのページを、ほかのサイトの一部であるかのように表示する<span class="nw">リンク（フレーム</span>内での<span class="nw">表示など）</span></li>'],
    'sitepolicy-21': ['<td>Google Chrome、Microsoft Edge、Safari、Mozilla Firefoxの<span class="nw">各最新版</span></td>'],
    'sitemap-07': ['<p class="lg-sm-desc"><span class="nw">軽1BOX</span>から<span class="nw">13t車</span>まで保有する<span class="nw">32台</span>の車両と、倉庫の設備・<span class="nw">荷役機器です。</span></p>',
                   '<p class="lg-sm-desc">ドライバー職・倉庫スタッフの仕事と、当社で働く理由、<span class="nw">選考の流れです。</span></p>',
                   '<p class="lg-sm-desc">職種ごとの仕事内容、勤務時間、給与、休日・休暇などの<span class="nw">募集条件です。</span></p>'],
}
# rows accepted with nothing to put on the page
NOTHING = {
    'privacy-06': 'Accepted as a deferral: the nw pass on the rest of the verbatim body waits for D-13; nothing changes in this pass.',
    'privacy-07': 'A question for the company (folded into CLIENT-QUESTIONS A-3 7), needs_company_ok; nothing on the page changes.',
}


def pattern(old):
    """old is written with LF; the page may use CRLF or LF on any line."""
    return re.compile(r'\r?\n'.join(re.escape(part) for part in old.split('\n')))


def apply(s, old, new, rid):
    rx = pattern(old)
    hits = list(rx.finditer(s))
    if len(hits) != 1:
        raise LookupError(f'{rid}: anchor found {len(hits)} times: {old[:70]!r}')
    m = hits[0]
    eol = '\r\n' if '\r\n' in m.group(0) else ('\r\n' if s[m.end():m.end() + 2] == '\r\n' else '\n')
    return s[:m.start()] + new.replace('\n', eol) + s[m.end():]


rows = json.loads(ROWS.read_text(encoding='utf-8'))
pages = {p: (DRAFT / f'{p}.html').read_bytes().decode('utf-8') for p in PAGES}
problems = []
for r in rows:
    rid, page, final = r['id'], r['page'], r.get('final')
    r.pop('build_note', None)
    if r.get('status') not in ('accepted', 'revised'):
        r['built'] = False; r['build_note'] = f"status {r.get('status')}"; continue
    if rid in NOTHING:
        r['built'] = False; r['build_note'] = NOTHING[rid]; continue
    try:
        s = pages[page]
        if rid in ADDED:
            olds, news = ADDED[rid], final.split('\n')
            assert len(olds) == len(news), f'{rid}: {len(olds)} anchors, {len(news)} lines in final'
            pairs = list(zip(olds, news))
        elif final == '(removed)':
            old = OLD[rid]
            assert old.endswith('\n'), rid
            pairs = [(old, '')]                       # the whole line goes, with its line ending
        else:
            old = OLD[rid]
            if not final.endswith('\n'): old = old.rstrip('\n')
            if not final.startswith('\n'): old = old.lstrip('\n')
            pairs = [(old, final)]
        for old, new in pairs:
            if r['kind'] == 'layout' and plain(old) != plain(new):
                raise ValueError(f'{rid}: layout row changes text\n  {plain(old)}\n  {plain(new)}')
            s = apply(s, old, new, rid)
        pages[page] = s
        r['built'] = True
    except (LookupError, ValueError, AssertionError, KeyError) as e:
        problems.append(str(e)); r['built'] = False; r['build_note'] = f'not built: {e}'

for p in problems:
    print('PROBLEM', p)
print('built', sum(1 for r in rows if r.get('built')), 'of', len(rows), '; not built:',
      [r['id'] for r in rows if not r.get('built')])
if CHECK:
    sys.exit(0)
if problems:
    sys.exit('nothing written')
for p, s in pages.items():
    (DRAFT / f'{p}.html').write_bytes(s.encode('utf-8'))
ROWS.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding='utf-8')
print('written: draft4', ', '.join(f'{p}.html' for p in PAGES), '+ rows.json')
