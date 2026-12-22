# Independent review: BFM mock paper v1 (100 questions, rules as at 31 Dec 2026)

**Verdict: ADOPT WITH FIXES.** 1 High, 5 Medium, 9 Low. Each question was solved and its slip values recomputed; the other marked answers hold.
`tools/check/mock_questions.js` gives no faults (it cannot see the points below). Checked against the scripts and fact sheets; only the
student rule was looked up outside (search summary of RBI's 2003 circular; the RBI page itself was not read in full).

## High
**H1 `payout`: the stated condition contradicts the case, and the case figures give a different answer.** The stem says "AT1 and Tier 2 still
meet their own minimums". The case has AT1 ₹100 cr and Tier 2 ₹200 cr. On RWA of ₹12,500 cr that is 0.8% (minimum slot 1.5%) and 1.6% (slot 2%).
AT1 is short even this year (1.0%). CET1 must fill those gaps before it counts for the buffer (B05 N042, N090), so
7.2 − 0.7 − 0.4 = 6.1%, which is the first band: keep 100%, not 60%. That option is not offered. Replace the stem with:
> `Next year its RWA grows to ₹12,500 crore and CET1 stays at ₹900 crore. The bank raises fresh AT1 and Tier 2, so they come to 1.5% and 2% of RWA. Under the conservation buffer, what share of its earnings must it keep?`

Add to the start of the explanation: `AT1 and Tier 2 fill their own slots, so CET1 has no gap to cover. `

## Medium
**M1 `crwa` / `crar` story: is the market-risk charge scaled?** Today the charge is scaled (1.2 / 2.0 / 1.1) before × 12.5 (B07 N067-N068), and
`fxcharge` in this same paper says "before scaling". B07b N059, N068 and B08 N009 all say "already scaled". Replace the last sentence of `bank`:
> `The capital charge for market risk, already scaled, is ₹60 crore, and for operational risk ₹60 crore.`

**M2 `mrr`: missing condition.** Home-loan pools (RMBS) take 5% whatever the maturity (B11b N028; fact sheet B5.7-B5.9-C7.3_B11b). The stem says only
"loans", so ₹31 crore can be argued. Replace the stem with:
> `A bank securitises ₹420 crore of vehicle loans with an original maturity of 20 months and ₹200 crore of vehicle loans with an original maturity of 30 months. Both are repaid in instalments. What is the least it must retain, in ₹ crore?`

Board line: `up to 24 months 5%, longer 10%; home loans 5%`

**M3 `student`: the explanation overclaims.** "However short the course is" and "The length of the course does not matter" are in no script line
(A18 N011a, N073c say only: non-resident from the day of departure). RBI's A.P. (DIR) Circular 45 of 8 Dec 2003 rests on section 2(v), a stay abroad
of more than 182 days and an uncertain period, so a two-month course is not covered. The marked answer stands. Replace:
- why: `RBI treats Indian students who go abroad to study as non-residents under FEMA. The day he leaves for his studies is the day that counts.`
- option reason (Resident, because the course is only a year): `Students who go abroad to study are treated as non-resident, even on a one-year course.`

**M4 `cif`, `eefc`, `nrigift`, `cmb`, `fedai`: a pattern gives the answer away.** In all five statement questions statement 3 is false, and in four the
answer is "1 and 2 only". Reorder two:
- `eefc`: `two(2, 'An EEFC account never earns interest.')` with
  `list: ['The bank pays interest at the savings rate.', 'Resident firms, companies and individuals may open one.', 'Up to 100% of eligible foreign exchange earnings can be credited.']`
- `cmb`: `two(1, 'CRR is kept only as cash with RBI. No bill counts for it.')` with
  `list: ['Their maturity is under 91 days.', 'Banks can count them for CRR.', 'Banks can count them for SLR.']`

**M5 `upgrade`: copy of the lesson's own round question.** D02 N119q uses the same ₹12 lakh, ₹3 lakh, ₹10 lakh and ₹5 lakh, so a viewer
recalls it instead of solving it. Replace the stem with:
> `An NPA borrower owes ₹18 lakh of principal and ₹4 lakh of interest, all overdue. He pays ₹15 lakh, and the bank technically writes off ₹7 lakh. Can the account go back to standard?`

Right option: `No, ₹7 lakh is still unpaid`

## Low
- **L1 `noplan`**: the two clocks start at different points (F46: 180 days from the END of the review period; 365 days from its START).
  Explanation, second sentence on: `The first step adds 20% when 180 days pass after the review period ends. At a year from the start of the review period, another 15% is added. Together 35% of 300 is 105.`
  (drop the present first sentence). Board: `180 days after review: 20. One year: 15 more`
- **L2 `crystal`**: interest is not mentioned. `How much does the exporter owe, in ₹ lakh, leaving out interest and charges?`
- **L3 `sfb`**: "for other commercial banks" is wrong for regional rural banks (75%). Reason for 40%: `That is for domestic banks such as State Bank or HDFC Bank.`
- **L4 `billbuy`**: say the dollars have arrived. Option: `It pays rupees for an inward remittance already credited to its Nostro`; reason: `The dollars are already with the bank, so TT buying applies.`
- **L5 `dirty`**: name the day count. `... Its last coupon was 45 days ago, on the 30/360 day count. What is the dirty price ...`
- **L6 `billsell`**: the bid slip is 87.7062, not 87.7061 (87.40 × 1.0015 × 1.002 = 87.70616). Harmless within tolerance; set `87.7062`.
- **L7 `inherit`**: reason for NRE is loose. `Sale money from inherited property goes to NRO, not NRE.`
- **L8 `rwa`**: say "sovereign bonds" are in rupees and the weight is to be known: `Government of India rupee bonds of ₹150 crore`.
- **L9 `five`**: exam option reason fine, but the stem says "decide": `By when, at the latest, must it decide whether they comply?`

## As an examiner
- **Balance:** A 28 / B 30 / C 27 / D 15 matches the recalled December 2025 paper.
- **Sums:** 38 typed answers plus about 9 sums with options is near half the paper. Recalled papers run 30-40% sums, half only in the heaviest shifts,
  with only "several" without options. Turning 8-10 typed sums into four-option questions, using their own slip values, would be closer to the real paper.
- **Difficulty:** sums are at exam level but mostly one or two steps. Too easy: `notreasury`, `backoffice`, `sfb`, `basel1`, `saron`, `lcgoods`.
  Too few statement questions (5) and none in Modules B or D; no match-the-pair; only 4 case groups (10 questions), none on LC or LCR/NSFR.
- **Near copies:** many questions are the lessons' round questions with new figures. Fair for a free test; paid papers need fresh situations.
- **Tier A topics missing or thin** (importance_map.md): agricultural NPA by crop season and wilful defaulters (D-NPA), TCS on LRS (A-LRS), loans against
  NRE/FCNR(B) deposits (A-NRI), T-bill yield (C-TPROD), D-SIB and countercyclical buffer, collateral haircuts (B-BASEL), CreditMetrics (B-CREDITRISK).
  Nothing from A10, A11, A16b, A19c, A22, B09, B13, D06b. No NSFR sum, no MCLR.
- **Suggested swaps, not blocking:** `notreasury` → T-bill yield sum; `sfb` → agricultural NPA by crop season; `beta` → haircut sum;
  `backoffice` → TCS on an LRS remittance; `basel1` → a D-SIB / countercyclical buffer statement question.

# Round 2 (22 Dec 2026)

**Verdict: ADOPT.** No High, Medium or Low finding left open. `tools/check/mock_questions.js`: no faults (100 questions, 28 / 30 / 27 / 15, 29 typed).

1. **Round 1 fixes: all landed.** `payout` (AT1 1.5%, Tier 2 2%, CET1 7.2%: keep 60% is now the only answer), `crwa` / `crar` story, `mrr`, `student`,
   `eefc` (2 and 3), `cmb` (1 and 3), `upgrade` (15 + 7 = 22), `noplan`, `crystal`, `billbuy`, `dirty`, `billsell`, `inherit`, `rwa`, `five`.
   `sfb` is gone (question replaced).
2. **New questions, solved first, then checked:**
   - `dsib`: all three right (B05 N052, N064).
   - `kmv`: KMV (B10 N086-N088).
   - `nsfr`: 500 + 950 + 200 = 1,650; ÷ 1,375 = 120%. Wrong options recomputed: 105.45, 116.36, 138.18 all come from the slip named (B14b N013-N015).
   - `auction`: coupon of a new security (C03 N044-N045).
   - `crop`: 2 and 3 (D02 N065-N067; fact sheet D3.1_D02 F22).
   No question or option in the paper gives these answers away.
3. **Typed sums turned into options** (`country`, `lrs`, `volscale`, `tier2`, `fxcharge`, `noop`, `noncomp`, `htm`, `networth`): one right option each,
   every wrong value still comes from its slip, and the reasons read correctly.
