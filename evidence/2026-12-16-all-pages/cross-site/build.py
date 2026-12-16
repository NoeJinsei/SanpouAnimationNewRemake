# Cross-site pass over all 21 pages of shots/site-mock/draft4 (2026-12-16).
# Builds from base/ (draft4 as the five groups left it), so it can be run again.
# Every edit is an exact old -> new replacement that must match the stated number of times, or the script stops
# without writing anything. Files keep their line endings (read and written with newline='').
import os, re, sys, glob, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.join(HERE, 'base')
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(ROOT, 'shots', 'site-mock', 'draft4')

NW = lambda s: '<span class="nw">%s</span>' % s

# (id, file or '*', old, new, expected count per file)
EDITS = []
def E(i, f, old, new, n=1): EDITS.append((i, f, old, new, n))

# X-01  The 選ばれる理由 card on business.html still led with 創業からの実績; safety-11 replaced that card text,
#       and COPY-STYLE §3 says one card, one text on every page.
E('X-01', 'business.html',
  '<span class="link-card-text">創業からの実績や自社車両、安全の仕組みなど、<span class="nw">当社の強みを</span><span class="nw">ご紹介します。</span></span>',
  '<span class="link-card-text"><span class="nw">自社車両や</span><span class="nw">安全の仕組み、</span><span class="nw">保管から配送までの</span><span class="nw">体制など、</span><span class="nw">当社の強みを</span><span class="nw">ご紹介します。</span></span>')

# X-02  Two cards to safety.html#policy had two titles and two texts. The title is the section's own name
#       (h2 and page index: 安全方針・公表事項); the text keeps both halves (方針 + 法令に基づく公表事項).
POLICY_CARD = ('<span class="link-card-title">安全方針・公表事項</span><span class="link-card-text">'
               + NW('輸送の安全に関する') + NW('基本的な方針と、') + NW('法令に基づく') + NW('公表事項です。') + '</span>')
E('X-02a', 'terms.html',
  '<span class="link-card-title">輸送の安全に<span class="nw">関する情報</span></span><span class="link-card-text">安全方針と、法令に基づく<span class="nw">公表事項です。</span></span>',
  POLICY_CARD)
E('X-02b', 'reasons.html',
  '<span class="link-card-title">安全方針・公表事項</span><span class="link-card-text">輸送の安全に関する基本的な方針と、<span class="nw">公表事項です。</span></span>',
  POLICY_CARD)

# X-03  company.html's section is now 「本社へのアクセス」 (company-10); two links still said 「本社アクセス」.
E('X-03a', 'contact.html', 'href="company.html#access">本社アクセス</a>', 'href="company.html#access">本社へのアクセス</a>')
E('X-03b', 'sitemap.html', 'href="company.html#access">本社アクセス</a>', 'href="company.html#access">本社へのアクセス</a>')

# X-04  sitemap lists follow each page's own section names after the group builds.
E('X-04a', 'sitemap.html', '<li><a href="fleet.html#lineup">保有車両ラインナップ</a></li>', '<li><a href="fleet.html#lineup">保有車両</a></li>')
E('X-04b', 'sitemap.html', re.compile(r'<li><a href="receiving\.html#hours">営業時間・休業日</a></li>\r?\n'), '')
E('X-04c', 'sitemap.html', re.compile(r'(<li><a href="contact\.html#form">フォームでのお問い合わせ</a></li>)(\r?\n)'),
  r'\1\2<li><a href="contact.html#recruit-note">採用へのご応募</a></li>\2')

# X-05  company.html's description still opened on the founding year that company-01 took out of its lead.
E('X-05', 'company.html',
  '<meta name="description" content="有限会社三豊運輸の会社案内です。昭和50年（1975年）創業、東京都板橋区に本社を置き、',
  '<meta name="description" content="有限会社三豊運輸の会社案内です。東京都板橋区に本社を置き、')

# X-06  One label for the 本社 map link (network.html already says 本社（板橋）).
E('X-06', 'company.html', 'Googleマップで<span class="nw">本社の場所を見る', 'Googleマップで<span class="nw">本社（板橋）の場所を見る')

# X-07  Links to network.html are 「拠点・配送エリアを見る」 everywhere else (page name + を見る, as 車両・設備を見る).
E('X-07', 'business.html', 'href="network.html">配送エリアを見る</a>', 'href="network.html">拠点・配送エリアを見る</a>')

