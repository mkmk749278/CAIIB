repo: CAIIB id: B08 rows: 24 covered_before: 17 partly_before: 3 missing_before: 1 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. COVERED (N009-N010, N029-N031, N059-N066) — D-SIB, RWA, and CAR case covered; collateral haircuts belong to B06.
2. PARTLY — N010 mentions June 2026 3-yr gross income case, but B08 never works deriving BIA charge inside the case.
3. COVERED (N008-N010, N020, N030-N035, N072-N079) — RWA, CET1, charge, CCB, leverage covered; OBS/beta/volatility are in B06/B07/B07b.
4. MISMAPPED → B07 — RBI market-risk capital adequacy approaches belong to the market-risk lesson.
5. COVERED (N002-N004, N029-N031) — CAR / CRAR formula and calculation are covered in warm-up and Chapter 2.
6. COVERED (N019-N022, N029-N031) — Five-mark Basel III case computing CET1, AT1, and CRAR is covered.
7. COVERED (N008-N010, N022-N030) — Computing Tier 1 plus Tier 2 total capital and total RWA is covered.
8. PARTLY — N097-N098 shows max RWA, but reverse-solving CET1 from Tier 1 minus AT1 and RWA vs Total Assets is missing.
9. MISSING — Concept and purpose of stress testing capital adequacy under extreme plausible scenarios is not taught.
10. COVERED (N080-N085, N087) — Risks NOT specifically captured under regulatory CRAR (strategic and settlement) are covered.
11. COVERED (N080-N081, N086-N087) — Risks well captured under CRAR (credit and operational) are covered.
12. COVERED (N002-N004, N008-N010, N029-N031) — Numerical calculation of RWA and CAR/CRAR is covered.
13. COVERED (N006-N031, N046-N055) — Full RWA and CRAR case-study workflows are covered across Chapters 1 to 3.
14. COVERED (N006-N031) — Core CRAR and RWA case-study computation is covered in Godavari Bank.
15. COVERED (N032-N036) — Maximum AT1 admitted within minimum Tier 1 (1.5% of total RWA) is explicitly covered.
16. COVERED (N019-N031) — Computing Tier 1 CRAR, Tier 2 capital, and Total CRAR is covered.
17. PARTLY — N025 caps general provisions at 1.25% of credit RWA, but omits "general loss reserves" and investment-depreciation exclusion.
18. MISMAPPED → B07b — Standalone operational-risk BIA/beta RWA case belongs to the operational-risk lesson.
19. COVERED (N006-N031) — CRAR / CAR case study calculation is covered in Godavari Bank.
20. COVERED (N002-N004, N008-N010, N029-N031) — CAR and RWA questions are covered across warm-up and Chapters 1-2.
21. COVERED (N006-N031) — Capital Adequacy Ratio case study is covered in Godavari Bank.
22. COVERED (N002-N004, N008-N010, N029-N031) — CAR and RWA calculation is covered.
23. COVERED (N008, N010-N011) — Factor of 12.5 used to convert market-risk capital charge to RWA is covered.
24. MISMAPPED → B07b — Standalone operational-risk TSA case across 8 Basel business lines belongs to B07b.

