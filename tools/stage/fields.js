// node tools/stage/fields.js ABM_A08 [folder that holds the bundle]   (1 Jan 2027)
// The chapters were written with other field names than the drawing code reads (title / note / accent / val / rows), so whole sums, lists and
// closing maps came out as empty boxes. This adds the names the drawing code knows, moves the strip of running notes off the answer cards,
// and drops word pairs cut out of the sentence ("Back, Gomti"). It changes nothing that is already right.
const fs=require('fs'),id=process.argv[2],dir=(process.argv[3]||'video/stage')+'/'+id;let n=0,cut=0;global.window={};
const set=(o,k,v)=>{if(o&&o[k]===undefined&&v!==undefined&&v!==''){o[k]=v;n++}};
const low=s=>String(s);
for(const f of fs.readdirSync(dir+'/chapters').filter(f=>/^ch\d+\.js$/.test(f))){
 const src=fs.readFileSync(`${dir}/chapters/${f}`,'utf8');window={};global.window=window;eval(src);const V=window[id+'_CHAPTERS'],no=+f.match(/\d+/)[0],L=V&&V[no];
 if(!Array.isArray(L)){console.log(id,f,'not a plain list of scenes: left alone');continue}const was=JSON.stringify(L);
 L.forEach((s,i)=>{const end=(L[i+1]||{}).t0??(s.t0+60);
  const A=x=>Array.isArray(x)?x:[];
  for(const o of [...A(s.cards),...A(s.rows),...A(s.items),...A(s.branches),...A(s.steps),...A(s.options),s.myth,s.truth,s.rule])if(o)set(o,'tone',o.accent);
  if(s.kind==='question'&&Array.isArray(s.questionStages)&&!s.question2){s.questionStages.slice(0,4).forEach((q,i)=>{s['question'+(i+2)]=q.text;s['question'+(i+2)+'At']=q.t});delete s.questionStages;n++} // ABM C04: no stage was ever drawn
  if(s.kind==='question'&&Array.isArray(s.qCues)&&s.qCues.length&&s.qCues.length<=5&&!s.question2&&!s.foot&&!s.foots){s.qCues.forEach((q,i)=>{s['question'+(i+2)]=q.text;s['question'+(i+2)+'At']=q.t});delete s.qCues;n++} // ABM C23, C30: the lines of a question never came (2 Jan 2027)
  if(s.kind==='question'&&s.answer&&s.answer2&&!s.aCues){s.aCues=[];for(let i=2;s['answer'+i];i++){if(s['answer'+i]!==s.answer)s.aCues.push({t:s['answer'+i+'At'],text:s['answer'+i]});delete s['answer'+i];delete s['answer'+i+'At']}n++} // each part of an answer stays above the next (ABM C26)
  (function tones(o){if(o&&typeof o==='object')for(const k in o){if(/^tone$|Tone$/.test(k)&&{rose:1,red:1,slate:1,green:1,blue:1}[o[k]]){o[k]={rose:'coral',red:'coral',slate:'neutral',green:'teal',blue:'teal'}[o[k]];n++}else tones(o[k])}})(s); // colour names the board does not know came out grey (ABM D01)
  if(s.kind==='mindMap')for(const b of s.branches||[])if(b.cues&&b.cues.length&&!b.body2){const q=b.cues[b.cues.length-1];b.body2=b.body&&b.body.length+q.text.length<44?b.body+' · '+q.text:q.text;b.body2At=q.t;delete b.cues;n++} // ABM C31: place (e) never came on the map
  if(s.kind==='calcSum'&&s.hold&&s.given){const g=s.given,q=[g.text,...[2,3,4,5,6,7].map(k=>g['text'+k]),...(g.cues||[]).map(x=>x.text),...(g.stages||[]).map(x=>x.text)].filter(x=>/\d/.test(x||''));if(q.length>4)console.log(`FIGURES ${id} ${Math.floor(s.t0)}s "${s.heading}": ${q.length} lines of figures, the board keeps the last four in the pause. Put them on four cards (as ABM_C31 324 s)`)}
  if(s.kind==='mindMap')for(const b of s.branches||[])if(b.big&&!b.body){b.body=b.big;delete b.big;n++} // ABM C30: four branches without their answers
  if(s.kind==='calcSum'&&s.hold&&s.given&&Array.isArray(s.given.stages)&&!s.prompt){const g=s.given,q=g.stages[g.stages.length-1];if(/\?\s*$/.test(q.text)&&q.t<=s.hold.start){g.stages.pop();s.prompt={t:q.t,text:q.text,until:((s.steps||[])[0]||{}).t||s.hold.end};n++}}
  if(typeof s.given==='string'){s.given={t:s.t0,text:s.given};n++}
  // "What is the MCLR?" took the place of its own figures just when the student has to work (ABM C03c, BFM C07b, 2 Jan 2027): the question stands below them
  {const g=s.given,d=x=>/\d.*\d/.test(x||'');if(g&&g.text3&&s.hold&&!s.prompt&&!s.facts&&!((s.steps||[]).some(x=>x.t<g.text3At))&&!Array.isArray(g)&&d(g.text2||g.text)){
    s.prompt={t:g.text3At,text:g.text3,until:((s.steps||[])[0]||{}).t||s.hold.end};if(g.text4){s.prompt.text2=g.text4;s.prompt.text2At=g.text4At}
    for(const k of ['text3','text3At','text4','text4At'])delete g[k];n++}}
  if(s.calc)set(s.calc,'t',s.calc.t0??s.calc.showAt??s.calc.startAt); // showAt / startAt: the calculator was never drawn (ABM C11 to C13, B07, B08, B11, B12)
  if(s.kind==='mindMap'&&!s.branches&&Array.isArray(s.nodes)){s.branches=s.nodes.map(o=>({t:o.t,label:o.label||o.title,body:o.body||o.sub,tone:o.tone}));delete s.nodes;n++} // B04b: an empty map
  if(s.kind==='mindMap'&&!s.hubTitle){ // else the map carries the title of another class (CR: "Derivatives", ABM C02: "Arithmetic Mean")
   if(s.hub||s.center){s.hubTitle=s.hub||s.center;n++} else console.log(`TITLE the closing map (${s.heading}) has no hubTitle: write one`)}
  if(s.kind==='question'&&s.answerAt!==undefined&&s.revealAt===undefined){s.revealAt=s.answerAt;delete s.answerAt;n++} // ABM D09: no answer and no clock in 14 questions (2 Jan 2027)
  if(s.countdown&&s.countdown.start!==undefined&&s.countdown.dur&&!s.hold){s.hold=s.countdown;delete s.countdown;n++}
  if(s.hold&&s.hold.end===undefined&&s.hold.dur){s.hold.end=+(s.hold.start+s.hold.dur).toFixed(3);n++} // else the countdown reads "NaNs" (ABM A05)
  if(s.title&&!s.heading&&!/safeEnd|card$/i.test(s.kind)){s.heading=s.title;n++} // the title of the board itself never came on screen (ABM C24, 2 Jan 2027)
  for(const c of s.cards||[]){if(c.subSeq&&!c.subStages){c.subStages=c.subSeq;delete c.subSeq;n++} /* ABM C19: 71 lines never on the board */ if(c.title)set(c,'label',c.title);if(c.tag)set(c,'label',c.tag);
   if(c.text&&c.label&&!c.big&&!c.body&&c.text!==c.label){c.body=c.text;delete c.text;n++} // the title of a card never came on screen (ABM C24, C26, C27, 2 Jan 2027)
   if(c.big&&(s.cards.length>2||low(c.sub||'').length>27)&&c.label&&!c.body&&c.tag){set(c,'body',[c.big,c.sub].filter(Boolean).join(' · '));delete c.big;delete c.sub}}
  for(const c of s.steps||[])if(c.text===undefined&&c.val!==undefined){const a=`${c.label}: ${c.val}`;c.text=c.label&&a.length<=35?a:c.val;if(c.text===a||c.text===c.val)delete c.label;delete c.val;n++}
  if(s.rows&&s.kind==='list'&&!s.items){s.items=s.rows.map(r=>({t:r.t,label:r.k,body:r.v,tone:r.tone}));delete s.rows;n++}
  for(const b of s.branches||[]){set(b,'label',b.title);set(b,'body',b.note??b.sub)}
  if(s.kind==='mindMap')set(s,'center',s.hub??s.hubTitle);
  if(s.kind==='trap'){if(s.rule&&!s.truth){s.truth=s.rule;delete s.rule;n++}
   if(s.wrongBig&&!s.myth){s.myth={t:s.t0,label:s.wrongTitle,body:[s.wrongBig,s.wrongSub].filter(Boolean).join(' · ')};s.truth={t:s.tRight,label:s.rightTitle,body:[s.rightBig,s.rightSub].filter(Boolean).join(' · ')};for(const k of Object.keys(s))if(/^(wrong|right)(Title|Big|Sub)$|^tRight$/.test(k))delete s[k];n++}
   for(const c of [s.myth,s.truth])if(c){set(c,'label',c.title);set(c,'body',c.big&&[c.big,c.sub].filter(Boolean).join(' · '));if(c.body&&c.big){delete c.big;delete c.sub}}}
  if(s.kind==='question'&&s.answerText!==undefined&&s.answer===undefined){s.revealAt=s.answerT;s.answer=s.answerText;n++;
   if(s.answerSub){s.answer2=s.answerSub;s.answer2At=+(s.answerT+Math.min(5,(end-s.answerT)/2)).toFixed(2)}
   for(const o of s.options||[])if(/^[A-D]$/.test(o.k))o.correct=o.k===s.correct;
   delete s.answerText;delete s.answerSub;delete s.answerT}
  for(const k of (s.calc||{}).presses||[])if(k.k==='-'){k.k='−';n++}
  {const P=(s.calc||{}).presses;if(P&&P.some((x,i)=>i&&x.t<P[i-1].t)){const T=P.map(x=>x.t).sort((a,b)=>a-b);P.forEach((x,i)=>x.t=T[i]);n++}} // keys that ran backwards (ABM C15)
  if(s.kind==='list'&&s.subBeats&&(s.items||[]).length>4){delete s.subBeats;n++}
  if(s.subBeats){const b=s.subBeats.filter(x=>!/^[A-Z][\w'’-]*, [A-Z][\w'’-]*$/.test(x.text)&&x.text!=='Check value');cut+=s.subBeats.length-b.length;if(b.length)s.subBeats=b;else delete s.subBeats}});
 if(JSON.stringify(L)!==was)fs.writeFileSync(`${dir}/chapters/${f}`,src.slice(0,src.indexOf('window.'))+`window.${id}_CHAPTERS = window.${id}_CHAPTERS || {};\nwindow.${id}_CHAPTERS[${no}] = ${JSON.stringify(L,null,2)};\n`)}
