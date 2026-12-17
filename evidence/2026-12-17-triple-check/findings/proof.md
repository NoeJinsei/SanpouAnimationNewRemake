# proof: Japanese proofreading of draft5 (all 21 pages)

**Method.** I pulled every visible string from draft5 with Playwright: text, title, description, og, JSON-LD, alt, aria-label, placeholder, figcaption, form labels, and hidden form states. I read all of it against COPY-STYLE-ja and the natural-japanese and stop-ai-slop-jp checklists. A script scanned for banned forms (全角数字, ～, お見積り, 問合せ, 申し訳ありません, 弊社, こちら, ウィング, 関東一円, doubled particles or punctuation, 半角カナ) and found none outside the verbatim texts. Every multi-line block was measured at 390 and 1440 px for word splits and for lines that open with a particle. Before flagging anything, I checked it against CLIENT-QUESTIONS and the 12-17 triage.

**Result.** The copy reads as a normal Japanese corporate site. I found no typos, no particle errors and no wrong honorifics. All 9 findings are low: 4 consistency or repetition fixes, 3 line-break guards, 1 alt-text modifier fix, and 1 item that needs the company's OK.

Live sites read for the doubtful usages: mitsuwa-ex.jp/recruit.html, meisho-unyu.co.jp/recruit-hp, kline1999.jp, kankyu.co.jp, anzen-yuso.co.jp, kasuga1969.co.jp (home and /safety/), shinozaki.co.jp, hishiki-unso.co.jp (home and /policy), iwasa-butsuryu.co.jp/news/tenko-alcohol-check/, plus job listings found by search (中村運輸 on mynavi, 豊忠運送, wagasyade-saiyo).

## Per page

- index: good. proof-01 (alt modifier), proof-04 (資格 three times), proof-07 (健康チェック, rides with F-4).
- reasons: good. proof-08 (自社 three times). POINT 02/03 wording is D-4/D-6/F-4 and was not re-raised.
- business: good. proof-01 (caption). 小回りの利く立地 is F-4②③ and 大手企業様 is the company's own phrase; both are standard on B2B carrier sites, so neither was raised.
- company: clean. The greeting is verbatim; its free line breaks are normal Japanese typesetting for running text. 雪恵/雪惠 and 代表取締役社長 are already in CLIENT-QUESTIONS.
- network: good. proof-01 (caption), proof-09 (）/と break). The map hint shows one variant per width (checked at 390 and 1440).
- receiving: clean. The 10分前 rule is already asked in CLIENT-QUESTIONS (the 入庫案内 question, ①).
- fleet: clean. 2tトラック vs 2t箱車 is B-5. The 要入力 strings are hidden data-pending.
- safety: good. proof-02 (乗/務員 split at 1440), proof-07. The 要入力 strings are hidden.
- recruit: good. proof-04. The ★ lines were kept: 「大型免許もフォークリフトも、取得を支援」 reads naturally, since live carriers write フォークリフト免許 the same short way (kline1999.jp).
- recruit-requirements: good. proof-09 (）/で break, both tables).
- recruit-entry: good. proof-03 (技能/講習 split), proof-05 (見学のみ vs だけ), proof-06 (consent 別ウィンドウ, needs company OK).
- contact: clean apart from proof-06 (verbatim consent).
- news list and 3 articles: clean. 「このたび」 was rejected in the 12-17 triage and was not re-raised. Titles and descriptions follow COPY-STYLE §7.
- privacy: body verbatim, not reviewed for wording. Meta and caption are clean.
- sitepolicy: clean.
- terms: good. proof-09 (告示/第575号 split).
- sitemap: clean.
- 404: clean (text extracted; the page uses /assets paths).

## Checked and clean

- 承ります / お引き受け: used per COPY-STYLE §1.
- お伺いします: standard humble form.
- 「平日 9:00〜17:00（土日祝・夏季休業・年末年始を除く）」: the fixed CTA string.
- Description lengths are 59 to 111 characters; the short ones are news pages, which follow the template rule.
- No heading or button ends in 。 except the hero (F-2, open) and the greeting catch (verbatim).
- The hero h1 「…板橋からお届けします。」 is the open hero-copy question, not a proofreading item.
