import re,io
D='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft7/'
def rd(p): return open(D+p,encoding='utf8',newline='').read()
def wr(p,s): open(D+p,'w',encoding='utf8',newline='').write(s)
# rest-01 contact
s=rd('contact.html')
a=s.index('<section class="section ct-tel-sec"'); b=s.index('</section>',a)+len('</section>')
tel=s[a:b]
# remove with trailing newline(s)
rest=s[b:]; m=re.match(r'(\r?\n)+',rest); s=s[:a]+rest[m.end():] if m else s[:a]+rest
f=s.index('id="form"'); fe=s.index('</section>',f)+len('</section>')
nl='\r\n' if '\r\n' in s else '\n'
s=s[:fe]+nl+nl+tel+s[fe:]
li_t=re.search(r'<li><a href="#tel">.*?</a></li>\r?\n',s).group(0)
s=s.replace(li_t,'',1)
m=re.search(r'<li><a href="#form">.*?</a></li>\r?\n',s)
s=s[:m.start()]+m.group(0)+li_t+s[m.end():]
wr('contact.html',s)
# rest-02 recruit
s=rd('recruit.html')
a=s.index('<section class="section" id="related"'); b=s.index('</section>',a)+len('</section>')
rel=s[a:b]; rest=s[b:]
s=s[:a].rstrip()+rest
rel=rel.replace('<section class="section" id="related"','<section class="section band" id="related"',1)
p=s.index('<section class="section band rec-apply" id="apply"')
s=s[:p]+rel+nl+nl+s[p:].replace('<section class="section band rec-apply" id="apply"','<section class="section rec-apply" id="apply"',1)
wr('recruit.html',s)