let p=dir+'/shared.js',s=fs.readFileSync(p,'utf8');const t=s.replace('const by = 456;',"const nOpt = sc.kind === 'question' ? (sc.options || []).length : 0;\n    const by = nOpt === 3 ? 576 : nOpt ? 500 : (sc.kind === 'trap' && sc.truth && t >= sc.truth.t) ? 584 : (sc.kind === 'calcSum' && (sc.steps || []).length > 3) ? 580 : 456;")
 .replace('Math.max(120, 444 - yCur)','Math.max(120, (steps.length > 3 ? 566 : 444) - yCur)')
 .replace('const ay = opts.length ? 635 :','const ay = opts.length === 3 && (sc.subBeats || []).length ? 690 : opts.length ? 635 :');
// the class font has no x-bar: the bar slid beside the x ("x⁻") in the finished video (ABM A07, 1 Jan 2027). Draw the bar over it.
const t2=t.includes('x\\u0304')?t:t.replace(`.replace(/"/g, '&quot;');`,()=>`.replace(/"/g, '&quot;').replace(/x\\u0304(&\\w+;|.)?/g, (_, c) => 'x<tspan dx="-0.53em" dy="-0.07em">¯</tspan><tspan dx="0.13em" dy="0.07em">' + (c || '') + '</tspan>');`);// the strip of short lines lay over the third sum row, and the strike-through ran between heading and sentence (ABM A09, 2 Jan 2027)
// p-hat and theta-hat in the same way (ABM A16: "E(θ) = θ")
const HAT=".replace(/([p\\u03b8])\\u0302(&\\w+;|.)?/g, (_, h, c) => h + '<tspan dx=\"-0.46em\" dy=\"' + (h === 'p' ? '-0.02' : '-0.19') + 'em\">\\u02c6</tspan><tspan dx=\"0.13em\" dy=\"' + (h === 'p' ? '0.02' : '0.19') + 'em\">' + (c || '') + '</tspan>')", BAR=`'</tspan>');\n  }`;
let t3=t2.includes('\\u0302')||!t2.includes(BAR)?t2:t2.replace(BAR,()=>`'</tspan>')`+HAT+`;\n  }`);
// capital X with a bar or a hat (ABM A19: "X‾ = 6", 2 Jan 2027)
{const CAP=".replace(/X([\\u0304\\u0302])(&\\w+;|.)?/g, (_, m, c) => 'X<tspan dx=\"-0.56em\" dy=\"' + (m === '\\u0304' ? '-0.22' : '-0.19') + 'em\">' + (m === '\\u0304' ? '¯' : '\\u02c6') + '</tspan><tspan dx=\"0.16em\" dy=\"' + (m === '\\u0304' ? '0.22' : '0.19') + 'em\">' + (c || '') + '</tspan>')",A=".replace(/x\\u0304(";if(!t3.includes("replace(/X([")&&t3.includes(A))t3=t3.replace(A,()=>CAP+A)}
const put=(a,b)=>{if(t3.includes(a))t3=t3.split(a).join(b)};
if(!t3.includes("sc.kind === 'calcSum' ? 584")&&t3.includes('y="452" width="1104"')){
 put("const stepH = steps.length <= 3 ? 114 : 92;","const stepH = steps.length > 3 ? 82 : (sc.subBeats && sc.subBeats.length) ? 100 : 114;");
 put("    const op = fade(t, active.t, 0.22);\n    const isAlt","    if (sc.kind === 'calcSum' && sc.foot && t >= sc.foot.t) return '';\n    const by = sc.kind === 'calcSum' ? 584 : 452;\n    const op = fade(t, active.t, 0.22);\n    const isAlt");
 if(t3.includes('const by = sc.kind')){put('y="452" width="1104"','y="${by}" width="1104"');put('y="452" width="14"','y="${by}" width="14"');put('<text x="122" y="500"','<text x="122" y="${by + 48}"')}}
