i=$1; cd /home/user/CAIIB; export NODE_PATH=$(npm root -g) CHROME_BIN=/opt/pw-browsers/chromium; d=.cache/gt/$i; mkdir -p $d
s=$(grep -lE "^# $i " course/bfm/*/*/script_class.md | head -1); bash video/stage/_shared/ensure_fonts.sh video/stage/$i >/dev/null 2>&1
timeout 280 python3 tools/stage/checks/run_checks.py --bundle video/stage/$i --skip-cut --script "$s" --out $d/chk.json > $d/chk.log 2>&1; echo $? > $d/rc
timeout 120 node tools/stage/fit.js $i > $d/fit 2>&1; timeout 120 node tools/stage/unseen.js $i > $d/uns 2>&1
timeout 120 python3 tools/stage/checks/screen_numbers.py $i > $d/num 2>&1; timeout 200 node tools/stage/pauses.js $i $d/pauses.txt > $d/p.log 2>&1; echo done > $d/done
