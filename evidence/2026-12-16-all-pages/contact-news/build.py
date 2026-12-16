# Builds the accepted and revised rows of rows.json into shots/site-mock/draft4.
# Pages: contact, news-20260401, news-20260515, news-20260620, 404 (news.html has no built row).
# Each row's "now" element is matched as it stands in draft4 (whole element, exact),
# replaced by the row's "final"; a second run is a no-op (final already present).
import json, re, sys, io
from pathlib import Path

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
MOCK = ROOT / 'shots' / 'site-mock' / 'draft4'
rows = json.loads((HERE / 'rows.json').read_text(encoding='utf-8'))
by_id = {r['id']: r for r in rows}

# The element as it stands in draft4 for each row (spans included), found by reading the page.
OLD = {
    'contact-02': '<nav class="page-index" aria-label="このページの内容">\n<ul class="container">\n<li><a href="#tel"><span>お電話での<span class="nw">お問い合わせ</span></span></a></li>\n<li><a href="#form"><span>フォームでの<span class="nw">お問い合わせ</span></span></a></li>\n</ul>\n</nav>',
    'contact-03': '<p class="sec-lead">輸送・保管のご相談やお見積もりのご依頼は、<span class="nw">本社で</span><span class="nw">承ります。</span></p>',
    'contact-04': '<p class="form-intro" data-draft="案9 お問い合わせページの案内文">お問い合わせ内容を確認のうえ、担当者よりご連絡いたします。内容によっては、ご回答までにお時間をいただく場合がございます。<span class="nw">土日祝・</span><span class="nw">夏季休業・</span><span class="nw">年末年始</span>にいただいたお問い合わせには、翌営業日以降にご連絡いたします。なお、<span class="nw">営業・勧誘</span>を目的としたご連絡は<span class="nw">ご遠慮ください。</span></p>',
    'contact-05': '<label class="form-sublabel" for="f-delivery">着地（お届け先）</label>',
    'contact-07': '<p>採用へのご応募は、<span class="nw">採用エントリーフォーム</span>でも受け付けています。採用に関するご質問は、フォームのお問い合わせ種別で<span class="nw">「採用」を</span><span class="nw">お選びください。</span></p>',
    'news-20260401-01': '<p data-draft="案12 お知らせの本文">募集職種と条件は、<span class="nw">募集要項の</span><span class="nw">ページを</span><span class="nw">ご覧ください。</span><span class="nw">エントリーフォーム、</span>または<span class="nw">お電話（<a href="tel:+81-3-3935-7741">03-3935-7741</a>／</span><span class="nw">平日 9:00〜17:00）で</span><span class="nw">ご応募いただけます。</span></p>',
    '404-01': '<p>お手数ですが、トップページまたはサイトマップから、目的のページを<span class="nw">お探しください。</span></p>',
}
# The three pagers: the row's "now" is the exact markup.
for rid in ('news-20260401-03', 'news-20260515-01', 'news-20260620-02'):
    OLD[rid] = by_id[rid]['now']

built = {}
for r in rows:
    if r['status'] not in ('accepted', 'revised'):
        r['built'] = False
        continue
    rid = r['id']
    page = MOCK / (r['page'] + '.html')
    raw = page.read_bytes().decode('utf-8')
    eol = '\r\n' if '\r\n' in raw else '\n'
    html = raw.replace('\r\n', '\n')
    old, new = OLD[rid], r['final']
    n_old, n_new = html.count(old), html.count(new)
    if n_new == 1 and n_old == 0:
        print('already', rid)
        built[rid] = True
    elif n_old == 1:
        html = html.replace(old, new)
        page.write_bytes(html.replace('\n', eol).encode('utf-8'))
        print('built  ', rid)
        built[rid] = True
    else:
        print('FAILED ', rid, 'old count', n_old, 'new count', n_new)
        built[rid] = False
    r['built'] = built[rid]

(HERE / 'rows.json').write_text(json.dumps(rows, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(sum(built.values()), 'of', len(built), 'rows built')
