# Every href on the pages touched by the decisions in draft4: the file exists, and an #anchor is an id in it.
#   python evidence/2026-12-16-all-pages/decisions/check/links.py
import re, pathlib, sys
sys.stdout.reconfigure(encoding='utf-8')
D = pathlib.Path(__file__).resolve().parents[4] / 'shots/site-mock/draft4'
bad = 0
ids = {}
def idset(f):
    if f not in ids:
        ids[f] = set(re.findall(r'\sid="([^"]+)"', (D / f).read_text(encoding='utf-8')))
    return ids[f]
for page in ['news-20260401.html', 'sitepolicy.html']:
    s = (D / page).read_text(encoding='utf-8')
    hrefs = re.findall(r'\shref="([^"]+)"', s)
    n = 0
    for h in hrefs:
        if re.match(r'(https?:|tel:|mailto:)', h):
            continue
        n += 1
        f, _, frag = h.partition('#')
        f = f or page
        if not (D / f).exists():
            print(f'MISSING FILE  {page}: {h}'); bad += 1; continue
        if frag and f.endswith('.html'):
            if frag.startswith('job='):  # read by the entry form's script, not an id
                continue
            if frag not in idset(f):
                print(f'MISSING ID    {page}: {h}'); bad += 1
    print(f'{page}: {n} local links checked')
print('problems:', bad)
# nothing anywhere in draft4 may point at the removed font block or at the licence files from a page
hits = [(p.name, m) for p in D.glob('*.html') for m in re.findall(r'href="([^"]*(?:OFL-|#font)[^"]*)"', p.read_text(encoding='utf-8'))]
print('links to the font block or the licence files:', hits or 'none')
