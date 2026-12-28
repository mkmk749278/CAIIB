#!/usr/bin/env python3
"""make_twin.py: TWIN_nn jobs (28 Dec 2026): the same fact in seven courses, side by side, so that a Gemini can find lines that contradict each other.
Reason: BRBL and ABM taught "promptly" for suspicious transaction reports, PPB still "seven working days". The jobs hold only our own script lines."""
import re
from pathlib import Path
R = Path(__file__).resolve().parents[3]; D = Path(__file__).parent / 'github_test'
T = [
('KYC, money laundering, reports to FIU-IND', r'\bKYC\b|K-Y-C|PMLA|FIU|F-I-U|suspicious|beneficial owner|small account|money launder'),
('Deposits, nomination, inoperative accounts, DEA Fund, lockers', r'nomin|inoperative|unclaimed|DEA fund|D-E-A|locker|term deposit|savings bank|minor'),
('Deposit insurance, Ombudsman, customer rights, electronic fraud liability', r'deposit insurance|DICGC|D-I-C-G-C|ombudsman|unauthori[sz]ed|zero liability|consumer (commission|protection)|right to information'),
('Cheques and the Negotiable Instruments Act', r'cheque|negotiable|holder in due course|section one (hundred and )?thirty|promissory|bill of exchange|crossing'),
('Payments: UPI, RTGS, NEFT, cards, prepaid', r'\bUPI\b|U-P-I|\bRTGS\b|\bNEFT\b|\bIMPS\b|prepaid|token|credit card|debit card|digital rupee|clearing'),
('Priority sector, farm loans, Kisan Credit Card, self-help groups', r'priority sector|kisan|\bKCC\b|self-help|\bSHG\b|crop loan|weaker section|microfinance|PSLC'),
('MSME: sizes, delayed payment, guarantee, schemes', r'\bMSME|medium enterprise|CGTMSE|mudra|stand-up india|PMEGP|vishwakarma|svanidhi|delayed payment|udyam|TReDS'),
('Housing, gold, vehicle and personal loans, LTV', r'loan.to.value|\bLTV\b|L-T-V|gold loan|housing loan|home loan|reverse mortgage|against shares|education loan|prepayment'),
('Bad loans: NPA, SMA, provisions, restructuring, wilful default', r'\bNPA|N-P-A|\bSMA\b|S-M-A|sub-?standard asset|doubtful|wilful defaulter|restructured|technical write'),
('Recovery laws: SARFAESI, DRT, IBC, Lok Adalat, ARC, CERSAI, limitation', r'sarfaesi|debt recovery|\bDRT|insolvency|\bIBC\b|I-B-C|lok adalat|reconstruction compan|cersai|limitation'),
('Capital, Basel, dividends, large exposures', r'\bCRAR|capital adequacy|basel|tier one|tier two|CET|conservation buffer|risk weight|leverage ratio|large exposure|D-SIB'),
('Policy rates and reserves: CRR, SLR, repo, LCR, NSFR', r'cash reserve|\bCRR\b|\bSLR\b|\brepo\b|bank rate|liquidity coverage|\bLCR\b|\bNSFR\b|stable funding'),
('Money market papers and bonds', r'call money|notice money|term money|certificates? of deposit|commercial paper|treasury bill|dated securit|\bCCIL|green bond|corporate bond|held to maturity|\bHTM\b'),
('Foreign exchange, NRI accounts, LRS, exports and imports', r'\bNRE\b|\bNRO\b|FCNR|liberali[sz]ed|\bLRS\b|\bFEMA\b|external commercial|export|nostro|vostro|letter of credit|ECGC'),
('Taxes: income tax, TDS, TCS, GST', r'income.tax|\bTDS\b|\bTCS\b|\bGST\b|G-S-T|input tax|capital gain|advance tax|e-way|e-invoice'),
('Partnership, LLP, companies, trusts, HUF, clubs as customers', r'companies act|partnership|\bLLP|memorandum|articles of association|\bHUF|hindu undivided|trust deed|section eight compan|quorum|public company|private company'),
('Contract, agency, guarantee, pledge, hypothecation, mortgage', r'indemnity|guarantor|surety|contract act|bailment|bailee|pledge[ed]?\b|hypothecat|mortgage|registration act|stamp duty|clayton|garnishee|right of set-off|lien'),
('Banks and institutions: licences, ownership, NBFC, RRB, NABARD, SIDBI', r'banking regulation act|payments bank|small finance bank|regional rural|\bRRB|\bNBFC|N-B-F-C|nabard|sidbi|co-operative bank|exim bank|voting right|universal bank|local area bank'),
('Securities, mutual funds, insurance, pension, small savings', r'mutual fund|\bSEBI\b|demat|depositor(y|ies)|insurance|\bNPS\b|N-P-S|atal pension|sukanya|public provident|\bPPF\b|sovereign gold|\bIPO\b'),
('Labour, HR, ethics, audit, cyber and IT security', r'gratuity|provident fund|\bESI\b|industrial (relations|dispute)|labour code|harass|whistle|vigilance|concurrent audit|internal audit|cyber|information security|outsourc'),
]
NUM = re.compile(r'\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|lakh|crore|half|per ?cent|days?|months?|years?|promptly|daily|monthly|never|only|not)\b', re.I)
HEAD = '''# TWIN_{n:02d}: {t}: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_{n:02d}.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Below stand lines from the class scripts of seven courses (CAIIB: BFM, ABM, ABFM, BRBL; JAIIB: PPB, RBWM, IE & IFS, AFM). They were written by different hands in different weeks. **Rules as at 31 December 2026.**
Your work: find every place where two lines give a **different rule, number, date, limit or name for the same thing**, and every line that states an **old rule as today's rule**.

1. Read all the lines first. Then compare them fact by fact, not course by course.
2. No contradiction: a line that calls the old figure "old", "earlier", "trap" or "wrong"; an invented case with invented figures; a question; a rounded figure; two rules for two different cases (for example a normal bank and a payments bank).
3. If you can open web pages, look up which side is right on an official page (rbi.org.in, fiuindia.gov.in, indiacode.nic.in, incometax.gov.in, sebi.gov.in …) and give the address and a quote of 5 to 20 words copied exactly. If you cannot, write `not checked`. Never decide from memory.
4. Few real findings are worth more than many doubtful ones. If there is none, write `none`.

## Output
One ```csv block, first row exactly: `no,line A,says A,line B,says B,which is right,source,quote`
(`line A`, `line B`: like `ppb/A03b N037`. For an old rule stated as today's rule leave `line B` empty.) Put quotation marks round every field with a comma in it.

## The lines
'''
P = {'bfm':'bfm','abm':'abm','abfm':'abfm','brbl':'brbl','jaiib/ppb':'ppb','jaiib/rbwm':'rbwm','jaiib/ieifs':'ieifs','jaiib/afm':'afm'}
rows = []
for d, k in P.items():
    for f in sorted((R/'course'/d).glob('[ABCD]/*/script_class.md')):
        if 'LOCKED' not in f.read_text()[:3000].upper(): continue
        t = f.read_text(); L = t.split('\n')
        for i, x in enumerate(L):
            m = re.match(r'(N\w+) · (.*)', x)
            if not m or x.rstrip().endswith('?') or not NUM.search(m[2]): continue
            c = ''
            for y in L[i+1:i+4]:
                q = re.match(r'> \d+ C: "(.*?)"', y)
                if q: c = q[1]; break
                if re.match(r'N\w+ · ', y): break
            rows.append((k, f.parent.name, m[1], m[2], c))
if __name__ == '__main__':
    for n, (t, rx) in enumerate(T, 1):
        r = re.compile(rx, re.I); out = []; last = ''
        for k, l, i, s, c in rows:
            if not r.search(s + ' ' + c) or not (re.search(r'\d', c) or len(re.findall(NUM, s)) > 1): continue
            if l+k != last: out.append(f'\n### {k}/{l}'); last = l+k
            out.append(f'{i}: {s[:330]}' + (f'  [{c[:150]}]' if c else ''))
        x = HEAD.format(n=n, t=t) + '\n'.join(out) + '\n'
        (D / f'TWIN_{n:02d}.md').write_text(x); import collections; print(n, len(x)//1000, 'KB', dict(collections.Counter(o.split('/')[0][5:] for o in out if o[0]=='\n')), len([1 for o in out if o[0] != '\n']), t[:50])
