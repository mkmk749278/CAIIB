// node tools/stage/boards.js <ID>: every board beside the words spoken while it is up. Read it at the final gate: figures of a sum must be on the board and right; the question on the board must be the question asked. Needs .cache/v/sto/<ID>/words.json.
global.window={};const fs=require('fs'),id=process.argv[2],d=`video/stage/${id}/chapters/`;fs.readdirSync(d).sort().forEach(f=>{try{eval(fs.readFileSync(d+f,'utf8'))}catch(e){}});
let w=JSON.parse(fs.readFileSync(`.cache/v/sto/${id}/words.json`));w=Array.isArray(w)?w:(w.words||w.segments);
const C=window[id+'_CHAPTERS'],S=Object.values(C).flat().sort((a,b)=>a.t0-b.t0);
S.forEach((s,i)=>{const e=(S[i+1]||{t0:1e9}).t0;const T=o=>typeof o=='string'?o:Array.isArray(o)?o.map(T).join(' / '):o&&typeof o=='object'?Object.entries(o).filter(([k])=>!/^(t|t0|kind|tone|answer_t|end|hold|at)$/.test(k)).map(([k,v])=>T(v)).filter(Boolean).join(' ; '):'';
console.log(`${s.t0.toFixed(0)} [${s.kind}] ${T(s)}\n   V: ${w.filter(x=>(x.start??x.s??x[1])>=s.t0-.3&&(x.start??x.s??x[1])<e-.3).map(x=>x.word??x.w??x.text??x[0]).join(' ').trim()}`)})
