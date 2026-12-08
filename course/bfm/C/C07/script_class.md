# C07 · "Who stops Meera? Risk and control on a bank's trading desk" · CLASS EDITION (script c7, with cue sheet)
* Status: **c7 DRAFT (2026-12-08).** c7 = c6 plus fixes from review_c6 (ADOPT WITH FIXES: M1 rule-date line N005a; Lows: leverage N022a, London N073, settlement N101, rating N121, capital next class N146a, rule card 3 Dec 2026) and listener_C07_c6 (clarity 7, flow 6: BPV reason N013a, slip N067a–b, liquidity → ALCO N032a, three control names N043/N044/N053a/N090, exposure bridge N086, ₹8.5 cr step N107, company-bond bridge N116, rating cut N123, VaR said as a word, Basel N139). c6 was: Owner, 2026-12-08: "No to fix the lesson length; it can vary; write the lesson with clarity… don't make it clumsy; don't keep length in mind while writing." c5 (kept as `script_class_c5.md`) reviews: content review_c5 ADOPT WITH FIXES (1 H · 5 M · 12 L); listener reviews on the spoken text only: Claude agent 6 / 5 / 7 / 6, Gemini 5 / 4 / 6 / 5.5 (clarity / flow / exam / keep watching), both saying "ten mini-topics glued together", definitions without reasons, screen-dependent lines, "fence" overused, clipped quiz cues. c6 answers them: the capital charge moved to C07b (after the trading book is taught), so C07 ends on Value at Risk; every idea now carries its reason (why leverage removes the limit, why the Board and not RBI or the dealer, why limits are tied to capital, why daylight is larger, why the square root of ten); ALCO and Primary Dealers explained; exposure kinds told from the bank's own side; specific risk taught as one of two ways a bond's price falls (cause: the issuer's credit; loss: price), so the sort case no longer contradicts it; deal-size limit added (M3); no "on your screen", no chapter numbers spoken; quiz cues worded fresh; review_c5 H1 line (forex and gold capital "coming") deleted, M1 (Basel VaR vs India's method) moved to C07b with the method, M4 (trading book) taught in C07b, M5 card example changed, Lows applied where they still apply.
* Plan: course/bfm/C/plans_C.md §C07 (v5 split: C07 + C07b). Course order v5: C06 → C07 → C07b → C08.
* Syllabus: C5.1 (supervision and control of treasury), C5.2 (market risk and credit risk), C5.3 (VaR use on the desk). Market-risk capital and C2.3 investment classification → C07b.
* Facts: `research/bfm/facts/C5.1-C5.3_C07.md` (rows cited as [F1]–[F39]). Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI MD – Risk Management & Inter-Bank Dealings (updated 3 Dec 2026), Annex I · RBI Guidance Note on Market Risk Management (28 Nov 2025) · RBI Internal Control Guidelines, Forex (3 Feb 2011) · as at 31 December 2026".
* Greeting / goodbye: greeting (kept) "Right, everyone, let's begin. A bank's bond book, the bonds it holds, can lose money fast; today we meet the people who stop it."; goodbye "That's the desk, its dangers and the people who watch it. Let it settle; next class, we open the bank's bond cupboard."
* Story: South Bank, Chennai (illustrative; continuing from C04b–C06). Dealer Meera's G-sec book is ₹2 crore down by noon; Farhan in Mid-Office watches her stop-loss. Book ₹100 crore, MD 5, stop-loss ₹2 crore → BPV ₹5 lakh, trigger at 40 bps. All names and numbers illustrative.
* Holds: questions at least 3 s; one-step sums 10 s; retell 10 s.
* Not in this video: market-risk capital (duration method, disallowances), trading book, investment buckets, InvIT / REIT, IFR (C07b); dealing room structure in full and NOP-INR (C01b); VaR methods and sums (B09, B09b); duration derivations (C06); derivatives (C08–C09b).
* Heard, not read (lesson_spec, 2026-12-08): every term explained, with its reason, before it is used; one number per sentence where it can be; nothing that needs the screen; a bridge at every turn.
* Confusion points: (1) why a trading loss has no natural limit (N017–N023); (2) long, short and open position (N034–N039); (3) who sets the stop-loss and the trigger sum (N056–N070); (4) a quarter for the overnight position, six times for the gaps (N075–N082); (5) pre-settlement vs settlement on one deal (N101–N109); (6) general vs specific risk, and a rating cut (N119–N127); (7) what VaR says and does not say, and the square root of ten (N131–N142).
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

