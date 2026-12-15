#!/usr/bin/env python3
"""One visuals round, Gemini <-> GitHub, with Claude in the middle as carrier and quality checker (owner, 2026-12-13:
"make Gemini work as much as it can… after render tell Gemini to review the video as an audience and make the fixes
itself… be a middle man between Gemini and GitHub, also as quality checker; quality matters at last").

  python3 tools/gemini/visuals_round.py <ID> <round> --pr N [--no-pull]

1. pull Gemini's newest <ID>_visuals from Drive (skip with --no-pull for round 1's code already in the repo)
   (--no-pull also for Claude's own hand edits: never run visuals_gate.py after a hand edit, it rewrites
   video/src/<ID>.tsx from the inbox copy and the edit is lost)
2. gate (TypeScript, rules); a gate failure skips the render and goes straight back to Gemini
3. commit + push video/src/<ID>.tsx, render r<round>_720p on 18 GitHub runners, wait
4. pull the cut, run smooth_audit + sentence_sync, pull 12 frames for Claude's own look
5. write the fix list (render link, machine checks, the audience-review task) and push the pack + handoff request
6. print the [GEMINI-HANDOFF] email for the Gmail connector
Claude then looks at the frames (.cache/visuals_round/<ID>_r<round>/look.png) and adds its own points to the fix list
(re-push with tools/gemini/make_visuals_pack.py <ID> --push) before sending the email, or, when the checks are clean,
Gemini's last report said PASS and the cut looks right, sends the cut to the owner instead.
"""
import json, re, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REPO = "mkmk749278/CAIIB"
DRIVE = str(ROOT / "tools/drive/drive.sh")


def sh(*a, check=True, **k):
    r = subprocess.run(list(a), cwd=ROOT, capture_output=True, text=True, **k)
    if check and r.returncode:
        sys.exit(f"failed: {' '.join(a)}\n{r.stdout[-1500:]}\n{r.stderr[-1500:]}")
    return r


def render(lid, name):
    branch = sh("git", "rev-parse", "--abbrev-ref", "HEAD").stdout.strip()
    before = sh("gh", "api", f"repos/{REPO}/actions/workflows/render.yml/runs?per_page=1", "--jq",
                ".workflow_runs[0].id").stdout.strip()
    sh("gh", "api", "-X", "POST", f"repos/{REPO}/actions/workflows/render.yml/dispatches", "-f", f"ref={branch}",
       "-f", f"inputs[comp]={lid}", "-f", f"inputs[video]={lid}", "-f", f"inputs[lines]=BFM/{lid}/flow",
       "-f", f"inputs[audio_dir]=audio/{lid.lower()}", "-f", "inputs[scale]=2/3", "-f", "inputs[runners]=18",
       "-f", f"inputs[name]={name}")
    run = before
    while run == before:
        time.sleep(10)
        run = sh("gh", "api", f"repos/{REPO}/actions/workflows/render.yml/runs?per_page=1", "--jq",
                 ".workflow_runs[0].id").stdout.strip()
    print(f"render run {run} started", flush=True)
    while True:
        time.sleep(30)
        s = sh("gh", "api", f"repos/{REPO}/actions/runs/{run}", "--jq", '.status+" "+(.conclusion//"")').stdout.strip()
        if s.startswith("completed"):
            return s.endswith("success"), run


def checks(lid, mp4, out):
    tl = f"video/src/{lid.lower()}_lines.json"
    sync = sh("python3", "tools/video/sentence_sync.py", str(mp4), tl, check=False, timeout=2400).stdout
    smooth = sh("python3", "tools/video/smooth_audit.py", str(mp4), tl, check=False, timeout=2400).stdout
    # phone legibility (2026-12-13): literal sizes under 48 px / handwriting under 80 px count as a failure
    smooth += "\n" + sh("python3", "tools/gemini/size_check.py", lid, check=False).stdout
    (out / "sync.txt").write_text(sync)
    (out / "smooth.txt").write_text(smooth)
    return sync, smooth


