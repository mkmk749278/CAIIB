/* A17 Chapter 6: Past-Exam Round, Mixed Check, 5-Drawer Recall & Homework (1227.04 – 1437.8s) */
(function () {
  const UI = window.A17_UI;
  const scenes = window.A17_SCENES;

  // 6.1 Past-Exam Round of 4 (1227.04 – 1323.8s) [N093i-N093q, HOLDS 1251.9, 1275.5, 1298.8, 1315.0]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Exam',
    start: 1227.04,
    end: 1323.8,
    beats: [1230.59, 1239.0, 1245.5, 1257.1, 1261.84, 1280.6, 1293.34, 1302.86, 1306.72, 1318.24],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Exam',
          kickerColor: 'amber',
          html: `<div class="hero-panel hi-amber">` +
            `<div class="chalk">Past-Exam Round</div>` +
            `<div class="c-val">4 Questions</div>` +
            `</div>`,
          strip: 'ASKED IN EXAM'
        };
      }
      if (s === 1 || s === 2 || s === 3 || (inHold && t < 1257.0)) {
        // Equal neutral option cards during hold (zero spoiler!)
        const lit = inHold ? -1 : (s - 1);
        return {
          kicker: 'Q1',
          html: UI.svgThreeOptions([
            { top: '1', mid: 'Father', bot: 'E/S' },
            { top: '2', mid: 'POA', bot: 'Bills' },
            { top: '3', mid: 'POA', bot: 'Holder' }
          ], lit),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q1 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('True', '2 & 3 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Rule 1', 'F/S Only', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 5 || (inHold && t < 1280.5)) {
        return {
          kicker: 'Q2',
          html: `<div class="grid-2">` +
            UI.card('Kavita', 'Munich 2y', { hi: 'active' }) +
            UI.card('Brother', 'Visit 2m', { hi: 'active' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Q2 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Kavita', '→ NRO ✓', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Brother', 'NRE Stays', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 7 || (inHold && t < 1302.8)) {
        return {
          kicker: 'Q3',
          html: `<div class="grid-2">` +
            UI.card('NRE SB', 'Shortfall?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Cap · Time', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: 'Q3 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Max', '₹50,000 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Time', '2 Weeks ✓', { big: true, hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 9 || inHold) {
        return {
          kicker: 'Q4',
          html: `<div class="grid-2">` +
            UI.card('A', 'NRE?', { big: true, hi: 'active' }) +
            UI.card('B', 'NRO?', { big: true, hi: 'active' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Q4 ✓',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Answer', 'NRO ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Cap', '$1M / FY', { big: true, hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // 6.2 Mixed Check of 3 (1323.8 – 1359.5s) [N094-N097a, HOLDS 1332.9, 1343.6, 1353.1]
  scenes.push({
    chapter: 'Mixed Check',
    kicker: 'Mixed',
    start: 1323.8,
    end: 1359.5,
    beats: [1336.3, 1338.2, 1346.78, 1348.5, 1356.14],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1336.2)) {
        return {
          kicker: 'Mix 1',
          html: `<div class="grid-2">` +
            UI.card('0% Int.', 'NRO ≤ $1M', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Account?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Mix 1 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Answer', 'SNRR ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Jun 2026', 'NRO→SNRR', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 1346.7)) {
        return {
          kicker: 'Mix 2',
          html: `<div class="grid-2">` +
            UI.card('Any Res.', 'Joint F/S', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Account?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Mix 2 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Answer', 'NRO ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Basis', 'F/S', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 4 || inHold) {
        return {
          kicker: 'Mix 3',
          html: `<div class="grid-2">` +
            UI.card('RNOR', 'Tax-Free', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Accounts?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Mix 3 ✓',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('3', 'FCNR(B) ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('5', 'RFC ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // 6.3 Five-Drawer Memory Recall & Homework (1359.5 – 1437.8s) [N097b-N103, HOLDS 1362.8, 1375.8, 1389.9, 1404.4, 1417.1]
  scenes.push({
    chapter: '5-Drawer Recall',
    kicker: 'Recall',
    start: 1359.5,
    end: 1437.8,
    beats: [1367.0, 1374.46, 1379.98, 1388.28, 1393.94, 1402.36, 1408.46, 1416.0, 1421.44, 1431.52],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1366.9)) {
        return {
          kicker: '1 / 5',
          html: UI.svgFourDrawers(0, ['NRE ?', 'NRO', 'FCNR(B)', 'SNRR'], ['?', '—', '—', '—']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'NRE ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('NRE', '₹ · Free', { hi: 'sage', valColor: 'sage' }) +
            UI.card('FX Risk', 'Depositor', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Tax-Free NRI',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 1379.9)) {
        return {
          kicker: '2 / 5',
          html: UI.svgFourDrawers(1, ['NRE ✓', 'NRO ?', 'FCNR(B)', 'SNRR'], ['✓', '?', '—', '—']),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'NRO ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('NRO', '31.2% TDS', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Cap', '$1M · 145/146', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 4 || (inHold && t < 1393.9)) {
        return {
          kicker: '3 / 5',
          html: UI.svgFourDrawers(2, ['NRE ✓', 'NRO ✓', 'FCNR(B) ?', 'SNRR'], ['✓', '✓', '?', '—']),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'FCNR(B) ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('FCNR(B)', '1–5y FD', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Math', '360d · 180d', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Bank FX Risk',
          stripHi: 'sage'
        };
      }
      if (s === 6 || (inHold && t < 1408.4)) {
        return {
          kicker: '4 / 5',
          html: UI.svgFourDrawers(3, ['NRE ✓', 'NRO ✓', 'FCNR(B) ✓', 'SNRR ?'], ['✓', '✓', '✓', '?']),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'SNRR ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('SNRR', '₹ · 0%', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Jun 2026', 'NRO ≤ $1M', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'No 7-Yr Cap',
          stripHi: 'sage'
        };
      }
      if (s === 8 || inHold) {
        return {
          kicker: '5 / 5',
          html: `<div class="grid-2">` +
            UI.card('4 Drawers', 'Done ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('RFC', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 9) {
        return {
          kicker: 'RFC ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('RFC', 'Returning FX', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Tax', 'RNOR ✓', { big: true, hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '5 Drawers Sorted',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Homework',
        kickerColor: 'amber',
        html: UI.calcScene('Homework', [
          ['5 Drawers', 'Memory'],
          ['FCNR(B)', '$25k · 365d · 4%']
        ], 1, '?', 'amber'),
        strip: '',
        stripHi: 'amber'
      };
    }
  });
})();
