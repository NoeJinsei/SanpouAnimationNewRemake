import io
p=r'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5/news-20260620.html'
s=io.open(p,encoding='utf8',newline='').read()
old='<p><span class="nw">2026年8月13日（木）</span>から<span class="nw">8月16日（日）</span>まで、夏季休業とさせて<span class="nw">いただきます。</span></p>'
new=('<p><span class="nw">誠に勝手ながら、</span><span class="nw">2026年8月13日（木）</span>から<span class="nw">8月16日（日）</span>まで、<span class="nw">夏季休業と</span><span class="nw">させていただきます。</span></p>\n'
'<p><span class="nw">休業期間中に</span><span class="nw">いただいた</span><span class="nw">お問い合わせには、</span><span class="nw">8月17日（月）以降、</span><span class="nw">順次</span><span class="nw">対応いたします。</span></p>')
assert s.count(old)==1
io.open(p,'w',encoding='utf8',newline='').write(s.replace(old,new))
