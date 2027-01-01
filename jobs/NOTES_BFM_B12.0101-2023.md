# Write the notes of one class: CAIIB Bank Financial Management · class B12: Operational risk · 2027-01-01 20:23 IST

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   (its first line: "Answer them on paper first. The next page has the answers."), "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
4. **Letters are large, so a page holds little.** Together the blocks of one page hold at most 95 words (a page with a picture or a sum at most 70). Split an idea rather than fill a page.
   Each page has a heading of at most 30 letters that says the idea ("TT sits next to the market"), not a label ("Concept 1").
5. Sums: a basic calculator only. KEYS go from left to right, one number or sign a key, and must give exactly the answer written. Money as ₹34,10,876, dollars as 40,000 dollars or USD 40,000.
6. Every trap block names the wrong idea and why it is wrong. At least three in the notes.

## The form: one JSON file, exactly like the example below
Blocks you may use (each is one object in "b"): {"p": "text"} · {"key": "the one line to remember"} · {"trap": "text"} · {"head": ["…","…"], "row": [["…","…"], …]} a table of two or three columns, 3 to 7 rows ·
{"map": {"root": "…", "arms": [["name", ["leaf", …]], …]}} 4 or 6 arms, 2 or 3 leaves each, a leaf at most 8 words · {"sides": [["small line", "Big words", "text"], ["…", "…", "…"]]} two things against each other ·
{"rungs": [["name", "figure or word", "why"], …], "mid": 2} a ladder or an order, top first, 3 to 6 rungs ("mid" = the number of the rung in the middle, counted from 0; leave it out if there is none) ·
{"calc": {"t": "what we work out", "keys": ["85.40","×","0.9995","="], "a": "85.3573", "note": "only if needed"}} · {"steps": [["Step", "what to do"], …]} · {"ask": ["…", …]} numbered questions or answers · {"gaps": [["question", "short answer"], …]}
**Two stars** make words bold. Inside a text use only ’ “ ” as quote marks, never the straight one. "at" is the second of the video where the idea begins, taken from the lines below. "line" on top: at most 12 words, what the reader can do after this class. "title": at most 45 letters.
"id": "B12", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

Save it as **from_gemini.md** in this folder: the JSON and nothing else before it; under it a line "MODEL:" with which Gemini and model you are, and a line "DOUBTS:" with anything in the class you think is wrong.
Write it yourself, page by page; do not write a program for it. Before you save, read each page as the student: is it clear without the video? Is each sum right, key by key? Is every important point of the class there?

