#!/usr/bin/env python3
"""Check a Gemini narration draft (skill caiib-lesson-narration) and set up the blind listener comparison.

  python3 tools/gemini/pull_inbox.py C08          # Gemini's Docs → .cache/gemini_in/C08/*.txt
  python3 tools/gemini/narration_check.py C08     # → course/bfm/C/C08/gemini_g1/ (--version g2 → gemini_g2/) + gates + listener files

What it does:
1. Copies Gemini's files into `course/bfm/<M>/<ID>/gemini_g1/` (script_class.md, numericals.md, practice.md,
   map_nodes.md, self_check.md), after `unglue` (Docs exports glue cue lines onto spoken lines).
2. Gates, as for our own scripts: lines over 25 words (plain_check also lists short forms without a full form),
   template_lines, fact rows cited that the fact sheet does not have, numbers spoken on lines whose cue has no [F#].
3. Builds the voice text (voice_blocks) and the spoken-text-only listener files for BOTH versions, labelled blind:
   `.cache/narration/<ID>_P_narration.txt` and `<ID>_Q_narration.txt`; which is which goes only into
   `gemini_g1/blind_key.md` (fair comparison by the agent listener and the owner's Gemini).
"""
import pathlib
import random
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools/gemini"))
from unglue import unglue  # noqa: E402

KINDS = ["script_class", "numericals", "practice", "map_nodes", "self_check"]


def run(*a):
    r = subprocess.run([sys.executable, *map(str, a)], capture_output=True, text=True, cwd=ROOT)
    return (r.stdout + r.stderr).strip()


def main(lid, ver="g1"):
    src = ROOT / ".cache/gemini_in" / lid
    ours = next((p for p in (ROOT / "course/bfm").glob(f"*/{lid}") if (p / "script_class.md").exists()), None)
    if not ours:
        raise SystemExit(f"no lesson folder for {lid}")
    trial = ours / f"gemini_{ver}"
    trial.mkdir(exist_ok=True)
    for k in KINDS:
        f = src / f"{lid}_{k}.txt"
        if not f.exists():
            print(f"MISSING {f.relative_to(ROOT)}")
            continue
        t = f.read_text(encoding="utf-8-sig").replace("\r\n", "\n").replace("\r", "").replace("\u00a0", " ")
        if k == "script_class":
            t = unglue(t)
            t = re.sub(r"\n(?=N\d{3}[a-z]? · )", "\n\n", t)  # each N line its own paragraph
            # Docs exports drop markdown: restore "## " headings and the header/body "---" line
            t = re.sub(r"^(?!## )((Warm-up|Opening|Chapter \d+ ·|Exam cards|Close)(?=\s|$)[^\n]*)$", r"\n## \1\n", t, flags=re.M)
            if "\n---\n" not in t:
                t = re.sub(r"\n(?=\n?## )", "\n\n---\n", t, count=1)
            t = re.sub(r"\n{3,}", "\n\n", t)
        (trial / f"{k}.md").write_text(t.strip() + "\n", encoding="utf-8")
    script = trial / "script_class.md"
    if not script.exists():
        raise SystemExit("no script; stop")
    text = script.read_text(encoding="utf-8")

    print("== plain_check (lines > 25 words, short forms without full form)")
    print(run("tools/voice/plain_check.py", script)[-2500:])
    print("== template_lines")
    print(run("tools/voice/template_lines.py", script) or "nothing")

    facts = next(iter(sorted((ROOT / "research/bfm/facts").glob(f"*_{lid}.md"))), None)
    rows = set(re.findall(r"^\| (F\d+) \|", facts.read_text(encoding="utf-8"), re.M)) if facts else set()
    cited = set(re.findall(r"\bF\d+\b", " ".join(l for l in text.split("\n") if l.startswith(">"))))
    print(f"== facts: {len(cited)} rows cited; not on the sheet: {sorted(cited - rows) or 'none'}; "
          f"sheet rows never cited: {len(rows - cited)}")
    paras = re.split(r"\n\s*\n", text.split("\n---\n", 1)[-1])
    bare = []
    for p in paras:
        m = re.match(r"(N\d{3}[a-z]?) · (.*)", p)
        if not m:
            continue
        line = m.group(2).split("\n")[0]
        has_num = re.search(r"\b(per cent|crore|lakh|million|nineteen|twenty|thousand|days?|months?|years?)\b", line)
        if has_num and not re.search(r"\[F\d+", p):
            bare.append(m.group(1))
    print(f"== spoken lines with figures but no [F#] on their cue: {len(bare)} {bare[:20]}")
    spoken = [re.sub(r"^N\d{3}[a-z]? · ", "", l) for l in text.split("\n") if re.match(r"^N\d{3}", l)]
    print(f"== {len(spoken)} spoken lines, {sum(len(s.split()) for s in spoken)} words, "
          f"{text.count('H: ')} holds, chapters {len(re.findall(r'^## Chapter', text, re.M))}, "
          f"exam cards {'yes' if '## Exam cards' in text else 'no'}")

    print("== voice text")
    print(run("tools/video/voice_blocks.py", script, trial / "voice_class.md", trial / "voice_page_class.html")[-600:])
    out = ROOT / ".cache/narration"
    print(run("tools/voice/narration_text.py", ours, trial, "--prompt", "--out", out))
    pair = [("ours", out / f"{lid}_narration.txt"), ("gemini", out / f"gemini_{ver}_narration.txt")]
    random.shuffle(pair)
    key = []
    for label, (who, f) in zip("PQ", pair):
        dst = out / f"{lid}_{label}_narration.txt"
        body = f.read_text(encoding="utf-8").replace(f.stem.replace("_narration", ""), f"Lesson {label}")
        dst.write_text(body, encoding="utf-8")
        key.append(f"- {label} = {who}")
        print(f"listener file {dst.relative_to(ROOT)}")
    (trial / "blind_key.md").write_text(f"# {lid} blind listener key (do not show to listeners)\n" + "\n".join(key) + "\n")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[sys.argv.index("--version") + 1] if "--version" in sys.argv else "g1")
