import re,sys
for c in sys.argv[1:]:
    t=open(f'course/jaiib/ppb/{c[0]}/{c}/script_class.md').read(); print('\n=== '+c); print(' '.join(re.findall(r'(?m)^N\d+\w* · (.*)$',t)))
