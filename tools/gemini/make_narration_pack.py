#!/usr/bin/env python3
"""Build the Gemini narration pack for one lesson and (with --push) upload it to Drive `_gemini/narration/`.

The owner opens the Gemini app and says: "Read NARRATION_START_HERE.md in my Drive folder CAIIB/_gemini/narration
and do it for lesson C08". Gemini saves its Docs into Drive `_inbox/gemini/C08/`; Claude pulls them with
`tools/gemini/pull_inbox.py C08` (→ .cache/gemini_in/C08/) and checks them with `tools/gemini/narration_check.py C08`.

The pack is BLIND: it never contains our own script for the lesson, so the trial compares two independent versions.

  python3 tools/gemini/make_narration_pack.py C08 [--prev C07b] [--next C08b] [--push]
  python3 tools/gemini/make_narration_pack.py C08 --revise gemini_g1 --push   # revise Gemini's earlier draft

--revise <subfolder of the lesson folder>: adds `<ID>_previous_draft.md` (that folder's script_class.md) and every
review / listener file in it as `<ID>_feedback_<name>.md`; Gemini starts from the draft (rulebook "Revising an earlier
draft"). Every pack carries `listener_prompt.md` for the review loop's listener agents.
"""
import json
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / ".cache/gemini_narration"
BFM = ROOT / "course/bfm"


def folder(lid):
    for p in BFM.glob("*/*/"):
        if p.name == lid and (p / "script_class.md").exists():
            return p
    return None


def order_key(lid):
    m = re.match(r"([A-D])(\d{2})([a-z]?)", lid)
    return (m.group(1), int(m.group(2)), m.group(3)) if m else ("Z", 99, "")


def neighbours(lid):
    mod = lid[0]
    ids = sorted({p.name for p in (BFM / mod).glob(f"{mod}[0-9][0-9]*") if (p / "script_class.md").exists()} | {lid},
                 key=order_key)
    i = ids.index(lid)
    return (ids[i - 1] if i else None), (ids[i + 1] if i + 1 < len(ids) else None)


def spoken(path):
    body = path.read_text(encoding="utf-8").split("\n---\n", 1)[-1]
    return [l for l in body.split("\n") if re.match(r"^N\d{3}[a-z]? · ", l)]


def plan_section(lid):
    text = (BFM / lid[0] / f"plans_{lid[0]}.md").read_text(encoding="utf-8")
    m = re.search(rf"^## {re.escape(lid)} ·.*?(?=^## )", text, re.S | re.M)
    if not m:
        raise SystemExit(f"no plan section for {lid}")
    return m.group(0).strip()


