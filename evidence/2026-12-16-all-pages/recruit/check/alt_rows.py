"""Adds the owner's picks from alternatives.md (2026-12-17) to rows.json as recruit-alt-01..05.
'now' is the current site's text (shots/site-mock/current), 'final' the markup now in draft4."""
import json, pathlib, re, sys

sys.stdout.reconfigure(encoding="utf-8")
HERE = pathlib.Path(__file__).resolve().parent
p = HERE.parent / "rows.json"
rows = json.loads(p.read_text(encoding="utf-8"))
rows = [r for r in rows if not r["id"].startswith("recruit-alt-")]
d4 = (HERE.parents[3] / "shots/site-mock/draft4/recruit.html").read_text(encoding="utf-8")


def grab(pattern):
    m = re.findall(pattern, d4)
    assert len(m) == 1, pattern
    return m[0]


lead = grab(r'<p class="page-head-lead">.*?</p>')
points = re.findall(r'<h3 class="point-title">.*?</h3>\s*<p class="point-text">.*?</p>', d4, flags=re.S)
assert len(points) == 4
h04 = grab(r'<h3 class="point-title"><span class="nw">大型免許も.*?</h3>')

SRC = "alternatives.md (owner's ★ picks, 2026-12-17)"
NEW = [
    ("recruit-alt-01", "page-head lead",
     "ドライバー職と倉庫スタッフを募集しています。地元で長く働きたい方、地域の物流を一緒に支えてくださる方をお待ちしています。",
     "ドライバー職と倉庫スタッフを、正社員で募集しています。", lead,
     "Pick A. Replaces recruit-01 (the vehicle-range lead spoke only to drivers). 正社員 is the one fact both jobs share and the first thing a job seeker looks for.",
     "雇用形態 正社員 in both tables of recruit-requirements.html; the 募集職種 lead 「ドライバー職・倉庫スタッフとも正社員の募集です。」"),
    ("recruit-alt-02", "#why POINT 01 (日帰り) heading and text",
     "見出し「日帰り中心で、生活リズムを保てる運行」／当社の配送は関東1都6県が中心で、日帰りの運行が基本です。業務を終えたら自宅に帰れるので、家族や趣味の時間も確保しやすくなります。地元で腰を据えて働きたい方に向いています。",
     "見出し「仕事を終えたら、自宅に帰れる働き方」／ドライバー職の運行は関東1都6県が中心で、日帰りが基本です。家族や趣味の時間も確保しやすくなります。地元で腰を据えて働きたい方に向いています。",
     points[0],
     "Pick A. The heading is the company's own phrase (業務を終えたら自宅に帰れる) and holds for both jobs; the driver fact is labelled ドライバー職; 「業務を終えたら自宅に帰れるので、」 leaves the body because the heading says it. Supersedes recruit-05's text.",
     "Unchanged facts (client sample POINT 03). 日帰り for 新潟市方面 still open (B-6, proposal Q13)."),
    ("recruit-alt-03", "#why POINT 02 (未経験・中途) heading and text",
     "見出し「未経験の方・中途入社の方も歓迎」／当社には、運送業未経験で入社し、現在活躍している社員もいます。入社後は先輩ドライバーによる同乗研修で、配送ルートや荷物の扱い方を一から丁寧にお教えします。年齢や経歴、性別にかかわらず、「まじめに続けたい」という気持ちを大切にしています。",
     "見出し「未経験の方も、経験のある方も歓迎」／ドライバー職・倉庫スタッフとも、未経験の方と中途入社の方を歓迎しています。運送業未経験で入社し、現在活躍している社員もいます。ドライバー職の方には、入社後、先輩ドライバーによる同乗研修で、配送ルートや荷物の扱い方を一から丁寧にお教えします。年齢や経歴、性別にかかわらず、「まじめに続けたい」という気持ちを大切にしています。",
     points[1],
     "Pick A. Names both jobs, keeps the proof sentence, labels the driver-only training. 「まじめに続けたい」という気持ちを is now one guard (it started a line with と at both widths). Supersedes recruit-03's text.",
     "応募資格 未経験・中途歓迎 (both tables); 中型・大型免許歓迎 and pay 経験…により決定 (tables) for 経験のある方."),
    ("recruit-alt-04", "#why POINT 03 (長く働ける) text",
     "入社した方に長く働き続けていただけるよう、無理のない運行計画、相談しやすい人間関係、公正な評価を大切にしています。10年、20年と勤続している社員も在籍しており、これからも働きやすい職場づくりを続けていきます。",
     "10年、20年と勤続している社員もいます。ドライバー職の運行は、無理のない計画で組んでいます。",
     points[2],
     "Pick A. The fact both jobs share first, the driver part labelled; heading unchanged. Supersedes recruit-04 (same two facts, other order).",
     "Client sample POINT 02 (D-8, proposal Q15, still open)."),
    ("recruit-alt-05", "#why POINT 04 (資格取得支援) heading",
     "研修と資格取得支援でステップアップ",
     "大型免許もフォークリフトも、取得を支援",
     h04,
     "Pick B. One licence each job needs, named; promises only the 制度. Supersedes recruit-06. The body is recruit-07, unchanged.",
     "資格取得支援制度, 中型・大型免許, フォークリフト運転技能講習: client sample POINT 04 and 待遇・福利厚生."),
]
for rid, sec, now, draft, final, why, fact in NEW:
    rows.append({"id": rid, "page": "recruit", "section": sec, "kind": "wording", "now": now, "draft": draft,
                 "why": why + f" Source: {SRC}.", "fact_source": fact, "needs_company_ok": True,
                 "status": "accepted", "final": final,
                 "verifier_note": "Built from the owner's pick word for word; wraps checked at 390 and 1440 (check/alt-wraps.txt).",
                 "built": True})
SUP = {"recruit-01": "recruit-alt-01", "recruit-03": "recruit-alt-03", "recruit-04": "recruit-alt-04",
       "recruit-05": "recruit-alt-02", "recruit-06": "recruit-alt-05",
       "recruit-08": "recruit-alt-02..05 (order kept; texts inside changed)"}
for r in rows:
    if r["id"] in SUP:
        r["superseded_by"] = SUP[r["id"]]
p.write_text(json.dumps(rows, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(len(rows), "rows")
