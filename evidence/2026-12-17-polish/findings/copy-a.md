# copy-a: Japanese wording, final polish (index, reasons, business, company, network, receiving, fleet, safety)

Read every visible sentence of these eight draft4 pages against the natural-japanese and stop-ai-slop-jp
checklists (their scripts were not run). Live pages opened in this run for comparison: 首都圏物流 (strengths/reason),
新東輸送 (feature), 富士ロジテック (strong-point), 大和輸送 (business/advantage), 十和運送 (features), 大和物流 (feature),
春日 (home, safety), 菱木運送 (home, company), 秋田物流センター (service/storage), 埼玉配送 (home). URLs are in
copy-a.json. Every proposal was measured with `shots/copy/wraps.mjs` in a scratch copy outside the project (390 and
1440 px: no split word, overflow 0). Nothing in the project was edited.

Eight findings, one high. Four of them are only break guards and one or two words. The pages are in good shape:
draft 4 reads like a careful Japanese company site, and most of what is left is break guards that went missing
when paragraphs were rewritten.

## Per page

- **index**: good. Two changes. Point 02 still says 「急な増便」 although the company removed its urgent-run claims
  and the reasons page now says only 「繁忙期の増便」 (copy-a-02). Point 01 says 平判・巻取紙 twice in one
  sentence (copy-a-08, low, goes with the paper proposal). The hero (「…お届けします」, the founding-year tag and sub)
  is the owner's open thread and was not touched. The recruit band, company band and contact band read naturally.
- **reasons**: the page with the most to fix. Point 02's body has a 主述のねじれ (「保有し、乗務するのも…です」), says
  「外部の傭車」 (outside twice), repeats its last sentence in the list below, and splits 「ドラ / イバー」 at both
  widths (copy-a-01, high). Point 03's three safety items are said three times in one phone screen (copy-a-03).
  One list item says the range twice, 〜…まで (copy-a-04). Already good: the long-customer line, Point 04's 「責任の
  所在が明確です」 and the four 品質と安全 cards.
- **business**: the wording is good; the 3PL diagram, the flow and the FAQ are standard and clear. The FAQ answer
  on estimates repeats Step 03 word for word (copy-a-05), and three paragraphs lost their break guards, including
  「新潟市方 / 面」 on the desktop (copy-a-06, copy-a-07).
- **company**: nothing to change. The greeting is verbatim. The profile, history and access rows are plain and correct. 「東武練馬駅より
  車で数分」 is the company's own confirmed wording (feedback README), so it stays. The title 「代表取締役社長」 in the
  history is already a company question (CLIENT-QUESTIONS line 68/379).
- **network**: nothing to change. The two map hints (wide / phone) are alternatives shown one at a time, not a
  repeat. The area sentence, depot roles and hours match COPY-STYLE §5.
- **receiving**: nothing to change. The reservation table and the 「ご来場時のお願い」 list are clear, polite and in
  the order a driver needs them. The open points (10分前, 月曜の予約) are already in CLIENT-QUESTIONS.
- **fleet**: nothing new. The 「2tトラック／4tトラック」 against 「2t箱車／4tウイング車」 naming and the
  パワーゲート row that repeats the lead are both already asked in CLIENT-QUESTIONS B-5 (①②). Leave them until the
  answer comes.
- **safety**: nothing new. The policy list follows the standard national template, as real carriers' pages do.
  The lead's second sentence is F-4①, waiting for the company. The pending tables are hidden and the fallback
  note shows.

## Checked and left alone

- Banned words: none on these pages (関東一円, 弊社, 必ず, ソリューション, 欠かさず…). 「お届け」 only in the hero (owner)
  and the greeting (verbatim).
- AI tells (stop-ai-slop-jp): no dashes, no quoted adjectives, no thesis-style headings. The one 「AだけでなくB」
  contrast left (「注意力だけに任せず、会社として」) is F-4①, which the company has to approve. Endings vary. The customer-voice quotes
  (「どの車種が合うか分からない」, 「物流のどこから相談すればよいか分からない」) are the usual Japanese B2B device and
  appear once each.
- 「お約束した便をお守りします」 is kept in copy-a-01 because it is D-4, the company's call.