N005a · Everything today follows the rules in force on thirty-one December twenty twenty-six, the date your exam uses.
> 1 C: rule-date card "Rules as at 31 Dec 2026"

N006 · To answer it, we need a few tools from earlier classes. Let's rebuild them slowly.
> 1 S: toolbox icon

N007 · A bond pays a fixed interest every year. Yield is the yearly return a buyer earns on the price paid for it.
> 1 C: card "Yield = yearly return on the price paid"

N008 · Suppose new bonds start paying more. Nobody wants Meera's old bond at its old price, because it pays less.

N008a · So its price falls until its return matches.
> 1 S: see-saw "new yields ↑ · old bond price ↓" (from C05)

N009 · That is why, when market yields rise, bond prices fall. Meera's two crore loss came from exactly that.
> 1 B: underline "yields up → prices down"

N010 · Yields move in tiny steps, so dealers count in basis points. A basis point is one-hundredth of one per cent.
> 1 C: card "1 basis point (bp) = 0.01 % · 100 bps = 1 %"

N011 · Modified duration, which dealers shorten to M-D, says roughly how many per cent a bond's price falls when its yield rises by one per cent.
> 1 N: "MD 5 → yield +1 % ≈ price −5 %" [F35]

N012 · And B-P-V, basis point value, is how many rupees a bond book loses when yields rise by just one basis point.
> 1 C: card "BPV = ₹ lost for a 1 bp rise in yield" [F35]

N013 · There is a quick way to get it. One per cent of one crore is one lakh rupees.

N013a · One basis point is a hundredth of that, so one thousand rupees.
> 1 S: keys "10000000 × 0.0001 = 1000"

N014 · So B-P-V is one thousand rupees, times the M-D, times the number of crores.
> 1 B: box "BPV = ₹1,000 × MD × crores" [F37]

N015 · Last class's homework used exactly this: a ten-crore bond, with M-D four point five, and yields up ten basis points.
> 1 C: card "₹10 crore bond · MD 4.5 · yield +10 bps → BPV? loss?" · H: 8 s

N016 · Its B-P-V is one thousand, times four point five, times ten: forty-five thousand rupees.

N016a · So a ten basis point rise costs ten times that, four lakh fifty thousand.
> 1 S: keys "1000 × 4.5 × 10 = 45000 · 45000 × 10 = 450000" · 2 N: "BPV ₹45,000 · loss ₹4,50,000 ✓" [F35]

## Chapter 1 · Why a trading desk needs watching, and what can go wrong

N017 · Now, why does a bank watch its dealers so closely? Think of a loan at your branch first.
> 1 S: chapter title "1 · Why watch the desk?" · 2 S: branch counter (left) vs trading desk (right) · 3 M: branch root "Risk control"

N018 · When the branch lends ten lakh, the worst case is clear.

N018a · The borrower never pays, and the bank loses the ten lakh plus the interest. No more.
> 1 C: card "Loan: worst case = principal + interest" [F1]

N019 · A trading desk is different. Its losses have no such natural limit, and three things make that dangerous.
> 1 C: card "Trading desk: no natural limit on loss" [F1] · 2 B: box "no natural limit"

N020 · One: a handful of dealers handle very large amounts. A single deal can be worth hundreds of crores.
> 1 C: card fills "1. Few dealers, very large deals" [F1]

N021 · Two: much of it is done with borrowed money. That is called leverage.
> 1 C: card fills "2. Leverage = trading with borrowed money" [F1]

N022 · Here is why leverage matters. Say a desk buys bonds worth ten times the money it really has.

N022a · Then a fall of just ten per cent in price wipes out all of that money.
> 1 S: small "own money" block under a tall "borrowed" stack; a 10 % fall wipes out the whole own-money block

N023 · Three: prices move in minutes. A loss, once taken, cannot be undone.
> 1 C: card fills "3. Fast, irreversible losses" [F1]

N024 · That is why the bank puts controls around the desk. But controls against what? What can actually go wrong for Meera?
> 1 S: a ring of controls drawn round the desk, still empty · H: 3 s · 2 M: node "why watch"

N025 · Three things. The first is market risk: a loss because market prices move. Interest rates, exchange rates, bond prices, share prices, even gold.
> 1 C: card "Market risk = prices move: interest rate · exchange rate · bond / share price · commodity (gold)" [F13]

