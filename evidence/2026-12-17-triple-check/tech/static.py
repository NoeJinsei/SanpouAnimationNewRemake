import sys, os, re, json, glob
from html.parser import HTMLParser
from urllib.parse import urlparse, urljoin, unquote
ROOT=r'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5'
VOID={'meta','link','br','img','input','hr','source','area','base','col','embed','param','track','wbr'}
class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.stack=[]; s.err=[]; s.ids=[]; s.hrefs=[]; s.heads=[]; s.imgs=[]; s.meta={}; s.links=[]; s.ld=[]; s.title=''; s._t=None; s._ld=False; s._h=None; s.forms=[]; s.labels_for=[]; s.inputs=[]; s.scripts=[]
    def handle_starttag(s,t,a,selfclose=False):
        d=dict(a); pos=s.getpos()
        if 'id' in d: s.ids.append(d['id'])
        if t=='a': s.hrefs.append((d.get('href'),pos, d))
        if t in('h1','h2','h3','h4','h5','h6'): s._h=[int(t[1]),'',pos]
        if t=='img': s.imgs.append((d,pos))
        if t=='meta': s.meta[(d.get('name') or d.get('property') or d.get('charset') and 'charset' or d.get('http-equiv'))]=d.get('content') or d.get('charset')
        if t=='link': s.links.append(d)
        if t=='title' and not s.title and s._t is None and not any(x=='svg' for x,_ in s.stack): s._t=''
        if t=='script':
            s.scripts.append((d,pos))
            if d.get('type')=='application/ld+json': s._ld=''
        if t=='label' and d.get('for'): s.labels_for.append(d['for'])
        if t in('input','select','textarea'): s.inputs.append((t,d,pos))
        if t=='form': s.forms.append((d,pos))
        if t not in VOID: s.stack.append((t,pos))
    def handle_startendtag(s,t,a):
        s.handle_starttag(t,a)
        if t not in VOID and t not in('svg','path','circle','rect','line','polyline','use','g'): pass
        if s.stack and s.stack[-1][0]==t and t not in VOID: s.stack.pop()
    def handle_endtag(s,t):
        if t in VOID: return
        if t=='title' and s._t is not None: s.title=s._t; s._t=None
        if t=='script' and s._ld is not False and s._ld is not None:
            s.ld.append(s._ld); s._ld=False
        if t in('h1','h2','h3','h4','h5','h6') and s._h: s.heads.append(tuple(s._h)); s._h=None
        if not s.stack or s.stack[-1][0]!=t:
            # find
            idx=[i for i,(x,_) in enumerate(s.stack) if x==t]
            if not idx: s.err.append(f'stray </{t}> at {s.getpos()}'); return
            for x,p in s.stack[idx[-1]+1:]: s.err.append(f'unclosed <{x}> from {p} before </{t}> at {s.getpos()}')
            del s.stack[idx[-1]:]
        else: s.stack.pop()
    def handle_data(s,d):
        if s._t is not None: s._t+=d
        if s._ld is not False and s._ld is not None: s._ld+=d
        if s._h: s._h[1]+=d.strip()
pages=sorted(glob.glob(ROOT+'/*.html'))
allids={}
res={}
for f in pages:
    n=os.path.basename(f); src=open(f,encoding='utf8').read()
    p=P(); p.feed(src); p.close()
    for x,pos in p.stack: p.err.append(f'unclosed <{x}> from {pos} at EOF')
    allids[n]=set(p.ids)
    res[n]=p
out=[]
def add(page,kind,sev,issue,ev): out.append(dict(page=page,kind=kind,severity=sev,issue=issue,evidence=ev))
for n,p in res.items():
    for e in p.err: add(n,'html','high','malformed: '+e,e)
    dup=[i for i in set(p.ids) if p.ids.count(i)>1]
    if dup: add(n,'ids','high','duplicate ids',str(dup))
    h1=[h for h in p.heads if h[0]==1]
    if len(h1)!=1: add(n,'heading','medium',f'{len(h1)} h1',str(h1))
    prev=0
    for lv,tx,pos in p.heads:
        if prev and lv>prev+1: add(n,'heading','medium',f'heading skip h{prev}->h{lv}',f'{tx!r} at {pos}')
        prev=lv
    for d,pos in p.imgs:
        if 'alt' not in d: add(n,'img','medium','img without alt',f'{d.get("src")} at {pos}')
    for t,d,pos in p.inputs:
        if d.get('type') in('hidden','submit','button'): continue
        if d.get('id') and d['id'] in p.labels_for: continue
        if d.get('aria-label') or d.get('aria-labelledby'): continue
        add(n,'form','low','control without for-label/aria-label',f'{t} {d} at {pos}')
    for lf in p.labels_for:
        if lf not in p.ids: add(n,'form','medium','label for= points to no id',lf)
    print(n,'| title:',p.title,'| desc:',(p.meta.get('description') or '')[:60],'| canon:',[l.get('href') for l in p.links if l.get('rel')==['canonical'] or l.get('rel')=='canonical'],'| og:url',p.meta.get('og:url'),'| og:title',p.meta.get('og:title')==p.title, '| ld',len(p.ld))
    # links
    for href,pos,d in p.hrefs:
        if href is None: add(n,'link','medium','a without href',f'{d} at {pos}'); continue
        if re.match(r'^(mailto:|tel:|javascript:|https?://)',href): 
            if href.startswith('http'): print('   ext',href)
            continue
        u=urlparse(href); path=unquote(u.path)
        if path=='' : tgt=n
        else:
            base=os.path.dirname(os.path.join(ROOT,n)) 
            tgt=os.path.normpath(os.path.join(ROOT,path.lstrip('/')) if path.startswith('/') else os.path.join(base,path))
        if path:
            if not os.path.exists(tgt) and not os.path.exists(tgt+'.html'): add(n,'link','high','broken link',f'{href} at {pos}'); continue
        if u.fragment:
            tn=n if path=='' else os.path.basename(tgt)
            if tn.endswith('.html') and tn in allids and u.fragment not in allids[tn]: add(n,'anchor','high','anchor missing',f'{href} (no id={u.fragment} in {tn}) at {pos}')
    # assets
    for d,pos in p.imgs:
        s=d.get('src','')
        if s and not s.startswith(('http','data:')):
            tg=os.path.join(ROOT,s.lstrip('/')) if s.startswith('/') else os.path.join(ROOT,s)
            if not os.path.exists(tg.split('?')[0]): add(n,'img','high','img file missing',s)
    for l in p.links:
        h=l.get('href','')
        if h and not h.startswith('http') and not os.path.exists(os.path.join(ROOT,h.lstrip('/')).split('?')[0].split('#')[0]): add(n,'link','medium','link-tag target missing',h)
    for d,pos in p.scripts:
        s=d.get('src')
        if s and not s.startswith('http') and not os.path.exists(os.path.join(ROOT,s.lstrip('/')).split('?')[0]): add(n,'script','high','script missing',s)
    for i,raw in enumerate(p.ld):
        try: j=json.loads(raw)
        except Exception as e: add(n,'jsonld','high','JSON-LD does not parse',str(e)); continue
        res[n].ldj=getattr(res[n],'ldj',[])+[j]
json.dump(out,open('static-out.json','w'),ensure_ascii=False,indent=1)
print(len(out)); 
for o in out: print(o['page'],o['kind'],o['issue'],o['evidence'][:150])
import pickle
