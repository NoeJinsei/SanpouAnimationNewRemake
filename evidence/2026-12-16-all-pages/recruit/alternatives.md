# 採用情報 (recruit.html): other wordings for the lead and the four points (the owner picked the ★ rows; built in draft4 on 2026-12-17, see build-notes.md)

Written 2026-12-16 after the owner kept the four points in their new order (日帰り first). Nothing here is in
`shots/site-mock/draft4`. The page as built is the baseline ("now" below).

**The aim he set:** each line should work equally well for every reader: drivers and warehouse staff,
experienced or new, any age, any gender. The tone should stay fairly neutral, and the lines may use only the
facts already on the recruit pages (`recruit.html`, `recruit-requirements.html`, `recruit-entry.html`).

**What is wrong with "now" when read that way:** three of the four point texts speak only to drivers.
POINT 01 says 運行 and POINT 02 says 先輩ドライバーによる同乗研修. POINT 03's only working fact is 運行計画.
The page lead gives drivers a vehicle range and gives the warehouse job just its name. Only POINT 04 (中型・大型免許
**and** フォークリフト) already reaches both jobs.

**Facts both jobs share** (both tables on `recruit-requirements.html`, same values): 正社員 (期間の定めなし),
未経験・中途歓迎, 学歴・年齢・性別不問, 月給 25万円〜38万円 (経験…により決定), 8:00〜17:00 / 時間外 月平均20時間程度,
勤務地 本社・志木・入間 (希望・適性を考慮のうえ決定), 社会保険完備, 交通費支給, 資格取得支援制度. **Two of these
are still open with the company:** D-11 asks whether the pay and hours really apply to warehouse staff, and D-8
asks what 「10年、20年と勤続」 is based on. D-1 (週休2日制（土日祝） against 年間休日105日) means the holiday line is
not used anywhere below. A line that leans on an open fact is marked **(open: D-x)**.

**Facts that belong to drivers only:** 日帰りの運行, 関東1都6県, 同乗研修 by 先輩ドライバー, 無理のない運行計画,
the vehicle range. These stay, but each one is now labelled ドライバー職 instead of being written as if it were
true for everyone.

**What real carriers do** (from the reference notes in `review.md` and the 2026-12-15 study,
`evidence/2026-12-15-wording-home/check-results.json`, recruit blurbs from about 30 carriers):
- **The lines that sound written by a person make one checkable promise or give proof.** sairiku says that
  people new to the trade, or coming from other trades, are 活躍 there. kitabutsu promises careful teaching
  to newcomers. kline1999 names the two licences it wants, 大型免許 and フォークリフト. mitsuwa-ex names the
  trucks you would drive and says plainly that it is not a big company.
- **The template lines are the warm ones with no fact in them:** 「一緒に働く仲間を募集しています」 (daiwabutsuryu
  and daiichi-kamotsu, almost word for word), 「やりがい」, 「成長を実感」, 「風通しの良い職場」.
- **Coming home is the theme that works best for a carrier** (kankyu leads its recruit page with saying
  ただいま to your family every day). Our POINT 01 is that point.
- **The inclusive lines that read best list who is welcome as a fact** (meisho-unyu lists 新卒, 中途, パート
  and 外国籍 before 歓迎します). They do not use adjectives about the reader.

House rules kept in every line below: です・ます, 当社, no お届け, no 「大切」 added (the site already uses
it 7 times), no claim beyond the tables (nothing about who pays for licences, nothing about warehouse
training, which no page mentions), no 。 in headings, and no verbless slogan (COPY-STYLE §3).

---

## Page lead (`.page-head-lead`, under the h1 採用情報)

**Now:** 「軽1BOXから大型ウイング車までのドライバー職と、倉庫スタッフを募集しています。」
The vehicle range only speaks to drivers.

| | Lead | Facts | Note |
|---|---|---|---|
| **A** ★ | ドライバー職と倉庫スタッフを、正社員で募集しています。 | 雇用形態 (both tables) | One fact both jobs share, and the one a job seeker looks for first. The 募集職種 lead below says it again (「…とも正社員の募集です」), so that line could keep only its パート・アルバイト half. |
| B | ドライバー職と倉庫スタッフを募集しています。どちらも、未経験の方と中途入社の方を歓迎します。 | 応募資格 (both tables) | Warm and inclusive. But it says the same thing as the POINT 02 heading one screen lower, and the meta description already carries the same sentence. |
| C | ドライバー職・倉庫スタッフとも、月給25万円〜38万円の正社員の募集です。 | 給与, 雇用形態 | The most concrete of the three. But pay as the first line reads like a job-board ad on a company page. **(open: D-11, the warehouse pay)** |

