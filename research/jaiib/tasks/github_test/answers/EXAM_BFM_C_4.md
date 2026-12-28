Listener: Gemini 1 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
16,"NDTL = liabilities to others + net inter-bank (floored at 0, net domestic inter-bank exempt from CRR only) minus 13 exclusions and lower of Eligible Credit or 7-yr infra bonds; base date is last day of 2nd preceding fortnight (old wording: 2nd preceding Friday); CRR 3% (90% daily floor, 100% fortnightly avg), SLR 18%; shortfalls cost BR+3% Day 1 and BR+5% Day 2+",C04 N013-N037; N043-N063,SURE,
37,"CRR under Sec 42(1) RBI Act: 3% of NDTL held as RBI balances only (no interest), 90% daily floor & 100% fortnightly avg, Form A on CIMS within 5 days, shortfalls cost BR+3% Day 1 (9.25%) and BR+5% Day 2+ (11.25%)",C04 N040-N056; N062; N065,SURE,
47,"Required CRR = NDTL * CRR% (3% current, or stem rate); daily floor = 90% of required CRR; Required SLR = NDTL * SLR% (18% current, or stem rate)",C04 N043; N047a; N048-N049; N050b; N057; N096g,SURE,
83,3% of NDTL (reduced in four 25-bps steps completed by 29 Nov 2025),C04 N043,SURE,
104,"Strip exclusions from liabilities to get NDTL (inter-bank floor 0; CRR exempts net domestic inter-bank, SLR includes positive net inter-bank); compute CRR (3%, 90% floor) and SLR (18%, cash/gold/unencumbered SLR securities) plus shortfall penalties",C04 N013-N063; N087-N096m,SURE,
164,"Both bank liquidity and profitability fall, because more cash sits idle with RBI earning zero interest and cannot be lent",C04 N041; N081a; N098l-m,SURE,
269,"CRR = 3% of NDTL (90% daily floor); SLR = 18% of NDTL (eligible: cash/branch cash, excess CRR, SDF, gold <= market price, unencumbered G-secs/T-Bills/CMBs/SDLs, plus MSF 2% carve-out)",C04 N043; N047a; N057-N061; N090-N092,SURE,
289,"CRR at 3% of NDTL (2nd preceding fortnight-end base), 90% daily floor, 100% fortnightly avg, BR+3% Day 1 and BR+5% Day 2+ shortfall penalties, Form A within 5 days on CIMS",C04 N040-N056; N062; N096a-m,SURE,
479,"CRR has no statutory minimum or maximum since June 2006 (previously 3%–20%); NDTL = liabilities to others + net inter-bank (floor 0) minus exclusions and lower of Eligible Credit or 7-yr infra bonds",C04 N013-N037; N041; N098d,SURE,
523,"Required CRR = NDTL * CRR% (3% unless stem specifies); Required SLR = NDTL * SLR% (18% unless stem specifies)",C04 N043; N048-N049; N050b; N057; N096g,SURE,
562,"First strip own funds, DFI refinance, pending claims, exempt categories, and lower of Eligible Credit/infra bonds (net inter-bank floored at 0; exempt from CRR only) to get NDTL, then apply CRR% and SLR%",C04 N013-N037; N087-N092; N096d-g,SURE,
589,"Full CRR calculation: NDTL base (2nd preceding fortnight-end), exclusions, 3% CRR, 90% daily floor, Day 1 (BR+3%) and Day 2+ (BR+5%) penal interest, Sec 42(3A) continuing-default sanctions, Form A within 5 days",C04 N013-N056; N062; N096a-m,SURE,
610,"CRR rules and calculations: legal basis Sec 42(1) RBI Act, NDTL exclusions, 3% rate, 90% daily floor, BR+3%/BR+5% penalties, Form A within 5 days",C04 N040-N056; N062; N096a-m,SURE,
637,"CRR = 3% of NDTL (or stem rate); SLR = 18% of NDTL (or stem rate), after stripping exclusions from NDTL",C04 N043; N048-N050b; N057; N096g,SURE,
670,"Trace each fortnight back to the last day of the second preceding fortnight (under current 1–15 and 16–month-end fortnights; older alternate-Friday wording used 2nd preceding Friday), compute NDTL after exclusions, then CRR and SLR",C04 N044-N046b; N096a-g,HALF,"Does not work an example under the pre-Dec 2025 alternate-Friday calendar (e.g., fortnight starting 29 April), though N046b explains the one-fortnight lag mapping"
699,"NDTL base is last day of 2nd preceding fortnight (old wording: 2nd preceding Friday); CRR 3% (90% daily floor, 100% fortnight avg), SLR 18%; shortfall penalty BR+3% Day 1 (9.25%) and BR+5% Day 2+ (11.25%)",C04 N043-N057; N063,SURE,
773,"CRR (Sec 42(1) RBI Act, 3%, cash with RBI only, zero interest, 90% daily floor, no statutory band) vs SLR (Sec 24 BR Act, 18%, cash/gold/unencumbered SLR securities, 40% ceiling, no floor)",C04 N040-N063; N059a,SURE,
776,"NDTL under Sec 42 RBI Act = liabilities to others (demand + time + ODTL, incl. foreign borrowings) + net inter-bank (floor 0; exempt from CRR only) minus 13 exclusions and lower of Eligible Credit or 7-yr infra bonds",C04 N013-N037,SURE,
786,"Required CRR = NDTL * CRR%; 90% daily floor = 0.90 * Required CRR; Required SLR = NDTL * SLR%; penal interest = shortfall * penal rate / 365",C04 N048-N054; N057; N096g-m,SURE,
828,"CRR 3% (RBI balances, monetary control, no floor/ceiling) and SLR 18% (cash/gold/unencumbered sovereign securities, liquidity buffer, 40% ceiling); mandatory CRR does not count for SLR, only excess CRR and SDF do",C04 N040-N063,SURE,
836,"Strip 13 exclusions (own funds, RBI/DFI refinance, tax/DICGC/ECGC/NCGTC claims, subsidies, BAF/rediscounted bills, advance fees, derivative MTM gains), exempt items (G-sec repo, IBU, lower of Eligible Credit/infra bonds), and cap excess inter-bank assets at 0",C04 N013-N037; N087-N089; N096d-e,SURE,
846,"Compute adjusted NDTL after exclusions, required CRR (3%) and 90% daily floor, required SLR (18%) and eligible SLR assets, opportunity cost of excess SLR, and shortfall penal interest",C04 N013-N063; N087-N096m,SURE,
870,"C04 covers CRR (3%), SLR (18%), SDF (5.75%, counts for SLR not CRR), Repo (6%), and MSF (6.25%, 2% NDTL SLR dip), but Call Money is not taught in C04",C04 N006; N043; N057; N059; N061; N077a-N078,HALF,"Call Money rules and full SDF/MSF operational details (min bid, hours, tenure) are not taught in C04"
871,"Compute NDTL by summing demand, time (savings split on 31 Mar & 30 Sep), ODTL, and positive net inter-bank (floor 0), then stripping exclusions and lower of Eligible Credit or 7-yr infra bonds",C04 N013-N037; N087-N089; N096d-e,SURE,
883,"Day 1 shortfall costs Bank Rate + 3% p.a. (9.25% at 6.25% BR); Day 2+ costs Bank Rate + 5% p.a. (11.25%); continuing default into next fortnight triggers Sec 42(3A) officer fines and RBI power to prohibit fresh deposits",C04 N051-N056,SURE,
891,"MSF rate is 6.25% (equal to Bank Rate) and banks may carve out up to 2% of NDTL from SLR securities under MSF while still counting them for SLR",C04 N061; N078,HALF,"C04 does not state MSF tenure (overnight), minimum bid (Rs 1 cr), operational hours, or who is excluded (Standalone PDs)"
926,"Compute adjusted NDTL, required CRR (3%), 90% daily floor, compare daily RBI balances to find shortfalls, compute Day 1 (BR+3%) and Day 2+ (BR+5%) penalties, and compute 18% SLR",C04 N043-N063; N096a-m,SURE,
944,"Strip exclusions to find NDTL, then apply CRR (3%, 90% daily floor) and SLR (18%) and check eligible SLR assets",C04 N013-N063; N087-N092,SURE,
958,"Compute adjusted NDTL after exclusions, required CRR, 90% daily minimum floor, and shortfall below the 90% floor (with BR+3% / BR+5% penalties)",C04 N013-N056; N096a-m,SURE,
974,"Rs 260 crore daily shortfall (Required CRR = 4.5% of 1,20,000 = Rs 5,400 cr; 90% floor = Rs 4,860 cr; 4,860 - 4,600 = Rs 260 cr; Repo 4.65% is a distractor)",C04 N048-N050b; N098f-g,SURE,
1025,"Day 1: 9.50% p.a. (6.5% + 3%); Day 2: 11.50% p.a. (6.5% + 5%)",C04 N051; N054; N098h-i,SURE,
1032,"On Rs 10,000 cr NDTL (at 3% CRR / 18% SLR unless stem states otherwise): Required CRR Rs 300 cr, 90% daily floor Rs 270 cr, Required SLR Rs 1,800 cr; check 5 daily balances against Rs 270 cr floor and apply BR+3% Day 1 and BR+5% Day 2+ penalties",C04 N043-N057; N096f-m,SURE,
1056,"C04 covers CRR (3%), SLR (18%), SDF (5.75%, SLR-eligible), Repo (6%), and MSF (6.25%, 2% NDTL SLR carve-out), but does not cover Reverse Repo",C04 N006; N043; N057; N059; N061; N077a-N078,HALF,"Reverse Repo and full SDF/MSF operational rules are not taught in C04"
1057,"NDTL components (demand, time, ODTL, foreign borrowings, net inter-bank floored at 0) minus 13 exclusions, exempt categories (G-sec repo, IBU, ACU/OBU for CRR), and lower of Eligible Credit or 7-yr infra bonds",C04 N013-N037; N087-N089,SURE,
1266,"CRR: 3% to 20% (removed in June 2006); SLR: 25% to 40% (25% floor removed in Jan 2007, 40% ceiling retained)",C04 N041-N042,SURE,
1390,Borrowings (and excluded from NDTL),C04 N023a; N098b,SURE,
1444,Rs 4500 crore (1,00,000 * 4.5%),C04 N048; N050b,SURE,
1497,"CRR: 3% to 20% (removed June 2006); SLR: 25% to 40% (25% floor removed Jan 2007, 40% ceiling retained)",C04 N041-N042,SURE,
1681,"Use printed 4.5% CRR from stem, 90% daily CRR floor, 18% SLR, and BR+3%/BR+5% shortfall penalties on adjusted NDTL",C04 N047a-N057; N096f-m,SURE,
1811,"90% daily minimum CRR (100% fortnightly average); base NDTL is last day of 2nd preceding fortnight (one-fortnight lag; old wording: 2nd preceding Friday); Form A due within 5 days on CIMS",C04 N045-N047a; N062,SURE,
1831,"NDTL components and 13 exclusions, required CRR (3%, 90% daily floor) and SLR (18%), eligible SLR assets, and shortfall penalties",C04 N013-N063; N087-N096m,SURE,
1916,"NDTL calculation is fully taught in C04, but Call Money rules and limits are not taught in C04",C04 N013-N037,HALF,"Call Money rules, tenors, and borrowing limits are not taught in C04"
1941,"CRR (cash reserve for monetary control) and SLR (liquidity buffer for safety) are separate tools sharing the same NDTL base (except net domestic inter-bank is exempt from CRR only); mandatory CRR never counts for SLR, only excess CRR does",C04 N021-N021a; N059-N059a; N098d-e,SURE,
2025,"Demand liabilities (current, overdue FDs, unpaid drafts, unclaimed deposits, CC credit balances), time liabilities (FDs, RDs, cash certs, staff security, bullion), savings split (31 Mar & 30 Sep), ODTL (accrued interest, bills payable, unpaid dividends, Tier 2 borrowings, derivative cash collateral), foreign borrowings, and positive net inter-bank (for SLR)",C04 N013-N021a,SURE,
2053,"CRR under Sec 42(1) RBI Act: 3% of NDTL, RBI balances only, zero interest, no statutory floor/ceiling, 90% daily floor, BR+3%/BR+5% shortfall penalty, Form A within 5 days on CIMS",C04 N040-N056; N062,SURE,
2124,"Cutting CRR injects primary liquidity and expands broad money M3 via the money multiplier; cutting SLR frees funds from G-secs for lending so credit supply and interest income can rise",C04 N081-N081b,SURE,
2176,"Compute adjusted NDTL by adding liabilities to others and positive net inter-bank (floor 0) and stripping own funds, RBI/DFI refinance, pending claims, special exclusions, and lower of Eligible Credit/infra bonds",C04 N013-N037; N087-N089; N096d-e,SURE,
2177,"No statutory minimum and no statutory maximum since June 2006 (previously 3%–20%)",C04 N041; N098d,SURE,
2319,"Adjusted NDTL = Rs 1,13,750 crore (1,33,250 - 19,500); Required 5% CRR = Rs 5,687.50 crore (capital, reserves, NABARD refinance, and net domestic inter-bank term deposits are excluded for CRR)",C04 N021; N023; N048; N050b,SURE,
2362,"MSF borrowing limit is 2% of NDTL carved out of SLR and current rate is 6.25% (equal to Bank Rate), but C04 does not state MSF tenure (overnight) or the historical 3% Covid window",C04 N061; N078,HALF,"C04 omits MSF tenure (overnight), minimum bid (Rs 1 cr), and the temporary 3% Covid dip history"
134,FX-Clear (launched by CCIL and operated by Clearcorp),C04b N064; N064a; N078,SURE,
136,Clearcorp (a wholly owned subsidiary of CCIL),C04b N054; N054a,SURE,
1450,"Instant settlement of interbank and customer remittances and Rs 2 lakh minimum (no upper ceiling) are correct; day-end net settlement is false (that is NEFT)",C04b N012-N014b; N098g-h,SURE,
1530,"Instant settlement of interbank/customer remittances and Rs 2 lakh minimum are correct; net settlement is false (RTGS is continuous gross settlement)",C04b N012-N014b; N098g-h,SURE,
1896,IDRBT (Institute for Development and Research in Banking Technology, Hyderabad; RBI owns and operates RTGS),C04b N015b; N041a; N098i-j,SURE,
1999,"Paperless gross settlement, instant interbank/customer settlement, and Rs 2 lakh minimum are correct; day-end net settlement is false",C04b N012-N014b; N098g-h,SURE,
2030,IDRBT,C04b N015b; N098i-j,SURE,
2052,IDRBT,C04b N015b; N098i-j,SURE,
2092,IDRBT,C04b N015b; N098i-j,SURE,
2123,"Institute for Development and Research in Banking Technology (Hyderabad); built INFINET (1999) and SFMS (now operated 24x7 by IFTAS) and is the exam answer for who developed RTGS",C04b N015b; N041-N044; N098i-j,SURE,
2348,CCIL (launched FX-Clear; Clearcorp operates it today),C04b N064a,SURE,
```

### Five questions where the class could mislead me
1. **Q1896, Q2030, Q2052 & Q2092 (Who developed/implemented RTGS):** C04b N015b and N098i–j tell me to pick **IDRBT** when asked who developed RTGS, while N011 and N041a say **RBI** owns and operates RTGS. If a question asks "who implemented/operates RTGS" and expects RBI, reflexively picking IDRBT could lose the mark.
2. **Q670 & Q699 (NDTL base date and fortnight calendar):** C04 N045–N046b teach the post-15 Dec 2025 calendar (1–15 and 16–month-end fortnights, base = last day of 2nd preceding fortnight), whereas older exam cases (like Q670's 28/29 April alternate-Friday schedule) use Reporting Fridays. If I don't notice a case is built on alternate Fridays, applying the 1–15 / 16–month-end cutoff will pick the wrong NDTL column.
3. **Q2319 (Inter-bank term deposits in NDTL for CRR vs SLR):** C04 N021–N021a clarify that net domestic inter-bank liabilities are exempt from CRR only, while still counting for SLR. In a combined CRR+SLR case, deducting inter-bank term deposits globally when computing a single NDTL would understate required SLR.
4. **Q83, Q974, Q1444 & Q1681 (Current CRR 3% and daily floor 90% vs 99%):** C04 N043 and N047–N047b note CRR is 3% and the daily floor returned from 99% to 90% on 1 Dec 2026; if a paper still carries a printed 4.5% CRR or 99% floor, failing to follow N050b ("use the printed figure") would yield the wrong answer.
5. **Q2362 & Q891 (MSF details in C04):** C04 N061 and N078 mention only the 2% NDTL SLR carve-out and 6.25% rate without mentioning the overnight tenure or historical 3% Covid dip; if tested from C04 alone, I could miss tenure or old-vs-new dip distractors.

### Three topics where I would lose most marks
1. **Mixed Monetary Policy / Money Market cases (Q870, Q1056, Q1916, Q2362):** Call Money, Reverse Repo, and full operational rules of SDF/MSF (tenure, minimum bid, timings, Standalone PD eligibility) are not taught inside C04.
2. **Multi-fortnight CRR/SLR tables under pre-Dec 2025 Reporting Friday dates (Q670):** Mapping Reporting Fridays vs the new 1–15 / 16–month-end fortnights when a case spans three fortnights.
3. **SLR vs CRR NDTL divergence on net domestic inter-bank liabilities (Q104, Q562, Q2319):** Remembering to compute two separate NDTLs (one excluding net domestic inter-bank liabilities for CRR, one including them for SLR) when both are asked in the same case.
