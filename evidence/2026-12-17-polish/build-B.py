import re,io
D='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5/'
def rw(f,fn):
    s=open(D+f,encoding='utf-8',newline='').read(); s2=fn(s); open(D+f,'w',encoding='utf-8',newline='').write(s2); return s!=s2
def rep(s,a,b,n=None):
    c=s.count(a)
    assert c>0 and (n is None or c==n),(a,c); return s.replace(a,b)
# P-10 entry links
def links(s):
    n0=s.count('recruit-entry.html#job=')
    s=s.replace('recruit-entry.html#job=driver','recruit-entry.html?job=driver#form-area').replace('recruit-entry.html#job=warehouse','recruit-entry.html?job=warehouse#form-area')
    return s
# P-09, P-11 on recruit
def recruit(s):
    s=links(s)
    s=rep(s,'href="recruit-requirements.html#driver">募集要項を見る</a>','href="recruit-requirements.html#driver">募集要項を見る<span class="sr-only">（ドライバー職）</span></a>',1)
    s=rep(s,'href="recruit-requirements.html#warehouse">募集要項を見る</a>','href="recruit-requirements.html#warehouse">募集要項を見る<span class="sr-only">（倉庫スタッフ）</span></a>',1)
    s=rep(s,'<p class="sec-lead">ドライバー職・倉庫スタッフとも正社員の募集です。<span class="nw">パート','<p class="sec-lead"><span class="nw">パート',1)
    return s
def contact(s):
    return rep(s,'<p class="form-hint" id="h-message">ご相談の内容やご希望の時期などを、<span class="nw">3,000文字以内で</span><span class="nw">ご記入ください。</span></p>',
     '<p class="form-hint" id="h-message"><span class="nw">ご相談の内容や</span><span class="nw">開始のご希望時期、</span><span class="nw">保管の場合は</span><span class="nw">保管期間などを、</span><span class="nw">3,000文字以内で</span><span class="nw">ご記入ください。</span></p>',1)
print(rw('recruit.html',recruit),rw('recruit-requirements.html',links),rw('contact.html',contact))
