"""Gate for the ElevenLabs paste text: fails (exit 1) if any voice_class.md is not safe to voice.

Usage:  python3 tools/voice/voice_lint.py [PATH …] [--max 3500] [--fresh]
  PATH: folders or files (default course/bfm/A and course/bfm/C, the locked modules). Every voice_class.md found
  is checked; with --all-voice, older voice*.md files (A07 template, A00 first edition) are checked too.
Checks, on the spoken blocks only (the ``` blocks of each part):
  a. no square-bracket tag ([warmly] …);
  b. no em-dash (—) or spaced en-dash;
  c. no part over --max characters (10,000, the house cap: owner 2026-12-07);
  d. no hyphenated letter chain (R-B-I reads robotic; write RBI) unless it is in keep_spelled (AS, FAR, US …);
  e. no quote marks or markdown marks (* _ `);
  g. expressive cues (owner, 2026-12-09; PLAYBOOK §5b): no typed laughter (Haha); at most 2 stretches or "Hmm" in any
     150 spoken words; no stretch or "Hmm" in a sentence that says a number (the clean zone); a caret mark in the
     script only on a word listed in say_it_right.json "stretch";
  f. --fresh: the file is exactly what tools/video/voice_blocks.py builds from its script today (a script edited
     after its voice page was built fails here).
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
TABLE = json.load(open(os.path.join(HERE, "say_it_right.json"), encoding="utf-8"))
KEEP = set(TABLE["keep_spelled"])
STRETCHED = {v.lower() for k, v in TABLE.get("stretch", {}).items() if not k.startswith("_")}
LAUGH = re.compile(r"\b(h+a+h+[ah]*|he+he+|lol)\b", re.I)
NUMBER = re.compile(r"\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|twenty|thirty|"
                    r"forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|lakh|lakhs|crore|crores|million|"
                    r"billion|point|per cent|percent|half|\d+)\b", re.I)


def cue_errs(name, text):
    """Expressive-cue rules on one part's spoken text (g)."""
    errs = [f"{name}: typed laughter {m.group(0)!r} (v4 over-acts it)" for m in LAUGH.finditer(text)]
    words = re.findall(r"[A-Za-z0-9'’-]+", text)
    cues = [i for i, w in enumerate(words) if w.lower() in STRETCHED or re.fullmatch(r"hm+", w, re.I)]
    for a in cues:
        inside = [c for c in cues if a <= c < a + 150]
        if len(inside) > 2:
            errs.append(f"{name}: {len(inside)} stretches or Hmm inside 150 words near {words[a]!r} (at most 2)")
            break
    for sent in re.split(r"(?<=[.?!])\s+", text):
        hit = [w for w in re.findall(r"[A-Za-z]+", sent) if w.lower() in STRETCHED or re.fullmatch(r"hm+", w, re.I)]
        if hit:
            rest = re.sub(r"\b(" + "|".join(map(re.escape, hit)) + r")\b", " ", sent)
            num = NUMBER.search(rest)
            if num:
                errs.append(f"{name}: clean zone, {hit[0]!r} and the number {num.group(0)!r} in one sentence: {sent[:60]}")
    return errs


def parts_of(md):
    """[(heading, spoken text)] from a voice markdown file."""
    out, head = [], None
    for blk in re.split(r"^(## part_\d+\.mp3.*)$", md, flags=re.M)[1:]:
        if blk.startswith("## part_"):
            head = blk
            continue
        text = " ".join(re.findall(r"```\n(.*?)\n```", blk, flags=re.S))
        out.append((head, text))
    return out


def lint(path, maxc, fresh):
    md = open(path, encoding="utf-8").read()
    errs = []
    ps = parts_of(md)
    if not ps:
        errs.append("no parts found")
    for head, text in ps:
        name = head.split(" ")[1]
        for m in re.findall(r"\[.*?\]", text):
            errs.append(f"{name}: tag {m}")
        if "—" in text or re.search(r"\s–\s", text):
            errs.append(f"{name}: em-dash or spaced en-dash")
        if len(text) > maxc:
            errs.append(f"{name}: {len(text)} characters > {maxc}")
        bad = sorted({w for w in re.findall(r"(?<![\w-])([A-Z](?:-[A-Z])+)s?\b", text)
                      if w.replace("-", "") not in KEEP})
        if bad:
            errs.append(f"{name}: hyphenated letters (write them plain): {', '.join(bad)}")
        ids = sorted(set(re.findall(r"\b[NMR]\d{2,3}[a-z]? ·", text)))
        if ids:  # 2026-12-08: a script line not set off by a blank line was glued into the one before it
            errs.append(f"{name}: script line ids in the spoken text: {', '.join(ids[:5])}")
        if re.search(r"[\"“”*_`]", text):
            errs.append(f"{name}: quote or markdown mark")
        errs += cue_errs(name, text)
    src = re.match(r"# Voice parts from `([^`]+)`", md)
    if src and os.path.exists(os.path.join(ROOT, src.group(1))):
        marked = re.findall(r"\b([A-Za-z]+)\^", open(os.path.join(ROOT, src.group(1)), encoding="utf-8").read())
        allowed = {k for k in TABLE.get("stretch", {}) if not k.startswith("_")}
        bad = sorted({w for w in marked if w.lower() not in allowed})
        if bad:
            errs.append(f"script: caret on a word with no stretch (say_it_right.json): {', '.join(bad)}")
    if fresh:
        m = re.match(r"# Voice parts from `([^`]+)`", md)
        if not m:
            errs.append("no source script named on line 1")
        else:
            sys.path.insert(0, os.path.join(ROOT, "tools", "video"))
            import voice_blocks
            cwd = os.getcwd()
            os.chdir(ROOT)
            try:
                want = voice_blocks.build(m.group(1))[0]
            finally:
                os.chdir(cwd)
            if want != md:
                errs.append(f"stale: rebuild from {m.group(1)}")
    return errs


def main(argv):
    maxc = int(argv[argv.index("--max") + 1]) if "--max" in argv else 10000
    fresh, allv = "--fresh" in argv, "--all-voice" in argv
    paths = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] != "--max")]
    paths = paths or [os.path.join(ROOT, "course/bfm/A"), os.path.join(ROOT, "course/bfm/C")]
    pat = "voice*.md" if allv else "voice_class.md"
    files = []
    for p in paths:
        files += [p] if os.path.isfile(p) else sorted(glob.glob(os.path.join(p, "**", pat), recursive=True))
    files = [f for f in files if not re.search(r"voice_blocks", f)]
    bad = 0
    for f in files:
        errs = lint(f, maxc, fresh)
        if errs:
            bad += 1
            print(f"FAIL {os.path.relpath(f, ROOT)}")
            for e in errs:
                print("   ", e)
    print(f"{len(files)} files checked, {bad} failing, {sum(len(parts_of(open(f).read())) for f in files)} parts")
    return 1 if bad or not files else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
