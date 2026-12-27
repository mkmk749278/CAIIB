#!/bin/bash
# get.sh <out dir> <handoff names...>: every from_gemini* file of a handoff folder as clean text <out>/<name>__<file>.md
o=$1; shift; mkdir -p $o
one(){ n=$1; t=$(mktemp -d); tools/drive/drive.sh rclone copy "gd:_gemini/handoff/$n" $t --include 'from_gemini*' 2>/dev/null
for f in $t/*; do [ -f "$f" ] || continue; b=$(basename "$f"); b=${b%.docx}; b=${b%.md}; b=${b%.md}
 if [[ "$f" == *.docx ]]; then pandoc -t gfm --wrap=none "$f" -o "$o/${n}__$b.md"; else tr -d '\r' < "$f" > "$o/${n}__$b.md"; fi
 python3 - "$o/${n}__$b.md" <<'P'
import re,sys;p=sys.argv[1];t=open(p,encoding='utf-8-sig').read();open(p,'w').write(re.sub(r'[\ue000-\uf8ff\u200b\ufeff\u2060]','',t))
P
done; rm -rf $t; }
for n in "$@"; do one $n & (( $(jobs -r | wc -l) >= 6 )) && wait -n; done; wait
