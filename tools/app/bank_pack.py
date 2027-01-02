#!/usr/bin/env python3
"""The bank exam section of the app: the questions, the fast ways and the list of topics as one pack (/pack/bank), free for everyone.
   python3 tools/app/bank_pack.py            fetches Drive BANKJOBS/questions/ and writes .cache/packs/bank.json
   python3 tools/app/bank_pack.py --push     and sends it to the phones
   python3 tools/app/bank_pack.py --from DIR from a folder of questions (the check on GitHub makes its own)
Questions are our own, made and solved twice by tools/check/bankjobs_questions.py; they never lie in this public repo. Topics, tips and ways come from research/bankjobs/ (the "Bank jobs coaching" session writes them).
Nothing here needs a new version of the app: a topic shows up once it has questions, a test of rooms once its parts are ready (EXAMS)."""
import csv, glob, hashlib, json, os, re, subprocess, sys
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); B, C = f'{R}/research/bankjobs', f'{R}/.cache'
NAME = {r['id']: r['title'] for r in csv.DictReader(open(f'{B}/course_plan.csv'))}
PART = {'M': 'Maths', 'D': 'Data', 'R': 'Reasoning', 'E': 'English'}; PRE = ('P', 'PM')
# rooms of the first exam: official patterns (research/bankjobs/START.md); the last number: how many questions hang together in sets.
# level 4 and 5 (exam level) are for tests, 1 to 3 for learning a topic (owner, 2 Jan 2027: the tests were too easy). A room opens when as many topics of its part have questions as `need` says.
EXAMS = [dict(id='maths', name='One room: maths', rooms=[('Maths', 'MD', 20, 35, 15)], need={'M': 18, 'D': 4}), dict(id='reasoning', name='One room: reasoning', rooms=[('Reasoning', 'R', 20, 35, 20)], need={'R': 20}),
         dict(id='clerk', name='The first exam, whole', rooms=[('English', 'E', 20, 30, 15), ('Maths', 'MD', 20, 35, 15), ('Reasoning', 'R', 20, 35, 20)], need={'M': 18, 'D': 4, 'R': 20, 'E': 15})]


def lines(t):
    """Statements, conclusions and each of them on a line of its own: easier to read on a phone."""
    if 'Conclusions:' not in t: return t
    t = re.sub(r'\s+Conclusions:\s*', '\nConclusions:\n', t); return re.sub(r'\s+(I{1,3}|IV):\s*', r'\n\1: ', t)


def plain(t):
    t = re.sub(r'\s*\((?:The )?race[^()]*\)|; race winner', '', t, flags=re.I).replace('**', '').strip()
    t = re.sub(r'\s*Show [^.]*picture[^.]*\.', '', t); t = re.sub(r'(\d)(\d)\|(\d\d)', lambda m: f'{int(m[1] + m[2] + m[3]):,}', t)
    t = re.sub(r'\b([MDRE]\d\d)\b', lambda m: f'“{NAME[m[1]]}”' if m[1] in NAME else m[1], t); return t[:1].upper() + t[1:]


def tips():
    out = {}
    for f in glob.glob(f'{B}/plans/*.md'):
        for m in re.finditer(r'^### ([A-Z]\d\d) ·[^\n]*\n(.*?)(?=^### |\Z)', open(f).read(), re.S | re.M):
            b = m[2]; g = lambda k: (re.search(rf'\*\*{k}:\*\*\s*(.*?)(?=\s+\*\*[A-Z][a-z ]+:\*\*|\n|$)', b, re.S) or [None, ''])[1]
            out[m[1]] = {k: v for k, v in dict(asked=plain(g('Asked as')), fast=plain(re.sub(r'\*\*Slips.*', '', (re.search(r'\*\*Fast way[^*]*\*\*:?\s*(.*?)(?=\n- |\n###|$)', b, re.S) or [None, ''])[1])), care=plain(g('Slips')), leave=plain(g('Leave it when'))).items() if v}
    return out


