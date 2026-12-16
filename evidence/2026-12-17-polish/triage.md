# Triage of the eight review lenses on draft4 (2026-12-17)

Inputs: `findings/*.json` (a11y, buyer, copy-a, copy-b, design, mobile, recruit, seo-ia; all eight complete;
`mobile-measure.json` is raw data, not findings). Output: `accepted.json`, with **22 changes** for draft5:
A 8, B 4, C 1, X 9. **5 of them need the company's OK** (P-01, P-02, P-11, P-13, P-17).
Every finding was checked against draft4's HTML and CSS, the company corrections (`feedback/README.md`), the
open questions (`CLIENT-QUESTIONS-ja.md`), `COPY-STYLE-ja.md`, the owner's decisions and the evidence rule. The
measured claims behind design-01/05/06/07/08/09, mobile-02/03/05 and the 2026-08-16 weekday were **measured
again in this triage** (Playwright on draft4 at 390 and 1440). Two of them did not hold (design-08, mobile-05).

## Counts per lens

| lens | findings | accepted | rejected / not accepted | notes |
|---|---|---|---|---|
| a11y | 1 | 1 | 0 | a11y-01 -> P-09 |
| buyer | 4 | 2 | 2 | buyer-01 -> P-14 (needs a CSS line, so builder X), buyer-03 -> P-12; buyer-02 to the owner, buyer-04 record only |
| copy-a | 8 | 6 (7 rows) | 2 | 01 -> P-01, 02 -> P-02, 04 -> P-03, 05 -> P-04, 06 -> P-05, 07 -> P-06 + P-07 |
| copy-b | 4 | 2 | 2 | 01 -> P-13, 04 -> P-11 |
| design | 10 | 7 | 2 (+1 merged) | 01 -> P-15, 02 (phone bar only) -> P-17, 05 -> P-18, 06 -> P-19, 07 -> P-20 (corrected breakpoint), 09 -> P-21, 10 -> P-08; 03 merged into P-01 |
| mobile | 5 | 3 | 2 | 01 -> P-16 (news-20260401 added), 02 -> P-10, 03 -> P-22 |
| recruit | 7 | 0 | 7 | two to the owner/company (D-11), the rest rejected |
| seo-ia | 7 | 0 | 7 | five to the owner, two rejected |
| **total** | **46** | **21 findings, 22 rows** | **24 (+1 merged)** | |

## Conflicts between lenses, and how they were settled

- **reasons POINT 02** (copy-a-01 vs design-03): same paragraph. copy-a-01's wording wins (主述のねじれ, 「外部の傭車」,
  the sentence the list repeats), with company OK; design-03 (same words, guards only) is written into P-01 as the
  fallback if the company says no.
- **Tap targets** (a11y "nothing under 24 px" vs mobile-05 13 px pins and mobile-03 20 px footer links): both right.
  The pins pass 2.5.8 through the equivalent-control exception (the 310 x 65 depot buttons); inline footer links are
  exempt. mobile-03 is kept as a comfort fix; mobile-05 fails on its own terms (below).
