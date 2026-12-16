"""Verifier pass over rows.json (2026-12-16). Adds status / final / verifier_note to every row."""
import json, pathlib, sys

sys.stdout.reconfigure(encoding="utf-8")
p = pathlib.Path(__file__).resolve().parent.parent / "rows.json"
rows = json.loads(p.read_text(encoding="utf-8"))
by = {r["id"]: r for r in rows}


def md(row_id, text):
    """Pull the 'Markup: ...' tail out of a row's why."""
    w = by[row_id]["why"]
    i = w.find("Markup:")
    return w[i + len("Markup:"):].strip().rstrip(".") if i >= 0 else text


V = {}

V["recruit-01"] = ("revised",
    '<p class="page-head-lead"><span class="nw">軽1BOXから</span><span class="nw">大型ウイング車までの</span><span class="nw">ドライバー職と、</span><span class="nw">倉庫スタッフを</span><span class="nw">募集しています。</span></p>',
    "Idea right: the slogan 「地域の物流を一緒に支えてくださる方」 goes and the vehicle range comes in (it is the page description's own content, §7). "
    "Second sentence dropped as well: once recruit-08 puts 日帰り first, POINT 01 ends 「地元で腰を据えて働きたい方に向いています。」 a few centimetres below, so 「地元で長く働きたい方をお待ちしています。」 says the same thing twice on the first screen, and 「お待ちしています」 is already the #apply lead's ending. "
    "One sentence, no fact lost (地元 stays in POINT 01). Vehicle terms checked against COPY-STYLE §2 (軽1BOX in body text, not 軽1BOX車).")

V["recruit-02"] = ("revised",
    '<p class="sec-lead">当社は、<span class="nw">32台の自社車両を持つ</span><span class="nw">運送・倉庫会社です。</span><span class="nw">板橋・志木・入間の</span><span class="nw">3拠点で、</span><span class="nw">約35名が</span><span class="nw">働いています。</span></p>',
    "Accepted in substance (the 「人」 line is the stock opener the 2026-11-19 review and the wording study both name). Two wording fixes: "
    "(1) 「社員約35名」 → 「約35名」: the company's figure is 従業員数 約35名 (company.html 会社概要); 社員 narrows it to regular staff, which nobody has confirmed (D-2 base date also pending). "
    "(2) Word order follows the site's own lines: 「32台の自社車両」 (index description, reasons) and 「3拠点で、約35名が働いています」 (index 会社案内 lead). "
    "Company text (sample), so a proposal; the fallback stays: if the company wants 「人」 for the echo of the 代表挨拶, keep the current text.")

V["recruit-03"] = ("accepted", by["recruit-03"]["draft"],
    "Text compared character by character with draft4: identical; spans only. The splits it fixes are confirmed in check/before-wraps.txt (390: 先輩ドライ/バー, 続けた/い; 1440: 丁/寧). 「丁寧に」 here has its example (配送ルートや荷物の扱い方), so it is not the stock filler.")

V["recruit-04"] = ("accepted",
    '<p class="point-text"><span class="nw">無理のない</span><span class="nw">運行計画を</span><span class="nw">組んでいます。</span><span class="nw">10年、20年と</span><span class="nw">勤続している</span><span class="nw">社員もいます。</span></p>',
    "Dropped items are value claims, not facts in the §0 sense (numbers, names, places, services, dates, hours, vehicles, conditions); the triad and the closing value line are exactly what the wording study §6 lists. "
    "「大切にしています」 → 「組んでいます」 states the plan as practice rather than intention; that is no stronger than the company's own heading 「無理なく、長く働ける職場」, so not an over-claim. "
    "needs_company_ok is right: send it with the other proposals. When built, CLIENT-QUESTIONS D-8 quotes the old sentence (「…在籍しており、…」) and must be updated so the company is asked about the text it will see.")

V["recruit-05"] = ("accepted", by["recruit-05"]["draft"],
    "Text identical to draft4; spans only; splits confirmed in before-wraps.txt (帰/れる, しやす/く at 390; 腰/を据えて at 1440). B-6 (are 新潟市方面 runs day trips) stays open with the company; not re-asked.")

V["recruit-06"] = ("accepted",
    '<h3 class="point-title">資格取得支援で<span class="nw">ステップアップ</span></h3>',
    "Follows from recruit-07 (training leaves POINT 04, so the heading names what is left). No 。, a name-like heading. Company heading, so a proposal, as marked. Build only together with recruit-07.")

