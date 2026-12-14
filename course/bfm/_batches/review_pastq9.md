# Content review: pastq9 (D01 D01b D02 D03 D04), 2026-12-14

Scope: every new or changed line in commit 68d8001 ("pastq9: D01-D04 …"), checked against the fact sheets, bank_mapped.csv rows for each lesson, and the lessons' own checks and homework. I did not fetch the RBI site (it refuses fetches). Rows cited as IRACP25, RSA25 and ALM25 were taken from the fact sheets as they stand.

**Verdict: ADOPT WITH FIXES. 0 H / 5 M / 13 L.**

I recomputed every case and round sum on the calculator and found no arithmetic errors:
- D01 Coastal: 50,000 / 2,500 / 30,000; ROA 1.25 %; Kaveri 1,800.
- D01b: EER 8 %; gap −600; SLS 18 % against the 15 % cap, a breach of 60; FTP 0.70 / 1.85 / 0.80 = 3.35 %, which is 35 + 92.5 + 40 = 167.5 lakh; SLS limit 400; gap +350; spread 1.70.
- D02: SMA-1 on 30 Jul, SMA-2 on 29 Aug, NPA on 28 Sep, which matches the 30/60/90 convention; CC shortfall 18,000.
- D03 Bapatla: EBID 2.00, 60 %, total 40 L. Portfolio case: 0.20 / 8 / 60 / 10; gross 120, provisions 78, net 42, PCR 65 %. Also 1.80 % and 175 cr.
- D04: standard provision 1.85; loans 5 + 31 + 10 = 46; gross 70, net 24, PCR 65.71 %; round answers 28.5 L, 9 L, D2, 60 %.

Spoken text has no digits and no inline tags. Every question line has a hold.

Past-exam mentions: most match the bank rows. The exceptions are M4, L1 and L2.

## Medium

**M1 · D01 N038a, round Q3 (N111n–o).** These lines say a company's current and liquid ratios "do not fit a bank's own balance sheet", and Q3 marks "a bank's liquidity is judged by the current ratio" as the false statement. No fact row backs either claim (N038a cites nothing). The Dec 2026 recall row ("Question on bank balance sheet, current ratio, and liquid ratio") may have asked candidates to *compute* those ratios from a bank balance sheet. A student taught "they don't fit" would then be unprepared.
- Fix N038a: "Form A gives no current versus non-current split, so a company's current ratio, current assets over current liabilities, and its liquid ratio, quick assets over current liabilities, are borrower-appraisal tools. If a case still asks for them, use those formulas on the figures it gives; a bank's own liquidity rules are C-R-R, S-L-R and the liquidity coverage ratio."
- Add a fact row: F7 (no split) plus the standard ratio definitions, marked as standard practice.
- Q3: replace the third statement with "Schedule twelve items are added to the balance-sheet total", answer "the third".

**M2 · D02 round Q3 (N119m–n).** This question repeats the lesson's own check N035 (a gold-ornament loan with plenty of margin: is it safe from NPA? No). Fix: test the other half of F10 instead.
- Question: "Three, the odd one out: which one is judged loan by loan, not borrower-wise: a car loan, a loan to a village society for re-lending to farmers, a gold loan, or a cash credit?"
- Answer: "The village society loan. Loans to such societies for on-lending go facility by facility." Cue: [F10].

**M3 · D03 N051b.** The line says portfolio cases came in "June twenty twenty-five". The only 2025-06 row for D03 is the EBID / likely-loss case, not a portfolio case. Fix: "Full portfolio cases … came in December twenty twenty-three, July twenty twenty-four, and June and December twenty twenty-six." Update the badge to match.

**M4 · D03 round Q3 (N092s–t).** This question is effectively the lesson's own check N038a (possible loss 80 % of EBID gives 80 bps and +25 pp risk weight). It also pre-solves the exact form of the D03 homework (a standard CRE loan at 1 % plus a UFCE band).
- Fix: "Three, with no options: a standard Medium Enterprise loan of thirty crore, possible currency loss twenty-five per cent of E-B-I-D. Total provision?"
- Answer: "Eighteen lakh. Zero point four zero plus twenty basis points is zero point six zero per cent of thirty crore." Check: 30 cr × 0.60 % = 0.18 cr. Cue: "0.40 % + 0.20 % = 0.60 % × 30 cr = 18 L ✓" [F4, F15].

**M5 · D01b case steps 2–3 (N093f–i) and round Q3–Q4 (N093p–s).** These are liquidity-bucket and gap numericals. The lesson's own header line 12 lists "liquidity-bucket numericals (Module B); traditional gap … sums (D05–D06b)" as *not in this video*. Keeping them is defensible: the Dec 2026 row "Short one-liner numericals on ALM" is mapped to D01b, and they only use N024b and N026b. But the header and plans now contradict the script. Fix:
- Rewrite the header line to "one-step gap-sign and SLS-cap sums here; full gap, ΔNII and LCR sums in D05 / Module B".
- Add a note to `plans_D.md` and to the Module B STATUS so that D05 and the Module B liquidity lesson recall the 5/10/15/20 % caps instead of teaching them as new.