def look(lid, mp4, out):
    dur = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)).stdout)
    fr = []
    for i in range(12):
        t = dur * (i + 0.5) / 12
        f = out / f"f{i:02d}.png"
        sh("ffmpeg", "-v", "error", "-y", "-ss", f"{t:.1f}", "-i", str(mp4), "-frames:v", "1", "-vf", "scale=640:-1", str(f))
        fr.append(f)
    from PIL import Image
    sheet = Image.new("RGB", (1920, 1440), "white")
    for i, f in enumerate(fr):
        sheet.paste(Image.open(f), ((i % 3) * 640, (i // 3) * 360))
    sheet.save(out / "look.png")


def watch_parts(lid, rnd, mp4, out):
    """Gemini's sandbox downloads at most 10 MB a file (2026-12-13): cut 3-minute 720p parts, each under 10 MB."""
    w = out / "watch"
    w.mkdir(exist_ok=True)
    # one ffmpeg per 3-minute part: Remotion's bundled ffmpeg (used on the runners) has no segment muxer
    dur = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)).stdout)
    for i in range(int(dur // 180) + (1 if dur % 180 > 1 else 0)):
        sh("ffmpeg", "-v", "error", "-y", "-ss", str(i * 180), "-t", "180", "-i", str(mp4), "-vf", "scale=-2:720,fps=15",
           "-c:v", "libx264", "-crf", "26", "-preset", "veryfast", "-maxrate", "700k", "-bufsize", "1400k",
           "-c:a", "aac", "-b:a", "48k", "-ac", "1", str(w / f"r{rnd}_part{i:02d}.mp4"), timeout=1800)
    folder = f"BFM/{lid}/renders/r{rnd}_watch"
    links = []
    for f in sorted(w.glob("*.mp4")):
        mb = f.stat().st_size / 1e6
        u = sh(DRIVE, "push", folder, str(f)).stdout.split()[-1]
        links.append(f"- {f.name} ({mb:.1f} MB, from {int(f.stem[-2:]) * 3}:00): {u}")
    return links


def fixlist(lid, rnd, link, sync, smooth, gate_fail=None, parts=()):
    d = json.loads((ROOT / f"video/src/{lid.lower()}_lines.json").read_text())
    L = d["lines"]

    def line_at(sec):
        f = sec * 30
        for l in L:
            if l["start"] <= f < l["start"] + l["dur"] + (l.get("hold") or 0):
                return l["id"]
        return "?"

    o = [f"# {lid} fix list · round {rnd + 1} (from Claude, after the checks on r{rnd})", ""]
    if gate_fail:
        o += ["## Your last file did not pass the gate (no render was made). Fix these first:", "", gate_fail, ""]
    else:
        miss = [x for x in sync.splitlines() if re.match(r"\s+\d+:\d\d\.\d N", x)]
        stat = []
        for x in sync.splitlines():
            m = re.match(r"\s+(\d+):(\d\d\.\d) to (\d+):(\d\d\.\d)$", x)
            if m:
                a = int(m.group(1)) * 60 + float(m.group(2))
                stat.append(f"{m.group(1)}:{m.group(2)}–{m.group(3)}:{m.group(4)} ({line_at(a)})")
        o += [f"## 1. Watch the cut first, as an audience (your main job this round)",
              f"r{rnd} full cut (too big for your sandbox): {link}",
              "Watch-copies, 3 minutes each, every one under 10 MB, so you can download them all:", *parts, "",
              "Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening",
              "(then step frame by frame through any moment that looks off). Note every moment (time + what",
              "you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the",
              "words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an",
              "answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or",
              "spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.",
              "Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.", "",
              "## 2. Machine checks on r" + str(rnd),
              f"- sentences where the picture did not move within 1.5 s: **{len(miss)}** (target under 30)",
              f"- stretches over 6 s of voice with an unchanged picture: **{len(stat)}** (target 0)",
              "- smoothness: " + " | ".join(l.strip() for l in smooth.splitlines() if l.strip()), "",
              "Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);",
              "never an empty board under a question; list items appear one by one as spoken. Never change the timeline,",
              "words, facts, numbers or caption text. Crossfades only.", ""]
        by = {}
        for x in miss:
            m = re.match(r"\s+(\d+):(\d\d\.\d) (\S+)\s+change [\d.]+ \| (.*)", x)
            if m:
                by.setdefault(m.group(3), []).append(f"{m.group(1)}:{m.group(2)} \"{m.group(4).strip()}…\"")
        if by:
            o += ["### Sentences with no beat, by line", ""] + [f"- **{k}**: " + "; ".join(v) for k, v in by.items()] + [""]
        if stat:
            o += ["### Still stretches over 6 s", ""] + ["- " + s for s in stat] + [""]
    o += ["## 3. Report",
          f"Save the whole file as `_inbox/gemini/{lid}/{lid}_visuals` and a short `{lid}_visuals_report`: what you saw",
          "as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,",
          "found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says."]
    return "\n".join(o) + "\n"


def main(a):
    lid, rnd = a[0], int(a[1].lstrip("r"))
    pr = a[a.index("--pr") + 1]
    out = ROOT / f".cache/visuals_round/{lid}_r{rnd}"
    out.mkdir(parents=True, exist_ok=True)
    gate_fail = None
    if "--no-pull" not in a:
        sh("python3", "tools/gemini/pull_inbox.py", lid)
        g = sh("python3", "tools/gemini/visuals_gate.py", lid, check=False, timeout=900)
        print(g.stdout)
        if g.returncode:
            gate_fail = g.stdout
    link, sync, smooth, parts = "", "", "", []
    if not gate_fail:
        sh("git", "add", f"video/src/{lid}.tsx")
        if sh("git", "diff", "--cached", "--quiet", check=False).returncode:
            sh("git", "commit", "-qm", f"{lid} visuals r{rnd} (Gemini)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>")
        sh("git", "push", "-q")
        ok, run = render(lid, f"r{rnd}_720p.mp4")
        if not ok:
            sys.exit(f"render run {run} failed: read its log (gh api repos/{REPO}/actions/runs/{run}/jobs)")
        r = subprocess.run([DRIVE, "pull", f"BFM/{lid}/renders", str(out)], cwd=ROOT, capture_output=True, text=True,
                           env={**__import__("os").environ, "GDRIVE_INCLUDE": f"r{rnd}_720p.mp4"})
        mp4 = out / f"r{rnd}_720p.mp4"
        if not mp4.exists():
            sys.exit(f"cut not in Drive: {r.stderr[-500:]}")
        link = sh(DRIVE, "link", f"BFM/{lid}/renders/r{rnd}_720p.mp4").stdout.split()[-1]
        sync, smooth = checks(lid, mp4, out)
        look(lid, mp4, out)
        parts = watch_parts(lid, rnd, mp4, out)
    fl = fixlist(lid, rnd, link, sync, smooth, gate_fail, parts)
    (ROOT / f".cache/{lid}_fixlist.md").write_text(fl)
    (out / "fixlist.md").write_text(fl)
    print(f"\ncut: {link}\nsync: {sync.splitlines()[0] if sync else '-'}\nsmooth: {smooth.splitlines()[-1] if smooth else '-'}")
    print(f"look: {out / 'look.png'}\nfix list: .cache/{lid}_fixlist.md")
    print("\nNext: look at look.png, add your own points to the fix list, then:\n"
          f"  python3 tools/gemini/make_visuals_pack.py {lid} --push && "
          f"python3 tools/gemini/handoff.py visuals {lid} r{rnd + 1} --pr {pr}   (and send the printed email)")


if __name__ == "__main__":
    main(sys.argv[1:])
