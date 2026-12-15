#!/usr/bin/env python3
"""Build the Gemini visuals pack for one lesson and (with --push) upload it to Drive `_gemini/visuals/`.

The owner opens the Gemini app (Android) and says: "Read VISUALS_START_HERE.md in my Drive folder CAIIB/_gemini/visuals
and do it for lesson C07". Gemini writes video/src/C07.tsx into Drive `_inbox/gemini/C07/C07_visuals`; Claude pulls it
with tools/gemini/pull_inbox.py C07 and checks it with tools/gemini/visuals_gate.py C07.

  python3 tools/gemini/make_visuals_pack.py C07 [--push]
"""
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / ".cache/gemini_visuals"


# composition id -> lesson folder, where a new edition gets its own composition (A00 = old v3 build, kept as the example)
FOLDER = {"A00c": "A00", "A01": "A1"}


def lesson_dir(lid):
    for p in (ROOT / "course/bfm").glob("*/*/script_class.md"):
        if p.parent.name == FOLDER.get(lid, lid):
            return p.parent
    raise SystemExit(f"no lesson folder for {lid}")


def main(lid, push):
    d = lesson_dir(lid)
    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir(parents=True)
    skill = (ROOT / "tools/gemini/skills/caiib-lesson-visuals/SKILL.md").read_text()
    skill = re.sub(r"^---.*?---\n", "", skill, flags=re.S).strip()
    head = f"""# VISUALS START HERE · Gemini task for the CAIIB BFM course

The owner gives you one line: "Read VISUALS_START_HERE.md and do it for lesson {lid}". Treat it as a **task to finish
on your own**, start to end. Don't ask questions on the way: where you must choose, pick the safest option and note it
in the report. This is a **coding** task: use your strongest model (Gemini 4 Neon or the best you have).

## Your files (this Drive folder, `CAIIB/_gemini/visuals/`)
{lid}_script_class.md · {lid}_lines.json.txt · {lid}_map_nodes.md · example_A00.txt · kit_flow.txt · kit_look.txt ·
kit_forex.txt · kit_mindmap.txt · kit_classroom.txt · parts.txt · theme.txt. Read **all** of them before writing.

## The task
**Fix round?** If `{lid}_current_code.txt` is in this folder, it is the checked file from the repo, with Claude's
own fixes in it: start from it, not from your earlier doc, and change only what the fix list `{lid}_fixlist.md` asks.

Write `video/src/{lid}.tsx` by THE RULEBOOK below, run its self-check, fix every No, save as it says, and report.
The file is long (expect 700–1,200 lines). Write all of it; never leave "…" or "add the rest here".

---

# THE RULEBOOK

"""
    (OUT / "VISUALS_START_HERE.md").write_text(head + skill + "\n")
    shutil.copy(d / "script_class.md", OUT / f"{lid}_script_class.md")
    shutil.copy(d / "map_nodes.md", OUT / f"{lid}_map_nodes.md")
    shutil.copy(ROOT / f"video/src/{lid.lower()}_lines.json", OUT / f"{lid}_lines.json.txt")
    for src, name in [("video/src/A00.tsx", "example_A00.txt"), ("video/src/kit/flow.tsx", "kit_flow.txt"),
                      ("video/src/kit/look.tsx", "kit_look.txt"), ("video/src/kit/forex.tsx", "kit_forex.txt"),
                      ("video/src/kit/mindmap.tsx", "kit_mindmap.txt"),
                      ("video/src/kit/classroom.tsx", "kit_classroom.txt"), ("video/src/parts.tsx", "parts.txt"),
                      ("video/src/theme.ts", "theme.txt"),
                      ("video/src/ThemeSample.tsx", "ThemeSample_reference.txt"),
                      ("research/pedagogy/visuals_research.md", "visuals_research.md")]:
        shutil.copy(ROOT / src, OUT / name)
    cur = ROOT / f"video/src/{lid}.tsx"
    if cur.exists():  # a fix round: Gemini must start from the repo's checked file, which carries Claude's own fixes
        shutil.copy(cur, OUT / f"{lid}_current_code.txt")
    fix = ROOT / f".cache/{lid}_fixlist.md"  # written by Claude from the checks on the last render
    if fix.exists():
        shutil.copy(fix, OUT / f"{lid}_fixlist.md")
    for img in (f"{lid}_stills.jpg", f"{lid}_look.png"):  # Gemini's own frames (visuals_ci.py, 2026-12-15)
        if (ROOT / ".cache" / img).exists():
            shutil.copy(ROOT / ".cache" / img, OUT / img)
    print(f"pack: {OUT.relative_to(ROOT)} ({len(list(OUT.iterdir()))} files)")
    if push:
        r = subprocess.run([str(ROOT / "tools/drive/drive.sh"), "sync", "_gemini/visuals", str(OUT)],
                           capture_output=True, text=True)
        print(r.stdout[-500:], r.stderr[-500:])


if __name__ == "__main__":
    main(sys.argv[1], "--push" in sys.argv)
