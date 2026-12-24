#!/usr/bin/env python3
"""make_answers2.py <PAPER> <out dir> <first job no, 11 or more> [lines per job, 145] [--dry]: second answers round, after join_new.py --write.
Jobs over (a) new questions (in bank.csv, not in answers.csv) and (b) old answers with an `extra` that is not checked yet. What was sent is kept in .cache/jaiib/<PAPER>_ASKED.json, so the script can run after each partial join.
Pushes JAIIB/<PAPER>/_answers2, writes ANSWERS_<PAPER>_<k>.md. Check with check_answers.py on the same out folder."""
import csv, json, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; arg = [a for a in sys.argv[1:] if a != '--dry']; P, out, k0 = arg[0], Path(arg[1]), int(arg[2]); per = int(arg[3]) if len(arg) > 3 else 145
D = ROOT / f'research/jaiib/{P.lower()}'; rd = lambda p: list(csv.DictReader(p.open())); key = lambda s: (s[0], *map(int, s[1:].split('.'))) if re.match(r'[A-D]\d+\.\d+$', s) else ('Z', 0, 0)
A, B, F = rd(D / 'recalls/answers.csv'), rd(D / 'recalls/bank.csv'), rd(D / 'facts/facts_all.csv'); seen = ROOT / f'.cache/jaiib/{P}_ASKED.json'; S = json.loads(seen.read_text()) if seen.exists() else {}
known = {x for a in A for x in [a['qid'], *a['also'].split()]}
new = [b for b in B if b['qid'] not in known and b['qid'] not in S]; ext = [a for a in A if (a.get('extra') or '').strip() and S.get(a['qid']) != a['extra']]
box = out / f'{P.lower()}_answers2'; box.mkdir(parents=True, exist_ok=True)
def save(p, h, R):
    with p.open('w', newline='') as f: w = csv.DictWriter(f, h, extrasaction='ignore'); w.writeheader(); w.writerows(R)
FH = 'fid,syllabus_id,document,section,point,quote,kind,trap,check,today'.split(','); F.sort(key=lambda r: key(r['syllabus_id'])); cur, size, names = [], 0, []
def flush():
    i = len(names) + 1; save(box / f'facts_part{i}.csv', FH, cur); names.append((key(cur[-1]['syllabus_id']), key(cur[0]['syllabus_id']), f'  - `facts_part{i}.csv`: {cur[0]["syllabus_id"]} to {cur[-1]["syllabus_id"]} (first row {cur[0]["fid"]}, last {cur[-1]["fid"]})'))
for r in F:
    n = sum(len(str(r[h]).encode()) + 3 for h in FH)
    if size + n > 85000: flush(); cur, size = [], 0
    cur.append(r); size += n
