# Content review · pastq8 (C07b C08 C08b C09 C09b)

Reviewer: independent agent, 2026-12-14. Scope: every line added or changed by the pastq8 commits (`git diff 88c5df4 e5f9600`).
Checked against the fact sheets (C07 F24–F34, C08, C08b, C09, C09b), `bank_mapped.csv` (lesson / lesson2 columns) and,
for the credit-derivative market-makers, the RBI (Credit Derivatives) Directions, 2026 (S4, RBI/FMRD/2026-27/407, para 4.2.1(i), read on rbi.org.in today).

**Verdict: ADOPT WITH FIXES**: 0 High, 5 Medium, 11 Low.

Every case and round sum was recomputed and is right: C07b 230 / 19 / 18 cr, REIT ₹50,000; C08 ₹36,000, −₹10,500, ₹2,00,000;
C08b ₹36,98,630.14, 2.10 %, 1.45 %, ₹4,98,630.14; C09 109.75, ₹17,000, ₹6,000, ₹12,000 / −0.70, 35 / 15, 90.75, 378 / 22, ₹1,800;
C09b $3 m → ₹5.19 cr, ₹3.74 cr. Every dated mention matches `bank_mapped.csv`:
- C08 N006 and N106b match the 2023-06, 2024-07, 2025-12 and 2026-12 rows (Dec 2025: long at 85, expiry at 81, 80, 87 and 85).
- C08b N016b, N072a and N087d match the 2026-06, 2026-12 and 2024-07 rows.
- C09 N041a and N048a match the 2023-12, 2024-07, 2025-12 and 2026-12 rows.
- C09b N017b matches the 2023-12 rows (7).

No digits appear in the spoken lines. The replaced lines (C08 N006, C09 N007, N067) lost nothing testable.

## Medium

**M1 · C07b N044b (and its cue): the "seven" exclusions are spoken as six.** The line says "Central and State government
buybacks or switches" as one item, so a listener counts six. F29 lists GoI and State Govt separately.
Fix: "…R-B-I's market purchases, Central government buybacks or switches, State government buybacks or switches, an
issuer…". Cue: "RBI OMO · GoI buyback-switch · State buyback-switch · issuer call · downgrade / default sale · resolution-plan sale · RBI-permitted".

**M2 · C07b N044c: gives away round Q2 (N100c–d).** "In an except question, the one that counts is usually the plain
sale for cash" is Q2's answer, said before Q2 is asked. Fix: end N044c at "…the bonds come back." and drop the second sentence
from the line and its cue.

**M3 · C09b N017a: the market-maker list is incomplete and has no fact row.** RBI (Credit Derivatives) Directions 2026
para 4.2.1(i) lists:
- (a) Scheduled Commercial Banks, **except Small Finance Banks, Payments Banks, Local Area Banks and Regional Rural Banks**;
- (b) Standalone Primary Dealers;
- (c) **NBFC-Upper Layer and NBFC-Middle Layer (incl. HFCs)**;
- (d) EXIM Bank, NABARD, NHB, SIDBI **and NaBFID**.

RBI and SEBI are not in the list. "Never make markets" is our inference, which is fine as spoken.
Fix: "…scheduled commercial banks other than small finance, payments, local area and regional rural banks; standalone primary
dealers; upper- and middle-layer N-B-F-Cs; and EXIM Bank, NABARD, N-H-B, SIDBI and NaBFID. R-B-I and S-E-B-I are not on the
list." Update the cue to match. Add a fact row F40 to `research/bfm/facts/C6.5_C09b.md` (S4 para 4.2.1(i)) and cite [F40] in the cues of N017a, N017b, N106a and N106b, not [S4].

**M4 · C09b N017b: the recall's option set hides a trap.** One Dec 2023 row gives the options as "RBI, SEBI, Commercial Bank,
NABARD", key NABARD. Under the rules a scheduled commercial bank also qualifies, so "set beside RBI and SEBI" misstates the
recall, and a learner meeting "commercial bank" as an option is not prepared for it. Fix: "December twenty twenty-three asked
this again and again. The key recalled was NABARD, set beside R-B-I and S-E-B-I. A scheduled commercial bank qualifies too, so
if both appear with an 'all of these' option, weigh it; a regulator is never the answer." Alternatively, keep the line and add a cue note
"recall key NABARD; SCBs also eligible (para 4.2.1(i)(a))".

