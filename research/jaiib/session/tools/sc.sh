# sc.sh CLASS_ROUND : scores, fixes
f=$(ls .cache/jaiib/listen_in/$1/from*); sed 's/\\//g' $f | grep -iE '(clarity|flow|exam|keep|watch).*[0-9.]+ ?/ ?10' | cut -c1-230; python3 research/jaiib/tasks/take_fixes.py PPB ${1%_*} $f; sed 's/\\//g' $f | sed -n '/Part 3/,$p' | grep -v '^\s*$' | cut -c1-330 | head -20
