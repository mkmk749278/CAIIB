# find_line.sh abfm/C "regex" [how many] [width]: spoken lines of a module that match
echo "## $2"; grep -rhoiE "^N[0-9]+[a-z]? · .*($2).*" course/$1 --include=script_class.md --with-filename | sed "s|course/$1/||;s|/script_class.md||;s|^./||" | cut -c1-${4:-260} | head -${3:-4}
