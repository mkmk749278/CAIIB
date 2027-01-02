#!/usr/bin/env python3
"""auto.py [--one <class>] [--dry]: from a recording to a video in work, with no Claude (owner, 29 Dec 2026: "when I add recordings to the Priyanka folder then auto
enhance, auto start video work; final decision and 1080p wait for you"). GitHub job `voice-auto`; the phone worker starts it when a recording arrives.

1. sort_takes.py files every new recording under its class and part.
2. Every filed part without a cleaned take gets a `voice-enhance` run (one run a class; a part that failed twice is reported, not tried again).
3. A class with every part cleaned: whisper hears it, every script line is looked for, the stage audio is built, a Gemini gets the video and
   another one the recording to listen to. Two lines in a row that nobody said = the class waits and the status says which.
4. Status in plain words: Drive CAIIB/VOICE_STATUS.txt. The phone (Studio-Queue/worker/voice_note.txt) is told only what is new, and how far all is
   (1 Jan 2027: with 29 classes waiting, the whole list came again and again and always began with the same lines).
Step 3 runs as `auto.py --one <class>` in the GitHub job `voice-video`, up to six classes side by side: on 2 Jan 2027 one job took one class after
the other and eight cleaned classes waited behind it.
For Claude at the final gate: Drive BFM/<ID>/stage/voice_check.txt (weak lines, words that differ from the raw take) and
_gemini/handoff/VOICE_BFM_<ID>/from_gemini_r1. A class whose video was already started is never touched again here.
"""
import difflib, glob, json, os, re, subprocess, sys, time
from datetime import datetime, timedelta, timezone
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; os.chdir(ROOT); sys.path[:0] = [str(ROOT / 'tools/stage'), str(ROOT / 'tools/video'), str(ROOT / 'tools/voice')]
from ids import split, drv as drv_of
seen_as = lambda c: c.replace('_', ':')  # how sort_takes.py writes it
D = 'tools/drive/drive.sh'; dry = '--dry' in sys.argv; ONE = sys.argv[sys.argv.index('--one') + 1] if '--one' in sys.argv else ''; REPO = os.environ.get('GITHUB_REPOSITORY', 'mkmk749278/CAIIB')
NUM = set('zero oh one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty '
          'fifty sixty seventy eighty ninety hundred thousand lakh lakhs crore crores million billion point percent per cent rupees dollars'.split())
toks = lambda t: [w for w in re.findall(r'[a-z]+', t.lower().replace("'", '').replace('’', '').replace('^', '')) if w not in NUM]

MORE = ['ABM', 'BANKJOBS', 'ABFM', 'BRBL']  # other subjects whose takes are cleaned and turned into videos, in this order (ABM and the two bank-job pilots since 1 Jan 2027, ABFM and BRBL since 2 Jan); BFM always goes first


def rc(*a, env=None, check=True):
    r = subprocess.run([D, 'rclone', *a], capture_output=True, text=True, env={**os.environ, **(env or {})})
    if check and r.returncode: raise RuntimeError(f'rclone {a[0]}: {r.stderr[-300:]}')
    return r.stdout


def gh(*a):
    r = subprocess.run(['gh', 'api', *a], capture_output=True, text=True)
    if r.returncode: raise RuntimeError('gh: ' + r.stderr[-300:])
    return r.stdout


def classes():
    """{ID: (folder, number of parts)} for every class that has a voice page: BFM (module A and 00 are done) and the subjects in MORE, as ABM_A01."""
    out = {}
    for f in glob.glob('course/bfm/[B-Z]/*/voice_class.md') + glob.glob('course/bfm/A/AR/voice_class.md') + [f for s in MORE for f in glob.glob(f'course/{s.lower()}/*/*/voice_class.md')]:
        n = len(re.findall(r'(?m)^## part_\d+\.mp3', open(f, encoding='utf-8').read()))
        s, c = f.split('/')[1].upper(), os.path.basename(os.path.dirname(f))
        if n: out[c if s == 'BFM' else f'{s}_{c}'] = (os.path.dirname(f), n)
    return out


