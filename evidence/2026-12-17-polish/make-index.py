# -*- coding: utf-8 -*-
"""Writes index.html, the owner's review page of the polish pass (draft 5, 2026-12-17).
Run: python evidence/2026-12-17-polish/make-index.py
Screenshot piece numbers come from shots/tmp-draft5-pre-X/locate.mjs (same set-up as pageshots.mjs)."""
import html, os

HERE = os.path.dirname(os.path.abspath(__file__))
e = html.escape

# piece numbers: id -> (page, before desktop, after desktop, before phone, after phone)
PIECES = {
    'P-01': ('reasons', 1, 1, 2, 2), 'P-02': ('index', 1, 1, 2, 2), 'P-03': ('reasons', 2, 2, 2, 2),
    'P-04': ('business', 3, 3, 5, 5), 'P-05': ('business', 1, 1, 2, 2), 'P-06': ('business', 3, 3, 5, 5),
    'P-07': ('business', 3, 3, 5, 5), 'P-08': ('company', 2, 2, 3, 3), 'P-09': ('recruit', 2, 2, 2, 2),
    'P-10': ('recruit', 2, 2, 2, 2), 'P-11': ('recruit', 1, 1, 2, 2), 'P-12': ('contact', 2, 2, 3, 3),
    'P-13': ('news-20260620', 1, 1, 1, 1), 'P-14': ('index', 1, 1, 2, 2), 'P-15': ('index', 2, 2, 4, 4),
    'P-18': ('fleet', 1, 1, 2, 2), 'P-19': ('company', 3, 3, 4, 4), 'P-20': ('index', 3, 3, 5, 5),
    'P-21': ('recruit-entry', 1, 1, 2, 2), 'P-22': ('company', 3, 3, 5, 5),
}
EXTRA = {
    'P-04': [('after/faq-open-draft4-phone.jpg', 'FAQ opened, before'), ('after/faq-open-draft5-phone.jpg', 'FAQ opened, after')],
    'P-06': [('after/faq-open-draft4-phone.jpg', 'FAQ opened, before'), ('after/faq-open-draft5-phone.jpg', 'FAQ opened, after')],
    'P-07': [('after/faq-open-draft4-phone.jpg', 'FAQ opened, before'), ('after/faq-open-draft5-phone.jpg', 'FAQ opened, after')],
    'P-16': [('after/bar-recruit-draft4.png', 'phone bar, before'), ('after/bar-recruit-draft5.png', 'phone bar, after')],
    'P-17': [('after/bar-receiving-draft4.png', 'phone bar, before'), ('after/bar-receiving-draft5.png', 'phone bar, after (looks the same: only the number it dials changed)')],
}


def shots(pid):
    out = []
    if pid in PIECES:
        pg, bd, ad, bp, ap = PIECES[pid]
        out.append(f'Desktop: <a href="shots-draft4/{pg}-draft4-desktop-{bd:02d}.jpg">before</a> · '
                   f'<a href="after/{pg}-draft5-desktop-{ad:02d}.jpg">after</a> &nbsp; '
                   f'Phone: <a href="shots-draft4/{pg}-draft4-phone-{bp:02d}.jpg">before</a> · '
                   f'<a href="after/{pg}-draft5-phone-{ap:02d}.jpg">after</a>')
    for f, label in EXTRA.get(pid, []):
        out.append(f'<a href="{f}">{e(label)}</a>')
    return '<div class="shots">' + ''.join(f'<p>{x}</p>' for x in out) + '</div>' if out else ''


OK = '<span class="ok">needs the company\'s OK</span>'

