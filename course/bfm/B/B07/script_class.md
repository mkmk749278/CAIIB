# B07 · "The risk in the bank's own bonds: market-risk capital" · CLASS EDITION (script c1, with cue sheet)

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

N001 · Hello, everyone. Last class we weighed a customer; today we weigh the bank itself, sitting at its own trading desk.
> 1 S: notebook page opens; the rule-version card · 2 S: a trading desk with two screens, a bond price ticking · 3 N: "Module B · class 8"

N002 · Last class ended on a puzzle. A hundred crore of Government of India bonds, held for trading, credit risk weight zero. So, no capital at all?
> 1 S: homework card "₹100 cr Government bonds · held for trading · credit RW 0 % → no capital?" · H: 5 s

N003 · No. The Government won't default, that's true. But if interest rates rise, the price of those bonds falls, and the bank loses money without anyone defaulting. That loss is market risk, and R-B-I wants capital for it.
> 1 S: a see-saw "rates ↑ · price ↓" · 2 S: answer box "credit risk 0 · market risk: yes → capital" [F1, F2]

N004 · Today we find out how much. By the end you'll turn a bank's bonds, shares and currency positions into risk-weighted assets, R-W-A, the same kind we built for loans last class.
> 1 C: goal card "bonds: specific + general · shares · currency · → R-W-A" · 2 S: an empty shelf of fifteen boxes appears, unlabelled

## Chapter 1 · What gets charged, and how

N005 · Market risk is the risk of losing money because market prices move: interest rates, share prices, exchange rates.
> 1 C: card "market risk = loss from moving market prices · rates · shares · currencies" [F1]

N006 · But not every bond the bank owns is charged for it. A bank sorts its investments into held to maturity, H-T-M; available for sale, A-F-S; and fair value through profit and loss, F-V-T-P-L. Inside that last group is a drawer called held for trading, H-F-T: the ones bought to sell soon at a profit. Which sits in the trading book?
> 1 S: three trays "H-T-M · A-F-S · F-V-T-P-L", an H-F-T drawer inside the third · H: 4 s

N007 · Only held for trading. Since April twenty twenty-four, the trading book means H-F-T and nothing else. H-T-M, A-F-S, and the rest of F-V-T-P-L are the banking book, and they carry credit-risk capital, the kind we did last class.
> 1 S: H-F-T tray glows, labelled "trading book" · 2 C: card "trading book = H-F-T only (since 1 Apr 2024) · H-T-M, A-F-S → banking book → credit risk" [F3] · 3 C: trap card "trading book = H-F-T + A-F-S ✗ (old rule)"

N008 · Now what exactly is charged. Interest-rate positions, mainly bonds, and shares: only in the trading book. But foreign exchange and gold: across the whole bank, banking book and trading book alike. A currency position anywhere in the bank can lose money overnight.
> 1 C: card "bonds and shares → trading book only · forex and gold → the whole bank" [F2] · 2 B: circle "the whole bank"

N009 · So three risk classes: interest rate, equity, and foreign exchange with gold inside it.
> 1 S: three bins "interest rate · equity · forex + gold" [F6]

N010 · How often must the bank hold this capital? Not once a quarter. At the close of every business day, with the trading book marked to its market price every day.
> 1 C: card "capital met at close of each business day · trading book marked to market daily" [F4]

N011 · One odd case. A bond has matured, and the issuer hasn't paid. Does it still carry a market-risk charge?
> 1 S: a bond stamped "matured · unpaid" · H: 4 s

N012 · No. There's no market price left to move; only the question of whether the issuer pays. So it carries credit-risk capital only, and after ninety days unpaid it is weighted like an N-P-A, a non-performing asset.
> 1 C: card "matured, unpaid → credit risk only · after 90 days → weighted like an N-P-A" [F5]

N013 · Now, which method does R-B-I use? The standardised approach, with the duration method for interest rates. Put together, it's called the standardised duration approach. That exact name was the answer in December twenty twenty-three, and it turns up again and again in recalls from that exam.
> 1 C: card "India: standardised approach · interest rates by the duration method → 'standardised duration approach'" [F7] · 2 C: past-exam tag "Dec 2023 · RBI's approach for market risk → standardised duration"

