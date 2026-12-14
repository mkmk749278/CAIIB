# Content review: pastq7 (C04, C04b, C05, C06, C07)

Diff reviewed: `git diff 88c5df4 f803a3c` on the five `script_class.md` files. Checked against the fact sheets
(C4.1_C04, C4.3_C04b, C2.3-C5.3_C05, C5.3_C06, C5.1-C5.3_C07, C1.4-C5.1_C01b) and `bank_mapped.csv`. Every case and
round sum was worked out again (Python), and all of them are correct.

**Verdict: ADOPT WITH FIXES** (0 High, 6 Medium, 14 Low)

## Checked and fine (no action)
- Sums: C04 case 2 (55,000; 1,650 / 1,485 / 9,900; ₹63,356.16 + ₹1,54,109.59 = ₹2,17,465.75), round Q3 ₹60 cr, Q4 9.75 / 11.75 %.
  C04b DvP-III case (₹90 cr FV, ₹87.60 cr), RTGS compensation ₹3,200. C05 semi-annual YTM 9.52 %, Meera case (8.27 %,
  9.19 %, 0.90 → 98.90, ₹9.89 cr with ₹9 lakh BPI to P&L per F31), CY 6.67 %, dirty 104.00. C06 half-yearly case (PVs 3.88 /
  3.77 / 3.66 / 92.40 = 103.72; Σ 392.02; D 3.78 half-years = 1.89 y; MD 1.83, trap 1.78; BPV ≈ ₹9,515; ₹3.8 lakh at 40 bps),
  round answers 1,800 / 4 / 0.38 / +1.25 % / 4. C07 desk case (₹2.40 lakh, 50 bps, NOOP 140 within 160, ₹12.60 cr, gaps
  1,400 within 4,000), round 200 / ₹18 cr / 25 bps / 600.
- Base dates: 1–15 Mar from 15 Feb, 16–31 Mar from the last day of Feb, 1–15 Jan 2027 from 15 Dec 2026, 16–31 Jan from 31 Dec
  2026 (F19). Infra-bond lower-of rule (F14), IBU exempt from both (F10), refinance out (F8), NCB 5 / 10 % (C05 F17),
  strip from AFS / FVTPL with no P&L (F8), older 5–40 y tenor (F3), Clearcorp a wholly owned CCIL subsidiary with six
  platforms (F22), DvP I / II / III (F23), PSS Act s.4 / s.34 (taught at C04b N083), NOOP shorthand and the 25 % cap (C07 F8),
  AGL 6× and the PV01 / VaR option (F9), 9 % charge (C01b N067), Mid-Office reporting to ALCO independently and RMC / ALCO roles (C07 F3, F5).
- Dated mentions that match `bank_mapped.csv`: C04 N021b, N023b, N050a (Jun 2026 repo distractor), N054a. C04b N014b, N015b, N054a,
  N064a (2019-06, 2023-06). C05 N007 spoken, N016a, N016c, N025a. C06 N027c, N061a. C07 N070a, N094b, N102c, N106a, N129a.
- IDRBT: IDRBT's own site says RTGS and NEFT were developed at IDRBT on INFINET / SFMS (https://www.idrbt.ac.in/about-idrbt).
  So the recall answer has a primary-ish source, and the wording "RBI owns and operates" is safe. Add that source to C04b F15.
- Nothing testable was lost. Every replaced line (C04 N041, C04b N054 / N064 / N098, C05 N007 / N015 / N016 / N048 / N103,
  C06 N006) keeps or widens what it taught before.

## Findings

**M1 · C04b N014b (with N016 and N098g–h) · give-away.** N014b says "day-end net … is NEFT's style". That answers the
N016 pause ("Does NEFT settle each transfer individually? Most guess yes") two lines before it is asked. N014b also gives the
full answer to round Q1 (N098g–h), which then becomes a pure repeat.
Fix: N014b → "In July twenty twenty-four this came as a three-statement question, and one false statement tried to give
R-T-G-S a day-end net settlement. Gross means one by one, all day." Cue: drop "(that is NEFT)". Rebuild round Q1 so it does
not repeat the recall. For example: "One: R-T-G-S runs round the clock since December twenty twenty. Two: N-E-F-T settles each
transfer individually. Three: R-T-G-S has a minimum of two lakh and no ceiling." → "One and three."

