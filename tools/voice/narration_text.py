#!/usr/bin/env python3
"""Spoken text only, for the listener review (owner, 2026-12-08).

Usage:  python3 tools/voice/narration_text.py <lesson id> [<lesson id> …] [--out DIR] [--prompt]
Reads course/bfm/<module>/<id>/voice_class.md (the exact ElevenLabs text: no cue sheet, no screen notes) and writes
<id>_narration.txt to DIR (default: the scratchpad-friendly ./.cache/narration/). With --prompt, the file starts with
the student prompt from course/spec/listener_review_prompt.md, so the owner pastes ONE file into a fresh chat.
Where the script holds for the learner to answer (an "H: N s" cue), the file shows "(pause N seconds)" after that line:
the 2026-12-08 listener reviews could not tell a question that waits from one answered at once.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
PROMPT = ROOT / "course" / "spec" / "listener_review_prompt.md"


def narration(lesson):
    d = pathlib.Path(lesson)
    hits = [d / "voice_class.md"] if (d / "voice_class.md").exists() else \
        list((ROOT / "course" / "bfm").glob(f"*/{lesson}/voice_class.md"))  # an ID, or a folder (trial drafts)
    if not hits:
        sys.exit(f"no voice_class.md for {lesson} (build it with tools/video/voice_blocks.py first)")
    md = hits[0].read_text(encoding="utf-8")
    parts = re.findall(r"^## part_\d+\.mp3[^\n]*\n.*?```\n(.*?)```", md, re.S | re.M)
    text = "\n\n".join(p.strip() for p in parts)
    script = hits[0].parent / "script_class.md"
    if not script.exists():
        return text
    sys.path.insert(0, str(ROOT / "tools" / "video"))
    import voice_blocks
    holds = {}
    body = script.read_text(encoding="utf-8").split("\n---\n", 1)[-1]
    for para in re.split(r"\n\s*\n", body):
        m = re.match(r"([NMR]\d{2,3}[a-z]?) · ", para)
        h = re.search(r"H: ?(\d+) ?s", para)
        if m and h:
            holds[m.group(1)] = h.group(1)
    pos = 0
    for line in voice_blocks.parse(str(script)):
        i = text.find(line["text"], pos)
        if i < 0:
            continue
        pos = i + len(line["text"])
        if line["id"] in holds:
            mark = f" (pause {holds[line['id']]} seconds)"
            text = text[:pos] + mark + text[pos:]
            pos += len(mark)
    return text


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
        lesson = pathlib.Path(lesson).name  # a folder path names the file by its last part
        head = prompt_text().replace("[LESSON]", lesson) + "\n\n" if with_prompt else ""
        f = out / f"{lesson}_narration.txt"
        f.write_text(f"{head}{lesson} narration, exactly as spoken (pauses marked in brackets; the voice does not say them):\n\n{body}\n", encoding="utf-8")
        print(f"{f}  ({len(body.split())} words)")


if __name__ == "__main__":
    main(sys.argv[1:])