N014 · Basel also allows banks to use their own risk models for this, and a second Basel method, the maturity method. In India, neither is used for this charge.
> 1 C: trap card "internal models ✗ · maturity method ✗ · India: standardised duration" [F7]

N015 · And one old name to drop. Basel's market-risk amendment of nineteen ninety-six let banks use a special Tier Three capital, only for market risk. Basel Three abolished it. Market risk today is met from the same capital as everything else.
> 1 C: card "Tier 3 (market risk only, 1996) → abolished by Basel III · today: C-E-T 1, A-T 1, Tier 2" [F34] · 2 C: trap card "Tier 3 for market risk today ✗"

N016 · Before we move on. A bank's currency position sits in its banking book, not its trading book. Is it charged?
> 1 S: question card "forex position in the banking book · charged?" · H: 4 s

N017 · Yes: forex and gold are charged across the whole bank. And an A-F-S bond?
> 1 S: answer "✓ yes" · H: 3 s

N018 · No market-risk charge; it's banking book, so credit risk. That's the first shelf of the map.
> 1 S: answer "✓ credit risk only" · 2 M: lesson-map node 1 "what's charged: H-F-T bonds and shares · forex and gold everywhere · daily · standardised duration" · H: 1 s

## Chapter 2 · Who issued the bond? The specific risk charge

N019 · Quick one from the last chapter. Which bonds count for this charge?
> 1 S: three trays, labels hidden · H: 3 s

N020 · Held for trading only. Now, for each bond R-B-I asks two separate questions. One: can this issuer get into trouble? That's specific risk. Two: what if interest rates move for everyone? That's general market risk. Two charges, added together.
> 1 C: card "interest-rate charge = specific risk (the issuer) + general market risk (the rates)" [F8] · 2 S: a bond with two tags "issuer?" and "rates?"

N021 · Specific risk works like a small risk weight, set by who issued the bond and how long it has left to run. Central and State Government securities: zero.
> 1 S: a tag "Central and State Government securities · 0 %" [F10]

N022 · A bond that a State Government only guarantees: a ladder by remaining life. Up to six months, zero point two eight percent. Six months to two years, one point one three. Over two years, one point eight.
> 1 S: a three-step ladder "≤ 6 months 0.28 % · 6–24 months 1.13 % · > 24 months 1.80 %" [F10]

N023 · Company bonds rated triple A down to triple B use the same three steps. Double B and below: thirteen and a half percent. Unrated: nine.
> 1 C: card "company bonds AAA–BBB: same three steps (0.28 · 1.14 · 1.80, Table 32; sovereign tables 1.13) · BB and below 13.5 % · unrated 9 %" [F11]

N024 · Foreign governments go by rating: triple A and double A, zero; down at double B to single B, nine; below B or unrated, thirteen and a half. And security receipts, the paper an asset reconstruction company gives for bad loans it buys: thirteen and a half.
> 1 C: card "foreign governments: AAA–AA 0 · A–BBB three steps · BB–B 9 · below B / unrated 13.5 · security receipts 13.5 %" [F10, F13]

N025 · Your turn. The desk holds fifty crore of a State-guaranteed bond with three years left. Its specific risk charge?
> 1 S: try card "₹50 cr · State-guaranteed · 3 years left · specific charge?" · H: 15 s

N026 · Three years is over two years, so one point eight percent. Fifty times one point eight percent: zero point nine crore, ninety lakh.
> 1 S: the calculator "50 × 1.8 % = 0.9" · 2 S: answer box "₹0.9 cr" [F10]

N027 · Some positions carry no specific charge at all: interest rate swaps, forward rate agreements, forex forwards and interest rate futures. There's no issuer behind them. The exception: a future on a particular bond, because that bond's issuer matters.
> 1 C: card "no specific charge: swaps · F-R-As · forex forwards · rate futures · except futures on a bond or bond index" [F12]

N028 · One Indian rule here. A bank in India can't sell short, selling what it doesn't own, except in derivatives and Central Government securities. So most short positions you'll meet come from those two.
> 1 C: card "short positions: only derivatives and Central Government securities" [F9]

N029 · So, an unrated company bond in the trading book: its specific charge?
> 1 S: question card · H: 3 s

N030 · Nine percent. And a Central Government bond?
> 1 S: answer "✓ 9 %" · H: 3 s

