# Buyer lens (index, business, reasons, network, fleet, contact): draft4, 2026-12-17

The reader: a logistics manager at a manufacturer or wholesaler, deciding whether to ask for a quote.

**Overall:** the path to an enquiry is already better than on any of the nine live carrier sites opened for this
review. Four changes are proposed, all small (`buyer.json`). Two of them move links. Nothing below adds, removes or
changes a fact.

Live sites opened in this run (top page and, where noted, the contact page): shutoken.net, juwa.com, daiwayuso.co.jp,
fujilogi.co.jp, abc-butsuryu.com (+ /contact/), saitama-haisou.co.jp, shintoyusou.jp (+ /contact2/), hoko-exp.co.jp,
kasuga1969.co.jp. minorilg.com did not answer.

## What the live sites show, and where Sanpou already stands

| buyer need | 9 live carriers | Sanpou draft4 |
|---|---|---|
| A contact button in the hero | 0 of 9 (abc-butsuryu has one, but it goes to its service page) | 「事業内容を見る」 + 「お問い合わせ」 |
| An FAQ for shippers | 0 of 9 (hoko-exp and juwa have only a recruiting FAQ) | 3 questions on business.html, linked from the menu, the footer and the contact page |
| Phone with hours | 5 of 9 | header, contact band, contact page, footer |
| Estimate fields on the form | 1 of 3 forms read (abc-butsuryu) | 発地・着地・荷物の種類・数量・頻度, shown only for business enquiry types |
| A reply-time promise | 0 of 3 forms read | none (open as company question B-9; the live evidence says it is fine without one) |
| An enquiry link per service | none seen | 「…について相談する」 on each service, with the enquiry type already picked on the form (?type=) |
| The fleet in the global nav | 1 of 4 checked (kasuga1969) | in the drawer and footer only. Not enough evidence to change it |

## Per page

- **index**: good. The order is service → reasons → network → fleet → recruit → company → news → contact band, the order
  of the live sites. **buyer-01:** the FAQ link is a leftover in the reasons band (only its href changed when the FAQ
  moved); move it under 「ご依頼の流れ」. The hero headline's 「お届けします」 breaks the B2B 「お届け」 rule, but it
  belongs to the owner's open hero thread, so no change is proposed here.
- **shared contact band** (on every customer page): strong. It has the phone in large type with hours and FAX, plus
  the form. **buyer-02:** its second link goes to recruiting. None of the nine live sites does this. Change it to the
  FAQ, in the customer version only. Applicants already have their own bands.
- **business**: the strongest page for a buyer. It has 対応例 lists, the 3PL scope diagram, a four-step flow with
  「お見積もりは無料です」, the FAQ placed after the flow, and an enquiry link per service with the type preset. No change.
- **reasons**: good. The numbers come first, then four reasons, each linked to its proof page, then the form button after
  Point 04. The two POINT 03 headings differ between home and reasons, but COPY-STYLE §POINT sets that while F-4 is
  open, so it was not raised.
- **network**: good. The clickable map, the area stated in full (関東1都6県 / 新潟県新潟市方面), and 「配送エリアについて
  相談する」 next to the map. The two map hints are responsive variants (both `hidden`, one shown per width), not a
  duplicate.
- **fleet**: good. The per-type count adds up to 32, and the power-gate note says where those vehicles are. The two
  warehouse spec tables answer a buyer's real questions (area, eaves height, handling equipment). **buyer-04** is a
  record only: the name and card gaps are company question B-5.
- **contact**: good. The page offers phone first, routed by purpose (本社 for quotes, 志木 for warehouse bookings), then
  a three-step form. 会社名 and 電話番号 become required only for business enquiries, and the badge changes with them.
  The estimate block appears only when it applies. A no-JS fallback gives the phone and FAX. **buyer-03:** the hint asks
  for 保管期間 so that warehouse quotes are not missing it (abc-butsuryu asks for it in its own field).

## Not proposed, with reasons

- A reply time on the form: no live form read shows one, and it is a company fact (B-9).
- A mid-page enquiry band on the top page: 2 of 9 live sites have one. That is too few to justify the extra length.
- 車両・設備 in the global nav: 1 of 4 checked has it.
