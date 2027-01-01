# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B12 · 2027-01-01 21:07 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "B12",
 "title": "Operational risk, events, tools & resilience",
 "line": "Classify operational events, map business-line betas, and calculate BIA capital.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Operational risk", "arms": [ [ "Scope & events", [ "Includes legal, tech, cyber, compliance, BCP", "Excludes strategic and reputational risk", "4 causes, 6 effects, 7 Basel events" ] ], [ "Lines & governance", [ "8 business lines: 18%, 15%, 12% betas", "12 Basel & 17 RBI resilience principles", "Three lines: business, ORMD, internal audit" ] ], [ "Five spotting tools", [ "Process mapping and periodic RCSA", "Frequency-vs-severity loss database", "Live KRIs and tail scenario analysis" ] ], [ "Capital & resilience", [ "15% BIA in force; Basel III SA Apr 2027", "Insurance complements, no Indian BIA cap", "BCP tested via RTO and RPO" ] ] ] }
    }
   ]
  },
  {
   "t": "What sits inside and outside",
   "at": 65,
   "b": [
    { "p": "Operational risk is the risk of loss from inadequate or failed internal processes, people, and systems, or from external events."
    },
    { "sides": [ [ "Inside operational risk", "Included", "**Legal risk**, transaction risk, compliance risk, technology risk, cyber attacks, hacking, and untested Business Continuity Plans." ], [ "Outside operational risk", "Excluded", "**Strategic risk** and **reputational risk** (explicitly excluded by Basel)." ] ]
    },
    { "p": "Four causes: people (incl. key-person dependency), process, systems, external events. Six effects: legal liability, regulatory penalty, physical asset damage, customer restitution, loss of recourse, asset write-downs."
    },
    { "trap": "“Legal risk sits outside operational risk, or strategic risk sits inside.” Reversed! Legal is **inside**; strategic and reputational are **outside**."
    }
   ]
  },
  {
   "t": "Seven Basel loss-event types",
   "at": 151,
   "b": [
    { "head": [ "Basel event type", "Branch or bank example" ], "row": [ [ "Internal fraud", "Intentional theft or fraud by bank staff" ], [ "External fraud", "Forged cheque or outside hacking" ], [ "Employment practices & workplace safety", "HR violations or unsafe premises" ], [ "Clients, products & business practices", "Mis-selling or improper client advice" ], [ "Damage to physical assets", "Flooded regional data centre or fire" ], [ "Business disruption & system failures", "6-hour ATM or core banking outage" ], [ "Execution, delivery & process management", "Duplicate wire, extra zero, or buy keyed instead of sell" ] ]
    },
    { "key": "Keying a duplicate payment or wrong trade side is an **execution error**, not external fraud or market risk."
    }
   ]
  },
  {
   "t": "Eight business lines and betas",
   "at": 204,
   "b": [
    { "p": "Remember the **3 to 2 to 3** beta pattern and where tricky sub-activities sit:"
    },
    { "head": [ "Beta", "Business lines & key sub-activities" ], "row": [ [ "18% (3 lines)", "**Corporate Finance** (underwriting public issues), **Trading & Sales** (market making, proprietary, sales, treasury), **Payment & Settlement**" ], [ "15% (2 lines)", "**Commercial Banking** (project finance, trade finance, guarantees, factoring), **Agency Services** (escrow, custody, paying agent, corporate trust)" ], [ "12% (3 lines)", "**Retail Banking** (home loans, deposits, cards), **Asset Management**, **Retail Brokerage**" ] ]
    },
    { "trap": "“Project finance sits in Corporate Finance (18%), or factoring sits in Retail.” Wrong! Both sit in **Commercial Banking at 15%**."
    }
   ]
  },
  {
   "t": "Principles and 3 defence lines",
   "at": 378,
   "b": [
    { "p": "Basel (March 2021) has **12 principles**. RBI’s Guidance Note has **17 principles** across 3 pillars (**Prepare and Protect**, **Build Resilience**, **Learn and Adapt**) for all commercial banks (incl. SFBs, PBs, RRBs, LABs), co-ops, AIFIs, and NBFCs (incl. HFCs)."
    },
    { "rungs": [ [ "Line 1", "Business Unit Management", "Owns daily operational risks and controls" ], [ "Line 2", "ORMD & Compliance", "Independent framework, challenges Line 1, tracks metrics (under ORMC)" ], [ "Line 3", "Internal Audit", "Independent assurance only; never manages operational risk" ] ]
    },
    { "trap": "“Internal Audit manages operational risk.” No. Audit provides **independent assurance only**."
    }
   ]
  },
  {
   "t": "Five spotting tools & RCSA sum",
   "at": 560,
   "b": [
    { "p": "Five tools: (1) process mapping, (2) **Risk and Control Self-Assessment (RCSA)** (periodic self-check), (3) **loss database** (internal, near misses, outsourced agents on frequency-vs-severity matrix), (4) **Key Risk Indicators (KRIs)** (live early-warning dials), (5) **scenario analysis** (rare tail shocks)."
    },
    { "calc": { "t": "RCSA risk: prob 5, impact 8, controls stop 25% (75% left)", "keys": [ "5", "×", "8", "×", "0.75", "=", "√" ], "a": "5.4772", "note": "About 5.48. √(Prob × Impact × (1 − Control%))." }
    },
    { "trap": "Multiplying by control (25%) instead of uncovered risk (75%) is wrong: stronger controls must lower risk."
    }
   ]
  },
  {
   "t": "Capital rules and 2027 shift",
   "at": 771,
   "b": [
    { "head": [ "Approach", "Core rule" ], "row": [ [ "Basic Indicator (BIA, in force)", "15% α × 3-year average **positive** Gross Income (drop zero/negative year from sum & count)" ], [ "Basel III SA (effective 1 Apr 2027)", "**Business Indicator** (12%, 15%, 18% buckets) × **Internal Loss Multiplier** (10-year loss history)" ], [ "Older TSA (Basel background)", "8 business-line betas; negative year counts as zero, **still divide by 3**" ], [ "Older AMA (Basel background)", "4 inputs (internal, external, scenario, BEICF); **20% insurance cap** (not Indian BIA)" ] ]
    },
    { "key": "In India, insurance **complements** controls (segregation, dual control) and never substitutes for them."
    }
   ]
  },
  {
   "t": "Resilience: BCP, RTO and RPO",
   "at": 868,
   "b": [
    { "p": "Operational resilience assumes disruptions happen: map critical operations, oversee 3rd- and 4th-party vendors, and test Business Continuity Plans (BCPs)."
    },
    { "sides": [ [ "Maximum acceptable downtime", "RTO", "Recovery Time Objective: how fast critical systems must return (e.g. 4 hours)." ], [ "Maximum acceptable data loss", "RPO", "Recovery Point Objective: maximum acceptable age of lost data (e.g. 15 minutes)." ] ]
    },
    { "trap": "“An improper or untested BCP is strategic or liquidity risk.” No. Failed recovery controls are **operational risk**."
    }
   ]
  },
  {
   "t": "One full case: BIA to RWA",
   "at": 995,
   "b": [
    { "p": "Godavari Bank Gross Income: Year 1 ₹240 crore, Year 2 −₹30 crore, Year 3 ₹300 crore. Find BIA capital charge and Operational Risk RWA."
    },
    { "steps": [ [ "Drop negative year", "Drop Year 2 (−₹30 cr) from both sum and count. Positive sum = ₹540 crore." ], [ "Average positive GI", "₹540 crore ÷ 2 = ₹270 crore." ], [ "BIA capital charge", "₹270 crore × 15% = **₹40.5 crore**." ], [ "Operational RWA", "₹40.5 crore × 12.5 = **₹506.25 crore** (12.5 from 8% Basel floor, never 100 ÷ 9)." ] ]
    },
    { "calc": { "t": "Full chain from Gross Income to RWA", "keys": [ "240", "+", "300", "=", "÷", "2", "×", "15", "%", "×", "12.5", "=" ], "a": "₹506.25 crore" }
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1104,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A forex dealer told to sell 2.5 lakh euros enters a buy order by mistake. Name the error and Basel event category.", "What is the gap in percentage points between the beta for Corporate Finance and Retail Brokerage?", "A bank acts as paying agent on a bond issue and underwrites a share issue. Name both business lines and betas.", "Which tool tracks live early-warning trends against limits: RCSA or KRIs?", "Which capital approach must Indian commercial banks adopt for operational risk from 1 April 2027?", "Is routine poor customer service treated as an operational disruption event under RBI’s resilience framework?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1104,
   "b": [
    { "ask": [ "**Execution error; Execution, Delivery, and Process Management.** Reversing a trade direction is an internal execution failure.", "**6 percentage points.** Corporate Finance (18%) minus Retail Brokerage (12%) = 6 percentage points.", "**Agency Services (15%) and Corporate Finance (18%).** Paying agent is Agency Services; underwriting is Corporate Finance.", "**Key Risk Indicators (KRIs).** RCSA is a periodic self-check; KRIs are live early-warning alerts.", "**Basel III Standardised Approach** (built on the Business Indicator and Internal Loss Multiplier).", "**No.** Disruptions stem from cyber attacks, tech failures, disasters, pandemics, fraud, or vendor failures." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1260,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Legal vs strategic & reputational risk?", "Legal is inside operational risk; strategic and reputational are excluded" ], [ "Eight business-line betas (3 to 2 to 3)?", "18% (CF, T&S, P&S), 15% (CB, Agency), 12% (Retail, AM, Brokerage)" ], [ "Where do project finance & factoring sit?", "Commercial Banking at 15%" ], [ "Basel vs RBI operational principles?", "Basel: 12 (Mar 2021); RBI: 17 across 3 pillars" ], [ "Three lines of defence?", "Line 1 business, Line 2 ORMD/Compliance, Line 3 Internal Audit" ], [ "RCSA vs KRIs?", "RCSA: periodic self-check; KRIs: live early-warning dials" ], [ "BIA negative-year rule vs TSA?", "BIA drops from sum & count; TSA counts as 0, still ÷ 3" ], [ "AMA 20% insurance cap in India?", "No: Basel AMA rule only, not Indian BIA" ], [ "RTO vs RPO?", "RTO: max downtime; RPO: max acceptable data loss" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up & Opening
[0] Last class we saw how banks pass credit risk on. Tonight we turn to operational risk, what happens when internal routines or external shocks break down.
[11] First, last class's four credit derivatives. Which two are unfunded, and which of them carries market risk as well?
[25] CDS and TRS are unfunded. CDS moves credit risk alone; TRS moves credit plus market risk. A Credit Linked Note is funded, so the investor carries both issuer and reference risk, while a Credit Spread Option pays whenever credit spreads widen.
[43] Operational risk has come in seven of the last eight papers, mostly as the seven event types, the eight business lines, and their betas.
[52] Picture Monday morning at head office: one branch reports a forged cheque, another reports a six-hour ATM network outage, and a regional data centre floods.
## Chapter 1 · Definition, classifications, seven event types, and eight business lines
[65] Many officers assume operational risk means only fraud and that legal risk sits outside it.
[72] Both assumptions are wrong: operational risk is the risk of loss from inadequate or failed internal processes, people, and systems, or from external events.
[83] Remember the boundary cleanly: legal risk sits inside operational risk, whereas strategic risk and reputational risk are excluded.
[93] Transaction risk and compliance risk are also treated as forms of operational risk.
[98] Technology risk, cyber attacks, and hacking also fall squarely inside operational risk because they stem from system vulnerabilities or external intrusions.
[108] Keep strategic risk out of your answer when exam options slip it in, because Basel excludes both strategic and reputational risk.
[116] Banks classify an operational loss in two ways. First, by four root causes: people, process, systems, and external events, including key-person dependency.
[128] Second, by six financial effects. The first three are direct legal or physical hits: legal liability, regulatory penalty, and damage to physical assets.
[139] The next three hit client balances and recoveries: customer restitution meaning refunding affected clients, loss of recourse meaning losing the legal right to recover, and asset write-downs.
[151] Next, picture Basel's seven loss-event types in two quick groups. The first three involve people and conduct: internal fraud, external fraud, and employment practices and workplace safety.
[164] The remaining four cover business and infrastructure: clients, products, and business practices; damage to physical assets; business disruption and system failures; and execution, delivery, and process management.
[177] Under Execution, Delivery, and Process Management, a classic branch slip is a duplicate payment where a clerk keys the same customer transfer twice by mistake.
[188] Because the slip happens while entering and executing the transaction, it is an execution error, not external fraud or market risk.
[197] June twenty twenty-six even tested a treasury dealer keying a buy instead of a sell, straight execution error.
[204] Now recall Basel's eight business lines and their betas in a clean three-two-three pattern, because exams test these betas again under operational risk.
[214] Three lines carry an eighteen percent beta: corporate finance, trading and sales, and payment and settlement.
[221] Two lines sit in the middle at fifteen percent: commercial banking and agency services.
[227] And the last three carry twelve percent: retail banking, asset management, and retail brokerage.
[234] Past papers also asked you to match the work to the line. Home loans, deposits and cards for ordinary people are retail banking. Project finance, trade finance, bank guarantees and factoring are commercial banking. Factoring is the one that people put in the wrong place.
[252] Know the key sub-activities too: Corporate Finance at eighteen percent covers underwriting public issues, and Trading and Sales at eighteen percent covers market making, proprietary positions, sales, and treasury.
[266] Agency Services at fifteen percent covers escrow services, custody, corporate agency such as acting as paying agent on bond issues, and corporate trust.
[276] Questions often ask for these betas with no options or test the gap between two lines, such as Payment and Settlement at eighteen percent minus Agency Services at fifteen percent giving three percentage points.
[290] Business-line betas and sub-activity mappings such as project finance, escrow services, and market making have appeared in December twenty twenty-three, June twenty twenty-five, and December twenty twenty-five.
[302] One frequent slip to avoid: project finance sits inside commercial banking at fifteen percent, not corporate finance at eighteen percent.
[311] Map one quick branch slip: a data-entry clerk types an extra zero on a corporate wire, triggering a regulatory penalty.
[320] The cause is people and process; the effect is regulatory penalty or customer restitution; the event type is execution, delivery, and process management; and the business line is payment and settlement.
[333] Check two definition rules while they are fresh. First, does legal risk sit inside operational risk, or outside it?
[346] Inside, while strategic and reputational risk sit outside. Second, which business line and beta hold project finance?
[359] Commercial banking at fifteen percent. So operational risk includes legal risk and excludes strategic and reputational risk. We sort it by four causes, six effects, seven Basel event types, and eight business lines at eighteen, fifteen, and twelve percent betas.
## Chapter 2 · Principles and organisation structure
[378] Now turn from classification to governance, looking at the principles that guide operational risk and who owns each layer inside the bank.
[390] In March twenty twenty-one, Basel updated its Principles for the Sound Management of Operational Risk to twelve principles.
[398] RBI's Guidance Note on Operational Risk Management and Operational Resilience expands that to seventeen principles grouped into three pillars.
[408] Those three pillars are Prepare and Protect, Build Resilience, and Learn and Adapt.
[415] RBI's Guidance Note casts a wide net: it covers every commercial bank, including Small Finance Banks, Payments Banks, Regional Rural Banks, and Local Area Banks.
[426] Beyond commercial banks, it applies equally to cooperative banks, All-India Financial Institutions, and NBFCs including Housing Finance Companies.
[436] Under this Guidance Note, operational disruptions stem from events such as cyber attacks, technology failures, natural disasters, pandemics, fraud, or third-party vendor failures.
[449] Note one common distractor in except questions: routine poor customer service is not treated as an operational disruption event under this resilience framework.
[460] Scope and disruption-cause except questions on RBI's Guidance Note appeared in the December twenty twenty-four exam.
[467] Inside the bank, governance runs through three lines of defence under the Board and its Risk Management Committee.
[474] At the executive level, the Operational Risk Management Committee, ORMC, coordinates operational risk policy across business units.
[483] Line one is Business Unit Management: branch and product teams own their daily operational risks and controls.
[490] Line two is the independent Operational Risk Management Department, ORMD, alongside Compliance: they design the framework, challenge line one, and track risk metrics.
[502] Line three is Internal Audit. Many officers assume internal audit manages operational risk, yet audit provides independent assurance only and never manages the risk.
[515] Two quick governance checks. First, how many principles sit in RBI's Guidance Note on Operational Risk Management and Operational Resilience?
[528] Seventeen principles across three pillars, building on Basel's twelve principles of twenty twenty-one. Second, which line of defence does ORMD occupy?
[543] The second line of defence. So Basel gives twelve principles, and RBI gives seventeen across three resilience pillars. Business units manage daily risk, independent ORMD challenges them, and internal audit provides assurance without running the risk.
## Chapter 3 · Tools: mapping, RCSA, loss data, and KRIs
[560] With governance clear, look at the five practical tools a bank uses to spot operational risk before losses hit the profit-and-loss account.
[572] Tool one is business process mapping: charting every step of a workflow end to end to expose bottlenecks and control gaps.
[581] Tool two is Risk and Control Self-Assessment, RCSA, often paired with scorecards, where teams score inherent risk, control strength, and residual risk.
[591] Books also turn that score into one number. Multiply probability by impact. Then multiply by the part that the control does not cover. And take the square root, which only brings the product of two scores back to the size of one.
[606] A teller fraud has probability five and impact eight, and the controls stop twenty-five percent of it. What is the risk level?
[626] Five times eight is forty. Seventy-five percent is left, so thirty. The square root of thirty is about five point four eight.
[634] The slip is to multiply by the control itself. A stronger control must bring the risk down, never up.
[642] Tool three is operational risk event and loss data, logging internal losses along with near misses and outsourced-agent losses.
[650] Banks plot every loss on a frequency-versus-severity matrix to separate routine small errors from rare catastrophic tail shocks.
[659] Tool four is Key Risk Indicators, KRIs: forward-looking numbers tied to controls, such as failed transaction counts, staff turnover, or overdue reconciliations.
[672] Keep RCSA and KRIs cleanly apart: RCSA is a periodic self-check of controls, whereas KRIs are live early-warning dials that flash before a loss lands.
[685] Think of RCSA as your annual health checkup, and KRIs as your smartwatch heart-rate alert.
[692] Tool five is scenario analysis, where experts stress-test rare, severe tail events and benchmark them against internal and external loss data.
[702] Check these tools briefly. First, which tool tracks live early-warning trends against limits: RCSA, or KRIs?
[715] KRIs. Second, why do banks run scenario analysis alongside historical loss data?
[726] To capture rare, severe tail events that have not yet occurred in internal history. So a bank works in this order: process mapping, periodic Risk and Control Self-Assessment, frequency-versus-severity loss databases, live Key Risk Indicators, and scenario analysis for the rare shocks.
## Chapter 4 · Measurement, mitigation, and operational resilience
[745] Now move to capital measurement and operational resilience. First, one quick bridge check: which two dimensions classify every loss in a loss database?
[760] Frequency and severity. Now the capital for all this. You worked these sums in the operational risk capital class, so we go fast and stop only where the exam sets traps.
[771] Under RBI's in-force rules, Indian commercial banks use the Basic Indicator Approach, BIA: fifteen percent alpha times three-year average positive gross income, dropping any zero or negative year from both sum and count.
[787] For the new Basel Three Standardised Approach, RBI issued the final amendment in October twenty twenty-six, taking effect from first April twenty twenty-seven.
[796] It replaces BIA using a Business Indicator, a scale measure of interest, service, and financial income across twelve, fifteen, and eighteen percent buckets, scaled by an Internal Loss Multiplier that adjusts capital up or down using the bank's own ten-year loss history.
[815] For Basel background knowledge, remember the older Standardised Approach, TSA, using eight business-line betas, and the Advanced Measurement Approach, AMA, built on four inputs: internal loss data, external loss data, scenario analysis, and business environment and internal control factors.
[834] Remember the one TSA rule that differs from BIA: under TSA, a negative year's total counts as zero, yet you still divide by three.
[845] Do not mix up the insurance rule either: Basel's AMA allowed insurance to cut the capital charge by up to twenty percent, yet that is a Basel AMA rule, not an Indian BIA rule.
[859] In India, insurance complements internal controls such as segregation of duties and dual control, and never substitutes for them.
[868] Finally, operational resilience assumes disruptions will happen: banks map critical operations, oversee third- and fourth-party vendor chains, and test business continuity plans.
[880] If a bank's Business Continuity Plan is improper or untested, the resulting risk is operational risk, because failed recovery controls stop critical services from running during an outage.
[893] Never label an improper Business Continuity Plan as strategic risk or liquidity risk; it sits squarely inside operational risk.
[902] Two continuity numbers matter on exam day: Recovery Time Objective, RTO, sets maximum acceptable downtime before systems return, such as four hours; Recovery Point Objective, RPO, sets maximum acceptable data loss, such as fifteen minutes of transactions.
[921] Check three measurement and resilience facts briefly. First, what is the insurance recognition cap under Basel's Advanced Measurement Approach?
[934] Twenty percent under Basel AMA, and remember it does not apply under India's Basic Indicator Approach.
[942] Second, in business continuity planning, does Recovery Time Objective measure maximum acceptable downtime, or maximum acceptable data loss?
[955] Maximum acceptable downtime before critical operations must resume.
[960] Third, what does Recovery Point Objective measure during a disaster recovery test?
[970] The maximum acceptable age of data loss before systems recover. So Indian banks hold fifteen percent BIA capital on positive gross income, with the Basel Three Standardised Approach arriving on first April twenty twenty-seven. Insurance complements controls without an Indian BIA cap. And resilience is tested by recovery speed, RTO, and data tolerance, RPO.
## Trap Cards & Practice
[995] Now work a crisp two-step BIA case for Godavari Bank where you derive the capital charge first and then convert it into RWA.
[1004] Godavari Bank reports Gross Income of two hundred and forty crore in Year one, negative thirty crore in Year two, and three hundred crore in Year three.
[1013] Step one: find the BIA operational risk capital charge, remembering to drop the negative Year two from both sum and count.
[1035] Two hundred and forty plus three hundred equals five hundred and forty crore, divided by two gives two hundred and seventy crore average positive gross income, times fifteen percent equals forty point five crore.
[1048] Step two: convert that forty point five crore capital charge into Operational Risk RWA by multiplying by twelve point five.
[1072] Forty point five times twelve point five equals five hundred and six point two five crore. That twelve point five factor comes from Basel's eight percent minimum capital floor, never one hundred over nine.
[1085] One quick event check before our exam round: a bank's core banking system crashes for six hours. Which Basel event type is that?
[1097] Business disruption and system failures.
[1104] Let us try six exam-style questions now. Question one: a forex dealer instructed to sell two lakh fifty thousand euros accidentally enters a buy order in the system. Name the error type and Basel event category.
[1124] Execution error under Execution, Delivery, and Process Management, because reversing a trade direction is an internal order-execution failure.
[1133] Question two, three brief statements. One: technology risk and cyber hacking fall under operational risk. Two: strategic risk is part of Basel's operational risk definition. Three: an untested Business Continuity Plan creates operational risk. Which statements are right?
[1164] Statements one and three only, because Basel explicitly excludes strategic and reputational risk from operational risk.
[1171] Question three: in RBI's three lines of defence, which line owns day-to-day operational controls?
[1182] The first line, business unit management, while independent risk management is the second line and internal audit is the third.
[1190] Question four, no options: under Basel's Standardised Approach for Operational Risk, what is the difference in percentage points between the beta for Corporate Finance and the beta for Retail Brokerage?
[1210] Six percentage points, because Corporate Finance carries an eighteen percent beta and Retail Brokerage carries a twelve percent beta.
[1218] Question five: a bank earns fees as paying agent on a corporate bond issue and from underwriting a public share issue. Name the two business lines and their betas.
[1236] Agency Services at fifteen percent for the paying agent role, and Corporate Finance at eighteen percent for underwriting.
[1242] Question six: which capital approach must Indian commercial banks adopt for operational risk from first April twenty twenty-seven?
[1256] The new Basel Three Standardised Approach built on the Business Indicator.
## Map Recap & Close
[1260] Say the seven events, the three lines and the tools to yourself while the map is still empty. First box: what is inside operational risk, and what stays out?
[1277] Legal risk sits inside while strategic and reputational sit outside, mapped across four causes, six effects, seven event types, and eight business lines at eighteen, fifteen, and twelve percent betas. Next two boxes: who guards it, and with which tools?
[1300] Twelve Basel principles and seventeen RBI principles across three resilience pillars, and three lines of defence. The tools are process mapping, RCSA, loss data, live KRIs, and scenario analysis. And the last box: capital, and getting back on our feet?
[1322] Fifteen percent BIA in force today, Basel Three Standardised Approach arriving first April twenty twenty-seven, controls backed by insurance, and tested BCP with RTO and RPO.
[1335] Try this on the bus: all seven Basel event types from memory, with one real branch example beside each.
[1343] Next class we enter liquidity risk: a rumour on WhatsApp, a Monday morning branch queue, and why a profitable bank can still fail.
[1352] A forged cheque, a dead ATM network, a flooded data centre: you can now name, measure and plan for each. Step away from the screen for a while. Next class, we meet a bank that is profitable yet runs short of cash.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
