H () 
{ 
    printf '# %s · "%s" · CLASS EDITION (c1, with cue sheet)\n\n- Status: draft for the listeners\n- Syllabus: %s.\n- Rule / Edition note (opening card): "JAIIB Accounting & Financial Management for Bankers · Module %s · May / June 2027 · rules as on 31 December 2026". %s\n- Story: %s\n- Greeting / goodbye: fresh for %s.\n===\n' "$1" "$2" "$3" "${1:0:1}" "$4" "$5" "$1" > .cache/script_afm/$1.txt;
    cat >> .cache/script_afm/$1.txt
}
