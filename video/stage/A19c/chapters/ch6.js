/* A19c Chapter 6: Case File, Exam Round & Recap (1005.7 – 1310.1s) */
(function () {
  const UI = window.A19c_UI;
  const scenes = window.A19c_SCENES;

  // 6.1 Close Sahyadri File & Mixed Check (1005.7 – 1047.9s) [N092–N096, HOLD 1034.33..1039.91]
  scenes.push({
    chapter: 'Case & Exam',
    kicker: 'Closed',
    start: 1005.7,
    end: 1047.9,
    beats: [1019.13, 1025.37, 1039.91],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Sahyadri',
          kickerColor: 'sage',
          html: UI.svgCounterFlow(3, '60d/15d', '30d', { lTop: '₹5cr', lMid: '₹30L', lBot: 'Allot', mTop: 'Clock', mBot: 'Day 75', rMid: 'GPR+CN', rBot: 'Filed ✓' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Meridian',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Auditor', bot: 'Cert', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'SEBI', bot: 'OK', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: '30%', bot: 's.19(2)', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (inHold || s === 2) {
        return {
          kicker: 'Mixed',
          html: UI.svgTwoPanel('both', '1', 'Day 80', 'Refund', '2', '4 Yrs', 'FC-TRS', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Day 80', 'Breach', 'FEMA', '4 Yrs', 'Compound', '> 3 Yrs', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // 6.2 Branch Case Study — Nilgiri & Kestrel (1047.9 – 1163.8s) [N096a–N096i]
  scenes.push({
    chapter: 'Case & Exam',
    kicker: 'Case Study',
    start: 1047.9,
    end: 1163.8,
    beats: [1062.39, 1069.87, 1076.79, 1099.87, 1111.0, 1119.0, 1124.43, 1138.91, 1146.79, 1154.45],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Bengaluru',
          html: UI.svgCounterFlow(1, 'South', '₹3cr', { lTop: 'Kestrel', lMid: 'Singapore', lBot: 'FDI', mTop: 'AD', mBot: 'Bank', rMid: 'Nilgiri', rBot: 'Equity' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Step 1',
          html: `<div class="grid-2">` +
            UI.card('Allot', 'Day 49', { hi: 'sky', valColor: 'sky' }) +
            UI.card('In Time?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Step 1',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Day 49', 'YES ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Limit', '60 Days', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Step 2',
          html: UI.calcScene('LSF?', [
            ['FC-GPR', '₹3 cr'],
            ['Delay', '4m 5d']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Find n',
          kickerColor: 'sky',
          html: UI.calcScene('Base', [
            ['5 ÷ 12', '0.42'],
            ['₹3cr ×', '₹7,500']
          ], 1, '₹7,500', 'sky'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Subtotal',
          html: UI.calcScene('Raw', [
            ['× 0.42', '₹3,150'],
            ['+ ₹7,500', '₹10,650']
          ], 1, '₹10,650', 'amber'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Step 2',
          kickerColor: 'sage',
          html: UI.calcScene('LSF', [
            ['Raw', '₹10,650'],
            ['Round ↑', '₹10,700 ✓']
          ], 1, '₹10,700', 'sage'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Step 3',
          html: UI.svgCounterFlow(2, 'Resident', '?', { lTop: '2 Yrs', lMid: 'Kestrel', lBot: 'Sells', mTop: 'India', mBot: 'Buyer', rMid: 'Form?', rBot: 'Days?' }),
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: 'Step 3',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'Form', mid: 'FC-TRS', bot: '✓', color: '#62c79b', bg: '#173a2c' },
            { top: 'Who', mid: 'Resident', bot: '✓', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Days', mid: '60d', bot: 'Earlier', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (s === 9) {
        return {
          kicker: 'Step 4',
          html: `<div class="grid-2">` +
            UI.card('Nilgiri', 'Repatriable FDI shares', { hi: 'sky', valColor: 'sky' }) +
            UI.card('FLA?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Step 4',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('FLA', 'YES ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Due', '15 July', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 6.3 Past-Exam Round — 4 Questions (1163.8 – 1277.3s) [N096j–N096r]
  scenes.push({
    chapter: 'Case & Exam',
    kicker: 'Exam Round',
    start: 1163.8,
    end: 1277.3,
    beats: [1167.91, 1199.75, 1205.81, 1224.23, 1229.37, 1241.30, 1244.87, 1272.59],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Exam Round',
          kickerColor: 'amber',
          html: `<div class="grid-1">` + UI.card('Past-Exam', '4 Questions', { big: true, hi: 'amber', valColor: 'amber' }) + `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Q1',
          html: UI.svgThreeOptions([
            { top: '1', mid: 'ECB', bot: 'Promoter' },
            { top: '2', mid: 'Pledge may', bot: 'outlast the ECB' },
            { top: '3', mid: '30% limit,', bot: 'whichever is less' }
          ], -1),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q1 · 1 & 3',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1 ✓', mid: 'Yes', bot: 'ECB', color: '#62c79b', bg: '#173a2c' },
            { top: '2 ✗', mid: 'No', bot: 'Co-term.', color: '#e67a68', bg: '#3f201b' },
            { top: '3 ✓', mid: 'Yes', bot: '30%', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Q2 · Except',
          html: UI.svgFourDrawers(-1, ['FC-GPR', 'LLP-I', 'CN', 'LLP-II'], ['30d?', '30d?', '30d?', '30d?']),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q2 · LLP-II',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(3, ['FC-GPR', 'LLP-I', 'CN', 'LLP-II ✓'], ['30d', '30d', '30d', '60d']),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Q3',
          html: `<div class="grid-2">` +
            UI.card('Non-repatriable shares', 'Sold to a resident', { hi: 'sky', valColor: 'sky' }) +
            UI.card('FC-TRS?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Q3 · Nobody',
          kickerColor: 'sage',
          html: `<div class="grid-1">` + UI.card('FC-TRS', 'Nobody — Exempt ✓', { big: true, hi: 'sage', valColor: 'sage' }) + `</div>`,
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Q4',
          html: UI.svgThreeOptions([
            { top: '1', mid: 'SMF', bot: '5 Days' },
            { top: '2', mid: 'Valuation certificate:', bot: '180 days' },
            { top: '3', mid: 'FLA', bot: 'Provisional' }
          ], -1),
          strip: ''
        };
      }
      return {
        kicker: 'Q4 · 1 & 3',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: '1 ✓', mid: 'Yes', bot: '5 Days', color: '#62c79b', bg: '#173a2c' },
          { top: '2 ✗', mid: 'No', bot: 'Max 90d', color: '#e67a68', bg: '#3f201b' },
          { top: '3 ✓', mid: 'Yes', bot: '15 Jul', color: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });

  // 6.4 Blank-Tray Recall, Full Recap & Homework (1277.3 – 1310.1s) [N097–N099, HOLD 1283.66..1289.18]
  scenes.push({
    chapter: 'Recap',
    kicker: 'Memory',
    start: 1277.3,
    end: 1310.1,
    beats: [1289.18, 1300.73],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: '3 Trays',
          html: UI.svgThreeOptions([
            { top: '1', mid: '?', bot: 'Rule' },
            { top: '2', mid: '?', bot: 'Rule' },
            { top: '3', mid: '?', bot: 'Rule' }
          ], -1),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Recap',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Pledges', bot: '4 Routes', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'FIRMS', bot: 'LSF', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'Docs', bot: '60+15d', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Homework',
        kickerColor: 'amber',
        html: UI.calcScene('LSF?', [
          ['FC-GPR', '₹8 cr'],
          ['Delay', '9 Months']
        ], 1, '?', 'amber'),
        strip: ''
      };
    }
  });
})();