def hear(wav):
    """Every word with its times. Whisper now and then leaps over 20 s of clear speech (C07b, 28 Dec 2026): each hole is heard again on its own."""
    global _m
    try: _m
    except NameError:
        from faster_whisper import WhisperModel; _m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4)
    import numpy as np
    pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(wav), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
    def go(a, b):
        s, _ = _m.transcribe(pcm[int(a * 16000):int(b * 16000)], word_timestamps=True, beam_size=5, condition_on_previous_text=False)
        return [[x.word.strip(), round(a + x.start, 2), round(a + x.end, 2)] for g in s for x in g.words]
    W = go(0, len(pcm) / 16000); out = []
    for w, n in zip(W, W[1:] + [['', len(pcm) / 16000, 0]]):
        out.append(w)
        if n[1] - w[2] > 3.5: out += [x for x in go(w[2], n[1]) if x[1] >= w[2] - .05 and x[2] <= n[1] + .05]
    return out


def weak_lines(lines, W):
    """[(place, line id, text)] of the script lines less than half of whose words were heard."""
    A = [(w, k) for k, (_, t) in enumerate(lines) for w in toks(t)]; B = [t for w, *_ in W for t in toks(w)]
    got = [0] * len(lines); tot = [0] * len(lines)
    for _, k in A: tot[k] += 1
    for a, _, n in difflib.SequenceMatcher(None, [w for w, _ in A], B, autojunk=False).get_matching_blocks():
        for i in range(a, a + n): got[A[i][1]] += 1
    return [(k, *lines[k]) for k in range(len(lines)) if tot[k] >= 4 and got[k] < tot[k] / 2]


def blocked(weak):  # one odd line is whisper's ear; two in a row, or five in a part, is a cut or an old text
    p = [k for k, *_ in weak]; return len(p) >= 5 or any(b - a == 1 for a, b in zip(p, p[1:]))


def part_lines(folder, n):
    from stage_audio import part_ranges
    from voice_blocks import parse
    sp = {d['id']: d['text'] for d in parse(f'{folder}/script_class.md')}; o = list(sp); a, b = part_ranges(f'{folder}/voice_class.md')[n]
    return [(i, sp[i]) for i in o[o.index(a):o.index(b) + 1]]


def differ(raw, enh):
    n = lambda W: [(t, s) for w, s, _ in W for t in re.findall(r'[a-z0-9]+', w.lower().replace("'", ''))]
    a, b = n(raw), n(enh); out = []
    for op, i, i2, j, j2 in difflib.SequenceMatcher(None, [t for t, _ in a], [t for t, _ in b], autojunk=False).get_opcodes():
        if op == 'equal': continue
        t = b[min(j, len(b) - 1)][1]
        out.append(f"{int(t // 60)}:{t % 60:04.1f} raw: {' '.join(x for x, _ in a[max(0, i - 3):i2 + 3])} | cleaned: {' '.join(x for x, _ in b[max(0, j - 3):j2 + 3])}")
    return out


def video(c, folder, n):
    """All parts cleaned: check the words, build the stage audio, start the video and the listening. Returns what to tell."""
    w = Path(f'.cache/auto/{c}'); subprocess.run(['rm', '-rf', str(w)]); (w / 'words').mkdir(parents=True)
    for k in ('voice', 'voice_enhanced'): rc('copy', f'gd:{drv_of(c)}/{k}', str(w / k), '--include', '/part_*.*')
    note, bad = [f'{c}: words of the recording against the script and the raw take ({datetime.now(timezone.utc):%d %b %Y %H:%M} UTC)'], []
    for i in range(1, n + 1):
        W = hear(w / f'voice_enhanced/part_{i}.wav'); json.dump(W, open(w / f'words/enh__{c}_part_{i}.wav.json', 'w'))
        L = weak_lines(part_lines(folder, i), W); note += [f'\nPART {i}: lines not clearly heard'] + [f'  {a} {t}' for _, a, t in L]
        if blocked(L): bad.append(f"part {i} ({', '.join(a for _, a, _ in L[:6])})")
        note += [f'PART {i}: cleaned take against raw take'] + ['  ' + x for x in differ(hear(w / f'voice/part_{i}.mp3'), W)]
    (w / 'voice_check.txt').write_text('\n'.join(note) + '\n', encoding='utf-8')
    if bad:
        (w / 'voice_hold.txt').write_text('; '.join(bad), encoding='utf-8')
        subprocess.run([D, 'push', f'{drv_of(c)}/stage', str(w / 'voice_check.txt'), str(w / 'voice_hold.txt')], check=True, stdout=subprocess.DEVNULL)
        return
    subprocess.run([sys.executable, 'tools/stage/stage_audio.py', c, str(w / 'voice_enhanced'), str(w / 'words'), str(w / 'out'), '--push'], check=True)
    subprocess.run([D, 'push', f'{drv_of(c)}/stage', str(w / 'voice_check.txt')], check=True, stdout=subprocess.DEVNULL)
    subprocess.run([sys.executable, 'tools/voice/voice_listen.py', split(c)[0].lower(), split(c)[1], 'r1', str(w / 'voice_enhanced')], check=False)
    subprocess.run([sys.executable, 'tools/stage/start_next.py', '--start', c], check=True)


