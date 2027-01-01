{"id": "B12", "title": "Operational risk, events, tools & resilience", "line": "Classify operational events, map business-line betas, and calculate BIA capital.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Operational risk", "arms": [
      ["Scope & events", ["Includes legal, tech, cyber, compliance, BCP", "Excludes strategic and reputational risk", "4 causes, 6 effects, 7 Basel events"]],
      ["Lines & governance", ["8 business lines: 18%, 15%, 12% betas", "12 Basel & 17 RBI resilience principles", "Three lines: business, ORMD, internal audit"]],
      ["Five spotting tools", ["Process mapping and periodic RCSA", "Frequency-vs-severity loss database", "Live KRIs and tail scenario analysis"]],
      ["Capital & resilience", ["15% BIA in force; Basel III SA Apr 2027", "Insurance complements, no Indian BIA cap", "BCP tested via RTO and RPO"]]]}}]},
  {"t": "What sits inside and outside", "at": 65, "b": [
    {"p": "Operational risk is the risk of loss from inadequate or failed internal processes, people, and systems, or from external events."},
    {"sides": [
      ["Inside operational risk", "Included", "**Legal risk**, transaction risk, compliance risk, technology risk, cyber attacks, hacking, and untested Business Continuity Plans."],
      ["Outside operational risk", "Excluded", "**Strategic risk** and **reputational risk** (explicitly excluded by Basel)."]]},
    {"p": "Four causes: people (incl. key-person dependency), process, systems, external events. Six effects: legal liability, regulatory penalty, physical asset damage, customer restitution, loss of recourse, asset write-downs."},
    {"trap": "“Legal risk sits outside operational risk, or strategic risk sits inside.” Reversed! Legal is **inside**; strategic and reputational are **outside**."}]},
  {"t": "Seven Basel loss-event types", "at": 151, "b": [
    {"head": ["Basel event type", "Branch or bank example"], "row": [
      ["Internal fraud", "Intentional theft or fraud by bank staff"],
      ["External fraud", "Forged cheque or outside hacking"],
      ["Employment practices & workplace safety", "HR violations or unsafe premises"],
      ["Clients, products & business practices", "Mis-selling or improper client advice"],
      ["Damage to physical assets", "Flooded regional data centre or fire"],
      ["Business disruption & system failures", "6-hour ATM or core banking outage"],
      ["Execution, delivery & process management", "Duplicate wire, extra zero, or buy keyed instead of sell"]]},
    {"key": "Keying a duplicate payment or wrong trade side is an **execution error**, not external fraud or market risk."}]},
  {"t": "Eight business lines and betas", "at": 204, "b": [
    {"p": "Remember the **3–2–3** beta pattern and where tricky sub-activities sit:"},
    {"head": ["Beta", "Business lines & key sub-activities"], "row": [
      ["18% (3 lines)", "**Corporate Finance** (underwriting public issues), **Trading & Sales** (market making, proprietary, sales, treasury), **Payment & Settlement**"],
      ["15% (2 lines)", "**Commercial Banking** (project finance, trade finance, guarantees, factoring), **Agency Services** (escrow, custody, paying agent, corporate trust)"],
      ["12% (3 lines)", "**Retail Banking** (home loans, deposits, cards), **Asset Management**, **Retail Brokerage**"]]},
    {"trap": "“Project finance sits in Corporate Finance (18%), or factoring sits in Retail.” Wrong! Both sit in **Commercial Banking at 15%**."}]},
  {"t": "Principles and 3 defence lines", "at": 378, "b": [
    {"p": "Basel (March 2021) has **12 principles**. RBI’s Guidance Note has **17 principles** across 3 pillars (**Prepare and Protect**, **Build Resilience**, **Learn and Adapt**) for all commercial banks (incl. SFBs, PBs, RRBs, LABs), co-ops, AIFIs, and NBFCs (incl. HFCs)."},
    {"rungs": [
      ["Line 1", "Business Unit Management", "Owns daily operational risks and controls"],
      ["Line 2", "ORMD & Compliance", "Independent framework, challenges Line 1, tracks metrics (under ORMC)"],
      ["Line 3", "Internal Audit", "Independent assurance only; never manages operational risk"]]},
    {"trap": "“Internal Audit manages operational risk.” No. Audit provides **independent assurance only**."}]},
  {"t": "Five spotting tools & RCSA sum", "at": 560, "b": [
    {"p": "Five tools: (1) process mapping, (2) **Risk and Control Self-Assessment (RCSA)** (periodic self-check), (3) **loss database** (internal, near misses, outsourced agents on frequency-vs-severity matrix), (4) **Key Risk Indicators (KRIs)** (live early-warning dials), (5) **scenario analysis** (rare tail shocks)."},
    {"calc": {"t": "RCSA risk: prob 5, impact 8, controls stop 25% (75% left)", "keys": ["5", "×", "8", "×", "0.75", "=", "√"], "a": "5.4772", "note": "About 5.48. √(Prob × Impact × (1 − Control%))."}},
    {"trap": "Multiplying by control (25%) instead of uncovered risk (75%) is wrong: stronger controls must lower risk."}]},
  {"t": "Capital rules and 2027 shift", "at": 771, "b": [
    {"head": ["Approach", "Core rule"], "row": [
      ["Basic Indicator (BIA, in force)", "15% α × 3-year average **positive** Gross Income (drop zero/negative year from sum & count)"],
      ["Basel III SA (effective 1 Apr 2027)", "**Business Indicator** (12%, 15%, 18% buckets) × **Internal Loss Multiplier** (10-year loss history)"],
      ["Older TSA (Basel background)", "8 business-line betas; negative year counts as zero, **still divide by 3**"],
      ["Older AMA (Basel background)", "4 inputs (internal, external, scenario, BEICF); **20% insurance cap** (not Indian BIA)"]]},
    {"key": "In India, insurance **complements** controls (segregation, dual control) and never substitutes for them."}]},
  {"t": "Resilience: BCP, RTO and RPO", "at": 868, "b": [
    {"p": "Operational resilience assumes disruptions happen: map critical operations, oversee 3rd- and 4th-party vendors, and test Business Continuity Plans (BCPs)."},
    {"sides": [
      ["Maximum acceptable downtime", "RTO", "Recovery Time Objective: how fast critical systems must return (e.g. 4 hours)."],
      ["Maximum acceptable data loss", "RPO", "Recovery Point Objective: maximum acceptable age of lost data (e.g. 15 minutes)."]]},
    {"trap": "“An improper or untested BCP is strategic or liquidity risk.” No. Failed recovery controls are **operational risk**."}]},
  {"t": "One full case: BIA to RWA", "at": 995, "b": [
    {"p": "Godavari Bank Gross Income: Year 1 ₹240 crore, Year 2 −₹30 crore, Year 3 ₹300 crore. Find BIA capital charge and Operational Risk RWA."},
    {"steps": [
      ["Drop negative year", "Drop Year 2 (−₹30 cr) from both sum and count. Positive sum = ₹540 crore."],
      ["Average positive GI", "₹540 crore ÷ 2 = ₹270 crore."],
      ["BIA capital charge", "₹270 crore × 15% = **₹40.5 crore**."],
      ["Operational RWA", "₹40.5 crore × 12.5 = **₹506.25 crore** (12.5 from 8% Basel floor, never 100 ÷ 9)."]]},
    {"calc": {"t": "Full chain from Gross Income to RWA", "keys": ["240", "+", "300", "=", "÷", "2", "×", "15", "%", "×", "12.5", "="], "a": "₹506.25 crore"}}]},
  {"t": "Your turn: six questions", "at": 1104, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A forex dealer told to sell 2.5 lakh euros enters a buy order by mistake. Name the error and Basel event category.",
      "What is the gap in percentage points between the beta for Corporate Finance and Retail Brokerage?",
      "A bank acts as paying agent on a bond issue and underwrites a share issue. Name both business lines and betas.",
      "Which tool tracks live early-warning trends against limits: RCSA or KRIs?",
      "Which capital approach must Indian commercial banks adopt for operational risk from 1 April 2027?",
      "Is routine poor customer service treated as an operational disruption event under RBI’s resilience framework?"]}]},
  {"t": "The answers, with the reason", "at": 1104, "b": [
    {"ask": [
      "**Execution error; Execution, Delivery, and Process Management.** Reversing a trade direction is an internal execution failure.",
      "**6 percentage points.** Corporate Finance (18%) minus Retail Brokerage (12%) = 6 percentage points.",
      "**Agency Services (15%) and Corporate Finance (18%).** Paying agent is Agency Services; underwriting is Corporate Finance.",
      "**Key Risk Indicators (KRIs).** RCSA is a periodic self-check; KRIs are live early-warning alerts.",
      "**Basel III Standardised Approach** (built on the Business Indicator and Internal Loss Multiplier).",
      "**No.** Disruptions stem from cyber attacks, tech failures, disasters, pandemics, fraud, or vendor failures."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1260, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Legal vs strategic & reputational risk?", "Legal is inside operational risk; strategic and reputational are excluded"],
      ["Eight business-line betas (3–2–3)?", "18% (CF, T&S, P&S), 15% (CB, Agency), 12% (Retail, AM, Brokerage)"],
      ["Where do project finance & factoring sit?", "Commercial Banking at 15%"],
      ["Basel vs RBI operational principles?", "Basel: 12 (Mar 2021); RBI: 17 across 3 pillars"],
      ["Three lines of defence?", "Line 1 business, Line 2 ORMD/Compliance, Line 3 Internal Audit"],
      ["RCSA vs KRIs?", "RCSA: periodic self-check; KRIs: live early-warning dials"],
      ["BIA negative-year rule vs TSA?", "BIA drops from sum & count; TSA counts as 0, still ÷ 3"],
      ["AMA 20% insurance cap in India?", "No: Basel AMA rule only, not Indian BIA"],
      ["RTO vs RPO?", "RTO: max downtime; RPO: max acceptable data loss"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
