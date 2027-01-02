// run from the repo root: NODE_PATH=$(npm root -g) node tools/stage/unseen.js C08b
// words written for a board that no moment of the video ever shows (C08b, 29 Dec 2026: four market-makers spoken, one on screen)
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const id=process.argv[2],dir=`${process.cwd()}/video/stage/${id}`;
const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1280,height:720}});
await p.goto(`file://${dir}/${id.toLowerCase()}_full.html`);await p.evaluate(()=>document.fonts.ready);
const skip=/^(kind|tone|lid|id|icon|k|color|fill|look|align|type|side|state|from|to|dir|mode|style|key|status|layout|dur)$/,want=new Map(),norm=s=>s.replace(/[\s·•✓✗₹¯ˆ\u0304\u0302\u200b\u00a0]+/g,'').toLowerCase();let end=0;
for(const f of fs.readdirSync(dir+'/chapters').filter(f=>f.endsWith('.js'))){const s=fs.readFileSync(`${dir}/chapters/${f}`,'utf8');
for(const m of s.matchAll(/"(?:t|t0|t1|end|start)": *([\d.]+)/g))end=Math.max(end,+m[1]);let key='',lid='',t=0;
for(const m of s.matchAll(/"((?:[^"\\]|\\.)*)"( *:)?|"?start"?: *([\d.]+)/g)){if(m[2]){key=m[1];const v=/^ *([\d.]+)/.exec(s.slice(m.index+m[0].length));if(v&&/^(start|t0|t)$/.test(key))t=+v[1];continue}
if(m[1]===undefined||/(\|\||\?|:|\+|\(|, \[|, "",) ?\[?$/.test(s.slice(Math.max(0,m.index-8),m.index))&&!/" *: *\[?$/.test(s.slice(Math.max(0,m.index-8),m.index)))continue;if(key==='lid'){lid=m[1];continue}let v;try{v=JSON.parse('"'+m[1]+'"')}catch(e){continue}
if(skip.test(key)||norm(v).length<4||/[<>{}=;]|^#|^[a-z_]+$|^[a-z]+[A-Z]\w*$|^N\d+\w?$/.test(v))continue;if(!want.has(norm(v)))want.set(norm(v),[f,lid,t,v])}}
const times=[];for(let t=0;t<=end+3;t+=0.5)times.push(t);
const bad=await p.evaluate(ts=>{const o={};for(const t of ts){window.renderAt(t);for(const e of document.querySelectorAll('svg text')){const m=/NaN|undefined|\[object/.exec(e.textContent);if(m&&o[e.textContent]===undefined)o[e.textContent]=t}}return o},times);
const seen=await p.evaluate(ts=>{const S=new Set();for(const t of ts){window.renderAt(t);S.add([...document.querySelectorAll('svg text')].map(e=>e.textContent).join('').replace(/[\s·•✓✗₹¯ˆ\u0304\u0302\u200b\u00a0]+/g,'').toLowerCase())}return [...S]},times);
let n=0;for(const [k,[f,lid,t,v]] of want)if(!seen.some(s=>s.includes(k))){n++;console.log(`${t.toFixed(2)} UNSEEN ${v}  (${f} ${lid})`)}
for(const [x,t] of Object.entries(bad))console.log(`${t.toFixed(2)} UNSEEN broken text on the board: ${x}`);
console.log(want.size,'texts,',n,'never on screen');await b.close()})()