```
N010 | Eighty plus a hundred and twenty, two hundred. Times twelve point five, two thousand five hundred. Plus ten thousand: twelve thousand five hundred crore. This exact setup came up in June 2026: credit R-W-A, a market charge, and three years of gross income all on one page.
N011 + | Watch how the paper sets this trap: it often plants both totals side by side in the options, one from multiplying charges by twelve point five and a smaller distractor from dividing by nine percent. It also mixes ready R-W-A figures and capital charges in the same table, so check the label on every line before multiplying.
N025 + | Exams often call this line general loss reserves, and it covers general provisions on standard assets, floating provisions, unhedged foreign-exchange provisions, and country-risk provisions, all subject to that same one point two five percent cap on credit R-W-A. Watch for investment-depreciation provisions planted alongside them: like specific provisions on bad loans, investment-depreciation provisions cover losses already identified, so if a bank holds forty crore against bond depreciation, zero of it enters Tier Two.
N031 + | Sometimes the paper runs this in reverse: it hands you Total Assets, Tier One capital, A-T 1, Tier Two, and the Tier One ratio, and asks for common equity or Total R-W-A. Do not fall for unweighted Total Assets as your denominator; Total Assets belongs to the leverage exposure world, never to CRAR. Subtract A-T 1 from Tier One to recover common equity, and divide Tier One capital by the Tier One ratio to recover Total R-W-A.
N036 | That slot itself came up in December 2023, which gave three R-W-A figures and asked for the maximum A-T 1 admitted inside minimum Tier One: one point five percent of their total.
N058 + | Alongside supervisory review under Pillar Two, banks run stress testing to check whether their capital adequacy holds under extreme but plausible worst-case scenarios, such as a sudden jump in bad loans or a sharp market shock. [FACT?]
N058 + | For example, if a severe economic downturn doubles credit losses and would push common equity below eight percent, stress testing flags the gap early so management can raise fresh equity before an actual breach occurs. [FACT?]
N066 | A D-S-I-B push came up inside an R-W-A and ratio case in December 2026, so expect this extra bar on the real page.
N070 + | Now work one full exam-style branch case where an intermediate figure is hidden, the way recent papers build five-mark blocks. Meet Kaveri Bank, a non-D-S-I-B commercial bank. Its page shows: unweighted Total Assets eighteen thousand crore; paid-up equity and free reserves eight hundred and ten crore; goodwill thirty crore; A-T 1 perpetual bonds one hundred and eighty crore; general loss reserves on standard assets one hundred and twenty crore; specific N-P-A provisions fifty crore; a Tier Two subordinated bond of two hundred crore with two and a half years left; Credit R-W-A eight thousand crore; market-risk capital charge forty crore; and three years of positive gross income at seven hundred, eight hundred, and nine hundred crore.
N070 + | Step one: derive the operational-risk capital charge and Total R-W-A. First average the three gross incomes and apply fifteen percent under the Basic Indicator Approach. [FACT?]
N070 + | On your basic keys: seven hundred plus eight hundred plus nine hundred equals two thousand four hundred, divided by three equals eight hundred crore; eight hundred times fifteen percent equals one hundred and twenty crore. [hold 10s]
N070 + | Now add the market charge of forty crore: forty plus one hundred and twenty equals one hundred and sixty crore of total capital charges. Multiply by twelve point five, then add Credit R-W-A of eight thousand crore, ignoring the eighteen thousand crore Total Assets distractor. [hold 12s]
N070 + | One hundred and sixty times twelve point five equals two thousand crore; eight thousand plus two thousand equals ten thousand crore of Total R-W-A.
N070 + | Step two: build common equity, Tier One, Tier Two, and Total Capital. Deduct goodwill from common equity, exclude specific provisions, cap general loss reserves at one point two five percent of Credit R-W-A, and discount the bond for two to three years remaining maturity. [hold 15s]
N070 + | Common equity: eight hundred and ten minus thirty equals seven hundred and eighty crore. Tier One: seven hundred and eighty plus one hundred and eighty equals nine hundred and sixty crore.
N070 + | For Tier Two: specific provisions of fifty crore give zero; general loss reserves cap at eight thousand times one point two five percent, which equals one hundred crore, trimming one hundred and twenty down to one hundred; the bond with two and a half years left takes a sixty percent discount so forty percent counts, and two hundred times forty percent equals eighty crore. Tier Two equals one hundred plus eighty equals one hundred and eighty crore, and Total Capital equals nine hundred and sixty plus one hundred and eighty equals one thousand one hundred and forty crore.
N070 + | Step three: compute all three ratios over ten thousand crore and find the rupee capital shortfall against the buffer bars of eight, nine point five, and eleven point five percent. [hold 12s]
N070 + | Common equity ratio: seven hundred and eighty divided by ten thousand times one hundred equals seven point eight percent. Tier One ratio: nine hundred and sixty divided by ten thousand times one hundred equals nine point six percent. Total CRAR: one thousand one hundred and forty divided by ten thousand times one hundred equals eleven point four percent.
N070 + | Check the gaps in rupees: eight percent of ten thousand is eight hundred, minus seven hundred and eighty leaves a twenty crore common equity shortfall; nine point five percent is nine hundred and fifty, which Tier One clears at nine hundred and sixty; eleven point five percent is one thousand one hundred and fifty, minus one thousand one hundred and forty leaves a ten crore total capital shortfall.
N070 + | The largest gap decides: Kaveri Bank must raise twenty crore of fresh common equity, which lifts common equity to eight hundred, Tier One to nine hundred and eighty, and Total Capital to one thousand one hundred and sixty, clearing every bar at once. Until then, at seven point eight percent common equity, it must conserve forty percent of earnings under the buffer table and can pay zero equity dividend under the 2026 dividend bands.
N074 + | Watch for negative phrasing here: the paper often asks for the leverage floor for banks other than D-S-I-Bs or except D-S-I-Bs, catching anyone who reflexively picks four percent instead of three point five. Because leverage ratios and thresholds also appear as option-less typed answers, keep both three point five and four percent memorised cold.
N087 | Credit and operational. This exact contrast came up in both directions in December 2025.
N087 + | Always read the polarity word twice before clicking: one question asks which risks are well captured, another flips to NOT specifically captured, with settlement risk planted as the trap in both.
N090 | Eight exam-style questions in mixed forms with fresh numbers, including typed numericals, multi-statement checks, and reverse sums. Question one, typed numerical with no options: a bank has Credit R-W-A of six thousand crore, market-risk R-W-A of one thousand two hundred crore, and an operational-risk capital charge of eighty crore. What is its Total R-W-A in crore? [hold 12s] Eight thousand two hundred crore: market risk is already R-W-A so add one thousand two hundred directly, and multiply only the eighty crore charge by twelve point five to get one thousand.
N091 | Question two, statement check: Statement One says specific provisions on bad loans count in Tier Two; Statement Two says general loss reserves count up to one point two five percent of Credit R-W-A; Statement Three says a Tier Two bond with eighteen months left takes an eighty percent discount. Which statements are correct? [hold 10s] Statements Two and Three only: specific provisions cover already-identified bad loans so they never count, while general loss reserves cap at one point two five percent of Credit R-W-A and a one-to-two-year bond gets an eighty percent discount.
N092 | Question three, typed numerical with no options: a Tier Two subordinated bond of three hundred crore has four years and three months left to maturity. How many crore count in Tier Two? [hold 10s] Two hundred and forty crore: remaining maturity between four and five years carries a twenty percent discount, so eighty percent of three hundred counts.
N093 | Question four, reverse-calculation mini-case: a bank reports unweighted Total Assets of twenty-two thousand crore, Tier One capital of one thousand three hundred and fifty crore, A-T 1 of two hundred and seventy crore, and a Tier One ratio of nine percent. Find its common equity Tier One and its Total R-W-A. [hold 15s] Common equity is one thousand and eighty crore and Total R-W-A is fifteen thousand crore: subtract two hundred and seventy from one thousand three hundred and fifty for common equity, divide one thousand three hundred and fifty by nine percent for Total R-W-A, and ignore unweighted Total Assets.
N094 | Question five, exception check: all scheduled commercial banks EXCEPT domestic systemically important banks must maintain what minimum leverage ratio, and using which numerator and denominator? [hold 10s] Three point five percent, measured as Tier One capital divided by the unweighted exposure measure: D-S-I-Bs face four percent while all other banks face three point five, never using total capital or R-W-A.
N095 | Question six, negation check: among credit risk, market risk, operational risk, and liquidity risk, which risk is NOT one of the three specified Pillar One risks? [hold 8s] Liquidity risk: Pillar One covers only credit, market, and operational risk, while liquidity, strategic, reputational, and settlement risk sit under Pillar Two.
N096 | Question seven, dividend scenario: a D-S-I-B in bucket one has common equity Tier One of eight point one percent, profit after tax of two hundred and fifty crore, and net non-performing assets of one hundred crore. How much equity dividend may it declare under the 2026 rules? [hold 12s] Zero: bucket one sets z at zero point two percent so the zero-dividend band runs up to eight point two percent, blocking any equity dividend even though adjusted profit is positive at two hundred crore.
N097 | Question eight, typed numerical with no options: a bank has Credit R-W-A of forty thousand crore, Market R-W-A of six thousand crore, and Operational R-W-A of four thousand crore. What is the maximum A-T 1 capital in crore that can count within its minimum seven percent Tier One requirement? [hold 12s] Seven hundred and fifty crore: Total R-W-A is fifty thousand crore, and A-T 1 admitted within minimum Tier One is capped at one point five percent of fifty thousand.
N098 | Count your marks. A slip on Tier Two or deductions? Chapter two. On a push, shortfall, or reverse sum? Chapter three. On the leverage ruler, dividend band, or Pillar Two risks? Chapter four.
```

