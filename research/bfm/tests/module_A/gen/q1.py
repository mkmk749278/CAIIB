from src import *
Q=[]
def q(ids,form,stem,opts,ans,why,src,work=None,trap=None,cluster=None,part=1,num=False,unver=False):
    Q.append(dict(ids=ids,form=form,stem=stem,opts=opts,ans=ans,why=why,src=src,work=work,trap=trap,cluster=cluster,part=part,num=num,unver=unver))

# ---------------- A1 ----------------
q(["A1.1"],"define","Under the Foreign Exchange Management Act, 1999, which of the following is NOT included in the definition of 'foreign exchange'?",
 ["Deposits, credits and balances payable in any foreign currency",
  "Drafts, travellers' cheques and letters of credit drawn in Indian currency but payable in foreign currency",
  "Drafts and bills of exchange drawn by banks outside India on Indian banks, payable in Indian currency",
  "A rupee-denominated fixed deposit held by a resident in an Indian bank in India",
  "Foreign currency notes"],
 "D","s. 2(n) covers foreign currency and the listed instruments payable in or drawn outside India; a plain resident rupee deposit in India is not foreign exchange.",
 FEMA_ACT+" s. 2(n) (with s. 2(m) 'foreign currency')")
q(["A1.1"],"who/when","As per FEDAI Rules, the normal market hours for onshore deliverable FCY/INR inter-bank and client transactions in India are:",
 ["9.00 a.m. to 3.30 p.m. IST","10.00 a.m. to 5.00 p.m. IST","9.00 a.m. to 5.00 p.m. IST","9.00 a.m. to 7.00 p.m. IST","24 hours on all working days"],
 "C","FEDAI Rule 1.1 (as amended 5 Apr 2024): 9.00 a.m. to 5.00 p.m. IST on working days.",FEDAI+" Rule 1.1")
q(["A1.2"],"purpose","Under covered interest rate parity, if the annual interest rate on rupee deposits is higher than on US dollar deposits, the US dollar in the forward market against the rupee will normally be at:",
 ["a discount roughly equal to the interest differential","a premium roughly equal to the interest differential","par, because forward rates are set only by trade flows","a premium equal to the inflation rate in the US","a discount equal to the RBI repo rate"],
 "B","The currency with the lower interest rate trades at a forward premium approximately equal to the interest differential (covered interest parity).",
 "Covered interest parity as described in BIS Quarterly Review, Sep 2016, 'Covered interest parity lost: understanding the cross-currency basis': https://www.bis.org/publ/qtrpdf/r_qt1609e.htm")
q(["A1.3"],"define","As per FEDAI Rules, merchant exchange rates in India are quoted in:",
 ["indirect terms, i.e. units of foreign currency per Rs 100","direct terms, i.e. rupees and paise for 1 unit or 100 units of foreign currency","cross terms against the US dollar only","SDR terms","terms decided by each customer"],
 "B","FEDAI Rule 5.7: rates are quoted in direct terms, so many rupees and paise for 1 or 100 units of foreign currency.",FEDAI+" Rule 5.7")
q(["A1.4"],"compare","In a bank's dealing room, which of the following is the proper job of the back office, kept separate from the dealers?",
 ["Quoting two-way prices to corporate clients","Taking positions within the daylight limit","Independent confirmation and settlement of deals and nostro reconciliation","Fixing the bank's view on the rupee","Executing stop-loss orders"],
 "C","Segregation of duties: dealers (front office) deal; confirmation, settlement and reconciliation sit with the back office; risk monitoring with the mid office.",
 "FX Global Code (GFXC, updated Dec 2024), principles on risk management and confirmation/settlement (segregation of front and back office): https://www.globalfxc.org/fx_global_code.htm ; FEDAI Code of Conduct 2017")
q(["A1.4"],"apply","A bank's dealer runs a USD long position of USD 18 million at 2.30 p.m. and squares it to USD 3 million by close of business. Which limit is tested by the 2.30 p.m. position and which by the closing position?",
 ["Overnight limit; daylight limit","Daylight limit; overnight limit","Stop-loss limit; deal-size limit","Counterparty limit; gap limit","Both by the aggregate gap limit only"],
 "B","Intraday maximum open position is checked against the daylight limit; the position carried at end of day against the overnight (NOOP) limit.",
 RMIBD+" (net overnight open position concept; NOOP to be maintained at all times including after-hours, FEDAI Rule 1.2(E))")
