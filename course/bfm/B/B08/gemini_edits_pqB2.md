repo: CAIIB id: B08 rows: 24 covered_before: 14 partly_before: 3 missing_before: 4 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. COVERED (N030-N040, N072-N074; collateral haircuts belong to Credit Risk CRM).
2. PARTLY (N002-N004, N030-N044; integrated BIA-to-CRAR case and 12.5x vs 9% trap missing).
3. COVERED (N030-N046, N083-N097; CCF, TSA betas, volatility belong to risk-specific lessons).
4. MISMAPPED → Market Risk (RBI market risk capital adequacy approach is taught there).
5. COVERED (N035-N040 compute CAR/CRAR from total capital and total RWA).
6. COVERED (N030-N040 work a five-mark case computing CET1, AT1, Tier 1, CRAR).
7. COVERED (N030-N038 compute total capital Tier 1 plus Tier 2 and total RWA).
8. MISSING (reverse-calculation deriving CET1 from Tier 1/AT1 or RWA from ratio).
9. MISSING (concept and purpose of Stress Testing under capital adequacy not covered).
10. MISSING (risks NOT specifically captured under Pillar 1 CRAR like strategic, settlement).
11. PARTLY (N030-N034 uses Credit/Market/Op RWA without contrasting Pillar 1 vs uncaptured risks).
12. COVERED (N030-N038 calculate total RWA and CAR/CRAR numerically).
13. COVERED (N030-N046, N063-N065 cover full CRAR/RWA cases and RWA shock).
14. COVERED (N030-N040 cover full CRAR and RWA case study).
15. MISSING (maximum permissible AT1 at 1.5% of total RWA inside 7% Tier 1).
16. COVERED (N035-N038 compute Tier 1 CRAR, Tier 2 capital, and Total CRAR).
17. PARTLY (N021 caps general provisions at 1.25% Credit RWA; misses loss-reserves name, excess).
18. MISMAPPED → B07 (standalone 5-mark BIA operational risk case belongs to B07).
19. COVERED (N030-N040 cover CRAR/CAR case study calculations).
20. COVERED (N030-N040 cover CAR and RWA questions).
21. COVERED (N030-N040 cover Capital Adequacy Ratio case study).
22. COVERED (N030-N040 cover CAR and RWA concepts and math).
23. COVERED (N015-N017, N023-N024 teach the 12.5 multiplier for market risk RWA).
24. MISMAPPED → B07 (standalone 5-mark TSA 8-business-line operational risk case belongs to B07).

