#!/usr/bin/env python3
"""make_liven.py <PAPER> <class> <rnd>: second pass by a fresh Gemini: the saved draft (course/jaiib/.../script_class.md) becomes a live class, same facts and past questions. Pushes draft.md, part2.md, BEFORE_AFTER.md, SCRIPT_RULES.md into the class's script folder in Drive and writes .cache/jaiib/scripts/JAIIB_<PAPER>_LIVEN_<class>_<rnd>.md. Take it back with make_script.py --check, take_script.py."""
import subprocess, sys, shutil
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]; P, c, r = sys.argv[1:4]; T = ROOT / 'research/jaiib/tasks'; d = ROOT / f'.cache/jaiib/scripts/JAIIB_{P}_SCRIPT_{c}'; name = f'JAIIB_{P}_LIVEN_{c}'
src = ROOT / f'course/jaiib/{P.lower()}/{c[0]}/{c}/script_class.md'; shutil.copy(src, d / 'draft.md'); p2 = sorted((ROOT / '.cache/jaiib/scripts_in').glob(f'{c}_r*/part2.md')); shutil.copy(p2[-1], d / 'part2.md') if p2 else 0
for a in ('BEFORE_AFTER.md', 'SCRIPT_RULES.md'): shutil.copy(T / a, d / a)
shutil.copy(ROOT / f'course/jaiib/{P.lower()}/A/A01/script_class.md', d / 'model_script.md') if (ROOT / f'course/jaiib/{P.lower()}/A/A01/script_class.md').exists() else 0
t = f'''# {name} {r}: bring this class to life

The draft has every fact and every past question in its place, and it is still a textbook read aloud. A tired officer, new in the bank, science graduate, listens on a phone. Rewrite the spoken lines so that they stay with the class to the end. You are a fresh reader: you did not write the draft.

## Read first, in this order (Drive `_gemini/handoff/JAIIB_{P}_SCRIPT_{c}/`)
1. `BEFORE_AFTER.md`: the six habits and all the pairs. This is the whole job.
2. `model_script.md`: our locked first class. Listen to its tone. Do not take its people, pictures or sentences.
3. `SCRIPT_RULES.md`, above all rules 21 to 30.
4. `draft.md` and `part2.md` (which line answers which past question and carries which fact), `questions.csv`, `facts.csv`.

## The work
1. Read the draft aloud. Mark every line that defines, announces or lists. Those are the lines to rebuild: somebody at the counter needs something, tries something or says something wrong, and the rule is the answer.
2. Keep every fact, figure, date and past question. A past question must still be answered in the spoken words so that a listener could pick the right option. No new fact, figure or example amount that is not in `facts.csv` or simple arithmetic.
3. Names of Directions and Master Circulars leave the voice and go to the card. Acts and section numbers stay only where a past question asks for them.
4. A fact that nobody asked and that does not help to understand another one goes to the card only. A shorter class is better than a full one: aim at 2,300 to 2,900 spoken words.
5. The case and the exam round ask things in a **new** situation, never the example that was just taught, and never the same rule twice in both. Sentences there are as short as at the counter.
6. Between two topics, one line that says why the next one comes now.
7. **A pause (`H:`) only after a real question to the listener.** Many drafts have one after every line: take those out.
8. Keep the line format (`N001 · text`, blank line, `> 1 C: "..." · H: 6 s`), keep line numbers where the line keeps its job, new lines as `N014a`. Run `python3 script_check.py <file>`: it must print PASS.
9. Then read the whole class aloud once more as the tired officer. Where you would look at another app, mend it. Do this twice.

## Save, in this folder's twin `_gemini/handoff/{name}/`
1. `from_gemini_{name}_{r}.md`: the whole script with its header.
2. `from_gemini_{name}_{r}_part2.md`: the two tables of part 2 (`qid,lines` and `fid,lines`) as in the draft's part 2, updated to your lines. A fact that is on a card only: give the line of that card.
Nothing else: no report, no summary.
'''
f = ROOT / f'.cache/jaiib/scripts/{name}_{r}.md'; f.write_text(t); subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', 'copy', str(d), f'gd:_gemini/handoff/JAIIB_{P}_SCRIPT_{c}'], check=True); print(name, sorted(x.name for x in d.iterdir()))
