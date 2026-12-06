# A04 · c4 changes (IIBF-book check, 2026-12-06)

Source of the list: `research/bfm/depth/book_check_A1.md` (numerical kinds table; follow-up 4) / `iibf_book.md` c4 queue.

| Fix | Source read | Change |
|---|---|---|
| Vostro-funding sum (was not taught in A01, A03 or A04) | FEDAI Rules 10th ed. (updated to 20 Aug 2026) Rule 4.4 (inward remittance converted at TT buying); FEDAI has **no rule naming Vostro funding**, so the rate is taught as the logic (bank buys USD already in its Nostro → TT buying), not as a FEDAI rule | N046h–N046k added after N046g (ids h–k because `voice_blocks.py` takes one letter suffix only); F14 and a trap line in the fact sheet; numericals Q13 (solved two ways); practice P9; `tools/check/fx_cross_rates.py` c4 block (passes) |
| Chapter 4 order wording | — | N046c "Last one, with no options" → "Now one with no options" (the Vostro sum now follows it) |

The sum: a London bank funds its rupee Vostro with ₹50,00,000 and pays USD into our Nostro. USD/INR 85.60 / 85.62; TT
buying margin 0.08 % (A03's). TT buying `85.60 × 0.9992 =` 85.5315; `5000000 ÷ 85.5315 =` **USD 58,458.00**. Way 2:
`100 ÷ 85.5315 =` 1.1691599 per ₹100 × 50,000 = 58,458.00; check `58458 × 85.5315 =` ₹50,00,000.43. Traps: ÷ ask →
USD 58,397.57; ÷ bid, no margin → USD 58,411.21.

Spoken words +87 (1,719 → 1,806). Voice page rebuilt: part 1 9,657 chars (under the 10,000 maximum, above the 9,000
target), part 2 666 chars. If the measured take runs over 15:00, the header's existing cut (N022–N023) still applies.