## Low

- **L1 · D01 N045b.** "A plain question in June twenty twenty-six" rests on the single 2026-06 row "Question on net worth limit", which is ambiguous. Fix: "Net worth came up in June twenty twenty-six and as a five-mark case in December twenty twenty-six." Use the same wording on the card.
- **L2 · D01b N040a card.** It says "Jul 2024 ×5", but there are 4 ALCO rows for 2024-07; the fifth is "components of ALM". Fix the card to "Jul 2024 ×4". The spoken "several times" is fine.
- **L3 · D01 N111r.** "Kaveri Commercial Bank" brings back the bank name the D drafts were told to drop. Rename it, for example to "Godavari Bank". Coastal Bank is already the rival bank.
- **L4 · D01 F43 / F44.** F43's source is "standard ratio; RBI annual report disclosures" and F44's is a recall with an unknown date. Mark both as standard practice / preview.
- **L5 · D01 N109a.** D05 uses *average* total assets for NIM. Add "or the year's average, if the question gives it" so the two lessons agree.
- **L6 · D02 F40 (N018a, Q4).** The moratorium rule is genuine, but the fact sheet says "verify paragraph number at the freeze" and I could not reach the RBI text. Pin the IRACP25 paragraph at the freeze.
- **L7 · D02 F30 (N086a).** F30 does not state "upgrade at once, no waiting period" for a non-restructured NPA. Add that to F30 with its paragraph.
- **L8 · D02 N066b.** "N-P-A thirty-six months after the loan was given" holds only for the one-year season the July 2024 paper set; paddy seasons are usually shorter and SLBC-fixed (F22). Fix: "With the one-year season that paper set, two seasons overdue after that is first June twenty twenty-six: thirty-six months after the loan was given."
- **L9 · D02 N119c.** The CRILC clause repeats the N056 check (a three-crore SMA-2: is it reported to CRILC?), and the date part is a near-twin of the homework (due 31 May). This is acceptable as a case. Optionally drop the CRILC clause from N119b–c.
- **L10 · D02 N119q.** One stem mixes two borrowers ("on the same day the bank takes another borrower's building"). Split it into two sentences, or into Q5a and Q5b.
- **L11 · D01b round Q6 and Q7.** Q6 statement one repeats the N046 check ("eliminate every mismatch?"). Q7's "which risk stays with the branch" repeats the line 397 trap check. Acceptable; optionally ask the deposit unit's spread in Q7 instead.
- **L12 · D03 N031b.** This repeats the EBID formula already on the N031a card. Optionally fold the spoken definition into N031a.
- **L13 · D04 N093u.** In "Fourteen months on", the one-year floor runs from the first repayment (F22), not from the restructuring. Say "fourteen months after the first repayment began". Also D03 round Q1 (N092o) partly re-asks the N038 / N042 checks (CRE-RH, teaser). Optionally swap statement three for "C-R-E under construction, one point two five per cent".

## Clean (no change needed)

- D01: N029a, N045a, N084a, N109b, the Coastal case.
- D01b: N015, N020a, N022a, N026a–c, N036, N040, N040b, N045/N045a, N049/N049b, N072c, the EER and FTP steps, Q1, Q2 and Q5.
- D02: N018a/b, N022c, N028c, N041a/b, N077a, N083a, account cases A2–A3, Q1, Q2 and Q4.
- D03: N034b/c, the Bapatla case, N055e, N070d/e (F34), N071a/b, N085c, N088a, the portfolio case, Q2, Q4 and Q5 (F36).
- D04: all lines except L13. The cover sums follow F16 / F37, and the 10 % erosion test is on the outstanding (F38).

## Fixes applied (2026-12-14)
- M1 D01 N038a reworded (formulas given for cases, borrower tools, bank rules CRR / SLR / LCR); fact row F45 added; Q3 third statement now "Schedule twelve items are added to the total".
- M2 D02 Q3 now the village-society (facility-wise) item [F10].
- M3 D03 N051b years and badge corrected (Dec 2023, Jul 2024, Jun and Dec 2026).
- M4 D03 Q3 now Medium Enterprise ₹30 cr, 25 % of EBID → 0.60 % = ₹18 lakh.
- M5 D01b header rewritten; note added to plans_D.md and course/bfm/B/STATUS.md.
- Lows: L1 N045b wording; L2 badge ×4; L3 Godavari Bank; L4 F43 / F44 sources; L5 N109a average; L7 F30 note; L8 N066b one-year season; L10 Q5 split into two asks; L13 D04 "after the first repayment began". L6 (F40 paragraph) left for the freeze; L9, L11, L12 accepted as is.
