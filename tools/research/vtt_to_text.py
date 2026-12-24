#!/usr/bin/env python3
"""YouTube caption files -> one plain text per video with a [m:ss] mark about every 30 s (what Gemini's RECALLS tasks read).

  python3 -I tools/research/vtt_to_text.py <vtt dir> <videos.tsv> <out dir> [--group recall] [--skip DIR ...]

One track per video: the spoken language if it can be told, then Hindi, English, any other (YouTube's auto-dubs give up to 20). Line 1 = id, link, channel, title.
--skip: leave out videos whose <id>.txt is already in these folders (batches sent earlier).
"""
import argparse, html, re
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("vtt"); ap.add_argument("tsv"); ap.add_argument("out")
ap.add_argument("--group"); ap.add_argument("--skip", nargs="*", default=[])
a = ap.parse_args()
out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
done = {f.stem for d in a.skip for f in Path(d).glob("*.txt")}
# Only the spoken language's track has ">>" speaker marks; an auto-dub never does (checked on 6 dubbed videos, 2026-12-22).
rank = lambda f: (0 if "&gt;&gt;" in f.read_text(encoding="utf-8") else 1,
                  next((i for i, l in enumerate((".hi", ".en")) if l in f.name[11:]), 9))
n = words = 0
for row in Path(a.tsv).read_text(encoding="utf-8").splitlines():
    if not row or row.startswith("#"):
        continue
    vid, group, channel, secs, title = row.split("\t")[:5]
    files = sorted((f for f in Path(a.vtt).iterdir() if f.name.startswith(vid) and f.suffix == ".vtt"), key=rank)
    if not files or vid in done or (a.group and group != a.group):
        continue
    text, last, mark, t = [], "", -30, 0
    for line in files[0].read_text(encoding="utf-8").splitlines():
        m = re.match(r"(\d+):(\d\d):(\d\d)[.\d]* -->", line)
        if m:
            t = int(m[1]) * 3600 + int(m[2]) * 60 + int(m[3]); continue
        s = html.unescape(re.sub(r"<[^>]+>", "", line)).strip()
        if not s or s == last or re.match(r"(WEBVTT|Kind:|Language:)", s):  # rolling captions repeat each line
            continue
        if t - mark >= 30:
            text.append(f"\n[{t // 60}:{t % 60:02d}]"); mark = t
        text.append(s); last = s
    body = " ".join(text)
    (out / f"{vid}.txt").write_text(f"{vid} | https://youtu.be/{vid} | {channel} | {title}\n{body}\n", encoding="utf-8")
    n += 1; words += len(body.split())
    if len(body.split()) < int(secs) / 60 * 40:
        print(f"CHECK short: {vid} {len(body.split())} words for {int(secs) // 60} min")
print(f"{n} videos, {words} words -> {out}")
