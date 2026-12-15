# Content review · pastq B3 · B09, B09b, B10, B11, B11b
Reviewer: independent agent, 2026-12-14. Rules as at 31 Dec 2026. Scripts not edited.
Checked: every fact against the fact sheets and, where the risk was real, the primary text: the RBI Fraud Risk MD 2024 (paras 3.3.4 with fn 11, 4.1.3, 4.1.5), the Securitisation of Standard Assets MD 2021 (cls. 6, 12–15, 25–27, 55) and the RMIBD (NOOPL 25 % / AGL 6× total capital, Tier I + II: confirmed). I also recomputed every sum on a basic calculator and checked every past-exam mention against `research/bfm/recalls/bank_mapped.csv`. I checked the homework chain from B08 to B12, and coverage.

**Numericals: all correct.** Recomputed: B09 N066, N071, N073d–h, Q5, Q6 · B09b N045b, N049–N061, N066b–l (40 lakh, mean 1, var 4, σ 2 %, 1,86,400, ×5 = 9.32 lakh), N076–N078, round Q1–Q3, Q7 · B10 N065–N072, N073e–p (0.32 + 0.16 + 0.15 = 0.63), N080, Z = 2.61, round Q1, Q5 · B11 Z 1.565, N066, N077d–j (1,850 ÷ 7,000 = 26.43 %), Q3, Q6 · B11b N010e, N034–N037, N037d–k, round Q1, Q2, Q6.
**Homework chain: correct.** B08 → B09 (60,000 cr; 60 %) → B09b (8,000 × 25 % = 2,000 < 2,200) → B10 (1.165 / 2.33 cr) → B11 (Z 1.565, Distress) → B11b (21 %, Board up to 25 %) → B12 N002–N003 (table).
**Past-exam mentions: all match `bank_mapped.csv`**, except B09 N047a, which overstates its row (B09 L2).

---

## B09 · Market risk organised and controlled: ADOPT WITH FIXES (0 H / 5 M / 6 L)

**M1 · N016, N016a, N113d (statement 2), N112–N113.** The script says "interest rate and equity cover the trading book" as if interest-rate risk existed only there. The source (MR26 para 26; CA para 199) is about the **market-risk capital charge**, not where the risk lives: interest-rate risk in the banking book is IRRBB.
Fix N016: "No. For the market-risk capital charge, interest rate and equity risk are counted in the trading book, while foreign exchange and commodity risk are counted across both books." Delete N016a: it repeats N016 almost word for word.

**M2 · N028.** "They align the trading book to HFT" suggests this is new. The course decision is that the trading book for capital has been HFT only since 1 April 2024.
Fix: "The trading book stays the Held for Trading book, as it has been since April twenty twenty-four; the new part is the Simplified Standardised Approach. Still no internal VaR models for capital."

**M3 · N072, N073i–j (also N113n).** "Limits cannot be shifted between desks" and "can never be shifted" go beyond the source. GNMR02 para 2.6 and ICG11 para 3.3 say limits "may not be arbitrarily reallocated", and banks set ratification procedures.
Fix N072: "A desk can't quietly borrow another desk's unused limit; any change needs the approving authority, and every breach is escalated promptly to senior management for ratification and clean-up."
Fix N073j: "No. A dealer can't move limits on his own say-so to hide a breach; the excess is escalated promptly to senior management for ratification and elimination."

**M4 · Plain words and voice forms.**
- These short forms are never expanded: NOOPL and AGL at first use (N064; AGL is spelt out only at N073e), FVTPL (N018), NPI (N026), PVBP (N068), ALCO (N037).
- `say_it_right` leaves "V-a-R" (N061, N118) as letters with a lower-case a, while other lines write "VaR".
Fixes:
- N064: "The Board fixes the Net Overnight Open Position Limit, NOOPL, at most twenty-five per cent of total capital, and the Aggregate Gap Limit, AGL, at most six times total capital, and tells RBI."
- N018: add "…inside FVTPL, fair value through profit and loss."
- N026: "…as a non-performing investment, an NPI…"
- N068: "…PVBP, the price value of one basis point…"
- N037: "…ALCO, the Asset Liability Committee…"
- Write "VaR" in N061, N118 and N117 ("NOOPL", not "N-O-O-P-L").

