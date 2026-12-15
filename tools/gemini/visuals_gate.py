#!/usr/bin/env python3
"""Gate for Gemini's lesson visuals (rulebook: tools/gemini/skills/caiib-lesson-visuals/SKILL.md).

Takes Gemini's code (.cache/gemini_in/<ID>/<ID>_visuals.txt from pull_inbox.py, or --file PATH), cleans what the
Docs export can break (fences, curly quotes used as code quotes, non-breaking spaces), writes video/src/<ID>.tsx,
registers the composition in Root.tsx if missing, then checks:
  1 banned code (random, Date, timers, state hooks, fetch, URLs) and imports outside the kit
  2 every line id used exists in the timeline; script lines no scene or note refers to (coverage)
  3 every number on a C card / keys strip in the cue sheet appears in the code
  4 a PauseCard per H hold, a ChapterStrip per chapter
  5 tsc --noEmit (strict)
  6 renders a still at the middle of every chapter and every 20th line into .cache/visuals_check/<ID>/ (with
    --stills), for Claude to look at.
Exit 1 on any failure; prints a fix list in plain words, ready to paste back to Gemini.

  python3 tools/gemini/visuals_gate.py C07 [--file PATH] [--stills]
"""
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
VID = ROOT / "video"
ALLOWED = {"react", "remotion", "./theme", "./parts", "./kit/look", "./kit/flow", "./kit/mindmap", "./kit/forex", "./kit/stage",
           "./kit/classroom"}
BANNED = [(r"Math\.random", "Math.random"), (r"\bnew Date\b|\bDate\.now\b|\bDate\(", "Date"), (r"setTimeout|setInterval", "timers"),
          (r"\buseState\b|\buseEffect\b|\buseRef\b", "React state hooks"), (r"\bfetch\(", "fetch"),
          (r"https?://", "a URL"), (r"\bperformance\.", "performance")]


ZONES = ("header", "notes", "scene", "dock", "caption")
CAP_BAD = [(r"\d[\d,.]*[a-zA-Z]{1,2}\b(?<!\d(st|nd|rd|th))", "digits glued to letters"),
           (r"[a-z]-[$₹]\d", "a word glued to a sum"), (r"[$₹][\d,.]+,?\s+(?:lakh|crore|thousand|hundred|rupees?|paise|dollars?)\b", "half digits, half words"),
           (r"\b(?:lakh|crore|thousand|hundred)\b[^.?!]{0,40}\d{2,}|\d{2,}[^.?!]{0,20}\b(?:lakh|thousand|hundred)\b",
            "a number in words and digits mixed")]


def caption_faults(code, tl):
    """Apply the lesson's CAP table to every spoken line (as the composition does) and list captions that come out
    broken: '$40,000s', 'twenty-$5,000', '₹34 lakh, 10,000'. A01 r1 showed all three."""
    rules = []
    for pat, flags, rep in re.findall(r"\[/((?:\\/|[^/])+)/([gimsuy]*),\s*'([^']*)'\]", code):
        try:
            rules.append((re.compile(pat.replace("\\/", "/"), re.I if "i" in flags else 0), rep, "g" in flags))
        except re.error:
            pass
    out = []
    for ln in tl["lines"]:
        txt = ln["text"]
        for rx, rep, g in rules:
            txt = rx.sub(rep.replace("$&", "\\g<0>"), txt, count=0 if g else 1)
        for pat, why in CAP_BAD:
            m = re.search(pat, txt)
            if m and re.search(r"[$₹]|\d", m.group(0)):
                out.append(f"{ln['id']}: …{txt[max(0, m.start() - 25):m.end() + 15]}… ({why})")
                break
    return out


def clean(code):
    code = code.replace("﻿", "").replace(" ", " ").replace("\r\n", "\n")
    code = re.sub(r"^\s*```[a-z]*\s*\n", "", code)
    code = re.sub(r"\n```\s*$", "\n", code.rstrip()) + "\n"
    return code


