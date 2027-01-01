# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C05 · 2027-01-01 21:09 IST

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
 "id": "C05",
 "title": "Bond price, YTM, current yield & dirty price",
 "line": "Price bonds, compute YTM and dirty price, and classify SLR.",
 "video": "Z5-1DJ82w5g",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "Bonds, Yields & Dirty Price", "arms": [ [ "G-secs & STRIPS", [ "Dated G-secs: 3 to 50 years", "Non-comp: 5% Central, 10% State", "STRIPS include State G-secs" ] ], [ "SLR & buckets", [ "G-secs SLR; corp/oil non-SLR", "All holdings electronic", "HTM, AFS, FVTPL (HFT inside)" ] ], [ "Price & YTM", [ "Price & yield move inversely", "Semi-annual: halve rate, 2× periods", "Double half-year YTM" ] ], [ "Dirty & curve", [ "Quote clean, settle dirty (30/360)", "Broken-period interest to P&L", "Zeros remove reinvestment risk" ] ] ] }
    }
   ]
  },
  {
   "t": "G-secs, auctions & holidays",
   "at": 105,
   "b": [
    { "head": [ "G-sec rule", "Detail" ], "row": [ [ "Central G-secs", "T-Bills (91/182/364d), CMBs (<91d), dated 3 to 50 yrs (not old 5 to 40)" ], [ "State G-secs (SGS)", "Dated bonds only; half-yearly coupon on ₹100 face" ], [ "Non-competitive quota", "Up to 5% Central issue, 10% State issue (e-Kuber, weighted avg price)" ], [ "Holiday payment", "Coupon: next working day; maturity redemption: previous working day" ] ]
    },
    { "p": "RBI’s Public Debt Office keeps the register; banks hold excess gilt-edged paper for safety, liquidity, and steady coupon."
    }
   ]
  },
  {
   "t": "Bond varieties & STRIPS",
   "at": 202,
   "b": [
    { "p": "Seven varieties: fixed-rate, floating-rate (T-Bill + spread), zero-coupon (no reinvestment risk), STRIPS, callable (issuer calls if rates fall), putable (holder exits if rates rise), step-up, and convertible debentures."
    },
    { "p": "STRIPS split coupons and principal into zero-coupon G-secs (5-yr bond = 10 coupons + 1 principal = 11 pieces; not auctioned; AFS/FVTPL; no P&L on stripping). Since 12 Jun 2025, fixed-coupon State G-secs (≤14 yrs, ≥₹1,000 cr) also qualify. Reassembling on e-Kuber is reconstitution."
    }
   ]
  },
  {
   "t": "SLR, demat & three buckets",
   "at": 318,
   "b": [
    { "sides": [ [ "Approved SLR", "Unencumbered gilt", "Central dated G-secs, T-Bills, CMBs, State G-secs, and STRIPS." ], [ "Non-SLR", "Excluded from SLR", "Corporate bonds, debentures, and oil or fertiliser special bonds." ] ]
    },
    { "p": "All holdings must be electronic (G-secs in RBI SGL; corporate debt in demat). RBI 2025 buckets: HTM, AFS, and FVTPL (with HFT inside FVTPL)."
    },
    { "trap": "“HFT is a separate third bucket beside HTM and AFS.” Wrong. HFT sits inside FVTPL."
    }
   ]
  },
  {
   "t": "Bond price & semi-annual trap",
   "at": 438,
   "b": [
    { "p": "Fair price = present value of cash flows discounted at Yield to Maturity (YTM). Indian G-secs pay half-yearly: halve coupon, halve YTM, double periods."
    },
    { "calc": { "t": "1-yr ₹100 bond, 8% half-yearly, 10% YTM", "keys": [ "104", "÷", "1.05", "÷", "1.05", "+", "3.81", "=" ], "a": "₹98.14", "note": "Period 1: 4 ÷ 1.05 = 3.81; Period 2: 94.33." }
    },
    { "trap": "“Use annual rate on a semi-annual G-sec.” Wrong. Halve rate and double periods."
    }
   ]
  },
  {
   "t": "Three yields & YTM shortcut",
   "at": 684,
   "b": [
    { "p": "Current yield = annual coupon ÷ market price (ignores capital gain). Approx YTM = (coupon + periodic gain) ÷ average of face and price; for half-yearly bonds, double the half-year YTM."
    },
    { "calc": { "t": "3-yr ₹100 G-sec, 8% half-yr, price ₹96", "keys": [ "4.6667", "÷", "98", "×", "200", "=" ], "a": "9.52%", "note": "Half-yr: 4 + (4÷6) = 4.6667; stopping at 4.76% is the trap." }
    },
    { "key": "Discount bond: YTM > Current Yield > Coupon. Premium: reverse."
    }
   ]
  },
  {
   "t": "Clean price, dirty price & P&L",
   "at": 869,
   "b": [
    { "p": "NDS-OM quotes clean price; actual settlement uses dirty price = clean price + accrued (broken-period) interest."
    },
    { "head": [ "Instrument", "Accrued interest day-count" ], "row": [ [ "Indian dated G-secs", "30 / 360 (every month = 30 days)" ], [ "Treasury Bills", "Actual / 365" ], [ "Listed corporate bonds", "Actual / Actual" ] ]
    },
    { "p": "Unquoted rated corporate bonds take ≥50 bps credit spread over G-secs; FBIL (not FIMMDA) publishes G-sec valuations."
    },
    { "trap": "“Capitalise broken-period interest into bond cost.” Wrong. Expense it to Profit and Loss."
    }
   ]
  },
  {
   "t": "Yield curve & bond risks",
   "at": 1028,
   "b": [
    { "head": [ "Curve / risk", "Meaning" ], "row": [ [ "Normal vs inverted", "Normal slopes upward; inverted slopes downward (10-yr < 1-yr)" ], [ "Zero-coupon curve", "Built from discount bonds; avoids constant-reinvestment assumption" ], [ "3 G-sec risks", "Interest-rate risk, reinvestment risk, and liquidity risk" ], [ "Extra bond risks", "Corporate bonds add credit risk; callable bonds add call risk" ] ]
    },
    { "key": "Zero-coupon bonds and STRIPS eliminate reinvestment risk completely."
    }
   ]
  },
  {
   "t": "Case: Meera’s ₹10 cr G-sec",
   "at": 1134,
   "b": [
    { "p": "₹10 cr face, 8.10% half-yearly G-sec, 2 yrs left, clean ₹98, 40 days after last coupon."
    },
    { "calc": { "t": "Current yield", "keys": [ "8.1", "÷", "98", "×", "100", "=" ], "a": "8.27%" }
    },
    { "calc": { "t": "Approx annual YTM (half-yr 4.55)", "keys": [ "4.55", "÷", "99", "×", "200", "=" ], "a": "9.19%" }
    },
    { "calc": { "t": "Dirty price per ₹100 (30/360)", "keys": [ "8.1", "×", "40", "÷", "360", "+", "98", "=" ], "a": "₹98.90", "note": "Pay ₹9.89 cr; ₹9 lakh broken-period interest to P&L." }
    }
   ]
  },
  {
   "t": "Your turn",
   "at": 1271,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "1. Are Government oil and fertiliser special bonds approved SLR securities?", "2. A 6.40% coupon bond (face ₹100) trades at ₹96. Find its current yield.", "3. What is the non-competitive bidding quota in State G-sec auctions?", "4. A 9% G-sec quotes clean ₹102.50, 60 days after coupon. Find dirty price.", "5. A 7.2% G-sec quotes clean ₹101.20, 90 days after coupon. Find dirty price." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1271,
   "b": [
    { "ask": [ "1. No. Oil and fertiliser special securities are non-SLR.", "2. 6.67% (6.40 ÷ 96 × 100).", "3. 10%. 5% is the Central G-sec quota.", "4. ₹104.00. Accrued = 9 × 60 ÷ 360 = ₹1.50; 102.50 + 1.50 = ₹104.00.", "5. ₹103.00. Accrued = 7.2 × 90 ÷ 360 = ₹1.80; 101.20 + 1.80 = ₹103.00." ]
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1415,
   "b": [
    { "gaps": [ [ "Dated G-sec tenor & non-comp?", "3 to 50 yrs; 5% Central, 10% State" ], [ "Holiday: coupon vs maturity?", "Coupon next day; maturity previous day" ], [ "State G-sec STRIPS (Jun 2025)?", "Fixed coupon, ≤14 yrs, ≥₹1,000 cr" ], [ "Three investment buckets?", "HTM, AFS, FVTPL (HFT inside FVTPL)" ], [ "Semi-annual bond rule?", "Halve coupon & YTM; double periods" ], [ "Discount bond yield order?", "YTM > Current Yield > Coupon" ], [ "G-sec, T-Bill, corp day-count?", "30/360; Actual/365; Actual/Actual" ], [ "Broken-period interest rule?", "Expense to P&L, never capitalise" ], [ "What removes reinvestment risk?", "Zero-coupon bonds or STRIPS" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] This afternoon RBI raises the policy repo rate. Meera, South Bank's bond dealer in Chennai, watches her government bonds on screen drop in market value even though every bond still pays the exact same coupon.
[15] Does a fixed coupon keep a bond's value flat, or do higher interest rates push bond prices straight down?
[26] Keep that guess. First, last class's homework: the launch years of NDS, RTGS, NDS-OM and NEFT. Say all four before I do.
[42] NDS in February two thousand two, RTGS in March two thousand four, NDS-OM in August two thousand five, and NEFT in November two thousand five.
[53] And reaching back two classes to reserves: what percentage of NDTL must commercial banks hold as SLR today?
[65] Eighteen percent of NDTL, in cash, gold, excess CRR, Standing Deposit Facility or SDF balances parked overnight with RBI, or unencumbered approved securities.
[82] Bonds keep returning across exam cycles: bond cases in December twenty twenty-three, current-yield sums in July twenty twenty-four, and full blocks on G-secs and STRIPS in June and December twenty twenty-six.
[95] Tonight we cover the types of bonds, price them on a basic calculator, and work through current yield, YTM, dirty price, and the yield curve.
## Opening Branch Moment
## Chapter 1 · The Bond Family, Varieties, SLR, and Categories
[105] Start with the basics. A bond is a tradable loan where the investor is a creditor, not an owner, earning periodic interest and principal at maturity.
[115] Sovereign Government Securities, or G-secs, carry virtually zero default risk and are called gilt-edged securities.
[122] The Central Government issues Treasury Bills of ninety-one, one hundred eighty-two, and three hundred sixty-four days, Cash Management Bills under ninety-one days, and dated securities from three up to fifty years.
[136] Older guides still print five to forty years for dated G-secs; go by today's calendar of three to fifty years. RBI's Public Debt Office keeps the register.
[146] State Governments issue only dated bonds: State Government Securities, formerly called State Development Loans. They also pay half-yearly coupons on a face value of one hundred rupees.
[158] December twenty twenty-five set these as three statements to judge together, so keep every distinction crisp.
[165] RBI sells them in auctions on e-Kuber, RBI's core banking platform. Small investors may bid non-competitively up to five percent of a Central issue and ten percent of a State issue, allotted at the weighted average price.
[180] Banks hold gilt-edged paper beyond their SLR minimum because it keeps the book safe and liquid, earns a steady coupon, and can be sold any day. June twenty twenty-six asked that directly.
[193] Note the holiday rule: a coupon falling on a holiday is paid on the next working day, while a maturity redemption is paid on the previous working day.
[202] Now walk through all seven bond varieties in two clean groups.
[206] First, fixed-rate bonds pay a constant coupon. Second, floating-rate bonds reset periodically to a Treasury Bill benchmark plus a fixed spread.
[216] Third, zero-coupon bonds pay no periodic interest; they are issued at a discount and redeemed at par, removing reinvestment risk completely.
[226] Fourth, STRIPS, Separate Trading of Registered Interest and Principal of Securities, splits each half-yearly coupon and final principal into standalone zero-coupon G-secs.
[239] STRIPS no longer cover only Central G-secs, since twelfth June twenty twenty-five.
[244] All transferable SLR Central G-secs qualify, plus fixed-coupon State Government Securities with up to fourteen years left and at least one thousand crore rupees outstanding.
[255] The reverse step is reconstitution: reassembling the stripped pieces back into the original G-sec on e-Kuber. STRIPS and reconstitution appeared repeatedly in December twenty twenty-six.
[268] How many pieces do you get? A five-year bond pays ten half-yearly coupons. So ten coupon pieces, and one more for the principal. Eleven. And RBI does not auction them. They are only cut out of a bond that already exists.
[283] A bank may strip eligible G-secs held in its available-for-sale or trading portfolios, the AFS and FVTPL of our first class, and stripping itself books no profit or loss.
[295] Now the last three varieties, which add special features. Fifth, callable bonds let the issuer redeem early when rates fall, while putable bonds let the investor exit early when rates rise.
[307] Sixth, step-up bonds raise coupons on preset triggers. Seventh, convertible debentures turn debt into equity shares, lowering the issuer's debt burden.
[318] Now separate SLR from non-SLR. Approved SLR securities are unencumbered Central dated G-secs, T-Bills, CMBs, State Government Securities, and STRIPS.
[330] Corporate bonds, debentures, and special securities such as oil or fertiliser bonds are non-SLR.
[336] Banks must hold every security in electronic form, whether G-sec or corporate debt, listed or privately placed. G-secs sit in RBI's SGL account, corporate debt in a demat account.
[349] Break one major outdated trap: old books still teach three equal buckets of HTM, AFS, and HFT.
[358] Under RBI's consolidated twenty twenty-five Directions, the three investment categories are Held to Maturity, HTM; Available for Sale, AFS; and Fair Value Through Profit and Loss, FVTPL, with Held for Trading, HFT, sitting as a sub-category inside FVTPL.
[378] Quick check on bonds and SLR. First: do corporate bonds ever count toward a bank's SLR?
[389] No, corporate bonds are non-SLR. Second: can a bank hold privately placed corporate debentures in physical certificate form?
[402] No, banks must hold all investments strictly in demat form. Third: can a fixed-coupon State Government Security with ten years left and two thousand crore rupees outstanding be stripped today?
[419] Yes, since twelfth June twenty twenty-five, fixed-coupon State Government Securities up to fourteen years and at least one thousand crore rupees qualify.
[428] G-secs count for SLR, corporate and special bonds do not. Everything sits in demat, and HFT lives inside FVTPL.
## Chapter 2 · Bond Price: Present Value of Cash Flows
[438] Now let us solve Meera's opening puzzle. Quick bridge: what are today's three investment categories?
[449] HTM, AFS, and FVTPL, with HFT inside FVTPL.
[455] A bond's fair price equals the present value of all future cash flows, discounted at its Yield to Maturity, or YTM. That is the yearly return you get if you buy today and keep the bond to the end.
[468] To discount on an ordinary basic calculator without a power key, simply divide repeatedly by one plus the periodic rate.
[476] When market yields rise, the denominator grows, every discounted cash flow shrinks, and the bond price falls. When yields fall, prices rise, but incoming coupons must be reinvested at lower rates.
[489] Never assume a one-for-one shortcut: a one percent rate hike does not cut every bond price by one percent; the exact drop depends on maturity and duration, which we measure next class.
[502] That settles Meera's screen: her coupon stayed fixed, while RBI's rate hike raised the discount rate and pushed bond prices down.
[510] First worked sum: a three-year annual-coupon bond, face value one thousand rupees, coupon eight percent, YTM nine percent.
[519] Because YTM nine percent is above the eight percent coupon, you already know the price sits below one thousand.
[526] Year one pays eighty rupees. Divide eighty by one point zero nine: seventy-three point three nine.
[533] Year two pays eighty again. Divide by one point zero nine twice: sixty-seven point three three.
[539] Year three pays one thousand eighty. Divide by one point zero nine three times: eight hundred thirty-three point nine six.
[547] Add all three keeping full decimals: nine hundred seventy-four rupees sixty-nine paise.
[553] Now the classic exam trap: Indian dated G-secs pay coupons half-yearly, not annually.
[559] Work a two-year G-sec: face value one hundred rupees, seven percent coupon paid half-yearly, YTM eight percent.
[568] Halve the coupon to three rupees fifty paise, halve the yield to four percent, and double two years into four half-year periods.
[576] Divide three point five zero by one point zero four once, twice, and three times.
[581] That gives three point three seven, three point two four, and three point one one.
[586] Period four pays one hundred three rupees fifty paise. Divide by one point zero four four times: eighty-eight point four seven.
[594] Add all four: ninety-eight rupees nineteen paise. Forget to halve, and you get ninety-eight rupees twenty-two paise, the commonest wrong choice.
[604] Your turn. A one-year bond, face value one hundred, pays an eight per cent coupon in two half-yearly parts, and the yield to maturity is ten per cent. Find its price.
[630] Period one: four divided by one point zero five is three point eight one. Period two: one hundred four divided by one point zero five twice is ninety-four point three three.
[641] Add them: ninety-eight rupees fourteen paise. If you matched that, your calculator rhythm is solid.
[647] Quick check on price and yield. First: if market yield equals coupon rate, does the bond trade at discount, par, or premium?
[660] At par. Second: for a five-year semi-annual bond yielding nine percent, what periodic rate and period count do you use?
[672] Four point five percent across ten half-yearly periods.
[676] Price and yield sit on a see-saw. And semi-annual means halve the rate and double the periods. Most wrong answers come from forgetting one of the two.
## Chapter 3 · Yields, Accrued Interest, Clean vs Dirty Price, and Spreads
[684] Now yield measures and dirty price. Quick bridge: for a premium bond, is YTM higher or lower than its coupon?
[697] Lower, because paying above par creates a redemption loss at maturity that pulls total return below coupon.
[704] Now three yields that people mix up.
[707] Coupon yield is annual coupon over face value. Current yield is annual coupon over market price, ignoring any capital gain or loss at maturity.
[717] Yield to Maturity, YTM, is the bond's internal rate of return if held to maturity, assuming coupons are reinvested at YTM.
[726] On a basic calculator, use the YTM approximation: annual coupon plus annualised capital gain, divided by the average of face value and market price.
[737] Work a four-year bond: face value one thousand rupees, annual coupon eighty-four rupees, trading at nine hundred sixty rupees.
[745] Current yield: eighty-four divided by nine hundred sixty, times one hundred, equals eight point seven five percent.
[752] For YTM, the yearly capital gain is forty divided by four, ten rupees. Add eighty-four to get ninety-four.
[759] Average price is nine hundred eighty. Ninety-four divided by nine hundred eighty, times one hundred, gives nine point five nine percent.
[768] Watch the semi-annual trap in YTM: for a half-yearly bond, use the half-year coupon over half-year periods to get the half-year yield, then double it.
[778] Try it: a three-year G-sec, face value one hundred rupees, eight percent paid half-yearly, priced at ninety-six. Pause if you need a calculator: what is its approximate annual YTM?
[804] Half-year coupon is four rupees. Gain to par is four rupees over six half-years, zero point six six six seven. Add them: four point six six six seven.
[815] Average price is ninety-eight. Divide to get four point seven six percent per half-year, then double it to nine point five two percent a year. Stopping at four point seven six is the trap.
[826] Sometimes the options sit so close together that the approximation cannot choose. Then the paper usually gives you two prices. A three-year bond with a seven percent coupon is worth ninety-seven point four two at a yield of eight percent, and ninety-four point nine four at nine percent. It trades at ninety-six. Where is its yield?
[847] Between eight and nine. From eight to nine, the price falls by two point four eight. We need a fall of only one point four two. How far along the way is that?
[865] Zero point five seven. So the yield is eight point five seven percent.
[869] Now step to secondary trading between coupon dates. The price quoted on screen is the clean price.
[876] Because the seller held the bond after the last coupon, the buyer adds accrued, or broken-period, interest.
[883] Clean price plus accrued interest equals dirty price, which sets the actual cash settled.
[889] Watch the day-count trap: Indian dated G-secs use thirty over three hundred sixty, treating every month as thirty days.
[897] By contrast, T-Bills use Actual over three hundred sixty-five, and listed corporate bonds use Actual over Actual.
[905] Work a trade: five crore rupees of a seven point two percent G-sec at a clean price of one hundred one rupees forty paise, seventy days after its last coupon.
[915] Accrued interest per hundred: seven point two times seventy, divided by three hundred sixty, equals one rupee forty paise.
[923] Add it to clean price: one hundred one point four zero plus one point four zero gives a dirty price of one hundred two rupees eighty paise.
[932] Five crore times one hundred two point eight zero, divided by one hundred: Meera pays five crore fourteen lakh rupees. Out of that, seven lakh rupees is broken-period interest.
[944] RBI's accounting rule: charge that seven lakh rupees of broken-period interest to Profit and Loss, never capitalise it into acquisition cost.
[952] Corporate bonds yield more than equivalent G-secs; that extra gap is the credit spread for default and liquidity risk.
[960] RBI also sets a floor for corporate bonds that nobody quotes: if they are rated, at least fifty basis points over the equivalent G-sec yield. And remember: FBIL, Financial Benchmarks India Private Limited, publishes G-sec valuation prices today, not FIMMDA, the fixed-income market association.
[980] Quick check on clean and dirty price. First: which price is quoted on NDS-OM, clean or dirty?
[992] Clean price. Second: which day-count convention applies to accrued interest on an Indian dated G-sec?
[1003] Thirty over three hundred sixty. Third: should a bank capitalise broken-period interest into the bond's purchase cost?
[1014] No, RBI requires broken-period interest to be expensed to Profit and Loss.
[1019] So on G-secs, quote the clean price, settle at the dirty price using thirty over three sixty, and charge broken-period interest to Profit and Loss.
## Chapter 4 · Yield Curve Shapes and Bond Risks
[1028] Last piece: the yield curve and bond risks. Quick bridge: what is the extra yield on a corporate bond over an equivalent G-sec called?
[1041] Credit spread, or quality spread, which widens as credit quality weakens.
[1046] Plot yields across maturities for the same credit quality, and you get the yield curve.
[1051] Three shapes: a normal curve slopes upward because investors demand higher yields for longer maturities.
[1058] A flat curve shows similar yields across tenors, while an inverted curve slopes downward with short yields above long yields.
[1067] Desks also read a zero-coupon yield curve, built from pure discount bonds with no interim coupons, which avoids YTM's constant-reinvestment-rate assumption.
[1077] Even default-free G-secs carry three risks: interest-rate risk, larger for longer maturities; reinvestment risk on coupons when rates fall; and liquidity risk in thinly traded papers.
[1091] Corporate bonds add credit risk, and callable bonds add call risk when falling rates trigger early redemption.
[1098] Quick check on the curve. First: on an inverted yield curve, are ten-year yields higher or lower than one-year yields?
[1109] Lower, because an inverted curve slopes downward. Second: which sovereign bond variety eliminates reinvestment risk completely?
[1122] Zero-coupon bonds or STRIPS, because they pay no interim coupons.
[1127] So even sovereign bonds carry rate, reinvestment, and liquidity risk, and the curve maps yields across time.
[1134] Now give Meera one linked trade where every number feeds the next. She buys ten crore rupees face value of an eight point one zero percent G-sec, paid half-yearly, two years left, at a clean price of ninety-eight, forty days after its last coupon.
[1151] Step one: what is its current yield?
[1162] Eight point one zero divided by ninety-eight, times one hundred: eight point two seven percent, above the coupon because it trades at a discount.
[1171] Step two, pause if you need a calculator: what is its approximate annual YTM using the semi-annual method?
[1192] Four point zero five per half-year, plus a gain of two rupees over four half-years, zero point five zero, equals four point five five. Divide by average price ninety-nine to get four point five nine six percent, then double to nine point one nine percent.
[1209] Notice the clean order for a discount bond: YTM nine point one nine, above current yield eight point two seven, above coupon eight point one zero.
[1219] Step three: find accrued interest and dirty price per hundred. Give the keys a go yourself before I go on.
[1238] Thirty over three sixty: eight point one zero times forty, divided by three hundred sixty, equals ninety paise. Dirty price is ninety-eight rupees ninety paise.
[1248] Step four: how much cash does South Bank pay, and where does the broken-period interest go?
[1261] Nine crore eighty-nine lakh rupees in total. Nine lakh rupees of that is broken-period interest, charged to Profit and Loss, never added to cost.
[1271] Six questions from past papers, rebuilt with our own numbers. Question one: which of these is not an approved SLR security: Central dated G-secs, Cash Management Bills, STRIPS, or Government oil and fertiliser special bonds?
[1292] The oil and fertiliser special bonds. Special securities, like corporate bonds, are non-SLR.
[1299] Question two, no options, to two decimals: a bond has a six point four zero percent coupon on face value one hundred and trades at ninety-six. What is its current yield? Try it on the calculator; stop the video if you need longer.
[1326] Six point six seven percent: six point four zero divided by ninety-six, times one hundred.
[1333] Question three: market rates fall sharply while a bank holds fixed-coupon G-secs. What happens to their prices, and to reinvestment risk?
[1347] Both rise: lower discount rates lift bond prices, while coupons must be reinvested at lower yields.
[1354] Question four: in State Government Security auctions, up to what share may go to non-competitive bidders?
[1365] Ten percent. Five percent is the Central G-sec figure, which is the trap.
[1370] Question five: what is reconstitution in G-secs?
[1377] Reassembling stripped coupons and principal back into the original bond on e-Kuber.
[1383] Question six, no options: a nine percent G-sec quotes a clean price of one hundred two rupees fifty paise, sixty days after its coupon. What is its dirty price per hundred?
[1406] One hundred four rupees. Nine times sixty divided by three hundred sixty is one rupee fifty paise of accrued interest, added to clean price.
## Close
[1415] Back to Meera's rate-hike afternoon: higher yields push prices down, semi-annual bonds halve rates and double periods, and G-secs quote clean but settle dirty on thirty over three sixty.
[1436] That covers all three parts: the seven bond varieties and SLR rules, present-value and dirty-price calculations, and current yield, YTM, and the yield curve.
[1447] Duration and Basis Point Value, BPV, which measure exactly how far a price swings, come next.
[1453] One practice sum before next time: a seven point two percent G-sec quotes a clean price of one hundred one rupees twenty paise, ninety days after its coupon. Find its dirty price.
[1464] And carry this teaser into next class: two three-year bonds both yield eight percent, one with annual coupons and one with zero coupons. When rates jump one percent, we will see which one falls more.
[1477] You can price a bond now with a basic calculator. Do that dirty price before the next class; we begin with it.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