**M5 · Round and mixed checks repeat what was just taught.** Mix 3 (N112) and round Q2 statement 2 both test "FX and commodity span both books" back to back.
Fix N113d statement 2: "Statement two: stop-loss limits are optional for held-for-trading books." The answer stays "one and three only". N113e becomes: "Statements one and three only. Stop-loss limits are mandatory for every marked-to-market trading book."

**L1 · N046, N113n.** "Two-week continuous leave" comes from ICG11 paras 1.8–1.9 by the fact sheet. Confirm the wording in the 2011 text before lock; if it says only "mandatory leave", say "a spell of compulsory leave" in both lines.

**L2 · N047a.** The bank row (2023-06) is "Three-mark question set on Market Risk and Treasury Operations"; it says nothing about the front, middle and back office split.
Fix: "Market risk and treasury operations came up as a three-mark set in June twenty twenty-three."

**L3 · N027.** "RBI's the twenty-first of September, twenty twenty-six Market Risk Capital Directions" reads badly aloud.
Fix: "One issued, coming update: RBI's Market Risk Directions, issued on the twenty-first of September twenty twenty-six, take effect on the first of April twenty twenty-seven."

**L4 · Cue tags.** The fact-sheet ids are shifted by one: the definition row is tagged F2 but the script cites F1, and the last row has no id. Repair the ids in `B4.1-B4.5_B09.md` so the cue tags point to the right rows.

**L5 · Sameness and cue anchors.**
- Four check openers use the template slot "Two … on the … First." (N029, N054, N080, N103); `sameness.py` will flag them.
- Several cue anchors are not in the spoken text: N007 "sets, monitors, limits, and hedges", N029 "Three seconds", N033 "One thing to remember", N084 and N107 "Remember", N108 "annually?".
- Fix: re-anchor each cue to a word that is spoken, and vary the openers.

**L6 · Header.** The header is stale (c1, "12–15 min" and a length estimate, both against the no-length rule). Update it at lock.

---

## B09b · VaR, back-testing, stress tests: ADOPT WITH FIXES (1 H / 3 M / 4 L)

**H1 · Lines 146–156 are broken.**
- N026's cue is split ("[F15" then "]" on its own line).
- "N027 · Variance–covariance…" sits tab-indented inside the cue.
- N026a repeats it.
- An orphan cue ("1 Parametric: formula with σ & ρ") follows.
`voice_blocks.py` will drop N027 or read the same line twice. Fix to:
```
N026 · Three methods calculate VaR: variance–covariance, historical simulation, and Monte Carlo simulation.
> 1 C: 3-column card "1 Variance–Covariance | 2 Historical | 3 Monte Carlo" [F15]

N027 · Variance–covariance, or parametric VaR, plugs volatilities and correlations into a formula.
> 1 N: "1 Parametric: formula with σ & ρ" [F16]
```
Delete N026a.

**M1 · N021a–N021d and round Q4 (N105g–h).** Mid-Office duties are B09's topic (B09 N042, N047b). N021a also contradicts B09: it says the Mid-Office reports "directly to the Chief Risk Officer", while B09 N042 says it reports to ALCO, independent of treasury. It also uses "NOOP" and "AGL" without expansion.
Fix: replace N021a–b with one recall line: "Remember Farhan's Mid-Office from last class: it values the book daily, watches VaR, open-position, gap and stop-loss limits, runs stress tests, and reports on the risk side, outside the treasury chain, to the Chief Risk Officer and ALCO." Keep N021c (Dec 2026 matches the bank) and N021d. Make B09 N042 match: "…reports to ALCO and the risk function, independent of treasury."

**M2 · Voice forms and short forms.**
- "V-a-R" (N004, N034, N038, N040, N041, N051–N052, N062, N067, N069, N081, N083, N105–N114) sits beside "VaR" elsewhere; `say_it_right` does not change "V-a-R". Write "VaR" everywhere.
- N038: "R-B-I's" → "RBI's".
- Expand these at first use:
  - N094: "FRTB, the Basel Committee's Fundamental Review of the Trading Book".
  - N105i: "BCBS" → "the Basel Committee's".

