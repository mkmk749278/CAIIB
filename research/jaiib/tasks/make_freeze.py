#!/usr/bin/env python3
"""make_freeze.py: twelve year-end sweeps for the Geminis on GitHub (28 Dec 2026): which rules and figures changed since 1 August 2026, up to the IIBF cut-off of 31 December 2026.
Answers: research/jaiib/tasks/github_test/answers/FREEZE_nn.md on the Gemini's branch; Claude proves every row in the primary text, then looks for the old figure in all seven courses."""
from pathlib import Path
D = Path(__file__).parent / 'github_test'
T = {
'01': ('Monetary policy and liquidity', 'every MPC decision (repo, SDF, MSF, Bank Rate, stance, vote, inflation and growth forecast), CRR and SLR with the daily minimum, penal interest, LAF and VRR / VRRR operations, open market operations, call money rules, money market and G-sec market timings, inflation target review'),
'02': ('Capital, bad loans and risk rules for banks', 'capital adequacy, standardised approach for credit risk, operational and market risk, CVA, dividend rules, income recognition and provisioning, expected credit loss, LCR, NSFR, ALM and interest rate risk, large exposures, fraud risk management, wilful defaulters, IT and cyber risk, outsourcing'),
'03': ('Lending rules', 'priority sector targets and limits, MSME loans and the collateral-free limit, gold and silver loans, housing loans and LTV, loans to individuals, microfinance, co-lending, project finance, capital market exposure, acquisition finance, prepayment charges, penal charges, external benchmark and MCLR, digital lending, export credit, Kisan Credit Card'),
'04': ('Deposits and customers', 'KYC and re-KYC, savings and term deposit rules, Basic Savings Bank Deposit accounts, minors, nomination, claims of deceased customers, inoperative accounts and DEA Fund, safe deposit lockers, Reserve Bank Integrated Ombudsman Scheme, liability for wrong electronic transactions, deposit insurance limit and the risk-based premium, notes, coins and clean note rules'),
'05': ('Payments and digital banking', 'UPI limits and features, RTGS, NEFT, IMPS, cheque clearing (continuous clearing), cards and tokenisation, authentication directions, e-mandates, prepaid instruments, payment aggregators, digital rupee, Bharat Connect, digital banking channel authorisation, Payments Regulatory Board, digital payment fraud safeguards'),
'06': ('Foreign exchange', 'FEMA rules and regulations: exports and imports, ECB, LRS, overseas investment, NRI accounts and deposits, foreign investment limits, compounding, derivatives and hedging (FERR), FEDAI rules, trade in rupees and Vostro accounts, FETERS and reporting, ECGC covers, EXIM Bank, IFSCA rules'),
'07': ('Securities market', 'SEBI: mutual fund regulations and expense limits, scheme categories, IPO and rights rules, block deals, insider trading, AIF, REIT and InvIT, portfolio managers, investment advisers, credit rating agencies, depositories and demat, settlement cycle, investor grievance (SCORES), Securities Markets Code; RBI and SEBI rules on corporate bonds and commercial paper'),
'08': ('Insurance, pension and small savings', 'the insurance law of December 2025 and its rules, FDI, IRDAI regulations, commission, bancassurance, Bima Sugam; PFRDA and NPS (exit, withdrawal, Tier II, UPS, NPS Vatsalya), Atal Pension Yojana, PMJJBY and PMSBY premium; small savings interest rates for October to December 2026 and January to March 2027, PPF, SCSS, SSY limits; bank bonus and gratuity limits'),
'09': ('Taxes', 'Income-tax Act 2025 and its Rules, Finance Act 2026: slabs, rebate, deductions, capital gains, TDS and TCS rates and thresholds, advance tax, return dates, HRA cities, PAN and Aadhaar; GST Council decisions, GST rates, registration, return dates, late fee, e-invoice and e-way bill limits; accounting standards and Ind AS changes'),
'10': ('Laws', 'Companies Act and the Corporate Laws (Amendment) Bill 2026 (is it passed? notified?), Banking Laws (Amendment) Act 2025, Insolvency and Bankruptcy Code amendment, SARFAESI, debt recovery tribunals and limits, Negotiable Instruments Act, Consumer Protection Act limits, PMLA and its Rules, Digital Personal Data Protection Act and Rules, labour codes, LLP Act, Limitation, Registration, Stamp, Jan Vishwas Acts, Bharatiya criminal laws as far as banks need them'),
'11': ('Government schemes and the economy', 'MUDRA, Stand-Up India, PM SVANidhi, PMEGP, PM Vishwakarma, CGTMSE limits and fees, Jan Dhan, PM-KISAN, crop insurance, housing schemes, MSME definition; GDP and CPI / WPI base years, latest GDP growth, rank of India, fiscal deficit target, Finance Commission shares, Union Budget 2026-27 figures, foreign trade figures, population of banks and branches as far as official pages give them'),
'12': ('Banks and other institutions', 'NBFC scale-based rules and net owned fund, housing finance companies, asset reconstruction companies, co-operative banks, small finance and payments banks, universal bank licences, regional rural banks (number after mergers), local area banks, NABARD, SIDBI, NHB, NaBFID, EXIM Bank, D-SIB list of 2026 and buffers, prompt corrective action, shareholding and voting limits, bank mergers, RBI governor, deputy governors and heads of SEBI, IRDAI, PFRDA, IBBI'),
}
for k, (t, x) in T.items():
    (D / f'FREEZE_{k}.md').write_text(f'''# FREEZE_{k}: {t}: what changed, up to 31 December 2026?

Save your answer as `research/jaiib/tasks/github_test/answers/FREEZE_{k}.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Our seven courses for the bank officers' exams JAIIB and CAIIB (May / June 2027) must teach the rules as they stand on **31 December 2026**. The classes were written from September to December 2026.
Your work: find every rule or figure in this field that an official body **changed, issued or withdrew from 1 August 2026 until today**, and the older changes that take effect up to 1 April 2027.

**The field:** {x}.

## How
1. Search the web and open the official pages: rbi.org.in (Notifications, Master Directions, Press Releases), sebi.gov.in, irdai.gov.in, pfrda.org.in, incometax.gov.in, cbic-gst.gov.in, gstcouncil.gov.in, mca.gov.in, indiacode.nic.in, egazette.gov.in, pib.gov.in, dea.gov.in, npci.org.in, ifsca.gov.in, or the scheme's own site.
   Go through the list of notifications month by month: August, September, October, November, December 2026. News sites and coaching sites only tell you where to look; they prove nothing.
2. If you cannot open web pages in this chat, write only `NO WEB` under the first line, save, and go to the next job. **Never write a change from memory.**
3. Write only what an exam could ask: a number, a limit, a date, a name, who may do what, a new or ended scheme. Skip pure reporting formats.
4. A row without an official page that you opened does not count: leave it out. If a figure stayed the same although people believe that it changed, say so in the last part.

## Output
One ```csv block, first row exactly: `no,subject,old rule,new rule,issued,in force from,document,source,quote`
- `old rule` and `new rule`: one plain sentence each, with the figures. If there was no older rule, write `new`.
- `issued`, `in force from`: like 2026-12-04.
- `document`: name and number of the circular, direction, notification or act. `source`: the full address of the page that you opened.
- `quote`: 5 to 20 words copied exactly, in one unbroken piece, from that page. We check it by machine.
- Put quotation marks round every field with a comma in it.

After the block, two short lists: **Not changed** (figures that you looked up and found the same, with the page) and **Announced but not in force on 31 December 2026**.
''')
print(len(T), 'jobs')
