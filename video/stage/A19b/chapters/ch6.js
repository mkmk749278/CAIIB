/* A19b Chapter 6: Deccan Mobility Case, Exam Round & Closing (1145.81 – 1496.431s) */
(function () {
  const UI = window.A19b_UI;
  const scenes = window.A19b_SCENES;

  // Scene 6.1: Deccan Mobility 4-Step Branch Case (1145.81 – 1289.13s) [N112a..N112i]
  scenes.push({
    chapter: 'Branch Case',
    kicker: 'Deccan',
    start: 1145.81,
    end: 1289.13,
    beats: [1163.01, 1189.13, 1200.27, 1214.39, 1230.01, 1251.91, 1260.97, 1278.11],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Case',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Listed', mid: 'Deccan', bot: 'Auto', color: '#78bce8', bg: '#173347' },
            { top: 'Equity', mid: '40L', bot: 'Shares', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'CCDs', mid: '10L', bot: '1:1', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 1 || (inHold && t >= 1178.8 && t < 1189.0)) {
        return {
          kicker: 'Step-1',
          kickerColor: 'amber',
          html: UI.calcScene('Type?', [
            ['Base', '40L + 10L'],
            ['Orchid', '5.5L']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '11%',
          kickerColor: 'sage',
          html: UI.calcScene('FDI', [
            ['5.5÷50', '11%'],
            ['Rule', '≥10%']
          ], 1, 'FDI', 'sage'),
          strip: ''
        };
      }
      if (s === 3 || (inHold && t >= 1210.0 && t < 1214.3)) {
        return {
          kicker: 'Step-2',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('plain', 'Before trade', 'No approval', '', 'After breach', 'Reclassify', '5 days?'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'No',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'No', 'Prior approval', 'needed', 'Divest', '5 trading', 'days', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 5 || (inHold && t >= 1241.4 && t < 1251.8)) {
        return {
          kicker: 'Step-3',
          kickerColor: 'amber',
          html: UI.calcScene('Due?', [
            ['Share warrants', '4L × ₹200'],
            ['Upfront & due', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: '₹2cr',
          kickerColor: 'sage',
          html: UI.calcScene('18m', [
            ['Total', '₹8cr'],
            ['25%', '₹2cr']
          ], 1, '₹2cr', 'sage'),
          strip: ''
        };
      }
      if (s === 7 || (inHold && t >= 1273.7 && t < 1278.0)) {
        return {
          kicker: 'Step-4',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('plain', 'Deccan sub', '55% FOCC', 'subsidiary', 'Bank loan', '₹10 crore', 'domestic?'),
          strip: ''
        };
      }
      return {
        kicker: 'No',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', 'Barred', 'Domestic', 'loan', 'Allowed', 'Abroad or', 'accruals', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 6.2: Past-Exam Round — 5 Questions (1289.13 – 1441.04s) [N112j..N112t]
  scenes.push({
    chapter: 'Exam Round',
    kicker: 'Exam',
    start: 1289.13,
    end: 1441.04,
    beats: [1294.27, 1326.09, 1333.21, 1352.91, 1359.77, 1374.05, 1380.00, 1394.56, 1401.56, 1433.86],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Round',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Exam', '5', 'Qs', 'Style', 'Traps', 'Stmts', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 1 || (inHold && t >= 1320.6 && t < 1326.0)) {
        return {
          kicker: 'Q1',
          html: UI.svgShelf([
            { top: '1', mid: 'Indian → Indian', bot: 'Downstream', col: '#78bce8', bg: '#18252b' },
            { top: '2', mid: 'FOCC', bot: 'Indirect foreign', col: '#78bce8', bg: '#18252b' },
            { top: '3', mid: 'Schedule 4', bot: 'Indirect foreign', col: '#78bce8', bg: '#18252b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q1',
          kickerColor: 'sage',
          html: UI.calcScene('1 & 2', [
            ['1 & 2', 'True'],
            ['3', 'Domestic']
          ], 1, '1 & 2', 'sage'),
          strip: ''
        };
      }
      if (s === 3 || (inHold && t >= 1347.3 && t < 1352.8)) {
        return {
          kicker: 'Q2',
          html: UI.svgFourNodes([
            { n: 'A', v: 'Partly paid\nshares', col: '#78bce8', bg: '#18252b' },
            { n: 'B', v: 'CCDs', col: '#78bce8', bg: '#18252b' },
            { n: 'C', v: 'Share\nwarrants', col: '#78bce8', bg: '#18252b' },
            { n: 'D', v: 'OCPS', col: '#78bce8', bg: '#18252b' }
          ], 4),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q2',
          kickerColor: 'coral',
          html: UI.calcScene('OCPS', [
            ['Opt', 'Debt'],
            ['Not', 'NDI']
          ], 1, 'OCPS', 'coral'),
          strip: ''
        };
      }
      if (s === 5 || (inHold && t >= 1369.6 && t < 1373.9)) {
        return {
          kicker: 'Q3',
          html: UI.calcScene('OK?', [
            ['Bangladesh', 'Convertible note'],
            ['Amount', '₹40 lakh']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Q3',
          kickerColor: 'coral',
          html: UI.calcScene('No', [
            ['Pakistan, Bangladesh', 'Barred'],
            ['Convertible note', 'No']
          ], 1, 'No', 'coral'),
          strip: ''
        };
      }
      if (s === 7 || (inHold && t >= 1391.0 && t < 1394.4)) {
        return {
          kicker: 'Q4',
          html: UI.calcScene('FDI?', [
            ['Listed', '9.9%'],
            ['FDI?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: 'Q4',
          kickerColor: 'sage',
          html: UI.calcScene('No', [
            ['<10%', 'FPI'],
            ['≥10%', 'FDI']
          ], 1, 'FPI', 'sage'),
          strip: ''
        };
      }
      if (s === 9 || (inHold && t >= 1428.3 && t < 1433.7)) {
        return {
          kicker: 'Q5',
          html: UI.svgShelf([
            { top: '1', mid: 'June 2026', bot: '10% / 24%', col: '#78bce8', bg: '#18252b' },
            { top: '2', mid: 'Startup cap', bot: '₹100 cr', col: '#78bce8', bg: '#18252b' },
            { top: '3', mid: 'Insurance', bot: '100%', col: '#78bce8', bg: '#18252b' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Q5',
        kickerColor: 'sage',
        html: UI.calcScene('1 & 3', [
          ['1 & 3', 'True'],
          ['Cap', '₹200cr']
        ], 1, '1 & 3', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 6.3: 4-Branch Recall & Homework (1441.04 – 1476.5s) [N113..N115]
  scenes.push({
    chapter: 'Recap & Homework',
    kicker: 'Recall',
    start: 1441.04,
    end: 1476.5,
    beats: [1457.42, 1468.18],
    render: (t, s, inHold) => {
      const nodes = [
        { n: '1 · Rule', v: '10%', col: '#78bce8', bg: '#173347' },
        { n: '2 · Who', v: 'PN3', col: '#e8b05c', bg: '#3b2d17' },
        { n: '3 · Tools', v: '4 + Notes', col: '#62c79b', bg: '#173a2c' },
        { n: '4 · Red', v: '8 sectors', col: '#e67a68', bg: '#3f201b' }
      ];
      if (s === 0 || (inHold && t >= 1449.0 && t < 1457.3)) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: UI.svgFourNodes(nodes, 0),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Recap',
          kickerColor: 'sage',
          html: UI.svgFourNodes(nodes, 4),
          strip: ''
        };
      }
      return {
        kicker: 'Homework',
        kickerColor: 'amber',
        html: UI.calcScene('Type?', [
          ['Base', '50L + 10L'],
          ['FPI', '5.5L']
        ], 1, 'Solve', 'amber'),
        strip: ''
      };
    }
  });
})();
