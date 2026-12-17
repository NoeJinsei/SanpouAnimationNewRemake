import re,io
D='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft7/'
def rd(f): return open(D+f,encoding='utf8',newline='').read().replace('\r\n','\n')
def wr(f,s): open(D+f,'w',encoding='utf8',newline='').write(s.replace('\n','\r\n'))
def once(s,a,b):
    assert s.count(a)==1,(a[:40],s.count(a)); return s.replace(a,b)
# home-hero-06 + 08
s=rd('index.html')
more='<p class="more-row"><a class="btn btn-outline btn-arrow" href="reasons.html">選ばれる理由を見る</a></p>\n'
s=once(s,more,'')
s=once(s,'</ol>\n</div>\n</section>\n\n<section class="section" id="network"','</ol>\n'+more+'</div>\n</section>\n\n<section class="section" id="network"')
m=re.search(r'<section class="section band" id="company".*?</section>\n\n',s,re.S)
comp=m.group(0); s=s.replace(comp,'')
comp=comp.replace('<section class="section band" id="company"','<section class="section" id="company"',1)
i=s.index('<section class="section" id="recruit"')
s=s[:i]+comp+s[i:]
s=once(s,'<section class="section" id="recruit"','<section class="section band" id="recruit"')
wr('index.html',s)
# service-03
s=rd('safety.html')
m=re.search(r'<table class="ledger sf-checks">.*?</table>',s,re.S)
new=('<ul class="sf-items"><li class="sf-item"><h3 class="sf-item-title">日常点検</h3><p>始業前に<span class="nw">実施しています。</span></p></li>'
 '<li class="sf-item"><h3 class="sf-item-title">定期点検</h3><p>法令で定められた<span class="nw">3か月ごと</span>に<span class="nw">実施しています。</span></p></li></ul>')
s=s.replace(m.group(0),new); wr('safety.html',s)
# service-10
s=rd('company.html')
m=re.search(r'<figure class="co-map">.*?</figure>\n',s,re.S); fig=m.group(0); s=s.replace(fig,'')
s=once(s,'</div>\n<ul class="base-cards"','</div>\n'+fig+'<ul class="base-cards"') if s.count('</div>\n<ul class="base-cards"')==1 else None
a=s.index('<section class="section" id="access"'); b=s.index('</section>',a)
sec=s[a:b]
sec=sec.replace('<div class="container">','<div class="container split split-4-8">',1)
sec=sec.replace('</div>\n<div class="split split-6-6">\n<div>','</div>\n<div>',1)
# drop one closing div (old split wrapper)
j=sec.rindex('</div>\n</div>'); sec=sec[:j]+'</div>'+sec[j+len('</div>\n</div>'):]
s=s[:a]+sec+s[b:]; wr('company.html',s)
