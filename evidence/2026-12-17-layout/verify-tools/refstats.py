"""Re-derive the reference counts the layout findings cite (verifier, 2026-12-17).
Run from the repo root: python evidence/2026-12-17-layout/verify-tools/refstats.py"""
import json, statistics as st, collections
rows = json.load(open('shots/layout/top-rows.json', encoding='utf-8'))
d = json.load(open('evidence/2026-12-17-layout/refs/outlines.json', encoding='utf-8'))
ok = [r for r in d if r.get('ok')]

def q(x):
    x = sorted(v for v in x if v is not None)
    if len(x) < 4: return x
    qs = st.quantiles(x, n=4)
    return dict(n=len(x), q1=round(qs[0]), med=round(st.median(x)), q3=round(qs[2]), max=x[-1])

for v in ['pc', 'sp']:
    R = [x for x in rows if x['v'] == v]
    print('=====', v, len(R))
    # news
    news_first = 0; has_news = 0; lower = []; pos = []
    for x in R:
        s = [c for c in x['seq'] if c != 'other']
        if 'news' in s:
            has_news += 1
            i = s.index('news'); p = i / max(1, len(s) - 1)
            pos.append(round(p, 2))
            if i == 0: news_first += 1
            if p > 0.5: lower.append(x['id'])
    print('news: present', has_news, 'first categorized', news_first, 'first-news pos', sorted(pos), 'lower half', lower)
    small = [x for x in R if x['g'] == 'small']
    sf = sum(1 for x in small if [c for c in x['seq'] if c != 'other'][:1] == ['news'])
    print('small firms', len(small), 'news first', sf)
    # company vs recruit
    both = []; rfirst = []
    for x in R:
        s = [c for c in x['seq'] if c != 'other']
        if 'company' in s and 'recruit' in s:
            both.append(x['id'])
            if s.index('recruit') < s.index('company'): rfirst.append(x['id'])
    print('company+recruit', len(both), 'recruit first', rfirst)
    # images: sites with both left and right inline images below hero
    lr = collections.Counter()
    for x in R:
        L = sum(1 for i in x['imgs'] if not i['inHero'] and i['pl'] == 'left' and not i.get('bg'))
        Rr = sum(1 for i in x['imgs'] if not i['inHero'] and i['pl'] == 'right' and not i.get('bg'))
        lr['both' if L and Rr else 'left only' if L else 'right only' if Rr else 'none'] += 1
    print('inline (non-bg) images below hero, per site:', dict(lr))
    ft = [x['ft']['h'] for x in R if x['ft']]
    print('footer h', q(ft))
    print('docH', q([x['docH'] for x in R]))
    hs = [x['hero']['hPctVh'] for x in R if x['hero']]
    print('hero bottom %vh', q(hs))

# sub pages
for pg in ['company', 'services', 'recruit']:
    for v in ['pc', 'sp']:
        imgs = []; foot = []; lastcta = []; docH = []
        for r in ok:
            p = r['pages'].get(pg, {}).get(v)
            if not p or 'error' in p: continue
            docH.append(p['docH'])
            imgs.append(sum(1 for i in p['images'] if not i.get('inHero') and i['w'] >= 160 and i['h'] >= 90))
            if p.get('footer'): foot.append(p['footer']['h'])
            if p.get('ctaPctOfDoc'): lastcta.append(max(p['ctaPctOfDoc']))
        print(pg, v, 'imgs/page', q(imgs), 'footer', q(foot), 'last cta%', q(lastcta), 'docH', q(docH))
