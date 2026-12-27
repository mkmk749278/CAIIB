#!/usr/bin/env python3
"""check_answers.py <PAPER> <folder with questions_*.csv> <folder of rule texts>: pull JAIIB_<PAPER>_ANSWERS_<k>; every qid once, fact ids exist, new facts' quotes stand in the texts.
Writes .cache/jaiib/<PAPER>_ANSWERS.csv and <PAPER>_NEWFACTS.csv (column check as in check_sources.py)."""
import csv, io, re, subprocess, sys, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; C = ROOT / '.cache/jaiib'; paper, qdir, folder = sys.argv[1:4]
AH = 'qid,state,answer,fids,site_answer,same_as'.split(','); FH = 'syllabus_id,document,section,point,quote,kind,trap'.split(',')
subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', 'gd:_gemini/handoff', str(C / 'answers'), '--drive-export-formats', 'md,txt', '--include', f'JAIIB_{paper}_ANSWERS_*/from_gemini*'], check=True)
norm = lambda s: ' '.join(re.sub(r'[^a-z0-9%₹.]+', ' ', re.sub(r'\[?\d*\[|\]', ' ', s.lower())).replace('. ', ' ').split()).strip('. ')
T = {f.name: norm(f.read_text(errors='replace')) for f in Path(folder).rglob('*.txt')}
facts = {r['fid'] for r in csv.DictReader((ROOT / f'research/jaiib/{paper.lower()}/facts/facts_all.csv').open())}; A, N = [], []
def blocks(t, h):
    for b in re.split(rf'(?m)^(?={h[0]},{h[1]})', t)[1:]:
        for r in csv.reader(io.StringIO('\n'.join(l for l in re.split(r'(?m)^```', b)[0].split('\n')[1:] if l.strip()))): yield r
for q in sorted(Path(qdir).glob('questions_*.csv')):
    k = q.stem[10:]; want = [r['qid'] for r in csv.DictReader(q.open())]; a, n, bad = [], [], []
    for f in sorted((C / f'answers/JAIIB_{paper}_ANSWERS_{k}').glob('from_gemini*')):
        t = f.read_text(encoding='utf-8-sig', errors='replace').replace('\r', ''); t = re.sub(r'[\ue000-\uf8ff\u200b\ufeff\u2060]', '', t); t = re.sub(r'(?m) +$', '', re.sub(r'\\([-\\`*_{}\[\]()#+.!|>~=<:$&@%/"])', r'\1', t))
        for r in blocks(t, AH): (a if len(r) == 6 else bad).append(r)
        for r in blocks(t, FH): (n if len(r) == 7 else bad).append(r)
    a = [dict(zip(AH, r)) for r in a]; n = [dict(zip(FH, r)) for r in n]
    for r in n:
        m = re.match(r'\s*\[?(N\d+-\d+[a-z]?)\]?[:. ]*', r['point']); r['fid'] = m[1] if m else '?'; r['point'] = r['point'][m.end():] if m else r['point']
        x = norm(r['quote']); d = r['document']; i = re.search(r'\b1\d{4}\b', d); own = next((g for g in T if g[:-4] in d or (i and g.startswith(i[0] + '_'))), None)
        r['check'] = 'concept' if not x or (d.strip().lower() == 'none') else 'ok' if any(x in T[g] for g in T) else 'missing' if own else 'web'
    ids = [r['qid'] for r in a]; nid = {r['fid'] for r in n}; used = [x for r in a for x in re.findall(r'[FN][A-D]?\d+-\d+[a-z]?|F[CD]-\d+', r['fids'])]
    print(f'## {k}: want {len(want)} got {len(ids)} missing {[x for x in want if x not in ids][:5]} twice {[x for x, c in collections.Counter(ids).items() if c > 1][:5]} broken {len(bad)} {bad[:1]}',
          dict(collections.Counter(r['state'] for r in a)), '| site', dict(collections.Counter(r['site_answer'].split()[0].strip(':,;') if r['site_answer'].split() else '' for r in a)), '| no such fact', sorted({x for x in used if x not in facts | nid})[:6],
          'no fact cited', sum(not r['fids'].strip() for r in a), '| same_as', sum(bool(r['same_as'].strip()) for r in a), '| new facts', len(n), dict(collections.Counter(r['check'] for r in n)))
    A += a; N += n
for p, h, R in ((f'{paper}_ANSWERS.csv', AH, A), (f'{paper}_NEWFACTS.csv', ['fid'] + FH + ['check'], N)):
    w = csv.DictWriter((C / p).open('w', newline=''), h); w.writeheader(); w.writerows(R)
for r in N:
    if r['check'] == 'missing': print('  missing', r['fid'], r['syllabus_id'], r['document'][:40], '|', r['quote'][:140])
