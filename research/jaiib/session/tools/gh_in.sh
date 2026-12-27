# gh_in.sh: IE&IFS / AFM answers from the GitHub branches of Gemini 1 and 2 -> .cache/lis, and into the Drive folder so that the pool closes the job
cd /home/user/CAIIB; A=research/jaiib/tasks/github_test/answers
for L in 1 2; do git fetch -q origin +gemini/listen-$L:refs/remotes/origin/gemini/listen-$L || continue
for f in $(git ls-tree --name-only origin/gemini/listen-$L $A/ | grep -E '/(IEIFS|AFM)_.*\.md$'); do x=$(basename $f .md); case $x in *_COVER_*) [ -s .cache/cov_in/$x.md ] || { git show origin/gemini/listen-$L:$f > .cache/cov_in/$x.md; echo "github $L $x"; }; continue;; esac; q=JAIIB_${x%%_*}_LISTEN_${x#*_}; ls .cache/lis/${q}__* >/dev/null 2>&1 && continue
git show origin/gemini/listen-$L:$f > .cache/lis/${q}__github.md; timeout 30 tools/drive/drive.sh rclone copyto .cache/lis/${q}__github.md gd:_gemini/handoff/$q/from_gemini_$q.md 2>/dev/null; echo "github $L $x"; done; done
