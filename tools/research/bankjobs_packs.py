#!/usr/bin/env python3
"""Bank jobs course: captions sorted by topic -> packs in Drive BANKJOBS/_packs + one Gemini job per topic (29 Dec 2026).
Leads only: which question kinds, how hard, how taught, what confuses. No question of a paper may come back in an answer.
Needs tools/research/bankjobs_sort.py (topics by title) and .cache/bj/txt (plain text with a time mark each minute)."""
import re, os, sys, subprocess, collections
from concurrent.futures import ThreadPoolExecutor
src = open('tools/research/bankjobs_sort.py').read(); exec(src)
JOIN = {'E4': ('E4', 'E5'), 'R3': ('R3', 'R4'), 'M8': ('M8', 'M9'), 'M2': ('M2', 'M3'), 'S1': ('S1',), 'R8': ('R8',)}
gone = {b for v in JOIN.values() for b in v[1:]} | {'M0', 'R9', 'S3'}
by = {g[:2]: (g[3:], L) for g, L in out.items()}
s4 = by.pop('S4'); clerk = lambda r: re.search(r'clerk|office assistant', r[-1], re.I)
by['S4'] = (s4[0] + ': clerk papers', [r for r in s4[1] if clerk(r)]); by['S5'] = (s4[0] + ': officer and rural bank papers', [r for r in s4[1] if not clerk(r)])
def pick(L, cap=850_000, most=10):
    L = sorted(L, key=lambda r: (not r[1].startswith('en'), not re.search('202[56]', r[-1]), -min(int(r[3]), 60)))
    ch = collections.Counter(); got = []; size = 0; hi = 0
    for wide in (1, 2, 9):
        for r in L:
            if r in got or len(got) >= most or ch[r[-2]] >= wide or int(r[3]) < 5: continue
            n = os.path.getsize(f'.cache/bj/txt/{r[0]}.{r[1]}.txt')
            if n < 3000 or size + n > cap: continue
            if r[1].startswith('en') and sum(x[1].startswith('en') for x in got) >= 5: continue
            got.append(r); ch[r[-2]] += 1; size += n
    return got
ASK = {
 'S4': "For every exam and stage (IBPS officer, IBPS clerk, SBI officer, SBI clerk, rural banks; prelims, main): a table of question KINDS with how many of each, how hard, and how many a good student tried, only as the teachers say it, with the video id. Then: what changed between 2025 and 2026, and what all exams share. Section by section, what decides whether a student passes.",
 'S1': "What a beginner must do in which order, a day plan for a working person and for a full-time student, how many tests and how to learn from a test, the commonest mistakes of people who failed, and what people who passed did differently. Say where the teachers contradict each other.",
 'S2': "Which awareness TOPICS come (banking, economy, static, current affairs, computer), in what share, how many months of current affairs, which facts are asked as definition, who, when or how much, and what students waste time on. No fact goes into our course from here: we check each one ourselves.",
 'W1': "The kinds of writing (essay, email, report, situation analysis, precis), the marks and minutes, what the examiner looks for, a good structure for each kind, the usual faults, and how to practise with feedback at home.",
 'I1': "The kinds of questions asked in the interview (about the person, the home town, the degree, banking, news, a situation), what a good answer does, what goes wrong, how to prepare in two weeks, dress and conduct. No personal detail of any candidate."}
