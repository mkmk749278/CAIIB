{"id": "D05", "title": "Interest rate risk: gap, NII and NIM", "line": "Spot rate-risk sources, build repricing gaps, and compute NII and NIM.", "video": "", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Interest Rate Risk (IRR)", "arms": [
      ["Six sources", ["Gap, basis, embedded options", "Yield curve, price, reinvestment", "Plus net interest position risk"]],
      ["Repricing gap", ["Gap = RSA minus RSL", "Positive: gains when rates rise", "Negative: gains when rates fall"]],
      ["NII & NIM", ["Change in NII = Gap × rate change", "Reverse unpaid NPA interest first", "NIM uses average total assets"]],
      ["RBI views & tools", ["Earnings (TGA) vs MVE (DGA)", "Outlier: 200 bps cuts MVE > 20%", "IRRBB has no start date yet"]]]}}]},
  {"t": "Why IRR matters & deregulation", "at": 92, "b": [
    {"p": "RBI freed most interest rates by **1997**, and savings deposit rates last in **October 2011**. **IRR** (Interest Rate Risk) is the chance a rate move hurts **NII** (Net Interest Income = interest earned − interest paid) or **net worth** (assets − liabilities)."},
    {"p": "**Repricing** is when a loan or deposit rate changes: at maturity or next reset, **whichever comes earlier**. In the **trading book**, price matters most; in the **banking book**, loans and deposits stay till maturity."}]},
  {"t": "The six sources of rate risk", "at": 149, "b": [
    {"head": ["Source", "What happens"], "row": [
      ["Gap (mismatch) risk", "Assets & liabilities reprice on different dates (5-yr fixed loan, 1-yr deposits)"],
      ["Basis risk", "**Same period**, different benchmarks move by **different magnitudes** (incl. off-balance-sheet; cuts both ways)"],
      ["Embedded option risk", "Borrowers prepay when rates fall; depositors break FDs when rates rise (always hurts bank)"],
      ["Yield curve risk", "Different maturities on a flattening/steepening curve (364d vs 182d T-Bills)"],
      ["Price risk", "Market yields rise -> bond prices fall -> loss if sold early"],
      ["Reinvestment risk", "Coupons/repayments return and must be lent again at lower rates"]]},
    {"p": "RBI adds a 7th: **net interest position risk** (more earning assets than paying liabilities -> falling rates cut NII)."}]},
  {"t": "Basis vs yield curve & gap trap", "at": 281, "b": [
    {"sides": [
      ["Basis risk", "Same period", "3-month T-Bill loans vs 3-month repo deposits moving by different amounts."],
      ["Yield curve risk", "Different periods", "364-day T-Bill assets vs 182-day T-Bill liabilities when the curve twists."]]},
    {"trap": "“A 2-year loan funded by 6-month deposits is reinvestment risk.” Wrong. Deposits renewing while the loan runs on is **gap (mismatch) risk**; reinvestment risk is about cash coming back to be lent again."}]},
  {"t": "Traditional Gap Analysis (TGA)", "at": 385, "b": [
    {"p": "RBI’s **IRS** (**Interest Rate Sensitivity**, not Interest Rate Swap!) statement sorts items into buckets from **1–28 days**, **29 days–3 months**, **>3–6 months**, up to **>15 years**, plus a **non-sensitive** column."},
    {"p": "Place each item by the **earlier of maturity or next reset** (e.g., 5-yr floating loan resetting in 5 months -> >3–6 months). Savings deposits and home loans use behavioural studies."},
    {"key": "Non-sensitive: cash, buildings, capital, reserves, and current deposits (zero interest)."}]},
  {"t": "RSA, RSL, gap, and gap ratio", "at": 463, "b": [
    {"p": "**Repricing Gap = RSA − RSL** (Rate Sensitive Assets − Rate Sensitive Liabilities). **Gap Ratio = RSA ÷ RSL** (>1 asset-sensitive; <1 liability-sensitive, e.g., 800 ÷ 1,000 = **0.80**)."},
    {"p": "South Bank 1-yr gap: RSA = 4,200 + 1,100 + 500 = **₹5,800 cr** (drop cash 300, buildings 400). RSL = 3,600 + 900 + 700 = **₹5,200 cr** (drop current deposits 600, capital 800). Gap = **+₹600 crore**."},
    {"p": "Given total balance sheet (₹12,000 cr) and non-sensitive items: subtract non-sensitive (12,000 − 900 = 11,100; 12,000 − 1,500 = 10,500 -> +₹600 cr)."},
    {"trap": "“Include ₹600 crore of current deposits in RSL.” Wrong. Current deposits pay zero interest; including them hides the true gap."}]},
  {"t": "Four boxes: signs and NII change", "at": 605, "b": [
    {"head": ["Gap sign", "Rates rise", "Rates fall"], "row": [
      ["Positive (Asset-sensitive, RSA > RSL)", "NII rises", "NII falls"],
      ["Negative (Liability-sensitive, RSL > RSA)", "NII falls", "NII rises"]]},
    {"p": "**Change in NII = Gap × Rate change** (1 bps = 0.01%; multiply by days ÷ 365 for part-year)."},
    {"calc": {"t": "South Bank: +₹600 cr, +75 bps", "keys": ["600", "×", "0.0075", "="], "a": "+₹4.50 crore"}},
    {"calc": {"t": "Coastal Bank: −₹800 cr, +50 bps", "keys": ["800", "×", "0.005", "="], "a": "−₹4 crore", "note": "Keying 50 instead of 0.50% gives ₹400 crore. Two minuses make a plus."}},
    {"calc": {"t": "Part-year: +₹400 cr, +1%, 182 days", "keys": ["400", "×", "0.01", "×", "182", "÷", "365", "="], "a": "+₹1.99 crore"}}]},
  {"t": "NIM and NPA interest reversal", "at": 897, "b": [
    {"p": "**NIM** (Net Interest Margin) = **NII ÷ Average Total Assets × 100** (RBI’s rule; use average earning assets only if the question names or gives only earning assets, as a smaller base gives a higher NIM)."},
    {"p": "**NPA reversal**: unpaid accrued interest on NPAs must come back out of interest earned before computing NII."},
    {"p": "South Bank: earned ₹750 cr − ₹30 cr NPA reversal = ₹720 cr; paid ₹470 cr -> NII = **₹250 cr** (average total assets ₹10,000 cr)."},
    {"calc": {"t": "South Bank NIM", "keys": ["250", "÷", "10000", "×", "100", "="], "a": "2.5%", "note": "Skipping reversal gives 2.8%; dividing by ₹8,500 cr earning assets gives 2.94%."}}]},
  {"t": "Six blind spots of gap analysis", "at": 1117, "b": [
    {"p": "Gap analysis is quick, but blind in **six places**: (1) timing within a bucket, (2) **basis risk**, (3) customer options (prepayments/early withdrawals), (4) non-parallel yield curve twists, (5) long-run net worth (MVE), (6) non-interest fees/costs."},
    {"p": "**Basis risk proof**: RSA ₹500 cr, RSL ₹600 cr (gap −₹100 cr). Rates fall 1%: gap predicts +₹1 cr. Yet loans fall 1% (−₹5 cr) while deposits fall 0.5% (−₹3 cr) -> NII actually **falls ₹2 crore**!"}]},
  {"t": "Two RBI views and three tools", "at": 1198, "b": [
    {"sides": [
      ["Earnings view", "This year’s NII & NIM", "Uses TGA and Board-approved **Earnings at Risk** limit."],
      ["Economic value view", "Net worth (MVE)", "Uses **DGA** (Duration Gap Analysis) to track Market Value of Equity."]]},
    {"p": "**Outlier bank**: a **200 bps (2%)** rate shock cuts MVE by **more than 20%**. **IRRBB** (Interest Rate Risk in the Banking Book, 6 shock tests) is issued with **no start date yet** (not April 2019)."},
    {"key": "Three tools: Gap watches profit, Duration watches net worth, Simulation (static or dynamic) models both."}]},
  {"t": "One full case, step by step", "at": 1329, "b": [
    {"p": "Coastal Bank: total balance sheet ₹15,000 cr; non-sensitive assets ₹2,200 cr, non-sensitive liabilities ₹1,600 cr; interest earned ₹1,120 cr (incl. ₹40 cr unpaid NPA interest), interest paid ₹780 cr; earning assets ₹11,500 cr opening, ₹12,500 cr closing."},
    {"steps": [
      ["RSA, RSL & Gap", "RSA = 15,000 − 2,200 = ₹12,800 cr; RSL = 15,000 − 1,600 = ₹13,400 cr; Gap = **−₹600 crore**."],
      ["Rates fall 50 bps", "−600 × −0.50% = **+₹3 crore** NII change."],
      ["NII & % change", "Earned 1,120 − 40 = ₹1,080 cr; NII = 1,080 − 780 = **₹300 cr**; % change = 3 ÷ 300 × 100 = **+1%**."],
      ["NIM (earning assets)", "Average = (11,500 + 12,500) ÷ 2 = ₹12,000 cr; NIM = 300 ÷ 12,000 × 100 = **2.5%**."]]}]},
  {"t": "Your turn: six questions", "at": 1490, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "RSA ₹6,000 crore, RSL ₹7,500 crore; rates rise 75 bps for a year. Find the change in NII.",
      "RSA ₹3,200 crore, RSL ₹4,000 crore; rates fall 1% for a year. Find the gap and the change in NII.",
      "Interest earned ₹640 crore, interest paid ₹400 crore; earning assets ₹8,200 crore opening and ₹7,800 crore closing. Find NIM on average earning assets.",
      "Positive gap ₹500 crore, starting NII ₹250 crore, rates rise 1% for the year. Find the percentage change in NII.",
      "A loan with a Central Government guarantee is over 90 days overdue. May the bank keep booking interest on accrual basis?",
      "Gap analysis ignores all except one: timing inside a bucket, basis risk, customer options, or mismatches between buckets. Which one does it measure?"]}]},
  {"t": "The answers, with the reason", "at": 1490, "b": [
    {"ask": [
      "**−₹11.25 crore.** Gap = −₹1,500 cr; −1,500 × 0.0075 = −11.25 (rise hurts negative gap).",
      "**Gap −₹800 crore; NII +₹8 crore.** 3,200 − 4,000 = −800; −800 × −0.01 = +8.",
      "**3%.** NII = 640 − 400 = ₹240 cr; average earning assets = ₹8,000 cr; 240 ÷ 8,000 × 100 = 3%.",
      "**+2%.** NII rises ₹5 crore (500 × 0.01); 5 ÷ 250 × 100 = +2%.",
      "**No.** The guarantee keeps it out of NPA until Govt refuses, but income still waits for cash.",
      "**Mismatches between buckets.** That is what TGA measures; it cannot see the other three."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1691, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Savings deposit rate freed in?", "October 2011 (most rates by 1997)"],
      ["Same period, unequal benchmarks?", "Basis risk (different periods = yield curve)"],
      ["Customers prepay or break FDs?", "Embedded option risk"],
      ["Current deposits in gap table?", "Non-sensitive (zero interest)"],
      ["Positive vs negative gap on rate hike?", "Positive: NII up. Negative: NII down"],
      ["Change in NII formula?", "Gap × change in rate (× days/365 if part-yr)"],
      ["Default NIM denominator?", "Average total assets (earning only if named)"],
      ["RBI outlier bank trigger?", "200 bps shock cuts MVE by > 20%"],
      ["IRRBB start date as at 31 Dec 2026?", "No start date yet (not April 2019)"]]}]}
 ]}
MODEL: Gemini 3
DOUBTS: None
