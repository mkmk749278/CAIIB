#!/usr/bin/env python3
"""take_id.py bfm <file> … : which class and part is this recording? (28 Dec 2026: takes come in as b1, b2 …, once with another class's words.)
Hears 14 s at the start and 14 s before the end of each take and finds the part of the subject whose words fit, so a wrong, old or cut take is seen before any enhancing.
Run `tools/voice/studio/build.py` first. OLD WORDS? = the start or the end does not fit today's text."""
import json, re, subprocess, sys, glob
import numpy as np
from faster_whisper import WhisperModel
s, files = sys.argv[1], sys.argv[2:]
W = lambda t: re.findall(r'[a-z]+', t.lower().replace("'", '').replace('-', ' '))
P = {}
for f in glob.glob(f'.cache/voice_studio/text/{s}-*.json'):
    d = json.load(open(f)); d = d.get('classes', d)
    for c, parts in d.items():
        for i, t in enumerate(parts, 1):
            w = W(t if isinstance(t, str) else str(t)); P[f'{c} part {i}'] = (w[:70], w[-70:])
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4)
def hear(f, a):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', '14', '-i', f, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], check=True, capture_output=True).stdout
    return W(' '.join(x.text for x in m.transcribe(np.frombuffer(r, np.int16).astype('float32') / 32768, language='en', beam_size=2)[0]))
def fit(h, w):  # share of the heard word pairs that stand in the text
    g = set(zip(w, w[1:])); q = list(zip(h, h[1:])); return sum(x in g for x in q) / max(1, len(q))
for f in files:
    n = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
    a, z = hear(f, 0), hear(f, max(0, n - 14))
    k = max(P, key=lambda k: fit(a, P[k][0]) + fit(z, P[k][1])); x, y = fit(a, P[k][0]), fit(z, P[k][1])
    print(f'{f} | {int(n//60)}:{int(n%60):02d} | {k} | start {x:.0%} end {y:.0%}' + ('' if min(x, y) >= .5 else '  <<< OLD WORDS OR CUT?  heard: ' + ' '.join(a[:12]) + ' … ' + ' '.join(z[-10:])), flush=True)