N026 · Meera's loss today is market risk. Nobody cheated her, and nobody failed to pay. Yields simply rose.
> 1 N: "Meera's ₹2 cr loss = market risk" [F13]

N027 · On a treasury desk this is the biggest risk, because the desk holds things in order to trade them, and their prices change all day.
> 1 C: card "Treasury desk: market risk is the main risk" [F36]

N028 · The second is credit risk: a loss because the other party to a deal does not pay.

N028a · Later today we will watch it happen on a real deal.
> 1 C: card "Credit risk = the other party does not pay" [F16, F17]

N029 · The third is liquidity risk. Liquidity simply means how easily you can get cash. It has two sides.
> 1 C: card "Liquidity risk: two sides" [F14]

N030 · Market liquidity risk: Meera wants to sell her bonds to stop the loss, but nobody will buy them at a fair price.
> 1 N: "Market liquidity = cannot sell at a fair price" [F14]

N031 · Funding liquidity risk: the bank borrowed short-term money to hold long bonds, and now cannot raise the cash to repay on time.
> 1 N: "Funding liquidity = cannot raise cash to repay" [F14] · 2 M: node "three risks"

N032 · The desk's own limits guard mainly against market risk, and limits on other banks against credit risk.

N032a · Liquidity risk is watched mostly by ALCO, a committee we meet in a minute.
> 1 B: three coloured dots "market · credit · liquidity" stay at the top of the screen

## Chapter 2 · Three words, and three offices

N033 · Before the controls, we need three desk words. Dealers use them in every sentence, so let's be sure of them.
> 1 S: chapter title "2 · Three words, three offices"

N034 · A position is simply whatever the desk is holding right now.
> 1 C: card "Position = what the desk holds now"

N035 · A long position means the desk owns something. Meera owns her bonds, so she is long.

N035a · A long gains when the price rises, and loses when it falls.
> 1 S: arrow up "Long = owns · gains when price ↑" · 2 N: "Meera = long"

N036 · A short position is the opposite. The desk has sold something it does not yet own, and must deliver it later.
> 1 S: arrow down "Short = sold first, must deliver later"

N037 · A short gains when the price falls, because the desk can buy it back cheaper before it has to deliver.
> 1 N: "Short gains when price ↓"

N038 · Let's check. Another dealer at South Bank has sold bonds he does not own, to deliver next week. Is he long or short?
> 1 S: ticket "Sold bonds, not yet owned, deliver next week" · H: 5 s

N039 · Short. If prices rise before he buys, he loses.

N039a · And any position that is not yet matched by an opposite deal is called an open position.
> 1 N: "Short ✓" · 2 C: card "Open position = not yet matched by an opposite deal" [F8] · 3 M: node "three words"

N040 · Now the controls. Banks use three kinds, and they follow a simple logic.
> 1 C: card "Three controls" [F2]

N041 · First, split the jobs, so one person cannot deal and also check his own deals. Second, put limits on the desk's own positions and losses.
> 1 C: card fills "1. Split the jobs · 2. Limits on the desk" [F2]

N042 · Third, put limits on outsiders: the other banks and the brokers the desk deals with.
> 1 C: card fills "3. Limits on outsiders" [F2]

N043 · The exam calls these three organisational controls, position and stop-loss limits, and exposure ceilings. Let's take them one at a time.
> 1 B: underline "Organisational · Position & stop-loss · Exposure ceilings" [F2] · 2 C: card adds "Exposure ceilings: counterparty · issuer · country · broker · reviewed at least yearly" [F2] · 3 M: node "three controls"

N044 · The first, organisational controls, means splitting the jobs. The treasury is divided into three offices, separated by walls.
> 1 S: three offices behind glass walls [F3]

N045 · The Front Office is the dealing room. It makes the deals. Meera sits here.
> 1 S: label "Front Office: makes the deals (Meera)" [F3]

N046 · The Back Office does the paperwork and the money. It confirms each deal with the other bank, pays and receives, and keeps the accounts.
> 1 S: label "Back Office: confirms · pays · accounts" [F3] · 2 C: card "Also: checks deal rates independently · two signatures on payments" [F3]

N047 · The Mid-Office sits between them and measures the risk every day. A colleague of Meera's, Farhan, works there.
> 1 S: label "Mid-Office: measures risk (Farhan)" [F3]

N048 · Farhan does not report to the treasury head, who is Meera's boss. He reports to ALCO, the Asset Liability Committee.
> 1 S: arrow "Mid-Office → ALCO (not the treasury head)" [F3]

