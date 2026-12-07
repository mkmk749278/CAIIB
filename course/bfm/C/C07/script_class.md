# C07 · "Fencing the trading desk: treasury risk, capital, and investment rules" · CLASS EDITION (script c4, with cue sheet)
* Status: **c4.3 (2026-12-07): second fresh-chat student review (scores 8 / 7.5 / 8, "would pay"); one real gap fixed: N001 says what a bond book is. Its other points were checked and left: ALCO is defined in N015a, the FX shorthand aggregation is C01b's, 10 % vertical disallowance is not India's 5 %, and VaR scaling assumptions and composite case sets go beyond the recalled questions.** **c4.2 (2026-12-07): from a fresh-chat student review (Gemini, read as a lead): N020e defines daylight and overnight limits before N021 asks about them; N043 glosses Deutsche marks; N068 split into short spoken steps; N073 no longer points to a card line that c4.1 removed, and says the 2027 rules are issued and coming. Its two fact doubts were wrong (trading book = HFT only since 1 Apr 2024, RBI/2023-24/128 read in full; IFR discontinued for commercial banks from 18 May 2026, RBI/2026-27/83 read in full).** **c4.1 (2026-12-07, cue sheet only, no spoken line changed): on-screen cards shortened for a phone after the silent v4 render review (N019d, N020c, N027a, N072, N073, N083, N091); circulars and paragraph numbers stay in the fact sheet, not on screen; N068c shows how the matched part pairs across zones.** **c4 LOCKED (2026-12-07): plain-words pilot; review_c4 ADOPT WITH FIXES (1 H · 5 M · 10 L), H1 (₹8.5 crore, not ₹85 crore), M1–M5 and L1–L6, L8–L10 fixed as worded (L7 optional, skipped for length; L5 partly: yield, Board, issuer, NAV done; Basel, position left on cards).** Earlier: **c2** (2026-12-06): review c1 fixes applied (trading book = HFT since 1 Apr 2024; South Bank story with Meera dealing and Farhan in Mid-Office; stop-loss trigger sum answers "at what number"; Chapters 1–2 turned into recall of C01b / B09; exposure kinds; market vs credit-risk limits; new greeting / goodbye; C08 hand-over). Re-review c2 ADOPT WITH FIXES (0 H · 1 M · 8 L), all fixed: **c3 LOCKED** (2026-12-06).
* Plan: course/bfm/C/plans_C.md §C07 (v3 depth pass; 7 v3 additions covered). Course order v4: C06 → C07 → C08.
* Syllabus: C5.1 (supervision and control of treasury), C5.2 (market risk and credit risk), C5.3 (VaR use on the desk), C2.3 (investment classification, valuation, and IFR).
* Facts: `research/bfm/facts/C5.1-C5.3_C07.md` (rows cited as [F1]–[F39]). Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI MD – Risk Management & Inter-Bank Dealings (updated 1 Oct 2026), Annex I · A.P. (DIR) 24/2026, 13/2026 & 16/2026 (NOP-INR) · RBI Guidance Note on Market Risk Management (28 Nov 2025) · RBI Internal Control Guidelines, Forex (3 Feb 2011) · RBI Investment Portfolio Directions 2025 (updated; IFR discontinued 18 May 2026; InvIT / REIT NAV 22 Sep 2026) · Capital Adequacy Directions 2025, Ch IV Sec D (market risk, today); trading book = HFT since 1 Apr 2024 (RBI/2023-24/128) · Market Risk Directions 2026 (issued 21 Sep 2026, effective 1 Apr 2027; duration method para 49) · as at 31 December 2026".
* Greeting / goodbye (c2, checked unused in greetings.md): greeting "Right, everyone, let's begin. A bank's bond book, the bonds it holds, can lose money fast; today we meet the people who stop it."; goodbye "And that's the fence around the desk, built and watched. Let it settle tonight; next class, the bank starts using derivatives."
* Story: South Bank, Chennai (illustrative; continuing from C04b–C06). Dealer Meera's G-sec book is ₹2 crore down by noon; Farhan in Mid-Office watches her stop-loss. Book ₹100 crore, MD 5, stop-loss ₹2 crore → BPV ₹5 lakh, trigger at 40 bps. All names and numbers illustrative.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 3–5 s per node.
* Say it right: "N-O-O-P-L"; "A-G-L"; "N-O-P I-N-R"; "V-a-R"; "Herstatt" (HAIR-shtaht); "H-T-M", "A-F-S", "F-V-T-P-L", "H-F-T"; "S-P-P-I"; "I-F-R"; "Inv-I-T", "R-E-I-T"; "P-V-zero-one".
* Not in this video: full dealing room structure (C01b); VaR three methods and correlation sums (B09, B09b); bond duration derivations (C06); derivatives pricing (C08–C09b); full Basel III CRAR (B06–B07b). · trading book = HFT since 2024 (taught here as a trap, N072)
* Length (c4): 131 spoken lines, 2,507 spoken words ÷ 140 wpm + 127 s holds ≈ 20.0 min; 0 lines > 25 words; `plain_check.py` 0.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Pictures: trading desk with limit fence (ch 1); two clocks — Frankfurt 15:30 and New York morning — plus bell curve (ch 2); three-zone duration ladder (ch 3); three investment buckets (HTM, AFS, FVTPL with HFT drawer) (ch 4).
* **c4 plain-words pilot (2026-12-07, owner: "I'm not a banker… explain the terminology; concentrate on what is important for the exam and confusing"; length up to 18–20 min):** every short form and term said with its plain meaning the first time (basis point, BPV, MD, treasury, G-sec, leverage, stop-loss, ALCO, NOOPL, open position, AGL, broker, Primary Dealer, credit risk, CLS, credit spread, VaR tail, back-testing, stress testing, capital charge, time bands, basis risk, demat, HTM / AFS / FVTPL / HFT, SPPI, carrying value, InvIT / REIT, NAV, IFR); short sentences.
* Confusion points (spoon-fed in c4, all Tier A C-MKTRISK or a frequent trap): (1) stop-loss trigger sum: steps, the ten-times error, a second sum (N019e–N019h); (2) pre-settlement vs settlement risk on one USD 1 m deal: ₹10 lakh replacement cost vs ₹8.5 crore principal (N040a–N041c); (3) what VaR does and does not say, and √10 (N050a–N053); (4) vertical vs horizontal disallowance as boxes, one sum each (N065–N070, N068b–c); (5) the three investment buckets as "keep / keep or sell / everything else" with three speeds (N079a–N089a). Cut: the "you can now" recap line (old N103), recall lines N013a, N036, N078 made redundant by c4.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 19 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · [warmly] Right, everyone, let's begin. A bank's bond book, the bonds it holds, can lose money fast; today we meet the people who stop it.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Treasury Risk Control"