def main(lid, prev, nxt, push, revise=None):
    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir(parents=True)
    dp, dn = neighbours(lid)
    prev, nxt = prev or dp, nxt or dn

    facts = sorted((ROOT / "research/bfm/facts").glob(f"*_{lid}.md"))
    if not facts:
        raise SystemExit(f"no fact sheet research/bfm/facts/*_{lid}.md: write and check it first")
    shutil.copy(facts[0], OUT / f"{lid}_fact_sheet.md")
    (OUT / f"{lid}_plan.md").write_text(plan_section(lid) + "\n", encoding="utf-8")

    nb = [f"# {lid} · neighbours (keep this chain exactly)\n"]
    if prev and folder(prev):
        lines = spoken(folder(prev) / "script_class.md")
        nb += [f"## The previous class ends like this (its last spoken lines)\n",
               "Your warm-up answers this homework, with the same figures, and your greeting picks up the goodbye's promise.\n",
               *[f"> {l}" for l in lines[-6:]], ""]
    if nxt and folder(nxt):
        lines = spoken(folder(nxt) / "script_class.md")
        nb += [f"## The next class opens like this (its first spoken lines)\n",
               "Your close must set exactly the homework it answers (same figures), and your goodbye must end with the "
               "promise its greeting picks up.\n", *[f"> {l}" for l in lines[:5]], ""]
    (OUT / f"{lid}_neighbours.md").write_text("\n".join(nb) + "\n", encoding="utf-8")

    ex = "C07" if lid != "C07" else "A16b"
    shutil.copy(folder(ex) / "script_class.md", OUT / f"example_{ex}_script.md")
    g = [l for l in (BFM / "greetings.md").read_text(encoding="utf-8").split("\n")
         if not l.startswith(f"| {lid} |")]  # blind: drop our own greeting row for this lesson
    (OUT / "greetings_used.md").write_text("\n".join(g), encoding="utf-8")
    known = json.loads((ROOT / "tools/voice/plain_terms.json").read_text())["known"]
    (OUT / "plain_terms.md").write_text(
        "# Short forms that need no full form\n\n" + ", ".join(known) +
        "\n\nEvery other short form is said with its full form (or a plain meaning) the first time it is spoken.\n",
        encoding="utf-8")

    lp = (ROOT / "course/spec/listener_review_prompt.md").read_text(encoding="utf-8")
    prompt = re.search(r"```text\n(.*?)```", lp, re.S).group(1).strip()
    (OUT / "listener_prompt.md").write_text(
        "# Student prompt for the listener reviewers (give it word for word, with the spoken text only)\n\n"
        + prompt + "\n", encoding="utf-8")
    if revise:
        src = folder(lid) / revise
        shutil.copy(src / "script_class.md", OUT / f"{lid}_previous_draft.md")
        key = (src / "blind_key.md").read_text() if (src / "blind_key.md").exists() else ""
        mine = (re.search(r"- ([PQ]) = gemini", key) or [None, None])[1]  # keep feedback on Gemini's own draft only
        for f in sorted(src.glob("*.md")):
            lab = re.search(r"_([PQ])$", f.stem)
            if not f.name.startswith(("listener", "review")) or (lab and mine and lab.group(1) != mine):
                continue
            body = f.read_text(encoding="utf-8")
            if mine:
                body = f"(Feedback on YOUR previous draft, shown to its reviewers as \"Lesson {mine}\".)\n\n" + body
            (OUT / f"{lid}_feedback_{f.stem}.md").write_text(body, encoding="utf-8")

    skill = (ROOT / "tools/gemini/skills/caiib-lesson-narration/SKILL.md").read_text(encoding="utf-8")
    skill = re.sub(r"^---.*?---\n", "", skill, flags=re.S).strip().replace("<ID>", lid)
    files = sorted(p.name for p in OUT.iterdir())
    head = f"""# NARRATION START HERE · Gemini task for the CAIIB BFM course

The owner gives you one line: "Read NARRATION_START_HERE.md and do it for lesson {lid}". Treat it as a **task to
finish on your own**, start to end, including the review loop with parallel reviewer agents. Don't ask questions on the way: where you must choose, pick the safest option and
note it in the self-check. Use your strongest model (Gemini 4 Neon or the best you have). No web research is needed:
the facts are in the fact sheet, already checked; do not add facts from memory.

## Your files (this Drive folder, `CAIIB/_gemini/narration/`)
{" · ".join(files)}. Read **all** of them before writing.

---

# THE RULEBOOK

"""
    (OUT / "NARRATION_START_HERE.md").write_text(head + skill + "\n", encoding="utf-8")
    print(f"pack: {OUT.relative_to(ROOT)} ({len(list(OUT.iterdir()))} files; prev {prev}, next {nxt})")
    if push:
        r = subprocess.run([str(ROOT / "tools/drive/drive.sh"), "sync", "_gemini/narration", str(OUT)],
                           capture_output=True, text=True)
        print(r.stdout[-500:], r.stderr[-500:])


if __name__ == "__main__":
    a = sys.argv[1:]
    get = lambda k: a[a.index(k) + 1] if k in a else None
    main(a[0], get("--prev"), get("--next"), "--push" in a, get("--revise"))