STD = """1. **Question kinds.** A table: kind | prelims or main | in how many of the videos | easy, middle, hard | seconds a trained student needs, if a teacher says so | video ids. Every kind, also the rare ones.
2. **What the student must know first** (facts, rules, tables to learn by heart), in learning order.
3. **How it is taught.** For each kind the method in plain steps, in your own words. If teachers use different ways, name both and say which is quicker and which is safer.
4. **Where students slip.** At least eight real slips with the video id and the time mark: what they do, why, and the sentence of your own that would put it right.
5. **What the videos do badly** (rushed, trick without reason, too long, only Hindi): our chance to teach it better.
6. **Our classes.** How many short classes this topic needs for a beginner who wants to pass prelims AND main, each with a title, the one thing it teaches and the kind of question it solves. Say which need a picture that builds step by step.
7. **One new question of your own for every kind**, with five options, the answer and the working. New names, new numbers, one right option only: solve each twice, a machine checks them afterwards."""
HEAD = """# {job}: {title}

We are building a free course in simple English for students who want to become bank clerks or officers (IBPS, SBI, rural banks). These are captions of public classes. We want to understand the topic and its students, then write everything ourselves.

## Input (Drive `CAIIB/BANKJOBS/_packs/`, read only): read every file from the first line to the last
{files}
The captions are made by a machine (Hindi, English, Telugu, Tamil), so words are sometimes wrong. `[12:00]` is the time in the video.
{vids}

## Rules
1. **Never write down a question, a passage, a set of names or numbers, or a sentence from a video.** IBPS and SBI forbid giving out the questions of their papers; if a teacher reads one out, note only its KIND.
2. The videos are leads, not sources. If a teacher says something wrong, say so.
3. Say what is in the videos and what is your own knowledge: mark your own with (own).
4. If you could not read a file to its end, say which one and how far you came. An honest gap is worth more than a guess.

## Output, in simple English
{ask}

## When you are done
Work without asking me anything and without any step that needs my tap: never draft or send an email, never ask for permission or confirmation. Only save files in Drive. Save your answer as `from_gemini` in this folder: that is the finish. Do not save anything in Drive Studio-Queue/. First line of the answer: `Model: <the model you run on now>`.

## Before you start, and before you stop (every run)
Follow the top lines of your own job list, `CAIIB/_gemini/pool/jobs_G<your number>.md`: save `working_G<your number>.md` in this request's folder first, and open the list again after you save your answer. The job is yours only while it stands on your list.
"""
jobs = []
ASK['S5'] = ASK['S4']
for k in sorted(by):
    if k in gone: continue
    ks = JOIN.get(k, (k,)); ks = [x for x in ks if x in by]
    got = [r for x in ks for r in pick(by[x][1], 850_000 // len(ks), 20 if k in ('S4', 'S5') else 10 if len(ks) == 1 else 6)]
    job = f'BANKJOBS_TOPIC_{k}'; title = ' + '.join(by[x][0] for x in ks); parts = [[]]; n = 0
    for r in got:
        t = open(f'.cache/bj/txt/{r[0]}.{r[1]}.txt').read(); b = len(t.encode())
        if n + b > 330_000 and parts[-1]: parts.append([]); n = 0
        parts[-1].append(f'\n\n===== VIDEO {r[0]} | {r[3]} minutes | {r[1][:2]} | {r[-1]} =====\n{t}'); n += b
    d = f'.cache/bj/pack/{job}'; os.makedirs(d, exist_ok=True); names = []
    for i, p in enumerate(parts, 1):
        names.append(f'{job}_{i}.txt'); open(f'.cache/bj/pack/{names[-1]}', 'w').write(''.join(p) + '\n\n===== END OF FILE =====\n')
    vids = '\n'.join(f'- {r[0]} ({r[1][:2]}, {r[3]} min) {r[-1]}' for r in got)
    open(f'{d}/to_gemini.md', 'w').write(HEAD.format(job=job, title=title, files='\n'.join(f'- `{x}`' for x in names), vids=vids, ask=ASK.get(k, STD)))
    jobs.append((job, names)); print(job, len(got), 'videos', len(names), 'files', sum(os.path.getsize(f'.cache/bj/pack/{x}') for x in names) // 1000, 'KB', title[:50])
if '--push' in sys.argv:
    rc = lambda *a: subprocess.run(['tools/drive/drive.sh', 'rclone', *a], check=True)
    rc('copy', '.cache/bj/pack', 'gd:BANKJOBS/_packs', '--include', '/*.txt', '--transfers', '8')
    rc('copy', '.cache/bj/pack', 'gd:_gemini/handoff', '--include', '/BANKJOBS_*/to_gemini.md', '--transfers', '4')
