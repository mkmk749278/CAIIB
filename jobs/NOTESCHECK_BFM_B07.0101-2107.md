# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B07 · 2027-01-01 21:07 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "B07",
 "title": "Market Risk Capital and Duration Method",
 "line": "Price bonds, shares, and forex for market risk and build RWA.",
 "video": "yj1xDnHLySU",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Market risk to RWA", "arms": [ [ "What is charged", [ "Bonds & shares: HFT (trading book) only", "Forex & gold: entire bank, daily", "Standardised duration approach; no Tier 3" ] ], [ "Bond specific risk", [ "Govt 0%; good bonds 0.28 / 1.13 / 1.8%", "Unrated 9%; BB-below & SRs 13.5%", "Derivatives: 0% (except specific-bond futures)" ] ], [ "Duration & disallowances", [ "Duration × yield shock × market value", "15 bands, 3 zones; 5% vertical first", "Horizontal: 40/30 inside, 40 neighbour, 100 far" ] ], [ "Shares, forex & RWA", [ "Listed HFT shares: 11.25% + 9% = 20.25%", "Forex: 9% of higher of limit or actual", "Scale 1.2 / 2 / 1.1, then × 12.5" ] ] ] }
    }
   ]
  },
  {
   "t": "What gets charged, and where",
   "at": 65,
   "b": [
    { "p": "**Market risk** is price-move loss, met at **every business day’s close** using RBI’s **standardised duration approach**."
    },
    { "sides": [ [ "HFT (trading book) only", "Bonds & shares", "HTM, AFS, and non-trading FVTPL stay in banking book." ], [ "Entire bank", "Forex & gold", "Charged across both books. Basel 3 abolished Tier 3." ] ]
    },
    { "p": "A matured unpaid bond carries **credit risk** only (NPA after 90 days)."
    }
   ]
  },
  {
   "t": "Bond specific risk: the issuer",
   "at": 282,
   "b": [
    { "p": "Every HFT bond carries **specific risk** (issuer trouble) plus **general market risk** (rate moves)."
    },
    { "head": [ "Issuer / instrument", "Specific risk charge" ], "row": [ [ "Central & State Govt; AAA/AA foreign sov.", "0%" ], [ "State-guaranteed; AAA to BBB corp; A to BBB foreign sov.", "0.28% (up to 6m), 1.13% (6m to 2y), 1.8% (>2y)" ], [ "Unrated corporate; BB to B foreign sov.", "9%" ], [ "BB & below corp; below B/unrated foreign sov.; Security Receipts", "13.5%" ] ]
    },
    { "p": "Swaps, FRAs, forex forwards, and general rate futures carry **0%** specific risk (except specific-bond futures). Short selling in India is barred except **derivatives** and **Central Govt** securities."
    }
   ]
  },
  {
   "t": "General risk: duration method",
   "at": 482,
   "b": [
    { "p": "Charge = **Modified Duration × Yield Shock × Market Value**. Shock: **1%** (up to 1y) down to **0.6%** (>7.3y). **15 bands** in **3 zones** (4 + 3 + 8)."
    },
    { "calc": { "t": "₹100 cr Govt bond, MD 4, shock 0.7%", "keys": [ "100", "×", "4", "×", "0.007", "=" ], "a": "₹2.8 crore", "note": "Zero credit/specific risk, still needs ₹2.8 cr capital." }
    },
    { "p": "Each currency has its own ladder; no cross-currency offset."
    }
   ]
  },
  {
   "t": "Vertical & horizontal offsets",
   "at": 631,
   "b": [
    { "p": "Longs and shorts in a band do not move identically (**basis risk**). Disallowances run in fixed order: **vertical first**, then within zones, neighbouring zones, far ends, plus **net position** (and **options** if held)."
    },
    { "head": [ "Offset step", "Disallowance %" ], "row": [ [ "1. Vertical (inside each time band)", "5% of matched (smaller side)" ], [ "2. Horizontal within Zone 1", "40%" ], [ "3. Horizontal within Zone 2 or Zone 3", "30%" ], [ "4. Neighbouring zones (1 to 2 or 2 to 3)", "40%" ], [ "5. Far ends (Zone 1 vs Zone 3)", "100% (no relief)" ] ]
    },
    { "trap": "“Vertical disallowance is 10%.” Wrong. 10% is Basel’s maturity method; India’s duration method uses **5%**."
    }
   ]
  },
  {
   "t": "Shares, forex, and scaling",
   "at": 987,
   "b": [
    { "p": "**Listed HFT shares** (gross): **11.25%** specific + **9%** general = **20.25%**. Unlisted shares and subsidiary/associate/JV shares stay in banking book."
    },
    { "p": "**Forex & gold**: **9%** (100% risk weight) on the **higher of Board overnight limit or actual open position**, on top of credit risk. (From Apr 2027: actual position only; simplified scaling 1.3 / 3.5 / 1.2; separate CVA rules.)"
    },
    { "head": [ "Risk class", "Scaling factor (since Apr 2024)" ], "row": [ [ "Interest rate", "× 1.2" ], [ "Equity", "× 2.0" ], [ "Foreign exchange & gold", "× 1.1" ] ]
    },
    { "p": "Multiply scaled total by **12.5** (not old 11.11) for **Market-Risk RWA**."
    }
   ]
  },
  {
   "t": "Worked case: full trading desk",
   "at": 1371,
   "b": [
    { "p": "Bonds: ₹0.5 + ₹2 = **₹2.5 cr**. HFT shares: **₹20 cr**. Forex: limit **₹100 cr** vs actual **₹60 cr**."
    },
    { "steps": [ [ "Raw", "Bonds ₹2.5 cr; shares 20 × 20.25% = ₹4.05 cr; forex 100 × 9% = ₹9 cr." ], [ "Scale", "(2.5 × 1.2) + (4.05 × 2) + (9 × 1.1) = 3 + 8.1 + 9.9 = **₹21 cr**." ], [ "RWA", "21 × 12.5 = **₹262.5 crore**." ] ]
    }
   ]
  },
  {
   "t": "Worked case: zone ladder",
   "at": 1518,
   "b": [
    { "p": "Vertical done: **₹0.27 cr**. Leftovers: Z1 (3.5L, 1.5S), Z2 (1L, 2.2S), Z3 (0.5L, 1S)."
    },
    { "steps": [ [ "In zones", "Z1: 1.5×40%=0.6 (2L left); Z2: 1×30%=0.3 (1.2S); Z3: 0.5×30%=0.15 (0.5S). Sum: **₹1.05 cr**." ], [ "Across", "Z1 to Z2: 1.2×40%=**0.48** (Z1 0.8L left). Z1 to Z3: 0.5×100%=**0.5** (0.3L left)." ], [ "Total RWA", "0.27 + 1.05 + 0.48 + 0.5 + 0.3 = **₹2.6 cr** -> × 1.2 × 12.5 = **₹39 crore**." ] ]
    }
   ]
  },
  {
   "t": "Three common market-risk traps",
   "at": 1214,
   "b": [
    { "trap": "“Divide market-risk charge by 9% (× 11.11) for RWA.” Wrong. That was old Basel 1; today’s RBI rule multiplies by **12.5**."
    },
    { "trap": "“AFS bonds carry market-risk capital, and banking-book forex does not.” Wrong. Only HFT bonds carry market risk, while forex and gold are charged across the whole bank."
    },
    { "trap": "“Charge forex on actual position even when the Board limit is higher.” Wrong. At 31 Dec 2026, charge 9% on whichever of limit or actual is higher."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1685,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "State-guaranteed HFT bond of ₹50 cr with 3 years left. Specific risk charge?", "Bond has 15 years left. Assumed yield change under RBI duration method?", "Zone 3 has 0.5 cr net long and 0.3 cr net short. Within-zone disallowance?", "Forex limit ₹60 cr, actual open position ₹75 cr. Raw forex capital charge?", "Raw charges: interest rate ₹1 cr, equity ₹0.5 cr, forex ₹2 cr. Market-risk RWA?", "Security receipts in trading book: what specific risk charge?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1685,
   "b": [
    { "ask": [ "**₹0.9 crore (₹90 lakh).** Over 2 years = 1.8%; 50 × 0.018.", "**0.6%.** Applies to every band above 7.3 years.", "**₹0.09 crore.** Matched 0.3 × 30% (Zone 2/3 within-zone rate).", "**₹6.75 crore.** Actual ₹75 cr is higher than ₹60 cr limit; 75 × 9%.", "**₹55 crore.** Scaled: 1.2 + 1 + 2.2 = 4.4 cr; × 12.5 = 55.", "**13.5%.** Same rate as BB & below corporate bonds." ]
    },
    { "p": "Got one wrong? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1836,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "RBI market-risk method?", "Standardised duration approach" ], [ "What is charged where?", "Bonds/shares: HFT only; forex/gold: whole bank" ], [ "Good bond specific ladder?", "0.28% (<=6m), 1.13% (6m to 2y), 1.8% (>2y)" ], [ "Duration ladder structure?", "15 time bands in 3 zones (4 + 3 + 8)" ], [ "Disallowance rates?", "5% vertical; 40/30 in-zone; 40 neighbour; 100 far" ], [ "Listed HFT shares charge?", "20.25% (11.25% specific + 9% general)" ], [ "Forex capital base?", "9% on higher of Board limit or actual" ], [ "Scaling & RWA multiplier?", "× 1.2 (IR), × 2 (Eq), × 1.1 (FX), then × 12.5" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] At four in the afternoon, bond yields jump twenty basis points, and a portfolio of Government of India securities sitting on your bank's trading desk drops in value before the closing bell, even though the Government will never default.
[15] That brings us straight back to last class's puzzle. A hundred crore of Government of India bonds held for trading carry zero credit risk weight. Does zero credit risk mean they need no capital at all?
[32] No. The Government will not default, that part is true. Yet when interest rates rise, bond prices fall, and the bank loses money without anyone defaulting. That price-move loss is market risk, and RBI requires capital against it.
[50] Today we work out how much. By the end of class, you will turn a bank's bonds, shares, and currency positions into market-risk risk-weighted assets, RWA, which we can add to the RWA of its loans.
## Chapter 1 · What gets charged, and how
[65] Market risk is the risk of losing money because market prices move: interest rates, share prices, or exchange rates.
[73] Not every bond a bank owns carries this charge. Under RBI's investment rules, a bank sorts its securities into three buckets: held to maturity, HTM; available for sale, AFS; and fair value through profit and loss, FVTPL, meaning investments whose market price swings flow straight into profit and loss. Inside that third bucket sits a drawer called held for trading, HFT, for securities bought to sell soon at a profit. Which of those sits in the trading book?
[110] Only held for trading. Since April twenty twenty-four, the trading book means HFT and nothing else. HTM, AFS, and the non-trading part of FVTPL all sit in the banking book and carry credit-risk capital, just like the loans we weighed last class.
[129] Now separate what gets charged where. Interest-rate instruments, mainly bonds, and equities are charged for market risk only in the trading book. Foreign exchange and gold, however, are charged across the whole bank, banking book and trading book alike, because an open currency position anywhere in the bank can lose money overnight.
[150] So RBI tracks three market-risk classes: interest rate, equity, and foreign exchange with gold tucked inside it.
[158] Notice how often the bank must meet this charge: not just once a quarter, but at the close of every business day, with trading positions marked to market every single day.
[170] One sharp edge case. Suppose a bond has matured and the issuer has not paid. Does it still carry a market-risk charge?
[182] No. Once a bond matures, there is no market price left to move, only the question of whether the issuer pays. So it carries credit-risk capital only, and after ninety days unpaid it is weighted like a non-performing asset, an NPA.
[198] For this charge, RBI prescribes the standardised duration approach, the standardised approach using the duration method for interest rates. Remember that exact name; it came up in December twenty twenty-three.
[212] Basel also permits banks to use internal models, and a second Basel method called the maturity method. In India, neither is used for Pillar One market-risk capital.
[223] One outdated name to cross off. Basel's nineteen ninety-six market-risk amendment created a special Tier Three capital usable only for market risk. Basel Three abolished it. Today, market risk is met from the same capital stack as credit risk.
[241] Quick scope check before we price bonds. A bank's foreign currency position sits in its banking book, not its trading book. Is it charged for market risk?
[255] Yes, because foreign exchange and gold are charged across the entire bank. And an AFS bond?
[266] No market-risk charge, because AFS sits in the banking book under credit risk. So bonds and shares are charged only if held for trading; forex and gold are charged across the whole bank, every evening, by the standardised duration approach.
## Chapter 2 · Who issued the bond? The specific risk charge
[282] Now those held-for-trading bonds. For every bond, RBI separates two distinct risks: first, whether this specific issuer could run into trouble, which is specific risk; second, how much the bond moves if general interest rates shift for everyone, which is general market risk. You calculate both charges and add them together.
[307] Start with specific risk, which works like a compact credit weight set by who issued the bond and how much life it has left. Central and State Government securities carry zero percent.
[319] Notice you only need one three-step ladder by remaining life for good issuers. A bond that a State Government only guarantees takes zero point two eight percent up to six months, one point one three percent from six months to two years, and one point eight percent over two years.
[336] Investment-grade corporate bonds, rated triple A down to triple B, follow that same three-step ladder. Below that, double B and lower carry thirteen and a half percent, and unrated bonds carry nine percent.
[350] Now foreign sovereigns and bad-loan paper. Foreign governments rated triple A or double A take zero. Single A to triple B take the same three steps by maturity as a State guarantee. Double B to single B take nine percent, and below B or unrated take thirteen and a half percent. Security receipts, the paper an asset reconstruction company issues when it buys bad loans from a bank, also carry thirteen and a half percent.
[379] Your turn on the calculator; stop the video if you need longer. The trading desk holds fifty crore of a State-guaranteed bond with three years left. What is its specific risk charge?
[401] Check your figure. Three years is over two years, so the rate is one point eight percent. Fifty times zero point zero one eight gives zero point nine crore, or ninety lakh.
[413] A few interest-rate derivatives carry no specific risk charge at all: interest-rate swaps, forward rate agreements, forex forwards, and general interest-rate futures, because no single bond issuer stands behind them. The one exception is a future on a specific bond, where that bond's issuer still matters.
[433] One Indian market rule to note: banks in India cannot sell short, meaning selling a security they do not own, except in derivatives and Central Government securities. So almost every short position you meet comes from those two.
[449] Quick check on specific risk. An unrated corporate bond in the trading book: what specific charge?
[459] Nine percent. And a Central Government bond?
[466] Zero, because the sovereign issuer is not in doubt. Specific risk is only about the issuer: Government zero, good bonds in three steps by maturity, unrated nine, weakest and security receipts thirteen and a half.
## Chapter 3 · When rates move: the duration method
[482] Now move to the second question for those same Government bonds: general market risk, the price swing when interest rates move across the economy.
[494] A brief reminder from your JAIIB days: modified duration tells you roughly what percent a bond's price falls when its yield rises by one percentage point. The treasury module builds duration in full; here we simply plug it in.
[510] RBI measures how much a bond would lose if yields rise by a prescribed shock. The bond's sensitivity charge is simply modified duration, times the assumed yield change, times the bond's market value.
[523] If the paper asks for the change in price as a percentage, put a minus sign in front of that same product. Yield up, price down.
[532] The assumed yield shock depends on how much life the bond has left. Up to one year, RBI assumes a full one percent yield move. From there it steps down gradually to zero point six percent for bonds with more than seven point three years left, because long-term yields swing less sharply than short-term rates and duration already magnifies length. Learn the two ends; past questions have given the figure for the middle bands.
[559] RBI sorts bonds into fifteen time bands, grouped into three zones. Zone one covers up to one year in four bands. Zone two covers one year to three point six years in three bands. Zone three covers everything longer in eight bands. Four plus three plus eight makes fifteen bands.
[582] Put our homework bond in its band. One hundred crore of a Government bond, five years left, modified duration four. Five years falls in the four-point-three to five-point-seven year band, where the assumed yield change is zero point seven percent. What is its general market risk charge?
[611] One hundred times four is four hundred. Multiply four hundred by zero point seven percent, zero point zero zero seven, and you get two point eight crore. A Government bond with zero credit risk and zero specific risk still needs two point eight crore of capital against rate moves.
[631] Every bond on the desk gets that rupee price-loss figure and drops into its band: bonds the bank owns are long positions that lose when rates rise, while short positions, such as a swap side that gains when rates rise, sit opposite them. Can a long and a short in the very same band cancel each other out completely?
[656] Not completely. Two different bonds in the same band never move in lockstep, and that leftover mismatch is called basis risk. So RBI disallows a small slice of every match inside a band: five percent of the matched amount. That is the vertical disallowance, described as a small proportion of matched positions in each time band, the exact wording tested in December twenty twenty-four.
[683] Matched simply means the smaller of the two sides. Suppose one band holds long sensitivities of four crore and short sensitivities of three crore. The matched amount is three crore. Five percent of three, three times zero point zero five, gives a vertical disallowance of zero point one five crore, leaving one crore of net long to carry forward.
[707] Watch one classic trap here. Basel's maturity method, which India does not use, charges ten percent for vertical disallowance. India's duration method charges five percent.
[720] Now the leftovers from each band try to offset sideways across different bands, which triggers the horizontal disallowance, because rates at different maturities do not move together either. Keep the rates in two pairs: within zone one is forty percent, while within zone two or zone three is thirty percent.
[740] Across zones, matching two neighbouring zones, one with two or two with three, carries forty percent. Matching the far ends, zone one against zone three, carries one hundred percent, meaning you get no capital relief at all for that offset.
[757] The sequence is fixed: first inside each band, the vertical; second inside each zone; third between neighbouring zones; fourth between zone one and zone three. Whatever remains unmatched at the end is the net position, charged in full.
[775] Carry our one crore of net long forward to see the whole chain in action. Suppose zone one finishes with net long one crore, zone two has net short zero point six crore, and zone three has net short zero point two crore. Zones one and two are neighbours at forty percent. What is their disallowance?
[804] The smaller side is zero point six. Multiply zero point six by forty percent, zero point four, and you get zero point two four crore. Zone one still has zero point four crore of net long left.
[818] Hold our tally for a second: we have zero point one five from inside the band and zero point two four from neighbouring zones one and two. Zones two and three are both short, so nothing matches between them. That leaves zone one's leftover zero point four of long against zone three's zero point two of short, the far ends at one hundred percent. What is the far-zone disallowance, and what is the final net position?
[856] Matched is zero point two, and at one hundred percent the disallowance is zero point two crore. What stays unmatched, zero point two of long, is the net position charged in full: another zero point two crore. A horizontal disallowance case like this appeared in June twenty twenty-three.
[875] Add all four pieces together: vertical zero point one five, neighbouring zones zero point two four, far zones zero point two, and final net position zero point two. What is the total?
[894] Zero point seven nine crore of general market risk. Notice how much the disallowances matter: the plain net position was only zero point two crore, yet the full charge is nearly four times that.
[907] That covers three of the four components RBI lists for general market risk: net position, vertical disallowance, and horizontal disallowance. The fourth is a separate charge for options whenever a bank holds them. And each currency gets its own maturity ladder, with no offsetting across different currencies.
[926] Quick practice inside one zone. Inside zone three, one band has a net long of zero point five crore and another has a net short of zero point three crore. What is the within-zone disallowance?
[948] Matched is zero point three, and inside zone three the rate is thirty percent: zero point three times zero point three gives zero point zero nine crore. And which disallowance always runs first, vertical or horizontal?
[966] Vertical, inside each band, always runs first. Say the rate-risk rule once out loud: duration times yield move times value into fifteen bands and three zones; five inside a band, forty and thirty inside zones, forty across neighbours, one hundred across far ends.
## Chapter 4 · Shares, currencies, and turning it all into R-W-A
[987] Now move from bonds to the other two market-risk shelves: listed shares and foreign exchange.
[995] Listed shares held for trading carry two charges, both on the gross holding: eleven point two five percent for specific risk on the company, plus nine percent for general market risk on the stock market. Add them together and you get twenty point two five percent.
[1011] Take forty crore of listed shares in the trading book. Forty times eleven point two five percent, zero point one one two five, is four point five crore. Forty times nine percent, zero point zero nine, is three point six crore. Together that is eight point one crore.
[1028] Keep clear which shares sit here: listed shares held for trading. Shares in the bank's own subsidiaries, associates, and joint ventures, along with unlisted shares, belong in the banking book under credit risk.
[1042] Now foreign exchange and gold. The net open position is what the bank is left holding in each foreign currency at day's end, bought minus sold, which the treasury module builds in full. The Board sets a ceiling on how much can stay open overnight, called the net overnight open position limit.
[1061] Under today's rule, foreign exchange and gold open positions carry a hundred percent risk weight, meaning a nine percent capital charge. And RBI applies that nine percent to the limit or the actual open position, whichever is higher.
[1077] RBI charges on the limit even when today's actual position is smaller because tomorrow morning the dealers are free to use the full limit, so capital must already sit behind what the bank is allowed to risk.
[1090] Try one quick figure. A bank's overnight limit is eighty crore, and its actual open position at the close is fifty crore. What is the forex capital charge before scaling?
[1107] The higher of eighty and fifty is eighty. Eighty times nine percent, zero point zero nine, gives seven point two crore.
[1115] If an exam question asks for the risk weight on forex open positions, answer one hundred percent, since nine percent capital corresponds to a hundred percent weight. If it asks for market-risk RWA, the answer comes out higher, because RBI first scales the nine percent charge up. That is our next step.
[1136] Remember also that this forex charge sits on top of credit-risk capital on the same currency deals: credit risk covers the counterparty defaulting, while market risk covers the exchange rate moving.
[1148] One change is on its way: from April twenty twenty-seven, forex capital will shift to nine percent of the actual open position only, using the shorthand method of the larger of total net longs or total net shorts plus gold, excluding permanent overseas capital. It had not started on the thirty-first of December twenty twenty-six, the rule date for a May or June twenty twenty-seven paper, so use the higher of limit and actual, which came up in December twenty twenty-six.
[1178] Now turn all three capital charges into market-risk RWA in two steps. First, RBI scales each class up using transition scaling factors in place since April twenty twenty-four: multiply the interest-rate charge by one point two, equity by two, and forex by one point one.
[1197] Second, multiply that scaled total by twelve point five to get market-risk RWA. Twelve point five is simply one divided by Basel's eight percent minimum, converting a capital charge into an RWA number you can add straight to credit RWA.
[1214] Watch out for older study notes that divide by nine percent, using eleven point one one. That was RBI's old Basel One rule. Today's RBI text specifies twelve point five, so if both appear in options, choose twelve point five.
[1230] Run one scaling sum on your calculator. Interest-rate charge one crore, equity charge half a crore, forex charge two crore. What is the market-risk RWA?
[1253] Scale each piece first: one times one point two is one point two; zero point five times two is one; two times one point one is two point two. Add them: one point two plus one plus two point two equals four point four crore. Multiply four point four by twelve point five, and you get fifty-five crore of market-risk RWA.
[1276] Do not memorise this next footnote for today's calculations, just recognise the direction if a current-affairs question mentions it. From April twenty twenty-seven, RBI's September twenty twenty-six Market Risk Directions introduce the simplified standardised approach, raising scaling factors to one point three, three point five, and one point two, and aligning specific risk rates to Basel's figures like zero point two five instead of zero point two eight, while keeping the duration ladder.
[1307] At that same April twenty twenty-seven date, credit valuation adjustment risk, CVA, the drop in a derivative's value when the other side's credit weakens, moves out of counterparty credit risk into its own separate Directions under a basic approach. For a May or June twenty twenty-seven paper, sums use today's method; the April changes can only come as a what-is-changing question.
[1332] Quick recap before our full trading-desk case. What is the combined capital charge on listed shares held for trading?
[1343] Twenty point two five percent, eleven point two five specific plus nine general. And forex is nine percent of what?
[1354] The higher of the limit and the actual open position. So shares cost twenty point two five percent, forex nine percent on the higher of limit or actual. Then scale by one point two, two, and one point one, and multiply by twelve point five.
## A trading-desk case
[1371] Now price one complete bank trading desk at the close of a business day. Bonds have a specific risk charge of zero point five crore and a general market risk charge of two crore. Listed shares held for trading are twenty crore. Forex has a Board limit of one hundred crore and an actual open position of sixty crore. Let us work it in three steps.
[1395] Step one: work out the three raw charges before scaling. Bonds: zero point five plus two. Shares: twenty crore at twenty point two five percent. Forex: limit one hundred against actual sixty, at nine percent. Take your time.
[1427] Bonds: zero point five plus two equals two point five crore. Shares: twenty times twenty point two five percent, zero point two zero two five, gives four point zero five crore. Forex: the higher of one hundred and sixty is one hundred, and one hundred times nine percent is nine crore.
[1446] Step two: apply the three scaling factors, one point two, two, and one point one, and add them up.
[1465] Bonds: two point five times one point two is three crore. Shares: four point zero five times two is eight point one crore. Forex: nine times one point one is nine point nine crore. Three plus eight point one plus nine point nine gives twenty-one crore.
[1483] Step three: convert that twenty-one crore scaled charge into market-risk RWA.
[1496] Twenty-one times twelve point five equals two hundred and sixty-two point five crore of market-risk RWA, ready to add straight into the bank's total RWA alongside loans.
[1507] Don't let two easy slips catch you here: charging forex on the sixty-crore actual when the hundred-crore limit is higher, or multiplying by twelve point five before scaling.
[1518] Take a pen for one more desk, and this time only the ladder, because the paper has set the zones as a case. Vertical matching is done and cost zero point two seven crore. Here is what is left, in crore. Zone one: three and a half long, one and a half short. Zone two: one long, two point two short. Zone three: half long, one short.
[1541] Start inside each zone. What does the matching cost, and what is left in each?
[1571] Zone one matches one and a half at forty percent: zero point six, and two long is left. Zone two matches one at thirty percent: zero point three, and one point two short is left. Zone three matches half at thirty percent: zero point one five, and half short is left. Together, one point zero five.
[1591] Now go across the zones, neighbours first and the far ends last. What does that cost, and what is left at the end?
[1623] Zone one is two long and zone two is one point two short, so one point two matches at forty percent: zero point four eight. Zone two is now empty. Zone one still has zero point eight long, and zone three takes half of a crore from it at one hundred percent: zero point five. Zero point three long is left, and it is charged in full.
[1647] You have every piece now. Add them up for the general market risk charge, then scale it and turn it into RWA.
[1674] The five pieces add to two point six crore. Scaled by one point two, that is three point one two. Times twelve point five: thirty-nine crore of RWA.
## Past-exam round
[1685] Now an eight-question exam round in recent paper style. Keep a rough count as we go. Question one: what is the exact name of the approach RBI prescribes for market-risk capital?
[1702] The standardised duration approach. Next, question two: under the duration method, what percentage of the matched position is the vertical disallowance?
[1718] Five percent. Next, question three: a bond has fifteen years left to maturity. What is its assumed change in yield?
[1732] Zero point six percent, which covers every band above seven point three years. Next, question four: how many time bands and how many zones sit in the duration maturity ladder?
[1750] Fifteen time bands in three zones. Next, question five: what is the specific risk charge on security receipts held in the trading book?
[1765] Thirteen and a half percent. Next, question six: a bank's total market-risk charge after scaling is eight crore. What is its market-risk RWA?
[1783] One hundred crore, from eight times twelve point five. Next, question seven: the Board's forex limit is sixty crore, while the actual open position at close is seventy-five crore. What is the forex capital charge before scaling?
[1806] Six point seven five crore: this time the actual seventy-five crore is higher, and seventy-five times zero point zero nine is six point seven five. Last one, question eight: which tier of capital was once allowed only for market risk and was abolished under Basel Three?
[1829] Tier Three capital. Whichever question slipped, you know where to look: what is charged, the duration sums, or the scaling step.
## The shelf from memory
[1836] The whole desk again, and this time you talk first. What is charged, and where?
[1845] Bonds and shares only if held for trading; forex and gold across the whole bank, every evening, by the standardised duration approach. Second, issuer risk?
[1860] Specific risk is zero for Government, three life steps for good bonds, nine for unrated, and thirteen and a half for the weakest and security receipts. Third, rate risk?
[1876] Duration times yield move times value, into fifteen bands and three zones; five inside a band, forty and thirty inside zones, forty across neighbours, one hundred across the far ends, plus the net position in full. And fourth, shares, forex and the road to RWA?
[1899] Shares twenty point two five percent; forex nine percent on the higher of limit or actual; scale by one point two, two, and one point one, then multiply by twelve point five.
## Close
[1910] That closes the puzzle from the start of class: even a zero-credit-risk Government bond on the trading desk carries real capital once rates can move against it.
[1920] One quick number to carry into next class. Suppose a bank's gross income, roughly its net interest income plus net other income, was three hundred crore, three hundred and sixty crore, and four hundred and twenty crore over the last three years. Work out the three-year average and keep it in mind.
[1937] Next class we open the third Pillar One bucket: not borrowers, not market prices, but operational risk from people, systems, and processes failing, and how RBI prices it into capital.
[1949] That is the bank's entire trading desk weighed. Keep that three-year average handy; in the next class it turns into capital.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
