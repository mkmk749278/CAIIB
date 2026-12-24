#!/usr/bin/env python3
"""make_pattern.py <PAPER> <out dir>: the examiner's pattern job on the whole question list (recalls/bank.csv): pushes JAIIB/<PAPER>/_pattern, writes PATTERN_<PAPER>.md."""
import csv, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P, out = sys.argv[1], Path(sys.argv[2]); R = list(csv.DictReader((ROOT / f'research/jaiib/{P.lower()}/recalls/bank.csv').open()))
key = lambda r: (lambda s: (s[0], *map(int, s[1:].split('.'))))(r['syllabus_id']); R.sort(key=key); H = 'qid,syllabus_id,form,question,numbers,cycles,times'.split(',')
box = out / f'{P.lower()}_pattern'; box.mkdir(parents=True, exist_ok=True); parts, size = [[]], 0
for r in R:
    n = sum(len(str(r[h]).encode()) + 3 for h in H)
    if size + n > 85000: parts.append([]); size = 0
    parts[-1].append(r); size += n
L = []
for i, p in enumerate(parts, 1):
    with (box / f'questions_part{i}.csv').open('w', newline='') as f: w = csv.DictWriter(f, H, extrasaction='ignore'); w.writeheader(); w.writerows(p)
    L.append(f'- `questions_part{i}.csv`: {len(p)} rows, {p[0]["qid"]} ({p[0]["syllabus_id"]}) to {p[-1]["qid"]} ({p[-1]["syllabus_id"]})')
(box / 'syllabus_official.md').write_text((ROOT / f'research/jaiib/{P.lower()}/syllabus_official.md').read_text())
(out / f'PATTERN_{P}.md').write_text(f'''# JAIIB_{P}_PATTERN r1: how the examiner thinks

Before we plan the classes we want to understand the examiner of JAIIB {P}: not only what he asks, but **how**, and how that is changing. Think like someone who has to guess the next paper (May 2027, rules as at 31 December 2026).

## Input (Drive `CAIIB/JAIIB/{P}/_pattern/`, read only): all {len(R)} different past questions we have
{chr(10).join(L)}
- `syllabus_official.md`: the sub-topics.
Columns `{",".join(H)}`: `cycles` = the exams where it was recalled (`unknown` = no exam named: does not count for trends), `times` = how often it was recalled (many videos repeat one paper: `cycles` counts more than `times`). Confirm the rows you saw per file.

## Find, with counts and with real rows (qid) as proof
1. **Per cycle** (2023 on): share of definition, "which is NOT / incorrect", statements 1-2-3-4, match, order, assertion and reason, sum, case with several questions. What grew, what faded?
2. **Per module and sub-topic**: number of cycles, and the usual form. A table of the 60 sub-topics that return most. A list of the sub-topics that were never asked (all of them, from the syllabus file).
3. **Traps**: what does he like to mix up (figures, sections, who decides, old and new rule, near-equal terms)? A list of at least 40 pairs, each with qids.
4. **Sums and cases**: every type, the inputs he gives, what he leaves out on purpose, qids.
5. **The next paper**: twelve forms a candidate must be ready for that a definition learner would fail, each with an example question you write yourself, and its answer.
6. **What this means for the teacher** of a beginner (a new bank officer, no commerce background): what must a class do so that the learner answers a new question on the same point, not only the old one? Which sub-topics belong in one class because the examiner mixes them?

Recalls are memories: small numbers prove little; say where the proof is thin. No general advice that would fit any exam. Do not answer the old questions here. Work to the end without asking.
''')
subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', str(box), f'gd:JAIIB/{P}/_pattern'], check=True); print(len(R), len(parts), 'parts')
