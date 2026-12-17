# The site's three fixed texts (tools/check_verbatim.py in sanpou-site-v2): the 代表挨拶 body, the
# 個人情報保護方針 body between the verbatim:privacy markers, and the consent box of both forms.
# Compares their visible text in `current` (the untouched site copy) and draft7. Usage: python verbatim.py
import html, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parents[3] / "shots/site-mock"

def text(s):
    s = re.sub(r'<p class="en-label"[^>]*>.*?</p>', '', s, flags=re.S)
    s = re.sub(r'<(script|style|svg)[\s\S]*?</\1>', '', s)
    s = re.sub(r'</(p|li|dt|dd|th|td|caption|h[1-6]|figcaption|label|legend)>', '\n', s)
    s = html.unescape(re.sub(r'<[^>]+>', '', s))
    return [re.sub(r'[ \t\r\n]+', ' ', l).strip() for l in s.split('\n') if l.strip()]

def div(s, cls):
    m = re.search(r'<div class="' + cls + r'"', s)
    if not m: return None
    i, depth = m.start(), 0
    for t in re.finditer(r'<(/?)div\b', s[i:]):
        depth += -1 if t.group(1) else 1
        if depth == 0: return s[i:i + t.end()]
    return None

def region(s):
    m = re.search(r'<!-- verbatim:privacy -->([\s\S]*?)<!-- /verbatim:privacy -->', s)
    return m.group(1) if m else None

def consent(s):
    d = div(s, 'form-consent-box') or ''
    lab = re.search(r'<label[^>]*>(?:(?!</label>)[\s\S])*?プライバシー(?:(?!</label>)[\s\S])*?</label>', s)
    return d + (lab.group(0) if lab else '')

jobs = [("company.html", lambda s: div(s, 'co-message-body'), '代表挨拶'),
        ("privacy.html", region, '個人情報保護方針'),
        ("contact.html", consent, 'consent (contact)'),
        ("recruit-entry.html", consent, 'consent (entry)')]
bad = 0
for f, get, name in jobs:
    a = get((R / "current" / f).read_text(encoding="utf-8")); b = get((R / "draft7" / f).read_text(encoding="utf-8"))
    if not a or not b:
        print(name, "NOT FOUND", bool(a), bool(b)); bad += 1; continue
    ta, tb = text(a), text(b)
    same = ta == tb
    bad += not same
    print(f"{name}: {len(ta)} blocks, {sum(map(len, ta))} chars, identical to current: {same}")
    if not same:
        import difflib
        for l in difflib.unified_diff(ta, tb, lineterm='', n=0): print('   ', l)
sys.exit(1 if bad else 0)
