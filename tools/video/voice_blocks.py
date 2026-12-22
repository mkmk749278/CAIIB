"""Build ElevenLabs dialogue turns from a lesson script, in speaking order.

Usage: python3 tools/video/voice_blocks.py course/bfm/A/A1/script_class.md voice_class.md voice_page_class.html
  (no option = the house setting, owner 2026-11-20 and again 2026-12-07 "keep block size 9000 to 10000, ElevenLabs
  generates well"): --target 9000 --max 10000, cut between lines, a chapter break near the target preferred.
  --target T [--max N]: parts of about T characters (never over N), cut between lines.
  --max N: fewest parts of at most N characters, cut only between sections (chapters), sizes balanced.
  --chapters: chapter-boundary parts of 2,200-3,200, never over 3,500 (tried 2026-12-07 from the Gemini handoff
  spec; the owner kept 9-10k). Never cuts right after a question or a "take N seconds" line.
Every spoken line goes through tools/voice/say_it_right.py first (tags, dashes, quotes, acronyms), and the result
is checked by tools/voice/voice_lint.py.

Script lines look like "N01 · text" (N = teacher, M = Meera, R = Ravi), separated by blank lines, under "## "
section headings. The owner pastes them into the ElevenLabs app's multi-speaker text to speech (one speaker card
per turn) and generates each part in one go, so the audio comes out already in order with all voices.
- Consecutive lines of one speaker join into one turn; a turn is cut at TURN_MAX characters (a new card, same voice).
- Turns are grouped into parts of at most PART_MAX characters; a new part starts at a section break once the
  current part is past PART_MIN. Each part = one generation = one file (part_1.mp3 ...).
Writes a Markdown copy for the repo and a phone page with one Copy button per turn.
"""
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "voice"))
from say_it_right import clean  # noqa: E402

CHUNK_LO, CHUNK_HI, CHUNK_CAP = 2200, 3200, 3500
NEW_STEP = re.compile(r"^(Pause check|Mixed check|Question|Now\b|Next\b|Second|Third|Your turn|Let's|One more|Here|"
                      r"Back to|Quick recall|First, recall|Chapter)", re.I)
HOLD_END = re.compile(r"(\?|take \w+ seconds\.?|hold your (pick|answer)\.?|lock your (pick|answer)\.?|"
                      r"from memory[^.]*\.)\s*$", re.I)

TURN_MAX, PART_MAX, PART_MIN = 1200, 3000, 1800
SPEAKERS = {"N": "Teacher", "M": "Meera", "R": "Ravi"}
COMMON = """      <li>If the app says the text is too long, tell Claude and the parts will be made smaller.</li>
      <li>Listen to the first minute of part 1 before doing the rest. Each generation uses credits.</li>
      <li>{{SAY}}</li>"""
SAY = {"A1": 'Say: FEDAI "fed-eye", Nostro "noss-tro". "Into" means times.',
       "A9_incoterms": 'Say: Incoterms "INN-co-terms"; C-I-F, F-O-B etc. letter by letter. "Into" means times.',
       "A00": 'Say: FEMA "FEE-ma", FERA "FEE-ra", FEDAI "fe-DYE", LERMS "lerms"; R-B-I, O-T-C, F-B-I-L letter by letter.'}
SINGLE = {"H1": "{{LESSON}} voice · one teacher",
          "SUB": "One voice, in order. Each part is one generation in ElevenLabs text to speech.",
          "TIPS": """      <li>Pick one voice for the teacher (e.g. Prithvi) and keep it, with the same settings, for every part.</li>
      <li>For each part: tap <b>Copy</b>, paste into text to speech, tap <b>Generate</b>, download it as the file name shown.</li>
""" + COMMON}
MULTI = {"H1": "{{LESSON}} dialogue · live class",
         "SUB": "For ElevenLabs <b>multi-speaker</b> text to speech. Each part is one generation, with turns in speaking order.",
         "TIPS": """      <li>Pick the voices once and keep them for every part.</li>
      <li>For each turn: tap <b>Copy</b>, add a speaker card with that voice, paste. Same order, top to bottom.</li>
      <li>When a part's turns are all in, tap <b>Generate</b> and download it as the file name shown.</li>
""" + COMMON}


