import io,sys
D=r'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft6/'
E=[
('network.html','<span class="nw">月曜日・火曜日・金曜日は、</span>','<span class="nw">月曜日・火曜日・</span><span class="nw">金曜日は、</span>',1),
('network.html','<span class="nw">群馬県</span>）と<span class="nw">新潟県新潟市方面</span>','<span class="nw">群馬県）と</span><span class="nw">新潟県新潟市方面</span>',1),
('business.html','<p><span class="nw">3PL</span>は、物流業務を一括して受託する<span class="nw">サービスです。</span>担当者が<span class="nw">コストや業務効率の</span><span class="nw">改善をご提案し、</span>運用の設計から<span class="nw">お手伝いします。</span></p>','<p><span class="nw">3PL</span>は、物流業務を一括して受託する<span class="nw">サービスです。</span><span class="nw">担当者が</span><span class="nw">コストや業務効率の</span><span class="nw">改善をご提案し、</span><span class="nw">運用の設計から</span><span class="nw">お手伝いします。</span></p>',1),
('company.html','<span class="nw">ウイング車・</span>パワーゲート<span class="nw">付き車など）</span>','<span class="nw">ウイング車・</span><span class="nw">パワーゲート付き車など）</span>',1),
('company.html','<span class="nw">3PL・</span>物流アウトソーシング<span class="nw">事業を本格化</span>','<span class="nw">3PL・</span><span class="nw">物流アウトソーシング</span><span class="nw">事業を本格化</span>',1),
('company.html','<li>本社（東京都板橋区）</li><li>志木営業所（埼玉県志木市）</li><li>入間営業所（埼玉県入間市）</li>','<li>本社<span class="nw">（東京都板橋区）</span></li><li>志木営業所<span class="nw">（埼玉県志木市）</span></li><li>入間営業所<span class="nw">（埼玉県入間市）</span></li>',1),
('safety.html','健康状態の確認を行い、体調に不安のある乗務員は<span class="nw">乗務させません。</span></li>','健康状態の確認を行い、<span class="nw">体調に不安のある</span><span class="nw">乗務員は</span><span class="nw">乗務させません。</span></li>',1),
('reasons.html','<figcaption>新潟市方面への幹線輸送で利用する','<figcaption>新潟県新潟市方面への幹線輸送で利用する',1),
('receiving.html','<span>電話する</span></a>','<span>志木に電話する</span></a>',None),
]
for f,a,b,n in E:
    s=io.open(D+f,encoding='utf8',newline='').read()
    c=s.count(a)
    print(f,c)
    if c<1 or (n and c!=n): print('SKIP',f,a[:30]); continue
    io.open(D+f,'w',encoding='utf8',newline='').write(s.replace(a,b))
