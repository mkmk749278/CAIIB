#!/usr/bin/env python3
"""check_bank.py <PAPER> <folder with raw_*.csv>: pull JAIIB_<PAPER>_BANK_<k>, count that every raw row stands in exactly one line, show weak merges and
sentences kept from a site. Joins all into .cache/jaiib/<PAPER>_BANK.csv."""
import csv, io, re, subprocess, sys, collections
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; D = str(ROOT / 'tools/drive/drive.sh'); paper = sys.argv[1]
H = 'question,numbers,form,syllabus_id,cycles,answers_seen,rows'.split(',')
syl = set(re.findall(r'^- ([A-D]\d+\.\d+) ', (ROOT / f'research/jaiib/{paper.lower()}/syllabus_official.md').read_text(), re.M))
subprocess.run([D, 'rclone', 'copy', 'gd:_gemini/handoff', str(ROOT / '.cache/jaiib/bank'), '--drive-export-formats', 'md,txt', '--include', f'JAIIB_{paper}_BANK_*/from_gemini*'], check=True)
words = lambda s: set(re.findall(r'[a-z0-9]{3,}', s.lower())) - set('the which what and for with under following question topic only not blank that are how from does about called'.split())
norm = lambda s: ' '.join(re.findall(r'[a-z0-9]+', s.lower())); allout = []
for raw in sorted(Path(sys.argv[2]).glob('raw_*.csv')):
    k = raw.stem[4:]; R = {int(r['row']): r for r in csv.DictReader(raw.open())}; out, bad = [], []
    for f in sorted((ROOT / f'.cache/jaiib/bank/JAIIB_{paper}_BANK_{k}').glob('from_gemini*')):
        t = f.read_text(encoding='utf-8-sig', errors='replace').replace('\r', '')
        t = re.sub(r'(?m) +$', '', re.sub(r'\\([-\\`*_{}\[\]()#+.!|>~=<:$&@%/"])', r'\1', t))
        for b in re.split(r'(?m)^(?=question,numbers)', t)[1:]:
            for r in csv.reader(io.StringIO('\n'.join(l for l in re.split(r'(?m)^```', b)[0].split('\n')[1:] if l.strip()))):
                out.append(dict(zip(H, r))) if len(r) == len(H) else bad.append(r)
    c = collections.Counter(int(x) for o in out for x in re.findall(r'\d+', o['rows'])); same = weak = 0; W = []
    for o in out:
        o['set'] = k
        for x in map(int, re.findall(r'\d+', o['rows'])):
            if x not in R: continue
            same += len(norm(o['question']).split()) > 7 and norm(o['question']) == norm(R[x]['question'])
            a = words(R[x]['question']); b = words(' '.join((o['question'], o['numbers'], o['answers_seen'])))
            if len(a) > 1 and len(o['rows'].split()) > 1 and not a & b: weak += 1; W.append((o['question'][:70], R[x]['question'][:70]))
    lost = [x for x in R if x not in c]
    print(f'## {k}: rows {len(R)} lines {len(out)} broken {len(bad)} lost {len(lost)} {lost[:8]} twice {[x for x in c if c[x] > 1][:8]} foreign {[x for x in c if x not in R][:5]}',
          'bad ids', collections.Counter(o['syllabus_id'] for o in out if o['syllabus_id'] not in syl).most_common(4), 'same sentence', same, 'weak merges', weak, W[:4])
    allout += out
print('lines', len(allout), 'topic only', sum(o['form'].strip() == 'topic' for o in allout), 'conflict', sum('CONFLICT' in o['answers_seen'] for o in allout), 'changed?', sum('CHANGED' in o['answers_seen'] for o in allout))
w = csv.DictWriter((ROOT / f'.cache/jaiib/{paper}_BANK.csv').open('w', newline=''), H + ['set']); w.writeheader(); w.writerows(allout)
