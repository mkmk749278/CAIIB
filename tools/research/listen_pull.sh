#!/usr/bin/env bash
# listen_pull.sh : copies new ABM / ABFM / BRBL listening answers from the branch gemini/listen-caiib into research/<s>/inbox and prints their scores.
# For a session without the Drive key; the workflow caiib-listen fills the branch (gh api -X POST repos/<repo>/actions/workflows/caiib-listen.yml/dispatches -f ref=main -f 'inputs[send]=abm B04 r7').
set -e; cd "$(dirname "$0")/../.."; B=gemini/listen-caiib; git fetch -q origin "+refs/heads/$B:refs/remotes/origin/$B" || { echo "no answers yet"; exit 0; }
for f in $(git ls-tree -r --name-only origin/$B -- research | grep '/inbox/gemini_.*_LISTEN_'); do [ -e "$f" ] && continue; git show "origin/$B:$f" > "$f"; echo "$f"; done > .cache/listen_new.txt
[ -s .cache/listen_new.txt ] || { echo "nothing new"; exit 0; }
python3 - <<'P'
import sys; sys.path.insert(0, 'tools/research'); import lock_class
for f in open('.cache/listen_new.txt').read().split(): print(f.split('/')[-1], lock_class.score(open(f).read()))
P
