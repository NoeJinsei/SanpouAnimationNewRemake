# The owner's decisions of 2026-12-16, built into shots/site-mock/draft4.
# Always builds from check/base/ (the pages as they were before this build), so it can be re-run.
# Every replacement must match exactly once. Line endings stay CRLF.
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
DRAFT = ROOT / 'shots' / 'site-mock' / 'draft4'
BASE = HERE / 'check' / 'base'

TEL_ICON = ('<svg class="ico" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false">'
            '<path d="M8.6 3.75 4.75 4.6C4.75 12.6 11.4 19.25 19.4 19.25l.85-3.85-4.1-1.8-2.05 2.05c-2.6-1.15-4.6-3.15-5.75-5.75L10.4 7.85Z"/></svg>')
MAIL_ICON = ('<svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">'
             '<path d="M3.75 5.75h16.5v12.5H3.75Z"/><path d="m3.75 6.5 8.25 6.75 8.25-6.75"/></svg>')

CTA_OLD = '\r\n'.join([
    '<!-- shared:cta -->',
    '<section class="cta-band" aria-labelledby="ctaTitle" data-hide-mobile-bar>',
    '<div class="container cta-in">',
    '<div class="cta-head">',
    '<p class="en-label" lang="en" aria-hidden="true">Contact</p>',
    '<h2 class="cta-title" id="ctaTitle">お問い合わせ・お見積もり</h2>',
    '<p class="cta-lead">輸送・保管のご相談やお見積もりは無料です。<wbr>まずはお気軽にお問い合わせください。</p>',
    '</div>',
    '<div class="cta-tel">',
    '<p class="cta-tel-label">お電話でのお問い合わせ</p>',
    f'<p class="cta-tel-num"><a href="tel:+81-3-3935-7741">{TEL_ICON}03-3935-7741</a></p>',
    '<p class="cta-tel-hrs">受付時間 平日 <span class="nw">9:00〜17:00</span><span data-draft="案2 受付日時"><span class="nw">（土日祝・</span><span class="nw">夏季休業・</span><span class="nw">年末年始を除く）</span></span></p>',
    '<p class="cta-fax">FAX <span class="nw">03-3935-7544</span></p>',
    '</div>',
    '<div class="cta-act">',
    f'<a class="btn btn-lg cta-btn" href="contact.html#form">{MAIL_ICON}<span><span class="nw">お問い合わせ</span><span class="nw">フォーム</span></span></a>',
    '<a class="link-arrow link-on-dark" href="recruit.html">採用情報を見る</a>',
    '</div>',
    '</div>',
    '</section>',
    '<!-- /shared:cta -->',
])

# The applicants' variant: same classes, same layout. Its words are the recruit pages' own:
# heading = the 応募方法 section name; lead = recruit.html's 応募方法 lead (first sentence) + the style guide's
# fixed 「職場見学だけのご希望も歓迎します」; phone label = recruit-entry.html's 「お電話での応募」; the button
# goes to the entry form (style guide button name 「採用エントリーフォーム」, CTA width form without 「へ」).
# FAX is left out: applications are taken by form or phone only (COPY-STYLE §6 応募の案内).
CTA_NEW = '\r\n'.join([
    '<!-- shared:cta-recruit -->',
    '<section class="cta-band" aria-labelledby="ctaTitle" data-hide-mobile-bar>',
    '<div class="container cta-in">',
    '<div class="cta-head">',
    '<p class="en-label" lang="en" aria-hidden="true">Contact</p>',
    '<h2 class="cta-title" id="ctaTitle">応募方法</h2>',
    '<p class="cta-lead"><span class="nw">フォームまたは</span><span class="nw">お電話で</span><span class="nw">受け付けています。</span><span class="nw">職場見学だけの</span><span class="nw">ご希望も</span><span class="nw">歓迎します。</span></p>',
    '</div>',
    '<div class="cta-tel">',
    '<p class="cta-tel-label">お電話での応募</p>',
    f'<p class="cta-tel-num"><a href="tel:+81-3-3935-7741">{TEL_ICON}03-3935-7741</a></p>',
    '<p class="cta-tel-hrs">受付時間 平日 <span class="nw">9:00〜17:00</span><span data-draft="案2 受付日時"><span class="nw">（土日祝・</span><span class="nw">夏季休業・</span><span class="nw">年末年始を除く）</span></span></p>',
    '</div>',
    '<div class="cta-act">',
    f'<a class="btn btn-lg cta-btn" href="recruit-entry.html">{MAIL_ICON}<span><span class="nw">採用エントリー</span><span class="nw">フォーム</span></span></a>',
    '<a class="link-arrow link-on-dark" href="recruit.html">採用情報を見る</a>',
    '</div>',
    '</div>',
    '</section>',
    '<!-- /shared:cta-recruit -->',
])

FONT_OLD = '\r\n'.join([
    '<h3>フォントについて</h3>',
    '<p><span class="nw">当サイトの</span><span class="nw">文字は、</span><span class="nw">フォント</span>「<span class="nw" lang="en">Noto Sans JP</span><span class="nw">」と</span>「<span class="nw" lang="en">Zen Old Mincho</span><span class="nw">」で</span><span class="nw">表示しています。</span><span class="nw">どちらも</span><span class="nw" lang="en">SIL Open Font License 1.1</span>に<span class="nw">基づいて</span><span class="nw">使用しています。</span></p>',
    '<ul class="lg-links">',
    '<li><a class="link-arrow" href="assets/fonts/OFL-noto-sans-jp.txt"><span lang="en">Noto Sans JP</span>の<span class="nw">ライセンス（英文）</span></a></li>',
    '<li><a class="link-arrow" href="assets/fonts/OFL-zen-old-mincho.txt"><span lang="en">Zen Old Mincho</span>の<span class="nw">ライセンス（英文）</span></a></li>',
    '</ul>',
    '',
])

JOBS = {
    'news-20260401.html': [(CTA_OLD, CTA_NEW)],
    'sitepolicy.html': [(FONT_OLD, '')],
}

ok = True
for page, reps in JOBS.items():
    text = (BASE / page).read_bytes().decode('utf-8')
    for old, new in reps:
        n = text.count(old)
        if n != 1:
            print(f'{page}: expected 1 match, found {n}: {old[:60]!r}')
            ok = False
            continue
        text = text.replace(old, new)
    (DRAFT / page).write_bytes(text.encode('utf-8'))
    print(f'{page}: built')
sys.exit(0 if ok else 1)
