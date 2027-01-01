# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C07 · 2027-01-01 21:09 IST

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
 "id": "C07",
 "title": "Stop-Loss, BPV, VaR, NOOPL & Settlement Risk",
 "line": "Set desk limits, compute stop-loss triggers, NOOPL, VaR, and settlement losses.",
 "video": "gH6gHhGG-Lw",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Treasury risk limits & controls", "arms": [ [ "Offices & stop-loss", [ "Front deals, Back settles, Mid watches", "Board RMC sets limits; ALCO enforces", "Trigger bps = Stop-loss ÷ BPV" ] ], [ "Forex desk limits", [ "NOOPL ceiling 25% of capital; 9% charge", "AGL ceiling 6× capital across buckets", "Daylight limit exceeds overnight limit" ] ], [ "Credit & settlement", [ "Pre-settlement loss = replacement cost", "Settlement loss = full principal paid", "CLS (PvP) and CCIL (DvP) cure Herstatt" ] ], [ "VaR & risk rules", [ "VaR warns ahead; never worst loss", "Basel capital: 99%, 10-day (× √10)", "2-week leave; 5% ordinary broker cap" ] ] ] }
    }
   ]
  },
  {
   "t": "Why trading desks need brakes",
   "at": 55,
   "b": [
    { "p": "**Market risk** is loss from moving prices (interest rates, forex, bonds, shares, gold). Unlike a branch loan capped at principal plus interest, trading losses have no natural ceiling due to huge deal sizes, **leverage** (10× borrowed funds means a 10% drop wipes out equity), and rapid price moves."
    },
    { "head": [ "Office", "Role" ], "row": [ [ "Front Office", "Deals in bonds, forex, and derivatives" ], [ "Back Office", "Settles and confirms (no self-confirmation)" ], [ "Mid-Office", "Measures risk daily; reports independently to ALCO" ] ]
    }
   ]
  },
  {
   "t": "Stop-loss and who sets it",
   "at": 171,
   "b": [
    { "p": "A **stop-loss** is a pre-fixed loss amount where a position must be cut, like a fuse. The **Board’s Risk Management Committee** approves limits yearly; **ALCO** (Asset Liability Committee) enforces them; Mid-Office watches and escalates."
    },
    { "calc": { "t": "₹100 cr bond, MD 5 (BPV ₹5 lakh), stop-loss ₹2 cr", "keys": [ "20000000", "÷", "500000", "=" ], "a": "40 bps", "note": "Bigger BPV means fewer basis points to blow the fuse." }
    },
    { "trap": "Neither the dealer nor RBI sets stop-loss. Taking 1 bp as 0.1% instead of 0.01% gives 4 bps instead of 40."
    }
   ]
  },
  {
   "t": "NOOPL and 9% capital charge",
   "at": 413,
   "b": [
    { "p": "Net Overnight Open Position Limit (**NOOPL**) caps currency risk left open overnight. RBI’s outer ceiling is **25% of total capital** (₹250 crore on ₹1,000 crore capital). Inside this ceiling, the Board sets limits and informs RBI; no prior RBI approval is needed."
    },
    { "p": "Multi-currency rule: convert each currency to rupees, sum all net longs, sum all net shorts, and take the **higher** total. Hold **9%** capital on that open position."
    },
    { "trap": "Never subtract shorts from longs, and never add longs and shorts together."
    }
   ]
  },
  {
   "t": "Gap limits and daylight limit",
   "at": 472,
   "b": [
    { "p": "**Aggregate Gap Limit (AGL)** caps mismatched currency dates across months, up to **6× total capital** (strong-system banks may use PV01 and VaR buckets instead). A bucket gap = inflows minus outflows."
    },
    { "p": "Example: Month 1 (+8 million), Month 2 (−10 million). With an Individual Gap Limit of 9 million, **Month 2** breaches (ignore sign). Aggregate ignoring signs = 18 million."
    },
    { "key": "Daylight limit is larger than overnight limit (dealer can close at screen), while stop-loss caps intraday loss."
    }
   ]
  },
  {
   "t": "Pre-settlement vs settlement",
   "at": 637,
   "b": [
    { "p": "**Credit risk** is the counterparty failing to pay. Deal: buy USD 1 million at ₹85 (₹8.50 crore) in 1 month."
    },
    { "sides": [ [ "Fails before settlement day", "Pre-settlement risk", "Loss = replacement cost. At ₹86, loss is ₹10 lakh; at ₹84, loss is zero." ], [ "Fails on settlement day", "Settlement risk", "You paid ₹8.50 crore and got no dollars. Loss = full ₹8.50 crore principal." ] ]
    },
    { "p": "**Herstatt risk** (1974) is cured by **CLS** (Payment versus Payment) for forex, and **CCIL DvP** (I: gross/gross; II: gross bonds, net money; III: net/net) for Indian bonds. Counterparty limits cap credit risk."
    }
   ]
  },
  {
   "t": "Value at Risk: advance warning",
   "at": 794,
   "b": [
    { "p": "**Value at Risk (VaR)** estimates how much a desk could lose tomorrow on a bad day (internal confidence: 95% to 99%). A 1-day 99% VaR of ₹1 crore means on 99 of 100 normal days loss stays ≤ ₹1 crore; on 1 day it can exceed ₹1 crore."
    },
    { "sides": [ [ "Looks back", "Back-testing", "Compares each day’s VaR with the desk’s actual loss." ], [ "Looks ahead", "Stress testing", "Tests rare crashes, like yields jumping 2% overnight." ] ]
    },
    { "trap": "“VaR is the worst possible loss and replaces stop-loss.” False. VaR warns before a loss, stop-loss acts after, and bank capital absorbs extreme crashes."
    }
   ]
  },
  {
   "t": "Basel 10-day VaR scaling",
   "at": 1121,
   "b": [
    { "p": "For regulatory capital under **Basel** rules, VaR is fixed at **99% confidence** over a **10-day holding period**. Good and bad days partly cancel out, so multiply 1-day VaR by **√10** (≈ 3.16), never by 10."
    },
    { "calc": { "t": "1-day VaR ₹1 crore scaled to 10 days", "keys": [ "10", "√", "×", "1", "=" ], "a": "₹3.16 crore" }
    },
    { "key": "Stretch 1-day VaR to 10 days by multiplying by square root of 10."
    }
   ]
  },
  {
   "t": "Desk safeguards & control names",
   "at": 924,
   "b": [
    { "head": [ "Control / Rule", "Requirement" ], "row": [ [ "Mandatory dealer leave", "Continuous 2-week leave each year so another pair of eyes runs the book" ], [ "Deal-size cap", "Stops a single ticket from blowing the stop-loss fuse" ], [ "Ordinary broker cap", "Max 5% of yearly brokered deal value; breach recorded & reported to Board" ], [ "Primary Dealers (PDs)", "Exempt from 5% broker cap (trade for themselves, not as middlemen)" ], [ "Three exam control groups", "Organisational (3 offices); Position/stop-loss (desk); Exposure ceilings (outsiders)" ] ]
    }
   ]
  },
  {
   "t": "Liquidity, FX & bond risks",
   "at": 982,
   "b": [
    { "head": [ "Risk type", "Meaning" ], "row": [ [ "Market liquidity risk", "Cannot sell an asset quickly without a steep discount" ], [ "Funding liquidity risk", "Bank itself runs short of cash to repay on time (ALCO watches)" ], [ "Transaction exposure", "Unsettled FX deals on the desk (covered by desk limits)" ], [ "Translation exposure", "Foreign branch books converted to rupees in accounts" ], [ "Economic exposure", "Long-term currency moves hurting borrowers’ future earnings" ], [ "Specific vs general risk", "Credit rating cut widens credit spread (specific); whole market move (general)" ] ]
    }
   ]
  },
  {
   "t": "Worked case: Coastal Bank",
   "at": 1182,
   "b": [
    { "p": "Capital ₹800 crore, Board NOOPL 20% (₹160 crore). Bond desk: ₹60 crore, MD 4, stop-loss ₹1.20 crore. FX longs: USD ₹95 cr, GBP ₹45 cr; shorts: EUR ₹60 cr, JPY ₹50 cr."
    },
    { "steps": [ [ "Bond BPV", "60 crore × 4 × 0.0001 = **₹2,40,000** per bp." ], [ "Stop-loss trigger", "1,20,00,000 ÷ 2,40,000 = **50 bps**." ], [ "Net open position", "Longs ₹140 cr vs shorts ₹110 cr; higher = **₹140 crore** (within ₹160 cr)." ], [ "Capital charge (9%)", "140 crore × 0.09 = **₹12.60 crore**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1339,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Three statements: (1) NOOPL and AGL need prior RBI approval; (2) Board RMC approves market-risk limits and ALCO ensures they are kept; (3) Mid-Office reports to ALCO independently. Which are correct?", "Capital is ₹1,200 crore. Longs: USD ₹110 cr, GBP ₹70 cr; shorts: EUR ₹135 cr, CHF ₹65 cr. Find open position and 9% capital charge.", "A ₹50 crore bond book has MD 6 and stop-loss ₹75 lakh. How many basis points trigger it?", "Three statements: (1) CLS uses PvP; (2) DvP I is gross bonds, net money; (3) DvP III is net for both. Which are correct?", "Yearly brokered deals total ₹4,000 crore. What is the maximum for one ordinary broker?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1339,
   "b": [
    { "ask": [ "**2 and 3 only.** The Board sets limits inside RBI’s ceilings and only informs RBI.", "**₹200 crore open; ₹18 crore capital.** Longs ₹180 cr vs shorts ₹200 cr (within 25% ceiling ₹300 cr); 9% of 200 = ₹18 crore.", "**25 bps.** BPV = 50 cr × 6 × 0.0001 = ₹3 lakh; 75 lakh ÷ 3 lakh = 25 bps.", "**1 and 3 only.** DvP I is gross for both; gross bonds with net money is DvP II.", "**₹200 crore.** 5% of ₹4,000 crore = ₹200 crore (Primary Dealers are exempt)." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1493,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Who sets vs enforces stop-loss?", "Board RMC sets; ALCO enforces; Mid-Office watches" ], [ "Stop-loss trigger formula?", "Stop-loss ÷ BPV" ], [ "NOOPL & AGL RBI outer ceilings?", "NOOPL 25% of capital; AGL 6× capital" ], [ "Multi-currency NOOPL & capital %?", "Higher of total longs or shorts; 9% capital" ], [ "Pre-settlement vs settlement loss?", "Replacement cost vs full principal paid" ], [ "What is VaR NOT?", "Never the worst possible loss" ], [ "Basel VaR confidence & scaling?", "99%, 10-day: multiply 1-day VaR by √10" ], [ "Ordinary broker cap & exemption?", "5% of yearly brokered value; PDs exempt" ], [ "Mandatory dealer leave?", "Continuous 2 weeks every year" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Twelve noon at South Bank's treasury desk. Dealer Meera started the morning holding one hundred crore rupees of government bonds. By lunchtime, two crore rupees of that value has vanished.
[13] Nobody cheated her, and no borrower defaulted. New bonds simply started paying higher interest this morning, pulling down the market price of Meera's older bonds.
[23] Two questions hit the desk right away: who has the authority to stop Meera, and at what exact number?
[35] Keep one more question in mind too: once Meera is stopped, is the bank actually safe for the rest of the day?
[45] You already know the bond seesaw from our last two classes: when market yields rise, bond prices fall, and that is where Meera's two crore went this morning.
[55] A loss caused by market prices moving is called market risk. It covers interest rates, exchange rates, bond and share prices, even gold.
[65] On a treasury desk it is the biggest risk, because the desk holds things in order to trade them, and their prices change all day.
## Chapter 1 · Why anyone must stop her
[73] First, look at why a trading desk needs tighter brakes than a normal branch loan.
[78] When the branch lends ten lakh, the worst case is clear.
[82] The borrower never pays, and the bank loses the ten lakh plus the interest. No more.
[87] A trading desk is different. Its losses have no such natural limit, and three things make that dangerous.
[94] One: a handful of dealers handle very large amounts. A single deal can be worth hundreds of crores.
[102] Two: much of it is done with borrowed money. Dealers call that leverage.
[107] Here is why borrowed money matters. Say a desk holds bonds worth ten times the money it really has.
[113] Then a fall of just ten per cent in their price wipes out all of its own money.
[119] Three: prices move in minutes, and a loss, once taken, cannot be undone.
[125] So a desk needs two things that a branch loan does not.
[128] It needs someone who watches it all day, and a loss figure, fixed in advance, at which it must stop.
[135] First, who is watching her book?
## Chapter 2 · Who stops her: three offices
[138] Recall the three-office walls from our treasury organisation class: Meera deals in the Front Office, the Back Office settles and confirms so no dealer ever confirms her own trade, and Farhan sits in the independent Mid-Office measuring risk daily.
[154] Because Farhan's Mid-Office reports to ALCO, the Asset Liability Committee, independently of the treasury, and not to Meera's treasury head, he can stop her the same day.
[165] Watching alone is not enough. Farhan needs a clear rupee limit fixed before any loss starts.
## Chapter 3 · At what number: the stop-loss
[171] That number is the stop-loss. A stop-loss is a loss amount fixed in advance.
[177] When the loss reaches it, her position, meaning the bonds she holds, must be cut.
[183] It works like a fuse that blows when the current is too high.
[187] Who fixes Meera's stop-loss: Meera herself, the Reserve Bank, or the bank's own Board?
[197] Neither Meera nor RBI. A losing dealer will always want a little more room, and each bank's appetite for risk is different.
[206] The bank's Board of Directors sets its risk policy and its limits, through a committee of directors: the Risk Management Committee.
[214] That committee approves the stop-loss limits every year.
[217] And ALCO, the committee of senior managers that Farhan reports to, makes sure the limits are kept.
[223] Don't mix up the two committees: the Board's Risk Management Committee sets the limits, and ALCO, the senior managers, watches that they are kept.
[233] Farhan watches the number. When it is reached, the position is cut, or the matter goes straight up to ALCO and the bank's top managers.
[242] Now the number itself. To get it, we need one measure that dealers use all day.
[247] From last class: Meera's one-hundred-crore bond book has a Modified Duration of five, so a one percent rise in yields cuts it by five percent, five crore. A basis point is one-hundredth of a percent, so her Basis Point Value, BPV, is five lakh rupees per basis point.
[266] Before using BPV on Meera, check last class's practice sum: a ten-crore bond with MD four point five, and yields up ten basis points.
[276] What were its BPV and its rupee loss?
[287] A full one percent rise costs four point five percent of ten crore, which is forty-five lakh rupees.
[293] A basis point is a hundredth of that: forty-five thousand rupees. So ten basis points cost four lakh fifty thousand.
[301] Now Meera. Her stop-loss is two crore, and every basis point costs her five lakh.
[307] How many basis points can yields rise before she has lost two crore rupees?
[317] Divide two crore by five lakh: forty basis points.
[321] And that is exactly what happened this morning.
[324] Yields rose forty basis points, her loss hit two crore by noon, and Farhan stepped in to cut the position.
[330] A common slip gives four instead of forty.
[333] That slip takes a basis point as zero point one percent instead of zero point zero one percent.
[339] Then BPV comes out ten times too big, fifty lakh, and two crore divided by fifty lakh gives four.
[346] Remember, a basis point is zero point zero one percent.
[350] Notice one more thing: the bigger the BPV, the fewer basis points it takes to hit the stop-loss.
[357] Stop-loss came as a five-mark case in December twenty twenty-five. Always find BPV first, then divide the stop-loss by BPV to get the trigger.
[367] So the first part of our question is answered.
[369] The Board's committee fixes the stop-loss, Farhan watches it, and for Meera the number is forty basis points.
[376] But when the fuse blows, Meera has to sell. And selling brings a danger of its own, called liquidity risk.
[384] Liquidity simply means how easily you can turn something into cash.
[388] What if nobody wants to buy her bonds at a fair price?
[395] That is market liquidity risk, meaning trouble exiting an asset quickly without a steep discount. There is a second, bigger kind of liquidity risk too, which we will look at shortly.
## Chapter 4 · Half past four: the forex desk before closing
[407] Meera finds her buyers and closes out. That settles the bond desk, but the bank is not safe yet.
[413] At half past four, Farhan walks next door, to the forex desk, which buys and sells currencies.
[420] The dealer there is Imran. Today he has bought two million dollars from exporters without selling them on yet, leaving him long and holding an open position that can move overnight while London and New York trade.
[433] Recall the two forex open-position ceilings from our treasury organisation class. First, the Net Overnight Open Position Limit, the most the bank may leave open overnight, capped at twenty-five percent of total capital.
[447] To measure the open position across multiple currencies, convert each to rupees, add all net longs, add all net shorts, and take the higher of the two totals.
[457] Never subtract one from the other, and never add both. December twenty twenty-six asked this as a no-options sum. On that open position, the bank holds nine percent capital, the same nine percent RBI asks on risk-weighted assets.
[472] Second, the Aggregate Gap Limit, or AGL, which caps the mismatched dates of dollars received and paid over the coming months, at six times total capital. So a bank with one thousand crore of capital may leave two hundred fifty crore open overnight, while its gaps may add up to six thousand crore.
[491] These are RBI's outer ceilings. Inside them, the bank's own Board fixes its actual limits and informs RBI straight away; RBI's prior approval is not needed.
[503] A bank with stronger risk systems may set maturity-bucket limits using PV zero one, another name for BPV, and Value at Risk, which we unpack shortly, in place of this gap limit. In December twenty twenty-six, the gap limit came as a case with maturity buckets from overnight to a few months.
[522] So let us work one. Imran's bank expects these dollars. In the first month, thirty million come in and twenty-two million go out. In the second month, fifteen million come in and twenty-five million go out. What is the gap in each month?
[549] Plus eight million in the first month, minus ten million in the second. A gap is simply what comes in less what goes out, in that bucket.
[559] Now suppose the Board allows nine million for any one month. That is the Individual Gap Limit. Which month breaks it?
[572] The second. Minus or plus does not matter there, because ten million is bigger than nine.
[578] The aggregate limit then looks at all the months together. How they are added up is written in the bank's own policy, so read the question for it. If it says add them ignoring the signs, eight and ten make eighteen million.
[593] The Board's figure is then shared out among the dealers. Imran gets an overnight share, and also a daylight limit for the working day.
[601] Which would you make larger: his daylight limit or his overnight limit?
[610] The daylight limit. During the day, Imran is at his screen and can close a position in minutes. At night, nobody can.
[619] A December twenty twenty-five paper asked about the daylight limit and daylight loss. A larger daylight limit still lets a loss build up within the day, and the stop-loss is what cuts it off.
## Chapter 5 · Five o'clock: a bank on the other side is in trouble
[631] By the close, Imran has sold enough dollars to bring his open position within his overnight share.
[637] Then, at five, a message reaches Farhan: another bank, one that South Bank deals with, is in trouble.
[644] This is the third danger of the day. Not prices moving, but the other side failing to pay. That is called credit risk.
[653] The bank on the other side of a deal is called the counterparty.
[656] Last week, South Bank agreed to buy one million dollars from this bank, at eighty-five rupees.
[663] Both sides will pay in one month, on what is called settlement day.
[667] The counterparty can fail at two different moments, and the loss is very different at each. Many people mix them up.
[675] Moment one: it fails before settlement day, when nobody has paid anything yet. This is called pre-settlement risk.
[683] South Bank has lost no money yet.
[685] But it still needs its dollars, so it buys them from someone else. Suppose the rate is now eighty-six.
[691] It pays one rupee more per dollar. On one million dollars, that is ten lakh rupees extra.
[697] That extra cost of replacing the deal is called the replacement cost. In pre-settlement risk, that is the loss.
[705] And if the rate had moved the other way, down to eighty-four rupees?
[713] Replacing the deal would cost less, so there would be no credit loss at all.
[717] Moment two: it fails on settlement day itself. One million dollars at eighty-five rupees is eight crore fifty lakh rupees.
[726] South Bank pays that, and the dollars never arrive. This is called settlement risk.
[732] Now the loss is the whole eight crore fifty lakh, the full amount paid.
[736] Same deal, two very different losses. Ten lakh if it fails before settlement day; eight crore fifty lakh if it fails on the day.
[745] But how can money go out and nothing come back? Each currency is paid in its own country, in that country's working hours. You met this in our treasury organisation class as Herstatt risk, after a German bank was shut in nineteen seventy-four. For forex, CLS cures it with Payment versus Payment. For Indian bonds, CCIL uses Delivery versus Payment, and it has three models. One: bonds and money both gross. Two: bonds gross, money net. Three: both net.
[776] And what control keeps any single counterparty failure small?
[784] Every counterparty gets a limit on how much business may be running with it at a time.
[789] So desk limits guard against market risk, while counterparty limits guard against credit risk.
## Chapter 6 · Evening: one number for tomorrow
[794] Look back at Farhan's day. The stop-loss acted only after Meera had lost two crore.
[800] The other limits cap how big a position can get, but none says what the desk could lose tomorrow.
[807] ALCO also wants a warning in advance.
[810] So every evening, Farhan sends ALCO one forward-looking number: how much could the desk lose tomorrow on a bad day?
[820] That estimate is called Value at Risk, or VaR for short.
[825] Say Meera's one-day VaR, at ninety-nine percent confidence, is one crore rupees.
[830] It means this. On ninety-nine days out of a hundred, in normal markets, she should not lose more than one crore in a day.
[838] On the remaining one day in a hundred, she can lose more. And VaR does not tell you how much more.
[845] So VaR is not the worst possible loss. That is a favourite wrong option.
[849] Nor does VaR replace the stop-loss. They do different jobs: VaR warns before a loss, and the stop-loss acts after.
[859] Banks use both, along with BPV limits.
[862] VaR has one big weakness. It is built on normal days, so it can miss a rare crash. Banks check it in two ways.
[871] Back-testing looks back. It compares each day's VaR with what the desk actually lost that day.
[877] Stress testing looks ahead. It asks what-if questions, like what if yields jump two per cent overnight.
[885] Now settle the second part of our opening question: once Meera is stopped, is the bank completely safe?
[896] Safer, not completely safe. Limits cut losses, and VaR warns ahead of time, yet extreme losses can still get through.
[904] The bank's own capital absorbs those extreme losses, and that is what we unpack in the next class.
## Exam cards
[910] Farhan's day is over. Before our closing case, seven short rules from around his desk that come up often.
[918] All of today's rules are as on thirty-one December twenty twenty-six, the date your exam follows.
[924] Card one, desk safeguards: every dealer must take a continuous two-week leave each year, so another pair of eyes runs the book, and deal-size caps stop any single ticket from blowing the fuse.
[936] Card two, brokers: one ordinary broker may get at most five percent of the bank's yearly brokered deal value, and any breach is recorded in writing and reported to the Board. Primary Dealers, the large government-bond dealers approved by RBI, trade for themselves, not as middlemen, so the cap does not apply to them.
[957] Card three: the exam's three names for today's controls.
[961] The walls between the three offices are organisational controls.
[965] Meera's stop-loss, the deal-size cap and Imran's overnight limit are position and stop-loss limits: limits on the desk itself.
[974] The counterparty limits and the broker cap are exposure ceilings: limits on the outsiders the desk deals with.
[982] Card four: the other side of liquidity. Meera's worry, finding a buyer at a fair price, is market liquidity risk.
[990] Funding liquidity risk is the bank itself running short of cash. Say it borrowed short-term money to hold long bonds, and cannot repay on time.
[999] That one worries the whole bank, so ALCO watches it, and Module D takes it up properly.
[1006] Card five: three kinds of currency exposure.
[1009] The first is transaction exposure: deals already agreed but not yet settled, like the dollar deals on Imran's desk.
[1018] The second sounds similar but is different. Translation exposure shows up in the accounts. South Bank's London branch keeps its books in pounds.
[1027] If the pound falls, those books are worth fewer rupees when they are added into the bank's accounts.
[1033] Economic exposure shows up in future business.
[1036] If the rupee stays strong for years, the exporters the bank lends to earn less, and in time, so does the bank.
[1043] The desk's limits deal with the first kind, the open deals.
[1047] Card six. Meera's government bonds fell because the whole market moved.
[1052] A company bond can also fall for its own reasons, even when nobody misses a payment.
[1058] A company bond carries two risks.
[1060] Its price moves with market rates, which is market risk, and the company may not pay, which is credit risk.
[1068] Buyers want extra return for that second risk.
[1070] So a company bond's yield is the government bond yield plus an extra margin, called the credit spread.
[1077] Now say a rating agency cuts the company's grade, its credit rating. Buyers want a bigger spread, so the yield rises and the price falls.
[1086] When one company's own trouble pulls its bond down like this, the exam calls it specific risk, also called unsystematic.
[1094] When the whole market falls together, as Meera's bonds did this morning, it is general market risk, also called systematic.
[1102] Quick check: Imran's open dollars lose money when the rupee moves. Is that market risk or credit risk?
[1113] Market risk. A price moved; nobody failed to pay. Credit risk is only when the other side does not pay.
[1121] Card seven: VaR when it sets capital.
[1125] Farhan's internal VaR uses a confidence level the bank chooses, from ninety-five to ninety-nine percent.
[1131] For capital, the rules come from Basel: the international rules for bank capital, agreed by regulators meeting in Basel, in Switzerland.
[1140] There the level is fixed: ninety-nine percent confidence over a ten-day holding period.
[1146] To stretch a one-day VaR to ten days, you do not multiply by ten.
[1151] You multiply by the square root of ten, about three point one six.
[1155] On your calculator, that is ten, then the square root key.
[1159] Why multiply by the square root of ten instead of ten?
[1167] Because over ten days, bad days and good days partly cancel out, so the likely loss grows more slowly than the number of days.
[1176] So Meera's one crore becomes about three point one six crore over ten days.
[1182] Now a full desk case in recent exam style. Coastal Bank has total capital of eight hundred crore rupees, and its Board's overnight limit is twenty percent of capital.
[1192] Step one: its bond desk holds sixty crore rupees with Modified Duration four, and a stop-loss of one crore twenty lakh rupees. What is the BPV? Give the keys a go yourself before I go on.
[1218] Four percent of sixty crore is two crore forty lakh, divided by one hundred: two lakh forty thousand rupees per basis point.
[1226] Step two: how many basis points can yields rise before the stop-loss blows?
[1239] One crore twenty lakh divided by two lakh forty thousand: fifty basis points.
[1245] Step three, pause if you need a pen: at close, the forex desk has two longs, dollars ninety-five crore and pounds forty-five crore, and two shorts, euros sixty crore and yen fifty crore. What is the net open position, and is it within the Board's limit?
[1277] Longs add to one hundred forty crore, shorts add to one hundred ten crore; take the higher, one hundred forty crore. The Board's twenty percent limit on eight hundred crore is one hundred sixty crore, so it is within.
[1290] Step four: what is the capital charge on that position at nine percent?
[1303] Twelve crore sixty lakh rupees: one hundred forty crore times nine percent.
## Close
[1307] Let's test the whole day with one audit. Three things happened at South Bank this month.
[1313] The forex desk broke its overnight limit.
[1316] One ordinary broker got eight per cent of the year's brokered deals, with no reason recorded. And a dealer confirmed his own deal.
[1325] How many of these three are control failures?
[1332] All three. A limit was broken, the broker cap was crossed without written reasons, and the Back Office was bypassed.
[1339] Before we close, four exam-style questions. Question one, three statements. One: the overnight and gap limits need RBI's prior approval. Two: the Board's Risk Management Committee approves market-risk limits and ALCO sees they are kept. Three: the Mid-Office monitors limits and reports risk to ALCO independently of the treasury. Which are correct?
[1370] Two and three only. The Board fixes the limits within RBI's ceilings and only informs RBI.
[1378] Question two, no options, pause if you need a pen: total capital is twelve hundred crore rupees. At close, longs are dollars one hundred ten crore and pounds seventy crore; shorts are euros one hundred thirty-five crore and Swiss francs sixty-five crore. What is the open position, and the capital at nine percent?
[1414] Longs add to one hundred eighty crore, shorts to two hundred crore: the open position is two hundred crore, inside the twenty-five percent ceiling of three hundred crore. Capital at nine percent is eighteen crore rupees.
[1428] Question three, no options: a fifty-crore bond book has Modified Duration six and a stop-loss of seventy-five lakh rupees. Pause the video if you need a moment: how many basis points trigger it?
[1453] Twenty-five basis points. Six percent of fifty crore is three crore, divided by one hundred gives a BPV of three lakh rupees, and seventy-five lakh divided by three lakh is twenty-five.
[1465] Question four, three statements. One: CLS uses Payment versus Payment. Two: under DvP One, bonds settle gross and money net. Three: under DvP Three, both settle net. Which are correct?
[1486] One and three only. DvP One is gross for both; gross bonds with net money is DvP Two.
[1493] Now without looking: who fixes the stop-loss, what are the two settlement losses, and what does VaR actually mean?
[1506] Here is how I would say it. The Board's Risk Management Committee fixes the stop-loss, and the Mid-Office watches it.
[1512] If the counterparty fails before settlement, you lose the replacement cost. On settlement day, you can lose the entire principal paid.
[1520] And VaR is an advance warning of a bad day's loss at a chosen confidence level, never the worst possible loss.
[1529] One practice sum before next time on the broker cap: a bank's brokered deals this year total four thousand crore rupees.
[1536] Bring next time the maximum amount one ordinary broker may receive.
[1541] And carry this question forward: before any bond reaches Meera's desk, the bank must decide which investment bucket it belongs in.
[1549] Next class we look at the bank's investment buckets and see why that choice changes profit every quarter.
[1555] Tonight you sat in Farhan's chair. Step away from the screen for a while; that broker cap opens our next class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
