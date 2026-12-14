repo: CAIIB id: B14 rows: 63 covered_before: 34 partly_before: 18 missing_before: 8 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. MISMAPPED → Pillar 3 lesson — DF-1 to DF-18 disclosure tables belong to Basel III Pillar 3 Market Discipline.
2. PARTLY — LCR formula and inflow cap in N007–N008, N018a–N018b, N041–N043; missing full multi-step LCR case.
3. MISSING — Script only solves HQLA at 100% LCR (N014–N015), not reverse-solving at 110% LCR.
4. COVERED — HQLA Level 2A and Level 2B classes and rules covered in N021, N027–N028, N059.
5. COVERED — Level 2A 15% and Level 2B 50% haircuts covered in N027, N035–N036, N065–N066.
6. COVERED — Cash inflow, outflow, 75% cap, and net outflow covered in N007–N008, N018a–N018b, N041–N043.
7. COVERED — LCR inflow/outflow and net cash outflow covered in N007–N008, N018a–N018b, N041–N043.
8. COVERED — LCR formula (HQLA divided by 30-day net cash outflows) covered in N007–N008.
9. COVERED — HQLA features, levels, haircuts, and caps covered in N011–N013, N021–N031.
10. COVERED — LCR formula and HQLA structure covered in N007–N008, N021–N031.
11. PARTLY — LCR components in N007–N008 and N021–N031, but no end-to-end balance-sheet LCR calculation.
12. PARTLY — Level 2 cap in N029–N031 and outflows in N042–N043; missing combined HQLA-to-LCR case.
13. COVERED — Maximum 15% share of Level 2B assets in adjusted HQLA covered in N028, N034.
14. COVERED — HQLA calculation at 100% LCR and 550 crore net outflow covered in N014–N015.
15. COVERED — LCR, HQLA, and 2% MSF carve-out covered in N007–N008, N021–N024, N032–N033.
16. PARTLY — Basic checks in N014–N015, N018a–N018b, N042–N043; needs multi-step numerical case and typed drill.
17. COVERED — LCR and HQLA eligibility, levels, and caps covered in N007–N013, N021–N031.
18. COVERED — LCR formula over 30 calendar days covered in N007–N008.
19. PARTLY — Single outflow calculation in N042–N043; missing multi-item branch case with inflow cap.
20. PARTLY — Net cash outflow logic in N018a–N018b, N042–N043; missing full multi-bucket case study.
21. COVERED — LCR formula (HQLA divided by net cash outflows) covered in N007–N008.
22. MISMAPPED → Pillar 3 lesson — Pillar 3 DF-1 to DF-18 publishing frequencies belong to Market Discipline.
23. COVERED — LCR formula, HQLA stock, and 30-day net outflows covered in N007–N008, N029–N031, N042–N043.
24. COVERED — HQLA and LCR 30-day formula covered in N007–N008.
25. PARTLY — Inflow cap shown in N018a–N018b, N041–N043; missing full mismatch case derivation.
26. COVERED — LCR formula over 30 days covered in N007–N008.
27. COVERED — FALLCR 16% NDTL carve-out and conditions covered in N024–N025, N032–N034b, N053, N055–N056.
28. PARTLY — Level 2A 15% and Level 2B 50% in N027; standard 0% Level 1 haircut not explicitly stated.
29. PARTLY — LCR >= 100% in N007 and L2 haircuts in N027; missing 0% L1 baseline and worked LCR numerical.
30. MISSING — No worked LCR example using a 110% ratio; accelerated provisioning belongs to another lesson.
31. COVERED — FALLCR maximum tenure of up to 90 days covered in N055.
32. MISSING — Script only demonstrates 100% LCR (N014–N015), never 110% LCR.
33. COVERED — Meaning of FALLCR as an SLR carve-out for Level 1 HQLA covered in N024–N025, N034a–N034b, N053.
34. PARTLY — Level 2A 15% haircut in N027, N035–N036; standard 0% Level 1 haircut not contrasted with Apr 2026.
35. COVERED — FALLCR 16% limit, 90-day tenure, and repo + 200 bps covered in N024–N025, N053, N055–N056.
36. PARTLY — Level 2 cap worked in N029–N031, but no numerical applying 0%/15%/50% haircuts to raw holdings.
37. PARTLY — Level 1 items in N022, N026, but 0% baseline haircut not applied in a numerical step.
38. PARTLY — Level 2A 15% haircut stated in N027, but not applied numerically to derive eligible Level 2A.
39. PARTLY — Level 2B 50% haircut stated in N027, but not applied numerically to derive eligible Level 2B.
40. MISSING — Script never computes rupee HQLA shortfall when eligible HQLA falls below net cash outflows.
41. PARTLY — Ratio division appears in orphaned N064; missing percentage shortfall and full case derivation.
42. MISMAPPED → B15 — NSFR (ASF/RSF) calculation is taught in the next lesson B15 (per N070).
43. COVERED — BCBS stress scenarios (retail run-off, wholesale funding loss, downgrade outflows) covered in N009–N010.
44. MISSING — No reverse-HQLA numerical without options for LCR above 100% (110% of 550 crore).
45. COVERED — BCBS 30-day stress scenarios covered in N009–N010.
46. COVERED — Level 2A 15% and Level 2B 50% haircuts covered in N027, N035–N036, N065–N066.
47. PARTLY — HQLA cap worked in N029–N031, but no full HQLA-to-LCR case study.
48. COVERED — 30-day stress survival horizon for LCR HQLA covered in N006–N007, N018.
49. COVERED — Level 2B maximum 15% share of total HQLA covered in N028, N034.
50. COVERED — Level 2B 15% maximum cap covered in N028, N034.
51. COVERED — LCR as the 30-calendar-day liquidity ratio at >= 100% covered in N006–N007, N018.
52. COVERED — Level 2A 15% and Level 2B 50% haircuts covered in N027, N035–N036, N065–N066.
53. COVERED — HQLA Level 2A and Level 2B features and limits covered in N021, N027–N028, N059.
54. COVERED — Unencumbered requirement for HQLA covered in N011–N013, N016–N018.
55. COVERED — Direct LCR division (HQLA / net outflow >= 100%) covered in N007, N064.
56. COVERED — BCBS 30-day LCR stress scenarios covered in N009–N010.
57. MISSING — No worked reverse-HQLA calculation when LCR is 110% instead of 100%.
58. COVERED — LCR and HQLA formula covered in N007–N008, N014–N015.
59. COVERED — Level 2B 15% cap and combined Level 2 40% cap covered in N028, N034.
60. PARTLY — Components in N022–N028 and N038–N043, but no balance-sheet LCR derivation excluding mandatory CRR.
61. PARTLY — Level 2 haircuts in N027, but no multi-asset haircut sum, 0% L1 baseline, or covered-bond example.
62. MISSING — No reverse-HQLA numerical for LCR above 100% (110% of 550 crore).
63. MISSING — Significant currency 5% total-liabilities threshold for separate LCR reporting is not covered.

