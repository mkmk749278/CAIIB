{"id": "B05", "title": "Capital stack, buffers and leverage ratio", "line": "Build the capital stack, apply buffers, and test leverage both ways.", "video": "hFq_S6YEoW0", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Capital stack and leverage", "arms": [
      ["Three layers", ["CET1: equity and disclosed reserves", "AT1: perpetual, non-cumulative, 6.125% trigger", "Tier 2: general provisions and sub-debt"]],
      ["Minimums and CCB", ["India floor: 5.5%, 7%, 9%", "CCB adds 2.5% CET1 on top", "Thin buffer restricts all payouts"]],
      ["CCyB and D-SIB", ["CCyB: 0% to 2.5%, zero today", "SBI 0.8%, HDFC 0.4%, ICICI 0.2%", "Surcharge sits on top of CCB"]],
      ["Leverage and 2026", ["Tier 1 divided by total exposure", "4% D-SIB, 3.5% other banks", "No dividend at 8% + z or below"]]]}}]},
  {"t": "Tier 1: going-concern capital", "at": 75, "b": [
    {"p": "**Common Equity Tier 1 (CET1)** absorbs losses while the bank runs: paid-up equity, share premium, disclosed reserves (statutory, asset-sale capital, free, prior profit, available-for-sale reserve less negatives), and audited or reviewed quarterly profit less pro-rata dividends."},
    {"p": "**Additional Tier 1 (AT1)** holds perpetual non-cumulative preference shares (PNCPS) and perpetual debt instruments (PDI). Skipped coupons vanish forever. Callable only after 5 years with RBI approval; triggers write-down or conversion at **6.125%** CET1."},
    {"key": "CET1 and AT1 together form Tier 1, going-concern capital."}]},
  {"t": "Going vs gone-concern capital", "at": 164, "b": [
    {"sides": [["Tier 1", "Going-concern", "Absorbs losses while the bank operates."], ["Tier 2", "Gone-concern", "Absorbs losses only in liquidation."]]},
    {"p": "Tier 2 holds general provisions (capped at **1.25%** of credit RWA) and subordinated bonds (minimum 5 years original maturity). Tier 3 no longer exists."},
    {"trap": "“Specific NPA provisions count in Tier 2.” No. They cover known bad loans; only general provisions count. RBI-detected shortfalls eat profit and lower capital."}]},
  {"t": "Tier 2 fade and deductions", "at": 242, "b": [
    {"head": ["Years left", "Haircut", "Counts"], "row": [["4 to 5 years", "20%", "80%"], ["3 to 4 years", "40%", "60%"], ["2 to 3 years", "60%", "40%"], ["1 to 2 years", "80%", "20%"], ["Under 1 year", "100%", "0%"]]},
    {"p": "Deduct from CET1: goodwill, intangibles, losses, loss-based deferred tax assets, own shares, and cross-holdings. Timing tax assets qualify up to **10%** of CET1. Undisclosed reserves are excluded."},
    {"p": "Premises revaluation counts at **45%** (55% discount; two valuers every 3 years) in CET1 or Tier 2. Foreign Currency Translation Reserve (FCTR) counts at **75%** in CET1. Risk-weight density = RWA ÷ total assets."}]},
  {"t": "India minimums vs Basel floor", "at": 419, "b": [
    {"head": ["Layer", "India floor", "With CCB"], "row": [["CET1", "5.5%", "8.0%"], ["Tier 1", "7.0%", "9.5%"], ["Total CRAR", "9.0%", "11.5%"]]},
    {"p": "Capital Conservation Buffer (**CCB**) adds **2.5%** CET1 on top. Global Basel floors are 1 point lower: 4.5%, 6%, 8% (10.5% with CCB). AT1 fills at most **1.5%** and Tier 2 **2%** of the minimum; extra CET1 fills lower gaps, never the reverse."},
    {"p": "Test every line separately. Old 100% Tier 2 and 15% PDI caps no longer apply under current RBI rules."}]},
  {"t": "CCB payout bands and gaps", "at": 591, "b": [
    {"head": ["CET1 ratio band", "Retain", "Max payout"], "row": [["5.5% to 6.125%", "100%", "0%"], [">6.125% to 6.75%", "80%", "20%"], [">6.75% to 7.375%", "60%", "40%"], [">7.375% to 8.0%", "40%", "60%"], ["Above 8.0%", "0%", "100%"]]},
    {"p": "A thin CCB caps all payouts together: dividends, buybacks, discretionary bonuses, and AT1 coupons. Draw CCB only under genuine stress, plan rebuild in ICAAP, and use the lower of standalone or consolidated ratios."},
    {"trap": "“9% CET1 with zero AT1 and Tier 2 fills CCB.” No. CET1 first fills the 3.5% lower slots inside the 9% floor, leaving CCB empty (100% retention)."}]},
  {"t": "Reverse RWA and 2-year growth", "at": 467, "b": [
    {"p": "Reverse RWA (Tier 1 ₹3,600 crore at 9%):"},
    {"calc": {"t": "RWA in crore", "keys": ["3600", "÷", "9", "×", "100", "="], "a": "₹40,000 crore"}},
    {"p": "Two-year growth: RWA ₹80,000 crore (+25% yearly); CET1 ₹7,000 crore (+1% of closing RWA yearly):"},
    {"calc": {"t": "Year 2 RWA", "keys": ["80000", "×", "1.25", "×", "1.25", "="], "a": "₹1,25,000 crore", "note": "CET1 = 7,000 + 1,000 + 1,250 = ₹9,250 crore; 8% needs ₹10,000 crore (short ₹750 crore)."}},
    {"trap": "Do not add 25% + 25% = 50%; growth compounds. Read 0.01% as 1 in 10,000."}]},
  {"t": "CCyB and India’s three D-SIBs", "at": 858, "b": [
    {"p": "**Countercyclical Capital Buffer (CCyB)** is **0% to 2.5%** CET1 (currently **0%**). Triggered by **credit-to-GDP gap** (3 to 15 percentage points, with gross NPA growth) on 4 quarters’ notice."},
    {"head": ["D-SIB (Nov 2026)", "Bucket", "Extra (Total CET1)"], "row": [["State Bank of India", "Bucket 4", "0.80% (8.8%)"], ["HDFC Bank", "Bucket 2", "0.40% (8.4%)"], ["ICICI Bank", "Bucket 1", "0.20% (8.2%)"]]},
    {"p": "Scored since 2014 on size, interconnectedness, substitutability, and complexity; Bucket 5 (1.0%) stays empty. Foreign G-SIB branches hold pro-rata home surcharge (or higher D-SIB); wholly owned subsidiaries follow domestic rules."}]},
  {"t": "Leverage ratio: both ways", "at": 1116, "b": [
    {"p": "**Leverage ratio** = Tier 1 ÷ total unweighted exposure (no netting or collateral). Floor: **4%** D-SIBs, **3.5%** others; disclosed quarterly, met daily. April 2027 adds gross exposure and foreign G-SIB branch buffer."},
    {"calc": {"t": "Max exposure (Tier 1 ₹4,200 cr, 3.5%)", "keys": ["4200", "÷", "3.5", "×", "100", "="], "a": "₹1,20,000 crore", "note": "For D-SIB (4%): ₹1,05,000 crore."}},
    {"trap": "“Use total capital in the numerator.” No. Leverage ratio uses **Tier 1** only."}]},
  {"t": "Four RBI updates from 2026", "at": 1302, "b": [
    {"head": ["Change", "Rule and effective date"], "row": [["Quarterly profit", "25% bad-loan provision deviation check removed (8 May 2026)"], ["IFR discontinued", "Investment Fluctuation Reserve ended 18 May 2026; shifted to ordinary reserves (not Tier 2)"], ["General provisions", "From 1 April 2027, Stage 1 and 2 expected credit loss provisions (same 1.25% cap)"], ["Dividend bands", "From FY 2026 to 2027: zero dividend at 8% + z or below; up to 75% of adjusted profit (less half of net NPAs) above it"]]},
    {"key": "z is the D-SIB surcharge (0 for others). CCB caps all payouts up to 8%; dividends require above 8% + z."}]},
  {"t": "Full case: Harbour Bank", "at": 1417, "b": [
    {"p": "Non-D-SIB. RWA ₹50,000 cr; CET1 ₹3,500 cr, AT1 ₹750 cr, Tier 2 ₹1,000 cr; exposure ₹1,15,000 cr."},
    {"steps": [["Ratios", "CET1 7%, Tier 1 8.5% (₹4,250 cr), CRAR 10.5%."], ["Payouts", "At 7% CET1 (no gap fill), retain 60% (max 40% payouts); zero dividend."], ["Gap", "Needs 1% CET1 = **₹500 crore** for 8%."], ["Leverage", "4,250 ÷ 1,15,000 = **3.70%**: passes 3.5%, fails 4%."]]}]},
  {"t": "Your turn: six questions", "at": 1590, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": ["Premises revaluation reserve is ₹600 crore. How much counts as capital?", "A ₹200 crore Tier 2 bond has 1.5 years left. How much counts?", "Tier 1 is ₹9,000 crore and leverage ratio is 5%. Find exposure.", "Corporate loans ₹600 cr (100%), housing ₹600 cr (50%), CET1 ₹42 cr. Shortfall vs 5.5%?", "Tier 1 is ₹2,800 cr at 8%. Find RWA and max AT1 inside minimum.", "True or false: Investment Fluctuation Reserve still counts in Tier 2."]}]},
  {"t": "The answers, with the reason", "at": 1590, "b": [
    {"ask": ["**₹270 crore.** After the 55% discount, 45% of 600 counts.", "**₹40 crore.** The 1 to 2 year band cuts 80%, leaving 20%.", "**₹1,80,000 crore.** 9,000 ÷ 5 × 100.", "**₹7.5 crore.** RWA = 600 + 300 = 900; 5.5% is 49.5; 49.5 minus 42.", "**₹35,000 crore; ₹525 crore.** RWA = 2,800 ÷ 8 × 100; AT1 cap = 1.5%.", "**False.** IFR was discontinued on 18 May 2026 and shifted to ordinary reserves."]},
    {"p": "Missed one? Go back to that page, not the whole class."}]},
  {"t": "The night before the exam", "at": 1856, "b": [
    {"p": "Cover the right side. Say each answer, then check."},
    {"gaps": [["India floor (with CCB)?", "5.5%, 7%, 9% (8%, 9.5%, 11.5%)"], ["AT1 trigger and call?", "6.125% CET1; 5 years + RBI approval"], ["General provisions cap?", "1.25% credit RWA (no specific NPA)"], ["Revaluation and FCTR?", "45% (55% cut) and 75% (25% cut)"], ["CCyB range and trigger?", "0% to 2.5% CET1; credit-to-GDP gap; 0% now"], ["India’s three D-SIBs?", "SBI 0.80%, HDFC 0.40%, ICICI 0.20%"], ["Leverage formula, floors?", "Tier 1 ÷ exposure; 4% D-SIB, 3.5% others"], ["Zero dividend threshold?", "CET1 at 8% + z or below"], ["9% CET1, no AT1 or T2?", "CCB empty; 100% retention"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
