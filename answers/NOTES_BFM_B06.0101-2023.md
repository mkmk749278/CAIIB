{"id": "B06", "title": "Credit risk weights, CCF & CRM", "line": "Compute RWA for loans, off-balance-sheet items, haircuts, and guarantees.", "video": "4Ju6O2PasDQ", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Credit Risk RWA & CRM", "arms": [
      ["Borrowers", ["Centre 0%, State guarantee 20%", "Indian banks by capital (20%)", "Unrated >₹200 cr takes 150%"]],
      ["Loan types", ["Retail 75%, personal 125%, cards 150%", "Housing by size and LTV", "NPA weight drops as provisions rise"]],
      ["Off-balance-sheet", ["Multiply twice: Amount × CCF × RW", "Fin. guarantee 100%, perf. 50%", "Trade LC 20%; large undrawn 20%"]],
      ["Security (CRM)", ["Eligible collateral cuts E after haircut", "Currency mismatch adds 8% haircut", "Guarantee swaps RW; mismatch scales"]]]}}]},
  {"t": "Sovereigns, guarantees & banks", "at": 82, "b": [
    {"p": "Under India’s standardised approach, **RWA** (Risk-Weighted Assets) = **Exposure × Risk Weight**. **Government of India**, **RBI**, and **State Government** loans/bonds carry **0%**."},
    {"head": ["Borrower / Guarantor", "Risk Weight"], "row": [
      ["State Govt guarantee / ECGC", "20% (CGTMSE guaranteed slice: 0%)"],
      ["World Bank, ADB, IMF", "20% under RBI rules (not 0%)"],
      ["Foreign sovereigns", "AAA–AA 0%, A 20%, BBB 50%, BB–B 100%, <B 150%, unrated 100%"],
      ["Scheduled Indian bank", "20% if meeting min CET1 + full CCB (by capital, not rating)"],
      ["Foreign bank", "By rating (unrated: 50%)"]]}]},
  {"t": "Corporate, NBFC & agency rules", "at": 241, "b": [
    {"p": "Long-term corporate ladder: **AAA 20%**, **AA 30%**, **A 50%**, **BBB 100%**, **BB & below 150%**, **unrated 100%**. Unrated with **>₹200 crore** banking exposure (or dropped rating **>₹100 crore**) takes **150%**."},
    {"p": "Short-term (<=1 yr: A1+, A1, A2, A3, <A3) uses the same five weights (**cash credit** always uses long-term rating). Ignore +/−; 2 ratings -> higher RW; 3+ -> second lowest RW. **NBFCs** use the same corporate table (Nov 2023 +25% add-on rolled back April 2025)."},
    {"key": "Accredited for capital adequacy: 7 Indian (Acuité, Brickwork, CARE, CRISIL, ICRA, India Ratings, INFOMERICS) and 4 global (CareEdge Global, Fitch, Moody’s, S&P)."}]},
  {"t": "Corporate RWA & growth math", "at": 338, "b": [
    {"p": "A ₹200 crore loan to an **AA** company (30% RW): RWA = **₹60 crore**; minimum 9% capital = **₹5.4 crore**."},
    {"calc": {"t": "₹60,000 cr RWA growing 20%/yr for 3 yrs", "keys": ["60000", "×", "1.2", "×", "1.2", "×", "1.2", "="], "a": "₹1,03,680 crore"}},
    {"trap": "“Add 20% × 3 = 60% to get ₹96,000 crore.” Wrong. Annual RWA growth compounds year on year."}]},
  {"t": "Retail, personal & housing", "at": 545, "b": [
    {"p": "**Regulatory retail (75%)**: individual or small business (avg turnover <₹50 cr), ordinary product, <=0.2% of retail book, <=**₹7.5 crore**. Since Nov 2023: consumer/personal loans **125%**, credit cards **150%** (housing, education, vehicle excluded; gold personal loan only on uncovered slice)."},
    {"head": ["Housing loan size", "LTV & Risk Weight (fresh loans)"], "row": [
      ["Up to ₹30 lakh", "LTV <=80%: **35%**; >80–90%: **50%**"],
      [">₹30 lakh to ₹75 lakh", "LTV <=80%: **35%**"],
      ["Above ₹75 lakh", "LTV <=75%: **50%**"]]},
    {"p": "Loans sanctioned **Oct 2020–Mar 2023** keep LTV-only 35%/50%. Example: ₹60L at 78% LTV -> 35% -> **₹21 lakh** RWA."}]},
  {"t": "CRE, NPAs and other assets", "at": 702, "b": [
    {"p": "**CRE** (Commercial Real Estate, incl. 3rd house onward and **REITs** from Oct 2026) = **100%**; **CRE-RH** = **75%**."},
    {"p": "**Unsecured NPA** (net of specific provisions): <20% provided -> **150%**; >=20% -> **100%**; >=50% -> **50%** (e.g. ₹10 cr NPA, ₹3 cr provided = 30% -> ₹7 cr × 100% = **₹7 cr** RWA). **NPA home loans**: 100% / 75% (>=20%) / 50% (>=50%)."},
    {"p": "Others: **AIFs 150%**, **capital market 125%** (or rating if higher), **staff loans** (superannuation/housing mortgage **20%**, others **75%**), everything else **100%**."}]},
  {"t": "Off-balance-sheet CCF funnel", "at": 889, "b": [
    {"key": "RWA = Amount × CCF × Risk Weight. Always multiply twice."},
    {"head": ["Off-balance-sheet item", "CCF"], "row": [
      ["Financial guarantee, acceptance, DPG, tax/customs, IPC (Jul 2026)", "100% (IPC RW 125% on cap-mkt part)"],
      ["Performance guarantee, bid bond, EMD, retention, warranty", "50%"],
      ["Short-term self-liquidating trade LC", "20%"],
      ["Undrawn limits (<=1 yr / >1 yr / cancellable)", "20% / 50% / 0% (20% if WC >=₹150 cr)"]]},
    {"p": "OTC derivatives use the **Current Exposure Method** (positive MTM + add-on)."},
    {"trap": "“A ₹40 cr performance guarantee for an unrated firm has ₹40 cr RWA.” Wrong. Apply 50% CCF first: 40 × 0.5 × 1.0 = **₹20 crore**."}]},
  {"t": "Eligible collateral & haircuts", "at": 1201, "b": [
    {"p": "Indian banks use the **comprehensive approach** for **CRM** (Credit Risk Mitigation), account by account. Eligible: cash, own FDs, gold, Central/State G-Secs, KVP/NSC (post lock-in), life policy surrender value, bonds >=BBB−, daily-NAV MFs holding only eligible assets."},
    {"p": "**Ineligible**: land, buildings, machinery, inventory, **equity shares**, and the borrower’s own bonds (value falls with borrower)."},
    {"key": "E* = max(0, E × (1 + He) − C × (1 − Hc − Hfx)). Plain loan He = 0%; currency mismatch Hfx = 8%."}]},
  {"t": "Haircut table & worked sums", "at": 1352, "b": [
    {"head": ["Collateral", "Haircut (Hc)"], "row": [
      ["Cash, own FD, NSC, KVP, life policy", "0%"],
      ["Gold", "15%"],
      ["G-Secs (<=1y / 1–5y / >5y)", "0.5% / 2% / 4%"],
      ["AAA / AA corporate bonds", "1% / 4% / 8%"],
      ["A to BBB corporate bonds", "2% / 6% / 12%"]]},
    {"p": "₹100 cr BBB loan + ₹60 cr 3-yr G-Sec (2% -> ₹58.8 cr) -> **₹41.2 cr** RWA. With 3-yr top-rated USD bond (4% + 8% Hfx = 12% -> ₹52.8 cr) -> **₹47.2 cr** RWA. Mixed: ₹50 cr A-loan + ₹10 cr FD (0%) + ₹20 cr gold (15% -> ₹17 cr) -> ₹23 cr × 50% = **₹11.5 cr** RWA."}]},
  {"t": "Guarantees, mismatch & 2027", "at": 1542, "b": [
    {"p": "**Guarantees** use substitution: swap borrower RW for guarantor RW on the covered slice (e.g. ₹50 cr BB loan, ₹30 cr State guarantee: 30×20% + 20×150% = **₹36 cr**). Must be direct, explicit, irrevocable, unconditional; **stops on NPA**."},
    {"p": "**Maturity mismatch**: zero relief if original maturity <1 yr or residual <=3 months; else scale by **(t − 0.25) ÷ (T − 0.25)** (cap T at 5 yrs; e.g. ₹40 cr, t=2, T=4 -> 40×1.75÷3.75 = **₹18.67 cr**). **ECLGS v5** (June 2026): 0% on 75% guaranteed. **QCCP** trade exposure: **2%**."},
    {"p": "**April 2027 footnote** (not in force on 31 Dec 2026): AA 20%, BBB 75%, housing 20–40%, undrawn 40%/30%, gold 20%."}]},
  {"t": "One full case: Godavari Steels", "at": 1816, "b": [
    {"p": "Single A (50% RW): ₹100 cr term loan (₹30 cr own FD under lien), ₹50 cr trade LC, ₹20 cr financial guarantee."},
    {"steps": [
      ["Term loan", "Own rupee FD has 0% haircut: (100 − 30) × 50% = **₹35 crore**."],
      ["Trade LC & Fin. Gtee", "LC: 50 × 20% × 50% = **₹5 cr**; Guarantee: 20 × 100% × 50% = **₹10 cr**."],
      ["Total RWA & Capital", "35 + 5 + 10 = **₹50 cr**; 9% = **₹4.5 cr**; 11.5% = **₹5.75 cr**."]]},
    {"calc": {"t": "Capital at 11.5%", "keys": ["50", "×", "0.115", "="], "a": "₹5.75 crore"}},
    {"trap": "“Give the trade LC 100% CCF or deduct a haircut on the bank’s own rupee FD.” Wrong. Trade LC CCF is 20%; own rupee FD haircut is 0%."}]},
  {"t": "Your turn: six questions", "at": 1969, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A company has three external ratings: AA, A, and BBB. What is its risk weight?",
      "What is the credit conversion factor for a deferred payment guarantee?",
      "A fresh housing loan of ₹25 lakh has an LTV of 85%. What is its risk weight?",
      "A borrower has ₹200 crore working-capital limits from the banking system. What is the CCF on its undrawn cancellable cash credit?",
      "A bank holds ₹120 lakh corporate loans (100%), ₹80 lakh housing loans (50%), and ₹50 lakh G-Secs (0%). Find total RWA.",
      "An unrated company (total bank loans ₹80 cr) has a ₹50 cr 4-year loan secured by ₹30 cr of 2-year G-Secs. Find the RWA."]}]},
  {"t": "The answers, with the reason", "at": 1969, "b": [
    {"ask": [
      "**50%.** Weights are 30%, 50%, 100%; with three ratings take the second lowest.",
      "**100%.** A deferred payment guarantee acts as a financial guarantee.",
      "**50%.** Up to ₹30 lakh with LTV >80% to 90% takes 50%.",
      "**20%.** Working-capital limits >=₹150 crore take 20% CCF even if cancellable.",
      "**₹160 lakh.** 120 + 40 + 0 = 160 lakh.",
      "**₹36.28 crore.** 30 × 0.98 = 29.4; × 1.75 ÷ 3.75 = 13.72; 50 − 13.72 = 36.28 × 100%."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 2265, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Centre vs State guarantee vs World Bank?", "0% vs 20% vs 20% (RBI rule)"],
      ["Unrated corporate >₹200 cr banking loans?", "150% (dropped rating >₹100 cr: 150%)"],
      ["Retail, personal loans, credit cards?", "75%, 125%, 150%"],
      ["Unsecured NPA weights (<20/20/50% prov)?", "150% / 100% / 50% on net balance"],
      ["CCF: Fin. Gtee, Perf/Bid bond, Trade LC?", "100%, 50%, 20%"],
      ["Undrawn cancellable WC >=₹150 cr?", "20% CCF (0% for smaller borrowers)"],
      ["Gold & currency mismatch haircuts?", "Gold 15%; currency mismatch +8%"],
      ["G-Sec haircuts (<=1y / 1–5y / >5y)?", "0.5% / 2% / 4% (AAA/AA double it)"],
      ["Maturity mismatch zero-relief triggers?", "Original <1 yr or residual <=3 months"]]}]}
 ]}
MODEL: Gemini 3
DOUBTS: None