**Pick: A.** It is short and neutral, and it gives both jobs the same weight. Its fact is fixed (no open
question), and it is what Japanese job ads put first (正社員). If it is built, the meta description and
og:description should say the same as the lead (COPY-STYLE §7). Markup:
`<span class="nw">ドライバー職と</span><span class="nw">倉庫スタッフを、</span><span class="nw">正社員で</span><span class="nw">募集しています。</span>`

---

## POINT 01: 日帰り (first, as the owner decided)

**Now:** 「日帰り中心で、生活リズムを保てる運行」 / 「当社の配送は関東1都6県が中心で、日帰りの運行が基本です。…」
The heading and the first sentence are about 運行, so a warehouse applicant finds nothing in them.

| | Heading | First sentence | Note |
|---|---|---|---|
| **A** ★ | 仕事を終えたら、自宅に帰れる働き方 | ドライバー職の運行は関東1都6県が中心で、日帰りが基本です。 | The heading uses the company's own phrase from the body (「業務を終えたら自宅に帰れる」) and is true for both jobs. The first sentence says the driver fact and labels it ドライバー職. It is kankyu's idea, said plainly. |
| B | 日帰り中心の運行と、3拠点の勤務地 | 勤務地は板橋・志木・入間の3拠点で、希望と適性を考慮して決めます。ドライバー職の運行は関東1都6県が中心で、日帰りが基本です。 | Gives warehouse staff a stake of their own (the place is decided with their wishes in mind). The cost: two subjects in one heading, and 板橋・志木・入間の3拠点 is already in the 働く理由 lead just above. |
| C | 日帰り中心で、生活リズムを保てる仕事 | (as A) | The smallest change: 運行 becomes 仕事 in the heading, and the body labels the driver fact. 生活リズム is a little abstract, and the heading still means "drivers come home". |

The rest of the text stays as it is for A and C: 「家族や趣味の時間も確保しやすくなります。地元で腰を据えて働きたい
方に向いています。」 For A, drop 「業務を終えたら自宅に帰れるので、」 from the body, because the heading now says it.

**Pick: A.** The heading is the promise, and it holds for every reader. 日帰り is still the substance of the
point. No new fact is used, and the words are the company's own.

---

## POINT 02: 未経験・中途

**Now:** 「未経験の方・中途入社の方も歓迎」 / 「当社には、運送業未経験で入社し、現在活躍している社員もいます。入社後は
先輩ドライバーによる同乗研修で…」
The heading works for everyone. The body moves into driver training at once, so a warehouse applicant who is
new to the work gets no answer.