put("const my = y + h / 2;\n      strikeSvg","const my = y + h / 2 + (cfg.label && cfg.body && !cfg.big ? 24 : 0);\n      strikeSvg");
// what comes after the strike is the reason, not the mistake: no line through it
put("Object.assign({ tone: 'coral', strikeLine: sp > 0 }, myth);","Object.assign({ tone: 'coral', strikeLine: sp > 0 && !(myth.body2 && t >= myth.body2At) }, myth);");
// each new line of a question wiped out the one before, so the figures were gone just when the student had to work (B14, C07b, ABM C03d; 2 Jan 2027): earlier lines stay above it, smaller
if(!t3.includes('keptLines'))put('const qStr = (sc.question','let qStr = (sc.question');
if(!t3.includes('keptLines'))put("const qLines = wrapText(qStr","const keptLines = []; let show1 = 0;\n    if (!sc.foots && !sc.foot) {\n      let cur = sc.question || '';\n      for (const n of [2, 3, 4, 5, 6]) {\n        const q = sc['question' + n], at = sc['question' + n + 'At'];\n        if (q && at != null && t >= at) { if (cur && cur !== q) keptLines.push(cur); cur = q; }\n      }\n      if (cur) qStr = cur;\n      const gone = sc.answer2 && sc.answer2At && t >= sc.answer2At && !(sc.options || []).length;\n      const show = gone ? [] : (sc.options || []).length ? keptLines.filter((x) => /\\d/.test(x)).slice(-1) : keptLines.slice(-3);\n      show.forEach((x, i) => {\n        const y = (sc.options || []).length ? 112 : 202 - (show.length - 1 - i) * 40;\n        if ((sc.options || []).length) show1 = 1;\n        svg += `<text data-skip-word-count=\"1\" x=\"640\" y=\"${y}\" text-anchor=\"middle\" font-family=${JSON.stringify(FONT)} font-size=\"${x.length > 84 ? 28 : 32}\" font-weight=\"600\" fill=\"${P.muted}\">${esc(x)}</text>`;\n      });\n    }\n    const qLines = wrapText(qStr");
{const q=": (hasF ? 150 : 240);";if(t3.includes('keptLines')){put(q,': (hasF ? 150 : keptLines.length ? 264 : 240);');put('.length ? 156 : 240;','.length ? (show1 ? 168 : 156) : keptLines.length ? 264 : 240;')}}
// a second line lay behind the two answer cards (BR, 2 Jan 2027)
put('<text x="640" y="365"','<text x="640" y="${(sc.options || []).length === 2 ? 545 : 365}"');
// the same in a sum: "net profit 80, depreciation 25" was gone in the forty seconds the student had for it (ABM C06, BFM D07; 2 Jan 2027)
if(!t3.includes('keptGiven'))put("let yCur = 122;\n    if (sc.given","let yCur = 122;\n    if (sc.given && sc.hold && t < sc.hold.end) {\n      const g = sc.given, keptGiven = [];\n      let cur = g.text;\n      for (const n of [2, 3, 4]) if (g['text' + n] && g['text' + n + 'At'] && t >= g['text' + n + 'At']) { if (/\\d/.test(cur || '') && /[+%₹=]|\\d.*\\d/.test(cur)) keptGiven.push(cur); cur = g['text' + n]; }\n      for (const x of keptGiven) {\n        svg += `<g data-skip-word-count=\"1\"><rect x=\"${leftX}\" y=\"${yCur}\" width=\"${leftW}\" height=\"64\" rx=\"14\" fill=\"${P.panelSoft}\" stroke=\"${P.neutralBorder}\" stroke-width=\"2\"/><text x=\"${leftX + leftW / 2}\" y=\"${yCur + 43}\" text-anchor=\"middle\" font-family=${JSON.stringify(FONT)} font-size=\"32\" font-weight=\"700\" fill=\"${P.muted}\">${esc(x)}</text></g>`;\n        yCur += 74;\n      }\n    }\n    if (sc.given");
// the closing line of a sum ran through the fourth step (ABM C06)
put('const fText = (sc.foot.text2 && sc.foot.text2At && t >= sc.foot.text2At) ? sc.foot.text2 : sc.foot.text;\n      svg += `<text x="640" y="660"','const fText = (sc.foot.text2 && sc.foot.text2At && t >= sc.foot.text2At) ? sc.foot.text2 : sc.foot.text;\n      svg += `<text x="640" y="${steps.filter((x) => t >= x.t).length >= 4 ? 694 : 660}"');
put('if (sc.foot.stages) fText = pickStage(fText, sc.foot.stages, t);\n      svg += `<text x="640" y="660"','if (sc.foot.stages) fText = pickStage(fText, sc.foot.stages, t);\n      svg += `<text x="640" y="${steps.filter((x) => t >= x.t).length >= 4 ? 694 : 660}"');
// a reading bar that steps on every sentence hides a board that stands still from the checks, and touches the first box (ABM A04: 70 sentences)
put("body += renderBeatPulse(t, sc);","body += ''; // no reading bar");
// a remark wiped out the figure it was about ("Goodwill −₹120 L" became "Paper reputation only"; ABM C05, 2 Jan 2027): the figure stays in its box, the remark stands under it
if(!t3.includes('function figOf')&&t3.includes('  function renderCalcSum(t, sc) {')){
 put('  function renderCalcSum(t, sc) {',`  function figOf(o, t) {
    const all = [[-1, o.text]]; for (const n of [2, 3, 4, 5, 6, 7]) if (o['text' + n] && o['text' + n + 'At']) all.push([o['text' + n + 'At'], o['text' + n]]);
    for (const q of [...(o.cues || []), ...(o.stages || [])]) if (q && q.text) all.push([q.t, q.text]);
    const seen = all.filter((x) => x[0] <= t).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const cur = seen.pop(); return seen.filter((x) => x !== cur && /[=₹%]|\\d\\s*[−+×÷]\\s*\\d/.test(x || '')).pop() || '';
  }
  function renderCalcSum(t, sc) {`);
 t3=t3.replace(/^( *)(<text x="[^\n]*?" y=")\$\{sy \+ stepH \/ 2 \+ 12\}("[^\n]*?font-size=")\$\{fSize\}([^\n]*?)\$\{esc\(sText\)\}<\/text>$/m,(_,i,a,b,c)=>i+'${figOf(s, t) ? `<g data-skip-word-count="1">'+a+'${sy + stepH / 2 - 7}'+b+'${String(figOf(s, t)).length > 32 ? 32 : 34}'+c+'${esc(figOf(s, t))}</text></g>` : ""}'+a+'${sy + stepH / 2 + (figOf(s, t) ? 32 : 12)}'+b+'${figOf(s, t) ? 32 : fSize}'+c+'${esc(sText)}</text>');
 t3=t3.replace(/^( *)(<text x="[^\n]*?" y=")\$\{yCur \+ ([^\n]*?)\}(" text-anchor[^\n]*?font-size=")32("[^\n]*?)\$\{esc\(gText\)\}<\/text>$/m,(_,i,a,y,b,c)=>{const q='figOf(sc.given, t) && !(sc.hold && t < sc.hold.end)';return i+'${'+q+' ? `<g data-skip-word-count="1">'+a+'${yCur + 36}'+b+'32'+c+'${esc(figOf(sc.given, t))}</text></g>` : ""}'+a+'${yCur + ('+q+' ? 72 : '+y+')}'+b+'${'+q+' ? 32 : 32}'+c+'${esc(gText)}</text>'});
}
if(!t3.includes('b.body2At')){const k=t3.indexOf('function renderMindMap');if(k>0)t3=t3.slice(0,k)+t3.slice(k).replace(/(\n\s+)body: b\.body,/,(_,w)=>w+'body: (b.body2 && t >= b.body2At) ? b.body2 : b.body,')}
if(t3!==s)fs.writeFileSync(p,t3);
console.log(id,n,'fields named right,',cut,'word pairs taken out',t!==s?', strip moved':'');
// a page that asks for font files the builder does not have is drawn in another font (ABM A10, 2 Jan 2027): one DM Sans, all weights
{const h=`${dir}/${id.toLowerCase()}_full.html`;if(fs.existsSync(h)){const a=fs.readFileSync(h,'utf8');let first=true;const b=a.replace(/[ \t]*@font-face *\{[^}]*DMSans-[^}]*\}\n?/g,()=>{const r=first?'  @font-face {\n    font-family: "DM Sans";\n    src: url("fonts/DMSans.ttf") format("truetype");\n    font-weight: 100 1000;\n    font-style: normal;\n  }\n':'';first=false;return r});if(b!==a){fs.writeFileSync(h,b);console.log(id,'font files named right')}}}
