#!/usr/bin/env python3
"""Make the copy of the mock-test app that goes on the web: .cache/app_dist/ (public files only, never the review notes).

  python3 tools/app/build.py

Writes the file list and a version into sw.js, so a student's phone takes every change as one complete new copy.
Refuses to build if the questions have a fault."""
import hashlib, pathlib, re, shutil, subprocess, sys
R = pathlib.Path(__file__).resolve().parents[2]; SRC = R / 'app/mock'; OUT = R / '.cache/app_dist'
KEEP = {'.html', '.css', '.js', '.png', '.woff2', '.webmanifest', '.txt'}
if subprocess.run(['node', R / 'tools/check/mock_questions.js']).returncode: sys.exit('questions have a fault: not built')
shutil.rmtree(OUT, ignore_errors=True)
files = sorted(p.relative_to(SRC).as_posix() for p in SRC.rglob('*') if p.is_file() and p.suffix in KEEP)
shutil.copytree(SRC, OUT, ignore=lambda d, n: set(n) - {'_headers'})  # Cloudflare's header rules
for f in files: (OUT / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(SRC / f, OUT / f)
html = (OUT / 'index.html').read_text(encoding='utf-8')
(OUT / 'index.html').write_text(re.sub(r'<meta name="claude:search"[^\n]+\n', '', html), encoding='utf-8')
cached = ['./' if f == 'index.html' else f for f in files if f != 'sw.js' and not f.endswith('.txt')]
ver = hashlib.sha256(b''.join((OUT / f).read_bytes() for f in files)).hexdigest()[:12]
sw = (OUT / 'sw.js').read_text(encoding='utf-8'); line = "const VERSION = 'dev', FILES = [];"
assert line in sw
(OUT / 'sw.js').write_text(sw.replace(line, f"const VERSION = '{ver}', FILES = {cached!r};"), encoding='utf-8')
print(f'{OUT.relative_to(R)}: {len(files)} files, {sum((OUT / f).stat().st_size for f in files) // 1024} KB, version {ver}')
