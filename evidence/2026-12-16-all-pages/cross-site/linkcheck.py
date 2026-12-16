# Every local href on all 21 pages of shots/site-mock/draft4 resolves: the file exists and the #id exists in it.
# Root paths (/x.html, used by 404.html) are read from the draft root. #job=... is read by form.js, not an id.
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[3] / 'shots/site-mock/draft4'
cache = {}
def ids(p):
    if p not in cache: cache[p] = set(re.findall(r'\bid="([^"]+)"', p.read_text(encoding='utf-8', errors='replace')))
    return cache[p]
bad = total = 0
pages = sorted(ROOT.glob('*.html'))
for pg in pages:
    t = pg.read_text(encoding='utf-8')
    n = 0
    for h in re.findall(r'\bhref="([^"]+)"', t):
        if re.match(r'(https?:|tel:|mailto:|//)', h): continue
        n += 1
        path, _, frag = h.partition('#')
        path = path.split('?')[0].lstrip('/')
        target = ROOT / path if path else pg
        if path == '' and h.startswith('/') and not frag: target = ROOT / 'index.html'
        if target.is_dir(): target = target / 'index.html'
        if not target.is_file():
            print(f'{pg.name}: missing file {h}'); bad += 1; continue
        if frag and not frag.startswith('job=') and target.suffix == '.html' and frag not in ids(target):
            print(f'{pg.name}: missing id {h}'); bad += 1
    total += n
print(f'{len(pages)} pages, {total} local links checked, problems: {bad}')
sys.exit(1 if bad else 0)