N049 · ALCO is a committee of the bank's senior managers that watches the whole balance sheet.

N049a · So if Meera's losses grow, people above the treasury see it.
> 1 C: card "ALCO = Asset Liability Committee of senior managers" · 2 N: "no dealer can hide a loss" [F3]

N050 · The same logic explains a rule the exam likes. Can a dealer confirm his own deal with the other bank?
> 1 S: dealer reaching for the confirmation phone · H: 3 s

N051 · No. Confirmation is the Back Office's job. If a dealer could confirm his own deals, he could hide a bad one.
> 1 C: trap card "Dealer confirms own deal ✗ · Back Office confirms ✓" [F3]

N052 · For the same reason, dealers must take at least two weeks of leave in a row every year, so that someone else sees their book.
> 1 C: card "2 weeks' continuous leave · dealing-room tapes kept ≥ 2 months · monthly concurrent audit to the CEO · yearly system audit" [F4] · 2 M: node "three offices"

## Chapter 3 · Limits on the desk: Meera's answer

N053 · Splitting the jobs stops hiding. But it does not stop a loss from growing.

N053a · For that we need the second control, position and stop-loss limits: limits on the desk itself.
> 1 S: chapter title "3 · Limits on the desk" · 2 S: Meera's desk lights up

N054 · The smallest is the deal-size limit: the most that one single deal may be worth.
> 1 C: card "Deal-size limit = most one deal may be worth" [F2]

N055 · The one that answers our question is the stop-loss.
> 1 G: question card glows

N056 · A stop-loss is a loss amount fixed in advance.

N056a · When the loss reaches it, the position must be cut, like a fuse that blows when the current is too high.
> 1 S: fuse icon · 2 C: card "Stop-loss = loss fixed in advance → position cut" [F6]

N057 · So who fixes Meera's stop-loss? Does Meera decide it herself? Or does the Reserve Bank set it?
> 1 S: two buttons "Meera decides" · "RBI sets it" · H: 3 s

N058 · Neither, and both guesses are common.
> 1 C: trap card "'Dealer sets it' ✗ · 'RBI sets it' ✗" [F5, F6]

N059 · Not Meera, because a dealer who is losing will always want a little more room. Not RBI, because each bank's appetite for risk is different.
> 1 N: "Not the dealer: conflict · Not RBI: each bank's own risk appetite"

N060 · The bank's Board of Directors sets its risk policy and its limits. A Board committee, the Risk Management Committee, approves the stop-loss limits every year.
> 1 N: "Board sets policy & limits · Risk Management Committee approves stop-loss yearly" [F5, F6]

N061 · And Farhan, in the Mid-Office, watches the number. When it is reached, the position is cut, or the matter goes straight up to senior management.
> 1 N: "Mid-Office watches · breach → cut or escalate" [F6]

N062 · So that settles who fixes it. Now the number, which is the sum this lesson is most often examined on.
> 1 G: question card "At what number?" glows

N063 · Meera's book is one hundred crore of bonds, with M-D five. Her stop-loss is two crore.
> 1 S: sum card "Book ₹100 cr · MD 5 · stop-loss ₹2 cr" [F37]

N064 · First find her B-P-V. One thousand, times five, times one hundred, is five lakh rupees. So every basis point costs her five lakh.
> 1 S: keys "1000 × 5 × 100 = 500000" · 2 N: "BPV ₹5,00,000" [F37]

N065 · Then ask: how many basis points before she has lost two crore? Divide two crore by five lakh. The answer is forty.
> 1 S: keys "20000000 ÷ 500000 = 40" [F37]

N066 · So if yields rise forty basis points, Meera's loss reaches two crore. The fuse blows, and Farhan stops her.
> 1 N: "Trigger at 40 bps ✓" [F37]

N067 · A common slip gives four instead of forty.

N067a · That slip takes a basis point as zero point one per cent. Then the B-P-V comes out ten times too big, fifty lakh.

N067b · And two crore divided by fifty lakh is four. Remember, a basis point is zero point zero one per cent.
> 1 C: error card "4 bps ✗ · 1 bp = 0.01 %, not 0.1 %"

N068 · Try one yourself. A book has a B-P-V of four lakh, and a stop-loss of one crore. How many basis points can yields rise?
> 1 S: sum card "BPV ₹4,00,000 · stop-loss ₹1 cr → ?" · H: 10 s

