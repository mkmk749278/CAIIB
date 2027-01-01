# Write the notes of one class: CAIIB Bank Financial Management · class A19: Borrowing Abroad: the 2026 ECB Rules, ADR, GDR, FCCB and Masala Bonds · 2027-01-01 20:23 IST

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
"id": "A19", "video" and "rule" exactly as: {"video": "NnytaOUCUt0", "rule": "Rules as at 31 December 2026"}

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
[0] Deccan Precision Limited in Hyderabad wants to borrow twenty million dollars from abroad for a new plant, and asks your branch whether the old seven-fifty-million cap applies and whether you can back it with a standby LC. Tonight we build the bridge for Indian companies borrowing from abroad.
[19] First, last class's homework: a twenty-eight-lakh flat in the ninety per cent LTV slab. Loan and margin?
[32] Loan twenty-five lakh twenty thousand rupees; margin two lakh eighty thousand rupees. And from two classes back: who bears FCNR B currency risk?
[45] The bank bears it, since repayment is in foreign currency. This topic appeared in four of seven exam cycles, and ECB changed in twenty twenty-six.
[56] By the end, you will apply the twenty twenty-six ECB rules and tell ADR, GDR, IDR, FCCB, and Masala Bonds apart.
## Opening
[66] Put Deccan Precision's file on the board: an auto-component manufacturer in Hyderabad looking to borrow twenty million dollars from abroad for a new plant.
[75] Their finance head asks your branch two things: whether the old seven-fifty-million annual cap applies, and whether our bank can issue a standby LC guarantee.
[89] Keep your answer. Exam guides still teach the pre-twenty-twenty-six ECB rules, so let's cross the bridge booth by booth to see the current law.
## Chapter 1 · ECB after February 2026
[98] External Commercial Borrowings after sixteen February twenty twenty-six. RBI consolidated ECB into Schedule One of the Borrowing and Lending Regulations.
[109] Old loans with a Loan Registration Number, LRN, before sixteen February twenty twenty-six stay on old rules, except reporting. First booth: who is an eligible borrower?
[124] Any non-individual Indian entity formed or registered under a Central or State Act, if its Act permits ECB. So Deccan Precision easily qualifies.
[135] Older papers asked this as an all-three statement: FDI-eligible entities, Port Trusts and recognised startups. Today's rule is wider, so treat that old shortlist as history, not a limit.
[149] Firms under insolvency or restructuring may borrow if their plan permits. Pending FEMA investigations do not bar borrowing once disclosed in Form ECB One.
[160] Second booth: recognised lenders. Old notes say the lender must be from an FATF or IOSCO compliant country, the global anti-money-laundering and securities bodies.
[172] Not anymore. From sixteen February twenty twenty-six, recognised lenders are any person resident outside India, overseas branches of RBI-regulated lenders, and IFSC financial institutions.
[185] Third booth: borrowing limit. Write this down: the limit is the higher of one billion dollars outstanding ECB, or three hundred percent of net worth.
[196] Three hundred percent covers total external plus domestic debt on the last audited standalone balance sheet. Financial-sector regulated borrowers are exempt from this cap.
[207] If a question gives a bank's Tier One and Tier Two capital, it is most likely asking the bank's own overseas borrowing limit which the money-market lessons teach: one hundred percent of unimpaired Tier One, or ten million dollars, whichever is higher. Tier Two is only a distractor.
[227] Notice the trap: the old seven-fifty-million per financial year cap and seven-to-one equity ratio are gone. Let's work a limit sum together.
[237] Both caps are old-paper favourites. The borrowing limit was asked in July twenty twenty-four, and an option of seven-fifty-million was still on offer in June twenty twenty-six; the seven-to-one ratio, which applied to loans from a foreign equity holder, came up in July twenty twenty-four. So read every limit question against today's rule.
[259] A manufacturer has audited standalone net worth of four hundred fifty million dollars, and existing domestic loans of two hundred fifty million. Maximum ECB? Take the time you need on the calculator, and pause me if it helps.
[283] Three hundred percent means times three: press four-five-zero times three, equals one thousand three hundred fifty million total debt. Minus two-five-zero domestic debt gives one thousand one hundred million.
[297] Compare Limb A, one thousand million, against Limb B, one thousand one hundred million. Take the higher figure: one thousand one hundred million dollars.
[307] Your turn. Net worth two hundred fifty million dollars; existing domestic loans one hundred fifty million. What is the maximum ECB? Pause and work it out.
[329] Three hundred percent of two-five-zero is seven-fifty; minus one-fifty equals six hundred million. Compare with one billion: higher is one billion dollars.
[339] The commonest wrong answer is six hundred million, picking the lower limb instead of the higher limb. Never fall for that.
[347] Fourth booth: Minimum Average Maturity Period, called MAMP. Standard MAMP is three years, and call or put options cannot be exercised earlier.
[358] One key exception: manufacturing companies may borrow for one to three years, capped at one hundred fifty million dollars outstanding, replacing the old fifty-million annual cap.
[372] The old maturity table was asked as a case in July twenty twenty-four: five, seven or ten years by purpose, and one year for a manufacturer up to fifty million dollars a year. Those purpose tiers have gone: three years is now the rule for all, with the manufacturing carve-out.
[391] Fifth booth: cost of borrowing. Many think the old fixed all-in-cost ceiling still applies. Wrong: RBI removed fixed ceilings for three-year-plus ECBs.
[403] Cost must match prevailing market conditions, and related-party loans must be at arm's length. Commitment fees and Indian statutory taxes stay outside borrowing cost.
[414] Only sub-three-year manufacturing ECBs face a ceiling: the Trade Credit cap, benchmark plus three hundred basis points for foreign currency or two-fifty for rupees.
[425] Currency conversion is now two-way: foreign currency to rupee, and rupee back to foreign currency. Now, sixth booth: barred end-uses under Regulation three-A.
[436] Barred: chit funds, Nidhi, real estate business and farmhouses, restricted agriculture and plantations, TDR trading, non-strategic securities, NPA rupee-loan repayment, and restricted on-lending.
[450] Notice what moved off the negative list: ordinary working capital and general corporate purposes are now allowed at three-year MAMP. And the guarantee bar?
[463] Entities regulated by RBI, including banks, All-India Financial Institutions or AIFIs, and NBFCs, cannot issue any guarantee, standby LC, Letter of Undertaking, or Letter of Comfort for ECBs. So Deccan Precision's standby LC request fails.
[482] Two at the first booth. One: can a regulated NBFC exceed the three-hundred-percent net-worth ECB cap? Two: can an Indian bank issue an ECB guarantee?
[498] One: yes, regulated financial borrowers are exempt. Two: no, RBI entities face a blanket guarantee bar. Remember this clean rule: higher of one billion or three hundred percent of net worth, three-year MAMP, no RBI guarantee.
[515] When a question mixes ECB with a Letter of Credit, as one did in December twenty twenty-five, ask what the LC does. A standby LC that backs the foreign loan is a guarantee, so an Indian bank cannot issue it.
## Chapter 2 · Reporting, late fees, operations, and conversion
[529] After the loan is signed: reporting, late fees, parking, and equity conversion. Warm-up: what is the outstanding cap for one-to-three-year manufacturing ECBs?
[543] One hundred fifty million dollars outstanding. Now follow reporting: first, file Form ECB One through your designated AD bank for a Loan Registration Number.
[553] Rule: never allow drawdown before the LRN is allotted. If no drawdown happens, the AD bank may ask RBI to cancel the LRN.
[563] If loan terms change after LRN, with lender consent, file Revised Form ECB One within seven calendar days from month-end. Changing AD banks requires a no-objection certificate.
[576] Many think Form ECB Two is filed every month, even with zero activity. That rule ended. From twenty twenty-six, Form ECB Two is event-based.
[587] File Form ECB Two within seven calendar days of month-end when proceeds arrive, servicing occurs, or balances change. AD banks forward it in seven days.
[597] What if a borrower vanishes? Missing specified returns for four consecutive quarters, unreachable, and inoperative at registered office triggers untraceable status, reported to RBI and ED, the Enforcement Directorate.
[612] From one April twenty twenty-six, Late Submission Fee for a delayed Form ECB One or Revised One is a flat seven thousand five hundred rupees.
[622] Each delayed Form ECB Two counts separately: seven thousand five hundred rupees plus zero point zero two five percent of amount A times years n.
[632] Capped at one hundred percent of A, rounded up to the nearest hundred, paid via NEFT or RTGS within thirty days. Let's calculate one.
[642] Say a sixteen-crore Form ECB Two drawdown return is six months late, so n equals zero point five zero.
[649] Quick sanity check: zero point zero two five percent is two thousand five hundred rupees per crore a year, or times zero point zero zero zero two five on your calculator. Press sixteen crore, times zero point zero zero zero two five, times zero point five.
[666] That gives twenty thousand rupees. Add seven thousand five hundred fixed: total LSF is twenty-seven thousand five hundred rupees. Already a multiple of one hundred.
[677] Operational rules: rupee proceeds reach the AD bank by next month-end and park in unencumbered fixed deposits up to one year. Same one-year cap abroad.
[687] Examiners like this as a scene: ECB drawn in June, money needed only in December. Rupee use: bring it to the AD bank by next month-end and park it in unencumbered fixed deposits. Foreign-currency use: park it abroad in deposits or short debt instruments. Either way, at most one year.
[709] The old seventy-percent mandatory hedging rule for infrastructure borrowers is gone. Security may cover immovable, movable, financial, or intangible assets with domestic lender NOC.
[722] Finally, converting ECB into equity. Even matured unpaid ECB may convert under Non-Debt Instruments, NDI, Rules, with lender consent, no extra cost, other-lender notice, and MAMP exempt.
[738] Which exchange rate fixes the rupee liability on conversion? The rate prevailing on the conversion agreement date, or a rate that gives no higher liability.
[748] The paperwork, tested. One: how many calendar days does a borrower get to file Form ECB Two? Two: does MAMP block equity conversion?
[764] One: seven calendar days from month-end. Two: no, equity conversion is MAMP exempt. Put one crisp line on the board: LRN before drawdown, event-based ECB Two in seven calendar days.
## Chapter 3 · ADR, GDR, FCCB, IDR, and overseas rupee bonds
[780] The second lane on our bridge: depository receipts and overseas bonds. A fee to recall first: the flat LSF for a delayed Form ECB One?
[793] Seven thousand five hundred rupees. Now look at American and Global Depository Receipts, ADR in the US and GDR globally, under the Depository Receipts Scheme twenty fourteen.
[805] An Indian company deposits shares with a Domestic Custodian in India; a Foreign Depository issues receipts abroad. Both sponsored and unsponsored DRs are permitted.
[816] In plain words, a GDR lets an Indian company raise foreign currency, usually dollars or euros, from overseas investors through an international depository bank, without listing its own shares abroad. GDR questions came up in June twenty twenty-three and in several June twenty twenty-six shifts.
[836] The Domestic Custodian files Form DRR, the Depository Receipt Return, within thirty days of issue close and monitors two-way fungibility, re-issuing DRs within headroom without breaching sectoral caps.
[850] Next: Foreign Currency Convertible Bonds, or FCCBs. They are hybrid debt with an equity option, still under the nineteen ninety-three scheme, regulated as ECB until conversion.
[862] FCCBs stay outside the FDI sectoral cap until converted, and conversion is MAMP exempt. Now flip our bridge around for Indian Depository Receipts.
[874] Many candidates think IDRs are issued in US dollars. Wrong. A foreign company issues IDRs in India through a Domestic Depository in Indian Rupees only.
[886] Proceeds are immediately repatriated abroad, under a five-billion-dollar market cap. Foreign banks with an Indian branch or subsidiary need prior sectoral regulator approval.
[897] Residents, Foreign Portfolio Investors, or FPIs, and NRIs may buy IDRs. Redemption has a one-year lock-in and no automatic fungibility, only partial two-way fungibility up to twenty-five percent yearly.
[913] Crucial resident rule: if an Indian individual redeems IDRs into foreign shares, they may hold those shares only to sell within thirty days of conversion. Hold one simple rule here: ADR and GDR go out with thirty-day DRR, IDR comes in rupees with one-year lock and thirty-day sale.
[938] Last instrument: Rupee-Denominated Bonds overseas, or RDBs, called Masala Bonds. Because principal and coupon are fixed in rupees, who bears the exchange rate risk?
[953] The foreign investor bears the exchange rate risk, not the Indian borrower. Indian banks may issue overseas rupee bonds for three specific purposes.
[962] Additional Tier One Perpetual Debt Instruments, Tier Two capital, and long-term infrastructure or affordable housing bonds. Watch the October twenty twenty-five rule change on Additional Tier One.
[974] From one October twenty twenty-five, overseas foreign-currency or rupee-bond Additional Tier One PDIs cap at one point five percent of Risk Weighted Assets, replacing forty-nine percent. Keep one short line on the board: Masala Bonds shift currency risk abroad, bank overseas Additional Tier One caps at one point five percent of RWAs.
[998] Second lane, tested. One: in which currency are IDRs denominated? Two: what is the current cap on a bank's overseas Additional Tier One PDIs?
[1014] One: Indian Rupees only. Two: one point five percent of Risk Weighted Assets. Remember: ADR and GDR go abroad; IDR comes to India in rupees.
## Close
[1027] Back to Deccan Precision: their twenty-million-dollar ECB fits the new cap easily, but our Indian bank cannot issue a Standby Letter of Credit, SBLC, guarantee.
[1038] Mixed check, three quick questions. One: can an ECB be converted from rupees into dollars under twenty twenty-six rules?
[1049] Yes, two-way conversion is permitted. Two: who files Form DRR, and within how many days?
[1059] The Domestic Custodian, within thirty days of close. Three: does an Indian company's FCCB count inside the FDI sectoral cap before conversion?
[1073] No: outside the sectoral cap until converted into equity.
[1078] Before the round, one branch case built the way recent papers build them: you derive a figure first, then use it.
[1085] Godavari Forgings Limited, an auto-axle maker in Pune, banks with South Bank. Its last audited standalone balance sheet shows paid-up equity of one hundred twenty million dollars, free reserves of one hundred eighty million, and domestic term loans of one hundred forty million. No ECB yet.
[1103] Step one: find its net worth, then its maximum ECB. Work it on your own first; the pause button is yours.
[1123] Net worth: one-two-zero plus one-eight-zero equals three hundred million dollars. Three hundred percent of three hundred million equals nine hundred million total debt; minus one-four-zero leaves seven hundred sixty million. The other limb is one billion, so the higher figure, one billion dollars, is the limit.
[1142] Step two: Godavari wants one hundred twenty million dollars for two years to buy machinery, and asks your branch for a standby LC in favour of the foreign lender. Does the maturity work, and can you issue the standby?
[1160] The maturity works: a manufacturer may borrow for one to three years up to one hundred fifty million dollars outstanding, within the Trade Credit cost ceiling. The standby, no: the guarantee bar covers every RBI-regulated bank.
[1175] Step three: Godavari files a Form ECB Two three months late, on a flow of twenty-five crore rupees. Pause the video to press it out: what is the Late Submission Fee?
[1198] Three months is three divided by twelve, zero point two five of a year. Twenty-five crore at zero point zero two five percent times zero point two five gives fifteen thousand six hundred twenty-five rupees; plus seven thousand five hundred makes twenty-three thousand one hundred twenty-five.
[1215] And the last trap: the fee is rounded up to the next hundred, never down. So South Bank's advice to Godavari reads twenty-three thousand two hundred rupees.
[1225] Now the past-exam round: five questions in today's forms.
[1229] Question one: an option says seven hundred fifty million dollars per financial year under the automatic route. For a new ECB today, do you pick it?
[1241] No. That is the pre-twenty-twenty-six cap. Today it is the higher of one billion dollars outstanding or three hundred percent of net worth.
[1251] Question two, three statements on ECBs after sixteen February twenty twenty-six. One: any non-individual Indian entity under a Central or State Act that permits ECB is eligible. Two: the lender must be from an FATF or IOSCO compliant country. Three: working capital is now a permitted use. Which are correct?
[1280] One and three. The lender-country rule went with the old framework.
[1284] Question three, the negative form: which one is not a permitted use of a three-year ECB today: working capital, general corporate purposes, capital expenditure, or repaying a domestic rupee loan that has turned NPA?
[1304] Repaying the NPA rupee loan. Regulation three-A still bars it.
[1309] Question four: a borrower had no drawdown, no repayment and no change in balance in June. Must it file Form ECB Two for June?
[1320] No. ECB Two is event-based now, so there are no nil returns.
[1325] Question five, three statements. One: a GDR lets an Indian company raise foreign currency abroad without listing its shares there. Two: IDRs are issued in US dollars. Three: IDRs are issued by foreign companies through a Domestic Depository in India. Which are true?
[1349] One and three. IDRs are in rupees only.
[1352] Now say this bridge back to me, lane by lane. First: ECB?
[1361] Higher of one billion or three hundred percent net worth, three-year MAMP, market cost, guarantee bar, seven-day event ECB Two. Second: ADR, GDR, IDR?
[1376] ADR and GDR file Form DRR in thirty days; IDR is foreign shares in rupees, one-year lock-in, thirty-day sale. Next: FCCB and RDB?
[1391] FCCB is ECB until conversion; Masala Bonds shift currency risk abroad; bank overseas Additional Tier One PDIs cap at one point five percent of RWAs.
[1402] Foreign equity investment comes next class. Homework: calculate LSF for a thirty-two-crore Form ECB Two return delayed by nine months.
[1412] Next class, we cross the equity lane of this bridge: telling FDI from FPI when a Singapore investor funds an Indian startup.
[1420] That finishes our bridge for overseas borrowing and receipts. Put the notebook away, rest well, and join me again on OfficerOS.
## Facts needed

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
