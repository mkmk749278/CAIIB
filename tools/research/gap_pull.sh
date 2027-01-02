#!/bin/bash
# Fact-gap answers of an elective: pull from Drive, turn .docx into .md, look up every quote on its page.
#   bash tools/research/gap_pull.sh hrm          (again any time: only new answers are checked)
# Answers land in research/<s>/inbox/gemini_<X>_r1.md, the machine's word on each in .cache/gap/<X>.txt
s=$1; S=${s^^}; cd "$(dirname "$0")/../.."; mkdir -p .cache/gap/raw .cache/hweb
tools/drive/drive.sh rclone copy gd:_gemini/handoff .cache/gap/raw --include "${S}_FACTS_GAP_*/from_gemini*" --fast-list
new=()
for d in .cache/gap/raw/*/; do x=$(basename "$d"); o=research/$s/inbox/gemini_${x}_r1.md
  f=$(ls -S "$d"from_gemini_"$x"_r1.md "$d"from_gemini*.md "$d"from_gemini*.docx 2>/dev/null | head -1); [ -f "$d/from_gemini_${x}_r1.md" ] && f="$d/from_gemini_${x}_r1.md"
  [ -n "$f" ] && [ ! -f "$o" ] || continue
  case $f in *.docx) pandoc -t plain --wrap=none "$f" -o "$o";; *) cp "$f" "$o";; esac; new+=("$x"); done
printf '%s\n' "${new[@]}" | xargs -P4 -I{} sh -c 'timeout 110 python3 -I tools/research/web_quotes.py research/'$s'/inbox/gemini_{}_r1.md -v > .cache/gap/{}.txt 2>&1; echo "{} $(head -1 .cache/gap/{}.txt)"'
