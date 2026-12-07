"""Rebuild voice_class.md and voice_page_class.html from every script_class.md under the given folders, then lint.

Usage:  python3 tools/voice/rebuild_class_voice.py [course/bfm/A course/bfm/C …]   (default: A and C, the locked modules)
Run after any change to tools/voice/say_it_right.json or the chunker, then tools/drive/sync_narration.sh, then
re-publish the changed voice pages.
"""
import glob
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "video"))
sys.path.insert(0, os.path.join(ROOT, "tools", "voice"))
import voice_blocks  # noqa: E402
import voice_lint  # noqa: E402

os.chdir(ROOT)
dirs = sys.argv[1:] or ["course/bfm/A", "course/bfm/C"]
for d in dirs:
    for src in sorted(glob.glob(os.path.join(d, "*", "script_class.md"))):
        folder = os.path.dirname(src)
        md, page, ps, auto = voice_blocks.build(src)
        open(os.path.join(folder, "voice_class.md"), "w", encoding="utf-8").write(md)
        open(os.path.join(folder, "voice_page_class.html"), "w", encoding="utf-8").write(page)
        sizes = [sum(len(t["text"]) for t in p["turns"]) for p in ps]
        print(f"{folder}: {len(ps)} parts {sizes}" + (f"  kept spelled {sorted(auto)}" if auto else ""))
sys.exit(voice_lint.main(dirs + ["--fresh"]))