N069 · Twenty-five. One crore divided by four lakh. Notice that the bigger the B-P-V, the sooner the stop-loss is reached.
> 1 S: keys "10000000 ÷ 400000 = 25" · 2 N: "25 bps ✓ · bigger BPV → reached sooner" · 3 M: node "stop-loss"

N070 · So our opening question is answered. The Board's committee sets the stop-loss, Farhan watches it, and for Meera it is forty basis points.
> 1 C: question card answered "The Board's committee sets it · Farhan watches · 40 bps" and fades

N071 · Now walk next door, to the forex desk, which buys and sells currencies. Its main worry is different, and so its limits are different too.
> 1 S: camera pans to the forex desk next door

N072 · A forex dealer who has bought dollars, but not yet sold them, has an open position in dollars.

N072a · If he goes home with it, the dollar keeps moving overnight.
> 1 S: dealer leaving; a dollar sign still on his screen [F8]

N073 · London and New York keep trading long after India's market closes. By morning, an open position can have lost a lot, with nobody here watching.
> 1 S: night sky; London and New York clocks ticking

N074 · That is why the forex desk's main limits are on positions, not only on losses.
> 1 B: underline "forex: limits on positions"

N075 · The first is N-O-O-P-L, the Net Overnight Open Position Limit. It caps the open position the desk may keep overnight.
> 1 C: card "NOOPL = Net Overnight Open Position Limit" [F8]

N076 · Why tie it to capital? Capital is the bank's own money, its cushion against losses.

N076a · If an overnight position goes wrong, that cushion takes the hit.
> 1 C: card "Capital = bank's own money (Tier I + Tier II): the loss cushion" [F8]

N077 · So the rule says the overnight limit can be at most twenty-five per cent of total capital. Think of it as a quarter.
> 1 C: card "NOOPL ≤ 25 % of total capital" [F8] · 2 B: box "¼"

N078 · The second is the Aggregate Gap Limit. It watches mismatched dates.
> 1 C: card "Aggregate Gap Limit" [F9]

N079 · Suppose the bank will receive dollars in March, but must pay dollars in June.

N079a · Between those dates there is a gap, and rates can move in between.
> 1 S: calendar with "receive USD: March" and "pay USD: June", a gap shaded between [F9]

N080 · The bank adds up all such gaps, month by month. That total can be at most six times total capital.
> 1 C: card "Aggregate Gap Limit ≤ 6 × total capital (or PV01 / VaR limits instead)" [F9]

N081 · An easy pair to remember: a quarter for the overnight position, six times for the gaps.
> 1 B: box "¼ overnight position · 6 × gaps"

N082 · Who fixes these two? The same Board. It sets them and informs RBI straight away. RBI's prior approval is not needed.
> 1 C: trap card "'RBI approves first' ✗ · Board fixes, informs RBI ✓" [F5, F8, F9]

N083 · Within those, each desk also gets two limits. A daylight limit, for the working day.

N083a · And an overnight limit, for whatever is still open after the day ends.
> 1 S: sun and moon icons drawn in [F7]

N084 · Which would you make larger, the daylight limit or the overnight limit?
> 1 S: sun vs moon · H: 3 s

N085 · The daylight limit. During the day, dealers are at their screens and can close a position in minutes. At night, nobody can.
> 1 C: card "Daylight limit > overnight limit ✓" [F7]

N086 · Limits cap what the desk holds. But exchange-rate risk reaches the bank in more places than the dealing room, and the exam names three.
> 1 C: card "Exchange-rate exposure: transaction · translation · economic" [F39]

N087 · Transaction exposure is on deals already agreed but not yet settled.

N087a · South Bank must pay a customer's dollars next month, and the rate can move before then.
> 1 N: "Transaction = agreed deals, not yet settled" [F39]

N088 · Translation exposure is in the accounts. South Bank's London branch keeps its books in pounds. If the pound falls, those books are worth fewer rupees.
> 1 N: "Translation = overseas books restated in rupees" [F39]

N089 · Economic exposure is in the future.

N089a · If the rupee stays strong for years, the exporters the bank lends to earn less, and so does the bank.
> 1 N: "Economic = future earnings" [F39] · 2 M: node "forex limits"

N090 · So far, every limit was on the bank's own holdings. The third control, exposure ceilings, looks outward, at the parties the desk deals with.
> 1 S: other banks and a broker appear outside the desk [F12]

N091 · A counterparty is the bank on the other side of a deal.

N091a · Each one gets a limit on how much business may be running with it at a time.
> 1 C: card "Counterparty limit: every deal counts · excess reported at once" [F12]

