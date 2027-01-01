{"id": "D07", "title": "Economic capital, RAROC & risk aggregation", "line": "Plan sustainable profit, separate EL from UL, and aggregate economic capital.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Profit, bank models & capital", "arms": [
      ["Profit levers", ["Form B (Sec 29): 3 income, 3 cost levers", "Bond sale loss deducts in Schedule 14", "RBI statutory reserve: ≥ 25% net profit"]],
      ["Bank models", ["SFB: ₹300 cr equity, 15% CRAR, 60% PSL", "Payments Bank: ₹100 cr, ₹2L CASA, no loans", "NaBFID: ₹1L cr cap, no public deposits"]],
      ["EL, UL & RAROC", ["EL = PD × EAD × LGD (pricing & provisions)", "Capital absorbs Unexpected Loss (UL) only", "RAROC = (Return − EL) ÷ Economic Capital"]],
      ["Risk aggregation", ["Aggregate via √(C1² + C2² + 2ρC1C2)", "Benefit shrinks to zero as ρ → +1", "ICAAP sits under Pillar 2, yearly review"]]]}}]},
  {"t": "Six levers of bank profit", "at": 73, "b": [
    {"p": "Under **Section 29** of the Banking Regulation Act, P&L is **Form B**: 3 income levers (**Sch 13** interest earned; **Sch 14** fees & treasury gains) and 3 cost levers (**Sch 15** interest paid; **Sch 16** staff & operating costs). Core plans rely on steady interest and fees, not one-off bond gains."},
    {"p": "A net loss on selling investments is a **deduction in Schedule 14**; provisions sit before net profit. Extra G-secs carry 0% credit risk weight (thin yield); unsecured NPAs after provisions can carry up to **150%** risk weight."},
    {"trap": "BR Act sets a 20% reserve floor, but **RBI asks commercial banks for ≥ 25%** of net profit to the statutory reserve."}]},
  {"t": "Small Finance & Payments Banks", "at": 220, "b": [
    {"p": "Narasimham Committees (1991, 1998) cut SLR from 38.5% and CRR from 15%. On 1 Apr 2020, 10 PSBs merged into 4, leaving **12 PSBs**."},
    {"head": ["Feature", "Small Finance Bank (SFB)", "Payments Bank"], "row": [
      ["Min equity & CRAR", "₹300 cr (UCB ₹150→300 in 5y); 15%", "₹100 cr; 15% CRAR; ≥ 3% leverage"],
      ["Deposits & lending", "Lends; ≥ 50% loans ≤ ₹25 lakh", "CASA max ₹2 lakh; NO loans or cards"],
      ["PSL / G-sec rule", "60% of ANBC/CEOBE (from 2025–26)", "≥ 75% of deposits (post-CRR) in ≤ 1y G-secs"]]},
    {"p": "SFB → Universal Bank (3 Dec 2026 rules): 5 yrs scheduled, profit last 2 yrs, GNPA ≤ 3%, NNPA ≤ 1%, listed, net worth ₹1,000 cr, avg assets ₹50,000 cr (4 quarters)."},
    {"trap": "SFB priority sector target is **60%** today, not the old 75%."}]},
  {"t": "Priority sector caps & NaBFID", "at": 292, "b": [
    {"head": ["Priority sector / Institution", "Current limit or rule"], "row": [
      ["School / small-town hospital", "School up to ₹8 cr (was ₹5 cr); hospital ₹12 cr"],
      ["Education loan / solar power", "Education ₹25 lakh (was ₹20L); solar ₹10L home / ₹35 cr firm"],
      ["PSL shortfall (RIDF)", "Deposited with NABARD in Rural Infrastructure **Development** Fund"],
      ["NaBFID (2021 Act)", "1 of 5 RBI AIFIs (with EXIM, NABARD, NHB, SIDBI); ₹1 lakh cr cap; bonds/loans only, **no public FDs**"]]},
    {"trap": "In RIDF, D stands for **Development**, never Deployment."}]},
  {"t": "Expected loss vs unexpected loss", "at": 465, "b": [
    {"p": "Expected Loss (**EL**) = Probability of Default (**PD**) × Exposure at Default (**EAD**) × Loss Given Default (**LGD**)."},
    {"calc": {"t": "₹200 crore book, 1% PD, 40% LGD", "keys": ["200", "×", "0.01", "×", "0.40", "="], "a": "₹0.80 cr (₹80 lakh)"}},
    {"sides": [["Average yearly loss", "Expected Loss (EL)", "Covered by **loan pricing and provisions**, never capital."], ["Bad-year tail spike", "Unexpected Loss (UL)", "Absorbed by **capital** up to a chosen confidence level."]]},
    {"trap": "“Capital covers expected loss.” False. Pricing and provisions cover EL; capital covers UL."}]},
  {"t": "Regulatory vs economic & RAROC", "at": 552, "b": [
    {"p": "**Regulatory capital** is RBI’s floor: 9% CRAR + 2.5% CCB = **11.5%**. **Economic capital** is the bank’s own estimate for UL across all material risks under Pillar 2 **ICAAP** (Board-approved, reviewed yearly)."},
    {"p": "ROA (15 ÷ 1500 = 1%) and ROE (15 ÷ 150 = 10% at 10× leverage) ignore risk. Under **RAPM** (Risk-Adjusted Performance Measurement):"},
    {"sides": [["Risk-Adjusted Return on Capital", "RAROC", "`(Return − EL) ÷ Economic Capital`. Puts all lines on equal footing; matches revenue, cost, and risk."], ["Return on Risk-Adjusted Capital", "RORAC", "`Ordinary Return ÷ Risk-Adjusted Capital` (does not deduct EL first)."]]}]},
  {"t": "Risk aggregation: square root", "at": 683, "b": [
    {"p": "Combine economic capital at the same horizon and confidence: `√(C1² + C2² + 2 × ρ × C1 × C2)`. Corporate ₹60 cr, Retail ₹80 cr: at `ρ = +1`, total is ₹140 cr (stress tests drop the benefit). At `ρ = 0.5`: `√(10000 + 4800) = **₹121.66 cr**`."},
    {"calc": {"t": "Total capital at ρ = 0 (3600 + 6400 = 10000)", "keys": ["10000", "√"], "a": "₹100 crore", "note": "Diversification benefit = 140 − 100 = ₹40 crore saved."}},
    {"trap": "Never forget the square root key or average 60 and 80 to get 70. As ρ → +1, diversification benefit shrinks to zero."}]},
  {"t": "Worked case: zonal office", "at": 861, "b": [
    {"p": "Desk A (corporate): ₹500 cr, PD 2%, LGD 50%, capital ₹45 cr. Desk B (retail): ₹400 cr, PD 1.5%, LGD 40%, capital ₹60 cr. Plus ₹100 cr G-secs (0% default risk: leave out)."},
    {"steps": [
      ["Total EL", "A (500×2%×50% = 5) + B (400×1.5%×40% = 2.4) = **₹7.4 crore**."],
      ["Capital at ρ = 0", "√(45² + 60²) = √(2025 + 3600) = √5625 = **₹75 cr** (₹30 cr saved)."],
      ["Capital at ρ = 0.5", "√(5625 + 2×0.5×45×60) = √8325 = **₹91.24 cr** (**+₹16.24 cr** more)."],
      ["Fair comparison", "Use **RAROC** to compare desks against risk capital."]]}]},
  {"t": "Your turn: six questions", "at": 1011, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Which full form is wrong: RAROC (Risk-Adjusted Return on Capital), RORAC (Return on Risk-Adjusted Capital), or RAPM (Risk-Adjusted Pricing Model)?",
      "RAROC statements: (1) puts all lines on equal footing; (2) matches revenue, cost, and risk over one period; (3) higher RAROC with lower rupee profit can be better. Which are correct?",
      "Not permitted for a Payments Bank: demand deposits up to ₹2 lakh, 75% in short G-secs, or credit cards for salaried customers?",
      "Exposure ₹50 crore, PD 2%, LGD 60%. Find Expected Loss in lakh.",
      "Desk X needs ₹50 crore capital, Desk Y ₹120 crore, ρ = 0. Find total capital.",
      "A borrower turns NPA mid-year. Does interest keep accruing, and where does a net loss on bond sales show?"]}]},
  {"t": "The answers, with the reason", "at": 1011, "b": [
    {"ask": [
      "**RAPM.** It stands for Risk-Adjusted **Performance Measurement**.",
      "**All three.** Return is judged against the capital its risk requires.",
      "**Credit cards.** A Payments Bank cannot lend.",
      "**₹60 lakh.** 50 × 0.02 × 0.60 = ₹0.60 crore = ₹60 lakh.",
      "**₹130 crore.** √(2500 + 14400) = √16900 = ₹130 crore (saves ₹40 crore).",
      "**No accrual on NPA; bond sale loss deducts in Schedule 14 (other income).**"]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1190, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Statutory reserve transfer (RBI)?", "≥ 25% of net profit (BR Act min 20%)"],
      ["SFB equity, CRAR & PSL target?", "₹300 cr, 15% CRAR, 60% of ANBC/CEOBE"],
      ["Payments Bank deposit cap & loans?", "₹2 lakh CASA; no loans or credit cards"],
      ["NaBFID public fixed deposits?", "Not allowed (bonds & institutional loans)"],
      ["What covers EL vs UL?", "EL: pricing & provisions; UL: capital"],
      ["Regulatory capital floor in India?", "11.5% (9% CRAR + 2.5% CCB)"],
      ["RAROC vs RORAC?", "RAROC deducts EL first; RORAC does not"],
      ["Economic capital aggregation formula?", "√(C1² + C2² + 2 × ρ × C1 × C2)"],
      ["Where does ICAAP sit?", "Pillar 2 (Board-approved, yearly review)"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
