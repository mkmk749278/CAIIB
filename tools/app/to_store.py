#!/usr/bin/env python3
"""Takes the classes that the GitHub job app-video has made (Drive app/hls/<subject>/<class>) into our own store, and writes them into app/stream/ready.json.
  python3 tools/app/to_store.py [bfm/A05 …]       then catalog.py (not for BFM), captions.py --push, android_content.js, and merge
A class made anew (a mended master) goes the same way: same place in the store, another mark "r", so phones that keep the class see that a newer one is ready.
For BFM an entry in ready.json means: the app plays our own copy and shows no YouTube link (owner, 1 Jan 2027)."""
import json, pathlib, shutil, subprocess, sys, threading
from concurrent.futures import ThreadPoolExecutor
R = pathlib.Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/gemini')); import handoff
W = R / '.cache/to_store'; F = R / 'app/stream/ready.json'
have = {x.rsplit('/', 1)[0] for x in handoff.drive('rclone', 'lsf', '-R', '--files-only', '--include', 'done.txt', 'gd:app/hls').split()}
L = threading.Lock()
def note(c, r):  # written before the copy in Drive goes: on 2 Jan 2027 a run that was cut short lost the entry of ABM C24
    with L: J = json.loads(F.read_text()); J.setdefault(c, {})['r'] = r; F.write_text(json.dumps(J, ensure_ascii=False, indent=1) + '\n')
def one(c):
    d = W / c; handoff.drive('rclone', 'copy', f'gd:app/hls/{c}', str(d), '--transfers', '4'); r = (d / 'done.txt').read_text().strip()
    p = subprocess.run([sys.executable, str(R / 'tools/app/r2_push.py'), str(d), c], capture_output=True, text=True); shutil.rmtree(d, ignore_errors=True)
    if p.returncode: return c, None, p.stderr[-200:]
    note(c, r); handoff.drive('rclone', 'purge', f'gd:app/hls/{c}'); return c, r, p.stdout.strip()
with ThreadPoolExecutor(3) as pool:
    for c, r, t in pool.map(one, sorted(have & set(sys.argv[1:]) if sys.argv[1:] else have)):
        print(c, t, flush=True)
import subprocess; subprocess.run(['python3', str(R / 'tools/app/catalog.py')], check=True)  # the app's list of classes names only what this file knows (2 Jan 2027: four classes lay in the store unseen)
