# ABFM Module B (Advanced Concepts of Financial Management) plans: accepted (24 Dec 2026)

`../inbox/gemini_ABFM_PLAN_B1..B6_r1*.md`. **This file wins over the plans.** Machine check (`plan_jobs.py abfm --check B`): 1,291 facts and past questions, each has its class
(the one id it calls missing, B6.2f11, repeats step 1 of B19). All 518 sums recalculated (`sum_check.py`): right.

## 25 classes, in this order
B01, B02, **B02b**, B03 to B07, B08, **B08b**, B09, B09b, B09c, B10, B11, **B11b**, B12 to B20; then a revision class (BR) from the finished scripts.
- **B02 split**: B02 = steps 1 to 4 (preference shares, term loans and how a bank appraises them). B02b = steps 5 to 8 (EMI, conversion and stressed loans, debentures, bond price).
- **B08 split**: B08 = steps 1 to 4 (forecasts, additional funds, who sets a budget). B08b = steps 5 to 8 (production and cash budgets, project cost, margin money).
- **B11 split**: B11 = steps 1 to 3 (why abroad is different, forward rates, cross rates, real cost of a cheap foreign loan). B11b = steps 4 to 7 (two roads to one NPV, blocked cash, the rate across borders).

## One set of numbers for Varada Tools (the plans disagree with each other)
1. **Today's company** (B04 to B06, B08): sales ₹60 crore, variable cost 36, fixed 12, EBIT 12, interest 4, tax 25 %, PAT 6, one crore shares, EPS ₹6. A pump sells for about ₹10,000.
2. **Cost of money**: equity 14 %, preference 10 %, loan 7 % after tax, WACC 10.8 % (B03). So B01's sum changes: price ₹100, next dividend ₹12, growth 2 %: **Kr 14 %**; flotation 4 %, `12 ÷ 96 + 2 %` = **14.5 %** for new shares. Our practice sums then say "take ten per cent, to keep the sum easy".
3. **B03 homework**: the pump line is not decided yet. Say "suppose Varada builds it", not "now that Varada has locked in".
4. **The pump line**: B07 gives ₹4.10 crore a year, B09 uses ₹4 crore: say "about four". **B15** uses ₹3.50 crore (NPV ₹1.09 crore): say why: Tejas redoes the sheet with careful figures, sales of eight crore and not ten.
5. **B14**: Varada's old business has beta 1.0, `6 + 1.0 × 8` = 14 %, the figure we took in the third class; the riskier pump line has beta 1.3, 16.4 %. Do not say in B15 that B14 settled on ten per cent.
6. **B18**: the 800 pumps are **one model**, the solar pump for small wells, not the whole line. Its homework quotes the B19 figures: casing ₹420 outside, ₹460 on our cost sheet.
7. **B19 sum 2**: a pump sells for ₹10,000 like everywhere else. Variable cost 6,000, share of fixed cost 2,500, dealer's price 7,000 for 200 pumps, special cost ₹1,00,000: idle **+₹1,00,000**, full (100 regular pumps lost at 4,000) **−₹3,00,000**; lowest price 6,500 idle, 8,500 full.
8. Tax rate changes between sums (25 %, 30 %, 50 % in recalled sums): the question itself always states it; no comment.

## Corrections for the scripts
1. **B02b case is wrong as planned**: an unlisted company cannot place debentures privately with 650 people (more than 200 in a year is a public offer, s. 42). New case: 180 investors, unlisted, DRR 10 %, 10 years; and a separate question: "at what number must a debenture trustee be appointed?" (more than 500, s. 71(5)).
2. B03 case: the ECB limit is the **higher** of USD 1 billion and 300 % of net worth; here USD 1 billion is higher. Say it straight.
3. **B09b, NPV as a price**: the most a buyer should pay for the right to do the project is its NPV; the least the owner should accept is the same NPV. The recalled "maximum price" is the buyer's side. Say both in one line.
4. EMI on a basic calculator: `1.01 ×` then `=` eleven times gives power 12. Test the keys before they go on a card.
5. B12 transfer pricing: Income-tax Act, 2025: s. 161 (income at arm's length price), s. 165 (how the price is found), s. 173 (definitions). The plan names only s. 173(a).
6. B11 FDI definition is for money coming **into** India. Varada going to Kenya is overseas direct investment (ODI): one line, so nobody mixes them.
7. B06: "low operating, high financial leverage" is the exam's answer for the best mix; add "as long as the profit is steady".
8. No "tonight", "last night", "tomorrow": people watch at all hours.
9. Names repeat across the cases (Kaveri six times, Deccan five, Meenakshi, Raghav, Prakash, Sunita, Priya). Each script takes a new company, town and people; check `course/abfm/greetings.md` and the earlier scripts of the module.
10. Letters: say the sentence, do the sum, then name it (story_B rule). Long formulas (AFN, APV, Hillier) stay on the board; the voice walks through one number at a time.

## CHECK rows, decided
- B2.4-15, B2.2-33: the recall lost its options; the facts taught answer any version. B2.1-32: ICR here, P/E in Module C.
- B3.9-40: sales are ₹40,00,000 (the recall dropped zeros). B3.9-52: bond value is taught in B02b, depreciation in B07. B3.9-65, B3.9-80, B3.9-118, B3.9-146, B6.1-18, B6.1-24, B6.1-26, B6.1-27: the recalled key or data is wrong; our answers (in the plans) stand, and the slip behind each wrong key goes in as a trap.

Heaviest in the exam: B05 (92 questions), B09 / B09b / B09c (153), B06 (78), B18 (61), B11 (59), B04 (57), B14 (47). These get the most worked sums and typed answers.
Next: scripts after Module A, one class at a time.