## Facts to add

- Stress testing under Pillar Two (ICAAP): banks run stress testing to verify whether capital adequacy holds under extreme but plausible worst-case scenarios (e.g., sharp credit-loss spike or market shock), flagging capital shortfalls early (needed for Row 9, added at `N058 +`).
- Basic Indicator Approach (BIA) operational-risk capital charge = 15% of 3-year average positive gross income (taught in B07b; referenced inside the Kaveri Bank combined capital case at `N070 +` to cover Row 2).

## Facts to check

- `B08_recalls.csv` row 2 (June 2026 Basel III case: Credit RWA Rs 9,000 cr, market risk charge Rs 45 cr, 3-yr gross income Rs 1,000 / 1,200 / 1,400 cr → BIA op-risk charge Rs 180 cr): the recall's claimed answer reports Total RWA as Rs 11,500 cr (using old ÷ 9%: 9,000 + 225 ÷ 0.09) and CET1+CCB shortfall as Rs 20 cr. Under the current × 12.5 rule (`B08_facts.md` F7), Total RWA is 9,000 + (225 × 12.5) = Rs 11,812.5 cr, 8% CET1+CCB is Rs 945 cr, and CET1+CCB shortfall is Rs 45 cr.
- `B08_recalls.csv` row 24 (June 2025 TSA case, mismapped to B07b): the claimed answer converts the Rs 242.7 cr operational-risk charge to RWA using ÷ 9% (Rs 2,696.67 cr) instead of × 12.5 (Rs 3,033.75 cr).
- `B08_lines.txt` lines `N010`, `N036`, `N066`, and `N087` originally spelled out exam years in words ("twenty twenty-six", "twenty twenty-three", "twenty twenty-five"); updated to digits ("June 2026", "December 2023", "December 2026", "December 2025").

