(function(){
var LESSONS=__LESSONS__;
var KEYS=[['rec','Voiced','owner records the parts on ElevenLabs'],['enh','Enhanced','Resemble, word-checked'],['vid','Video','lesson video done']];
var MOD={'0':'Start','A':'Module A · International Banking','B':'Module B · Risk Management','C':'Module C · Treasury Management','D':'Module D · Balance Sheet Management'};
var state={};try{state=JSON.parse(document.getElementById('state').textContent)||{}}catch(e){}
KEYS.forEach(function(k){state[k[0]]=state[k[0]]||{}});state.parts=state.parts||{};
var open={},cache={};
var api=null,readOnly=false,timer=null,msg='';
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function count(k){return LESSONS.filter(function(l){return state[k][l[0]]}).length}
function render(){
 var root=document.getElementById('root');root.textContent='';
 var h=el('header');var img=el('img');img.src='officeros.webp';img.alt='';h.appendChild(img);
 var hd=el('div');hd.appendChild(el('h1',null,'BFM voice pages and progress'));hd.appendChild(el('p',null,'OfficerOS · '+LESSONS.length+' lessons · tap a tick to mark it'));h.appendChild(hd);root.appendChild(h);
 var s=el('div','sum');
 KEYS.forEach(function(k){var c=count(k[0]);var b=el('div','bar');b.appendChild(el('b',null,k[1]));var t=el('div','track');var f=el('div','fill');f.style.width=(100*c/LESSONS.length)+'%';t.appendChild(f);b.appendChild(t);b.appendChild(el('span',null,c+' / '+LESSONS.length));s.appendChild(b)});
 var nx=LESSONS.filter(function(l){return !state.rec[l[0]]})[0];
 var nb=el('div','nextbox');
 if(nx){var dn=(state.parts[nx[0]]||[]).length;nb.appendChild(document.createTextNode('Next to record: '));var a=el('a',null,nx[0]+' · '+nx[1]);a.href='#'+nx[0];a.onclick=function(e){e.preventDefault();open[nx[0]]=1;render();var r=document.getElementById('r-'+nx[0]);if(r)r.scrollIntoView({block:'start'})};nb.appendChild(a);nb.appendChild(document.createTextNode(dn?' (part '+(dn+1)+' of '+nx[2]+')':' ('+nx[2]+(nx[2]>1?' parts)':' part)')))}
 else nb.textContent='Every lesson is voiced.';
 s.appendChild(nb);
 var leftParts=LESSONS.filter(function(l){return !state.rec[l[0]]}).reduce(function(a,l){return a+l[2]-(state.parts[l[0]]||[]).length},0);
 s.appendChild(el('div','legend','Parts still to record: '+leftParts+'. Tap a lesson name to copy its parts here. Voiced = every part recorded. Enhanced and Video are ticked by Claude, but you can tap them too.'));
 var st=el('div','status',msg||(state.saved?'Last saved: '+state.saved:''));st.id='st';s.appendChild(st);root.appendChild(s);
 var cur=null,sec=null;
 LESSONS.forEach(function(l){
  var m=l[0]==='00'?'0':l[0][0];
  if(m!==cur){cur=m;var ls=LESSONS.filter(function(x){return (x[0]==='00'?'0':x[0][0])===m});var h2=el('h2',null,MOD[m]);h2.appendChild(el('small',null,ls.filter(function(x){return state.rec[x[0]]}).length+' / '+ls.length+' voiced'));root.appendChild(h2)}
  var r=el('div','row'+(nx&&nx[0]===l[0]?' next':''));
  var a=el('a','t');a.href='#'+l[0];r.id='r-'+l[0];a.onclick=function(e){e.preventDefault();if(open[l[0]])delete open[l[0]];else open[l[0]]=1;render()};a.appendChild(el('span','id',l[0]));a.appendChild(document.createTextNode(l[1]+' '));var pd=(state.parts[l[0]]||[]).length;a.appendChild(el('span','p','· '+(pd&&!state.rec[l[0]]?pd+' of ':'')+l[2]+(l[2]>1?' parts':' part')+(open[l[0]]?' ▴':' ▾')));r.appendChild(a);
  var c=el('div','chips');
  KEYS.forEach(function(k){var on=!!state[k[0]][l[0]];var b=el('button','chip'+(on?' on':''),(on?'✓ ':'')+k[1]);b.title=k[2];b.setAttribute('aria-pressed',on?'true':'false');
   b.onclick=function(){if(readOnly){setMsg('View only: your ticks are not saved here.');return}
    if(on){delete state[k[0]][l[0]];if(k[0]==='rec')delete state.parts[l[0]]}else state[k[0]][l[0]]=1;
    if(k[0]==='enh'&&!on)state.rec[l[0]]=1;if(k[0]==='vid'&&!on){state.rec[l[0]]=1;state.enh[l[0]]=1}
    changed()};
   c.appendChild(b)});
  r.appendChild(c);if(open[l[0]])r.appendChild(panel(l));root.appendChild(r)});
}

function changed(){msg='Saving…';render();clearTimeout(timer);timer=setTimeout(save,1500)}
function panel(l){
 var id=l[0],p=el('div','panel');
 var d=cache[id];
 if(!d){p.appendChild(el('div','legend','Loading the parts…'));
  fetch(id+'.json').then(function(r){return r.json()}).then(function(j){cache[id]=j;render()},function(){p.textContent='';p.appendChild(el('div','legend','Could not load. Open the full page below.'))});}
 else d.forEach(function(pt,i){
  var n=i+1,done=(state.parts[id]||[]).indexOf(n)>=0,b=el('div','part'+(done?' done':''));
  b.appendChild(el('div','ph','Part '+n+' · '+pt.file));
  b.appendChild(el('div','pm',pt.section+' · '+pt.text.length+' characters'));
  var txt=el('p','txt',pt.text);
  var bar=el('div','pbar');
  var cp=el('button','copy','Copy part '+n);
  cp.onclick=function(){
   var ok=function(){cp.textContent='Copied ✓';setTimeout(function(){cp.textContent='Copy part '+n},1800)};
   var fb=function(){b.classList.add('open');var rg=document.createRange();rg.selectNodeContents(txt);var s=getSelection();s.removeAllRanges();s.addRange(rg);cp.textContent='Long-press, Copy'};
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(pt.text).then(ok,fb);else fb()};
  var mk=el('button','chip'+(done?' on':''),(done?'✓ ':'')+'Recorded');
  mk.onclick=function(){if(readOnly){setMsg('View only: your ticks are not saved here.');return}
   var a=(state.parts[id]||[]).filter(function(x){return x!==n});if(!done)a.push(n);a.sort();
   if(a.length)state.parts[id]=a;else delete state.parts[id];
   if(a.length>=l[2]){state.rec[id]=1;delete state.parts[id]}else delete state.rec[id];
   changed()};
  var sh=el('button','more','Show text');sh.onclick=function(){var o=b.classList.toggle('open');sh.textContent=o?'Hide text':'Show text'};
  bar.appendChild(cp);bar.appendChild(mk);bar.appendChild(sh);b.appendChild(bar);b.appendChild(txt);p.appendChild(b)});
 var f=el('a','full','Open the full voice page ›');f.href=id+'.html';p.appendChild(f);
 return p}
function setMsg(t){msg=t;var s=document.getElementById('st');if(s)s.textContent=t}
function doc(){
 state.saved=new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})+' IST';
 var js=JSON.stringify(state).replace(/</g,'\\u003c');
 var css=document.getElementById('css').textContent,app=document.getElementById('app').textContent;
 var sc='<'+'/script>';
 return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>BFM voice pages: Modules A, B, C and D</title>\n<style id="css">'+css+'</style></head>\n<body><div id="root"></div>\n<script id="state" type="application/json">'+js+sc+'\n<script id="app">'+app+sc+'\n</body></html>\n';
}
function save(){
 if(!api){setMsg('Not connected yet: wait a moment and tap again.');return}
 api.publish(doc()).then(function(){setMsg('Saved.')},function(e){var c=(e&&(e.code||e.name||e.message))||'';
  if(/conflict/.test(c))setMsg('Saved elsewhere at the same time: page reloaded, tap again.');
  else if(/not_writer|not_granted/.test(c)){readOnly=true;setMsg('View only: your ticks are not saved here.')}
  else setMsg('Could not save ('+c+'). Try again.')});
}
(function(){var nx=LESSONS.filter(function(l){return !state.rec[l[0]]})[0];if(nx)open[nx[0]]=1})();
render();
if(window.claude&&window.claude.use){window.claude.use('artifact').then(function(a){api=a;if(!a){readOnly=true;setMsg('View only: open it in Claude to save ticks.')}},function(){readOnly=true})}
})();
