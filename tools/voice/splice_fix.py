"""Splice re-enhanced clips into an enhanced take (PLAYBOOK §5f, 2026-11-21 method as a tool, 2026-12-18).

Each repair is a clip re-enhanced from the raw take over the window [a, b] seconds. The cut points are the quietest
40 ms inside the first and the last 1.5 s of the window (a pause between words), so no word is cut; the repair's
level is matched to the take around it (RMS over the replaced span); 15 ms crossfades; the length never changes.

Usage: python3 tools/voice/splice_fix.py <enhanced.wav> <out.wav> <a>:<clip.wav> [<a>:<clip.wav> ...]
"""
import sys
import numpy as np
import soundfile as sf


def quietest(x, sr, lo, hi, win=0.04):
    n = int(win * sr); best, at = None, lo
    for s in range(lo, max(lo + 1, hi - n), n // 4):
        e = float(np.sqrt(np.mean(x[s:s + n] ** 2) + 1e-12))
        if best is None or e < best:
            best, at = e, s + n // 2
    return at


def main(src, dst, *fixes):
    take, sr = sf.read(src, dtype="float32")
    mono = take if take.ndim == 1 else take.mean(axis=1)
    fade = int(0.015 * sr)
    for spec in fixes:
        a, path = spec.split(":", 1)
        clip, csr = sf.read(path, dtype="float32")
        assert csr == sr, f"{path}: {csr} Hz, take is {sr} Hz"
        if clip.ndim > 1 and take.ndim == 1:
            clip = clip.mean(axis=1)
        a0 = int(round(float(a) * sr)); n = len(clip)
        edge = min(int(1.5 * sr), n // 3)
        c0 = quietest(mono, sr, a0 + fade, a0 + edge)
        c1 = quietest(mono, sr, a0 + n - edge, a0 + n - fade)
        seg = clip[c0 - a0:c1 - a0].copy()
        old = take[c0:c1]
        g = np.sqrt(np.mean(old ** 2) + 1e-12) / np.sqrt(np.mean(seg ** 2) + 1e-12)
        seg *= g
        ramp = np.linspace(0, 1, fade, dtype=np.float32)
        if seg.ndim > 1:
            ramp = ramp[:, None]
        seg[:fade] = old[:fade] * (1 - ramp) + seg[:fade] * ramp
        seg[-fade:] = old[-fade:] * ramp[::-1] + seg[-fade:] * (1 - ramp[::-1])
        take[c0:c1] = seg
        print(f"{path}: spliced {c0 / sr:.2f}-{c1 / sr:.2f} s, gain {g:.2f}")
    sf.write(dst, take, sr, subtype="PCM_16")


if __name__ == "__main__":
    main(*sys.argv[1:])
