# Builds evidence/2026-12-16-all-pages/index.html (the owner's review page for all 21 pages) from the five groups'
# rows.json, their screenshot folders and the cross-site pass. Run: python cross-site/make_review.py
import json, os, re, html, glob

HERE = os.path.dirname(os.path.abspath(__file__))
TOP = os.path.dirname(HERE)          # evidence/2026-12-16-all-pages
OUT = os.path.join(TOP, 'index.html')
esc = html.escape

def plain(s):
    s = re.sub(r'<[^>]+>', '', s or '')
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()

def cut(s, n=150):
    s = plain(s)
    return s if len(s) <= n else s[:n].rstrip() + '…'

def first(s, n=260):
    s = plain(s)
    m = re.match(r'(.+?[.!?])(\s|$)', s)
    s = m.group(1) if m and len(m.group(1)) > 40 else s
    return s if len(s) <= n else s[:n].rstrip() + '…'

GROUPS = {'company': 'company', 'network': 'company', 'receiving': 'company',
          'contact': 'contact-news', 'news': 'contact-news', 'news-20260401': 'contact-news',
          'news-20260515': 'contact-news', 'news-20260620': 'contact-news', '404': 'contact-news',
          'fleet': 'fleet-safety', 'safety': 'fleet-safety',
          'privacy': 'legal-nav', 'sitepolicy': 'legal-nav', 'terms': 'legal-nav', 'sitemap': 'legal-nav',
          'recruit': 'recruit', 'recruit-requirements': 'recruit', 'recruit-entry': 'recruit'}

ROWS = {}
for g in set(GROUPS.values()):
    for r in json.load(open(os.path.join(TOP, g, 'rows.json'), encoding='utf-8')):
        ROWS.setdefault(r['page'], []).append(r)

PAGES = [
 ('index', 'トップページ', 'Draft 3 (reviewed earlier today), plus the cross-site fixes.',
  ['The film at the top and its copy (the headline is your open question in the animation project).',
   'The 2 × 2 grid of the four reasons, each with its own link.',
   'The map band with the three depots and their roles in the company\'s own words.']),
 ('business', '事業内容', 'Draft 3, plus the cross-site fixes.',
  ['One block per service, each with its own 「…について相談する」 link.',
   'The 3PL scope drawing (no reference site has one).',
   'ご依頼の流れ followed by よくあるご質問 (your move of the FAQ).']),
 ('reasons', '選ばれる理由', 'Draft 3, plus the cross-site fixes.',
  ['The four figures, with the founding year last.',
   'The long-customer line 「多くのお客様に、長年にわたりお取引を続けていただいております。」 opening the four reasons.',
   'The four safety cards at the end, each linking to its own part of the safety page.']),
 ('fleet', '車両・設備', 'The strongest page of its kind in the reference set; small, local fixes only.',
  ['The per-type count drawn to scale that adds up to 32台, and its note 「図は車両の大きさの目安です」.',
   'Both warehouse tables with ㎡ and 坪, and 「全長18mのトレーラーが乗り入れ可能な荷捌きヤード」.',
   'No equipment claims (the company struck out tachographs and dashcams).']),
 ('network', '拠点・配送エリア', '',
  ['The interactive coverage map: nothing like it on any reference site.',
   '「新潟県は新潟市方面のみ」 said out loud.',
   'Each depot\'s role line, and real measured figures in both units.']),
 ('receiving', '入庫のご案内（志木）', '',
  ['The live opening-hours clock that knows public holidays.',
   'The 志木 phone number at the top, and the five rules with their honest line about waiting.']),
 ('company', '会社案内', '',
  ['The order 代表挨拶 → 会社概要 → 沿革 → 拠点一覧 → アクセス (as Kline, Marushou, Nakayama).',
   'The profile table with real values (700万円, 約35名, 32台 with a link to the count).',
   'The signed greeting, word for word.']),
 ('safety', '安全への取り組み', '',
  ['Practices first, then the policy and the disclosures the law asks for (the order of Hamakyorex and Karitsu).',
   'The signed policy, and the unfilled disclosures hidden rather than invented.',
   '「乗務員一人ひとりの体調と酒気帯びの有無を、点呼で確認しています。」']),
 ('terms', '運送約款・掲示事項', '',
  ['A short notice set out in tables, with links to the ministry\'s standard terms rather than PDFs.',
   'The two legal leads, kept parallel on purpose.']),
 ('recruit', '採用情報', '',
  ['The career ladder drawn with the real vehicles (軽1BOX → 2t → 4t → 大型).',
   'The licence note on what a post-2017 普通免許 allows: practical and rare.',
   'Every button names its job (「ドライバー職にエントリーする」).']),
 ('recruit-requirements', '募集要項', '',
  ['The table in the order Hello Work uses, with real figures and the rows the law requires.',
   'One table per job (job search engines need it), even though most rows repeat.']),
 ('recruit-entry', '採用エントリー', '',
  ['Phone first on a phone; a short form with the phone required and e-mail optional; 「未定・相談したい」 as a choice.',
   'The confirm step, the reference number and a different message for each kind of failure.']),
 ('contact', 'お問い合わせ', '',
  ['Phone numbers and hours first, each number saying what it is for; then the form.',
   'Company before person in the form; quote fields only for business enquiries.',
   'The consent text, word for word, and a completion screen that promises no e-mail copy (the auto-reply is off).']),
 ('news', 'お知らせ', 'Already right; nothing built.',
  ['The date formats, the three category labels and the titles that state the fact.',
   'The empty state and the year blocks that are easy to keep up.']),
 ('news-20260401', 'お知らせ：募集を開始しました', '',
  ['Date and label above the title, one fact per notice, the 関連ページ box.']),
 ('news-20260515', 'お知らせ：大型ウイング車を2台増車', '',
  ['Date and label above the title, one fact per notice, the 関連ページ box.']),
 ('news-20260620', 'お知らせ：夏季休業のご案内', '',
  ['Date and label above the title, one fact per notice, the 関連ページ box.']),
 ('privacy', '個人情報保護方針', 'The policy text is the company\'s, word for word; only line-break markup and one chip changed.',
  ['The standard shape: 前文, 「記」, six pledges, the dates with the 代表\'s name, the P-mark number, the 窓口 and the JIPDEC block.',
   'The 安全管理措置 table.']),
 ('sitepolicy', 'サイトポリシー', '',
  ['「当サイトは、Cookie（クッキー）を使用していません。…」: almost no corporate site can say this.',
   'The plain 著作権, リンク and 免責 clauses, the photo credits and the 推奨環境 table.']),
 ('sitemap', 'サイトマップ', '',
  ['トップページ as its own band, one short purpose line, groups that mirror the menu, legal pages last.',
   'It is the page the menu button opens when JavaScript is off, so completeness matters.']),
 ('404', 'ページが見つかりません', '',
  ['The heading, the apology and the reasons as a list; the two buttons, the phone box and the main-page cards.']),
]