**M3 · N004.** The script says "VaR sums came up in six of the last seven exam cycles". The bank shows VaR numericals in four cycles (Dec 2023, Dec 2025, Jun 2026, Dec 2026). The plan's "6/7" counts all market-risk VaR or stop-loss questions.
Fix: "VaR questions, theory and sums, came up in almost every recent exam cycle. By the end you'll solve four kinds of VaR sum on a basic calculator, and say what VaR misses."

**L1 · N092.** In Basel's 1996 back-testing framework, red adds plus one automatically and the supervisor investigates and may require the model to be fixed; it does not automatically disallow it.
Fix: "Red is ten or more: an automatic plus one lifts the multiplier from three to four, and the supervisor investigates; a model that stays red can be stopped."

**L2 · Round items repeat taught traps.** Q5 statement Two repeats N019d, Q6 repeats N033b, and Q7 repeats N077 (ρ = 0, which N084 also recalls).
Fix Q7: "Seven: two desks have standalone VaRs of six crore and eight crore with correlation minus one. Find the combined VaR." Answer: "Two crore: at minus one, the VaRs offset, eight minus six."

**L3 · Spelling and key presses.** "percent" (N015 and others) and "per cent" (B09) are mixed; use one form. N066j "Press forty lakh" should give the keys: "Press four zero zero zero zero zero zero…".

**L4 · Coverage ledger.** B4.3 lists "B09;B03" and C5.3 lists "B09;C06"; add B09b to both rows.

---

## B10 · Credit risk measured: ADOPT WITH FIXES (1 H / 3 M / 2 L)

**H1 · Coverage gap: Altman horizon, number of ratios and scope are never taught.** These points were asked in 2023-06 (five rows: "predicts bankruptcy within how many months", "number of ratios"), 2024-12 (four rows, incl. the multi-statement "12-month forecast, 5 ratios, subjective measure, designed for individual borrowers") and 2026-12. Fact sheet B10 row 69 (ALT00): distress means high bankruptcy risk within one to two years.
Add after N091: "N091a · It uses five ratios, and it is an objective, statistical score for companies, not individuals. In Altman's own test it flagged failing firms with about ninety-five per cent accuracy one year before failure, and about seventy-two per cent two years before."
Add a check in place of round Q2 (see M2): "How many ratios does the Zed-score use, and is it built for individual borrowers?" Answer: "Five ratios, and no; it scores companies." Coaching keys say "12 months"; teach the paper's one-to-two-year figures and flag the key in the cue.

**M1 · N109 repeats round Q6 (N108k–l) seconds later** ("Does bank capital cover expected loss?").
Fix N109: "Now mix them, the exam way. One. A borrower's recovery rate is eighty per cent. What L-G-D goes into the formula?" N110 starts: "Twenty per cent. Two: who sets prudential limits…".

**M2 · Round items repeat the lesson almost word for word.** Q4 (N108g) is N017a–b (forty vs forty-five days late); Q2 (N108c) is the N086b trap.
Fix: replace Q4 with the H1 Altman item, and keep Q2.

**M3 · Plain words.** Expand at first use:
- N045: "D-S-C-R, the debt service coverage ratio".
- N096: "E-B-I-T, earnings before interest and tax".
- N076: "R-A-R-O-C, risk-adjusted return on capital". Keep it to one line; the method is D07's.
Also: N002 says "V-a-R" (write "VaR"); N097 says "Z-prime … Z-double-prime" while the rest of the script says "Zed" (use "Zed-prime" and "Zed-double-prime").

**L1 · N039.** "Banks cannot rely on outside consultants for appraisal" is too broad. Fact sheet row 42: never rely on outside or the borrower's in-house consultants' reports. B11 N015 teaches it properly.
Fix: "Appraisal is the bank's own; it can't lean on a consultant's report. And bureau score cut-offs are bank illustrations, not RBI norms."

**L2 · N086a.** The bank also has 2023-06 "Identify JP Morgan's credit risk model". Fix: "…came up in past exams, in June twenty twenty-three and June twenty twenty-six."

---

## B11 · Credit risk controlled: ADOPT WITH FIXES (0 H / 3 M / 4 L)

