#!/usr/bin/env python3
"""The notes of a class as a PDF: pages the size of half an A4 sheet, with letters large enough to read on a phone without zooming; two pages print on one A4.

The same notes also come out for paper, as <class>_a4.pdf: whole A4 pages, letters as in a book, two columns, no dark areas (owner, 1 Jan 2027: the phone pages "come not out good" on print).

  python3 tools/app/notes.py bfm/A01 [--push]      reads notes.json beside the class script, writes .cache/notes/bfm/A01.pdf and a picture of every page

notes.json: {"title", "line", "video": YouTube id, "rule", "pages": [{"t": heading, "at": second of the class, "b": [block, …]}]}; a page is one idea. Blocks:
  {"p": text} · {"key": the line to remember} · {"trap": text} · {"row": [[a, b], …], "head": [a, b]} · {"map": {"root", "arms": [[name, [leaf, …]], …]}}
  {"sides": [[small, big, text], [..]]} two halves against each other · {"rungs": [[name, number, how], …], "mid": index} a ladder, top first
  {"calc": {"t", "keys": [..], "a", "note"}} a sum with the keys of a basic calculator · {"steps": [[heading, text], …]} · {"ask": [text, …]} numbered questions · {"gaps": [[question, answer], …]} say it from memory
**Bold** works in every text. A page that runs over its foot stops the job: cut or split it, never make the letters smaller.
--push puts the file into our own store (the gate gives it out at /notes/…) and its mark into app/stream/extras.json; then tools/app/android_content.js and merge."""
import base64, hashlib, html, io, json, os, pathlib, re, subprocess, sys
import segno
R = pathlib.Path(__file__).resolve().parents[2]; F = R / 'app/android/app/src/main/res/font'
name = sys.argv[1]; sid, cid = name.split('/'); SUB = {'bfm': 'CAIIB · BFM', 'abm': 'CAIIB · ABM', 'abfm': 'CAIIB · ABFM', 'brbl': 'CAIIB · BRBL', 'ppb': 'JAIIB · PPB', 'rbwm': 'JAIIB · RBWM', 'ieifs': 'JAIIB · IE & IFS', 'afm': 'JAIIB · AFM'}
src = next(p for p in (R / f"course/{sid if sid in ('bfm', 'abm', 'abfm', 'brbl') else 'jaiib/' + sid}").glob('*/*/notes.json') if json.loads(p.read_text())['id'] == cid); N = json.loads(src.read_text())
def e(s): return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', html.escape(s, quote=False))
def qr(u): b = io.BytesIO(); segno.make(u, error='m').save(b, kind='svg', border=0, dark='#111113', xmldecl=False, svgns=True, omitsize=True); return b.getvalue().decode()
def link(at=0): return f"https://youtu.be/{N['video']}" + (f'?t={at}' if at else '') if N.get('video') else 'https://officeros.in'
def mm(s): return f'{s // 60}:{s % 60:02d}'
def block(b):
    k = next(x for x in b if x not in ('head', 'mid', 'from')); v = b[k]
    if k == 'p': return f'<p>{e(v)}</p>'
    if k == 'key': return f'<p class="key">{e(v)}</p>'
    if k == 'trap': return f'<div class="trap"><i>Trap</i><p>{e(v)}</p></div>'
    if k == 'row': return '<table>' + (('<tr>' + ''.join(f'<th>{e(x)}</th>' for x in b['head']) + '</tr>') if 'head' in b else '') + ''.join('<tr>' + ''.join(f'<td>{e(x)}</td>' for x in r) + '</tr>' for r in v) + '</table>'
    if k == 'map': return f'<div class="map"><svg></svg><div class="root">{e(v["root"])}</div>' + ''.join(f'<div class="arm"><b>{e(t)}</b>' + ''.join(f'<span>{e(x)}</span>' for x in L) + '</div>' for t, L in v['arms']) + '</div>'
    if k == 'sides': return '<div class="sides">' + ''.join(f'<div class="s{i}"><small>{e(a)}</small><strong>{e(t)}</strong><p>{e(x)}</p></div>' for i, (a, t, x) in enumerate(v)) + '</div>'
    if k == 'rungs': return '<div class="rungs">' + ''.join(f'<div class="{"mid" if i == b.get("mid") else ""}" style="--d:{abs(i - b.get("mid", 0))}"><b>{e(n)}</b><strong>{e(x)}</strong><span>{e(h)}</span></div>' for i, (n, x, h) in enumerate(v)) + '</div>'
    if k == 'calc': return f'<div class="calc"><b>{e(v["t"])}</b><div>' + ''.join(f'<kbd class="{"" if re.match(r"[0-9]", x) else "op"}">{e(x)}</kbd>' for x in v['keys']) + f'<strong>{e(v["a"])}</strong></div>' + (f'<span>{e(v["note"])}</span>' if 'note' in v else '') + '</div>'
    if k == 'steps': return '<ol class="steps">' + ''.join(f'<li><b>{e(t)}</b><p>{e(x)}</p></li>' for t, x in v) + '</ol>'
    if k == 'ask': return f'<ol class="ask" start="{b.get("from", 1)}" style="counter-reset:n {b.get("from", 1) - 1}">' + ''.join(f'<li>{e(x)}</li>' for x in v) + '</ol>'
    if k == 'gaps': return '<div class="gaps">' + ''.join(f'<div><p>{e(q)}</p><b>{e(a)}</b></div>' for q, a in v) + '</div>'
    sys.exit('not known: ' + k)
