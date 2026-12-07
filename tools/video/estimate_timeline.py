#!/usr/bin/env python3
"""Estimated timeline for a lesson that has no voice yet (owner, 2026-12-07: Gemini visuals test on C07).

Reads course/bfm/<M>/<dir>/script_class.md and writes video/src/<id>_lines.json in the same shape as the real
timeline from flow_voice.py (fps, durationInFrames, voice, gaps, lines[id, speaker, text, start, dur, hold, audio,
words]), so a composition built on kit/flow.tsx works now and later takes the real timings with no code change.
Spoken text is cleaned like the voice text (tools/voice/say_it_right.py). Word times are spread by character length
at about 150 words a minute; holds come from the cue lines ("H: 8 s"); a breath between lines, a beat at chapters.

  python3 tools/video/estimate_timeline.py C07
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools/voice"))
from say_it_right import clean  # noqa: E402

FPS = 30
WPM = 150
GAP = 0.35   # breath between lines (s)
CHAP = 1.0   # extra beat before a chapter's first line (s)


def find(lesson):
    for p in (ROOT / "course/bfm").glob("*/*/script_class.md"):
        d = p.parent.name
        if d == lesson or {"A1": "A01"}.get(d) == lesson:
            return p
    raise SystemExit(f"no script_class.md for {lesson}")


def main(lesson):
    src = find(lesson).read_text()
    lines, gaps = [], []
    t = 1.0
    chapter_next = False
    cur = None
    for ln in src.splitlines():
        if ln.startswith("## "):
            chapter_next = True
            continue
        m = re.match(r"^(N\d+[a-z]?) · (.*)$", ln)
        if m:
            text = clean(re.sub(r"\[[^\]]*\]\s*", "", m.group(2))).strip()
            if chapter_next and lines:
                t += CHAP
            chapter_next = False
            ws = text.split()
            dur = max(1.2, len(ws) * 60 / WPM)
            total = sum(len(w) + 1 for w in ws)
            acc, words = 0, []
            for w in ws:
                words.append([w, round(acc / total * dur * FPS)])
                acc += len(w) + 1
            cur = dict(id=m.group(1), speaker="teacher", text=text, start=round(t * FPS), dur=round(dur * FPS),
                       hold=0, audio=None, words=words)
            lines.append(cur)
            t += dur + GAP
            continue
        if cur and ln.startswith(">"):
            h = re.search(r"H: (\d+(?:\.\d+)?) s", ln)
            if h and not cur["hold"]:
                cur["hold"] = round(float(h.group(1)) * FPS)
                gaps.append(dict(kind="hold", after=cur["id"], start=cur["start"] + cur["dur"], dur=cur["hold"]))
                t += float(h.group(1))
    total = round((t + 2.0) * FPS)
    out = ROOT / f"video/src/{lesson.lower()}_lines.json"
    out.write_text(json.dumps(dict(fps=FPS, durationInFrames=total, voice=None, estimated=True, gaps=gaps,
                                   lines=lines), ensure_ascii=False, indent=1))
    print(f"{out.relative_to(ROOT)}: {len(lines)} lines, {total / FPS / 60:.1f} min (estimated), {len(gaps)} holds")


if __name__ == "__main__":
    main(sys.argv[1])
