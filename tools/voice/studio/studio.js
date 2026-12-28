{
const $=s=>document.querySelector(s), view=$('#view');
const TICK='<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let CAT=null, SUB=[], ALL=[], BY={};          // subjects, classes, class by "bfm.A01"
let ticks={}, ready=false, dbase=null, note='Loading your ticks…';
let part=0, showText=false, filter='todo', query='', lastKey='', lastSub=null, copied='';
const texts={}, chain={};

/* ---------- what is recorded ---------- */
const T=c=>ticks[c.key]||{};
const has=(c,n)=>!!(T(c).rec||(T(c).p&&T(c).p[n]!=null));
const left=c=>c.n.map((_,i)=>i+1).filter(n=>!has(c,n));
const isDone=c=>!!T(c).rec||(c.n.length>0&&!left(c).length);
const nextIn=list=>list.find(c=>c.n.length&&!isDone(c));
const parts=k=>k+(k===1?' part':' parts');
function subjectNow(){                          // the subject used last, as long as something is left in it
  const s=SUB.find(x=>x.id===store.get('studio.subject'));
  return s&&nextIn(s.all)?s:SUB.find(x=>x.all.some(isDone)&&nextIn(x.all))||SUB.find(x=>nextIn(x.all));
}
const today=()=>{const d=new Date();d.setHours(0,0,0,0);let k=0;for(const t of Object.values(ticks))for(const v of Object.values(t.p||{}))if(v>=d.getTime())k++;return k};

/* ---------- text of a class: fetched quietly, never shown unless asked ---------- */
function load(c){const f=c.sub.id+'-'+c.mod.id;return texts[f]||(texts[f]=fetch('text/'+f+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>(texts[f].got=j)).catch(e=>{delete texts[f];throw e}))}
const textNow=(c,n)=>{const t=texts[c.sub.id+'-'+c.mod.id];return t&&t.got&&t.got[c.id]&&t.got[c.id][n-1]};

/* ---------- saving ---------- */
let toastT;
function toast(msg,undo){const t=$('#toast'),b=t.querySelector('button');t.querySelector('span').textContent=msg;b.hidden=!undo;b.onclick=()=>{t.hidden=true;undo()};t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,undo?6000:2600)}
function save(c,body){
  const old=ticks[c.key], empty=!body.rec&&!body.enh&&!body.vid&&!Object.keys(body.p||{}).length;
  if(empty)delete ticks[c.key];else ticks[c.key]=body;
  const ref=dbase.doc('ticks/'+c.key);
  chain[c.key]=(chain[c.key]||Promise.resolve()).then(()=>empty?ref.delete():ref.set(body)).catch(e=>{
    if(old)ticks[c.key]=old;else delete ticks[c.key];draw();toast('Not saved ('+(e&&e.code||'no connection')+'). Tap again.')});
  return old;
}
const canSave=()=>{if(ready)return true;toast(note||'Your ticks are still loading.');return false};
function setPart(c,n,on){
  const o=T(c), p={...(o.p||{})}; if(o.rec)c.n.forEach((_,i)=>{if(p[i+1]==null)p[i+1]=0});
  if(on)p[n]=Date.now();else delete p[n];
  const b={...o,p}; if(c.n.every((_,i)=>p[i+1]!=null))b.rec=1;else delete b.rec;
  return save(c,b);
}

/* ---------- pages ---------- */
const go=h=>{if(location.hash==='#'+h||(!h&&!location.hash))route();else location.hash=h};
function place(){
  const [s,x]=decodeURIComponent(location.hash.slice(1)).split('-'); const sub=SUB.find(v=>v.id===s);
  if(!sub)return{}; if(!x)return{sub}; const c=BY[s+'.'+x]; if(c)return{sub,c};
  return{sub,mod:sub.modules.find(m=>m.id===x)};
}
const meter=(a,b)=>`<span class="meter"><i style="width:${b?100*a/b:0}%"></i></span>`;
const classRow=(c,full)=>{const d=isDone(c),t=T(c),l=left(c).length;
  const end=!c.n.length?'Being finished':t.vid?'Video ready':t.enh?'Enhanced':d?'Voiced':l<c.n.length?`${c.n.length-l} of ${c.n.length}`:parts(c.n.length);
  return `<a class="row ${d?'done':''}" href="#${c.sub.id}-${esc(c.id)}"><span><b><span class="id">${full?esc(c.sub.short)+' ':''}${esc(c.id)}</span>${esc(c.name)}</b></span><span class="end">${end}${d?TICK:''}</span></a>`};
