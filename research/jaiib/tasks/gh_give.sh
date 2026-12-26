#!/usr/bin/env bash
# gh_give.sh LANE CLASS_ROUND ... : hands waiting listening jobs to Gemini LANE (1-5) through GitHub: job file in github_test/, answer on the branch gemini/listen-LANE,
# job list github_test/GEMINI<LANE>.md, queue state "github". Then commit and merge to main, and the owner pastes one line into that Gemini's chat.
D=research/jaiib/tasks/github_test; L=$1; shift; J=
for x in "$@"; do q=JAIIB_PPB_LISTEN_$x; case $x in RBWM_*|AFM_*|IEIFS_*) q=JAIIB_${x%%_*}_LISTEN_${x#*_};; esac; f=.cache/jaiib/listen/$q.md; [ -f $f ] || { echo "no request $x"; continue; }
sed -E "s#^Save \`from_gemini_.*#Save your answer as \`$D/answers/$x.md\` on the branch \`gemini/listen-$L\`.#" $f > $D/$x.md
( flock 9; sed -i -E "/^$q\t/s/(wait)\$/github/" .cache/jaiib/queue.tsv ) 9>.cache/jaiib/lock; J="$J, \`$x\`"; done
cat > $D/GEMINI$L.md <<M
# Listening jobs through GitHub: Gemini $L

For Gemini $L. The owner asked for this: requests and answers in GitHub, no Drive.

1. Make the branch \`gemini/listen-$L\` from \`main\` (use it if it is there already). Commit only to this branch and only inside
   \`$D/answers/\`. Never commit to \`main\`, never merge, never change another file.
2. Do the jobs one at a time, in this order. Every job is the file \`<name>.md\` in \`$D/\`. Read only that file, line by line: not the answers of another
   Gemini, not the scripts. Skip a job whose answer is already on your branch. Commit after every job, not at the end. After every ten jobs, and after the last one, read this page on
   \`main\` again: new jobs are added all the time, often at the front. Go on by yourself, without asking, until every job on the page has an answer.

   ${J#, }

3. First line of every answer: \`Listener: Gemini $L · Model: <the model you run on now, as the app shows it>\`. If you cannot see it, write \`not known\`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. Quote the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. After the first commit open one pull request from \`gemini/listen-$L\` to \`main\`, title \`Gemini $L listening answers\`. Do not merge it: Claude reads the answers there.
6. In the chat write one line per job: saved or not saved. If GitHub refuses something, write the exact message.
M
echo "Gemini $L: $(echo "$J" | grep -o '`[^`]*`' | wc -l) jobs"
