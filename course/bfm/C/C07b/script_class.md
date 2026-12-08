# C07b · "Every bond in its bucket, and the capital behind the trading book" · CLASS EDITION (script c3, with cue sheet)
* Status: **c3 DRAFT (2026-12-08).** c3 = c2 plus fixes from review_c2 (ADOPT WITH FIXES: M1 checks N024b–c, N042b–c, N082a–b; M2 AFS bond vs share N024–N024a; M3 numericals / practice / map_nodes created; Lows: N031a, N045a, greeting) and listener_C07b_c2 (clarity 7, flow 6: Primary Dealers N005a, 25 % trap after the 5 % rule, InvIT / REIT cut to three lines, HFT speed N041, bridge N045, Basel aside dropped, zones before rates, short position N058, rates mnemonic N068a, net position charged in full, dates moved to the end, IFR tie N077, below the line N081). c2 was: Owner, 2026-12-08: "No to fix the lesson length; it can vary; write the lesson with clarity." c1 (kept as `script_class_c1.md`) reviews: content review_c1 ADOPT WITH FIXES (0 H · 3 M · 9 L); listener reviews on the spoken text only: Claude agent 8 / 7 / 7 / 8, Gemini 6.5 / 5 / 7 / 6. c2 answers them and takes over C07's capital chapter: the warm-up no longer repeats itself; the bucket is decided by plan and, for bonds, by the SPPI test, with shares as the one stated exception (AFS by an irrevocable choice at purchase; on sale its reserve goes to the Capital Reserve: review_c1 M1); the framework's dates said once (began April 2024, now held in the 2025 Directions: L2); current rule before old (L1); HTM profit route net of tax (L3); every bucket's speed and destination (L4); InvIT / REIT taught inside valuation and placed in FVTPL (L5, L6), no longer a "news item"; the trading book taught here, then its capital charge (moved from C07 c5; C07 review_c5 M1 and M4: Basel's 10-day VaR is for own-model banks, Indian banks use the Standardised Duration Method; the charge is for the trading book; forex and gold already need capital across the whole bank); zones and disallowances said with their logic and a memory pattern, not read as a table, and nothing that needs the screen; one rule-date line (M3); IFR linked to the buckets, Local Area Banks and "below the line" explained, the old 2 % figure on the trap card (L7); subsidiaries card (L8); new greeting opening (L9).
* Plan: course/bfm/C/plans_C.md §C07b. Course order v5: C07 → C07b → C08. C08's warm-up answers this lesson's homework (50 bps) and picks up its preview (exporter and bank, same rupee).
* Syllabus: C2.3 (investment classification, valuation and IFR, as placed in the plan); C5.2 market-risk capital (duration method and disallowances).
* Facts: `research/bfm/facts/C5.1-C5.3_C07.md` rows F15, F20, F22–F34 (the shared C07 sheet). Sums: `numericals.md`. Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI Investment Portfolio Directions 2025 (updated 1 Oct 2026; framework in force since 1 Apr 2024) · IFR discontinued 18 May 2026 · InvIT / REIT valuation 22 Sep 2026 · trading book = HFT since 1 Apr 2024 (RBI/2023-24/128) · Capital Adequacy Directions 2025, Ch IV Sec D (market risk) · Market Risk Directions 2026 (issued 21 Sep 2026, effective 1 Apr 2027) · as at 31 December 2026".
* Greeting / goodbye: greeting "Nice to see you again, everyone. Last class we watched Meera's trading desk; today we open the cupboard where all the bank's bonds are kept."; goodbye "That's every bond in its bucket, and the capital behind the trading drawer. Enjoy the evening; next class, the bank starts using derivatives." (the second sentence is the promise C08's greeting picks up).
* Opening shape: (b) one trap question at 0:00, greeting after (C07 opens with the greeting and the story).
* Story: South Bank, Chennai (illustrative). Meera's trading bonds sit in the HFT drawer; the bank's other investments fill the three buckets.
* Holds: questions at least 3 s; one-step sums 10 s; retell 10 s.
* Not in this video: treasury limits and VaR (C07); bond prices and duration (C05, C06); full CRAR, specific-risk tables and operational risk (B06–B07b).
* Confusion points: (1) the bucket is decided by plan, on day one, and the SPPI test for bonds (N009–N024); (2) four speeds and where gains and losses go (N025–N044); (3) trading book = the HFT drawer alone (N045–N048); (4) the duration method, zones, and vertical vs horizontal disallowance (N051–N071); (5) old vs new: 25 % HTM cap, HFT + AFS, IFR (N032, N047, N077–N083).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Pictures: a cupboard with three buckets and a drawer inside the third (ch 1–2); a speedometer (ch 2); a row of fifteen boxes in three coloured zones (ch 3).

---

## Warm-up

N001 · Before we even say hello, a quick question.

N001a · Can a bank move its bonds from one account book to another every April, just to show a better profit?
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: a bond hopping between two ledgers, a "profit ↑" sticker · H: 3 s

N002 · Keep your guess. By the middle of the class, you will know the answer and the reason.
> 1 C: corner card "Move bonds every April? (answer soon)"

N003 · [warmly] Nice to see you again, everyone. Last class we watched Meera's trading desk; today we open the cupboard where all the bank's bonds are kept.
> 1 S: notebook page; title "Every Bond in Its Bucket"

N004 · First, last class's homework: a bank's brokered deals this year total four thousand crore. What is the most one ordinary broker may get?
> 1 C: card "Brokered deals ₹4,000 cr · one broker at most?" · H: 5 s

N005 · Two hundred crore, which is five per cent of four thousand.

N005a · And Primary Dealers, the specialist firms RBI appoints to deal in government bonds, sit outside that cap.
> 1 S: keys "4000 × 5 % = 200" · 2 N: "₹200 crore ✓ · Primary Dealers outside the cap" [F11]

N006 · That broker cap was about how the bank buys.

N006a · Today is about what happens after it buys: where each investment sits, and how it is valued.
> 1 S: camera pulls back from Meera's desk to a big cupboard

N007 · By investments, we mean everything the bank buys to hold or to trade: government bonds, company bonds, shares and mutual fund units.
> 1 C: card "Investments = bonds · shares · mutual fund units · …" · 2 N: "Outside the buckets: own subsidiaries, joint ventures, associates" [F27]

N008 · Why does the place matter?

N008a · Because it decides two things: how often the investment is valued, and whether a fall in its price cuts this year's profit.
> 1 S: three empty buckets inside the cupboard · 2 M: branch root "Investment buckets"

## Chapter 1 · Three buckets, chosen by what the bank plans to do

N009 · These rules began in April twenty twenty-four.

N009a · RBI has since gathered them into one rulebook, the Investment Portfolio Directions of twenty twenty-five.
> 1 S: chapter title "1 · Three buckets" · 2 C: card "Framework since 1 Apr 2024 · now in the Investment Portfolio Directions 2025" [F27]

N010 · Two ground rules come first. The bank holds its securities only in demat form, that is, electronically, never as paper certificates.
> 1 C: card "Securities only in demat (electronic) form" [F27]

N011 · And on the day it buys, the bank must decide and record which bucket each security goes into.

N011a · That choice depends on what the bank plans to do with it.
> 1 C: card "Bucket decided and recorded at purchase · depends on the plan" [F27]

N012 · Bucket one is Held to Maturity, H-T-M. The plan is to keep the bond till it matures, and simply collect its interest.
> 1 S: bucket 1 labelled "HTM · keep" [F28]

N013 · Think of a fixed deposit you never break. You don't care what it would fetch today, because you are not selling it.
> 1 S: fixed-deposit receipt beside bucket 1

N014 · Bucket two is Available for Sale, A-F-S. The plan is to collect interest, but to sell if a good chance comes.
> 1 S: bucket 2 labelled "AFS · keep or sell" [F30]

N015 · Bucket three is Fair Value Through Profit and Loss, F-V-T-P-L. Fair value simply means today's market price.
> 1 S: bucket 3 labelled "FVTPL · fair value = today's market price" [F31]

N016 · This bucket takes everything that does not fit the first two, like shares and mutual fund units.
> 1 N: "FVTPL = everything else" [F31]

N017 · And inside bucket three there is a small drawer called Held for Trading, H-F-T.

N017a · Meera's bonds sit here, because she buys them to sell quickly at a profit.
> 1 S: drawer inside bucket 3 labelled "HFT · Meera" [F27, F31]

N018 · So the picture is: keep; keep or sell; everything else; and a trading drawer inside the last one.
> 1 B: underline "keep · keep or sell · everything else · trading drawer" · 2 M: node "three buckets"

N019 · For a bond to enter the first two buckets, the plan is not enough.

N019a · It must also pass a test called S-P-P-I, Solely Payments of Principal and Interest.
> 1 C: card "SPPI = Solely Payments of Principal and Interest" [F28]

N020 · The test asks one plain question: does this security only pay interest, and then return the money lent? An ordinary bond passes.
> 1 N: "Ordinary bond: pays interest, returns principal → passes ✓" [F28]

N021 · A share fails, because its dividends can change and it never promises your money back.

N021a · A convertible bond fails too, because it can turn into shares.
> 1 N: "Share, convertible bond → fail SPPI" [F28]

N022 · So a share can never sit in Held to Maturity. It usually goes into F-V-T-P-L.
> 1 C: card "Share: never HTM · usually FVTPL" [F28, F31]

N023 · There is one exception. On the day it buys, the bank may choose A-F-S for a share it means to keep for long.

N023a · That choice can never be undone.
> 1 N: "Exception: AFS for a long-term share, chosen at purchase, irrevocable" [F30]

N024 · When such a share is finally sold, its reserve, gain or loss, goes to the Capital Reserve, not to profit.

N024a · An A-F-S bond is different. When it is sold, its reserve goes to profit.
> 1 C: card "AFS sold: share → reserve to Capital Reserve · bond → reserve to profit" [F30] · 2 M: node "SPPI test"

N024b · A quick one. A convertible bond: can it go into Held to Maturity?
> 1 S: pause card "Convertible bond → HTM?" · H: 3 s

N024c · No. It can turn into shares, so it fails the S-P-P-I test. It goes to F-V-T-P-L.
> 1 N: "Convertible → fails SPPI → FVTPL ✓" [F28, F31]

## Chapter 2 · Each bucket counts value at its own speed

N025 · Now the heart of the lesson. Each bucket values its investments at a different speed, and sends gains and losses to a different place.
> 1 S: chapter title "2 · Four speeds" · 2 S: speedometer beside the cupboard

N026 · Start with H-T-M. It is recorded at cost, the price paid.

N026a · Market price changes are not booked at all, because the bank is not planning to sell.
> 1 C: card "HTM: at cost · price changes not booked" [F28] · 2 S: needle at "at cost"

N027 · Because H-T-M bonds are meant to be kept, selling them is limited.

N027a · In a year, a bank may sell at most five per cent of its opening H-T-M value without RBI's approval.
> 1 C: card "HTM sales ≤ 5 % of opening carrying value a year (else prior RBI approval)" [F29]

N032 · Notice that the limit is on selling, not on holding.

N032a · Older books cap H-T-M itself at twenty-five per cent of investments. That cap went in April twenty twenty-four.
> 1 C: trap card "'HTM ≤ 25 % of investments' ✗ · no percentage cap ✓" [F28]

N028 · That opening value is called the carrying value.

N028a · It is simply what the bonds stand at in the bank's books on the first day of the year.
> 1 N: "Carrying value = book value at the start of the year" [F29]

N029 · Let's work one. The opening H-T-M carrying value is twelve thousand crore. What is the most the bank can sell this year without RBI's approval?
> 1 S: sum card "Opening HTM ₹12,000 cr · 5 % → ?" · H: 10 s

N030 · Six hundred crore. Twelve thousand times five per cent.
> 1 S: keys "12000 × 5 % = 600" · 2 N: "₹600 crore ✓" [F29]

N031 · Some sales are not counted in that five per cent.

N031a · For example, when RBI buys bonds in the market, the government buys back its bonds, or a company bond is downgraded and the bank sells.
> 1 C: card "Not counted: RBI / Government buybacks · issuer calls · sales after a downgrade or default · stressed-asset resolution · RBI-permitted · repo is not a sale" [F29]

N033 · If the bank sells an H-T-M bond at a profit, that profit first shows in this year's accounts.

N033a · Then, after tax and the share the law makes banks set aside, it moves to the Capital Reserve, kept apart from the year's normal profit.
> 1 N: "HTM sale profit → P&L → (net of tax & statutory reserve) → Capital Reserve" [F29]

N034 · Next, A-F-S. It is valued at market price at least every quarter.

N034a · The rise or fall goes into a separate account called the A-F-S Reserve, not into profit.
> 1 C: card "AFS: market price every quarter → AFS Reserve" [F30] · 2 S: needle at "quarterly → reserve"

N035 · So if A-F-S bonds fall in a quarter, the bank's profit is untouched. Only the A-F-S Reserve shrinks.
> 1 N: "AFS fall → reserve shrinks, profit untouched" [F30] (unrealised gains cannot fund dividends: fact sheet, card only)

N036 · Then F-V-T-P-L. It is valued at market price at least every quarter too, but every gain or loss goes straight into profit.
> 1 C: card "FVTPL: market price, at least quarterly → straight to profit" [F31] · 2 S: needle at "quarterly → profit"

N037 · One kind of unit in this bucket has its own rule: InvITs and REITs, that is, infrastructure and real estate investment trusts.
> 1 C: card "InvIT = infrastructure investment trust · REIT = real estate investment trust · sit in FVTPL" [F31, F33]

N038 · These trusts own things like toll roads and office buildings. Listed units take the exchange price; other units, the value the trust declares.
> 1 S: toll road and office tower, with unit certificates · 2 N: "Listed → exchange price · not listed → declared net asset value (NAV)" [F33]

N039 · If a trust declares no value, or its units hardly ever trade, each unit counts as just one rupee, a token value nobody can inflate.
> 1 C: card "No NAV declared, or hardly traded → ₹1 per unit (from 22 Sep 2026)" [F33] · 2 B: box "₹1"

N041 · Last, the H-F-T drawer. It sits inside F-V-T-P-L, but because it is traded every day, it is valued every day, straight into profit.

N041a · That is why Meera's loss showed up by noon.
> 1 C: card "HFT: valued daily → profit" [F31] · 2 S: needle at "daily → profit"

N042 · So, four speeds. H-T-M, never: it stays at cost. A-F-S, every quarter, into a reserve.

N042a · F-V-T-P-L, at least every quarter, into profit. And the H-F-T drawer, every day, into profit.
> 1 C: summary card "HTM cost · AFS quarterly → reserve · FVTPL quarterly → profit · HFT daily → profit" · 2 M: node "four speeds"

N042b · Try this. An A-F-S bond and an H-F-T bond each fall one crore this quarter. Where does each fall go?
> 1 S: pause card "AFS fall ₹1 cr → ? · HFT fall ₹1 cr → ?" · H: 5 s

N042c · The A-F-S fall goes to the A-F-S Reserve, so profit is untouched. The H-F-T fall hits profit straight away.
> 1 N: "AFS → reserve · HFT → profit ✓" [F30, F31]

N043 · Now you can see why the opening question matters.

N043a · If a bank could move bonds between buckets every April, it could hide losses or show gains at will.
> 1 S: corner card "Move bonds every April?" returns

N044 · So the answer is no.

N044a · A move needs the Board's approval and RBI's prior approval, and it is allowed only rarely, when the bank's business truly changes.
> 1 C: trap card "'Move every April' ✗ · Board + prior RBI approval, rare ✓" [F32]

## Chapter 3 · The trading drawer, and the capital behind it

N045 · So the H-F-T drawer is the one part whose price falls hit profit every day. That is why RBI asks for capital against it.

N045a · Last class left us with a question: what absorbs the trading losses that get through? The bank's own capital.
> 1 S: chapter title "3 · The trading drawer and its capital" · 2 S: a loss arrow landing on a cushion "capital"

N046 · Capital for which bonds? Only the ones the bank holds to trade. That group is called the trading book.
> 1 C: card "Trading book = what the bank holds to trade" [F26]

N047 · Since April twenty twenty-four, the trading book is the H-F-T drawer alone. Older books say H-F-T plus A-F-S; that is the old rule.
> 1 S: the HFT drawer glows; label "Trading book = HFT only" · 2 C: trap card "'Trading book = HFT + AFS' ✗ (old) · HFT only since 1 Apr 2024 ✓" [F26]

N048 · For the bonds and shares in that drawer, RBI makes the bank keep capital aside against price falls.

N048a · That is the capital charge for market risk.
> 1 C: card "Capital charge for market risk: bonds & shares → trading book · forex & gold → whole bank" [F22, F26]

N049 · Last class we met specific risk, from one issuer, and general market risk, from the whole market. Each has its own charge.
> 1 N: "Charge = specific risk + general market risk" [F15, F23]

N050 · The sums you will meet are on general market risk for bonds, so that is where we spend our time.
> 1 B: underline "general market risk (bonds)"

N052 · RBI prescribes one method, the Standardised Duration Method.

N052a · Books also mention a Maturity Method, which slots bonds only by the time they have left. India does not use it.
> 1 C: card "India: Standardised Duration Method ✓ · Maturity Method ✗" [F22]

N053 · Here is how the duration method works. Picture fifteen boxes in a row, called time bands, shortest bonds on the left, longest on the right.

N053a · Each bond goes into a box by how long it has left to run.
> 1 S: fifteen boxes in a row, short on the left, long on the right [F22]

N056 · The fifteen boxes are grouped into three zones. Zone one holds bonds with up to one year left.
> 1 S: zone one coloured "Zone 1: up to 1 year" [F22]

N057 · Zone two holds one to about three and a half years; the exact line is three point six years. Zone three takes the rest.
> 1 S: zones two and three coloured "Zone 2: 1–3.6 yrs · Zone 3: over 3.6 yrs" [F22]

N054 · For each bond, the bank asks: if yields rose, how much would this bond lose?

N054a · It multiplies the bond's modified duration, how sensitive its price is to yield, by an assumed rise in yield.
> 1 N: "Loss estimate = MD × assumed yield rise" [F22]

N055 · Short-term yields jump around more, so the short bonds in zone one get the biggest assumed rise, one per cent.

N055a · The rise shrinks along the row, down to zero point six per cent for the longest bonds.
> 1 N: "Assumed rise: 1.00 % (short) → 0.60 % (long)" [F22]

N058 · Inside a box, the bank may own some bonds, a long position, and have sold others it must deliver later, a short position.
> 1 S: one box with "Long" and "Short" side by side [F24]

N059 · You might think a long and a short in the same box simply cancel.

N059a · But two different bonds never move exactly together. A little risk is left over.
> 1 S: two price lines moving close, never identical

N060 · That leftover is called basis risk. So the bank keeps capital on five per cent of the matched amount. This is the vertical disallowance.
> 1 C: card "Vertical disallowance = 5 % of the matched amount, inside one box (basis risk)" [F24] · 2 B: box "5 %"

N061 · Let's try one. In one box, the bank is long one hundred crore and short sixty crore. What is the vertical disallowance?
> 1 S: sum card "Same box: long ₹100 cr · short ₹60 cr → ?" · H: 10 s

N062 · The matched amount is the smaller side, sixty crore. Five per cent of sixty is three crore.
> 1 S: keys "60 × 5 % = 3" · 2 N: "₹3 crore ✓" [F24]

N063 · Now match across boxes.

N063a · A long in one box against a short in another is a looser match, because short-term and long-term rates often move differently.
> 1 S: a long in one box joined by a line to a short in a distant box [F25]

N064 · So matching across boxes also needs capital. This is the horizontal disallowance, and its rate depends on how far apart the two boxes are.
> 1 C: card "Horizontal disallowance = matching across boxes" [F25]

N065 · Now the rates. Inside zone one, forty per cent. Inside zone two, or inside zone three, thirty per cent.
> 1 N: "Same zone: Zone 1 → 40 % · Zone 2 or 3 → 30 %" [F25]

N066 · If the boxes are in neighbouring zones, like one and two, or two and three, the rate is forty per cent.
> 1 N: "Neighbouring zones → 40 %" [F25]

N067 · And if one is in zone one and the other in zone three, the two ends, the rate is the full one hundred per cent.
> 1 N: "Zone 1 vs Zone 3 → 100 %" [F25]

N068 · The logic: the further apart the maturities, the less they move together, so the bigger the charge.

N068a · To remember it: forty, thirty, thirty inside the zones; forty next door; a hundred for the two ends.
> 1 B: arrow from Z1 to Z3 "further apart → bigger charge" · 2 C: table "Within Z1 40 % · within Z2 30 % · within Z3 30 % · neighbouring 40 % · Z1 vs Z3 100 %" [F25]

N069 · Let's try one. Zone one has a long of twenty crore.

N069a · Zone three has a short of ten crore. Zone two is empty. What is the horizontal disallowance?
> 1 S: sum card "Z1 long ₹20 cr · Z2 nil · Z3 short ₹10 cr → ?" · H: 10 s

N070 · The matched amount is the smaller side, ten crore.

N070a · Zone one against zone three is one hundred per cent, so the horizontal disallowance is ten crore.
> 1 S: keys "10 × 100 % = 10" · 2 B: ₹10 cr of the Z1 long joined to the Z3 short; the other ₹10 cr greyed "unmatched: stays in the net position" · 3 N: "₹10 crore ✓" [F25]

N071 · So the general market risk charge adds up four parts.

N071a · The net position left unmatched, charged in full; the vertical disallowance; the horizontal disallowance; and a charge for options.
> 1 C: card "General market risk = net position + vertical + horizontal + options" [F23]

N072 · Options are contracts that give a right to buy or sell later. You will meet them properly in a few classes.
> 1 N: "Options: later in this module (C09)"

N075 · A quick check. What does the five per cent vertical disallowance cover?
> 1 S: pause card "Vertical 5 % covers ?" · H: 3 s

N076 · Basis risk: two different bonds in the same box not moving exactly together.
> 1 N: "Basis risk ✓" [F24] · 2 S: ch 3 dims to a corner card

## Chapter 4 · The cushion that was removed

N077 · One last change touches the A-F-S and H-F-T price falls we saw. Banks used to keep a cushion called the Investment Fluctuation Reserve, I-F-R.
> 1 S: chapter title "4 · The cushion that was removed" · 2 C: card "IFR = Investment Fluctuation Reserve" [F34]

N078 · It was built out of profits, to absorb falls in the value of the bank's investments.
> 1 N: "IFR: from profits, against falls in investment values" [F34]

N079 · From eighteen May twenty twenty-six, commercial banks no longer keep it. Nor do Local Area Banks, which are small private banks serving a few districts.
> 1 C: trap card "'Commercial banks must keep 2 % IFR' ✗ · discontinued from 18 May 2026 ✓" [F34]

N080 · The money already in it moves to the bank's other reserves: the Statutory Reserve, the General Reserve, or the balance of profit and loss.
> 1 N: "Old IFR → Statutory Reserve / General Reserve / P&L balance" [F34]

N081 · It moves straight across, without passing through this year's profit.

N081a · Accountants call that a transfer below the line, meaning below the profit line.
> 1 B: line drawn under "Profit for the year"; arrow goes below it [F34]

N082 · But some kinds of bank still keep I-F-R: Small Finance Banks, Payments Banks, co-operative banks and Regional Rural Banks.
> 1 N: "Still keep IFR: Small Finance, Payments, co-operative, Regional Rural Banks" [F34]

N082a · Check yourself. On thirty-one December twenty twenty-six, must a Small Finance Bank keep I-F-R? And a commercial bank?
> 1 S: pause card "IFR: Small Finance Bank? · commercial bank?" · H: 5 s

N082b · The Small Finance Bank, yes. The commercial bank, no.
> 1 N: "SFB keeps IFR ✓ · commercial bank no ✓" [F34]

N083 · So if an option says a commercial bank must build I-F-R today, that is the old rule.
> 1 N: "Commercial bank, 31 Dec 2026: no IFR ✓" [F34] · 2 M: node "IFR removed"

N073 · One word on dates before we close. Your exam follows the rules in force on thirty-one December twenty twenty-six.
> 1 C: card "Your exam: rules as at 31 Dec 2026"

N074 · RBI has issued new market-risk rules that start on one April twenty twenty-seven, after that date.

N074a · They keep the duration method, so what you learned today stays useful.
> 1 C: card "Issued, coming 1 Apr 2027: Market Risk Directions 2026 · duration method carries on" [F22, F26] · 2 M: node "trading book & capital"

## Close

N084 · Imagine a new officer joins South Bank and asks you where the bank keeps its bonds. Answer her in your own words before I do.
> 1 S: Mind Map C branch "Investment buckets" with blank twigs · H: 10 s

N085 · Here is how I would say it.

N085a · Every security is held electronically, and gets its bucket on day one, by plan, and for bonds, by the S-P-P-I test.
> 1 M: twigs light "three buckets · SPPI test"

N086 · Keep is H-T-M, at cost. Keep or sell is A-F-S, quarterly, into a reserve.

N086a · Everything else is F-V-T-P-L, into profit, with the H-F-T drawer valued daily.
> 1 M: twig lights "four speeds"

N087 · Only the H-F-T drawer is the trading book, and it needs capital by the duration method.

N087a · Moving between buckets is rare, and I-F-R has gone for commercial banks.
> 1 M: twigs light "trading book & capital · IFR removed"

N088 · For homework, back to Meera's desk. Her new book has a B-P-V, basis point value, of three lakh. Her stop-loss is one crore fifty lakh.
> 1 C: homework card "BPV ₹3,00,000 · stop-loss ₹1.50 cr"

N089 · As we did last class, divide the stop-loss by the B-P-V. How many basis points can yields rise before she is stopped?

N089a · Next class opens with this one.
> 1 C: homework card adds "→ bps to trigger? (stop-loss ÷ BPV)"

N090 · And a question for next class. An exporter and our bank worry about the same rupee, from opposite sides.

N090a · How can both lock in today's rate?
> 1 S: preview card "Next class: exporter & bank, same rupee, opposite sides → how do both lock today's rate?"

N091 · [warmly] That's every bond in its bucket, and the capital behind the trading drawer. Enjoy the evening; next class, the bank starts using derivatives.
> 1 S: full branch glows; fade out
