# C07 · "Fencing the trading desk: treasury risk, limits and capital" · CLASS EDITION (script c5, with cue sheet)
* Status: **c5 DRAFT (2026-12-08): rewritten for the ear after a real listener and two voice-only reviews** (owner's friend on the 7 Dec test build: "clumsy… one topic has no relation to the next… terms not explained… examples not clear"; Claude and Gemini voice-only reviews, both clarity 5, flow 4). The old lesson is split: investment buckets, valuation, InvIT / REIT and IFR moved to **C07b**; the old c4 text is kept as `script_class_c4.md` for the diff. What changed: one story thread (Meera's ₹2 crore loss is the question, the fence is the answer); order now **why fence → what it guards (market, credit, liquidity) → desk words (position, long, short) → the fence (three controls) → the other side failing → early warning (VaR) and cushion (capital)**; a bridge line at every chapter join; long / short / position, capital, Basel, Maturity Method, counterparty limit explained before use; VaR taken out of the warm-up and taught where it belongs, with one consistent example (₹1 crore → ₹3.16 crore; the old ₹1.2 crore slip removed); "three reasons" spoken as one, two, three; the 2027 rules said once, plainly, after the method ("your exam follows 31 Dec 2026"); the HFT trading-book point moved to C07b after the buckets are taught; one "exam" line only; checks cut to the ones that make the learner reason; broker "reasons recorded" taught before the mixed check tests it. Needs: independent review, then the voice-only listener review (Claude + Gemini new chats, target 8+ on clarity and flow) and the owner's friend.
* Plan: course/bfm/C/plans_C.md §C07 (v5 split: C07 + C07b). Course order v5: C06 → C07 → C07b → C08.
* Syllabus: C5.1 (supervision and control of treasury), C5.2 (market risk and credit risk), C5.3 (VaR use on the desk). C2.3 investment classification → C07b.
* Facts: `research/bfm/facts/C5.1-C5.3_C07.md` (rows cited as [F1]–[F39]; F27–F34 are C07b's). Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI MD – Risk Management & Inter-Bank Dealings (updated 1 Oct 2026), Annex I · RBI Guidance Note on Market Risk Management (28 Nov 2025) · RBI Internal Control Guidelines, Forex (3 Feb 2011) · Capital Adequacy Directions 2025, Ch IV Sec D (market risk, today) · Market Risk Directions 2026 (issued 21 Sep 2026, effective 1 Apr 2027) · as at 31 December 2026".
* Greeting / goodbye: greeting (kept from c2) "Right, everyone, let's begin. A bank's bond book, the bonds it holds, can lose money fast; today we meet the people who stop it."; goodbye (c5) "That's the fence around the desk, built and watched. Let it settle; next class, we sort the bank's bonds into buckets."
* Story: South Bank, Chennai (illustrative; continuing from C04b–C06). Dealer Meera's G-sec book is ₹2 crore down by noon; Farhan in Mid-Office watches her stop-loss. Book ₹100 crore, MD 5, stop-loss ₹2 crore → BPV ₹5 lakh, trigger at 40 bps. All names and numbers illustrative.
* Holds: questions at least 3 s; one-step sums 8–10 s; map retell 10 s.
* Not in this video: investment buckets, HTM / AFS / FVTPL / HFT, trading book = HFT, InvIT / REIT, IFR (C07b); full dealing room structure and NOP-INR (C01b); VaR three methods and correlation sums (B09, B09b); duration derivations (C06); derivatives (C08–C09b); full CRAR (B06–B07b).
* Heard, not read (lesson_spec, 2026-12-08): every term explained before it is used; one number per sentence where it can be; tables on screen and in the PDF, never "write this down"; a bridge line at each chapter join.
* Confusion points: (1) who sets the stop-loss, and the trigger sum (N045–N058); (2) long, short and open position (N030–N035); (3) pre-settlement vs settlement risk on one USD 1 m deal (N082–N089); (4) what VaR does and does not say, and √10 (N106–N114); (5) vertical vs horizontal disallowance with one sum each (N125–N136); (6) which rules the exam follows (N137–N139).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Pictures: trading desk with a fence (ch 1–2); deal ticket and two clocks (ch 3); bell curve, then fifteen boxes in three zones (ch 4).

---

## Warm-up

N001 · [warmly] Right, everyone, let's begin. A bank's bond book, the bonds it holds, can lose money fast; today we meet the people who stop it.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Fencing the Trading Desk"

N002 · Last class ended with Meera. She is a dealer in South Bank's treasury, the department that runs the bank's money, bonds and currencies.
> 1 S: trading desk; name plate "Meera · Dealer · Treasury · South Bank · illustrative"

N003 · She buys and sells government bonds, called G-secs, for profit. By noon today, her bonds are worth two crore rupees less than this morning.
> 1 S: screen "Meera's bonds · down ₹2.00 crore · 12:00 PM · illustrative"

N004 · Who stops her, and at what number? Keep that question. By the middle of today's class, you will have both answers.
> 1 C: question card "Who stops Meera? · At what number?" (stays in the corner until N055)

N005 · First, one tool from last class. Yield is the yearly return a buyer earns on the price paid for a bond.
> 1 C: card "Yield = yearly return on the price paid"

N006 · When market yields go up, an old bond paying fixed interest looks less attractive, so its price falls.
> 1 S: see-saw "yield ↑ · price ↓" (from C05)

N007 · A basis point is one-hundredth of one per cent. So fifty basis points is half a per cent.
> 1 C: card "1 basis point (bp) = 0.01 % · 50 bps = 0.5 % · 100 bps = 1 %"

N008 · B-P-V, basis point value, is how many rupees a bond book loses when yields rise by one basis point.
> 1 C: card "BPV = ₹ lost for a 1 bp rise in yield" [F35]

N009 · M-D, modified duration, tells you roughly how many per cent the price falls when yields rise by one per cent.
> 1 N: "MD 4.5 → yield +1 % ≈ price −4.5 %" [F35]

N010 · The desk's quick way to get B-P-V: one thousand rupees per crore, times the M-D, times the crores.
> 1 B: box "BPV = ₹1,000 × MD × crores" [F37]

N011 · Why one thousand? One basis point of one crore is one thousand rupees.
> 1 S: keys "10000000 × 0.0001 = 1000"

N012 · Last class's homework: a ten-crore bond, M-D four point five, yields up ten basis points. The B-P-V and the loss?
> 1 C: card "₹10 crore bond · MD 4.5 · yield +10 bps → BPV? loss?" · H: 8 s

N013 · One thousand, times four point five, times ten. That is forty-five thousand rupees for one basis point.
> 1 S: keys "1000 × 4.5 × 10 = 45000" · 2 N: "BPV ₹45,000 ✓" [F35]

N014 · For ten basis points, ten times that: four lakh fifty thousand rupees.
> 1 S: keys "45000 × 10 = 450000" · 2 N: "Loss ₹4,50,000 ✓" [F35]

## Chapter 1 · Why a trading desk needs a fence, and what it guards against

N016 · So why fence the dealers at all? A branch lends every day without anyone watching the clock.
> 1 S: chapter title "1 · Why fence the desk?" · 2 S: branch counter (left) vs trading desk (right) · 3 M: branch root "Risk control"

N017 · A loan has a natural limit. The most the bank can lose is the principal plus the interest.
> 1 C: card "Loan: loss ≤ principal + interest" [F1]

N018 · A trading desk has no such limit, for three reasons.
> 1 C: card "Trading loss: no natural cap" [F1] · 2 B: box "no natural cap"

N019 · One: a few dealers handle very large amounts.
> 1 C: card fills "1. Big deals, few dealers" [F1]

N020 · Two: much of it is done with borrowed money. We call that leverage.
> 1 C: card fills "2. Leverage (borrowed money)" [F1]

N021 · Three: prices move in minutes, and a loss once taken cannot be undone.
> 1 C: card fills "3. Quick, irreversible losses" [F1] · 2 M: node "why fence"

N022 · So the bank builds a fence. But what can actually go wrong on Meera's desk?
> 1 S: fence drawn round the desk, gate open · H: 3 s

N023 · Three dangers. The first is market risk: loss because market prices move. Interest rates, exchange rates, bond prices, share prices.
> 1 C: card "Market risk = prices move: interest rate · exchange rate · bond / share price" [F13]

N024 · Meera's loss today is market risk. Nobody cheated her; yields simply rose.
> 1 N: "Meera's ₹2 cr loss = market risk" [F13]

N025 · It is the biggest danger on a treasury desk, because the desk holds things to trade, and prices move all day.
> 1 C: card "Treasury desk: market risk is the main risk" [F36]

N026 · The second is credit risk: loss because the other party does not pay. We will watch it happen in chapter three.
> 1 C: card "Credit risk = the other party does not pay" [F16, F17]

N027 · The third danger is liquidity risk, and it has two sides.
> 1 C: card "Liquidity risk" [F14]

N028 · Funding liquidity risk: the bank runs short of cash to pay what it owes today.
> 1 N: "Funding liquidity = cash runs short" [F14]

N029 · Market liquidity risk: Meera wants to sell her bonds, but nobody will buy them at a fair price.
> 1 N: "Market liquidity = no buyer at a fair price" [F14] · 2 M: node "three dangers"

N030 · Before the fence, three desk words. A position is simply what the desk is holding right now.
> 1 C: card "Position = what the desk holds now"

N031 · A long position means the desk owns something, like Meera's bonds. It gains when the price rises.
> 1 S: arrow up "Long = owns · gains when price ↑"

N032 · A short position means the desk has sold something it must deliver later. It gains when the price falls.
> 1 S: arrow down "Short = sold, must deliver later · gains when price ↓"

N034 · Your turn. A forex dealer has sold dollars he must deliver next week, and has not bought them yet. Long or short?
> 1 S: ticket "Sold USD, delivery next week, not yet bought" · H: 5 s

N035 · Short. If dollars become costlier before he buys, he loses. Currency bought or sold but not yet matched is called an open position.
> 1 N: "Short ✓" · 2 C: card "Open position = bought but not sold, or sold but not bought" [F8] · 3 M: node "desk words"

N036 · Now the fence. Banks use three controls: who does what, limits on the desk's own positions and losses, and limits on outside parties.
> 1 C: card "Three controls: 1. Who does what · 2. Desk's own limits · 3. Limits on outsiders" [F2]

N037 · The exam calls them organisational controls, position and stop-loss limits, and exposure ceilings.
> 1 B: underline the exam names on the card: "Organisational · Position & stop-loss · Exposure ceilings" [F2] · 2 M: node "three controls"

## Chapter 2 · The fence: three offices, the stop-loss and the forex limits

N038 · Control one is who does what. The treasury has three offices, so no single person can deal, check and pay.
> 1 S: chapter title "2 · The fence" · 2 S: three desks separated by walls [F3]

N039 · The Front Office, the dealing room, makes the deals. That is where Meera sits.
> 1 S: label "Front Office: deals (Meera)" [F3]

N040 · The Back Office confirms each deal with the other bank, settles the money and keeps the accounts, independently of the dealers.
> 1 S: label "Back Office: confirms · settles · accounts" [F3]

N041 · The Mid-Office measures the risk every day. Farhan works there.
> 1 S: label "Mid-Office: measures risk (Farhan)" [F3]

N042 · Farhan reports to A-L-C-O, the Asset Liability Committee of senior managers, never to the treasury head. So no dealer can hide a loss.
> 1 S: arrow "Mid-Office → ALCO (not the treasury head)" [F3] · 2 C: card "Also: 2 weeks' continuous leave for dealers · tapes kept ≥ 2 months · monthly concurrent audit" [F4]

N044 · And a dealer may never confirm his own deal. That job belongs to the Back Office.
> 1 C: trap card "Dealer confirms own deal ✗ · Back Office confirms ✓" [F3]

N045 · Control two is limits on the desk's own positions and losses. This is where Meera's answer sits.
> 1 S: fence round Meera's desk lights up

N046 · A stop-loss is a loss amount fixed in advance. When the loss reaches it, the position must be cut, like a fuse blowing.
> 1 S: fuse icon · 2 C: card "Stop-loss = loss fixed in advance → cut the position" [F6]

N047 · So who fixes Meera's stop-loss? Does Meera decide? Or does the Reserve Bank?
> 1 S: two buttons "Meera decides" · "RBI sets it" · H: 3 s

N048 · Neither. Both guesses are common, and both are wrong.
> 1 C: trap card "'Dealer sets it' ✗ · 'RBI sets it' ✗" [F5, F6]

N049 · The Board of Directors sets the bank's risk policy and limits. Its Risk Management Committee, a committee of directors, approves the stop-loss limits every year.
> 1 N: "Board sets policy & limits · Risk Management Committee approves stop-loss yearly" [F5, F6]

N050 · Farhan in Mid-Office watches the number. When it is hit, the position is cut, or the matter goes up to senior management.
> 1 N: "Mid-Office watches · breach → cut or escalate" [F6]

N051 · That answers who. Now, at what number? This is the sum the exam asks most from this lesson.
> 1 G: question card "At what number?" glows

N052 · Meera's book is one hundred crore of bonds, with M-D five. Her stop-loss is two crore.
> 1 S: sum card "Book ₹100 cr · MD 5 · stop-loss ₹2 cr" [F37]

N053 · Step one, the B-P-V. One thousand, times five, times one hundred. That is five lakh rupees per basis point.
> 1 S: keys "1000 × 5 × 100 = 500000" · 2 N: "BPV ₹5,00,000" [F37]

N054 · Step two, divide the stop-loss by the B-P-V. Two crore divided by five lakh is forty.
> 1 S: keys "20000000 ÷ 500000 = 40" [F37]

N055 · So yields can rise forty basis points. At forty, the fuse blows, and Farhan stops her.
> 1 N: "Trigger at 40 bps ✓" · 2 C: question card answered "Board's committee sets it · Farhan watches · 40 bps" [F37]

N056 · If you got four, your B-P-V is ten times too big. A basis point is zero point zero one per cent, not zero point one.
> 1 C: error card "4 bps ✗ · 1 bp = 0.01 %, not 0.1 %"

N057 · Your turn. B-P-V four lakh, stop-loss one crore. How many basis points?
> 1 S: sum card "BPV ₹4,00,000 · stop-loss ₹1 cr → ?" · H: 10 s

N058 · Twenty-five. One crore divided by four lakh. A bigger B-P-V means the fuse blows sooner.
> 1 S: keys "10000000 ÷ 400000 = 25" · 2 N: "25 bps ✓ · bigger BPV → trips sooner" · 3 M: node "stop-loss"

N059 · Meera's fence is a loss limit. Next door, the forex dealers worry about currency left open overnight, so their fence is on positions.
> 1 S: camera pans to the forex desk next door

N060 · First, N-O-O-P-L, the Net Overnight Open Position Limit. It caps the open position the forex desk may carry overnight.
> 1 C: card "NOOPL = Net Overnight Open Position Limit" [F8]

N061 · Capital is the bank's own money, its cushion against losses. This limit can be at most twenty-five per cent of total capital: a quarter.
> 1 C: card "NOOPL ≤ 25 % of total capital (a quarter)" [F8] · 2 B: box "¼"

N062 · Second, the Aggregate Gap Limit. It covers mismatched dates: dollars coming in one month, and going out in another.
> 1 S: calendar with "in: March" and "out: June" [F9]

N063 · It can be at most six times total capital. An easy pair to hold: a quarter for the position, six times for the gap.
> 1 C: card "Aggregate Gap Limit ≤ 6 × total capital" [F9] · 2 B: box "¼ position · 6 × gap"

N064 · The Board fixes both limits and informs RBI at once. No prior approval from RBI is needed.
> 1 C: trap card "'RBI approves first' ✗ · Board fixes, informs RBI ✓" [F5, F8, F9]

N065 · Each desk also has a daylight limit, for the working day, and an overnight limit, for whatever is still open after the day ends.
> 1 S: sun and moon icons drawn in [F7]

N066 · Which do you think is larger, the daylight limit or the overnight limit?
> 1 S: sun vs moon · H: 3 s

N067 · Daylight. By day, dealers are watching and can close a position. Overnight, markets abroad move while nobody here is watching.
> 1 C: card "Daylight limit > overnight limit ✓" [F7]

N068 · The forex desk's exchange-rate danger comes in three kinds, and the exam names them. One example each.
> 1 C: card "Exchange-rate exposure: transaction · translation · economic" [F39]

N069 · Transaction exposure: a deal agreed but not yet settled, like an importer paying dollars next month.
> 1 N: "Transaction = unsettled deal" [F39]

N070 · Translation exposure: restating overseas books in rupees, like a London branch worth fewer rupees when the pound falls.
> 1 N: "Translation = restating overseas books" [F39]

N071 · Economic exposure: future earnings, like an exporter's sales next year shrinking if the rupee stays strong.
> 1 N: "Economic = future earnings" [F39] · 2 M: node "forex limits"

N072 · Control three is limits on outside parties: other banks and brokers.
> 1 S: other banks and a broker appear outside the fence [F12]

N073 · A counterparty limit caps the business running with one other bank. Every deal counts against it.
> 1 C: card "Counterparty limit: every deal counts · excess reported at once" [F12]

N074 · So the desk's own limits fence market risk, and the counterparty limits fence credit risk.
> 1 C: card "Market risk → open-position & stop-loss limits · Credit risk → counterparty & settlement limits" [F38]

N075 · A broker is a middleman who brings a buyer and a seller together for a fee.
> 1 C: card "Broker = middleman for a fee · brokerage passed by Back Office, never by dealers" [F11]

N076 · One ordinary broker may get at most five per cent of the bank's brokered deals in a year.
> 1 C: card "One broker ≤ 5 % of a year's brokered deals" [F11] · 2 S: bar "₹4,000 cr brokered → ₹200 cr per broker"

N077 · If that is crossed, the bank must record the reasons in writing and report it to the Board.
> 1 N: "Crossed → reasons in writing + report to Board" [F11]

N078 · Primary Dealers, the specialist government-bond firms, are exempt from this five per cent cap.
> 1 N: "Primary Dealers exempt" [F11] · 2 M: node "outsiders"

N079 · Two quick ones. Who approves the stop-loss? And does RBI approve the gap limit first?
> 1 S: pause card "1. Who approves the stop-loss? · RBI approves the gap limit first?" · H: 3 s

N080 · The Board and its Risk Management Committee. And no, RBI is only informed.
> 1 N: "Board / Risk Management Committee ✓ · RBI informed, no prior approval ✓" [F5]

N082 · In one line: the Board builds the fence, and the Mid-Office watches it.
> 1 S: ch 2 dims to a corner card

## Chapter 3 · When the other side does not pay

N083 · Those limits fence the desk's own risk. Now the second danger I promised: the other party not paying, on one deal.
> 1 S: chapter title "3 · When the other side does not pay"

N084 · South Bank agrees to buy one million US dollars from another bank at eighty-five rupees, to be settled in one month.
> 1 S: deal ticket "Buy USD 1 m @ ₹85 · settle in 1 month · illustrative"

N085 · That bank can fail us at two moments. People mix these two up, so let's go slowly.
> 1 S: timeline with two marks "before settlement day" · "on settlement day" [F16, F17]

N086 · Moment one: the other bank fails before settlement day. Nobody has paid yet. This is pre-settlement risk.
> 1 N: "Pre-settlement risk = other bank fails before settlement" [F16]

N087 · South Bank still needs dollars, so it buys them again. Suppose the rate is now eighty-six.
> 1 S: new ticket "Buy USD 1 m @ ₹86"

N088 · One rupee more on a million dollars is ten lakh rupees. That loss is the replacement cost.
> 1 S: keys "1000000 × 1 = 1000000" · 2 N: "Loss ₹10 lakh = replacement cost" [F16]

N089 · Moment two: settlement day itself. South Bank pays eight crore fifty lakh rupees, and the dollars never arrive. This is settlement risk.
> 1 S: arrow "₹8.5 crore paid →" · "← USD 1 m ✗" [F17]

N090 · Now the loss is the whole eight crore fifty lakh, the full principal.
> 1 B: box "full principal ₹8.5 crore" [F17]

N091 · Before settlement, you lose the replacement cost. On settlement day, everything you paid.
> 1 C: card "Pre-settlement → replacement cost (₹10 lakh) · Settlement → full principal (₹8.5 crore)" [F16, F17]

N092 · How can money go out and nothing come back? Time zones. Each currency is paid in its own country's working hours.
> 1 S: two clocks "Frankfurt afternoon" · "New York morning" [F17]

N093 · In June nineteen seventy-four, German regulators closed Herstatt Bank one afternoon, after it had received Deutsche marks, Germany's old currency.
> 1 N: "Bankhaus Herstatt · 26 Jun 1974" [F17]

N094 · New York was still in its morning, so the dollars it owed were never paid. Its partners lost the full principal.
> 1 S: New York clock; dollar arrow greyed out [F17]

N095 · So settlement risk is also called Herstatt risk.
> 1 B: underline "Settlement risk = Herstatt risk" [F17]

N096 · The cure is C-L-S, Continuous Linked Settlement. Both currencies are paid together, or neither is paid.
> 1 C: card "CLS: both legs paid together, or neither" [F18]

N097 · Herstatt was a bank that did not pay. A company that issues a bond can fail to pay too.
> 1 S: company bond certificate [F19]

N098 · So a company bond carries market risk, because rates move, and credit risk, because the company can fail.
> 1 N: "Company bond = market risk + credit risk" [F19]

N099 · That is why it pays more than a government bond: the government yield plus an extra margin, called the credit spread.
> 1 C: card "Company bond yield = G-sec yield + credit spread" [F19] (unquoted rated bonds: at least 50 bps mark-up, fact sheet, not voiced)

N100 · Market risk itself splits in two. General market risk hits the whole market, like all yields rising after an RBI rate hike.
> 1 N: "General market risk = whole market" [F15]

N101 · Specific risk hits one issuer, the company behind one bond, like its credit rating being cut.
> 1 N: "Specific risk = one issuer" [F15]

N102 · In exam words: general is systematic risk, specific is unsystematic risk.
> 1 B: underline "general = systematic · specific = unsystematic" [F15]

N103 · Sort three cases. One: the rupee moves, and the forex desk's open dollar position loses. Which risk?
> 1 S: sorting card "1. Rupee moves, open USD position loses → ?" · H: 3 s

N104 · Market risk; nobody failed to pay. Two: one company's bond rating is cut sharply.
> 1 C: trap card "'FX loss = credit risk' ✗ · market risk ✓" [F13] · 2 S: sorting card "2. One company's rating cut → ?" · H: 3 s

N105 · Credit risk, specific: one issuer, its credit spread widens.
> 1 N: "2. Credit risk, specific ✓" [F15, F19]

N106 · Three: we paid euros, and the other bank fails before paying dollars.
> 1 S: sorting card "3. Paid EUR, USD never comes → ?" · H: 3 s

N107 · Settlement risk, Herstatt risk, and the full principal is lost.
> 1 N: "3. Settlement (Herstatt) risk ✓" [F17] · 2 M: node "other side fails"

## Chapter 4 · An early warning, and a cushion of capital

N108 · So far, every control acts after the loss. The stop-loss blows only once Meera has lost two crore.
> 1 S: chapter title "4 · Warning and cushion" · 2 S: fuse already blown

N109 · Management also wants a warning before: how much could the desk lose tomorrow? That is Value at Risk, V-a-R.
> 1 C: card "VaR = Value at Risk: a warning before the loss" [F20]

N110 · Say Meera's one-day V-a-R, at ninety-nine per cent, is one crore.
> 1 S: bell curve; "1-day VaR (99 %) = ₹1 crore · illustrative" [F20]

N111 · On ninety-nine days in a hundred, in normal markets, she should not lose more than that.
> 1 S: the big left part of the curve shaded "99 days in 100" [F20]

N112 · On about one day in a hundred she can lose more; V-a-R does not say how much. It is not the worst possible loss.
> 1 B: circle the tail "1 day in 100: size unknown" · 2 C: trap card "'VaR = worst possible loss' ✗" [F20, F21]

N113 · So does V-a-R replace the stop-loss?
> 1 S: VaR card beside the fuse · H: 3 s

N114 · No. V-a-R warns; the stop-loss acts. Banks use both, with B-P-V limits.
> 1 C: trap card "'VaR replaces stop-loss' ✗ · VaR warns, stop-loss acts ✓" [F20]

N115 · Desks use ninety-five to ninety-nine per cent for their own V-a-R.
> 1 C: card "Desk VaR: 95–99 %" [F20]

N116 · For capital, banks follow Basel, the international rulebook on how much capital banks hold. Basel uses ninety-nine per cent over ten days.
> 1 C: card "Basel = international capital rulebook · 99 %, 10 days (≥ 1 year of data)" [F20]

N117 · For ten days, multiply one-day V-a-R by the square root of ten, about three point one six.
> 1 S: keys "10 √ = 3.1623" [F20]

N118 · So Meera's one crore becomes about three point one six crore.
> 1 S: keys "3.1623 × 1 = 3.1623" · 2 N: "1-day ₹1 cr → 10-day ≈ ₹3.16 cr" [F20]

N119 · V-a-R misses big crashes, so banks check it two ways.
> 1 C: card "VaR misses crashes → back-testing + stress testing" [F21]

N120 · Back-testing compares each day's V-a-R with what the desk actually lost.
> 1 N: "Back-testing = VaR vs actual daily results" [F21]

N121 · Stress testing asks what-if questions, like yields jumping two per cent overnight.
> 1 N: "Stress testing = what-if shocks" [F21] · 2 M: node "VaR"

N122 · Still, some losses get through every fence. Then the bank needs its own money to absorb them.
> 1 S: a loss arrow passing through the fence onto a cushion labelled "capital"

N123 · So RBI makes banks keep capital aside against trading losses: the capital charge for market risk.
> 1 C: card "Capital charge = own money kept aside for trading losses" [F22]

N124 · Specific risk has its own charge. The exam's sums are on general market risk for bonds.
> 1 N: "Specific risk: own charge · General market risk: today's sums" [F15, F23]

N125 · India uses the Standardised Duration Method. Some books mention a Maturity Method; India does not use it.
> 1 C: card "India: Standardised Duration Method ✓ · Maturity Method ✗" [F22]

N126 · Picture fifteen boxes, called time bands. Each bond goes into a box by how long it has left.
> 1 S: fifteen boxes in a row [F22]

N127 · Each bond's M-D is multiplied by an assumed rise in yield: one per cent for short bonds, zero point six for long.
> 1 N: "MD × assumed yield rise: 1.00 % (short) → 0.60 % (long)" [F22]

N129 · The boxes sit in three zones. Zone one is up to one year.
> 1 S: zone one shaded "Zone 1: up to 1 year" [F22]

N130 · Zone two is one to three point six years. Zone three is over three point six years.
> 1 S: zones two and three shaded "Zone 2: 1–3.6 yrs · Zone 3: over 3.6 yrs" [F22]

N131 · The charge adds four parts: the net position, two charges for imperfect matching called disallowances, and one for options.
> 1 C: card "General market risk = net position + vertical disallowance + horizontal disallowance + options" [F23]

N132 · Here long and short come back. Inside one box, the bank owns one bond, a long, and has sold another, a short.
> 1 S: one box with "Long" and "Short" side by side [F24]

N133 · You would think they cancel. But two different bonds never move exactly together.
> 1 S: two buses on one road, a little apart

N134 · That leftover is basis risk. So five per cent of the matched amount still needs capital: the vertical disallowance.
> 1 C: card "Vertical disallowance = 5 % of the matched amount, same box (basis risk)" [F24] · 2 B: box "5 %"

N135 · Try it. One box: long one hundred crore, short sixty crore. The vertical disallowance?
> 1 S: sum card "Same box: long ₹100 cr · short ₹60 cr → ?" · H: 10 s

N136 · Matched is the smaller side, sixty crore. Five per cent of that is three crore.
> 1 S: keys "60 × 5 % = 3" · 2 N: "₹3 crore ✓" [F24]

N137 · The horizontal disallowance is across zones, because short and long rates often move differently.
> 1 C: card "Horizontal disallowance = matching across zones" [F25]

N138 · The rates are on your screen and in your notes. Pause to copy them.
> 1 C: table "Within Z1 40 % · within Z2 30 % · within Z3 30 % · neighbouring zones 40 % · Z1 vs Z3 100 %" [F25]

N139 · Inside zone one, forty per cent. Inside zone two, thirty. Inside zone three, thirty.
> 1 B: underline row by row "40 · 30 · 30" [F25]

N140 · Between neighbouring zones, forty per cent. Between zone one and zone three, the full one hundred per cent.
> 1 B: underline "40 · 100" [F25]

N141 · The further apart the maturities, the bigger the charge.
> 1 B: arrow from Z1 to Z3 "further apart → bigger charge"

N142 · One sum. Zone one long twenty crore, zone three short ten crore, zone two empty. The charge?
> 1 S: sum card "Z1 long ₹20 cr · Z2 nil · Z3 short ₹10 cr → ?" · H: 10 s

N143 · Matched is ten crore. Zone one against zone three is one hundred per cent, so ten crore.
> 1 S: keys "10 × 100 % = 10" · 2 B: ₹10 cr of the Z1 long joined to the Z3 short; the other ₹10 cr greyed "unmatched" · 3 N: "₹10 crore ✓" [F25]

N144 · One word on dates. Your exam follows the rules in force on thirty-one December twenty twenty-six.
> 1 C: card "Your exam: rules as at 31 Dec 2026"

N145 · RBI's new market-risk rules start on one April twenty twenty-seven, after that date. So learn the method you just heard.
> 1 C: card "Issued, coming 1 Apr 2027: Market Risk Directions 2026 · learn today's method" [F26]

N146 · One change to know as coming: forex and gold risk will need capital across the whole bank, not only the desk.
> 1 N: "Coming 1 Apr 2027: forex & gold risk on the whole balance sheet" [F26] · 2 M: node "capital" · 3 S: ch 4 dims to a corner card

## Close

N150 · One audit to close. Three things happened at South Bank this month.
> 1 S: audit file "South Bank · treasury audit · illustrative"

N151 · First, the forex desk broke its overnight limit. Second, one ordinary broker got eight per cent of the year's brokered deals, no reason recorded.
> 1 S: audit list "1. Overnight limit broken · 2. One broker 8 %, no reason recorded"

N152 · Third, a dealer confirmed his own deal. How many of these are control failures?
> 1 S: audit list adds "3. Dealer confirmed own deal" · H: 5 s

N153 · All three. A limit broken, the broker cap crossed without written reasons, and the Back Office bypassed.
> 1 N: "All 3 ✓" [F3, F7, F11]

N154 · Now tell today's story in your own words: why fence, what it guards, the fence, the other side failing, the cushion.
> 1 S: Mind Map C branch "Risk control" with five blank twigs · H: 10 s

N155 · A trading desk can lose without limit, so the Board builds a fence. It guards against market, credit and liquidity risk.
> 1 M: twigs light "why fence · three dangers"

N156 · Three offices split the jobs. The stop-loss and forex limits cap the desk; counterparty and broker limits cap outsiders.
> 1 M: twig lights "three controls"

N157 · Before settlement you risk the replacement cost; on the day, the full principal. V-a-R warns; capital absorbs what gets through.
> 1 M: twigs light "other side fails · warning and cushion"

N158 · Homework. Brokered deals this year total four thousand crore. The most one ordinary broker may get?
> 1 C: homework card "Brokered deals ₹4,000 cr · one broker at most?"

N159 · And for next class: before any bond lands in Meera's trading book, the bank must choose its bucket. Which buckets, and why?
> 1 S: preview card "Next class: which bucket does each bond go into, and why?"

N160 · [warmly] That's the fence around the desk, built and watched. Let it settle; next class, we sort the bank's bonds into buckets.
> 1 S: full branch glows; fade out
