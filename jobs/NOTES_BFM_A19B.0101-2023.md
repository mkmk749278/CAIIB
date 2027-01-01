# Write the notes of one class: CAIIB Bank Financial Management · class A19b: FDI or FPI? The 10% Rule, Startups and Prohibited Sectors · 2027-01-01 20:23 IST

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
"id": "A19b", "video" and "rule" exactly as: {"video": "m6gJFRKyeHQ", "rule": "Rules as at 31 December 2026"}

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
[0] A Singapore venture fund wants to buy an eight per cent equity stake plus convertible notes in an unlisted Pune startup, and asks whether that counts as Foreign Direct Investment, FDI, or Foreign Portfolio Investment, FPI. Last class we crossed the borrowing bridge; today we take the equity lane.
[22] Before we dive in, check your homework number from last class: what Late Submission Fee did you get for a thirty-two crore rupee Form ECB Two delayed nine months?
[38] Sixty-seven thousand five hundred rupees: thirty-two crore at zero point zero two five per cent for three quarters of a year is sixty thousand, plus the flat seven thousand five hundred. And from the same class: under the twenty twenty-six ECB overhaul, what is the standard minimum average maturity?
[60] Three years, and a ceiling of one billion dollars or three hundred per cent of net worth.
[67] Earlier, under FEMA section six two-A, who makes rules for non-debt capital deals?
[75] The Central Government notifies Non-Debt Instruments Rules; RBI administers them and regulates debt.
[83] Today's case: Meridian Ventures of Singapore wants to invest in Sahyadri Sensors, an unlisted Pune startup.
[91] Meridian puts five crore into equity for eight per cent, plus thirty lakh in convertible notes.
[97] Your branch gets the funds. Some say eight per cent is below ten, so FPI.
[103] Or is unlisted always FDI? Which side are you on, and what else matters?
[113] Keep that answer. Today we clear every toll booth on India's equity lane.
## Chapter 1 · The equity lane: FDI, FPI, and the NDI snapshot
[118] Foreign investment follows the Non-Debt Instruments Rules, twenty nineteen, updated to September twenty twenty-six.
[126] Non-debt covers nine classes, including company equity, Limited Liability Partnership or LLP capital, real-estate and infrastructure investment trusts, REITs and InvITs, Alternative Investment Funds or AIFs, property, and equity receipts.
[142] Mutual funds or Exchange-Traded Funds, ETFs, over fifty per cent equity are non-debt; fifty per cent or less, debt.
[151] Government securities, or G-Secs, corporate bonds, and commercial paper sit under RBI's debt regulations.
[159] Quick check: an Indian mutual fund holds sixty-five per cent equity. Non-debt or debt?
[168] Non-debt, because equity exceeds fifty per cent. Now define foreign investment.
[173] Foreign investment is repatriable non-resident investment in Indian company equity or LLP capital.
[181] Resident-held shares with declared non-resident beneficial interest also count.
[186] Now the classic trap: FDI versus FPI. Many think ten per cent separates them in every company.
[194] Not in unlisted companies. Any repatriable equity stake in an unlisted company is FDI, even one per cent.
[202] So, Meridian's eight per cent stake from the start? Sahyadri is unlisted, so it is FDI.
[209] The ten per cent line applies only to listed companies, tested on a fully diluted basis.
[216] Ten per cent or more is FDI; less than ten is FPI. What does fully diluted mean?
[226] Count every share outstanding if all convertible debentures, preference shares, warrants, and options converted today.
[234] Let's calculate. Listed Apex Auto has eighty lakh equity shares and twenty lakh one-for-one compulsorily convertible debentures, CCDs.
[244] An FPI holds nine lakh shares. Dividing nine by eighty gives eleven point two five per cent, which is wrong.
[251] Add diluted shares: eighty plus twenty is one hundred lakh. Nine over one hundred is nine per cent: FPI.
[260] Try another: eighty lakh shares plus ten lakh warrants converting one-for-one. FPI holds nine lakh shares.
[273] Diluted total is ninety lakh. Nine divided by ninety is ten per cent: that crosses into FDI.
[281] Your turn. Sixty lakh equity shares plus fifteen lakh compulsorily convertible preference shares, CCPS, converting one-for-one. FPI buys eight lakh shares. Pause the video if you want a moment on the percentage: FDI or FPI?
[305] Sixty plus fifteen is seventy-five lakh. Eight divided by seventy-five times one hundred is ten point six seven per cent: FDI.
[314] Recent papers ask this with no options: you type the percentage yourself. So build the fully diluted base first. The classic slip is dividing by today's equity shares alone and forgetting the convertibles or warrants.
[330] Once an investment is FDI, it stays FDI forever, even if it later drops below ten per cent.
[335] If an FPI breaches ten per cent, RBI's November twenty twenty-four circular gives five trading days from settlement.
[343] It divests the excess or reclassifies its entire stake as FDI, though never in prohibited sectors.
[350] Reclassification needs prior Government approval if applicable and company concurrence beforehand; otherwise divestment is compulsory.
[359] Now the NDI snapshot: routes, caps, and pricing. Entry is automatic, with no prior approval, or Government route via FIFP, the Foreign Investment Facilitation Portal.
[372] Unlisted non-prohibited sectors default to one hundred per cent automatic, except unlisted financial services.
[380] Twenty twenty-six update: Indian insurance companies moved to one hundred per cent, automatic route.
[386] Pricing rule: floor on entry, ceiling on exit, and never an assured exit price for a foreign investor.
[393] Unlisted fair value needs a CA, SEBI Merchant Banker, or Cost Accountant certificate, valid ninety days.
[400] Sort these at the first booth. First: five per cent equity in an unlisted company, FDI or FPI?
[411] FDI, because unlisted equity is always FDI. Second: a twelve per cent FDI stake drops to seven. What now?
[422] Still FDI. Third: how many trading days to divest an unapproved FPI breach?
[432] Five trading days from settlement. Hold this one line: unlisted is always FDI; listed uses ten per cent diluted, once FDI always FDI.
## Chapter 2 · Who may invest, and into what entity
[443] Next booth: who can invest, and in what. A number from the first booth: how many days is an unlisted-share valuation certificate valid?
[455] Ninety days. Now step up to toll booth one: who may invest under the NDI Rules?
[464] Any non-resident may invest under Schedule One, subject to five country and investor rules.
[469] One: under Press Note Three, an entity or citizen of a country sharing a land border with India needs Government approval, and so does any investor whose beneficial owner, as the Prevention of Money Laundering Act, PMLA, defines it, is from such a country.
[485] Even a Singapore firm triggers this if beneficially owned from a land-border country, so check Meridian.
[491] May twenty twenty-six carve-out: Multilateral Banks where India is a member are exempt.
[497] Two: Pakistan investors need Government approval and are barred from defence, space, atomic energy, and prohibited sectors.
[505] Pakistan and Bangladesh investors are barred from LLPs, investment vehicles, and convertible notes; employee stock options, or ESOPs, need approval.
[515] Three: Nepal and Bhutan citizens, and NRIs there, must remit free foreign exchange for repatriable FDI.
[522] Four: OCBs were derecognised sixteen September two thousand three; cleared ones invest as ordinary foreign companies.
[530] Five: a June twenty twenty-six Schedule Three overhaul for individual portfolio investors.
[535] Since twelve June twenty twenty-six, any individual non-resident may buy listed shares repatriably: below ten individually, twenty-four aggregate.
[545] NRI and OCI non-repatriation investments under Schedule Four have no limit and count as deemed domestic.
[553] Institutions: FPIs under SEBI's twenty nineteen regulations, not twenty fourteen, and Foreign Venture Capital Investors, FVCIs, under SEBI's two thousand rules.
[566] FVCIs invest in ten specified sectors, startups in any sector, and Category-One AIFs, at mutually agreed prices.
[576] Now toll booth two: four eligible investee entities: Indian companies, LLPs, startups, and SEBI-regulated investment vehicles.
[586] Partnerships and proprietorships can receive money only from NRIs or OCIs on a non-repatriation basis.
[593] LLPs allow FDI only in one hundred per cent automatic sectors without performance conditions, with no FPIs or FVCIs.
[603] Investment vehicles mean REITs, InvITs, and AIFs; old nineteen ninety-six venture capital funds do not qualify.
[611] Now startups, with a big February twenty twenty-six update. Under NDI Rules, a startup company is a private company recognised by DPIIT, the Department for Promotion of Industry and Internal Trade.
[626] From February twenty twenty-six, startup turnover doubled to two hundred crore in ten years; Deep Tech: twenty years, three hundred crore.
[635] Downstream investment is when a foreign-invested Indian entity invests in another Indian entity.
[640] Downstream investment came up in June twenty twenty-three and again in June twenty twenty-six. Keep the direction straight, because options love to flip it: the money goes out from an Indian entity that has foreign investment, into another Indian entity.
[656] If foreign owned or controlled, that stake is indirect foreign investment, with no domestic borrowings allowed.
[663] Owned means more than fifty per cent of the equity, or for an LLP more than fifty per cent of the capital with a majority profit share. Controlled means the right to appoint a majority of directors, or to control management or policy.
[677] The same rule applies when an Investment Vehicle's sponsor or manager is foreign owned or controlled. The idea behind it: what cannot be done directly shall not be done indirectly. So downstream investment meets the sector's route, cap and pricing, and Schedule Four non-repatriation money from NRIs and OCIs stays outside it.
[701] Bank shares acquired through loan restructuring or defaults are exempt; only strategic subsidiaries or joint ventures count.
[710] Older papers asked a one-line definition here. Newer ones give three statements with one wrong detail planted, so read each statement against the rule, word by word.
[722] Also note foreign technology collaboration: it means foreign technology transfer, including franchise, trademark, brand-name, or management-contract licensing.
[732] The second booth, tested. First: can an FPI invest in an LLP in a one hundred per cent automatic sector?
[745] No, FPIs are barred from LLPs. Second: the twenty twenty-six regular startup turnover cap?
[756] Two hundred crore, and three hundred for Deep Tech. Third: can foreign-owned firms use domestic loans downstream?
[766] No, only overseas funds or internal accruals. Write one clean rule beside it: country and beneficial owner first, then sector; downstream from foreign-owned never borrows domestically.
## Chapter 3 · Through which instrument
[781] Now caps and instruments. Warm-up: how are Schedule Four NRI non-repatriation investments treated for sectoral caps?
[793] As deemed domestic investment, outside sectoral caps. Now toll booth three: eligible investment instruments.
[803] Rule two-K names four equity instruments: equity shares, compulsorily convertible debentures, compulsorily convertible preference shares, and share warrants.
[812] Trap: optionally, partially, or non-convertible debentures and preference shares are debt under ECB rules, not NDI.
[821] Write this down once, because exams constantly swap these two timelines.
[826] Partly paid shares need twenty-five per cent upfront, including premium, and balance in twelve months.
[833] Share warrants also need twenty-five per cent upfront, price fixed upfront, balance in eighteen months.
[840] Shares call in twelve months; warrants wait eighteen. Any optionality clause needs a one-year lock-in and no assured exit price.
[849] Now check Meridian's thirty lakh in convertible notes for Sahyadri. Who may issue them, and what are the two numbers?
[860] Only a DPIIT startup, for at least twenty-five lakh single tranche, convertible or repayable within ten years.
[868] Thirty lakh clears the twenty-five lakh floor, and remember, Pakistan and Bangladesh investors are barred from convertible notes.
[876] Papers also plant an old figure next to the new one. For convertible notes, the old tenor was five years; since April twenty twenty-two it is ten. Anchor to the current figure.
[888] Four other issue modes: bonus, rights, employee stock options, and equity swaps.
[894] Existing foreign holders get bonus or rights, not warrants, within caps; unlisted rights cannot undercut resident prices.
[903] Since June twenty twenty-five, prohibited-sector firms may issue bonus shares if foreign shareholding percentages stay unchanged.
[911] ESOPs, sweat equity, and employee share schemes count upfront diluted; Pakistan or Bangladesh citizens need Government approval.
[920] Under Rule nine-A, Indian equity swaps against Indian or foreign equity capital, valued by a Merchant Banker.
[928] Instruments, tested. First: upfront share and balance period for share warrants?
[936] Twenty-five per cent upfront and eighteen months. Second: can a startup issue a twenty lakh rupee convertible note abroad?
[947] No, the single-tranche floor is twenty-five lakh. Third: are optionally convertible debentures NDI equity instruments?
[958] No, they are debt under ECB rules. Say it in one short line: partly paid twelve, warrants eighteen, convertible notes twenty-five lakh and ten years.
## Chapter 4 · Where not: prohibited sectors and the trap card
[969] Last, the red stop sign. Can a prohibited-sector firm issue bonus shares to existing foreign holders?
[979] Yes, if shareholding percentages stay unchanged. Now learn the eight prohibited sectors in three buckets.
[986] Bucket one: lottery business, gambling and betting including casinos, chit funds, and Nidhi companies.
[993] Bucket two: trading in Transferable Development Rights, and real estate business or farm houses.
[999] Bucket three: tobacco cigars and cigarettes, plus atomic energy and railway operations.
[1005] Foreign technology collaboration, meaning franchises, trademarks, brand names, and management contracts, is also barred for lottery and gambling.
[1014] Now three traps inside the red list. Trap one: many think an NRI can never join a chit fund.
[1021] Wrong. Under RBI's debt rules, NRIs and OCIs may join State-authorised chit funds non-repatriably, without limit.
[1030] Trap two: townships, construction, roads, real estate broking, REITs, and rent are not prohibited: one hundred per cent automatic.
[1039] Trap three: railway infrastructure, such as high-speed trains and freight terminals, is one hundred per cent automatic; only core railway operations are barred.
[1050] From September twenty twenty-six, inventory e-commerce, though barred domestically, is allowed exclusively for exporting India-made goods.
[1059] Stop signs, tested. First: is one hundred per cent FDI allowed in real estate broking?
[1068] Yes, broking is excluded from real estate business. Second: can a foreign casino sign a trademark licence in India without equity?
[1081] No, foreign technology collaboration is barred for gambling and betting. Third: can an OCI join a State-authorised chit fund non-repatriably?
[1094] Yes, non-repatriably without limit. Keep this line with you: eight red sectors, with carve-outs for NRI chit funds, construction, broking, and rail infrastructure.
## Close
[1105] Let's settle our opening case. Meridian of Singapore puts eight per cent equity and thirty lakh convertible notes into Sahyadri Sensors.
[1114] Four checks: unlisted means FDI; clear land-border beneficial ownership; verify DPIIT startup; thirty lakh clears twenty-five lakh.
[1125] Mixed check. A land-border investor buys fifteen per cent of a listed company's diluted capital via share warrants. Name two rules.
[1138] Fifteen per cent is FDI under Government route; warrants need twenty-five per cent upfront, balance in eighteen months.
[1146] Before the round, one branch case in today's style, four steps. Deccan Mobility Limited is a listed auto-parts company in a one-hundred-per-cent automatic sector. It has forty lakh equity shares and ten lakh compulsorily convertible debentures, converting one for one.
[1163] Step one. Orchid Global Fund, a Mauritius FPI, holds four point five lakh shares and buys one lakh more on the exchange. On a fully diluted basis, what is its holding, and is it still FPI? Give the keys a go yourself before I go on.
[1189] Forty plus ten is fifty lakh. Five point five divided by fifty times one hundred is eleven per cent. Ten per cent or more, so it has crossed into FDI territory.
[1200] Step two. Orchid never took Deccan Mobility's concurrence before the trade. Can it now reclassify the whole eleven per cent as FDI within the five-trading-day window?
[1214] No. Under RBI's November twenty twenty-four framework, the investee's concurrence, and Government approval where needed, must come before the ten per cent line is crossed. Without them, Orchid must sell the excess within five trading days of settlement.
[1230] Step three. Deccan Mobility issues four lakh share warrants to a UK investor at two hundred rupees each. How much must reach the company upfront, and by when must the rest arrive?
[1251] Four lakh times two hundred is eight crore rupees. Twenty-five per cent of that, two crore, upfront; the other six crore within eighteen months.
[1260] Step four. Years later Deccan Mobility is fifty-five per cent foreign owned, and asks South Bank for a ten crore term loan to put into a new Indian subsidiary. Can the branch lend for that?
[1278] No. A foreign-owned company's investment in the subsidiary is indirect foreign investment, and that must come from overseas funds or internal accruals, never a domestic loan.
[1289] Now the past-exam round: five questions in today's forms.
[1294] Question one. Three statements on downstream investment. One: it is investment by an Indian entity that has foreign investment into another Indian entity. Two: if the investing entity is more than fifty per cent foreign owned, or foreign controlled, the stake is indirect foreign investment. Three: Schedule Four non-repatriation money from NRIs counts as indirect foreign investment. Which are correct?
[1326] One and two only. Schedule Four money is treated as domestic, so statement three is the planted error.
[1333] Question two, the negative form. Which is not an equity instrument under the NDI Rules: partly paid equity shares, compulsorily convertible debentures, share warrants, or optionally convertible preference shares?
[1352] Optionally convertible preference shares. Anything optionally or partly convertible is a debt instrument.
[1359] Question three. A Bangladesh citizen wants to put forty lakh rupees into a startup's convertible note. Forty lakh clears the twenty-five lakh minimum. Is it allowed?
[1374] No. Bangladesh and Pakistan investors are barred from convertible notes, whatever the amount.
[1380] Question four. A Singapore FPI wants to know: does a holding of nine point nine per cent of a listed company's diluted capital make it an FDI investor?
[1394] No. Below ten per cent it stays portfolio investment. Ten per cent or more is the line.
[1401] Question five, three statements. One: since June twenty twenty-six, any individual non-resident may buy listed shares on a repatriation basis, below ten per cent each and twenty-four per cent in all. Two: the regular startup turnover cap is one hundred crore rupees. Three: Indian insurance companies allow one hundred per cent foreign investment under the automatic route. Which are correct?
[1433] One and three. One hundred crore is the old cap; since February twenty twenty-six it is two hundred crore.
[1441] Now recall the four branches from memory: concepts, who and into what, instruments, and prohibited sectors.
[1457] Here is the full recap: ten per cent diluted, investor and entity rules, four equity instruments plus convertible notes, and eight prohibited sectors.
[1468] Homework: a listed company has fifty lakh shares plus ten lakh one-for-one CCDs, and an FPI holds five point five lakh. Work out whether that is FDI or FPI.
[1480] Next class: once Sahyadri allots shares, which FIRMS form is due, and how share pledges work.
[1487] That's the equity lane mapped out. Rest well tonight, and on OfficerOS we follow the paper trail next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