| | Heading | First sentence(s) | Note |
|---|---|---|---|
| **A** ★ | 未経験の方も、経験のある方も歓迎 | ドライバー職・倉庫スタッフとも、未経験の方と中途入社の方を歓迎しています。運送業未経験で入社し、現在活躍している社員もいます。 | Names both jobs, then gives the proof the human references give (someone did it). The heading also invites experienced people: 中途歓迎, 中型・大型免許歓迎, and pay 経験…により決定 are all in the tables. The training sentence follows, labelled: 「ドライバー職の方には、入社後、先輩ドライバーによる同乗研修で、配送ルートや荷物の扱い方を一から丁寧にお教えします。」 |
| B | 学歴・年齢・性別を問わず、未経験から | 応募資格は、学歴・年齢・性別を問いません。運送業未経験で入社し、現在活躍している社員もいます。 | The most inclusive, and every word is in the 応募資格 rows (meisho-unyu's way: list who is welcome). Drop the last sentence (「年齢や経歴、性別にかかわらず…」), which would repeat it. A little like a requirements table. |
| C | 未経験でも歓迎、経験は給与に反映 | (as A) | Speaks to the experienced driver as much as to the newcomer. It has two halves, and "給与に反映" moves money into a heading. **(open: D-11, the warehouse pay)** |

**Pick: A.** It reaches all four readers (new or experienced, driver or warehouse) and keeps the proof
sentence. It only labels the driver-only training instead of cutting it. The last sentence (「年齢や経歴、性別に
かかわらず、「まじめに続けたい」という気持ちを大切にしています。」) stays: it already covers age and gender.

---

## POINT 03: 長く働ける

**Now:** 「無理なく、長く働ける職場」 / 「無理のない運行計画を組んでいます。10年、20年と勤続している社員もいます。」
The heading works for everyone, but its first fact (運行計画) is about drivers only.

| | Heading | First sentence(s) | Note |
|---|---|---|---|
| **A** ★ | 無理なく、長く働ける職場 (unchanged) | 10年、20年と勤続している社員もいます。ドライバー職の運行は、無理のない計画で組んでいます。 | Puts the fact both jobs share first and labels the driver part. Nothing is added; only the order and the label change. **(open: D-8, already asked about the current text)** |
| B | 正社員として、長く働ける職場 | ドライバー職・倉庫スタッフとも、期間の定めのない正社員の募集です。10年、20年と勤続している社員もいます。 | The firmest fact (契約期間 期間の定めなし). But with lead A, 正社員 would appear three times on one page. |
| C | 無理のない勤務で、長く続けられる職場 | 勤務時間は8:00〜17:00が基本で、時間外労働は月平均20時間程度です。 | Concrete, and many carriers do show overtime hours. 基本 keeps the table's ※変動あり honest. **(open: D-11, the warehouse hours)** |

**Pick: A.** The heading already works for every reader. Only the body was narrow, and turning it round fixes
that without a new fact, a repeat or a new open question.

---

## POINT 04: 資格取得支援

**Now:** 「資格取得支援でステップアップ」 / 「中型・大型免許やフォークリフト運転技能講習など、業務に必要な資格は、
資格取得支援制度を利用して取得できます。」
The body already serves both jobs. ステップアップ leans towards the drivers' ladder drawn just below
(「ドライバー職のステップアップ」).

| | Heading | First sentence | Note |
|---|---|---|---|
| A | 働きながら、必要な資格を取得 | (unchanged) | Plain and true for both jobs. 必要な repeats the body's 業務に必要な. |
| **B** ★ | 大型免許もフォークリフトも、取得を支援 | (unchanged) | One licence for each job, named, as kline1999 does. Concrete and equal. It promises only the 制度, and says nothing about who pays for what. |
| C | 免許・資格の取得支援制度 | (unchanged) | The plainest form: a section name, which is the heading style COPY-STYLE §3 prefers. It is neutral to the point of being flat. |

**Pick: B.** A warehouse reader sees フォークリフト in the heading and a driver sees 大型免許, so each finds
their own reason at a glance. The heading names things that exist; the body (unchanged) still says
中型・大型 and 運転技能講習 in full. The link 「ドライバー職のステップアップ」 under the point stays as it is.

---

## The picks together

| | Heading | First sentence |
|---|---|---|
| Lead | — | ドライバー職と倉庫スタッフを、正社員で募集しています。 |
| 01 | 仕事を終えたら、自宅に帰れる働き方 | ドライバー職の運行は関東1都6県が中心で、日帰りが基本です。 |
| 02 | 未経験の方も、経験のある方も歓迎 | ドライバー職・倉庫スタッフとも、未経験の方と中途入社の方を歓迎しています。 |
| 03 | 無理なく、長く働ける職場 | 10年、20年と勤続している社員もいます。 |
| 04 | 大型免許もフォークリフトも、取得を支援 | (unchanged) 中型・大型免許やフォークリフト運転技能講習など、… |

Read together, the endings differ (働き方 / 歓迎 / 職場 / 支援), no heading ends in 。, and every heading
still names something concrete. **All of the point texts come from the sample the company reviewed**, so
whichever versions he picks go to the company as one proposal, with the other wording proposals for this
page (recruit-02, -04, -06/-07). They do not go in a separate message. **Before anything is built:**
write the `<span class="nw">` guards for every changed sentence and run `shots/copy/wraps.mjs` at 390 and
1440 px. These lines have not been measured. The 19-character heading of POINT 04 B is the one most likely to
need a guard placed with care.