```
N017 + | Why 12.5? Because under Basel, 12.5 is 100 divided by the 8 per cent global minimum. [FACT?]
N017 + | Watch the exam trap here: options often plant both figures side by side, one using 12.5 and one dividing by 9 per cent. Stick to 12.5; dividing by 9 per cent is the old trap.
N021 + | Under the Standardised Approach for credit risk, general provisions and general loss reserves enter Tier 2 capital, capped at 1.25 per cent of credit RWA. [FACT?]
N021 + | For example, if credit RWA is 10,000 crore, the 1.25 per cent cap is 125 crore. If the bank holds 160 crore of general loss reserves, only 125 crore enters Tier 2 and the extra 35 crore is excluded. [FACT?]
N021 + | The common trap is applying 1.25 per cent to total RWA instead of credit RWA alone.
N034 + | Notice which three risks build that total RWA: credit risk, market risk, and operational risk. Pillar 1 CRAR specifically captures only these three risks. [FACT?]
N034 + | Risks such as strategic risk, reputation risk, concentration risk and interest rate risk in the banking book are not captured by Pillar 1 CRAR; they go to Pillar 2.
N034 + | Expect a NOT or EXCEPT question here: the exam mixes strategic risk with credit, market and operational risk and asks which ones Pillar 1 CRAR does not capture.
N059 + | One more exam pattern to prepare for is the reverse-calculation case, where the prompt withholds CET1 or Total RWA and makes you work backwards.
N059 + | First, CET1 equals Tier 1 minus AT1. If Tier 1 is 1,100 crore and AT1 is 200 crore, CET1 is 900 crore. [FACT?]
N059 + | Second, Total RWA equals Capital divided by the ratio in decimal form. If Tier 1 is 1,100 crore and Tier 1 ratio is 11 per cent, divide 1,100 by 0.11 to get Total RWA of 10,000 crore. [FACT?]
N059 + | Watch for a planted distractor like Total Assets in reverse cases: CRAR and Tier 1 ratios always divide by Total RWA, never by Total Assets.
N065 + | That 25 per cent RWA shock is a simple example of stress testing. Stress testing checks whether a bank's capital adequacy can survive extreme but plausible worst-case shocks, such as a sharp spike in NPAs or a sudden jump in RWA. [FACT?]
N065 + | In theory questions, watch the wording trap: stress testing targets extreme but plausible tail scenarios, never routine daily fluctuations or historical averages.
N071 + | Look at the AT1 cap inside the 7 per cent Tier 1 minimum as well: because CET1 must be at least 5.5 per cent, Additional Tier 1 can contribute at most 1.5 per cent of total RWA toward that minimum. [FACT?]
N071 + | For example, if Credit RWA is 60,000 crore, Market RWA is 8,000 crore, and Operational RWA is 12,000 crore, Total RWA is 80,000 crore. Maximum AT1 for the Tier 1 minimum is 1.5 per cent of 80,000 crore, which is 1,200 crore. [FACT?]
N071 + | Two traps to avoid: never take 1.5 per cent of Credit RWA alone before adding Market and Operational RWA, and do not confuse the 1.5 per cent AT1 cap with the 2 per cent Tier 2 cap.
N071 + | Pillar 1 risk coverage and maximum AT1 capital calculations have come up in past exams in December 2023 and June 2026.
N097 + | Now let us solve an integrated branch case in today's multi-step style, where you derive the intermediate inputs first. South Bank is a non-D-SIB commercial bank. Its three-year positive gross income is 600 crore, 800 crore, and 1,000 crore. Credit RWA is 13,500 crore, and Market risk capital charge is 80 crore. Tier 1 capital is 1,344 crore, which includes AT1 of 192 crore, Tier 2 is 336 crore, and total leverage exposure is 35,000 crore.
N097 + | Step one: derive the BIA operational risk capital charge, convert both capital charges to RWA using RBI's 12.5 factor, and find Total RWA. [hold 10s]
N097 + | Press 600 plus 800 plus 1,000 divided by 3 to get average gross income of 800 crore. Press 800 times 15 per cent for a BIA operational risk charge of 120 crore. Multiply 120 times 12.5 to get 1,500 crore of operational RWA, and 80 times 12.5 to get 1,000 crore of market RWA. Add 13,500 plus 1,000 plus 1,500: Total RWA is 16,000 crore.
N097 + | Step two: derive CET1 capital from Tier 1 and AT1, then compute CET1 ratio, Tier 1 ratio, and Total CRAR. [hold 10s]
N097 + | Press 1,344 minus 192 to get CET1 of 1,152 crore. Press 1,152 divided by 16,000 times 100: CET1 ratio is 7.20 per cent. Press 1,344 divided by 16,000 times 100: Tier 1 ratio is 8.40 per cent. Add 1,344 plus 336 to get total capital of 1,680 crore, then press 1,680 divided by 16,000 times 100: Total CRAR is 10.50 per cent.
N097 + | Step three: calculate the rupee shortfall against CET1 plus CCB, and state the Table 46 earnings conservation ratio. [hold 8s]
N097 + | Press 16,000 times 8 per cent for required CET1 plus CCB of 1,280 crore. Press 1,280 minus 1,152: the shortfall is 128 crore. Because 7.20 per cent sits above 6.75 up to 7.375 per cent, South Bank must conserve 60 per cent of earnings. [FACT?]
N097 + | Step four: calculate South Bank's leverage ratio and check whether it meets the non-D-SIB minimum. [hold 6s]
N097 + | Press 1,344 divided by 35,000 times 100: the leverage ratio is 3.84 per cent, which passes the 3.50 per cent floor for non-D-SIBs.
N099 + | Before we close with the mind map, let us run a seven-question past-exam round with fresh numbers and mixed formats.
N099 + | Question one, no options: a bank reports a market risk capital charge of 64 crore. Type its notional market RWA in crore. [hold 6s]
N099 + | Answer: 800 crore. Multiply 64 times 12.5 under RBI's prescribed factor to convert a market risk charge into RWA.
N099 + | Question two: which of the following risks is NOT specifically captured under Pillar 1 CRAR: credit risk, market risk, operational risk, or strategic risk? [hold 5s]
N099 + | Answer: strategic risk. Pillar 1 CRAR captures only credit, market, and operational risk, while strategic risk sits outside Pillar 1. [FACT?]
N099 + | Question three, statement check: One, general provisions and loss reserves sit in Tier 2 under the Standardised Approach. Two, they are capped at 1.25 per cent of credit RWA. Three, any excess above the cap enters CET1. Which statements are correct? [hold 6s]
N099 + | Answer: one and two only. General loss reserves are capped at 1.25 per cent of credit RWA in Tier 2, and any excess is excluded completely. [FACT?]
N099 + | Question four, no options: a bank has Credit RWA of 42,000 crore, Market RWA of 6,000 crore, and Operational RWA of 12,000 crore. Type the maximum AT1 capital in crore that can count toward the 7 per cent Tier 1 minimum. [hold 8s]
N099 + | Answer: 900 crore. Total RWA is 60,000 crore, and 1.5 per cent of 60,000 crore equals 900 crore. [FACT?]
N099 + | Question five, reverse case: a bank shows Total Assets of 90,000 crore, Tier 1 capital of 4,800 crore, AT1 of 600 crore, and a Tier 1 ratio of 12 per cent. Find CET1 capital and Total RWA. [hold 8s]
N099 + | Answer: CET1 is 4,200 crore and Total RWA is 40,000 crore. Subtract 600 from 4,800 for CET1, and divide 4,800 by 0.12 for Total RWA, ignoring Total Assets. [FACT?]
N099 + | Question six: a bank's risk committee models whether CRAR stays above 9 per cent if corporate defaults triple in a severe recession. What supervisory tool is this? [hold 5s]
N099 + | Answer: stress testing. Stress testing assesses capital adequacy under extreme but plausible worst-case scenarios rather than normal averages. [FACT?]
N099 + | Question seven, no options: an Indian D-SIB holds Tier 1 capital of 5,600 crore. Type its maximum permissible leverage exposure in crore. [hold 8s]
N099 + | Answer: 140,000 crore. Because D-SIBs face a 4 per cent leverage floor, divide 5,600 by 0.04 to get 140,000 crore.
```

