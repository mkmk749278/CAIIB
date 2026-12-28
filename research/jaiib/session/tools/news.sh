# news.sh: listens in .cache/lis not read yet, of classes that are not locked (seen.txt remembers)
cd /home/user/CAIIB; for f in $(find .cache/lis -name 'JAIIB_*' -newermt "${1:-2026-12-28 02:25}"); do x=$(basename $f); case $x in *superseded*) continue;; esac; x=${x%%__*}; x=${x#JAIIB_}; p=${x%%_*}; k=${x#*_LISTEN_}; grep -qx "${p}_$k" .cache/seen.txt && continue
c=${k%%_*}; d=$(echo $p | tr A-Z a-z); echo "${p}_$k" >> .cache/seen.txt; grep -qE "^- Status: .{0,12}LOCKED" course/jaiib/$d/${c:0:1}/$c/script_class.md && { echo "$p $k LOCKED"; continue; }; P=$p bash .cache/fx.sh $p $k; done
