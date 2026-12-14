# Content review · pastq5 (A20, A21, A22 + A07 class edition)

Reviewer: independent content review, fresh context, 2026-12-14. Scope: every line added in the pq5 pass (`git diff fe3555e HEAD` for A20–A22; A07 `script_class.md` against `script.md`). Authority: fact sheets `A9.1-A9.6_A20.md`, `A1.6-A8.2-A8.4_A21.md`, `A10.1-A10.7_A22.md`, `C6.1-C6.3_C08.md` (F14, para 64), A07 `claims.csv`; recall bank `bank_mapped.csv`. Web checks: IFSCA Act 2019 ss. 5–6 (composition, term), RBI list of returns (FETERS R-return: fortnightly, AD Cat-I banks and IBUs, A.P. (DIR) 50/2016), press reports on IBBIC (2021, 15 banks, equal stakes, inland LCs on Finacle Connect).

## Verdict: ADOPT WITH FIXES (0 High · 7 Medium · 12 Low)

**Every sum is right:** A20 8.4 + 3.6 = 12; 12 × 3 % = 0.36 m; 360,000 − 295,000 = 65,000; 50 − 24 = 26. A21 ₹1.2 cr sits above ₹60 L and within ₹2.5 cr, so it goes to the DGM; 10,000 + 18 % = 11,800. A22 38,000 + 26,000 = 64,000, minus 50,000 = 14,000; 32,000 × 85 = 27,20,000, which is over ₹25 L by 2,20,000; 30 − 12 = 18. A07 30,000 + 1,800 + 200 = 32,000; × 1.1 = 35,200.

**Every dated mention has a bank row for its lesson and cycle:**
- A20: Jun 2023, Dec 2023, Jul 2024, Dec 2024, Jun 2026, Dec 2026 (the Dec 2026 row includes "9 board members, 3-year tenure").
- A21: Dec 2023, Jul 2024, Dec 2024, Jun 2023.
- A22: Jun 2023 (FETERS and blockchain), Jul 2024, Dec 2025, Jun 2026 (RPA vs AI, and IBBIC).
- A07: Dec 2023 (case), Jul 2024, Dec 2025, Dec 2026.

**Nothing testable was lost in A07.** Every old fact line is still there. The old "LC in six of seven exams" claim became an Importance-Map line on Incoterms, and the old N35 "twice in one cycle" became "Jul 2024".

## Medium

**M1 · A20 N099m–N099n (round Q2): repeats the N079 pause check with the same answer.**
- Problem: N079 already asks whether Deccan Bank's IBU can "lend in Mumbai's domestic call money market". Round Q2's answer is the same call-money point.
- Fix: replace the option "lending in Mumbai's call money market" with "joining an Indian payment system such as R-T-G-S".
  - N099n: "Joining R-T-G-S. I-B-Us are kept out of domestic money, forex and payment systems."
  - Cue: `Q2 'NOT allowed: overseas rupee bonds · individual savings · RTGS membership · SNRR account'`, then `'Domestic payment systems ✗ (ring-fenced)' [F32]`.

**M2 · A20 N099p: contradicts the taught deposit-insurance rule.**
- Problem: N099p says "D-I-C-G-C cover does not reach I-B-U deposits". N045 teaches, from reg 18 as amended in 2023 (F19), that deposits are "insured only where the D-I-C-G-C Act applies, so never assume cover".
- Fix: N099p → "None. I-F-S-C-A grants the licence, there is no lender-of-last-resort support, and deposit cover can never be assumed: it applies only where the D-I-C-G-C Act applies."
  - Cue: `'None ✓ · IFSCA licence · no LOLR · DICGC only where its Act applies' [F15, F18, F19]`.

**M3 · A21 N028b: unsourced claim, and a trap card that clashes with s. 10(5).**
- Problem 1: "Newer papers wrap them in a branch scene" has no bank row.
- Problem 2: the trap "deal on customer's word alone ✗" conflicts with what was just taught. Section 10(5) makes the customer's written declaration the very thing the bank must take, so a learner could read the trap as "the declaration is not enough".
- Fix: N028b → "December twenty twenty-three asked about exactly these compliance duties of A-D Category-One banks. Keep the order clear: the bank's authorisation comes first. A customer's declaration never lets a bank do a deal outside it."
  - Cue: `1 N: 'Asked Dec 2023: AD Cat-I compliance' · 2 C: trap card 'declaration ≠ permission to go outside authorisation' [F11]`.