V["recruit-07"] = ("accepted",
    '<p class="point-text"><span class="nw">中型・大型免許や</span><span class="nw">フォークリフト</span><span class="nw">運転技能講習など、</span><span class="nw">業務に必要な資格は、</span><span class="nw">資格取得支援制度を</span><span class="nw">利用して</span><span class="nw">取得できます。</span></p>',
    "Checked that nothing leaves the page: 同乗研修 stays in POINT 01 and in the ladder path 「入社後は同乗研修から」; 「無理のないペースで独り立ち」 is the ladder's second chip word for word. The kept sentence is word for word. Proposal to the company, as marked.")

V["recruit-08"] = ("accepted", by["recruit-08"]["draft"],
    "Order only; every text inside is the accepted text of recruit-03..07 (recruit-04 as accepted). Checked: no other page links to a point by number (sitemap links #why only), and the 2 × 2 grid stays balanced (two long points on the first row, two short on the second). "
    "The owner decides the order; this was already proposed on 2026-11-19 and is still open.")

V["recruit-09"] = ("accepted",
    '資格・<span class="nw">経験不問（未経験・</span><span class="nw">中途歓迎）</span>',
    "Confirmed: recruit-requirements #warehouse reads 「資格・経験不問（未経験・中途歓迎）」 and the company's 応募資格 (sample) is 「…／未経験・中途歓迎」 for both jobs. This is the drift the 2026-11-19 review found (convention 5). Not a new fact: the page's own POINT heading already says 中途入社の方も歓迎.")

V["recruit-10"] = ("accepted",
    '<span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span>',
    "Our draft (案6), data-draft kept on the <div>. Confirmed: the card's rec-job-sub line 「軽1BOX／2t／4t／大型ウイング」 is directly above, so no vehicle leaves the card. Fixed terms intact (関東1都6県, 新潟県新潟市方面, 幹線輸送). "
    "Integration note: CLIENT-QUESTIONS B-6 asks the company to approve the 案6 text quoting the vehicle list; update that quote with this change so the company approves the wording it will see.")

V["recruit-11"] = ("accepted", by["recruit-11"]["draft"],
    "Confirmed on the screenshot (before/recruit-draft4-desktop-02): 「応募に必要な免許」 repeats the 応募資格 row of the same card, and 「免許・資格の取得」 is POINT 04's sentence word for word. No fact leaves the page. Unused CSS (.rec-up-lic) is listed in review.md for integration.")

V["recruit-12"] = ("accepted",
    '<li><span>免許を取得して<span class="nw">大型車へ</span></span></li>',
    "Checked for a fact change: 大型 needs a 大型免許, and the page already says 中型・大型免許歓迎（取得支援あり）; 「経験を積みながら」 still stands in the ladder's lead just above, so nothing is lost and nothing is promised (the chip does not say the company pays). Removes a word-for-word repeat of the lead.")

V["recruit-13"] = ("accepted", by["recruit-13"]["draft"],
    "The lead is STEP 01 and STEP 02 written out above them; the same application sentence also stands in the #apply band. Our text. The head row keeps its h2 and the 「採用エントリーフォームへ」 link.")

V["recruit-14"] = ("accepted",
    '<p class="sec-lead"><span class="nw">フォームまたは</span><span class="nw">お電話で</span><span class="nw">受け付けています。</span><span class="nw">応募するか</span><span class="nw">迷っている方からの</span><span class="nw">ご連絡も</span><span class="nw">お待ちしています。</span></p>',
    "One fact, one home: the 職場見学 offer is the note box at the foot of #flow, the section directly above, with how to ask. The welcome to people still deciding stays. Site text (WORDING-CHANGES), not the company's. The visit offer still appears on the requirements and entry pages, so a reader who lands from outside meets it.")

V["recruit-15"] = ("revised",
    '<div class="note-box rec-flow-note" hidden data-pending="応募者からの相談窓口（CLIENT-QUESTIONS A-4 3）">\n<p class="note-title">応募者の方からのハラスメント相談窓口</p>\n<p>要入力：担当部署・担当者・電話番号・受付時間</p>\n</div>',
    "Right to reserve the place (A-4 3 is a launch condition and its memo says the window goes 「選考の流れの近く」). Title reworded: 「応募者の方のハラスメント相談窓口」 stacks two の and reads as the applicant's own window; 「応募者の方からの…」 says whose consultations it takes. "
    "Hidden and data-pending, so nothing reaches the screen and no fact is written. Integration note: the A-4 memo says 「ページの中に枠は用意していません」; update it if this is built.")

V["recruit-16"] = ("accepted", by["recruit-16"]["draft"],
    "Checked against the site: every other 関連ページ (business, company, fleet, safety) has four cards; recruit is the only one with three. safety.html is the precedent for a plain (non-band) 関連ページ, and #apply above is a band, so the two greys merge now. "
    "Card texts are COPY-STYLE §3's canonical lines word for word. The network card overlaps the 会社案内 card's 「3拠点を」 a little, but it is the page a job seeker uses for addresses and access.")

