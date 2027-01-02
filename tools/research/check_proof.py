"""Check Gemini's proof answers against the bank and the facts: python3 -I tools/research/check_proof.py abfm|brbl [-g gaps] [-s N random rows]"""
import csv, glob, io, re, sys, collections, random
S = sys.argv[1]; R = f'research/{S}/'; B = {r['qid']: r for r in csv.DictReader(open(R + 'recalls/bank.csv', encoding='utf-8'))}
F = {r['fid']: r for r in csv.DictReader(open(R + 'facts_all.csv', encoding='utf-8'))}; A = {}; dup = []; new = []; odd = []
for f in sorted(glob.glob(R + f'inbox/gemini_{S.upper()}_PROOF_*')) + sorted(glob.glob(R + f'inbox/gemini_{S.upper()}_GAPS_*'), key=lambda f: (bool(re.search(r'_GAPS_[A-F]\d', f)), re.search(r'_r(\d+)', f)[1])):
    H = None
    for l in open(f, encoding='utf-8').read().replace('\r', '').split('\n'):
        l = re.sub('[\ue000-\uf8ff\ufeff\u200b]', '', l).strip()  # Google Docs puts invisible marks before a code block
        if l.startswith(('qid,', 'syllabus_id,')): H = l.split(','); continue
        if l.startswith('```'): H = None
        if not H or not l: continue
        r = next(csv.reader(io.StringIO(l)))
        if len(r) != len(H): odd.append((f[-14:], len(r), l[:110])); continue
        d = dict(zip(H, r)); d['f'] = f.split('gemini_')[1]
        if H[0] == 'qid': (dup.append(d['qid']) if d['qid'] in A else None); A[d['qid']] = d
        else: new.append(d)
try: A.update({r['qid']: {**r, 'f': 'by hand'} for r in csv.DictReader(open(R + 'recalls/proof_hand.csv', encoding='utf-8'))})   # answers written by Claude
except FileNotFoundError: pass
print(S, 'answered', len(A), 'of', len(B), 'missing', [q for q in B if q not in A][:20], 'unknown', [q for q in A if q not in B][:5], 'twice', len(dup), 'odd', len(odd), odd[:3])
for m in 'ABCDE': print(m, dict(collections.Counter(a['verdict'] for q, a in A.items() if q[0] == m)))
bad = {q: [x for x in re.findall(r'[A-F]\d+\.\d+f\d+', a['fids']) if x not in F] for q, a in A.items()}; print('fid not real', sum(bool(v) for v in bad.values()), '| YES without a fid', sum(a['verdict'] == 'YES' and not re.search(r'f\d', a['fids']) for a in A.values()))
same = collections.Counter(a['answer'][:200] for a in A.values()); print('same answer used for', [(n, t[:90]) for t, n in same.most_common(8) if n > 2]); print('new facts', len(new))
w = csv.DictWriter(open(R + 'recalls/proof.csv', 'w', encoding='utf-8'), fieldnames=['qid', 'verdict', 'answer', 'fids', 'missing', 'right_id', 'printed_answer_ok'], extrasaction='ignore'); w.writeheader(); w.writerows(A.values())
if '-g' in sys.argv: [print(q, a['verdict'], '|', B.get(q, {}).get('question', '')[:110], '|', a['missing'][:160]) for q, a in A.items() if a['verdict'] in ('PARTLY', 'NO', 'GARBLED')]
if '-s' in sys.argv:
    random.seed(11)
    for q in random.sample(sorted(A), int(sys.argv[sys.argv.index('-s') + 1])): print(f"\n{q} [{A[q]['verdict']}] {B.get(q, {}).get('question')} {B.get(q, {}).get('numbers_given')}\n  => {A[q]['answer'][:420]}\n  {A[q]['fids']}")
