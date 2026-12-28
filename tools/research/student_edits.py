#!/usr/bin/env python3
"""student_edits.py bfm B [class ...] : the edits of the whole-subject student review (section 7, then the csv of section 3) against today's words.
Prints  k<TAB>class line<TAB>OLD<TAB>NEW ; writes .cache/student_edits_<s>_<m>.json for student_apply.py. Dashes in a NEW become commas."""
import csv, glob, io, json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.chdir(R)
SP = {'bfm:A01': 'A/A1', 'bfm:A07': 'A/A9_incoterms', 'bfm:00': '00_start'}
def path(s, c):
    b = f'course/{s}' if os.path.isdir(f'course/{s}') else f'course/jaiib/{s}'
    return f"{b}/{SP.get(f'{s}:{c}', c[0] + '/' + c)}/script_class.md"
def lines(s, c): return dict(re.findall(r'(?m)^(N\w+)\s*·\s*(.*?)\s*$', open(path(s, c)).read()))
def clean(t):
    t = re.sub(r'\s*[—–]\s*', ', ', t.strip().strip('"').strip()); t = re.sub(r',\s*,', ',', t); return re.sub(r'\((pause|MIND).*?\)', '', t).replace('**', '').strip()
def main():
    RND = '2' if '2' in sys.argv[3:] else ''; s, m, only = sys.argv[1], sys.argv[2], [x for x in sys.argv[3:] if x != '2']; E = {}; bad = []
    for f in sorted(glob.glob(f'.cache/freeze/STUDENT{RND}_{s.upper()}_{m}_*.md'), key=lambda f: int(re.search(r'_(\d+)\.md', f)[1])):
        t = open(f).read(); L = {}
        fx = t[t.find('### 7'):] if '### 7' in t else ''
        for c, n, o, w in re.findall(r'(?m)^\W*([0A-Z]\w*)\s*·\s*(N\w+)[^\n]*\nOLD:\s*(.*?)\nNEW:\s*(.*?)(?=\n\s*\n|\n```|\Z)', fx, re.S): E.setdefault((c, n), []).append((o.split('\n')[0], w.split('\n')[0], 7))
        for b in re.findall(r'```csv\n(class,line,.*?)```', t, re.S):
            for r in csv.reader(io.StringIO(b)):
                if len(r) >= 5 and r[0] != 'class': E.setdefault((r[0], r[1].split()[0]), []).append((r[2], ','.join(r[4:]).strip(), 3))
    out = []
    for (c, n), v in E.items():
        if only and c not in only: continue
        if not os.path.exists(path(s, c)): bad.append((c, n)); continue
        now = lines(s, c).get(n)
        if now is None: bad.append((c, n)); continue
        o, w, k = max(v, key=lambda x: x[2]); w = clean(w); o = o.strip().strip('"')
        if o and o in now: full = now.replace(o, w)
        else: full = w
        if full != now and w: out.append({'c': c, 'n': n, 'old': now, 'new': full, 'k': k, 'exact': o in now})
    json.dump(out, open(f'.cache/student_edits_{s}_{m}.json', 'w'), ensure_ascii=False, indent=0)
    for i, e in enumerate(out): print(f"{i}{'' if e['exact'] else '?'} {e['c']} {e['n']} | {e['old']}\n   => {e['new']}")
    print(len(out), 'edits; not placed:', bad)
if __name__ == '__main__': main()