def say_note(path):
    """The script header's "Say it right" line, shown to the owner on the voice page."""
    head = open(path, encoding="utf-8").read().split("\n---\n", 1)[0]
    m = re.search(r"^[-*]\s*\**Say it right\**:?\**\s*(.+)$", head, re.M)
    return "Say: " + m.group(1).strip() if m else None


def parse(path, keep_tags=False, auto=None):
    body = open(path, encoding="utf-8").read().split("\n---\n", 1)[1]
    section, out = "", []
    for para in re.split(r"\n\s*\n", body):
        # Keep only the spoken text: cue-sheet lines (">") are picture directions and must never be voiced.
        # (2026-11-20: the A00 takes were voiced with the cue sheet read aloud; 23,000 characters of credits lost.)
        para = "\n".join(l for l in para.splitlines() if not l.lstrip().startswith(">"))
        # A heading stuck to the line above (no blank line) was voiced: A19b said "Close" (2026-12-22).
        head = re.search(r"(?m)^[NMR]\d{2,3}\w* · [^\n]*(?:\n[^#\n]*)*\n(##+ .*)$", para)
        if head:
            raise SystemExit(f"{path}: put a blank line before '{head.group(1)}', or it is voiced")
        p = " ".join(para.split())
        if p.startswith("## "):
            section = p[3:]
            continue
        m = re.match(r"([NMR]\d{2,3}[a-z]?) · (.*)", p)
        if not m and re.match(r"[NMR]\d{2,3}\w* · ", p):
            # 2026-12-08: an id like "N072ba" did not match and its line was silently left out of the voice text.
            raise SystemExit(f"{path}: malformed line id, not voiced: {p[:40]}")
        if m:
            out.append({"id": m.group(1), "text": clean(m.group(2), keep_tags, auto, stretch=True), "raw": m.group(2),
                        "section": section})
    return out


def turns(lines, turn_max=TURN_MAX):
    res = []
    for ln in lines:
        t = res[-1] if res else None
        if t and t["sp"] == ln["id"][0] and t["section"] == ln["section"] and len(t["text"]) + len(ln["text"]) < turn_max:
            t["ids"].append(ln["id"])
            t["text"] += " " + ln["text"]
        else:
            res.append({"sp": ln["id"][0], "section": ln["section"], "ids": [ln["id"]], "text": ln["text"]})
    return res


def parts_balanced(ts, maxc):
    """Fewest parts of at most maxc characters, cut only at section breaks, sizes as even as possible.
    (Owner, 2026-11-20: "parts with max 10000 characters where a natural gap is there".)"""
    secs = []
    for t in ts:
        if secs and secs[-1]["section"] == t["section"]:
            secs[-1]["turns"].append(t); secs[-1]["chars"] += len(t["text"]) + 1
        else:
            secs.append({"section": t["section"], "turns": [t], "chars": len(t["text"])})
    if any(x["chars"] > maxc for x in secs):
        raise SystemExit(f"a section is longer than {maxc} characters; split it in the script or raise --max")
    n = len(secs)
    best = {0: (0, 0, [])}  # i sections used -> (parts, largest part, cut points)
    for i in range(1, n + 1):
        cands = []
        for j in range(i):
            size = sum(x["chars"] for x in secs[j:i])
            if size <= maxc and j in best:
                k, big, cuts = best[j]
                cands.append((k + 1, max(big, size), cuts + [j]))
        if cands:
            best[i] = min(cands)
    _, _, cuts = best[n]
    bounds = cuts + [n]
    out = []
    for i, (a, b) in enumerate(zip(bounds, bounds[1:]), 1):
        grp = secs[a:b]
        out.append({"file": f"part_{i}.mp3", "section": " + ".join(x["section"] for x in grp),
                    "turns": [{"speaker": SPEAKERS[t["sp"]], "first": t["ids"][0], "last": t["ids"][-1],
                               "text": t["text"]} for x in grp for t in x["turns"]]})
    return out


