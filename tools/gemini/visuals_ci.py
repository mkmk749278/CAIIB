#!/usr/bin/env python3
"""The Gemini visuals loop, run by GitHub Actions instead of a Claude session (owner, 2026-12-15: "proceed with the best
setup; that should save usage, but not lose quality; where Gemini can do better, give work to Gemini").

.github/workflows/visuals-check.yml runs this when the phone worker comments `[GEMINI-RESULT] … visuals` on the PR:

  python3 tools/gemini/visuals_ci.py gate <ID>                 pull Gemini's newest code, gate it, stills sheet;
                                                               writes ok / round / lines / name to $GITHUB_OUTPUT;
                                                               on a gate failure: fix list + pack + request to Drive
  python3 tools/gemini/visuals_ci.py report <ID> <round> <name> --pr N
                                                               after the render: every check (sync, smoothness, sizes,
                                                               5-layer zone and layout check), 12-frame sheet, watch
                                                               parts, fix list → Drive pack + handoff request;
                                                               prints the PR comment (summary.md)

Gemini sees its own stills (`<ID>_stills.jpg`) and the cut, judges it as a viewer and fixes it; the machine checks are
measured here; Claude only sends the wake-up email and does the final quality gate (facts on screen, no answer before
its pause) before the cut goes to the owner.
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools/gemini"))
import visuals_round as vr  # noqa: E402

DRIVE = str(ROOT / "tools/drive/drive.sh")


def sh(*a, check=True, **k):
    return vr.sh(*a, check=check, **k)


def out(**kv):
    with open(os.environ.get("GITHUB_OUTPUT", "/dev/null"), "a") as f:
        for k, v in kv.items():
            f.write(f"{k}={v}\n")


def next_round(lid):
    ls = sh(DRIVE, "ls", f"BFM/{lid}/renders", check=False).stdout
    rs = [int(m) for m in re.findall(r"\br(\d+)_\d+p", ls)]
    return max(rs, default=0) + 1


def stills_sheet(lid):
    from PIL import Image
    fs = sorted((ROOT / f".cache/visuals_check/{lid}").glob("*.jpg")) + sorted((ROOT / f".cache/visuals_check/{lid}").glob("*.png"))
    if not fs:
        return
    ims = [Image.open(f).convert("RGB").resize((640, 360)) for f in fs]
    sheet = Image.new("RGB", (4 * 640, ((len(ims) + 3) // 4) * 360))
    for i, im in enumerate(ims):
        sheet.paste(im, ((i % 4) * 640, (i // 4) * 360))
    sheet.save(ROOT / f".cache/{lid}_stills.jpg", quality=85)


def gate(lid, pr, committed=False):
    if committed:  # Claude fixed the file after Gemini: gate the committed code, not Gemini's Drive copy
        d = ROOT / f".cache/gemini_in/{lid}"
        d.mkdir(parents=True, exist_ok=True)
        (d / f"{lid}_visuals.txt").write_text((ROOT / f"video/src/{lid}.tsx").read_text())
    else:
        sh("python3", "tools/gemini/pull_inbox.py", lid)
    g = sh("python3", "tools/gemini/visuals_gate.py", lid, "--stills", check=False, timeout=1800)
    print(g.stdout, g.stderr[-2000:])
    rnd = next_round(lid)
    stills_sheet(lid)
    has_mix = "mix.flac" in sh(DRIVE, "ls", f"BFM/{lid}/flow", check=False).stdout
    lines = f"BFM/{lid}/flow" if has_mix else f"BFM/{lid}/voice_text"
    name = f"r{rnd}_720p.mp4" if has_mix else f"r{rnd}_720p_silent.mp4"
    ok = g.returncode == 0
    out(ok=str(ok).lower(), round=rnd, lines=lines, name=name)
    if not ok:
        fl = vr.fixlist(lid, rnd - 1, "", "", "", g.stdout, [])
        (ROOT / f".cache/{lid}_fixlist.md").write_text(fl)
        sh("python3", "tools/gemini/make_visuals_pack.py", lid, "--push")
        sh("python3", "tools/gemini/handoff.py", "visuals", lid, f"r{rnd}", "--pr", str(pr))
        (ROOT / "summary.md").write_text(
            f"**{lid} visuals: gate FAILED** (no render). Fix list for Gemini is in Drive `_gemini/visuals/`.\n\n"
            f"```\n{g.stdout[-2500:]}\n```\n\nClaude: send `[GEMINI-HANDOFF] CAIIB {lid} r{rnd} visuals-fix`.\n")


def layers(lid, o):
    fr = o / "layers"
    subprocess.run(["node", str(ROOT / "tools/video/overlap_check.mjs"), lid, str(fr), "2",
                    "header,notes,scene,dock,caption"], cwd=ROOT / "video", capture_output=True, text=True, timeout=7200)
    return sh("python3", "tools/video/layout_check.py", str(fr), f"video/src/{lid.lower()}_lines.json", "2",
              check=False).stdout


def report(lid, rnd, name, pr):
    o = ROOT / f".cache/visuals_round/{lid}_r{rnd}"
    o.mkdir(parents=True, exist_ok=True)
    env = {**os.environ, "GDRIVE_INCLUDE": name}
    subprocess.run([DRIVE, "pull", f"BFM/{lid}/renders", str(o)], cwd=ROOT, env=env, check=True)
    mp4 = o / name
    link = sh(DRIVE, "link", f"BFM/{lid}/renders/{name}").stdout.split()[-1]
    sync, smooth = vr.checks(lid, mp4, o)
    vr.look(lid, mp4, o)
    parts = vr.watch_parts(lid, rnd, mp4, o)
    lay = layers(lid, o)
    fl = vr.fixlist(lid, rnd, link, sync, smooth, None, parts)
    miss = int(re.search(r"did not move within 1\.5 s: \*\*(\d+)", fl).group(1))
    still = int(re.search(r"unchanged picture: \*\*(\d+)", fl).group(1))
    lay_bad = sum(int(n) for n in re.findall(r"^\s+(?:clipped|crowded|empty|caption|zone): (\d+)", lay, re.M))
    def num(pat):
        m = re.search(pat, smooth)
        return int(m.group(1)) if m else 99
    # a silent review cut is all "silence", so only hard cuts, frozen screens and sizes count here
    smooth_ok = (num(r"hard cuts[^:]*: (\d+)") == 0 and num(r"frozen > 4 s: (\d+)") == 0
                 and "0 sizes under 48 px, 0 handwriting" in smooth)
    clean = miss < 30 and still == 0 and lay_bad == 0 and smooth_ok
    extra = ["", "## 2b. Layer check (5 layers rendered apart, every 2 s): zones, clipping, crowding, empty stage",
             "```", lay.strip(), "```", "",
             "## Your own frames", f"`{lid}_look.png` (12 frames of this cut) and `{lid}_stills.jpg` (your code at the "
             "gate) are in this folder: look at them before you fix anything.", ""]
    verdict = ("**All machine checks are clean.** Watch it once in full motion as a viewer; if nothing a viewer would "
               "notice is left, say **PASS**." if clean else
               "**Machine checks not clean yet**: fix every point below, then watch it as a viewer.")
    fl = fl.replace("## 1. Watch the cut first", verdict + "\n\n## 1. Watch the cut first", 1)
    fl = fl.replace("## 3. Report", "\n".join(extra) + "\n## 3. Report", 1)
    (ROOT / f".cache/{lid}_fixlist.md").write_text(fl)
    import shutil
    shutil.copy(o / "look.png", ROOT / f".cache/{lid}_look.png")
    sh("python3", "tools/gemini/make_visuals_pack.py", lid, "--push")
    sh("python3", "tools/gemini/handoff.py", "visuals", lid, f"r{rnd + 1}", "--pr", str(pr))
    (ROOT / "summary.md").write_text(
        f"**{lid} r{rnd} checked by Actions** · cut: {link}\n\n"
        f"- no beat within 1.5 s: {miss} (target < 30) · still > 6 s: {still} (target 0)\n"
        f"- layer check faults: {lay_bad} · smoothness/sizes: {'clean' if smooth_ok else 'FAIL'}\n"
        f"- verdict: {'CLEAN, Gemini to watch and say PASS' if clean else 'fix list sent to the pack'}\n\n"
        f"Claude: send `[GEMINI-HANDOFF] CAIIB {lid} r{rnd + 1} visuals-fix`"
        f"{' (Gemini watches; if PASS, Claude does the final look)' if clean else ''}.\n")


def main(a):
    pr = a[a.index("--pr") + 1] if "--pr" in a else ""
    if a[0] == "gate":
        gate(a[1], pr, "--committed" in a)
    elif a[0] == "report":
        report(a[1], int(a[2]), a[3], pr)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
