repo: CAIIB id: A06 clarity_before: 7 flow_before: 7 clarity_after: 9 flow_after: 9 exam_prep: 9 keep_watching: 9 stops_left: 0 verdict: PASS

## What the student lost

1. **N013 — STOPS [e]:** *"T-T selling, from the ask. Eighty-six point four, times one point zero zero one two, equals."* — Multiplies by `1.0012` without stating that the TT selling margin is `0.12%`.
2. **N032–N033 — STOPS [e]:** *"The bank pays her eighty-six point zero five today. But it got only eighty-five point seven zero from the spot sale... Thirty-five thousand, times point one, times two, divided by twelve, equals."* — Jumps straight to `Thirty-five thousand` without stating the 1-line arithmetic (`0.35 × 1,00,000 = ₹35,000`), leaving an audio-only listener wondering where `35,000` came from.
3. **N042c — STOPS [e]:** *"Step two: a new one-month contract at today's forward T-T selling. Eighty-five point eight two, plus point two, times one point zero zero one two, equals."* — Neither the one-month forward premium (`0.20`) nor the TT selling margin (`0.12%`) was ever stated before the calculation.
4. **N043–N048 — STOPS [d]:** Packs five distinct rules from the Oct 10, 2026 circular (no rebooking, maturity-day rollover, \$100M→\$5M non-underlying limit + undertaking, transaction exposure, 20% rupee cash with RBI) in one breath with no breather.
5. **N040, N052 — POLISH [i]:** N040 asks *"what two costs?"* right after N039 just stated them; N052 asks *"rollover is allowed on which date?"* right after N051 just said *"on maturity."*
6. **N067 — POLISH [j]:** *"Go easy tonight"* doesn't sound like everyday Indian English.

```
N013 | T-T selling, from the ask, with our point one two percent margin. Eighty-six point four, times one point zero zero one two, equals. [hold 6s]
N013 + | Eighty-six point five zero three seven. Rounded to four places; key that in fresh.
N015 | The exporter. Eighty-six point five zero three seven, minus eighty-six point zero five, times a lakh, equals. [hold 6s]
N015 + | Forty-five thousand, three hundred seventy rupees.
N031 | Eighty-six point one one, minus eighty-five point seven, times a lakh, equals. [hold 6s]
N031 + | Forty-one thousand rupees of swap cost.
N032 | One more piece. The bank pays her eighty-six point zero five today. But it got only eighty-five point seven zero from the spot sale. That thirty-five paise gap, on one lakh dollars, is thirty-five thousand rupees of outlay: the bank's own money, paid out until the original date.
N040 | Now, the opposite problem. The buyer will pay late. The customer wants more time: a rollover, carrying the contract on to a later date.
N041 | DELETE
N042c | Step two: a new one-month contract at today's forward T-T selling. Take the ask eighty-five point eight two, add a one-month premium of point two zero, and add the point one two percent margin: eighty-five point eight two, plus point two, times one point zero zero one two, equals. [hold 6s]
N045 | So F-E-D-A-I's method is still how a rollover is priced, and exams ask it. What's gone is cancelling, then booking again, with any bank. [hold 3s]
N052 | Last case: the customer goes quiet.
N053 | A customer simply forgets. Maturity passes, no delivery, no instructions. What does the bank do?
N067 | [warmly] That's the class. Take care tonight, and we'll pick up the next one together.
```

## Facts to check

none

## Numbers checked

- Homework check (from A05): `85.62 - 0.20 = 85.42` — **Right.**
- Cancel 1 (exporter purchase): `86.40 × 1.0012 = 86.50368 → 86.5037`; `(86.5037 - 86.05) × 1,00,000 = ₹45,370` — **Right.**
- Cancel 2 (importer sale): `85.80 × 0.9992 = 85.73136 → 85.7314`; `(86.20 - 85.7314) × 50,000 = ₹23,430` — **Right.**
- Early delivery swap: `(85.72 + 0.39 - 85.70) × 1,00,000 = 0.41 × 1,00,000 = ₹41,000` — **Right.**
- Early delivery outlay interest: `(86.05 - 85.70) × 1,00,000 = ₹35,000`; `35,000 × 0.10 × 2 / 12 = ₹583.33` — **Right.**
- Early delivery net payout: `86,05,000 - 41,000 - 583.33 = ₹85,63,416.67` — **Right.**
- Rollover new 1-month TT selling: `(85.82 + 0.20) × 1.0012 = 86.123224 → 86.1232` — **Right.**
