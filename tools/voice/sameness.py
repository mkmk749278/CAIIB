"""Find the phrases that repeat across lessons: the "same template every video" problem (owner, 2026-12-07:
"sameness is the main problem … should not feel boring, generic AI tics").

Usage:  python3 tools/voice/sameness.py [course/bfm/A course/bfm/C …] [--min 0.25] [--n 4] [--lesson C06]
Counts, for every 4-word phrase (lower case, numbers kept), in how many lessons it is spoken; prints those in at
least --min of the lessons, most widespread first, with an example. With --lesson X, lists only the shared phrases
that lesson X uses (its rewrite list). Exit 1 if any phrase is in more than half the lessons.
"""
import collections
import glob
import os
import re
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "video"))
import voice_blocks as vb  # noqa: E402

# Topic words are not tics: a phrase made only of these is skipped.
TOPIC = set("rbi per cent the of a and to in on is for by at as it its or".split())


def grams(text, n):
    w = re.findall(r"[a-z0-9']+", re.sub(r"\[[^\]]*\]", " ", text.lower()))
    return {" ".join(w[i:i + n]) for i in range(len(w) - n + 1)}


def main(argv):
    mn = float(argv[argv.index("--min") + 1]) if "--min" in argv else 0.25
    n = int(argv[argv.index("--n") + 1]) if "--n" in argv else 4
    only = argv[argv.index("--lesson") + 1] if "--lesson" in argv else None
    skip = {argv[i + 1] for i, a in enumerate(argv) if a in ("--min", "--n", "--lesson")}
    dirs = [a for a in argv if not a.startswith("--") and a not in skip] or ["course/bfm/A", "course/bfm/C"]
    lessons, where, example = {}, collections.defaultdict(set), {}
    for d in dirs:
        for f in sorted(glob.glob(os.path.join(d, "*", "script_class.md"))):
            lid = f.split("/")[-2]
            lines = vb.parse(f)
            lessons[lid] = lines
            for l in lines:
                for g in grams(l["raw"], n):
                    where[g].add(lid)
                    example.setdefault(g, f"{lid} {l['id']}: {l['raw'][:110]}")
    total = len(lessons)
    rows = sorted(((len(v), g) for g, v in where.items() if len(v) / total >= mn and not set(g.split()) <= TOPIC),
                  reverse=True)
    if only:
        rows = [r for r in rows if only in where[r[1]]]
    print(f"{total} lessons; {len(rows)} phrases in at least {mn:.0%} of them")
    for k, g in rows:
        print(f"{k:3d} {k / total:4.0%}  {g:32s}  e.g. {example[g]}")
    return 1 if any(k / total > 0.5 for k, _ in rows) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
