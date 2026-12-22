/* A19b Chapter 2: NDI Snapshot, FDI vs FPI & Numericals (118.26 – 443.10s) */
(function () {
  const UI = window.A19b_UI;
  const scenes = window.A19b_SCENES;

  // Scene 2.1: NDI Rules 2019 — 9 Classes & MF 50% Split (118.26 – 173.84s) [N011..N016]
  scenes.push({
    chapter: 'NDI & FDI vs FPI',
    kicker: 'NDI',
    start: 118.26,
    end: 173.84,
    beats: [126.06, 142.62, 151.96, 159.40, 168.50],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'NDI',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'NDI', '2019', 'Sep-2026', 'Scope', '9', 'Classes', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Classes',
          html: UI.svgShelf([
            { top: 'Equity', mid: 'Shares', bot: 'LLPs', col: '#62c79b', bg: '#173a2c' },
            { top: 'Trusts', mid: 'REIT', bot: 'AIFs', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'Other', mid: 'Property', bot: 'DRs', col: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (s === 2 || s === 3) {
        return {
          kicker: '50%',
          html: UI.svgTwoPanel(s === 2 ? 'right' : 'left', 'Debt', '≤50%', 'Bonds', 'Non-Debt', '>50%', 'Equity-MF', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 165.0)) {
        return {
          kicker: 'Check',
          kickerColor: 'amber',
          html: UI.calcScene('Type?', [
            ['Mutual Fund', '65% equity'],
            ['Category', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('Non-Debt', [
          ['Mutual Fund', '65% equity'],
          ['Rule', '>50%']
        ], 1, 'Non-Debt', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 2.2: Foreign Investment & Unlisted vs Listed 10% (173.84 – 234.28s) [N017..N024]
  scenes.push({
    chapter: 'NDI & FDI vs FPI',
    kicker: 'FDI vs FPI',
    start: 173.84,
    end: 234.28,
    beats: [186.80, 194.30, 202.84, 209.92, 216.30, 226.28],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Scope',
          html: UI.svgTwoPanel('both', 'Foreign Inv', 'Repatriable', 'Equity / LLP', 'Beneficial', 'Interest', 'Counts', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Myth', '10%', 'Always?', 'Rule', 'Unlisted', 'First', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Unlisted',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Unlisted', '1%', 'FDI', '10%', 'Not', 'Used', '#e8b05c', '#62c79b'),
          strip: 'FDI',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.svgMeridianFlow(3, 'Unlisted', '8%', 'FDI ✓'),
          strip: ''
        };
      }
      if (s === 4 || s === 5 || (inHold && t >= 222.5)) {
        return {
          kicker: 'Listed',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', '<10%', 'FPI', 'Diluted', '≥10%', 'FDI', 'Diluted', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Diluted',
        kickerColor: 'sage',
        html: UI.svgShelf([
          { top: 'Base', mid: 'Equity', bot: 'Shares', col: '#78bce8', bg: '#173347' },
          { top: 'Add', mid: 'CCDs', bot: 'CCPS', col: '#e8b05c', bg: '#3b2d17' },
          { top: 'Add', mid: 'Warrants', bot: 'Options', col: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });

  // Scene 2.3: Three Diluted Numericals (234.28 – 330.76s) [N025..N031a]
  scenes.push({
    chapter: 'NDI & FDI vs FPI',
    kicker: 'Numericals',
    start: 234.28,
    end: 330.76,
    beats: [244.02, 251.94, 260.34, 273.98, 281.28, 305.46, 314.68],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Apex',
          html: UI.calcScene('Base', [
            ['Equity', '80L'],
            ['CCDs', '20L']
          ], 1, '100L', 'sky'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: UI.calcScene('Wrong', [
            ['9÷80', '11.25%'],
            ['Missed', 'CCDs']
          ], 0, 'WRONG', 'coral'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Correct',
          kickerColor: 'sage',
          html: UI.calcScene('FPI', [
            ['Base', '100L'],
            ['9÷100', '9%']
          ], 1, 'FPI', 'sage'),
          strip: ''
        };
      }
      if (s === 3 || (inHold && t >= 267.4 && t < 273.9)) {
        return {
          kicker: 'Try',
          kickerColor: 'amber',
          html: UI.calcScene('Type?', [
            ['Base', '80L + 10L'],
            ['FPI', '9L']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'FDI',
          kickerColor: 'sage',
          html: UI.calcScene('FDI', [
            ['Base', '90L'],
            ['9÷90', '10%']
          ], 1, 'FDI', 'sage'),
          strip: ''
        };
      }
      if (s === 5 || (inHold && t >= 297.0 && t < 305.4)) {
        return {
          kicker: 'Turn',
          kickerColor: 'amber',
          html: UI.calcScene('Type?', [
            ['Base', '60L + 15L'],
            ['FPI', '8L']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.calcScene('FDI', [
            ['Base', '75L'],
            ['8÷75', '10.67%']
          ], 1, '10.67%', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Exam',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('right', 'Slip', 'Equity', 'Only', 'Fix', 'Add', 'Diluted', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 2.4: Once FDI, 5-Day Breach, Routes, Caps & Pricing (330.76 – 400.54s) [N032..N040]
  scenes.push({
    chapter: 'NDI & FDI vs FPI',
    kicker: 'Rules',
    start: 330.76,
    end: 400.54,
    beats: [335.30, 350.66, 359.04, 372.98, 380.18, 386.06, 393.42],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Lock',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('right', '<10%', 'Still', 'FDI', 'Rule', 'Once', 'Always', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Breach',
          kickerColor: 'coral',
          html: UI.svgThreeParty([
            { top: 'Breach', mid: '≥10%', bot: 'Nov-24', color: '#e67a68', bg: '#3f201b' },
            { top: 'Window', mid: '5-Day', bot: 'Trading', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Action', mid: 'Divest', bot: 'Reclass', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Prior',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Prior', 'Govt+Co', 'Needed', 'Else', 'Must', 'Divest', '#e8b05c', '#e67a68'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Routes',
          html: UI.svgTwoPanel('both', 'Automatic', 'No approval', 'Default', 'Government', 'FIFP', 'Portal', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Default',
          html: UI.svgTwoPanel('left', 'Unlisted', '100%', 'Automatic', 'Except', 'Unlisted', 'Fin. services', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '2026',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Insurance', '2026', 'Update', 'Cap', '100%', 'Auto', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Pricing',
          kickerColor: 'amber',
          html: UI.svgShelf([
            { top: 'Entry', mid: 'Floor', bot: 'Min', col: '#62c79b', bg: '#173a2c' },
            { top: 'Exit', mid: 'Ceiling', bot: 'Max', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'Assured', mid: 'Never', bot: 'Barred', col: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Valuer',
        kickerColor: 'sky',
        html: UI.svgTwoPanel('both', 'Valuer', 'CA/MB', 'CMA', 'Valid', '90', 'Days', '#78bce8', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 2.5: Chapter 1 Booth Checks (400.54 – 443.10s) [N041..N044]
  scenes.push({
    chapter: 'NDI & FDI vs FPI',
    kicker: 'Check',
    start: 400.54,
    end: 443.10,
    beats: [411.18, 415.0, 422.78, 425.0, 432.30, 437.0],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 411.1)) {
        return { kicker: 'Q1', html: UI.calcScene('Type?', [['Unlisted', '5%'], ['Status', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Q1', kickerColor: 'sage', html: UI.calcScene('FDI', [['Unlisted', '5%'], ['Rule', 'FDI']], 1, 'FDI', 'sage'), strip: '' };
      }
      if (s === 2 || (inHold && t >= 419.5 && t < 422.7)) {
        return { kicker: 'Q2', html: UI.calcScene('Now?', [['FDI', '12%→7%'], ['Status', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 3) {
        return { kicker: 'Q2', kickerColor: 'sage', html: UI.calcScene('FDI', [['12%→7%', 'Still'], ['Rule', 'Always']], 1, 'FDI', 'sage'), strip: '' };
      }
      if (s === 4 || (inHold && t >= 429.0 && t < 432.2)) {
        return { kicker: 'Q3', html: UI.calcScene('Days?', [['Breach', 'No approval'], ['Divest', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 5) {
        return { kicker: 'Q3', kickerColor: 'sage', html: UI.calcScene('5-Day', [['Window', '5'], ['Days', 'Trading']], 1, '5-Day', 'sage'), strip: '' };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Unlisted', 'FDI', 'Always', 'Listed', '10%', 'Diluted', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });
})();
