#!/bin/bash
# after_masters.sh: everything that stands between finished masters and the app, in one go (2 Jan 2027). The GitHub jobs make each master and its app copy by themselves;
# this takes the waiting copies (Drive app/hls) into our store, makes the captions, writes the app's lists and merges. Needs the session with the store key ("Full").
cd "$(dirname "$0")/../.."
python3 tools/app/to_store.py || exit 1
python3 tools/app/captions.py --push | tee /tmp/caps.txt | tail -3
for c in $(grep -i "no captions" /tmp/caps.txt | grep -oE '[a-z]{3,5}/[A-D][0-9]{2}[a-z]?' | sort -u); do   # the words of the class are missing beside the video: take them from Drive
  s=${c%/*}; i=${c#*/}; n=${s^^}_$i; d=video/stage/$n/data; mkdir -p .cache/w/$n "$d"; tools/drive/drive.sh pull ${s^^}/$i/stage/words.json .cache/w/$n >/dev/null; cp "$(find .cache/w/$n -name words.json | head -1)" "$d/$(echo $n | tr A-Z a-z)_words.json"; git add "$d"
done
python3 tools/app/captions.py --push | tail -2; node tools/app/android_content.js; git add app; bash tools/ship.sh "App: finished classes connected" | tail -1
