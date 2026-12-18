id: C08b
clarity_before: 7   flow_before: 7   live_feel_before: 7   remember_before: 7
clarity_after: 9    flow_after: 9    live_feel_after: 9    remember_after: 9
stops_left: 0
verdict: PASS

## Hooks
- N043a: An FRA is one discounted period, while an IRS is many net periods with zero principal exchange.
- N060a: Fear rising rates, pay fixed; fear falling rates, receive fixed.
- N082a: Match POS, COS, or a full currency swap to the exact cash flows at risk.
- N087: Non-retail firms face no purpose limit on MIBOR swaps, but Modified MIFOR is hedging only for everyone.

## Edits
```edits
N001 | At South Bank in Chennai, Meera's desk holds ten-year fixed-rate home loans funded by six-month floating deposits, and the Monetary Policy Committee is hinting at more rate hikes. She wants an Interest Rate Swap to protect her margin.
N002 | Should Meera pay fixed and receive floating, or receive fixed and pay floating? [hold 4s]
N003 | Hold your side in mind while we clear one quick check from last class's futures sum: twenty lots sold at eighty-four eighty, settling next day at eighty-four ninety-five. That is a debit of three thousand rupees, fifteen paise times twenty thousand dollars, because a short loses when the rate rises.
N004 | And reaching back to monetary policy: after December's policy meeting, where does the repo rate stand? [hold 4s]
N005 | Six percent, up half a percent. Rising rates are exactly what worries Meera's desk tonight.
N006 | DELETE
N007 | DELETE
N008 | DELETE
N009 | A recent paper asked how derivatives hedge a bank's asset-liability mismatch; tonight we lock in that decision grid alongside three worked sums.
N010 | Start with the Forward Rate Agreement, or FRA.
N011 | An FRA is a cash-settled over-the-counter contract locking an interest rate on a notional principal for one future period.
N012 | Say a bank buys a three by six FRA. That locks a three-month rate starting three months from today.
N014 | For many periods in a row, say ten half-years, you use an Interest Rate Swap, or IRS.
N015 | In a fifty-crore swap, do both banks wire fifty crore rupees to each other on day one? [hold 3s]
N016 | No. In an Interest Rate Swap, the notional principal is never exchanged; only the net interest difference changes hands.
N016a | One naming convention to lock in: the fixed-rate payer is the swap's buyer, and the fixed-rate receiver is its seller. An FRA buyer pays fixed too.
N017 | Work our first sum. Bank A enters a fifty-crore rupee IRS, paying six point four zero percent fixed.
N018 | For this one-hundred-eighty-two-day period, the floating benchmark resets at seven point one zero percent. Who pays whom? [hold 4s]
N019 | Floating is higher, so Bank B pays Bank A the zero point seven zero percent difference.
N020 | Key fifty crore times zero point seven zero percent, times one hundred eighty-two, divided by three hundred sixty-five.
N021 | Seventeen lakh forty-five thousand two hundred five rupees forty-eight paise. The commonest slip is forgetting the day count.
N022 | Your turn. Forty crore notional, Bank A pays six point six zero percent fixed, floating resets at six point one zero percent, for one hundred eighty-two days. Pause the video to key it in: who pays, and how much? [hold 12s]
N023 | Fixed is higher by half a percent, so Bank A pays nine lakh ninety-seven thousand two hundred sixty rupees twenty-seven paise.
N024 | Now one detail that catches people in an FRA sum: an FRA settles at the start of the forward period, not at the end.
N025 | Because you receive the cash upfront, we discount the gap back to the start. A bank buys a twenty-crore three by six FRA for ninety-one days.
N026 | Fixed rate is six point five zero percent; the reference rate fixes at seven point three zero percent.
N026a | First, gross difference: twenty crore times zero point eight zero percent, times ninety-one, divided by three hundred sixty-five.
N027 | Three lakh ninety-eight thousand nine hundred four rupees. Next, the discount factor: seven point three percent times ninety-one, divided by three hundred sixty-five, plus one, giving about one point zero one eight two.
N029 | Three lakh ninety-one thousand seven hundred seventy-three rupees eighty-three paise, seller to buyer. Forgetting to discount is the classic FRA trap.
N031 | An Overnight Indexed Swap, or OIS, swaps a fixed rate against a daily compounded overnight benchmark: Overnight MIBOR, the Mumbai Interbank Outright Rate, or SORR, the Secured Overnight Rupee Rate.
N032 | These benchmarks are published by FBIL, Financial Benchmarks India, authorised by RBI as a benchmark administrator.
N033 | Since fourth August twenty twenty-five, Overnight MIBOR uses the first three hours of call trades and publishes at twelve forty-five in the afternoon.
N033a | Two older book lines are now traps: MIBOR polled by the stock exchange around nine fifty, and the old one-hour window from nine to ten. Both are gone.
N033b | And the old MIFOR, the Mumbai Interbank Forward Outright Rate, linked to LIBOR stopped after thirtieth June twenty twenty-three. Only Modified MIFOR is live today.
N034 | SORR, FBIL's secured overnight rate built from repo trades, now has its own OIS too.
N035 | Market-makers quoting these swaps are scheduled banks, primary dealers, upper-layer NBFCs, and five All India Financial Institutions.
N036 | Market-makers need no underlying risk, so banks can warehouse swaps, meaning hold them on their own book without waiting for a matching client.
N037 | One myth to clear: some classes say only banks can use MIBOR swaps, never corporates. True or false? [hold 4s]
N038 | False. Any resident, including corporates, can enter MIBOR or SORR swaps. Retail users may transact for hedging only.
N038a | Non-retail firms, such as companies with at least five hundred crore net worth, face no purpose limit, with one exception: Modified MIFOR is a rupee rate built from the dollar overnight rate and dollar-rupee forward premium, and swaps on it are hedging only for everyone. Standard rupee rate swaps are reported to CCIL, the Clearing Corporation of India, within thirty minutes.
N040 | Quick check on FRAs and swaps. First: why do we discount an FRA payoff? [hold 4s]
N041 | Because it settles upfront at the start of the forward period. Second: can a mid-sized manufacturer use a MIBOR OIS to hedge? [hold 4s]
N043 | Yes. Any resident, even a retail user, can hedge with a MIBOR OIS.
N043a | Hold the first rule in one line: an FRA is one discounted period, while an IRS is many net periods with zero principal exchange.
N044 | Now to Asset Liability Management. Quick bridge: which body publishes the floating benchmarks required for Indian rupee swaps? [hold 4s]
N045 | FBIL. Now let us answer Meera's opening dilemma at South Bank.
N046 | Meera has fixed home loans and floating deposits. In a short bucket, rate-sensitive liabilities exceed rate-sensitive assets, creating a negative repricing gap.
N047 | When RBI raises rates, deposit costs jump while home-loan income stays flat, squeezing Net Interest Income.
N048 | It is tempting to guess that when rates rise you should receive fixed to play safe. Test that.
N051 | Hold this decision rule: position times rate view gives your swap side every time.
N052 | If rising rates hurt you, pay fixed and receive floating, whether you hold a floating liability, a negative gap, or a fixed-rate bond book.
N053 | For a fixed-rate bond book, rising yields cut bond prices, so paying fixed in a swap, or shorting an Interest Rate Future, IRF, offsets that loss.
N054 | If falling rates hurt you, flip it: receive fixed and pay floating to lock yields on a floating asset, a positive gap, or a fixed liability.
N056 | Match the tool to the gap: use an IRS for many repricing periods, and an FRA or IRF for one single future gap.
N057 | For a foreign-currency mismatch, use a currency swap, under a Top Management policy, never exceeding the underlying value or maturity.
N058 | Quick check on ALM swaps. First: a bank has floating corporate loans funded by fixed deposits, expecting rate cuts. Which side of an IRS should it take? [hold 4s]
N059 | Receive fixed and pay floating, locking the asset yield. Second: to hedge a bond book against rising yields using futures, do you buy or sell IRF? [hold 4s]
N060 | Sell, or short, the IRF, which gains as bond prices fall.
N060a | Keep the grid in one line: fear rising rates, pay fixed; fear falling rates, receive fixed.
N061 | Currency swaps next. Quick bridge: which derivative closes a multi-period rupee repricing gap? [hold 4s]
N063 | They need a currency swap, an over-the-counter contract exchanging interest, principal, or both in two currencies at a pre-agreed exchange rate.
N064 | Spot the contrast: an IRS never exchanges principal, whereas a full currency swap usually does, at the start and at maturity.
N065 | Notice RBI's wording: interest, principal, or both. That creates three currency-swap types, each removing a different risk.
N066 | One: Principal-Only Swap, or POS. Only final principal is swapped, removing principal currency risk while leaving coupon risk open.
N067 | Two: Coupon-Only Swap, or COS. Only periodic interest is swapped, removing interest and coupon currency risk while leaving principal risk open.
N068 | Three: Principal plus Interest, the full cross-currency swap, removing both currency and interest-rate risk.
N069 | Two guardrails: retail firms need a natural hedge to swap a rupee loan into foreign currency, and banks cannot swap their Tier One or Tier Two rupee bonds into floating foreign currency.
N071 | Note the five swap types in finance: Interest Rate, Currency, Basis, Zero-Coupon with one fixed lump sum at maturity, and Equity swaps.
N072b | Name the swap by what happens to the dollar first. In the example coming right up, Meera does a sell-buy swap: sell dollars now for rupees, buy them back later. A bank with spare rupees would do the opposite, a buy-sell swap.
N072 | Third sum: raising short-term rupees with an FX swap, which exchanges principal only by selling dollars today and buying them back forward.
N073 | Meera's desk has one million dollars borrowed abroad at four point five zero percent, and needs rupees for ninety days.
N076 | That interest comes to eleven thousand ninety-six dollars, so she buys one million eleven thousand ninety-six dollars forward at eighty-five point four five. Pause if you want to key that in, or follow the rupee outflow. [hold 10s]
N077 | That outflow is about eight crore sixty-three lakh ninety-eight thousand rupees. Subtract the eight crore fifty lakh raised: the rupee cost is about thirteen lakh ninety-eight thousand rupees.
N079 | About six point six seven percent a year.
N080 | Quick check on currency swaps. First: which currency swap hedges only the final principal repayment of a foreign-currency loan? [hold 4s]
N081 | A Principal-Only Swap. Second: does a ninety-day dollar-rupee FX swap exchange interim interest coupons? [hold 4s]
N082 | No, an FX swap exchanges principal only on its near and far legs.
N082a | Keep the currency rule clear: match POS, COS, or a full swap to the exact cash flows at risk.
N082b | Now a full swap case in recent exam style. Coastal Bank has one hundred fifty crore rupees of five-year fixed loans earning nine point two zero percent, funded by six-month deposits moving with a floating benchmark.
N082c | Rates are expected to rise. It enters a one-hundred-fifty-crore swap at seven point one zero percent fixed against that benchmark, on an Actual over three sixty-five basis.
N082d | Step one: which side of the swap does Coastal Bank take? [hold 4s]
N082f | Step two: after one hundred eighty days, the benchmark fixes at seven point six zero percent. Key fifty basis points on one hundred fifty crore, times one eighty, divided by three sixty-five: pause the video if you need a moment: who pays whom, and how much? [hold 12s]
N082h | Step three: what net spread has Coastal Bank locked in, and does the one hundred fifty crore principal ever change hands? [hold 5s]
N082i | Two point one zero percent, nine point two zero minus seven point one zero. And no: only the net interest moves, never the notional.
N083 | Before the closing five questions, two quick one-line calls from Meera's desk.
N084 | Call one: a bank borrows for six months starting three months from now and fears a hike. Which tool, and which side? [hold 5s]
N085 | A three by nine FRA, bought: the buyer pays the fixed rate, so it gains if rates rise.
N086 | Call two: a company with six hundred crore net worth wants a Modified MIFOR swap for trading, not hedging. Allowed? [hold 4s]
N087 | No. It is non-retail, so MIBOR swaps are open for any purpose, but Modified MIFOR is hedging only for everyone.
N087a | Five exam-style questions to close. Question one, three statements. One: in a rupee swap, the notional is exchanged at maturity. Two: an OIS settles against a daily compounded overnight rate. Three: any resident company may use a MIBOR OIS to hedge. Which are correct? [hold 6s]
N087c | Question two, no options, linking back to our forex-swap arbitrage formula: a bank has spare rupees for fifteen days and can lend them at five percent. Instead it buys dollars spot at eighty, invests abroad at two point eight zero percent, and sells fifteen days forward at eighty point one two. Pause the video to work all four steps: what is its net annual gain, to two decimals? [hold 14s]
N087d | One point four five percent. Twelve paise over eighty, times three sixty-five over fifteen, times one hundred, is three point six five percent. Add two point eight zero, subtract five. A sum just like this came in July twenty twenty-four.
N087e | Question three: in a ninety-day sell-buy dollar-rupee swap, what happens on each leg? [hold 5s]
N087g | Question four, no options: Bank X is the swap seller at six point eight zero percent fixed on twenty-five crore rupees, for one hundred eighty-two days. Floating resets at seven point two zero percent. Who pays, and how much? [hold 12s]
N087i | Question five: spot the false statement among these three. One: RBI bars banks from swapping Tier Two rupee bonds into floating foreign-currency liabilities. Two: standard rupee rate swaps are reported to CCIL within thirty minutes. Three: banks may swap Tier Two bonds freely. Which one is false? [hold 6s]
N090 | Four parts make up tonight's swaps map. Say all four to yourself before checking mine. [hold 5s]
N091 | One: FRA, one discounted period. Two: IRS, many net periods with no principal exchange, plus basis swaps and OIS.
N092 | Three: swaps in ALM using the pay-or-receive grid. Four: currency swaps in three kinds, plus FX swap funding.
N093 | You can now price swaps, FRAs, and FX swap funding, and pick the right side of a swap.
N094 | One practice sum before next time: a bank buys a ten-crore six by nine FRA for ninety-two days at six point two zero percent.
N094a | The reference rate fixes at five point eight zero percent. Work out who pays whom, and how much, and bring that figure next time.
N095 | Next class looks at how you lock protection when rates move against you while keeping the freedom to walk away when they move your way.
N096 | Pay or receive, that grid is yours now. Give it a calm glance; next class, we buy the right to say no.
```

