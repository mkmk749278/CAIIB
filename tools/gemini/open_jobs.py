#!/usr/bin/env python3
"""The list of jobs Gemini still owes us, so a missed wake-up email never stops the work (owner, 2026-12-22: "once one
handoff is completed it has to check missed handoffs, then wait for the email trigger").

  python3 tools/gemini/open_jobs.py          works out the open jobs from Drive, writes CAIIB/_gemini/OPEN_JOBS_BFM.md and
                                             OPEN_JOBS_ABM.md, and prints them with the answers Claude has not pulled yet
  python3 tools/gemini/open_jobs.py --dry    prints only

Open = a to_gemini.md of the last 4 days with nothing newer from Gemini (from_gemini*, or for a stage lesson its zip or READY
file). handoff.py, batch.py, notify_gemini.py and start_next.py call refresh() after every request; every request ends with
next_job(), which sends Gemini to this list before it stops."""
import datetime as dt, json, os, re, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DRIVE = str(ROOT / 'tools/drive/drive.sh')
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
LIVE = json.loads((ROOT / 'tools/gemini/pool.json').read_text())['live']  # the shared pool (pool.py) gives the jobs out
lane = lambda name: 'ABM' if name.startswith('ABM_') else 'BFM'


def next_job(name):
    if LIVE:
        return """
## Before you start, and before you stop (every run)
Follow the top lines of your own job list, `CAIIB/_gemini/pool/jobs_G<your number>.md`: for any job but a LISTEN save `working_G<your number>.md` in this
request's folder first, and open the list again after you save your answer. The job is yours only while it stands on your list.
"""
    f = f'CAIIB/_gemini/OPEN_JOBS_{lane(name)}.md'
    return f"""
## Before you start, and before you stop (every run)
- **Start:** save `working_<version>.md` (one line: the IST time) in this request's Drive folder. If one is already there for
  this version, less than 90 minutes old and not yours, another run is on this job: skip it and go to the next open job.
- **Stop only when nothing is open.** After saving your answer, open `{f}` fresh. It lists every job waiting
  for you, oldest first. Do the oldest one that is still unanswered (its folder has no from_gemini newer than its to_gemini.md, and for a
  stage lesson no newer zip or READY file in stage_outbox), then open the list again. Go on until every job on it is answered; only then
  end the run and wait for the next email. A job on the list counts even if its email never arrived or is old.
"""


def lsjson(path, *flags):
    r = subprocess.run([DRIVE, 'rclone', 'lsjson', '--files-only', '--no-mimetype', *flags, f'gd:{path}'], capture_output=True, text=True, cwd=ROOT)
    if r.returncode: raise RuntimeError(r.stderr[-400:])
    return json.loads(r.stdout or '[]')


def find(days=4):
    when = lambda f: dt.datetime.fromisoformat(f['ModTime'].replace('Z', '+00:00'))
    since = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=days)
    by = {}
    for f in lsjson('_gemini/handoff', '-R', '--max-age', f'{days}d'):
        d, _, n = f['Path'].rpartition('/'); by.setdefault(d, []).append((n, when(f), f['ID']))
    box = [(f['Path'].rpartition('/')[2], when(f)) for f in lsjson('_gemini/stage_outbox', '-R', '--max-age', f'{days}d')]
    done = {f['Path'].split('/')[0] for f in lsjson('_gemini/stage_reports', '-R', '--include', '*/DONE.md')}
    todo, unread = [], []
    for d, fs in by.items():
        ask = [x for x in fs if x[0] == 'to_gemini.md']; st = d[6:] if d.startswith('STAGE_') else ''
        if not ask or ask[0][1] < since or st in done or d.startswith('POOL_'): continue
        t = ask[0][1]; ans = [x[1] for x in fs if x[0].lower().startswith('from_gemini')]
        if st: ans += [x[1] for x in box if re.match(rf'{re.escape(st)}_r\d+(_READY\.md.*|\.zip)$', x[0]) and ('_READY' not in x[0] or x[0].split('_READY')[0] + '.zip' in {q[0] for q in box})]
        if not [a for a in ans if a > t]: todo.append((t, d, ask[0][2]))
        elif not st and not [x for x in fs if x[0] == 'claude_read' and x[1] >= max(ans)]: unread.append((max(ans), d))
    return sorted(todo), sorted(unread)


def refresh(write=True):
    todo, unread = find(); now = dt.datetime.now(IST)
    for L in ('BFM', 'ABM'):
        rows = [x for x in todo if lane(x[1]) == L]
        text = f'# Open jobs for the {L} Gemini · {now:%d %b %Y, %I:%M %p} IST\n\nOldest first. Do every one that is still unanswered; each request file says how.\n\n' + \
            ('\n'.join(f'{i}. **{d}** · asked {t.astimezone(IST):%d %b, %I:%M %p} IST · folder `CAIIB/_gemini/handoff/{d}/` · https://drive.google.com/file/d/{k}/view' for i, (t, d, k) in enumerate(rows, 1)) or 'Nothing is open. Wait for the next email.') + '\n'
        print(text)
        if write and LIVE: text = f'# This list has moved ({now:%d %b %Y})\n\nYour jobs are now in `CAIIB/_gemini/pool/jobs_G<your number>.md`.\n'
        if write:
            with tempfile.TemporaryDirectory() as tmp:
                p = Path(tmp) / f'OPEN_JOBS_{L}.md'; p.write_text(text, encoding='utf-8')
                r = subprocess.run([DRIVE, 'push', '_gemini', str(p)], capture_output=True, text=True, cwd=ROOT)
                if r.returncode: raise RuntimeError(r.stderr[-400:])
    print('Answers Claude has not pulled:', ', '.join(f'{d} ({t.astimezone(IST):%I:%M %p})' for t, d in unread) or 'none')


def refresh_quietly():
    """For the tools that just sent a request: the list is a help, never a reason to fail."""
    try:
        if not os.environ.get('NO_OPEN_JOBS'): refresh()  # set it for several requests in a row: this listing takes minutes, the pool finds the jobs itself
    except Exception as e: print(f'open_jobs not refreshed: {e}', file=sys.stderr)
    if LIVE:
        from pool import start
        start(); print('=== The pool is live and wakes one free Gemini itself: do NOT send the email printed above. ===')


if __name__ == '__main__':
    refresh('--dry' not in sys.argv)