```
N008 + | The LCR formula and 30-day net cash outflow calculations have come up repeatedly in past exams, including December 2023, December 2024, June 2026, and December 2026.
N008 + | Watch how the examiner frames these: LCR numericals frequently appear without options, so you cannot guess from choices, and gross outflows or uncapped inflows are planted as traps.
N010 + | These BCBS stress scenarios have come up in past exams, including July 2024, usually as multi-statement or all-of-the-above questions where every shock applies together.
N015 + | Now watch what changes when a bank holds an LCR above 100 percent, such as 110 percent or 115 percent: you multiply 30-day net cash outflows by the LCR percentage to find the HQLA held.
N015 + | For example, if 30-day net cash outflows are 600 crore and the bank maintains 115 percent LCR, HQLA equals 600 times 1.15, which is 690 crore.
N015 + | In the opposite case, if eligible HQLA is smaller than 30-day net cash outflows, the bank has an HQLA shortfall equal to net cash outflows minus eligible HQLA, and a percentage shortfall equal to 100 percent minus its LCR.
N015 + | For instance, 570 crore of eligible HQLA against 600 crore of net cash outflows gives an LCR of 95 percent, which is a 30 crore or 5 percentage-point shortfall.
N025 + | FALLCR's meaning, its 16 percent NDTL ceiling, and its 90-day tenure have come up in past exams, including June 2026.
N025 + | In NOT or incorrect-statement questions on FALLCR, watch for distractors that describe it as a separate borrowing facility outside SLR or swap the 16 percent FALLCR share with the 2 percent MSF carve-out.
N027 + | HQLA haircuts and the 15 percent Level 2B cap have come up in past exams, including December 2023 and June 2026, often as without-options fill-in-the-blanks.
N027 + | Under the standard Basel Three haircut table, Level 1 assets like cash, excess CRR, and SDF carry a 0 percent haircut, Level 2A assets including AA-minus corporate bonds and covered bonds carry a 15 percent haircut, and Level 2B assets carry a 50 percent haircut. [FACT?]
N027 + | Keep both rules clear for exam day: standard haircut questions apply 0 percent, 15 percent, and 50 percent, while from 1 April 2026 government securities inside Level 1 also absorb RBI's LAF and MSF margin haircuts.
N028 + | Watch this classic swap trap: never confuse Level 2B's 15 percent maximum share in total HQLA with Level 2B's 50 percent haircut or Level 2A's 15 percent haircut.
N043 | Outflows equal seventy-five crore plus one hundred crore, or one hundred and seventy-five crore; subtracting one hundred and twenty crore inflows, which is below the one hundred and thirty-one point two five crore cap, leaves fifty-five crore net outflows.
N047b + | Let's work a complete balance-sheet branch case in today's exam style, where you derive HQLA, outflows, inflows, LCR, and any shortfall yourself. Horizon Bank holds 1,000 crore cash, 2,500 crore mandatory CRR, 600 crore excess CRR, 2,400 crore excess SLR already adjusted for margin haircuts, 2,000 crore of AA-minus Level 2A corporate bonds, and 600 crore of A-plus Level 2B bonds. Step one: calculate total eligible HQLA after haircuts and caps. [hold 8s]
N047b + | Exclude the 2,500 crore mandatory CRR completely. For Level 1, press 1,000 plus 600 plus 2,400 equals 4,000 crore at 0 percent haircut. For Level 2A, press 2,000 times 85 percent equals 1,700 crore after the 15 percent haircut. For Level 2B, press 600 times 50 percent equals 300 crore. Total Level 2 is 1,700 plus 300 equals 2,000 crore, which is safely below two-thirds of 4,000 crore, and Level 2B at 300 crore is below 15 percent of 6,000 crore, so total eligible HQLA is 6,000 crore.
N047b + | Step two: Horizon Bank has 40,000 crore of IMB-enabled stable retail deposits, 40,000 crore of IMB-enabled less stable retail deposits, 10,000 crore of unsecured deposits from non-financial trusts, 13,000 crore of maturing unsecured wholesale funding at 100 percent run-off, and 19,500 crore of performing 30-day inflows. Calculate gross outflows and 30-day net cash outflows under the 1 April 2026 rules. [hold 8s]
N047b + | Compute each outflow bucket: 40,000 times 7.5 percent equals 3,000 crore; 40,000 times 12.5 percent equals 5,000 crore; 10,000 times 40 percent equals 4,000 crore; plus 13,000 crore wholesale outflow. Adding 3,000 plus 5,000 plus 4,000 plus 13,000 equals 25,000 crore gross outflows.
N047b + | Now check the 75 percent inflow cap: press 25,000 times 75 percent equals 18,750 crore. Since expected inflows of 19,500 crore exceed 18,750 crore, cap inflows at 18,750 crore. Press 25,000 minus 18,750 equals 6,250 crore net cash outflows.
N047b + | Step three: calculate Horizon Bank's LCR percentage and its rupee HQLA shortfall to reach 100 percent. [hold 6s]
N047b + | Press 6,000 divided by 6,250 times 100 equals 96 percent LCR. For the shortfall, press 6,250 minus 6,000 equals a 250 crore HQLA shortfall, or 4 percentage points below the 100 percent floor.
N051 | However, the bank must immediately report the breach to RBI's Department of Supervision with a restoration plan, and disclose LCR quarterly as well as in its annual financial statements. [FACT?]
N060 + | Beyond rupee LCR, banks must also monitor and report LCR separately for every significant foreign currency. [FACT?]
N060 + | A foreign currency counts as significant when aggregate liabilities in that currency equal 5 percent or more of the bank's total liabilities; for example, if total liabilities are 1,00,000 crore and US dollar liabilities reach 5,000 crore, the bank must track a separate US dollar LCR. [FACT?]
N062f + | Before we close, let's run a seven-question past-exam round with fresh numbers and mixed formats. Question one, without options: a bank maintains an LCR of 120 percent with 30-day net cash outflows of 450 crore; type the HQLA held in crore. [hold 6s]
N062f + | Answer: 540 crore, because 450 times 120 percent equals 540 crore.
N062f + | Question two, statement check: which statements about Basel Three LCR are correct? Statement one, the stress horizon is 30 calendar days; statement two, it blends bank-specific and market-wide shocks; statement three, government bonds already pledged under repo qualify as Level 1 HQLA. [hold 6s]
N062f + | Answer: only statements one and two are correct, because pledged securities are encumbered and never qualify as HQLA.
N062f + | Question three, negative polarity: which statement about FALLCR is NOT true? A, it allows a 16 percent NDTL carve-out from mandatory SLR; B, it can be availed for up to 90 days; C, it is a separate borrowing window outside SLR; D, it is priced at LAF repo rate plus 200 basis points. [hold 6s]
N062f + | Answer: C is not true, because FALLCR is an SLR carve-out counted inside Level 1 HQLA, not a standalone window outside SLR.
N062f + | Question four, without options: Level 2B assets cannot exceed what maximum percentage of total adjusted HQLA? [hold 5s]
N062f + | Answer: 15 percent; do not confuse this cap with the 50 percent haircut on Level 2B assets.
N062f + | Question five, mini-case: a bank holds 3,200 crore of Level 1 cash and excess CRR, 1,200 crore of Level 2A bonds, and 400 crore of Level 2B bonds, with 30-day net cash outflows of 4,000 crore; calculate its LCR percentage. [hold 8s]
N062f + | Answer: 110.5 percent; eligible HQLA is 3,200 plus 1,020 after the 15 percent haircut plus 200 after the 50 percent haircut, totalling 4,420 crore, and 4,420 divided by 4,000 times 100 equals 110.5 percent.
N062f + | Question six, April 2026 run-off check: a bank holds 500 crore of IMB-enabled less stable retail deposits and 300 crore of unsecured deposits from a non-financial partnership firm; calculate the combined 30-day cash outflow. [hold 7s]
N062f + | Answer: 182.5 crore; 500 times 12.5 percent equals 62.5 crore, plus 300 times 40 percent equals 120 crore, totalling 182.5 crore.
N062f + | Question seven: a bank with 80,000 crore in total liabilities holds 4,400 crore in Euro-denominated liabilities; must it monitor a separate Euro LCR, and what is the threshold? [hold 6s]
N062f + | Answer: yes, because 4,400 divided by 80,000 times 100 equals 5.5 percent, which meets the 5 percent significant-currency threshold. [FACT?]
N064 | DELETE
N065 | DELETE
N066 | DELETE
N067 | DELETE
N068 | DELETE
```