N031 · Zero. The issuer is never in doubt. So specific risk is about the issuer; now the rates.
> 1 S: answer "✓ 0 %" · 2 M: lesson-map node 2 "specific risk: by issuer and remaining life · Govt 0 · 0.28 / 1.13 / 1.80 · unrated 9 · BB and below 13.5" · H: 1 s

## Chapter 3 · When rates move: the duration method

N032 · Back to the homework bonds. Their specific charge?
> 1 S: the ₹100 cr Government bond card · H: 3 s

N033 · Zero, they're Government bonds. But their price still swings with rates, and that's what this chapter charges. A quick reminder from your J-A-I-I-B days: modified duration tells you roughly what percent a bond's price falls when its yield rises by one percentage point. The treasury module works it out in full.
> 1 C: card "modified duration ≈ % price fall for a 1 percentage point rise in yield" (JAIIB · C06 later) [F16]

N034 · So R-B-I asks: if yields rise by an assumed amount, how much would this bond lose? As a percentage, the price change is minus the modified duration times the yield change; the minus says price falls when yield rises. Times the bond's market value, that's the rupee charge.
> 1 C: formula card "% price change = − modified duration × Δ yield · charge = M-D × Δ yield × market value" [F17] · 2 B: underline "assumed yield change"

N035 · How big is the assumed change? It depends on the bond's remaining life. Up to one year: one percent. Then it falls step by step to zero point six percent for bonds with more than seven point three years left. Long yields don't swing as wildly as short ones, and duration already counts the length.
> 1 S: the shelf gets labels: fifteen boxes, yield changes "1.00 × 4 · 0.90 · 0.80 · 0.75 · 0.75 · 0.70 · 0.65 · 0.60 × 5" [F18]

N036 · The shelf has fifteen boxes, the time bands, in three zones. Zone one: up to one year, four boxes. Zone two: one year to three point six years, three boxes. Zone three: everything longer, eight boxes.
> 1 S: the zones colour in "zone 1 · up to 1 y · 4 bands" green, "zone 2 · 1–3.6 y · 3 bands" amber, "zone 3 · over 3.6 y · 8 bands" blue [F18] · 2 C: card "15 bands · 3 zones · 4 + 3 + 8"

N037 · Now put one bond on the shelf. A hundred crore of a Government bond, five years left, modified duration four. Five years sits in the four-point-three to five-point-seven band, where the assumed change is zero point seven. Its general market risk charge?
> 1 S: try card "₹100 cr · 5 years left · modified duration 4 · band 4.3–5.7 y → 0.70" · H: 20 s

N038 · A hundred times four, four hundred. Four hundred times zero point seven percent: two point eight crore. A bond with zero credit risk and zero specific risk still needs two point eight crore against rates.
> 1 S: the calculator "100 × 4 = 400 · 400 × 0.7 % = 2.8" · 2 S: answer box "₹2.8 cr" [F17, F18]

N039 · Every bond gets a number like that, its sensitivity, and goes into its box. Bonds the bank owns are long, blue. Short positions, say from a swap, are red. Now, can a long in one box simply cancel a short in the same box?
> 1 S: blue and red blocks drop into the boxes · H: 4 s

N040 · Not fully. Two different bonds in the same box don't move exactly together; that leftover risk is called basis risk. So R-B-I disallows a small part of every match: five percent of the matched amount in each band. This is the vertical disallowance, "a small proportion of the matched positions in each time band", the very wording asked in December twenty twenty-four.
> 1 S: scissors cut a thin slice off the matched part in one box, labelled "5 %" · 2 C: card "vertical disallowance · 5 % of the matched amount in each band · basis risk" [F15, F16] · 3 C: past-exam tag "Dec 2024 · vertical disallowance = small part of matches in each band"

N041 · Matched means the smaller side. In one box, long sensitivities of four crore and short ones of three crore. Matched: three. Vertical disallowance: three times five percent, zero point one five crore. And one crore of long is left over to carry on.
> 1 S: the box "long 4 · short 3 → matched 3" · 2 S: the calculator "3 × 5 % = 0.15" · 3 S: answer box "vertical ₹0.15 cr · net long ₹1 cr carried" [F16, F20]