N092 · So the limits on the desk guard against market risk, and the counterparty limits guard against credit risk.
> 1 C: card "Market risk → position & stop-loss limits · Credit risk → counterparty & settlement limits" [F38]

N093 · Then the brokers. A broker is a middleman who brings a buyer and a seller together for a fee.
> 1 C: card "Broker = middleman for a fee · brokerage passed by Back Office, never by dealers" [F11]

N094 · If one broker got most of the bank's business, the desk would come to depend on him, and his word would carry too much weight.
> 1 S: one broker with a very large share of a pie

N095 · So one ordinary broker may get at most five per cent of the value of the bank's brokered deals in a year.
> 1 C: card "One broker ≤ 5 % of a year's brokered deals" [F11] · 2 S: bar "₹6,000 cr brokered → ₹300 cr per broker"

N096 · If that is crossed, the bank must record the reasons in writing and report it to the Board.
> 1 N: "Crossed → reasons in writing + report to the Board" [F11]

N097 · Primary Dealers are kept outside this cap. They are large government-bond dealers approved by RBI, who buy and sell for themselves, not as middlemen.
> 1 N: "Primary Dealers: outside the 5 % cap" [F11] · 2 M: node "outsiders"

N098 · Before we move on, two quick ones. Who approves Meera's stop-loss? And must RBI approve the gap limit first?
> 1 S: pause card "1. Who approves the stop-loss? · 2. RBI approves the gap limit first?" · H: 5 s

N099 · The Board and its Risk Management Committee approve the stop-loss. And no, RBI is only informed.
> 1 N: "Board / Risk Management Committee ✓ · RBI informed, no prior approval ✓" [F5] · 2 S: ch 3 dims to a corner card

## Chapter 4 · When the other side does not pay

N100 · All of that guards the desk's own holdings. Now the second risk from the start of the class: a counterparty that does not pay.
> 1 S: chapter title "4 · When the other side does not pay"

N101 · Let's take one deal. South Bank agrees to buy one million dollars from another bank at eighty-five rupees, with both sides paying in one month.
> 1 S: deal ticket "Buy USD 1 m @ ₹85 · settle in 1 month · illustrative"

N102 · That other bank can fail at two different moments, and the loss is very different at each. Many people mix them up.
> 1 S: timeline with two marks "before settlement day" · "on settlement day" [F16, F17]

N103 · Moment one: the other bank fails before settlement day. Nobody has paid anything yet. This is called pre-settlement risk.
> 1 N: "Pre-settlement risk = other bank fails before settlement" [F16]

N104 · South Bank has paid nothing. But it still needs its dollars, so it buys them from someone else. Suppose the rate has moved to eighty-six.
> 1 S: new ticket "Buy USD 1 m @ ₹86"

N105 · Now it pays one rupee more per dollar. On one million dollars, that is ten lakh rupees extra.
> 1 S: keys "1000000 × 1 = 1000000" [F16]

N106 · That extra cost of replacing the deal is called the replacement cost. In pre-settlement risk, that is the loss.
> 1 N: "Loss ₹10 lakh = replacement cost" [F16]

N107 · Moment two: settlement day itself. One million dollars at eighty-five rupees is eight crore fifty lakh rupees.

N107a · South Bank pays that, and the dollars never arrive. This is called settlement risk.
> 1 S: arrow "₹8.5 crore paid →" · "← USD 1 m ✗" [F17]

N108 · Now the loss is the whole eight crore fifty lakh, the full amount paid.
> 1 B: box "full principal ₹8.5 crore" [F17]

N109 · So the pair to hold: before settlement, you lose only the replacement cost. On settlement day, you can lose the whole principal.
> 1 C: card "Pre-settlement → replacement cost (₹10 lakh) · Settlement → full principal (₹8.5 crore)" [F16, F17]

N110 · But how can money go out and nothing come back? Because each currency is paid in its own country, during that country's working hours.
> 1 S: two clocks "Frankfurt afternoon" · "New York morning" [F17]

N111 · This really happened. In June nineteen seventy-four, German regulators shut a bank called Herstatt in the middle of the afternoon.
> 1 N: "Bankhaus Herstatt · 26 Jun 1974" [F17]

N112 · That day, other banks had paid Herstatt in German marks, in Germany. Herstatt was to pay them dollars later that day, in New York.
> 1 S: marks arrow into Herstatt (Frankfurt); dollar arrow waiting (New York) [F17]

