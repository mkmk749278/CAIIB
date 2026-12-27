#!/usr/bin/env python3
"""split.py: writes course_plan.csv (104 classes) and plan_split.csv (fact and question ids of the oversized sub-topics, each given to one class by its words). Run again after new questions or facts."""
import collections, csv, re
from pathlib import Path
D = Path(__file__).parent; rd = lambda p: list(csv.DictReader((D / p).open()))
C = '''A01|India's economy before 1947, after 1947, and since 2008|A1.3 A1.1 A1.4
A02|What kind of economy India is, and what each sector gives to GDP|A1.2 A1.5 A3.6 A3.7
A03|From farm to brain work: the five sectors|A3.1 A3.2 A3.3 A3.4 A3.9 A3.10 A3.11
A04|The colour revolutions, sunrise industries, organised and unorganised|A3.8 A3.5 A3.12 A3.13
A05|Why a country plans, how, and with whose money|A2.1 A2.3 A2.4 A2.6
A06|The Five-Year Plans in order, and NITI Aayog|A2.2 A2.5
A07|Priority sector: who is on the list, and the targets of each bank|A4.1 A4.2 A4.3
A08|Priority sector: loan limits, certificates, and what a shortfall costs|A4.3
A09|What makes a business micro, small or medium|A4.4 A4.5 A4.6 A4.8
A10|Loans and guarantees for small business: MUDRA, CGTMSE, SVANidhi, Vishwakarma|A4.7
A11|SIDBI and KVIC schemes, Make in India, Start-up and Stand-up India|A4.7 A4.9 A4.10 A4.11
A12|Infrastructure, energy and power|A5.1 A5.2 A5.3
A13|Rail, road, air, and the plans that join them|A5.4 A5.5 A5.6 A5.7
A14|Health, education and family: the social infrastructure|A5.8 A5.9 A5.10 A5.11 A5.12
A15|Globalisation, and the walls coming back|A6.1 A6.2 A6.3 A6.4 A7.5
A16|1991: why India had to reform, and what changed|A7.1 A7.6 A7.2 A7.3 A7.4
A17|Foreign Trade Policy, and the export schemes|A8.1 A8.2 A8.3
A18|Foreign money: FDI and portfolio investment|A8.4 A8.5
A19|Growth is not development: poverty, jobs, inequality, migration|A8.6 A8.7 A11.1 A11.2 A11.3 A11.4 A11.5 A11.6
A20|IMF and World Bank: two sisters, two jobs|A9.1
A21|WTO, and the regional groups India belongs to|A9.2 A9.3 A9.4
A22|Climate: Rio to Paris to the latest COP|A10.1 A10.2
A23|The seventeen goals, India's score, and CSR|A10.3 A10.4
B01|What economics is about, micro and macro, and the types of economy|B1.1 B1.2 B1.3 B1.4 B1.5
B02|Demand: the schedule, the curve, and what shifts it|B2.1 B2.2 B2.3
B03|Supply, and the price where both meet|B2.4 B2.5 B2.6 B2.7 B2.8 B2.9
B04|What money is, and M0 to M4|B3.1 B3.2
B05|Money multiplier and velocity, with the sums|B3.2
B06|Inflation: kinds, causes and cures|B3.3 B3.4
B07|Measuring inflation: WPI, CPI and their weights|B3.5
B08|Why interest exists: the classical view and Keynes|B4.1 B4.2 B4.3 B4.4 B4.5 B4.6
B09|IS and LM: two markets on one graph|B4.7
B10|The business cycle and its phases|B5.1 B5.2
B11|Who sets the repo rate: the Monetary Policy Committee|B6.1
B12|The corridor: repo, SDF, MSF and Bank Rate|B6.1
B13|CRR and SLR, side by side|B6.1
B14|OMO, MSS and VRRR, how a rate cut reaches a loan, and the 2008 crisis|B6.1 B6.2
B15|Fiscal policy and the FRBM Act|B6.3 B6.4
B16|From GDP to national income, one step at a time|B7.1
B17|Three ways to count GDP, real and nominal, the deflator and the new series|B7.1 B7.2
B18|The Union Budget: where the rupee comes from and goes|B8.1 B8.2 B8.3
B19|Revenue, fiscal and primary deficit|B8.4
C01|What a financial system does, and its three phases in India|C1.1 C1.2 C1.3 C1.4
C02|The Narasimham Committees|C1.5 C1.7
C03|Banking reforms from 1992 to 2008|C1.6
C04|How Indian banking grew: nationalisation, mergers, State Bank|C2.2
C05|What banks do, and the kinds of commercial bank|C2.1 C2.3 C2.4 C2.5
C06|Co-operative banks, payments banks, small finance banks|C2.6 C2.7 C2.8
C07|How RBI was born, and who runs it|C3.1 C3.2
C08|Notes and coins: who issues what, and what stands behind it|C3.2 C2.9
C09|What RBI may and may not do, and its hold on banks and NBFCs|C3.2 C3.3
C10|Banking Regulation Act: what a bank may do, own and hold|C3.4 C3.5
C11|Banking Regulation Act: licence, inspection, directions and rescue|C3.5
C12|Development banks: why they came, and IFCI, ICICI, IDBI|C4.1 C4.2 C4.3 C4.4 C4.5 C4.6 C4.7 C4.8 C4.9
C13|SIDBI, EXIM Bank, NABARD and NHB|C4.10 C4.11 C4.12 C4.13
C14|NaBFID and the money for big projects|C4.14 C9.2 C9.3 C9.4
C15|Small loans, big trust: Grameen, SHG and JLG|C5.1 C5.2 C5.3 C5.4 C5.5
C16|The rules for microfinance loans|C5.6 C5.7 C5.8 C5.9
C17|What an NBFC is, and its many kinds|C6.1 C6.2 C6.3 C6.4 C6.5 C6.7
C18|How RBI watches NBFCs: owned funds, four layers, fair practice|C6.6 C6.8 C6.9 C6.10 C6.11 C6.12
C19|How insurance grew in India|C7.1 C7.2 C7.3 C7.4 C7.5
C20|Insurance laws, agents, reinsurance and the e-account|C7.6 C7.7 C7.8 C7.9
C21|Why money needs a watchman, and RBI's many jobs|C8.1 C8.2
C22|SEBI, IRDAI and PFRDA: who watches whom|C8.3 C8.4 C8.5
C23|Bad banks and the EASE reforms|C9.1 C9.5
D01|What a financial market is for|D1.1 D1.2 D1.3 D1.4 D1.5
D02|Call, notice, term, repo and TREPS|D2.1 D2.2 D2.6 D2.7 D2.9
D03|Treasury bills, CDs, commercial paper and bill rediscounting|D2.3 D2.4 D2.5 D2.8
D04|Government securities and how they are auctioned|D3.1 D3.3
D05|What a bond is worth, and the bond theorems|D3.2
D06|Primary dealers, FIMMDA, Retail Direct and corporate bonds|D3.4 D3.5 D3.6 D3.7 D3.8
D07|The primary market and the kinds of issue|D4.1 D4.6
D08|Who may issue, who helps, ASBA and QIP|D4.7 D4.8 D4.9 D4.4
D09|Stock exchanges, what is traded, and market words|D4.2 D4.3 D4.5
D10|The forex market, its players and FEDAI|D5.1 D5.2 D5.3 D5.4 D5.6
D11|After LIBOR: SOFR and the others, the dollar index, ADR and GDR|D5.5 D5.9 D5.10
D12|FEMA and the FX-Retail platform|D5.7 D5.8
D13|Why markets move together|D6.1 D6.2 D6.3 D6.4 D6.5 D6.6 D6.8
D14|Money, credit, capital and forex joined; the Asian Clearing Union|D6.7 D6.9 D6.10 D6.11 D6.12 D6.13 D6.14
D15|What a merchant banker is, and how one gets a licence|D7.1 D7.2 D7.3 D7.4 D7.5
D16|What a merchant banker does, and SEBI's rules|D7.6 D7.7 D7.8 D7.9
D17|Derivatives: what, where, who and why|D8.1 D8.2 D8.3 D8.4 D8.5 D8.6 D8.7 D8.8
D18|Forwards, futures and options|D8.9 D8.10 D8.11
D19|Swaps, credit default swaps and the ISDA agreement|D8.12 D8.13 D8.14 D8.15
D20|Factoring: selling your unpaid bills|D9.1 D9.2 D9.3 D9.4 D9.5 D9.6 D9.7 D9.8
D21|Forfaiting, and how it differs|D9.9 D9.10 D9.11 D9.12 D9.13
D22|TReDS: bills on a screen|D9.14 D9.15 D9.16 D9.17
D23|Venture capital: the idea, the stages, the process|D10.1 D10.2 D10.3 D10.4 D10.5
D24|Venture capital: the rules, the way out, and AIFs|D10.6 D10.7 D10.8 D10.9 D13.15
D25|Leasing: use it without owning it|D11.1 D11.2 D11.3 D11.4 D11.5 D11.6 D11.7 D11.8
D26|Hire purchase, beside leasing|D11.9 D11.10 D11.11 D11.12 D11.13
D27|Credit rating: what it is, and who does it|D12.1 D12.2 D12.3 D12.4 D12.5 D12.6
D28|How a rating is made: factors, symbols, outlook, rules|D12.7 D12.8 D12.9 D12.10 D12.11 D12.12
D29|Credit bureaus and your credit score|D12.13 D12.14 D12.15 D12.16 D12.17 D12.18
D30|What a mutual fund is, and who runs it|D13.1 D13.2 D13.3 D13.5 D13.6
D31|Kinds of mutual fund, and the new fund offer|D13.4 D13.7
D32|NAV, expenses, risk-o-meter, SIP and the other ways to invest|D13.8 D13.9 D13.10 D13.11 D13.12 D13.13 D13.14
D33|Insurance: the principles and the kinds|D14.1 D14.2 D14.3 D14.4 D14.5 D14.6
D34|Bancassurance, the ombudsman, PMJJBY and PMSBY|D14.7 D14.8 D14.9 D14.10
D35|Pensions, EPF and PPF|D15.1 D15.2 D15.3 D15.4 D15.5 D15.6
D36|NPS and Atal Pension Yojana|D15.7 D15.8
D37|What a bank may sell besides banking|D16.1 D16.2 D16.3 D16.4
D38|REITs: a small piece of a big building|D17.1 D17.2 D17.3 D17.4 D17.5 D17.6 D17.7 D17.8
D39|InvITs: a small piece of a highway|D17.9 D17.10 D17.11 D17.12 D17.13 D17.14 D17.15 D17.16'''
C = [l.split('|') for l in C.split('\n')]
# sub-topic: [(class, words)], first match wins; the last class takes the rest
S = {
 'A4.3': [('A08', r'education loan|renewable|PSLC|certificate|limit|RIDF|shortfall|fails|housing|social infra|loan-size'), ('A07', '')],
 'A4.7': [('A11', r'SIDBI|SMILE|GST Sahay|Udyami Mitra|SFURTI|KVIC|ISEC|ASPIRE|CLCSS|Khadi|ZED'), ('A10', '')],
 'B3.2': [('B05', r'multiplier|velocity|cuts the reserve|lowers its|frequency with which'), ('B04', '')],
 'B6.1': [('B11', r'MPC|Committee|inflation target|45Z|blackout|primary objective|aim of|Monetary Policy \(formul|framework|hawkish|contraction|GDP growth|Inflation control|macroeconomic effect|declares the policy|Topic only: Monetary policy$|two quarters|FY 2026-27'),
          ('B14', r'MCLR|EBLR|external bench|External bench|transmission|OMO|Open Market|outright|MSS|Market Stabili|VRRR|VRR|Variable|Ceiling|ceiling rate|Term Repo|Liquidity Management|liquidity management|transient|credit limits renew|Interest Rates on Advances|Quantitative'),
          ('B13', r'CRR|SLR|Cash Reserve|Statutory Liquidity|CLR|scheduled bank must maintai|24\(2-A\)|42\(1\)'), ('B12', '')],
 'B7.1': [('B17', r'method|deflator|real gdp|nominal|base year|new series|2022-23|per capita|expenditure|green gdp|agency|MoSPI|primarily used|income approach|GVA at basic prices is|how many|definition of|case study|Q2 FY|economic aggregates'), ('B16', '')],
 'C3.2': [('C08', r'\bnote|coin|currency|minimum reserve|issue department|section 33|legal tender|section 24|denomination|sections 20'),
          ('C07', r'board|governor|capital of|section 3\b|section 7|section 8|established|establishment|local board|recommended|income tax|income-tax|exempt|directions to the rbi|give directions|paid-up|national or gov|chapters|director'), ('C09', '')],
 'C3.5': [('C11', r'licen|section 35|sec(tion)? 3[0-9]|sec(tion)? 4[0-9]|inspect|moratorium|supersede|additional directors|penalt|co-operat|2020|deaf|annual accounts|special permission|prior permission|within thirty|unclaimed|re-opened|quarter'), ('C10', '')]}
