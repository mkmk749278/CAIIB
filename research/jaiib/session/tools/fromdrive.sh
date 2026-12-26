# fromdrive.sh X... : fetch an answer straight from Drive (X like RBWM_A01_r2a or C11_r5b, optional second arg _T2 in the name)
for x in "$@"; do b=${x%_T[0-9]}; case $b in RBWM_*) s=JAIIB_RBWM_LISTEN_${x#RBWM_};; *) s=JAIIB_PPB_LISTEN_$x;; esac
t=$(mktemp -d); tools/drive/drive.sh rclone copy gd:_gemini/handoff/$s $t --include 'from_gemini*' --drive-export-formats md 2>/dev/null
[ $(cat $t/* 2>/dev/null | wc -c) -gt 1200 ] && { mkdir -p .cache/jaiib/listen_in/$b; cat $t/* > .cache/jaiib/listen_in/$b/from_github.md; echo "got $b: $(sed 's/[\\*]//g' .cache/jaiib/listen_in/$b/from_github.md | grep -oE '[0-9.]+ ?/ ?10' | head -4 | paste -sd' ') $(head -1 .cache/jaiib/listen_in/$b/from_github.md)"; }; done
