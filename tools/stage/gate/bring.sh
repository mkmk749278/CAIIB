set -- $1 ${2}
b=gemini/stage-$1-$2; git fetch -q --depth 1 origin +$b:refs/tmp/$1 && mkdir -p .cache/g/$1 && git archive refs/tmp/$1 video/stage/$1 | tar x -C .cache/g/$1 && echo $1 $(find .cache/g/$1 -type f | wc -l)
