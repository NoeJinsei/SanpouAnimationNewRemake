# Every href on fleet.html and safety.html in draft4 resolves: the file exists and the #id exists in it.
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[3] / 'shots/site-mock/draft4'
ids = lambda t: set(re.findall(r'\bid="([^"]+)"', t))
bad = 0
for page in ['fleet.html', 'safety.html']:
    t = (ROOT / page).read_text(encoding='utf-8')
    hrefs = re.findall(r'\bhref="([^"]+)"', t)
    n = 0
    for h in hrefs:
        if re.match(r'(https?:|tel:|mailto:)', h):
            continue
        n += 1
        path, _, frag = h.partition('#')
        path = path.split('?')[0]
        target = ROOT / path if path else ROOT / page
        if not target.is_file():
            print(f'{page}: missing file {h}'); bad += 1; continue
        if frag and frag not in ids(target.read_text(encoding='utf-8', errors='replace')):
            print(f'{page}: missing id {h}'); bad += 1
    print(f'{page}: {n} local links checked')
print('problems:', bad)
sys.exit(1 if bad else 0)