# Hand-written rows for the draft 3 pages (condensed from evidence/2026-12-16-sections-review/index.html).
DRAFT3 = {
 'index': [
  ('理由 01', '昭和50年の創業以来、関東を中心にお客様の荷物を運び続けてきました。…', '紙に特化した配送部門で、印刷物や原紙（平判・巻取紙）などのパレット輸送と、平判・巻取紙の保管を承っています。', 'The first reason no longer leans on the years; it says what the company does that others do not.'),
  ('理由 03', '…車両の定期点検を欠かさず行っています。安全は、すべての業務の基本です。', '…車両の日常点検と3か月ごとの定期点検を行っています。', 'No 「欠かさず」 next to the 点呼 penalty the site must publish.'),
  ('理由 04', '…当社で一貫してお引き受けします。…スムーズに対応できます。', '保管・流通加工した荷物を、そのまま当社の車両で運びます。在庫のことも配送のことも、同じ窓口でご相談いただけます。', 'Stock words out; a plain fact and what it means for the customer.'),
  ('会社案内 band', '…現在は3つの拠点と約35名の従業員で、地域の物流を担っています。', '…現在は3拠点で、約35名が働いています。', 'Plainer; the 沿革 card no longer repeats 昭和50年 beside it.'),
 ],
 'reasons': [
  ('Figures', '創業 1975年 first', '保有車両 32台 first, 創業 last', 'The founding year is no longer the first big number.'),
  ('POINT 01', '当社は昭和50年（1975年）の創業以来、約50年にわたり…', '紙に特化した配送部門で、…平判・巻取紙の保管も承っています。', 'A real strength in place of the years.'),
  ('POINT 03', '…定期的な安全研修を欠かしません。安全をドライバー個人の注意力に委ねず、会社の仕組みとして積み重ねています。', '…定期的な安全研修を行っています。安全を、ドライバー一人ひとりの注意力だけに任せず、会社として守っています。', 'No 「欠かしません」; the same second sentence now opens the safety page (one sentence for the company to approve, F-4①).'),
  ('POINT 04', '…当社一社で一貫してお引き受けします。…まずはお声がけください。', '…その間の受け渡しを社内で行うため、責任の所在が明確です。…お声がけください。', 'A reason a buyer can check, and a contact link beside the invitation.'),
 ],
 'business': [
  ('事業概要', 'two paragraphs, the first repeating the page lead', 'one paragraph', 'The repeat goes.'),
  ('倉庫保管', '…レイアウトで、お預かりした商品を丁寧に保管します。', '…荷姿や出荷頻度に合わせて置き場所を決め、お預かりした商品を保管します。', '「丁寧に」 without an example goes; the sentence says what is done.'),
  ('3PL', '…お客様には本業に専念していただけます。', '(dropped)', 'Stock phrase.'),
  ('よくあるご質問', 'on 選ばれる理由', 'after ご依頼の流れ on this page', 'Your answer of 2026-12-16; every link updated.'),
 ],
}

