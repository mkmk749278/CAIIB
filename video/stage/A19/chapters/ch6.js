/* A19 Chapter 6: Godavari Forgings Case, Past-Exam Round & Recall Map (1077.8 – 1410.1s) */
(function () {
  const UI = window.A19_UI;
  const scenes = window.A19_SCENES;

  // Scene 6.1: Godavari Forgings Case — Step 1 Net Worth & Max ECB (1077.8 – 1142.2s) [N073a, N073b, N073c, HOLD 1111.29, N073d]
  scenes.push({
    chapter: 'Branch Case',
    kicker: 'Godavari Forgings',
    start: 1077.8,
    end: 1142.2,
    beats: [1085.52, 1103.98, 1123.54, 1130.88, 1134.56, 1138.74],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Case',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Pune', mid: 'Godavari', bot: 'Auto', color: '#78bce8', bg: '#173347' },
            { top: 'AD', mid: 'South Bank', bot: 'Desk', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Plan', mid: 'Derive', bot: 'Apply', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Balance Sheet',
          html: UI.svgShelf([
            { top: 'Equity', mid: '$120M', bot: 'Paid-Up', col: '#78bce8', bg: '#173347' },
            { top: 'Reserves', mid: '$180M', bot: 'Free', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'Dom Loans', mid: '$140M', bot: 'No ECB Yet', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 1111.1 && t < 1123.4)) {
        return {
          kicker: 'Step 1',
          html: UI.calcScene('Max ECB?', [
            ['Equity + Res', '$120M + $180M'],
            ['Dom Loans', '$140M']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Net Worth',
          html: UI.calcScene('Net Worth', [
            ['Equity + Res', '$120M + $180M'],
            ['Net Worth', '$300M']
          ], 1, '$300M', 'sky'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: '300% Cap',
          html: UI.calcScene('Total Debt', [
            ['Net Worth', '$300M'],
            ['300 × 3', '$900M']
          ], 1, '$900M', 'sky'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Limb B',
          html: UI.calcScene('Limb B', [
            ['Total Debt', '$900M'],
            ['900 − 140', '$760M']
          ], 1, '$760M', 'sky'),
          strip: ''
        };
      }
      return {
        kicker: 'Step 1 Solved',
        kickerColor: 'sage',
        html: UI.calcScene('Max ECB', [
          ['$760M vs $1,000M', 'Higher Limb'],
          ['Limit', '$1 Billion ✓']
        ], 1, '$1B ✓', 'sage'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 6.2: Godavari Case — Step 2 Maturity & SBLC + Step 3 LSF (1142.2 – 1225.3s) [N073e, HOLD 1155.58, N073f, N073g, HOLD 1186.24, N073h, N073i]
  scenes.push({
    chapter: 'Branch Case',
    kicker: 'Step 2',
    start: 1142.2,
    end: 1225.3,
    beats: [1160.82, 1175.58, 1198.24, 1215.84],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t >= 1155.4 && t < 1160.7)) {
        return {
          kicker: 'Step 2',
          html: UI.svgTwoPanel('neutral', 'Maturity?', '$120M · 2 Yr', 'Machinery?', 'Bank SBLC?', 'For Lender?', 'Allowed?'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Step 2 Solved',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', '2 Yr OK ✓', 'Mfg 1–3y', '≤ $150M Cap', 'SBLC NO ✗', 'Barred', 'All RBI Banks', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 1186.1 && t < 1198.1)) {
        return {
          kicker: 'Step 3 · LSF',
          html: UI.calcScene('LSF?', [
            ['Form ECB-2', '₹25 Crore'],
            ['Delay', '3 Months']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Exact Sum',
          html: UI.calcScene('Raw LSF', [
            ['25cr×0.025%×0.25', '₹15,625'],
            ['+ ₹7,500 Fixed', '₹23,125']
          ], 1, '₹23,125', 'sky'),
          strip: ''
        };
      }
      return {
        kicker: 'Round UP!',
        kickerColor: 'coral',
        html: UI.calcScene('Final LSF', [
          ['Raw Amount', '₹23,125'],
          ['Round UP ₹100', '₹23,200 ✓']
        ], 1, '₹23,200 ✓', 'sage'),
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // Scene 6.3: Past-Exam Round (5 Questions) (1225.3 – 1352.5s) [N073j..N073t]
  scenes.push({
    chapter: 'Exam Round',
    kicker: '5 Questions',
    start: 1225.3,
    end: 1352.5,
    beats: [1229.58, 1241.74, 1251.56, 1280.32, 1284.74, 1304.26, 1309.16, 1320.80, 1325.80, 1349.18],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Exam',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', '5 Qs', '2026 Law', 'Drill', 'Goal', 'Zero Traps', 'Check', '#e8b05c', '#78bce8'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 1 || (inHold && t >= 1238.4 && t < 1241.7)) {
        return {
          kicker: 'Q1',
          html: UI.calcScene('Pick It?', [
            ['Option', '$750M / FY'],
            ['New ECB Today?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q1 · NO ✓',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Pre-2026 ✗', '$750M / FY', 'Old Cap', '2026 Cap ✓', '$1B / 300%', 'Higher Limb', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 3 || (inHold && t >= 1274.9 && t < 1280.2)) {
        return {
          kicker: 'Q2',
          html: UI.svgShelf([
            { top: '1', mid: 'Non-Indiv', bot: 'Permitted', col: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'FATF', bot: 'Lender', col: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'WorkCap', bot: 'Allowed', col: '#62c79b', bg: '#173a2c' }
          ], -1),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q2 ✓',
          kickerColor: 'sage',
          html: UI.svgShelf([
            { top: '1', mid: 'TRUE ✓', bot: 'Non-Indiv', col: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'FALSE ✗', bot: 'Gone', col: '#e67a68', bg: '#3f201b' },
            { top: '3', mid: 'TRUE ✓', bot: 'WorkCap', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 5 || (inHold && t >= 1298.8 && t < 1304.2)) {
        return {
          kicker: 'Q3 · NOT Permitted?',
          html: UI.svgFourOptions([
            { top: 'A', val: 'Working Capital' },
            { top: 'B', val: 'Gen Corporate' },
            { top: 'C', val: 'Capex' },
            { top: 'D', val: 'NPA Rupee Loan' }
          ], -1),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Q3 · D ✗',
          kickerColor: 'coral',
          html: UI.svgFourOptions([
            { top: 'A ✓', val: 'WorkCap' },
            { top: 'B ✓', val: 'GenCorp' },
            { top: 'C ✓', val: 'Capex' },
            { top: 'D ✗', val: 'NPA Loan' }
          ], 3),
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 7 || (inHold && t >= 1317.4 && t < 1320.7)) {
        return {
          kicker: 'Q4',
          html: UI.calcScene('File ECB-2?', [
            ['June Activity', 'Zero Flow'],
            ['Nil Return?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: 'Q4 · NO ✓',
          kickerColor: 'sage',
          html: UI.calcScene('NO ✓', [
            ['Form ECB-2', 'Event-Based'],
            ['Nil Returns', 'None ✓']
          ], 1, 'NO ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 9 || (inHold && t >= 1343.8 && t < 1349.1)) {
        return {
          kicker: 'Q5',
          html: UI.svgShelf([
            { top: '1', mid: 'GDR', bot: 'FX', col: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'IDR', bot: 'USD', col: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'IDR', bot: 'India', col: '#62c79b', bg: '#173a2c' }
          ], -1),
          strip: ''
        };
      }
      return {
        kicker: 'Q5 · 1 & 3 ✓',
        kickerColor: 'sage',
        html: UI.svgShelf([
          { top: '1', mid: 'TRUE ✓', bot: 'GDR FX', col: '#62c79b', bg: '#173a2c' },
          { top: '2', mid: 'FALSE ✗', bot: 'INR Only', col: '#e67a68', bg: '#3f201b' },
          { top: '3', mid: 'TRUE ✓', bot: 'Domestic Dep', col: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 6.4: 3-Lane Recall Map & Homework (1352.5 – 1410.1s) [N073u, N074, N075, N076, N077]
  scenes.push({
    chapter: 'Close',
    kicker: 'Recall Map',
    start: 1352.5,
    end: 1410.1,
    beats: [1361.12, 1376.78, 1391.88, 1402.94],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1361.0)) return { kicker: '1 · ECB 2026?', html: UI.svgThreeNodes(0), strip: '' };
      if (s === 1 || (inHold && t >= 1372.4 && t < 1376.7)) return { kicker: '2 · ADR·GDR·IDR?', html: UI.svgThreeNodes(1), strip: '' };
      if (s === 2 || (inHold && t >= 1387.5 && t < 1391.8)) return { kicker: '3 · FCCB & RDB?', html: UI.svgThreeNodes(2), strip: '' };
      if (s === 3) return { kicker: 'Full Bridge', kickerColor: 'sage', html: UI.svgThreeNodes(3), strip: 'RULE', stripHi: 'sage' };
      return {
        kicker: 'Homework',
        kickerColor: 'amber',
        html: UI.calcScene('LSF?', [
          ['Form ECB-2', '₹32 Crore'],
          ['Delay', '9 Months']
        ], 1, '?', 'amber'),
        strip: 'HOMEWORK',
        stripHi: 'amber'
      };
    }
  });
})();
