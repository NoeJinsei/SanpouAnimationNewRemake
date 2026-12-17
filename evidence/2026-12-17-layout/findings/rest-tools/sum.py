import json,sys
d=json.load(open(sys.argv[1],encoding='utf-8'))
for pg,v in d.items():
  for t in ('pc','sp'):
    r=v[t]; vh=900 if t=='pc' else 844
    print(f"\n== {pg} {t} docH={r['docH']} ({r['docH']/vh:.1f} scr) hdr={r['header'] and r['header']['h']} main y={r['main']['y']} h={r['main']['h']} footer y={r['footer'] and r['footer']['y']} h={r['footer'] and r['footer']['h']} errs={len(r['errs'])}")
    if r['errs']: print('  ERR',r['errs'][:3])
    for s in r['secs']: print(f"  sec {s['tag']}.{s['cls'][:38]:38} y={s['y']:5} h={s['h']:5} pt={s['pt']} pb={s['pb']} bg={s['bg'][:18]} | {s['head']}")
    for h in r['heads']: print(f"    {h['t']} y={h['y']} fs={h['fs']} {h['txt']}")
    for i in r['imgs'][:12]: print(f"    IMG {i['tag']}.{i['cls'][:25]} {i['src'][:25]} y={i['y']} {i['w']}x{i['h']} x={i['x']} {i['pl']}")
    for l in r['links'][:6]: print(f"    CTA y={l['y']} ({l['y']/vh:.2f}scr, {100*l['y']/r['docH']:.0f}%) {l['w']}x{l['h']} {l['t']} -> {l['href']}")
    print('    fixed',[(f['cls'],f['y'],f['h']) for f in r['fixed']][:4])
    print('    ps',r['ps'][:3])
