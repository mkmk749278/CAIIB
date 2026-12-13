# Batch 8 content review (C08b, C09, C09b)

Reviewer: independent content agent, 2026-12-13. Scope: `diff -B` of each new `script_class.md` against the locked
`script_class_c3.md`, every changed line checked against the fact sheets (C6.3-C7.2_C08b, C6.3_C09, C6.5_C09b) and the
sums re-run, then a listener skim of each whole script. No stage tags inside spoken lines; `tools/voice/template_lines.py`
lists nothing for any of the three; `sameness.py` lists only "october twenty twenty six" for C09b (a date, not a template).

**Totals: 0 High, 1 Medium, 6 Low.**

## Spot checks asked for

| Line | Check | Result |
|---|---|---|
| C08b N031 | MIBOR, SORR full names | ✓ FBIL: Mumbai Inter-Bank Outright Rate; Secured Overnight Rupee Rate (F19) |
| C08b N038a | Modified MIFOR gloss | accurate enough (FBIL: SOFR-based dollar rate + USD/INR forward premium, F17, F20); sentence now reads as if the swap is a rate (L2) |
| C08b N027 | discount factor | 0.073 × 91 ÷ 365 = 0.0182 exactly, + 1 = 1.0182 ✓; 398,904.11 ÷ 1.0182 = 3,91,773.83 ✓; spoken order is ambiguous (L1) |
| C08b N076–N077 | outflow / cost | 1,011,095.89 × 85.45 = ₹8,63,98,143.80 ✓ ("eight crore sixty-three lakh, ninety-eight thousand" ✓); − 8.50 cr = ₹13,98,143.80 ✓; annualised 6.6709 % ✓ |
| C08b N053 | IRF expanded | ✓ Interest Rate Future |
| C08b N090 | recall line | not templated; `H: 4 s` kept; N091–N092 give four parts ✓ |
| C09 N037, N040 | "strike price K" | ✓ |
| C09 N065 | Long = buyer, Short = seller | ✓ (holder / writer, F18–F21) |
| C09 N077 | now asks "buyer's net profit" | ✓ `H: 8 s` before N078 answers ₹1,700 |
| C09 N100 | caps / floors gloss | acceptable; slightly circular (L4) |
| C09 N101 | barrier / digital gloss | loosely right for barriers, thin for digitals (L5) |
| C09 N110 / N110a | recall then answer list vs cue | spoken four match the cue's four branches ✓; **but the cue now reveals the branch before the hold (M1)** |
| C09b N049 / N050 | FEDAI, FIMMDA full names | ✓ Foreign Exchange Dealers' Association of India; Fixed Income Money Market and Derivatives Association of India (F18, F19) |
| C09b N052 | FBIL full name | F20: Financial Benchmarks India **Pvt.** Ltd.; script says "Limited" (L6) |
| C09b N042 | ISDA | ✓ International Swaps and Derivatives Association |
| C09b N027 | AIFs | ✓ Alternative Investment Funds |
| C09b N071 | IFSC | ✓ International Financial Services Centre; word order clumsy (L7, folded into L6 count below) |
| C09b N074, N079 cues | `H: 2 s` added | fine (lists, no question) |
| C09b N107 | recall line | ✓, `H: 4 s` kept |
| Give-aways | every changed spoken line | none in speech; one on screen (M1) |

## C08b: ADOPT WITH FIXES (0 H / 0 M / 3 L)

1. **L1 · N027** "one plus seven point three per cent, times ninety-one, divided by three sixty-five" can be heard as
   (1 + 7.3 %) × 91 ÷ 365. Speak it in key order. Replace with:
   "Three lakh, ninety-eight thousand, nine hundred four rupees. Now the discount factor: seven point three per cent, times ninety-one, divided by three sixty-five, plus one. That gives about one point zero one eight two."
2. **L2 · N038a** the appositive makes the swap "a rupee rate", and "which are" dangles. Replace with:
   "Non-retail firms face no purpose limit, with one exception. Modified MIFOR is a rupee rate built from the dollar overnight rate and the dollar-rupee forward premium; swaps on it are hedging only, for everyone."
3. **L3 · N076 cue** a calculator step is now a learner task, but the hold is 5 s (lesson's own rule: one-step sums 8 s).
   Cue: `> 1 S: keys "1011095.89 × 85.45 = 86398143.80" · H: 8 s`

## C09: ADOPT WITH FIXES (0 H / 1 M / 2 L)

1. **M1 · N110 cue** the edit moved `H: 5 s` after "M: full branch reveals …", so the four labels appear on screen
   before the learner has recalled them (c3 had the hold first). Cues:
   N110: `> 1 M: blank Options branch · H: 5 s`
   N110a: `> 1 M: full branch reveals "Styles · Moneyness & premium · Four payoffs · Hedging & structures", each label lighting up as it is named`
2. **L4 · N100** "options that cap or floor a floating rate" explains the word by itself. Replace the dash clause with:
   "— options that pay out when a floating rate goes above a ceiling or below a floor —"
3. **L5 · N101** "trigger on a set price level" fits barriers, not digitals. Replace with:
   "Anything else, like a barrier option that switches on or off at a set price, or a digital option that pays a fixed sum or nothing, is structured: only for non-retail users, after enhanced due diligence."

## C09b: ADOPT WITH FIXES (0 H / 0 M / 1 L, with one polish note)

1. **L6 · N052** FBIL is a private limited company (F20). Replace with:
   "F-B-I-L, Financial Benchmarks India Private Limited, was set up in December twenty fourteen by FIMMDA, FEDAI and the Indian Banks' Association, to run benchmarks independently."
   Polish, same item (N071, not counted separately): "banks' International Financial Services Centre, or I-F-S-C, units" is hard to follow by ear. Replace with:
   "Rupee non-deliverable contracts go only through banks' units in the International Financial Services Centre, the I-F-S-C, or standalone primary dealers."

## Pre-existing

None found in the changed regions or on the skim (C08b N079a 4.50 + 2.15 ≈ 6.65 checks: 0.45 ÷ 85 × 365 ÷ 90 = 2.147 %).

## Verdict

C08b ADOPT WITH FIXES · C09 ADOPT WITH FIXES (fix M1 before lock) · C09b ADOPT WITH FIXES.
**Totals: 0 High, 1 Medium, 6 Low.**
