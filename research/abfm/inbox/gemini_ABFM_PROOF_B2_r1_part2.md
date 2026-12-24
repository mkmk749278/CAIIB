# CAIIB ABFM — Proof Audit (`ABFM_PROOF_B2`, Part 2 of 2)

## Table 1 (Part 2 of 2 — Rows 108 to 206: `B2.4-14` to `B3.8-3`)

```
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
B2.4-14,YES,1.6 (C=2.4L / EBIT=1.5L),B2.4f1 B2.4f2,,,no (1.6 right; other merged variants wrong)
B2.4-15,YES,None excluded; all 4 used in DOL,B2.4f1 B2.4f2,,,no (printed says Contrib/Sales excluded)
B2.4-16,YES,2 (C=6L / EBIT=3L),B2.4f1 B2.4f2,,,no (num 2 right; C/EBT formula wrong)
B2.4-17,YES,DTL=DOL*DFL=Contribution/EBT,B2.5f1 B2.5f2 B2.5f3,,B2.5,yes
B2.4-18,PARTLY,2 (C=50k EBIT=25k),B2.4f1 B2.4f3,P/V ratio = Contribution/Sales,,no (2 right; Option C: 3 wrong)
B2.4-19,YES,+21.33% EBIT (+Rs 4.8L; 4.79L w/ 2.13),B2.4f1 B2.4f8,,,no (66.56% wrong; +21.33% right)
B2.4-20,YES,A: DOL=2 (+20%); B: DOL=1.43 (+14.29%),B2.4f1 B2.4f8,,,not given
B2.4-21,YES,2 times (C=60 EBIT=30),B2.4f1,,,yes
B2.4-22,YES,1.56 (C=210k / EBIT=135k),B2.4f1 B2.4f2,,,yes
B2.4-23,PARTLY,C=S*P/V; DOL=C/(C-FC),B2.4f1,P/V ratio = Contribution/Sales,,not given
B2.4-24,YES,DOL DFL DCL covered,B2.1f1 B2.2f1 B2.3f1 B2.4f1 B2.5f1,,,not given
B2.4-25,YES,D/E=Total Debt/Equity,B2.1f13,,B2.1,not given
B2.4-26,YES,DOL DFL DCL covered,B2.2f1 B2.4f1 B2.5f1,,,not given
B2.4-27,YES,High operating leverage,B2.3f1 B2.3f6 B2.4f6,,,yes
B2.4-28,YES,Ability to cover interest from EBIT,B2.1f2 B2.1f7,,B2.1,yes
B2.4-29,PARTLY,1.08 (EBIT=8L I=0.6L EBT=7.4L),B2.2f1 B2.1f6,P/V ratio = Contribution/Sales,B2.2,yes
B2.4-30,YES,4 times (C=20k / EBIT=5k),B2.4f1 B2.4f2,,,yes
B2.4-31,YES,%dEBIT = DOL x %dSales,B2.4f1 B2.4f2 B2.4f8,,,yes
B2.4-32,YES,1.25 (C=25L / EBIT=20L),B2.4f1,,,yes
B2.4-33,YES,DOL=C/EBIT; DFL=EBIT/PBT,B2.4f1 B2.2f1,,,yes
B2.4-34,YES,Compare DOL=C/EBIT of A & B,B2.4f1 B2.4f2,,,not given
B2.4-35,YES,Exclude interest from operating FC,B2.3f1 B2.3f3 B2.4f1,,,yes
B2.4-36,YES,DOL=C/EBIT plug-in,B2.4f1,,,not given
B2.4-37,YES,VC/FC shifts alter EBIT & DOL,B2.3f3 B2.4f6,,,yes
B2.4-38,YES,%dEBIT=DOL*15%; %dEPS=DCL*15%,B2.4f1 B2.4f8 B2.5f4,,,yes
B2.4-39,YES,2.47 (C=74L / EBIT=30L),B2.4f1,,,yes
B2.4-40,YES,Alpha higher OL & risk,B2.3f6 B2.3f7 B2.4f6,,,yes
B2.4-41,YES,DOL=Contribution/EBIT,B2.4f1 B2.4f2,,,not given
B2.4-42,YES,2 (C=40L / EBIT=20L),B2.4f1,,,yes
B2.5-38,YES,DCL=120/40=3; %dEPS=3*5%=15%,B2.5f1 B2.5f3 B2.5f4,,,no (mixed unrelated answers 0.765/1.21/1.22 with correct DCL=3 and 15%)
B2.5-39,YES,C=8L EBIT=5L EBT=4L; DCL=8L/4L=2,B2.5f1 B2.5f2 B2.5f3,,,no (mixed unrelated answers 1.22/1.216 with correct DCL=2)
B2.5-40,YES,DFL=DCL/DOL=3/2=1.5,B2.5f1 B2.5f2,,,yes
B2.5-41,YES,Firm D lowest: DCL=70/40.5=1.73 (A=3.89 B=1.75 C=2.75),B2.5f1 B2.5f3,,,yes
B2.5-42,YES,DOL=C/EBIT; DFL=EBIT/EBT; DCL=DOL*DFL,B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-43,YES,DTL=DOL*DFL=C/EBT,B2.5f1 B2.5f2 B2.5f3,,,yes
B2.5-44,YES,DCL=DOL*DFL; rearrange for missing factor,B2.5f1 B2.5f2,,,not given
B2.5-45,YES,DOL=C/EBIT; DFL=EBIT/EBT; DTL=C/EBT,B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-46,YES,OL=TL/FL,B2.5f1 B2.5f2,,,not given
B2.5-47,YES,DOL=C/EBIT; DFL=EBIT/EBT; DTL=C/EBT,B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-48,YES,DOL=C/EBIT; DFL=EBIT/EBT; DTL=DOL*DFL,B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-49,YES,DOL=C/EBIT; DFL=EBIT/EBT; DCL=C/EBT,B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-50,YES,"DOL, DFL, DCL formulas and rules covered",B2.4f1 B2.2f1 B2.5f1 B2.5f2,,,not given
B2.5-51,YES,DCL=3*2=6 (check 3L/50k=6),B2.5f1 B2.5f2 B2.5f3,,,yes
B2.5-52,YES,C: Product of FL and OL = C/EBT,B2.5f1 B2.5f2 B2.5f3,,,yes
B2.5-53,YES,DCL=%dEPS/%dSales,B2.5f1 B2.5f4,,,yes
B2.5-54,YES,FL=EBIT/EBT; CL=C/EBT,B2.2f1 B2.5f3,,,not given
B2.5-55,YES,Point & % change formulas for DOL/DFL/DTL covered,B2.4f1 B2.2f1 B2.5f1 B2.5f4,,,not given
B2.5-56,YES,"DOL, DFL, DCL formulas covered",B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-57,YES,C=S-VC; EBIT=C-FC; EBT=EBIT-I; DOL/DFL/DCL covered,B2.3f1 B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-58,YES,C=6L EBIT=3L I=0.32L EBT=2.68L; DCL=2.2388 (2.24),B2.5f1 B2.5f3,,,yes
B2.5-59,YES,EBIT=10/2.5=4L; EBT=2.5L; DFL=1.6; DCL=4.0,B2.4f1 B2.2f1 B2.5f1,,,yes
B2.5-60,YES,With pref div: DFL=EBIT/[EBT-PD/(1-t)]; DCL=DOL*DFL,B2.2f1 B2.2f9 B2.5f2 B2.5f3,,,"no (PD must be grossed up PD/(1-t), not PD*(1-t))"
B2.5-61,YES,"DOL, DFL, DCL case formulas covered",B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-62,YES,DOL=C/EBIT; DCL=DOL*DFL,B2.4f1 B2.5f1 B2.5f2,,,not given
B2.5-63,YES,DOL=C/EBIT; DCL=DOL*DFL,B2.4f1 B2.5f1 B2.5f2,,,not given
B2.5-64,YES,"DOL, DFL, DCL formulas covered",B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-65,YES,DOL=C/EBIT; DFL=EBIT/EBT; DCL=C/EBT,B2.4f1 B2.2f1 B2.5f1 B2.5f3,,,yes
B2.5-66,YES,"Use DOL=C/EBIT, DFL=EBIT/EBT, DCL=C/EBT (unit prices missing in recall)",B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-67,YES,CL=OL*FL; DFL=CL/OL,B2.5f1 B2.5f2 B2.5f3,,,yes
B2.5-68,YES,DCL=DOL*DFL=C/EBT and risk combinations covered,B2.5f1 B2.5f5 B2.5f6 B2.5f7,,,not given
B2.5-69,YES,C/EBT (or %dEPS/%dSales),B2.5f1 B2.5f3 B2.5f4,,,yes
B2.5-70,YES,DOL=C/EBIT; DFL=EBIT/EBT; DCL=C/EBT,B2.4f1 B2.2f1 B2.5f3,,,yes
B2.5-71,YES,Point & % change formulas covered,B2.4f1 B2.2f1 B2.5f1 B2.5f4,,,yes
B2.5-72,YES,Two-firm DOL/DFL comparison covered by formulas,B2.4f1 B2.2f1 B2.5f5 B2.5f6,,,not given
B2.5-73,YES,DOL/DFL/DCL formulas covered,B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-74,YES,DOL/DFL/DCL numerical formulas covered,B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-75,YES,"DOL=C/EBIT (neg below BEP, undef at BEP); DFL=EBIT/EBT; DCL=DOL*DFL",B2.4f1 B2.4f4 B2.2f1 B2.2f2 B2.5f1,,,"no (DOL is C/EBIT, not C/EBT)"
B2.5-76,YES,DOL=1 if FC=0; DFL=EBIT/EBT; DCL=DOL*DFL,B2.4f5 B2.2f1 B2.5f1 B2.5f8,,,yes
B2.5-77,YES,DOL/DFL/DCL formulas covered,B2.4f1 B2.2f1 B2.5f1,,,not given
B2.5-78,YES,DCL and DFL definitions & relation covered,B2.2f1 B2.5f1 B2.5f2,,,not given
B2.5-79,YES,EBIT=84 EBT=70; DCL=140/70=2.0 (DOL=1.6667 DFL=1.2),B2.5f1 B2.5f3,,,no (speech slip gave 84*84/70 instead of 140/70=2.0)
B2.5-80,YES,DOL=27/9=3; DCL=36/9=4 (DFL=4/3),B2.4f1 B2.5f1 B2.5f4,,,yes
B2.5-81,YES,DCL=DOL*DFL=C/EBT=%dEPS/%dSales,B2.5f1 B2.5f2 B2.5f3,,,yes
B2.5-82,YES,DCL=3*2=6 (check 3L/50k=6),B2.5f1 B2.5f2 B2.5f3,,,yes
B2.5-83,YES,DCL=3; %dEPS=3*5%=15%,B2.5f1 B2.5f4,,,yes
B2.5-84,YES,EBIT=30 EBT=20; DCL=75/20=3.75,B2.5f1 B2.5f3,,,yes
B3.1-2,NO,NPV & ARR formulas/rules not in facts_1.csv,,NPV formula/decision rule; ARR formula/limitations,B3.9,not given
B3.1-3,YES,CFAT=PAT+Depreciation,B3.2f1 B3.2f2,,B3.2,yes
B3.1-4,PARTLY,PI>1 means PV inflows > initial outlay (NPV>0),B3.1f7,PI formula (PV inflows/Outlay) & PI>1/PI=1/PI<1 rules,B3.9,yes
B3.1-5,NO,ARR=(2L-1L)/5L=20% (initial inv); 40% on avg inv,,ARR formula (initial vs average investment),B3.9,yes
B3.1-6,NO,False: payback ignores TVM & post-payback CFs,,Payback method features and limitations,B3.9,yes
B3.1-7,PARTLY,PBT=1.5L PAT=0.75L CFAT=1.75L; PB=10/1.75=5.71 yrs,B3.2f2,Payback period formula (Outlay/Annual CFAT),B3.9,yes
B3.1-8,YES,Capital budgeting objectives/types/feasibility covered,B3.1f1 B3.1f2 B3.1f3 B3.1f5 B3.1f6,,,not given
B3.1-9,PARTLY,PV=CF/(1+r)^n,B3.1f2,Explicit PV discounting formula,B3.9,yes
B3.1-10,PARTLY,Company: NPV/IRR wealth; Bank: DSCR/safety/repayment,B3.1f1 B3.1f2 B1.4f10,Explicit investment vs loan appraisal comparison (incl CIBIL/collateral),,yes
B3.2-6,NO,FV=110*(1.06)^2=123.596 cr (123.60 cr),,TVM compounding formula FV=PV*(1+r)^n,B3.9,yes
B3.2-7,PARTLY,"Outlay=22L; PV=23,93,664.10; NPV=1,93,664.10 (3dp PVF: 1,94,200)",B3.2f6,NPV formula,B3.9,yes
B3.2-8,YES,EBIT=250L PAT=175L; CFAT=175+50=225L,B3.2f1 B3.2f2,,,yes
B3.2-9,YES,CFAT=PAT+Depreciation,B3.2f1 B3.2f2,,,not given
B3.2-10,YES,CFAT=PAT+Depreciation,B3.2f2,,,yes
B3.2-11,PARTLY,CFAT & terminal value covered; NPV formula missing,B3.2f2 B3.2f8,NPV formula,B3.9,not given
B3.2-12,YES,OCF=EBIT(1-t)+Dep or PAT+Dep,B3.2f1 B3.2f2,,,yes
B3.2-13,YES,Sunk costs are irrelevant and excluded,B3.2f1 B3.2f4,,,not given
B3.2-14,NO,PV=67.2/(1.20)^2=46.67 cr (0.694 gives 46.64 cr),,TVM PV discounting formula PV=CF/(1+r)^n,B3.9,yes
B3.2-15,YES,EBIT=250L PAT=175L; CFAT=175+50=225L,B3.2f1 B3.2f2,,,yes
B3.3-4,YES,Forecasting methods/horizons/AFN/SMA/WMA covered,B3.3f1 B3.3f2 B3.3f4 B3.3f10 B3.3f12 B3.3f14,,,not given
B3.7-1,YES,B: Identifying short-term liquidity and funding requirements,B3.7f1 B3.7f3 B3.7f6,,,yes
B3.8-2,NO,Net sales=4.8L GP=1.8L; GP ratio=37.5%,,Gross profit margin ratio formula,,yes
B3.8-3,NO,Efficiency=(62.5/57.5)*100=108.70%,,Cost efficiency % formula (allowable/actual*100),,yes
```

