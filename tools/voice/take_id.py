#!/usr/bin/env python3
"""take_id.py bfm <file> … : which class and part is this recording? (28 Dec 2026: takes come in as b1, b2 …, once with another class's words.)
Hears 14 s at the start and 14 s before the end of each take and finds the part of the subject whose words fit, so a wrong, old or cut take is seen before any enhancing.
"all" instead of bfm looks through every subject; another subject's class is then called ABM:A01 part 1.
Run `tools/voice/studio/build.py` first. OLD WORDS? = the start or the end does not fit today's text."""
import json, re, subprocess, sys, glob
import numpy as np
from faster_whisper import WhisperModel
# numbers are heard as figures and written in words: leave them out on both sides (28 Dec: C03 part 1 ends in a sum and looked like old words)
NUM = set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand point percent'.split())
W = lambda t: [w for w in re.findall(r'[a-z]+', t.lower().replace("'", '').replace('-', ' ')) if w not in NUM]
_m = None; _p = {}
def texts(s):
    if s not in _p:
        P = _p[s] = {}
        for f in glob.glob(f'.cache/voice_studio/text/{"*" if s == "all" else s}-*.json'):
            d = json.load(open(f)); d = d.get('classes', d); sub = re.search(r'/(\w+)-\w+\.json$', f)[1]; pre = '' if s != 'all' or sub == 'bfm' else sub.upper() + ':'
            for c, parts in d.items():
                for i, t in enumerate(parts, 1):
                    w = W(t if isinstance(t, str) else str(t)); P[f'{pre}{c} part {i}'] = (w[:70], w[-70:])
    return _p[s]
def hear(f, a):
    global _m; _m = _m or WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4)
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', '14', '-i', f, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], check=True, capture_output=True).stdout
    return W(' '.join(x.text for x in _m.transcribe(np.frombuffer(r, np.int16).astype('float32') / 32768, language='en', beam_size=2)[0]))
def fit(h, w):  # share of the heard word pairs that stand in the text
    g = set(zip(w, w[1:])); q = list(zip(h, h[1:])); return sum(x in g for x in q) / max(1, len(q))
def length(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
def which(s, f):  # (class and part, fit of the start, fit of the end, what was heard)
    P = texts(s); a, z = hear(f, 0), hear(f, max(0, length(f) - 14))
    k = max(P, key=lambda k: fit(a, P[k][0]) + fit(z, P[k][1]))
    return k, fit(a, P[k][0]), fit(z, P[k][1]), ' '.join(a[:12]) + ' … ' + ' '.join(z[-10:])
if __name__ == '__main__':
    for f in sys.argv[2:]:
        k, x, y, text = which(sys.argv[1], f); n = length(f)
        print(f'{f} | {int(n//60)}:{int(n%60):02d} | {k} | start {x:.0%} end {y:.0%}' + ('' if min(x, y) >= .5 else '  <<< OLD WORDS OR CUT?  heard: ' + text), flush=True)
