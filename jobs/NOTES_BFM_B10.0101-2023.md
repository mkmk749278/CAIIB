# Write the notes of one class: CAIIB Bank Financial Management · class B10: Expected Loss (PD, LGD, EAD), Altman Z-Score and CreditMetrics · 2027-01-01 20:23 IST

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
"id": "B10", "video" and "rule" exactly as: {"video": "02VzyxCZU60", "rule": "Rules as at 31 December 2026"}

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
## Warm-up
[0] Tonight we leave the dealing floor behind and walk straight to the credit desk, where the largest slice of any Indian bank's risk sits.
[9] First, check the short sum from last class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Take a moment to work out the one-day VaR and the four-day VaR.
[33] One-day VaR is fifty times one percent times two point three three, which gives one point one six five crore. Four-day VaR multiplies by the square root of four, which is two, giving two point three three crore.
[47] One quick bridge from our Basel classes: under the Foundation Internal Ratings-Based approach, Foundation IRB, who supplies Loss Given Default, LGD?
[61] The regulator supplies LGD, while the bank estimates only Probability of Default, PD.
[68] Tonight's unit carries heavy exam weight: Expected Loss sums, Altman's Zed-score, and CreditMetrics show up repeatedly in recent papers.
[77] Tonight we see who governs credit risk inside a bank, calculate Expected Loss across different facilities, and score a corporate borrower. For the second half you will want a pen.
## Opening
[88] Picture a mid-corporate branch on Monday morning where two companies each request a twenty-crore term loan.
[94] Hosur Precision Tools carries a one percent chance of default, while Krishnapatnam Infra carries a five percent chance.
[101] Same twenty-crore loan size, yet very different average expected losses. Should the bank cover that average expected loss from its capital, or from loan pricing and provisions?
## Chapter 1 · What credit risk is, where it lives, and who runs it
[116] Keep that answer in mind; we test it once the numbers are on the board. First, credit risk is the possibility of loss when a borrower's or counterparty's credit quality deteriorates.
[127] It is tempting to think credit risk lives only inside loans, yet that is incomplete.
[133] Under RBI's Guidance Note on Credit Risk Management, credit risk arises in five places, and direct lending is only the first.
[141] Second is non-fund facilities, guarantees and letters of credit, when they crystallise, meaning the bank has to pay out and the customer fails to reimburse.
[150] Third is treasury operations when a counterparty stops paying; fourth is securities trading when settlement fails; and fifth is cross-border exposures when a sovereign restricts foreign-currency transfers.
[163] Credit risk has two distinct components. First is default risk: outright inability or unwillingness to pay principal or interest.
[172] In a bank's quarterly risk report, even delayed repayments or overdue instalments from large borrowers signal credit risk well before formal default, because cash-flow strain weakens repayment capacity.
[187] For instance, if three large textile borrowers delay their term-loan instalments by forty days, the branch flags rising credit risk immediately rather than waiting for non-performing asset status.
[199] One recent paper, June twenty twenty-six, described repayment delays by borrowers and asked which risk that is. Credit risk.
[208] In a multi-risk report case, delayed borrower instalments often sit beside liquidity or market numbers; link payment delays straight to credit risk, not liquidity or operational risk.
[221] The second component is credit-spread or downgrade risk: portfolio value drops because credit quality weakens or is perceived to weaken, even without an outright default.
[232] Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow RBI's twelve October two thousand two Guidance Note on Credit Risk Management.
[248] That framework runs across four stages, identify, measure, monitor and control, and mitigate, resting on three building blocks: Policy and Strategy, Organisational Structure, and Operations and Systems.
[263] Now trace the four-tier governance pyramid from the top down. At the apex sits the Board of Directors.
[270] The Board holds overall responsibility, approves the credit risk strategy, risk appetite, comprehensive policy, and aggregate limits, while senior management implements them.
[281] Tier two is the Risk Management Committee of the Board, RMCB, the same committee you met in the market risk class. The CEO and the risk heads may sit there, but the majority must be non-executive directors. It meets at least quarterly, with a quorum of three members.
[298] An independent director chairs the RMCB, and it coordinates integrated risk management across credit, market, and operational risk.
[307] Tier three is the executive Credit Risk Management Committee, CRMC, headed by the Chairman, CEO, or Executive Director, alongside the heads of Credit, Treasury, Credit Risk Management Department, and the Chief Economist.
[321] Watch this classic governance trap: who decides prudential limits on large credit exposures, the Credit Department, or the CRMC?
[334] The CRMC, never the Credit Department. The CRMC implements Board policy, recommends rating standards, and decides delegation of sanction powers and prudential limits on large credit exposures.
[347] Tier four is the Credit Risk Management Department, CRMD, strictly independent of the Credit Administration Department. Notice the one-letter anchor: CRMC ends in C for Committee, the executives who set prudential limits; CRMD ends in D for Department, the independent risk staff who measure risk, enforce limits, design rating systems, and run loan reviews.
[374] RBI mandates strict separation between credit risk management and credit sanction. Under the twenty twenty-five Governance Directions, the Chief Risk Officer, CRO, holds a fixed tenure with Board approval and carries zero business targets.
[391] The CRO reports directly to the MD and CEO or to the RMCB; if reporting to the MD and CEO, the RMCB meets the CRO quarterly without the MD and CEO present.
[405] Test yourself on three quick governance scenarios. One: if a bank issues a performance guarantee, does that carry credit risk?
[417] Yes, if the guarantee crystallises and the customer fails to pay. Two: a corporate bond loses value after a rating downgrade with no default. Which component of credit risk is that?
[433] Downgrade or credit-spread risk. Three: can a bank's Chief Risk Officer also serve as Chief Financial Officer or Head of Internal Audit?
[447] No. RBI strictly prohibits dual hatting for the CRO.
[451] Credit risk spans loans, guarantees, treasury, settlements, and cross-border transfers, through default or downgrade. And from top to bottom: the Board sets appetite, RMCB coordinates, CRMC sets prudential limits, CRMD enforces independently, and the CRO never wears a second hat.
## Chapter 2 · Identifying and rating the borrower
[473] Now let us step from governance into how a bank spots credit risk before sanction. First, who approves the bank's credit risk appetite, the Board, or the CRMC?
[488] The Board approves risk appetite, while the CRMC implements policy. Before sanctioning any loan, a bank identifies credit risk using five tools.
[498] Five tools work together: independent credit appraisal, rigorous KYC, audited financials checking promoter equity quality, Credit Information Reports from credit bureaus, and industry plus concentration checks.
[512] Appraisal must be the bank's own, never outsourced blindly to a borrower's consultant. And while banks fix Board-approved consumer-credit sub-limits and mandate bureau checks, specific score cut-offs like seven hundred or seven fifty are bank-internal illustrations, not RBI regulatory floors.
[532] Next comes the Credit-risk Rating Framework, CRF. Instead of crude good-or-bad labels, it assigns a summary grade used for credit selection, pricing, portfolio analysis, monitoring, and measuring aggregate risk.
[548] RBI advises using an internal scale distinct from external agency grades like triple-A, for example numeric one to nine where one is safest, so nobody confuses internal and external ratings.
[562] Quick check on scope: should a bank rate only large corporate loans, or all credit exposures?
[572] All exposures, because smaller long-tenure loans can also suffer serious credit erosion. And while front-office staff may assign an initial rating, final approval and monitoring must stay with independent risk staff.
[586] For corporate borrowers, a rating model weighs four parameter families: financial risk, business risk, industry risk, and management risk.
[595] Financial risk checks ratios like debt-to-equity and debt service coverage ratio, DSCR; business and industry risk look at market position and cyclicality; and management risk checks integrity, track record, and succession.
[610] Now compare credit rating with credit scoring: which one is used standalone for high-volume retail and small-business loans?
[622] Credit scoring. Retail and small-business lending relies on statistical scorecards, whereas large corporate lending combines quantitative ratios with qualitative business, industry, and management judgement.
[635] Peculiar sectors like real-estate developers, finance companies, and project finance need separate segment-wise rating models. Banks also track rating migration, meaning how borrowers upgrade or downgrade across grades over time.
[650] Overall, banks measure credit risk through three routes: internal credit ratings, external agency ratings under the Standardised Approach, and regulatory IRB parameters, PD, LGD, Exposure at Default or EAD, and maturity.
[666] Check three rating distinctions before we move to numbers. One: name the four corporate rating-parameter families.
[679] Financial, business, industry, and management risk. Two: what is the term for tracking borrowers moving from grade two down to grade five over time?
[693] Rating migration. Three: can the relationship manager who sourced a corporate loan also give final approval to its risk rating?
[705] No, assigning and approving ratings must always be segregated.
[710] So rate all exposures on an internal scale, distinct from external agency grades, and separate who assigns a rating from who approves it. For corporates, weigh financial, business, industry, and management risk. For retail, use credit scoring standalone. And track migration.
## Chapter 3 · Expected Loss, Unexpected Loss, and Risk-Based Pricing
[730] Now let us open the quantitative numbers. One fast check before we do: should a steel manufacturer and a real-estate developer share the exact same rating model?
[744] No, peculiar sectors need their own segment-wise models. Now return to our opening Monday-morning question about Hosur Precision Tools and Krishnapatnam Infra.
[755] If you guessed that bank capital covers the average expected loss, you just spotted the single biggest exam trap in this unit.
[763] Average forecast credit loss is called Expected Loss, EL, and banks treat it as a normal cost of doing business.
[772] Expected Loss is covered by loan pricing, through the interest spread, and by provisions, never by capital.
[779] Peak tail losses that spike far above Expected Loss are Unexpected Loss, UL, and that is what bank capital absorbs.
[788] Here is the core formula in plain words: Expected Loss equals Probability of Default, PD, times Loss Given Default, LGD, times Exposure at Default, EAD.
[800] PD is the one-year likelihood that a borrower defaults. LGD is the percentage of exposure lost if default happens, which equals one minus the recovery rate.
[811] The full forms of PD, LGD, and EAD, and an Expected Loss sum with them, were in June twenty twenty-three and again in June twenty twenty-six.
[821] Watch two common slips on option-less Expected Loss sums: multiplying by the recovery rate directly instead of one minus recovery, and mixing up crore and lakh in the final answer.
[833] EAD is the rupee amount exposed at default: drawn on-balance-sheet balance plus any undrawn commitment multiplied by its credit conversion factor, CCF.
[843] Let us solve Hosur Precision Tools first: EAD twenty crore, PD one percent, LGD forty percent.
[851] Press twenty, times, one percent, times, forty percent, equals zero point zero eight crore, or eight lakh rupees.
[859] Now Krishnapatnam Infra: EAD twenty crore, PD five percent, LGD sixty percent. Press twenty, times, five percent, times, sixty percent.
[869] Zero point six zero crore, or sixty lakh rupees, seven and a half times higher on the exact same loan size, which is why Krishnapatnam pays a higher credit risk premium.
[882] Your turn on a classic trap: EAD is fifty crore, PD is two percent, and the recovery rate is sixty-five percent. Compute Expected Loss.
[901] Zero point three five crore, or thirty-five lakh rupees. Because recovery is sixty-five percent, LGD is one hundred minus sixty-five, which is thirty-five percent.
[912] If you landed on sixty-five lakh, you multiplied by the recovery rate itself. Always subtract recovery from one hundred percent first.
[921] Now suppose a branch portfolio holds three loans whose individual Expected Losses are zero point two four crore, zero point four five crore, and zero point three six crore.
[932] Add them straight across: zero point two four plus zero point four five plus zero point three six equals one point zero five crore.
[941] Portfolio Expected Loss is always the simple sum of individual Expected Losses; correlation matters for Unexpected Loss, never for Expected Loss.
[951] Now work one full branch case in today's exam style across three facilities for a single borrower, Krishna Polymers Limited, where you compute EAD and LGD before finding Expected Loss.
[964] Krishna Polymers holds three facilities at your branch: a term loan, a cash credit limit with an undrawn slice, and a performance guarantee. We will take each facility's numbers one at a time.
[976] Step one, term-loan Expected Loss: forty crore fully drawn, PD two percent, recovery sixty percent so LGD is forty percent. Work forty times two percent times forty percent.
[998] Zero point three two crore, or thirty-two lakh rupees.
[1002] Step two, cash-credit EAD: fifteen crore drawn plus twenty-five crore undrawn at a twenty percent CCF. What is the total EAD?
[1020] Twenty-five times twenty percent is five crore; add fifteen drawn, giving twenty crore EAD.
[1026] Now find cash-credit Expected Loss on that twenty crore EAD at PD two percent and LGD forty percent.
[1039] Zero point one six crore, or sixteen lakh rupees.
[1044] Step three, performance-guarantee EAD: thirty crore face value at a fifty percent CCF. What is the EAD?
[1057] Fifteen crore.
[1058] With fifty percent recovery, guarantee LGD is fifty percent. Now find guarantee Expected Loss on fifteen crore EAD at PD two percent and LGD fifty percent.
[1078] Zero point one five crore, or fifteen lakh rupees.
[1082] Step four, add all three Expected Losses, thirty-two lakh plus sixteen lakh plus fifteen lakh, for Krishna Polymers' total Expected Loss.
[1097] Zero point six three crore, or sixty-three lakh rupees.
[1101] Notice how EAD shifts by facility before you touch Expected Loss: term loans use drawn balance, working capital adds undrawn times CCF, and guarantees convert face value via CCF.
[1114] Under RBI's Interest Rate on Advances Directions, the credit risk premium in a loan's interest spread reflects borrower rating, Expected Loss, and collateral.
[1125] Important borrower-protection rule: a bank cannot raise an existing borrower's credit risk premium simply because market costs rise; it may raise the credit spread only when that borrower's credit risk profile actually deteriorates, backed by a full risk-profile review.
[1142] Under RAROC, Risk-Adjusted Return on Capital, banks also price for Unexpected Loss economic capital against a minimum hurdle rate, which we will build in detail in the profitability classes.
[1155] Note one regulatory timeline: on twenty-seven April twenty twenty-six, RBI issued its three-stage Expected Credit Loss, ECL, provisioning Directions and its revised Basel Three Credit Risk Standardised Directions.
[1170] Both take effect on first April twenty twenty-seven. A May or June twenty twenty-seven paper follows the rules of the thirty-first of December twenty twenty-six, so these are issued and coming, while current asset-classification and capital rules still govern.
[1186] Run three fast checks on Expected Loss. One: what absorbs Unexpected Loss, provisions, or bank capital?
[1198] Bank capital. Two: EAD is ten crore, PD is three percent, and LGD is fifty percent. What is Expected Loss in lakh?
[1216] Fifteen lakh rupees. Three: can a bank raise an existing borrower's credit risk premium just because the bank's own funding costs went up?
[1228] No; credit risk premium rises only when the borrower's own credit risk profile deteriorates, supported by a full review.
[1236] Expected Loss is PD times LGD times EAD, where LGD is one minus recovery and EAD adds undrawn commitments times CCF. Pricing and provisions absorb Expected Loss; bank capital absorbs Unexpected Loss.
## Chapter 4 · Credit Risk Models: CreditMetrics, KMV, and Altman Z-Score
[1253] Now let us meet the three classic credit-risk models that exams love. Warm up with one number: if recovery rate is seventy percent, what is LGD?
[1267] Thirty percent. Now look closely at CreditMetrics, Moody's KMV structural default model, and Altman's Zed-score.
[1275] First is CreditMetrics, developed by JP Morgan in nineteen ninety-seven, a mark-to-market portfolio credit-risk model.
[1283] Keep JP Morgan linked to CreditMetrics, both June twenty twenty-three and June twenty twenty-six asked who developed it.
[1291] Watch a favourite statement trap: examiners sometimes attach the equity-as-a-call-option idea to CreditMetrics, when that belongs to KMV.
[1300] CreditMetrics does not wait for outright default. It starts with a transition matrix showing one-year probabilities of migrating across rating grades, covering upgrades, downgrades, and default.
[1312] It revalues each future rating state using forward credit spreads, meaning projected extra yields for riskier grades, then aggregates portfolio risk using correlations of rating migrations across borrowers.
[1327] Second is the KMV model, built on Robert Merton's nineteen seventy-four structural framework, which treats a company's equity as a call option on its underlying assets.
[1338] Using share-price value and volatility, KMV calculates Distance to Default and maps it to an Expected Default Frequency, EDF, measuring how far firm asset value sits above the debt threshold, called the default point, where default triggers.
[1355] A fourth name sometimes stands in the options: CreditRisk Plus, from Credit Suisse, in nineteen ninety-seven. It looks only at default, like an insurance company counts accidents. Downgrades do not interest it.
[1369] Third is Edward Altman's Zed-score from nineteen sixty-eight, a multiple discriminant analysis statistical model built for listed manufacturing companies.
[1379] It combines five financial ratios to score companies, never individual retail borrowers. In Altman's original test it flagged failing firms correctly about ninety-five percent of the time one year before failure and about seventy-two percent two years before.
[1395] Watch the direction trap: a high Zed-score is not like a high fever; it means the exact opposite.
[1402] Because every weight in the formula is positive, a higher Zed-score means healthier ratios and lower default risk.
[1410] Memorise the three zones cleanly: above two point nine nine is the Safe Zone; one point eight one to two point nine nine is the Grey Zone; and below one point eight one is the Distress Zone.
[1423] Examiners love reversing that sign in statement questions, claiming a higher Zed-score signals higher default risk; higher always means safer.
[1432] Build the five-ratio formula one pair at a time: one point two times X one, which is working capital over total assets; plus one point four times X two, retained earnings over total assets.
[1446] Next carries the heaviest weight: three point three times X three, which is EBIT, earnings before interest and tax, over total assets.
[1454] Then zero point six times X four, market value of equity over book value of total liabilities; and one point zero times X five, sales over total assets.
[1468] Keep two variants in mind: private manufacturers use Zed-prime with book equity in X four, and non-manufacturers use Zed-double-prime, which drops X five.
[1479] Let us score Southern Gears Limited, a listed manufacturer with one hundred crore in total assets.
[1486] Its first three ratios as decimals are: X one zero point one five, X two zero point two zero, and X three zero point one zero.
[1496] X four is market equity sixty over liabilities fifty, which equals one point two zero; and X five, sales over assets, is one point one zero.
[1507] Multiply the first three in order: one point two times zero point one five is zero point one eight; one point four times zero point two zero is zero point two eight; and three point three times zero point one zero is zero point three three.
[1524] Now the last two: zero point six times one point two zero is zero point seven two, and one point zero times one point one zero is one point one zero.
[1535] Adding those five terms gives a Zed-score of two point six one. Which zone does Southern Gears fall into?
[1547] The Grey Zone, sitting between one point eight one and two point nine nine: not in distress yet, yet needing close monitoring.
[1556] Watch the commonest calculator slip: entering fifteen instead of zero point one five for X one inflates the score wildly. Always enter ratios X one through X five as decimals.
[1570] Check three model details while they are fresh. One: which model uses a transition matrix to capture rating upgrades, downgrades, and default?
[1584] CreditMetrics. Two: which ratio carries the heaviest weight in Altman's Zed-score?
[1594] X three, EBIT over total assets, weighted at three point three. Three: if a company's Zed-score is one point six zero, which zone is it in?
[1608] The Distress Zone, since one point six zero is below one point eight one.
[1613] Three models, three ideas. CreditMetrics tracks rating migration through a transition matrix. KMV treats equity as a call option for Distance to Default. And Altman's five-ratio Zed-score puts higher scores in the safe zone above two point nine nine and distress below one point eight one.
[1634] Six fresh questions now, set the way the paper sets them. Question one, no options: a term loan has EAD of eighty crore, PD of four percent, and a recovery rate of seventy-five percent. Find Expected Loss in lakh rupees.
[1662] Eighty lakh rupees. LGD is one hundred minus seventy-five, which is twenty-five percent; eighty times four percent times twenty-five percent equals zero point eight zero crore, or eighty lakh.
[1675] Question two, three brief statements. One: JP Morgan built CreditMetrics. Two: CreditMetrics ignores downgrades and counts only default. Three: KMV treats equity as a call option on assets. Which ones are right?
[1703] Statements one and three only. CreditMetrics is a mark-to-market model that captures upgrades, downgrades, and default through a transition matrix.
[1713] Question three: which of these four is not a credit-risk source under RBI's Guidance Note: direct loans, crystallised guarantees, treasury counterparty default, or a bond price drop caused purely by a general interest-rate hike?
[1733] A bond price drop caused purely by a general interest-rate hike, which is market interest-rate risk rather than credit risk.
[1741] Question four: how many ratios does Altman's Zed-score use, and is it built for individual retail borrowers?
[1753] Five ratios, and no: it scores companies from their financial statements and market value, not individuals.
[1760] Question five, no options: a cash credit facility has thirty crore drawn, twenty crore undrawn at a fifty percent CCF, PD of three percent, and LGD of fifty percent. What is the expected loss, in lakh rupees?
[1790] Sixty lakh rupees. EAD is thirty drawn plus half of twenty, which is forty crore; forty times three percent times fifty percent equals zero point six zero crore, or sixty lakh.
[1803] Question six, spot the one false line: higher Altman Zed means lower risk; EBIT over assets has the top weight of three point three; bank capital covers Expected Loss; pricing and provisions cover Expected Loss. Which one is false?
[1829] Bank capital covers Expected Loss is false: bank capital absorbs Unexpected Loss, while pricing and provisions absorb Expected Loss.
## Close
[1838] One final tie-breaker before we close the folder: a credit conversion factor changes which of the three, PD, LGD, or EAD?
[1850] EAD, by turning undrawn commitments into exposure.
[1857] The credit desk in four boxes. You start: who governs credit risk, from the top down?
[1869] Governance keeps risk independent from sanction, with CRMC setting prudential limits, CRMD enforcing them, and an independent CRO; rating covers all exposures on an internal scale, keeping scoring for retail.
[1885] In numbers, pricing and provisions cover Expected Loss while capital covers Unexpected Loss; and among the models, CreditMetrics tracks migration, KMV reads equity as a call option, and higher Altman Zed-scores mean safer firms.
[1902] Four pieces, one picture: who governs credit risk, rating against scoring, Expected Loss across facilities, and Altman's Zed-score.
[1912] Your turn at home: find Altman's Zed-score and its zone for these five decimal ratios. X one zero point zero five, X two zero point one zero, X three zero point zero five, X four zero point five zero, and X five zero point nine zero.
[1932] Next class we move from measuring credit risk to controlling it after sanction, opening loan files six months later to spot early warning signals before an account turns bad.
[1943] Now you can measure a borrower before he defaults. Leave that Zed-score sum on your desk for the morning. Next class we open the files after the loan is given.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