flush()
head = '''# JAIIB_{P}_ANSWERS_{k} r1: {title} ({n} lines, {a} to {b})

A student who followed our classes must answer **every** past question. Answers as the rules stand on **31 December 2026**.

## Input (Drive `CAIIB/JAIIB/{P}/_answers2/`, read only)
- `questions_{k}.csv`: {what}
- Our fact sheet, sorted by syllabus id, in parts that open whole. **Open these for your lines**, and any other part where a line needs it:
{near}
  All parts:
{names}
  Columns `fid,syllabus_id,document,section,point,quote,kind,trap,check,today`. If `today` is filled, it wins over `point` (a newer rule). check = web is not yet confirmed by us.
- Official texts: `CAIIB/BRBL/_law/`, `CAIIB/JAIIB/{P}/_downloads/rbi_text/`, `CAIIB/ABM/_downloads/rbi_text/`. Else the official site.

## For every line
'''
q_rules = '''1. `answer`: the right answer today, short and complete, in plain words. With options: which are right, and why the others are wrong. A sum: every step with the figures; if the recall gives none, solve one typical example of your own and write "example".
2. "Topic only: ...": the **three to six points IIBF can ask** on it, each as "question = answer", with " ;; " between them.
3. `fids`: the fact rows that prove the answer, from any syllabus id.
4. `state`: COVERED = the fact rows prove the whole answer. PARTLY / GAP = something is not in the fact rows: **add the missing facts in Part 2** from the primary text and put their new ids (N{k}-1, N{k}-2 ...) in `fids`. CHANGED = the rule changed since the exam: today's answer first, then "Old: ..." with the year. UNCLEAR = too broken to know what was asked (give the most likely question; only when you must).
5. `site_answer`: right / wrong / old / none for `answers_seen` (coaching sites: **some are wrong or old**). If wrong, a few words why.
6. `same_as`: the qid of another line of your file, or of our old list, that asks exactly the same thing, else empty.
'''
x_rules = '''Our answer to the question is ready, but new recalls of it came with more options, figures or a twist (`extra`). Can a student who knows our answer also answer the extra?
1. Yes, all of it stands in `answer`: state COVERED, `answer` = "same".
2. No: state PARTLY (the facts are in our fact sheet) or GAP (they are not): write the **whole answer again**, short and complete, with the extra part answered (which option is right, which is wrong and why, the sum with these figures).
3. The extra shows that our answer is wrong: state WRONG, the right answer, and in `site_answer` why.
4. `fids`: all fact rows that prove the full answer (old ones that still count included). Missing facts: add them in Part 2 from the primary text with new ids N{k}-1, N{k}-2 ...
5. `site_answer`: none. `same_as`: empty.
'''
tail = '''Never answer from memory when a rule, an amount, a date or a section is asked: find the fact row or the text. Textbook ideas may rest on kind = concept rows.

## Output
Part 1: count per state, then ```csv: `qid,state,answer,fids,site_answer,same_as` (every qid once, same order; fields with a comma in double quotes).
Part 2: the new facts as ```csv: `syllabus_id,document,section,point,quote,kind,trap`, the new id at the start of `point` in square brackets, like [N{k}-1]. `quote` = 5 to 30 words copied exactly from the text you opened; every figure of the point stands in the quote; add the date of the rule. We check each quote by machine.
Too long: `..._part2`, `..._part3`, headers repeated; say in part 1 how many parts there are. Work in blocks of 25 lines.
'''
k = k0
for R, h, title, what, rules, m in ((new, 'qid,syllabus_id,form,question,numbers,cycles,times,answers_seen', 'the right answer for new past questions', '`qid,syllabus_id,form,question,numbers,cycles,times,answers_seen`.', q_rules, per),
                                    (ext, 'qid,syllabus_id,question,numbers,answer,fids,extra', 'do our answers also cover the extras?', '`qid,syllabus_id,question,numbers,answer,fids,extra`.', x_rules, per)):
    R.sort(key=lambda r: (key(r['syllabus_id']), r['qid'])); jobs = max(1, round(len(R) / m)) if R else 0
    for j in range(jobs):
        q = R[j * len(R) // jobs:(j + 1) * len(R) // jobs]; lo, hi = key(q[0]['syllabus_id']), key(q[-1]['syllabus_id'])
        save(box / f'questions_{k}.csv', h.split(','), q); near = '\n'.join(t for e, s, t in names if e >= lo and s <= hi)
        f = lambda s: s.replace('{k}', str(k)).replace('{P}', P)
        (out / f'ANSWERS_{P}_{k}.md').write_text(f(head).replace('{title}', title).replace('{n}', str(len(q))).replace('{a}', q[0]['qid']).replace('{b}', q[-1]['qid']).replace('{what}', what).replace('{near}', near).replace('{names}', '\n'.join(t for *_, t in names)) + f(rules) + f(tail))
        print(k, title[:30], len(q), q[0]['syllabus_id'], q[-1]['syllabus_id'], (box / f'questions_{k}.csv').stat().st_size); k += 1
print('fact parts', len(names))
if '--dry' not in sys.argv:
    subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', str(box), f'gd:JAIIB/{P}/_answers2'], check=True)
    S.update({b['qid']: 'new' for b in new}); S.update({a['qid']: a['extra'] for a in ext}); seen.write_text(json.dumps(S))
