import json,re,pathlib
R=pathlib.Path(r'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake')
D=R/'shots/site-mock/draft5'
acc=[e for e in json.load(open(R/'evidence/2026-12-17-polish/accepted.json',encoding='utf-8')) if e['builder']=='A']
for e in acc:
    f=D/(e['page']+'.html'); s=f.read_text(encoding='utf-8')
    if e['id']=='P-08':
        m=re.search(r'(<tr><th scope="row"><span class="co-y">2025年</span>.*?)</td></tr>\n<tr data-draft="案13[^>]*><th scope="row">.*?</th><td>(<p class="co-ev">.*?</p>)</td></tr>',s,re.S)
        assert m,'P-08'
        p=m.group(2).replace('<p class="co-ev">','<p class="co-ev" data-draft="案13 沿革（2025年4月の代表取締役社長就任）">',1)
        s=s.replace(m.group(0),m.group(1)+p+'</td></tr>',1)
    else:
        assert s.count(e['now'])==1,(e['id'],s.count(e['now']))
        s=s.replace(e['now'],e['final'])
    f.write_text(s,encoding='utf-8'); print('ok',e['id'])