# (id, page title, what, now, draft5, why, evidence, company)
CHANGES = [
    ('トップページ index.html', [
        ('P-02', '選ばれる理由 Point 02, body',
         '軽1BOXから13t車まで32台を自社で保有しています。繁忙期や急な増便にも、自社の車両とドライバーで対応します。',
         '軽1BOXから13t車まで32台を自社で保有しています。繁忙期の増便にも、自社の車両とドライバーで対応します。',
         'The company had the urgent-run offers removed (当日・緊急スポット便). 「急な増便」 still reads as that offer. The reasons page already says only 「繁忙期の増便」, so the two pages now say the same. The guards also fix 「保有して / います。」, which broke at both widths.',
         'Company corrections (feedback/README: 当日・緊急スポット便 removed). 十和運送 juwa.com/features uses 「急な配送が必要なときは…臨時便」 as an urgent-service offer, which is how readers take the phrase. wraps.mjs: 3 clean lines at 390 and 1440.', True),
        ('P-14', 'The よくあるご質問 link moves from the 選ばれる理由 band to the 事業内容 band',
         'Under 選ばれる理由: 「選ばれる理由を見る」 + 「よくあるご質問」. Under 事業内容: 「ご依頼の流れ」.',
         'Under 選ばれる理由: 「選ばれる理由を見る」 only. Under 事業内容: 「ご依頼の流れ」 + 「よくあるご質問」, 12 px apart.',
         'When the FAQ moved to 事業内容 (your yes, 16 December) only this link\'s address changed, so a link to the business page still sat under the reasons. Under the service band it pairs with ご依頼の流れ, the section just above the FAQ on business.html, the same pair contact.html offers.',
         'abc-butsuryu.com puts buyer questions in its consultation block, not its strengths block. Measured: the two links 12 px apart (2461+44 to 2517 at 390).', False),
        ('P-15', '車両・設備 band (your "looks unfinished" item)',
         'Heading, one paragraph and a button only. The heading sat 73 px lower than the paragraph beside it (left over from the counted figure removed on 19 November). The only band on the page with no picture.',
         'The heading block starts level with the paragraph, and the band ends on the six truck silhouettes from 車両・設備 (軽 to 13t) standing on one line. No names, no numbers (specs stay on 車両・設備 only). Four of them on a phone.',
         'Answers your open item. The silhouettes are decoration (hidden from screen readers), so no fact moves to the top page. If you prefer no picture, the alignment fix alone can stay.',
         '中山運送 nakayama-transport.com (truck picture band), 大和物流 daiwabutsuryu.co.jp (truck in its strengths band), 丸全昭和運輸 maruzenshowa.co.jp (a picture in every band). Measured: band 359 to 453 px on desktop, 425 to 475 px on a phone, 0 px overflow.', False),
        ('P-20', 'お知らせ band, desktop',
         'The list stopped 181 px short of the right edge; 「お知らせ一覧」 sat in a third column at the far right.',
         'The list runs to the same right edge as the bands above (960 px wide, was 803); 「お知らせ一覧」 sits under the heading, where 「選ばれる理由を見る」 sits in its band. Tablet and phone unchanged.',
         'One rule for "see all" links on the page, and the list lines up with the rest.',
         '大和物流 daiwabutsuryu.co.jp puts 「お知らせをすべて見る」 under its お知らせ heading. Measured at 1440: list right edge 1163 to 1320 px.', False),
    ]),
    ('選ばれる理由 reasons.html', [
        ('P-01', 'POINT 02, body',
         '軽1BOXから13tの大型ウイング車まで、32台すべてを自社で保有し、乗務するのも自社のドライバーです。繁忙期の増便にも、外部の傭車に頼らず自社の車両とドライバーで対応できるため、品質のばらつきを抑え、お約束した便をお守りします。パワーゲート付きの車両もご用意しています。',
         '軽1BOXから13tの大型ウイング車まで、32台すべてを自社で保有し、自社のドライバーが乗務しています。繁忙期の増便にも、傭車に頼らず自社の車両とドライバーで対応できるため、品質のばらつきを抑え、お約束した便をお守りします。',
         'Three faults: the sentence changes shape halfway (保有し、… ドライバーです); 「外部の傭車」 says "outside" twice (傭車 already means another firm\'s truck); the power-gate sentence repeats the list item right under it (the fact stays, in the list). It was also the only place on the site where a katakana word split across lines (ドラ / イバー, at 390 AND 1440). 「傭車に頼らず」 and 「お約束した便をお守りします」 stay, as the company wrote them. If the company says no, the same words with break guards only are ready.',
         '大和物流 daiwabutsuryu.co.jp/feature (自社車両 / 協力会社, never 「外部の協力会社」); 新東輸送 shintoyusou.jp/feature (「自社で…車両を保有」). wraps.mjs: 7 lines at 390, 3 at 1440, no split word.', True),
        ('P-03', 'POINT 02, first list line',
         '軽1BOX〜13t車まで32台を自社保有',
         '軽1BOX〜13t車の32台を自社保有',
         '「〜」 and 「まで」 mark the same range twice. The site\'s two fixed forms are 「軽1BOX〜13t車」 (tables, figures) and 「軽1BOXから13t車まで」 (body text); this line mixed them.', 'COPY-STYLE-ja.md §2 (the 軽1BOX row); company.html and the reasons figure note already use 「軽1BOX〜13t車」. Shown to the company inside the POINT 02 item (No.19).', False),
    ]),
    ('事業内容 business.html', [
        ('P-04', 'FAQ 「お見積もりに費用はかかりますか？」, answer',
         'お見積もりは無料です。荷物の種類や量、配送エリア、頻度などをお伺いしたうえで、輸送・保管の方法とあわせてお見積もりをご提示します。お問い合わせフォームまたはお電話にてご相談ください。',
         'お見積もりは無料です。荷物の種類や量、配送エリア、頻度などをお伺いしたうえでご提示します。お問い合わせフォームまたはお電話でご相談ください。',
         'The plan-and-quote clause is Step 03 of ご依頼の流れ a few lines above (one fact, one home), and dropping it removes 「お見積もり」 twice in one sentence. 「にて」 becomes the plain 「で」 the site uses elsewhere. It also split words (「お伺いし / たうえで」, 「お問い / 合わせ」).', 'Same page, Step 03: 「輸送・保管の方法とあわせて、お見積もりをご提示します。お見積もりは無料です。」. wraps.mjs: 5 lines at 390, 2 at 1440, no split word.', False),
        ('P-05', '倉庫保管, second paragraph', 'Same words.', 'Same words, with break guards.', 'It had lost its guards and split words: 「保管に対 / 応しています」, 「小回りの利 / く立地」 on a phone.', 'wraps.mjs at 390 and 1440: no split word after. Project rule: iPhone Safari ignores the automatic phrase breaking.', False),
        ('P-06', 'FAQ 「少量の荷物でも…」, answer', 'Same words.', 'Same words, with break guards.', 'Split words: 「小口配送 / から13t車」, 「荷量に合 / わせた」.', 'wraps.mjs at 390 and 1440: no split word after.', False),
        ('P-07', 'FAQ 「対応エリアはどこまでですか？」, answer', 'Same words.', 'Same words, with break guards.', 'On the desktop the place name itself split: 「新潟市方 / 面」.', 'wraps.mjs at 1440 before; no split at either width after.', False),
    ]),
    ('会社案内 company.html', [
        ('P-08', '沿革, 2025年',
         'Two rows with the same year: 「創業50周年、車両32台・3拠点体制へ」 and 「4月　小松 雪惠が代表取締役社長に就任」.',
         'One 2025年 row holding both lines, the 4月 line last. Words unchanged; the 案13 marker moved with it, so it can still be dropped on its own.',
         'The year column is what the eye scans; 2025年 was the only year printed twice, which reads like a slip.', 'company.html: the only repeated year. The site\'s CSS already spaces a second event inside one year (site.css, .co-history td p + p.co-ev).', False),
        ('P-19', 'External links (Google Maps and others; 9 links on company, network, receiving, terms)',
         'Each showed two icons: the new-window icon and then the chevron; on a phone the chevron fell onto a line of its own.',
         'One icon (the new-window one).',
         'One link, one icon.', 'Measured: the company map link 358 x 68 px (three lines) to 340 x 44 px at 390.', False),
        ('P-22', 'Footer phone numbers (every page)',
         'On a phone the three numbers were 20 px tall to tap; every other tap on the page is 44 to 56 px.',
         '49 px tall to tap; the footer looks and measures the same (1196 px).',
         'People scroll to the end for the number.', '千葉通運 chiba-tsuun.co.jp 312 x 51, 丸正運輸 marushou-unyu.co.jp 226 x 49, 南総通運 nanso.co.jp 168 x 46 at 390. Not a WCAG failure (inline links are exempt), a comfort fix.', False),
    ]),
    ('車両・設備 fleet.html', [
        ('P-18', '車種と主な用途 table, phone',
         'Two columns: the vehicle name in a 112 px column, the description in 246 px; the 13t row ran 8 lines.',
         'The vehicle name stands above its description, as on the site policy page; 13t row 5 lines, table 1016 to 972 px.',
         'About 13 characters a line was too narrow for the descriptions.', '篠崎運送倉庫 shinozaki.co.jp/company/overview stacks label over value on a phone. Same rule as the 推奨環境 table (cross-site X-12).', False),
    ]),
    ('入庫のご案内 receiving.html', [
        ('P-17', 'The fixed phone bar',
         '「電話する」 dialled the head office (03-3935-7741).',
         '「電話する」 dials 志木営業所 (048-487-6181), the number the page gives for bookings; screen readers hear 「志木営業所に電話する」. Looks the same.',
         'This page is read on a phone by drivers and shippers booking a slot at 志木; the button that stays on screen rang the wrong office. The 志木 contact band proposed last round stays rejected.',
         '大和物流 daiwabutsuryu.co.jp gives inbound drivers their own route. receiving.html already says 「お電話（志木営業所 048-487-6181）でご予約ください」.', True),
    ]),
    ('採用情報 recruit.html, 募集要項 recruit-requirements.html, the recruiting notice news-20260401.html', [
        ('P-11', '募集職種, the line under the heading',
         'ドライバー職・倉庫スタッフとも正社員の募集です。パート・アルバイトについてもご相談いただけます。',
         'パート・アルバイトについてもご相談いただけます。',
         'Since your ★ page lead 「ドライバー職と倉庫スタッフを、正社員で募集しています。」, 正社員 was said twice one screen apart. The note that offered the ★ lead predicted this cut.', 'One fact, one home. evidence/2026-12-16-all-pages/recruit/alternatives.md row A.', True),
        ('P-16', 'The fixed phone bar on recruit, recruit-requirements and the recruiting notice',
         '「電話する」 + 「お問い合わせ」 (the customer enquiry form).',
         '「電話する」 + 「採用エントリー」 (the entry form). The phone half stays: the number is an application route on these pages.',
         'A job seeker tapping the bar\'s form button landed on the customer form. Same reasoning as the applicants\' band you approved on the notice.',
         'Live at 390, 17 December: 福山通運 corp.fukutsu.co.jp, 西濃運輸 seino.co.jp, 丸正運輸 marushou-unyu.co.jp each set their bar for the task.', False),
        ('P-10', 'The eight entry buttons', 'Opened the entry page at its top; the form is 706 px further down on a phone, so the tap looked as if nothing happened.',
         'Open the entry page at the form, with the job already chosen.', 'Markup only; the form script already reads the job from the address.', 'Measured at 390 x 844: before, the page opened at scroll 0 with the form 706 px down; after, at the form (94 px from the top), the job ticked. contact.html already uses the same pattern (?type=…#form).', False),
        ('P-09', 'The two 「募集要項を見る」 buttons', 'Same name, different targets.', 'Screen readers hear （ドライバー職） / （倉庫スタッフ） after it; nothing visible changes.',
         'Three links with one name are ambiguous in a screen reader\'s link list.', 'W3C Understanding SC 2.4.4 Link Purpose; 2.5.3 Label in Name still holds (the visible text is unchanged).', False),
    ]),
    ('採用エントリー recruit-entry.html', [
        ('P-21', '保有免許・資格, phone', '「なし・取得予定」 stood alone in half a row (175 px).', 'It takes the whole row (358 px).', 'Same fault and fix as 「未定・相談したい」 last round (X-11).', 'Measured at 390.', False),
    ]),
    ('お問い合わせ contact.html', [
        ('P-12', 'Hint under お問い合わせ内容',
         'ご相談の内容やご希望の時期などを、3,000文字以内でご記入ください。',
         'ご相談の内容や開始のご希望時期、保管の場合は保管期間などを、3,000文字以内でご記入ください。',
         'The estimate block also shows for 倉庫保管, but nothing asked for the storage period a warehouse quote needs. The hint asks without a new field, so the mail and the server are unchanged.', 'abc-butsuryu.com/contact (its warehouse form asks 保管期間 and 開始予定日). Site text, so no company OK needed; it lives in partials/form-contact.html. wraps.mjs: 2 lines at 390, 1 at 1440.', False),
    ]),
    ('夏季休業のご案内 news-20260620.html', [
        ('P-13', 'Body',
         '2026年8月13日（木）から8月16日（日）まで、夏季休業とさせていただきます。',
         '誠に勝手ながら、2026年8月13日（木）から8月16日（日）まで、夏季休業とさせていただきます。<br>休業期間中にいただいたお問い合わせには、8月17日（月）以降、順次対応いたします。',
         'A shipper reading a closure notice wants to know when an enquiry will be answered. The new sentence is contact.html\'s own rule (holiday enquiries answered from the next business day) applied to these dates: 16 August 2026 is a Sunday, so 17日（月）.',
         '大井運送 5115.co.jp/news/20260729 (both phrases), 九州商運 kyushu-shoun.co.jp and 知多産業運輸 chita-trans.co.jp (both open 「誠に勝手ながら」). The weekday checked twice.', True),
    ]),
]

