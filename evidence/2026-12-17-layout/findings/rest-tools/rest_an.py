import json,statistics as st,sys
D='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/evidence/2026-12-17-layout/refs/_rest/'
a=json.load(open(D+'rest-outlines.json',encoding='utf-8'))
b=json.load(open(D+'rest-outlines-b.json',encoding='utf-8'))
a.update({k:v for k,v in b.items()})
out={}
for typ in ('contact','news','privacy','sitemap'):
  for dev in ('pc','sp'):
    vh=900 if dev=='pc' else 844
    rows=[]
    for sid,s in a.items():
      p=s.get(typ)
      if not p or not isinstance(p.get(dev),dict) or 'docH' not in p[dev]: continue
      r=p[dev]; rows.append((sid,r))
    if not rows: continue
    def med(xs): xs=[x for x in xs if x is not None]; return (round(st.median(xs)), sorted(xs)[len(xs)//4], sorted(xs)[3*len(xs)//4], len(xs)) if xs else None
    docH=med([r['docH'] for _,r in rows])
    band=med([r['band']['h'] if r.get('band') else None for _,r in rows])
    pW=med([r.get('pW') for _,r in rows])
    ctaEnd=sum(1 for _,r in rows if r.get('ctaBeforeFooter'))
    pagetop=sum(1 for _,r in rows if r.get('pagetop'))
    line=f"{typ} {dev} n={len(rows)} docH(med,q1,q3,n)={docH} screens={round(docH[0]/vh,1)} band={band} pW={pW} ctaBeforeFooter={ctaEnd}/{len(rows)} pagetop={pagetop}/{len(rows)}"
    if typ=='contact':
      fy=med([r.get('formY') for _,r in rows]); ni=med([r.get('nInputs') or None for _,r in rows])
      telFirst=sum(1 for _,r in rows if r.get('telsBody') and r.get('formY') and min(r['telsBody'])<r['formY'])
      withForm=sum(1 for _,r in rows if r.get('formY'))
      line+=f" formY={fy} formY/vh={round(fy[0]/vh,2) if fy else None} inputs={ni} telBeforeForm={telFirst}/{withForm}"
    # two-column legal: heading x > content? record share of pages with headings at left margin and content wide
    print(line)
    if '-v' in sys.argv: 
      for sid,r in rows: print('   ',sid,r['docH'],(r.get('band') or {}).get('h'),r.get('formY'),r.get('pW'),r.get('headX')[:4],s.get('url') if False else a[sid][typ]['url'])
