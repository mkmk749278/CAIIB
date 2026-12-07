#!/usr/bin/env python3
"""Plain-words check for a class script (owner, 2026-12-07: "I'm not a banker… explain the terminology").

For each short form spoken in the script (letter chains like B-P-V, or InvIT style words), the FIRST time it is
spoken the same line, the line before or the line after must give its full form: words whose initials spell it
(small words like of / and / the are skipped) or an entry in plain_terms.json "full". Forms in "known" (everyday
words such as RBI or US) are skipped. Also lists spoken lines over 25 words.

Usage: plain_check.py <script_class.md> [...]    exit 1 if anything is listed.
"""
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
CFG = json.loads((HERE / "plain_terms.json").read_text())
KNOWN = set(CFG["known"])
FULL = {k: [w.lower() for w in v] for k, v in CFG["full"].items()}
SMALL = {"of", "and", "the", "for", "to", "in", "on", "a", "an", "&"}
CHAIN = re.compile(r"(?<![\w-])((?:[A-Z][a-z]?-)+[A-Z][a-z]?)(?![\w-])")
LINE = re.compile(r"^(N\d+[a-z]?) · (.*)$")


def spoken(path):
    out = []
    for ln in pathlib.Path(path).read_text().splitlines():
        m = LINE.match(ln)
        if m:
            out.append((m.group(1), re.sub(r"\[[^\]]*\]", "", m.group(2))))
    return out


def initials_match(form, text):
    letters = [c for c in form.replace("-", "") if c.isupper() or c.isdigit()]
    allw = re.findall(r"[A-Za-z][A-Za-z'-]*", text)
    n = len(letters)
    for words in (allw, [w for w in allw if w.lower() not in SMALL]):
        for i in range(len(words) - n + 1):
            if all(words[i + j][0].upper() == letters[j] for j in range(n)):
                return True
    return False


def explained(form, ctx):
    key = form.replace("-", "")
    for phrase in FULL.get(key, []):
        if phrase in ctx.lower():
            return True
    return initials_match(form, ctx)


def check(path):
    lines = spoken(path)
    seen, problems = set(), []
    for i, (lid, text) in enumerate(lines):
        for m in CHAIN.finditer(text):
            form = m.group(1)
            key = form.replace("-", "")
            if key in seen or key in KNOWN:
                continue
            seen.add(key)
            ctx = " ".join(t for _, t in lines[max(0, i - 1): i + 2])
            if not explained(form, ctx):
                problems.append(f"{lid}: '{form}' first spoken without its full form")
        if len(text.split()) > 25:
            problems.append(f"{lid}: {len(text.split())} words (max 25)")
    return problems


def main(argv):
    bad = 0
    for p in argv or []:
        probs = check(p)
        print(f"{p}: {len(probs)} to fix")
        for x in probs:
            print("  " + x)
        bad += len(probs)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
