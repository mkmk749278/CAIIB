// What the on-screen calculator of a class really shows after each = and %: node tools/stage/calc.js ABM_C13 …
// Read every line against the sum: until 2 Jan 2027 the % key did nothing (10 × 12 % × 73 ÷ 365 showed 24, not 0.24).
const fs=require('fs');for(const id of process.argv.slice(2)){global.window={RoomTokens:{PALETTE:{},TYPE:{}}};eval(fs.readFileSync(`video/stage/${id}/room/calculator.js`,'utf8'));const C=window.RoomCalculator;
const d=`video/stage/${id}/chapters/`;for(const f of fs.readdirSync(d))eval(fs.readFileSync(d+f,'utf8'));
for(const [n,v] of Object.entries(window))if(/_CHAPTERS/.test(n))for(const L of Object.values(v))if(Array.isArray(L))for(const c of L)if(c.calc&&c.calc.presses){const P=c.calc.presses;const out=P.filter(p=>p.k=='='||p.k=='%').map(p=>C.computeState(p.t+.01,P).display);console.log(id,c.heading,P.map(p=>p.k).join(''),'=>',out.join(' , '))}}