- **The recruiting notice** (copy-b-03 「このたび、」 vs recruit-05 a new first paragraph vs recruit-06 buttons): none taken.
- **Picture order on a phone** (recruit-03 photo after the job text vs design's note that live sites split on this):
  design's measured split wins; recruit-03 rejected.
- **copy-a-08** (rewrap the paper reason on the top page) vs design's test that rewrapping this sentence trades one
  bad break for another: not taken now; it goes with B-3.

## Main rejection reasons

1. **The premise does not hold when measured.**
   - design-08 (make the recruit-requirements side picture sticky): it already is. site.css l.2197 sets
     `position: sticky; top: calc(var(--hd-h-compact) + 32px)`; measured at 1440, the figure stays at 96 px from the
     top when scrolled 600 and 900 px past it. The full-page screenshots cannot show sticky.
   - mobile-05 (bigger hit circles on the map's depot pins): the pins already have a transparent `base-hit` circle
     (r 14 SVG units); the proposed r 11 would be smaller. 本社（板橋） and 志木 are 21.5 SVG units apart, about 10 CSS
     px on a phone, so two 24 px targets would overlap each other. The depot buttons under the map are the phone route.
   - recruit-06 (buttons under the recruiting notice's body): the notice already ends on the applicants' band the
     owner approved, with a large 採用エントリーフォーム button (news-20260401.html l.187).
2. **Stock filler / taste.** copy-b-02 and copy-b-03 (「このたび、」 before a sentence that repeats the title):
   a short notice that repeats its title is normal, and the project rules ban stock filler. recruit-05 turns a dated
   notice into a present-tense recruit lead (and says 正社員 and 未経験 a third place). mobile-04 (sticky call block in
   the drawer): no live drawer measured doing it, and the bar with 電話する is one tap away once the menu closes.
3. **Breaks a consistent structure.** copy-a-03 (drop POINT 03's check-list): all four reasons have body + list;
   taking one list away breaks the pattern. The real repeat (the 品質と安全 cards below) is a page-structure question.
4. **Evidence too thin.** recruit-02 (reorder the requirements table): one live site (mitsuwa-ex); the current order is
   close to the Hello Work 求人票 the same reviewer cites (雇用形態 and 就業場所 before 賃金).
5. **Not a change to the draft.** buyer-04 (already B-5), seo-ia-06 (sitemap lastmod: a launch step; lastmod is the
   last edit, not the publish date, so the proposed news dates would be wrong too), design-04 and recruit-07 (they
   need the company's material or figures).
6. **The owner's open thread.** seo-ia-07 (the h1 「…お届けします」) belongs to the hero headline question.
7. **Pending a company answer.** copy-a-08 (「平判・巻取紙の保管」 -> 「原紙の保管」): the paper texts wait for B-3 and a
   native writer's read; change them with that answer, not before.
8. **Part of a finding.** design-02's 志木 contact band was proposed and rejected by the verifier on 2026-12-16
   (the 志木 number a 4th time, repeats the call box); only its phone-bar half is accepted (P-17).

## Corrections made to accepted findings

- buyer-01 (P-14): the reviewer said a generic `.more-row + .more-row` rule gives 12 px. It does not: the only one is
  `.page-home #reasons` (l.1020). P-14 widens that selector to `#service`, so it moves to builder X.
- design-07 (P-20): the reviewer's `@media (min-width: 768px)` would also override the tablet layout
  (l.1013-1017, max-width 1023.98). Changed to `min-width: 1024px`.
- mobile-01 (P-16): news-20260401 added; the owner-approved applicants' band build recorded the same mismatch there.
- design-10 (P-08): the `data-draft="案13 …"` marker moves onto the moved paragraph so 案13 can still be dropped alone.

## Already good (said by the lenses, confirmed where measured)

WCAG 2.2 AA met on all 21 pages (contrast 0 failures, reflow 0 px at 320 and 390, keyboard, forms); one h1 per
page; 1,606 links fine; titles and descriptions in one consistent form; the forms, the receiving widget, the 3PL
diagram, the fleet line-up and the recruit step-up chart are better than the live references; the copy of company,
network, receiving, fleet, safety, recruit-requirements, recruit-entry, contact, 404 and the legal pages needs no
change.

## For the owner only (listed, not accepted)

1. **The customer contact band's second link** (buyer-02): it goes to 採用情報 on 16 pages; none of nine live
   carriers puts a recruit link in its enquiry band. The proposed replacement (よくあるご質問) would, on business.html,
   point at the section directly above the band. Options: keep, drop the link, or replace it on every page but business.
2. **Structured data** (seo-ia-01 WebSite/Organization on the home page, seo-ia-02 BreadcrumbList on 19 pages):
   the reviewer showed in Chromium that the site's CSP does not block a JSON-LD data block, which undoes the stated
   reason in CLIENT-QUESTIONS (制作メモ, l.105). Reversing that production decision is his call.
3. **Descriptive titles** (seo-ia-03: 事業内容｜輸送・倉庫保管・流通加工・3PL｜有限会社三豊運輸 …) and **「求人」 in the
   recruit titles and description** (seo-ia-04): both change the COPY-STYLE §7 title rule, a binding document.
4. **The home description without the founding year** (seo-ia-05): it was already on his list from 2026-12-16
   (item 7, with the hero tag and sub); still unanswered.
5. **Pay and hours on the recruit job cards** (recruit-01): the evidence is good (mitsuwa-ex shows pay on each
   card), but the warehouse pay and hours are unconfirmed (D-11①, ③ 固定残業代), so the cards should wait for D-11.
6. **One page per job for Google しごと検索** (recruit-04): Google's rule is one JobPosting per page; this is D-11⑦.
7. **The company's own photos** (design-04): six illustrations fill 23 picture slots; staff, the roll clamp, the
   本社 building and a 13t truck at 志木 are the gaps every live reference fills. Needs the company's material (E-5, B-4④).
8. **A reply time after a recruit entry** (recruit-07, kasuga1969: 「翌営業日以内」): only if the company commits to a figure.
9. **P-15 (the fleet band picture)** is built as the answer to his own "looks unfinished" item; he may prefer the
   alignment fix alone.

## Questions to add to the company proposal

P-01 (reasons POINT 02 wording, D-4/D-6 kept), P-02 (「急な増便」, with the D-6 location note updated), P-11 (正社員
said once), P-13 (the reply date 8月17日（月）, and whether the 志木 warehouse closes on the same dates), P-17 (the
phone bar on 入庫のご案内 dials 志木).

Scratch scripts of this triage: `shots/tmp-triage/` (sticky.cjs, measure.cjs, make_accepted.py).
