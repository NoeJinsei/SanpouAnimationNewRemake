# Applies the wording rows of ../rows.json (and the receiving #rules / #reserve markup) to a SCRATCH copy
# shots/site-mock/c4test (never to draft4), so wraps.mjs can measure the drafts. Asserts every anchor is found once.
import json, os, re, shutil, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..'))
SRC = os.path.join(ROOT, 'shots', 'site-mock', 'draft4')
DST = os.path.join(ROOT, 'shots', 'site-mock', 'c4test')
if os.path.exists(DST): shutil.rmtree(DST)
shutil.copytree(SRC, DST)
rows = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'rows.json'), encoding='utf-8'))
def rd(p): return open(os.path.join(DST, p + '.html'), encoding='utf-8', newline='').read()
def wr(p, s): open(os.path.join(DST, p + '.html'), 'w', encoding='utf-8', newline='').write(s)
bad = 0
for r in rows:
    old, new = r.get('old_html'), r.get('html')
    if not old: continue
    s = rd(r['page'])
    n = s.count(old)
    if n != 1:
        print('ANCHOR', r['id'], 'found', n); bad += 1; continue
    if r['id'] == 'company-06':  # html is the whole row; old is only the sentence
        s = s.replace(old, '')
    else:
        s = s.replace(old, new)
    wr(r['page'], s)
# receiving #rules order (receiving-03): take the <ol> from the row's draft
r3 = next(r for r in rows if r['id'] == 'receiving-03')
s = rd('receiving')
s2 = re.sub(r'<ol class="rc-rules".*?</ol>', lambda m: r3['draft'], s, count=1, flags=re.S)
assert s2 != s; wr('receiving', s2)
r9 = next(r for r in rows if r['id'] == 'company-09')
n75, n85 = r9['draft'].split('\n')
s = rd('company')
o75 = '<p>地元の商店や工場の荷物を運ぶ地域配送から、三豊運輸の歩みが<span class="nw">始まりました。</span></p>'
o85 = '<p>事業の拡大に伴い、<span class="nw">関東1都6県</span>への輸送体制を整えました。<span class="nw">平成2年</span>の貨物自動車運送事業法の施行により、現在の一般貨物自動車運送事業の許可に移行しています。</p>'
assert s.count(o75) == 1 and s.count(o85) == 1
wr('company', s.replace(o75, n75).replace(o85, n85))
print('applied; anchor problems:', bad)
