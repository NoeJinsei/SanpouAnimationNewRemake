# copy-b: Japanese wording, final polish (recruit, contact, news, 404, legal, sitemap)

Pages read in draft4, every visible sentence, at 390 and 1440 (shots in `../shots-draft4/`). The checklists of
natural-japanese (§3: unclear words, translationese, redundant phrasing, stacked particles; nothing added) and
stop-ai-slop-jp (false agency, slogans, triads, decorative 「」, dashes) were applied by reading. Their scripts
were not run. Rows are in `copy-b.json` (4 rows). Each proposal was tried in a gitignored scratch copy,
`shots/site-mock/copyb-try`, and measured with `wraps.mjs`: no word split, overflow 0, 0 console errors.
draft4 and draft5 were not touched.

Live pages opened in this run (2026-12-17), 22 of them: mitsuwa-ex.jp recruit and entry.html, kasuga1969.co.jp
recruit and contact, kankyu.co.jp recruit, kitabutsu.com home, recruit and topics id=6, shinozaki.co.jp home and
contact, marushou-unyu.co.jp home and notice 6288, hishiki-unso.co.jp home, notice news-50 and contact,
saitama-haisou.co.jp, hamakyorex.co.jp news, fujilogi.co.jp, daiichi-kamotsu.co.jp, 5115.co.jp (大井運送)
summer-closure notice, kyushu-shoun.co.jp summer-closure notice, chita-trans.co.jp notices.

## Verdict

**Overall, these pages read as if a person wrote them.** Measured against the live pages, the forms and the recruit
pages are already better than most: they are clearer and more practical. Only the three short notices still read
like a template, and the summer-closure notice leaves out the one thing a shipper asks next. **Four small rows. Only
one of them matters (copy-b-01).**

## Per page

- **recruit**: Good. The ★ lines the owner picked read naturally. The ladder, the licence note and the 職場見学 box
  are the practical details that job seekers look for, and kasuga1969 and kankyu offer nothing as concrete. Only
  one row: 正社員 is now said in two leads (copy-b-04).
  Considered and left: 「家族や趣味の時間も確保しやすくなります」 is understood as it is. POINT 04's
  「フォークリフト運転技能講習など、…資格は」 matches how job ads usually name it. The から／より mix between STEP 02
  and the other pages is a matter of taste.
- **recruit-requirements**: Good, no row. The table values are figures. 「担当者より面接日程をご案内します」
  matches mitsuwa-ex.jp's flow.
- **recruit-entry**: Good, no row. The completion message 「エントリーを受け付けました／ご応募いただき、ありがとうご
  ざいます。」 is word for word what mitsuwa-ex.jp uses. 「【必須】の項目は必ずご入力ください」 with its badge is
  the standard form note. mitsuwa-ex.jp also tells applicants when it will reply (「3営業日以内」). Sanpou could add a
  line like that only if the company gives the figure. It is not drafted here.
- **contact**: Good, no row. It sends callers to the right depot, gives the holiday reply rule and asks sales calls
  to go elsewhere. None of shinozaki.co.jp, hishiki-unso.co.jp or kasuga1969.co.jp does all three. Shinozaki uses
  the same reply wording (「土日祝、年末年始休業期間等は翌営業日以降の対応とさせて頂きます」).
- **news (list)**: Good, no row.
- **news-20260620**: Should fix (copy-b-01). The notice gives the dates and stops there. All three carrier
  notices opened in this run start with 「誠に勝手ながら」 and say when inquiries will be answered. The added sentence is
  contact.html's own rule applied to these dates, so the company only has to confirm 8月17日（月）. It should also
  say whether the 志木 warehouse closes on those dates, because terms.html says to phone and ask.
- **news-20260515 / news-20260401**: Polish (copy-b-02, -03). Each body repeats its h1 word for word.
  hishiki-unso.co.jp's notice about the same kind of event, a new 大型ウイング車, opens 「この度、…」. Take both rows or
  neither.
- **404**: Good, no row. It apologises, gives the three likely causes and two ways out, and adds the phone number.
- **privacy** (outside the verbatim body): Good, no row. The h1, the index labels and the description are plain.
  The 「別ウィンドウで開きます」 label inside the consent boxes against 「新しいウィンドウで開きます」 elsewhere was left
  alone, because the consent texts stay word for word.
- **sitepolicy / terms / sitemap**: Good, no row. The legal-nav review of 2026-12-16 already covered them, and its
  guards are in. The link and disclaimer clauses use the standard Japanese wording. Each sitemap description says
  what the page holds.

## For the builder

- Build copy-b-02 and -03 together. copy-b-01 and -04 need the company's OK (01: the reply date and 志木; 04: the
  company reviewed the 募集職種 line). If copy-b-01 is taken, the notice's meta description can stay, because it
  still matches the first sentence apart from 「誠に勝手ながら、」.