**M4 · A22 round Q1–Q3 (N100k–N100p): the inserted trap lines already give the answers word for word.**
- Q1: N052f gives the same three statements and the same answer ("RPA … cannot make a judgment call such as a credit decision; AI learns").
- Q2: N050a gives the answer (₹25 L ✗ → ₹10 L).
- Q3: N077a names the very planted error ("only domestic KYC") and gives the same answer, 1 and 2.
- Fix: keep the trap lines and change the false statement in each round question.
  - **Q1** statements: "One: R-P-A handles rule-based, repetitive tasks. Two: A-I can only follow fixed rules the bank writes. Three: an R-P-A bot can approve a corporate loan on its own judgment." Answer N100l: "Only one. A-I learns from data; judgment is beyond R-P-A."
  - **Q2** options: "cohorts ordinarily finish in about nine months; the applicant needs at least ten lakh rupees of net worth; the cross-border payments cohort closed for good in twenty twenty-one; crypto services are excluded." Answer N100n: "The closed cohort. It has been open on tap since September twenty twenty-two." [F30]
  - **Q3** statement three: "it replaces SWIFT and the payment rails." Answer N100p stays "One and two", adding "the rails still settle the money" (N077).
  - Update the Q1–Q3 cues to match.

**M5 · A22 N100q–N100r (round Q4): repeats the N061 recall quiz exactly.**
- Problem: same question (who published the January 2017 White Paper) and same answer, IDRBT.
- Fix: replace it with "Question four, no options: in which fortnightly return does a bank report its foreign-exchange transactions to R-B-I?" Answer: "FETERS, the Foreign Exchange Transactions Electronic Reporting System." This needs the fact row asked for in L8.

**M6 · A22 N100s–N100t (round Q5): tests MTSS, which the lesson never teaches.**
- Problem: no spoken line in A22 (or anywhere in Module A) teaches MTSS. The fact itself is right (F33: USD 2,500 per remittance, 30 a year), but the round asks it cold.
- Fix: add one teaching line in Chapter 2 after N051, for example:
  - N051a: "Small personal remittances from abroad can also come in through the Money Transfer Service Scheme: up to two thousand five hundred dollars a remittance, and thirty remittances a year to one person."
  - Cue: `'MTSS: ≤ USD 2,500 per remittance · 30 a year' [F33]`.
  - Or drop Q5 and call it a four-question round.

**M7 · A22 N064a: teaches a guessing rule.**
- Problem: "When all three are listed, all three are true" trains learners to accept any three-trait statement set. A twisted trait, such as one central ledger or records the owner can edit, would then fool them.
- Fix: N064a → "Papers love to give these three traits as statements: a ledger spread across many nodes, records that cannot be changed quietly, and entries protected by cryptography. All three are true. Watch for the twisted version: one central ledger, or records the owner can quietly edit."
  - Cue: `'Three true traits: distributed · tamper-resistant · cryptography · ✗ central ledger / editable' [F38, F39]`.

## Low

**L1 · A20 N037b: the term wording is too wide.** IFSCA Act s. 6 gives the three-year term to the Chairperson and the members other than ex-officio members. Fix: "…two more; the chairperson and the other non-ex-officio members serve three years." Re-check the Gazette at the freeze (F13a already says so).

**L2 · A20 N037a: the year is read two ways.** It says "twenty oh five", while N012 and N029 say "two thousand five". Fix: say "two thousand five".

**L3 · A20 N057 / N057a: old rule called "per bank", but Q1 says "per IFSC".** The old limit was one IBU per IFSC (reg 3(8), F23), and round Q1 statement 3 says "per I-F-S-C". Fix: N057a → "only one I-B-U per I-F-S-C"; align the cue too.

**L4 · A20 N099o (round Q3): each part was already quizzed.** Its three parts were checked earlier: licence at N040a/N058a, LOLR at the N049 quiz, DICGC at the N044 quiz. It is acceptable as the exam's "how many are right" form once M2 is fixed. Optionally swap the LOLR part for "the parent bank need give no Letter of Comfort" (F25).

**L5 · A21 N082a: unsourced claim.** "Newer papers go further and swap roles…" has no bank row. Fix: "The full form of F-E-D-A-I was itself a June twenty twenty-three question. Expect it next to the roles it does not have: bank supervisor, or the daily reference rate, which is F-B-I-L's."

**L6 · A21 N104h: "it goes to adjudication" is looser than the source.** F16 only lists the case as not compoundable; the consequence is not in the fact sheet. Fix: "No. A similar contravention repeated within three years of the earlier one being compounded cannot be compounded again." Drop the adjudication clause, or add the MD paragraph to F16 first.

