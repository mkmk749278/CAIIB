"""Preflight: every render check, run on a cheap proxy BEFORE the real 720p render (owner, 2026-12-13: "test
smoothness, overlaps and quality before render to optimise more").

  nohup python3 tools/video/preflight.py <COMP> [--step 2] [--keep] > .cache/preflight/<COMP>.log 2>&1 &

Speed on a 4-core session: about 2 min of rendering per minute of lesson for the proxy (10 fps, quarter size) plus
the layer stills; run it detached (nohup) for a long lesson. Defaults: proxy every 3rd frame, layer frames every 2 s.

1. proxy render (tools/video/proxy_render.mjs): quarter size, 15 fps, with sound; a few minutes on the session CPU
2. smooth_audit.py on the proxy: dead silence, hard cuts, frozen screen
3. sentence_sync.py on the proxy: the picture moves when a new sentence starts; no long static picture under the voice
4. layer frames (overlap_check.mjs, one every STEP s) → overlap_check.py (text over text), card_overlap.py (a card
   arriving on top of one leaving), layout_check.py (clipped, crowded, empty, caption height, pacing)
Writes .cache/preflight/<COMP>/report.md: a pass / fail per check and every failing moment with the words being
spoken, ready to paste to Gemini as a fix list. Exit 1 if any check fails. Only then render the 720p cut.
"""
import os
import pathlib
import subprocess
import sys
import time

ROOT = pathlib.Path(__file__).resolve().parents[2]
VID = ROOT / "video"
BROWSER = "/opt/pw-browsers/chromium"


def tl_path(comp):
    return VID / f"src/{comp.lower()}_lines.json"


def run(name, cmd, cwd=ROOT, timeout=7200):
    t0 = time.time()
    env = dict(os.environ, BROWSER=BROWSER)
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=timeout, env=env)
    out = (r.stdout + ("\n" + r.stderr if r.returncode not in (0, 1) else "")).strip()
    print(f"  {name}: {'PASS' if r.returncode == 0 else 'FAIL' if r.returncode == 1 else 'ERROR'} ({time.time() - t0:.0f} s)",
          flush=True)
    return r.returncode, out


def main(argv):
    comp = argv[0]
    step = argv[argv.index("--step") + 1] if "--step" in argv else "2"
    out = ROOT / f".cache/preflight/{comp}"
    out.mkdir(parents=True, exist_ok=True)
    tl = str(tl_path(comp))
    proxy = out / "proxy.mp4"
    frames = out / "layers"
    print(f"preflight {comp}", flush=True)
    results = []
    if "--keep" not in argv or not proxy.exists():
        rc, log = run("proxy render", ["node", str(ROOT / "tools/video/proxy_render.mjs"), comp, str(proxy), "0.25", "3"], cwd=VID)
        if rc:
            print(log[-3000:])
            return 2
    results.append(("Smoothness (silence, hard cuts, frozen screen)",
                    *run("smooth_audit", [sys.executable, "tools/video/smooth_audit.py", str(proxy), tl])))
    results.append(("Picture follows the voice (sentence sync)",
                    *run("sentence_sync", [sys.executable, "tools/video/sentence_sync.py", str(proxy), tl])))
    if "--keep" not in argv or not frames.exists():
        rc, log = run("layer frames", ["node", str(ROOT / "tools/video/overlap_check.mjs"), comp, str(frames), step],
                      cwd=VID)
        if rc:
            print(log[-3000:])
            return 2
    results.append(("Text over text (scene / notes / caption)",
                    *run("overlap_check", [sys.executable, "tools/video/overlap_check.py", str(frames), tl])))
    cards = out / "cards"  # card_overlap needs the scene layer every 0.5 s: at 2 s a normal crossfade looks like an overlap
    if "--keep" not in argv or not cards.exists():
        rc, log = run("scene frames 0.5 s", ["node", str(ROOT / "tools/video/overlap_check.mjs"), comp, str(cards), "0.5",
                                            "scene"], cwd=VID)
        if rc:
            print(log[-3000:])
            return 2
    results.append(("Card arriving on a card leaving",
                    *run("card_overlap", [sys.executable, "tools/video/card_overlap.py", str(cards), tl, "0.5"])))
    results.append(("Layout and pacing (clipped, crowded, empty, caption)",
                    *run("layout_check", [sys.executable, "tools/video/layout_check.py", str(frames), tl, step])))
    md = [f"# Preflight · {comp}", "",
          f"Proxy `{proxy.relative_to(ROOT)}` · layer frames every {step} s · timeline `{pathlib.Path(tl).relative_to(ROOT)}`", "",
          "| Check | Result |", "|---|---|"]
    md += [f"| {n} | {'PASS' if rc == 0 else 'FAIL' if rc == 1 else 'ERROR'} |" for n, rc, _ in results]
    for n, rc, log in results:
        md += ["", f"## {n}", "", "```", log[-6000:] or "(no output)", "```"]
    (out / "report.md").write_text("\n".join(md) + "\n")
    bad = [n for n, rc, _ in results if rc]
    print(f"report: {(out / 'report.md').relative_to(ROOT)} · {'all checks pass' if not bad else str(len(bad)) + ' failing'}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
