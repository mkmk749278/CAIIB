#!/usr/bin/env python3
"""ABM listening through GitHub, for the times a Gemini chat is open (owner, 27 Dec 2026: Drive saves stall; GitHub works only while the chat is open).
abm_github_lane.py give A05:r10 B11:r8 …   writes research/abm/tasks/github/GEMINI2.md (without the classes this Gemini heard last). More Geminis: add them to LANES
abm_github_lane.py pull                    copies new answers from gemini/abm-listen-2 into research/abm/inbox/ (then the usual round)"""
import re, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; D = R / 'research/abm/tasks/github'; I = R / 'research/abm/inbox'
LANES = '2'  # the Geminis with a GitHub connection that are free for ABM (27 Dec 2026: only 1 and 2 are connected; 1 works in Drive)
def last(c):
    n = [(int(re.search(r'_r(\d+)', f.name)[1]), f) for f in I.glob(f'gemini_ABM_LISTEN_{c}_r*.md')]
    m = re.search(r'Gemini (\d)', max(n)[1].read_text()[:300]) if n else None
    return m[1] if m else ''
PAGE = """# ABM listening jobs through GitHub: Gemini {g}

For Gemini {g}. The owner asked for this: requests and answers in GitHub, no Drive. It works while this chat stays open.

1. Make the branch `gemini/abm-listen-{g}` from `main` (use it if it is there already). Commit only to this branch and only new files inside `research/abm/tasks/github/answers/`.
   Never commit to `main`, never merge, never change another file.
2. Do the jobs one at a time, in this order. The job `D01_r8` is the file `research/abm/tasks/task_ABM_LISTEN_D01_r8.md`. Read only that file, line by line: no script, no answer of another Gemini.
   Its last line of Part 3 says where to save in Drive: do not do that. Save the answer as `research/abm/tasks/github/answers/D01_r8.md` on your branch.
   Skip a job whose answer is already there. Commit after every job, not at the end. Go on by yourself, without asking, until every job has an answer.

   {jobs}

3. First line of every answer: `Listener: Gemini {g} · Model: <the model you run on now, as the app shows it>`. If you cannot see it, write `not known`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. After it Part 1, Part 2 and Part 3 as the job asks, with the four scores as `Clarity: 8/10`. Name the faults also when the scores are high.
5. In the chat write one line per job: saved or not saved. If GitHub refuses something, write the exact message.
"""
if sys.argv[1] == 'give':
    L = {g: [] for g in LANES}
    for x in sys.argv[2:]:
        c, r = x.split(':'); assert (R / f'research/abm/tasks/task_ABM_LISTEN_{c}_{r}.md').exists(), x
        k = [k for k in L if k != last(c)]
        if k: L[min(k, key=lambda k: len(L[k]))].append(f'`{c}_{r}`')
        else: print('left for Drive:', x)
    (D / 'answers').mkdir(parents=True, exist_ok=True); (D / 'answers/README.md').write_text('Answers of the ABM listening jobs, one file per job.\n')
    for g, j in L.items(): (D / f'GEMINI{g}.md').write_text(PAGE.format(g=g, jobs=', '.join(j))); print(g, len(j), *j)
else:
    git = lambda *a: subprocess.run(['git', *a], cwd=R, capture_output=True, text=True)
    for g in LANES:
        b = f'origin/gemini/abm-listen-{g}'
        if git('fetch', '-q', 'origin', f'gemini/abm-listen-{g}:refs/remotes/{b}', '-f').returncode: print(g, 'no branch yet'); continue
        for f in git('ls-tree', '--name-only', b, 'research/abm/tasks/github/answers/').stdout.split():
            m = re.fullmatch(r'([A-D]\d+[a-z]?)_(r\d+)\.md', f.split('/')[-1]); o = m and I / f'gemini_ABM_LISTEN_{m[1]}_{m[2]}.md'
            if o and not o.exists(): t = git('show', f'{b}:{f}').stdout; o.write_text(t); print(g, m[0], *re.findall(r'(\d+(?:\.\d+)?) ?/ ?10', t)[:4])