## Facts to add

- Standard Basel III HQLA haircut baseline: Level 1 assets (cash, excess CRR, SDF) carry a 0% haircut, and covered bonds qualify under Level 2A at a 15% haircut (added after N027 because `B14_facts.md` has no fact sheet).
- RBI LCR disclosure frequency: banks must disclose LCR quarterly (under Pillar 3 LCR disclosure standards) as well as in annual financial statements (updated in N051 because `B14_facts.md` has no fact sheet).
- Significant currency LCR threshold: a foreign currency is considered significant when aggregate liabilities denominated in that currency equal 5% or more of the bank's total liabilities, requiring separate LCR monitoring/reporting (added after N060 and in Q7 after N062f because `B14_facts.md` has no fact sheet).

## Facts to check

- `B14_lines.txt` N043 says "seventy-five rupees plus one hundred rupees, or one hundred and seventy-five crore" — unit slip ("rupees" instead of "crore"); fixed in the edit above.
- `B14_lines.txt` N051 says "disclose LCR annually", whereas RBI Basel III LCR Disclosure Standards require quarterly LCR disclosure alongside annual financial statement disclosures; updated in N051 and flagged `[FACT?]` for verification.
- `B14_lines.txt` is missing line `N063`, leaving `N064` as an orphaned answer ("Inflows cap at seven hundred and fifty crore...") with no preceding question; replaced the old N064–N068 mini-quiz with the structured 7-question past-exam round after `N062f`.
- `B14_recalls.csv` Rows 44 and 62 note that the recall video speaker/caption misreads 110% of Rs 550 crore as Rs 65 crore instead of Rs 605 crore; mathematically 1.10 × 550 = 605 crore.

