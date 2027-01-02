{
const $=s=>document.querySelector(s), view=$('#view');
const TICK='<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let CAT=null, SUB=[], ALL=[], BY={};          // subjects, classes, class by "bfm.A01"
let me=null, plan={}, now={};                   // who is on this phone, who has which module, who records what right now
let ticks={}, ready=false, dbase=null, note='Loading your ticks…';
let credits=null, fitting=false, scope='', want=0; // ElevenLabs credits left (one a character; null = not given), the list of what fits is open, whose parts it shows, the part a row opens
let part=0, showText=false, filter='todo', query='', lastKey='', lastSub=null, copied='';
const texts={}, chain={};

/* ---------- what is recorded ---------- */
const T=c=>ticks[c.key]||{};
const has=(c,n)=>!!(T(c).rec||(T(c).p&&T(c).p[n]!=null));
const left=c=>c.n.map((_,i)=>i+1).filter(n=>!has(c,n));
const isDone=c=>!!T(c).rec||(c.n.length>0&&!left(c).length);
const nextIn=list=>list.find(c=>c.n.length&&!isDone(c));
const name=id=>(CAT.people.find(p=>p.id===id)||{}).name||'';
const other=()=>CAT.people.find(p=>p.id!==me);
const modKey=m=>m.sub.id+'.'+m.id;
const owner=m=>name((plan[modKey(m)]||{}).who)?plan[modKey(m)].who:null;
const by=(c,n)=>has(c,n)?(T(c).by||{})[n]||CAT.people[0].id:null;       // parts from before 28 Dec 2026 are Kishore's
const modName=m=>m.sub.short+' '+(m.id==='0'?'Start':'Module '+m.id);
const modsOf=w=>SUB.flatMap(s=>s.modules).filter(m=>owner(m)===w);
function myNext(){                              // the subject used last comes first
  const l=modsOf(me), s=store.get('studio.subject');
  for(const m of [...l.filter(m=>m.sub.id===s),...l]){const c=nextIn(m.classes);if(c)return c}
}
function stats(w){
  const d=new Date();d.setHours(0,0,0,0);const day=d.getTime(), week=day-6*864e5, o={all:0,day:0,week:0,log:[],got:0,of:0,mods:modsOf(w)};
  for(const c of ALL)c.n.forEach((_,i)=>{if(by(c,i+1)!==w)return;const t=(T(c).p||{})[i+1]||0;o.all++;if(t>=day)o.day++;if(t>=week)o.week++;if(t)o.log.push([t,c,i+1])});
  for(const m of o.mods){m.got=m.of=0;for(const c of m.classes){m.of+=c.n.length;m.got+=c.n.length-left(c).length}o.got+=m.got;o.of+=m.of}
  o.log.sort((a,b)=>b[0]-a[0]); const x=now[w]; o.now=x&&x.key&&Date.now()-x.at<108e5&&BY[x.key]&&!has(BY[x.key],x.n)?x:null; return o;
}
const parts=k=>k+(k===1?' part':' parts');
/* ---------- text of a class: fetched quietly, never shown unless asked ---------- */
function load(c){const f=c.sub.id+'-'+c.mod.id;return texts[f]||(texts[f]=fetch('text/'+f+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>(texts[f].got=j)).catch(e=>{delete texts[f];throw e}))}
const textNow=(c,n)=>{const t=texts[c.sub.id+'-'+c.mod.id];return t&&t.got&&t.got[c.id]&&t.got[c.id][n-1]};

/* ---------- saving ---------- */
let toastT;
function toast(msg,undo,ms){const t=$('#toast'),b=t.querySelector('button');t.querySelector('span').textContent=msg;b.hidden=!undo;b.onclick=()=>{t.hidden=true;undo()};t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,ms||(undo?6000:2600))}
const fail=e=>toast(e&&e.code==='invalid_argument'?'Not saved: this account may only look. '+CAT.people[0].name+' can add it as Editor in the Share menu.':'Not saved ('+(e&&e.code||'no connection')+'). Tap again.',null,6000);
/* A failed save must not block the next tap, and a short outage is tried again by itself: after 1, 2, 4, 8 and 15 s (Priyanka, 29 Dec 2026: "Not saved (unavailable)", then every tap failed). */
const tryAgain=(f,k=0)=>f().catch(e=>{const w=[1,2,4,8,15][k];if(!w||['invalid_argument','permission_denied','not_found'].includes(e&&e.code))throw e;return new Promise(r=>setTimeout(r,w*1000)).then(()=>tryAgain(f,k+1))});
const queue=(path,f)=>chain[path]=(chain[path]||Promise.resolve()).catch(()=>{}).then(()=>tryAgain(async()=>f(dbase.doc(path))));
/* Only the fields that changed are written, so two people never overwrite each other. A part that is taken back becomes null. */
function save(c,ch){
  const o=T(c), nu={...o,...ch,p:{...o.p,...ch.p},by:{...o.by,...ch.by}}, fresh=!ticks[c.key]; ticks[c.key]=nu;
  queue('ticks/'+c.key,ref=>fresh?ref.set(nu):ref.update(ch)).catch(e=>{ticks[c.key]=o;draw();fail(e)});
}
const canSave=()=>{if(ready)return true;toast(note||'Your ticks are still loading.');return false};
function setPart(c,n,on){
  const o=T(c), p={}, b={};
  if(o.rec)c.n.forEach((_,i)=>{if((o.p||{})[i+1]==null)p[i+1]=0});
  p[n]=on?Date.now():null; b[n]=on?me:null;
  const all={...o.p,...p}; save(c,{p,by:b,rec:c.n.every((_,i)=>all[i+1]!=null)?1:0});
}
function give(m,w){const k=modKey(m), was=plan[k]; plan[k]={who:w}; queue('plan/'+k,ref=>ref.set({who:w})).catch(e=>{if(was)plan[k]=was;else delete plan[k];draw();fail(e)}); return (was||{}).who||''}
function working(c,n){const x=c?{key:c.key,n,at:Date.now()}:{key:'',n:0,at:0}; if(!ready||(!c&&!(now[me]||{}).key))return; now[me]=x; queue('now/'+me,ref=>ref.set(x)).catch(()=>{})}