def parts_target(lines, target, maxc, slack=1000):
    """Parts of about `target` characters (never over maxc), cut only between lines, which are natural pauses.
    A section break within `slack` of the target is preferred. (Owner, 2026-11-20: "keep around 9k".)"""
    out, i, n = [], 0, len(lines)
    while i < n:
        size, best, best_sec = 0, None, None
        for j in range(i, n):
            size += len(lines[j]["text"]) + 1
            if size > maxc:
                break
            end = j + 1
            if end == n or abs(size - target) < abs((best[1] if best else 10**9) - target):
                best = (end, size)
            if end < n and lines[end]["section"] != lines[j]["section"] and abs(size - target) <= slack:
                if best_sec is None or abs(size - target) < abs(best_sec[1] - target):
                    best_sec = (end, size)
            if size >= target + slack:
                break
        if best is None:
            raise SystemExit(f"line {lines[i]['id']} is longer than {maxc} characters")
        if n - i and sum(len(l["text"]) + 1 for l in lines[i:]) <= maxc:
            end = n  # the rest fits in one part
        else:
            end = (best_sec or best)[0]
        grp = lines[i:end]
        out.append({"file": f"part_{len(out) + 1}.mp3",
                    "section": " + ".join(dict.fromkeys(l["section"] for l in grp)) + f" ({grp[0]['id']}–{grp[-1]['id']})",
                    "turns": [{"speaker": SPEAKERS[grp[0]["id"][0]], "first": grp[0]["id"], "last": grp[-1]["id"],
                               "text": " ".join(l["text"] for l in grp)}]})
        i = end
    return out


def parts_chapters(lines, lo=CHUNK_LO, hi=CHUNK_HI, cap=CHUNK_CAP):
    """Chapter-boundary chunker (handoff polish spec, 2026-12-07). Dynamic programme over the cuts between lines:
    a part over `cap` is impossible; a cut between chapters is free; a chapter is cut only when it is itself over
    `cap`, then preferably before a pause check or a new step, and never right after a question or a hold prompt."""
    n = len(lines)
    size = [len(l["text"]) for l in lines]
    sec_chars = {}
    for l in lines:
        sec_chars[l["section"]] = sec_chars.get(l["section"], -1) + len(l["text"]) + 1
    if max(size) > cap:
        raise SystemExit(f"a line is longer than {cap} characters")

    def cut_cost(k):  # cut before line k
        if k in (0, n):
            return 0
        if lines[k]["section"] != lines[k - 1]["section"]:
            return 0
        if sec_chars[lines[k]["section"]] <= cap or HOLD_END.search(lines[k - 1]["text"]):
            return float("inf")  # a chapter that fits in one part is never cut
        return 60 if NEW_STEP.match(lines[k]["text"]) else 150

    def part_cost(c):
        if c > cap:
            return float("inf")
        return 10 + (0 if lo <= c <= hi else (lo - c if c < lo else c - hi) / 20)

    best = [(0.0, None)] + [(float("inf"), None)] * n
    for i in range(1, n + 1):
        ci = cut_cost(i)
        if ci == float("inf"):
            continue
        c = -1
        for j in range(i - 1, -1, -1):
            c += size[j] + 1
            if c > cap:
                break
            if best[j][0] == float("inf"):
                continue
            v = best[j][0] + part_cost(c) + ci
            if v < best[i][0]:
                best[i] = (v, j)
    if best[n][0] == float("inf"):
        raise SystemExit("no way to cut this lesson into parts under the cap; shorten a chapter or the question run")
    bounds, i = [n], n
    while i:
        i = best[i][1]
        bounds.append(i)
    bounds.reverse()
    out = []
    for a, b in zip(bounds, bounds[1:]):
        grp = lines[a:b]
        out.append({"file": f"part_{len(out) + 1}.mp3",
                    "section": " + ".join(dict.fromkeys(l["section"] for l in grp)) + f" ({grp[0]['id']}–{grp[-1]['id']})",
                    "turns": [{"speaker": SPEAKERS[grp[0]["id"][0]], "first": grp[0]["id"], "last": grp[-1]["id"],
                               "text": " ".join(l["text"] for l in grp)}]})
    return out


def parts(ts):
    res = []
    for t in ts:
        p = res[-1] if res else None
        new_sec = p is not None and p["sections"][-1] != t["section"]
        if p is None or (new_sec and p["chars"] > PART_MIN) or p["chars"] + len(t["text"]) > PART_MAX:
            p = {"sections": [t["section"]], "turns": [], "chars": 0}
            res.append(p)
        elif new_sec:
            p["sections"].append(t["section"])
        p["turns"].append(t)
        p["chars"] += len(t["text"])
    out = []
    for i, p in enumerate(res, 1):
        out.append({"file": f"part_{i}.mp3", "section": " + ".join(dict.fromkeys(p["sections"])),
                    "turns": [{"speaker": SPEAKERS[t["sp"]], "first": t["ids"][0], "last": t["ids"][-1],
                               "text": t["text"]} for t in p["turns"]]})
    return out


