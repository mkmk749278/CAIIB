#!/usr/bin/env python3
"""After a lesson's 1080p master: start the next lesson in video/stage/ORDER.txt with Gemini, automatically
(owner, 2026-12-19: "everything has to happen automatically… who tells Gemini to continue to the next lesson?").

Writes `_gemini/handoff/STAGE_<next>/to_gemini.md` and sends the [GEMINI-HANDOFF] email (notify_gemini.send_wake).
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
from notify_gemini import drive, send_wake, next_job, refresh_quietly, ROOT, REPO

SPECIAL = {'A01': 'A/A1', 'A07': 'A/A9_incoterms'}


def order():
    return [l.strip() for l in (ROOT / 'video/stage/ORDER.txt').read_text().splitlines()
            if l.strip() and not l.startswith('#')]


def script_of(i):
    rel = SPECIAL.get(i)
    hits = [str(ROOT / 'course/bfm' / rel / 'script_class.md')] if rel else \
        glob.glob(str(ROOT / f'course/bfm/*/{i}/script_class.md'))
    return os.path.relpath(hits[0], ROOT) if hits and os.path.exists(hits[0]) else f'course/bfm/<module>/{i}/script_class.md'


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
    ids = order()
    started = lambda i: 'to_gemini.md' in ls(f'_gemini/handoff/STAGE_{i}')
    if a.start:
        if a.start not in ids or started(a.start):
            print(f'{a.start}: not in ORDER.txt, or already started; nothing sent')
            return
        nxt = a.start
    else:
        later = ids[ids.index(a.done) + 1:] if a.done in ids else []
        nxt = next((i for i in later if not started(i)), None)
        if not nxt:
            print(f'no lesson left to start after {a.done}')
            return
    have = ls(f'BFM/{nxt}/stage')
    if 'master.wav' not in have or 'words.json' not in have:
        tell_claude(f'[STAGE-NEXT] {a.done or "(start)"} is mastered. Next is {nxt}, but its stage audio '
                    f'(BFM/{nxt}/stage/master.wav + words.json) is not in Drive. Claude: build it, then start {nxt}.')
        print(f'{nxt}: stage audio missing; Claude told on the tracking PR')
        return
    room = ids.index(nxt) >= ids.index('AR')  # the clean look of the first A05 cut (owner, 2026-12-23); 'room' is only the check mode's name
    look = ('''- Look: **the clean look** (skill v3, section "Which look?"; the owner chose the first A05 cut). Reference: Drive
  `CAIIB/_gemini/stage_kit/reference/TA05_r1.zip` and `TA05_r1_frames.jpg`; shared parts `video/stage/_shared/room/`. Not the old A00 look.
  A plain dark background, one idea at a time, large and simple, built with the voice. No people, no rooms, no decoration, no
  caption strip: only what helps him understand the concept. The names and the story stay in the voice.
  The end: the class mind map, then your picture to remember, then the OfficerOS end card on the last spoken line.'''
            if room else '''- Look and kit: the finished `video/stage/A00/` and `video/stage/_shared/` (same frame, chapter header, caption bar,
  OfficerOS opening and end card; the last spoken line is the OfficerOS closing line: make it the end card).''')
    ist = (datetime.now(timezone.utc) + timedelta(hours=5, minutes=30)).strftime('%Y-%m-%d %H:%M IST')
    why = (f'{a.done} is finished (1080p master rendered, `_gemini/stage_reports/{a.done}/DONE.md`).' if a.done
           else 'Other lessons are in work beside this one; build only this one.')
    req = f"""# [GEMINI-HANDOFF] {REPO} STAGE {nxt} r1: new lesson · from GitHub, {ist}

{why} Start the lesson **{nxt}**,
by the skill `caiib-class-visual-direction`. Read it fresh first: Drive
`CAIIB/_gemini/stage_kit/SKILL_class_visual_direction.md` (v3; it wins over any copy saved in your account).

## Inputs
- Spoken script with its cue sheet: GitHub `mkmk749278/CAIIB`, `{script_of(nxt)}` (the board follows the cues).
- Enhanced voice master and word timings: Drive `CAIIB/BFM/{nxt}/stage/master.wav` and `words.json`
  (lines, holds, words with times). Every beat lands on its spoken word; a pause shows the question, never the answer.
{look}
  The end card never shows our lesson codes (no "A01"): say "See you in the next class".

## Steps
1. Build `video/stage/{nxt}/` (stage.json with `"id": "{nxt}"`,{' `"look": "room"`,' if room else ''} `"audio": "BFM/{nxt}/stage/master.wav"`, the script path).
2. Run the preflight kit (`CAIIB/_gemini/stage_kit/`, README_PREFLIGHT.md) until PASS; put preflight.json in the bundle.
3. Zip as `{nxt}_r1.zip` into `CAIIB/_gemini/stage_outbox/`. The bridge renders it and the report wakes you.
4. At PASS, look through the look sheet and your boards once as a student and upload `{nxt}_r<N>_READY.md` in the
   same run (no separate blind-viewer chat). Claude then does the final gate and the master; the next lesson starts by itself.
""" + next_job(f'STAGE_{nxt}')
    with tempfile.TemporaryDirectory() as t:
        p = Path(t) / 'to_gemini.md'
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
