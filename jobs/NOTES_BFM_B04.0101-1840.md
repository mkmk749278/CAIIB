# Write the notes of one class: CAIIB Bank Financial Management · class B04: Basel I, II and III Explained, with CRAR Sums and India Dates · 2027-01-01 18:40 IST

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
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
"id": "B04", "video" and "rule" exactly as: {"video": "LEsanBQZBxU", "rule": "Rules as at 31 December 2026"}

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
[0] Picture Cologne, Germany, on June twenty-sixth, nineteen seventy-four. A small bank called Bankhaus Herstatt traded heavily in foreign exchange. That morning, other banks paid it Deutsche marks in Germany, expecting Herstatt to pay them US dollars later the same day in New York.
[19] At half past three in Frankfurt, half past ten in the morning in New York, the German supervisor shut Herstatt down. What happened to those dollars?
[33] They never came. Herstatt's New York bank froze its dollar payments, so counterparties who had paid in full got nothing back in the other time zone. That foreign exchange settlement failure still carries the bank's name, Herstatt risk, and by the end of nineteen seventy-four it pushed the Group of Ten central bank governors to set up the Basel Committee on Banking Supervision, BCBS.
[57] That also answers last class's closing question about why bank regulators from many countries meet in a small Swiss town: the Bank for International Settlements, BIS, the central banks' own bank, has its head office in Basel, Switzerland, and the committee meets there, so its rules carry the town's name.
[82] First, your two quick sums from last class. The standard deviation of eight, ten and twelve: what did you get?
[94] One point six three. The mean is ten, the squared deviations four, zero and four add to eight, divide by three for two point six six six seven, and the square root is one point six three.
[108] And half a per cent a day, over two hundred and fifty trading days?
[118] About seven point nine one per cent a year: the square root of two hundred and fifty is fifteen point eight one, times zero point five.
[126] Keep that root-of-time step handy, because you'll see it again when we reach market risk.
[132] By the end of this class you'll know why banks are regulated at all, what each Basel accord added, when each reached India, and how to work two capital sums on your basic calculator.
## The bank that closed at half past three
[144] Hold one pattern as we walk those fifty years: a failure, then a rule. Every Basel accord is the answer to a failure, so watch for the failure each time.
## Chapter 1 · Why banks are regulated, and who writes the rules
[156] First, why regulate banks at all? A shop that fails hurts its owner. Why is a bank different?
[168] Three reasons. One, a bank runs mostly on other people's money: deposits. Its own capital is a thin slice. So the first aim of supervision is to protect depositors.
[180] Two, contagion. One bank's failure makes people doubt the next one, and a run can spread. Herstatt showed it can cross borders in hours.
[190] Three, the payment system runs through banks. If the pipes stop, salaries, trade and markets stop. That's systemic risk, from our first class.
[201] Now, the old way of regulating was fixed rules. Fixed ratios, directed lending, controlled rates. As markets were freed, that stopped working. A fixed rule can't tell a safe loan from a risky one.
[215] So regulators moved to risk-based rules: the more risk a bank takes, the more capital it must hold. That single idea sits beneath all of Basel.
[229] Now the rule-writers. The committee sits at the BIS in Basel, Switzerland. Its aim is to strengthen banking supervision worldwide so the financial system stays stable. It began with ten countries and today has forty-five member institutions from twenty-eight jurisdictions.
[247] The BIS itself is much older, from nineteen thirty. And India sits at the committee's table too. Our member is the Reserve Bank of India.
[256] Basel, Switzerland. Link the committee's name to the Swiss town once, and that mark is yours.
[262] Now a common misconception among officers. When the Basel Committee announces a rule, does it become law in India from that day?
[274] No. The committee has no power of law. Its standards are minimums that member jurisdictions agree to write into their own rules. A Basel standard binds an Indian bank only when RBI writes it into its directions, and RBI may set stricter norms.
[291] Two more names. In nineteen seventy-five came the Basel Concordat. It settles how the home supervisor, where a bank's head office is, and the host supervisor, where its branch abroad is, share the job of supervising it.
[305] And in nineteen ninety-seven, the Core Principles for Effective Banking Supervision: twenty-five principles then, and twenty-nine since the twenty twelve revision, a number the April twenty twenty-four update kept. These are the rules for supervisors, not for banks.
[321] One of those twenty-nine is worth a name, because it brings back our nineteen seventy-five story of who watches a foreign branch. Principle Thirteen: home and host relationships.
[332] Don't mix it up with number ten. Principle Ten is about the reports that a bank sends to its supervisor.
[339] Check yourself on one detail: if a new Basel standard comes out today, does it bind your bank tomorrow?
[349] Not until RBI adopts it. And how many Core Principles guide supervisors today?
[359] Twenty-nine. So the whole foundation is plain: more risk means more capital, and a Basel rule binds an Indian bank only after RBI adopts it.
## Chapter 2 · Basel One: capital against credit risk
[370] Now let's put a number on more risk, more capital. Through the nineteen eighties, big international banks let their capital run thin while their lending grew, so Basel One was the answer.
[386] Basel One came in July nineteen eighty-eight. Capital had to be at least eight per cent of risk-weighted assets, with core Tier One at least four per cent, and banks had until the end of nineteen ninety-two to meet it.
[400] Notice what it measured: credit risk only, the risk that a borrower doesn't pay. Market risk and operational risk weren't in it.
[409] Now, risk-weighted simply means that a rupee lent to the government and a rupee lent to a company do not carry the same risk, so each asset sits on a shelf with its own weight.
[423] Cash, and claims on central governments and central banks, zero per cent. Claims on other banks, at least the short-term ones, twenty per cent. Home loans fully secured by a mortgage, fifty per cent. Loans to companies and everything else, one hundred per cent.
[440] The ratio is capital divided by risk-weighted assets. You know it as CRAR, the capital to risk-weighted assets ratio, also called the Cooke ratio after the committee's chairman at the time. Always keep capital on top.
[455] Let's work one together with simple figures. Government securities fifty crore, home loans fully secured by mortgage eighty crore, company loans one hundred crore, and capital fourteen crore.
[469] Weight each asset. Fifty at zero per cent is zero. Eighty at fifty per cent is forty. One hundred at one hundred per cent is one hundred. Total risk-weighted assets come to one hundred and forty crore.
[483] Now divide capital by risk-weighted assets: fourteen divided by one hundred and forty is zero point one, or ten per cent, comfortably above the eight per cent minimum.
[494] Capital itself sits in two layers. Tier One is the core cushion: paid-up equity, disclosed reserves, and perpetual non-cumulative preference shares, meaning preference capital with no maturity date whose skipped dividends do not pile up for later.
[510] Tier Two is the softer supplement: general provisions, hybrid instruments that mix debt and equity, revaluation reserves, and subordinated debt, which is long-term borrowing repaid only after depositors are paid in full.
[524] Because Tier Two is softer, Basel One put four caps on it: total Tier Two could not exceed Tier One; subordinated debt could not exceed half of Tier One; general provisions could not exceed one point two five percentage points of risk-weighted assets; and latent revaluation reserves, meaning unrealised paper gains on securities held at old cost, counted only after a fifty-five per cent discount, a figure you'll meet again in today's Indian rules.
[555] Your turn. Same bank, risk-weighted assets one hundred and forty crore, but now Tier One is six crore and Tier Two is eight crore. What is the CRAR? Pause the video and work it out.
[578] If you got ten per cent from fourteen over one hundred and forty, watch that slip: Tier Two cannot exceed Tier One, so only six of the eight crore counts, giving total eligible capital of twelve crore.
[591] Twelve divided by one hundred and forty gives about eight point five seven per cent. Cap Tier Two first, then divide.
[598] Basel One worked, but it was blunt. A loan to the best-rated company and to the weakest company both carried one hundred percent. It saw only credit risk. It gave little credit for spreading risk or for most security. And banks could move good assets off the books to look better.
[617] Before we move on, under Basel One, what risk weight does a loan to a top-rated blue-chip company carry?
[628] One hundred per cent, the same as any company. And what is the cap on subordinated debt as a share of Tier One?
[639] Half. That is Basel One: eight per cent on credit risk alone, with Tier One at least four and Tier Two capped at Tier One.
## Chapter 3 · Nineteen ninety-six: market risk joins
[649] Now look at what Basel One left out: which two risks had no capital charge in nineteen eighty-eight?
[660] Market and operational. Through the early nineties, banks traded far more: bonds, currencies, shares. Losses on prices, market risk, had no capital against them. So in January nineteen ninety-six the committee amended the accord.
[677] The amendment added a capital charge for market risk, effective from the end of nineteen ninety-seven. In the July twenty twenty-four paper, which risk the nineteen ninety-six amendment added was a straight one-mark question.
[691] And for the first time, banks could use their own internal models to measure the risk: value at risk, VaR, the worst loss they are ninety-nine per cent sure not to exceed. The standardised method stayed for banks without approved models.
[706] The internal model had to meet fixed standards: computed daily, at ninety-nine per cent one-tailed, meaning looking only at the loss side, over a ten-trading-day holding period, using at least one year of past data updated at least every three months.
[723] Ten trading days, though a bank may compute one-day VaR and scale it up. How do you scale from one day to ten days?
[734] Multiply by the square root of ten, the root-of-time rule from last class.
[739] Now the daily capital charge itself. Each day the bank holds the higher of two numbers: yesterday's VaR, or the average of the last sixty business days times a multiplication factor.
[752] The supervisor sets that factor at a minimum of three, and adds a plus of up to one if back-testing, checking past VaR forecasts against actual daily losses, shows the model has missed too often. So the factor is never below three.
[768] Then multiply that market-risk charge by twelve point five, because one divided by eight per cent is twelve point five, reversing the eight per cent ratio to turn a capital charge back into risk-weighted assets that sit alongside credit risk.
[783] Let's work one together. Yesterday's VaR is six crore, the sixty-day average is five crore, and the factor is three. First, five times three gives what?
[798] Fifteen crore. Higher of six and fifteen is fifteen crore, so the market-risk charge is fifteen crore. Multiply by twelve point five and you get one hundred and eighty-seven point five crore of risk-weighted assets.
[811] Now your turn on a bad trading day. Yesterday's VaR is twenty crore, the sixty-day average is five crore, and the factor is three point four. What is the market-risk charge? Pause the video and work it out.
[836] Twenty crore. Five times three point four is seventeen. Higher of twenty and seventeen, twenty. Yesterday wins when a single day is that bad.
[847] One more piece from nineteen ninety-six: Tier Three capital. It was short-term subordinated debt of at least two years' original maturity, unsecured and fully paid, allowed to cover market risk only, up to two hundred and fifty per cent of the Tier One used for market risk.
[865] Watch out for one classic slip: Tier Three no longer exists because Basel Three removed it. Any option claiming Tier Three covers credit risk, or that banks still hold it today, is wrong.
[878] One quick pause before Basel Two: what is the lowest multiplication factor a supervisor can set, and which risk could Tier Three cover?
[892] Three, and market risk only. So nineteen ninety-six adds market risk at the higher of yesterday's VaR or the sixty-day average times at least three, multiplied by twelve point five for risk-weighted assets.
## Chapter 4 · Basel Two: three pillars and a menu
[908] In nineteen ninety-six, what could banks use for the first time to measure risk?
[917] Their own internal models. Basel Two carried that idea to credit risk too, issued in June two thousand four with a comprehensive version in June two thousand six, answering Basel One's bluntness of one weight for every company.
[932] Basel Two stands on three pillars. Pillar One, minimum capital. Pillar Two, supervisory review: the bank assesses its own capital, and the supervisor checks it. Pillar Three, disclosure, so the market can judge the bank.
[948] Capital, review, disclosure: learn them in that order. The three pillars came up in December twenty twenty-four and again in June twenty twenty-six.
[958] Pillar One now covers three risks. Credit risk, market risk from nineteen ninety-six, and a new one: operational risk, the risk from failed processes, people, systems or outside events, which, as you saw in our first class, leaves out strategic and reputational risk.
[976] For each risk there is a menu, from simple to sophisticated. Credit risk first: the Standardised Approach uses external credit ratings, while the Internal Ratings Based approach, IRB, uses the bank's own rating system with supervisory approval.
[992] IRB comes in two forms built around four plain banking inputs: PD is probability of default, the chance a borrower misses payment; LGD is loss given default, the share lost after recovery; EAD is exposure at default, the amount outstanding when default hits; and M is effective maturity.
[1014] Under Foundation IRB, the bank estimates only PD itself and the supervisor gives the rest. Under Advanced IRB, the bank estimates PD, LGD and EAD, and works out M too. December twenty twenty-six tested exactly which inputs belong to which.
[1033] Operational risk has its own menu. Basic Indicator Approach, the simplest. Then the Standardised Approach. Then the Advanced Measurement Approaches, the bank's own model. Market risk keeps the nineteen ninety-six choice: standardised or internal model.
[1050] Basel Two also pushed home and host supervisors to cooperate much more closely, with the home supervisor taking the lead, a detail that came up directly in the December twenty twenty-three paper.
[1062] Some answer keys on the internet say Basel Three here. The committee's own history says it about Basel Two. So stay with Basel Two.
[1071] As for scope, it applies to a banking group on a consolidated basis, taking the bank and its financial group together so the same capital isn't counted twice, while also testing each bank stand-alone. Investments in insurance subsidiaries are, in principle, deducted from capital.
[1089] India adopted Basel Two in two steps. Foreign banks here, and Indian banks with branches abroad, from the thirty-first of March, two thousand eight. All other commercial banks by the thirty-first of March, two thousand nine. Local area banks and regional rural banks were left out.
[1105] Indian banks started at the simple end: Standardised Approach for credit risk and Basic Indicator for operational risk. And RBI kept its minimum CRAR at nine per cent, one percentage point above Basel's eight. Which multiplier goes with that, twelve point five or another one, we settle in the market-risk class.
[1126] Pause on Basel Two for a moment: which pillar handles public disclosure, and under Advanced IRB, which inputs does the bank estimate itself?
[1140] Pillar Three for disclosure, and all of them under Advanced IRB: PD, LGD, EAD, plus working out M. Three pillars, a menu for each risk, and India starting in two thousand eight and nine at nine per cent.
## Chapter 5 · Basel Three, and where India stands
[1156] Every accord answers a failure. Which crisis pushed regulators to write Basel Three?
[1165] The global financial crisis of two thousand seven to two thousand nine. Banks that met the capital rules of the day still failed. Their capital was too thin and too weak in quality, and they ran out of cash.
[1178] So Basel Three, issued in two thousand ten and finalised in two thousand seventeen, fixed both: higher-quality capital that absorbs losses while the bank is still running, more of it, and a leverage ratio as a simple cap on borrowing regardless of risk weights.
[1195] The Committee says its aim in one line: to strengthen the regulation, supervision and risk management of banks.
[1203] It added buffers built up in good times and drawn down in bad ones, an extra buffer for systemically important banks, a large-exposures limit, and two liquidity ratios: LCR, the liquidity coverage ratio, requiring enough liquid assets to survive thirty days of stress, and NSFR, the net stable funding ratio, requiring stable long-term funding for long-term loans.
[1229] Notice that Basel Three did not replace the pillars; it built on them. Basel Two built three pillars and added operational risk; Basel Three kept the pillars and added stronger capital, leverage, buffers, and liquidity.
[1244] In India, Basel Three applies from the first of April, twenty thirteen, phased in over the years after. It started with all scheduled commercial banks except local area banks and regional rural banks, and today small finance banks and payments banks follow their own capital rules too.
[1261] And RBI applies capital rules at two levels: solo, the bank on its own, and consolidated, the bank with its financial subsidiaries. As in Basel, insurance and non-financial subsidiaries are kept out of the consolidated capital sum.
[1277] One final milestone on the road. The final Basel Three reforms, bringing a new standardised approach for credit risk, new market-risk rules and a new operational-risk approach, have been issued and reach India from April twenty twenty-seven. Each gets its own class later in this module.
[1295] Check one India detail before our case study: are regional rural banks covered under Basel Three?
[1305] No, regional rural banks and local area banks were kept out, and today small finance banks and payments banks have their own rules too.
## A branch case
[1315] Before the practice round, let's work one exam-style case that combines the Basel One risk weights and the nineteen ninety-six market-risk charge. Grab a scrap of paper or hold the figures in two easy pairs.
[1330] Coastal Bank has two low-weight items: cash twenty crore, and short-term claims on other banks fifty crore. Then two bigger loan books: home loans fully secured by mortgage sixty crore, and company loans one hundred and sixty crore.
[1346] Step one: what are Coastal Bank's credit risk-weighted assets? Pause the video and add them up.
[1363] Cash twenty at zero per cent is zero. Bank claims fifty at twenty per cent is ten. Home loans sixty at fifty per cent is thirty. Company loans one hundred and sixty at one hundred per cent is one hundred and sixty. Ten plus thirty plus one hundred and sixty gives two hundred crore.
[1383] Step two: its trading book has yesterday's VaR of two crore, a sixty-day average of one point five crore, and a factor of three. What are the market-risk charge and its risk-weighted assets? Pause and work it out.
[1408] One point five times three is four point five crore, which is higher than two crore, so the charge is four point five crore. Multiply by twelve point five for fifty-six point two five crore of market risk-weighted assets.
[1423] Step three: Tier One capital is fourteen crore and Tier Two is sixteen crore. What is the CRAR on total risk-weighted assets? Pause and calculate.
[1444] Total risk-weighted assets are two hundred plus fifty-six point two five, giving two hundred and fifty-six point two five crore. Tier Two is capped at Tier One, fourteen crore, so eligible capital is twenty-eight crore. Twenty-eight divided by two hundred and fifty-six point two five gives about ten point nine three per cent, safely above the eight per cent minimum.
[1466] Notice the two slips that cost marks in this case: counting all sixteen crore of Tier Two instead of capping it at fourteen, and forgetting to multiply the market-risk charge by twelve point five before adding it to credit risk-weighted assets.
## Past-exam round
[1481] Now let's test how much stayed with you across nine exam-style questions. Tally your score as you go. One: under Basel One, at what discount did latent revaluation reserves count in Tier Two?
[1499] Fifty-five per cent. Two: which risk did the nineteen ninety-six amendment bring into the accord?
[1510] Market risk. Three: under Foundation IRB, which input does the bank estimate itself?
[1521] PD, probability of default, alone; the supervisor supplies the rest. Four: which Basel accord demanded an even greater degree of cooperation between home and host supervisors?
[1538] Basel Two. Five, three short statements. One: Basel One, as issued in nineteen eighty-eight, covered credit risk only. Two: Basel Two added operational risk. Three: Tier Three covered credit risk. Which are true?
[1562] One and two only; Tier Three was for market risk alone. Six: from which date did Basel Three apply in India?
[1575] The first of April, twenty thirteen, phased in. Seven, a calculation with no options: yesterday's VaR is nine crore, the sixty-day average is four crore, and the factor is three point two. What are the market-risk charge and its risk-weighted assets? Pause and calculate.
[1604] Four times three point two is twelve point eight crore, higher than nine, so the charge is twelve point eight crore; times twelve point five gives one hundred and sixty crore of risk-weighted assets. Eight: which of these is not part of Basel Three? A, a leverage ratio. B, the liquidity coverage ratio. C, Tier Three capital. D, a buffer built in good times.
[1635] C, because Basel Three removed Tier Three. Last, question nine, and read the word except. The Basel definition of operational risk covers all of these except two: failed internal processes, outside events, strategic risk, reputational risk. Which two are left out?
[1660] Strategic risk and reputational risk. If you got seven or more right, you have the Basel timeline down; otherwise replay the chapter you missed.
## The map, from memory
[1670] Now the whole fifty-year road from memory. Say each milestone out loud before I say it. Nineteen seventy-four?
[1680] Herstatt fails, and the Group of Ten set up BCBS at the BIS in Basel; more risk means more capital, and a Basel rule binds an Indian bank only after RBI adopts it. Nineteen eighty-eight?
[1699] Basel One: eight per cent on credit risk alone, with Tier One at least four and Tier Two capped at Tier One. Nineteen ninety-six?
[1711] Market risk joins: the higher of yesterday's VaR or the sixty-day average times at least three, multiplied by twelve point five for risk-weighted assets. Two thousand four, and then two thousand ten?
[1727] Two thousand four brings Basel Two with three pillars and operational risk, reaching India in two thousand eight and nine at nine per cent; and two thousand ten brings Basel Three after the crisis, keeping the pillars while adding stronger capital, leverage, buffers, and liquidity, reaching India from twenty thirteen.
## Close
[1747] So now you know why banks are regulated, what each Basel accord added and when it reached India, and how to work a Basel One CRAR and a nineteen ninety-six market-risk charge on a basic calculator.
[1761] One thinking exercise before next class: Pillar One holds capital for three risks. Name them, then name one risk your own branch faces that none of the three covers.
[1772] And carry one question with you until then: if the bank assesses its own capital, who checks the bank's check?
[1783] That's fifty years of Basel in one stretch. Let the timeline settle, and in the next class we'll open Pillars Two and Three.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