## Facts to add

(Because `B08_facts.md` is currently empty, every added factual rule below should be added to `B08_facts.md` with primary RBI/Basel III citations:)

- Reciprocal basis of 12.5 multiplier: 100 / 8% = 12.5 under Basel; RBI Master Circular on Basel III Capital Regulations prescribes 12.5 for converting market and operational risk capital charges into notional RWA (vs 1/9% = 11.11x in some legacy textbook/exam prompts).
- General provisions and general loss reserves: under the Standardised Approach for credit risk, admitted into Tier 2 capital up to a maximum of 1.25% of Credit RWA; any excess above 1.25% of Credit RWA is excluded from regulatory capital.
- Pillar 1 CRAR risk coverage: Pillar 1 specifically captures Credit Risk, Market Risk, and Operational Risk; Strategic Risk, Settlement Risk, Reputation Risk, Systemic Risk, Concentration Risk, and IRRBB are not specifically captured under Pillar 1 CRAR (addressed under Pillar 2 / ICAAP / SREP).
- Reverse-calculation identities: CET1 = Tier 1 − AT1; Total RWA = Capital / Capital Ratio (decimal).
- Stress Testing: evaluates a bank's capital adequacy under extreme but plausible worst-case scenarios as part of Pillar 2 / ICAAP.
- Maximum AT1 recognition inside 7% Tier 1 minimum: with CET1 minimum at 5.5%, AT1 can contribute at most 1.5% of Total RWA toward the 7% Tier 1 minimum.
- Table 46 CCB conservation band for CET1 > 6.75% up to 7.375%: 60% minimum earnings conservation ratio.

## Facts to check

