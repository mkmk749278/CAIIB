"""Card-on-card check (PLAYBOOK §5e; added 2026-12-07 after C07 v4, where a new card faded in on top of old ones):
reads the scene-layer frames written by overlap_check.mjs at a short step (0.5 s) and lists every moment where text that
is leaving and text that is arriving are both on screen in the same place.

Usage: python3 tools/video/card_overlap.py <frames_dir> <timeline.json> [step_seconds=0.5] [min_pixels=40]
For frames f0, f1, f2 (one step apart): leaving = ink in f0 and not in f2, arriving = ink in f2 and not in f0; at f1 the
leaving and arriving ink that is still drawn is widened by 3 px, and their overlap is counted. A clean crossfade in
another part of the page, or a card that fades out before the next fades in, scores near zero. At a 0.5 s step the
template's normal 0.6 s scene crossfade (XF = 18) also shows up when old and new content share a place; read the list
for moments of 1.5 s or more, and look at the frames.
"""
import glob, json, os, sys
import numpy as np
from PIL import Image

d, tl = sys.argv[1], sys.argv[2]
step = float(sys.argv[3]) if len(sys.argv) > 3 else 0.5
minpx = int(sys.argv[4]) if len(sys.argv) > 4 else 40
T = json.load(open(tl)); fps = T['fps']
words = [((l['start'] + f) / fps, w) for l in T['lines'] for w, f in l['words']]


def ink(p, thr=215):
    return np.asarray(Image.open(p).convert('L'), dtype=np.int16) < thr


def dilate(m, r=3):
    out = m.copy()
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            out |= np.roll(np.roll(m, dy, 0), dx, 1)
    return out


fs = sorted(glob.glob(os.path.join(d, 'scene_*.png')))
rows = []
for a, b, c in zip(fs, fs[1:], fs[2:]):
    f0, f1, f2 = ink(a), ink(b), ink(c)
    leave, arrive = f0 & ~f2, f2 & ~f0
    v = int((dilate(f1 & dilate(leave, 1)) & dilate(f1 & dilate(arrive, 1)) & ~(f0 & f2)).sum())
    if v >= minpx:
        t = int(b[-9:-4]) * step
        rows.append((t, v, ' '.join(w for s, w in words if t - 1 <= s <= t + 1)))
print(f'moments with card-on-card overlap (>= {minpx} px): {len(rows)}')
for t, v, said in rows:
    print(f'  {int(t // 60)}:{t % 60:04.1f}  {v:5d} px | {said[:70]}')
sys.exit(1 if rows else 0)
