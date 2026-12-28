Listener: Gemini 1 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
302,"D-SIB surcharges (SBI 0.8%, HDFC 0.4%, ICICI 0.2% in CET1; leverage floor 4%); Total RWA = Credit RWA + 12.5 x (Market + Op charges); CAR = Total Capital / Total RWA (min 9%, 11.5% with CCB)",B08 N007-N011; N029-N031; N059-N066,HALF,"Class does not teach collateral Haircut case studies"
338,"Avg GI = (1,000+1,200+1,400)/3 = 1,200 cr; BIA Op charge = 15% x 1,200 = 180 cr; Total RWA = 9,000 + 12.5 x (45+180) = 11,812.5 cr; Tier 1 = 1,100 cr; Total Capital = 1,400 cr; CET1 = 7.62% (Rs 45 cr short of 8% CCB bar); Tier 1 = 9.31% (Rs 22.19 cr short of 9.5%); Total CRAR = 11.85% (clears 11.5%); largest gap = Rs 45 cr CET1",B08 N008-N010a; N029-N031; N049-N051,SURE,
350,"Total RWA = Credit RWA + 12.5 x (Market + Op charges); CET1 min 5.5% (8% with 2.5% CCB); Leverage ratio = Tier 1 / unweighted exposure (4% D-SIB, 3.5% others)",B08 N008-N011; N029-N035; N052; N071-N079,HALF,"Class does not teach Off-balance sheet CCFs, TSA Beta factors, or Price change volatility formula"
859,"CET1 = equity + reserves - goodwill/intangibles/losses; AT1 = PNCPS (up to 1.5% inside 7% min Tier 1); Tier 2 = general provisions (capped at 1.25% of credit RWA) + discounted Tier 2 bonds (excl. specific provisions); ratios = each layer / Total RWA",B08 N018-N036,SURE,
930,"Total Capital = Tier 1 (CET1 + AT1) + Tier 2 (capped general provisions + discounted Tier 2 bonds); Total RWA = Credit RWA + 12.5 x (Market + Op charges); CRAR = Total Capital / Total RWA",B08 N008-N031,SURE,
956,"Reverse calculation: CET1 = Tier 1 - AT1; Total RWA = Tier 1 / Tier 1 ratio (or Total Capital / CRAR); ignore Total Assets as a decoy since it never enters CRAR",B08 N031a; N096-N097,SURE,
1139,"Total RWA = Credit RWA + 12.5 x (Market + Op charges); CRAR = (Tier 1 + Tier 2) / Total RWA (min 9%, 11.5% with CCB)",B08 N008-N011; N029-N031,SURE,
1157,"Total RWA = Credit RWA + 12.5 x (Market + Op charges); build CET1, AT1, Tier 2 cleanly and divide by Total RWA against 5.5%/7%/9% (8%/9.5%/11.5% with CCB)",B08 N008-N031,SURE,
1669,"Total RWA = Credit RWA + 12.5 x (Market + Op charges); CRAR = Total Capital / Total RWA checked against minimums and 2.5% CCB",B08 N008-N031,SURE,
1756,"Total RWA = 75,000 + 10,000 + 15,000 = 100,000 Cr (already RWA, no x12.5); maximum AT1 admitted inside minimum Tier 1 = 1.5% of 100,000 Cr = Rs 1,500 crore",B08 N008; N032; N036,SURE,
1813,"Tier 1 = CET1 + AT1; Tier 2 = general provisions (max 1.25% of credit RWA) + discounted Tier 2 bonds (excl. specific provisions); Tier 1 CRAR = Tier 1 / Total RWA; Total CRAR = (Tier 1 + Tier 2) / Total RWA",B08 N021-N031,SURE,
1827,"BIA operational risk charge = 15% of 3-year positive average gross income; Operational RWA = charge x 12.5 (do not divide by 9% CRAR)",B08 N010a; N011,HALF,"Class does not teach TSA beta factors (only BIA 15%)"
1919,"CRAR = Total Capital / Total RWA, where Total RWA = Credit RWA + 12.5 x (Market + Op charges), tested against 5.5%/7%/9% minimums and 8%/9.5%/11.5% with CCB",B08 N008-N031,SURE,
2094,"Total RWA = Credit RWA + 12.5 x (Market + Op charges); CAR = Total Capital / Total RWA",B08 N008-N031,SURE,
2134,"Build CET1, AT1, Tier 2 with deductions/caps/discounts, compute Total RWA (multiplying only charges by 12.5), and compute CET1, Tier 1, and Total CAR",B08 N008-N031,SURE,
2168,"Total RWA = Credit RWA + 12.5 x (Market + Op charges); CAR = Total Capital / Total RWA",B08 N008-N031,SURE,
2225,"12.5 (100 / 8)",B08 N008-N011,SURE,
2300,"Given total capital charge Rs 242.7 cr, Operational RWA = 242.7 x 12.5 = Rs 3,033.75 crore (using RBI's 12.5 multiplier, not 1/9%)",B08 N008; N011,HALF,"Class does not teach The Standardised Approach (TSA) or the 8 business lines and their beta factors"
```

### Five questions where the class could mislead me
1. **Q1827 / Q2300 (Multiplier 12.5 vs dividing by 9% CRAR)**: `B08 N011` and `N068` explicitly warn that dividing charges by 9% (`11.11`) is an outdated Basel I rule and RBI now uses `12.5`, yet questions Q1827 and Q2300 print `CRAR 9%` in their stems; if an older official answer key still used `242.7 / 0.09 = 2,696.67 cr`, a student using `12.5` gets `3,033.75 cr`.
2. **Q1756 (AT1 capital calculation)**: `B08 N032-N033` notes that extra AT1 above 1.5% still counts in reported Tier 1 ratios, while `N036` clarifies that inside the minimum Tier 1 slot the maximum AT1 admitted is `1.5%` of total RWA (`1,500 cr`); a student could hesitate over whether AT1 has a hard 1.5% cap or can exceed 1.5%.
3. **Q338 (Tier 2 excess vs CET1 shortfall)**: `B08 N034-N035` and `N048-N051` show a bank whose Total CRAR (`11.85%`) clears `11.5%` while CET1 (`7.62%`) fails `8%`; a student who only checks Total CRAR could mistakenly conclude no fresh capital is needed instead of raising `Rs 45 cr` of CET1.
4. **Q1813 (Tier 2 bond discount vs recognition rate)**: `B08 N026-N028` warns that RBI's table lists the **rate of discount** (e.g. 40% knocked off with 3-4 years left, so 60% counts); misreading the table as the recognition rate flips the Tier 2 figure.
5. **Q1813 (General provisions cap base)**: `B08 N025` emphasizes that general provisions are capped at `1.25%` of **credit RWA**, not total RWA; applying `1.25%` to total RWA overstates Tier 2 capital.

### Three topics where I would lose most marks
1. **The Standardised Approach (TSA) 8 business lines & beta factors** (`Q350, Q1827, Q2300`): `B08` only mentions BIA `15%` (`N010a`) and never teaches TSA betas, so a student relying on B08 alone cannot compute the `242.7 cr` charge across the 8 business lines in Q2300.
2. **Collateral haircuts & off-balance sheet CCFs** (`Q302, Q350`): `B08` assumes credit RWA is already given as a single number and does not cover haircuts or CCFs.
3. **Price-change volatility / market risk capital computation** (`Q350`): `B08` treats the market-risk charge as a pre-computed input (`N009`) and only hints at VaR in the closing teaser (`N105`).