# X-08  The top page's 「拠点・アクセス」 card promises the 3 depots and the 本社 access; since company-10/12 the
#       #access section holds only the 本社 route, so the card lands on #bases (拠点一覧, followed by アクセス).
E('X-08', 'index.html', '<a class="link-card" href="company.html#access"><span class="link-card-title">拠点・アクセス</span>',
  '<a class="link-card" href="company.html#bases"><span class="link-card-title">拠点・アクセス</span>')

# X-09  English labels: ONE rule. An English label names a PAGE: over every page title, over each band of the top
#       page (each band leads to a page) and over the contact band. Sections inside a page carry none.
#       Numbered markers over a series (Point 01, Step 01, Job 01, 01 Transport) are numbering, not labels: kept.
for f, words in {
    'business.html': ['Flow', 'FAQ'],
    'company.html': ['Message', 'History', 'Access'],
    'receiving.html': ['Access'],
    'reasons.html': ['Reasons'],
    'recruit.html': ['Flow', 'Entry'],
    'recruit-requirements.html': ['Entry'],
    'sitemap.html': ['Business', 'Company', 'Recruit'],
}.items():
    for w in words:
        E('X-09', f, re.compile(r'<p class="en-label" lang="en" aria-hidden="true">%s</p>\r?\n' % re.escape(w)), '')

# X-10  Shared drawer (all 21 pages): the menu gets 「よくあるご質問」 in ご案内, as the footer already has it
#       (the FAQ moved to business.html#faq in draft 3). Order as in the footer: お知らせ, よくあるご質問, お問い合わせ.
E('X-10', '*', re.compile(r'(<ul aria-labelledby="dw-info">\r?\n<li><a href="(/?)news\.html"(?: aria-current="page")?>お知らせ</a></li>(\r?\n))'),
  r'\1<li><a href="\2business.html#faq">よくあるご質問</a></li>\3')

# X-11  Shared CSS.
CSS_ADD = '''
/* ---- cross-site pass 2026-12-16 (draft4) ---- */
/* recruit-entry: in a 2-column choice grid the 3rd job choice 「未定・相談したい」 sat alone in half a row and broke
   in two lines; it takes the whole row wherever the grid has 2 columns */
@media (max-width: 1247.98px) {
  .page-recruit-entry #row-job .form-choices-3 > .form-choice:nth-child(3):last-child { grid-column: 1 / -1; }
}
/* sitepolicy 推奨環境: on a phone the 7em label column left ~13 characters per line for the answers
   (the JavaScript cell ran to 11 lines); below 768px the label stands above its answer */
@media (max-width: 767.98px) {
  .page-sitepolicy #environment .ledger :is(tr, th, td) { display: block; width: auto; }
  .page-sitepolicy #environment .ledger th { padding-bottom: 6px; border-bottom: 0; }
  .page-sitepolicy #environment .ledger td { padding-top: 10px; }
}
'''

def main():
    files = sorted(os.path.basename(p) for p in glob.glob(os.path.join(BASE, '*.html')))
    text = {}
    for f in files:
        with open(os.path.join(BASE, f), encoding='utf-8', newline='') as h: text[f] = h.read()
    log = []
    for i, f, old, new, n in EDITS:
        targets = files if f == '*' else [f]
        for t in targets:
            s = text[t]
            if isinstance(old, re.Pattern):
                c = len(old.findall(s)); s2 = old.sub(new, s)
            else:
                c = s.count(old); s2 = s.replace(old, new)
            if c != n:
                sys.exit('STOP %s %s: found %d, expected %d' % (i, t, c, n))
            text[t] = s2; log.append('%s %s' % (i, t))
    for f in files:
        with open(os.path.join(OUT, f), 'w', encoding='utf-8', newline='') as h: h.write(text[f])
    with open(os.path.join(BASE, 'assets', 'css', 'site.css'), encoding='utf-8', newline='') as h: css = h.read()
    nl = '\r\n' if '\r\n' in css else '\n'
    with open(os.path.join(OUT, 'assets', 'css', 'site.css'), 'w', encoding='utf-8', newline='') as h:
        h.write(css + CSS_ADD.replace('\n', nl))
    print('\n'.join(log)); print(len(log), 'edits; CSS rules appended')

if __name__ == '__main__':
    main()