N001a · First, two words we will use all class. A basis point is one-hundredth of one per cent. Fifty basis points is half a per cent.
> 1 C: card "1 basis point (bp) = 0.01 % · 100 bps = 1 % · 50 bps = 0.5 %"

N001b · And B-P-V, basis point value, is the rupees a bond book gains or loses when its yield moves by just one basis point.
> 1 C: card "BPV = ₹ change in value for a 1 bp yield move" [F35] · 2 B: underline "one basis point"

N001c · Yield is the yearly return a buyer earns on the price paid. Yield up, price down, always. So rising yields mean a bond book loses.
> 1 S: see-saw "yield ↑ · price ↓" (from C05)

N002 · Now last class's homework: the ten-crore bond, M-D four point five, yields up ten basis points.
> 1 S: calculator icon · 2 C: card "₹10 crore bond · MD 4.5 · yield +10 bps → BPV? loss?" · H: 5 s

N003 · M-D, modified duration, says roughly how many per cent the price falls when the yield rises one per cent.
> 1 N: "MD 4.5 → yield +1 % ≈ price −4.5 %" [F35]

N004 · B-P-V is one thousand per crore, times four point five, times ten crore: forty-five thousand rupees. Ten basis points: four lakh fifty thousand.
> 1 S: keys "1000 × 4.5 × 10 = 45000 · 45000 × 10 = 450000" · 2 N: "BPV ₹45,000 · loss ₹4,50,000 ✓" [F35]

N004a · Why one thousand per crore? One crore times one basis point, zero point zero zero zero one, is one thousand rupees. That is the base.
> 1 S: keys "10000000 × 0.0001 = 1000" · 2 B: box "₹1,000 per crore per bp, × MD"

N005 · One more from the risk module. A one-day Value at Risk at ninety-nine per cent: what does it tell the desk?
> 1 S: bell-curve icon · H: 3 s

N006 · The loss we don't expect to cross on ninety-nine days out of a hundred, in normal markets. Not the worst possible loss.
> 1 N: "1-day 99 % VaR = loss not exceeded on 99 days in 100 (normal markets) · 'worst possible loss' ✗" [F20]

N007 · Now the story. South Bank, Chennai. Meera is a dealer in the treasury, the department that manages the bank's money, bonds and currencies.
> 1 S: trading desk; name plate "Meera · Dealer · Treasury" · "illustrative"

N007a · She holds government bonds, G-secs, to trade. By noon her book is two crore down. All numbers are illustrative.
> 1 S: screen shows "Meera · MTM loss: ₹2.00 crore · 12:00 PM · illustrative"

N008 · Last class's question: who stops her, and at what number? Does Meera decide? Does the Reserve Bank set it?
> 1 S: two buttons "Dealer decides" · "RBI sets it" · H: 3 s

