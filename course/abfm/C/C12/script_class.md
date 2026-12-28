# C12 · "A Slip of Paper in a Wallet" · CLASS EDITION (c4, with cue sheet)

- Status: **LOCKED (26 Dec 2026)** · two different listeners: Gemini 1 r2: 9 / 9 / 9.5 / 9 · Gemini 5 r4: 8.5 / 8.5 / 9.5 / 9; their points mended
- Syllabus: C4.8, C4.9 — Special cases of valuation: valuing cash and cross holdings; warrants and convertibles (Black-Scholes).
- Rule / Edition note (opening card): "CAIIB ABFM · Module C · May / June 2027 · rules up to 31 December 2026".
- Story: Kudla Foods Limited, Mangaluru: Rohini Shenoy (founder, she); Nazeer of Malnad Provisions (he) and his old warrant slip; Padmini, registered valuer (she); Akash of Mandovi Bank (he); see `story_C.md` and `C_status.md`.
- Figures: warrants: equity 100, 1 crore shares, 20 lakh warrants at ₹60 → treasury stock 112 ÷ 1.20 = 93.33; option value 8 → 92. Black-Scholes with given N(d) values: 100 × 0.64 − 95 × 0.56 = 10.80; 200 × 0.70 − 180 × 0.60 = 32. Case: Mukta Pumps (Sheela, Ibrahim).
- Greeting / goodbye: fresh (checked against `greetings.md`).

---


## Ten rupees, five years

N001 · The paper is yellow and has a tea stain. The holder may, within five years, buy a thousand shares of Malnad Provisions at ten rupees each. Below it a stamp, and the signature of the grocer.
> 1 C: "CAIIB ABFM · Advanced Business and Financial Management · Module C · May / June 2027 · rules up to 31 December 2026"

N002 · And the shares then cost eight, says Nazeer. My wife wanted to light the stove with it. Would she have been right? That's what it's about today. The formula for it is the longest in the whole book, and it was asked nine times. You needn't be afraid of it.
> 1 C: "CASH and CROSS HOLDINGS · WARRANTS · CONVERTIBLES · BLACK-SCHOLES"


## The money in the drawer

N003 · Before we value the slip, let's clear two quick adjustments between firm value and share value, cash, and stakes in other companies. Kudla has two crore lying in the bank. We always added it at the end, on its own. Why not simply put it in with the rest? Does cash carry the same risk as a cashew factory?
> 2 C: "Cash: same risk as the business?" · H: 5 s

N004 · No. Next to none, its beta is zero. If you discounted it at twelve per cent, it would suddenly be worth less than its face value.
> 2 C: "CASH: BETA = 0 → value it SEPARATELY, then ADD"

N005 · But then something else has to go out of the cash flow. What does money in the bank bring?
> 2 C: "Cash added separately → what must leave EBIT?" · H: 5 s

N006 · Interest. Whoever leaves the interest in and also adds the money, counts it twice.
> 2 C: "✗ DOUBLE COUNTING: interest income inside the cash flow + cash added"

N007 · And is a rupee of cash always worth a rupee? One boss puts it on deposit. The other one buys himself a racehorse with it. Is his rupee still worth one?
> 2 C: "Rupee of cash in bad hands = ₹1?" · H: 5 s

N008 · With him, the market gives less for it. That's called wasting cash.
> 2 C: "WASTING CASH: poor returns, poor managers → traded at a DISCOUNT"


## A piece of another firm

N009 · Malnad also owns pieces of others. Of a rice mill, ten per cent. Of a transport firm, thirty. And of a spice firm, sixty. Three drawers, and in each one the books do something else.
> 3 C: "CROSS HOLDINGS: < 20% MINORITY PASSIVE · 20–50% MINORITY ACTIVE · > 50% MAJORITY"

N010 · With ten per cent, you see only the dividend in the books. With thirty, a share of the profit. And with sixty per cent, how much of the spice firm appears on Malnad's books?
> 3 C: "Own 60% → how much of its sales is consolidated?" · H: 6 s

N011 · All of it. The full hundred, although only sixty belong to it.
> 3 C: "> 50% → FULL CONSOLIDATION: 100% of it is inside"