**M1 · The ₹3 crore figure is mislabelled (N042, N048a, N056, round Q7 N095n–o).** In the Fraud Risk MD (15 Jul 2024, RBI/DOS/2024-25/118), paras 3.3.4 and fn 11, and 4.1.3, any account can be red-flagged. ₹3 crore (fund plus non-fund) is the **CRILC reporting threshold** for red-flagged accounts and frauds, and reporting is due within seven days.
Fix N042: "If E-W-S signals point to possible fraud, the account becomes a Red Flagged Account, or R-F-A."
Fix N043: "If the exposure is three crore or more, the bank reports it on C-R-I-L-C, R-B-I's large-credit database, within seven days, and it must ordinarily decide fraud or lift the flag within one hundred eighty days."
In N048a and N056, change "R-F-A fraud threshold" to "R-F-A reporting threshold".
Q7: replace the first statement with "red-flagged accounts of three crore and above are reported on C-R-I-L-C"; the answer is unchanged.

**M2 · N027a–N027d and round Q1 (N095b–c).** "Three core factors: loss probability, return on net worth, profit margin" and "operating income is not one" come only from a Dec 2023 recall key. No primary text says this; fact sheet row 8 (GN02 2.4.3, 9.4) lists rating, tenor, collateral, loss history and RAROC. Recall keys are leads, not answers.
Fix N027a: "Risk-based pricing builds the rate from the chance of loss, the return the bank wants on its capital, and its profit margin, using the borrower's rating, tenor and collateral."
Fix N027d: "A December twenty twenty-three question offered operating income beside these; it is not a pricing factor, because pricing looks at the borrower's risk and the bank's required return."
Keep Q1 only if the cue marks the key as recall-sourced; otherwise replace it.

**M3 · Case N077b and N077f.** The non-fund limit (₹450 cr) counts at face value. Under the LEF (Concentration Risk Directions 2025, ch. III), off-balance-sheet items enter at credit-equivalent value (CCF, floor 10 %), so a limit is not its exposure value.
Fix N077b: "…a one thousand one hundred crore term loan and four hundred and fifty crore of credit-equivalent exposure on guarantees, after conversion factors, for Alpha Steel Limited…" The sums are unchanged.

**L1 · N040.** It cites "Fraud Risk Directions twenty twenty-six". The commercial-bank text found is the MD of 15 Jul 2024 (the 2026 versions found are for other entity types). Confirm a 2026 commercial-bank version exists, or say "twenty twenty-four" (rule-version card too).

**L2 · Round repeats.** Q4 repeats N052 (20 → 25 days), Q3 repeats N065, Q5 repeats N081b.
Fix Q4: "A term loan's instalment is forty days overdue. Which S-M-A bucket?" Answer: "S-M-A-one, thirty-one to sixty days."

**L3 · Header.** It says "c3 LOCKED … re-review c2 ADOPT", but this pass is its first full review: reset the status at lock.

**L4 · N039 (current accounts).** Wording is fine. Re-check the RBI current-account directions (as consolidated 2025) at the freeze, since the escrow / ₹50 crore branch is not voiced.

---

## B11b · Credit risk passed on: ADOPT WITH FIXES (1 H / 5 M / 7 L)

**H1 · The past-exam round is in the wrong place.** N077a–N077n sit after N078 ("Let's read our finished map… four branches") and before N079–N080, which read those branches. The map recap is cut in half, and the ids run out of order.
Fix: move N077a–N077n to just after N077, before N078. No renumbering is needed.

**M1 · N010a–N010g and round Q6 (N077k–l) re-teach B06.** The comprehensive-approach formula, Hfx 8 % and the haircut sums are B06 N063–N067 (plan: CRM haircuts belong to B06).
Fix: replace N010a–e with one recall line: "Remember from the capital class: collateral counts only after haircuts, with eight per cent more off when the currency differs." Keep N010f (Dec 2023 and Jul 2024 match the bank) and N010g.
Replace Q6 with: "Question six: a resident company with six hundred crore net worth wants to buy CDS protection without owning the bond. Allowed?" Answer: "Yes. Above five hundred crore net worth it is a non-retail user, and non-retail users need no underlying bond."