- `B08_recalls.csv` Row 2 (`claimed_answer`): reports Total RWA = Rs 11,500 cr and CET1+CCB shortfall = Rs 20 cr by dividing Market charge (Rs 45 cr) and BIA Op charge (Rs 180 cr) by 9% (45/0.09 = 500; 180/0.09 = 2,000; 9,000 + 500 + 2,000 = 11,500; 8% × 11,500 − 900 = 20). Under RBI's 12.5 multiplier (taught in B08 N015-N017), Market RWA = 562.5 cr, Op RWA = 2,250 cr, Total RWA = 11,812.5 cr, and CET1+CCB shortfall = 45 cr.
- `B08_recalls.csv` Row 24 (`claimed_answer`): converts TSA Operational Risk capital charge of Rs 242.7 cr to RWA as Rs 2,696.67 cr by dividing by 9% (242.7 / 0.09). Under RBI's 12.5 multiplier, Operational RWA = 242.7 × 12.5 = Rs 3,033.75 cr.
- `B08_lines.txt` N091: states the commonest wrong answer for 3,200 / 0.035 is "ninety-one thousand four hundred twenty-eight crore"; exact value is 91,428.57 crore, which rounds to 91,429 crore (truncated rather than rounded).

## Numbers checked

- General loss reserves example (after N021):
  - Pass 1: 10,000 × 1.25% = 10,000 × 0.0125 = 125 cr; excess = 160 − 125 = 35 cr.
  - Pass 2: 125 / 10,000 = 0.0125 = 1.25%; 125 + 35 = 160 cr. Verified.
- Reverse-calculation example (after N059):
  - Pass 1: CET1 = 1,100 − 200 = 900 cr; Total RWA = 1,100 / 0.11 = 10,000 cr.
  - Pass 2: 900 + 200 = 1,100 cr; 10,000 × 11% = 1,100 cr. Verified.
- Max AT1 example (after N071):
  - Pass 1: Total RWA = 60,000 + 8,000 + 12,000 = 80,000 cr; Max AT1 = 80,000 × 1.5% = 1,200 cr.
  - Pass 2: 1,200 / 80,000 = 0.015 = 1.5%. Verified.
- Deccan Bank integrated branch case (after N097):
  - Step 1 Pass 1: Avg GI = (600 + 800 + 1,000) / 3 = 2,400 / 3 = 800 cr; BIA charge = 800 × 15% = 120 cr; Op RWA = 120 × 12.5 = 1,500 cr; Market RWA = 80 × 12.5 = 1,000 cr; Total RWA = 13,500 + 1,000 + 1,500 = 16,000 cr.
  - Step 1 Pass 2: 1,500 / 12.5 = 120; 120 / 0.15 = 800; 1,000 / 12.5 = 80; 16,000 − 1,500 − 1,000 = 13,500. Verified.
  - Step 2 Pass 1: CET1 = 1,344 − 192 = 1,152 cr; CET1% = (1,152 / 16,000) × 100 = 7.20%; Tier 1% = (1,344 / 16,000) × 100 = 8.40%; Total Capital = 1,344 + 336 = 1,680 cr; CRAR = (1,680 / 16,000) × 100 = 10.50%.
  - Step 2 Pass 2: 16,000 × 7.20% = 1,152; 16,000 × 8.40% = 1,344; 16,000 × 10.50% = 1,680; 1,152 + 192 = 1,344; 1,344 + 336 = 1,680. Verified.
  - Step 3 Pass 1: Required CET1+CCB = 16,000 × 8% = 1,280 cr; Shortfall = 1,280 − 1,152 = 128 cr.
  - Step 3 Pass 2: Shortfall% = 8.00% − 7.20% = 0.80%; 16,000 × 0.80% = 128 cr. Band: 6.75% < 7.20% <= 7.375% → 60% conservation. Verified.
  - Step 4 Pass 1: Leverage Ratio = (1,344 / 35,000) × 100 = 3.84%.
  - Step 4 Pass 2: 35,000 × 3.84% = 350 × 3.84 = 1,050 + 280 + 14 = 1,344 cr. Verified.
- Past-exam round (after N099):
  - Q1: Pass 1: 64 × 12.5 = 800 cr. Pass 2: 800 / 12.5 = 64 cr. Verified.
  - Q4: Pass 1: Total RWA = 42,000 + 6,000 + 12,000 = 60,000 cr; 60,000 × 1.5% = 900 cr. Pass 2: 900 / 60,000 = 0.015 = 1.5%. Verified.
  - Q5: Pass 1: CET1 = 4,800 − 600 = 4,200 cr; Total RWA = 4,800 / 0.12 = 40,000 cr. Pass 2: 4,200 + 600 = 4,800; 40,000 × 12% = 4,800. Verified.
  - Q7: Pass 1: Max exposure = 5,600 / 0.04 = 140,000 cr. Pass 2: 140,000 × 4% = 5,600 cr. Verified.
