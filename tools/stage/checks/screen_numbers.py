#!/usr/bin/env python3
"""Every number on screen must be spoken near the moment it shows (29 Dec 2026: B07b showed 15 / 20 / 25 where the voice says
15 / 25 / 10, and a homework card with another sum). Lists the on-screen figures that the voice does not say within a few lines
before or after. A listed figure is a lead: worked steps (460 - 50) are often fine; a figure that belongs to no line is wrong.

  python3 tools/stage/checks/screen_numbers.py B07b [B08 ...]      needs .cache/v/sto/<ID>/words.json (Drive BFM/<ID>/stage)
                                                                   or the bundle's own data/<ID>_words.json
"""
import json, re, subprocess, sys, glob, os
U = dict(zip("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(), range(20)))
T = dict(zip("twenty thirty forty fifty sixty seventy eighty ninety".split(), range(20, 100, 10)))
M = {"thousand": 1000, "lakh": 100000, "crore": None, "million": None, "billion": None}
ORD = {"first":1,"second":2,"third":3,"fourth":4,"half":2,"twice":2,"double":2,"both":2,"once":1,"nil":0,"no":0,"single":1,"quarter":4}
def spoken(text):
    out = set()
    for m in re.findall(r"\d[\d,]*\.?\d*", text): out.add(float(m.replace(",", "").rstrip(".") or 0))
    w = re.findall(r"[a-z]+", text.lower()); i = 0
    while i < len(w):
        if w[i] in ORD: out.add(float(ORD[w[i]]))
        if w[i] in U or w[i] in T or w[i] == "hundred":
            total = cur = 0; parts = []; j = i
            while j < len(w):
                x = w[j]
                if x in U:
                    if cur % 10 and cur % 100 < 100 and j > i and w[j-1] in U: break
                    cur += U[x]
                elif x in T:
                    if j > i and w[j-1] in T: break
                    if j > i and w[j-1] in U and cur < 100: parts.append(cur); total = total * 100 if total else cur * 100; cur = T[x]; j += 1; continue
                    cur += T[x]
                elif x == "hundred": cur = (cur or 1) * 100
                elif x in ("thousand", "lakh"): total += (cur or 1) * M[x]; cur = 0
                elif x == "and" and j + 1 < len(w) and (w[j+1] in U or w[j+1] in T) and w[j-1] in ("hundred", "thousand", "lakh"): pass
                else: break
                j += 1
            v = total + cur; parts.append(cur)
            out.update(float(p) for p in parts)
            if j < len(w) and w[j] == "point":
                k = j + 1; d = ""
                while k < len(w) and (w[k] in U or w[k] in T):
                    if w[k] in T and k + 1 < len(w) and w[k+1] in U and 0 < U[w[k+1]] < 10: d += str(T[w[k]] + U[w[k+1]]); k += 2; continue
                    d += str(U.get(w[k], T.get(w[k]))); k += 1
                if d: v = float(f"{v}.{d}"); j = k
            if w[j:j+3] == ["and", "a", "half"]: v += 0.5; j += 3
            if v == 20 and j < len(w) and w[j] in T:                      # twenty twenty-seven
                y = 2000 + T[w[j]] + (U.get(w[j+1], 0) if j + 1 < len(w) else 0); out.add(float(y))
            out.add(float(v)); i = max(j, i + 1); continue
        i += 1
    return out
def main():
    for I in sys.argv[1:]:
        wf = next(f for f in (f".cache/v/sto/{I}/words.json", *glob.glob(f"video/stage/{I}/data/*words.json")) if os.path.exists(f))
        W = json.load(open(wf))["words"]; seen = {}
        for w in W: seen.setdefault(w["line_id"], [w["start"], w["end"]])[1] = w["end"]
        lines = [(k, a, b) for k, (a, b) in seen.items()]
        sf = glob.glob(f"course/{('bfm_' + I).split('_')[-2].lower()}/*/{I.split('_')[-1]}/script_class.md")[0]; txt = {}
        for l in open(sf, encoding="utf8"):
            m = re.match(r"^(?:- )?\**(N\d+[a-z]?)\**\s*·\s*(.+)", l)
            if m: txt[m.group(1)] = m.group(2)
        js = r"""const fs=require('fs');const d=process.argv[1];const out=[];for(const f of fs.readdirSync(d).sort()){const window={};try{eval(fs.readFileSync(d+'/'+f,'utf8'))}catch(e){continue}
for(const k in window)if(/CHAPTERS/.test(k))for(const a of Object.values(window[k]))for(const sc of a){const go=(o,t,key)=>{if(typeof o==='string'){if(!/tone|kind|align/i.test(key)&&/\d/.test(o))out.push([t,o,f])}else if(Array.isArray(o))o.forEach(x=>go(x,t,key));else if(o&&typeof o==='object'){const b=o.t0??o.t??t;for(const q in o)go(o[q],o[q+'At']??(q==='answer'?o.revealAt:undefined)??b,q)}};go(sc,sc.t0,'')}}console.log(JSON.stringify(out))"""
        sh = json.loads(subprocess.run(["node", "-e", js, f"video/stage/{I}/chapters"], capture_output=True, text=True).stdout)
        allsp = set().union(*(spoken(t) for t in txt.values())); n = 0; print("==", I, len(sh), "texts with figures")
        for t, s, f in sorted(sh, key=lambda x: x[0]):
            i = max([k for k, x in enumerate(lines) if x[1] <= t + 0.6] or [0])
            near = set().union(*(spoken(txt.get(x[0], "")) for x in lines[max(0, i-3):i+4]))
            bad = []
            for m in re.findall(r"\d[\d,]*\.?\d*", s):
                v = float(m.replace(",", "").rstrip("."))
                if any(abs(v - q) < 1e-6 for q in near) or v <= 10 and v == int(v): continue
                if any(abs(v * k - q) < 1e-6 for k in (100, 1000, 0.01, 1e5, 1e-5) for q in near): continue
                bad.append(m + ("" if any(abs(v - q) < 1e-6 for q in allsp) else "!"))
            if bad: n += 1; print(f"{t:8.1f} {lines[i][0]:6} {','.join(bad):14} {s[:90]}")
        print("  ", n, "to look at (! = never spoken in the whole class)")
if __name__ == '__main__': main()