**M2 · The bullet-loan rule is half told.** Securitisation MD 2021 cl. 6 bars "loans with bullet payment of both principal and interest". The 10 % MRR row (cl. 12–13) is for bullet repayment of principal.
Add after N024: "N024a · And loans with a bullet payment of both principal and interest can't be securitised; where only the principal is bullet, the pool is allowed at ten per cent M-R-R."
In N037b (Pool A) and N077c, say "bullet repayment of principal". N023: "…credit-card pools and other revolving lines like cash credit…" (cl. 6 names cash credit).

**M3 · CLN roles are confusing.**
- N049 says "the buyer carries both" risks.
- N055 asks why a CLN is riskier "for the protection seller".
- N056 and N050b say "CLN buyer".
None of these says that the note investor *is* the protection seller.
Fix N049: "Because the investor pays cash upfront, and that investor is the protection seller, there is a double risk: the reference entity can default, and so can the bank that issued the note."
N056: "The note investor faces the issuer's default on top of the reference risk…" N050b: "…exposes the investor to both…".

**M4 · The same points are tested too often.**
- SFB exclusion: N061, N068a, N073, practice Q2 (N075), round Q4 (N077g).
- RMBS 5 %: N028, N028c, N036, N071–N072, round Q1.
- IO strip: N029 and Q7.
Fixes:
- Practice Q2: "Can an individual buy CDS protection to hedge a bond she holds?" Answer: "No; individuals are barred from CDS and TRS."
- Round Q4: "Which user can buy CDS only to hedge an asset it holds: a retail resident company, an insurer, a mutual fund, or a standalone primary dealer?" Answer: "The retail resident company."

**M5 · Plain words.** Expand at first use:
- N018: C-R-M.
- N032: CERSAI, the central registry of security interests.
- N044: FIMMDA.
- N060: SCBs (scheduled commercial banks), SPDs (standalone primary dealers), NBFCs, HFCs (housing finance companies), AIFIs (all-India financial institutions).
- N062: AIFs (alternative investment funds), FPIs (foreign portfolio investors).
- N068: OTC (over the counter), CCIL (Clearing Corporation of India).
- N073: LABs (local area banks).

**L1 · N029.** Add the base and the exclusions: "…total originator exposure cannot cross twenty per cent of the deal's securitisation exposures (credit-enhancing interest-only strips and swaps with the SPE sit outside that cap), and an interest-only strip never counts toward M-R-R." (MD cls. 15, 25–27)

**L2 · N065.** It says non-retail users "can now" buy for any purpose. Non-retail users could already buy protection without an underlying under the 2022 Directions; check against CD26 and drop "now" if so (cue "2026 widening" too).

**L3 · N081 and B12 N002.** "Two-by-two table" for four instruments and two attributes; say "a small table".

**L4 · N028c.** "RMBS stems … mention a twenty-year tenor": no bank row shows this. Keep only "or an NBFC originator" (2023-06 row).

**L5 · N049 cue and N058.** The CLN-issuance bar is sourced to LEF notification 10757. Before lock, find the line in the Concentration Risk Directions 2025; if it is absent, say "RBI's rules do not allow Indian banks to issue credit linked notes" only with a found paragraph, else drop the claim from N050, N057–N058 and round Q5 flaw one.

**L6 · Header.** It lacks the Syllabus, Rule version and Story lines that the other lessons carry, and N004's cue still shows a "phone silent" icon (owner dropped phone lines).

**L7 · Coverage ledger.** The C7.3 row says "B11"; it should say "B11b". `bank_mapped.csv` also puts Cash Management Bill and CD rows under B11b; they are C03 topics, so remap them.

---

## Totals
| Lesson | H | M | L | Verdict |
|---|---|---|---|---|
| B09 | 0 | 5 | 6 | ADOPT WITH FIXES |
| B09b | 1 | 3 | 4 | ADOPT WITH FIXES |
| B10 | 1 | 3 | 2 | ADOPT WITH FIXES |
| B11 | 0 | 3 | 4 | ADOPT WITH FIXES |
| B11b | 1 | 5 | 7 | ADOPT WITH FIXES |
| **All** | **3** | **19** | **23** | |

Primary texts read in this review: RBI MD Fraud Risk Management (15 Jul 2024), https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12702 ; RBI MD Securitisation of Standard Assets (24 Sep 2021), https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12165 ; RBI MD Risk Management and Inter-Bank Dealings (NOOPL / AGL), https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=10485 ; Concentration Risk Management Directions 2025, https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13152 .