**L7 · A21 N104n (round Q3): mirrors the N102 check.** It reuses the N102 AD-II trade-cap idea (₹30 L → no) and N077 (FxC appointment), but with new numbers and the opposite answer. Acceptable; no change needed unless you want a different angle.

**L8 · A22 N035c: no fact row for FETERS.** The claim is right: the RBI list of returns shows the FETERS R-return as fortnightly, filed by AD Cat-I banks and IBUs, under A.P. (DIR) 50 of 11 Feb 2016. Fix: add a pq5 row to `A10.1-A10.7_A22.md` with that source. The A22 fact sheet has no pq5 note at all; add one covering FETERS, IBBIC and the case figures (F10, F20, F32, F33, F53).

**L9 · A22 N039a: IBBIC is still a lead, and the cue date is wrong.**
- Row 25 still says "lead, verify before adding to script". Secondary reports agree (2021, 15 banks, equal stakes, inland LCs), and the spoken line carries no number, so the risk is low.
- Fix: record the sources in row 25 and verify against IBBIC's own site or its MCA record at the freeze. Change the cue "Asked Jun 2023 → Jun 2026" to "Asked Jun 2026"; the Jun 2023 row is generic blockchain.

**L10 · A22: too many dated lines.** There are five (N006 with four cycles, N035c, N039a, N052f, N077a), against the guide of about four. Fix: drop the date from N052f ("Papers test exactly this contrast in a set of statements") or from N077a.

**L11 · A22 N100f–N100i (case jobs 3–4): repeat earlier checks.** They repeat N057 (TReDS without recourse) and N030–N031 (UETR, 36 characters, unaltered) with the same answers. Optionally swap them for untested angles from the same rows:
- Job 3: "can the financier charge her the insurance premium?" (No; F20.)
- Job 4: "may the bank in between change the code, and in which field does it travel?" Keep only one of the two parts.

**L12 · A07 N57b: the case figure echoes an earlier answer.** The case's €30,000 "price to the carrier" matches the N45 your-turn (CIP €30,000 → €33,000), and a learner may grab 33,000 out of habit. Fix: use €31,000. Then 31,000 + 1,800 + 200 = 33,000 (CIP price), and 33,000 × 1.1 = 36,300 (minimum cover). Update N57c, N57e and their key cues.

## Checked and clean
- **A20**: N006, N037a, N040a, N054a, N054b, N056a, N058a, N074a; case steps 1–4. Facts match F1, F13a, F15, F21–F27, F31, F32. Q1 (1 only) and Q4 (1 and 3; tax 20 of 25 per F9, STT per F12) are correct. Holds sit on every question; the map prompt N100 keeps its cue.
- **A21**: N028a matches s. 10(4)/(5) (proviso text). N057b matches C08 F14 / para 64 (₹500 cr, minimum prescribed capital incl. CCB, net NPA ≤ 3 %, profit three years; the "CRAR 10 %" trap). The case matches F14–F16. Q1, Q2 and Q4 are correct. South Bank, Mysuru does not clash with Mr. Ramesh, Bengaluru.
- **A22**: N035d (F51), N050a (F29, F30) and case figures (F53, F32) are correct. Meena is the lesson's own illustrative exporter.
- **A07**: The class edition keeps every fact line (N01–N62a). The case matches claims.csv: CIP Clauses A, 110 %, risk at the first carrier, UCP 600 Art. 28 insurance date. Round Q1–Q5 are correct. No round question repeats N52–N57 with the same answer, and the greeting and goodbye were reworded as intended.

## Fixes applied (Claude, 2026-12-14)
- M1 A20 Q2 option → RTGS membership. M2 A20 N099p DICGC wording per F19. M3 A21 N028b reworded (authorisation first). M4 A22 Q1–Q3 new false statements. M5 A22 Q4 → FETERS. M6 A22 Q5 (MTSS) dropped; round is four questions. M7 A22 N064a names the twisted traits.
- L1 term wording; L2 "two thousand five"; L3 "per IFSC"; L4 kept (fine after M2); L5 A21 N082a reworded; L6 adjudication clause dropped; L7 kept; L8 FETERS row 58 added; L9 IBBIC sources noted, cue date fixed; L10 N052f date dropped; L11 case jobs 3–4 now premium and field 121; L12 A07 case €31,000 → CIP €33,000, cover €36,300.