function nowCard(c,h){
  if(!c)return `<section class="now"><${h}>Every class here is voiced.</${h}></section>`;
  const n=left(c)[0];
  return `<section class="now"><p class="quiet">Next to record · ${esc(c.sub.short)} ${esc(c.id)} · part ${n} of ${c.n.length}</p><${h} style="font-size:32px;margin:6px 0 20px">${esc(c.name)}</${h}><a class="big" style="padding-top:15px" href="#${c.sub.id}-${esc(c.id)}">${left(c).length<c.n.length?'Continue':'Start recording'}</a></section>`;
}
function home(){
  const s=subjectNow(), k=today();
  return (s?nowCard(nextIn(s.all),'h1'):nowCard(null,'h1'))+
    (note||k?`<p class="quiet" style="margin-top:14px">${note?esc(note):'Recorded today: '+parts(k)}</p>`:'')+
    CAT.courses.map(c=>`<section><h2>${esc(c.name)}</h2>`+c.subjects.map(s=>{const a=s.all.filter(isDone).length;
      return `<a class="row" href="#${s.id}"><span><b>${esc(s.name)}</b>${meter(a,s.all.length)}</span><span class="end">${a} of ${s.all.length}</span></a>`}).join('')+'</section>').join('');
}
function subject(sub,mod){
  if(!mod){const n=nextIn(sub.all);mod=n?n.mod:sub.modules[0]}
  const list=mod.classes, done=list.filter(isDone), show=filter==='todo'?list.filter(c=>!isDone(c)):filter==='done'?done:list;
  return `<h1 tabindex="-1">${esc(sub.name)}</h1><p class="quiet" style="margin:8px 0 0">${sub.all.filter(isDone).length} of ${sub.all.length} classes voiced</p>`+
    `<nav class="tabs" aria-label="Modules">${sub.modules.map(m=>`<a href="#${sub.id}-${m.id}" aria-current="${m===mod}">${m.id==='0'?'Start':'Module '+m.id}</a>`).join('')}</nav>`+
    `<h2 style="margin-top:24px">${esc(mod.name)}</h2>${meter(done.length,list.length)}`+
    `<div class="tabs" role="group" aria-label="Show">${[['todo','To record '+(list.length-done.length)],['done','Voiced '+done.length],['all','All '+list.length]].map(f=>`<button data-f="${f[0]}" aria-current="${filter===f[0]}">${f[1]}</button>`).join('')}</div>`+
    `<div style="margin-top:12px">${show.map(c=>classRow(c)).join('')||`<p class="quiet" style="padding:22px 0">${filter==='todo'?'Every class of this module is voiced.':'Nothing here yet.'}</p>`}</div>`;
}
function classPage(c){
  if(!c.n.length)return `<h1 tabindex="-1">${esc(c.name)}</h1><p class="quiet" style="margin-top:14px">This class is still being finished. Its text appears here when it is ready to record.</p>`;
  if(!part||part>c.n.length)part=left(c)[0]||1;
  const n=part, on=has(c,n), t=T(c), tx=textNow(c,n), was=copied===c.key+n;
  return `<h1 tabindex="-1">${esc(c.name)}</h1>`+
    (c.n.length>1?`<div class="parts" role="group" aria-label="Parts">${c.n.map((_,i)=>`<button data-p="${i+1}" class="${has(c,i+1)?'on':''}" aria-current="${i+1===n}" aria-label="Part ${i+1}${has(c,i+1)?', recorded':''}">${i+1}${has(c,i+1)?TICK:''}</button>`).join('')}</div>`:'<div style="height:22px"></div>')+
    `<section class="stage"><strong>Part ${n}${c.n.length>1?' of '+c.n.length:''}</strong><p class="quiet">${c.n[n-1].toLocaleString('en-IN')} characters${on?' · recorded':''}</p>
     <p class="quiet path">Save in Drive as<br>${esc([...c.sub.drive.split('/'),c.id,'voice','part_'+n+'.mp3'].join(' › '))}</p>
     <div class="links"><button class="link" id="show" aria-expanded="${showText}">${showText?'Hide the text':'Show the text'}</button><a class="link" href="https://elevenlabs.io/app" target="_blank" rel="noopener">Open ElevenLabs</a>${c.yt?`<a class="link" href="https://youtu.be/${esc(c.yt)}" target="_blank" rel="noopener">Watch the video</a>`:''}</div></section>`+
    (showText?`<p id="script">${tx?esc(tx):'Loading…'}</p>`:'')+
    `<div class="pair">${[['enh','Voice enhanced'],['vid','Video made']].map(k=>`<button data-k="${k[0]}" aria-pressed="${!!t[k[0]]}">${t[k[0]]?TICK:''}${k[1]}</button>`).join('')}</div>`+
    `<div class="dock"><div><button class="big ${was?'two':''}" id="copy" ${tx?'':'disabled'}>${tx?(was?'Copy again':'Copy part '+n):'Loading…'}</button><button class="big ${on?'ok':was?'':'two'}" id="rec">${on?'Recorded':'Mark recorded'}</button></div></div>`;
}
function results(){const w=query.toLowerCase().split(/\s+/).filter(Boolean);
  const r=ALL.filter(c=>{const h=(c.sub.short.replace(/\W/g,'')+' '+c.sub.short+' '+c.id+' '+c.name).toLowerCase();return w.every(x=>h.includes(x))});
  return `<p class="quiet" style="margin-bottom:8px">${r.length} ${r.length===1?'class':'classes'}${r.length>60?', first 60 shown':''}</p>`+r.slice(0,60).map(c=>classRow(c,true)).join('')}
