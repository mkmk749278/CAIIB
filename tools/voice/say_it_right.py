"""Make a spoken line safe to paste into ElevenLabs: the TTS sanitizer and the central pronunciation table.

Applied by tools/video/voice_blocks.py to every spoken line when it builds voice_class.md and voice_page_class.html;
script_class.md is never changed (its tags and dashes stay there for the edit). Rules (handoff spec, 2026-12-07):
  1. expression tags such as [warmly], [seriously] are removed (keep_tags=True keeps them: ElevenLabs v3 reads them
     as delivery hints, PLAYBOOK "voice tags", but the owner chose clean text for the course takes, 2026-12-07);
  2. em-dashes and spaced en-dashes become spoken punctuation: paired ones commas, a lone one a colon;
  3. quote marks wrapping a word or phrase are dropped (apostrophes in don't / Meera's stay);
  4. markdown marks * _ ` are dropped;
  5. say_it_right.json: phrase fixes, then acronyms (RBI -> R-B-I), emphasis capitals to lower case (NOT -> not),
     whitelisted words left as written (FEMA, SWIFT), and any other all-capital token spelled letter by letter.

Usage:  python3 tools/voice/say_it_right.py "text …"      (prints the cleaned text and what was auto-spelled)
"""
import json
import os
import re
import sys

TABLE = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "say_it_right.json"), encoding="utf-8"))
DIGITS = "zero one two three four five six seven eight nine".split()
TAG = re.compile(r"\s*\[[a-zA-Z0-9_\s-]+\]\s*")
CAPS = re.compile(r"\b[A-Z]{2,}[0-9]*\b")
PLURAL = re.compile(r"\b([A-Z]{2,})s\b")  # FDs -> F-Ds, AIFIs -> A-I-F-Is


def spell(tok):
    """CET1 -> C-E-T-one"""
    letters = re.match(r"[A-Z]+", tok).group(0)
    tail = [DIGITS[int(d)] for d in tok[len(letters):]]
    return "-".join(list(letters) + tail)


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
    ac, white = TABLE["acronym_normalizations"], set(TABLE["approved_spoken_whitelist"])
    low = set(TABLE["emphasis_lowercase"])

    def one(w):
        if w in ac:
            return ac[w]
        if w in white:
            return w
        if w in low:
            return w.lower()
        auto.add(w)
        return spell(w)
    t = PLURAL.sub(lambda m: m.group(0) if m.group(1) in white else one(m.group(1)) + "s", t)
    return CAPS.sub(lambda m: one(m.group(0)), t)


def clean(text, keep_tags=False, auto=None):
    auto = set() if auto is None else auto
    t = text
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
        print("auto-spelled:", ", ".join(sorted(seen)), file=sys.stderr)
