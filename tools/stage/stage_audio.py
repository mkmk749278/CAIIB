"""One lesson's stage audio: the enhanced takes joined into one master track with the planned holds opened,
and the measured word timings on that track, every word tagged with its script line (2026-12-19).

Why: a stage lesson (video/stage/<ID>/) syncs every reveal and caption to measured word times (S00's
data/s00_words.json). A00 onward are voiced in 2-4 parts and have pause questions, so the parts are joined and each
"H: n s" hold in the cue sheet becomes silence after its line (as flow_voice.py does for the Remotion lessons).

Inputs: the final takes Drive BFM/<ID>/voice_enhanced/part_N.wav, and whisper word timings with end times for each
(tools/voice/kaggle_words.py <slug> --ends; output words/<...>__<ID>_part_N.<ext>.json = [[word, start, end], ...]).
Part N covers the line range in its voice_class.md heading "(N001–N055)".

Output in <out_dir>: master.wav and words.json = {duration, fps, audio, words: [{line_id, word, start, end}],
lines: [{line_id, start, end}], holds: [{after, start, dur}]}. Words are the script's own words (as voiced, with
their punctuation), so captions and checks compare like with like; whisper only gives the times.

Usage:
  python3 tools/stage/stage_audio.py <ID> <parts_dir> <words_dir> <out_dir> [--push]
"""
import difflib, glob, json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path[:0] = [os.path.join(ROOT, 'tools', 'video'), os.path.join(ROOT, 'tools', 'voice'),
                os.path.join(ROOT, 'tools', 'stage')]
from voice_blocks import parse  # noqa: E402  same spoken text as the voice page the owner read
from cut_lines import script_holds, toks  # noqa: E402
from fix_holds import fix as fix_holds  # noqa: E402  every pause into the real silence

FPS = 30
LEAD_IN = 0.5


def run(*a):
    subprocess.run(a, check=True)


def dur_of(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p],
                                capture_output=True, text=True, check=True).stdout)


def sr_of(p):
    return int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate',
                               '-of', 'csv=p=0', p], capture_output=True, text=True, check=True).stdout)


def lesson_paths(lid):
    """course/bfm/<module>/<ID>, with the folders that kept older names (A01 = A/A1, A07 = A/A9_incoterms)."""
    known = {'A01': 'A/A1', 'A07': 'A/A9_incoterms', '00': '00_start'}
    path = os.path.join(ROOT, 'course', 'bfm', known.get(lid, f'{lid[0]}/{lid}'))
    if not os.path.isfile(os.path.join(path, 'script_class.md')):
        sys.exit(f'{lid}: no script_class.md in {path}')
    return path


def part_ranges(voice_md):
    """{part number: (first id, last id)} from the voice page headings."""
    out = {}
    for m in re.finditer(r'^## part_(\d+)\.mp3 .*?\(([NMR]\d+[a-z]*)–([NMR]\d+[a-z]*)\)', open(voice_md).read(), re.M):
        out[int(m.group(1))] = (m.group(2), m.group(3))
    return out


NUMW = set("zero oh one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen "
           "seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh "
           "lakhs crore crores million billion point".split())
NUMFOLD = {'x': 'times', 'per': 'per', 'percent': 'per'}


def align(lines, W):
    """Times for every script word of these lines. lines = [(line_id, text)], W = [[word, start, end], ...].
    Returns per line [(word, start, end)] and the share of script tokens whisper matched."""
    words = []  # (line_id, display word)
    st = []  # script tokens: (token, [word indices]); a run of number words folds into one '#'
    for lid, text in lines:
        for w in text.replace('^', '').split():
            words.append((lid, w))
            for t in toks(w):
                t = NUMFOLD.get(t, t)
                if t.isdigit() or t in NUMW:
                    if st and st[-1][0] == '#':
                        if st[-1][1][-1] != len(words) - 1:
                            st[-1][1].append(len(words) - 1)
                        continue
                    t = '#'
                st.append((t, [len(words) - 1]))
    wt = []  # whisper tokens with times (a word of several tokens shares its span); number runs fold the same way
    for w, s, e in W:
        tt = toks(w)
        for i, t in enumerate(tt):
            a, b = s + (e - s) * i / len(tt), s + (e - s) * (i + 1) / len(tt)
            t = NUMFOLD.get(t, t)
            if t.isdigit() or t in NUMW:
                if wt and wt[-1][0] == '#':
                    wt[-1] = ('#', wt[-1][1], b)
                    continue
                t = '#'
            wt.append((t, a, b))
    sm = difflib.SequenceMatcher(None, [t for t, _ in st], [t for t, _, _ in wt], autojunk=False)
    span = {}
    matched = 0
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            wis = st[a + k][1]
            s, e = wt[b + k][1], wt[b + k][2]
            L = [max(1, len(words[i][1])) for i in wis]
            acc, tot = s, sum(L)
            for wi, l in zip(wis, L):
                d = (e - s) * l / tot
                lo, hi = span.get(wi, (acc, acc + d))
                span[wi] = (min(lo, acc), max(hi, acc + d))
                acc += d
            matched += len(wis)
    # words whisper missed (numbers it wrote as digits, a word it merged): spread them between their neighbours
    out = [None] * len(words)
    for i in range(len(words)):
        if i in span:
            out[i] = list(span[i])
    i = 0
    while i < len(words):
        if out[i] is not None:
            i += 1
            continue
        j = i
        while j < len(words) and out[j] is None:
            j += 1
        a = out[i - 1][1] if i > 0 else (out[j][0] - 0.3 * (j - i) if j < len(words) else 0.0)
        b = out[j][0] if j < len(words) else a + 0.3 * (j - i)
        a = max(0.0, a)
        L = [max(1, len(words[k][1])) for k in range(i, j)]
        tot, acc = sum(L), a
        for k, l in zip(range(i, j), L):
            d = (b - a) * l / tot
            out[k] = [acc, acc + d]
            acc += d
        i = j
    per = {}
    for (lid, w), (s, e) in zip(words, out):
        per.setdefault(lid, []).append((w, s, e))
    return per, len(span) / max(1, len(words))


