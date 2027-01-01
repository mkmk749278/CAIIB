# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C08b · 2027-01-01 21:09 IST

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
 "id": "C08b",
 "title": "FRAs, Interest Rate Swaps & Currency Swaps",
 "line": "Price FRAs, IRS and FX swap funding, and pick the right side.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "FRAs, IRS & currency swaps", "arms": [ [ "FRA and IRS", [ "FRA locks 1 period; paid upfront, discounted", "IRS spans many periods; no notional moves", "Buyer pays fixed; seller receives fixed" ] ], [ "FBIL & swap rules", [ "Overnight MIBOR 3-hr window, 12:45 PM", "Modified MIFOR: hedging only for everyone", "Report rupee swaps to CCIL in 30 min" ] ], [ "ALM decision grid", [ "Fear rising rates: pay fixed, receive floating", "Fear falling rates: receive fixed, pay floating", "Short IRF to hedge fixed bond book" ] ], [ "Currency & FX swaps", [ "POS (principal), COS (coupons), or both", "FX swap: principal only on near & far legs", "No swapping Tier 1/2 rupee bonds to FX" ] ] ] }
    }
   ]
  },
  {
   "t": "FRA and IRS: buyer pays fixed",
   "at": 76,
   "b": [
    { "p": "A **Forward Rate Agreement (FRA)** is a cash-settled over-the-counter (OTC) contract locking a rate for **one** future period (a 3×6 FRA locks a 3-month rate starting in 3 months). An **Interest Rate Swap (IRS)** covers many periods in a row."
    },
    { "sides": [ [ "Buyer (FRA or IRS)", "Pays fixed", "Receives floating; gains when rates rise." ], [ "Seller (FRA or IRS)", "Receives fixed", "Pays floating; gains when rates fall." ] ]
    },
    { "key": "In an IRS, notional principal is never exchanged; only the net interest difference moves."
    }
   ]
  },
  {
   "t": "IRS settlement sum",
   "at": 138,
   "b": [
    { "p": "Bank A enters a ₹50 crore IRS, paying 6.40% fixed. Floating resets at 7.10% for 182 days. Floating is higher by 0.70%, so Bank B pays Bank A."
    },
    { "calc": { "t": "Net interest paid by Bank B (182 days)", "keys": [ "500000000", "×", "0.007", "×", "182", "÷", "365", "=" ], "a": "₹17,45,205.48", "note": "On ₹40 cr, 6.60% fixed vs 6.10% floating (182 days): Bank A pays ₹9,97,260.27." }
    },
    { "trap": "Forgetting the day-count fraction (182 ÷ 365) gives a full-year figure instead of the period payout."
    }
   ]
  },
  {
   "t": "FRA payoff: discount upfront",
   "at": 220,
   "b": [
    { "p": "An FRA settles at the **start** of the forward period, so discount the gross difference back to day 1. Example: ₹20 crore 3×6 FRA (91 days), fixed 6.50%, reference 7.30% (gap 0.80%)."
    },
    { "calc": { "t": "Step 1: gross difference", "keys": [ "200000000", "×", "0.008", "×", "91", "÷", "365", "=" ], "a": "₹3,98,904.11" }
    },
    { "calc": { "t": "Step 2: discount at 7.30% (factor 1.0182)", "keys": [ "398904.11", "÷", "1.0182", "=" ], "a": "₹3,91,773.83", "note": "Seller pays buyer. Factor = 1 + (0.073 × 91 ÷ 365)." }
    },
    { "trap": "Stopping at ₹3,98,904 without discounting is the classic FRA trap."
    }
   ]
  },
  {
   "t": "OIS, FBIL & MIBOR rules",
   "at": 287,
   "b": [
    { "p": "A **basis swap** exchanges two floating rates in the same currency. An **Overnight Indexed Swap (OIS)** swaps fixed against daily compounded **Overnight MIBOR** (Mumbai Interbank Outright Rate) or **SORR** (Secured Overnight Rupee Rate, from repo trades), published by **FBIL** (Financial Benchmarks India)."
    },
    { "head": [ "Benchmark", "Current rule" ], "row": [ [ "Overnight MIBOR", "Since 4 Aug 2025: first 3 hours of call trades, published 12:45 PM" ], [ "Old LIBOR MIFOR", "Stopped after 30 June 2023; only Modified MIFOR is live" ], [ "SORR", "FBIL secured overnight repo rate with its own OIS" ] ]
    },
    { "trap": "Old 9:50 AM exchange-polled MIBOR and the 9 to 10 AM 1-hour window are both gone."
    }
   ]
  },
  {
   "t": "Who may trade & CCIL reporting",
   "at": 357,
   "b": [
    { "p": "**Market-makers** (scheduled banks, Primary Dealers, upper-layer NBFCs, 5 All India Financial Institutions) need no underlying risk and may **warehouse** swaps on their own books."
    },
    { "head": [ "User / Rule", "Permission" ], "row": [ [ "Retail users (incl. corporates)", "May enter MIBOR or SORR swaps for hedging only" ], [ "Non-retail (e.g. ≥ ₹500 cr net worth)", "No purpose limit on MIBOR or SORR swaps" ], [ "Modified MIFOR swaps", "Hedging only for everyone (carries FX risk)" ], [ "Reporting to CCIL", "Standard rupee rate swaps reported within 30 minutes" ] ]
    },
    { "trap": "“Only banks can use MIBOR swaps, never corporates.” False. Any resident corporate can hedge with MIBOR OIS."
    }
   ]
  },
  {
   "t": "ALM decision grid: which side?",
   "at": 460,
   "b": [
    { "p": "Match **position × rate view** to pick your swap side in Asset Liability Management (ALM)."
    },
    { "sides": [ [ "Fear rising rates", "Pay fixed, receive floating", "Negative repricing gap, floating deposits, or fixed bond book (or short IRF)." ], [ "Fear falling rates", "Receive fixed, pay floating", "Positive repricing gap, floating loans, or fixed liabilities." ] ]
    },
    { "p": "Use **IRS** for many gaps, **FRA/IRF** for one gap, and a **currency swap** for FX mismatch (under Top Management policy, never exceeding underlying value or maturity)."
    },
    { "trap": "Receiving fixed when rates rise doubles your pain on floating deposits."
    }
   ]
  },
  {
   "t": "Currency swaps & five types",
   "at": 612,
   "b": [
    { "p": "Unlike an IRS, a full **currency swap** usually exchanges principal at start and maturity. Five swap types exist: Interest Rate, Currency, Basis, Zero-Coupon (one fixed lump sum at maturity), and Equity."
    },
    { "head": [ "Currency swap type", "What it hedges" ], "row": [ [ "Principal-Only Swap (POS)", "Only final principal currency risk; coupon stays open" ], [ "Coupon-Only Swap (COS)", "Only periodic interest; principal stays open" ], [ "Full cross-currency swap", "Both principal and interest-rate risk" ] ]
    },
    { "key": "Retail firms need a natural hedge to swap a rupee loan to FX; banks cannot swap Tier 1 or Tier 2 rupee bonds to floating FX."
    }
   ]
  },
  {
   "t": "FX swap funding: near & far",
   "at": 711,
   "b": [
    { "p": "An **FX swap** exchanges **principal only** on two legs: near (now) and far (reversed later). Name it by the dollar leg first: **sell-buy** sells USD now for INR and buys back forward; **buy-sell** does the reverse."
    },
    { "p": "Borrow USD 1M at 4.50% for 90 days. Sell spot at ₹85 (raises ₹8.50 cr). Interest = USD 11,096; buy USD 1,011,096 forward at ₹85.45 (outflow ≈ ₹8,63,98,000; cost ≈ ₹13,98,000)."
    },
    { "calc": { "t": "Annualised rupee borrowing cost", "keys": [ "1398000", "÷", "85000000", "×", "365", "÷", "90", "×", "100", "=" ], "a": "6.67%", "note": "Check: 4.50% USD rate + ~2.15% forward premium ≈ 6.65%." }
    }
   ]
  },
  {
   "t": "Worked case: Coastal Bank IRS",
   "at": 875,
   "b": [
    { "p": "Coastal Bank holds ₹150 crore of 5-year fixed loans earning 9.20%, funded by 6-month floating deposits. Expecting hikes, it enters a ₹150 crore IRS at 7.10% fixed (Actual/365). After 180 days, benchmark fixes at 7.60%."
    },
    { "steps": [ [ "Swap side", "**Pay fixed, receive floating** (negative gap hurt by rising rates)." ], [ "Net settlement", "150 cr × 0.005 × 180 ÷ 365 = **₹36,98,630.14** (counterparty pays Coastal Bank)." ], [ "Locked spread", "9.20% − 7.10% = **2.10%**; ₹150 crore notional never moves." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1018,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Three statements: (1) rupee IRS exchanges notional at maturity; (2) OIS settles against a daily compounded overnight rate; (3) any resident company may use MIBOR OIS to hedge. Which are correct?", "Spare INR for 15 days can earn 5%. Bank buys USD spot at ₹80, invests abroad at 2.80%, sells 15-day forward at ₹80.12. Find net annual gain (%).", "In a 90-day sell-buy USD-INR swap, what happens on each leg?", "Bank X is swap seller at 6.80% fixed on ₹25 crore for 182 days. Floating resets at 7.20%. Who pays, and how much?", "Spot the false statement: (1) banks cannot swap Tier 2 rupee bonds to floating FX; (2) standard rupee swaps report to CCIL within 30 minutes; (3) retail firms may swap a rupee loan to FX without a natural hedge." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1018,
   "b": [
    { "ask": [ "**2 and 3 only.** Notional principal never moves in a rupee IRS.", "**1.45%.** Forward premium = (0.12 ÷ 80) × (365 ÷ 15) × 100 = 3.65%; 3.65% + 2.80% − 5.00% = 1.45%.", "**Near leg sells USD for INR now; far leg buys USD back on day 90.**", "**Bank X pays ₹4,98,630.14.** Seller receives fixed and pays floating (+0.40%): 25 cr × 0.004 × 182 ÷ 365.", "**Statement 3 is false.** Retail firms need a natural hedge (such as dollar income)." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1190,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Swap / FRA buyer pays which leg?", "Fixed rate" ], [ "Why discount an FRA payoff?", "Settles upfront at start of forward period" ], [ "Overnight MIBOR window & time?", "First 3 hours of call; 12:45 PM (since 4 Aug 2025)" ], [ "Modified MIFOR purpose rule?", "Hedging only for everyone" ], [ "Rupee swap reporting to CCIL?", "Within 30 minutes" ], [ "Fear rising rates vs falling rates?", "Rising: pay fixed; falling: receive fixed" ], [ "Hedge only final FX principal?", "Principal-Only Swap (POS)" ], [ "Does an FX swap pay coupons?", "No, principal only on near and far legs" ], [ "Can banks swap Tier 1/2 bonds to FX?", "No, barred by RBI" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] At South Bank in Chennai, Meera's desk holds ten-year fixed-rate home loans funded by six-month floating deposits, and the Monetary Policy Committee is hinting at more rate hikes. She wants an Interest Rate Swap to protect her margin.
[15] Should Meera pay fixed and receive floating, or receive fixed and pay floating?
[25] Hold your side in mind while we clear last class's futures sum: twenty lots sold at eighty-four eighty, settling next day at eighty-four ninety-five. Credit or debit, and how much?
[42] A debit of three thousand rupees: fifteen paise times twenty thousand dollars, because a short loses when the rate rises.
[50] And reaching back to monetary policy: after December's policy meeting, where does the repo rate stand?
[60] Six percent, up half a percent. Rising rates are exactly what worries Meera's desk tonight.
[66] A recent paper asked how derivatives hedge a bank's asset-liability mismatch, so we'll build the pay-or-receive rule alongside three worked sums.
## Chapter 1 · FRAs, Interest Rate Swaps, and FBIL
[76] Start with the Forward Rate Agreement, or FRA.
[79] An FRA is a cash-settled over-the-counter contract locking an interest rate on a notional principal for one future period.
[87] Say a bank buys a three by six FRA. That locks a three-month rate starting three months from today.
[93] For many periods in a row, say ten half-years, you use an Interest Rate Swap, or IRS.
[101] In a fifty-crore swap, do both banks wire fifty crore rupees to each other on day one?
[109] No. In an Interest Rate Swap, the notional principal is never exchanged; only the net interest difference changes hands.
[117] One naming convention to lock in: the fixed-rate payer is the swap's buyer, and the fixed-rate receiver is its seller. An FRA buyer pays fixed too.
[128] Swaps keep coming. June twenty twenty-six asked what an interest rate swap is for, and December twenty twenty-six set a five-mark case on its fixed and floating legs.
[138] Work our first sum. Bank A enters a fifty-crore rupee IRS, paying six point four zero percent fixed.
[146] For this one-hundred-eighty-two-day period, the floating benchmark resets at seven point one zero percent. Who pays whom?
[157] Floating is higher, so Bank B pays Bank A the zero point seven zero percent difference.
[163] Key fifty crore times zero point seven zero percent, times one hundred eighty-two, divided by three hundred sixty-five.
[176] Seventeen lakh forty-five thousand two hundred five rupees forty-eight paise. The commonest slip is forgetting the day count.
[183] Your turn. Forty crore notional, Bank A pays six point six zero percent fixed, floating resets at six point one zero percent, for one hundred eighty-two days. Pause the video to key it in: who pays, and how much?
[211] Fixed is higher by half a percent, so Bank A pays nine lakh ninety-seven thousand two hundred sixty rupees twenty-seven paise.
[220] Now one detail that catches people in an FRA sum: an FRA settles at the start of the forward period, not at the end.
[228] Because you receive the cash upfront, we discount the gap back to the start. A bank buys a twenty-crore three by six FRA for ninety-one days.
[237] Fixed rate is six point five zero percent; the reference rate fixes at seven point three zero percent.
[244] First, gross difference: twenty crore times zero point eight zero percent, times ninety-one, divided by three hundred sixty-five.
[252] Three lakh ninety-eight thousand nine hundred four rupees. Next, the discount factor: seven point three percent times ninety-one, divided by three hundred sixty-five, plus one, giving about one point zero one eight two.
[267] Divide the first answer by that factor.
[277] Three lakh ninety-one thousand seven hundred seventy-three rupees eighty-three paise, seller to buyer. Forgetting to discount is the classic FRA trap.
[287] Beyond plain fixed-for-floating, a basis swap exchanges one floating rate for another floating rate in the same currency.
[295] An Overnight Indexed Swap, or OIS, swaps a fixed rate against a daily compounded overnight benchmark: Overnight MIBOR, the Mumbai Interbank Outright Rate, or SORR, the Secured Overnight Rupee Rate.
[311] These benchmarks are published by FBIL, Financial Benchmarks India, authorised by RBI as a benchmark administrator.
[319] Since fourth August twenty twenty-five, Overnight MIBOR uses the first three hours of call trades and publishes at twelve forty-five in the afternoon.
[328] Two older book lines are now traps: MIBOR polled by the stock exchange around nine fifty, and the old one-hour window from nine to ten. Both are gone.
[338] And the old MIFOR, the Mumbai Interbank Forward Outright Rate, linked to LIBOR stopped after thirtieth June twenty twenty-three. Only Modified MIFOR is live today.
[349] SORR, FBIL's secured overnight rate built from repo trades, now has its own OIS too.
[357] Market-makers quoting these swaps are scheduled banks, primary dealers, upper-layer NBFCs, and five All India Financial Institutions.
[365] Market-makers need no underlying risk, so banks can warehouse swaps, meaning hold them on their own book without waiting for a matching client.
[374] One myth to clear: some classes say only banks can use MIBOR swaps, never corporates. True or false?
[386] False. Any resident, including corporates, can enter MIBOR or SORR swaps. Retail users may transact for hedging only.
[395] Non-retail firms, such as companies with at least five hundred crore net worth, face no purpose limit, with one exception: Modified MIFOR is built from the dollar overnight rate and dollar-rupee forward premium, so because it carries foreign-exchange risk, swaps on it are hedging only for everyone. Standard rupee rate swaps are reported to CCIL, the Clearing Corporation of India, within thirty minutes.
[421] Quick check on FRAs and swaps. First: why do we discount an FRA payoff?
[431] Because it settles upfront at the start of the forward period. Second: can a mid-sized manufacturer use a MIBOR OIS to hedge?
[443] Yes. Any resident, even a retail user, can hedge with a MIBOR OIS.
[449] So an FRA covers one period and is paid at the start of it, discounted. An IRS runs over many periods, net, and the principal never moves.
## Chapter 2 · The Decision Grid and Swaps in ALM
[460] Swaps now go to work in Asset Liability Management. But first, which body publishes the floating benchmarks required for Indian rupee swaps?
[473] FBIL. Now let us answer Meera's opening dilemma at South Bank.
[478] Meera has fixed home loans and floating deposits. In a short bucket, rate-sensitive liabilities exceed rate-sensitive assets, creating a negative repricing gap.
[489] When RBI raises rates, deposit costs jump while home-loan income stays flat, squeezing Net Interest Income.
[496] It is tempting to guess that when rates rise you should receive fixed to play safe. Test that.
[502] If Meera receives fixed and pays floating, she pays even more floating on top of her floating deposits. That doubles her pain.
[510] Instead, Meera must pay fixed and receive floating. The floating stream she receives covers her rising deposit cost, locking her spread.
[519] Hold this decision rule: position times rate view gives your swap side every time.
[525] If rising rates hurt you, pay fixed and receive floating, whether you hold a floating liability, a negative gap, or a fixed-rate bond book.
[534] For a fixed-rate bond book, rising yields cut bond prices, so paying fixed in a swap, or shorting an Interest Rate Future, IRF, offsets that loss.
[544] If falling rates hurt you, flip it: receive fixed and pay floating to lock yields on a floating asset, a positive gap, or a fixed liability.
[554] Match the tool to the gap: use an IRS for many repricing periods, and an FRA or IRF for one single future gap.
[563] For a foreign-currency mismatch, use a currency swap, under a Top Management policy, never exceeding the underlying value or maturity.
[572] Quick check on ALM swaps. First: a bank has floating corporate loans funded by fixed deposits, expecting rate cuts. Which side of an IRS should it take?
[587] Receive fixed and pay floating, locking the asset yield. Second: to hedge a bond book against rising yields using futures, do you buy or sell IRF?
[602] Sell, or short, the IRF, which gains as bond prices fall.
[607] Fear rising rates, pay fixed. Fear falling rates, receive fixed.
## Chapter 3 · Currency Swaps, Five Swap Types, and FX Swap Funding
[612] Currency swaps next. One question before we leave the rupee: which derivative closes a multi-period rupee repricing gap?
[624] An interest rate swap. Now a South Bank client, Marina Motors, has a five-year dollar loan and earns only rupees.
[632] They need a currency swap, an over-the-counter contract exchanging interest, principal, or both in two currencies at a pre-agreed exchange rate.
[642] Spot the contrast: an IRS never exchanges principal, whereas a full currency swap usually does, at the start and at maturity.
[651] Notice RBI's wording: interest, principal, or both. That creates three currency-swap types, each removing a different risk.
[660] One: Principal-Only Swap, or POS. Only final principal is swapped, removing principal currency risk while leaving coupon risk open.
[670] Two: Coupon-Only Swap, or COS. Only periodic interest is swapped, removing interest and coupon currency risk while leaving principal risk open.
[680] Three: Principal plus Interest, the full cross-currency swap, removing both currency and interest-rate risk.
[688] Two guardrails: retail firms need a natural hedge to swap a rupee loan into foreign currency, and banks cannot swap their Tier One or Tier Two rupee bonds into floating foreign currency.
[700] Note the five swap types in finance: Interest Rate, Currency, Basis, Zero-Coupon with one fixed lump sum at maturity, and Equity swaps.
[711] December twenty twenty-six asked about the first and second legs of a forex swap. The first leg, the near one, settles now; the second, the far one, reverses it on a fixed future date.
[724] Name the swap by what happens to the dollar first. In the example coming right up, Meera does a sell-buy swap: sell dollars now for rupees, buy them back later. A bank with spare rupees would do the opposite, a buy-sell swap.
[739] Third sum: raising short-term rupees with an FX swap, which exchanges principal only by selling dollars today and buying them back forward.
[748] Meera's desk has one million dollars borrowed abroad at four point five zero percent, and needs rupees for ninety days.
[756] She sells the dollars spot at eighty-five, raising eight crore fifty lakh rupees, and buys dollars back at eighty-five forty-five.
[764] At day ninety she owes the lender principal plus interest: one million, times four point five zero per cent, times ninety over three sixty-five.
[774] That interest comes to eleven thousand ninety-six dollars, so she buys one million eleven thousand ninety-six dollars forward at eighty-five point four five. Pause if you want to key that in, or follow the rupee outflow.
[798] That outflow is about eight crore sixty-three lakh ninety-eight thousand rupees. Subtract the eight crore fifty lakh raised: the rupee cost is about thirteen lakh ninety-eight thousand rupees.
[809] Farhan in Mid-Office annualises it: divide by eight crore fifty lakh, times three sixty-five, divided by ninety, times a hundred.
[826] About six point six seven percent a year.
[829] Quick check: four point five zero dollar cost plus two point one five annualised premium equals roughly six point six five.
[837] Quick check on currency swaps. First: which currency swap hedges only the final principal repayment of a foreign-currency loan?
[849] A Principal-Only Swap. Second: does a ninety-day dollar-rupee FX swap exchange interim interest coupons?
[861] No, an FX swap exchanges principal only on its near and far legs.
[867] Pick POS, COS, or a full cross-currency swap depending on whether principal, coupons, or both are exposed.
[875] Now a full swap case, like the five-mark one in December twenty twenty-six. Coastal Bank has one hundred fifty crore rupees of five-year fixed loans earning nine point two zero percent, funded by six-month deposits moving with a floating benchmark.
[891] Rates are expected to rise. It enters a one-hundred-fifty-crore swap at seven point one zero percent fixed against that benchmark, on an Actual over three sixty-five basis.
[903] Step one: which side of the swap does Coastal Bank take?
[910] It pays fixed and receives floating. Its gap is negative, so rising rates hurt, and the floating it receives covers its deposit cost.
[920] Step two: after one hundred eighty days, the benchmark fixes at seven point six zero percent. That is fifty basis points on one hundred fifty crore, for one hundred eighty days over three sixty-five. Who pays whom, and how much?
[943] The other side pays Coastal Bank thirty-six lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise.
[950] Step three: what net spread has Coastal Bank locked in, and does the one hundred fifty crore principal ever change hands?
[964] Two point one zero percent, nine point two zero minus seven point one zero. And no: only the net interest moves, never the notional.
## Chapter 4 · Mixed Case Check
[973] Before the closing five questions, two quick one-line calls from Meera's desk.
[978] Call one: a bank borrows for six months starting three months from now and fears a hike. Which tool, and which side?
[991] A three by nine FRA, bought: the buyer pays the fixed rate, so it gains if rates rise.
[998] Call two: a company with six hundred crore net worth wants a Modified MIFOR swap for trading, not hedging. Allowed?
[1010] No. It is non-retail, so MIBOR swaps are open for any purpose, but Modified MIFOR is hedging only for everyone.
[1018] Five exam-style questions to close. Question one, three statements. One: in a rupee swap, the notional is exchanged at maturity. Two: an OIS settles against a daily compounded overnight rate. Three: any resident company may use a MIBOR OIS to hedge. Which are correct?
[1045] Two and three. The notional never moves.
[1049] Question two, no options, using the same swap-points idea: a bank has spare rupees for fifteen days and can lend them at five percent. Instead it buys dollars spot at eighty, invests abroad at two point eight zero percent, and sells fifteen days forward at eighty point one two. What is its net annual gain, to two decimals?
[1080] One point four five percent. Twelve paise over eighty, times three sixty-five over fifteen, times one hundred, is three point six five percent. Add two point eight zero, subtract five. A sum just like this came in July twenty twenty-four.
[1096] Question three: in a ninety-day sell-buy dollar-rupee swap, what happens on each leg?
[1107] The first leg sells dollars now for rupees; the second buys the dollars back on day ninety.
[1114] Question four, no options: Bank X is the swap seller at six point eight zero percent fixed on twenty-five crore rupees, for one hundred eighty-two days. Floating resets at seven point two zero percent. Who pays, and how much?
[1143] Bank X pays four lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise. The seller receives fixed and pays floating, and floating is forty basis points higher.
[1155] Question five: spot the false statement among these three. One: RBI bars banks from swapping Tier Two rupee bonds into floating foreign-currency liabilities. Two: standard rupee rate swaps are reported to CCIL within thirty minutes. Three: a retail firm may swap a rupee loan into foreign currency without a natural hedge. Which one is false?
[1185] The last. A retail firm needs a natural hedge for that, dollar income for example.
## Close
[1190] Four parts today. How many can you name before I do?
[1199] One: FRA, one discounted period. Two: IRS, many net periods with no principal exchange, plus basis swaps and OIS.
[1213] Three: swaps in ALM using the pay-or-receive grid. Four: currency swaps in three kinds, plus FX swap funding.
[1225] You can now price swaps, FRAs, and FX swap funding, and pick the right side of a swap.
[1232] One practice sum before next time: a bank buys a ten-crore six by nine FRA for ninety-two days at six point two zero percent.
[1240] The reference rate fixes at five point eight zero percent. Work out who pays whom, and how much, and bring that figure next time.
[1249] Next class looks at how you lock protection when rates move against you while keeping the freedom to walk away when they move your way.
[1257] If you can say who pays fixed and why, this class has done its work. Next time, we buy the right to say no.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