def news(say, n, far, old):
    """(text for the phone or '', what has been told). Only what a person has to do, a video started, and new recordings; never the whole list again."""
    new = dict(old, n=max(n, old.get('n', 0))); L = []
    for c, t in say:
        x = next((y for y in t.split('; ') if 'READ AGAIN' in y or 'failed twice' in y or 'Gemini is making' in y), '')
        if x and old.get(c) != x: L.append(f"{c.replace('_', ' ')}: {x}"); new[c] = x
        elif not x and 'READ AGAIN' in old.get(c, ''): new.pop(c)  # read again since; a second time is told again
    if 'n' in old and n > old['n']: L.append(f"{n - old['n']} new recording{'s' * (n - old['n'] > 1)} received and filed.")
    return ('\n'.join(L[:5] + ([f'and {len(L) - 5} more in VOICE_STATUS.txt'] if len(L) > 5 else []) + [far]) if L else ''), new


def tell(say, n, far, w):
    at = 'gd:BFM/_shared/voice_news.json'; text, new = news(say, n, far, json.loads(rc('cat', at, check=False) or '{}'))
    (w / 'news.json').write_text(json.dumps(new, ensure_ascii=False, indent=1), encoding='utf-8')
    if text:
        (w / 'voice_note.txt').write_text(text + '\n', encoding='utf-8')
        rc('copyto', str(w / 'voice_note.txt'), 'gd:Studio-Queue/worker/voice_note.txt', env={'GDRIVE_CAIIB_FOLDER_ID': 'root'})
    rc('copyto', str(w / 'news.json'), at)


def free_places(live, drv):
    """Who can take a part now, the quickest first (owner, 2 Jan 2027: "whichever gets free, the job is allotted to that"). Modal and Kaggle clean on a graphics card in minutes, a GitHub machine in 30 to 100.
    Modal: only inside the free credit (tools/modal/book.py). Kaggle: once the repo secret KAGGLE_TOKEN is there. A place that fails hands the part back to its GitHub machine in the same run."""
    at = {'modal': 0, 'modal2': 0, 'kaggle': 0, 'github': 0}
    for x in live:
        t = x['display_title'].split(); place = t[-1] if t[-1] in at else 'github'
        at[place] += sum(int(i) not in drv.get(c, {}).get('voice_enhanced', {}) for c, i in re.findall(r'(\w+):(\d+)', x['display_title']))
    def paid(a):  # has this Modal account free credit left this month? modal2 = Priyanka's own account, once the repo has its key
        if a == 'modal2' and os.environ.get('MODAL2') != 'yes': return False
        r = subprocess.run([sys.executable, 'tools/modal/book.py', 'left'], capture_output=True, text=True, env={**os.environ, 'ACCOUNT': a}).stdout.strip()
        return float(r or 0) > 1
    m, m2 = paid('modal'), paid('modal2')
    return {'modal': max(0, 4 - at['modal']) if m else 0, 'modal2': max(0, 4 - at['modal2']) if m2 else 0, 'kaggle': max(0, 2 - at['kaggle']) if os.environ.get('KAGGLE') == 'yes' and not (m or m2) else 0,  # the reserve: its graphics cards queue for an hour or more, and a GitHub machine has to wait with it
           
            'github': max(0, (4 if m or m2 else 8) - at['github'])}  # while Modal has credit GitHub keeps its machines for the videos


def one(c):  # its own GitHub job `voice-video`, so that ready classes do not wait for each other
    video(c, *classes()[c])
    if Path(f'.cache/auto/{c}/voice_hold.txt').exists(): print(f'{c}: some lines are missing or have old words, see voice_check.txt')