N113 · New York had barely opened when Herstatt was shut. The dollars were never paid, and those banks lost everything they had sent.
> 1 S: dollar arrow greyed out [F17]

N114 · Ever since, settlement risk has also been called Herstatt risk.
> 1 B: underline "Settlement risk = Herstatt risk" [F17]

N115 · The cure is a system called C-L-S, Continuous Linked Settlement. It pays both currencies together, or neither, so nobody pays first.
> 1 C: card "CLS: both legs together, or neither · netting reduces it · G-secs already settle delivery-versus-payment" [F18]

N116 · So far, the other party was a bank. When Meera buys a company's bond, the company is her other party, and it can fail too.
> 1 S: company bond certificate [F19]

N117 · So a company bond carries two risks.

N117a · Its price moves with market rates, which is market risk, and the company may not pay, which is credit risk.
> 1 N: "Company bond = market risk + credit risk" [F19]

N118 · Investors want extra return for that second risk. So a company bond's yield is the government yield plus an extra margin, called the credit spread.
> 1 C: card "Company bond yield = G-sec yield + credit spread" [F19] (unquoted rated bonds: at least 50 bps mark-up, fact sheet only)

N119 · That leads to a pair of words the exam uses a lot. A bond's price can fall for two kinds of reason.
> 1 C: card "Why a bond's price falls: 1. the whole market · 2. one issuer" [F15]

N120 · Either the whole market moves, like every bond falling after an RBI rate rise. That is general market risk.
> 1 N: "General market risk = whole market moves" [F15]

N121 · Or something hits one issuer only, like a cut in that company's credit rating, the agencies' grade of its safety. Only its bonds fall.

N121a · That is specific risk.
> 1 N: "Specific risk = one issuer only" [F15]

N122 · The exam also calls them systematic and unsystematic. General is systematic; specific is unsystematic.
> 1 B: underline "general = systematic · specific = unsystematic" [F15]

N123 · Notice what happens with a rating cut. The cause is the company's credit, but the company has not missed a payment.

N123a · Meera holds the bond to trade, so her loss arrives as a price fall. On a trading desk, the exam calls that specific risk.
> 1 C: card "Rating cut: cause = issuer's credit · loss = price fall · = specific risk" [F15, F19]

N124 · Let's sort three cases. First, the rupee moves, and the forex desk's open dollar position loses money. Which risk is that?
> 1 S: sorting card "1. Rupee moves, open USD position loses → ?" · H: 3 s

N125 · Market risk. A price moved; nobody failed to pay.
> 1 C: trap card "'FX loss = credit risk' ✗ · market risk ✓" [F13]

N126 · Second, one company's rating is cut sharply, and its bonds in Meera's book fall.
> 1 S: sorting card "2. One company's rating cut, its bonds fall → ?" · H: 3 s

N127 · Specific risk: one issuer, its credit spread widens, its bond price falls.
> 1 N: "2. Specific risk ✓" [F15, F19]

N128 · Third, on settlement day, South Bank pays its rupees, and the other bank collapses before paying the dollars.
> 1 S: sorting card "3. Paid EUR, USD never comes → ?" · H: 3 s

N129 · Settlement risk, or Herstatt risk. The full amount paid is lost.
> 1 N: "3. Settlement (Herstatt) risk ✓" [F17] · 2 M: node "other side fails" · 3 S: ch 4 dims to a corner card

## Chapter 5 · An early warning: Value at Risk

N130 · Look back at every control so far. The stop-loss only acts once Meera has already lost two crore.
> 1 S: chapter title "5 · An early warning" · 2 S: fuse already blown

N131 · Management also wants a warning in advance: how much could the desk lose tomorrow, on a bad day?

N131a · That estimate is called Value at Risk, or VaR for short.
> 1 C: card "VaR = Value at Risk: a loss estimate made in advance" [F20]

N132 · Say Meera's one-day VaR, at ninety-nine per cent, is one crore.
> 1 S: bell curve; "1-day VaR (99 %) = ₹1 crore · illustrative" [F20]

N133 · It means this. On ninety-nine days out of a hundred, in normal markets, she should not lose more than one crore in a day.
> 1 S: the big left part of the curve shaded "99 days in 100" [F20]

N134 · On the remaining one day in a hundred, she can lose more. And VaR does not tell you how much more.
> 1 B: circle the tail "1 day in 100: size unknown" [F20, F21]

