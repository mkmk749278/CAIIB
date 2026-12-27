#!/usr/bin/env python3
"""Writes app/mock/course.js: every BFM class with its video, go-live time, length and chapters. Run after every upload.

  python3 tools/app/course.py

Published classes come from tools/youtube/schedule.json, course/bfm/youtube/<ID>.json and the stage timings; the rest are listed by the titles below."""
import glob, json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/youtube'))
from publish import chapters
PLAN = {
 'A': [*'A00 A01 A02 A03 A04 A05 A06 A07 A08 A09 A10 A11 A11b A12 A13 A14 A15 A15b'.split(),
   ('A16', 'Sending money abroad: LRS and TCS'), ('A16b', 'FEMA sections, LRS reporting and travel cash'), ('A17', 'NRE, NRO, FCNR(B) and SNRR accounts'),
   ('A18', 'NRI status, loans, deposits and property'), ('A19', 'Foreign borrowing: ECB, ADR, GDR and rupee bonds'), ('A19b', 'Foreign investment in India'),
   ('A19c', 'The paper trail of foreign investment'), ('A20', 'GIFT City, IFSC and banking units'), ('A21', 'Who sets the rules: RBI, FEMA, FEDAI'), ('A22', 'Technology in international banking'),
   ('AR', 'Module A revision: 28 classes, one clock')],
 'B': [('B01', 'The family of risks'), ('B02', 'How a bank manages risk'), ('B03', 'Statistics on a basic calculator'), ('B04', 'Basel I to Basel III'), ('B04b', 'Pillars 2 and 3: ICAAP, SREP, disclosure'),
   ('B05', 'The capital stack'), ('B06', 'Credit risk-weighted assets'), ('B07', 'Capital for market risk'), ('B07b', 'Capital for operational risk, and the full CRAR'), ('B08', 'Capital adequacy case study'),
   ('B09', 'Market risk and Value at Risk'), ('B09b', 'VaR, back-testing and stress tests: the sums'), ('B10', 'Credit risk, measured'), ('B11', 'Credit risk, controlled'), ('B11b', 'Credit risk, passed on'),
   ('B12', 'Operational risk'), ('B13', 'Liquidity risk: causes, policy and planning'), ('B13b', 'Liquidity risk: RBI’s norms and ratios'), ('B14', 'LCR: the sums'), ('B14b', 'NSFR and the monitoring tools')],
 'C': [('C01', 'The integrated treasury'), ('C01b', 'Inside the dealing room'), ('C02', 'The money market'), ('C02b', 'RBI’s liquidity tools and world markets'), ('C03', 'T-Bills, CP and CD: the sums'),
   ('C04', 'CRR, SLR and NDTL'), ('C04b', 'Payment and settlement systems'), ('C05', 'Bonds: price and yield'), ('C06', 'Duration and basis point value'), ('C07', 'Treasury risk control'), ('C07b', 'HTM, AFS, HFT: the investment buckets'),
   ('C08', 'Forwards and futures'), ('C08b', 'FRAs and swaps'), ('C09', 'Options'), ('C09b', 'RBI’s derivative rules')],
 'D': [('D01', 'The bank’s balance sheet'), ('D01b', 'ALM, ALCO and transfer pricing'), ('D02', 'When a loan becomes an NPA'), ('D03', 'Provisioning'), ('D04', 'NPA and provisioning case study'),
   ('D05', 'Interest rate risk: gap, NII and NIM'), ('D06', 'Duration gap, MCLR and EBLR'), ('D06b', 'Managing interest rate risk'), ('D07', 'Economic capital and risk aggregation'), ('D07b', 'RAROC and EVA: the sums')]}
V = json.loads((R / 'tools/youtube/schedule.json').read_text())['videos']; out = []; live = 0
def sec(t): p = [int(x) for x in t.split(':')]; return sum(x * 60 ** i for i, x in enumerate(reversed(p)))
def add(ID, m, n, title):
    global live
    c = {'id': ID, 'm': m, 'n': n, 't': title}; v = V.get(ID); y = R / f'course/bfm/youtube/{ID}.json'
    if v and y.exists():
        d = json.loads(y.read_text()); full = re.sub(r'^.*?(?:Class \d+|Revision): ', '', d['title']); num = re.search(r'Class (\d+):', d['title'])
        assert (int(num.group(1)) == n) if num else ID.endswith('R'), (ID, d['title'], n)  # a revision class has no number in its title
        w = json.loads(pathlib.Path(glob.glob(str(R / f'video/stage/{ID}/data/*_words.json'))[0]).read_text())
        c.update(t=full, h=d['thumb']['hand'], v=v['videoId'], on=v['publishAt'], len=round(w['duration']), ch=[[sec(l.split(' ', 1)[0]), l.split(' ', 1)[1]] for l in chapters(ID, d['chapters']).split('\n')],
                 pts=[l[2:] for l in d['intro'].split('\n') if l.startswith('• ')]); live += 1
    elif not title: sys.exit(f'{ID}: no video record and no title')
    out.append(c)
for m, L in PLAN.items():
    for n, x in enumerate(L, 1): add(*( (x, m, n, None) if isinstance(x, str) else (x[0], m, n, x[1]) ))
(R / 'app/mock/course.js').write_text('/* made by tools/app/course.py; do not edit */\nconst CLASSES = [\n' + ',\n'.join(json.dumps(c, ensure_ascii=False) for c in out) + '\n];\n', encoding='utf-8')
print(len(out), 'classes,', live, 'with a video')
