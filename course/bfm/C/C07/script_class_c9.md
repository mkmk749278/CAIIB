# C07 · "Who stops Meera? Risk and control on a bank's trading desk" · CLASS EDITION (script c9, with cue sheet)
* Status: **c9 DRAFT (2026-12-08).** c9 = c8 plus listener_C07_c8 (clarity 7, flow 6): a road map after the stop-loss ("hurt in two more ways: currency moves, and the other side not paying"); "a few desk words"; control names said as a list; deal-size merged into the stop-loss line; capital ceiling said before "why capital"; economic exposure expanded; specific risk named once (the "market risk / credit risk proper" line dropped); VaR confidence and Basel lines clarified; two lines lost from the voice by malformed ids (N072ba, N073aa) restored; ids renumbered. c8 was: c8 = c7 restructured after listener_C07_c7 (clarity 7, flow 6), ids renumbered N001–N194 (c7 kept as `script_class_c7.md`): the forex desk now opens with the three exposure kinds, narrows to its own open deals, then the limits (RBI's outer ceiling, the Board's own figure inside it, the dealers' shares); the company bond and specific risk told as Meera's own story (rating cut → wider spread → price fall → specific, a market risk); the warm-up homework asks its question before the pause; the retell asks three things with 20 s. c7 was: c7 = c6 plus fixes from review_c6 (ADOPT WITH FIXES: M1 rule-date line N006; Lows: leverage N029, London N097, settlement N128, rating N152, capital next class N181, rule card 3 Dec 2026) and listener_C07_c6 (clarity 7, flow 6: BPV reason N016, slip N081–b, liquidity → ALCO N041, three control names N054/N055/N066/N116, exposure bridge N085, ₹8.5 cr step N134, company-bond bridge N144, rating cut N149, VaR said as a word, Basel N171). c6 was: Owner, 2026-12-08: "No to fix the lesson length; it can vary; write the lesson with clarity… don't make it clumsy; don't keep length in mind while writing." c5 (kept as `script_class_c5.md`) reviews: content review_c5 ADOPT WITH FIXES (1 H · 5 M · 12 L); listener reviews on the spoken text only: Claude agent 6 / 5 / 7 / 6, Gemini 5 / 4 / 6 / 5.5 (clarity / flow / exam / keep watching), both saying "ten mini-topics glued together", definitions without reasons, screen-dependent lines, "fence" overused, clipped quiz cues. c6 answers them: the capital charge moved to C07b (after the trading book is taught), so C07 ends on Value at Risk; every idea now carries its reason (why leverage removes the limit, why the Board and not RBI or the dealer, why limits are tied to capital, why daylight is larger, why the square root of ten); ALCO and Primary Dealers explained; exposure kinds told from the bank's own side; specific risk taught as one of two ways a bond's price falls (cause: the issuer's credit; loss: price), so the sort case no longer contradicts it; deal-size limit added (M3); no "on your screen", no chapter numbers spoken; quiz cues worded fresh; review_c5 H1 line (forex and gold capital "coming") deleted, M1 (Basel VaR vs India's method) moved to C07b with the method, M4 (trading book) taught in C07b, M5 card example changed, Lows applied where they still apply.
* Plan: course/bfm/C/plans_C.md §C07 (v5 split: C07 + C07b). Course order v5: C06 → C07 → C07b → C08.
* Syllabus: C5.1 (supervision and control of treasury), C5.2 (market risk and credit risk), C5.3 (VaR use on the desk). Market-risk capital and C2.3 investment classification → C07b.
* Facts: `research/bfm/facts/C5.1-C5.3_C07.md` (rows cited as [F1]–[F39]). Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI MD – Risk Management & Inter-Bank Dealings (updated 3 Dec 2026), Annex I · RBI Guidance Note on Market Risk Management (28 Nov 2025) · RBI Internal Control Guidelines, Forex (3 Feb 2011) · as at 31 December 2026".
* Greeting / goodbye: greeting (kept) "Right, everyone, let's begin. A bank's bond book, the bonds it holds, can lose money fast; today we meet the people who stop it."; goodbye "That's the desk, its dangers and the people who watch it. Let it settle; next class, we open the bank's bond cupboard."
* Story: South Bank, Chennai (illustrative; continuing from C04b–C06). Dealer Meera's G-sec book is ₹2 crore down by noon; Farhan in Mid-Office watches her stop-loss. Book ₹100 crore, MD 5, stop-loss ₹2 crore → BPV ₹5 lakh, trigger at 40 bps. All names and numbers illustrative.
* Holds: questions at least 3 s; one-step sums 10 s; retell 10 s.
* Not in this video: market-risk capital (duration method, disallowances), trading book, investment buckets, InvIT / REIT, IFR (C07b); dealing room structure in full and NOP-INR (C01b); VaR methods and sums (B09, B09b); duration derivations (C06); derivatives (C08–C09b).
* Heard, not read (lesson_spec, 2026-12-08): every term explained, with its reason, before it is used; one number per sentence where it can be; nothing that needs the screen; a bridge at every turn.
* Confusion points: (1) why a trading loss has no natural limit (N022–N030); (2) long, short and open position (N043–N049); (3) who sets the stop-loss and the trigger sum (N068–N085); (4) a quarter for the overnight position, six times for the gaps (N102–N112); (5) pre-settlement vs settlement on one deal (N128–N137); (6) general vs specific risk, and a rating cut (N149–N158); (7) what VaR says and does not say, and the square root of ten (N162–N176).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Pictures: Meera's desk (throughout); three offices behind glass walls (ch 2); a fuse, then a sun and moon (ch 3); deal ticket and two clocks (ch 4); bell curve (ch 5).

---

## Warm-up

N001 · [warmly] Right, everyone, let's begin. A bank's bond book, the bonds it holds, can lose money fast; today we meet the people who stop it.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Who Stops Meera?"

N002 · Last class ended with a dealer who was two crore down by noon. Her name is Meera, and she works in South Bank's treasury.
> 1 S: trading desk; name plate "Meera · Dealer · Treasury · South Bank · illustrative"

N003 · The treasury is the department that invests the bank's spare money, in bonds and currencies, and trades them for profit.
> 1 C: card "Treasury = invests and trades the bank's money"

N004 · Meera trades government bonds, which dealers call G-secs. This morning her bonds were worth one hundred crore. By noon, two crore of that has gone.
> 1 S: screen "Meera's bonds · down ₹2.00 crore · 12:00 PM · illustrative"

N005 · So here is today's question. Who stops her, and at what number? We will reach both answers in the middle of the class.
> 1 C: question card "Who stops Meera? · At what number?" (stays in the corner until N070)

N006 · Everything today follows the rules in force on thirty-one December twenty twenty-six, the date your exam uses.
> 1 C: rule-date card "Rules as at 31 Dec 2026"

N007 · To answer it, we need a few tools from earlier classes. Let's rebuild them slowly.
> 1 S: toolbox icon

N008 · A bond pays a fixed interest every year. Yield is the yearly return a buyer earns on the price paid for it.
> 1 C: card "Yield = yearly return on the price paid"

N009 · Suppose new bonds start paying more. Nobody wants Meera's old bond at its old price, because it pays less.

N010 · So its price falls until its return matches.
> 1 S: see-saw "new yields ↑ · old bond price ↓" (from C05)

N011 · That is why, when market yields rise, bond prices fall. Meera's two crore loss came from exactly that.
> 1 B: underline "yields up → prices down"

N012 · Yields move in tiny steps, so dealers count in basis points. A basis point is one-hundredth of one per cent.
> 1 C: card "1 basis point (bp) = 0.01 % · 100 bps = 1 %"

N013 · Modified duration, which dealers shorten to M-D, says roughly how many per cent a bond's price falls when its yield rises by one per cent.
> 1 N: "MD 5 → yield +1 % ≈ price −5 %" [F35]

N014 · And B-P-V, basis point value, is how many rupees a bond book loses when yields rise by just one basis point.
> 1 C: card "BPV = ₹ lost for a 1 bp rise in yield" [F35]

N015 · There is a quick way to get it. One per cent of one crore is one lakh rupees.

N016 · One basis point is a hundredth of that, so one thousand rupees.
> 1 S: keys "10000000 × 0.0001 = 1000"

N017 · So B-P-V is one thousand rupees, times the M-D, times the number of crores.
> 1 B: box "BPV = ₹1,000 × MD × crores" [F37]

N018 · Last class's homework used exactly this: a ten-crore bond, with M-D four point five, and yields up ten basis points.

N019 · What were its B-P-V and its loss?
> 1 C: card "₹10 crore bond · MD 4.5 · yield +10 bps → BPV? loss?" · H: 8 s

N020 · Its B-P-V is one thousand, times four point five, times ten: forty-five thousand rupees.

N021 · So a ten basis point rise costs ten times that, four lakh fifty thousand.
> 1 S: keys "1000 × 4.5 × 10 = 45000 · 45000 × 10 = 450000" · 2 N: "BPV ₹45,000 · loss ₹4,50,000 ✓" [F35]

## Chapter 1 · Why a trading desk needs watching, and what can go wrong

N022 · Now, why does a bank watch its dealers so closely? Think of a loan at your branch first.
> 1 S: chapter title "1 · Why watch the desk?" · 2 S: branch counter (left) vs trading desk (right) · 3 M: branch root "Risk control"

N023 · When the branch lends ten lakh, the worst case is clear.

N024 · The borrower never pays, and the bank loses the ten lakh plus the interest. No more.
> 1 C: card "Loan: worst case = principal + interest" [F1]

N025 · A trading desk is different. Its losses have no such natural limit, and three things make that dangerous.
> 1 C: card "Trading desk: no natural limit on loss" [F1] · 2 B: box "no natural limit"

N026 · One: a handful of dealers handle very large amounts. A single deal can be worth hundreds of crores.
> 1 C: card fills "1. Few dealers, very large deals" [F1]

N027 · Two: much of it is done with borrowed money. That is called leverage.
> 1 C: card fills "2. Leverage = trading with borrowed money" [F1]

N028 · Here is why leverage matters. Say a desk buys bonds worth ten times the money it really has.

N029 · Then a fall of just ten per cent in price wipes out all of that money.
> 1 S: small "own money" block under a tall "borrowed" stack; a 10 % fall wipes out the whole own-money block

N030 · Three: prices move in minutes. A loss, once taken, cannot be undone.
> 1 C: card fills "3. Fast, irreversible losses" [F1]

N031 · That is why the bank puts controls around the desk. But controls against what? Name one thing that could go wrong for Meera.
> 1 S: a ring of controls drawn round the desk, still empty · H: 3 s · 2 M: node "why watch"

N032 · Three things. The first is market risk: a loss because market prices move. Interest rates, exchange rates, bond prices, share prices, even gold.
> 1 C: card "Market risk = prices move: interest rate · exchange rate · bond / share price · commodity (gold)" [F13]

N033 · Meera's loss today is market risk. Nobody cheated her, and nobody failed to pay. Yields simply rose.
> 1 N: "Meera's ₹2 cr loss = market risk" [F13]

N034 · On a treasury desk this is the biggest risk, because the desk holds things in order to trade them, and their prices change all day.
> 1 C: card "Treasury desk: market risk is the main risk" [F36]

N035 · The second is credit risk: a loss because the other party to a deal does not pay.

N036 · Later today we will watch it happen on a real deal.
> 1 C: card "Credit risk = the other party does not pay" [F16, F17]

N037 · The third is liquidity risk. Liquidity simply means how easily you can get cash. It has two sides.
> 1 C: card "Liquidity risk: two sides" [F14]

N038 · Market liquidity risk: Meera wants to sell her bonds to stop the loss, but nobody will buy them at a fair price.
> 1 N: "Market liquidity = cannot sell at a fair price" [F14]

N039 · Funding liquidity risk: the bank borrowed short-term money to hold long bonds, and now cannot raise the cash to repay on time.
> 1 N: "Funding liquidity = cannot raise cash to repay" [F14] · 2 M: node "three risks"

N040 · The desk's own limits guard mainly against market risk, and limits on other banks against credit risk.

N041 · Liquidity risk is watched mostly by ALCO, a committee we meet in a minute.
> 1 B: three coloured dots "market · credit · liquidity" stay at the top of the screen

## Chapter 2 · Three words, and three offices

N042 · Before the controls, a few desk words. Dealers use them in every sentence, so let's be sure of them.
> 1 S: chapter title "2 · Three words, three offices"

N043 · A position is simply whatever the desk is holding right now.
> 1 C: card "Position = what the desk holds now"

N044 · A long position means the desk owns something. Meera owns her bonds, so she is long.

N045 · A long gains when the price rises, and loses when it falls.
> 1 S: arrow up "Long = owns · gains when price ↑" · 2 N: "Meera = long"

N046 · A short position is the opposite. The desk has sold something it does not yet own, and must deliver it later.
> 1 S: arrow down "Short = sold first, must deliver later"

N047 · A short gains when the price falls, because the desk can buy it back cheaper before it has to deliver.
> 1 N: "Short gains when price ↓"

N048 · Let's check. Another dealer at South Bank has sold bonds he does not own, to deliver next week. Is he long or short?
> 1 S: ticket "Sold bonds, not yet owned, deliver next week" · H: 5 s

N049 · Short. If prices rise before he buys, he loses.

N050 · And any position that is not yet matched by an opposite deal is called an open position.
> 1 N: "Short ✓" · 2 C: card "Open position = not yet matched by an opposite deal" [F8] · 3 M: node "three words"

N051 · Now the controls. Banks use three kinds, and they follow a simple logic.
> 1 C: card "Three controls" [F2]

N052 · First, split the jobs, so one person cannot deal and also check his own deals. Second, put limits on the desk's own positions and losses.
> 1 C: card fills "1. Split the jobs · 2. Limits on the desk" [F2]

N053 · Third, put limits on outsiders: the other banks and the brokers the desk deals with.
> 1 C: card fills "3. Limits on outsiders" [F2]

N054 · The exam's names for them are: organisational controls; position and stop-loss limits; and exposure ceilings. Let's take them one at a time.
> 1 B: underline "Organisational · Position & stop-loss · Exposure ceilings" [F2] · 2 C: card adds "Exposure ceilings: counterparty · issuer · country · broker · reviewed at least yearly" [F2] · 3 M: node "three controls"

N055 · The first, organisational controls, means splitting the jobs. The treasury is divided into three offices, separated by walls.
> 1 S: three offices behind glass walls [F3]

N056 · The Front Office is the dealing room. It makes the deals. Meera sits here.
> 1 S: label "Front Office: makes the deals (Meera)" [F3]

N057 · The Back Office does the paperwork and the money. It confirms each deal with the other bank, pays and receives, and keeps the accounts.
> 1 S: label "Back Office: confirms · pays · accounts" [F3] · 2 C: card "Also: checks deal rates independently · two signatures on payments" [F3]

N058 · The Mid-Office sits between them and measures the risk every day. A colleague of Meera's, Farhan, works there.
> 1 S: label "Mid-Office: measures risk (Farhan)" [F3]

N059 · Farhan does not report to the treasury head, who is Meera's boss. He reports to ALCO, the Asset Liability Committee.
> 1 S: arrow "Mid-Office → ALCO (not the treasury head)" [F3]

N060 · ALCO is a committee of the bank's senior managers that watches the whole balance sheet.

N061 · So if Meera's losses grow, people above the treasury see it.
> 1 C: card "ALCO = Asset Liability Committee of senior managers" · 2 N: "no dealer can hide a loss" [F3]

N062 · The same logic explains a rule the exam likes. Can a dealer confirm his own deal with the other bank?
> 1 S: dealer reaching for the confirmation phone · H: 3 s

N063 · No. Confirmation is the Back Office's job. If a dealer could confirm his own deals, he could hide a bad one.
> 1 C: trap card "Dealer confirms own deal ✗ · Back Office confirms ✓" [F3]

N064 · For the same reason, dealers must take at least two weeks of leave in a row every year, so that someone else sees their book.
> 1 C: card "2 weeks' continuous leave · dealing-room tapes kept ≥ 2 months · monthly concurrent audit to the CEO · yearly system audit" [F4] · 2 M: node "three offices"

## Chapter 3 · Limits on the desk: Meera's answer

N065 · Splitting the jobs stops hiding. But it does not stop a loss from growing.

N066 · For that we need the second control, position and stop-loss limits: limits on the desk itself.
> 1 S: chapter title "3 · Limits on the desk" · 2 S: Meera's desk lights up

N067 · The simplest is a cap on the size of any single deal. But the limit that answers our question is the stop-loss.
> 1 C: card "Deal-size limit = most one deal may be worth" [F2]

N068 · A stop-loss is a loss amount fixed in advance.

N069 · When the loss reaches it, the position must be cut, like a fuse that blows when the current is too high.
> 1 S: fuse icon · 2 C: card "Stop-loss = loss fixed in advance → position cut" [F6]

N070 · So who fixes Meera's stop-loss? Does Meera decide it herself? Or does the Reserve Bank set it?
> 1 S: two buttons "Meera decides" · "RBI sets it" · H: 3 s

N071 · Neither, and both guesses are common.
> 1 C: trap card "'Dealer sets it' ✗ · 'RBI sets it' ✗" [F5, F6]

N072 · Not Meera, because a dealer who is losing will always want a little more room. Not RBI, because each bank's appetite for risk is different.
> 1 N: "Not the dealer: conflict · Not RBI: each bank's own risk appetite"

N073 · The bank's Board of Directors sets its risk policy and its limits. A Board committee, the Risk Management Committee, approves the stop-loss limits every year.
> 1 N: "Board sets policy & limits · Risk Management Committee approves stop-loss yearly" [F5, F6]

N074 · And Farhan, in the Mid-Office, watches the number. When it is reached, the position is cut, or the matter goes straight up to senior management.
> 1 N: "Mid-Office watches · breach → cut or escalate" [F6]

N075 · So that settles who fixes it. Now the number, which is the sum this lesson is most often examined on.
> 1 G: question card "At what number?" glows

N076 · Meera's book is one hundred crore of bonds, with M-D five. Her stop-loss is two crore.
> 1 S: sum card "Book ₹100 cr · MD 5 · stop-loss ₹2 cr" [F37]

N077 · First find her B-P-V. One thousand, times five, times one hundred, is five lakh rupees. So every basis point costs her five lakh.
> 1 S: keys "1000 × 5 × 100 = 500000" · 2 N: "BPV ₹5,00,000" [F37]

N078 · Then ask: how many basis points before she has lost two crore? Divide two crore by five lakh. The answer is forty.
> 1 S: keys "20000000 ÷ 500000 = 40" [F37]

N079 · So if yields rise forty basis points, Meera's loss reaches two crore. The fuse blows, and Farhan stops her.
> 1 N: "Trigger at 40 bps ✓" [F37]

N080 · A common slip gives four instead of forty.

N081 · That slip takes a basis point as zero point one per cent. Then the B-P-V comes out ten times too big, fifty lakh.

N082 · And two crore divided by fifty lakh is four. Remember, a basis point is zero point zero one per cent.
> 1 C: error card "4 bps ✗ · 1 bp = 0.01 %, not 0.1 %"

N083 · Try one yourself. A book has a B-P-V of four lakh, and a stop-loss of one crore. How many basis points can yields rise?
> 1 S: sum card "BPV ₹4,00,000 · stop-loss ₹1 cr → ?" · H: 10 s

N084 · Twenty-five. One crore divided by four lakh. Notice that the bigger the B-P-V, the sooner the stop-loss is reached.
> 1 S: keys "10000000 ÷ 400000 = 25" · 2 N: "25 bps ✓ · bigger BPV → reached sooner" · 3 M: node "stop-loss"

N085 · So our opening question is answered. The Board's committee sets the stop-loss, Farhan watches it, and for Meera it is forty basis points.

N086 · Meera's own losses are now capped.

N087 · But the treasury can be hurt in two more ways: by currency moves, and by the other side of a deal not paying.

N088 · Currency moves first.
> 1 C: question card answered "The Board's committee sets it · Farhan watches · 40 bps" and fades

N089 · For that, walk next door to the forex desk, which buys and sells currencies.

N090 · Its risk is exchange-rate risk: a loss because a currency's rate moves.
> 1 S: camera pans to the forex desk next door

N091 · The exam sorts that risk into three kinds, by where it shows up for the bank.
> 1 C: card "Exchange-rate exposure: transaction · translation · economic" [F39]

N092 · Transaction exposure is on deals already agreed but not yet settled.

N093 · South Bank must pay a customer's dollars next month, and the rate can move before then.
> 1 N: "Transaction = agreed deals, not yet settled" [F39]

N094 · Translation exposure is in the accounts. South Bank's London branch keeps its books in pounds. If the pound falls, those books are worth fewer rupees.
> 1 N: "Translation = overseas books restated in rupees" [F39]

N095 · Economic exposure is in the bank's future business, over years.

N096 · If the rupee stays strong for years, the exporters the bank lends to earn less, and so does the bank.
> 1 N: "Economic = future earnings" [F39]

N097 · The forex desk's limits deal with the first kind: its own deals that are still open.
> 1 B: underline "Transaction" · 2 S: back to the forex desk

N098 · A forex dealer who has bought dollars, but not yet sold them, has an open position in dollars.

N099 · If he goes home with it, the dollar keeps moving.
> 1 S: dealer leaving; a dollar sign still on his screen [F8]

N100 · London and New York keep trading long after India's market closes. By morning, an open position can have lost a lot, with nobody here watching.
> 1 S: night sky; London and New York clocks ticking

N101 · That is why the forex desk's main limits are on positions, not only on losses.
> 1 B: underline "forex: limits on positions"

N102 · The first is the overnight limit. Its formal name is the Net Overnight Open Position Limit.

N103 · It caps the open position the bank may keep overnight.
> 1 C: card "NOOPL = Net Overnight Open Position Limit" [F8]

N104 · RBI ties the ceiling for this limit to the bank's capital. Why capital? Capital is the bank's own money, its cushion against losses.

N105 · If an overnight position goes wrong, that cushion takes the hit.
> 1 C: card "Capital = bank's own money (Tier I + Tier II): the loss cushion" [F8]

N106 · RBI sets the outer ceiling: the overnight limit can be at most twenty-five per cent of total capital. Think of it as a quarter.
> 1 C: card "NOOPL ≤ 25 % of total capital" [F8] · 2 B: box "¼"

N107 · The second is the Aggregate Gap Limit. It watches mismatched dates.
> 1 C: card "Aggregate Gap Limit" [F9]

N108 · Suppose the bank will receive dollars in March, but must pay dollars in June.

N109 · Between those dates there is a gap, and rates can move in between.
> 1 S: calendar with "receive USD: March" and "pay USD: June", a gap shaded between [F9]

N110 · The bank adds up such mismatches across all the coming months. RBI's outer ceiling for that total is six times total capital.
> 1 C: card "Aggregate Gap Limit ≤ 6 × total capital (or PV01 / VaR limits instead)" [F9]

N111 · An easy pair to remember: a quarter for the overnight position, six times for the gaps.
> 1 B: box "¼ overnight position · 6 × gaps"

N112 · Inside those ceilings, the bank's own Board fixes its actual figures. It informs RBI straight away; RBI's prior approval is not needed.
> 1 C: trap card "'RBI approves first' ✗ · Board fixes, informs RBI ✓" [F5, F8, F9]

N113 · The Board's figure is then shared out among the dealers. Each one gets an overnight share, and also a daylight limit, for the working day.
> 1 S: sun and moon icons drawn in [F7]

N114 · Which would you make larger, the daylight limit or the overnight limit?
> 1 S: sun vs moon · H: 3 s

N115 · The daylight limit. During the day, dealers are at their screens and can close a position in minutes. At night, nobody can.
> 1 C: card "Daylight limit > overnight limit ✓" [F7] · 2 M: node "forex limits"

N116 · So far, every limit was on the bank's own holdings. The third control, exposure ceilings, looks outward, at the parties the desk deals with.
> 1 S: other banks and a broker appear outside the desk [F12]

N117 · A counterparty is the bank on the other side of a deal.

N118 · Each one gets a limit on how much business may be running with it at a time.
> 1 C: card "Counterparty limit: every deal counts · excess reported at once" [F12]

N119 · So the limits on the desk guard against market risk, and the counterparty limits guard against credit risk.
> 1 C: card "Market risk → position & stop-loss limits · Credit risk → counterparty & settlement limits" [F38]

N120 · Then the brokers. A broker is a middleman who brings a buyer and a seller together for a fee.
> 1 C: card "Broker = middleman for a fee · brokerage passed by Back Office, never by dealers" [F11]

N121 · If one broker got most of the bank's business, the desk would come to depend on him, and his word would carry too much weight.
> 1 S: one broker with a very large share of a pie

N122 · So one ordinary broker may get at most five per cent of the value of the bank's brokered deals in a year.
> 1 C: card "One broker ≤ 5 % of a year's brokered deals" [F11] · 2 S: bar "₹6,000 cr brokered → ₹300 cr per broker"

N123 · If that is crossed, the bank must record the reasons in writing and report it to the Board.
> 1 N: "Crossed → reasons in writing + report to the Board" [F11]

N124 · Primary Dealers are kept outside this cap. They are large government-bond dealers approved by RBI, who buy and sell for themselves, not as middlemen.
> 1 N: "Primary Dealers: outside the 5 % cap" [F11] · 2 M: node "outsiders"

N125 · Before we move on, two quick ones. Who approves Meera's stop-loss? And must RBI approve the gap limit first?
> 1 S: pause card "1. Who approves the stop-loss? · 2. RBI approves the gap limit first?" · H: 5 s

N126 · The Board and its Risk Management Committee approve the stop-loss. And no, RBI is only informed.
> 1 N: "Board / Risk Management Committee ✓ · RBI informed, no prior approval ✓" [F5] · 2 S: ch 3 dims to a corner card

## Chapter 4 · When the other side does not pay

N127 · All of that guards the desk's own holdings. Now the second risk from the start of the class: a counterparty that does not pay.
> 1 S: chapter title "4 · When the other side does not pay"

N128 · Let's take one deal. South Bank agrees to buy one million dollars from another bank at eighty-five rupees, with both sides paying in one month.
> 1 S: deal ticket "Buy USD 1 m @ ₹85 · settle in 1 month · illustrative"

N129 · That other bank can fail at two different moments, and the loss is very different at each. Many people mix them up.
> 1 S: timeline with two marks "before settlement day" · "on settlement day" [F16, F17]

N130 · Moment one: the other bank fails before settlement day. Nobody has paid anything yet. This is called pre-settlement risk.
> 1 N: "Pre-settlement risk = other bank fails before settlement" [F16]

N131 · South Bank has paid nothing. But it still needs its dollars, so it buys them from someone else. Suppose the rate has moved to eighty-six.
> 1 S: new ticket "Buy USD 1 m @ ₹86"

N132 · Now it pays one rupee more per dollar. On one million dollars, that is ten lakh rupees extra.
> 1 S: keys "1000000 × 1 = 1000000" [F16]

N133 · That extra cost of replacing the deal is called the replacement cost. In pre-settlement risk, that is the loss.
> 1 N: "Loss ₹10 lakh = replacement cost" [F16]

N134 · Moment two: settlement day itself. One million dollars at eighty-five rupees is eight crore fifty lakh rupees.

N135 · South Bank pays that, and the dollars never arrive. This is called settlement risk.
> 1 S: arrow "₹8.5 crore paid →" · "← USD 1 m ✗" [F17]

N136 · Now the loss is the whole eight crore fifty lakh, the full amount paid.
> 1 B: box "full principal ₹8.5 crore" [F17]

N137 · So the pair to hold: before settlement, you lose only the replacement cost. On settlement day, you can lose the whole principal.
> 1 C: card "Pre-settlement → replacement cost (₹10 lakh) · Settlement → full principal (₹8.5 crore)" [F16, F17]

N138 · But how can money go out and nothing come back? Because each currency is paid in its own country, during that country's working hours.
> 1 S: two clocks "Frankfurt afternoon" · "New York morning" [F17]

N139 · This really happened. In June nineteen seventy-four, German regulators shut a bank called Herstatt in the middle of the afternoon.
> 1 N: "Bankhaus Herstatt · 26 Jun 1974" [F17]

N140 · That day, other banks had paid Herstatt in German marks, in Germany. Herstatt was to pay them dollars later that day, in New York.
> 1 S: marks arrow into Herstatt (Frankfurt); dollar arrow waiting (New York) [F17]

N141 · New York had barely opened when Herstatt was shut. The dollars were never paid, and those banks lost everything they had sent.
> 1 S: dollar arrow greyed out [F17]

N142 · Ever since, settlement risk has also been called Herstatt risk.
> 1 B: underline "Settlement risk = Herstatt risk" [F17]

N143 · The cure is a system called C-L-S, Continuous Linked Settlement. It pays both currencies together, or neither, so nobody pays first.
> 1 C: card "CLS: both legs together, or neither · netting reduces it · G-secs already settle delivery-versus-payment" [F18]

N144 · Not every danger from the other side is a failed payment.

N145 · Meera's book also holds a few company bonds, and a weakening company hurts her differently.
> 1 S: company bond certificate [F19]

N146 · So a company bond carries two risks.

N147 · Its price moves with market rates, which is market risk, and the company may not pay, which is credit risk.
> 1 N: "Company bond = market risk + credit risk" [F19]

N148 · Investors want extra return for that second risk. So a company bond's yield is the government yield plus an extra margin, called the credit spread.
> 1 C: card "Company bond yield = G-sec yield + credit spread" [F19] (unquoted rated bonds: at least 50 bps mark-up, fact sheet only)

N149 · Now suppose the company's credit rating, the agencies' grade of its safety, is cut.

N150 · It has not missed a payment. But buyers now want a bigger spread.
> 1 S: rating badge "AA → A"; spread arrow widening [F19]

N151 · So the bond's price falls at once. Meera loses through the price, not through non-payment.
> 1 S: one company's bond price line dropping alone

N152 · So when one issuer's trouble makes its bond fall, the exam calls it specific risk.

N153 · A fall of the whole market, like every bond after an RBI rate rise, is general market risk.
> 1 C: card "Why a bond's price falls: one issuer → specific risk · the whole market → general market risk" [F15]

N154 · The exam also calls them unsystematic and systematic. Specific is unsystematic; general is systematic.
> 1 B: underline "general = systematic · specific = unsystematic" [F15]

N155 · Let's sort a few cases. First, the rupee moves, and the forex desk's open dollar position loses money. Which risk is that?
> 1 S: sorting card "1. Rupee moves, open USD position loses → ?" · H: 3 s

N156 · Market risk. A price moved; nobody failed to pay.
> 1 C: trap card "'FX loss = credit risk' ✗ · market risk ✓" [F13]

N157 · Second, one company's rating is cut sharply, and its bonds in Meera's book fall.
> 1 S: sorting card "2. One company's rating cut, its bonds fall → ?" · H: 3 s

N158 · Specific risk: one issuer's trouble, a wider spread, a price fall.
> 1 N: "2. Specific risk ✓" [F15, F19]

N159 · Third, on settlement day, South Bank pays its rupees, and the other bank collapses before paying the dollars.
> 1 S: sorting card "3. Paid rupees, USD never comes → ?" · H: 3 s

N160 · Settlement risk, or Herstatt risk. The full amount paid is lost.
> 1 N: "3. Settlement (Herstatt) risk ✓" [F17] · 2 M: node "other side fails" · 3 S: ch 4 dims to a corner card

## Chapter 5 · An early warning: Value at Risk

N161 · Look back at every control so far. The stop-loss only acts once Meera has already lost two crore.
> 1 S: chapter title "5 · An early warning" · 2 S: fuse already blown

N162 · Management also wants a warning in advance: how much could the desk lose tomorrow, on a bad day?

N163 · That estimate is called Value at Risk, or VaR for short.
> 1 C: card "VaR = Value at Risk: a loss estimate made in advance" [F20]

N164 · Say Meera's one-day VaR, at ninety-nine per cent, is one crore.
> 1 S: bell curve; "1-day VaR (99 %) = ₹1 crore · illustrative" [F20]

N165 · It means this. On ninety-nine days out of a hundred, in normal markets, she should not lose more than one crore in a day.
> 1 S: the big left part of the curve shaded "99 days in 100" [F20]

N166 · On the remaining one day in a hundred, she can lose more. And VaR does not tell you how much more.
> 1 B: circle the tail "1 day in 100: size unknown" [F20, F21]

N167 · So VaR is not the worst possible loss. That is a favourite wrong option.
> 1 C: trap card "'VaR = worst possible loss' ✗" [F20]

N168 · Then does VaR replace the stop-loss?
> 1 S: VaR card beside the fuse · H: 3 s

N169 · No. They do different jobs. VaR warns before; the stop-loss acts after. Banks use both, along with B-P-V limits.
> 1 C: trap card "'VaR replaces stop-loss' ✗ · VaR warns, stop-loss acts ✓" [F20]

N170 · A desk usually sets its own VaR at a confidence level between ninety-five and ninety-nine per cent.
> 1 C: card "Desk VaR: 95–99 %" [F20]

N171 · When VaR is used to set capital, Basel, the international rulebook, asks for ninety-nine per cent over ten days.
> 1 C: card "Basel (international rulebook): own-model VaR at 99 %, 10 days, ≥ 1 year of data" [F20]

N172 · To stretch a one-day VaR to ten days, you do not multiply by ten.

N173 · You multiply by the square root of ten, about three point one six.
> 1 S: keys "10 √ = 3.1623" [F20]

N174 · Why not ten? Because over ten days, bad days and good days partly cancel out.

N175 · So the likely loss grows more slowly than the number of days.
> 1 S: ten small up and down bars that partly cancel

N176 · So Meera's one crore becomes about three point one six crore over ten days.
> 1 S: keys "3.1623 × 1 = 3.1623" · 2 N: "1-day ₹1 cr → 10-day ≈ ₹3.16 cr" [F20]

N177 · VaR has one big weakness. It is built on normal days, so it misses rare crashes. Banks check it in two ways.
> 1 C: card "VaR misses crashes → back-testing + stress testing" [F21]

N178 · Back-testing looks back: it compares each day's VaR with what the desk actually lost that day.
> 1 N: "Back-testing = VaR vs actual daily loss" [F21]

N179 · Stress testing looks ahead: it asks what-if questions, like what if yields jump two per cent overnight.
> 1 N: "Stress testing = what-if shocks" [F21] · 2 M: node "VaR"

N180 · So the desk has warnings before a loss, and limits that cut it.

N181 · Even so, some losses get through. What absorbs those? The bank's own capital, and next class ties that capital to the bonds the bank holds.
> 1 S: a loss arrow passing all the controls onto a cushion labelled "capital (next class)"

## Close

N182 · Let's test the whole desk with one audit. Three things happened at South Bank this month.
> 1 S: audit file "South Bank · treasury audit · illustrative"

N183 · The forex desk broke its overnight limit. One ordinary broker got eight per cent of the year's brokered deals, with no reason recorded.
> 1 S: audit list "1. Overnight limit broken · 2. One broker 8 %, no reason recorded"

N184 · And a dealer confirmed his own deal. How many of these are control failures?
> 1 S: audit list adds "3. Dealer confirmed own deal" · H: 5 s

N185 · All three. A limit was broken, the broker cap was crossed without written reasons, and the Back Office was bypassed.
> 1 N: "All 3 ✓" [F3, F7, F11]

N186 · Imagine a friend asks what you learned today. Tell them three things: who fixes the stop-loss, the two settlement losses, and what VaR is.
> 1 S: Mind Map C branch "Risk control" with blank twigs · H: 20 s

N187 · Here is how I would tell it. The Board and its Risk Management Committee fix the stop-loss, and the Mid-Office watches it.
> 1 M: twigs light "why watch · three risks"

N188 · If the other bank fails before settlement, you lose the replacement cost; on settlement day, you can lose the whole principal.
> 1 M: twigs light "three words · three offices · stop-loss · forex limits · outsiders"

N189 · And VaR is a warning of a bad day's loss, not the worst loss. It works before a loss; the stop-loss acts after.
> 1 M: twigs light "other side fails · VaR"

N190 · For homework, one sum on the broker cap. A bank's brokered deals this year total four thousand crore.

N191 · What is the most one ordinary broker may get?
> 1 C: homework card "Brokered deals ₹4,000 cr · one broker at most?"

N192 · And a question for next class. Before any bond reaches Meera's desk, the bank must decide which of its books it belongs in.

N193 · Which books are there, and why does it matter?
> 1 S: preview card "Next class: which book does each bond belong in, and why?"

N194 · [warmly] That's the desk, its dangers and the people who watch it. Let it settle; next class, we open the bank's bond cupboard.
> 1 S: full branch glows; fade out