N135 · So VaR is not the worst possible loss. That is a favourite wrong option.
> 1 C: trap card "'VaR = worst possible loss' ✗" [F20]

N136 · Then does VaR replace the stop-loss?
> 1 S: VaR card beside the fuse · H: 3 s

N137 · No. They do different jobs. VaR warns before; the stop-loss acts after. Banks use both, along with B-P-V limits.
> 1 C: trap card "'VaR replaces stop-loss' ✗ · VaR warns, stop-loss acts ✓" [F20]

N138 · Desks usually set their own VaR at ninety-five to ninety-nine per cent.
> 1 C: card "Desk VaR: 95–99 %" [F20]

N139 · For capital, the international rulebook called Basel is stricter. If a bank may use its own VaR, Basel wants ninety-nine per cent over ten days.
> 1 C: card "Basel (international rulebook): own-model VaR at 99 %, 10 days, ≥ 1 year of data" [F20]

N140 · To stretch a one-day VaR to ten days, you do not multiply by ten.

N140a · You multiply by the square root of ten, about three point one six.
> 1 S: keys "10 √ = 3.1623" [F20]

N141 · Why not ten? Because over ten days, bad days and good days partly cancel out.

N141a · So the likely loss grows more slowly than the number of days.
> 1 S: ten small up and down bars that partly cancel

N142 · So Meera's one crore becomes about three point one six crore over ten days.
> 1 S: keys "3.1623 × 1 = 3.1623" · 2 N: "1-day ₹1 cr → 10-day ≈ ₹3.16 cr" [F20]

N143 · VaR has one big weakness. It is built on normal days, so it misses rare crashes. Banks check it in two ways.
> 1 C: card "VaR misses crashes → back-testing + stress testing" [F21]

N144 · Back-testing looks back: it compares each day's VaR with what the desk actually lost that day.
> 1 N: "Back-testing = VaR vs actual daily loss" [F21]

N145 · Stress testing looks ahead: it asks what-if questions, like what if yields jump two per cent overnight.
> 1 N: "Stress testing = what-if shocks" [F21] · 2 M: node "VaR"

N146 · So the desk has warnings before a loss, and limits that cut it.

N146a · Even so, some losses get through. What absorbs those? The bank's own capital, and next class shows how much is needed.
> 1 S: a loss arrow passing all the controls onto a cushion labelled "capital (next class)"

## Close

N147 · Let's test the whole desk with one audit. Three things happened at South Bank this month.
> 1 S: audit file "South Bank · treasury audit · illustrative"

N148 · The forex desk broke its overnight limit. One ordinary broker got eight per cent of the year's brokered deals, with no reason recorded.
> 1 S: audit list "1. Overnight limit broken · 2. One broker 8 %, no reason recorded"

N149 · And a dealer confirmed his own deal. How many of these are control failures?
> 1 S: audit list adds "3. Dealer confirmed own deal" · H: 5 s

N150 · All three. A limit was broken, the broker cap was crossed without written reasons, and the Back Office was bypassed.
> 1 N: "All 3 ✓" [F3, F7, F11]

N151 · Now, in your own words, retell today's story.

N151a · Why the desk is watched, what can go wrong, the controls, the other side failing, and the warning.
> 1 S: Mind Map C branch "Risk control" with blank twigs · H: 10 s

N152 · Here is how I would tell it. A trading desk can lose without limit, so the bank watches it for market, credit and liquidity risk.
> 1 M: twigs light "why watch · three risks"

N153 · Three offices split the jobs. The stop-loss and the forex limits cap the desk; counterparty and broker limits cap outsiders.
> 1 M: twigs light "three words · three offices · stop-loss · forex limits · outsiders"

N154 · Before settlement you risk the replacement cost; on the day, the whole principal. And VaR warns before a loss, without replacing the stop-loss.
> 1 M: twigs light "other side fails · VaR"

N155 · For homework, one sum on the broker cap. A bank's brokered deals this year total four thousand crore.

N155a · What is the most one ordinary broker may get?
> 1 C: homework card "Brokered deals ₹4,000 cr · one broker at most?"

N156 · And a question for next class. Before any bond reaches Meera's desk, the bank must decide which of its books it belongs in.

N156a · Which books are there, and why does it matter?
> 1 S: preview card "Next class: which book does each bond belong in, and why?"

N157 · [warmly] That's the desk, its dangers and the people who watch it. Let it settle; next class, we open the bank's bond cupboard.
> 1 S: full branch glows; fade out