N042 · Careful with one figure. Basel's other method, the maturity method, used ten percent here. Our duration method uses five.
> 1 C: trap card "vertical disallowance 10 % ✗ (maturity method) · duration method 5 %" [F22]

N043 · Now the leftovers from each box move sideways, and that's the horizontal disallowance. Rates at different maturities don't move together either, so offsetting across boxes costs more. Within zone one: forty percent of the match. Within zone two or three: thirty.
> 1 S: leftover blocks slide sideways inside a zone · 2 C: card "horizontal · within zone 1: 40 % · within zone 2: 30 % · within zone 3: 30 %" [F19]

N044 · Between two neighbouring zones, one and two, or two and three: forty percent. And between zone one and zone three, the far ends: a hundred percent. No credit at all for that match.
> 1 C: card "between adjacent zones (1–2, 2–3): 40 % · between zones 1 and 3: 100 %" [F19] · 2 B: circle "100 %"

N045 · The order matters: first inside each box, the vertical; then inside each zone; then between neighbouring zones; then between zone one and zone three. Whatever is still left at the end is the net position, and that is charged in full.
> 1 S: four arrows "box → zone → neighbouring zones → zones 1 and 3 → net position" [F15, F20] · 2 C: trap card "horizontal before vertical ✗"

N046 · Let's carry our one crore of long forward. Say nothing else sits in zone one, so the zone ends with that net long of one crore. Zone two has a net short of zero point six. Zone three, a net short of zero point two. Zones one and two are neighbours. Their disallowance?
> 1 S: the shelf "zone 1 · net long 1.0 · zone 2 · net short 0.6 · zone 3 · net short 0.2" · H: 15 s

N047 · Matched: zero point six. Times forty percent: zero point two four crore. Zone one still has zero point four of long.
> 1 S: the calculator "0.6 × 40 % = 0.24" · 2 S: answer box "zones 1–2: ₹0.24 cr · zone 1 left: long 0.4" [F19, F20]

N048 · Zones two and three are both short, so nothing to match there. Last, zone one's zero point four of long against zone three's zero point two of short. The disallowance, and the net position?
> 1 S: "zone 1 long 0.4 · zone 3 short 0.2" · H: 15 s

N049 · Matched zero point two, at a hundred percent: zero point two crore. What's left, zero point two of long, is the net position, charged in full: zero point two. A case on the horizontal disallowance came up in June twenty twenty-three.
> 1 S: the calculator "0.2 × 100 % = 0.2" · 2 S: answer box "zones 1–3: ₹0.2 cr · net position: ₹0.2 cr" [F19, F20] · 3 C: past-exam tag "Jun 2023 · horizontal disallowance case"

N050 · Now add the pieces. Vertical, zero point one five. Neighbouring zones, zero point two four. Far zones, zero point two. Net position, zero point two. Total?
> 1 S: four blocks in a column "0.15 · 0.24 · 0.20 · 0.20" · H: 15 s

N051 · Zero point seven nine crore of general market risk. Notice: the plain net position was only zero point two. With the disallowances, the charge is almost four times that.
> 1 S: the calculator "0.15 + 0.24 = 0.39 · 0.39 + 0.2 = 0.59 · 0.59 + 0.2 = 0.79" · 2 S: answer box "general market risk ₹0.79 cr" [F15] · 3 N: "the four parts: net position · vertical · horizontal · options"

N052 · That's three of the four parts R-B-I lists: the net position, the vertical, and the horizontal. The fourth is a charge for options, where a bank holds them. And each currency gets its own shelf, with no offsetting between currencies.
> 1 C: card "four parts: net position · vertical · horizontal · options · one shelf per currency, no offset across currencies" [F15, F21]

N053 · Your go. Inside zone three, one band has a net long of zero point five, another a net short of zero point three. The within-zone disallowance?
> 1 S: question card "zone 3 · long 0.5 · short 0.3 · within-zone?" · H: 15 s

N054 · Matched zero point three, at thirty percent: zero point zero nine crore. And which comes first, the vertical or the horizontal?
> 1 S: answer "✓ 0.3 × 30 % = 0.09" · H: 3 s