/* ---------- pages ---------- */
const go=h=>{if(location.hash==='#'+h||(!h&&!location.hash))route();else location.hash=h};
function place(){
  const [s,x]=decodeURIComponent(location.hash.slice(1)).split('-'); const sub=SUB.find(v=>v.id===s);
  if(!sub)return CAT.people.some(p=>p.id===s)?{who:s}:{}; if(!x)return{sub}; const c=BY[s+'.'+x]; if(c)return{sub,c};
  return{sub,mod:sub.modules.find(m=>m.id===x)};
}
const meter=(a,b)=>`<span class="meter"><i style="width:${b?100*a/b:0}%"></i></span>`;
const classRow=(c,full)=>{const d=isDone(c),t=T(c),l=left(c).length;
  const end=!c.n.length?'Being finished':t.vid?'Video ready':t.enh?'Enhanced':d?'Voiced':l<c.n.length?`${c.n.length-l} of ${c.n.length}`:parts(c.n.length);
  return `<a class="row ${d?'done':''}" href="#${c.sub.id}-${esc(c.id)}"><span><b><span class="id">${full?esc(c.sub.short)+' ':''}${esc(c.id)}</span>${esc(c.name)}</b></span><span class="end">${end}${d?TICK:''}</span></a>`};
function nowCard(c){
  if(!modsOf(me).length)return `<section class="now"><p class="quiet">${esc(name(me))}</p><h1 style="font-size:32px;margin:6px 0 10px">Choose your module</h1><p class="quiet">Open a subject below, open a module and tap your name there.</p></section>`;
  if(!c)return `<section class="now"><h1>Your modules are voiced.</h1><p class="quiet">Open a subject below to take the next one.</p></section>`;
  const n=left(c)[0];
  return `<section class="now"><p class="quiet">${esc(name(me))}, next to record · ${esc(c.sub.short)} ${esc(c.id)} · part ${n} of ${c.n.length}</p><h1 style="font-size:32px;margin:6px 0 20px">${esc(c.name)}</h1><a class="big" style="padding-top:15px" href="#${c.sub.id}-${esc(c.id)}">${left(c).length<c.n.length?'Continue':'Start recording'}</a></section>`;
}
const nowLine=o=>o.now?`Now on ${esc(BY[o.now.key].id)}, part ${+o.now.n}`:'';
function people(){return `<section><h2>Progress</h2><div class="who">${CAT.people.map(p=>{const o=stats(p.id);
  return `<a href="#${p.id}"><b>${esc(p.name)}</b><span class="quiet">${o.mods.length?o.mods.map(m=>esc(modName(m))).join(', '):'No module yet'}</span><strong>${o.got}<small> of ${parts(o.of)}</small></strong>${meter(o.got,o.of)}<span class="quiet">${o.day?parts(o.day)+' today':'Nothing yet today'}</span>${o.now?`<span class="live">${nowLine(o)}</span>`:''}</a>`}).join('')}</div></section>`}
