import csv,re,collections
R=list(csv.reader(open('.cache/bj/all.csv')))
drop=r'asked question|exact paper|हूबहू|पूछे गए|memory|questions? asked|with questions covered|paper out|exact exam|previous year|pyq|all questions|actual question|same questions|paper solution|solved paper|review \| 27'
T=[  # fine topics; the first that fits the title
('W1 essay, email, report, precis',r'descriptive|essay|precis|email|report writing|letter writing'),
('I1 interview',r'(po|clerk|bank|ibps|sbi|mock).{0,25}interview|interview.{0,20}(ibps|sbi|bank)'),
('E1 error detection and grammar',r'error|grammar|noun|verb|tense|preposition|english rules'),
('E2 fillers, cloze, phrase, word swap, columns',r'cloze|filler|phrase|word swap|match the column|column based|connector|starters'),
('E3 reading comprehension',r'comprehension|\brc\b|passage'),
('E4 para jumbles and sentence order',r'jumble|rearrang'),
('E5 vocabulary and other English',r'vocab|idiom|editorial|english'),
('R1 syllogism',r'syllog'),('R2 inequalities',r'inequal'),('R3 blood relations',r'blood|रक्त'),
('R4 directions',r'direction'),('R5 coding, new-pattern coding',r'coding|decoding'),
('R6 input-output',r'input'),('R7 data sufficiency, statements, critical reasoning',r'sufficien|statement|critical|assumption|logical'),
('R8 letter and number series in reasoning, order and ranking',r'alpha|alphanumeric|ranking|order and'),
('P1 seating and lines',r'seating|circular|linear|square arrange'),('P2 floors, boxes, days, uncertain puzzles',r'puzzle|floor|box'),
('D1 data interpretation, all kinds',r'\bdi\b|data interpret|caselet|pie chart|bar graph|table chart|tabular|line graph|venn'),
('M1 simplification, approximation, fast sums',r'simplif|approxim|calculation|viral maths|multiplic|square|cube|speed math|fast|without calc'),
('M2 number series',r'number series|missing|wrong series|series'),('M3 quadratic equations',r'quadratic|equation'),
('M4 percentage, profit and loss',r'percent|profit|discount'),('M5 ratio, partnership, average, ages, mixture',r'\bratio|partner|average|\bage|mixture|alligation'),
('M6 simple and compound interest',r'interest'),('M7 time and work, pipes',r'time (and|&) work|pipe|cistern|time work'),
('M8 speed, trains, boats',r'speed|train|boat|time.{0,8}distance'),('M9 mensuration, probability, permutation',r'mensur|probab|permut|combination|geometry'),
('S2 awareness: how much, which topics',r'awareness|current affairs|\bga\b|static|banking a|rbi|economy|budget|npa|financial'),
('S3 computer',r'computer'),
('S4 what the papers looked like',r'analysis|good attempt|cut.?off|my attempts|paper review|exam review|mains review'),
('S1 strategy and study plan',r'strategy|roadmap|study plan|how to|mistakes|tips|syllabus|topper|prepar|time table|routine|sources|journey|select|motivat|mock|plan|notification'),
('R9 reasoning, mixed',r'reasoning'),('M0 maths, mixed',r'.')]
seen=set(); out=collections.defaultdict(list); d=0
for r in sorted(R,key=lambda r:{'en-orig':0,'en-US-orig':0}.get(r[1],1)):
    t=r[-1]
    if r[0] in seen: continue
    seen.add(r[0])
    if re.search(drop,t,re.I): d+=1; continue
    g=next(g for g,x in T if re.search(x,t,re.I)); out[g].append(r)
print('dropped',d)
for g,L in out.items(): print(g,len(L),round(sum(int(r[2]) for r in L)/1e6,1),'MB',collections.Counter(r[1][:2] for r in L).most_common(3))
