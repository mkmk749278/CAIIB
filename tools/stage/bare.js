// run from the repo root: NODE_PATH=$(npm root -g) node tools/stage/bare.js B04b [seconds]
// stretches where the title stands alone, or with one box only in a closing map (B04b, 2 Jan 2027: a map without branches for 12 s)
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const id=process.argv[2],min=+(process.argv[3]||7),dir=`${process.cwd()}/video/stage/${id}`;
const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1280,height:720}});
await p.goto(`file://${dir}/${id.toLowerCase()}_full.html`);let end=0;
for(const f of fs.readdirSync(dir+'/chapters'))for(const m of fs.readFileSync(`${dir}/chapters/${f}`,'utf8').matchAll(/"?(?:t0|t1|t|end)"?: *([\d.]+)/g))end=Math.max(end,+m[1]);
const ts=[];for(let t=1;t<=end;t++)ts.push(t);
const r=await p.evaluate(ts=>ts.map(t=>{window.renderAt(t);const X=[...document.querySelectorAll('svg text')].map(e=>{let o=1;for(let q=e;q&&q.getAttribute;q=q.parentNode){const v=q.getAttribute('opacity');if(v!==null)o*=+v}return o>.15?[e.getBoundingClientRect().top,e.textContent.trim()]:null}).filter(x=>x&&x[1]);
 const h=(X.find(x=>x[0]<110)||[0,''])[1],o=X.filter(x=>x[0]>=110&&!/^\d+s$/.test(x[1])).map(x=>x[1]);const n=o.length;return [h,(n===0||(n<=2&&o.includes('Map')))?1:0,o.join(' | ')]}),ts);
let s=-1,n=0;for(let i=0;i<=r.length;i++){const e=i<r.length&&r[i][1]&&r[i][0];if(e&&s>=0&&r[s][0]===r[i][0])continue;if(s>=0&&i-s>=min&&i<r.length){n++;console.log(`${ts[s]}-${ts[i]-1} BARE ${i-s}s "${r[s][0]}" ${r[s][2]}`)}s=e?i:-1}
console.log(id,n,'bare stretches');await b.close()})()
