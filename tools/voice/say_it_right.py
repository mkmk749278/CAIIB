"""Make a spoken line safe to paste into ElevenLabs: the TTS sanitizer and the central pronunciation table.

Applied by tools/video/voice_blocks.py to every spoken line when it builds voice_class.md and voice_page_class.html;
script_class.md is never changed. Rules (owner, 2026-12-07):
  1. expression tags such as [warmly], [seriously] are removed (keep_tags=True keeps them);
  2. em-dashes and spaced en-dashes become spoken punctuation: paired ones commas, a lone one a colon;
  3. quote marks wrapping a word or phrase are dropped (apostrophes in don't / Meera's stay);
  4. markdown marks * _ ` are dropped;
  5. acronyms written plain so the voice reads them naturally: C-C-I-L -> CCIL, R-B-I's -> RBI's, A-I-F-Is -> AIFIs
     (owner: "R-B-I … our audio speaks R space B space I, then it feels robotic"); a chain that would become an
     English word (AS seventeen, FAR, ERIC, US) keeps its hyphens; emphasis capitals are lowered (NOT -> not);
     phrase fixes from say_it_right.json (bps -> basis points, Form VIII -> Form eight);
  6. expressive stretches (owner, 2026-12-09; PLAYBOOK §5b): a word marked with a caret in the script (Okay^, But^)
     becomes its stretch from say_it_right.json "stretch" (Okkkkkkk, Buttttt) only with stretch=True, which
     voice_blocks.py passes for the ElevenLabs text; everywhere else (captions, timeline) the plain word is kept.

Usage:  python3 tools/voice/say_it_right.py "text …"      (prints the cleaned text and what was kept spelled)
"""
import json
import os
import re
import sys

TABLE = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "say_it_right.json"), encoding="utf-8"))
TAG = re.compile(r"\s*\[[a-zA-Z0-9_\s-]+\]\s*")
CHAIN = re.compile(r"(?<![\w-])([A-Z](?:-[A-Z])+)(s?)\b")   # C-C-I-L, A-I-F-Is, R-B-I's
WORD = re.compile(r"(?<!-)\b[A-Z]{2,}\b(?!-)")
MARK = re.compile(r"\b([A-Za-z]+)\^")   # Okay^ -> stretched in the voice text, plain elsewhere   # FAY-ma, MY-bor are respellings: left alone


def dashes(t):
    """Paired dashes (an aside) become commas; a lone dash before an explanation becomes a colon, after a one-word
    answer ("No—…") a comma; a full stop, colon or comma already there wins."""
    t = re.sub(r"(\d)–(\d)", r"\1-\2", t)                   # 3–3 tie
    t = re.sub(r"\s*—\s*|\s+–\s+", " — ", t)
    out = []
    for sent in re.split(r"(?<=[.?!])\s+", t):
        n = sent.count(" — ")
        if n == 1:
            head = sent.split(" — ")[0]
            sep = ", " if len(head.split()) == 1 or head[-1:] in ",.;:!?" else ": "
            sent = sent.replace(" — ", sep)
        sent = re.sub(r"([,.;:!?]) — ", r"\1 ", sent)
        out.append(sent.replace(" — ", ", "))
    return " ".join(out)


def quotes(t):
    t = re.sub(r"[“”\"]", "", t)
    t = re.sub(r"(?<![A-Za-z0-9])['‘]([^'‘’]+?)['’](?![A-Za-z0-9])", r"\1", t)
    return t


def caps(t, auto):
    keep, ac = set(TABLE["keep_spelled"]), TABLE["acronym_normalizations"]
    low = set(TABLE["emphasis_lowercase"])

    def chain(m):
        w = m.group(1).replace("-", "")
        return m.group(0) if w in keep else w + m.group(2)

    def word(m):
        w = m.group(0)
        if w in ac:
            return ac[w]
        if w in low:
            return w.lower()
        if w in keep and w not in ("PAN",):
            auto.add(w)
            return "-".join(w)
        return w
    t = CHAIN.sub(chain, t)
    return WORD.sub(word, t)


def stretches(t, stretch):
    """Okay^ -> Okkkkkkk (stretch=True, voice text) or Okay (captions, timeline). An unlisted word just loses the mark."""
    table = TABLE.get("stretch", {})

    def one(m):
        w = m.group(1)
        if not stretch or w.lower() not in table:
            return w
        s = table[w.lower()]
        return s if w[0].isupper() else s.lower()
    return MARK.sub(one, t)


def clean(text, keep_tags=False, auto=None, stretch=False):
    auto = set() if auto is None else auto
    t = stretches(text, stretch)
    if not keep_tags:
        t = TAG.sub(" ", t)
    t = dashes(t)
    t = quotes(t)
    t = re.sub(r"[*_`]", "", t)
    for pat, rep in TABLE["phrase_fixes"].items():
        t = re.sub(pat, rep, t)
    t = caps(t, auto)
    t = re.sub(r"\s+([,.;:!?])", r"\1", t)
    t = re.sub(r",\s*,", ",", t)
    return " ".join(t.split())


if __name__ == "__main__":
    seen = set()
    print(clean(" ".join(sys.argv[1:]) or sys.stdin.read(), auto=seen))
    if seen:
        print("kept spelled (would read as a word):", ", ".join(sorted(seen)), file=sys.stderr)