N055 · The vertical, inside each box, always first.
> 1 S: answer "✓ vertical first" · 2 M: lesson-map node 3 "general market risk: duration × yield change × value · 15 bands, 3 zones · vertical 5 % · horizontal 40 / 30 / 30, 40, 100 % · net position" · H: 1 s

## Chapter 4 · Shares, currencies, and turning it all into R-W-A

N056 · The far-zone rate, from the last chapter?
> 1 S: the shelf, zones 1 and 3 glowing · H: 3 s

N057 · A hundred percent. Now shares. Listed shares held for trading carry two charges, both on the full holding: eleven point two five percent specific, for the company, and nine percent general, for the market. Twenty point two five percent together.
> 1 C: card "equity in the trading book · specific 11.25 % (or the rating-based figure if higher) + general 9 % · on gross positions · = 20.25 % · bank and financial-entity equity: Tables 37–38" [F24] · 2 S: a share certificate with two tags

N058 · Forty crore of listed shares in the trading book: forty times eleven point two five percent is four point five crore. Forty times nine percent, three point six. Together, eight point one crore.
> 1 S: the calculator "40 × 11.25 % = 4.5 · 40 × 9 % = 3.6 · 4.5 + 3.6 = 8.1" · 2 S: answer box "equity charge ₹8.1 cr" [F24]

N059 · Which shares count? Listed shares held for trading. Shares in the bank's own subsidiaries, associates and joint ventures, and unlisted shares, sit in the banking book, under credit risk.
> 1 C: card "listed H-F-T shares → market risk · subsidiaries, associates, J-Vs, unlisted → banking book" [F25]

N060 · Now currencies. The net open position is what the bank is left holding in each foreign currency at the end of the day, bought minus sold. The treasury module builds it in full. The Board sets a limit on it overnight, the net overnight open position limit, N-O-O-P-L.
> 1 S: a currency board "USD · EUR · GBP · JPY" with long and short arrows · 2 C: card "net open position = what's left in each currency at day end, bought − sold · N-O-O-P-L = the Board's overnight limit" (C01b later) [F26]

N061 · Here's the rule today. Forex and gold open positions carry a hundred percent risk weight. Capital: nine percent. Nine percent of what? Of the limit or the actual position, whichever is higher.
> 1 C: rule card "forex and gold open positions · 100 % risk weight · 9 % of the limit or the actual, whichever is higher" [F26] · 2 B: box "whichever is higher"

N062 · Why the limit, when the bank's actual position may be smaller? Because tomorrow the dealers can use the whole limit. R-B-I wants capital for what the bank is allowed to hold.
> 1 N: "capital for what the bank may hold, not only what it holds tonight" [F26]

N063 · A bank's limit is eighty crore; its open position at the close is fifty. The capital?
> 1 S: try card "N-O-O-P-L ₹80 cr · actual ₹50 cr · charge?" · H: 15 s

N064 · The higher is eighty. Eighty times nine percent: seven point two crore.
> 1 S: the calculator "80 × 9 % = 7.2" · 2 S: answer box "₹7.2 cr" [F26]

N064a · Where does the hundred percent come in? It's only where the nine percent comes from: nine percent capital on a hundred percent weight. If a question asks the risk weight, say a hundred percent. If it asks for the R-W-A, take the charge through the scaling and the twelve point five, as we'll do in a moment.
> 1 C: card "risk weight on the open position → 100 % · capital → 9 % of the higher · R-W-A → charge × 1.1 × 12.5" [F26, F28, F29]

N065 · And this is on top of the credit-risk capital on those same forex deals. One covers the counterparty; this one covers the exchange rate.
> 1 C: card "forex charge is in addition to credit-risk capital on the same deals" [F26]

N066 · A change is coming. From April twenty twenty-seven, the charge will be nine percent of the actual open position only, worked out by the shorthand method: add up the currencies where the bank is long, add up those where it is short, take the bigger total, and add gold. And a bank may leave out its permanent investments abroad, like capital in a foreign branch. Until then, for exams on rules up to December twenty twenty-six: the higher of limit and actual.
> 1 C: card "issued, coming 1 Apr 2027: 9 % of the actual net open position (shorthand) · structural positions may be excluded · exams on rules to 31 Dec 2026 → higher of limit and actual" [F27] · 2 C: past-exam tag "Dec 2026 · N-O-O-P-L: risk weight and capital charge"

