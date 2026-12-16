import sys,re
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.out=[]; s.skip=0; s.buf=''; s.stack=[]
    def flush(s):
        t=re.sub(r'\s+',' ',s.buf).strip()
        if t: s.out.append(t)
        s.buf=''
    def handle_starttag(s,tag,a):
        a=dict(a)
        if tag in('script','style','svg'): s.skip+=1;return
        if tag in('h1','h2','h3','h4','p','li','dt','dd','th','td','label','button','div','section','header','footer','nav','main','summary','option','tr','figcaption','span') and tag not in('span',):
            s.flush()
        if tag in('h1','h2','h3','h4'): s.buf+='['+tag.upper()+'] '
        if tag=='section': s.out.append('---- section '+str(a.get('class',''))+' '+str(a.get('id','')))
        if tag=='a': s.buf+=' <a href=%s>'%a.get('href')
        if tag in('input','textarea','select'): s.flush(); s.out.append('  {%s %s name=%s req=%s ph=%s ac=%s}'%(tag,a.get('type',''),a.get('name'),'required' in a,a.get('placeholder'),a.get('autocomplete')))
        if tag=='img': s.out.append('  {img alt=%s}'%a.get('alt'))
    def handle_endtag(s,tag):
        if tag in('script','style','svg'): s.skip-=1;return
        if tag=='a': s.buf+='</a> '
        if tag in('h1','h2','h3','h4','p','li','dt','dd','th','td','label','button','div'): s.flush()
    def handle_data(s,d):
        if not s.skip: s.buf+=d
p=P(); p.feed(open(sys.argv[1],encoding='utf-8').read()); p.flush()
print('\n'.join(p.out))