q(["A1.5"],"exception","Under RBI's directions as amended on 10 October 2026, a user may book INR foreign exchange derivative contracts to hedge contracted exposure WITHOUT establishing the underlying exposure up to an outstanding notional of (across all ADs):",
 ["USD 100 million","USD 50 million","USD 10 million","USD 5 million","USD 250,000"],
 "D","A.P. (DIR Series) Circular No. 25 of 10 Oct 2026 cut the limit from USD 100 million to USD 5 million; an undertaking that the exposure is not hedged elsewhere is taken.",RMIBD,trap="Old figure trap: USD 100 million was the limit until 10 Oct 2026 (IIBF Vision Nov 2026 still printed it).")
q(["A1.5"],"apply","An importer cancels an INR forward contract (booked to hedge an import) with Bank X in November 2026, two weeks before maturity, and asks Bank X to rebook a fresh forward for the same exposure. Under the RBI directions of 10 October 2026, Bank X should:",
 ["rebook at the old contract rate","rebook at the current rate after recovering the cancellation loss","decline, because rebooking of a cancelled INR derivative contract is not permitted; only rollover on maturity is allowed","rebook only if the importer is a status holder","rebook only after RBI approval"],
 "C","Circular No. 25 bars rebooking of cancelled INR forex derivative contracts (deliverable or non-deliverable); rollover on maturity remains allowed.",RMIBD+" (Circular No. 25 of 10 Oct 2026)",trap="FEDAI Rule 6.3 still speaks of 'cancel and rebook' for extension; the later RBI rule prevails for INR derivatives.")
q(["A1.6"],"calculate","A forex deal is struck on Thursday, 3 December 2026. Monday 7 December is a normal working day. Under FEDAI Rules, the spot value date is:",
 ["Friday, 4 December 2026","Saturday, 5 December 2026","Monday, 7 December 2026","Tuesday, 8 December 2026","Thursday, 10 December 2026"],
 "C","Spot = second succeeding working business day; Saturday is not a working business day for forex (Rule 1.3). Friday is day 1, Monday is day 2.",FEDAI+" Rules 5.2 and 1.3",work="Count working days after Thu 3 Dec: Fri 4 Dec (1), Sat/Sun skipped, Mon 7 Dec (2). Spot = 7 Dec 2026.",num=True)
q(["A1.6"],"who/when","An exporter's forward purchase contract (bank buys USD) is to be cancelled at the customer's request on its maturity date. As per FEDAI Rules the bank will cancel it at its:",
 ["TT buying rate","bill buying rate","TT selling rate","bill selling rate","FBIL reference rate"],
 "C","Rule 6.4(ii)(a): purchase contracts are cancelled at the AD's TT selling rate; sale contracts at TT buying (6.4(ii)(b)).",FEDAI+" Rule 6.4(ii)")
q(["A1.6"],"calculate","On 15 November 2026 an AD books a USD/INR forward with a user for USD 3 million to hedge a current-account import payment (the user buys USD). The contract rate is Rs 88.00. Under RBI's Foreign Exchange Risk Reserve (FERR) direction, the AD must keep with RBI in cash:",
 ["Rs 52.80 lakh","Rs 2.64 crore","Rs 5.28 crore","Rs 13.20 crore","Nil, because FERR applies only above USD 5 million"],
 "C","FERR = 20% of the INR equivalent of the notional for user contracts above USD 2 million hedging current-account exposures where the user buys FCY (Circular No. 26 of 10 Oct 2026).",RMIBD+" (Circular No. 26 of 10 Oct 2026)",
 work="Notional in INR = 3,000,000 x 88.00 = 26,40,00,000. FERR = 20% = 5,28,00,000 = Rs 5.28 crore. Keys: 3000000 x 88 = 264000000; x 20 % = 52800000.",num=True)
q(["A1.7"],"calculate","Inter-bank quotes: USD/INR 88.4250/88.4650 and GBP/USD 1.2610/1.2640. The GBP/INR bid rate (the rate at which the market buys GBP against INR) is closest to:",
 ["111.5039","111.5544","111.7820","111.8198","70.1183"],
 "A","Bid GBP/INR = bid GBP/USD x bid USD/INR = 1.2610 x 88.4250.","Standard cross-rate arithmetic (direct quotes, FEDAI Rule 5.7): "+FEDAI,
 work="Bid = 1.2610 x 88.4250 = 111.503925 -> 111.5039. (Offer would be 1.2640 x 88.4650 = 111.8198.) Keys: 1.261 x 88.425 =. Check by method 2: 88.4250 x 1.2610 = 88.425 + 0.2610 x 88.425 (= 23.0789) = 111.5039.",num=True)
