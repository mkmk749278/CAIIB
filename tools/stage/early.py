#!/usr/bin/env python3
"""In stage-render, before any runner starts: reads the chapter files of a review round. Ten or more stretches of 14 s with nothing new on the board -> the report goes to Drive, the PR
and Gemini at once, and nothing is rendered. Only rounds 1 to 3: a later round is rendered whatever this says, so that a new kind of board can never be locked out.

  python3 tools/stage/early.py <ID> [--dry]   the round comes from the branch name gemini/stage-<ID>-r<N>"""
import json, os, re, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path[:0] = [str(R / 'tools/stage/checks')]
import clipped
LEAST = 10
st, dry = sys.argv[1], '--dry' in sys.argv; B = f'video/stage/{st}'; meta = json.loads((R / B / 'stage.json').read_text()); os.chdir(R)
m = re.search(r'-r(\d+)$', os.environ.get('GITHUB_REF_NAME', '')); n = int(m[1]) if m else 0
if meta.get('look') != 'room' or not (dry or 1 <= n <= 3): sys.exit(print('not looked at'))
F = clipped.stills(B); s = meta.get('script'); w = clipped.stumps(B, s) if s and os.path.exists(s) else []
if len(F) < LEAST and len(w) <= clipped.STUMPS: sys.exit(print(f'{len(F)} still stretches, {len(w)} bare words: render'))
S = {'new_on_board': {'passed': len(F) < LEAST, 'failures': len(F)}}
if s and os.path.exists(s):
    bad = clipped.scan(B, s)
    if len(bad) > clipped.LIMIT: S['whole_thoughts'] = {'passed': False, 'failures': len(bad)}; F += [{'check': 'whole_thoughts', 'time': 0, 'ts': '-', 'detail': f'Card cut out of a spoken sentence: {x}. Write a short whole thought instead.'} for x in bad]
if len(w) > clipped.STUMPS: S['bare_words'] = {'passed': False, 'failures': len(w)}; F += [{'check': 'bare_words', 'time': 0, 'ts': '-', 'detail': f'Bare word {x}'} for x in w]
bad = clipped.empty(B)
if len(bad) > 2: S['empty_cards'] = {'passed': False, 'failures': len(bad)}; F += [{'check': 'empty_cards', 'time': 0, 'ts': '-', 'detail': f'Empty card {x}: it teaches nothing.'} for x in bad]
k = sum(1 for x in F if x['check'] == 'still_board')
head = (f'For {k} stretches of 14 s or more nothing new comes on the board. ' if k else '') + (f'{len(w)} cards are bare words picked out of the sentence being said. {clipped.WHY} A still board is not mended by stray words. ' if 'bare_words' in S else '') + 'Mend this, run the preflight kit until it passes, then send the next round.'
text = f'## Stage Report before the render: `{B}` (round {n}): **FAIL**, nothing was rendered\n\n{head}\n\n### Failures ({len(F)})\n' + '\n'.join(f"- `[{x['ts']}]` **{x['check']}**: {x['detail']}" for x in F[:130]) + '\n'
if dry: sys.exit(print(text))
o = R / 'early_out'; o.mkdir(exist_ok=True); md = o / f'{st}_r{n}_early_report.md'; md.write_text(text); (o / 'LATEST.md').write_text(text); (o / 'report.json').write_text(json.dumps({'bundle': B, 'passed': False, 'summary': S, 'failures': F}))
subprocess.run(['tools/drive/drive.sh', 'push', f'_gemini/stage_reports/{st}', str(md), str(o / 'LATEST.md')], check=True, stdout=subprocess.DEVNULL)
pr = os.environ.get('PR_NUM', ''); repo = os.environ['GITHUB_REPOSITORY']
if not pr: pr = subprocess.run(['gh', 'api', f"repos/{repo}/pulls?head={repo.split('/')[0]}:{os.environ['GITHUB_REF_NAME']}&state=open", '-q', '.[0].number // empty'], capture_output=True, text=True).stdout.strip()
if pr: subprocess.run(['gh', 'api', '-X', 'POST', f'repos/{repo}/issues/{pr}/comments', '-F', f'body=@{md}'], stdout=subprocess.DEVNULL)
subprocess.run([sys.executable, 'tools/stage/notify_gemini.py', '--stage', st, '--round', str(n), '--report', str(o / 'report.json'), '--report-md', str(md), *(['--pr', pr] if pr else [])], check=True)
with open(os.environ['GITHUB_OUTPUT'], 'a') as f: f.write('stop=yes\n')  # last: if anything above failed, the round is rendered as before