CROSS = {  # cross-site rows per page: (what, now, draft, why)
 'business': [('選ばれる理由 card', '創業からの実績や自社車両、安全の仕組みなど、当社の強みをご紹介します。', '自社車両や安全の仕組み、保管から配送までの体制など、当社の強みをご紹介します。', 'The same card says the same thing on every page (the safety page already had the new text).'),
              ('Link to the network page', '配送エリアを見る', '拠点・配送エリアを見る', 'The label every other page uses for that link.'),
              ('English labels', 'Flow, FAQ over two sections', '(none)', 'The one rule for English labels.')],
 'reasons': [('Card to the safety policy', '輸送の安全に関する基本的な方針と、公表事項です。', '輸送の安全に関する基本的な方針と、法令に基づく公表事項です。', 'Same card, same text as on 運送約款.'),
             ('English labels', 'Reasons over a section', '(none)', 'The one rule for English labels.')],
 'index': [('拠点・アクセス card', 'goes to the access section (now only the head office route)', 'goes to the 拠点一覧, with the access right after it', 'The card promises the three depots too.')],
 'company': [('Search description', '…会社案内です。昭和50年（1975年）創業、東京都板橋区に本社を置き、…', '…会社案内です。東京都板橋区に本社を置き、…', 'The description says what the lead says; the lead no longer opens on the year.'),
             ('Map link', 'Googleマップで本社の場所を見る', 'Googleマップで本社（板橋）の場所を見る', 'Same label as on the network page.'),
             ('English labels', 'Message, History, Access over three of six sections', '(none)', 'The one rule for English labels.')],
 'terms': [('Card to the safety policy', '輸送の安全に関する情報／安全方針と、法令に基づく公表事項です。', '安全方針・公表事項／輸送の安全に関する基本的な方針と、法令に基づく公表事項です。', 'Same card, same title and text as on 選ばれる理由; the title is the section\'s own name.')],
 'contact': [('Link in the head office box', '本社アクセス', '本社へのアクセス', 'The section\'s new name on 会社案内.')],
 'sitemap': [('Section links', '保有車両ラインナップ / 営業時間・休業日 / (2 contact links)', '保有車両 / (removed) / + 採用へのご応募', 'The sitemap lists each page\'s own sections, as the pages now have them.'),
             ('本社アクセス', '本社アクセス', '本社へのアクセス', 'The section\'s new name.'),
             ('English labels', 'Business, Company, Recruit over three of four groups', '(none)', 'The one rule for English labels.')],
 'receiving': [('English labels', 'Access over one section', '(none)', 'The one rule for English labels.')],
 'recruit': [('English labels', 'Flow, Entry over two sections', '(none)', 'The one rule for English labels.')],
 'recruit-requirements': [('English labels', 'Entry over 応募方法', '(none)', 'The one rule for English labels.')],
 'recruit-entry': [('Job choices on a phone', '「未定・相談したい」 alone in half a row, on two lines', 'one full row, one line', 'Easier to read and tap; the label is unchanged.')],
 'sitepolicy': [('推奨環境 table on a phone', 'label left, answer squeezed to ~13 characters a line', 'label above its answer', 'The JavaScript answer goes from 11 lines to 6.')],
}

def shots(page):
    """(label, [relative paths]) lists for before and after pictures of a page."""
    out = []
    if page in DRAFT3:
        key = {'index': 'home', 'business': 'business', 'reasons': 'reasons'}[page]
        d = os.path.join(TOP, '..', '2026-12-16-sections-review', 'shots')
        now = sorted(glob.glob(os.path.join(d, key + '-*-now-*.jpg')))
        dr = sorted(glob.glob(os.path.join(d, key + '-*-draft3-*.jpg')))
        out.append(('Before (the site now)', ['../2026-12-16-sections-review/shots/' + os.path.basename(p) for p in now]))
        out.append(('Draft 3', ['../2026-12-16-sections-review/shots/' + os.path.basename(p) for p in dr]))
    else:
        g = GROUPS[page]
        for lab, sub in (('Before', 'before'), ('After', 'after')):
            ps = sorted(glob.glob(os.path.join(TOP, g, sub, page + '-draft4-*.jpg')))
            if ps: out.append((lab, ['%s/%s/%s' % (g, sub, os.path.basename(p)) for p in ps]))
    cs = sorted(glob.glob(os.path.join(HERE, 'after', page + '-draft4-*.jpg')))
    if cs: out.append(('After the cross-site pass', ['cross-site/after/' + os.path.basename(p) for p in cs]))
    return out

