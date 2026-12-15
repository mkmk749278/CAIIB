"""Layout and pacing check (preflight; PLAYBOOK §5e). Reads the per-layer frames written by overlap_check.mjs
(scene, notes, caption on white, one frame every STEP seconds) and lists, with the time and the words being spoken:
  clipped     ink touching the frame edge in the scene or notes layer (text or a drawing cut off)
  crowded     the scene layer is covered with ink above a limit for 3 s or more (a wall of text)
  empty       the voice speaks for 5 s or more over an almost empty scene (nothing to look at)
  caption     the caption box taller than two lines
  zone        (lessons on the 5-zone contract, i.e. frames with a dock layer) ink of a layer outside its band:
              header 0-80, notes 80-180, scene 180-794, dock 794-930, caption 930-1080 (1080 frame; 2026-12-15)
and a pacing summary per minute: how often the scene changes, the longest still stretch under a speaking voice, and
the busiest moment (many places changing at once). Pacing numbers are a guide for the reviewer; the four checks fail.
Usage: python3 tools/video/layout_check.py <frames_dir> <timeline.json> [step_seconds=1]
"""
import glob
import json
import os
import sys

import numpy as np

d, tl = sys.argv[1], sys.argv[2]
step = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
T = json.load(open(tl))
fps = T["fps"]
words = [((l["start"] + f) / fps, w) for l in T["lines"] for w, f in l["words"]]
spoken = np.array([t for t, _ in words])


def said(t, span=1.5):
    return " ".join(w for x, w in words if t - span <= x <= t + span)[:90]


def speaking(t):
    return bool(len(spoken)) and bool(np.any(np.abs(spoken - t) < 0.8))


def load(layer):
    from PIL import Image
    fs = sorted(glob.glob(os.path.join(d, f"{layer}_*.png")))
    if not fs:
        return None, None
    im = [np.asarray(Image.open(f).convert("L"), dtype=np.uint8) for f in fs]
    return im, (im[0].shape[1], im[0].shape[0])


def inked(fr, thr):
    """Ink = dark marks on a white layer, or anything 40+ levels off the page colour on a dark one (themes 5 / 7)."""
    bg = int(np.bincount(fr.ravel(), minlength=256).argmax())
    return (fr < thr) if bg > 200 else (np.abs(fr.astype(np.int16) - bg) > 40)


def mmss(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


scene, (W, H) = load("scene")
notes, _ = load("notes")
cap, _ = load("caption")
fails = {"clipped": [], "crowded": [], "empty": [], "caption": [], "zone": []}
BANDS = {"header": (0, 80), "notes": (80, 180), "scene": (180, 794), "dock": (794, 930), "caption": (930, 1080)}
zoned = {k: load(k)[0] for k in BANDS} if glob.glob(os.path.join(d, "dock_*.png")) else {}
pad = max(2, W // 160)
ink_frac, changes = [], []
for i, s in enumerate(scene):
    t = i * step
    sink = inked(s, 120)
    if notes:
        sink = sink | inked(notes[i], 150)  # what the eye sees above the caption: scene and handwritten notes together
    ink_frac.append(sink[: int(H * 0.84)].mean())  # caption strip excluded
    for name, layer in (("scene", inked(s, 120)), ("notes", inked(notes[i], 150) if notes else None)):
        if layer is None:
            continue
        edge = layer[:pad].sum() + layer[-pad:].sum() + layer[:, :pad].sum() + layer[:, -pad:].sum()
        if edge > 6:
            fails["clipped"].append((t, f"{name} ink at the frame edge ({edge} px)"))
    if cap is not None:
        rows = np.where(inked(cap[i], 150).any(axis=1))[0]
        if len(rows) and rows[-1] - rows[0] > H * 0.16:
            fails["caption"].append((t, f"caption {100 * (rows[-1] - rows[0]) / H:.0f}% of the height"))
    for name, frames in zoned.items():
        if not frames or i >= len(frames):
            continue
        lo, hi = (round(v * H / 1080) for v in BANDS[name])
        ink = inked(frames[i], 150)
        tol = max(1, H // 270)  # one proxy pixel of anti-aliasing
        out = ink[: max(0, lo - tol)].sum() + ink[min(H, hi + tol):].sum()
        if out > 4:
            rows = np.where(ink.any(axis=1))[0]
            fails["zone"].append((t, f"{name} ink outside its band y {BANDS[name][0]}-{BANDS[name][1]} "
                                     f"(drawn y {rows[0] * 1080 // H}-{rows[-1] * 1080 // H})"))
    if i:
        prev = inked(scene[i - 1], 120) | (inked(notes[i - 1], 150) if notes else False)
        changes.append((prev != sink).mean())

ink_frac = np.array(ink_frac)


def runs(mask, min_len):
    out, start = [], None
    for i, m in enumerate(list(mask) + [False]):
        if m and start is None:
            start = i
        elif not m and start is not None:
            if (i - start) * step >= min_len:
                out.append((start * step, (i - start) * step))
            start = None
    return out


for t, n in runs(ink_frac > 0.22, 3):
    fails["crowded"].append((t, f"{n:.0f} s with {100 * ink_frac[int(t / step):int((t + n) / step)].max():.0f}% of the scene inked"))
talk = np.array([speaking(i * step) for i in range(len(scene))])
for t, n in runs((ink_frac < 0.004) & talk, 5):
    fails["empty"].append((t, f"{n:.0f} s of voice over an almost empty scene"))

ch = np.array(changes)
moving = ch > 0.002
still = runs(~moving & talk[1:], 0)
longest = max(still, key=lambda r: r[1]) if still else (0, 0)
dur = len(scene) * step
per_min = moving.sum() / max(dur / 60, 1e-9) * step
busiest = int(np.argmax(ch)) if len(ch) else 0
print(f"layout check: {len(scene)} frames, {dur / 60:.1f} min")
print(f"  pacing: picture changes in {100 * moving.mean():.0f}% of seconds (~{per_min:.0f} changing seconds a minute); "
      f"longest still stretch under the voice {longest[1]:.0f} s at {mmss(longest[0])}; busiest moment {mmss((busiest + 1) * step)} "
      f"({100 * (ch[busiest] if len(ch) else 0):.1f}% of pixels changed)")
bad = 0
for k, v in fails.items():
    # one line per moment: merge neighbours
    merged, last = [], -9
    for t, msg in v:
        if t - last > step * 1.5:
            merged.append((t, msg))
        last = t
    print(f"  {k}: {len(merged)}")
    for t, msg in merged[:25]:
        print(f"    {mmss(t)}  {msg}  · \"{said(t)}\"")
    bad += len(merged)
sys.exit(1 if bad else 0)
