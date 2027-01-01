{"id": "B07b", "title": "Operational Risk Capital and Full CRAR", "line": "Compute gross income, BIA/TSA/AMA charges, total RWA, and CRAR.", "video": "gD4JHswaMWk", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Operational risk and full CRAR", "arms": [
      ["Scope & gross income", ["People, processes, systems, external; legal in", "Strategic and reputational risk excluded", "Net profit + provisions + opex − one-offs"]],
      ["India today: BIA", ["15% (alpha) of positive 3-year average", "Drop zero/negative years from sum and count", "Multiply capital charge by 12.5 for RWA"]],
      ["TSA, AMA & Apr 2027", ["TSA: 8 lines (3×18%, 2×15%, 3×12%)", "AMA: 99.9% / 1y, 20% insurance, ₹50k cutoff", "Apr 2027: Business Indicator 12/15/18% slabs"]],
      ["Full CRAR check", ["Credit RWA + 12.5 × (Mkt + Op charges)", "Minimums 5.5 / 7 / 9%; +2.5% CCB in CET1", "Fill buffer gaps only with CET1"]]]}}]},
  {"t": "What operational risk covers", "at": 60, "b": [
    {"p": "**Operational risk** is loss from inadequate or failed **internal processes, people, and systems**, or **external events** (staff fraud, fire, flood, server crash, wrong payment)."},
    {"sides": [
      ["Inside operational risk", "Legal risk", "Fines, penalties, and lawsuits are included."],
      ["Outside operational risk", "Strategic & reputational", "Poor business choices and bad press carry no operational-risk charge."]]},
    {"p": "Before calculating, Basel checks bank size/complexity, risk profile, and internal controls."}]},
  {"t": "Building gross income (GI)", "at": 133, "b": [
    {"p": "**Gross Income (GI)** = Net Profit + Provisions + Operating Expenses − one-off exclusions (**before** provisions and operating expenses)."},
    {"head": ["Exclude from GI (two threes)", "Examples"], "row": [
      ["One-off book gains", "Sale of bank property; sale of HTM/banking-book bonds; old provisions written back"],
      ["Windfalls", "Legal settlements won; insurance claims/payouts; extraordinary items"]]},
    {"p": "Profit on **HFT** bonds stays **in** GI. Example: NP ₹120 + Prov ₹90 + Opex ₹250 − one-offs ₹50 (property 15, HTM 25, write-back 10) = **₹410 crore**."}]},
  {"t": "Basic Indicator Approach (BIA)", "at": 349, "b": [
    {"p": "Indian banks use **BIA**: **15%** (**alpha**) of positive 3-year average GI, then **× 12.5** for RWA."},
    {"calc": {"t": "GI: ₹400 cr, −₹40 cr, ₹500 cr (2 positive years)", "keys": ["400", "+", "500", "=", "÷", "2", "×", "0.15", "="], "a": "₹67.5 crore", "note": "Zero or negative years drop from sum and count."}},
    {"trap": "“Keep −₹40 cr or divide by 3.” Wrong. BIA divides only by positive years."}]},
  {"t": "TSA: eight lines and betas", "at": 548, "b": [
    {"p": "**TSA** splits GI into **8 lines** (3–2–3 pattern). Unmappable activities go to the **highest** beta."},
    {"head": ["Beta", "Business lines (8 total)"], "row": [
      ["18% (3)", "Corporate finance (M&A/underwriting), Trading & sales, Payment & settlement"],
      ["15% (2)", "Commercial banking (project/trade/BGs), Agency services (custody/escrow/paying agent)"],
      ["12% (3)", "Retail banking, Asset management, Retail brokerage"]]},
    {"p": "Inside a year, negative lines offset positives. If a whole year is negative, count **0** in numerator and **keep 3** in divisor (unlike BIA)."}]},
  {"t": "AMA and the April 2027 change", "at": 757, "b": [
    {"p": "**AMA**: internal model (**99.9%** confidence, **1 year**), insurance relief up to **20%**, loss cutoff **₹50,000** (₹1 lakh Apr 2027). Inputs: internal/external losses, scenarios, controls."},
    {"p": "**From Apr 2027**: **Business Indicator** slabs (**12%** up to ₹8,000 cr; **15%** to ₹2,40,000 cr; **18%** above) + 10-year loss multiplier replace BIA (excludes SFB/LAB/PB/RRB)."},
    {"trap": "“Foundation IRB is an operational-risk method.” Wrong. Foundation IRB is a **credit-risk** approach."}]},
  {"t": "All three Pillar 1 jars", "at": 1024, "b": [
    {"p": "**Total RWA** = Credit RWA + **12.5 ×** (Market-Risk Charge + Operational-Risk Charge)."},
    {"head": ["Ratio", "Minimum", "With 2.5% CCB"], "row": [
      ["CET1 (Common Equity Tier 1)", "5.5%", "8.0%"],
      ["Tier 1", "7.0%", "9.5%"],
      ["Total Capital (CRAR)", "9.0%", "11.5%"]]},
    {"trap": "“Multiply Credit RWA by 12.5, or fill a CCB shortfall with Tier 2.” Wrong. Credit arrives as RWA already, and only **CET1** fills the 2.5% Capital Conservation Buffer."}]},
  {"t": "Worked case: year-end bank", "at": 1189, "b": [
    {"p": "Credit RWA **₹8,750 cr**; scaled market charge **₹40 cr**; operational charge **₹60 cr**. Capital: CET1 **₹750 cr**, AT1 **₹150 cr**, Tier 2 **₹200 cr**."},
    {"calc": {"t": "Total RWA (Credit + 12.5 × charges)", "keys": ["40", "+", "60", "=", "×", "12.5", "+", "8750", "="], "a": "₹10,000 crore"}},
    {"steps": [
      ["Ratios", "CET1 **7.5%** (750/10k); Tier 1 **9.0%** (900/10k); CRAR **11.0%** (1,100/10k)."],
      ["CCB check", "Clears 5.5/7/9%, but 0.5% short of 8/9.5/11.5%: needs **₹50 crore CET1**."]]}]},
  {"t": "Your turn: six questions", "at": 1364, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "3-year GI is ₹200 cr, ₹0, and ₹300 cr. BIA capital charge?",
      "Three TSA yearly charges are ₹100 cr, −₹20 cr, and ₹80 cr. Average TSA charge?",
      "Escrow and bond paying-agent desk has ₹160 cr GI. Which TSA line, beta, and charge?",
      "Bank receives an insurance claim payout after a branch fire. Keep in GI?",
      "From Apr 2027, Business Indicator is ₹10,000 cr. Business Indicator Component?",
      "CRAR is ₹1,100 cr on ₹10,000 cr RWA. RWA grows 25% with flat capital. New CRAR?"]}]},
  {"t": "The answers, with the reason", "at": 1364, "b": [
    {"ask": [
      "**₹37.5 crore.** Drop ₹0 year: (200 + 300) ÷ 2 × 15%.",
      "**₹60 crore.** Negative year counts as 0 and stays in divisor: (100 + 0 + 80) ÷ 3.",
      "**Agency services, 15%, ₹24 crore.** 160 × 0.15 = 24.",
      "**No.** Insurance claims are excluded as one-off windfalls.",
      "**₹1,260 crore.** (8,000 × 12% = 960) + (2,000 × 15% = 300).",
      "**8.8% (breaks 9%).** New RWA ₹12,500 cr; 1,100 ÷ 12,500 = 8.8%."]},
    {"p": "Got one wrong? Go back to that page, not the whole class."}]},
  {"t": "The night before the exam", "at": 1582, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Legal vs strategic/reputational?", "Legal is IN; strategic and reputational are OUT"],
      ["Gross Income formula?", "Net profit + provisions + opex − one-offs"],
      ["BIA alpha & negative years?", "15%; drop zero/negative from sum and count"],
      ["TSA 8-line beta pattern?", "3 at 18%, 2 at 15%, 3 at 12%"],
      ["TSA negative year rule?", "Counts as 0 in sum, stays in 3-year divisor"],
      ["AMA confidence & insurance cap?", "99.9% (1 year); up to 20% insurance relief"],
      ["Apr 2027 BI marginal slabs?", "12% (<=8k cr), 15% (to 2.4L cr), 18% above"],
      ["Total RWA & CCB rule?", "Credit RWA + 12.5×(Mkt+Op); CCB needs CET1"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
