#!/usr/bin/env python3
"""make_captions.py <PAPER> <batch no> <work dir> [min videos]: take the caption files that reached Drive and were in no earlier batch, turn them into text
(tools/research/vtt_to_text.py; a long video is cut in parts of about 45,000 letters), push JAIIB/<PAPER>/_downloads/recall_txt_<n> and write the CAPTIONS request(s), about 230,000 letters each."""
import subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P, n, W = sys.argv[1], int(sys.argv[2]), Path(sys.argv[3]) / sys.argv[1]; least = int(sys.argv[4]) if len(sys.argv) > 4 else 10
NAME = {'PPB': 'PPB (Principles & Practices of Banking)', 'RBWM': 'RBWM (Retail Banking & Wealth Management)', 'AFM': 'AFM (Accounting & Financial Management for Bankers)', 'IEIFS': 'IE & IFS (Indian Economy & Indian Financial System)'}[P]
D = str(ROOT / 'tools/drive/drive.sh'); tsv = ROOT / f'research/jaiib/{P.lower()}/recalls/videos.tsv'
G = {l.split('\t')[0]: l.split('\t') for l in tsv.read_text().splitlines() if l and l[0] != '#'}
W.mkdir(parents=True, exist_ok=True); done = {f.name.split('.')[0][:11] for f in W.glob('txt_*/.full/*.txt')}
have = subprocess.run([D, 'rclone', 'lsf', f'gd:JAIIB/{P}/_downloads/captions'], capture_output=True, text=True).stdout.split('\n')
want = [f for f in have if f[:11] in G and f[:11] not in done and f.endswith('.vtt')]
if len({f[:11] for f in want}) < least: sys.exit(f'only {len({f[:11] for f in want})} new videos')
(W / 'get.txt').write_text('\n'.join(want))
subprocess.run([D, 'rclone', 'copy', f'gd:JAIIB/{P}/_downloads/captions', str(W / 'vtt'), '--files-from', str(W / 'get.txt'), '--transfers', '8'], check=True)
all_ = W / f'all_{n}'; subprocess.run([sys.executable, '-I', str(ROOT / 'tools/research/vtt_to_text.py'), str(W / 'vtt'), str(tsv), str(all_), '--skip', *map(str, W.glob('txt_*/.full'))], check=True)
V = [f for f in sorted(all_.glob('*.txt'), key=lambda f: list(G).index(f.stem)) if f.stem not in done]
N = lambda f: len(f.read_text())  # letters, not bytes: a Hindi letter is 3 bytes
twin = {}  # the same live class put up twice: same title, length within 15 s: keep the fuller caption
for f in V: twin.setdefault((G[f.stem][4][:60], int(G[f.stem][3]) // 20), []).append(f)
drop = {f for x in twin.values() for f in sorted(x, key=N)[:-1]}
box, size = [[]], 0
for f in V:
    if f in drop: print('same class twice, skipped', f.stem); continue
    if size and size + N(f) > 230_000: box.append([]); size = 0
    box[-1].append(f); size += N(f)
twins = [f for f in V if f in drop]
T = '''# JAIIB_{P}_CAPTIONS_{k} r1: every past question in {v} video captions

Recall job for JAIIB **{NAME}**. Our students must be able to answer every question asked before, so complete extraction is all that counts here.

## Input
- Drive folder `CAIIB/JAIIB/{P}/_downloads/recall_txt_{k}/`: {m} text files from {v} YouTube videos (a long video is cut into `_part1of3` ... files; read them in order). Auto-captions, Hindi in Devanagari or English, with a `[m:ss]` time mark every ~30 s. Line 1 of each file = video id, link, channel, title. `_index.txt` lists all files with the first and last time mark.
- `CAIIB/JAIIB/{P}/_bank/syllabus_official.md` for the ids (A1.1 onward).
- Read each file **to its last time mark**. Write a file's rows before you open the next.

## Which count
- **Recalls** = what a teacher or candidate says *was asked* in a named exam: exam analyses, memory-based papers, recollected or previous-year questions. Take every one, with all options and figures the speaker gives; every sub-question of a case is its own row.
- **Not recalls** = "expected" or "important" questions, strategy talk, practice questions, adverts. Skip them, unless the speaker says that very question came in an exam.
- Other JAIIB papers or CAIIB: skip that part.

## Rules
- One row for one question, short ones too. Two questions in one sentence = two rows. The same question in two videos = two rows; said twice in one video = one row.
- Every row needs the `[m:ss]` mark where it is said. We open the caption there and check: never guess a mark.
- Auto-captions mishear words and numbers: write what the speaker clearly means; a doubtful figure gets "caption unclear" in `confidence`.
- If the answer given is wrong by the law or the formula, keep it and add "answer looks wrong: ..." with the right one.
- Never invent a question, a figure or an answer. No answer said = "not given". Plain English, your own words.
- `cycle` = `Nov 2026`, `May 2025`; not said and not in the title = `unknown`. Ids only from the syllabus file.

## Output
First a table, one line for **each of the {m} files**: file, what kind of video, last time mark read, rows written, reason if 0. Then all rows in one ```csv block (header once, quote every field with a comma):
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
source_url = https://youtu.be/<id>; source_type = youtube; confidence = high (clear question) / medium (topic with detail) / low (topic name only).
If it is long, go on in part2, part3 (each with its own block and header) and say so in part1. Do only this folder. Work to the end without asking.
'''
for i, fs in enumerate(b for b in box if b):
    k = n + i; o = W / f'txt_{k}'; (o / '.full').mkdir(parents=True, exist_ok=True); idx = []
    if i == 0:
        for f in twins: (o / '.full' / f.name).write_text(f.read_text())
    for f in fs:
        (o / '.full' / f.name).write_text(f.read_text()); L = f.read_text().split('\n'); head = L[0]; parts = [[]]; s = 0
        for l in L[1:]:
            if s > 45_000: parts.append([]); s = 0
            parts[-1].append(l); s += len(l)
        for j, p in enumerate(parts, 1):
            g = f'{f.stem}.txt' if len(parts) == 1 else f'{f.stem}_part{j}of{len(parts)}.txt'; (o / g).write_text(head + '\n' + '\n'.join(p) + '\n')
            m = [l[:l.index(']') + 1] for l in p if l.startswith('[')]; idx.append(f'{g}\t{m[0] if m else ""}\t{m[-1] if m else ""}\t{G[f.stem][1]}\t{head.split(" | ", 3)[-1][:90]}')
    (o / '_index.txt').write_text('\n'.join(idx) + '\n')
    subprocess.run([D, 'rclone', 'copy', str(o), f'gd:JAIIB/{P}/_downloads/recall_txt_{k}', '--exclude', '.full/**', '--transfers', '8'], check=True)
    (W / f'CAPTIONS_{k}.md').write_text(T.format(P=P, k=k, v=len(fs), m=len(idx), NAME=NAME)); print('batch', k, len(fs), 'videos', len(idx), 'files', sum(map(N, fs)))
