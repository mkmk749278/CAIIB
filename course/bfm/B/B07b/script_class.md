# B07b · "People, systems and floods: operational-risk capital and the full CRAR" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B1.md`, all fixes applied. **LOCKED (craft).**
* Past-question lines: 2026-12-23, Gemini pqB8 (PR #222) rewritten into the class voice and checked by Claude (facts in RBI text or the fact sheet, sums worked twice). **LOCKED.**

- **c1 (2026-12-14)**: first full script, written by Claude from the fact sheet, with the past-question pass built in
  (four past-exam mentions, a case just before the round, a past-exam round of eight). Module B batch 6.
- **LOCKED c1.1 (2026-12-14)**: `_batches/review_B6.md` (0 H / 5 M / 9 L) fixed: M1 business-line mapping (N039a–b:
  project finance → commercial banking, escrow → agency, unmappable → highest charge); M2 charge = component × loss
  multiplier, multiplier 1 when losses equal the component (N051–N051a); M3 "gross of" vs "excludes provisions"
  wording trap (N016a); M4 round Q1, Q2, Q3, Q6 replaced; M5 round opener and goodbye; L1, L2, L5, L6, L7 applied (L4
  RBI's 2011 AMA ₹50,000 threshold → freeze; L9 B12 overlap → STATUS).

- **Syllabus**: B3.10; B6.4 (quantification; management is B12); D2.2 (operational part and the CRAR). **Facts**:
  `research/bfm/facts/B3.10-B6.4-D2.2_B07b.md`; rows cited as [F12]. B05 / B07 facts as [B05 F#] / [B07 F#].
- **Rule version (opening card)**: "RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025,
  Section E (as updated 7 Oct 2026) · Forthcoming Instructions Directions 2025, Chapter IV, with the Second Amendment of
  23 Oct 2026 (from 1 Apr 2027, issued, coming) · as at 31 December 2026".
- **Method**: `research/pedagogy/teaching_method.md`: one picture (three jars, credit, market and operational, pouring
  into one big jar of total R-W-A, with the capital stack from B05 standing beside it); answer before and after every
  idea; four chapters with a recall opener and a check; a case just before the round; past-exam round; map from memory;
  "you can now".
- **Money**: rupees in crore, illustrative and labelled so.
- **Calculator**: the IIBF-allowed basic calculator (+ − × ÷ % √). Key presses spoken and shown, one operation at a time.
- **Holds**: as "H: n s". Pause questions at least 3 s; calculator tries 15–30 s; chapter ends 1 s.
- **Say it right**: numbers in words; acronyms hyphenated here (say_it_right writes them plain).
- **Greeting and goodbye** (checked against `course/bfm/greetings.md`): "Settle in, everyone. Today's risk has no market
  price and no borrower: just people, systems, and now and then a flood." / "Three jars, one ratio ruler, and a bank
  that just missed its buffer by fifty crore. Bring that bank with you; next time it sits a full exam paper."
- **Picture**: three jars labelled "credit · market · operational", the third empty at the start; a profit and loss
  statement with lines that slide in and out of a "gross income" box; a three-year bar chart with a red negative bar
  struck out; eight business-line tiles with beta tags; a staircase of three slabs for the new approach; the capital
  stack (C-E-T 1, A-T 1, Tier 2) beside the big jar with ruler marks at 5.5, 7, 9 and 8, 9.5, 11.5. The Module B map's
  branch 4 "Capital sums" adds "operational RWA · CRAR".
- **Music bed**: low under the warm-up; out for the sums, the case and the round.
- **Past-exam mentions (4)**: gross income and its excluded items (Dec 2026, N016); the alpha found back from the charge
  (Jun 2026, N029); the beta gap between payment and settlement and agency services (Dec 2025, N043); total R-W-A from
  credit R-W-A and two charges (Dec 2025, N062).

---

## Warm-up

N001 · A teller accidentally credits the wrong account during month-end closing, or a core-banking server crashes for three hours on salary day. There is no defaulting borrower and no bond price moving, yet the bank still takes a real rupee hit.
> 1 S: notebook page opens; the rule-version card · 2 S: three jars "credit · market · operational", the third empty · 3 N: "Module B · class 9"

N002 · First, check your three gross-income figures from last class: three hundred crore, three hundred and sixty crore, and four hundred and twenty crore. What is the three-year average?
> 1 S: homework card "₹300 · ₹360 · ₹420 cr · average?" · H: 4 s

N003 · Add them to get one thousand and eighty crore, then divide by three: three hundred and sixty crore. Keep that number handy; in a few minutes we turn it straight into operational-risk capital.
> 1 S: the calculator "300 + 360 = 660 · 660 + 420 = 1080 · 1080 ÷ 3 = 360" · 2 S: answer box "average ₹360 cr"

N004 · We have already priced two Pillar One buckets: credit risk from loans, and market risk from the trading desk. Today we price the third bucket, operational risk, and then pour all three together to read a bank's full capital adequacy ratios.
> 1 S: the first two jars fill; the third glows · 2 C: goal card "operational risk · gross income · the charge · total R-W-A · the ratios"

## Chapter 1 · What it is, and the income it's measured on

N005 · Start with RBI's exact definition of operational risk: the risk of loss from inadequate or failed internal processes, people, and systems, or from external events.
> 1 C: definition card "loss from failed processes · people · systems · or external events" [F1]

N006 · Picture everyday branch reality: a teller paying the wrong account, an internal staff fraud, a server crash during month-end, or a fire or flood in a branch. None of those has a market price or a borrower, yet each one costs the bank money.
> 1 S: four small pictures "wrong payment · insider fraud · server crash · flood" [F1]

N007 · Notice one sharp boundary: one risk sits inside operational risk, and two sit outside. Fines, penalties, and lawsuits, which are legal risk, sit inside. What about losing customers because of bad press: is reputational risk inside operational risk too?
> 1 C: card "legal risk: inside" · 2 S: a newspaper headline "bank in the news" · H: 4 s

N008 · No. Reputational risk is excluded, and so is strategic risk, meaning a poor business decision. Neither gets an operational-risk capital charge.
> 1 C: card "operational risk includes legal risk · excludes strategic and reputational risk" [F1] · 2 B: circle "excludes"

N008a · Before you calculate anything, though, what does the Basel paper want a bank to look at? A recalled question gave three things: how big and complex the bank is, what its risk profile looks like, and how good its internal controls are.
> 1 C: card "Size and complexity · risk profile · internal controls"

N009 · Sizing operational risk poses a puzzle because there is no loan amount or bond value to weigh. Basel's practical answer is that the bigger a bank's day-to-day business, the more can go wrong, so it measures bank size through gross income.
> 1 N: "bigger business → more things can go wrong → measure size by gross income" [F3]

N010 · Gross income is net interest income plus net non-interest income from fees, commissions, and trading. Two words decide exam questions here: it is taken before provisions and before operating expenses.
> 1 C: formula card "gross income = net interest income + net non-interest income · before provisions · before operating expenses" [F4]

N011 · That is why RBI gives a working formula starting from the bottom line of the profit and loss account. Take net profit, add back provisions and contingencies, add back operating expenses, and then subtract a short list of one-off items.
> 1 C: formula card "gross income = net profit + provisions and contingencies + operating expenses − the one-off items" [F5] · 2 S: a profit and loss statement; three lines slide into a box

N012 · Group those one-off exclusions in two quick threes. First, one-off gains on the books: profit from selling bank property like an old branch building, realised profit from selling banking-book securities such as held-to-maturity bonds, and earlier years' provisions written back. Second, windfalls: money won in a legal settlement, insurance payouts or claims, and any other extraordinary item.
> 1 C: card "take out: property sale profit · banking-book securities sale profit · write-back of earlier provisions · legal settlement won · insurance income · other extraordinary items" [F4] · 2 S: those lines slide out of the box

N013 · We strip them out because they do not come from running the bank every day, so they tell you nothing about day-to-day operational scale.
> 1 N: "one-off items ≠ size of the everyday business" [F4]

N014 · Try one on your calculator in two short steps, and Your calculator, your pace; pause whenever you need to. First, the add-back side: net profit is one hundred and twenty crore, provisions and contingencies are ninety crore, and operating expenses are two hundred and fifty crore.
> 1 S: try card "net profit 120 · provisions 90 · operating expenses 250 · building sale 15 · H-T-M bonds sale 25 · write-back 10 · gross income?" · H: 30 s

N014a · Now the three one-offs sitting inside income to subtract: fifteen crore profit from selling an old building, twenty-five crore from selling held-to-maturity bonds, and ten crore of last year's provision written back. What is the gross income?
> 1 N: "Now the three one-offs sitting" · H: 15 s

N015 · Check your figure. Add back first: one hundred and twenty plus ninety is two hundred and ten, plus two hundred and fifty gives four hundred and sixty crore. Now subtract the three one-offs, fifteen plus twenty-five plus ten, which is fifty crore. Gross income is four hundred and ten crore.
> 1 S: the calculator "120 + 90 = 210 · 210 + 250 = 460 · 15 + 25 = 40 · 40 + 10 = 50 · 460 − 50 = 410" · 2 S: answer box "gross income ₹410 cr" [F4, F5]

N016 · Notice the bond detail. Held-to-maturity bonds sit in the banking book, so their sale profit comes out; a profit from held-for-trading bonds would stay in. Which items are excluded from gross income came up in December twenty twenty-six.
> 1 C: trap card "banking-book sale profit → out · trading-book (H-F-T) profit → stays in" [F4] · 2 C: past-exam tag "Dec 2026 · gross income: what is excluded"

N016a · Do not let one tricky exam phrase trip you up. Gross of provisions means provisions were never subtracted, so they stay added back to net profit. Even if an option says gross income is taken before provisions and operating expenses, or excludes deductions for them, nothing is cut for provisions or operating costs; only the one-off list is subtracted.
> 1 C: trap card "gross OF provisions and operating expenses = not deducted ✓ · the one-offs = taken out ✓ · 'net of provisions' ✗" [F4]

N017 · Quick boundary check. A regulatory fine paid by the bank: inside operational risk or outside?
> 1 S: question card "fine paid to a regulator?" · H: 4 s

N018 · Inside, because fines belong to legal risk. And provisions made during the year: added back to net profit, or left out?
> 1 S: answer "✓ inside: legal risk" · H: 4 s

N019 · Added back, because gross income is measured before provisions. Keep one plain line for this first piece: operational risk is people, processes, systems, and outside events; legal is in, strategic and reputational are out; gross income adds back provisions and expenses, and strips out one-offs.
> 1 S: answer "✓ added back" · 2 M: lesson-map node 1 "operational risk: processes, people, systems, external events · legal in · strategic and reputational out · gross income = net profit + provisions + operating expenses − one-offs" · H: 1 s

## Chapter 2 · The approach India uses: the Basic Indicator Approach

N020 · Now turn gross income into an actual capital charge. Today, every commercial bank in India uses the Basic Indicator Approach, BIA, the simplest of Basel's operational-risk methods.
> 1 S: the gross-income box, a building tile hovering · H: 3 s

N022 · The BIA rule is straightforward: fifteen percent of the average annual gross income of the previous three years. That fifteen percent is called alpha, and Basel fixed it.
> 1 C: formula card "charge = alpha × average gross income, 3 years · alpha = 15 %" [F3] · 2 B: underline "15 %"

N023 · Bring back your three hundred and sixty crore average from the start of class. What is the BIA capital charge, and what is the operational-risk RWA?
> 1 S: try card "average ₹360 cr · alpha 15 % · charge? · R-W-A?" · H: 10 s

N024 · Three hundred and sixty times fifteen percent, zero point one five, gives fifty-four crore of capital charge. Multiply fifty-four by twelve point five, just as we did for market risk, and you get six hundred and seventy-five crore of operational-risk RWA.
> 1 S: the calculator "360 × 15 % = 54 · 54 × 12.5 = 675" · 2 S: answer box "charge ₹54 cr · R-W-A ₹675 cr" [F3, F6] · 3 S: the third jar fills a little

N024a · Why twelve point five? It is one hundred divided by eight, from Basel's eight percent minimum. India asks for nine, but RBI's rule still uses the same twelve point five.
> 1 C: keys "100 ÷ 8 = 12.5" [F6]

N025 · Now look at what happens when one of the three years goes badly. Suppose gross income was four hundred crore, then minus forty crore, then five hundred crore. What happens to that negative year?
> 1 S: a bar chart "400 · −40 · 500", the middle bar red · H: 4 s

N026 · It is dropped completely, out of the total and out of the count. Under BIA, only positive years count, and you divide by the number of positive years, which here is two.
> 1 S: the red bar struck out · 2 C: rule card "negative or zero years: out of the sum and out of the count" [F3]

N027 · Work it cleanly: fifteen percent of four hundred is sixty crore, and fifteen percent of five hundred is seventy-five crore. Sixty plus seventy-five is one hundred and thirty-five crore; divide by two positive years, and the capital charge is sixty-seven point five crore.
> 1 S: the calculator "400 × 15 % = 60 · 500 × 15 % = 75 · 60 + 75 = 135 · 135 ÷ 2 = 67.5" · 2 S: answer box "charge ₹67.5 cr" [F3]

N028 · Two classic wrong options always wait here: dividing one hundred and thirty-five by three to get forty-five crore, or keeping the minus forty in to get forty-three crore. Both wrongly treat the negative year as if it counted.
> 1 C: trap card "÷ 3 → 45 ✗ · keep −40 → 43 ✗ · drop it, ÷ 2 → 67.5 ✓" [F3]

N029 · Sometimes the exam flips the formula around, just as it did in June twenty twenty-six: if average gross income is three hundred crore and the BIA charge is forty-five crore, what is alpha?
> 1 S: question card "average ₹300 cr · charge ₹45 cr · alpha?" · 2 C: past-exam tag "Jun 2026 · find alpha from the charge" · H: 5 s

N030 · Forty-five divided by three hundred is zero point one five, or fifteen percent. Under BIA, alpha is always fifteen percent.
> 1 S: the calculator "45 ÷ 300 = 0.15" · 2 S: answer box "alpha 15 %" [F3]

N031 · One quick edge check. If a bank's gross income in one year is exactly zero, does that year stay in the three-year count?
> 1 S: question card "zero gross income year · counted?" · H: 4 s

N032 · No, zero is dropped just like a negative year. And what multiplier turns the operational-risk charge into RWA?
> 1 S: answer "✓ out" · H: 4 s

N033 · Twelve point five, matching market risk. Hold one crisp rule for India's current method: under the Basic Indicator Approach, take fifteen percent of positive three-year gross income, drop zero or negative years from both sum and count, then multiply by twelve point five.
> 1 S: answer "✓ × 12.5" · 2 M: lesson-map node 2 "B-I-A: 15 % × average positive gross income, 3 years · bad years out of sum and count · × 12.5" · H: 1 s

## Chapter 3 · Basel's other approaches, and the one coming next

N034 · Now look at Basel Two's other two operational-risk methods, which Indian banks never adopted in practice yet the CAIIB paper still tests regularly. The first is the Standardised Approach, TSA.
> 1 S: the alpha tag, hidden · H: 3 s

N036 · Under TSA, instead of one flat fifteen percent, the bank splits its operations into eight business lines, and each line's gross income gets its own percentage, called beta: riskier lines carry a higher beta.
> 1 S: eight tiles appear, empty tags [F8]

N037 · Memorise the eight betas as a simple three, two, three pattern: three lines at eighteen percent, two at fifteen, and three at twelve. The three at eighteen percent are corporate finance, trading and sales, and payment and settlement, where deals are big and flows move fast.
> 1 S: three tiles tagged "18 %": "corporate finance · trading and sales · payment and settlement" [F8]

N038 · The two in the middle at fifteen percent are commercial banking and agency services.
> 1 S: two tiles tagged "15 %": "commercial banking · agency services" [F8]

N039 · And the three at twelve percent are retail banking, asset management, and retail brokerage, built on many smaller, steadier accounts.
> 1 S: three tiles tagged "12 %": "retail banking · asset management · retail brokerage" [F8] · 2 C: card "18: corporate finance, trading, payments · 15: commercial, agency · 12: retail banking, asset management, retail brokerage"

N039a · Keep three frequent mapping clues clear. Corporate finance covers big advisory deals like mergers, underwriting, and public share issues. Commercial banking covers business lending, including project finance, trade finance, factoring, and bank guarantees.
> 1 C: card "corporate finance: M&A, underwriting, IPOs · commercial banking: project finance, trade finance, factoring, leasing, guarantees · agency services: custody, escrow, issuer and paying agents · payment and settlement: funds transfer, clearing" [F8a] · 2 C: trap card "project finance → corporate finance ✗ → commercial banking ✓ (15 %)"

N039c · And agency services covers acting as a neutral caretaker for clients: holding securities in custody, managing escrow accounts, or serving as paying agent on a company's bonds.
> 1 N: "And agency services covers acting"

N039b · If an activity cannot be mapped cleanly to any single line, it goes to the business line with the highest capital charge, so a bank cannot park it somewhere cheap.
> 1 C: card "can't be mapped → the line giving the highest charge" [F8a]

N040 · Try one TSA year on your calculator. Retail banking gross income is five hundred crore, commercial banking is four hundred crore, and trading and sales is one hundred crore. What is that year's charge?
> 1 S: try card "retail 500 · commercial 400 · trading 100 · that year's charge?" · H: 12 s

N041 · Retail at twelve percent: five hundred times zero point one two is sixty crore. Commercial banking at fifteen percent: four hundred times zero point one five is sixty crore. Trading and sales at eighteen percent: one hundred times zero point one eight is eighteen crore. Add them: one hundred and thirty-eight crore for that year, and the bank averages three such years.
> 1 S: the calculator "500 × 12 % = 60 · 400 × 15 % = 60 · 100 × 18 % = 18 · 60 + 60 = 120 · 120 + 18 = 138" · 2 S: answer box "₹138 cr that year · charge = 3-year average" [F8, F9]

N042 · Spot one sharp difference from BIA. Inside a single year under TSA, a negative business line offsets positive lines in full. If the whole year's combined sum still turns negative, that year counts as zero in the numerator and stays in the three-year divisor. For instance, if three TSA years give charges of one hundred, minus twenty, and eighty crore, you count minus twenty as zero, add one hundred plus zero plus eighty for one hundred and eighty, and divide by three to get sixty crore, whereas BIA would divide by two.
> 1 C: card "T-S-A: lines offset within a year · negative year total → zero, still ÷ 3" [F9]

N043 · Quick comparison that appeared in December twenty twenty-five: how many percentage points apart are the betas for payment and settlement and agency services?
> 1 S: two tiles side by side, tags hidden · 2 C: past-exam tag "Dec 2025 · payment and settlement vs agency services" · H: 5 s

N044 · Eighteen percent minus fifteen percent: three percentage points.
> 1 S: answer "18 % − 15 % = 3 points" [F8]

N045 · Basel Two's third method is the Advanced Measurement Approach, AMA, where a bank builds its own internal loss model using its own loss history, subject to supervisory approval.
> 1 C: card "A-M-A: own internal model · supervisor's approval" [F10]

N045a · Two headline numbers to remember for AMA: the model must meet a ninety-nine point nine percent confidence level over a one-year holding period, and insurance can cut the capital charge by up to twenty percent. A later operational-risk class picks up the loss-data governance side.
> 1 C: card "A-M-A: 99.9 % over one year · internal and external data, scenarios, control factors · 5 years of loss data · insurance up to 20 %" [F10] · 2 N: "loss events and their management → B12"

N045c · What goes into such a model? Four kinds of input: the bank's own losses, losses of other banks, scenarios that experts imagine, and how the business and its controls look today. From them the model estimates three things: how likely an event is, how much it could cost, and how much the controls take away.
> 1 S: four pipes into a box "own losses · outside losses · scenarios · business and controls" · 2 S: three outputs "how likely · how costly · what controls save"

N045d · And how small a loss must the bank still write down? Under RBI's Advanced Measurement guidelines the cut-off could not be more than fifty thousand rupees. That figure was asked in December twenty twenty-six. In the new rules from April twenty twenty-seven, it is one lakh.
> 1 C: card "Loss-data cut-off · AMA: not more than ₹50,000 · new standardised approach: ₹1 lakh" [AMA circular 2011; OR Directions 2023]

N045b · Back to the three approaches: one name does not belong with them. Foundation internal ratings-based is a credit-risk method, from our Basel class. Papers slip it in beside BIA, the Standardised Approach and AMA.
> 1 C: trap card "F-IRB = credit risk, not operational ✗" [F11]

N046 · Now one future footnote to keep separate from today's BIA sums. From April twenty twenty-seven, RBI replaces BIA with Basel Three's new standardised approach, with no parallel run. It applies to commercial banks, excluding small finance banks, local area banks, payments banks, and regional rural banks.
> 1 C: card "issued, coming 1 Apr 2027: Basel III standardised approach replaces B-I-A · no parallel run · not for SFBs, LABs, payments banks, RRBs" [F12]

N047 · Instead of gross income, the April twenty twenty-seven method starts from a three-part size measure called the business indicator, built from interest, services and fees, and financial trading gains or losses. That indicator then climbs a three-slab staircase just like income tax.
> 1 C: card "business indicator = interest, lease and dividend part + services part + financial part · 3-year averages" [F13, F14] · 2 S: a staircase of three slabs

N048 · The three marginal slabs are easy to hear: the first eight thousand crore at twelve percent; the slice above eight thousand up to two lakh forty thousand crore at fifteen percent; and anything above two lakh forty thousand crore at eighteen percent.
> 1 S: the slabs labelled "up to ₹8,000 cr · 12 % | ₹8,000 cr – ₹2,40,000 cr · 15 % | above · 18 %" [F15]

N049 · Test how that income-tax staircase works on a bank with a business indicator of ten thousand crore. What is its business indicator component?
> 1 S: try card "business indicator ₹10,000 cr · component?" · H: 10 s

N050 · The first eight thousand crore at twelve percent, zero point one two, is nine hundred and sixty crore. Only the remaining two thousand crore pays fifteen percent, zero point one five, which is three hundred crore. Together, one thousand two hundred and sixty crore.
> 1 S: the calculator "8000 × 12 % = 960 · 10000 − 8000 = 2000 · 2000 × 15 % = 300 · 960 + 300 = 1260" · 2 S: answer box "₹1,260 cr" [F15] · 3 C: trap card "whole ₹10,000 cr × 15 % ✗"

N051 · Next, the bank's own ten-year loss record adjusts that component through an internal loss multiplier. If the bank's loss figure equals the component, the multiplier is one; heavier losses push it above one, and a cleaner record pulls it below one.
> 1 C: formula card "charge = business indicator component × internal loss multiplier · loss component = 15 × average annual loss, net of recoveries, 10 years · losses = component → multiplier 1 · smallest loss recorded ₹1 lakh" [F13, F16, F17]

N051a · Smaller banks in the first slab, and larger banks without five years of high-quality loss data, simply hold the business indicator component itself. Just like before, the final charge multiplies by twelve point five to become RWA.
> 1 C: card "slab 1, or < 5 years of data → charge = the component · × 12.5" [F17]

N052 · Keep the date boundary firm: for any exam testing rules up to December twenty twenty-six, India's active method is BIA at fifteen percent.
> 1 C: trap card "new approach as today's ✗ · today: B-I-A 15 %" [F12]

N053 · Quick contrast check. Under Basel Two's TSA, what is the beta for retail banking?
> 1 S: question card · H: 4 s

N054 · Twelve percent. And under the April twenty twenty-seven approach, what is the slab rate on the first eight thousand crore?
> 1 S: answer "✓ 12 %" · H: 8 s

N055 · Twelve percent again: two twelves from two different rulebooks, so keep them distinct. Sum up the other methods in one clean line: Standardised splits eight lines at eighteen, fifteen, and twelve; Advanced uses the bank's own ninety-nine point nine percent model; from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs.
> 1 S: answer "✓ 12 %" · 2 M: lesson-map node 3 "T-S-A: 8 lines, 18 / 15 / 12 · A-M-A: own model, 99.9 %, insurance 20 % · coming 2027: business indicator, slabs 12 / 15 / 18, loss multiplier" · H: 1 s

## Chapter 4 · All three jars together

N056 · Now pour all three Pillar One risks together into one total RWA and check the bank's capital ratios.
> 1 S: three method labels, hidden · H: 3 s

N057 · Total RWA equals credit RWA, plus the market-risk capital charge times twelve point five, plus the operational-risk capital charge times twelve point five.
> 1 C: formula card "total R-W-A = credit R-W-A + 12.5 × market charge + 12.5 × operational charge" [F7] · 2 S: three jars pour into a big jar

N058 · Watch the one trap that catches tired candidates: credit risk already arrives as RWA, while market and operational risk arrive as capital charges. Multiply only the two charges by twelve point five, never credit RWA.
> 1 C: trap card "12.5 × credit R-W-A ✗ · only the two charges × 12.5" [F7]

N058a · So read the label on every figure. If the paper already gives market and operational RWA, not charges, just add the three.
> 1 S: two labels "charge → × 12.5" · "RWA → add as it is" [F7]

N059 · Try one quick build. Credit RWA is five thousand crore, the market-risk charge, already scaled, is twenty crore, and the operational-risk charge is forty crore. What is the bank's total RWA?
> 1 S: try card "credit R-W-A ₹5,000 cr · market charge ₹20 cr · operational charge ₹40 cr · total R-W-A?" · H: 10 s

N060 · Add the two charges first: twenty plus forty is sixty crore. Multiply sixty by twelve point five to get seven hundred and fifty crore. Add credit RWA of five thousand crore, and total RWA is five thousand seven hundred and fifty crore.
> 1 S: the calculator "20 + 40 = 60 · 60 × 12.5 = 750 · 750 + 5000 = 5750" · 2 S: answer box "total R-W-A ₹5,750 cr" [F7]

N061 · Adding the two charges before multiplying by twelve point five saves keystrokes and gives the exact same answer.
> 1 N: "12.5 × (20 + 40) = 12.5 × 20 + 12.5 × 40"

N062 · That exact formula, credit RWA plus twelve point five times the sum of market and operational charges, came up in December twenty twenty-five.
> 1 C: past-exam tag "Dec 2025 · total R-W-A from credit R-W-A and two charges"

N063 · Now lay our capital ratios from the capital-stack class beside total RWA: common equity Tier One at least five and a half percent, Tier One at least seven percent, and total capital at least nine percent.
> 1 S: the capital stack beside the big jar; ruler marks "5.5 · 7 · 9" [F18]

N064 · Add the two and a half percent capital conservation buffer, funded entirely in common equity, and the full marks rise to eight percent, nine and a half percent, and eleven and a half percent.
> 1 S: second ruler marks "8 · 9.5 · 11.5" · 2 C: card "with buffer: C-E-T 1 8 % · Tier 1 9.5 % · total 11.5 %" [F18]

N065 · Quick reminder check: can a bank use Tier Two capital to fill a capital conservation buffer shortfall?
> 1 S: question card · H: 4 s

N066 · No, only common equity can fill the buffer. And whenever a ratio falls short, the rupee shortfall is simply the missing percentage times total RWA.
> 1 S: answer "✓ common equity only" · 2 C: card "shortfall ₹ = (required % − actual %) × total R-W-A" [F18, F19]

N067 · Lock this whole assembly into one line: credit arrives as RWA already; multiply only market and operational charges by twelve point five, add them up, and check five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
> 1 M: lesson-map node 4 "total R-W-A = credit + 12.5 × (market + operational charges) · ratios 5.5 / 7 / 9 · with buffer 8 / 9.5 / 11.5 · shortfall = gap × R-W-A" · H: 1 s

## A bank's year-end case

N068 · Now put everything together on one year-end bank. Credit RWA is eight thousand seven hundred and fifty crore, the market-risk charge, already scaled, is forty crore, and the operational-risk charge is sixty crore. On the capital side, common equity is seven hundred and fifty crore, additional Tier One is one hundred and fifty crore, and Tier Two is two hundred crore. Let us solve it in three steps.
> 1 C: case card "one bank (illustrative) · credit R-W-A ₹8,750 cr · market charge ₹40 cr · operational charge ₹60 cr · C-E-T 1 ₹750 cr · A-T 1 ₹150 cr · Tier 2 ₹200 cr" · H: 1 s

N069 · Step one: work out the bank's total RWA from credit eight thousand seven hundred and fifty, market charge forty, and operational charge sixty.
> 1 S: step card "1 · total R-W-A" · H: 10 s

N070 · Forty plus sixty is one hundred crore of charges. One hundred times twelve point five is one thousand two hundred and fifty crore. Add credit RWA of eight thousand seven hundred and fifty, and total RWA is a clean ten thousand crore.
> 1 S: the calculator "40 + 60 = 100 · 100 × 12.5 = 1250 · 1250 + 8750 = 10000" · 2 S: answer box "total R-W-A ₹10,000 cr" [F7]

N071 · Step two: calculate all three capital ratios on that ten thousand crore of RWA, using common equity seven hundred and fifty, additional Tier One one hundred and fifty, and Tier Two two hundred.
> 1 S: step card "2 · C-E-T 1 · Tier 1 · total" · H: 12 s

N072 · Common equity is seven hundred and fifty over ten thousand: seven and a half percent. Tier One is seven hundred and fifty plus one hundred and fifty, nine hundred crore: nine percent. Total capital is nine hundred plus two hundred, one thousand one hundred crore: eleven percent.
> 1 S: the calculator "750 ÷ 10000 = 0.075 · 750 + 150 = 900 · 900 ÷ 10000 = 0.09 · 900 + 200 = 1100 · 1100 ÷ 10000 = 0.11" · 2 S: answer box "C-E-T 1 7.5 % · Tier 1 9 % · total 11 %" [F18]

N073 · Step three: does this bank clear the minimums, and does it clear the capital conservation buffer? If it falls short, by how many crore, and in which kind of capital?
> 1 S: step card "3 · minimums? buffer? shortfall?" · H: 10 s

N074 · It clears all three minimums comfortably: seven and a half beats five and a half, nine beats seven, and eleven beats nine. With the buffer, however, every single ratio is half a percent short of eight, nine and a half, and eleven and a half. Half a percent of ten thousand crore is fifty crore of common equity needed. Here all three gaps match because additional Tier One and Tier Two are already full; when one ratio lags further behind than the others, the biggest gap sets how much capital the bank must raise, which we drill next class.
> 1 S: the ruler "7.5 vs 8 · 9 vs 9.5 · 11 vs 11.5" · 2 S: the calculator "10000 × 0.5 % = 50" · 3 S: answer box "minimums met · buffer short by 0.5 % · ₹50 cr of C-E-T 1" [F18, F19]

N075 · Spot the two traps you just beat: seeing eleven percent total capital, thinking it is safely above nine, and stopping without checking the eleven and a half buffer; and trying to plug a buffer gap with Tier Two instead of common equity.
> 1 C: trap card "stop at 9 % ✗ · fill the buffer with Tier 2 ✗"

## Past-exam round

N076 · Now a ten-question exam round across every operational-risk angle. Keep a tally as we go. Question one: gross income over three years is two hundred crore, zero, and three hundred crore. What is the BIA capital charge?
> 1 C: practice card "Past-exam round · 10" · 2 S: Q1 "200 · 0 · 300" · H: 10 s

N077 · Thirty-seven point five crore: drop the zero year, average two hundred and three hundred over two years to get two hundred and fifty crore, then multiply by fifteen percent. Next, question two: under TSA, commercial banking gross income is two hundred and forty crore. What is that line's charge?
> 1 S: ✓ Q1 "200 + 300 = 500 · 500 ÷ 2 = 250 · 250 × 15 % = 37.5" · 2 S: Q2 · H: 8 s

N078 · Thirty-six crore, from two hundred and forty times fifteen percent, zero point one five. Next, question three: a bank finances a power project. Which TSA business line does it belong to, and what is its beta?
> 1 S: ✓ Q2 "240 × 15 % = 36" · 2 S: Q3 · H: 6 s

N079 · Commercial banking at fifteen percent, because project finance is business lending. Next, question four: how many business lines does TSA use?
> 1 S: ✓ Q3 "commercial banking · 15 %" · 2 S: Q4 · H: 5 s

N080 · Eight business lines. Next, question five: under AMA, what confidence level must the bank's internal model meet?
> 1 S: ✓ Q4 "8" · 2 S: Q5 · H: 5 s

N081 · Ninety-nine point nine percent over a one-year horizon. Next, question six: a bank receives an insurance claim payout after a branch fire. Does that stay in gross income?
> 1 S: ✓ Q5 "99.9 %" · 2 S: Q6 · H: 5 s

N082 · No, insurance claims are stripped out as one-off items. Next, question seven: under TSA, one year's combined total across all eight lines comes out negative. How does that year count in the three-year average?
> 1 S: ✓ Q6 "no, taken out" · 2 S: Q7 · H: 6 s

N083 · It counts as zero in the sum, and still stays in the three-year divisor. Question eight: from April twenty twenty-seven, what replaces BIA for commercial banks in India?
> 1 S: ✓ Q7 "zero, still ÷ 3" · 2 S: Q8 · H: 6 s

N084 · Basel Three's new standardised approach, built on the business indicator. Question nine: which of these is not one of Basel Two's operational-risk methods? Basic Indicator, Standardised, foundation internal ratings-based, or Advanced Measurement?
> 1 S: ✓ Q8 "Basel III standardised approach" · 2 S: Q9 four tiles · H: 6 s [F11]

N084a · Foundation internal ratings-based. Last, question ten: one desk of a bank works as escrow agent and paying agent for corporate bonds, with gross income of one hundred and sixty crore. Which business line is it, which beta, and what is that desk's charge for the year?
> 1 S: ✓ Q9 "F-IRB" · 2 C: Q10 "escrow + paying agent · gross income 160" · H: 12 s [F8]

N084b · Agency services, fifteen percent, so twenty-four crore. Check your score; any miss points straight to either the gross-income exclusions or the beta and slab numbers.
> 1 C: keys "160 × 15 ÷ 100 = 24" · 2 N: "missed a % → chapter 3 · missed income → chapter 1" [F8]

## The jars from memory

N085 · From your memory first. Say each line before I say it. What is operational risk, and how is gross income built?
> 1 M: the lesson-map skeleton, four empty nodes · H: 4 s

N086 · People, processes, systems, and outside events; legal stays in, strategic and reputational stay out; and gross income adds back provisions and expenses while stripping out one-offs. India's charge today?
> 1 M: node 1 fills · H: 4 s

N087 · The Basic Indicator Approach: fifteen percent of positive three-year gross income, dropping any zero or negative year from both sum and count, then times twelve point five. The other rulebooks?
> 1 M: node 2 fills · H: 4 s

N088 · TSA splits eight lines in a three, two, three pattern at eighteen, fifteen, and twelve; AMA runs a ninety-nine point nine percent model; and from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs. And all three buckets together?
> 1 M: node 3 fills · H: 4 s

N089 · Credit is RWA already; multiply only the market and operational charges by twelve point five, then measure against five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
> 1 M: node 4 fills; the map glows once; the Module B map's branch 4 adds "operational RWA · CRAR"

## Close

N090 · With those four lines, you can pull gross income straight from a bank's profit and loss statement, handle a bad year under BIA, and compute all three capital adequacy ratios cleanly.
> 1 C: "you can now" list "gross income · B-I-A with a bad year · T-S-A betas · A-M-A · the 2027 slabs · total R-W-A and the ratios" (B3.10, B6.4, D2.2)

N091 · One quick sum to carry into next class. Take tonight's year-end bank: total capital of one thousand one hundred crore on total RWA of ten thousand crore. Suppose next year its total RWA grows by twenty-five percent while its capital does not change. Work out its new total capital ratio and check whether it still clears nine percent.
> 1 S: homework card "capital ₹1,100 cr · R-W-A ₹10,000 cr → +25 % · capital unchanged · new ratio? ≥ 9 %?" · 2 N: "answers next class"

N092 · Next class we put one complete bank on a single page and work five full exam-style questions in a row, combining every capital trap from these last four classes.
> 1 S: a case sheet with five question boxes

N093 · Three risk buckets, one ratio ruler, and a bank fifty crore short of its buffer. Bring that bank with you; next time on OfficerOS, it sits a full exam paper.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2, 3, 4 and 5 lit
