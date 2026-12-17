# The three 原文のまま texts: current (the untouched site copy) against a draft, with the site's own extractor
# (sanpou-site-v2/tools/check_verbatim.py, imported read-only). Run: python verbatim.py draft6
import importlib.util, sys, difflib
from pathlib import Path
SITE = Path('C:/Users/RTX4070TI/Desktop/sanpou-site-v2/tools/check_verbatim.py')
spec = importlib.util.spec_from_file_location('cv', SITE); cv = importlib.util.module_from_spec(spec); spec.loader.exec_module(cv)
MOCK = Path('C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock')
V = sys.argv[1]
SETS = [
    ('代表挨拶', 'company.html', dict(match=cv.has_class('co-message-body'))),
    ('個人情報保護方針', 'privacy.html', dict(region=('verbatim:privacy', '/verbatim:privacy'))),
    ('同意文 contact', 'contact.html', dict(match=cv.has_class('form-consent-box'))),
    ('同意ラベル contact', 'contact.html', dict(match=cv.consent_label_v2)),
    ('同意文 entry', 'recruit-entry.html', dict(match=cv.has_class('form-consent-box'))),
    ('同意ラベル entry', 'recruit-entry.html', dict(match=cv.consent_label_v2)),
]
bad = 0
for name, f, kw in SETS:
    fa, a, da = cv.extract(MOCK / 'current' / f, **kw)
    fb, b, db = cv.extract(MOCK / V / f, **kw)
    if not fa or not fb:
        print('NOT FOUND', name, fa, fb); bad += 1; continue
    if a == b:
        print(f'same  {name}: {len(b)} blocks, {sum(map(len, b))} chars')
    else:
        bad += 1
        print(f'DIFF  {name}:')
        sys.stdout.writelines(difflib.unified_diff([x + '\n' for x in a], [x + '\n' for x in b], 'current', V, n=0))
print('differences:', bad)