def main():
    if ONE: return one(ONE)
    subprocess.run([sys.executable, 'tools/voice/studio/build.py'], check=True, stdout=subprocess.DEVNULL)
    sorted_ok = True
    r = subprocess.run([sys.executable, 'tools/voice/sort_takes.py', 'bfm', *(['--dry'] if dry else [])], capture_output=True, text=True)
    print(r.stdout, r.stderr[-1500:], flush=True)
    sorted_ok = r.returncode == 0 or 'No new recordings' in r.stderr
    drv = {}  # {class: {folder: {part: (time, id)}}}, the newest of two files with one name
    for s, x in [(s, x) for s in ['BFM', *MORE] for x in json.loads(rc('lsjson', '-R', '--files-only', f'gd:{s}', '--include', '/*/{voice,voice_enhanced,stage}/*'))]:
        c, f, name = x['Path'].split('/'); c = c if s == 'BFM' else f'{s}_{c}'; k = drv.setdefault(c, {}).setdefault(f, {}); m = re.fullmatch(r'part_(\d+)\.(mp3|wav)', name); key = int(m[1]) if m else name
        if key not in k or k[key] < x['ModTime']: k[key] = x['ModTime']
    begun = {s[6:].strip('/') for s in rc('lsf', '--dirs-only', 'gd:_gemini/handoff').split() if s.startswith('STAGE_')}
    seen = json.loads(rc('cat', 'gd:BFM/_shared/takes_seen.json', check=False) or '{}')
    runs = json.loads(gh(f'repos/{REPO}/actions/workflows/voice-enhance.yml/runs?per_page=60'))['workflow_runs']
    live = [x for x in runs if x['status'] != 'completed']; blind = any(':' not in x['display_title'] for x in live)
    failed = lambda t: sum(x['conclusion'] == 'failure' and t in x['display_title'].split() for x in runs)
    made = json.loads(gh(f'repos/{REPO}/actions/workflows/voice-video.yml/runs?per_page=60'))['workflow_runs']  # the classes whose stage audio is being built, one run each
    making = {x['display_title'].split()[-1] for x in made if x['status'] != 'completed'}; spoilt = lambda c: sum(x['conclusion'] == 'failure' and x['display_title'].split()[-1] == c for x in made)
    say, work = [], []; CL = classes()
    # 20 GitHub machines in all, and a video render wants 18: on 29 Dec 2026 seventeen cleanings kept three videos waiting for 50 minutes
    slots = free_places(live, drv)
    room = sum(slots.values())
    for c, (folder, n) in sorted(CL.items(), key=lambda x: (split(x[0])[0] != 'BFM', x[0])):
        d = drv.get(c, {}); raw, enh, st = d.get('voice', {}), d.get('voice_enhanced', {}), d.get('stage', {}); parts = range(1, n + 1)
        if c in begun: continue
        old = [i for i in parts if i not in raw and any(v[0] == f'OLD {seen_as(c)} part {i}' for v in seen.values())]
        if not old and not any(i in raw for i in parts): continue
        miss = [i for i in parts if i not in raw and i not in old]
        last = {i: max([v[1] for v in seen.values() if v[0] == f'{seen_as(c)} part {i}'], default='') for i in parts}  # when it was uploaded; the filed copy can be younger
        stale = [i for i in parts if i in raw and i in enh and last[i] > enh[i]]  # read again after it was cleaned
        need = [i for i in parts if i in raw and (i not in enh or i in stale)]
        busy = [i for i in need if blind or any(f'{c}:{i}' in x['display_title'].split() for x in live)]
        dead = [i for i in need if i not in busy and failed(f'{c}:{i}') >= 2]
        go = [i for i in need if i not in busy and i not in dead]; wait = go[max(room, 0):]; go = go[:max(room, 0)]; room -= len(go)
        if go and not dry:
            for i in stale:
                if i in go: rc('moveto', f'gd:{drv_of(c)}/voice_enhanced/part_{i}.wav', f'gd:{drv_of(c)}/voice_enhanced/_earlier/part_{i}_{int(time.time())}.wav')
            byp = {}
            for i in go:
                place = next(k for k in slots if slots[k] > 0); slots[place] -= 1; byp.setdefault(place if place.startswith('modal') else (place, i), []).append(f'{c}:{i}')
            for k, ts in byp.items():  # parts of a class that go to Modal share one run; every other part has its own machine
                gh('-X', 'POST', f'repos/{REPO}/actions/workflows/voice-enhance.yml/dispatches', '-f', 'ref=main', '-f', f'inputs[takes]={" ".join(ts)}', '-f', f'inputs[place]={k if isinstance(k, str) else k[0]}')
        P = lambda L: 'part ' + ', '.join(map(str, L)) if len(L) < 2 else 'parts ' + ', '.join(map(str, L))
        t = []
        if old: t.append(f'READ AGAIN {P(old)}: the recording had old or wrong words; take the text from the voice studio')
        if miss: t.append(f'still to record: {P(miss)}')
        if busy or go: t.append(f'cleaning {P(sorted(busy + go))}')
        if wait: t.append(f'recorded, waits for cleaning: {P(wait)}')
        if dead: t.append(f'cleaning failed twice for {P(dead)}: Claude looks at it')
        if not t:
            if 'voice_hold.txt' in st and st['voice_hold.txt'] > max(enh[i] for i in parts):
                t.append('READ AGAIN ' + rc('cat', f'gd:{drv_of(c)}/stage/voice_hold.txt') + ': some lines are missing or have old words')
            elif c in making: t.append('all parts cleaned; the video is being started')
            elif spoilt(c) >= 2: t.append('the video could not be started twice: Claude looks at it')
            elif len(making) + len(work) >= 6: t.append('all parts cleaned; waits for a free machine')  # renders need machines too
            else: work.append(c); t.append('all parts cleaned; the video is being started')
        say.append([c, '; '.join(t)])
    # other subjects (29 Dec 2026): their takes are only filed until the subject is in MORE
    others = {}
    for v in seen.values():
        m = re.fullmatch(r'(OLD |SECOND )?(\w+:\w+) part (\d+)', v[0])
        if m and m[2].split(':')[0] not in MORE: others.setdefault(m[2], {}).setdefault('old' if m[1] == 'OLD ' else 'ok', set()).add(int(m[3]))
    for c, k in sorted(others.items()):
        ok, old = k.get('ok', set()), k.get('old', set()) - k.get('ok', set())
        say.append([c.replace(':', ' '), '; '.join(x for x in ('recorded and filed: part ' + ', '.join(map(str, sorted(ok))) if ok else '', 'READ AGAIN part ' + ', '.join(map(str, sorted(old))) if old else '') if x)])
    print('\n'.join(': '.join(x) for x in say), flush=True)
    if dry: return
    errs = []
    for c in work:
        try: gh('-X', 'POST', f'repos/{REPO}/actions/workflows/voice-video.yml/dispatches', '-f', 'ref=main', '-f', f'inputs[class]={c}')
        except Exception as e: errs.append(c); print(f'{c}: {e!r}', file=sys.stderr, flush=True)
    ist = datetime.now(timezone.utc) + timedelta(hours=5, minutes=30); w = Path('.cache/auto'); w.mkdir(parents=True, exist_ok=True)
    mine = [(c, i) for c, d in drv.items() if c in CL and split(c)[0] in MORE for i in d.get('voice', {}) if isinstance(i, int)]; clean = sum(i in drv[c].get('voice_enhanced', {}) for c, i in mine); now = sum(t.count(',') + 1 for _, x in say for t in re.findall(r'cleaning (parts? [\d, ]+)', x) if 'waits' not in t)
    far = f'{clean} of {len(mine)} recorded parts are clean' + (f', {now} are being cleaned now.' if now else '.')
    body = '\n'.join(f'{c}: {t}' for c, t in say) or 'Every recording so far has its video in work or finished.'
    (w / 'VOICE_STATUS.txt').write_text(f'Recordings, {ist:%d %b %Y %I:%M %p} IST\n{far}\n\n{body}\n\nAfter that Gemini makes the video, and Claude gives the final OK and the 1080p.\n', encoding='utf-8')
    rc('copyto', str(w / 'VOICE_STATUS.txt'), 'gd:VOICE_STATUS.txt')
    tell(say, sum(isinstance(i, int) for d in drv.values() for i in d.get('voice', {})), far, w)
    if errs or not sorted_ok: sys.exit(1)


if __name__ == '__main__': main()