N067 · Now, from charges to R-W-A. Two steps. First, R-B-I scales each class up: the interest-rate charge times one point two, equity times two, forex times one point one. These scaling factors have applied since April twenty twenty-four.
> 1 C: formula card "market-risk charge = 1.2 × interest rate + 2.0 × equity + 1.1 × forex (since 1 Apr 2024)" [F29] · 2 S: three funnels with "× 1.2 · × 2.0 · × 1.1"

N068 · Second, the total times twelve point five gives the risk-weighted assets. Why twelve point five? It's one divided by Basel's eight percent minimum, so that a charge becomes an amount you can add to credit R-W-A.
> 1 C: formula card "market R-W-A = charge × 12.5" [F28, F30] · 2 S: the funnel ends in a jar labelled "R-W-A"

N069 · Some older books divide by nine percent instead, a hundred by nine, eleven point one one. That was R-B-I's rule under Basel One. Today's text says twelve point five. If both appear in the options, choose twelve point five.
> 1 C: trap card "× 100/9 = 11.11 → old Basel I rule ✗ · today × 12.5" [F30]

N070 · On your calculator now. Interest-rate charge one crore, equity half a crore, forex two crore. The market-risk R-W-A?
> 1 S: try card "interest rate ₹1 cr · equity ₹0.5 cr · forex ₹2 cr · R-W-A?" · H: 25 s

N071 · Scale each: one times one point two, one point two. Half times two, one. Two times one point one, two point two. Add them, four point four. Times twelve point five: fifty-five crore of R-W-A.
> 1 S: the calculator "1 × 1.2 = 1.2 · 0.5 × 2 = 1 · 2 × 1.1 = 2.2 · 1.2 + 1 = 2.2 · 2.2 + 2.2 = 4.4 · 4.4 × 12.5 = 55" · 2 S: answer box "charge ₹4.4 cr · R-W-A ₹55 cr" [F28, F29]

N072 · Last, the card for the future. R-B-I's Market Risk Directions of September twenty twenty-six start in April twenty twenty-seven. The method gets a new name, the simplified standardised approach; the scaling factors rise to one point three, three point five and one point two; the specific risk figures move to Basel's own, like zero point two five instead of zero point two eight. The duration ladder stays.
> 1 C: card "issued, coming 1 Apr 2027: simplified standardised approach · scalars 1.3 / 3.5 / 1.2 · specific risk at Basel figures (0.25 / 1.00 / 1.60 · 8 · 12) · duration ladder kept" [F32] · 2 C: trap card "new scalars as today's ✗"

N072a · And the charge for C-V-A risk, credit valuation adjustment, the fall in a derivative's value when the other side's credit weakens, moves into its own Directions then, with a new basic approach. Today it sits inside counterparty credit risk. For exams on rules up to December twenty twenty-six, answer from today's rules.
> 1 C: card "C-V-A charge: today inside counterparty credit risk (CA25 para 85(3)) → from 1 Apr 2027 its own Directions, basic approach (BA-CVA) · exams on rules to 31 Dec 2026 → today's" [F33]

N073 · So: equity in the trading book, how much in all?
> 1 S: question card · H: 3 s

N074 · Twenty point two five percent. And forex: nine percent of what?
> 1 S: answer "✓ 11.25 + 9 = 20.25 %" · H: 3 s

N075 · Of the limit or the actual, whichever is higher. Scale, then twelve point five, and the jar fills.
> 1 S: answer "✓ the higher of limit and actual" · 2 M: lesson-map node 4 "equity 20.25 % · forex 9 % of the higher · × 1.2 / 2.0 / 1.1 · × 12.5 → R-W-A" · H: 1 s

## A trading-desk case

N076 · Now the whole desk of one bank at the close of a day, figures illustrative. Its bonds: specific risk charge half a crore, general market risk two crore. Its listed shares held for trading: twenty crore. Its forex: the Board's limit a hundred crore, the actual open position sixty. Work each step.
> 1 C: case card "one bank's desk (illustrative) · bonds: specific ₹0.5 cr, general ₹2 cr · listed H-F-T shares ₹20 cr · N-O-O-P-L ₹100 cr, actual ₹60 cr" · H: 1 s

