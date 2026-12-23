/* A19c Chapter 4: Tray 2B — Uniform Late Submission Fee (556.3 – 795.5s) */
(function () {
  const UI = window.A19c_UI;
  const scenes = window.A19c_SCENES;

  // 4.1 Uniform LSF Matrix (556.3 – 629.6s) [N051d–N058a, HOLD 556.34..559.86]
  scenes.push({
    chapter: 'Tray 2 · LSF',
    kicker: 'Late?',
    start: 556.3,
    end: 629.6,
    beats: [559.86, 568.00, 576.70, 583.00, 592.52, 599.76, 607.16, 614.70],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Late?',
          html: `<div class="grid-1">` + UI.card('Late Filing', 'What Applies?', { big: true, hi: 'amber', valColor: 'amber' }) + `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Uniform',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Old', 'Doubling %', { strike: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Sep 2022', 'Uniform LSF', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Non-Flow',
          html: `<div class="grid-2">` +
            UI.card('FLA', '₹7,500', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Flow', 'Formula', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3 || s === 4) {
        return {
          kicker: 'Formula',
          kickerColor: 'amber',
          html: UI.calcScene('Flow', [
            ['LSF', '7,500 + 0.025%·A·n'],
            ['n', '↑ Month (2 dec)']
          ], s === 3 ? 0 : 1, '0.025%', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Limits',
          html: UI.svgThreeParty([
            { top: 'Cap', mid: '100% A', bot: 'Max', color: '#62c79b', bg: '#173a2c' },
            { top: 'Round', mid: '↑ ₹100', bot: 'Up', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Pay', mid: '30 Days', bot: 'Due', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Cutoff',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', '≤ 3 Yrs', 'LSF', 'Uniform', '> 3 Yrs', 'Compound', 'FEMA', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      return {
        kicker: '3 Slips',
        kickerColor: 'coral',
        html: UI.svgThreeParty([
          { top: '1', mid: 'Months ↑', bot: 'Round', color: '#e67a68', bg: '#3f201b' },
          { top: '2', mid: 'Fee ↑', bot: '₹100', color: '#e8b05c', bg: '#3b2d17' },
          { top: '3', mid: 'Zeroes', bot: 'Cr / L', color: '#78bce8', bg: '#173347' }
        ], 3),
        strip: ''
      };
    }
  });

  // 4.2 Worked Sum 1 — ₹5 cr FC-GPR, 6m late (629.6 – 673.1s) [N059–N061, HOLD 669.70..673.14]
  scenes.push({
    chapter: 'Tray 2 · LSF',
    kicker: 'Sum 1',
    start: 629.6,
    end: 673.1,
    beats: [638.72, 650.0, 656.5, 660.68, 665.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Sum 1',
          html: UI.calcScene('Given', [
            ['FC-GPR', '₹5 cr'],
            ['6m Late', 'n = 0.50']
          ], 0, '0.50', 'sky'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Anchor',
          html: UI.calcScene('Keys', [
            ['Factor', '× 0.00025'],
            ['₹5cr ×', '₹12,500']
          ], 1, '₹12,500', 'sky'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Variable',
          html: UI.calcScene('Step', [
            ['× 0.50', '₹6,250'],
            ['+ Fixed', '₹7,500']
          ], 0, '₹6,250', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Sum',
          html: UI.calcScene('Raw', [
            ['Total', '₹13,750'],
            ['Round', '↑ ₹100']
          ], 0, '₹13,750', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('LSF', [
          ['Raw', '₹13,750'],
          ['Round ↑', '₹13,800 ✓']
        ], 1, '₹13,800', 'sage'),
        strip: ''
      };
    }
  });

  // 4.3 Faded Sum 2 — ₹2 cr LLP-I, 3m 10d late (673.1 – 710.0s) [N062–N064, HOLDs 680.58, 694.67]
  scenes.push({
    chapter: 'Tray 2 · LSF',
    kicker: 'Sum 2',
    start: 673.1,
    end: 710.0,
    beats: [684.91, 690.5, 699.23, 704.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Find n',
          html: UI.calcScene('n = ?', [
            ['LLP-I', '₹2 cr'],
            ['Delay', '3m 10d']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1 || (inHold && s === 2) || s === 2) {
        return {
          kicker: 'n = 0.33',
          kickerColor: 'sky',
          html: UI.calcScene('Step?', [
            ['4 ÷ 12', '0.33 ✓'],
            ['₹2cr ×', '0.00025']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Sum',
          html: UI.calcScene('Raw', [
            ['5,000 × 0.33', '₹1,650'],
            ['+ ₹7,500', '₹9,150']
          ], 1, '₹9,150', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('LSF', [
          ['Raw', '₹9,150'],
          ['Round ↑', '₹9,200 ✓']
        ], 1, '₹9,200', 'sage'),
        strip: ''
      };
    }
  });

  // 4.4 Your Turn Sum 3 — ₹40L Form CN, 1y 6m late (710.0 – 749.6s) [N065–N067, HOLD 719.29..730.13]
  scenes.push({
    chapter: 'Tray 2 · LSF',
    kicker: 'Your Turn',
    start: 710.0,
    end: 749.6,
    beats: [730.13, 738.0, 742.07, 746.0],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Your Turn',
          html: UI.calcScene('LSF?', [
            ['Form CN', '₹40L'],
            ['Delay', '1y 6m']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1 || s === 2) {
        return {
          kicker: 'Variable',
          kickerColor: 'sky',
          html: UI.calcScene('Step', [
            ['× 0.00025', '₹1,000'],
            ['× 1.50', '₹1,500']
          ], s === 1 ? 0 : 1, '₹1,500', 'sky'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.calcScene('Exact', [
            ['+ ₹7,500', '₹9,000 ✓'],
            ['Cap', '100% A']
          ], 0, '₹9,000', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Cap Rule',
        kickerColor: 'amber',
        html: `<div class="grid-2">` +
          UI.card('Amount', '₹5,000', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Max LSF', '₹5,000 ✓', { big: true, hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 4.5 LSF Quick Check & One-Liner (749.6 – 795.5s) [N068–N071, HOLDs 755.47, 767.65, 777.13]
  scenes.push({
    chapter: 'Tray 2 · LSF',
    kicker: 'Check',
    start: 749.6,
    end: 795.5,
    beats: [759.91, 764.2, 771.04, 773.8, 780.43, 784.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Check 1',
          html: `<div class="grid-2">` +
            UI.card('Delay', '7m 3d', { hi: 'sky', valColor: 'sky' }) +
            UI.card('n = ?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('8 ÷ 12', '0.67 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Next', 'FLA?', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Check 2',
          html: `<div class="grid-2">` +
            UI.card('FLA', 'Late', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Flat Fee?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('FLA', '₹7,500 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Next', '4 Yrs?', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Check 3',
          html: `<div class="grid-2">` +
            UI.card('Delay', '4 Years', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Route?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Solved',
          kickerColor: 'coral',
          html: `<div class="grid-1">` + UI.card('> 3 Years', 'Compounding ✓', { big: true, hi: 'coral', valColor: 'coral' }) + `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Recap',
        kickerColor: 'amber',
        html: UI.svgThreeParty([
          { top: 'Base', mid: '₹7,500', bot: '+ Flow', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'Round', mid: '↑ Month', bot: '↑ ₹100', color: '#62c79b', bg: '#173a2c' },
          { top: '> 3 Yrs', mid: 'Compound', bot: 'FEMA', color: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: ''
      };
    }
  });
})();
