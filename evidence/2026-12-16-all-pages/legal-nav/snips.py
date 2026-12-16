# Writes wraps-input.json: one snippet per changed block of every built row (input for shots/copy/wraps.mjs).
import html, json, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
rows = json.loads((HERE / 'rows.json').read_text(encoding='utf-8'))
def plain(h): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', h))).strip()
out = {}
for r in rows:
    if not r.get('built') or r['final'] == '(removed)': continue
    for line in r['final'].split('\n'):
        t = plain(line)
        if len(t) < 2: continue
        k = t if len(t) <= 16 else t[:14]
        out.setdefault(r['page'], [])
        if k not in out[r['page']]: out[r['page']].append(k)
# the cards whose group lead was removed, and the cards next to them
out['sitemap'] += ['輸送・配送から倉庫保管', '会社概要や沿革', 'ドライバー職・倉庫スタッフの仕事と']
(HERE / 'wraps-input.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
print({k: len(v) for k, v in out.items()})
