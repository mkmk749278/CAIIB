# give.sh CLASS... : adds r1a to Gemini 1's list and r1b to Gemini 2's
D=research/jaiib/tasks/github_test; G(){ grep '^   `' $D/GEMINI$1.md | grep -oE '((RBWM|AFM)_)?[A-DR0-9a-d]+_r[0-9]+[a-d]' | tr '\n' ' '; }
bash research/jaiib/tasks/gh_give.sh 1 $(G 1) $(for c in "$@"; do echo RBWM_${c}_r1a; done); bash research/jaiib/tasks/gh_give.sh 2 $(G 2) $(for c in "$@"; do echo RBWM_${c}_r1b; done)