N012 · So with the first two, something's missing in the cash flow. One adds the piece, at what it's worth today. And with the third?
> 3 C: "Consolidated subsidiary: add or subtract, and what?" · H: 6 s

N013 · There's too much in it. So one takes off what belongs to the others, the minority interest.
> 3 C: "≤ 50%: ADD stake at MARKET value · > 50%: SUBTRACT MINORITY INTEREST"

N014 · In the books, this minority stake stands at ten crore, while similar spice firms trade at two and a half times their book value. How much does one take off?
> 3 C: "10 × 2.5 = ? · take off how much?" · H: 7 s

N015 · Twenty-five crore. The market value, not the ten.
> 3 B: "MINORITY INTEREST at MARKET value = book × sector P/B = ₹25 crore"


## New shares for old promises

N016 · Back to the slip. What is it, actually? The right to buy new shares from the firm itself, at a fixed price. The name for that is warrant.
> 4 C: "WARRANT: long-term right, issued by the COMPANY, to buy NEW shares at a fixed price"

N017 · Somebody can also sell you such a right on the exchange, for old shares. What changes when brand-new shares are issued?
> 4 C: "Warrant exercised → number of shares?" · H: 5 s

N018 · There are more. Everybody's piece of the cake gets thinner. Dilution.
> 4 C: "DILUTION"

N019 · Now careful with the division. A firm's equity is worth a hundred crore, and there are one crore shares. So a hundred rupees each. But twenty lakh warrants are out there as well, at sixty rupees. What's the quick mistake people make first? They divide by one crore twenty lakh. What did they forget?
> 4 C: "100 ÷ 1.20 = 83.33 ✗ → forgot what?" · H: 7 s

N020 · That those people also bring money. Sixty rupees each.
> 4 C: "Warrant holders PAY the exercise price"

N021 · So here is the better way, called the treasury stock approach. Add the cash they bring, and divide all the money by all the shares. Take the calculator. What's one share worth?
> 4 C: "20 lakh × 60 = 12 crore · ( 100 + 12 ) ÷ 1.20 = ? per share" · H: 20 s

N022 · Twelve crore. A hundred twelve by one point two, ninety-three rupees thirty-three.
> 4 B: "TREASURY STOCK APPROACH = ( EQUITY + EXERCISE MONEY ) ÷ ( OLD + NEW SHARES ) = ₹93.33"

N023 · But here too something's missing. The warrant still runs for years, and that's worth something. So the exact way. First, you value the warrants. Say they're worth eight crore. These belong to somebody else. How much is left for the shareholders, and by how many shares do you divide?
> 4 C: "100 − 8 = 92 → ÷ 1.00 or ÷ 1.20 ?" · H: 8 s

N024 · Ninety-two crore, and only by the old one crore. Because we have already subtracted the value of the warrants from equity. Ninety-two rupees.
> 4 B: "OPTION VALUE METHOD = ( EQUITY − VALUE OF WARRANTS ) ÷ CURRENT SHARES = ₹92"

N025 · Do the shares promised to employees, the stock options, count the same way, or not at all?
> 4 C: "ESOPs → same treatment?" · H: 4 s

N026 · The very same way. They count too.
> 4 C: "✓ ESOPs too"


## The loan that can become a share

N027 · The cousin of the warrant is the convertible bond. A loan, with a door in it. If you like, you go through and become a shareholder. So it consists of two pieces. Which?
> 5 C: "CONVERTIBLE BOND = ? + ?" · H: 6 s

N028 · An ordinary bond, and a call option.
> 5 C: "= STRAIGHT BOND + CALL OPTION on the shares"

N029 · On the exchange it costs one thousand and eighty. The same bond without the door would be worth nine hundred twenty. What does the door cost?
> 5 C: "1,080 − 920 = ?" · H: 6 s

N030 · One hundred sixty. The nine hundred twenty belong to the debts, the one hundred sixty to the equity.
> 5 B: "OPTION = CONVERTIBLE − STRAIGHT BOND = ₹160 · straight part → DEBT · option → EQUITY claims"

N031 · And how do you get the nine hundred twenty? You bring the bond's payments back to today's value. The convertible pays only five per cent, because it has the door. An ordinary bond of the firm pays nine. Which rate do you use?
> 5 C: "Straight part: discount at 5% coupon or 9% market yield?" · H: 5 s

