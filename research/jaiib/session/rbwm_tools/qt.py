"""qt.py TOPIC... : past questions by syllabus topic, e.g. B10.1"""
import csv,sys
for r in csv.reader(open('research/jaiib/rbwm/recalls/answers.csv')):
    if r[1] in sys.argv[1:]: print(r[0][-4:],r[1],r[3][:190],'=>',r[8][:260])