N009 · This matters for marks: stop-loss and Value at Risk come up in almost every exam.
> 1 N: "Recalled: stop-loss ×3 Dec 2025 (1 case) · VaR 3 of 7 cycles"

## Chapter 1 · Why treasury risk is special and how it is fenced

N010 · Why does treasury risk worry management, and what fence goes round the desk?
> 1 S: chapter title "1 · Why treasury risk is special & the control fence" · 2 M: node "Risk control"

N011 · Three reasons. A few dealers make huge deals, often with borrowed money, which we call leverage. And losses come fast and cannot be undone.
> 1 C: card "3 reasons: 1. Leverage · 2. Big deals by few dealers · 3. Quick, irreversible losses" [F1] · 2 M: node "reasons"

N012 · On a loan, the most a bank can lose is principal plus interest. A trading loss has no such limit.
> 1 C: comparison "Loan loss ≤ Principal + Interest · Trading/derivative loss: no natural cap" [F1] · 2 B: box "no natural cap"

N012a · Which risk is biggest on a treasury desk? Market risk, because prices move every minute.
> 1 C: card "Treasury: market risk most pronounced" [F36]

N013 · Three kinds of control: who does what, limits for each party, and how big a position or loss to allow.
> 1 C: card "3 control types: 1. Organisational · 2. Exposure ceilings · 3. Position & stop-loss" [F2] · 2 M: node "control types" · 3 B: underline the three exam names

N014 · The first control is the three offices you met in the dealing room. Quick: who confirms a deal with the other bank?
> 1 S: three desks separated by walls: "Front (Deal)" · "Mid (Risk → ALCO)" · "Back (Settle & MTM)" · H: 3 s [F3]

N015 · Back Office, independently. Front Office makes the deal. Mid-Office measures the risk and reports to A-L-C-O, never to the treasury head.
> 1 N: "Front deals · Mid → ALCO (independent) · Back → confirmations, MTM, dual payment control" [F3]

N015a · A-L-C-O is the Asset Liability Committee of senior managers. Mid-Office reports there, so no dealer can hide a loss.
> 1 C: card "ALCO = Asset Liability Committee (senior management)" · "Safeguards: 2-week continuous leave · voice tapes ≥ 2 months · concurrent audit monthly to CEO · annual system audit" [F4]

N016 · What is a stop-loss? A loss amount fixed in advance. When the loss reaches it, the position must be cut, like a fuse blowing.
> 1 S: fuse icon blows at "₹2 crore" · 2 C: card "Stop-loss = pre-set loss trigger → cut or escalate" [F6]

N017 · So, who sets Meera's stop-loss, and the forex desk's limits?
> 1 S: returns to opening buttons · H: 3 s

N018 · Not the Reserve Bank, and never the dealer. Both answers are common, and both are wrong.
> 1 C: trap card "'RBI prior approval / dealer sets stop-loss' ✗ · Board & RMC set limits ✓" [F5, F6]

N019 · The Board of Directors sets policy and risk limits. Its Risk Management Committee, a committee of directors, approves market-risk limits and stop-loss triggers every year.
> 1 N: "Board sets policy & limits · RMC approves stop-loss annually · ALCO monitors" [F5, F6]

N019a · Farhan in Mid-Office, not Meera, watches that number. When it is hit, the position is cut or escalated.
> 1 N: "Mid-Office (Farhan) monitors · breach → cut / escalate per Board policy" [F3, F6]

N019e · Now the number, slowly, because this sum is asked often. Step one: B-P-V is one thousand, times M-D, times the crores.
> 1 S: steps card "1. BPV = 1000 × MD × crores" [F37]

N019f · Step two: stop-loss divided by B-P-V. That gives the basis points the yield can rise before the fuse blows.
> 1 S: steps card adds "2. bps to trigger = stop-loss ÷ BPV" [F37]

N019b · Your turn. Meera's book is one hundred crore at M-D five; her stop-loss is two crore. How many basis points to the trigger?
> 1 S: sum card "Book ₹100 cr · MD 5 · stop-loss ₹2 cr → bps to trigger?" · H: 15 s

N019c · B-P-V: one thousand, times five, times one hundred: five lakh. Two crore over five lakh: forty basis points. At forty, Farhan stops her.
> 1 S: keys "1000 × 5 × 100 = 500000 · 20000000 ÷ 500000 = 40" · 2 N: "Trigger at 40 bps ✓" [F37]

N019d · If you got four, your B-P-V is ten times too big: a basis point is zero point zero one per cent, not zero point one.
> 1 C: error card "4 bps ✗ · BPV ten times too big: 1 bp = 0.01 %, not 0.1 %"