## The example: another class, as it should look (do not copy its words)
{"id": "A01", "title": "Forex buying and selling rates", "line": "Pick the side, build the four rates, name the rate for any deal.", "video": "…", "rule": "FEDAI Rules, 10th edition, as at 31 Dec 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Whose price? The bank’s", "arms": [
      ["Which side?", ["In: the bank buys", "Out: the bank sells", "B for buying, B for below"]],
      ["Which rung?", ["TT: money moves together", "Bill means burden: one rung further out", "Collection means TT buying"]],
      ["Which margin?", ["The bank sets its own", "Buying: taken off the bid", "Selling: added to the ask, then the bill margin on TT selling"]],
      ["Deal undone?", ["Flip the side, on TT", "Unpaid import bill: no flip", "A booked contract beats the board"]]]}}]},
  {"t": "Which side of the counter?", "at": 79, "b": [
    {"p": "The rate on the board is the **bank’s** price, not the customer’s. So ask one thing: is the foreign currency coming in, or going out?"},
    {"sides": [["Dollars come in", "Bank buys", "It pays fewer rupees. An exporter’s bill, money a son sends home."], ["Dollars go out", "Bank sells", "It takes more rupees. College fees abroad, an importer paying his supplier."]]},
    {"key": "B for buying, B for below: the buying rate is the lower number."},
    {"trap": "“The father is **buying** dollars, so he gets the buying rate.” No. His dollars leave the bank, so the bank sells. He pays the higher rate."}]},
  {"t": "The ladder: five rungs", "at": 235, "b": [
    {"p": "Market today: 85.40 bid, 85.42 ask. The bank adds its own margin on both sides."},
    {"rungs": [["Bill selling", "85.6337", "Import bill: documents to handle"], ["TT selling", "85.5054", "Money goes out, nothing more to do"], ["Market", "85.40 / 85.42", "Bid and ask. The gap is the spread: 2 paise"], ["TT buying", "85.3573", "Dollars already in the Nostro"], ["Bill buying", "85.2719", "Bank pays now, dollars come weeks later"]], "mid": 2},
    {"key": "TT sits next to the market. Bill means burden, so one rung further out."}]},
  {"t": "Build the two buying rates", "at": 509, "b": [
    {"p": "Turn the margin into a multiplier: divide it by 100, then take it from 1. Both buying rates come off the **bid**."},
    {"calc": {"t": "TT buying, margin 0.05%", "keys": ["85.40", "×", "0.9995", "="], "a": "85.3573"}},
    {"calc": {"t": "Bill buying, margin 0.15%", "keys": ["85.40", "×", "0.9985", "="], "a": "85.2719"}},
    {"p": "The exporter’s bill of 40,000 dollars, bought today:"},
    {"calc": {"t": "Rupees for the exporter", "keys": ["40000", "×", "85.2719", "="], "a": "₹34,10,876", "note": "Before the interest for the waiting days, which is charged separately."}}]},
  {"t": "Build the two selling rates", "at": 475, "b": [
    {"p": "Selling is a staircase. First the ask becomes TT selling. Then bill selling is built **on TT selling**."},
    {"calc": {"t": "TT selling, margin 0.10%", "keys": ["85.42", "×", "1.001", "="], "a": "85.50542", "note": "On the board: 85.5054. Carry the full figure to the next step."}},
    {"calc": {"t": "Bill selling, margin 0.15%", "keys": ["85.50542", "×", "1.0015", "="], "a": "85.6337"}},
    {"calc": {"t": "The father’s 18,000 dollars", "keys": ["18000", "×", "85.5054", "="], "a": "₹15,39,097.20"}},
    {"trap": "85.5481 means you added the bill margin to the ask. If a question names another base, follow the question."}]},
  {"t": "Which rate for which deal", "at": 694, "b": [
    {"row": [["Money received from abroad", "TT buying"], ["Export bill bought, discounted or negotiated", "Bill buying"], ["Export bill sent on collection, once the dollars arrive", "TT buying"], ["Money sent abroad", "TT selling"], ["Advance payment for an import", "TT selling"], ["Import bill paid (retired)", "Bill selling"], ["Any of these with a forward contract", "The contract rate"]], "head": ["The deal", "The rate"]},
    {"trap": "Collection looks like a bill, so many write bill buying. But the bank pays only after the money has come. It waits for nothing: **TT buying**."}]},
  {"t": "When a deal goes wrong", "at": 809, "b": [
    {"key": "Undo means flip, on TT."},
    {"row": [["Export bill bought, buyer does not pay", "TT selling"], ["His dollars come after all", "TT buying, or the contract rate"], ["Forward purchase contract cancelled on its date or after", "TT selling"], ["Forward sale contract cancelled on its date or after", "TT buying"], ["Import bill paid under an LC, importer does not pay", "Bill selling, or the contract rate"]], "head": ["What happened", "The rate"]},
    {"p": "The last row is **not** an undo: the bank did sell the dollars, and the sale stands."},
    {"p": "Turning unpaid dollars into a rupee debt is called **crystallisation**. Each bank’s own policy sets the day; in a sum, the case gives it."}]},
  {"t": "One full case, as asked today", "at": 1110, "b": [
    {"p": "An importer retires a bill for **25,000 dollars**. No forward contract. Market 84.60 / 84.64. Margins: TT selling 0.15%, bill selling 0.20%, TT buying 0.05%."},
    {"steps": [["Side and rung", "Dollars go out, import bill: bill selling."], ["TT selling", "84.64 × 1.0015 = 84.76696"], ["Bill selling", "× 1.002 = 84.9365"], ["Rupees", "25,000 × 84.9365 = **₹21,23,412.50**"]]},
    {"trap": "The TT buying margin is given only to tempt you. And 84.8093 is the planted option: the bill margin put straight on the ask."}]},
  {"t": "Your turn: six questions", "at": 1255, "b": [
    {"p": "Answer all six on paper first. The next page has the answers."},
    {"ask": ["Market 84.60 / 84.64, TT buying margin 0.05%. A customer receives 10,000 dollars. How many rupees?", "An exporter cancels his forward purchase contract on the due date. Which rate?", "True or false: FEDAI fixes the margin banks charge.", "The bank negotiates an export bill today. Which rate?", "Bill selling margin 0.20%. What do you multiply TT selling by?", "Which rate is the lowest on the board, and why?"]}]},
  {"t": "The answers, with the reason", "at": 1255, "b": [
    {"ask": ["**₹8,45,577.** Dollars come in, already in the Nostro: 84.60 × 0.9995 = 84.5577, then × 10,000.", "**TT selling.** The bank had agreed to buy, so it undoes that by selling.", "**False.** FEDAI says which rate fits which deal. Each bank sets its own margin.", "**Bill buying.** The bank pays now and waits weeks for the dollars.", "**1.002.** Divide the percent by 100 and add it to 1.", "**Bill buying.** The bank carries the bill until the money arrives, so it pays least."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1428, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [["Dollars in, dollars out?", "In: buys. Out: sells"], ["Which number is buying?", "The lower one"], ["Five rungs, top first?", "Bill selling, TT selling, market, TT buying, bill buying"], ["Bill selling is built on?", "TT selling, not the ask"], ["0.15% up, 0.15% down?", "× 1.0015, × 0.9985"], ["Export bill on collection?", "TT buying"], ["A deal is undone?", "Flip the side, on TT"], ["Unpaid import bill?", "No flip: bill selling"], ["He has a booked contract?", "The contract rate"]]}]}
 ]}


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