## Numbers checked

- Kaveri Bank (Step 1 — Op-risk charge & Total RWA):
  - Check 1: (700 + 800 + 900) / 3 = 2,400 / 3 = 800 cr; 15% of 800 = 120 cr. Combined charges = 40 + 120 = 160 cr. 160 × 12.5 = 2,000 cr. Total RWA = 8,000 + 2,000 = 10,000 cr.
  - Check 2: 800 × 0.15 = 120; 160 × 10 + 160 × 2.5 = 1,600 + 400 = 2,000; 8,000 + 2,000 = 10,000 cr. Verified.
- Kaveri Bank (Step 2 — Capital layers):
  - Check 1: CET1 = 810 − 30 = 780 cr. Tier 1 = 780 + 180 = 960 cr. General loss reserves cap = 1.25% of 8,000 = 100 cr (trims 120 to 100). Bond (2.5 yrs → 2–3 yr bracket → 60% discount, 40% counts) = 40% of 200 = 80 cr. Specific provisions = 0. Tier 2 = 100 + 80 = 180 cr. Total Capital = 960 + 180 = 1,140 cr.
  - Check 2: 8,000 × 0.0125 = 100; 200 − (200 × 0.60) = 200 − 120 = 80; 960 + 180 = 1,140 cr. Verified.