def build(src, maxc=None, target=None, keep_tags=False, chapters=False):
    """Return (markdown, html page, parts, auto-spelled tokens) for one script."""
    auto = set()
    lines = parse(src, keep_tags, auto)
    single = len({l["id"][0] for l in lines}) == 1
    leak = [l["id"] for l in lines if re.search(r"(^|\s)>\s|\b\d\s?[SNGMC]:", l["raw"])]
    if leak:
        raise SystemExit(f"cue-sheet text found in spoken lines {leak[:5]}: fix the script before voicing")
    if single and chapters:
        ps = parts_chapters(lines)
    elif single and not (target or maxc):
        ps = parts_target(lines, 9000, 10000)
    elif target and single:
        ps = parts_target(lines, target, maxc or 10000)
    elif maxc:
        ps = parts_balanced(turns(lines, maxc if single else TURN_MAX), maxc)
    else:
        ps = parts(turns(lines, PART_MAX if single else TURN_MAX))
    if single:  # one voice: one block per part, across section breaks too
        for p in ps:
            ts = p["turns"]
            p["turns"] = [{"speaker": ts[0]["speaker"], "first": ts[0]["first"], "last": ts[-1]["last"],
                           "text": " ".join(t["text"] for t in ts)}]
    intro = (["One teacher voice. Paste each part into ElevenLabs text to speech and generate it in one go;",
              "same voice and settings for every part."] if single else
             ["For the ElevenLabs app's multi-speaker text to speech: one speaker card per turn, in this order;",
              "generate each part in one go, with the same voices in every part."])
    md = [f"# Voice parts from `{src}`", ""] + intro + [""]
    for p in ps:
        md += [f"## {p['file']} · {p['section']} ({len(p['turns'])} turns, "
               f"{sum(len(t['text']) for t in p['turns'])} chars)", ""]
        for k, t in enumerate(p["turns"], 1):
            md += [f"**{k}. {t['speaker']}** ({t['first']}–{t['last']})", "```", t["text"], "```", ""]
    md += ["## Line order (for the edit)"] + [f"- {l['id']}: {l['text'][:70]}" for l in lines]
    md = "\n".join(md) + "\n"

    tpl = open(__file__.replace("voice_blocks.py", "voice_blocks_page.html"), encoding="utf-8").read()
    page = tpl.replace("/*DATA*/[]", json.dumps(ps, ensure_ascii=False).replace("</", "<\\/"))
    page = page.replace("{{SRC}}", html.escape(src))
    lesson = {"A9_incoterms": "Incoterms"}.get(src.split("/")[-2], src.split("/")[-2])
    say = SAY.get(lesson) or SAY.get(src.split("/")[-2]) or say_note(src) or '"Into" means times.'
    for k, v in (SINGLE if single else MULTI).items():
        page = page.replace("{{" + k + "}}", v)
    page = page.replace("{{LESSON}}", lesson).replace("{{SAY}}", html.escape(say, quote=False))
    page = page.replace("<title>A1 Voice Blocks</title>", f"<title>{lesson} Voice Parts</title>")
    return md, page, ps, auto


def main(src, md_out, html_out, maxc=None, target=None, keep_tags=False, chapters=False):
    md, page, ps, auto = build(src, maxc, target, keep_tags, chapters)
    open(md_out, "w", encoding="utf-8").write(md)
    open(html_out, "w", encoding="utf-8").write(page)
    for p in ps:
        print(p["file"], p["section"], len(p["turns"]), sum(len(t["text"]) for t in p["turns"]))
    if auto:
        print("kept spelled, as plain they read as words (tools/voice/say_it_right.json keep_spelled):", ", ".join(sorted(auto)))


if __name__ == "__main__":
    a = sys.argv[1:]
    opt = lambda k: int(a[a.index(k) + 1]) if k in a else None
    mx, tg = opt("--max"), opt("--target")
    kt, ch = "--keep-tags" in a, "--chapters" in a
    a = [x for x in a if x not in ("--keep-tags", "--chapters")]
    a = [x for i, x in enumerate(a) if not x.startswith("--") and (i == 0 or not a[i - 1].startswith("--"))]
    main(*a[:3], maxc=mx, target=tg, keep_tags=kt, chapters=ch)
