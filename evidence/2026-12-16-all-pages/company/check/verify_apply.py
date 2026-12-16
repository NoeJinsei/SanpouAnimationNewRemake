# Applies the verifier's REVISED finals that change text to a scratch copy shots/site-mock/c4verify (never draft4),
# so wraps.mjs can measure them. Asserts every anchor is found once.
import json, os, re, shutil
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..'))
SRC = os.path.join(ROOT, 'shots', 'site-mock', 'draft4')
DST = os.path.join(ROOT, 'shots', 'site-mock', 'c4verify')
if os.path.exists(DST): shutil.rmtree(DST)
shutil.copytree(SRC, DST)
rows = {r['id']: r for r in json.load(open(os.path.join(os.path.dirname(__file__), '..', 'rows.json'), encoding='utf-8'))}
def rd(p): return open(os.path.join(DST, p + '.html'), encoding='utf-8', newline='').read()
def wr(p, s): open(os.path.join(DST, p + '.html'), 'w', encoding='utf-8', newline='').write(s)
def swap(page, old, new):
    s = rd(page); assert s.count(old) == 1, (page, old[:60], s.count(old)); wr(page, s.replace(old, new))
for rid in ('company-01', 'company-04', 'network-03', 'receiving-07'):
    swap(rows[rid]['page'], rows[rid]['old_html'], rows[rid]['final'])
swap('company', '<p>埼玉県志木市に営業所を開設するとともに倉庫業の登録を受け、輸送に加えて保管・流通加工へと事業を<span class="nw">広げました。</span></p>', rows['company-08']['final'])
s = rd('company')
old13 = re.search(r'<td>一般貨物自動車<span class="nw">運送事業／</span>.*?</td>', s).group(0)
swap('company', old13, rows['company-13']['final'])
s = rd('receiving')
s2 = re.sub(r'<ol class="rc-rules".*?</ol>', lambda m: rows['receiving-03']['final'], s, count=1, flags=re.S)
assert s2 != s; wr('receiving', s2)
hol = re.search(r'<tr id="hours">.*?</tr>', rows['receiving-01']['final']).group(0).replace('id="hours"', 'id="hours-test"')
s = rd('receiving'); i = s.index('id="reserve"'); j = s.index('</tbody>', i)
wr('receiving', s[:j] + hol + '\n' + s[j:])
print('applied')
