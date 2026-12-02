# A12 · Numericals (c3, 2026-11-22; c4 Q5a, 2026-12-02)

All rates, interest rates and dates illustrative. Checked by `python3 tools/check/export_bills.py` (two ways: Decimal,
and 12-digit calculator key presses; dates by calendar); all OK. Basic 8-function calculator only. Interest on a
365-day year. Keys `A × r % =` give r per cent of A; then `× days ÷ 365 =`.

## The case (chapters 1–3)
Our Tiruppur exporter ships a second lot to Hamburg. Bill **USD 100,000, payable 60 days after sight**, not under an
LC, **discounted on Mon 1 Mar 2027**. Bill buying rate built as in A05: spot buying ₹85.5000 + premium for 2 completed months ₹0.4375 − margin 0.16 % (all illustrative). Export
credit interest 7.3 % a year; overdue interest 10.95 % a year (both illustrative, the bank's Board policy). Her bank's
published policy: crystallise on the **30th day after the due date**. TT selling on that day ₹86.40; TT buying when the
money finally comes ₹85.95 (illustrative).

### Q1 · Rate and rupee value (N013–N017)
`85.5 + 0.4375 =` 85.9375 · `× 0.9984 =` → **₹85.8000** (85 days → 2 completed months; bank buys → completed months only).
Usance bill → discounted at the **bill buying rate** [F2]. `100000 × 85.8 =` → **₹85,80,000**.

### Q2 · Interest up front, and her credit (N021–N025b)
Notional due date = NTP 25 + usance 60 = **85 days** [F4]. Interest is taken up front [F3].
`8580000 × 7.3 % =` 626340 · `× 85 =` 53238900 · `÷ 365 =` → **₹1,45,860**.
Credit: `8580000 − 145860 =` → **₹84,34,140** (first used to repay any packing credit, A11b).

### Q3 · Which days (N034–N040)
1 Mar 2027 + 85 days = **Tue 25 May 2027** (notional due date). Not paid → overdue from then [F6].
Her bank's policy: 30th day after → **Thu 24 Jun 2027** = crystallisation day [F9].

### Q4 · Crystallisation (N041–N046a)
TT selling [F10]: `100000 × 86.4 =` → **₹86,40,000** (her rupee liability). Exchange difference ₹60,000 (her loss).
Overdue interest, 25 May → 24 Jun = 30 days, on the advance [F11]:
`8580000 × 10.95 % =` 939510 · `× 30 =` 28185300 · `÷ 365 =` → **₹77,220**.
On crystallisation day she **pays the overdue interest ₹77,220** [F11]; the **₹86,40,000 stays owed** as her rupee debt, with interest from that day. Total due that day: `8640000 + 77220 =` → **₹87,17,220** (N046a).

### Q5 · Money comes later (N048–N051)
Hamburg pays on Wed 14 Jul 2027, 20 days after crystallisation. TT buying [F13]: `100000 × 85.95 =` → ₹85,95,000.
Interest on the crystallised ₹86,40,000 for 20 days [F11]: `8640000 × 10.95 % =` 946080 · `× 20 =` 18921600 ·
`÷ 365 =` → ₹51,840.
She still pays: `8640000 − 8595000 =` 45000 · `+ 51840 =` → **₹96,840**.

### Q5a · Which day counts as realised (N049a, c4)
The dollars are credited in the bank's Nostro on **Wed 14 Jul 2027**; the credit advice reaches the branch on Fri 16 Jul.
Realised on the **Nostro credit (value) date** [F24], so interest runs 24 Jun → 14 Jul = **20 days**: ₹51,840 (Q5).
Way 1 (keys): `8640000 × 10.95 % =` 946080 · `× 20 =` 18921600 · `÷ 365 =` → **₹51,840**.
Way 2 (per day): `8640000 × 10.95 % =` 946080 · `÷ 365 =` 2592 a day · `× 20 =` → ₹51,840. Counting to the advice date
(22 days, `2592 × 22 =` 57024) would overcharge her `57024 − 51840 =` **₹5,184** ✗.

## Faded variant (N026–N027): sight bill
USD 60,000 sight bill, not under LC, purchased at bill buying ₹85.50; NTP 25 days at 7.3 %.
`60000 × 85.5 =` ₹51,30,000 · `5130000 × 7.3 % =` 374490 · `× 25 =` · `÷ 365 =` → ₹25,650 · credit
`5130000 − 25650 =` → **₹51,04,350**.

## Early payment (N029–N030)
Hamburg pays the usance bill 10 days early: refund `8580000 × 7.3 % =` · `× 10 =` · `÷ 365 =` → **₹17,160**, plus or
minus the notional swap cost [F8] (swap cost not computed).

## P11 · Linked case (practice)
USD 80,000, 90 days after sight, not under LC, discounted **Fri 9 Apr 2027** at ₹85.60; NTP 25; interest 7.3 %;
overdue 10.95 %; crystallise on the 30th day after the notional due date at TT selling ₹86.20; paid 20 days later at
TT buying ₹85.75 (all illustrative).
(i) `80000 × 85.6 =` ₹68,48,000 · `6848000 × 7.3 % × 115 ÷ 365 =` **₹1,57,504** · credit **₹66,90,496**
(ii) 9 Apr + 115 days = **Mon 2 Aug 2027** (iii) + 30 = **Wed 1 Sep 2027** · `80000 × 86.2 =` **₹68,96,000**
(iv) `6848000 × 10.95 % × 30 ÷ 365 =` ₹61,632 · total due **₹69,57,632**
(v) paid Tue 21 Sep · `80000 × 85.75 =` ₹68,60,000 · `6896000 × 10.95 % × 20 ÷ 365 =` ₹41,376 ·
`6896000 − 6860000 =` 36000 `+ 41376 =` → **₹77,376**.
