"""List a lesson's spoken lines that use the course's template wording (the sameness pass, owner 2026-12-07).

Usage:  python3 tools/voice/template_lines.py course/bfm/C/C07/script_class.md [--all]
Prints "ID · text" for every spoken line matching a template pattern (signposted pause checks, "one thing to
remember", "many of you think", "chapter N. First, from chapter N-1", "the map from memory", "see you in the next
class", phone / pen set-ups, "hold your pick", "the twist" …). Exit 1 if any is found, so it doubles as a check.
"""
import os
import re
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "video"))
import voice_blocks as vb  # noqa: E402

N = r"(?:one|two|three|four|five|six|1|2|3|4|5|6)"
PATTERNS = [
    rf"pause check", rf"\bchapter {N}\b[^.?]*\b(?:check|pause)", rf"check for chapter",
    r"one thing (?:to remember|from chapter|to carry)", r"if you remember one thing", r"remember one thing",
    r"\b(?:many|most|some) of you (?:think|assume|believe|say|feel|might think|are thinking|will say)",
    r"^others(?:,)? (?:think|say)", rf"^chapter {N}\b", rf"first,? from chapter", r"first,? recall", r"quick recall",
    r"(?:blank )?map,? from memory", r"\bthe blank map\b", r"see you (?:in )?(?:the )?next", r"notifications",
    r"phones? (?:on silent|aside|away)", r"pen ready", r"calculator (?:nearby|beside|ready|out)",
    r"hold (?:your|that) (?:pick|answer|guess)", r"lock (?:in )?your (?:pick|answer)", r"got it\? good",
    r"^good start", r"\bthe twist\b", r"tonight'?s homework", r"stay with me", r"remember my opening question",
    r"remember last class'?s question", r"let'?s dive", r"great question", r"here'?s the thing",
]
RX = re.compile("|".join(f"(?:{p})" for p in PATTERNS), re.I)


def hits(path):
    return [l for l in vb.parse(path) if RX.search(re.sub(r"^\[[a-z ]+\]\s*", "", l["raw"]))]


if __name__ == "__main__":
    h = hits(sys.argv[1])
    for l in h:
        print(f"{l['id']} · {l['raw']}")
    sys.exit(1 if h else 0)