## Numbers checked

- Reverse HQLA example (after N015):
  - Check 1: 600 × 1.15 = 690 crore.
  - Check 2: 600 + (600 × 0.15) = 600 + 90 = 690 crore. Verified.
- Shortfall example (after N015):
  - Check 1: 570 / 600 × 100 = 95%; shortfall = 600 − 570 = 30 crore; 100% − 95% = 5 percentage points.
  - Check 2: 0.95 × 600 = 570; 570 + 30 = 600. Verified.
- Horizon Bank Branch Case (after N047b):
  - Level 1 HQLA: 1,000 + 600 + 2,400 = 4,000 crore (mandatory CRR 2,500 excluded). Check 2: 1,600 + 2,400 = 4,000. Verified.
  - Level 2A eligible: 2,000 × (1 − 0.15) = 2,000 × 0.85 = 1,700 crore. Check 2: 2,000 − 300 = 1,700. Verified.
  - Level 2B eligible: 600 × (1 − 0.50) = 300 crore. Check 2: 600 / 2 = 300. Verified.
  - Caps check: Level 2 total = 1,700 + 300 = 2,000 crore <= (2/3) × 4,000 = 2,666.67 crore (passes 40% cap). Total HQLA = 4,000 + 2,000 = 6,000 crore. Level 2B cap = 15% × 6,000 = 900 crore; actual 300 <= 900 (passes 15% cap). Verified.
  - Gross outflows: (40,000 × 0.075) + (40,000 × 0.125) + (10,000 × 0.40) + 13,000 = 3,000 + 5,000 + 4,000 + 13,000 = 25,000 crore. Check 2: 8,000 + 4,000 = 12,000; 12,000 + 13,000 = 25,000. Verified.
  - Inflow cap & net outflows: 25,000 × 0.75 = 18,750 crore (< 19,500 expected inflows, so cap applies). Net cash outflows = 25,000 − 18,750 = 6,250 crore. Check 2: 25,000 × 0.25 = 6,250. Verified.
  - LCR & shortfall: 6,000 / 6,250 × 100 = 96%. Check 2: 0.96 × 6,250 = 6,000. Shortfall = 6,250 − 6,000 = 250 crore (100% − 96% = 4 percentage points). Verified.
