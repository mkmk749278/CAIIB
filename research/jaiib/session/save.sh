# save.sh : copies the working tools and class sources from .cache/jaiib (temporary machine) into git; pr.sh calls it before every commit
S=research/jaiib/session; mkdir -p $S/tools $S/rbwm_tools $S/ppb_src $S/rbwm_src
cp $(ls .cache/jaiib/*.sh .cache/jaiib/*.py | grep -vE "/e[0-9]\.py") $S/tools/; cp .cache/jaiib/rbwm/*.sh .cache/jaiib/rbwm/*.py $S/rbwm_tools/
for f in $(ls .cache/jaiib | grep -E '^([A-D][0-9]{2}[a-d]?|[A-D]R)\.txt$'); do cp .cache/jaiib/$f $S/ppb_src/; done
cp $(ls .cache/jaiib/rbwm/*.txt | grep -E '/[A-D][0-9]{2}[a-d]?\.txt$') $S/rbwm_src/; cp .cache/jaiib/ppb_ready.txt $S/; ls -d .cache/jaiib/seen_* | xargs -n1 basename > $S/seen.txt
