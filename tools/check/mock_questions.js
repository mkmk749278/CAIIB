// Checks app/mock/questions.js: one right option each, every key sequence gives the answer on the exam calculator, no slip overlaps the answer.
//   node tools/check/mock_questions.js
const {QS}=require('../../app/mock/questions.js'),{Calc}=require('../../app/mock/calc.js');
for(const q of QS){let o=[q.id,q.type];if(q.type==='one'){o.push(q.opts[q.a][0],q.opts.filter(x=>!x[1]).length===1&&!q.opts[q.a][1]?'ok':'BAD')}
if(q.keys){const c=new Calc();q.keys.split(' ').forEach(k=>c.press(k));o.push('LCD',c.shown,'ans',q.ans??'')}
if(q.slips)for(const s of q.slips)if(Math.abs(s[0]-q.ans)<=q.tol+s[1])o.push('CLASH',s[0]);console.log(o.join(' | '))}