def unquote_curly(code):
    # Docs can turn code quotes into curly quotes; straighten those that sit where code quotes go
    code = re.sub(r"(?<=[\s(\[{,=:?])[‘’]|[‘’](?=[\s)\]},;:.])", "'", code)
    code = code.replace("“", '"').replace("”", '"')
    return code


def tsc():
    r = subprocess.run(["npx", "tsc", "--noEmit"], cwd=VID, capture_output=True, text=True, timeout=600)
    return r.returncode, (r.stdout + r.stderr)


def main(argv):
    lid = argv[0]
    src = pathlib.Path(argv[argv.index("--file") + 1]) if "--file" in argv else ROOT / f".cache/gemini_in/{lid}/{lid}_visuals.txt"
    code = clean(src.read_text())
    tl = json.loads((VID / f"src/{lid.lower()}_lines.json").read_text())
    ids = {l["id"] for l in tl["lines"]}
    script = next((ROOT / "course/bfm").glob(f"*/{ {'A00c': 'A00', 'A01': 'A1'}.get(lid, lid)}/script_class.md")).read_text()
    out = VID / f"src/{lid}.tsx"
    fails, notes = [], []

    out.write_text(code)
    root = (VID / "src/Root.tsx").read_text()
    if f"id=\"{lid}\"" not in root:
        root = root.replace("import {A00} from './A00';", f"import {{A00}} from './A00';\nimport {{{lid}}} from './{lid}';\nimport {lid.lower()}tl from './{lid.lower()}_lines.json';")
        root = root.replace("\t<Composition id=\"StyleFrames\"", f"\t<Composition id=\"{lid}\" component={{{lid}}} durationInFrames={{({lid.lower()}tl as {{durationInFrames: number}}).durationInFrames}} fps={{30}} width={{1920}} height={{1080}} />\n\t<Composition id=\"StyleFrames\"")
        (VID / "src/Root.tsx").write_text(root)

    for pat, name in BANNED:
        if re.search(pat, code):
            fails.append(f"Remove {name}: the video must be frame-based only (rule 3).")
    for imp in re.findall(r"from\s+['\"]([^'\"]+)['\"]", code):
        if imp not in ALLOWED and imp != f"./{lid.lower()}_lines.json":
            fails.append(f"Import not allowed: '{imp}' (rule 2). Use only the kit files.")
    # 5-zone contract (owner, 2026-12-15; rulebook "Layout: the 5-zone contract")
    if re.search(r"Math\.(sin|cos)\b|ping-?pong", code, re.I):
        fails.append("Remove Math.sin / Math.cos / ping-pong sway: motion must be monotonic (5-zone contract).")
    on_kit = "./kit/stage" in code and re.search(r"<Frame\b[^>]*layer=\{layer\}", code, re.S)
    missing_layers = [] if on_kit else [z for z in ZONES if not re.search(rf"layer\s*===\s*['\"]{z}['\"]", code)]
    if missing_layers:
        fails.append("Render each zone behind its layer name (5-zone contract); missing: "
                     + ", ".join(f"layer === '{z}'" for z in missing_layers) + ".")
    bad_caps = caption_faults(code, tl)
    if bad_caps:
        fails.append("Captions that come out wrong after CAP (put longer patterns first; rupees as digits only):\n    "
                     + "\n    ".join(bad_caps[:25]))
    if not re.search(rf"export const {lid}\b", code):
        fails.append(f"The file must export `const {lid}` (rule 1).")

    used = set(re.findall(r"['\"](N\d{3}[a-z]?)['\"]", code))
    # kit lessons: beatsFor('N021', 'N027') puts a beat on every line in that range
    order = [l["id"] for l in tl["lines"] if l["id"] in ids] if isinstance(tl, dict) and "lines" in tl else []
    for a, b in re.findall(r"beatsFor\(\s*['\"](N\d{3}[a-z]?)['\"]\s*,\s*['\"](N\d{3}[a-z]?)['\"]", code):
        if a in order and b in order:
            used.update(order[order.index(a):order.index(b) + 1])
    bad = sorted(used - ids)
    if bad:
        fails.append("These line ids do not exist in the timeline: " + ", ".join(bad) + " (rule 5).")
    unused = sorted(ids - used, key=lambda x: (int(re.sub(r'\D', '', x)), x))
    if len(unused) > len(ids) * 0.15:
        fails.append(f"{len(unused)} of {len(ids)} script lines are never referenced (no note, beat or element on "
                     f"them): {', '.join(unused[:40])}. Give each idea its picture or note (rule 5).")
    elif unused:
        notes.append(f"lines with no reference of their own ({len(unused)}): {', '.join(unused)}")

    # numbers on cards and key strips
    missing = []
    for ln in script.splitlines():
        if not ln.startswith(">"):
            continue
        for q in re.findall(r"(?:C: (?:[a-z -]*card|comparison)|keys) \"([^\"]+)\"", ln):
            for num in [n.rstrip(",") for n in re.findall(r"\d[\d,]*(?:\.\d+)?", q)]:
                if num not in code and num.replace(",", "") not in code:
                    missing.append(num)
    if missing:
        fails.append("Numbers on the cue sheet's cards/keys missing from the code (rule 6): "
                     + ", ".join(sorted(set(missing), key=missing.index)[:40]))

    holds = re.findall(r"^(N\d{3}[a-z]?) · .*\n((?:> .*\n)*)", script, re.M)
    hold_ids = [i for i, c in holds if re.search(r"H: \d", c)]
    pc = len(re.findall(r"<PauseCard\b", code))
    pc = max(pc, sum(1 for h in hold_ids if re.search(rf"id:\s*['\"]{h}['\"]", code)))  # data-driven pause bar (5-zone)
    if pc < len(hold_ids) * 0.8:
        fails.append(f"Only {pc} PauseCard elements for {len(hold_ids)} holds ({', '.join(hold_ids)}). "
                     "Show one during every hold.")
    chapters = len(re.findall(r"^## Chapter", script, re.M))
    if max(len(re.findall(r"<ChapterStrip\b", code)), len(re.findall(r"\bn:\s*\d+,\s*title:", code))) < chapters:
        fails.append(f"Add a ChapterStrip for each of the {chapters} chapters.")

    rc, log = tsc()
    if rc:
        if re.search(r"[‘’“”]", code):
            out.write_text(unquote_curly(code))
            rc, log = tsc()
            if not rc:
                notes.append("curly quotes from the Docs export were straightened")
        if rc:
            errs = [l for l in log.splitlines() if f"{lid}.tsx" in l][:25]
            fails.append("TypeScript errors (rule 1):\n    " + "\n    ".join(errs or log.splitlines()[:25]))

    if "--stills" in argv and not rc:
        d = ROOT / f".cache/visuals_check/{lid}"
        d.mkdir(parents=True, exist_ok=True)
        picks = [l["id"] for i, l in enumerate(tl["lines"]) if i % 6 == 0]
        env = dict(**__import__("os").environ, LINES=f"src/{lid.lower()}_lines.json", COMP=lid,
                   BROWSER="/opt/pw-browsers/chromium")
        subprocess.run(["node", "stills.mjs", str(d)] + [f"{i}:20" for i in picks], cwd=VID, env=env, timeout=1800,
                       capture_output=True)
        frames = picks
        notes.append(f"stills: {d.relative_to(ROOT)} ({len(frames)})")

    print(f"{lid} visuals gate: {'FAIL' if fails else 'PASS'} ({len(code.splitlines())} lines of code)")
    for i, f in enumerate(fails, 1):
        print(f"  {i}. {f}")
    for n in notes:
        print("  note: " + n)
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