q(["A1.7"],"calculate","USD/JPY is 152.40/152.50 and USD/INR is 88.30/88.32. The market's buying rate for 100 JPY in rupees (JPY/INR bid, per 100 JPY) is closest to:",
 ["57.9016","57.9528","57.9134","58.0052","57.8638"],
 "A","JPY/INR bid = USD/INR bid / USD/JPY offer (divide the bid by the opposite side).","Standard cross-rate arithmetic; "+FEDAI+" Rule 5.7 (per 100 units allowed)",
 work="Bid per JPY = 88.30 / 152.50 = 0.579016; per 100 JPY = 57.9016. Offer = 88.32/152.40 x 100 = 57.9528. Keys: 88.3 / 152.5 x 100 =. Check: 57.9016 x 152.50 / 100 = 88.2999 ~ 88.30.",num=True)
q(["A1.7"],"calculate","Spot USD/INR is 88.0000 and the 3-month forward USD/INR is 88.6600. The annualised forward premium on the US dollar is:",
 ["0.75% p.a.","2.25% p.a.","3.00% p.a.","3.75% p.a.","7.50% p.a."],
 "C","Annualised premium = (forward - spot)/spot x 12/months x 100.","Standard forward-premium arithmetic (covered interest parity): https://www.bis.org/publ/qtrpdf/r_qt1609e.htm",
 work="(88.66 - 88.00) = 0.66; 0.66/88 = 0.0075 = 0.75% for 3 months; x 12/3 = 3.00% p.a. Keys: 0.66 / 88 x 4 x 100 =. Check: 88 x 3% x 3/12 = 0.66.",num=True)
q(["A1.7"],"calculate","Spot USD/INR is 88.2500/88.2700. Two-month forward points (in rupees) are 0.2150/0.2250. The two-month outright forward USD/INR is:",
 ["88.0350/88.0450","88.4650/88.4950","88.4750/88.4850","88.2715/88.2925","88.4650/88.4850"],
 "B","Points rising from bid to offer (low/high) are added to spot: 88.2500+0.2150 and 88.2700+0.2250.","Standard swap-point convention (ascending points = premium, add); "+FEDAI+" Rule 5.2 (forward beyond spot)",
 work="Bid 88.2500 + 0.2150 = 88.4650; offer 88.2700 + 0.2250 = 88.4950. Check: spread widens from 0.0200 to 0.0300, as it must for a premium.",num=True)
q(["A1.7"],"calculate","An AD receives an inward remittance of USD 10,000 for credit to a resident customer. Inter-bank spot USD/INR is 88.4200/88.4300. The bank loads a margin of 0.15% on the inter-bank buying rate and rounds the rate to the nearest multiple of 0.0025 (its board-approved policy). The TT buying rate is:",
 ["88.2850","88.2875","88.2900","88.5525","88.4200"],
 "B","TT buying = inter-bank bid less margin, rounded: 88.42 x (1 - 0.0015) = 88.28737 -> 88.2875.",FEDAI+" Rules 4.4 (inward remittance at TT buying rate) and 5.8 (rounding as per bank's policy)",
 work="88.42 x 0.15 % = 0.13263; 88.42 - 0.13263 = 88.28737. Nearest 0.0025: 88.2875 (diff 0.00013) vs 88.2850 (diff 0.00237) -> 88.2875. Keys: 88.42 x 0.15 % (gives 0.13263) then 88.42 - 0.13263 =. Check: 88.42 x 0.9985 = 88.28737.",num=True)
q(["A1.7"],"calculate","An importer retires an import bill. Inter-bank USD/INR offer is 88.4300. The bank's margin is 0.15% over inter-bank for TT selling and a further 0.20% over TT selling for bills selling. Rates are rounded to the nearest 0.0025. The bills selling rate is:",
 ["88.5625","88.6075","88.7375","88.7400","88.7425"],
 "D","TT selling = 88.43 x 1.0015 = 88.562645; bills selling = 88.562645 x 1.002 = 88.73977 -> 88.7400.",FEDAI+" Rule 3.1(a) (retirement at bill selling rate if no hedge contract) and Rule 5.8",
 work="88.43 + 0.15% (0.132645) = 88.562645; + 0.20% (0.177125) = 88.739770; nearest 0.0025 = 88.7400 (diff 0.00023). Keys: 88.43 x 1.0015 = (88.562645) x 1.002 = (88.73977). Check: 88.43 x 1.0015 x 1.002 = 88.73977.",num=True,trap="Option C (88.7375) is the answer if one always rounds selling rates down; FEDAI 10th ed. leaves rounding to bank policy, and the stem fixes 'nearest'.")
