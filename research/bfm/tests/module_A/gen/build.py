import importlib, re, collections, itertools
import q1
for m in ['q2','q3','q4','q5','q6','q7','q8','q9']: importlib.import_module(m)
DROP=["An exporter's forward purchase contract (bank buys USD) is to be cance",
 "A resident traveller going to Thailand",
 "An NRI has already repatriated USD 700,000",
 "An importer has no forward cover and retires an import bill",
 "Which of the following is NOT a facility provided by EXIM Bank",
 "FEMA 1999 came into force",
 "What is the main purpose of crystallising"]
Q=[x for x in q1.Q if not any(x['stem'].startswith(d) for d in DROP)]
assert len(Q)==len(q1.Q)-len(DROP)
for x in Q:
    if x['stem'].startswith("An importer retires an import bill. Inter-bank USD/INR offer"): x['ids']=["A1.7","A5.8"]
L="ABCDE"
# rebalance answer letters
def numeric(opts):
    return all(re.match(r'^(Rs|USD|\d|Nil|Monday|Tuesday|Friday|Saturday|Thursday|\d)',o) for o in opts)
cnt=collections.Counter()
order=list(L)
for i,x in enumerate(Q):
    ai=L.index(x['ans'])
    if numeric(x['opts']) or any(o.startswith(('None of','All of')) for o in x['opts']):
        cnt[x['ans']]+=1; continue
    # choose target letter with lowest count (ties broken by rotating preference)
    pref=order[i%5:]+order[:i%5]
    tgt=min(pref,key=lambda l:cnt[l])
    ti=L.index(tgt)
    k=(ti-ai)%5
    o=x['opts']; x['opts']=o[-k:]+o[:-k] if k else o
    assert x['opts'][ti]==o[ai]
    x['ans']=tgt; cnt[tgt]+=1
syl=[l.split()[1] for l in open('/home/user/CAIIB/research/bfm/syllabus_official.md') if re.match(r'- A\d+\.\d+ ',l)]
names={l.split()[1]:l.split(' ',2)[2].strip() for l in open('/home/user/CAIIB/research/bfm/syllabus_official.md') if re.match(r'- A\d+\.\d+ ',l)}
cov=collections.defaultdict(list)
for i,x in enumerate(Q,1):
    assert len(x['opts'])==5 and len(set(x['opts']))==5,(i,x['stem'])
    for d in x['ids']: cov[d].append(i)
missing=[s for s in syl if s not in cov]
n1=sum(x['part']==1 for x in Q); n2=len(Q)-n1
nums=[i for i,x in enumerate(Q,1) if x['num']]
unv=[i for i,x in enumerate(Q,1) if x['unver']]
print('N',len(Q),n1,n2,'num',len(nums),'unver',unv,'missing',missing,collections.Counter(x['ans'] for x in Q))

def fmt_opts(o): return "\n".join(f"   {L[j]}. {t}" for j,t in enumerate(o))
ex=[]
ex.append("# CAIIB Bank Financial Management, Module A (International Banking): Exam Test v1\n")
ex.append("Exam basis: May/June 2027 attempt; rules as at the IIBF cut-off of **31 December 2026** (rules issued and in force by 6 December 2026 are tested; anything issued but in force later is \"issued, coming\").  \n"
f"Questions: {len(Q)} (Part 1: {n1} syllabus-wide; Part 2: {n2} recalled-style). Each question has one correct answer out of five. "
"Calculator allowed: basic 8-function, 12 digits (+ - x / % sqrt Tax+ Tax-). Where a question asks for rounding, follow the rounding stated in that question.  \n"
"Tags show the syllabus sub-topic id (A1.1 to A10.7), the question form, and for Part 2 the recalled-item cluster. Tags are for coverage tracking and give no hint to the answer.\n")
ex.append(f"\n## Part 1: Syllabus-wide (Q1 to Q{n1})\n")
for i,x in enumerate(Q,1):
    if i==n1+1: ex.append(f"\n## Part 2: Recalled-style (Q{n1+1} to Q{len(Q)})\n")
    tag=", ".join(x['ids'])+f" | {x['form']}"+(f" | {x['cluster']}" if x['cluster'] else "")
    ex.append(f"**Q{i}.** [{tag}] {x['stem']}\n\n{fmt_opts(x['opts'])}\n")
open('/home/user/CAIIB/research/bfm/tests/module_A/exam_v1.md','w').write("\n".join(ex)+"\n")

k=[]
k.append("# Module A Exam Test v1: Answer key\n")
k.append(f"For `exam_v1.md` ({len(Q)} questions). Rules as at the 31 Dec 2026 cut-off (checked up to 6 Dec 2026). "
"Every answer cites its primary source; numericals show the working, a second check and the key presses on the 8-function calculator. "
"\"Old figure trap\" marks a distractor that was correct under an earlier rule. Questions marked **UNVERIFIED** rest on market terminology that no primary rule text defines.\n")
k.append(f"\n**Summary.** Questions: {len(Q)} (Part 1: {n1}; Part 2: {n2}). Numericals: {len(nums)} (Q{', Q'.join(map(str,nums))}). UNVERIFIED: {len(unv)} (Q{', Q'.join(map(str,unv))}).\n")
k.append("\n**Answer grid**\n")
rows=[]
for s in range(0,len(Q),10):
    rows.append(" | ".join(f"{i+1}-{Q[i]['ans']}" for i in range(s,min(s+10,len(Q)))))
k.append("\n".join(rows)+"\n")
k.append("\n## Answers with reasons and sources\n")
for i,x in enumerate(Q,1):
    if i==1: k.append("\n### Part 1\n")
    if i==n1+1: k.append("\n### Part 2\n")
    tag=", ".join(x['ids'])+f" | {x['form']}"+(f" | {x['cluster']}" if x['cluster'] else "")
    s=f"**Q{i}. {x['ans']}** [{tag}]{'  **UNVERIFIED**' if x['unver'] else ''}  \n"
    s+=f"Reason: {x['why']}  \n"
    if x['work']: s+=f"Working: {x['work']}  \n"
    if x['trap']: s+=f"Trap: {x['trap']}  \n"
    s+=f"Source: {x['src']}\n"
    k.append(s)
k.append("\n## Coverage table: Module A sub-topics (89) to questions\n")
k.append("| Sub-topic | Syllabus line | Questions |\n|---|---|---|")
for s in syl:
    k.append(f"| {s} | {names[s]} | {', '.join('Q'+str(n) for n in cov[s])} |")
k.append(f"\nAll {len(syl)} Module A sub-topic ids are covered: {'yes' if not missing else 'NO, missing '+str(missing)}. "
f"Ids with two or more questions: {sum(1 for s in syl if len(cov[s])>1)}.\n")
open('/home/user/CAIIB/research/bfm/tests/module_A/key_v1.md','w').write("\n".join(k)+"\n")
import json; json.dump([{**x,'n':i} for i,x in enumerate(Q,1)],open('final.json','w'),indent=0)
