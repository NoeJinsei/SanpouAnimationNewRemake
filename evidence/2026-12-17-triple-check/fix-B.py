import re,io
D='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft6/'
def rd(p): return open(D+p,encoding='utf-8',newline='').read()
def wr(p,s): open(D+p,'w',encoding='utf-8',newline='').write(s)
def rep(p,a,b,n=1):
    s=rd(p); assert s.count(a)==n,(p,a[:40],s.count(a)); wr(p,s.replace(a,b))
# consistency-01
s=rd('recruit-entry.html')
r=rd('recruit.html')
rb=re.search(r'<!-- shared:mobile-bar-recruit -->.*?<!-- /shared:mobile-bar-recruit -->',r,re.S).group(0)
s2,n=re.subn(r'<!-- shared:mobile-bar -->.*?<!-- /shared:mobile-bar -->',lambda m:rb,s,flags=re.S); assert n==1
wr('recruit-entry.html',s2)
# consistency-10 + design-04
rep('news-20260401.html','<a class="link-arrow link-on-dark" href="business.html#faq"><span class="nw">よくあるご質問</span></a>','<a class="link-arrow link-on-dark" href="recruit.html"><span class="nw">採用情報を見る</span></a>')
# design-11a
rep('terms.html','<th scope="row">倉庫の種類</th>','<th scope="row"><span class="nw">倉庫の種類</span></th>')
# design-10
rep('recruit.html','<span class="nw">要普通自動車</span><span class="nw">免許（AT限定可）／</span>','<span class="nw">要普通自動車免許</span><span class="nw">（AT限定可）／</span>')
# design-13
rep('sitepolicy.html','撮影：<span lang="en">M</span> <span class="nw"><span lang="en">yanagisawa</span>（2014年）</span>','撮影：<span class="nw"><span lang="en">M yanagisawa</span>（2014年）</span>')
# proof-09b
rep('recruit-requirements.html','<span class="nw">平日 9:00〜17:00）</span>で<span class="nw">ご応募ください。</span>','<span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募ください。</span>',2)
# proof-09c
rep('terms.html','<span class="nw">運輸省告示</span><span class="nw">第575号、</span>','<span class="nw">運輸省告示第575号、</span>')
# proof-03
rep('recruit-entry.html','<span><span class="nw">フォークリフト（技能</span><span class="nw">講習修了）</span></span>','<span><span class="nw">フォークリフト</span><span class="nw">（技能講習修了）</span></span>')
# consistency-03
rep('sitemap.html','<span class="nw">関東1都6県</span>・<span class="nw">新潟県新潟市方面</span>の','<span class="nw">関東1都6県と</span><span class="nw">新潟県新潟市方面の</span>')
# facts-01
rep('recruit-entry.html','<span class="link-card-title">ドライバー職の募集要項</span>','<span class="link-card-title"><span class="nw">ドライバー職</span><span class="nw">（軽1BOX／2t／</span><span class="nw">4t／大型ウイング）の</span><span class="nw">募集要項</span></span>')
print('ok')
