raise SystemExit('Do not run: course_plan.csv has been edited by hand since (28 Dec 2026).')  # NEVER RUN again
#!/usr/bin/env python3
"""split.py: writes course_plan.csv (98 classes) and plan_split.csv (ids of the oversized sub-topics, each given to one class by its words). Run again after new questions or facts."""
import collections, csv, re
from pathlib import Path
D = Path(__file__).parent; rd = lambda p: list(csv.DictReader((D / p).open()))
C = '''A01|What accounting is for, and where it came from|A1.1 A1.2 A1.3
A02|Who makes accounting standards, who must follow them, and the full list|A1.4
A03|Policies, slips and events after the year ends: AS 1, 4, 5 and 29|A1.4
A04|Stock, contracts and sales: AS 2, 7 and 9|A1.4
A05|Assets, borrowing, brands and foreign money: AS 10 to 13, 16 and 26|A1.4
A06|Groups, relatives, staff and shares: the other standards|A1.4
A07|Ind AS, and the ones he asks by number|A1.4
A08|US GAAP, IFRS and ours, side by side|A1.5 A1.6 A1.7
A09|Transfer pricing: selling to your own family|A1.8
A10|The concepts behind every entry: entity, money, cost, matching|A2.1 A2.2
A11|Double entry, prudence, realisation, cash or accrual|A2.3 A2.4 A2.5 A2.6
A12|What a record is, and the kinds of account|A3.1 A3.2
A12b|Debit and credit: the golden rules|A3.3
A13|From voucher to journal to ledger: how the books work|A3.4
A13b|Journal entries, one deal at a time|A3.5
A14|Why the cash book and the pass book do not agree|A4.1 A4.2 A4.3 A4.4 A4.5 A4.7 A4.10
A15|Bank reconciliation: the sums, both ways|A4.6 A4.8 A4.9
A16|The trial balance: what it proves and what it hides|A5.1 A5.2 A5.3 A5.4
A17|Errors: four kinds, and how to find them|A5.5 A5.6
A18|Mending errors, the suspense account, and closing the books|A5.7 A5.8 A5.9 A5.10
A19|Why things lose value: depreciation|A6.1 A6.2 A6.3 A6.4 A6.5 A6.6 A6.9 A6.10
A20|Straight line and written down value: the sums|A6.7 A6.8
A21|Units, sum of the digits, sinking fund and amortisation|A6.11 A6.12 A6.13 A6.14
A22|Capital or revenue: which side of the line|A7.1 A7.2 A7.3
A23|Bills, notes and cheques: who draws, who pays, when|A8.1 A8.2 A8.3
A24|Bills in the books: discount, dishonour, renewal, accommodation|A8.4 A8.5 A8.6
A25|How a bank keeps its books, and the back office|A9.1 A9.2 A9.3 A10.1 A10.2 A10.3
A26|Why banks are audited: internal, inspection and risk based|A11.1 A11.2 A11.4 A11.6
A26b|Concurrent audit and statutory audit|A11.3 A11.5
B01|Assets equal liabilities plus capital, with the sums|B1.1 B1.2
B02|Adjustments: outstanding, prepaid, accrued, bad debts|B2.1 B2.2
B03|Trading, profit and loss, balance sheet: which item goes where|B2.3
B04|Final accounts: the sums|B2.3
B05|Companies: private, public, one person, government|B3.1 B3.2
B06|Company numbers: members, directors, capital, and mergers|B3.1
B07|Kinds of share capital, and shares without a full vote|B3.3 B3.6
B08|Issuing shares: application, allotment, calls, forfeiture, with the entries|B3.4 B3.5
B09|Premium, bonus, rights, sweat equity, ESOP and buy-back|B3.4
B10|The company balance sheet: Schedule III, head by head|B4.1
B11|Company statements: who must, by when, and in what units|B4.1 B4.2
B12|Cash flow: operating, investing, financing|B5.1 B5.3
B13|Funds flow, and how it differs|B5.2 B5.4
B14|What the law asks of a bank's accounts, and its books|B6.1 B6.2 B6.3 B6.4
B15|A bank's balance sheet and its schedules|B6.5 B6.9
B16|A bank's profit, provisions and special items|B6.6 B6.7 B6.8
B17|Notes to accounts, Basel disclosures, listing and Ind AS|B6.10 B6.11 B6.12 B7.10 B7.9
B18|Accounts on a computer, and core banking|B7.1 B7.2 B7.3 B7.4 B7.5 B7.6 B7.7 B7.8
C01|Sole owner, partners or company|C1.1
C02|What a finance manager decides, and the idea of risk and return|C1.2 C1.3 C1.4 C1.5 C1.6
C02b|Whose money is it? Agency problem, ethics and the manager's work|C1.7 C1.8 C1.9 C1.10 C1.11
C03|Reading a ratio: groups, uses, limits|C2.1 C2.2 C2.3 C2.4 C2.6
C04|Can it pay today? Current and quick ratio|C2.5
C05|Can it carry its debt? Debt-equity, coverage, DSCR|C2.5
C06|How fast does it turn? Stock, debtors, creditors|C2.5
C07|Does it earn? Margins, ROCE, ROE and DuPont|C2.5
C08|What does the shareholder get? EPS, P/E, yield, payout|C2.5
C09|Simple interest, compound interest, and the effective rate|C3.1 C3.2
C10|Compounding: the harder sums, and doubling money|C3.2
C11|Fixed or floating, front or back, and interest on products|C3.3 C3.4 C3.5
C12|Annuities: future value and present value|C3.6 C3.7 C3.8 C3.9 C3.10
C13|EMI and the repayment table|C3.11
C14|Bonds: the words and the kinds|C4.1 C4.2 C4.3 C4.4 C4.5
C15|What a bond is worth, and its yield|C4.6 C4.7 C4.8 C4.9 C4.11
C16|Bond theorems and duration|C4.10 C4.12 C4.13 C4.14 C4.15
C17|Exchange rates: quotes, buying, selling, cross rates|C5.1 C5.2 C5.3 C5.4
C18|Forward rates: premium, discount and the sums|C5.5
C19|Capital structure and leverage, and the theories|C6.1 C6.2 C6.3 C6.4 C6.5 C6.6 C6.7 C6.8 C6.9
C20|What each rupee costs: debt, preference, equity|C6.10 C6.11 C6.12
C21|WACC, step by step, and its traps|C6.13 C6.14 C6.15 C6.16 C6.17 C6.18 C6.19 C6.20
C22|NPV, IRR, payback: is the project worth it?|C7.1
C23|Term loans, guarantees and project finance|C7.2 C7.3 C7.4 C7.5
C24|Leasing: finance or operating|C8.1 C8.2 C8.3 C8.4 C8.5 C8.6 C8.7 C8.8 C8.9 C8.10
C25|Working capital: the cycle, and how much a bank lends|C9.1 C9.2 C9.3 C9.4 C9.5 C9.6 C9.7
C26|Other short money: deposits, commercial paper, factoring|C9.8 C9.9 C9.10 C9.11 C9.12 C9.13
C27|Derivatives: what, who and futures|C10.1 C10.2 C10.3
C28|FRA, swaps and options, with the sums|C10.4 C10.5 C10.6
D01|The Income-tax Act 2025: tax year, person, residence, five heads|D1.1
D02|Slabs, rebate and tax on a salary: the sums|D1.1
D03|Advance tax, company tax and deferred tax|D1.1
D04|Deductions: 80C and its family, and their new numbers|D1.2 D1.3 D1.4
D05|TDS and TCS|D1.5
D06|Returns, refunds and recovery|D1.6 D1.7
D07|Direct and indirect tax, and how GST began|D2.1 D2.2
D08|GST at work: registration, invoice, credit, returns|D2.2
D08b|GST and the bank: exempt income, reverse charge, half credit, penalties|D2.2
D09|Cost, management and financial accounting|D3.1 D3.2 D3.3 D3.9 D3.10 D3.11 D3.12 D3.13 D3.14
D10|Kinds of cost, cost centres and methods|D3.4 D3.5 D3.6 D3.7 D3.8
D11|Unit, job and batch costing|D4.1 D4.2 D4.3 D4.4 D4.5
D12|Contract costing: progress pay, retention, profit|D4.6 D4.7 D4.8 D4.9 D4.10 D4.11 D4.12 D4.13 D4.14
D13|Process costing: losses, gains, equivalent units|D4.15 D4.16 D4.17 D4.18 D4.19 D4.20
D14|Joint products, by-products and service costing|D4.21 D4.22 D4.23 D4.24 D4.25 D4.26
D15|Standard costs, and the kinds of standard|D5.1 D5.2 D5.3 D5.4 D5.5 D5.8 D5.9
D16|Variances: material, labour, overhead|D5.6 D5.7
D17|Marginal cost, contribution and the P/V ratio|D6.1 D6.2 D6.3 D6.6
D18|The break-even point|D6.4
D18b|Margin of safety, target profit and profit planning|D6.5 D6.7
D19|Marginal or absorption costing: two profits, one factory|D6.8 D6.9 D6.10
D20|Budgets: what, who, fixed and flexible|D7.1 D7.2 D7.3 D7.5 D7.6
D21|Cash, sales and production budgets; zero based and performance|D7.4 D7.7 D7.8'''
C = [l.split('|') for l in C.split('\n')]
# sub-topic: [(class, words)], first match wins; the last class takes the rest
S = {
 'A1.4': [('A04', r'^Standard cost'), ('A02', r'^Under the Companies Act.*(prescribe|recommend)|NFRA|27 active|AS \d+.AS \d+ titles|intended to apply only|match|SME exchange|irrevocable|roadmap|number of|Accounting Standards \(AS\) in India|excluded from the general|rules and criteria'),
          ('A07', r'Ind AS|Expected Credit|IFRS|functional currency|Financial instruments disclosure|non-financial entities|fair value'),
          ('A03', r'AS[- ]?(1|4|5|29)\b(?!\d)|prior period|ordinary activities|accounting polic|contingent|provision must|contingenc|depreciation'),
          ('A04', r'AS[- ]?(2|7|9)\b|inventor|LIFO|FIFO|construction contract|revenue|work.in.progress'),
          ('A05', r'AS[- ]?(10|11|12|13|16|26)\b|property, plant|borrowing cost|goodwill|intangible|foreign exchange|grant|qualifying asset|machinery'),
          ('A06', r'AS[- ]?(3|14|15|17|18|19|2[0-8])\b|related party|consolidat|lease|cash flow|amalgam'), ('A02', '')],
 'B2.3': [('B04', r'calculat|worked example|Rs |₹|fraction|finding closing|numerical|formula|practical'), ('B03', '')],
 'B3.1': [('B06', r'min(imum|\.)|max(imum|\.)|merger|transferor|amalgam|takeover|acquisition|directors|limits|number of|subscribers|small company'), ('B05', '')],
 'B3.4': [('B09', r'premium|bonus|rights|sweat|option|ESOP|buy-?back|section 63|dividend|discount'), ('B08', '')],
 'B4.1': [('B11', r'true and fair|dividend may|round|unit|board|AGM|consolidat|129|who is required|format|which companies|comply|system of accounting|compulsory|includes balan|laid|does NOT follow|which document|notes disclosure|which section'), ('B10', '')],
 'C2.5': [('C08', r'EPS|earnings per|P/E|price[- /]earning|dividend|market price|bonus'),
          ('C05', r'leverage|debt[- ]?(to|equity|service|ratio)|debt ratio|DSCR|coverage|ICR|TOL|solvency|preference shares redeem|long-term (fund|source)|fixed assets? ratio|EBIT and annual|net worth|redeemable'),
          ('C06', r'turnover ratio|turnover|collection|payment period|velocity|holding period|inventories have|debtor|creditors t|stock turn'),
          ('C07', r'profit|margin|ROCE|ROE|return on|operating (ratio|exp)|ROI|cost ratio|overhead'), ('C04', '')],
 'C3.2': [('C10', r'case|difference between|doubl|treble|triple|rule of|quarterly|half-?yearly|semi|monthly|effective|years? will|find the (rate|time|principal)|continuous'), ('C09', '')],
 'D1.1': [('D03', r'deferred|timing diff|permanent diff|AS 22|Ind AS 12|advance tax|section 40[38]|compan(y|ies)|115BAA|LLP|Limited Liability Partn|provisioning|section 200|corporat|machinery'),
          ('D02', r'slab|rebate|regime|standard deduction|salar|HRA|compute|calculat|156|surcharge|exemption limit|section 19\(1\)|total income'), ('D01', '')],
 'D2.2': [('D08b', r'reverse|RCM|bank|deposits, loans|penalt|imprison|lease|e-?commerce|TCS|TDS|2\.5 lakh|two lakh and fifty'), ('D08', r'registration|threshold|input tax|ITC|reverse|RCM|return|GSTR|composition|penalt|interest|time of supply|place of supply|invoice|zero-rated|bank|deposits|supply'), ('D07', '')]}
