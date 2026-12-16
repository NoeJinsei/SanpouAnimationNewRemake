# Checks every href on the four pages resolves inside draft4: the file exists and, for #fragments, the id exists.
import re, sys
from pathlib import Path
from urllib.parse import unquote
sys.stdout.reconfigure(encoding='utf-8')
D = Path(__file__).resolve().parents[3] / 'shots' / 'site-mock' / 'draft4'
ids = lambda f: set(re.findall(r'\bid="([^"]+)"', f.read_text(encoding='utf-8')))
bad = n = ext = 0
for p in ['privacy', 'sitepolicy', 'terms', 'sitemap']:
    s = (D / f'{p}.html').read_text(encoding='utf-8')
    for href in re.findall(r'\bhref="([^"]*)"', s):
        if re.match(r'(https?:|mailto:|tel:)', href): ext += 1; continue
        n += 1
        path, _, frag = href.partition('#')
        f = D / unquote(path) if path else D / f'{p}.html'
        if f.is_dir(): f = f / 'index.html'
        if not f.exists(): print(p, 'MISSING FILE', href); bad += 1; continue
        if frag and f.suffix == '.html' and frag not in ids(f): print(p, 'MISSING ID', href); bad += 1
print(f'{n} internal links checked, {ext} external skipped, {bad} broken')
