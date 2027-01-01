#!/usr/bin/env python3
"""Wake Gemini straight from GitHub after a stage review render (owner, 2026-12-19: "hourly is too late… 73 videos
for BFM only, what about other subjects; go with GitHub email set-up").

Writes Gemini's next instruction as `_gemini/handoff/STAGE_<ID>/to_gemini.md` in Drive and sends the
`[GEMINI-HANDOFF]` wake-up email by Gmail SMTP with an app password (repo secrets GMAIL_ADDRESS,
GMAIL_APP_PASSWORD, optional HANDOFF_TO = the Gmail that Gemini reads; default GMAIL_ADDRESS). No secret, no email:
the step logs that and the round waits for Gemini's hourly sweep. The subject carries the round, so every email
starts a new Gmail thread (Gemini wakes only on a new thread).

  python3 tools/stage/notify_gemini.py --stage S00 --round 4 --report final_out/report.json \
      --report-md final_out/S00_r4_720p_report.md [--pr 247]
"""
import argparse, json, os, re, smtplib, ssl, subprocess, sys, tempfile
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'gemini'))
from open_jobs import LIVE, next_job, refresh_quietly

ROOT = Path(__file__).resolve().parents[2]
DRIVE = str(ROOT / 'tools/drive/drive.sh')
REPO = 'CAIIB'


def drive(*args):
    return subprocess.run([DRIVE, *args], cwd=ROOT, capture_output=True, text=True, check=True).stdout


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--stage', required=True)
    ap.add_argument('--round', required=True)
    ap.add_argument('--report', required=True)
    ap.add_argument('--report-md', required=True)
    ap.add_argument('--pr', default='')
    a = ap.parse_args()

    rep = json.load(open(a.report))
    passed = bool(rep.get('passed'))
    ist = (datetime.now(timezone.utc) + timedelta(hours=5, minutes=30)).strftime('%Y-%m-%d %H:%M IST')
    st, rnd, nxt = a.stage, int(a.round), int(a.round) + 1
    report_md = Path(a.report_md).read_text(encoding='utf-8')
    if passed:
        # 30 Dec 2026: a scheduled Drive run cannot open a fresh chat, so 17 finished videos waited for a blind viewer that never came
        todo = (f'The checks **PASS** on round {rnd}. Look through the look sheet and your own boards once as a student: every card a whole '
                f'thought, no answer before its pause, the map named after this class. Nothing wrong: upload `{st}_r{rnd}_READY.md` (what '
                f'you looked at, what changed each round) to `CAIIB/_gemini/stage_outbox/` in this same run and queue notify_claude (below). '
                f'No separate blind-viewer chat is needed; Claude does the final gate. Something wrong: fix it and send `{st}_r{nxt}.zip`.')
    else:
        todo = (f'Round {rnd} **FAILS** {len(rep.get("failures", []))} check(s), listed below. Fix every one in '
                f'`video/stage/{st}/`, zip the whole folder as `{st}_r{nxt}.zip` and upload it to '
                f'`CAIIB/_gemini/stage_outbox/`. The bridge renders it and the next report wakes you the same way. '
                f'A check you believe is wrong: say why in `from_gemini.md` and queue notify_claude instead.')
        todo += still_words(st, rep)
    job = {'action': 'notify_claude', 'repo': REPO, 'slug': f'stage-{st.lower()}', 'task_type': 'stage-visuals',
           'verdict': '<READY or BLOCKED>', 'doc_url': '<Drive link of the READY file or from_gemini>',
           'summary': '<one plain line>'}
    if a.pr:
        job['issue'] = int(a.pr)
    req = (f'# [GEMINI-HANDOFF] {REPO} STAGE {st} r{rnd} report · from GitHub, {ist}\n\n'
           f'Stage lesson `{st}`, round {rnd}. Work by the skill `caiib-class-visual-direction` (Render & Loop).\n\n'
           f'## Next\n{todo}\n\n## Report\n{report_md}\n\n'
           f'## Wake Claude only at READY or when blocked\nThen save one file in Drive Studio-Queue/pending/ named '
           f'<YYYYMMDD_HHMM>_stage-{st.lower()}_notify_claude.json (IST time) with exactly this, filling only the three '
           f'<...> values:\n```json\n{json.dumps(job)}\n```\nDo not queue it for an ordinary round.\n' + next_job(f'STAGE_{st}'))

    with tempfile.TemporaryDirectory() as t:
        p = Path(t) / 'to_gemini.md'
        p.write_text(req, encoding='utf-8')
        url = drive('push', f'_gemini/handoff/STAGE_{st}', str(p)).split()[-1]
    print(f'request: {url}')
    refresh_quietly()

    send_wake(f'STAGE {st} r{rnd} stage-visuals', f'STAGE {st} (r{rnd}) stage-visuals', url)


def still_words(st, rep):
    """What the voice says while the board stands still. Told only "the board stands still", Gemini put up 110 cards like "Follow the board" (ABM_A03 r2, 1 Jan 2027)."""
    f = ROOT / 'video/stage' / st / 'data' / f'{st.lower()}_captions.js'
    still = [x for x in rep.get('failures', []) if x.get('check') == 'still_board']
    if not still or not f.exists():
        return ''
    try:
        t = f.read_text(encoding='utf-8'); caps = json.loads(t[t.index('['):t.rindex(']') + 1])
    except ValueError:
        return ''
    out = []
    for x in still:
        a = float(x.get('time', 0)); m = re.search(r'frozen for ([\d.]+)s', x.get('detail', '') or json.dumps(x)); b = a + (float(m[1]) if m else 14)
        out.append(f"- {int(a // 60)}:{a % 60:04.1f} to {int(b // 60)}:{b % 60:04.1f}: " + ' '.join(c['text'] for c in caps if c['t1'] > a + 1 and c['t0'] < b - 1))
    return ('\n\n### What the voice says while the board stands still\nIn each stretch draw what these words say, piece by piece, as each is spoken: the sum line by line, the name '
            'with its meaning, the example on its own row, the arrow from cause to result. Never a card that says nothing ("Follow the board", "Listen", "Key point"): the check `empty_cards` fails them. '
            'In a thinking pause the question stays and nothing is given away.\n' + '\n'.join(out) + '\n')


def send_wake(subject_tail, task, url):
    """Send the [GEMINI-HANDOFF] wake-up by Gmail SMTP; returns False (and says so) without the secrets."""
    if LIVE:  # the shared pool wakes one free Gemini itself (2026-12-22)
        from pool import start
        start()
        return True
    user, pw = os.environ.get('GMAIL_ADDRESS', ''), os.environ.get('GMAIL_APP_PASSWORD', '')
    to = os.environ.get('HANDOFF_TO', '') or user
    if not (user and pw):
        print('GMAIL_ADDRESS / GMAIL_APP_PASSWORD not set: no wake-up email (Gemini picks it up on its hourly sweep)')
        return False
    msg = EmailMessage()
    msg['Subject'] = f'[GEMINI-HANDOFF] {REPO} {subject_tail}'
    msg['From'], msg['To'] = user, to
    msg.set_content(f'Repo: {REPO}\nTask: {task}\nHandoff File: {url}\n')
    with smtplib.SMTP_SSL('smtp.gmail.com', 465, context=ssl.create_default_context(), timeout=60) as s:
        s.login(user, pw.replace(' ', ''))
        s.send_message(msg)
    print('wake-up email sent')
    return True


if __name__ == '__main__':
    try:
        main()
    except Exception as e:  # never fail the render over the wake-up
        print(f'notify_gemini failed: {e}', file=sys.stderr)