- Significant currency example (after N060):
  - Check 1: 5,000 / 1,00,000 × 100 = 5%.
  - Check 2: 1,00,000 × 0.05 = 5,000. Verified.
- Past-Exam Round Q1 (after N062f):
  - Check 1: 450 × 1.20 = 540 crore.
  - Check 2: 450 + 90 = 540 crore. Verified.
- Past-Exam Round Q5 (after N062f):
  - Level 1 = 3,200; Level 2A = 1,200 × 0.85 = 1,020 (check: 1,200 − 180 = 1,020); Level 2B = 400 × 0.50 = 200.
  - Caps check: Level 2 = 1,020 + 200 = 1,220 <= (2/3) × 3,200 = 2,133.33 (OK). Total HQLA = 3,200 + 1,220 = 4,420 crore. Level 2B cap = 15% × 4,420 = 663 >= 200 (OK).
  - LCR = 4,420 / 4,000 × 100 = 110.5%. Check 2: 1.105 × 4,000 = 4,420. Verified.
- Past-Exam Round Q6 (after N062f):
  - Check 1: (500 × 0.125) + (300 × 0.40) = 62.5 + 120 = 182.5 crore.
  - Check 2: 500 / 8 = 62.5; 300 × 0.4 = 120; 62.5 + 120 = 182.5. Verified.
- Past-Exam Round Q7 (after N062f):
  - Check 1: 4,400 / 80,000 × 100 = 5.5% (>= 5%).
  - Check 2: 80,000 × 0.055 = 4,400. Verified.