- Kaveri Bank (Step 3 — Ratios & Shortfall):
  - Check 1: CET1% = 780 / 10,000 = 7.8%; Tier 1% = 960 / 10,000 = 9.6%; CRAR = 1,140 / 10,000 = 11.4%. Required: 8% = 800 (gap 20 cr); 9.5% = 950 (surplus 10 cr); 11.5% = 1,150 (gap 10 cr). Largest gap = 20 cr CET1 → new CET1 800 (8.0%), Tier 1 980 (9.8%), Total 1,160 (11.6%). At 7.8% (> 7.375% to 8.0%), CCB conservation = 40% and 2026 equity dividend = 0.
  - Check 2: 780 + 20 = 800 (8.0%); 960 + 20 = 980 (9.8%); 1,140 + 20 = 1,160 (11.6%). Verified.
- Past-exam round Q1 (Total RWA):
  - Check 1: 6,000 + 1,200 + (80 × 12.5) = 6,000 + 1,200 + 1,000 = 8,200 cr.
  - Check 2: 80 × 10 + 80 × 2.5 = 800 + 200 = 1,000; 7,200 + 1,000 = 8,200 cr. Verified.
- Past-exam round Q3 (Tier 2 bond, 4 yrs 3 mos):
  - Check 1: 4–5 yr bracket → 20% discount → 80% counts. 300 × 0.80 = 240 cr.
  - Check 2: 300 − (300 × 0.20) = 300 − 60 = 240 cr. Verified.
- Past-exam round Q4 (Reverse CET1 & Total RWA):
  - Check 1: CET1 = 1,350 − 270 = 1,080 cr. Total RWA = 1,350 / 0.09 = 15,000 cr.
  - Check 2: 1,080 + 270 = 1,350; 15,000 × 9% = 1,350 cr. Verified.
- Past-exam round Q7 (D-SIB bucket 1 dividend):
  - Check 1: Bucket 1 z = 0.20%, so 8 + z = 8.20%. CET1 8.1% ≤ 8.2% → 0 dividend. Adjusted PAT = 250 − (50% of 100) = 250 − 50 = 200 cr.
  - Check 2: 100 / 2 = 50; 250 − 50 = 200 cr; 8.1 < 8.2 → 0%. Verified.
- Past-exam round Q8 (Max AT1 within min Tier 1):
  - Check 1: Total RWA = 40,000 + 6,000 + 4,000 = 50,000 cr. Max AT1 = 1.5% of 50,000 = 750 cr.
  - Check 2: 50,000 × 0.01 = 500; 50,000 × 0.005 = 250; 500 + 250 = 750 cr. Verified.
- Recalls Row 2 verification (under × 12.5 vs old ÷ 9%):
  - Check 1: Avg GI = (1,000 + 1,200 + 1,400) / 3 = 1,200 cr; 15% = 180 cr; Market + Op = 45 + 180 = 225 cr. Old ÷ 9%: 225 / 0.09 = 2,500 → Total RWA = 11,500 cr (8% = 920, gap 20 cr). Current × 12.5: 225 × 12.5 = 2,812.5 → Total RWA = 11,812.5 cr (8% = 945, gap 45 cr).
  - Check 2: 225 × 12.5 = 2,250 + 562.5 = 2,812.5; 9,000 + 2,812.5 = 11,812.5; 11,812.5 × 0.08 = 945; 945 − 900 = 45 cr. Verified.