N019g · One more, quickly. B-P-V four lakh, stop-loss one crore. Basis points?
> 1 S: sum card "BPV ₹4,00,000 · stop-loss ₹1 cr → ?" · H: 8 s

N019h · Twenty-five. One crore divided by four lakh. Bigger B-P-V means the fuse blows sooner.
> 1 S: keys "10000000 ÷ 400000 = 25" · 2 N: "25 bps ✓ · higher BPV → fewer bps to trigger"

N020 · The forex desk has two limits of its own. First, N-O-O-P-L, the Net Overnight Open Position Limit.
> 1 C: card "NOOPL = Net Overnight Open Position Limit" [F8]

N020a · An open position is currency bought but not yet sold, or sold but not yet bought.
> 1 S: scale "bought USD ≠ sold USD → open" [F8]

N020d · The Board's limit for it can be at most twenty-five per cent of the bank's total capital, its own money cushion.
> 1 C: card "NOOPL ≤ 25 % of total capital (Tier I + Tier II)" [F8] · 2 B: box "25 %"

N020b · Second, the Aggregate Gap Limit, for mismatched dates: dollars coming in one month, going out in another. At most six times total capital.
> 1 C: card "AGL ≤ 6 × total capital (or tenor-wise PV01 / VaR limits)" [F9] · 2 B: box "6 ×"