**M2 · C04b N015a · contradicts fact sheet F35.** F35's exam rule is: "if a question says 'fully activated', that is the date it
wants" (October 2004). N015a tells learners to "go by the March date" and its card marks October with a cross.
Fix: N015a → "Watch the wording. R-T-G-S went live on twenty-six March two thousand four, with customer transfers from
twenty-nine April. Some study material says fully activated in October two thousand four; if a question says fully activated,
that is the date it wants." Card: "Went live 26 Mar 2004 ✓ · 'fully activated' → Oct 2004 (book date)".

**M3 · C04 N046b · the Friday wording is still in current papers.** The 2026-12 recalls (Shift 1 cases) still give "2nd
preceding Friday NDTL" as the expected answer and use old-style fortnight dates ("new fortnight starting 29 April"). Marking
it ✗ could cost a mark when it is the only option that fits.
Fix: N046b → "One wording trap. Many questions, even recent ones, still say 'the second preceding Friday'. That was the
reporting day under the old Saturday-to-Friday fortnight; the idea is the same one-fortnight lag. Today the base is the last
day of the second preceding fortnight; if the options carry only the Friday wording, that is the one they want." Card: "'Second
preceding Friday' = old wording, same lag · today: last day of 2nd preceding fortnight".

**M4 · C04 N096d · the case data can be read two ways.** "Liabilities total ₹63,000 crore … inter-bank assets exceed
inter-bank liabilities by ₹500 crore". If the 63,000 includes the gross inter-bank liabilities, they must also come out (net
inter-bank is an asset), and that figure is not given. The ₹55,000 answer holds only if the 63,000 excludes them.
Fix: "…liabilities to others total ₹63,000 crore, inter-bank items kept aside…". Cue: "Liabilities to others ₹63,000 cr".

**M5 · C06 N006 · claim too strong.** "Duration or BPV has come up in every exam cycle we know of, from February 2022 to
December 2026." The bank has big 2023-12 (405 rows) and 2024-12 (148 rows) cycles with no C06 row. The count is 7 of the 9
cycles in that span. The cue also still lists the old set.
Fix: "…has come up in seven of the nine exam cycles we know of, from February twenty twenty-two to December twenty
twenty-six, often as a case study." Cue: "Recalled: Feb 2022 · Jun 2023 (5-mark) · Jul 2024 · Jun 2025 · Dec 2025 · Jun 2026
(cases) · Dec 2026".

**M6 · C07 N102b, N190k, N195i–j · the AGL rule "added by size, ignoring sign" has no source in the fact sheet.** F9 (RMIB Annex I
Part B) gives the 6× ceiling and the PV01 / VaR option but not how the gaps are added. A web check found no RBI text either
way. Three spoken lines and two sums depend on it.
Fix: before voicing, read RMIB Annex I Part B and RBI's Internal Control Guidelines for forex 2011 (gap / AGL definition), and
add the paragraph to F9. If the text does not say "irrespective of sign", reword N102b to "the gap limit caps the total of all
the gaps, longs and shorts alike" and keep the sums only if the source supports them.

**L1 · C04 N096k, N096m · digits read aloud.** "Key 250000000…" and "500000000…" will be read as "two hundred fifty
million". Say "Key twenty-five crore, that is two five and seven zeros…" or put the key string in the cue only ("Key
twenty-five crore times 9.25%, divided by 365"). The same problem is in the older N096.

**L2 · C04 N096a · bank name.** "Deccan Commercial Bank" was flagged earlier as a clash (D01 review). Rename it, for example
"Godavari Bank".

**L3 · C04 N098b, N098l · round repeats lines taught minutes earlier.** Q1 statements 1–2 restate N023a / N021a, and Q6
restates N081a. Not fatal. Better: change Q6 to the SLR-cut direction ("SLR cut by 1 %: what happens to funds for loans?") so
it practises N081b.

