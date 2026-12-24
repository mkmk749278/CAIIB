# BRBL_CLASH_A r1 — Fact Audit (Module A)

## Summary

- **Reference date for rules in force**: 31 December 2026
- **Rows read per file** (396 rows total):
  - `facts_A1.csv`: 198 rows (`A1.1f7` to `A3.10f4`)
  - `facts_A2.csv`: 168 rows (`A4.1f6` to `A6.11f5`)
  - `facts_A3.csv`: 30 rows (`A7.1f1` to `A7.8f2`)
- **Counts per kind** (27 findings total):
  - `CLASH`: 1
  - `OLD`: 3
  - `MORE THAN THE QUOTE`: 2
  - `WRONG`: 0
  - `WEAK SOURCE`: 1
  - `SAME`: 20
- **Numerical check**: All worked statutory capital sums in `A2.2f10` (Rs 6,00,000; Rs 10,00,000 cap; Rs 1,50,000; Rs 1,80,000) and timeline sums in `A3.10f4` (45 + 30 + 15 = 90 days) were re-computed and verified accurate.

## Findings Table

```
kind,fid,clash_with,what_is_wrong,correct_point,source,quote,sure
CLASH,A5.2f2,A5.2f6,"States pre-2015 RRB authorised capital of Rs 5 crore and max issued capital of Rs 1 crore (and trap says '2015 Amendment Act text not opened; see No source yet'), clashing with A5.2f6 which gives the enacted 2015 Amendment Act figure of Rs 2,000 crore.","Under Section 5 of the Regional Rural Banks Act, 1976 (as amended by the Regional Rural Banks (Amendment) Act, 2015), each RRB's authorised capital is Rs 2,000 crore divided into 200 crore fully paid-up shares of Rs 10 each; remove or retire A5.2f2.",CAIIB/BRBL/_law/rrb_act_1976.txt (s. 5),authorised capital of each Regional Rural Bank shall be two thousand crore of rupees,high
OLD,A4.3f6,,"States that under s. 25(1)-(2) BR Act 1949, a bank's assets in India on the 'last Friday of every quarter' must be >=75% of DTL (and quotes unamended s. 25/s. 27).","Under Section 8(a) of the Banking Laws (Amendment) Act, 2025 (Act No. 16 of 2025, effective 15 December 2025 via S.O. 5659(E)), s. 25(1) BR Act 1949 now refers to the 'last day of every quarter' instead of 'last Friday of every quarter' (and s. 9 similarly amended s. 27(1) to 'last day of every month').","Banking Laws (Amendment) Act, 2025 (Act No. 16 of 2025), s. 8(a)","the words ""last day of every quarter or, if that day"" shall be substituted",high
OLD,A5.9f3,,"Gives Local Area Banks' minimum capital adequacy ratio from the 1996 guidelines as '8 per cent of the risk weighted assets from the very beginning', which is outdated as of 31 December 2026.","Under Reserve Bank of India (Local Area Banks – Prudential Norms on Capital Adequacy) Directions, 2025 (RBI/DOR/2025-26/227, dated 28 Nov 2025, Paras 6 & 20(i)), every Local Area Bank must maintain a minimum CRAR of 9 per cent on an ongoing basis.","RBI (Local Area Banks – Prudential Norms on Capital Adequacy) Directions, 2025 (id=13080, Para 20(i))",An LAB shall maintain a minimum CRAR of 9 per cent,high
OLD,A5.9f4,,"Cites 1996 Local Area Banks guidelines stating PSL target as '40% of net bank credit (NBC)' and trap '25% of PSL (10% of NBC) to weaker sections', which is superseded as of 31 December 2026.","Under RBI Master Directions – Priority Sector Lending (Targets and Classification) Directions, 2025 (id=12799, applicable to LABs), PSL targets are measured against ANBC or CEOBSE (whichever is higher), and the Weaker Sections sub-target for domestic commercial banks including LABs is 12 percent of ANBC or CEOBSE.","RBI Master Directions – Priority Sector Lending (Targets and Classification) Directions, 2025 (id=12799, Para 7.1)","12 percent of ANBC or CEOBSE, whichever is higher",high
MORE THAN THE QUOTE,A1.2f6,,"Asserts all three legal forms of Indian banks (SBI Act 1955, 1970/1980 Nationalisation Acts, RRB Act 1976, Companies Act banking companies, Co-op Societies Acts) plus the 2018 repeal of SBI Subsidiary Banks Act 1959, while quoting only RRB Act 1976 s. 3(2), which supports only RRBs.",Support each legal form and the 2018 repeal with quotes from their respective statutes (or split/cross-reference A1.2f1–A1.2f5).,CAIIB/BRBL/_law/rrb_act_1976.txt (s. 3(2)),Every Regional Rural Bank shall be a body corporate with perpetual succession,high
MORE THAN THE QUOTE,A3.5f4,,"States the Supreme Court holding in Corporation Bank v. D.S. Gowda (1994) that courts may intervene when a bank violates RBI circulars (e.g., quarterly compounding on agricultural loans), while quoting only the bare text of s. 21A BR Act 1949, which states the bar on reopening and never mentions D.S. Gowda or the RBI-circular exception.",Quote the Supreme Court judgment in Corporation Bank v. D.S. Gowda (1994) 5 SCC 213 directly to support the RBI-circular exception to s. 21A.,CAIIB/BRBL/_law/banking_regulation_act_1949.txt (s. 21A),shall not be re-opened by any Court on the ground that the rate of,high
WEAK SOURCE,A1.8f5,,"Cites unofficial third-party mirror indiacode.ecourtsindia.com for Section 6 of the NABARD Act, 1981.","Replace with the official NABARD Act, 1981 text on indiacode.nic.in or nabard.org.","National Bank for Agriculture and Rural Development Act, 1981, s. 6 (indiacode.nic.in)",,high
SAME,A3.8f2,A3.8f5,"Both rows state the exact same RBI Act s. 45U definition of 'money market instruments' (call/notice/term money, repo, reverse repo, CD, commercial usance bill, CP, up to 1 year original maturity).",Merge A3.8f2 and A3.8f5 into one row.,,,high
SAME,A3.8f1,A3.8f4,Both rows state the exact same RBI Act s. 45U definition of 'derivative'.,Merge A3.8f1 and A3.8f4 into one row.,,,high
SAME,A3.4f1,A3.4f5,Both rows state the same BR Act s. 20(1) prohibition on granting/committing loans to directors or firms/companies where directors are interested or hold substantial interest.,Merge A3.4f1 and A3.4f5 into one row.,,,high
SAME,A3.4f2,A3.4f6,Both rows state the exact same BR Act s. 20A bar on remitting debt due from a director or connected entity without prior RBI approval (unauthorised remission is void).,Merge A3.4f2 and A3.4f6 into one row.,,,high
SAME,A2.6f2,A2.6f6,Both rows state the exact same BR Act s. 10BB rule that RBI may fill a vacant Chairman/MD office for up to 3 years (removable only by RBI).,Merge A2.6f2 and A2.6f6 into one row.,,,high
SAME,A1.3f1,"A4.3f1, A5.6f5","All three rows state the exact same Banking Laws (Amendment) Act, 2025 redefinition of 'fortnight' as 1st–15th and 16th–last day of each calendar month (eff. 15 Dec 2025).",Keep one canonical fortnight-redefinition row and cross-reference from the other units.,,,high
SAME,A1.4f2,A5.6f6,Both rows state the exact same BR Act s. 3 rule that the Act does not apply to PACS or long-term agricultural co-op societies if they avoid banking words and cheque drawee role.,Merge A1.4f2 and A5.6f6 into one row.,,,high
SAME,A1.4f3,"A3.2f2, A5.6f1",All three rows state the exact same 2025 Amendment raising the 'substantial interest' threshold from Rs 5 lakh (1968 limit) to Rs 2 crore w.e.f. 1 Aug 2025.,Keep one canonical substantial-interest row and cross-reference from the other units.,,,high
SAME,A1.4f4,"A3.3f2, A5.6f4",All three rows state the same 2025 Amendment allowing up to 4 nominees for deposit accounts (simultaneously or successively) w.e.f. 1 Nov 2025.,Consolidate into one primary nomination row in A3.3 and remove redundant copies.,,,high
SAME,A1.7f1,A5.6f2,Both rows state the exact same 2025 Amendment raising co-operative bank director max continuous tenure (excl. chair/WTD) from 8 years to 10 years.,Merge A1.7f1 and A5.6f2 into one row.,,,high
SAME,A1.7f2,A5.6f3,Both rows state the exact same 2025 Amendment exempting a central co-op bank director elected to its state co-op bank Board from the common-director ban.,Merge A1.7f2 and A5.6f3 into one row.,,,high
SAME,A2.2f2,A5.7f2,"Both rows state the exact same BR Act s. 12(1)(i) capital ratio (subscribed >= 1/2 authorised, paid-up >= 1/2 subscribed; 2 years to comply on increase).",Merge A2.2f2 and A5.7f2 into one row.,,,high
SAME,A2.3f1,A5.7f3,"Both rows state the exact same BR Act s. 12(2) statutory voting-rights cap of 10% on poll, raisable by RBI up to 26%.",Merge A2.3f1 and A5.7f3 into one row.,,,high
SAME,A3.4f7,A3.5f1,Both rows state the exact same BR Act s. 21A bar on courts reopening a bank loan transaction on the ground that the interest rate is excessive.,Merge A3.4f7 and A3.5f1 into one row.,,,high
SAME,A5.2f1,A5.2f8,"Both rows state the exact same RRB shareholding ratio: 50% Central Government, 15% State Government, 35% Sponsor Bank.",Merge A5.2f1 and A5.2f8 into one row.,,,high
SAME,A5.9f5,"A5.9f1, A5.9f2","A5.9f5 repeats both A5.9f1 (max 3 geographically contiguous districts) and A5.9f2 (Rs 5 crore min paid-up capital, Rs 2 crore promoters' contribution) from the same 1996 RBI LAB press release.",Keep the complete A5.9f5 row and remove stub rows A5.9f1 and A5.9f2.,,,high
SAME,A6.3f1,A6.5f1,Both rows state the exact same NBFC 50-50 principal business criteria (>50% financial assets and >50% income from financial assets).,Keep A6.3f1 (citing 2025 Master Direction) and remove stub row A6.5f1.,,,high
SAME,A6.7f1,A6.7f3,Both rows state the exact same NBFC 90-day NPA norm harmonised across all SBR layers from the same 2021 SBR Para 3.1(b).,Keep the richer A6.7f1 row and remove stub row A6.7f3.,,,high
SAME,A6.8f1,A6.8f4,A6.8f4 repeats the exact Independent Director max-3 NBFC-ML/UL board cap already stated in A6.8f1 from the same SBR Para 3.2.3(e).,Keep A6.8f1 and remove stub row A6.8f4.,,,high
SAME,A1.4f10,"A5.1f8, A5.3f1, A5.3f3",All four rows state the same 2025 Amendment enabling PSBs (SBI and nationalised banks) to fix statutory auditors' remuneration themselves.,Keep A1.4f10 (or one row each for SBI and 1970/1980 Acts) and deduplicate the overlapping rows.,,,high
```

