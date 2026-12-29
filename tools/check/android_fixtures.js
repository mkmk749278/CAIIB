// Makes app/android/app/src/test/resources/calc.json: random key presses on the web app's calculator and what it shows. The Android calculator must show the same.
//   node tools/check/android_fixtures.js
const { Calc } = require('../../app/mock/calc.js'), fs = require('fs'), path = require('path');
let x = 42; const rnd = n => (x = (x * 1103515245 + 12345) % 2147483648) % n, K = '0 1 2 3 4 5 6 7 8 9 . + − × ÷ = % √ TAX+ TAX− ⌫ AC 1 2 5 7 8 9 0 . + − × ÷ ='.split(' '), out = [];
while (out.length < 3000) { const c = new Calc(), ks = Array.from({ length: 4 + rnd(16) }, () => K[rnd(K.length)]); ks.forEach(k => c.press(k)); if (!/e/.test(c.shown)) out.push([ks.join(' '), c.shown]); }
fs.writeFileSync(path.join(__dirname, '../../app/android/app/src/test/resources/calc.json'), JSON.stringify(out)); console.log(out.length, 'sequences', out.slice(5, 9));
