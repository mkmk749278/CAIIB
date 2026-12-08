#!/usr/bin/env python3
"""Spoken text only, for the listener review (owner, 2026-12-08).

Usage:  python3 tools/voice/narration_text.py <lesson id> [<lesson id> …] [--out DIR] [--prompt]
Reads course/bfm/<module>/<id>/voice_class.md (the exact ElevenLabs text: no cue sheet, no screen notes) and writes
<id>_narration.txt to DIR (default: the scratchpad-friendly ./.cache/narration/). With --prompt, the file starts with
the student prompt from course/spec/listener_review_prompt.md, so the owner pastes ONE file into a fresh chat.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
PROMPT = ROOT / "course" / "spec" / "listener_review_prompt.md"


def narration(lesson):
    hits = list((ROOT / "course" / "bfm").glob(f"*/{lesson}/voice_class.md"))
    if not hits:
        sys.exit(f"no voice_class.md for {lesson} (build it with tools/video/voice_blocks.py first)")
    md = hits[0].read_text(encoding="utf-8")
    parts = re.findall(r"^## part_\d+\.mp3[^\n]*\n.*?```\n(.*?)```", md, re.S | re.M)
    return "\n\n".join(p.strip() for p in parts)


def prompt_text():
    t = PROMPT.read_text(encoding="utf-8")
    m = re.search(r"```text\n(.*?)```", t, re.S)
    return m.group(1).strip() if m else t


def main(argv):
    out = pathlib.Path(argv[argv.index("--out") + 1]) if "--out" in argv else ROOT / ".cache" / "narration"
    with_prompt = "--prompt" in argv
    skip = {argv.index("--out") + 1} if "--out" in argv else set()
    ids = [a for i, a in enumerate(argv) if not a.startswith("--") and i not in skip]
    out.mkdir(parents=True, exist_ok=True)
    for lesson in ids:
        body = narration(lesson)
        head = prompt_text().replace("[LESSON]", lesson) + "\n\n" if with_prompt else ""
        f = out / f"{lesson}_narration.txt"
        f.write_text(f"{head}{lesson} narration, exactly as spoken:\n\n{body}\n", encoding="utf-8")
        print(f"{f}  ({len(body.split())} words)")


if __name__ == "__main__":
    main(sys.argv[1:])