N020c · The Board fixes both and informs R-B-I. No prior approval is needed.
> 1 C: card "Board approves both → informs RBI · 'RBI pre-approves' ✗" [F5, F8, F9] (NOP-INR ≤ USD 100 mn is C01b's; not on this card)

N020e · Each desk also has a daylight limit, for positions held during the working day.

N020f · And an overnight limit, for whatever is still open when the day closes.
> 1 S: sun and moon icons drawn in [F7]

N021 · Think about it: the daylight limit or the overnight limit, which is larger?
> 1 S: sun icon vs moon icon · H: 3 s

N022 · Daylight. By day dealers watch and can close positions; overnight, markets abroad move while nobody watches.
> 1 C: trap card "Daylight limit > Overnight limit ✓ · overnight = higher closed-market uncertainty" [F7] · 2 M: node "limits"

N027 · Exposure ceilings cover the other parties and the brokers. A broker is a middleman who brings buyer and seller together for a fee.
> 1 C: card "Brokers: intermediaries only · brokerage passed by Back Office, never by dealers" [F11]

N027a · One broker may get at most five per cent of a year's brokered deals. Primary Dealers, the specialist government-bond firms, are exempt.
> 1 C: card "One broker ≤ 5 % of a year's brokered deals · PDs exempt" · 2 S: bar "₹4,000 cr brokered → ₹200 cr per broker" · 3 N: "breach → record reasons + inform Board" [F11]

N031 · Check yourself. One: who approves stop-loss triggers and the Aggregate Gap Limit?
> 1 S: pause card "1. Who approves stop-loss & AGL?" · H: 3 s

N032 · The Board and its Risk Management Committee. Not dealers, and no prior Reserve Bank approval.
> 1 N: "Board / RMC ✓" [F5, F6]

N033 · Two: does the five per cent broker cap apply to Primary Dealers?
> 1 S: pause card "2. Does 5% broker cap apply to Primary Dealers?" · H: 3 s

N034 · No, Primary Dealers are exempt. [seriously] The Board sets the fence; Mid-Office watches it.
> 1 N: "No — Primary Dealers exempt ✓" [F11] · 2 S: ch 1 dims to corner card

## Chapter 2 · Market risk, credit risk, and VaR on the desk

N035 · Now sort the desk's risks.
> 1 S: chapter title "2 · Market risk, credit risk, and VaR" · H: 3 s

N037 · Market risk is loss because market prices move: interest rates, exchange rates, bond prices and share prices.
> 1 C: card "Market risk: Interest rate · Exchange rate · Equity/Security price" [F13] · 2 M: node "market vs credit"

N037c · Credit risk is different. It is loss because the other party does not pay.
> 1 C: card "Credit risk = other party fails to pay"

N037a · Each has its own limits. Open-position and stop-loss limits control market risk. Counterparty and settlement limits control credit risk.
> 1 C: card "Market risk → open-position & stop-loss limits · Credit risk → counterparty & settlement limits" [F38]

N037b · Exchange-rate risk comes three ways: transaction, a deal not yet settled; translation, restating overseas books in rupees; and economic, future earnings.
> 1 C: card "FX exposure: transaction · translation · economic" [F39]

N038 · Liquidity risk has two sides. Funding liquidity: cash runs short. Market liquidity: you want to sell, but there is no buyer at a fair price.
> 1 N: "Liquidity risk: Funding (cash) vs Market (exit price)" [F14]

N039 · Market risk splits in two. General risk hits the whole market. Specific risk hits one issuer, the company behind one bond.
> 1 C: card "General market risk = systematic · Specific risk = unsystematic (issuer-specific)" [F15]

N039a · In exam words: general is systematic, specific is unsystematic.
> 1 B: underline "general = systematic · specific = unsystematic" [F15]

N040 · Now the part that confuses most people: two credit risks on the desk, pre-settlement risk and settlement risk. Let's take one deal through both.
> 1 S: split screen "Pre-settlement (Default)" vs "Settlement (Herstatt)" [F16, F17]

N040a · South Bank agrees to buy one million dollars at eighty-five, to be settled in one month.
> 1 S: deal ticket "Buy USD 1 m @ 85 · settle in 1 month · illustrative"

N041 · Pre-settlement risk: the other bank fails before settlement day. Nothing has been paid. South Bank simply buys the dollars again in the market.
> 1 N: "Pre-settlement = counterparty defaults before settlement → loss = replacement cost" [F16]

N041a · If the rate is now eighty-six, the loss is one rupee on a million dollars: ten lakh rupees. That is the replacement cost.
> 1 S: keys "1000000 × 1 = 1000000" · 2 N: "loss = ₹10 lakh (replacement cost), not ₹8.5 crore" [F16]

N041b · Settlement risk is worse. On settlement day South Bank pays eight crore fifty lakh rupees, and the dollars never arrive.
> 1 S: arrow "₹8.5 crore paid →" · "← USD 1 m ✗"

N041c · Now the loss is the whole eight crore fifty lakh, the full principal. Replacement cost for one, full principal for the other.
> 1 B: box "full principal" · C: card "Pre-settlement → replacement cost · Settlement → full principal · ₹10 lakh vs ₹8.5 crore" [F16, F17]

N042 · Why does this happen? Time zones. Picture two clocks: Frankfurt in the afternoon, New York still early morning.
> 1 S: two clocks: "Frankfurt 15:30 CET · 26 Jun 1974" and "New York morning" [F17]

N043 · On twenty-six June nineteen seventy-four, regulators closed Bankhaus Herstatt after it received Deutsche marks, Germany's currency then, before paying US dollars.
> 1 N: "Herstatt / time-zone risk: paid one leg, counter-leg defaulted → full principal lost" [F17]

N044 · So settlement risk is also called Herstatt risk. The cure is C-L-S, Continuous Linked Settlement: both currencies are paid together, or neither is.
> 1 C: card "Mitigation: pre-settlement netting + PvP through CLS (payment-versus-payment)" [F17, F18]

N046 · A company bond carries two risks: rates move, or the company doesn't pay. Its yield is government yield plus a margin, the credit spread.
> 1 C: card "Corporate bond yield = G-sec yield + Credit spread (unquoted rated: ≥ 50 bps mark-up)" [F19]

N047 · Sort these. First: the rupee moves and hurts the forex desk's open dollar position.
> 1 S: sorting card "1. FX rate move hits open USD position → ?" · H: 3 s

N048 · Market risk, never credit risk. Second: a corporate bond issuer's credit rating drops sharply.
> 1 C: trap card "'FX move loss = credit risk' ✗ · Market risk ✓" [F13] · 2 S: sorting card "2. Issuer downgrade → ?" · H: 3 s

N049 · Credit risk, the specific kind: one issuer, its spread widens. Third: a bank fails after we have already wired euros.
> 1 N: "2. Credit / specific risk ✓" [F15, F19] · 2 S: sorting card "3. Paid EUR, USD leg defaults → ?" · H: 3 s

N050 · Settlement, or Herstatt, risk. Now, how does Value at Risk work on the desk?
> 1 N: "3. Settlement (Herstatt) risk ✓" [F17]

N050a · Say Meera's one-day ninety-nine per cent V-a-R is one crore. On ninety-nine days in a hundred, in normal markets, she loses no more.
> 1 S: bell curve, shaded right tail "1 day in 100" · "VaR ₹1 crore · illustrative" [F20]

N050b · On about one day in a hundred, the loss can be bigger, and V-a-R does not say how much bigger.
> 1 B: circle the tail "beyond VaR: size unknown" [F20, F21]

N051 · So does V-a-R replace the stop-loss? No. Banks use V-a-R alongside stop-loss and B-P-V limits.
> 1 C: trap card "'VaR replaces stop-loss' ✗ · VaR supplements stop-loss & BPV (PV01) limits ✓" [F20]

N052 · Desks use ninety-five to ninety-nine per cent. Basel, for capital, uses ninety-nine per cent over ten days.
> 1 C: card "Internal VaR: 95%–99% · Basel VaR: 99% one-tailed, 10 trading days, ≥ 1-yr data" [F20]

N053 · For ten-day V-a-R, multiply one-day V-a-R by the square root of ten. One point two crore becomes about three point seven nine crore.
> 1 S: keys "10 √ × 1.2 = 3.7947" · 2 N: "1-day ₹1.20 cr × √10 ≈ ₹3.79 cr" [F20]

N055 · V-a-R misses big crashes. So banks back-test it against actual daily results, and stress-test it with what-if questions.
> 1 C: card "VaR limits: misses tail events → validate by Back-testing + supplement with Stress testing" [F21]

N056 · Check yourself. One: in pre-settlement risk, is the loss full principal or replacement cost?
> 1 S: pause card "1. Pre-settlement risk loss = ?" · H: 3 s

N057 · Replacement cost. Two: the bank must pay dollars later and has not covered the rate. The rupee falls, and it loses. Which risk?
> 1 N: "Replacement cost ✓" [F16] · 2 S: pause card "2. Unhedged FX loss = ?" · H: 3 s

N058 · Market risk. [seriously] Before settlement, you lose the replacement cost; at settlement, the whole principal.
> 1 N: "Market risk ✓" [F13] · 2 S: ch 2 dims to corner card

## Chapter 3 · Capital for market risk

N059 · Banks must keep some of their own money aside against trading losses: the capital charge. First, how do specific and general market risk differ?
> 1 S: chapter title "3 · Capital for market risk" · H: 3 s

N060 · Specific risk comes from one issuer; general market risk from the whole market.
> 1 N: "Recall ✓" [F15] · 2 M: node "capital"

N061 · For general interest-rate risk, which method does India use today, at thirty-one December twenty twenty-six?
> 1 S: two labels "Maturity Method" · "Standardised Duration Method" · H: 3 s

N062 · The Standardised Duration Method, not the Maturity Method. It is the method R-B-I prescribes, today and from April twenty twenty-seven.
> 1 C: card "India uses Standardised Duration Method: 15 time bands · 3 zones · yield shifts 0.60%–1.00%" [F22]

N063 · Picture fifteen boxes, called time bands, sorted by how long each bond has left.
> 1 S: fifteen boxes in a row [F22]

N063b · For each bond, the bank multiplies its M-D by an assumed yield rise: one per cent for short bonds, zero point six for long.
> 1 N: "sensitivity = MD × assumed yield change (1.00 % short → 0.60 % long)" [F22]

N063a · The fifteen boxes sit in three zones: up to one year, one to three point six years, and over three point six years.
> 1 S: three-zone duration ladder appears (Zone 1: ≤1 yr · Zone 2: 1–3.6 yrs · Zone 3: >3.6 yrs) [F22]

N064 · The charge for general market risk adds four parts: the net open position, vertical disallowance, horizontal disallowance, and a charge for options.
> 1 C: card "General Market Risk = Net position + Vertical disallowance + Horizontal disallowance + Options" [F23]

N065 · Vertical disallowance first. Inside one box, the bank holds one bond and has sold another. You would think they cancel out.
> 1 S: one box with "Long ₹" and "Short ₹" side by side [F24]

N065a · But two different bonds never move exactly together. That leftover risk is basis risk. So five per cent of the matched amount still needs capital.
> 1 C: card "Vertical disallowance = 5% of matched long/short in SAME time band (captures basis risk)" [F24] · 2 B: box "5% · basis risk"

N067 · Horizontal disallowance is across boxes and zones. Short-term and long-term rates do not always move together, so matching across boxes also gets a charge.
> 1 C: card "Horizontal disallowance (yield-curve risk): Within Z1 40%, Z2 30%, Z3 30% · Adjacent 40% · Z1–Z3 100%" [F25]

N068 · Write this down, slowly. Inside Zone One, forty per cent. Inside Zone Two, or inside Zone Three, thirty.

N068d · Between neighbouring zones, forty. Zone One against Zone Three, the full hundred.
> 1 B: underline "40 / 30 / 30 · 40 · 100" [F25]

N068a · Easy way to hold it: the further apart the zones, the bigger the charge. Zone One against Three is the full hundred.
> 1 B: arrow from Z1 to Z3 "further apart → bigger charge" · card note "(within Zone One is already 40 %)"

N068b · Try one. Zone One has a long of twenty crore, Zone Three a short of ten crore, Zone Two is empty. The charge?
> 1 S: sum card "Z1 long ₹20 cr · Z2 nil · Z3 short ₹10 cr → ?" · H: 8 s

N068c · Ten crore. The matched part is ten, the smaller side, and Zone One against Zone Three is one hundred per cent.
> 1 S: keys "10 × 100 % = 10" · 2 B: on the zone ladder, ₹10 cr of the Z1 long joined by a line to the ₹10 cr Z3 short ("matched = the smaller side"); the other ₹10 cr of Z1 greyed ("unmatched: stays in the net position") · 3 N: "Horizontal Z1–Z3 = ₹10 cr ✓" [F25]

N069 · Quick sum. Inside one box, long is one hundred crore and short is sixty crore. Find the vertical disallowance.
> 1 S: sum card "Same band: Long ₹100 cr, Short ₹60 cr · matched = ₹60 cr" · H: 8 s

N070 · Three crore rupees. The matched amount is sixty crore, the smaller side; sixty times five per cent is three crore.
> 1 S: keys "60 × 5 % = 3" · 2 N: "Vertical disallowance = ₹3 cr ✓" [F24]

N071 · Now a rule issued but not yet in force: R-B-I's Market Risk Directions twenty twenty-six take effect on one April twenty twenty-seven.
> 1 C: card "ISSUED, COMING 1 Apr 2027 · RBI Market Risk Directions 2026 (21 Sep 2026)" [F26]

N072 · Old answer to avoid: since April twenty twenty-four, the capital trading book is H-F-T, Held for Trading, alone. Adding A-F-S, Available for Sale, is old.
> 1 C: trap card "Trading book (capital) = HFT only since 1 Apr 2024 ✓ · 'HFT + AFS' ✗ (old)" [F26] (RBI/2023-24/128; kept by MR26 para 6: fact sheet, not on screen)

N073 · The coming rules also put forex risk, gold included, on both books.

N073a · For the exam, know them as issued and coming; the rules in force are the ones you just learned.
> 1 N: "Coming 1 Apr 2027: forex (and gold) risk on BOTH books" [F26] (other changes, MR26 paras 11, 26(2), 64: fact sheet, not on screen)

N074 · Check yourself. One: what risk does the five per cent vertical disallowance capture?
> 1 S: pause card "1. Vertical disallowance (5%) captures ?" · H: 3 s

N075 · Basis risk inside the same box. Two: horizontal disallowance between Zone One and Zone Three?
> 1 N: "Basis risk ✓" [F24] · 2 S: pause card "2. Horizontal disallowance: Zone 1 vs Zone 3?" · H: 3 s

N076 · One hundred per cent. [seriously] Vertical is five per cent inside one box; horizontal is across boxes.
> 1 N: "100% ✓" [F25] · 2 S: ch 3 dims to corner card

## Chapter 4 · Investment classification, valuation, and IFR

N077 · Last, how a bank sorts and values its investments.
> 1 S: chapter title "4 · Investment classification, valuation & IFR" · H: 3 s

N079 · Under the Investment Portfolio Directions twenty twenty-five, banks hold securities only in demat, that is electronic, form, and sort them into three buckets.
> 1 S: three buckets appear: "HTM" · "AFS" · "FVTPL (with HFT drawer)" [F27] · 2 M: node "classification"

N079a · This sorting confuses many officers, so here is one simple picture. The bucket depends on what the bank plans to do with the bond.
> 1 S: three buckets with labels "keep" · "keep or sell" · "everything else"

N080 · Bucket one: Held to Maturity, H-T-M. Like a fixed deposit you will keep till the end. Recorded at cost; market price changes are not booked.
> 1 C: card "HTM: hold to collect + SPPI · carried at cost, no MTM" [F28]

N081 · The bond must pass S-P-P-I: Solely Payments of Principal and Interest. It just pays interest and returns principal. Shares and convertibles fail.
> 1 N: "SPPI = Solely Payments of Principal & Interest · Fail SPPI: equity, convertibles" [F28]

N082 · Old books say H-T-M is capped at twenty-five per cent of investments. That cap is gone.
> 1 C: trap card "'HTM capped at 25% of investments' ✗ · No percentage cap since Apr 2024 ✓" [F28]

N083 · Instead, H-T-M sales in a year may not exceed five per cent of the opening book value, called carrying value, without prior R-B-I approval.
> 1 C: card "HTM sales limit: ≤ 5% of opening carrying value per FY (else prior RBI DoS approval)" [F29] · then 1 N: "Not counted: RBI / Government buybacks, issuer calls, defaults · repo ≠ sale" [F29]

N085 · Quick sum: the opening H-T-M carrying value is twelve thousand crore. The most it can sell in a year without prior approval?
> 1 S: sum card "Opening HTM = ₹12,000 cr · 5% limit = ?" · H: 8 s

N086 · Six hundred crore: twelve thousand times five per cent. Profit on an H-T-M sale goes to the Capital Reserve.
> 1 S: keys "12000 × 5 % = 600" · 2 N: "Limit = ₹600 cr · profit → P&L → Capital Reserve ✓" [F29]

N087 · Bucket two: Available for Sale, A-F-S. Keep or sell. Valued at market price every quarter, and the change goes to the A-F-S Reserve, not profit.
> 1 C: card "AFS: collect & sell + SPPI · quarterly MTM → AFS-Reserve (in CET1; no dividend from unrealised gain)" [F30]

N088 · Bucket three: F-V-T-P-L, Fair Value Through Profit and Loss. Everything else, like mutual funds and shares. Gains and losses go straight to profit.
> 1 C: card "FVTPL: residual (MFs, AIFs, InvITs, REITs, equity) · MTM → P&L · HFT sub-category = daily MTM" [F31]

N089 · Held for Trading, H-F-T, sits inside F-V-T-P-L as a small drawer, and is valued at market price every day.
> 1 B: underline "HFT inside FVTPL · daily MTM" [F31]

N089a · Three speeds: H-T-M at cost, A-F-S quarterly into a reserve, F-V-T-P-L into profit, H-F-T daily.
> 1 C: summary card "HTM cost · AFS quarterly → reserve · FVTPL → P&L · HFT daily"

N090 · Can banks shift bonds between buckets every April? No. Moving needs Board approval plus prior Reserve Bank approval, and it is rare.
> 1 C: trap card "'Annual April shifting allowed' ✗ · Rare, needs Board + prior RBI DoS approval ✓" [F32]

N091 · Two recent updates. First, InvITs and REITs, trusts that own roads or offices: unquoted units go at declared net asset value, else one rupee.
> 1 C: card "InvIT / REIT units: unquoted = declared NAV · no NAV = ₹1" [F33] · then 1 B: box "₹1" [F33]

N093 · Second, and very likely in the exam: from eighteen May twenty twenty-six, the Investment Fluctuation Reserve is discontinued for commercial banks and Local Area Banks.
> 1 C: trap card "'Commercial banks must hold 2% IFR' ✗ · IFR discontinued w.e.f. 18 May 2026 ✓" [F34]

N093a · I-F-R was a cushion banks built from profits, against falls in bond prices.
> 1 N: "IFR = reserve against fall in investment value (old rule for commercial banks)" [F34]

N094 · Existing I-F-R balances move straight to the Statutory Reserve, the General Reserve, or the Profit and Loss balance.
> 1 N: "IFR balance → below the line to Statutory / General Reserve or P&L" [F34]

N094a · They do not pass through this year's profit; accountants call that below the line.
> 1 B: line drawn under "Profit for the year"; arrow goes below it [F34]

N095 · Small Finance, Payments, Co-operative and Regional Rural Banks still keep it.
> 1 N: "IFR kept by: SFBs, PBs, UCBs, RCBs, RRBs (balance-sheet dates)" [F34]

N096 · Check yourself. One: where do the quarterly valuation changes on A-F-S bonds go?
> 1 S: pause card "1. AFS quarterly MTM goes to ?" · H: 3 s

N097 · To the A-F-S Reserve. Two, a date question: does a commercial bank create I-F-R on thirty-one December twenty twenty-six?
> 1 N: "AFS-Reserve ✓" [F30] · 2 S: pause card "2. Commercial bank IFR on 31 Dec 2026?" · H: 3 s

N098 · No, it was discontinued from eighteen May twenty twenty-six. [seriously] So: no twenty-five per cent H-T-M cap, and no I-F-R for commercial banks.
> 1 N: "No — discontinued 18 May 2026 ✓" [F34] · 2 S: ch 4 dims to corner card

## Close

N099 · Mixed check. Forex breaks its overnight limit; one ordinary broker gets eight per cent, no reason recorded; a dealer confirms his own deal.
> 1 S: mixed case card "1. Forex: overnight breach · 2. Bonds: 8 % via 1 non-PD broker, no reason recorded · 3. Dealer confirms own deal" · H: 5 s

N100 · All three are control failures: the overnight limit, the broker cap without recorded reasons, and Back Office independence.
> 1 N: "All 3 are control failures ✓" [F3, F7, F11]

N101 · Name the six twigs of the Risk Control branch before they light up.
> 1 S: Mind Map C branch 8 blank (6 empty twigs) · H: 10 s

N102 · Reasons, control types, limits, market versus credit risk, capital, and classification.
> 1 M: all 6 twigs light up: "reasons · control types · limits · market vs credit · capital · classification"

N104 · Homework: Meera's new book has a B-P-V of three lakh and a stop-loss of one crore fifty lakh. Basis points to the trigger?
> 1 C: homework card "BPV ₹3,00,000 · stop-loss ₹1.50 cr → bps to trigger?"

N105 · And a question for next class: an exporter and our bank worry about the same rupee, from opposite sides. How can both lock today's rate?
> 1 S: preview card "Next class: exporter & bank, same rupee, opposite sides → how do both lock today's rate?"

N106 · [warmly] And that's the fence around the desk, built and watched. Let it settle tonight; next class, the bank starts using derivatives.
> 1 S: full Mind Map C branch 8 glows; fade out
