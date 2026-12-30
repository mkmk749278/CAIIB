// run from the repo root: NODE_PATH=$(npm root -g) node tools/stage/pauses.js D02 out.txt [seconds=2.5]
// for the final gate: every pause of the voice, the words before it, all that stands on the board at its end, and the words after it (is the answer given away?)
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,id,out,g]=process.argv,dir=`${process.cwd()}/video/stage/${id}`;
const w=JSON.parse(fs.readFileSync(`${dir}/data/${id.toLowerCase()}_words.json`)),W=w.words||w,say=(a,b)=>W.slice(Math.max(0,a),b).map(x=>x.word).join(' ');
const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage({viewport:{width:1280,height:720}});await p.goto(`file://${dir}/${id.toLowerCase()}_full.html`);await p.evaluate(()=>document.fonts.ready);let r='';
for(let i=1;i<W.length;i++){const d=W[i].start-W[i-1].end;if(d<(+g||2.5))continue;const t=W[i].start-.35;
const s=await p.evaluate(t=>{window.renderAt(t);const vis=e=>{let o=1;for(let n=e;n&&n.getAttribute;n=n.parentElement){const c=getComputedStyle(n);if(c.display==='none'||c.visibility==='hidden')return 0;o*=+c.opacity}return o>.12&&e.getBoundingClientRect().width>1};return [...document.querySelectorAll('svg text')].filter(vis).map(e=>e.textContent.trim()).filter(Boolean).join(' | ')},t);
r+=`${t.toFixed(1)} ${W[i].line_id} pause ${d.toFixed(1)}s\n  ASKED ${say(i-22,i)}\n  BOARD ${s}\n  THEN  ${say(i,i+14)}\n`}
fs.writeFileSync(out,r);await b.close()})()