REJECTED = [
    ('Make the 募集要項 side picture sticky (design-08)', 'It already is (site.css l.2197); measured, it stays 96 px from the top while scrolling.'),
    ('Bigger tap circles on the map pins (mobile-05)', 'They already have a larger invisible hit circle; 本社 and 志木 are 10 px apart on a phone, so bigger circles would overlap. The depot buttons under the map are the phone route.'),
    ('Buttons under the recruiting notice (recruit-06)', 'The notice already ends on the applicants\' band you approved, with a large entry button.'),
    ('「このたび、」 before the recruiting notice and other notices (copy-b-02, -03, recruit-05)', 'Stock filler; a short notice that repeats its title is normal.'),
    ('A sticky call block in the phone menu (mobile-04)', 'No live site measured doing it; the bar with 電話する is one tap away once the menu closes.'),
    ('Drop POINT 03\'s check-list (copy-a-03)', 'All four reasons have text + list; taking one away breaks the pattern.'),
    ('Photo after the job text on a phone (recruit-03)', 'Live sites split on this; no clear evidence.'),
    ('Reorder the 募集要項 table (recruit-02)', 'One live site only; the current order is close to the Hello Work 求人票.'),
    ('「平判・巻取紙の保管」 to 「原紙の保管」, rewrap the paper reason (copy-a-08)', 'The paper texts wait for the company\'s answer (B-3) and a native writer\'s read.'),
    ('A 志木 contact band on 入庫のご案内 (half of design-02)', 'Rejected last round (the 志木 number a 4th time); only the phone-bar half was taken (P-17).'),
    ('Sitemap dates (seo-ia-06), company photos (design-04), reply time after an entry (recruit-07)', 'A launch step, or they need the company\'s material or figures.'),
]