N077 · Step one. The three charges, before scaling.
> 1 S: step card "1 · interest rate · equity · forex" · H: 25 s

N078 · Bonds: half plus two, two point five crore. Shares: twenty times twenty point two five percent, four point zero five. Forex: the higher is a hundred, times nine percent, nine crore.
> 1 S: the calculator "0.5 + 2 = 2.5 · 20 × 20.25 % = 4.05 · 100 × 9 % = 9" · 2 S: answer box "2.5 · 4.05 · 9" [F8, F24, F26]

N079 · Step two. Scale them and add.
> 1 S: step card "2 · × 1.2 · × 2.0 · × 1.1 · add" · H: 25 s

N080 · Two point five times one point two, three. Four point zero five times two, eight point one. Nine times one point one, nine point nine. Three plus eight point one plus nine point nine: twenty-one crore.
> 1 S: the calculator "2.5 × 1.2 = 3 · 4.05 × 2 = 8.1 · 9 × 1.1 = 9.9 · 3 + 8.1 = 11.1 · 11.1 + 9.9 = 21" · 2 S: answer box "market-risk charge ₹21 cr" [F29]

N081 · Step three. The market-risk R-W-A.
> 1 S: step card "3 · × 12.5" · H: 15 s

N082 · Twenty-one times twelve point five: two hundred and sixty-two point five crore. That goes into the same jar as the credit R-W-A.
> 1 S: the calculator "21 × 12.5 = 262.5" · 2 S: answer box "market R-W-A ₹262.5 cr" [F28]

N083 · Two traps in that case. Charging forex on the sixty crore actual, when the limit is higher. And forgetting to scale before multiplying by twelve point five.
> 1 C: trap card "forex on the actual when the limit is higher ✗ · skipping the scalars ✗"

N083a · One more desk, this time the ladder itself, because the paper has set the horizontal step as a case. Vertical matching is done, and it cost zero point two seven crore. In crore, what's left: zone one, long three and a half in one band, short one and a half in another. Zone two, long one, short two point two. Zone three, long half, short one.
> 1 C: three zone boxes "Z1 L 3.5 · S 1.5 | Z2 L 1.0 · S 2.2 | Z3 L 0.5 · S 1.0" · 2 S: tag "vertical done: 0.27" [F19, F20]

N083b · Step one. Match inside each zone. The disallowances, and what each zone has left?
> 1 S: the three zone boxes, a pencil hovering · H: 15 s [F19]

N083c · Zone one matches one and a half, times forty percent, zero point six; three point five long left over is two long. Zone two matches one, times thirty, zero point three; one point two short left. Zone three matches half, times thirty, zero point one five; half short left. Together, one point zero five.
> 1 C: keys "1.5 × 40 % = 0.60 · 1.0 × 30 % = 0.30 · 0.5 × 30 % = 0.15 · Σ 1.05" · 2 S: leftovers "Z1 +2.0 · Z2 −1.2 · Z3 −0.5" [F19, F20]

N083d · Step two. Now across zones: neighbours first, then the far ends. What's matched, at what rate, and what's left?
> 1 S: arrows Z1↔Z2 then Z1↔Z3 · H: 12 s [F19, F20]

N083e · Zone one's two long meets zone two's one point two short: one point two at forty percent, zero point four eight. Zone two is now empty, so nothing between two and three. Zone one's zero point eight left meets zone three's half: half at a hundred percent, zero point five. Left over, zero point three long, charged in full.
> 1 C: keys "1.2 × 40 % = 0.48 · 0.5 × 100 % = 0.50 · net 0.30" [F19, F20]

N083f · Step three. The general market risk charge, and its R-W-A.
> 1 S: the jar, empty · H: 12 s [F17]

N083g · Horizontal, one point zero five plus zero point four eight plus zero point five, two point zero three. Add the vertical zero point two seven and the net zero point three: two point six crore. Scale by one point two, three point one two. Times twelve point five: thirty-nine crore.
> 1 C: keys "1.05 + 0.48 + 0.50 = 2.03 · 0.27 + 2.03 + 0.30 = 2.60 · × 1.2 = 3.12 · × 12.5 = 39" · 2 B: box "₹39 cr R-W-A" [F19, F29, F28]