F, Q = rd('facts/facts_all.csv'), rd('recalls/answers.csv'); out = []
for s, rules in S.items():
    for r, i, t in [(r, 'fid', 'point') for r in F] + [(r, 'qid', 'question') for r in Q]:
        if r['syllabus_id'] == s: out.append((r[i], next(c for c, w in rules if re.search(w, r[t], 0 if s == 'B6.1' else re.I))))
with (D / 'course_plan.csv').open('w', newline='') as f: w = csv.writer(f); w.writerow(['lesson', 'title', 'syllabus_ids']); w.writerows(C)
with (D / 'plan_split.csv').open('w', newline='') as f: w = csv.writer(f); w.writerow(['id', 'lesson']); w.writerows(out)
T = dict(out); home = {}
for l, _, x in C:
    for i in x.split(): home.setdefault(i, l)
bad = {r['syllabus_id'] for r in F + Q} - set(home); sy = set(re.findall(r'(?m)^- ([A-D]\d+\.\d+) ', (D / 'syllabus_official.md').read_text()))
n = collections.Counter(T.get(r.get('fid') or r['qid'], home.get(r['syllabus_id'])) for r in F + Q)
print(len(C), 'classes; not placed', bad, 'syllabus without class', sorted(sy - set(home)), 'twice', [i for i in home if sum(i in x.split() for *_, x in C) > 1 and i not in S])
print(' '.join(f'{l}:{n[l]}' for l, *_ in C), '| most', n.most_common(5))