V["recruit-17"] = ("rejected", "",
    "Not a recruit-page change: it is one half of the open site-wide decision on English eyebrows. The 2026-11-19 keep-list records that the roman labels were cut on purpose from 103 words to 56 and that the uneven result is that rule's output, not an oversight. "
    "Removing two here while 「Recruit」, Point, Job and Step stay would make the page no more consistent. Hold for the owner's single decision for all pages.")

V["recruit-requirements-01"] = ("accepted",
    '<p class="page-head-lead"><span class="nw">ドライバー職・</span><span class="nw">倉庫スタッフの</span><span class="nw">仕事内容と、</span><span class="nw">給与・勤務時間・</span><span class="nw">休日などの</span><span class="nw">条件です。</span></p>',
    "Says what the page holds, as §7 asks of the lead, in the 「…です。」 form the site's canonical page lines already use (「3拠点の所在地と、配送対応エリアです。」). Every noun is a row label of the tables; no fact added. Our text.")

V["recruit-requirements-02"] = ("revised",
    "有限会社三豊運輸の募集要項です。ドライバー職・倉庫スタッフそれぞれの仕事内容、給与・勤務時間・休日などの条件と、応募方法をご案内します。",
    "Idea right (nine bare nouns out; same content as the new lead, §7). The draft mixed と and 、 in one list (「仕事内容と、…条件、応募方法」), which reads as two lists; the revision lists A、B と C. 「それぞれの」 kept from the current text: there are two tables. 68 characters (§7 asks about 70–120: within 程度). og:description 「ドライバー職・倉庫スタッフの募集要項です。」 can stay.")

V["recruit-requirements-03"] = ("accepted",
    '<span class="nw">関東1都6県の</span><span class="nw">ルート配送・</span><span class="nw">定期便と、</span><span class="nw">新潟県新潟市方面への</span><span class="nw">幹線輸送</span>',
    "Same 案6 text as recruit-10 and recruit-entry-01, so the draft stays identical on all three pages; the vehicles stay in the 募集職種 row directly above and in the heading's sub-line, so each table is still a complete posting. data-draft kept on the <tr>. Same B-6 integration note as recruit-10.")

V["recruit-requirements-04"] = ("rejected", "",
    "Rejected. The sentence is the company's own: its correction t31 returned the row with only the hours changed and kept the visit line (「まずは職場見学だけ、という方も歓迎です。」, reworded in November to the style guide's fixed form 「職場見学だけのご希望も歓迎します」, COPY-STYLE §2). "
    "The 'three times' are two separate postings plus the band under them; the review itself keeps one table per job precisely so each table is complete (D-11⑦), and every other row is duplicated across the two tables the same way. "
    "Cutting company text to remove a repeat the page's structure creates has little reader benefit and costs a proposal to the company.")

V["recruit-requirements-05"] = ("revised",
    '<p class="note">※希望・適性を考慮のうえ<span class="nw">決定します</span></p><p><a class="link-arrow" href="network.html#bases">各拠点の所在地</a></p></td></tr>',
    "Idea right (the commute is the first question; addresses keep one home). Built with the site's own pattern for a link inside a ledger cell, company.html 保有車両 「<p><a class=\"link-arrow\" href=\"fleet.html#count\">車種別の台数</a></p>」, instead of a new sentence; "
    "the draft's 「…で<span>ご覧いただけます。</span>」 put a full sentence in a ※-note style without ※ and named the page without 「のページ」. Link goes to network.html#bases (拠点案内), where the addresses are. Both tables.")

V["recruit-requirements-06"] = ("rejected", "",
    "Same as recruit-17: part of the open site-wide eyebrow decision, which the November keep-list says was a deliberate rule. Do not build page by page.")

V["recruit-entry-01"] = ("accepted", by["recruit-entry-01"]["draft"],
    "Confirmed on the phone pictures: the two 588 px picture cards sit after the submit button. The two links, the heading and the lead stay; the card texts are the 案6 text as accepted in recruit-10 (data-draft kept on the spans). The photo credit leaves with the photo, which is correct. CSS notes for integration are in review.md.")

for r in rows:
    st, fin, note = V[r["id"]]
    r["status"] = st
    r["final"] = fin
    r["verifier_note"] = note

missing = [r["id"] for r in rows if r["id"] not in V]
assert not missing, missing
p.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
from collections import Counter
print(Counter(r["status"] for r in rows), len(rows))