function person(w){const o=stats(w), when=t=>{const d=new Date(t);return d.toLocaleDateString('en-IN',{day:'numeric',month:'short'})+', '+d.toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})};
  return `<h1 tabindex="-1">${esc(name(w))}</h1>${o.now?`<p class="live" style="margin-top:8px">${nowLine(o)}</p>`:''}
    <div class="fig">${[[o.day,'today'],[o.week,'last 7 days'],[o.all,'in all']].map(x=>`<p><strong>${x[0]}</strong><span class="quiet">${x[1]}</span></p>`).join('')}</div>
    <h2>Modules</h2>${o.mods.map(m=>`<a class="row" href="#${m.sub.id}-${m.id}"><span><b>${esc(modName(m))}: ${esc(m.name)}</b>${meter(m.got,m.of)}</span><span class="end">${m.got} of ${m.of}</span></a>`).join('')||'<p class="quiet">No module yet. Open a subject, open a module and tap the name there.</p>'}
    <h2>Last recorded</h2>${o.log.slice(0,20).map(x=>`<a class="row" href="#${x[1].sub.id}-${esc(x[1].id)}"><span><b><span class="id">${esc(x[1].sub.short)} ${esc(x[1].id)}</span>part ${x[2]}</b></span><span class="end">${when(x[0])}</span></a>`).join('')||'<p class="quiet">Nothing with a date yet.</p>'}`}