OWNER = [
    ('The customer contact band\'s second link (on 16 pages)', 'It goes to 採用情報. None of nine live carriers puts a recruit link in its enquiry band. Options: keep it, drop it, or change it to よくあるご質問 on every page except 事業内容 (where the FAQ is right above the band).'),
    ('Structured data for Google (seo-ia-01, -02)', 'A search reviewer showed the site\'s security settings do not block it, which undoes the reason it was left out. Adding it reverses an earlier production decision, so it is your call.'),
    ('Longer page titles (seo-ia-03) and 「求人」 in the recruit titles (seo-ia-04)', 'Both change the title rule in the style guide (COPY-STYLE §7), a binding document.'),
    ('The home page description without the founding year (seo-ia-05)', 'Already on your list from 16 December, with the hero tag and sub; still open.'),
    ('Pay and hours on the recruit job cards (recruit-01)', 'Good evidence (mitsuwa-ex.jp shows pay on each card), but the warehouse pay and hours are unconfirmed (D-11). Wait for the company.'),
    ('One page per job, for Google\'s job search (recruit-04)', 'Google\'s rule is one job per page; this is D-11 ⑦.'),
    ('The company\'s own photos (design-04)', 'Six illustrations fill 23 picture slots; staff, the roll clamp, the 本社 building and a 13t truck at 志木 are what every live reference shows. Needs the company\'s material.'),
    ('The 車両・設備 band picture (P-15)', 'Built as the answer to your "unfinished" item; say if you prefer the alignment fix alone.'),
    ('The hero headline 「…お届けします」 (seo-ia-07)', 'Still your open headline question; nothing changed.'),
]