**L4 · C04b N015b · "You will meet it in a minute".** IDRBT comes a chapter later (N041). Change it to "You will meet it in the
next chapter." Add the IDRBT source to F15.

**L5 · C04b N064 · cue mismatch.** Spoken "six platforms" includes NDS-CALL, but the card lists five. Add "NDS-CALL (call /
notice / term)" to the card.

**L6 · C04b N064a · "through Clearcorp".** FX-CLEAR was a CCIL launch of 2003. Reword: "C-C-I-L; Clearcorp, its subsidiary,
runs it today." Card to match.

**L7 · C04b N098 / N099 · cue left behind.** N098 still carries "2 S: blank mind-map branch with 4 empty boxes", which now
shows before the case. Move it to N099.

**L8 · C04b N098i–j · round Q2 repeats N015b and N041a.** Accept it, or swap for a question not yet asked (for example "Who
runs INFINET and SFMS today?" → IFTAS).

**L9 · C05 N007 · cue not updated.** The card still says "yield curve (Jul 2024) · bond & yield (Jun 2025) · Dec 2025 paper: 8
Qs…". Make it match the spoken line: "Dec 2023 bond cases · Jul 2024 current-yield sums · Jun / Dec 2026 T-Bills, G-secs,
STRIPS".

**L10 · C05 N108k–l · oil and fertiliser bonds as non-SLR are not in the fact sheet.** Add a source row to F14 (RBI: special
securities issued to oil marketing / fertiliser companies are not SLR-eligible) before voicing.

**L11 · C05 N108q–t, N109 · round repeats.** Q4 restates N016b and Q5 restates N025a. The Meera case (N108f, N108h) also
shows YTM > coupon and 30/360 just before the N109 close check. That check is recall, so this is acceptable; optionally move
the case after N109.

**L12 · C06 N083i · rounding.** The market value is ₹5.186 cr, so say "about five crore nineteen lakh".

**L13 · C06 N083n–o, N083r–s · round repeats checks.** Statements 1–2 of Q3 repeat the N029 / N030a pause checks. Q5
(divide by 1 + y/2) rehearses the N084 close check right after it. Optional: replace Q3 statement 2 with "Duration falls as
yield rises" (true) and keep the rest.

**L14 · C07 flow.** (a) N106a interrupts N106 → N107 ("So before he leaves…"): move N106a after N107. (b) N102c sits between the
gap lines and N103 "These are RBI's outer ceilings", which makes "These" unclear: move N102c after N103a. (c) N070a "Papers
give the book size and modified duration…" goes beyond the recall row (it says only "5-mark stop-loss case"). Reword: "If a
paper gives the book size and modified duration, find the B-P-V first, then the trigger."

## Fixes applied (2026-12-14)
- M1 C04b N014b: no longer names the false statement before the NEFT pause; round Q1 now framed as the July 2024 question.
- M2 C04b N015a: "began" = 26 Mar 2004, "fully activated" (IIBF book) = Oct 2004, per F35.
- M3 C04 N046b: "second preceding Friday" taught as old wording for the same one-fortnight lag; pick it if it is the only fit.
- M4 C04 N096d: "liabilities to others, inter-bank items kept aside".
- M5 C06 N006 and cue: seven of the last nine recalled cycles.
- M6 C07: the sign-free aggregate-gap rule had no source, so it was removed: N102b deleted, case step five (N190j–k) and round Q5 (N195i–j) dropped, N190a no longer states a gap limit, round intro "four questions".
- Low: C04 N096k/m digit strings spoken as crore; C04b N064a "launched by CCIL, run by Clearcorp"; C04b N015b "next chapter"; IDRBT source note added to the C04b fact sheet; C06 N083i "five crore nineteen lakh"; C07 N070a softened, N102c moved after N103a, N106a moved after N107. Repeated round items accepted (reviewer: acceptable). C05 oil/fertiliser bonds non-SLR: stated in C05 N030 already (F14 cites the CRR/SLR Directions' SLR list); kept.