function home(){
  return nowCard(myNext())+fitLink()+(note?`<p class="quiet" style="margin-top:14px">${esc(note)}</p>`:'')+people()+
    CAT.courses.map(c=>`<section><h2>${esc(c.name)}</h2>`+c.subjects.map(s=>{const a=s.all.filter(isDone).length;
      return `<a class="row" href="#${s.id}"><span><b>${esc(s.name)}</b>${meter(a,s.all.length)}</span><span class="end">${a} of ${s.all.length}</span></a>`}).join('')+'</section>').join('');
}
const pick=()=>`<section class="now" style="margin-top:14px"><h1 style="margin:0 0 10px">Who is recording on this phone?</h1><p class="quiet">Your parts are saved under this name. You can change it at the top at any time.</p>${CAT.people.map(p=>`<button class="big" data-me="${p.id}" style="margin-top:14px">${esc(p.name)}</button>`).join('')}</section>`;
function subject(sub,mod){
  if(!mod){const n=nextIn(sub.modules.filter(m=>owner(m)===me).flatMap(m=>m.classes))||nextIn(sub.all);mod=n?n.mod:sub.modules[0]}
  const list=mod.classes, done=list.filter(isDone), show=filter==='todo'?list.filter(c=>!isDone(c)):filter==='done'?done:list;
  return `<h1 tabindex="-1">${esc(sub.name)}</h1><p class="quiet" style="margin:8px 0 0">${sub.all.filter(isDone).length} of ${sub.all.length} classes voiced</p>`+
    `<nav class="tabs" aria-label="Modules">${sub.modules.map(m=>`<a href="#${sub.id}-${m.id}" aria-current="${m===mod}">${m.id==='0'?'Start':'Module '+m.id}</a>`).join('')}</nav>`+
    `<h2 style="margin-top:24px">${esc(mod.name)}</h2>${meter(done.length,list.length)}`+
    `<div class="own" role="group" aria-label="Who records this module"><span class="quiet">Recorded by</span>${CAT.people.map(p=>`<button data-own="${p.id}" data-m="${mod.id}" aria-pressed="${owner(mod)===p.id}">${esc(p.name)}</button>`).join('')}</div>`+
    `<div class="tabs" role="group" aria-label="Show">${[['todo','To record '+(list.length-done.length)],['done','Voiced '+done.length],['all','All '+list.length]].map(f=>`<button data-f="${f[0]}" aria-current="${filter===f[0]}">${f[1]}</button>`).join('')}</div>`+
    `<div style="margin-top:12px">${show.map(c=>classRow(c)).join('')||`<p class="quiet" style="padding:22px 0">${filter==='todo'?'Every class of this module is voiced.':'Nothing here yet.'}</p>`}</div>`;
}
function classPage(c){
  if(!c.n.length)return `<h1 tabindex="-1">${esc(c.name)}</h1><p class="quiet" style="margin-top:14px">This class is still being finished. Its text appears here when it is ready to record.</p>`;
  if(!part||part>c.n.length)part=left(c)[0]||1;
  const n=part, on=has(c,n), t=T(c), tx=textNow(c,n), was=copied===c.key+n, own=owner(c.mod), mine=own===me, x=other(), busy=x&&stats(x.id).now, given=credits!=null&&mine, short=given&&!on&&c.n[n-1]>credits;
  return `<h1 tabindex="-1">${esc(c.name)}</h1>`+
    (c.n.length>1?`<div class="parts" role="group" aria-label="Parts">${c.n.map((_,i)=>`<button data-p="${i+1}" class="${has(c,i+1)?'on':''}" aria-current="${i+1===n}" aria-label="Part ${i+1}${has(c,i+1)?', recorded':''}">${i+1}${has(c,i+1)?TICK:''}</button>`).join('')}</div>`:'<div style="height:22px"></div>')+
    (short?alsoFits(c,n):'')+`<section class="stage"><strong>Part ${n}${c.n.length>1?' of '+c.n.length:''}</strong><p class="quiet">${c.n[n-1].toLocaleString('en-IN')} characters${on?' · recorded by '+esc(name(by(c,n))):''}</p>${credits!=null&&mine&&!on?`<p class="${c.n[n-1]<=credits?'quiet':'live'}">${c.n[n-1]<=credits?num(credits-c.n[n-1])+' credits left after this part':num(c.n[n-1]-credits)+' credits short for this part'}</p>`:''}${busy&&busy.key===c.key&&busy.n===n?`<p class="live">${esc(x.name)} is recording this part now</p>`:''}
     <p class="quiet path">Put the recording in the Drive folder Priyanka.<br>Any file name; it is sorted by itself.</p>
     ${own?'':`<p class="quiet">Nobody records ${esc(modName(c.mod))} yet. Copy a part and it is yours.</p>`}
     <div class="links"><button class="link" id="show" aria-expanded="${showText}">${showText?'Hide the text':'Show the text'}</button><a class="link" href="https://elevenlabs.io/app" target="_blank" rel="noopener">Open ElevenLabs</a>${c.yt?`<a class="link" href="https://youtu.be/${esc(c.yt)}" target="_blank" rel="noopener">Watch the video</a>`:''}</div></section>`+
    (showText?`<p id="script">${tx?esc(tx):'Loading…'}</p>`:'')+
    `<div class="pair">${[['enh','Voice enhanced'],['vid','Video made']].map(k=>`<button data-k="${k[0]}" aria-pressed="${!!t[k[0]]}">${t[k[0]]?TICK:''}${k[1]}</button>`).join('')}</div>`+(given&&!short?alsoFits(c,n):'')+
    `<div class="dock"><div>${own&&!mine?`<a class="big two" style="padding-top:15px" href="#${c.sub.id}-${c.mod.id}">${esc(name(own))} records ${esc(modName(c.mod))}</a>`:`<button class="big ${was?'two':''}" id="copy" ${tx?'':'disabled'}>${tx?(was?'Copy again':'Copy part '+n):'Loading…'}</button><button class="big ${on?'ok':was?'':'two'}" id="rec">${on?'Recorded':'Mark recorded'}</button>`}</div></div>`;
}
function results(){const w=query.toLowerCase().split(/\s+/).filter(Boolean);
  const r=ALL.filter(c=>{const h=(c.sub.short.replace(/\W/g,'')+' '+c.sub.short+' '+c.id+' '+c.name).toLowerCase();return w.every(x=>h.includes(x))});
  return `<p class="quiet" style="margin-bottom:8px">${r.length} ${r.length===1?'class':'classes'}${r.length>60?', first 60 shown':''}</p>`+r.slice(0,60).map(c=>classRow(c,true)).join('')}
