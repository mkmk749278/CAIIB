# Write the notes of one class: CAIIB Bank Financial Management · class C02: Call Money, Repo, TREPS, CP, CD and Bill Rediscounting with Sums · 2027-01-01 20:23 IST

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
"id": "C02", "video" and "rule" exactly as: {"video": "LG7JvFgOycs", "rule": "Rules as at 31 December 2026"}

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
[0] Deccan Bank is short five hundred crore rupees overnight. Across town, Godavari Textiles holds spare cash it wants to park for three months.
[10] Do Deccan Bank and Godavari Textiles walk into the same money-market rung, or two completely different rungs?
[22] Two different rungs, because banks and corporates do not share every shelf. Before we climb that ladder, two brief closures from last class: Back Office always confirms deals independently, never the dealer or Mid Office.
[40] And on last class's position sum, dollar longs came to sixty-eight crore rupees while euro and pound shorts totalled sixty-nine point two crore, so the shorthand overall open position is the larger side, sixty-nine point two crore rupees.
## Chapter 1 · Call, Notice, and Term Money
[55] Now let us walk the money-market ladder, which covers short-term funds up to one year. Start at the bottom with the unsecured interbank rungs.
[64] Three rungs sit here by tenor. Call Money is unsecured borrowing or lending overnight, repaid on the next working day.
[72] Notice Money is unsecured funds for two to fourteen days, inclusive. Term Money is fifteen days up to one year.
[81] Back to Deccan Bank and its five hundred crore. Call Money and Notice Money are restricted strictly to banks and standalone Primary Dealers, specialist dealers authorised by RBI to underwrite government bonds.
[94] Term Money opened wider on thirty November twenty twenty-six: All India Financial Institutions, or AIFIs like NABARD and SIDBI, and most Non-Banking Financial Companies, or NBFCs, may now both borrow and lend there.
[110] Companies may lend in Term Money, but never borrow. Payments Banks may only borrow there.
[115] So Deccan Bank borrows overnight in Call Money. Godavari Textiles cannot enter Call Money, yet it may lend its three-month surplus in Term Money.
[126] Do not assume interbank lending is risk-free just because both sides are regulated banks: Call, Notice, and Term Money carry zero collateral, so the lender takes direct counterparty credit risk.
[138] To contain that risk, RBI sets borrowing limits, and it updated the entire table on thirty November twenty twenty-six.
[146] Older study notes still quote one hundred percent fortnightly average and one hundred and twenty-five percent single-day caps for commercial banks and Small Finance Banks.
[156] Commercial banks moved to Board-approved limits back in June twenty twenty-three, and the November twenty twenty-six directions extended that Board-limit rule to Small Finance Banks too, both within inter-bank liability norms.
[169] Call borrowing limits came up in July twenty twenty-four, and many recall answers from that cycle still quote the superseded one hundred and one hundred and twenty-five percent rule.
[180] So if an exam option claims a commercial bank's call borrowing is capped by RBI at one hundred percent of capital funds, recognise it as the outdated rule.
[190] Payments Banks and Regional Rural Banks do keep that one hundred percent average and one hundred and twenty-five percent single-day cap across all three markets.
[201] Co-operative Banks are capped at two percent of their previous financial year's aggregate deposits across all three markets.
[208] Standalone Primary Dealers may borrow up to two hundred and twenty-five percent of Net Owned Fund, or NOF, meaning their own core net worth, in Call and Notice Money.
[219] In Term Money, a Primary Dealer's term borrowing plus inter-corporate deposits together stay within four hundred percent of NOF.
[228] And eligible NBFCs may borrow in Term Money up to two hundred percent of their NOF.
[234] On the lending side, RBI sets no fixed percentage cap; each participant's Board sets internal lending limits within exposure norms.
[246] Let us run one quick limit sum. A Regional Rural Bank holds capital funds of eight hundred crore rupees.
[253] Its fortnightly average cap is one hundred percent, or eight hundred crore. What is its single-day peak borrowing cap?
[265] One thousand crore rupees: eight hundred times one point two five, or simply eight hundred plus one-fourth.
[272] Watch the classic slip: one hundred and twenty-five percent is the single-day peak, never the fortnightly average.
[280] Your turn. A standalone Primary Dealer has Net Owned Fund of four hundred crore rupees. What is its Call and Notice borrowing limit?
[294] Nine hundred crore rupees: four hundred times two point two five, which is two hundred and twenty-five percent of four hundred.
[302] Three operational rules close this rung. Deals struck outside NDS Call, the Negotiated Dealing System for Call Money, must be reported there within fifteen minutes.
[313] Financial Benchmarks India Private Limited, or FBIL, publishes overnight MIBOR, the Mumbai Interbank Outright Rate, from NDS Call trades; that rate also serves as the floating leg in India's Overnight Index Swaps, contracts where banks swap a fixed rate for the daily overnight rate.
[334] Deals rarely cancel. Notice or Term deals may end early at an agreed price; Term only after fourteen days.
[342] And the call market runs from nine a.m. to seven p.m. on business days.
[346] For call-money interest, multiply principal by the yearly rate and days, then divide by three hundred and sixty-five; rupee money-market deals always use a three hundred and sixty-five day year.
[359] Test these rungs before we add collateral. First, an unsecured interbank loan for ten days belongs to which market?
[371] Notice Money, which runs two to fourteen days.
[377] Second, who sets a Small Finance Bank's Call borrowing limit today?
[386] Its own Board, within RBI's inter-bank liability norms.
[393] Third, under the November twenty twenty-six rules, can a corporate company borrow in Term Money?
[403] No. A company may only lend there.
[406] Call is overnight, Notice two to fourteen days, Term fifteen days to one year. That's the whole unsecured side.
[414] Commercial and Small Finance Banks set Board caps, RRBs and Payments Banks keep one hundred and one hundred and twenty-five percent, and companies may only lend in Term.
## Chapter 2 · Market Repo and TREPS
[425] Now add collateral. If Deccan Bank borrows overnight without pledging any security, which rung did it use?
[435] Call Money. Now suppose Deccan Bank pledges government securities for cheaper funds. That is Market Repo.
[447] Under Section forty-five U of the RBI Act, a repo is borrowing by selling securities with an agreement to repurchase them.
[450] The buy-back price includes interest. Mirror rule: one side's repo is always the counterparty's reverse repo, which is lending.
[459] Market repos follow RBI's November twenty twenty-five Repo Directions, which exclude RBI's own Liquidity Adjustment Facility, or LAF, and Marginal Standing Facility, or MSF, windows.
[471] Tenor runs one day to one year, and the first leg settles on T plus zero or T plus one on Delivery versus Payment, meaning cash and securities change hands together.
[482] Eligible collateral covers Central and State Government securities, listed corporate bonds, Commercial Paper, Certificates of Deposit, eligible exchange-traded bond funds, called Debt ETFs, and one recent addition.
[495] Since eleven November twenty twenty-five, Municipal Debt Securities also qualify for market repo, with a minimum two percent haircut, meaning a two percent safety margin deducted from the bond's market value.
[508] Watch the sharpest repo trap. Can a bank borrow in market repo by pledging listed bonds issued by its own subsidiary?
[519] Never. No participant may borrow against its own securities or a related entity's securities, whether a holding company, subsidiary, or associate.
[529] Eligible repo participants include regulated entities, listed corporates, and all five AIFIs including NaBFID, the National Bank for Financing Infrastructure and Development. Individuals and Hindu Undivided Families, or HUFs, are kept out.
[548] Let us run the haircut math. Deccan Bank pledges two hundred crore rupees of Municipal Debt Securities at the two percent minimum haircut.
[557] Two percent of two hundred crore is four crore rupees; subtracting four leaves one hundred and ninety-six crore rupees in first-leg cash.
[566] Cross-check by keying two hundred times zero point nine eight, which also gives one hundred and ninety-six crore. For Commercial Paper and Certificates of Deposit, the minimum haircut is one point five percent.
[580] Collateralised borrowing came up in more than one shift of December twenty twenty-six as multi-step repo case blocks rather than single definitions.
[589] Keep the sequence for those blocks clean: deduct the haircut first to get first-leg cash; compute interest as that cash times the repo rate times days over three hundred and sixty-five; then add interest back for the second-leg repurchase price.
[606] Over-the-counter repos must be reported within fifteen minutes, and borrowings via Government-security repos are exempt from CRR and SLR.
[616] That relief is only for Government securities. If the bank borrows by a repo in corporate bonds, the money counts as a liability for CRR and SLR.
[626] Now the case block that came again and again in December twenty twenty-six. Deccan Bank gives Government bonds with a face value of ten crore. The clean price is ninety-nine rupees. The coupon is seven point two percent, and the last coupon was fifty days ago. Haircut two percent, repo rate six percent, ten days.
[648] Step one, the true price. The bond has earned interest for fifty days, and it goes with the bond. For Government bonds we count a year of three hundred and sixty days here. What is the price with that interest, the dirty price?
[675] Seven point two times fifty, divided by three hundred and sixty, is one rupee. Ninety-nine plus one, one hundred. So the bonds are worth exactly ten crore.
[686] Step two, the cash today. Take off the haircut of two percent, and Deccan Bank gets nine crore eighty lakh.
[694] Step three, the interest. Now the year has three hundred and sixty-five days, because this is money market interest. How much must the bank pay back after ten days?
[718] Interest of one lakh sixty-one thousand and ninety-six rupees. So it pays back nine crore eighty-one lakh sixty-one thousand and ninety-six.
[727] Two different years in one sum, that is the trap. Three hundred and sixty for the bond's own interest, three hundred and sixty-five for the repo.
[736] Now meet TREPS: the Triparty Repo Dealing System. Here a third party manages collateral between borrower and lender.
[745] Clearcorp operates the dealing screen, while CCIL acts as Tri-Party Agent and Central Counterparty, stepping between buyer and seller to guarantee settlement.
[755] TREPS replaced the old Collateralised Borrowing and Lending Obligation, or CBLO, on five November twenty eighteen, with a five-lakh rupee minimum lot against eligible government securities.
[768] Check these repo rules. First, can a listed firm borrow in repo against its subsidiary's bonds?
[778] No, related-entity securities are strictly barred.
[785] Second, what is the first-leg settlement cycle for a market repo?
[793] T plus zero or T plus one, settled on Delivery versus Payment.
[801] Third, which older instrument did TREPS replace in twenty eighteen?
[810] CBLO. So on the secured side, market repo runs one day to one year on Delivery versus Payment, never against related-entity securities; Municipal bonds carry a minimum two percent haircut; and TREPS replaced CBLO.
## Chapter 3 · Commercial Paper and Certificate of Deposit
[827] Moving up the ladder to money-market paper: Commercial Paper and Certificates of Deposit. One link back first: which new security became eligible for market repo in November twenty twenty-five?
[843] Municipal Debt Securities. Now let us match Godavari Textiles with those two sibling instruments: Commercial Paper, or CP, and Certificate of Deposit, or CD.
[853] Clear a classic exam trap right away: an A-three rated company can issue a Certificate of Deposit. True or false?
[866] False. Companies never issue CDs. Banks and AIFIs issue CDs; companies issue Commercial Paper.
[874] Under RBI's twenty twenty-four Directions, a Commercial Paper is an unsecured dematerialised promissory note issued at a discount to face value.
[884] Tenor is seven days to one year, minimum denomination is five lakh rupees and multiples of five lakh, with primary settlement within T plus four working days.
[894] Eligible CP issuers include companies, NBFCs, Infrastructure and Real Estate Investment Trusts known as InvITs and REITs, and AIFIs.
[904] Co-operative societies and Limited Liability Partnerships, or LLPs, may also issue CP provided they have at least one hundred crore rupees of net worth.
[914] General trusts are not eligible, and every fund-based credit facility the issuer holds from banks, AIFIs, and NBFCs must be classified as Standard.
[925] Older notes still quote a four-crore tangible net worth and a sanctioned working-capital limit for CP issuers. Today's rules have no such floor for companies: the one hundred crore net worth applies to co-ops, LLPs, and other bodies set up by a law, while every fund-based facility must be Standard.
[944] The minimum credit rating is A-three. Watch this twenty twenty-four trap: old notes teach dual credit ratings when a year's issues reach one thousand crore rupees, adopting the lower rating.
[956] That dual-rating rule belonged to the superseded twenty seventeen Directions. RBI dropped it in twenty twenty-four, so only the A-three minimum stands.
[966] Every CP issue requires an Issuing and Paying Agent, or IPA, which must now be a Scheduled Commercial Bank.
[974] The issuer must fund the IPA by three p.m. on maturity with no grace period; the IPA verifies documents and reports the issue on F-TRAC, FIMMDA's trade reporting platform.
[987] Second twenty twenty-four trap: CP buyback. Old notes say thirty days; today buyback is permitted after just seven days from issue.
[996] Buyback must be offered to all investors on identical terms at prevailing market price, routed through the IPA, and extinguished immediately.
[1005] CP proceeds ordinarily fund current assets and operating expenses, certified by the CEO or CFO to the IPA within three months.
[1014] Call or put options, underwriting, and co-acceptance are barred, and related parties cannot invest in the CP.
[1021] If an issuer defaults on a CP, it cannot issue a fresh CP until full repayment or six months from default, whichever comes earlier. Yes, earlier. It sounds kind to a defaulter, but it is RBI's own wording, so don't let an option with later pull you.
[1040] Keep this investor cap clear: total primary CP subscription by all individuals and HUFs combined cannot exceed twenty-five percent of the issue size.
[1051] Your turn on the numbers. Godavari Textiles issues forty crore rupees of Commercial Paper. What is the maximum allocation to individuals and HUFs, and how many five-lakh lots is that? Stop the video here if you'd like to press the keys yourself.
[1080] Ten crore rupees, or two hundred lots. Twenty-five percent of forty crore is ten crore, which equals one thousand lakh; divide one thousand lakh by five lakh to get two hundred lots.
[1095] One short CP yield sum pairs neatly with this theory: because a CP is bought at a discount, your percentage return is measured on the cash you actually pay. Take face value minus issue price, divide by the issue price rather than face value, multiply by three hundred and sixty-five over days, and multiply by one hundred.
[1116] Try one quickly: on a face value of one hundred rupees, a ninety-day CP issued at ninety-eight rupees forty paise gives a discount of one point six zero. Key one point six zero, divide by ninety-eight point four zero, times three hundred and sixty-five, divide by ninety, times one hundred, giving six point five nine percent a year.
[1138] Now Certificates of Deposit, or CDs: negotiable, unsecured promissory notes. Only Scheduled Commercial Banks, Regional Rural Banks, and Small Finance Banks may issue bank CDs.
[1151] Bank CDs run seven days to one year, while All-India Financial Institution, AIFI, CDs run one to three years.
[1160] Minimum denomination is five lakh rupees, not one lakh. CDs are demat only, issued at a discount or on a fixed or floating rate, and bank CDs attract CRR and SLR.
[1172] Banks cannot grant loans against CDs unless RBI specifically permits. There is no early encashment on demand; the only early exit is a buyback by the issuing bank.
[1184] Watch tonight's sharpest split on CD buyback. Many older notes claim issuers can never buy back CDs before maturity.
[1192] Here is the exact rule: issuing banks may buy back their CDs after seven days, offered to all investors on identical terms at market price, whereas AIFIs are strictly barred from buying back their own CDs.
[1207] CP and CD rules, including the five-lakh minimum, tenors, and buyback lock-in, appeared across five exam cycles between February twenty twenty-two and June twenty twenty-six. Read every qualifier closely, because thirty days or one lakh often sits among the distractors.
[1226] Test that CP-versus-CD split. First, Godavari Textiles holds an A-three rating, yet one of its NBFC loans is substandard. Can it issue a CP?
[1241] No, every fund-based facility from banks, AIFIs, and NBFCs must be Standard.
[1252] Second, what is the CP buyback lock-in period today?
[1259] Seven days from issue.
[1263] Third, can a Small Finance Bank buy back its own CD after ten days?
[1272] Yes, issuing banks may buy back CDs after seven days at market price offered to all investors; only AIFIs are barred.
[1281] CP, then, is corporate discount paper rated at least A-three, with a bank IPA and a twenty-five percent cap for all individuals and HUFs together.
[1292] CD is bank or AIFI paper with no loans against it, and banks may buy back after seven days while AIFIs never can.
## Chapter 4 · Bill Rediscounting and OMOs
[1300] Final two items on the shelf: bill rediscounting and Open Market Operations. Before we start, what is the minimum denomination for both CP and CD?
[1314] Five lakh rupees. Suppose Deccan Bank discounted genuine trade bills and wants cash before maturity.
[1321] It may rediscount them with another bank: banks may rediscount only usance bills, meaning time trade bills payable at a future date, that are held by other banks.
[1331] The discount is collected up-front. Bills discounted by NBFCs qualify for rediscounting only if they arise from sales of commercial vehicles and two- or three-wheelers.
[1343] Under RBI's credit-facilities directions, only genuine commercial trade bills qualify; accommodation bills, drawn just to raise finance without real underlying trade, are strictly barred.
[1355] Services-sector bills are also ineligible, and banks cannot enter repo transactions using discounted or rediscounted bills as collateral.
[1364] Finally, one clean rule on Open Market Operations, or OMO: RBI buys government securities outright to inject durable liquidity, and sells them outright to absorb durable liquidity.
[1377] Check these last two rules. First, whose bills may a bank rediscount?
[1386] Genuine usance trade bills held by other banks.
[1392] Second, can a bank rediscount an accommodation bill or a services-sector bill?
[1400] No, both are strictly barred.
[1406] Third, to absorb durable liquidity through an OMO, does RBI buy or sell government securities?
[1417] It sells outright. So the bill you rediscount must be a genuine usance trade bill held by another bank, never accommodation or services bills and never as repo collateral. And in OMO, RBI buys bonds outright to inject liquidity and sells to absorb it.
[1434] Now let us work one full Friday afternoon case at Deccan Bank's treasury, framed like the December twenty twenty-six repo case blocks. Deal one is a fourteen-day market repo, borrowing against one hundred and sixty crore rupees of CP at six point five zero percent with a one point five percent haircut.
[1453] Deal two is one hundred and eighty crore rupees borrowed overnight in Call Money at five point eight five percent. Deal three is buying a sixty-day CP at ninety-eight rupees eighty paise.
[1464] Step one: after the one point five percent haircut, how much cash does Deccan Bank receive on the first leg of the repo?
[1479] One hundred and fifty-seven point six crore rupees. Key one hundred and sixty times zero point zero one five to get a two point four crore haircut, and subtract to reach one hundred and fifty-seven point six. Cross-check with one hundred and sixty times zero point nine eight five.
[1498] Step two: compute the fourteen-day repo interest on that cash, and the second-leg repurchase price.
[1519] Key one hundred and fifty-seven point six, times zero point zero six five, times fourteen, divided by three hundred and sixty-five: that is thirty-nine lakh twenty-nine thousand rupees, or zero point three nine two nine crore. Adding it back gives a second-leg repurchase price of one hundred and fifty-seven point nine nine two nine crore, or one hundred and fifty-seven crore ninety-nine lakh twenty-nine thousand rupees.
[1547] Step three: calculate one day's interest on the one hundred and eighty crore call borrowing, and state when it is repaid.
[1566] Key one hundred and eighty, times zero point zero five eight five, divided by three hundred and sixty-five: that comes to two lakh eighty-eight thousand four hundred and ninety-three rupees. It is repaid on the next working day, so if Saturday is a holiday it settles on Monday and interest runs for three days.
[1585] Step four: find the annualised yield on the sixty-day CP bought at ninety-eight rupees eighty paise.
[1604] Discount is one hundred minus ninety-eight point eight zero, which is one point two zero. Divide one point two zero by ninety-eight point eight zero, times three hundred and sixty-five, divided by sixty, times one hundred, giving seven point three eight eight seven, or seven point three nine percent. Always divide by the issue price paid, never by one hundred.
[1627] Let's see how these look in a question paper. Five questions: statement checks, a mini-case, and two typed numericals.
[1635] Question one, three statements. One: Call Money is repaid on the next working day. Two: a commercial bank's call borrowing is still capped by RBI at one hundred percent of capital funds. Three: FBIL publishes overnight MIBOR from NDS Call trades. Which statements are correct: A, one and two; B, one and three; C, two and three; or D, all three?
[1667] Option B, one and three. Commercial banks moved to Board limits back in June twenty twenty-three, and RBI's November twenty twenty-six directions extended that rule to Small Finance Banks too; statement two is the outdated rule.
[1682] Question two, no options, rounded to two decimal places, and hit pause if you want extra time. A company issues a one hundred and eighty day CP at ninety-six rupees forty paise. What is its yearly yield?
[1710] Seven point five seven percent. Divide three point six zero by ninety-six point four zero, multiply by three hundred and sixty-five over one hundred and eighty, and multiply by one hundred.
[1722] Question three, a mini-case. Krishna Foods has a net worth of three crore rupees, an A-three rating, and every bank and NBFC loan Standard. Can it issue a ninety-day CP today?
[1740] Yes. Today's rules set no four-crore net worth floor for companies. It holds the A-three rating, and every fund-based facility is Standard.
[1749] Question four, no options. An eligible NBFC has Net Owned Fund of six hundred and fifty crore rupees. What is its maximum Term Money borrowing limit, in crore?
[1768] One thousand three hundred crore rupees: two hundred percent of NOF, which is six hundred and fifty times two.
[1775] Question five, three statements. One: banks may rediscount genuine usance trade bills held by other banks. Two: banks may use rediscounted bills as repo collateral. Three: TREPS replaced CBLO in twenty eighteen, with CCIL as central counterparty. Which statements are correct: A, one and two; B, two and three; C, one and three; or D, all three?
[1808] Option C, one and three. Discounted or rediscounted bills can never be used as repo collateral.
## Close
[1815] What stays from the ladder? First, unsecured Call, Notice, and Term run by tenor, with Board caps for commercial and Small Finance Banks.
[1825] Market repo runs up to a year on Delivery versus Payment and bars related-entity collateral, while TREPS replaced CBLO.
[1833] CP and CD both start at five lakh rupees, and banks may buy back CDs after seven days while AIFIs never can.
[1841] And bill rediscounting accepts only genuine usance trade bills held by other banks, while OMO buys to inject liquidity and sells to absorb it.
[1851] You can now place every money-market instrument on its exact rung. Next session adds RBI's policy corridor, followed by Treasury Bill pricing.
[1860] Before our next session, work one short limit check: an Urban Co-operative Bank has previous-year aggregate deposits of one thousand five hundred crore rupees. Find its combined Call, Notice, and Term borrowing cap.
[1872] And one thought for next class: when the overnight call rate climbs above RBI's policy repo rate, which RBI window puts a ceiling on it?
[1884] You now know where a bank goes when it is short for one night or for one year. Next class, we see how RBI steers all these rates.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