def build(lid, parts_dir, words_dir, out_dir):
    folder = lesson_paths(lid)
    src = os.path.join(folder, 'script_class.md')
    spoken = {d['id']: d['text'] for d in parse(src)}
    order = list(spoken)
    holds = script_holds(src)
    ranges = part_ranges(os.path.join(folder, 'voice_class.md'))
    os.makedirs(out_dir, exist_ok=True)
    tmp = tempfile.mkdtemp()
    parts = sorted(glob.glob(os.path.join(parts_dir, 'part_*.wav')), key=lambda p: int(re.findall(r'\d+', os.path.basename(p))[0]))
    if sorted(ranges) != list(range(1, len(parts) + 1)):
        sys.exit(f'{lid}: {len(parts)} takes but voice_class.md lists parts {sorted(ranges)}')
    sr = sr_of(parts[0])
    segs, words, lines, hold_out, t = [('sil', LEAD_IN)], [], [], [], LEAD_IN
    report = []
    for n, p in enumerate(parts, 1):
        wj = glob.glob(os.path.join(words_dir, f'*{lid}_part_{n}.*.json'))
        if len(wj) != 1:
            sys.exit(f'{lid} part {n}: word file not found uniquely in {words_dir}: {wj}')
        W = json.load(open(wj[0]))
        i0, i1 = ranges[n]
        ids = order[order.index(i0):order.index(i1) + 1]
        per, share = align([(i, spoken[i]) for i in ids], W)
        report.append(f'{lid} part {n}: {len(ids)} lines, {share:.0%} of script tokens matched by whisper')
        dur = dur_of(p)
        # cut between lines at the middle of the pause, so the pieces join back into the original sound exactly
        cuts = [0.0]
        for a, b in zip(ids, ids[1:]):
            cuts.append(max(cuts[-1], (per[a][-1][2] + per[b][0][1]) / 2))
        cuts.append(dur)
        for k, i in enumerate(ids):
            a0, b0 = cuts[k], cuts[k + 1]
            segs.append(('file', p, a0, b0))
            ws = [dict(line_id=i, word=w, start=round(t + s - a0, 3), end=round(t + e - a0, 3)) for w, s, e in per[i]]
            words += ws
            lines.append(dict(line_id=i, start=ws[0]['start'], end=ws[-1]['end']))
            t += b0 - a0
            if holds.get(i):
                segs.append(('sil', holds[i]))
                hold_out.append(dict(after=i, start=round(t, 3), dur=holds[i]))
                t += holds[i]
    segs.append(('sil', 2.0))
    lst = os.path.join(tmp, 'concat.txt')
    with open(lst, 'w') as fh:
        for k, s in enumerate(segs):
            piece = os.path.join(tmp, f'{k:04d}.wav')
            if s[0] == 'sil':
                run('ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i', f'anullsrc=r={sr}:cl=mono', '-t', f'{s[1]:.3f}',
                    '-c:a', 'pcm_s16le', piece)
            else:
                run('ffmpeg', '-y', '-v', 'error', '-i', s[1], '-ss', f'{s[2]:.4f}', '-to', f'{s[3]:.4f}', '-ar', str(sr),
                    '-ac', '1', '-c:a', 'pcm_s16le', piece)
            fh.write(f"file '{piece}'\n")
    master = os.path.join(out_dir, 'master.wav')
    run('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c:a', 'pcm_s16le', master)
    total = round(dur_of(master), 3)
    drift = abs(total - t - 2.0)
    json.dump(dict(duration=total, fps=FPS, audio=f'BFM/{lid}/stage/master.wav', words=words, lines=lines, holds=hold_out),
              open(os.path.join(out_dir, 'words.json'), 'w'), indent=1)
    report.append(f'{lid}: {len(lines)} lines, {len(words)} words, {len(hold_out)} holds, {total / 60:.2f} min '
                  f'(timeline drift {drift:.3f} s)')
    print('\n'.join(report), flush=True)
    if drift > 0.05:
        sys.exit(f'{lid}: master length and word timeline disagree by {drift:.3f} s')
    fix_holds(out_dir)


if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if x != '--push']
    if len(a) != 4:
        sys.exit(__doc__)
    build(*a)
    if '--push' in sys.argv:
        out = a[3]
        run(os.path.join(ROOT, 'tools', 'drive', 'drive.sh'), 'push', f'BFM/{a[0]}/stage',
            os.path.join(out, 'master.wav'), os.path.join(out, 'words.json'))