F, Q = rd('facts/facts_all.csv'), rd('recalls/answers.csv'); out = []
for s, rules in S.items():
    for r, i, t in [(r, 'fid', 'point') for r in F] + [(r, 'qid', 'question') for r in Q]:
        if r['syllabus_id'] == s: out.append((r[i], next(c for c, w in rules if re.search(w, r[t], re.I))))
with (D / 'course_plan.csv').open('w', newline='') as f: w = csv.writer(f); w.writerow(['lesson', 'title', 'syllabus_ids']); w.writerows(C)
with (D / 'plan_split.csv').open('w', newline='') as f: w = csv.writer(f); w.writerow(['id', 'lesson']); w.writerows(out)
T = dict(out); home = {}
for l, _, x in C:
    for i in x.split(): home.setdefault(i, l)
bad = {r['syllabus_id'] for r in F + Q} - set(home); sy = set(re.findall(r'(?m)^- ([A-D]\d+\.\d+) ', (D / 'syllabus_official.md').read_text()))
n = collections.Counter(T.get(r.get('fid') or r['qid'], home.get(r['syllabus_id'])) for r in F + Q)
print(len(C), 'classes; not placed', bad, 'syllabus without class', sorted(sy - set(home)), 'twice', [i for i in home if sum(i in x.split() for *_, x in C) > 1 and i not in S])
print(' '.join(f'{l}:{n[l]}' for l, *_ in C), '| most', n.most_common(5))
