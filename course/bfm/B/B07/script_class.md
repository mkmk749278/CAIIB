# B07 · "The risk in the bank's own bonds: market-risk capital" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B1.md`, all fixes applied. **LOCKED (craft).**
* Past-question lines: 2026-12-23, Gemini pqB8 (PR #222) rewritten into the class voice and checked by Claude (facts in RBI text or the fact sheet, sums worked twice). **LOCKED.**

- **c1 (2026-12-14)**: first full script, written by Claude from the fact sheet, with the past-question pass built in
  (four past-exam mentions, a case just before the round, a past-exam round of eight). Module B batch 5.
- **LOCKED c1.1 (2026-12-14)**: `_batches/review_B5.md` (1 H / 5 M / 14 L) fixed: H1 the C-V-A charge exists today
  inside counterparty credit risk and moves to its own Directions in 2027 (N072a); M1 F-V-T-P-L with the H-F-T drawer
  (N006–N007); M2 duration and the open position from JAIIB / the treasury module later, shorthand explained (N033,
  N060, N066); M3 the 100 % weight vs × 1.1 × 12.5 (N064a); M4 round Q1 now the recalled approach question; M5 new
  homework opener, round opener and goodbye; L1–L12 applied (L13 NOOPL voice note in STATUS).

- **Syllabus**: B3.9; D2.2 (market part); C5.2 (the duration-method sums; C07b recalls the skeleton). **Facts**:
  `research/bfm/facts/B3.9-D2.2_B07.md`; rows cited as [F12]. B05 / B06 facts as [B05 F#] / [B06 F#].
- **Rule version (opening card)**: "RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025,
  Chapter IV Section D (as updated 7 Oct 2026) · Market Risk Directions 2026, C-V-A Directions 2026 and the Tenth
  Amendment's forex rule (from 1 Apr 2027, issued, coming) · as at 31 December 2026".
- **Method**: `research/pedagogy/teaching_method.md`: one picture (a shelf of fifteen boxes, the time bands, in three
  coloured zones; long bonds as blue blocks, short positions as red blocks; a pair of scissors cutting a "disallowed"
  slice off every match); answer before and after every idea; four chapters with a recall opener and a check; a case
  just before the round; past-exam round; map from memory; "you can now".
- **Money**: rupees in crore, illustrative and labelled so. Ladder figures are already "price sensitivities" (duration
  × yield change × value), in crore.
- **Calculator**: the IIBF-allowed basic calculator (+ − × ÷ % √). Key presses spoken and shown, one operation at a time.
- **Holds**: as "H: n s". Pause questions at least 3 s; calculator tries 15–30 s; chapter ends 1 s.
- **Say it right**: numbers in words; acronyms hyphenated here (say_it_right writes them plain).
- **Greeting and goodbye** (checked against `course/bfm/greetings.md`): "Hello, everyone. Last class we weighed a
  customer; today we weigh the bank itself, sitting at its own trading desk." / "And there's the bank's own desk, priced
  in capital, band by band. Keep that three-year average handy; next class it tells us what a slip by people or systems
  costs."
- **Picture**: the shelf of fifteen time-band boxes in three zones (zone 1 green, zone 2 amber, zone 3 blue); blocks
  for long and short sensitivities; scissors for disallowances; a currency board for forex; a share certificate for
  equity; a funnel "× scalar → × 12.5 → R-W-A". The Module B map's branch 4 "Capital sums" adds "market RWA".
- **Music bed**: low under the warm-up; out for the sums, the case and the round.
- **Past-exam mentions (4)**: "Standardised Duration Approach" (Dec 2023, N013); vertical disallowance described (Dec
  2024, N040); horizontal disallowance case (Jun 2023, N049); the open-position limit's capital charge (Dec 2026, N066).

---

## Warm-up

N001 · At four in the afternoon, bond yields jump twenty basis points, and a portfolio of Government of India securities sitting on your bank's trading desk drops in value before the closing bell, even though the Government will never default.
> 1 S: notebook page opens; the rule-version card · 2 S: a trading desk with two screens, a bond price ticking · 3 N: "Module B · class 8"

N002 · That brings us straight back to last class's puzzle. A hundred crore of Government of India bonds held for trading carry zero credit risk weight. Does zero credit risk mean they need no capital at all?
> 1 S: homework card "₹100 cr Government bonds · held for trading · credit RW 0 % → no capital?" · H: 4 s

N003 · No. The Government will not default, that part is true. Yet when interest rates rise, bond prices fall, and the bank loses money without anyone defaulting. That price-move loss is market risk, and RBI requires capital against it.
> 1 S: a see-saw "rates ↑ · price ↓" · 2 S: answer box "credit risk 0 · market risk: yes → capital" [F1, F2]

N004 · Today we work out how much. By the end of class, you will turn a bank's bonds, shares, and currency positions into market-risk risk-weighted assets, RWA, ready to sit in the same capital jar as loans.
> 1 C: goal card "bonds: specific + general · shares · currency · → R-W-A" · 2 S: an empty shelf of fifteen boxes appears, unlabelled

## Chapter 1 · What gets charged, and how

N005 · Market risk is the risk of losing money because market prices move: interest rates, share prices, or exchange rates.
> 1 C: card "market risk = loss from moving market prices · rates · shares · currencies" [F1]

N006 · Not every bond a bank owns carries this charge. Under RBI's investment rules, a bank sorts its securities into three buckets: held to maturity, HTM; available for sale, AFS; and fair value through profit and loss, FVTPL, meaning investments whose market price swings flow straight into profit and loss. Inside that third bucket sits a drawer called held for trading, HFT, for securities bought to sell soon at a profit. Which of those sits in the trading book?
> 1 S: three trays "H-T-M · A-F-S · F-V-T-P-L", an H-F-T drawer inside the third · H: 4 s

N007 · Only held for trading. Since April twenty twenty-four, the trading book means HFT and nothing else. HTM, AFS, and the non-trading part of FVTPL all sit in the banking book and carry credit-risk capital, just like the loans we weighed last class.
> 1 S: H-F-T tray glows, labelled "trading book" · 2 C: card "trading book = H-F-T only (since 1 Apr 2024) · H-T-M, A-F-S → banking book → credit risk" [F3] · 3 C: trap card "trading book = H-F-T + A-F-S ✗ (old rule)"

N008 · Now separate what gets charged where. Interest-rate instruments, mainly bonds, and equities are charged for market risk only in the trading book. Foreign exchange and gold, however, are charged across the whole bank, banking book and trading book alike, because an open currency position anywhere in the bank can lose money overnight.
> 1 C: card "bonds and shares → trading book only · forex and gold → the whole bank" [F2] · 2 B: circle "the whole bank"

N009 · So RBI tracks three market-risk classes: interest rate, equity, and foreign exchange with gold tucked inside it.
> 1 S: three bins "interest rate · equity · forex + gold" [F6]

N010 · Notice how often the bank must meet this charge: not just once a quarter, but at the close of every business day, with trading positions marked to market every single day.
> 1 C: card "capital met at close of each business day · trading book marked to market daily" [F4]

N011 · One sharp edge case. Suppose a bond has matured and the issuer has not paid. Does it still carry a market-risk charge?
> 1 S: a bond stamped "matured · unpaid" · H: 4 s

N012 · No. Once a bond matures, there is no market price left to move, only the question of whether the issuer pays. So it carries credit-risk capital only, and after ninety days unpaid it is weighted like a non-performing asset, an NPA.
> 1 C: card "matured, unpaid → credit risk only · after 90 days → weighted like an N-P-A" [F5]

N013 · For this charge, RBI prescribes the standardised approach, using the duration method for interest rates. Put together, it is called the standardised duration approach. That exact name came up in December twenty twenty-three and keeps reappearing in exam recalls.
> 1 C: card "India: standardised approach · interest rates by the duration method → 'standardised duration approach'" [F7] · 2 C: past-exam tag "Dec 2023 · RBI's approach for market risk → standardised duration"

N014 · Basel also permits banks to use internal models, and a second Basel method called the maturity method. In India, neither is used for Pillar One market-risk capital.
> 1 C: trap card "internal models ✗ · maturity method ✗ · India: standardised duration" [F7]

N015 · One outdated name to cross off. Basel's nineteen ninety-six market-risk amendment created a special Tier Three capital usable only for market risk. Basel Three abolished it. Today, market risk is met from the same capital stack as credit risk.
> 1 C: card "Tier 3 (market risk only, 1996) → abolished by Basel III · today: C-E-T 1, A-T 1, Tier 2" [F34] · 2 C: trap card "Tier 3 for market risk today ✗"

N016 · Quick scope check before we price bonds. A bank's foreign currency position sits in its banking book, not its trading book. Is it charged for market risk?
> 1 S: question card "forex position in the banking book · charged?" · H: 4 s

N017 · Yes, because foreign exchange and gold are charged across the entire bank. And an AFS bond?
> 1 S: answer "✓ yes" · H: 4 s

N018 · No market-risk charge, because AFS sits in the banking book under credit risk. Keep one plain rule in your pocket: bonds and shares only if held for trading; forex and gold across the whole bank, every evening, by the standardised duration approach.
> 1 S: answer "✓ credit risk only" · 2 M: lesson-map node 1 "what's charged: H-F-T bonds and shares · forex and gold everywhere · daily · standardised duration" · H: 1 s

## Chapter 2 · Who issued the bond? The specific risk charge

N019 · Now open the interest-rate shelf for those held-for-trading bonds. For every bond, RBI separates two distinct risks: first, whether this specific issuer could run into trouble, which is specific risk; second, how much the bond moves if general interest rates shift for everyone, which is general market risk. You calculate both charges and add them together.
> 1 S: three trays, labels hidden · H: 3 s

N021 · Start with specific risk, which works like a compact credit weight set by who issued the bond and how much life it has left. Central and State Government securities carry zero percent.
> 1 S: a tag "Central and State Government securities · 0 %" [F10]

N022 · Notice you only need one three-step ladder by remaining life for good issuers. A bond that a State Government only guarantees takes zero point two eight percent up to six months, one point one three percent from six months to two years, and one point eight percent over two years.
> 1 S: a three-step ladder "≤ 6 months 0.28 % · 6–24 months 1.13 % · > 24 months 1.80 %" [F10]

N023 · Investment-grade corporate bonds, rated triple A down to triple B, follow that same three-step ladder. Below that, double B and lower carry thirteen and a half percent, and unrated bonds carry nine percent.
> 1 C: card "company bonds AAA–BBB: same three steps (0.28 · 1.14 · 1.80, Table 32; sovereign tables 1.13) · BB and below 13.5 % · unrated 9 %" [F11]

N024 · Add one quick line for foreign sovereigns and bad-loan paper: foreign governments rated triple A or double A take zero, double B to single B take nine percent, and below B or unrated take thirteen and a half percent. Security receipts, the paper an asset reconstruction company issues when it buys bad loans from a bank, also carry thirteen and a half percent.
> 1 C: card "foreign governments: AAA–AA 0 · A–BBB three steps · BB–B 9 · below B / unrated 13.5 · security receipts 13.5 %" [F10, F13]

N025 · Your turn on the calculator, and feel free to Try it on the calculator; stop the video if you need longer. The trading desk holds fifty crore of a State-guaranteed bond with three years left. What is its specific risk charge?
> 1 S: try card "₹50 cr · State-guaranteed · 3 years left · specific charge?" · H: 10 s

N026 · Check your figure. Three years is over two years, so the rate is one point eight percent. Fifty times zero point zero one eight gives zero point nine crore, or ninety lakh.
> 1 S: the calculator "50 × 1.8 % = 0.9" · 2 S: answer box "₹0.9 cr" [F10]

N027 · A few interest-rate derivatives carry no specific risk charge at all: interest-rate swaps, forward rate agreements, forex forwards, and general interest-rate futures, because no single bond issuer stands behind them. The one exception is a future on a specific bond, where that bond's issuer still matters.
> 1 C: card "no specific charge: swaps · F-R-As · forex forwards · rate futures · except futures on a bond or bond index" [F12]

N028 · One Indian market rule to note: banks in India cannot sell short, meaning selling a security they do not own, except in derivatives and Central Government securities. So almost every short position you meet comes from those two.
> 1 C: card "short positions: only derivatives and Central Government securities" [F9]

N029 · Quick check on specific risk. An unrated corporate bond in the trading book: what specific charge?
> 1 S: question card · H: 4 s

N030 · Nine percent. And a Central Government bond?
> 1 S: answer "✓ 9 %" · H: 4 s

N031 · Zero, because the sovereign issuer is not in doubt. Picture specific risk in one line: it prices the issuer; Government zero, good bonds in three life steps, unrated nine, weakest and security receipts thirteen and a half.
> 1 S: answer "✓ 0 %" · 2 M: lesson-map node 2 "specific risk: by issuer and remaining life · Govt 0 · 0.28 / 1.13 / 1.80 · unrated 9 · BB and below 13.5" · H: 1 s

## Chapter 3 · When rates move: the duration method

N032 · Now move to the second question for those same Government bonds: general market risk, the price swing when interest rates move across the economy.
> 1 S: the ₹100 cr Government bond card · H: 3 s

N033 · A brief reminder from your JAIIB days: modified duration tells you roughly what percent a bond's price falls when its yield rises by one percentage point. The treasury module builds duration in full; here we simply plug it in.
> 1 C: card "modified duration ≈ % price fall for a 1 percentage point rise in yield" (JAIIB · C06 later) [F16]

N034 · RBI measures how much a bond would lose if yields rise by a prescribed shock. The bond's sensitivity charge is simply modified duration, times the assumed yield change, times the bond's market value.
> 1 C: formula card "general market risk charge = modified duration × assumed yield change × market value" [F17] · 2 B: underline "assumed yield change"

N034a · If the paper asks for the change in price as a percentage, put a minus sign in front of that same product. Yield up, price down.
> 1 C: "% price change = − modified duration × change in yield" [F17]

N035 · The assumed yield shock depends on how much life the bond has left. Up to one year, RBI assumes a full one percent yield move. From there it steps down gradually to zero point six percent for bonds with more than seven point three years left, because long-term yields swing less sharply than short-term rates and duration already magnifies length.
> 1 S: the shelf gets labels: fifteen boxes, yield changes "1.00 × 4 · 0.90 · 0.80 · 0.75 · 0.75 · 0.70 · 0.65 · 0.60 × 5" [F18]

N036 · Picture a shelf with fifteen time bands grouped into three zones. Zone one covers up to one year in four bands. Zone two covers one year to three point six years in three bands. Zone three covers everything longer in eight bands. Four plus three plus eight makes fifteen bands.
> 1 S: the zones colour in "zone 1 · up to 1 y · 4 bands" green, "zone 2 · 1–3.6 y · 3 bands" amber, "zone 3 · over 3.6 y · 8 bands" blue [F18] · 2 C: card "15 bands · 3 zones · 4 + 3 + 8"

N037 · Put our homework bond on that shelf. One hundred crore of a Government bond, five years left, modified duration four. Five years falls in the four-point-three to five-point-seven year band, where the assumed yield change is zero point seven percent. What is its general market risk charge?
> 1 S: try card "₹100 cr · 5 years left · modified duration 4 · band 4.3–5.7 y → 0.70" · H: 10 s

N038 · One hundred times four is four hundred. Multiply four hundred by zero point seven percent, zero point zero zero seven, and you get two point eight crore. A Government bond with zero credit risk and zero specific risk still needs two point eight crore of capital against rate moves.
> 1 S: the calculator "100 × 4 = 400 · 400 × 0.7 % = 2.8" · 2 S: answer box "₹2.8 cr" [F17, F18]

N039 · Every bond on the desk gets that rupee price-loss figure and drops into its band: bonds the bank owns are long positions that lose when rates rise, while short positions, such as a swap side that gains when rates rise, sit opposite them. Can a long and a short in the very same band cancel each other out completely?
> 1 S: blue and red blocks drop into the boxes · H: 4 s

N040 · Not completely. Two different bonds in the same band never move in lockstep, and that leftover mismatch is called basis risk. So RBI disallows a small slice of every match inside a band: five percent of the matched amount. That is the vertical disallowance, described as a small proportion of matched positions in each time band, the exact wording tested in December twenty twenty-four.
> 1 S: scissors cut a thin slice off the matched part in one box, labelled "5 %" · 2 C: card "vertical disallowance · 5 % of the matched amount in each band · basis risk" [F15, F16] · 3 C: past-exam tag "Dec 2024 · vertical disallowance = small part of matches in each band"

N041 · Matched simply means the smaller of the two sides. Suppose one band holds long sensitivities of four crore and short sensitivities of three crore. The matched amount is three crore. Five percent of three, three times zero point zero five, gives a vertical disallowance of zero point one five crore, leaving one crore of net long to carry forward.
> 1 S: the box "long 4 · short 3 → matched 3" · 2 S: the calculator "3 × 5 % = 0.15" · 3 S: answer box "vertical ₹0.15 cr · net long ₹1 cr carried" [F16, F20]

N042 · Watch one classic trap here. Basel's maturity method, which India does not use, charges ten percent for vertical disallowance. India's duration method charges five percent.
> 1 C: trap card "vertical disallowance 10 % ✗ (maturity method) · duration method 5 %" [F22]

N043 · Now the leftovers from each band try to offset sideways across different bands, which triggers the horizontal disallowance, because rates at different maturities do not move together either. Keep the rates in two pairs: within zone one is forty percent, while within zone two or zone three is thirty percent.
> 1 S: leftover blocks slide sideways inside a zone · 2 C: card "horizontal · within zone 1: 40 % · within zone 2: 30 % · within zone 3: 30 %" [F19]

N044 · Across zones, matching two neighbouring zones, one with two or two with three, carries forty percent. Matching the far ends, zone one against zone three, carries one hundred percent, meaning you get no capital relief at all for that offset.
> 1 C: card "between adjacent zones (1–2, 2–3): 40 % · between zones 1 and 3: 100 %" [F19] · 2 B: circle "100 %"

N045 · The sequence is fixed: first inside each band, the vertical; second inside each zone; third between neighbouring zones; fourth between zone one and zone three. Whatever remains unmatched at the end is the net position, charged in full.
> 1 S: four arrows "box → zone → neighbouring zones → zones 1 and 3 → net position" [F15, F20] · 2 C: trap card "horizontal before vertical ✗"

N046 · Carry our one crore of net long forward to see the whole chain in action. Suppose zone one finishes with net long one crore, zone two has net short zero point six crore, and zone three has net short zero point two crore. Zones one and two are neighbours at forty percent. What is their disallowance?
> 1 S: the shelf "zone 1 · net long 1.0 · zone 2 · net short 0.6 · zone 3 · net short 0.2" · H: 8 s

N047 · The smaller side is zero point six. Multiply zero point six by forty percent, zero point four, and you get zero point two four crore. Zone one still has zero point four crore of net long left.
> 1 S: the calculator "0.6 × 40 % = 0.24" · 2 S: answer box "zones 1–2: ₹0.24 cr · zone 1 left: long 0.4" [F19, F20]

N048 · Hold our tally for a second: we have zero point one five from inside the band and zero point two four from neighbouring zones one and two. Zones two and three are both short, so nothing matches between them. That leaves zone one's leftover zero point four of long against zone three's zero point two of short, the far ends at one hundred percent. What is the far-zone disallowance, and what is the final net position?
> 1 S: "zone 1 long 0.4 · zone 3 short 0.2" · H: 10 s

N049 · Matched is zero point two, and at one hundred percent the disallowance is zero point two crore. What stays unmatched, zero point two of long, is the net position charged in full: another zero point two crore. A horizontal disallowance case like this appeared in June twenty twenty-three.
> 1 S: the calculator "0.2 × 100 % = 0.2" · 2 S: answer box "zones 1–3: ₹0.2 cr · net position: ₹0.2 cr" [F19, F20] · 3 C: past-exam tag "Jun 2023 · horizontal disallowance case"

N050 · Add all four pieces together: vertical zero point one five, neighbouring zones zero point two four, far zones zero point two, and final net position zero point two. What is the total?
> 1 S: four blocks in a column "0.15 · 0.24 · 0.20 · 0.20" · H: 6 s

N051 · Zero point seven nine crore of general market risk. Notice how much the disallowances matter: the plain net position was only zero point two crore, yet the full charge is nearly four times that.
> 1 S: the calculator "0.15 + 0.24 = 0.39 · 0.39 + 0.2 = 0.59 · 0.59 + 0.2 = 0.79" · 2 S: answer box "general market risk ₹0.79 cr" [F15] · 3 N: "the four parts: net position · vertical · horizontal · options"

N052 · That covers three of the four components RBI lists for general market risk: net position, vertical disallowance, and horizontal disallowance. The fourth is a separate charge for options whenever a bank holds them. And each currency gets its own maturity ladder, with no offsetting across different currencies.
> 1 C: card "four parts: net position · vertical · horizontal · options · one shelf per currency, no offset across currencies" [F15, F21]

N053 · Quick practice inside one zone. Inside zone three, one band has a net long of zero point five crore and another has a net short of zero point three crore. What is the within-zone disallowance?
> 1 S: question card "zone 3 · long 0.5 · short 0.3 · within-zone?" · H: 8 s

N054 · Matched is zero point three, and inside zone three the rate is thirty percent: zero point three times zero point three gives zero point zero nine crore. And which disallowance always runs first, vertical or horizontal?
> 1 S: answer "✓ 0.3 × 30 % = 0.09" · H: 4 s

N055 · Vertical, inside each band, always runs first. Say the rate-risk rule once out loud: duration times yield move times value into fifteen bands and three zones; five inside a band, forty and thirty inside zones, forty across neighbours, one hundred across far ends.
> 1 S: answer "✓ vertical first" · 2 M: lesson-map node 3 "general market risk: duration × yield change × value · 15 bands, 3 zones · vertical 5 % · horizontal 40 / 30 / 30, 40, 100 % · net position" · H: 1 s

## Chapter 4 · Shares, currencies, and turning it all into R-W-A

N056 · Now move from bonds to the other two market-risk shelves: listed shares and foreign exchange.
> 1 S: the shelf, zones 1 and 3 glowing · H: 3 s

N057 · Listed shares held for trading carry two charges, both on the gross holding: eleven point two five percent for specific risk on the company, plus nine percent for general market risk on the stock market. Add them together and you get twenty point two five percent.
> 1 C: card "equity in the trading book · specific 11.25 % (or the rating-based figure if higher) + general 9 % · on gross positions · = 20.25 % · bank and financial-entity equity: Tables 37–38" [F24] · 2 S: a share certificate with two tags

N058 · Take forty crore of listed shares in the trading book. Forty times eleven point two five percent, zero point one one two five, is four point five crore. Forty times nine percent, zero point zero nine, is three point six crore. Together that is eight point one crore.
> 1 S: the calculator "40 × 11.25 % = 4.5 · 40 × 9 % = 3.6 · 4.5 + 3.6 = 8.1" · 2 S: answer box "equity charge ₹8.1 cr" [F24]

N059 · Keep clear which shares sit here: listed shares held for trading. Shares in the bank's own subsidiaries, associates, and joint ventures, along with unlisted shares, belong in the banking book under credit risk.
> 1 C: card "listed H-F-T shares → market risk · subsidiaries, associates, J-Vs, unlisted → banking book" [F25]

N060 · Now foreign exchange and gold. The net open position is what the bank is left holding in each foreign currency at day's end, bought minus sold, which the treasury module builds in full. The Board sets a ceiling on how much can stay open overnight, called the net overnight open position limit.
> 1 S: a currency board "USD · EUR · GBP · JPY" with long and short arrows · 2 C: card "net open position = what's left in each currency at day end, bought − sold · N-O-O-P-L = the Board's overnight limit" (C01b later) [F26]

N061 · Under today's rule, foreign exchange and gold open positions carry a hundred percent risk weight, meaning a nine percent capital charge. And RBI applies that nine percent to the limit or the actual open position, whichever is higher.
> 1 C: rule card "forex and gold open positions · 100 % risk weight · 9 % of the limit or the actual, whichever is higher" [F26] · 2 B: box "whichever is higher"

N062 · RBI charges on the limit even when today's actual position is smaller because tomorrow morning the dealers are free to use the full limit, so capital must already sit behind what the bank is allowed to risk.
> 1 N: "capital for what the bank may hold, not only what it holds tonight" [F26]

N063 · Try one quick figure. A bank's overnight limit is eighty crore, and its actual open position at the close is fifty crore. What is the forex capital charge before scaling?
> 1 S: try card "N-O-O-P-L ₹80 cr · actual ₹50 cr · charge?" · H: 6 s

N064 · The higher of eighty and fifty is eighty. Eighty times nine percent, zero point zero nine, gives seven point two crore.
> 1 S: the calculator "80 × 9 % = 7.2" · 2 S: answer box "₹7.2 cr" [F26]

N064a · If an exam question asks for the risk weight on forex open positions, answer one hundred percent, since nine percent capital corresponds to a hundred percent weight. If it asks for market-risk RWA, we run that nine percent charge through the two conversion steps coming up next.
> 1 C: card "risk weight on the open position → 100 % · capital → 9 % of the higher · R-W-A → charge × 1.1 × 12.5" [F26, F28, F29]

N065 · Remember also that this forex charge sits on top of credit-risk capital on the same currency deals: credit risk covers the counterparty defaulting, while market risk covers the exchange rate moving.
> 1 C: card "forex charge is in addition to credit-risk capital on the same deals" [F26]

N066 · Just recognise one future change without mixing it into today's sums: from April twenty twenty-seven, forex capital will shift to nine percent of the actual open position only, using the shorthand method of the larger of total net longs or total net shorts plus gold, excluding permanent overseas capital. For exams on rules up to December twenty twenty-six, use the higher of limit and actual, which came up in December twenty twenty-six.
> 1 C: card "issued, coming 1 Apr 2027: 9 % of the actual net open position (shorthand) · structural positions may be excluded · exams on rules to 31 Dec 2026 → higher of limit and actual" [F27] · 2 C: past-exam tag "Dec 2026 · N-O-O-P-L: risk weight and capital charge"

N067 · Now turn all three capital charges into market-risk RWA in two steps. First, RBI scales each class up using transition scaling factors in place since April twenty twenty-four: multiply the interest-rate charge by one point two, equity by two, and forex by one point one.
> 1 C: formula card "market-risk charge = 1.2 × interest rate + 2.0 × equity + 1.1 × forex (since 1 Apr 2024)" [F29] · 2 S: three funnels with "× 1.2 · × 2.0 · × 1.1"

N068 · Second, multiply that scaled total by twelve point five to get market-risk RWA. Twelve point five is simply one divided by Basel's eight percent minimum, converting a capital charge into an RWA number you can add straight to credit RWA.
> 1 C: formula card "market R-W-A = charge × 12.5" [F28, F30] · 2 S: the funnel ends in a jar labelled "R-W-A"

N069 · Watch out for older study notes that divide by nine percent, using eleven point one one. That was RBI's old Basel One rule. Today's RBI text specifies twelve point five, so if both appear in options, choose twelve point five.
> 1 C: trap card "× 100/9 = 11.11 → old Basel I rule ✗ · today × 12.5" [F30]

N070 · Run one scaling sum on your calculator. Interest-rate charge one crore, equity charge half a crore, forex charge two crore. What is the market-risk RWA?
> 1 S: try card "interest rate ₹1 cr · equity ₹0.5 cr · forex ₹2 cr · R-W-A?" · H: 12 s

N071 · Scale each piece first: one times one point two is one point two; zero point five times two is one; two times one point one is two point two. Add them: one point two plus one plus two point two equals four point four crore. Multiply four point four by twelve point five, and you get fifty-five crore of market-risk RWA.
> 1 S: the calculator "1 × 1.2 = 1.2 · 0.5 × 2 = 1 · 2 × 1.1 = 2.2 · 1.2 + 1 = 2.2 · 2.2 + 2.2 = 4.4 · 4.4 × 12.5 = 55" · 2 S: answer box "charge ₹4.4 cr · R-W-A ₹55 cr" [F28, F29]

N072 · Do not memorise this next footnote for today's calculations, just recognise the direction if a current-affairs question mentions it. From April twenty twenty-seven, RBI's September twenty twenty-six Market Risk Directions introduce the simplified standardised approach, raising scaling factors to one point three, three point five, and one point two, and aligning specific risk rates to Basel's figures like zero point two five instead of zero point two eight, while keeping the duration ladder.
> 1 C: card "issued, coming 1 Apr 2027: simplified standardised approach · scalars 1.3 / 3.5 / 1.2 · specific risk at Basel figures (0.25 / 1.00 / 1.60 · 8 · 12) · duration ladder kept" [F32] · 2 C: trap card "new scalars as today's ✗"

N072a · At that same April twenty twenty-seven date, credit valuation adjustment risk, CVA, the drop in a derivative's value when the other side's credit weakens, moves out of counterparty credit risk into its own separate Directions under a basic approach. Park both April twenty twenty-seven notes aside: for exams up to December twenty twenty-six, answer strictly from today's rules.
> 1 C: card "C-V-A charge: today inside counterparty credit risk (CA25 para 85(3)) → from 1 Apr 2027 its own Directions, basic approach (BA-CVA) · exams on rules to 31 Dec 2026 → today's" [F33]

N073 · Quick recap before our full trading-desk case. What is the combined capital charge on listed shares held for trading?
> 1 S: question card · H: 4 s

N074 · Twenty point two five percent, eleven point two five specific plus nine general. And forex is nine percent of what?
> 1 S: answer "✓ 11.25 + 9 = 20.25 %" · H: 4 s

N075 · The higher of the limit and the actual open position. Put shares, forex, and RWA on one mental index card: shares twenty point two five percent; forex nine percent on the higher of limit or actual; scale by one point two, two, and one point one, then multiply by twelve point five.
> 1 S: answer "✓ the higher of limit and actual" · 2 M: lesson-map node 4 "equity 20.25 % · forex 9 % of the higher · × 1.2 / 2.0 / 1.1 · × 12.5 → R-W-A" · H: 1 s

## A trading-desk case

N076 · Now price one complete bank trading desk at the close of a business day. Bonds have a specific risk charge of zero point five crore and a general market risk charge of two crore. Listed shares held for trading are twenty crore. Forex has a Board limit of one hundred crore and an actual open position of sixty crore. Let us work it in three steps.
> 1 C: case card "one bank's desk (illustrative) · bonds: specific ₹0.5 cr, general ₹2 cr · listed H-F-T shares ₹20 cr · N-O-O-P-L ₹100 cr, actual ₹60 cr" · H: 1 s

N077 · Step one: work out the three raw charges before scaling. Bonds: zero point five plus two. Shares: twenty crore at twenty point two five percent. Forex: limit one hundred against actual sixty, at nine percent. Take your time.
> 1 S: step card "1 · interest rate · equity · forex" · H: 15 s

N078 · Bonds: zero point five plus two equals two point five crore. Shares: twenty times twenty point two five percent, zero point two zero two five, gives four point zero five crore. Forex: the higher of one hundred and sixty is one hundred, and one hundred times nine percent is nine crore.
> 1 S: the calculator "0.5 + 2 = 2.5 · 20 × 20.25 % = 4.05 · 100 × 9 % = 9" · 2 S: answer box "2.5 · 4.05 · 9" [F8, F24, F26]

N079 · Step two: apply the three scaling factors, one point two, two, and one point one, and add them up.
> 1 S: step card "2 · × 1.2 · × 2.0 · × 1.1 · add" · H: 12 s

N080 · Bonds: two point five times one point two is three crore. Shares: four point zero five times two is eight point one crore. Forex: nine times one point one is nine point nine crore. Three plus eight point one plus nine point nine gives twenty-one crore.
> 1 S: the calculator "2.5 × 1.2 = 3 · 4.05 × 2 = 8.1 · 9 × 1.1 = 9.9 · 3 + 8.1 = 11.1 · 11.1 + 9.9 = 21" · 2 S: answer box "market-risk charge ₹21 cr" [F29]

N081 · Step three: convert that twenty-one crore scaled charge into market-risk RWA.
> 1 S: step card "3 · × 12.5" · H: 8 s

N082 · Twenty-one times twelve point five equals two hundred and sixty-two point five crore of market-risk RWA, ready to add straight into the bank's total RWA alongside loans.
> 1 S: the calculator "21 × 12.5 = 262.5" · 2 S: answer box "market R-W-A ₹262.5 cr" [F28]

N083 · Spot the two traps you avoided: charging forex on the sixty-crore actual instead of the higher hundred-crore limit, and multiplying by twelve point five before scaling.
> 1 C: trap card "forex on the actual when the limit is higher ✗ · skipping the scalars ✗"

N083a · One more desk, and this time only the ladder, because the paper has set the zones as a case. Vertical matching is done and cost zero point two seven crore. Here is what is left, in crore. Zone one: three and a half long, one and a half short. Zone two: one long, two point two short. Zone three: half long, one short.
> 1 C: three zone boxes "Z1 L 3.5 · S 1.5 | Z2 L 1.0 · S 2.2 | Z3 L 0.5 · S 1.0" · 2 S: tag "vertical done: 0.27" [F19, F20]

N083b · Start inside each zone. What does the matching cost, and what is left in each?
> 1 S: the three zone boxes, a pencil hovering · H: 25 s [F19]

N083c · Zone one matches one and a half at forty percent: zero point six, and two long is left. Zone two matches one at thirty percent: zero point three, and one point two short is left. Zone three matches half at thirty percent: zero point one five, and half short is left. Together, one point zero five.
> 1 C: keys "1.5 × 0.4 = 0.60 · 1 × 0.3 = 0.30 · 0.5 × 0.3 = 0.15 · total 1.05" · 2 S: left over "Z1 +2.0 · Z2 −1.2 · Z3 −0.5" [F19, F20]

N083d · Now go across the zones, neighbours first and the far ends last. What does that cost, and what is left at the end?
> 1 S: arrows Z1↔Z2, then Z1↔Z3 · H: 25 s [F19, F20]

N083e · Zone one is two long and zone two is one point two short, so one point two matches at forty percent: zero point four eight. Zone two is now empty. Zone one still has zero point eight long, and zone three takes half of a crore from it at one hundred percent: zero point five. Zero point three long is left, and it is charged in full.
> 1 C: keys "1.2 × 0.4 = 0.48 · 0.5 × 1 = 0.50 · left 0.8 − 0.5 = 0.30" [F19, F20]

N083f · You have every piece now. Add them up for the general market risk charge, then scale it and turn it into RWA.
> 1 S: the jar, empty; the pieces "0.27 · 1.05 · 0.48 · 0.50 · 0.30" · H: 20 s [F17]

N083g · The five pieces add to two point six crore. Scaled by one point two, that is three point one two. Times twelve point five: thirty-nine crore of RWA.
> 1 C: keys "0.27 + 1.05 + 0.48 + 0.50 + 0.30 = 2.60 · × 1.2 = 3.12 · × 12.5 = 39" · 2 B: box "₹39 cr RWA" [F19, F29, F28]

## Past-exam round

N084 · Now an eight-question exam round in recent paper style. Keep a rough count as we go. Question one: what is the exact name of the approach RBI prescribes for market-risk capital?
> 1 C: practice card "Past-exam round · 8" · 2 S: Q1 · H: 6 s

N085 · The standardised duration approach. Next, question two: under the duration method, what percentage of the matched position is the vertical disallowance?
> 1 S: ✓ Q1 "standardised duration approach" · 2 S: Q2 · H: 6 s

N086 · Five percent. Next, question three: a bond has fifteen years left to maturity. What is its assumed change in yield?
> 1 S: ✓ Q2 "5 %" · 2 S: Q3 · H: 6 s

N087 · Zero point six percent, which covers every band above seven point three years. Next, question four: how many time bands and how many zones sit in the duration maturity ladder?
> 1 S: ✓ Q3 "0.60" · 2 S: Q4 · H: 6 s

N088 · Fifteen time bands in three zones. Next, question five: what is the specific risk charge on security receipts held in the trading book?
> 1 S: ✓ Q4 "15 · 3" · 2 S: Q5 · H: 6 s

N089 · Thirteen and a half percent. Next, question six: a bank's total market-risk charge after scaling is eight crore. What is its market-risk RWA?
> 1 S: ✓ Q5 "13.5 %" · 2 S: Q6 · H: 8 s

N090 · One hundred crore, from eight times twelve point five. Next, question seven: the Board's forex limit is sixty crore, while the actual open position at close is seventy-five crore. What is the forex capital charge before scaling?
> 1 S: ✓ Q6 "8 × 12.5 = 100" · 2 S: Q7 "N-O-O-P-L ₹60 cr · actual ₹75 cr" · H: 8 s

N091 · Six point seven five crore: this time the actual seventy-five crore is higher, and seventy-five times zero point zero nine is six point seven five. Last one, question eight: which tier of capital was once allowed only for market risk and was abolished under Basel Three?
> 1 S: ✓ Q7 "75 × 9 % = 6.75" · 2 S: Q8 · H: 6 s

N092 · Tier Three capital. Check your tally; any slip shows exactly which shelf to glance back at, the scope, the duration ladder, or the scaling step.
> 1 S: ✓ Q8 "Tier 3" · 2 N: "missed a figure → the shelf · missed a sum → the case"

## The shelf from memory

N093 · Now the whole desk, from your memory first. Say each line before I say it. Scope: what is charged, and where?
> 1 M: the lesson-map skeleton, four empty nodes · H: 4 s

N094 · Bonds and shares only if held for trading; forex and gold across the whole bank, every evening, by the standardised duration approach. Second, issuer risk?
> 1 M: node 1 fills · H: 4 s

N095 · Specific risk is zero for Government, three life steps for good bonds, nine for unrated, and thirteen and a half for the weakest and security receipts. Third, rate risk?
> 1 M: node 2 fills · H: 4 s

N096 · Duration times yield move times value, into fifteen bands and three zones; five inside a band, forty and thirty inside zones, forty across neighbours, one hundred across the far ends, plus the net position in full. And fourth, shares, forex and the road to RWA?
> 1 M: node 3 fills · H: 4 s

N097 · Shares twenty point two five percent; forex nine percent on the higher of limit or actual; scale by one point two, two, and one point one, then multiply by twelve point five.
> 1 M: node 4 fills; the map glows once; the Module B map's branch 4 adds "market RWA"

## Close

N098 · That closes the puzzle from the start of class: even a zero-credit-risk Government bond on the trading desk carries real capital once rates can move against it.
> 1 C: "you can now" list "scope · specific risk · duration ladder and disallowances · equity and forex · scalars and × 12.5" (B3.9, D2.2)

N099 · One quick number to carry into next class. Suppose a bank's gross income, roughly its net interest income plus net other income, was three hundred crore, three hundred and sixty crore, and four hundred and twenty crore over the last three years. Work out the three-year average and keep it in mind.
> 1 S: homework card "gross income: ₹300 · ₹360 · ₹420 cr · average?" · 2 N: "answers next class"

N100 · Next class we open the third Pillar One bucket: not borrowers, not market prices, but operational risk from people, systems, and processes failing, and how RBI prices it into capital.
> 1 S: a third jar beside credit and market, empty, labelled "?"

N101 · That is the bank's entire trading desk weighed, band by band. Keep that three-year average handy; in the next OfficerOS class, it turns into capital.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2, 3, 4 and 5 lit
