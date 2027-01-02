# .cache/gate1.sh C31 r1 : bring, mend, check, pictures
cd /home/user/CAIIB; export NODE_PATH=$(npm root -g) CHROME_BIN=/opt/pw-browsers/chromium; c=$1; I=ABM_$c
bash tools/stage/gate/bring.sh $I $2; mkdir -p .cache/v/sto/$I; [ -d video/stage/$I ] && echo "WAS THERE"; cp -r .cache/g/$I/video/stage/$I video/stage/; tools/drive/drive.sh pull ABM/$c/stage/words.json .cache/v/sto/$I >/dev/null 2>&1
for f in video/stage/$I/chapters/ch*.js; do grep -q "chapters/$(basename $f)" video/stage/$I/*full.html || { mkdir -p .cache/old_ch; mv $f .cache/old_ch/${I}_$(basename $f); }; done; node tools/stage/plain.js $I; node tools/stage/fields.js $I; python3 tools/stage/build_up.py $I; python3 tools/stage/tidy.py $I
(cd /home/user/CAIIB; node tools/stage/spread.js $I .cache/sp_$c >/dev/null; montage .cache/sp_$c/*.png -resize 480x -tile 6x -geometry +4+4 .cache/sh_$c.png) & 
(timeout 110 python3 tools/stage/round_check.py $I --dry > .cache/rc/$c.txt 2>&1) & wait
grep "^- \|faults" .cache/rc/$c.txt | cut -c1-200; mv round_out .cache/ro_$(date +%s)
python3 tools/stage/giveaway.py $I | cut -c1-170; node tools/stage/calc.js $I; node tools/stage/bare.js $I; python3 tools/stage/checks/screen_numbers.py $I 2>&1 | tail -12 | cut -c1-170