n = len(N['pages']); out = []
for i, p in enumerate(N['pages']):
    at = f'<a href="{link(p["at"])}">Watch from {mm(p["at"])}</a>' if 'at' in p else ''
    top = f'<header class="first"><div><small>{SUB[sid]} · Module {cid[0]}</small><h1>{e(N["title"])}</h1><p>{e(N["line"])}</p></div><a class="qr" href="{link()}">{qr(link())}<span>Watch the class</span></a></header>' if i == 0 else f'<h2>{e(p["t"])}</h2>'
    out.append(f'<section>{top}<main>{"".join(block(b) for b in p["b"])}</main><footer><span>OfficerOS · {sid.upper()} {cid} · {i + 1} of {n}</span>{at if i else "<span>" + e(N["rule"]) + "</span>"}</footer></section>')
font = ''.join(f"@font-face{{font-family:S;font-weight:{w};src:url(data:font/ttf;base64,{base64.b64encode((F / f'dm_sans_{w}.ttf').read_bytes()).decode()})}}" for w in (400, 500, 700))
CSS = """@page{size:420pt 595pt;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font:400 14.5pt/1.42 S;color:#111113;-webkit-print-color-adjust:exact}b,strong{font-weight:700}i{font-style:normal}a{color:#2f5be0;text-decoration:none}
section{width:420pt;height:595pt;padding:30pt 30pt 20pt;display:flex;flex-direction:column;break-after:page;overflow:hidden}section:last-child{break-after:auto}
main{flex:1;min-height:0;display:flex;flex-direction:column;gap:13pt}footer{display:flex;justify-content:space-between;gap:10pt;font-size:10pt;color:#65656e;padding-top:9pt;white-space:nowrap}footer a{font-weight:500}
h2{font-size:23pt;line-height:1.14;letter-spacing:-.02em;margin-bottom:13pt}h1{font-size:25pt;line-height:1.1;letter-spacing:-.025em;margin:5pt 0 7pt}small{font-size:11pt;font-weight:500;color:#65656e}
.first{display:flex;gap:16pt;justify-content:space-between;margin-bottom:12pt}.first p{color:#65656e;font-size:13pt;line-height:1.35}.qr{flex:none;width:74pt;text-align:center;font-size:9pt;font-weight:500}.qr svg{display:block;width:74pt;height:74pt;margin-bottom:4pt}
.key{font-size:18pt;line-height:1.28;font-weight:700;letter-spacing:-.012em}.trap{background:#fff4dc;border-radius:12pt;padding:11pt 14pt}.trap i{font-size:11pt;font-weight:700;color:#8a5a00}
table{width:100%;border-collapse:collapse}td,th{text-align:left;vertical-align:top;padding:7.5pt 10pt 7.5pt 0;border-bottom:.8pt solid #e4e4e8;line-height:1.32}td:last-child{font-weight:500;padding-right:0}th{font-size:11pt;color:#65656e;font-weight:500;padding-top:0}
.map{position:relative;flex:1;display:grid;grid-template-columns:1fr 1fr;gap:12pt 26pt;align-content:space-between}.map svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.map path{fill:none;stroke:#2f5be0;stroke-width:1.6pt;opacity:.55}
.root{position:relative;grid-column:1/-1;grid-row:2;justify-self:center;background:#111113;color:#fff;border-radius:99pt;padding:9pt 20pt;font-weight:700;font-size:16pt}.arm{position:relative;background:#f5f5f6;border-radius:13pt;padding:11pt 12pt;font-size:12.5pt;line-height:1.32}.arm b{display:block;font-size:14pt;margin-bottom:4pt;color:#2f5be0}.arm span{display:block;padding:2.2pt 0}
.sides{display:grid;grid-template-columns:1fr 1fr;gap:10pt}.sides div{border-radius:13pt;padding:13pt;background:#f5f5f6}.sides .s1{background:#111113;color:#fff}.sides .s1 small{color:#b9b9c1}.sides strong{display:block;font-size:20pt;line-height:1.15;margin:3pt 0 6pt}.sides p{font-size:13pt;line-height:1.35}
.rungs{display:flex;flex-direction:column;gap:7pt}.rungs div{display:grid;grid-template-columns:1fr auto;gap:0 12pt;align-items:baseline;background:color-mix(in srgb,#2f5be0 calc(5% + var(--d)*7%),#fff);border-radius:11pt;padding:9pt 14pt}.rungs .mid{background:#111113;color:#fff}.rungs b{font-size:16pt}.rungs strong{font-size:18pt;font-variant-numeric:tabular-nums}.rungs span{grid-column:1/-1;font-size:12pt;color:#4b4b55;line-height:1.3}.rungs .mid span{color:#c9c9d0}
.calc{background:#f5f5f6;border-radius:13pt;padding:11pt 13pt}.calc div{display:flex;flex-wrap:wrap;gap:5pt;align-items:center;margin-top:7pt}kbd{font:500 13pt S;background:#fff;border:.8pt solid #dcdce1;border-bottom-width:2pt;border-radius:7pt;padding:3pt 8pt;font-variant-numeric:tabular-nums}.op{background:#e4eaff;border-color:#c6d3ff}.calc strong{font-size:17pt;margin-left:5pt}.calc span{display:block;font-size:12pt;color:#4b4b55;margin-top:6pt;line-height:1.32}
ol{list-style:none;display:flex;flex-direction:column;gap:11pt}.steps{counter-reset:n}li{counter-increment:n;position:relative;padding-left:32pt}li:before{content:counter(n);position:absolute;left:0;top:0;width:21pt;height:21pt;border-radius:50%;background:#111113;color:#fff;font:700 11.5pt/21pt S;text-align:center}.ask li{line-height:1.38}
.gaps{display:flex;flex-direction:column;flex:1;justify-content:space-between}.gaps div{display:grid;grid-template-columns:1fr 1fr;gap:12pt;border-bottom:.8pt solid #e4e4e8;padding:6.5pt 0;line-height:1.3;font-size:13.5pt}.gaps b{font-weight:700}"""
JS = """window.lines=()=>document.querySelectorAll('.map').forEach(m=>{const a=[...m.querySelectorAll('.arm')],h=Math.ceil(a.length/2),r=m.querySelector('.root'),up=Math.ceil(h/2);a.forEach((x,i)=>{const w=Math.floor(i/2);x.style.gridRow=w<up?w+1:w+2;x.style.gridColumn=i%2+1});r.style.gridRow=up+1;
const M=m.getBoundingClientRect(),c=r.getBoundingClientRect();let d='';const z=M.width/m.offsetWidth||1;a.forEach((x,i)=>{const b=x.getBoundingClientRect(),top=b.top<c.top,y0=(top?c.top:c.bottom)-M.top,y1=(top?b.bottom:b.top)-M.top,x0=c.left+c.width/2-M.left,x1=b.left+b.width/2-M.left,q=(y0+y1)/2,s=v=>(v/z).toFixed(1);d+=`<path d="M${s(x0)},${s(y0)}C${s(x0)},${s(q)} ${s(x1)},${s(q)} ${s(x1)},${s(y1)}"/>`});m.querySelector('svg').innerHTML=d});document.fonts.ready.then(lines)"""
O = R / f'.cache/notes/{sid}'; O.mkdir(parents=True, exist_ok=True); h = O / f'{cid}.html'
h.write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>OfficerOS {sid.upper()} {cid}: {html.escape(N["title"])}</title><style>{font}{CSS}</style>{"".join(out)}<script>{JS}</script></html>', encoding='utf-8')
# the paper version: one flow in two columns, in black with thin lines, questions and answers at the end
body = re.sub(r'(Check|Turn to|See) the next page( after)?\.|before checking the next page', lambda m: 'before you look at the answers' if m[0][0] == 'b' else 'The answers come after them.', ''.join(f'<div class="idea{" wide" if "map" in p["b"][0] else ""}"><h2>{e(p["t"])}{f"<a href={link(p['at'])}>{mm(p['at'])}</a>" if "at" in p else ""}</h2>' + ''.join(block(b) for b in p['b']) + '</div>' for p in N['pages'])).replace('The next page has the answers.', 'The answers come after them.').replace('Go back to that page', 'Go back to that part')
A4 = CSS[CSS.index('*{box-sizing'):] + """@page{size:A4}body{font-size:10.2pt;line-height:1.38}
.first{margin-bottom:10pt;border-bottom:1.2pt solid #111113;padding-bottom:9pt}.first h1{font-size:21pt;margin:2pt 0 3pt}.first p{font-size:10.5pt}.first small{font-size:9pt}.qr{width:56pt;font-size:7.5pt}.qr svg{width:56pt;height:56pt;margin-bottom:2pt}
.flow{columns:2;column-gap:20pt;column-rule:.5pt solid #d5d5da}.idea{margin-bottom:14pt;display:flow-root}.idea>*{margin-bottom:7pt;break-inside:avoid}.idea>ol,.idea>table,.idea>.gaps{break-inside:auto}tr,li{break-inside:avoid}tr:has(th),.idea>p:has(+div),.idea>p:has(+ol),.idea>p:has(+table),.idea>.key:has(+table){break-after:avoid}.mine{break-before:avoid}.mine div{height:21pt;border-bottom:.5pt solid #b9b9c1;break-inside:avoid}h2{font-size:13pt;margin-bottom:6pt;break-after:avoid;display:flex;justify-content:space-between;align-items:baseline;gap:8pt}h2 a{font-size:8.5pt;font-weight:500;letter-spacing:0;color:#65656e}h2 a:before{content:"video "}
.wide{column-span:all;margin-bottom:14pt}.wide .map{display:grid;grid-template-columns:repeat(4,1fr);gap:20pt 9pt}.wide .root{grid-row:1;background:none;color:#111113;border:1.3pt solid #111113;font-size:11.5pt;padding:4pt 14pt}.arm{background:none;border:.8pt solid #8a8a93;border-radius:8pt;padding:7pt 8pt;font-size:9.3pt}.arm b{font-size:10.5pt;color:#111113;margin-bottom:2pt}.arm span{padding:1.2pt 0}.map path{stroke:#8a8a93;stroke-width:.9pt;opacity:1}
.key{font-size:11.2pt;border-left:2.4pt solid #111113;padding-left:8pt}.trap{background:none;border:.9pt dashed #55555e;border-radius:7pt;padding:6pt 9pt}.trap i{color:#111113;font-size:9pt;float:left;margin-right:6pt;line-height:14pt;text-transform:uppercase;letter-spacing:.04em}td,th{padding:4pt 7pt 4pt 0;line-height:1.28}th{font-size:8.5pt}td:last-child{font-weight:700}
.sides{gap:7pt}.sides div,.sides .s1{background:none;color:#111113;border:.8pt solid #8a8a93;border-radius:8pt;padding:7pt 8pt}.sides small,.sides .s1 small{font-size:8.5pt;color:#65656e}.sides strong{font-size:12.5pt;margin:1pt 0 2pt}.sides p{font-size:9.5pt}
.rungs{gap:0;border:.8pt solid #8a8a93;border-radius:8pt;overflow:hidden}.rungs div,.rungs .mid{background:none;color:#111113;border-radius:0;padding:4.5pt 9pt;border-bottom:.6pt solid #d5d5da}.rungs div:last-child{border:0}.rungs .mid{background:#ededf0}.rungs b,.rungs strong{font-size:10.8pt}.rungs span,.rungs .mid span{font-size:8.8pt;color:#4b4b55}
.calc{background:none;padding:0 0 0 1pt}.calc b{font-size:9.8pt}.calc div{margin-top:3pt;gap:3pt}kbd,.op{font-size:9.2pt;padding:1.5pt 5pt;border:.7pt solid #8a8a93;border-radius:4pt;background:none}.calc strong{font-size:11pt;margin-left:3pt}.calc span{font-size:8.8pt;margin-top:2pt}
ol{gap:5pt}li{padding-left:19pt}li:before{width:13pt;height:13pt;background:none;border:.9pt solid #111113;color:#111113;font-size:7.8pt;line-height:11.4pt}.gaps{display:block}.gaps div{font-size:9.6pt;padding:3.6pt 0;gap:8pt;break-inside:avoid}"""
JA = JS.replace("const a=[...m.querySelectorAll('.arm')],h=Math.ceil(a.length/2),r=m.querySelector('.root'),up=Math.ceil(h/2);a.forEach((x,i)=>{const w=Math.floor(i/2);x.style.gridRow=w<up?w+1:w+2;x.style.gridColumn=i%2+1});r.style.gridRow=up+1;", "const a=[...m.querySelectorAll('.arm')],r=m.querySelector('.root');m.style.gridTemplateColumns=`repeat(${Math.min(a.length,a.length>5?3:5)},1fr)`;")
h4 = O / f'{cid}_a4.html'; head4 = out[0][out[0].index('<header'):out[0].index('</header>') + 9]
h4.write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>OfficerOS {sid.upper()} {cid}, to print: {html.escape(N["title"])}</title><style>{font}{A4}</style>{head4}<div class="flow">{body}<div class="mine"><h2>My own notes</h2></div></div><script>{JA}</script></html>', encoding='utf-8')
foot = f'<div style="font:8px sans-serif;color:#555;width:100%;padding:0 14mm;display:flex;justify-content:space-between"><span>OfficerOS · {sid.upper()} {cid} · {html.escape(N["rule"])}</span><span><span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'
run = """const {chromium}=require('playwright');(async()=>{const [f,o,f4,foot]=process.argv.slice(1),b=await chromium.launch(),p=await b.newPage({viewport:{width:560,height:794}});await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(100);
const bad=await p.evaluate(()=>[...document.querySelectorAll('section')].map((s,i)=>{const m=s.querySelector('main'),over=()=>m.scrollHeight>m.clientHeight+1||s.scrollWidth>s.clientWidth+1||[...s.querySelectorAll('main *')].some(x=>x.getBoundingClientRect().right>s.getBoundingClientRect().right-38);
if(!over())return null;for(const z of i?[.95,.9,.86]:[.95,.9,.85,.8]){m.style.zoom=z;if(!over()){lines();return null}}m.style.zoom='';const top=m.getBoundingClientRect().top,h=m.clientHeight,k=[...m.children];return{page:i,blocks:k.length,fit:k.filter(x=>x.getBoundingClientRect().bottom<=top+h+1).length,rows:k.length==1?k[0].querySelectorAll('tr,.gaps>div,li').length:0}}).filter(Boolean));
if(bad.length){console.error('SPLIT '+JSON.stringify(bad));await b.close();process.exit(3)}
const s=await p.$$('section');for(let i=0;i<s.length;i++)await s[i].screenshot({path:`${o}_${String(i+1).padStart(2,'0')}.png`});await p.pdf({path:o+'.pdf',preferCSSPageSize:true,printBackground:true,tagged:true,outline:true});await p.setViewportSize({width:688,height:1000});await p.goto('file://'+f4);await p.evaluate(()=>document.fonts.ready);await p.emulateMedia({media:'print'});await p.waitForTimeout(100);const fs=require('fs'),count=b=>(b.toString('latin1').match(/\\/Type\\s*\\/Page\\b/g)||[]).length,print=async n=>{await p.evaluate(n=>{const m=document.querySelector('.mine');m.hidden=!n;m.querySelectorAll('div').forEach(x=>x.remove());for(let i=0;i<n;i++)m.append(document.createElement('div'))},n);return p.pdf({format:'A4',printBackground:true,tagged:true,displayHeaderFooter:true,headerTemplate:'<i></i>',footerTemplate:foot,margin:{top:'12mm',bottom:'14mm',left:'14mm',right:'14mm'}})};let best=await print(0);const k=count(best);for(const n of [60,48,38,30,24,18,13,9,6]){const q=await print(n);if(count(q)===k){best=q;break}}fs.writeFileSync(o+'_a4.pdf',best);console.log('A4:',k,'pages');await b.close();})()"""
for old in O.glob(cid + '_*.png'): old.unlink()
r = subprocess.run(['node', '-e', run, str(h), str(O / cid), str(h4), foot], env={**os.environ, 'NODE_PATH': subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()}, capture_output=True, text=True); print(r.stdout, end='')
if r.returncode == 3:  # a page holds too much even with slightly smaller letters: its last blocks (or half its rows) go to a page of their own
    for s in reversed(json.loads(r.stderr[r.stderr.index('SPLIT ') + 6:])):
        p = N['pages'][s['page']]; B = p['b']
        if s['page'] == 0 or len(sys.argv) > 2 and sys.argv[-1] == '--again3': sys.exit(f"NOT READY: page {s['page'] + 1} runs over")
        k = next(x for x in B[0] if x in ('row', 'gaps', 'ask', 'steps', 'rungs', 'calc', 'p', 'map', 'sides', 'key', 'trap'))
        if len(B) > 1: cut = min(max(s['fit'], 1), len(B) - 1); one, two = B[:cut], B[cut:]
        elif k in ('row', 'gaps', 'ask', 'steps') and len(B[0][k]) > 3: h = (len(B[0][k]) + 1) // 2; one, two = [{**B[0], k: B[0][k][:h]}], [{**B[0], k: B[0][k][h:], **({'from': h + 1} if k == 'ask' else {})}]
        else: sys.exit(f"NOT READY: page {s['page'] + 1} runs over")
        p['b'] = one; N['pages'].insert(s['page'] + 1, {**p, 't': re.sub(r', part \d$', '', p['t']) + ', part 2', 'b': two})
    src.write_text(re.sub(r'\n {5,}', ' ', json.dumps(N, ensure_ascii=False, indent=1)) + '\n', encoding='utf-8')
    last = sys.argv[-1]; os.execv(sys.executable, [sys.executable, *[x for x in sys.argv if not x.startswith('--again')], '--again' + str(int(last[7:]) + 1 if last.startswith('--again') else 1)])
if r.returncode: print(r.stderr[-600:], file=sys.stderr)
pdf = O / f'{cid}.pdf'; print(pdf, n, 'pages', pdf.stat().st_size >> 10, 'KB')
if r.returncode: sys.exit('NOT READY: a page runs over')
if '--push' in sys.argv:
    for d, f in (('notes', pdf), ('print', O / f'{cid}_a4.pdf')): subprocess.run([sys.executable, R / 'tools/app/r2_push.py', 'file', f'{d}/{name}.pdf', f], check=True)
    X = R / 'app/stream/extras.json'; x = json.loads(X.read_text()); x.setdefault(name, {}).update(pdf=hashlib.sha256(h.read_bytes() + h4.read_bytes()).hexdigest()[:8], pp=n); X.write_text(json.dumps(x, indent=0, sort_keys=True) + '\n')
