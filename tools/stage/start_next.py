#!/usr/bin/env python3
"""After a lesson's 1080p master: start the next lesson in video/stage/ORDER.txt with Gemini, automatically
(owner, 2026-12-19: "everything has to happen automatically… who tells Gemini to continue to the next lesson?").

Writes `_gemini/handoff/STAGE_<next>/to_gemini_boards.md` and sends the [GEMINI-HANDOFF] email (notify_gemini.send_wake).
If the next lesson's stage audio (`BFM/<id>/stage/master.wav` + `words.json`) is not in Drive yet, it writes that
on tracking PR #244 instead, so Claude builds the audio first.

  python3 tools/stage/start_next.py --done A00
  python3 tools/stage/start_next.py --start A19b   # another lesson beside the ones in work

Several lessons are built side by side (three Geminis, owner 2026-12-22): --done starts the first lesson after it
that nobody has started, so each finished video brings in one new one.
"""
import argparse, glob, os, subprocess, sys, tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ids
from notify_gemini import drive, send_wake, next_job, refresh_quietly, ROOT, REPO

def order():
    return [l.strip() for l in (ROOT / 'video/stage/ORDER.txt').read_text().splitlines()
            if l.strip() and not l.startswith('#')]


def script_of(i):
    return ids.script(i)


def ls(path):
    try:
        return drive('ls', path)
    except Exception:
        return ''  # a folder that does not exist yet


def tell_claude(text):
    tok = os.environ.get('GH_TOKEN')
    if not tok:
        print(text)
        return
    subprocess.run(['curl', '-sS', '-X', 'POST', '-H', f'Authorization: Bearer {tok}',
                    '-H', 'Accept: application/vnd.github+json',
                    f'https://api.github.com/repos/{os.environ.get("GITHUB_REPOSITORY", "mkmk749278/CAIIB")}'
                    f'/issues/{os.environ.get("STAGE_TRACK_PR", "244")}/comments',
                    '-d', __import__('json').dumps({'body': text})], check=False, capture_output=True)


def main():
    ap = argparse.ArgumentParser()
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument('--done')
    g.add_argument('--start')
    a = ap.parse_args()
    todo = order()
    started = lambda i: 'to_gemini' in ls(f'_gemini/handoff/STAGE_{i}')
    if a.start:
        if a.start not in todo or started(a.start):
            print(f'{a.start}: not in ORDER.txt, or already started; nothing sent')
            return
        nxt = a.start
    else:
        later = todo[todo.index(a.done) + 1:] if a.done in todo else []
        nxt = next((i for i in later if not started(i)), None)
        if not nxt:
            print(f'no lesson left to start after {a.done}')
            return
    have = ls(f'{ids.drv(nxt)}/stage')
    if 'master.wav' not in have or 'words.json' not in have:
        tell_claude(f'[STAGE-NEXT] {a.done or "(start)"} is mastered. Next is {nxt}, but its stage audio '
                    f'({ids.drv(nxt)}/stage/master.wav + words.json) is not in Drive. Claude: build it, then start {nxt}.')
        print(f'{nxt}: stage audio missing; Claude told on the tracking PR')
        return
    # Gemini writes only the boards; our tools build the bundle (2 Jan 2027: whole bundles came back with clipped words and wrong sums,
    # six classes in a row; the same classes as boards only needed an hour's mending less each)
    import json
    sys.path.insert(0, str(ROOT / 'tools/gemini'))
    import boards_job, chat_lane
    with tempfile.TemporaryDirectory() as t:
        drive('pull', f'{ids.drv(nxt)}/stage/words.json', t)
        req = boards_job.ask(nxt, json.loads((Path(t) / 'words.json').read_text())) + chat_lane.DRIVE_DOOR
        p = Path(t) / chat_lane.BOARDS
        p.write_text(req, encoding='utf-8')
        url = drive('push', f'_gemini/handoff/STAGE_{nxt}', str(p)).split()[-1]
    print(f'{nxt}: brief {url}')
    refresh_quietly()
    send_wake(f'STAGE {nxt} r1 stage-visuals', f'STAGE {nxt} (r1) stage-visuals', url)  # the stage Gemini acts only on 'stage-visuals' (A11b, A12: 'new lesson' mails were skipped)
    if a.done:
        tell_claude(f'[STAGE-NEXT] {a.done} mastered; Gemini started on {nxt} (brief: {url}).')


if __name__ == '__main__':
    try:
        main()
    except Exception as e:
        print(f'start_next failed: {e}', file=sys.stderr)