function draw(){
  if(!CAT)return; const {sub,mod,c}=place();
  $('#back').hidden=!sub; $('#logo').hidden=!!sub;
  $('#where').textContent=c?c.sub.short+' · '+c.id:sub?sub.course.name+' · '+sub.short:'Voice studio';
  view.innerHTML=query?results():c?classPage(c):sub?subject(sub,mod):home();
  if(c&&!query){const need=c.n.length&&!textNow(c,part);if(need)load(c).then(()=>{const p=place();if(p.c===c)draw()},()=>{const b=$('#copy');if(b){b.textContent='Load again';b.disabled=false}})}
}
function route(){
  const p=place(), k=location.hash;
  if(k!==lastKey){part=0;showText=false;copied='';if(query){query='';$('#q').value='';$('#searchbox').hidden=true;$('#find').setAttribute('aria-expanded','false')}}
  const moved=k!==lastKey, deep=moved&&!(p.mod&&lastKey.startsWith('#'+p.sub.id)&&!BY[lastKey.slice(1).replace('-','.')]); lastKey=k;
  if(p.sub){if(p.sub!==lastSub)filter='todo';lastSub=p.sub;store.set('studio.subject',p.sub.id)}
  const f=()=>{draw();if(deep){scrollTo(0,0);const h=view.querySelector('h1[tabindex]');if(h)h.focus({preventScroll:true})}};
  if(moved&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(f);else f();
}
function advance(c){                            // after "recorded": next part, else next class
  const l=left(c)[0]; if(l){part=l;copied='';draw();return}
  const n=nextIn(c.sub.all.slice(c.sub.all.indexOf(c)+1))||nextIn(c.sub.all);
  if(n)go(c.sub.id+'-'+n.id);else go(c.sub.id);
}
view.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b)return; const {c}=place();
  if(b.dataset.f){filter=b.dataset.f;draw()}
  else if(b.dataset.p){part=+b.dataset.p;copied='';draw()}
  else if(b.id==='show'){showText=!showText;draw();$('#show').focus({preventScroll:true})}
  else if(b.id==='copy'){
    const t=textNow(c,part); if(!t){b.textContent='Loading…';b.disabled=true;draw();return}
    const ok=()=>{copied=c.key+part;draw();toast('Part '+part+' copied')};
    const no=()=>{showText=true;draw();const r=document.createRange();r.selectNodeContents($('#script'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('The text is selected: hold it and choose Copy')};
    try{navigator.clipboard.writeText(t).then(ok,no)}catch(x){no()}
  }
  else if(b.id==='rec'){ if(!canSave())return; const n=part;
    if(has(c,n)){setPart(c,n,false);draw();toast('Part '+n+' is open again')}
    else{const old=setPart(c,n,true);toast(`${c.id} part ${n} recorded`,()=>{save(c,old||{});go(c.sub.id+'-'+c.id);part=n;draw()});advance(c)}}
  else if(b.dataset.k){ if(!canSave())return; const o={...T(c)},k=b.dataset.k; if(o[k])delete o[k];else o[k]=1; save(c,o);draw()}
});
$('#back').onclick=()=>{const p=place();go(p.c?p.sub.id+'-'+p.c.mod.id:'')};
$('#find').onclick=()=>{const s=$('#searchbox'),o=s.hidden;s.hidden=!o;$('#find').setAttribute('aria-expanded',o);if(o)$('#q').focus();else if(query){query='';$('#q').value='';draw()}};
$('#q').oninput=e=>{query=e.target.value.trim();draw()};
addEventListener('hashchange',route);

/* ---------- start ---------- */
const start=async kept=>{
  try{CAT=await(await fetch('catalog.json')).json()}catch(e){view.innerHTML='<p>The class list did not load. Close the page and open it again.</p>';return}
  for(const co of CAT.courses)for(const s of co.subjects){s.course=co;s.all=[];SUB.push(s);for(const m of s.modules)for(const c of m.classes){c.sub=s;c.mod=m;c.key=s.id+'.'+c.id;BY[c.key]=c;s.all.push(c);ALL.push(c)}}
  if(kept&&kept.q){query=kept.q;$('#q').value=query;$('#searchbox').hidden=false}
  lastKey=location.hash; draw();
  if(kept&&kept.part&&place().c){part=kept.part;showText=!!kept.show;draw()}
  dbase=window.claude&&claude.use?await claude.use('db').catch(()=>null):null;
  if(!dbase){note='Your ticks cannot be reached here. Open this page in Claude to save them.';draw();return}
  let timer=setTimeout(()=>{note='Your ticks cannot be reached yet. Still trying.';draw()},10000), first=true;
  dbase.collection('ticks').onSnapshot(s=>{
    ticks={};for(const d of s.docs)ticks[d.id]=d.data();
    if(!s.metadata.fromCache){clearTimeout(timer);note='';ready=true}
    if(first&&ready){first=false;part=kept&&kept.part||0;const n=subjectNow();if(n)load(nextIn(n.all)).catch(()=>{})}
    draw();
  },e=>{clearTimeout(timer);ready=false;note='Your ticks stopped updating ('+(e&&e.code)+'). Close the page and open it again.';draw()});
};
const hot=window.claude&&claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({q:query,part,show:showText}));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data);
}