N032 · Nine per cent.
> 5 C: "→ yield of an ORDINARY bond of the same firm"

N033 · For each bond you get ten shares. That's the conversion ratio. The share costs ninety-six. What would you have if you went through the door now?
> 5 C: "10 × 96 = ?" · H: 6 s

N034 · Nine hundred sixty.
> 5 B: "CONVERSION VALUE = CONVERSION RATIO × SHARE PRICE = ₹960"

N035 · And now the exam question, four times. Somebody's buying the whole firm, and offers a hundred twenty for a share. The bondholders may convert at ninety. Will they?
> 5 C: "Offer price ₹120 · conversion price ₹90 → convert?" · H: 5 s

N036 · Of course. They pay ninety and get a hundred twenty. This is called in the money.
> 5 C: "Offer > conversion price = IN THE MONEY → assume FULL CONVERSION"

N037 · So one counts their shares in. And what does one do with the loan that they once gave?
> 5 C: "New shares added → bond stays in debt?" · H: 5 s

N038 · Out with it. Nobody can be a shareholder and a lender with the same rupee.
> 5 C: "ADD conversion shares + REMOVE the bond from DEBT ( IF-CONVERTED METHOD )"

N039 · Bonds of nine crore, at ninety rupees. How many new shares?
> 5 C: "9 crore ÷ 90 = ?" · H: 7 s

N040 · Ten lakh.
> 5 B: "10 lakh new shares"

N041 · And if the offer were only eighty?
> 5 C: "Offer ₹80 < ₹90 → ?" · H: 5 s

N042 · Then nobody converts. No new shares, and the bond stays a debt.
> 5 C: "OUT OF THE MONEY → 0 shares, keep as DEBT"


## Would she have burnt money?

N043 · Now it's about the slip itself. The right to buy, but not the duty. On the last day, there are only two possibilities. The share costs twenty-five, and you may buy at ten. What's the paper worth on this day?
> 6 C: "Last day: share ₹25 · strike ₹10 → call worth ?" · H: 5 s

N044 · Fifteen. And if the share costs eight?
> 6 C: "Share ₹8 · strike ₹10 → ?" · H: 4 s

N045 · Nothing. But not minus two. Nobody forces you.
> 6 C: "CALL at the end = the larger of ( SHARE − STRIKE ) and 0"

N046 · But the last day was five years away. The share cost eight, so it was worth nothing for now, and still something. What is somebody paying for there?
> 6 C: "Out of the money, 5 years left → worth 0?" · H: 6 s

N047 · For time. In five years a lot can happen. So a price always has two parts. What you'd get now, that's the intrinsic value. The rest is time value.
> 6 C: "PREMIUM = INTRINSIC VALUE + TIME VALUE"

N048 · The share is at one hundred five, the strike, the price you may buy at, is a hundred, and the option costs eight and a half. How much of this is time value?
> 6 C: "Intrinsic = 105 − 100 = 5 · time value = 8.50 − 5 = ?" · H: 7 s

N049 · Three and a half. And the wife with the match, Akash asks? She'd have burnt money.
> 6 B: "TIME VALUE = ₹3.50"


## The longest formula in the book

N050 · What's such a thing worth exactly? Two gentlemen wrote it down in nineteen seventy-three, Black and Scholes. Later there was a Nobel Prize for it. What do you have to know for it? Five things.
> 7 C: "BLACK-SCHOLES MODEL: price of a EUROPEAN CALL OPTION"

N051 · Today's price. The strike price. The time that's left. The safe interest rate. And how wildly the share jumps. What word does the exam paper use for this last one?
> 7 C: "FIVE INPUTS: S price · K strike · t time · r risk-free rate · and σ² = ?" · H: 5 s

N052 · The variance, or volatility.
> 7 C: "σ² = VARIANCE ( VOLATILITY )"

N053 · What isn't in it? Whether you believe in the firm. That surprises many. And in the exam they usually give you the two hard numbers, called N of d-one and N of d-two. Then only school arithmetic is left.
> 7 C: "C = S × N(d1) − K × e^(−rt) × N(d2) · d2 = d1 − σ√t"

