"""Makes the three small font files of the hero: only the characters that stand in the hero, the header and the phone's call bar.
Needs Python with fontTools and brotli (any environment that has them; nothing is installed here):
    python hero-final/tools/fonts.py <folder with the site's fonts.css and woff2 files> <page.html>
Run it again when those words change. (A character that is missing here simply comes from the site's own font files: nothing breaks.)
Writes assets/fonts/hero-*.woff2 and src/fonts.css. The outlines are the site's own, untouched (SIL Open Font License, OFL-*.txt)."""
import io, re, sys
from pathlib import Path
from fontTools import merge, subset
from fontTools.ttLib import TTFont

src, page = Path(sys.argv[1]), Path(sys.argv[2])
home = Path(__file__).resolve().parent.parent
html = page.read_text(encoding='utf-8')


def text(pattern):
    return ''.join(re.sub(r'<[^>]+>', '', m) for m in re.findall(pattern, html, re.S))


META = ''.join(re.findall(r'\["0\d", "[^"]+", "[^"]+"\]', (home.parent / 'film2v3/js/player.js').read_text(encoding='utf-8')))
title = text(r'<h1.*?</h1>')
near = text(r'<header.*?</header>') + text(r'<section id="sanpou-journey".*?</section>') + text(r'<nav class="mobile-bar.*?</nav>') + META + '0123456789'
FACES = [('Zen Old Mincho', 700, title, 'mincho-700'), ('Noto Sans JP', 400, near, 'sans-400'), ('Noto Sans JP', 700, near, 'sans-700')]
css = (src / 'fonts.css').read_text(encoding='utf-8')
slices = []
for block in re.findall(r'@font-face\s*\{([^}]*)\}', css):
    get = lambda k: re.search(k + r':\s*([^;]+)', block).group(1).strip().strip("'")
    ranges = []
    for r in get('unicode-range').split(','):
        a, _, b = r.strip()[2:].partition('-')
        ranges.append((int(a, 16), int(b or a, 16)))
    slices.append((get('font-family'), int(get('font-weight')), re.search(r'url\(\.?/?([^)]+)\)', block).group(1), ranges))

out = ['/* the characters of the hero and the header in three small files (tools/fonts.py), so that the first words come in their own type at once; every other character comes from the site\'s fonts.css as before */']
for family, weight, chars, name in FACES:
    left, parts = {ord(c) for c in chars if c > ' '} | {0x20}, []
    if family == 'Noto Sans JP':
        left |= {0x3000}
    want = set()
    for fam, w, file, ranges in reversed(slices):        # the last rule wins in CSS
        mine = {c for c in left if fam == family and w == weight and any(a <= c <= b for a, b in ranges)}
        if not mine:
            continue
        f = TTFont(src / file)
        mine &= set(f.getBestCmap())
        if not mine:
            continue
        o = subset.Options()
        o.layout_features = ['kern', 'ccmp', 'locl', 'mark', 'mkmk', 'liga']
        o.notdef_outline = True
        o.hinting = True
        s = subset.Subsetter(o)
        s.populate(unicodes=mine)
        s.subset(f)
        f.flavor = None
        b = io.BytesIO()
        f.save(b)
        b.seek(0)
        parts.append(b)
        left -= mine
        want |= mine
    m = merge.Merger()
    font = m.merge(parts) if len(parts) > 1 else TTFont(parts[0])
    font.flavor = 'woff2'
    file = home / 'assets/fonts' / f'hero-{name}.woff2'
    font.save(file)
    codes, run = sorted(want), []
    for c in codes:
        if run and run[-1][1] == c - 1:
            run[-1][1] = c
        else:
            run.append([c, c])
    rng = ','.join(f'U+{a:x}' + (f'-{b:x}' if b > a else '') for a, b in run)
    out.append(f"@font-face {{ font-family: '{family}'; font-style: normal; font-display: swap; font-weight: {weight}; src: url(../fonts/{file.name}) format('woff2'); unicode-range: {rng}; }}")
    print(file.name, len(want), 'characters', file.stat().st_size, 'bytes', 'from', len(parts), 'files', 'missing:', ''.join(map(chr, sorted(left))))
(home / 'src/fonts.css').write_text('\n'.join(out) + '\n', encoding='utf-8')
