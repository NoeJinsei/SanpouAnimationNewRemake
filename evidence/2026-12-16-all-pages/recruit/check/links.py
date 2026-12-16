# Every href on the three recruit pages in draft4: the file exists, and an #anchor is an id in it.
#   python evidence/2026-12-16-all-pages/recruit/check/links.py
import re, pathlib, sys
sys.stdout.reconfigure(encoding='utf-8')
D = pathlib.Path(__file__).resolve().parents[4] / 'shots/site-mock/draft4'
bad = 0
ids = {}
def idset(f):
    if f not in ids:
        ids[f] = set(re.findall(r'\sid="([^"]+)"', (D / f).read_text(encoding='utf-8')))
    return ids[f]
for page in ['recruit.html', 'recruit-requirements.html', 'recruit-entry.html']:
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
