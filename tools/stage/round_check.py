#!/usr/bin/env python3
"""A review round judged without a render (2 Jan 2027: 112 of 125 waiting jobs were pieces of review cuts and masters, and nobody can watch a review cut anyway).
One runner instead of 19: mend what our own tools can mend, run every check of the boards, one sheet of pictures, then
  few faults left  -> "[GEMINI-READY]" on the tracking PR: Claude does the last mends, the gate and the master;
  many faults      -> the report goes back to Gemini, as after a render.
  python3 tools/stage/round_check.py <ID> [--dry]     the round comes from the branch name gemini/stage-<ID>-r<N>"""
import json, os, re, subprocess, sys, urllib.request
from pathlib import Path
R = Path(__file__).resolve().parents[2]; os.chdir(R)
ID, dry = sys.argv[1], '--dry' in sys.argv; B = f'video/stage/{ID}'; out = R / 'round_out'; out.mkdir(exist_ok=True)
MAX_LEFT = 12                      # so many small faults Claude mends faster than another round takes
m = re.search(r'-r(\d+)$', os.environ.get('GITHUB_REF_NAME', '')); n = int(m[1]) if m else 0
run = lambda *a, **k: subprocess.run([str(x) for x in a], capture_output=True, text=True, **k)
mend = [run('node', 'tools/stage/fields.js', ID), run(sys.executable, 'tools/stage/build_up.py', ID)]
script = json.loads((R / B / 'stage.json').read_text()).get('script') or ''
chk = run(sys.executable, 'tools/stage/checks/run_checks.py', '--bundle', B, '--skip-cut', *(['--script', script] if script and os.path.exists(script) else []), '--out', out / 'report.json')
rep = json.loads((out / 'report.json').read_text()); F = rep['failures']
left = [f for f in F if f['check'] not in ('word_count', 'caption_number_mismatch')]
ready = len(left) <= MAX_LEFT
pic = run('node', 'tools/stage/spread.js', ID, out / 'pics'); sheet = out / f'{ID}_r{n}_boards.jpg'
try:
    from PIL import Image, ImageDraw
    P = sorted((out / 'pics').glob('s_*.png')); W, H, C = 400, 225, 6
    S = Image.new('RGB', (C * (W + 6), ((len(P) + C - 1) // C) * (H + 24)), 'white'); D = ImageDraw.Draw(S)
    for i, p in enumerate(P):
        x, y = i % C * (W + 6), i // C * (H + 24); S.paste(Image.open(p).convert('RGB').resize((W, H)), (x, y)); t = int(p.stem[2:]) / 10; D.text((x + 4, y + H + 4), f'{int(t // 60)}:{t % 60:04.1f}', fill='black')
    S.save(sheet, quality=82)
except Exception as e: print('no sheet:', e, pic.stderr[-300:])
mended = ' '.join(x.stdout.strip() for x in mend)[-600:]
verdict = 'READY for Claude' if ready else 'FAIL'
text = (f'## Stage Report: `{B}` round {n}: **{verdict}** (pictures, no render)\n\n{len(left)} faults that count, {len(F)} in all. Our tools first put right: {mended}\n'
        f'In the next round run `node tools/stage/fields.js {ID}` from the kit yourself, so that you work on the same boards.\n\n'
        '| Check Group | Status | Failures |\n| --- | --- | --- |\n' + ''.join(f"| `{k}` | {'PASS' if v['passed'] else 'FAIL'} | {v['failures']} |\n" for k, v in rep['summary'].items())
        + f'\n### Failures\n' + '\n'.join(f"- `[{f['ts']}]` **{f['check']}**: {f['detail']}" for f in F[:90]) + '\n')
md = out / f'{ID}_r{n}_report.md'; md.write_text(text); (out / 'LATEST.md').write_text(text)
if dry: sys.exit(print(text[:1500]))
home = run(sys.executable, 'tools/stage/ids.py', 'drive', ID).stdout.strip()
if sheet.exists(): print(run('tools/drive/drive.sh', 'push', f'{home}/renders', sheet).stdout)
subprocess.run(['tools/drive/drive.sh', 'push', f'_gemini/stage_reports/{ID}', str(md), str(out / 'LATEST.md')], check=True, stdout=subprocess.DEVNULL)
repo, tok = os.environ['GITHUB_REPOSITORY'], os.environ['GH_TOKEN']
def api(path, body=None):
    q = urllib.request.Request(f'https://api.github.com/repos/{repo}/{path}', data=json.dumps(body).encode() if body else None, headers={'Authorization': f'Bearer {tok}', 'Accept': 'application/vnd.github+json'})
    return json.load(urllib.request.urlopen(q, timeout=60))
pr = os.environ.get('PR_NUM', '')
if not pr:
    L = api(f"pulls?head={repo.split('/')[0]}:{os.environ['GITHUB_REF_NAME']}&state=open"); pr = str(L[0]['number']) if L else ''
if pr: api(f'issues/{pr}/comments', {'body': text[:60000]})
if ready:
    api(f"issues/{os.environ.get('STAGE_TRACK_PR') or 244}/comments", {'body': f'[GEMINI-READY] {ID} r{n}: {len(left)} small faults left, no render needed. Claude: bring.sh, fields.js, build_up.py, look, master.' + (f' PR #{pr}' if pr else '')})
else:
    subprocess.run([sys.executable, 'tools/stage/notify_gemini.py', '--stage', ID, '--round', str(n), '--report', str(out / 'report.json'), '--report-md', str(md), *(['--pr', pr] if pr else [])], check=True)