---

## Table 2 — New Facts CSV (18 Deduplicated Rows for All `PARTLY` & `NO` Gaps)

```
syllabus_id,point,kind,source,quote,other_version,trap
B1.1,"Under Section 62(1)(b)-(c) of the Companies Act, 2013, issuing further shares under an ESOP scheme or on a preferential basis to any persons requires approval by a Special Resolution of shareholders (and registered valuer report for s.62(1)(c)).",statute,https://ibclaw.in/section-62-of-the-companies-act-2013-further-issue-of-share-capital/,"(c) to any persons, if it is authorised by a special resolution, whether or not those persons include the persons referred to in clause (a) or clause (b), either for cash or for a consideration other than cash, if the price of such shares is determined by the valuation report of a registered valuer","For private companies, s.62(1)(b) ESOP needs an ordinary resolution (June 2015 notification).",Do not assume Board approval alone suffices for preferential allotment; s.62(1)(c) requires a Special Resolution.
B1.2,"When shareholders face personal income tax (tp) on dividends and brokerage/reinvestment cost (b), cost of retained earnings is adjusted as Kr = Ke x (1 - tp) x (1 - b).",formula,Standard corporate finance textbooks (cost of retained earnings with personal tax and brokerage),not opened,With capital gains tax tc instead of brokerage: Kr = Ke x (1 - tp) / (1 - tc) (already noted in B1.2f5).,Forgetting that retained earnings are not free of cost even though Kr < Ke(new issue).
B1.3,"Under Section 42 of the Companies Act, 2013, private placement offers can be made only to identified persons not exceeding 200 in aggregate in a financial year (excluding QIBs and ESOP employees), without public advertisement (s.42(7)), with return of allotment filed in Form PAS-3.",statute,https://simplybiz.in/adjudicating-order-for-violation-of-section-427-of-the-companies-act-2013-relating-to-public-advertisement-in-process-of-private-placement-of-securities/,"A private placement shall be made only to a selected group of persons who have been identified by the Board (herein referred to as “identified persons”), whose number shall not exceed two hundred in aggregate in a financial year (excluding the qualified institutional buyers and employees of the Company being offered...",Penalty u/s 42(10): lower of amount raised or Rs 2 crore.,Public advertisements or marketing channels are strictly prohibited u/s 42(7) for private placements.
B1.4,"Under RBI restructuring instructions, irregular portions of Cash Credit/working capital facilities may be converted into a Working Capital Term Loan (WCTL) with a fixed repayment schedule; restructuring proposals must be completed within stipulated regulatory timelines (e.g., 90 days in earlier framework).",regulation,https://rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=4741,conversion of irregular portions into Working Capital Term Loan (WCTL) on restructuring. ... restructuring proposals in the stipulated time period of 90 days.,,Verify current circular-specific WCTL maximum tenor (differs across MSME/Covid/general prudential frameworks).
B1.6,"Under RBI Basel III capital norms, Perpetual Non-Cumulative Preference Shares (PNCPS) must be issued directly by the bank/AIFI (not SPV), fully paid in INR, perpetual with no put option (call option allowed after at least 5 years), and PNCPS together with PDI in AT1 capital cannot exceed 1.5% of total RWAs.",regulation,https://m.rbi.org.in/Scripts/BS_ViewREwiseDraftDirections.aspx?id=142,"While complying with minimum Tier 1 of 7 per cent of total RWAs, an AIFI shall not admit, PNCPS together with PDI in AT 1 capital, more than 1.5 per cent of RWAs.",Excess PNCPS/PDI beyond 1.5% AT1 cap may count in Tier 2 subject to limits.,"Exam trap: AT1 limit for PNCPS+PDI is 1.5% of RWAs, NOT 2%."
B1.6,"Masala Bonds are Rupee-denominated bonds issued overseas by Indian resident entities; since October 3, 2017, RBI monitors them under the ECB framework rather than corporate bond FPI limits.",regulation,https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=11127,"With effect from October 3, 2017, Masala bonds will no longer form a part of the limit for FPI investments in corporate bonds. They will form a part of the ECBs and will be monitored accordingly.",Rupee denominated bonds overseas (Masala Bonds) shift exchange-rate risk to the foreign investor.,Do NOT confuse Masala Bonds (INR-denominated overseas) with Euro-dollar bonds (USD-denominated outside the US).
B2.4,"Profit-Volume (P/V) ratio, also called Contribution Margin Ratio, equals (Sales - Variable Costs) / Sales = Contribution / Sales; therefore Contribution = Sales x P/V ratio.",formula,Corporate Finance Institute — Contribution Margin (https://corporatefinanceinstitute.com/resources/accounting/contribution-margin-overview/),Contribution Margin Ratio = (Net Sales Revenue – Variable Costs ) / (Sales Revenue),Also written as Change in profit / Change in sales value x 100 in marginal costing (ICAI).,Confusing P/V ratio with Net Profit Margin or subtracting Fixed Cost before dividing by Sales.
B3.1,"Investment appraisal (company) evaluates profit/wealth creation via NPV/IRR; loan appraisal (bank) evaluates creditworthiness, repayment safety, DSCR, CIBIL, and collateral.",concept,not opened,not opened,,Confusing project viability for equity owners with debt-service safety for lenders
B3.8,"Gross Profit Margin Ratio = (Net Sales - COGS) / Net Sales * 100, where Net Sales = Total Sales - Sales Returns.",formula,https://corporatefinanceinstitute.com/resources/accounting/gross-margin-ratio/,Gross Margin Ratio = (Revenue – COGS) / Revenue,,Forgetting to deduct sales returns from total sales
B3.8,Project Cost Efficiency (%) = (Allowable or Budgeted Cost / Actual Cost) * 100; >100% means under budget (favourable).,formula,not opened,not opened,,Inverting numerator and denominator (Actual/Allowable)
B3.9,"NPV = Sum[CF_t/(1+r)^t] - Initial Outlay; accept if NPV>0, reject if NPV<0, indifferent if NPV=0. For mutually exclusive conflicts use NPV over IRR.",formula,https://analystprep.com/cfa-level-1-exam/corporate-issuers/net-present-value-npv-and-internal-rate-of-return-irr/,The NPV for a project with one investment outlay made at its initiation is defined as the present value of the future after-tax cash flows minus the investment outlay.,General form handles multi-period outflows,Using accounting profit instead of after-tax cash flows
B3.9,"ARR = (Average Annual Accounting Profit / Investment) * 100, using initial investment or average investment = (Initial + Scrap)/2; ignores TVM and uses profits not cash flows.",formula,https://www.accaglobal.com/gb/en/student/exam-support-resources/foundation-level-study-resources/ffm/ffm-technical-articles/rate-return.html,The formula for the accounting rate of return is (average annual accounting profits/investment) x 100%,Average investment gives double the ARR of initial investment when scrap=0,Using cash inflows before deducting depreciation
B3.9,"Payback period = time to recover initial investment (Outlay / Annual CFAT for even CFs); ignores time value of money, cash flows after payback, and risk.",concept,https://openstax.org/books/principles-finance-2e/pages/16-1-payback-period-method,"First, the payback period calculation ignores the time value of money.",Discounted payback addresses TVM but still ignores post-payback CFs,Assuming payback measures profitability or accounts for TVM
B3.9,"Profitability Index PI = PV of future cash inflows / Initial investment; accept if PI>1 (NPV>0), reject if PI<1 (NPV<0), indifferent if PI=1.",formula,https://corporatefinanceinstitute.com/resources/accounting/profitability-index/,"If the PI is greater than 1, the project generates value and the company may want to proceed with the project.",Also written as 1 + NPV/Initial Investment,Using PI instead of NPV on mutually exclusive projects of different scale
B3.9,TVM single cash flow: FV = PV*(1+i/n)^(n*t) and PV = FV/(1+i/n)^(n*t); for annual compounding n=1.,formula,https://corporatefinanceinstitute.com/resources/valuation/time-value-of-money/,The formula can also be used to calculate the present value of money to be received in the future. You simply divide the future value rather than multiplying the present value.,n>1 for semi-annual/quarterly/monthly compounding,"Wrong compounding periods (e.g. Y1 end to Y3 end is 2 yrs, not 3)"
B4.9,"Arbitrage Pricing Theory (APT) models expected return of an asset as a linear function of multiple systematic risk factors: E(R) = Rf + sum(beta_k x RP_k), assuming no arbitrage and diversifiable idiosyncratic risk.",formula,Corporate Finance Institute — Multi-Factor Model (https://corporatefinanceinstitute.com/resources/data-science/multi-factor-model/),The arbitrage pricing theory (APT) is a model that is used to describe the expected return of an asset or portfolio as a linear function of the risk of the assets relative to certain factors. It is similar to the CAPM model but with less strict assumptions.,CAPM is the single-factor special case where the sole factor is market risk premium.,"Using total factor return instead of factor risk premium (unexpected surprise), or forgetting to add Rf."
B6.4,"Josephson Institute ethical decision-making model uses 7 steps (Stop and Think, Clarify Goals, Determine Facts, Develop Options, Consider Consequences, Choose, Monitor and Modify) filtered through the Six Pillars of Character (Trustworthiness, Respect, Responsibility, Fairness, Caring, Citizenship).",framework,https://josephsoninstitute.org/med-4sevensteppath/,"STOP AND THINK... CLARIFY GOALS... DETERMINE FACTS... DEVELOP OPTIONS... CONSIDER CONSEQUENCES... CHOOSE... MONITOR AND MODIFY. ... Filter your choices through each of the Six Pillars of Character: trustworthiness, respect, responsibility, fairness, caring and citizenship.",,"Confusing 6 pillars with 7 steps (answer: 7 steps, 6 pillars)"
C3.2,Relative valuation using Price-to-Earnings (P/E) multiple compares a firm's share price to its Earnings Per Share (P/E = Market Price per Share / EPS) against peer companies or historical averages.,formula,not opened,not opened,,Check whether trailing or forward EPS is used when comparing P/E multiples across peers.
```