**M5 · C09b N084b against case Deal D (N093c–e): the two contradict each other on first hearing.** N084b says "Hedges on the
capital account stay outside it". Deal D is South Bank hedging its own foreign-currency **borrowing**, a capital-account
liability, and the answer says it carries FERR. That answer is right per F31 (an AD's own hedges, AD buying FC), because the F32
capital-account exclusion is for user contracts. Fix:
- N084b: "A user's hedges on the capital account stay outside it…"
- N093e: after "which carries it" add "the capital-account exclusion is for users, not for the bank's own hedges."
- Cue N093e: add "D: AD own hedge (F31) · capital-account exclusion = users only".

## Low

**L1 · C07b N092a–h: the case splits the exam cards.** It sits between card three (N087–N092) and "Card four" (N093). Move
N092a–h to just before the round (after N100), as pq3 advised ("put a new case just before the round").

**L2 · C07b N092g: open positions are summed without a direction.** The NOP shorthand adds positions of the same side. Fix:
"…one hundred twenty crore long in the dealing room and eighty crore long in the branches."

**L3 · C08 N163f: "fetch less" is ambiguous.** The final rate 85.62 is above the deal-day spot of 85.40. Fix: "its dollars now
fetch less than the eighty-six ten it locked."

**L4 · C08b N087i–j: wrong citation, loose wording and an untaught statement.**
- The Tier-bond bar is F33, not F12.
- The rule covers Innovative Tier I / Tier II rupee bonds swapped into *floating* FC liabilities. Say "swapping their Tier one or Tier two rupee bonds into floating foreign-currency liabilities."
- "Reported to CCIL within thirty minutes" is never spoken in C08b (C09b N075a teaches it). Harmless as a true distractor, but better replaced with a C08b point (e.g. "a swap's notional never changes hands").

Cue: [F12, F33].

**L5 · C08b N087a statement one repeats existing checks.** "Notional exchanged" repeats the N015–N016 check and the case step
N082h–i. Swap statement one for an untested point, e.g. "the swap buyer receives fixed" (false: it pays fixed, N016a).

**L6 · C08b N072a–b: the insert splits a sum from its numbers.** It sits between N072 (the sum's setup) and N073 (its numbers).
Move N072a–b before N072.

**L7 · C09 N007 cue: the badge is out of date.** It still says "Tested Jun 2023–Dec 2025", but the line now covers Dec 2026.
Change it to "Jun 2023–Dec 2026".

**L8 · C09 N076b: the order is wrong.** N076b sits before N076a, whose "That's the importer's hedge" now points back at a trap
line. Put N076b after N076a.

**L9 · C09 N068c pre-answers case step four (N109i–j).** N068c gives the same forward-vs-put contrast as the step. Acceptable as
teaching, then application. Optional: change the step to a different strike (e.g. "fixed at eighty-eight") so the learner
still computes.

**L10 · C09b N106i–j (round Q5): statement one repeats an existing check.** It repeats the Schedule-vs-Confirmation check
(N057–N058, N103–N104). Replace it with an untested point, e.g. "FIMMDA accredits rupee-derivative brokers" (true, F19),
and adjust the answer.

**L11 · C09b N106e (round Q3) overlaps the N101–N102 exporter check.** Acceptable, since the other three options are new.
Optional: swap "an exporter selling dollars forward" for "a contract with R-B-I" (F32(f)).

## Other points checked, no change
- C07b: N030a, N059a, N071a and Q1–Q4 match F27, F30, F32 and F33.
- C08: Q4 (bond forwards: RRB cannot quote, T-Bills excluded, users non-retail only) matches F24 and N135–N138. Q2 (ETP = OTC; T+1 daily, T+2 final; last trading day) matches F10, F12, F22 and F23. Q3 IRF lots (₹2 lakh, 2,000 bonds) match F28.
- C08b: N072b (sell-buy = sell USD near, buy back far) is the market convention. N033a and N033b match F17 and F18. Q1 statements two and three match F11.
- C09: N051a matches F14. N067 and N068b match F19.
- C09b: N050a matches F18 and F19. N084a matches F33. Q2 matches F5 and F11. Q5 (FBIL publishes the USD-INR reference rate) is correct.
- Give-aways: none apart from M2 and L9.

## Fixes applied (2026-12-14)
- M1 C07b N044b: seven exclusions spoken as seven (Central and State buybacks/switches separate); card updated.
- M2 C07b N044c: give-away sentence dropped (line and cue).
- M3 C09b N017a: full list per Credit Derivatives Directions 2026 para 4.2.1(i); fact row F40 added; cues N017a/b, N106a/b cite F40.
- M4 C09b N017b: commercial banks qualify too; a regulator never does.
- M5 C09b N084b "a user's hedges"; N093e says the user exclusion is not the bank's own hedge.
- Low: C07b case moved just before the round (renumbered N100a–h; round N100i–p), "long" on both forex positions; C08 N163f wording; C08b Q5 cites F33 and "floating foreign-currency liabilities", N072a–b moved before N072; C09 N007 badge to Dec 2026, N076b after N076a. Repeated round items accepted.