def row(c):
    pid, what, now, d5, why, ev, comp = c
    return (f'<div class="pg"><h3>{pid} &nbsp;{e(what)} {OK if comp else ""}</h3>'
            f'<table><tr><th style="width:12%">Now</th><td lang="ja">{e(now)}</td></tr>'
            f'<tr><th>Draft 5</th><td lang="ja">{d5 if "<br>" in d5 else e(d5)}</td></tr>'
            f'<tr><th>Why</th><td>{e(why)}</td></tr><tr><th>Evidence</th><td>{e(ev)}</td></tr></table>{shots(pid)}</div>')


CSS = open(os.path.join(HERE, '..', '2026-12-16-all-pages', 'index.html'), encoding='utf-8').read().split('<style>')[1].split('</style>')[0]

parts = [f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Polish pass on all 21 pages (draft 5, 2026-12-17)</title>
<style>{CSS}</style>
</head>
<body>
<main>
<h1>Polish pass on all 21 pages: draft 5</h1>
<p class="lead">17 December 2026. <b>Nothing on the website has been changed.</b> Every change below is in a copy of the
site, <code>shots/site-mock/draft5</code> (made from draft 4), so it can be seen in the real layout. Open any page at
<code>http://127.0.0.1:8791/shots/site-mock/draft5/&lt;page&gt;.html</code>.</p>

<div class="box"><b>The verdict.</b> Draft 4 was already in good shape: WCAG 2.2 AA is met on all 21 pages (contrast 0 failures,
0 px sideways scroll at 320 and 390), every link works, the titles follow one form, and the forms, the 入庫 widget, the 3PL
diagram, the fleet line-up and the recruit chart are better than on the live sites we compared. This pass found
<b>22 small things worth changing</b>, out of 46 raised. Most are layout and phone fixes; five touch the company's own
words and go to the company as a proposal first. <b>Pages with no text change:</b> network and terms (one link-icon fix each), safety, privacy, sitepolicy, sitemap,
news, the May notice, 404. The footer's phone numbers got a bigger tap area on every page (P-22).</div>

<p class="toc"><a href="#how">How it was done</a> · <a href="#changes">The changes, page by page</a> ·
<a href="#rejected">What was not taken</a> · <a href="#owner">Decisions for you</a> ·
<a href="#company">New for the company</a> · <a href="#checks">Checks</a> · <a href="#integration">For the integration task</a></p>

<h2 id="how">How it was done</h2>
<p>Eight reviewers each read draft 4 through one lens, with the screenshots of every page (149 pieces), the 18 reference
sites already on file, the earlier studies of about 170 live sites, and live sites opened again in this run. Every
proposal had to cite a live site or a measurement. A ninth step (triage) checked every finding against the HTML and
CSS, the company's 84 corrections, the open questions and the style guide, <b>measured the layout claims again in a
browser</b> (two did not hold), and kept 22. Three builders made the text changes page by page; the last step built
the shared parts and the stylesheet, and ran the checks below.</p>
<table>
<tr><th>Lens</th><th>Raised</th><th>Kept</th><th>Live sites opened in this run</th></tr>
<tr><td>Accessibility</td><td>1</td><td>1</td><td>(measurement only: contrast, reflow, keyboard, forms, on all 21 pages)</td></tr>
<tr><td>Buyer (a logistics manager deciding to ask for a quote)</td><td>4</td><td>2</td><td lang="ja">首都圏物流 shutoken.net, 十和運送 juwa.com, 大和輸送 daiwayuso.co.jp, 富士ロジテック fujilogi.co.jp, abc-butsuryu.com, 埼玉配送 saitama-haisou.co.jp, 新東輸送 shintoyusou.jp, 豊興 hoko-exp.co.jp, 春日 kasuga1969.co.jp</td></tr>
<tr><td>Japanese wording, company pages (with the natural-japanese and stop-ai-slop-jp checklists)</td><td>8</td><td>6</td><td lang="ja">首都圏物流, 新東輸送, 富士ロジテック, 大和輸送, 十和運送, 大和物流 daiwabutsuryu.co.jp, 春日, 菱木運送, 秋田物流センター, 埼玉配送</td></tr>
<tr><td>Japanese wording, recruit / contact / news / legal</td><td>4</td><td>2</td><td lang="ja">22 pages: mitsuwa-ex.jp, 春日, kankyu.co.jp, kitabutsu.com, 篠崎運送倉庫 shinozaki.co.jp, 丸正運輸 marushou-unyu.co.jp, 菱木運送 hishiki-unso.co.jp, 大井運送 5115.co.jp, 九州商運 kyushu-shoun.co.jp, 知多産業運輸 chita-trans.co.jp, daiichi-kamotsu.co.jp, ハマキョウレックス hamakyorex.co.jp and others</td></tr>
<tr><td>Design and layout</td><td>10</td><td>7</td><td lang="ja">中山運送 nakayama-transport.com, 大和物流, 丸全昭和運輸 maruzenshowa.co.jp, 篠崎運送倉庫, ハマキョウレックス, 首都圏物流, 三鷹倉庫 (13 pages)</td></tr>
<tr><td>Phone (390 px)</td><td>5</td><td>3</td><td lang="ja">福山通運 fukutsu.co.jp, 西濃運輸 seino.co.jp, 丸正運輸, 千葉通運 chiba-tsuun.co.jp, 南総通運 nanso.co.jp, 名正運輸 meisho-unyu.co.jp and others (18 live carrier pages measured)</td></tr>
<tr><td>Job seeker</td><td>7</td><td>0</td><td lang="ja">mitsuwa-ex.jp, kitabutsu.com, 佐川急便 sagawa-exp.co.jp, 春日, 名正運輸, sairiku.co.jp, yoshikawa-g.co.jp, azuma-grp.co.jp, 光和 kowa-transport.jp, ryoka-unyu.com, ハローワーク</td></tr>
<tr><td>Search and site structure</td><td>7</td><td>0</td><td lang="ja">光和, 丸正運輸, 名正運輸, 豊興, ロジクエスト logiquest.co.jp, 南総通運, キユーソー流通システム, 是則運輸倉庫 korenori.co.jp, 千葉通運, ハマキョウレックス, 福山通運, and Google's own documentation</td></tr>
<tr><td><b>Total</b></td><td><b>46</b></td><td><b>22</b></td><td>The full findings, with every address, are in <code>findings/</code>; the triage is <code>triage.md</code>; the kept changes are <code>accepted.json</code>.</td></tr>
</table>

<h2 id="changes">The changes, page by page (draft 4 → draft 5)</h2>
<p class="note">Each card links the screenshot pieces where the change is, before (draft 4) and after (draft 5), at 1440 px
(shown 960 wide) and 390 px. The phone bar is hidden in the full-page pieces, so it has its own pictures.
<span class="ok">needs the company's OK</span> marks the five that change the company's own wording or need its
confirmation; they are in the proposal and stay as drafts until the company answers.</p>
''']
for title, rows in CHANGES:
    parts.append(f'<h3 style="margin-top:28px">{e(title)}</h3>')
    parts += [row(c) for c in rows]

parts.append('<h2 id="rejected">What was not taken, and why (short)</h2><table><tr><th>Proposal</th><th>Why not</th></tr>')
parts += [f'<tr><td>{e(a)}</td><td>{e(b)}</td></tr>' for a, b in REJECTED]
parts.append('</table><p class="small">Every rejection with its reasoning: <code>triage.md</code>.</p>')

parts.append('<h2 id="owner">Decisions for you</h2><p class="note">Raised by the reviewers, not built, because they are your call.</p><ol>')
parts += [f'<li><b>{e(a)}.</b> {e(b)}</li>' for a, b in OWNER]
parts.append('</ol>')

parts.append('''<h2 id="company">New for the company</h2>
<p>The Japanese proposal (<code>evidence/2026-12-16-all-pages/proposal/提案書.md</code> and <code>.html</code>, kept out
of the public repository) now has <b>47 items and 30 questions</b> (was 43 / 30), dated 17 December. Added, in page order:</p>
<ul>
<li><b>No.5</b> トップページ 選ばれる理由 02: 「繁忙期や急な増便にも」 → 「繁忙期の増便にも」 (P-02).</li>
<li><b>No.19</b> 選ばれる理由 POINT 02, body and first list line (P-01, P-03).</li>
<li><b>No.44</b> 採用情報 募集職種: 正社員 said once (P-11). No.38's reason now points to it.</li>
<li><b>No.45</b> a new お知らせ section: the 夏季休業 notice with 「誠に勝手ながら」 and the 8月17日（月） sentence (P-13).</li>
<li><b>Q24</b>: may future closure notices carry the same sentence, and did the 志木 warehouse close on the same dates?</li>
<li><b>Q20</b>: a note that the 入庫のご案内 phone bar now rings 志木 (P-17), to confirm bookings are still taken there.</li>
</ul>
<p class="small">Every 現在の文 was checked against the untouched copy and every ご提案 against draft 5
(<code>python shots/copy/verify_proposal.py draft5</code>): all match, except the known placeholder No.23 (waiting on
Q11). Cross-references were renumbered in one pass. Notes: <code>proposal/verify-notes.md</code>.</p>''')

parts.append('''<h2 id="checks">Checks (all on draft 5)</h2>
<ul>
<li><b>Overflow and errors:</b> all 21 pages at 390 and 1440: 0 px sideways scroll, 0 console errors (404 through a
copy with relative paths, since the real one uses root paths on purpose).</li>
<li><b>Line breaks:</b> every changed sentence: no split word, no line opening on a particle, no stranded last
characters.</li>
<li><b>Links:</b> 1,828 internal links, anchors and image sources on the 21 pages: all resolve.</li>
<li><b>Fixed texts:</b> the privacy policy body and both consent texts are word for word as on the site. The 代表挨拶
matches except one sentence, 「…点検を確実に行い、…」, which is the safety sentence the site itself proposed to add
(proposal No.29, waiting for the company since draft 4). Nothing in this pass touched it.</li>
<li><b>Every kept change is present</b> in draft 5 (22 of 22, checked one by one against <code>accepted.json</code>),
and only the pages listed above differ from draft 4.</li>
<li><b>Measured after:</b> 車両・設備 band 453 px desktop / 475 px phone; 車種 table 972 px on a phone; external link
340 x 44; footer numbers 91 x 49; 「なし・取得予定」 358 px wide; お知らせ list 960 px wide; phone bars as listed.</li>
</ul>''')

parts.append('''<h2 id="integration">For the integration task (the real site, later)</h2>
<p class="note">The same changes in <code>sanpou-site-v2</code> would touch:</p>
<ul>
<li><code>partials/mobile-bar-recruit.html</code> (new; the bar with 採用エントリー) and
<code>partials/mobile-bar-receiving.html</code> (new; dials 志木). <code>tools/sync.py</code> fills any
<code>shared:NAME</code> block from <code>partials/NAME.html</code> and stops if the file is missing. Change the
markers on <code>recruit.html</code>, <code>recruit-requirements.html</code>, <code>news-20260401.html</code> and
<code>receiving.html</code>; <code>partials/mobile-bar.html</code> itself is unchanged. Add a line to the editing note
of <code>templates/news-detail.html</code>: a recruiting notice uses <code>shared:mobile-bar-recruit</code> as well as
<code>shared:cta-recruit</code>.</li>
<li><code>partials/form-contact.html</code>: the message hint (P-12).</li>
<li><code>css-src/45-home.css</code> (P-14, P-15, P-20), <code>css-src/50-services.css</code> (P-18),
<code>css-src/20-components.css</code> (P-19), <code>css-src/30-header-footer.css</code> (P-22),
<code>css-src/65-recruit.css</code> (P-21); then <code>sync.py</code> writes <code>site.css</code>. In the mock they
are appended at the end of <code>site.css</code> under 「polish pass 2026-12-17」.</li>
<li>Page bodies in <code>public_html</code>: index, reasons, business, company, recruit, recruit-requirements,
news-20260620 (the text changes); <code>partials/footer.html</code>, <code>header.html</code>, <code>drawer.html</code>
and <code>cta.html</code> are unchanged.</li>
</ul>
<p class="small">Build scripts: <code>build-A.py</code>, <code>build-B.py</code>, <code>build-C.py</code>,
<code>build-X.py</code>, with notes in <code>build-A.md</code>, <code>build-B.md</code>, <code>build-C.md</code>. This page:
<code>make-index.py</code>.</p>
</main>
</body>
</html>''')

open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8').write('\n'.join(parts))
print('index.html written')
