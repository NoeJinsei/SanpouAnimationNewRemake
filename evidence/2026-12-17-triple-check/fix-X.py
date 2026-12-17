# builder X: the six site.css rows of confirmed.json, applied to draft6 (exact-string, each matched once)
import pathlib, sys
P = pathlib.Path(sys.argv[1]) / "assets" / "css" / "site.css"
s = P.read_text(encoding="utf-8")
R = [
 # design-02 (css-src/20-components.css): card titles line up at the top of every card in a row
 (".link-card {\n  position: relative; display: flex; flex-direction: column; justify-content: center; gap: 4px;",
  ".link-card {\n  position: relative; display: flex; flex-direction: column; justify-content: flex-start; gap: 4px;"),
 # design-08 (css-src/30-header-footer.css): one column up to 1100, a wider nav column 1100-1400
 ("@media (max-width: 1023.98px) {\n  .ft-main { grid-template-columns: minmax(0, 1fr); gap: 40px; }\n  .ft-bases { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}",
  "@media (max-width: 1099.98px) {\n  .ft-main { grid-template-columns: minmax(0, 1fr); gap: 40px; }\n  .ft-bases { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}\n/* 1100-1400px: the nav column gets more room so 「入庫のご案内（志木）」「運送約款・掲示事項」 stay on one line */\n@media (min-width: 1100px) and (max-width: 1399.98px) { .ft-main { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 40px; } }"),
 # design-01b (css-src/55-info.css): the 営業所 table labels never break on phones
 ("  .nb-maplink { margin-top: 8px; }\n  .nb-spec th { width: 6.5em; }\n}",
  "  .nb-maplink { margin-top: 8px; }\n  .nb-spec th { width: 6.5em; white-space: nowrap; }\n}"),
 # design-06 (css-src/60-company.css): no empty gap under 代表挨拶 where the drawing is hidden
 ("@media (max-width: 1023.98px) { .co-message-fig { display: none; } }",
  "@media (max-width: 1023.98px) { .co-message-fig { display: none; } .co-message .sec-head { margin-bottom: 0; } }"),
 # design-07 (css-src/60-company.css): 1975年 never breaks before 年
 (".co-history .co-j { display: block; color: var(--ink-2); font-size: 14px; font-weight: 400; }",
  ".co-history .co-j { display: block; color: var(--ink-2); font-size: 14px; font-weight: 400; }\n.co-history .co-y, .co-history .co-j { white-space: nowrap; }"),
 # design-11b (css-src/62-legal.css): the 安全管理措置 heads read whole on phones (head above its text)
 ("  .lg-measures th { width: 7.5em; }\n  .lg-doc .ledger :is(th, td) { padding-inline: 10px; }\n}",
  "  .lg-measures th { width: 7.5em; }\n  .lg-doc .ledger :is(th, td) { padding-inline: 10px; }\n  .lg-measures th, .lg-measures td { display: block; width: auto; }\n  .lg-measures th { border-bottom: 0; padding-bottom: 4px; }\n}"),
]
for a, b in R:
    n = s.count(a)
    assert n == 1, (n, a[:60])
    s = s.replace(a, b)
P.write_text(s, encoding="utf-8", newline="\r\n")
print("ok", len(R))