def main():
    d = f'{C}/bankq' if '--from' not in sys.argv else sys.argv[sys.argv.index('--from') + 1]; os.makedirs(d, exist_ok=True)
    if '--from' not in sys.argv: subprocess.run([f'{R}/tools/drive/drive.sh', 'rclone', 'sync', 'gd:BANKJOBS/questions', d, '--include', '*.json'], check=True)
    plan = {r['id']: r for r in csv.DictReader(open(f'{B}/course_plan.csv'))}; q, bad, seen = [], [], set()
    for f in sorted(glob.glob(f'{d}/*.json')):
        for x in json.load(open(f)):
            c, o, a = x['cls'], x['options'], x['answer']; i = f"{c}.{hashlib.sha1((x.get('set', '') + x['q']).encode()).hexdigest()[:8]}"
            if i in seen: continue
            seen.add(i)
            if c not in plan or len(set(o)) != len(o) or len(o) != 5 or not 0 <= a < 5 or not 5 <= x['seconds'] <= 180 or not x['work']: bad.append((i, x['q'][:60])); continue
            s = {str(o.index(k)): v for k, v in x.get('slips', {}).items() if k in o}
            if str(a) in s: bad.append((i, 'a slip for the right answer')); continue
            q.append({k: v for k, v in dict(id=i, c=c, k=x.get('kind'), set=x.get('set'), q=lines(x['q']), o=o, a=a, w=x['work'], s=s, t=x['seconds'], lv=x.get('level')).items() if v is not None and v != {}})
    if bad: print('left out:', *bad, sep='\n  ')
    have = {x['c'] for x in q}; T = tips(); ways = []
    for f in sorted(glob.glob(f'{B}/methods/*.json')):
        for k in json.load(open(f))['kinds']: ways.append({k2: k[k2] for k2 in ('k', 'spot', 'ex', 'steps', 'ans', 'why', 'care')} | {'c': k['cls']})
    try: store = json.load(open(f'{R}/app/stream/ready.json'))
    except FileNotFoundError: store = {}
    classes = []
    for i, r in plan.items():
        if i[0] not in PART or r['level'] not in PRE or i not in have: continue
        k = dict(id='bank.' + i, m=i[0], n=int(i[1:]), t=re.sub(r'\s*\((pilot|for .*?)\)', '', r['title']), h=plain(r['teaches']))
        v = store.get(f'bank/{i}')
        if v: k |= dict(s=f'bank/{i}', r=v['r'], on=v.get('on', '2027-01-01T00:00:00Z'), len=v.get('len', 0))
        classes.append(k)
    full = lambda e: all(sum(c[0] == p for c in have) >= n for p, n in e['need'].items())
    exams = [dict(id=e['id'], name=e['name'], rooms=[dict(name=n, parts=list(p), minutes=m, n=k, sets=z) for n, p, m, k, z in e['rooms']]) for e in EXAMS if full(e)]
    bank = dict(parts=PART, classes=classes, tips={c: T[c] for c in sorted(have) if c in T}, ways=[w for w in ways if w['c'] in have], q=q, exams=exams, topics=sum(r['level'] in PRE and i[0] in PART for i, r in plan.items()))
    out = f'{C}/packs/bank.json'; os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump(dict(v=1, sample=True, questions=[], tests={}, bank=bank), open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
    print(len(q), 'questions,', len(have), 'topics of', bank['topics'], ',', len(bank['ways']), 'fast ways, tips missing for', sorted(have - set(T)), ', rooms open:', [e['id'] for e in exams], ',', os.path.getsize(out) >> 10, 'KB')
    if '--push' in sys.argv: subprocess.run([sys.executable, f'{R}/tools/app/r2_push.py', 'pack', 'bank-free', out], check=True)  # the gate gives the free part of a subject to everyone, signed in or not


main()
