# build-X: the shared parts and site.css entries of accepted.json (P-14 .. P-22) into draft5.
# Run once on draft5 after build-A/B/C. Every replacement asserts its anchor count.
import re, io
D = 'C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5/'

def rd(f): return io.open(D + f, encoding='utf-8', newline='').read()
def wr(f, s): io.open(D + f, 'w', encoding='utf-8', newline='').write(s)
def rep(s, a, b, n=1):
    c = s.count(a); assert c == n, (a[:80], c); return s.replace(a, b)

NL = '\r\n'

# ---- P-14 and P-15: index.html ----
s = rd('index.html')
s = rep(s, '<p class="more-row"><a class="link-arrow" href="business.html#faq">よくあるご質問</a></p>' + NL, '')
s = rep(s, '<p class="more-row is-center"><a class="link-arrow" href="business.html#flow">ご依頼の流れ</a></p>' + NL,
        '<p class="more-row is-center"><a class="link-arrow" href="business.html#flow">ご依頼の流れ</a></p>' + NL +
        '<p class="more-row is-center"><a class="link-arrow" href="business.html#faq">よくあるご質問</a></p>' + NL)
fl = rd('fleet.html')
svgs = {}
for k in ['k', '2', '3', '4', '7', '13']:
    m = re.search(r'<li class="lu lu-' + k + r'">\s*(<svg class="lu-truck".*?</svg>)', fl, re.S)
    assert m, k; svgs[k] = m.group(1)
art = '<ul class="lineup home-fleet-art" aria-hidden="true">' + NL + ''.join(
    '<li class="lu lu-%s">%s</li>%s' % (k, svgs[k], NL) for k in ['k', '2', '3', '4', '7', '13']) + '</ul>' + NL
anchor = ('<p class="more-row"><a class="btn btn-outline btn-arrow" href="fleet.html">車両・設備を見る</a></p>' + NL +
          '</div>' + NL + '</div>' + NL)
s = rep(s, anchor, anchor + art)
wr('index.html', s)

# ---- P-16: recruit pages' phone bar ----
OLD_BAR_LABEL = '<nav class="mobile-bar" id="mobileBar" aria-label="電話・お問い合わせ">'
OLD_FORM = '<a class="mb-form" href="contact.html#form">'
for f in ['recruit.html', 'recruit-requirements.html', 'news-20260401.html']:
    s = rd(f)
    m = re.search(r'<!-- shared:mobile-bar -->(.*?)<!-- /shared:mobile-bar -->', s, re.S)
    assert m, f
    blk = m.group(1)
    blk = rep(blk, OLD_BAR_LABEL, '<nav class="mobile-bar" id="mobileBar" aria-label="電話・採用エントリー">')
    blk = rep(blk, OLD_FORM, '<a class="mb-form" href="recruit-entry.html#form-area">')
    blk = rep(blk, '<span>お問い合わせ</span></a>', '<span>採用エントリー</span></a>')
    s = s.replace(m.group(0), '<!-- shared:mobile-bar-recruit -->' + blk + '<!-- /shared:mobile-bar-recruit -->')
    wr(f, s)

# ---- P-17: receiving's phone bar dials 志木 ----
s = rd('receiving.html')
m = re.search(r'<!-- shared:mobile-bar -->(.*?)<!-- /shared:mobile-bar -->', s, re.S)
blk = rep(m.group(1), '<a class="mb-tel" href="tel:+81-3-3935-7741">',
          '<a class="mb-tel" href="tel:+81-48-487-6181" aria-label="志木営業所に電話する">')
s = s.replace(m.group(0), '<!-- shared:mobile-bar-receiving -->' + blk + '<!-- /shared:mobile-bar-receiving -->')
wr('receiving.html', s)

# ---- site.css ----
c = rd('assets/css/site.css')
c = rep(c, '.page-home #reasons .more-row + .more-row { margin-top: 12px; }',
        '.page-home :is(#reasons, #service) .more-row + .more-row { margin-top: 12px; }')
c = rep(c, '.home-fleet-head { align-items: end; margin-bottom: 40px; }',
        '.home-fleet-head { align-items: start; margin-bottom: 0; }')
c = rep(c, '  .home-fleet-head { margin-bottom: 24px; }' + NL, '')
c = c.rstrip('\r\n') + NL + NL + NL.join([
    '/* ---- polish pass 2026-12-17 (draft5) ---- */',
    '/* P-15 top page 車両・設備: the six fleet silhouettes (fleet.html #count, no names or counts) close the band */',
    '.home-fleet-art { margin-top: 48px; padding: 0 8px; border-bottom: 2px solid var(--line-strong); align-items: flex-end; }',
    '.home-fleet-art .lu-truck { display: block; }',
    '@media (max-width: 1023.98px) { .home-fleet-art { display: flex; gap: 12px; } }',
    '@media (max-width: 767.98px) {',
    '  .home-fleet-art { margin-top: 28px; padding: 0; gap: 6px; }',
    '  .home-fleet-art .lu-truck { max-height: 44px; }',
    '  .home-fleet-art li:nth-child(2), .home-fleet-art li:nth-child(5) { display: none; }',
    '}',
    '/* P-18 fleet 車種と主な用途: on a phone the vehicle name stands above its description (as X-12) */',
    '@media (max-width: 767.98px) {',
    '  .page-fleet .fl-types :is(tr, th, td) { display: block; width: auto; }',
    '  .page-fleet .fl-types th { padding-bottom: 8px; border-bottom: 0; }',
    '  .page-fleet .fl-types td { padding-top: 12px; }',
    '}',
    '/* P-19 an external link carries the new-window icon only, not the chevron as well */',
    '.link-arrow.ext::after { content: none; }',
    '/* P-20 top page お知らせ: the list runs to the right edge, お知らせ一覧 sits under the heading */',
    '@media (min-width: 1024px) {',
    '  .home-news-in { grid-template-columns: 200px minmax(0, 1fr); }',
    '  .home-news-head { grid-row: 1; }',
    '  .home-news .news-list { grid-column: 2; grid-row: 1 / span 2; }',
    '  .home-news-more { grid-column: 1; grid-row: 2; align-self: start; }',
    '}',
    '/* P-21 recruit-entry 保有免許・資格: 「なし・取得予定」 takes the whole row on a phone (as X-11) */',
    '@media (max-width: 767.98px) {',
    '  .page-recruit-entry #row-license .form-choice:last-child { grid-column: 1 / -1; }',
    '}',
    '/* P-22 footer phone numbers: a 44px tap height on a phone, the layout unchanged */',
    '@media (max-width: 767.98px) {',
    '  .ft-bases a[href^="tel:"] { display: inline-block; padding-block: 12px; margin-block: -12px; }',
    '}',
]) + NL
wr('assets/css/site.css', c)
print('build-X done')
