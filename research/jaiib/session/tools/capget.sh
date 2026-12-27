cd /home/user/CAIIB; b=$1; o=.cache/jaiib/cap_in/${b#JAIIB_}; o=$(echo $o | sed 's/_CAPTIONS//'); mkdir -p $o
for f in $(tools/drive/drive.sh rclone lsf --files-only gd:_gemini/handoff/$b --include 'from_gemini*'); do
 if [[ $f == *.docx ]]; then tools/drive/drive.sh rclone cat --drive-export-formats txt "gd:_gemini/handoff/$b/${f%.docx}.txt" > $o/${f%.docx} 2>/dev/null || tools/drive/drive.sh rclone cat "gd:_gemini/handoff/$b/$f" > $o/${f%.docx}.docx
 else tools/drive/drive.sh rclone cat gd:_gemini/handoff/$b/$f > $o/$f; fi; done; echo "$b $(wc -c $o/* | tail -1)"