## Past-exam round

N084 · Eight more, the way the paper puts them. Say yours, then hear mine. One. The approach R-B-I prescribes for the market-risk capital charge?
> 1 C: practice card "Past-exam round · 8" · 2 S: Q1 · H: 4 s

N085 · The standardised duration approach. Two. Under the duration method, the vertical disallowance is what percent of the matched position?
> 1 S: ✓ Q1 "standardised duration approach" · 2 S: Q2 · H: 3 s

N086 · Five percent. Three. A bond with fifteen years left. The assumed change in yield?
> 1 S: ✓ Q2 "5 %" · 2 S: Q3 · H: 4 s

N087 · Zero point six percent: everything over seven point three years. Four. How many time bands, and how many zones?
> 1 S: ✓ Q3 "0.60" · 2 S: Q4 · H: 3 s

N088 · Fifteen bands in three zones. Five. Security receipts in the trading book: the specific risk charge?
> 1 S: ✓ Q4 "15 · 3" · 2 S: Q5 · H: 3 s

N089 · Thirteen and a half percent. Six. A bank's total market-risk charge, after scaling, is eight crore. Its R-W-A?
> 1 S: ✓ Q5 "13.5 %" · 2 S: Q6 · H: 8 s

N090 · A hundred crore: eight times twelve point five. Seven. The Board's limit is sixty crore, but the actual open position at the close is seventy-five. The capital charge, before scaling?
> 1 S: ✓ Q6 "8 × 12.5 = 100" · 2 S: Q7 "N-O-O-P-L ₹60 cr · actual ₹75 cr" · H: 10 s

N091 · Six point seven five crore: this time the actual is the higher, seventy-five times nine percent. Eight. Which capital was once allowed only for market risk, and no longer exists?
> 1 S: ✓ Q7 "75 × 9 % = 6.75" · 2 S: Q8 · H: 3 s

N092 · Tier Three. How many did you get? A wrong percent means another look at the shelf; a wrong sum, another run through the case.
> 1 S: ✓ Q8 "Tier 3" · 2 N: "missed a figure → the shelf · missed a sum → the case"

## The shelf from memory

N093 · Now the whole lesson, from your memory first. What gets charged, and where?
> 1 M: the lesson-map skeleton, four empty nodes · H: 4 s

N094 · Bonds and shares held for trading; forex and gold across the whole bank; every evening; by the standardised duration approach. The issuer's charge?
> 1 M: node 1 fills · H: 4 s

N095 · Specific risk: zero for Government, three steps by remaining life for good issuers, nine for unrated, thirteen and a half for the weakest. The rates?
> 1 M: node 2 fills · H: 4 s

N096 · Duration times yield change times value, into fifteen boxes and three zones; five percent inside a box; forty, thirty, thirty inside zones; forty for neighbours, a hundred for the far ends; the net position in full. And the rest?
> 1 M: node 3 fills · H: 4 s

N097 · Shares twenty point two five; forex nine percent of the higher of limit and actual; scale by one point two, two and one point one; times twelve point five. That's the desk.
> 1 M: node 4 fills; the map glows once; the Module B map's branch 4 adds "market RWA"

## Close

N098 · Today's toolkit: what's charged for market risk and where, the specific charge, the duration ladder with both disallowances, the charges on shares and currencies, and the road to R-W-A.
> 1 C: "you can now" list "scope · specific risk · duration ladder and disallowances · equity and forex · scalars and × 12.5" (B3.9, D2.2)

N099 · Homework. A bank's gross income, roughly its net interest income plus its net other income, was three hundred crore, three hundred and sixty crore, and four hundred and twenty crore in the last three years. What's the average? Hold on to it.
> 1 S: homework card "gross income: ₹300 · ₹360 · ₹420 cr · average?" · 2 N: "answers next class"

N100 · Coming up: the third bucket. Not prices, not borrowers, but people, systems and processes failing, and the capital R-B-I wants for that.
> 1 S: a third jar beside credit and market, empty, labelled "?"

N101 · And there's the bank's own desk, priced in capital, band by band. Keep that three-year average handy; next class it tells us what a slip by people or systems costs.
> 1 N: "that's our class" · 2 S: the page closes; map B with branches 1, 2, 3, 4 and 5 lit
