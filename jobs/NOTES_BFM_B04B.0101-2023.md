# Write the notes of one class: CAIIB Bank Financial Management · class B04b: ICAAP, SREP and Pillar Three Disclosures (Basel Pillar 2 and 3) · 2027-01-01 20:23 IST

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
"id": "B04b", "video" and "rule" exactly as: {"video": "-Z0jIXF-elM", "rule": "Rules as at 31 December 2026"}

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
[0] Suppose a bank meets every Pillar One ratio, yet half its loans sit in one struggling industry and interest rates jump overnight against its fixed deposits. Neither of those risks carries a Pillar One capital charge.
[15] That takes us straight to last class's thinking exercise: Pillar One holds capital for three risks. Which three?
[27] Credit risk, market risk and operational risk. Now think of one real risk your own branch faces that none of those three covers.
[41] Good answers include too many loans to one borrower or industry, called concentration risk; interest rates moving against the bank's loans and deposits, called interest rate risk in the banking book; running short of cash; a poor strategic decision; or a hit to the bank's reputation. Every one is real, and none has a Pillar One charge.
[63] That also answers last class's closing question about who checks the bank's own check: Pillar Two puts two mirrors facing each other, the bank checking itself and the regulator checking the bank, while Pillar Three opens a shop window so the market can see it all. Today we cover both.
## Chapter 1 · Pillar Two: the four principles
[83] Start with the purpose. Pillar One is a minimum, for three risks. Pillar Two's job, in Basel's words, is to make sure banks have enough capital for all the risks in their business, and to push them to manage risk better.
[98] In India, RBI calls Pillar Two the Supervisory Review and Evaluation Process, SREP. Hold on to that name, because we come back to it in full shortly.
[110] Pillar Two closes three kinds of gap: risks Pillar One counts only partly, like credit concentration; risks Pillar One does not count at all, like interest rate risk in the banking book or strategic risk; and forces outside the bank, like the business cycle.
[127] Pillar Two has one more job: when banks use their own internal models under Pillar One, the supervisor must keep checking that those models still deserve approval.
[138] Watch a common coaching-key slip: some notes say Pillar Two asks for capital against credit, market and operational risk. That is Pillar One's list. Pillar Two's answer is all material risks, meaning those three plus everything Pillar One misses.
[155] And one more idea people miss. More capital is not the only answer to more risk. Basel says a bank can also tighten limits, raise provisions, and fix its controls. Capital can't stand in for a broken process.
[171] Basel laid down four key principles for supervisory review. Think of the first one: who should assess the bank's capital first, before anyone else steps in?
[184] The bank itself. Principle one: a bank should have a process for judging its overall capital against its risk profile, and a strategy for keeping its capital there.
[196] Principle two: the supervisor reviews and evaluates that process, and acts if it is not satisfied. Principle three: the supervisor expects banks to operate above the minimum ratios, and can require more than the minimum.
[211] Principle four: the supervisor should step in early, before capital falls below the minimum, and demand quick repair if it does.
[219] Here is a clean way to remember them, using RBI's own split: Principles One and Three are what is expected of the bank, while Principles Two and Four are the supervisor's job.
[231] In June twenty twenty-three the paper asked which option is not one of these four principles. In December twenty twenty-three it simply asked how many there are.
[241] Under Principle Three, banks run above the minimum because ratios move as business moves, raising fresh capital in a hurry is costly, and dropping below the line is serious. A cushion is simply practical sense.
[256] And under Principle Four, early intervention lets the supervisor watch the bank more closely, restrict its dividends, ask for a capital restoration plan, or demand fresh capital right away.
[267] Pause on those four principles: which two describe the supervisor's job?
[276] Two and four.
[281] So hold Pillar Two cleanly: Pillar Two covers all material risks, not just Pillar One's three, with Principles One and Three on the bank and Principles Two and Four on the supervisor.
## Chapter 2 · The bank's own mirror: ICAAP
[294] Principle One asks every bank to run an internal capital assessment process. What is that process called?
[305] The Internal Capital Adequacy Assessment Process, ICAAP. Say the full form slowly once, because it is asked directly: Internal, Capital, Adequacy, Assessment, Process.
[320] Under it, the bank makes its own assessment of all its risks and holds enough capital for them, on top of its Pillar One calculation.
[329] ICAAP came up in every shift of July twenty twenty-four and again in December twenty twenty-six. Mostly they ask who approves it and what goes into the document.
[340] Every bank must maintain an ICAAP at two levels: solo, for each banking entity in the group, and consolidated, for the group as a whole. Even a foreign bank operating in branch mode here must prepare one for its Indian business.
[356] Now pause on ownership: who bears ultimate responsibility for the ICAAP, the risk department or someone higher?
[368] The Board of Directors. Ultimate responsibility for designing and running the ICAAP belongs to the Board, or to the chief executive officer for a foreign bank in branch mode. The Board approves its structure, and at least once a year checks and documents whether it is meeting its objectives.
[388] Beneath the Board sit the risk function and the Chief Risk Officer, CRO, independent of business lines and reporting straight to the top. The Board also needs a management information system, MIS, that delivers the full risk picture on time, including off-balance-sheet exposures.
[407] Every material risk goes into the ICAAP. RBI's illustrative list has fifteen items; you don't need all fifteen by heart, just know the major ones: interest rate risk in the banking book, concentration, liquidity, settlement risk when a trade fails to settle, reputational, strategic, model risk when a bank's own formula misreads risk, and the newer ones, cyber and outsourcing.
[435] So what does a serious ICAAP look like? Basel looks for five things. The Board watches. Capital is properly assessed. Every risk is counted, not only the easy ones. Results are reported. And someone inside the bank checks the whole process.
[454] RBI also names one risk specifically for Indian borrowers: currency-induced credit risk. When a borrower holds an unhedged foreign currency loan and the rupee falls, their repayment trouble turns into the bank's credit loss, so the ICAAP must quantify it.
[471] A small bank does not need a complex mathematical model. The rule is proportionality, meaning the sophistication matches the bank's size and complexity; a simple bank can start from its biggest losses over the last three to five years and a short list of its main risks.
[488] Still, every ICAAP must look forward rather than just backward, be reviewed independently, and include stress tests, the what-if tests from our second class.
[499] Stress-testing depth scales by bank size, measured by total risk-weighted assets, where one billion equals one hundred crore. Group A, above two thousand billion rupees or two lakh crore, runs the full programme including regular reverse stress tests. Group B sits between five hundred billion and two thousand billion, or fifty thousand crore to two lakh crore. Group C, below five hundred billion or fifty thousand crore, runs at least simple sensitivity tests that shock one variable at a time.
[531] Reverse stress test: start from the result, the bank's capital wiped out, and ask what would have to happen to get there. The big banks must do it regularly.
[543] Then comes the paper itself. The Board-approved ICAAP document goes to RBI's Department of Supervision every year, by the end of the first quarter of the financial year, meaning the end of June. It also looks ahead: how much capital the bank will need in the coming year, and how it plans to get there.
[563] It has eight sections, running from the executive summary to how the bank uses the ICAAP inside daily decisions. RBI expects it to drive real capital allocation, pricing and budgets, not sit unread in a file.
[579] The eight sections read in order. The summary, and the background of the bank. Where it stands today and where it wants to go. How much capital that needs. What could go wrong, and how the risks add up. Who has tested it. And how the bank really uses it.
[597] The last one has a name of its own, the use test. If nobody opens the paper before giving a big loan, the bank has failed the use test.
[607] Check. Who bears the ultimate responsibility for a bank's ICAAP, and at what levels must it be prepared?
[618] The Board of Directors, and at two levels, solo and consolidated.
[623] So ICAAP is the bank's own forward-looking mirror, solo and consolidated, owned by the Board, and sent to RBI by the end of June.
## Chapter 3 · R-B-I's mirror: SREP
[634] Now step to the second mirror: what does RBI call Pillar Two in India?
[644] SREP, the Supervisory Review and Evaluation Process. The bank inspects itself through the ICAAP, and RBI inspects that self-assessment through the SREP.
[658] Keep that favourite exam pair sharp: ICAAP is done by the bank, while SREP is done by RBI. Any option saying the bank conducts the SREP is wrong.
[670] RBI runs the SREP as part of its risk-based supervision, using the bank's off-site returns and its annual ICAAP document.
[679] During SREP, RBI checks whether the ICAAP fits the bank's size and risks and whether the capital it arrives at is enough. RBI does not try to force the Pillar One ratio and the ICAAP number to match, because they cover different risks.
[696] If RBI is not satisfied, it can require capital above the minimum and set a higher ratio for that bank. That Pillar Two add-on sits on top of the capital buffers you'll meet next class.
[708] RBI can also hold direct dialogue with top management and bring in independent external experts to review the ICAAP.
[716] Check. Who conducts the SREP, and can RBI ask one bank to hold more than the minimum ratio?
[727] RBI conducts it, and yes, it can, under Pillar Two.
[732] Hold both mirrors side by side: ICAAP is done by the bank, SREP is done by RBI, and RBI can require a Pillar Two capital add-on above the minimum.
## Chapter 4 · Pillar Three: the shop window
[745] Now open the shop window: what is Pillar Three built around?
[753] Disclosure. The idea is market discipline. If depositors, investors and analysts can see a bank's capital and risks, they reward the careful bank and punish the careless one. So the bank behaves better.
[767] It complements the other two pillars; it doesn't replace them. And it isn't marketing or a way to raise capital. It's information, in fixed formats.
[777] What counts as material, worth disclosing, follows a user test rather than a fixed rupee threshold: if leaving an item out could change a reader's economic decision, it is material.
[789] The Board approves a formal disclosure policy. Disclosures must be checked and consistent with audited accounts, though they do not need to be audited by an external auditor unless RBI specifically requires it.
[802] Now the frequency rule that comes up often: Pillar Three disclosures go out at least half-yearly. Three disclosure format tables go out at least every quarter: capital adequacy, general credit risk, and credit risk under the standardised approach, numbered DF two, DF three and DF four.
[821] And the written summaries that go with the numbers? Under the Basel base rule, once a year is enough.
[827] Four more tables describe the capital itself, DF eleven to DF fourteen. Remember one: DF thirteen, the main features of each capital instrument. It does not wait for the half-year. The day the bank issues, repays or changes an instrument, that table is updated.
[845] The leverage ratio comes with it. Its tables, DF seventeen and DF eighteen, go out every half-year like the rest. But three numbers can't wait so long. Every quarter the bank shows its Tier One capital, its exposure, and the ratio itself.
[861] Disclosure frequency, with exactly those three tables, was asked in December twenty twenty-six.
[867] Banks publish them with their financial results, or at least on their website in a Regulatory Disclosures Section linked prominently from the home page, keeping at least three years of archive. Unlisted banks must disclose too.
[881] As for level, Pillar Three applies at the top consolidated level of the banking group; a bank that is not the top entity discloses stand-alone.
[889] If a bank fails to disclose, RBI can impose penalties, including a financial penalty.
[896] Basel sets five guiding principles for Pillar Three disclosures: clear, comprehensive, meaningful to users, consistent over time, and comparable across banks. The number five itself came up in December twenty twenty-three.
[911] Basel allows one narrow exception: if a detail is genuinely proprietary or confidential, meaning commercially sensitive, a bank may withhold it, provided it gives the general picture and states that it withheld something and why.
[925] Check. Which Pillar Three tables go out every quarter, and how many guiding principles does Basel set?
[936] DF two, three and four, the capital adequacy table and the two credit risk tables. And five guiding principles.
[944] That is the shop window: Pillar Three is market discipline through disclosure, at least half-yearly, with DF two, three and four every quarter, and five guiding principles.
## A branch case
[957] Before the practice round, let's work one exam-style case together. Two figures for your notepad or basic calculator: a bank has risk-weighted assets of one lakh eighty thousand crore rupees, and total capital of twenty-two thousand five hundred crore rupees.
[973] Step one: which RBI stress-testing group is this bank in, using one billion equals one hundred crore? Pause and convert.
[987] One lakh eighty thousand crore divided by one hundred gives one thousand eight hundred billion rupees. Since that sits between five hundred and two thousand billion, it is in Group B.
[999] Newer papers write big numbers in millions. One crore is ten million. So one lakh eighty thousand crore becomes eighteen lakh million. One zero more, not one less.
[1012] Step two: find its capital ratio, and its headroom above eleven point five per cent, India's combined minimum with the capital conservation buffer that we'll unpack next class. Pause with your calculator or follow along.
[1036] Twenty-two thousand five hundred divided by one lakh eighty thousand is zero point one two five, or twelve point five per cent. That leaves one percentage point of headroom, and one per cent of one lakh eighty thousand crore is one thousand eight hundred crore rupees.
[1054] Step three: the bank's ICAAP flags heavy concentration in one industry with no Pillar One charge, and during SREP, RBI sets a capital ratio one percentage point higher. How much headroom is left now?
[1074] None. The Pillar Two add-on absorbs the entire one percentage point, leaving the bank right on its required line. To grow its loan book from here, it needs fresh capital or lower risk. Notice who did what: the bank flagged the risk in its ICAAP, and RBI set the add-on in SREP.
[1094] Watch the two slips in that case: dividing by one thousand instead of one hundred when converting crore to billions, and crediting the bank instead of RBI with setting the supervisory add-on.
## Past-exam round
[1106] Now twelve exam-style questions on Pillars Two and Three. Question one: what is the full form of ICAAP?
[1118] Internal Capital Adequacy Assessment Process. Question two: how many key principles did Basel set for the supervisory review process?
[1132] Four. Question three, spot the true statements. First: Pillar Two covers credit, market and operational risk only. Second: Principle Three lets supervisors require capital above the minimum. Third: better controls also answer Pillar Two, not capital alone. Which two are true?
[1160] Second and third only, because Pillar Two covers all material risks. Question four: a bank posts its Pillar Three report online with no home-page link and keeps only last year's file. Which two rules did it break?
[1180] The prominent home-page link to the Regulatory Disclosures Section, and the three-year archive. Question five: name any four risks RBI lists for ICAAP that Pillar One misses or only partly covers.
[1200] Any four of interest rate risk in the banking book, concentration, liquidity, settlement, reputational, strategic, model, cyber, or outsourcing risk. Question six: by when must the annual ICAAP document reach RBI?
[1222] By the end of the first quarter of the financial year, the end of June. Question seven, spot the true statements. First: external auditors must audit Pillar Three disclosures. Second: unlisted banks must also disclose under Pillar Three. Third: Pillar Three applies at the top consolidated level. Which two are true?
[1253] Second and third only, because external audit is not required unless specified. Question eight: which stress test must the largest banks, Group A, run regularly that small banks need not?
[1271] The reverse stress test, starting from capital wiped out and working backward to see what could cause it. Question nine: one of these is not a Basel principle of supervisory review. A, a bank should have a process to judge its own capital. B, supervisors should expect banks to stay above the minimum. C, supervisors should step in early. D, the supervisor must make the bank's own capital figure match its Pillar One figure.
[1309] D. The two figures cover different risks, so nobody forces them to match. Question ten: which of these is not among the five things Basel looks for in a serious ICAAP? Board oversight, sound capital assessment, a complex mathematical model, or internal control review?
[1334] The complex model. A small bank can have a serious ICAAP without one. Question eleven: a bank issues a new Tier Two bond in August, between two half-yearly reports. Which disclosure table must it update, and when?
[1355] DF thirteen, and at once. Last, question twelve, a sum to type without options. Risk-weighted assets are sixty thousand crore and total capital is seven thousand eight hundred crore. After its review, RBI asks for two percentage points over the usual eleven point five per cent. What is the ratio now, and how much more capital does the bank need?
[1405] Seven thousand eight hundred divided by sixty thousand is thirteen per cent. The new line is thirteen point five, so half a per cent is missing. Half a per cent of sixty thousand is three hundred crore. If you got nine or more right, Pillars Two and Three are ready for the exam; if not, replay the chapter that slipped.
## Rebuilding it
[1424] Let's rebuild the two mirrors and the shop window from memory. Say each part before I say it. Pillar Two: why does it exist, and whose job is each principle?
[1440] Pillar Two reaches beyond Pillar One to cover every material risk: principles one and three for the bank, two and four for the supervisor. The bank's mirror, and RBI's?
[1455] Through ICAAP, the Board steers a forward-looking self-assessment at solo and consolidated levels and sends the document to RBI by the end of June; through SREP, RBI examines that work and can require an extra capital add-on. And the shop window?
[1478] Pillar Three: market discipline through disclosure under five guiding principles, at least every half year, with tables DF two, three and four every quarter. That's the map.
## Close
[1491] You can now explain why Pillar Two exists, separate ICAAP from SREP cleanly, and state what a bank must disclose under Pillar Three, how often, and where.
[1502] One thinking prompt before next class: last class you saw Basel One's Tier One mix of paid-up equity, preference shares and disclosed reserves. Think about which part of that stack Basel Three values most, and why.
[1516] Next class we open the capital stack itself, see which layers count most, and place the buffers on top.
[1524] That's the bank's mirror, the regulator's mirror and the shop window. Rest now; on OfficerOS next, we build the capital stack itself.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