N053a · And if a paper asks how the two hang together. The second is always the smaller one. You get it from the first by taking off the volatility, times the root of the time. And the strike price is brought back to today with interest that runs every moment, continuously, not once a year.
> 7 C: "d2 = d1 − σ × √t · strike × e^(−rt): CONTINUOUS discounting"

N054 · In words. The share times the first number. Minus the strike, brought to today, times the second one. The share costs a hundred, and the first number is zero point six four. The strike, brought to today, is ninety-five. And the second number is zero point five six. Take the calculator. What's the option worth?
> 7 C: "100 × 0.64 − 95 × 0.56 = ?" · H: 25 s

N055 · Sixty-four minus fifty-three point two, ten rupees eighty paise.
> 7 B: "64 − 53.20 = ₹10.80"

N056 · A second one, with the calculator again. The share is two hundred, and the first number is zero point seven. The strike, already brought to today, is one hundred eighty, and the second number is zero point six. What's the call worth?
> 7 C: "200 × 0.70 − 180 × 0.60 = ?" · H: 17 s

N057 · One hundred forty less one hundred eight. Thirty-two.
> 7 B: "₹32"

N058 · The formula only works under conditions. The share pays no dividend. The interest rate and volatility don't change. The price moves without sudden gaps. And one may use the option only on the last day. What's that kind called, European or American?
> 7 C: "Exercise only at the END → European / American?" · H: 5 s

N059 · European. The American one may be used any time before.
> 7 C: "ASSUMPTIONS: EUROPEAN · NO DIVIDEND · constant VOLATILITY and RATE · no price JUMPS"

N060 · And what is Black-Scholes used for? That was asked in the exam too. To price options. And everything that behaves like one. Warrants and convertibles were two of them today. Which kind of firm, from the class before, also behaves like one?
> 7 C: "Black-Scholes also values → ?" · H: 9 s

N061 · A distressed firm near default. Its equity share behaves like a call option. And a patent in the drawer behaves like one too.
> 7 C: "→ WARRANTS, CONVERTIBLES · idle PATENTS · EQUITY of a distressed firm"

N062 · With warrants, though, one has to correct for the new shares, and be careful, because they run so long. In ten years, no volatility stays the same.
> 7 C: "Warrants: adjust for DILUTION · long life · EARLY exercise → binomial model"


## Six screws

N063 · They seldom make you calculate it. They prefer to ask, what happens to the price of a call, if one turns a single screw? The call is the right to buy. Its opposite is the put, the right to sell. The share rises. Does the call go up or down?
> 8 C: "SHARE PRICE ↑ → CALL ?" · H: 4 s

N064 · Up. The strike is higher. And the call?
> 8 C: "STRIKE ↑ → CALL ?" · H: 4 s

N065 · Down. Who wants to buy at a higher price? The share jumps more wildly. And the call?
> 8 C: "VOLATILITY ↑ → CALL ?" · H: 5 s

N066 · Up. This one always surprises people. If it falls deep, you lose no more than before. If it jumps high, you gain. And for the put, the right to sell?
> 8 C: "VOLATILITY ↑ → PUT ?" · H: 5 s

N067 · Up as well. And more time?
> 8 C: "TIME ↑ → CALL ? PUT ?" · H: 5 s

N068 · Usually both up. So higher volatility and more time help both calls and puts. Interest goes up?
> 8 C: "INTEREST RATE ↑ → CALL ?" · H: 5 s

N069 · The call goes up. You pay the strike only later, and money paid later is worth less today. The put goes down. And the last screw, the firm pays a big dividend. And the call?
> 8 C: "DIVIDEND ↑ → CALL ?" · H: 5 s

N070 · The call goes down. The share falls after a dividend, and the option holder gets none of it.
> 8 C: "CALL: S ↑ + · K ↑ − · σ ↑ + · t ↑ + · r ↑ + · dividend ↑ − | PUT: − · + · + · + · − · +"


## Case: Mukta Pumps

N071 · Five marks from Kundapura. Sheela makes pumps, and Ibrahim wants to know what a share is worth. The equity is worth eighty crore, and there are one crore shares. There are also twenty-five lakh warrants at forty rupees. And a convertible bond of six crore, conversion price sixty.
> 9 C: "Case · Mukta Pumps · Sheela, Ibrahim · equity ₹80 crore · 1 crore shares · 25 lakh warrants at ₹40 · convertible ₹6 crore at ₹60"