def linklist(paths):
    items = []
    for p in paths:
        m = re.search(r'-(desktop|phone)-?(\d*)\.jpg$', p) or re.search(r'(desktop|phone)', p)
        lab = os.path.basename(p)[:-4]
        lab = re.sub(r'^(home|business|reasons)-(?=.*-(now|draft3)-)', '', lab)
        lab = re.sub(r'^.*?-draft4-', '', lab)
        lab = re.sub(r'-(now|draft3)-', '-', lab)
        items.append('<a href="%s">%s</a>' % (esc(p), esc(lab)))
    return ' · '.join(items)

def page_rows(page):
    rows, guards, notbuilt = [], 0, []
    for r in ROWS.get(page, []):
        if str(r.get('built')) != 'True':
            if r.get('status') == 'rejected': notbuilt.append(r['id'])
            continue
        fin = r.get('final') or r.get('draft') or ''
        if r.get('kind') == 'layout' and (plain(fin) == plain(r.get('now')) or 'nw' in fin and len(plain(r.get('now'))) < 3):
            guards += 1; continue
        if r.get('kind') == 'layout' and 'class="nw"' in fin and plain(fin).replace(' ', '') == plain(r.get('now')).replace(' ', ''):
            guards += 1; continue
        d = cut(fin); n0 = plain(r.get('now'))
        if d and n0 and not n0.startswith(d[:4]) and d[:6] in n0: d = '…' + d   # a fragment of a longer sentence
        rows.append((r['id'] + ' · ' + plain(r.get('section', ''))[:40], cut(r.get('now')), d, first(r.get('why')),
                     str(r.get('needs_company_ok')) == 'True'))
    return rows, guards, notbuilt

def table(rows):
    h = ['<table><thead><tr><th>Where</th><th>Now</th><th>Draft</th><th>Why</th></tr></thead><tbody>']
    for w, n, d, y, ok in rows:
        badge = ' <span class="ok">company OK needed</span>' if ok else ''
        h.append('<tr><td>%s%s</td><td lang="ja">%s</td><td lang="ja">%s</td><td>%s</td></tr>' % (esc(w), badge, esc(n), esc(d), esc(y)))
    h.append('</tbody></table>')
    return '\n'.join(h)

def section(page, name, note, stays):
    h = ['<section class="pg" id="p-%s"><h3><span lang="ja">%s</span> <code>%s.html</code></h3>' % (page, esc(name), page)]
    if note: h.append('<p class="note">%s</p>' % esc(note))
    rows = []
    if page in DRAFT3:
        rows += [(w, n, d, y, False) for w, n, d, y in DRAFT3[page]]
        guards, notbuilt = 0, []
    else:
        r2, guards, notbuilt = page_rows(page); rows += r2
    rows += [('Cross-site: ' + w, n, d, y, False) for w, n, d, y in CROSS.get(page, [])]
    if rows: h.append(table(rows))
    extra = []
    if guards: extra.append('%d more change%s only add line-break guards, so words no longer split on a phone; the words are the same.' % (guards, 's' if guards > 1 else ''))
    if notbuilt: extra.append('Proposed and turned down by the checker, so not built: %s (reasons in the group\'s review.md).' % ', '.join(notbuilt))
    for e in extra: h.append('<p class="small">%s</p>' % esc(e))
    h.append('<p class="stays"><b>Stays, because it is already right:</b></p><ul class="stays">%s</ul>' % ''.join('<li>%s</li>' % esc(s) for s in stays))
    sh = shots(page)
    if sh:
        h.append('<div class="shots">' + ''.join('<p><b>%s:</b> %s</p>' % (esc(l), linklist(p)) for l, p in sh) + '</div>')
    if page == '404':
        h.append('<p class="small">The 404 pictures look unstyled in the copy only: the page uses root paths (<code>/assets/…</code>) that the real domain needs. Styled pictures: <a href="contact-news/before/404-styled/">contact-news/before/404-styled/</a>.</p>')
    h.append('</section>')
    return '\n'.join(h)

with open(os.path.join(HERE, 'page-parts.html'), encoding='utf-8') as f:
    PARTS = f.read()
head, rest = PARTS.split('<!--PAGES-->')
body = '\n'.join(section(*p) for p in PAGES)
toc = ' · '.join('<a href="#p-%s" lang="ja">%s</a>' % (p[0], esc(p[1])) for p in PAGES)
out = head.replace('<!--TOC-->', toc) + body + rest
with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    f.write(out)
print('wrote', OUT, len(out), 'bytes')
