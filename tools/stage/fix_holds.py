"""Put every pause of a stage track into the real silence between the two lines (2026-12-22).

Why: stage_audio.py cuts between lines halfway between whisper's word times, and those can be half a second off, so the
first syllable of the answer was heard just before the pause ("One ... [pause] ... hundred per cent"; Gemini found it in
A15 r2, and a sweep found 163 such pauses in A00-A19). Here the cut moves to the middle of the nearest real quiet run. The
stray sound moves to the other side of the pause, so the track's length and all sound after the pause stay in place.

Two pauses close together (a one-word answer such as "No.") are ambiguous: it takes the better one and says CHECK; listen, and
if the answer is still before the pause, start again from the old track with that line forced the other way.

Usage: python3 tools/stage/fix_holds.py <dir with master.wav and words.json> [<line id>:earlier|later ...]
       (rewrites both files; run again: 0 moved). stage_audio.py calls fix() on every new track.
"""
import json, os, sys, wave
import numpy as np

F = 0.01


def fix(folder, force=None):
    force, unsure = force or {}, []
    mp, jp = os.path.join(folder, 'master.wav'), os.path.join(folder, 'words.json')
    with wave.open(mp) as w:
        par, sr = w.getparams(), w.getframerate()
        if par.nchannels != 1 or par.sampwidth != 2:
            sys.exit(f'{mp}: need mono 16-bit')
        x = np.frombuffer(w.readframes(-1), '<i2').copy()
    J = json.load(open(jp))
    n, moved, bad = int(sr * F), [], []

    def db(a):
        a = a[:len(a) // n * n].reshape(-1, n).astype(np.float32) / 32768
        return 20 * np.log10(np.sqrt((a ** 2).mean(1)) + 1e-6)

    by = {}
    for w in J['words']:
        by.setdefault(w['line_id'], []).append(w)
    order = [l['line_id'] for l in J['lines']]
    for h in J['holds']:
        s, e = round(h['start'] * sr), round((h['start'] + h['dur']) * sr)
        pre, post = db(x[s - 120 * n:s]), db(x[e:e + 100 * n])
        r, z = np.concatenate([pre, post]), len(pre)
        q = r < min(-42, np.percentile(r, 90) - 22)
        runs, k = [], 0
        while k < len(r):
            j = k
            while j < len(r) and q[j]:
                j += 1
            if j > k:
                runs.append((k, j))
            k = max(j, k + 1)
        if any(a <= z - 3 and b >= z + 3 and b - a >= 15 for a, b in runs):
            continue  # already inside a real pause
        c = [u for u in runs if u[1] - u[0] >= 8]
        if not c:
            bad.append(h['after'])
            continue
        near = [u for u in c if u[1] - u[0] >= 15 and u[0] - z < 70 and z - u[1] < 70]
        way = force.get(h['after'])
        if way:
            c = [u for u in c if (u[1] <= z + 3 if way == 'earlier' else u[0] >= z - 3)] or c
        elif any(u[1] <= z + 3 for u in near) and any(u[0] >= z - 3 for u in near):
            unsure.append(h['after'])
        a, b = max(c, key=lambda u: min(u[1] - u[0], 50) - .35 * max(0, u[0] - z, z - u[1]))
        d = ((a + b) // 2 - z) * n
        if d < 0:
            x[s + d:e] = np.concatenate([np.zeros(e - s, x.dtype), x[s + d:s]])
        else:
            x[s:e + d] = np.concatenate([x[e:e + d], np.zeros(e - s, x.dtype)])
        h['start'] = round(h['start'] + d / sr, 3)
        # the words on both sides stay clear of the pause: voice ends at frame a, starts again at frame b
        end, on = round(h['start'] - (b - a) * F / 2, 3), round(h['start'] + h['dur'] + (b - a) * F / 2, 3)
        prev, nxt = by[h['after']], by.get(order[order.index(h['after']) + 1], []) if h['after'] != order[-1] else []
        if d > 0:
            prev[-1]['end'] = max(prev[-1]['end'], end)
        for w in prev:
            w['end'] = min(w['end'], end); w['start'] = min(w['start'], w['end'])
        if d < 0 and nxt:
            nxt[0]['start'] = on
        for w in nxt:
            w['start'] = max(w['start'], on); w['end'] = max(w['end'], w['start'])
        moved.append((h['after'], round(d / sr, 2)))
    for l in J['lines']:
        l['start'], l['end'] = by[l['line_id']][0]['start'], by[l['line_id']][-1]['end']
    if moved:
        with wave.open(mp + '.tmp', 'wb') as w:
            w.setparams(par); w.writeframes(x.tobytes())
        os.replace(mp + '.tmp', mp)
        json.dump(J, open(jp, 'w'), indent=1)
    print(f'{folder}: {len(J["holds"])} pauses, {len(moved)} moved into the real silence {moved}'
          + (f'; NO SILENCE FOUND near {bad}: listen' if bad else '')
          + (f'; CHECK by ear (two pauses close together) {unsure}' if unsure else ''), flush=True)
    return moved, bad


if __name__ == '__main__':
    if len(sys.argv) < 2 or any(a.split(':')[-1] not in ('earlier', 'later') for a in sys.argv[2:]):
        sys.exit(__doc__)
    fix(sys.argv[1], dict(a.split(':') for a in sys.argv[2:]))