## Facts to check
none

## Numbers checked
- C08 HW MTM debit (Rs): 3000.0000 (checked twice, right)
- IRS 1 net receipt (Rs): 1745205.4800 (checked twice, right)
- IRS 2 net payment (Rs): 997260.2700 (checked twice, right)
- FRA 3x6 gross (Rs): 398904.1100 (checked twice, right)
- FRA 3x6 discount factor: 1.0182 (checked twice, right)
- FRA 3x6 discounted (Rs): 391773.8300 (checked twice, right)
- FX swap USD due: 1011096.0000 (checked twice, right)
- FX swap INR outflow (Rs): 86398000.0000 (checked twice, right)
- FX swap annualised cost (%): 6.6700 (checked twice, right)
- Coastal Bank IRS receipt (Rs): 3698630.1400 (checked twice, right)
- Coastal Bank locked spread (%): 2.1000 (checked twice, right)
- Q2 annualised forward prem (%): 3.6500 (checked twice, right)
- Q2 net annual gain (%): 1.4500 (checked twice, right)
- Q4 Bank X payment (Rs): 498630.1400 (checked twice, right)
- HW 6x9 FRA discounted (Rs): 99369.2200 (checked twice, right)

## Self-audit
- ALL-CAPS ordinary words: 0
- Long dashes: 0
- Exclamation marks: 0 (across 2634 words; limit <= 12 per 3,000 words)
- Hype or invented claims: 0
- Spoken lesson codes: 0
- Template phrases: 0
- Numbered hook labels: 0
- `[hold]` inside a sentence: 0
- Questions to the student: 24; questions ending with `[hold Ns]`: 24 (total holds: 26)
- Hooks: 4, plain and true, none borrowed from another lesson
- Facts: every number and rule in edited lines appears in the original line or in `C08b_facts.md`; 0 `[FACT?]` tags
- Opening: Cold-opens on Meera's fixed home loans funded by floating deposits asking whether to pay or receive fixed, bridges cleanly to C08's 3,000-rupee futures MTM sum and 6% repo recall, and removes all hyphenated acronyms, long dashes, and stage tags.
- Final spoken lines: 117 (2634 words)