N072 · Question one. By the treasury stock approach, only with the warrants, what's a share worth?
> 9 C: "1. ( 80 + 10 ) ÷ 1.25 = ?" · H: 17 s

N073 · They bring ten crore. Ninety by one and a quarter, seventy-two rupees.
> 9 B: "₹72"

N074 · Question two. Ibrahim values the warrants at eleven crore. What does the exact way say?
> 9 C: "2. ( 80 − 11 ) ÷ 1 = ?" · H: 9 s

N075 · Sixty-nine rupees, by the old one crore shares.
> 9 B: "₹69"

N076 · Question three. A buyer offers seventy-five a share. The bond may be converted at sixty. How many new shares come from it?
> 9 C: "3. ₹6 crore ÷ 60 = ?" · H: 9 s

N077 · Ten lakh. It's in the money.
> 9 B: "10 lakh shares"

N078 · Question four. And what happens then with the six crore of debt?
> 9 C: "4. Bond after conversion → ?" · H: 5 s

N079 · It's taken off the debts.
> 9 C: "REMOVED from debt"

N080 · Question five. The share starts jumping more wildly. Are the warrants worth more or less?
> 9 C: "5. Volatility ↑ → warrant ?" · H: 5 s

N081 · More.
> 9 C: "MORE"


## Six slips

N082 · Options, and what they cost. Six quick questions.
> 10 S: small slips on a table

N083 · One. Cash is added on its own. What mustn't stay in the profit?
> 10 C: "Q1. Cash added → remove ?" · H: 4 s

N084 · The interest from it.
> 10 C: "INTEREST INCOME"

N085 · Two. A sixty per cent subsidiary. What does one take off?
> 10 C: "Q2. Consolidated subsidiary → subtract ?" · H: 5 s

N086 · The minority interest, at market value.
> 10 C: "MINORITY INTEREST ( market value )"

N087 · Three. An option costs twelve. The share is at sixty, the strike at fifty. The time value?
> 10 C: "Q3. 12 − ( 60 − 50 ) = ?" · H: 7 s

N088 · Two.
> 10 B: "₹2"

N089 · Four. Which one isn't an input of Black-Scholes. The strike, the volatility, or the expected return of the share?
> 10 C: "Q4. NOT an input: strike · volatility · expected return" · H: 6 s

N090 · The expected return.
> 10 C: "✗ EXPECTED RETURN"

N091 · Five. A warrant is used. New shares, or old ones?
> 10 C: "Q5. Warrant → new / old shares?" · H: 4 s

N092 · New ones.
> 10 C: "NEW"

N093 · Six. The offer is below the conversion price. What does the bond stay?
> 10 C: "Q6. Offer < conversion price → ?" · H: 4 s

N094 · A debt.
> 10 C: "DEBT"


## What comes off before you divide?

N095 · Imagine the last step of every valuation. You have the value of the business, and want the price of one share. What do you add, and what do you take off, before you divide?
> 11 C: "Operating value → + ? − ? → ÷ shares" · H: 16 s

N096 · You add the cash and the stakes in other firms. You take off the debts, the minority's part, and the value of all warrants and promised shares. Then you divide by the old shares.
> 11 M: "CASH apart, beta 0, no interest inside · < 20 / 20–50 add stake; > 50 less minority at market | WARRANT new shares; treasury stock (equity + money) ÷ (old + new); option value: off, ÷ old | CONVERTIBLE = bond + call; in the money: shares in, debt out | premium = intrinsic + time; BS: S K t r σ; σ and t lift both | European, no dividend"

N097 · Look into your own wallet. Do you have a voucher with a date on it? Then you own an option. What's its strike price, and when does it end?
> 11 C: "Your task: find one option you already hold"

N098 · And what did you do with yours, asks Akash? The paper's still here. Nazeer folds it up again. I bought the thousand shares, for ten thousand rupees, when they were at sixty. This is only the copy. And I sold them at once, idiot that I am. Then came the good years.
> 11 S: a yellow paper folded along old creases

N099 · Which year was it, asks Padmini? The year when rice was so expensive? Then you sold at the very top, she says. Just nobody told you.
> 11 C: "Next time: cyclical firms, holding companies, online firms"
