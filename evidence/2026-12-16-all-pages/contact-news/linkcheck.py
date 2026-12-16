# Every link and in-page anchor on the six pages resolves in draft4: the file exists and the #id exists in it.
import re, sys, io
from pathlib import Path
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
MOCK = Path(__file__).resolve().parents[3] / 'shots' / 'site-mock' / 'draft4'
PAGES = ['contact', 'news', 'news-20260401', 'news-20260515', 'news-20260620', '404']
ids = {}
def ids_of(f):
    if f not in ids:
        ids[f] = set(re.findall(r'\bid="([^"]+)"', f.read_text(encoding='utf-8')))
    return ids[f]
bad = 0; total = 0
for pg in PAGES:
    f = MOCK / (pg + '.html')
    html = f.read_text(encoding='utf-8')
    html = re.sub(r'<!--.*?-->', '', html, flags=re.S)
    for attr, url in re.findall(r'\b(href|src|action)="([^"]*)"', html):
        if re.match(r'(https?:|mailto:|tel:|data:|javascript:)', url) or url == '':
            continue
        total += 1
        path, _, frag = url.partition('#')
        path = path.split('?')[0]
        target = f if path == '' else MOCK / path.lstrip('/')
        if path.endswith('/') or (target.is_dir()):
            target = target / 'index.html'
        if not target.exists():
            print(f'MISSING FILE  {pg}: {attr}="{url}"'); bad += 1; continue
        if frag and target.suffix == '.html' and frag not in ids_of(target):
            print(f'MISSING ID    {pg}: {attr}="{url}"'); bad += 1
    print(f'{pg}: checked')
print(f'{total} local links/sources checked, {bad} broken')