/* ---------- credits: 4 is 4,000, 4.2 is 4,200; 4200 and 4,200 are taken as written ---------- */
function toCredits(v){
  let s=v.toLowerCase().replace(/[\sk]/g,''); s=/^\d{1,3}(,\d{2,3})+$/.test(s)?s.replace(/,/g,''):s.replace(',','.');
  const n=parseFloat(s); return n>0?Math.round(n<1000?n*1000:n):0;
}
const num=n=>n.toLocaleString('en-IN');
function fits(){
  if(!ready)return `<p class="quiet">${esc(note||'Your ticks are still loading.')}</p>`;
  const open=openParts();
  const mine=open.filter(p=>p.who===me), ok=p=>p.len<=credits, A=mine.filter(ok), B=open.filter(ok), s=scope||(mine.length?'mine':'all'), pool=s==='mine'?mine:open;
  const list=(s==='mine'?A:B).sort((a,b)=>b.len-a.len), least=Math.min(...pool.map(p=>p.len));
  return `<h1 tabindex="-1">${credits?num(credits)+' credits left':'No credits left'}</h1><p class="quiet" style="margin-top:8px">${list.length?parts(list.length)+' you can still record, longest first.':pool.length?'No part fits. The shortest open one needs '+num(least)+'.':'Every part here is recorded.'}</p>`+
    `<div class="tabs" role="group" aria-label="Whose parts">${[['mine','My modules '+A.length],['all','All subjects '+B.length]].map(f=>`<button data-sc="${f[0]}" aria-current="${s===f[0]}">${f[1]}</button>`).join('')}</div>`+
    `<div style="margin-top:12px">${list.slice(0,60).map(p=>fitRow(p,s==='all')).join('')}</div>${list.length>60?`<p class="quiet">First 60 of ${list.length} shown.</p>`:''}`;
}
/* Each person's credits are kept on this phone, so they are still there after ElevenLabs was open or the page was closed (owner, 2 Jan 2027). */
const keepCredits=()=>store.set('studio.credits.'+me,credits==null?'':String(credits));
function setCredits(n){credits=n==null?null:Math.max(0,n);$('#cr').value=credits==null?'':String(+(credits/1000).toFixed(3));$('#crx').hidden=credits==null;keepCredits()}
function myCredits(){const v=store.get('studio.credits.'+me);setCredits(v?+v:null);fitting=false}
const openParts=()=>{const x=other(), o=x&&stats(x.id).now;return ALL.flatMap(c=>left(c).filter(n=>!(o&&o.key===c.key&&o.n===n)).map(n=>({c,n,len:c.n[n-1],who:owner(c.mod)})))};
const fitRow=(p,all)=>`<a class="row" data-want="${p.n}" href="#${p.c.sub.id}-${esc(p.c.id)}"><span><b><span class="id">${esc(p.c.sub.short)} ${esc(p.c.id)}</span>${esc(p.c.name)}</b><span class="quiet">Part ${p.n} of ${p.c.n.length}${all&&p.who&&p.who!==me?' · '+esc(name(p.who))+' has this module':''}</span></span><span class="end">${num(p.len)}</span></a>`;
/* On the class page too, at once: with 800 credits and a part of 9,598 open, "8,798 short" alone did not say what to record (owner, 2 Jan 2027). */
function alsoFits(c,n){
  if(!ready)return ''; const pool=openParts().filter(p=>p.who===me&&!(p.c===c&&p.n===n)), l=pool.filter(p=>p.len<=credits).sort((a,b)=>b.len-a.len);
  return `<section class="also"><h2>${l.length?`With ${num(credits)} credits you can record`:`Nothing in your modules fits ${num(credits)}`}</h2>`+
    (l.length?l.slice(0,5).map(p=>fitRow(p)).join(''):`<p class="quiet">${pool.length?'The shortest open part needs '+num(Math.min(...pool.map(p=>p.len)))+'.':'Every other part of your modules is recorded.'}</p>`)+
    `<button class="row" data-fits><span><b>${l.length>5?'Show all '+l.length:'Look in all subjects'}</b></span></button></section>`;
}
const fitLink=()=>{if(credits==null||!ready)return '';const k=openParts().filter(p=>p.who===me&&p.len<=credits).length;return `<button class="row" data-fits style="width:100%;text-align:left"><span><b>${num(credits)} credits left</b><span class="quiet">${k?parts(k)+' of your modules '+(k===1?'fits':'fit'):'No part of your modules fits'}</span></span><span class="end">Show</span></button>`};
function draw(){
  if(!CAT)return; const {sub,mod,c,who}=place(), ask=!name(me);
  $('#me').hidden=ask; $('#me').textContent=name(me); $('#find').hidden=ask;
  $('#back').hidden=ask||!(sub||who||(fitting&&credits!=null)); $('#logo').hidden=!ask&&!!(sub||who);
  $('#where').textContent=c?c.sub.short+' · '+c.id:sub?sub.course.name+' · '+sub.short:who?'Progress':'Voice studio';
  view.innerHTML=ask?pick():query?results():c?classPage(c):sub?subject(sub,mod):who?person(who):credits!=null&&fitting?fits():home();
  $('#creditbox').hidden=ask||!!query||!!((sub&&!(c&&owner(c.mod)===me))||who);
  if(c&&!query&&!ask){const need=c.n.length&&!textNow(c,part);if(need)load(c).then(()=>{const p=place();if(p.c===c)draw()},()=>{const b=$('#copy');if(b){b.textContent='Load again';b.disabled=false}})}
}
function route(){
  const p=place(), k=location.hash;
  if(k!==lastKey){part=want;want=0;showText=false;copied='';if(query){query='';$('#q').value='';$('#searchbox').hidden=true;$('#find').setAttribute('aria-expanded','false')}}
  const moved=k!==lastKey, deep=moved&&!(p.mod&&lastKey.startsWith('#'+p.sub.id)&&!BY[lastKey.slice(1).replace('-','.')]); lastKey=k;
  if(p.sub){if(p.sub!==lastSub)filter='todo';lastSub=p.sub;store.set('studio.subject',p.sub.id)}
  const f=()=>{draw();if(deep){scrollTo(0,0);const h=view.querySelector('h1[tabindex]');if(h)h.focus({preventScroll:true})}};
  if(moved&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(f);else f();
}
function advance(c){                            // after "recorded": next part, else next class
  const l=left(c)[0]; if(l){part=l;copied='';draw();return}
  const l2=c.mod.classes, n=nextIn(l2.slice(l2.indexOf(c)+1))||nextIn(l2)||myNext();
  if(n)go(c.sub.id+'-'+n.id);else go('');
}
const claim=c=>{if(ready&&!owner(c.mod))give(c.mod,me)};   // a module nobody has yet belongs to whoever copies or records its first part (owner, 2 Jan 2027: "no click to copy")
view.addEventListener('click',e=>{
  const r=e.target.closest('a[data-want]'); if(r){want=+r.dataset.want;return}
  const b=e.target.closest('button'); if(!b)return; const {c,sub}=place();
  if(b.dataset.me){me=b.dataset.me;store.set('studio.me',me);myCredits();draw();scrollTo(0,0);return}
  if(b.dataset.own){ if(!canSave())return; const m=c?c.mod:sub.modules.find(m=>m.id===b.dataset.m), w=b.dataset.own; if(owner(m)===w)return;
    const was=give(m,w); draw(); toast(modName(m)+' is now '+(w===me?'yours':name(w)+"'s"),()=>{give(m,was);draw()}); return}
  if('fits' in b.dataset){fitting=true;scope=openParts().some(p=>p.who===me&&p.len<=credits)&&!/all subjects/.test(b.textContent)?'':'all';go('');scrollTo(0,0)}
  else if(b.dataset.sc){scope=b.dataset.sc;draw()}
  else if(b.dataset.f){filter=b.dataset.f;draw()}
  else if(b.dataset.p){part=+b.dataset.p;copied='';draw()}
  else if(b.id==='show'){showText=!showText;draw();$('#show').focus({preventScroll:true})}
  else if(b.id==='copy'){ claim(c);
    const t=textNow(c,part); if(!t){b.textContent='Loading…';b.disabled=true;draw();return}
    const ok=()=>{copied=c.key+part;if(!has(c,part))working(c,part);draw();toast('Part '+part+' copied')};
    const no=()=>{showText=true;draw();const r=document.createRange();r.selectNodeContents($('#script'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('The text is selected: hold it and choose Copy')};
    try{navigator.clipboard.writeText(t).then(ok,no)}catch(x){no()}
  }
  else if(b.id==='rec'){ if(!canSave())return; claim(c); const n=part;
    if(has(c,n)){setPart(c,n,false);draw();toast('Part '+n+' is open again')}
    else{const had=credits; setPart(c,n,true);working(null);toast(`${c.id} part ${n} recorded`,()=>{setPart(c,n,false);if(had!=null)setCredits(had);want=n;go(c.sub.id+'-'+c.id);part=n;draw()});
      if(had!=null){setCredits(had-c.n[n-1]);fitting=true;scope='';go('')}else advance(c)}}   // with credits given: what is left of them, and back to the parts that still fit
  else if(b.dataset.k){ if(!canSave())return; const k=b.dataset.k; save(c,{[k]:T(c)[k]?0:1});draw()}
});
$('#back').onclick=()=>{const p=place();if(!p.sub&&!p.who){fitting=false;draw();scrollTo(0,0);return}go(p.c&&!(fitting&&credits!=null)?p.sub.id+'-'+p.c.mod.id:'')};
$('#me').onclick=()=>{me=null;draw();scrollTo(0,0)};
$('#find').onclick=()=>{const s=$('#searchbox'),o=s.hidden;s.hidden=!o;$('#find').setAttribute('aria-expanded',o);if(o)$('#q').focus();else if(query){query='';$('#q').value='';draw()}};
$('#q').oninput=e=>{query=e.target.value.trim();draw()};
$('#cr').oninput=e=>{const v=e.target.value.trim();credits=v?toCredits(v):null;keepCredits();$('#crx').hidden=!v;if(!place().c)fitting=credits!=null;draw()};
$('#cr').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('#crx').onclick=()=>{setCredits(null);fitting=false;draw();$('#cr').focus()};
addEventListener('hashchange',route);

/* ---------- start ---------- */
const start=async kept=>{
  try{CAT=await(await fetch('catalog.json')).json()}catch(e){view.innerHTML='<p>The class list did not load. Close the page and open it again.</p>';return}
  for(const co of CAT.courses)for(const s of co.subjects){s.course=co;s.all=[];SUB.push(s);for(const m of s.modules)m.sub=s;for(const m of s.modules)for(const c of m.classes){c.sub=s;c.mod=m;c.key=s.id+'.'+c.id;BY[c.key]=c;s.all.push(c);ALL.push(c)}}
  me=store.get('studio.me'); if(!name(me))me=null;if(me)myCredits();
  if(kept&&kept.q){query=kept.q;$('#q').value=query;$('#searchbox').hidden=false}
  lastKey=location.hash; draw();
  if(kept&&kept.part&&place().c){part=kept.part;showText=!!kept.show;draw()}
  dbase=window.claude&&claude.use?await claude.use('db').catch(()=>null):null;
  if(!dbase){note='Your ticks cannot be reached here. Open this page in Claude to save them.';draw();return}
  const user=await claude.use('user').catch(()=>null), may=user?await user.can('data.write').catch(()=>null):null;
  for(const [k,f] of [['plan',d=>plan=d],['now',d=>now=d]])dbase.collection(k).onSnapshot(s=>{const d={};for(const x of s.docs)d[x.id]=x.data();f(d);if(ready)draw()},()=>{});
  let timer=setTimeout(()=>{note='Your ticks cannot be reached yet. Still trying.';draw()},10000), first=true;
  dbase.collection('ticks').onSnapshot(s=>{
    ticks={};for(const d of s.docs)ticks[d.id]=d.data();
    if(!s.metadata.fromCache){clearTimeout(timer);note=may===false?'This account may only look. '+CAT.people[0].name+' can add it as Editor in the Share menu, then your parts are saved.':'';ready=true}
    if(first&&ready){first=false;part=kept&&kept.part||0;const n=name(me)&&myNext();if(n)load(n).catch(()=>{})}
    draw();
  },e=>{clearTimeout(timer);ready=false;note='Your ticks stopped updating ('+(e&&e.code)+'). Close the page and open it again.';draw()});
};
const hot=window.claude&&claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({q:query,part,show:showText}));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data);
}
