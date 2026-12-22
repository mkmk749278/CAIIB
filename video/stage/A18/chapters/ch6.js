/* A18 Chapter 6: Two Exam Cases, Past-Exam Round & Close (920.9 – 1439.5s) */
(function () {
  const UI = window.A18_UI;
  const scenes = window.A18_SCENES;

  // Scene 6.1: Case 1 — Vikram 5-Mark Exam Case (920.9 – 1074.0s) [N061..N072]
  scenes.push({
    chapter: 'Case 1 · Vikram',
    kicker: 'Warm-up',
    start: 920.9,
    end: 1074.0,
    beats: [932.40, 948.52, 961.52, 971.36, 987.24, 999.92, 1013.60, 1026.30, 1041.26, 1051.84, 1065.24],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 932.3)) {
        return {
          kicker: 'NRE Credit?',
          html: UI.calcScene('Allowed?', [
            ['Housing Loan', 'Proceeds'],
            ['Credit to NRE?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Profile',
          html: UI.svgShelf([
            { top: 'Return', mid: '1 Nov', bot: '6 Yrs Out', col: '#78bce8', bg: '#173347' },
            { top: 'Days', mid: '151d', bot: '120d/4y', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'India', mid: '₹20L', bot: 'Consult', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 956.0 && t < 961.4)) {
        return {
          kicker: 'Q1 · FEMA?',
          html: UI.calcScene('1 Nov 2026', [
            ['FEMA Status', '?'],
            ['NRE Account', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'FEMA Resident',
          kickerColor: 'sage',
          html: UI.calcScene('Q1 Answer', [
            ['s. 2(v)(i)(B)', 'Resident Day 1'],
            ['NRE Account', 'Res. Rupee / RFC']
          ], 1, 'Day 1 ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 981.8 && t < 987.1)) {
        return {
          kicker: 'Q2 · IT Status?',
          html: UI.calcScene('TY 2026–27', [
            ['151d + 120d', 'Pays UK Tax'],
            ['IT Status?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'NR',
          kickerColor: 'sage',
          html: UI.calcScene('Q2 Answer', [
            ['<182d & <365d', 'UK Tax Liable'],
            ['Deemed Res?', 'No → NR ✓']
          ], 1, 'NR', 'sage'),
          strip: ''
        };
      }
      if (s === 6 || (inHold && t >= 1009.3 && t < 1013.5)) {
        return {
          kicker: 'Q3 · Dubai?',
          html: UI.calcScene('Tax-Free Dubai', [
            ['0 Days India', '₹20L Indian Inc.'],
            ['IT Status?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Deemed → RNOR',
          kickerColor: 'sage',
          html: UI.calcScene('Q3 Answer', [
            ['s. 6(7)', 'Deemed Resident'],
            ['s. 6(13)(c)', 'RNOR (Dubai Free)']
          ], 1, 'RNOR ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 8 || (inHold && t >= 1036.0 && t < 1041.2)) {
        return {
          kicker: 'Q4 · 3rd Party?',
          html: UI.calcScene('FCNR(B) Pledge', [
            ['Brother Loan', 'Pune Factory'],
            ['Branch Rules?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 9) {
        return {
          kicker: 'Rules',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Bars', 'No FX/Repat', 'No Break', 'Rate', 'MCLR/EBLR', '3rd-Party', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 10 || (inHold && t >= 1060.9 && t < 1065.1)) {
        return {
          kicker: 'Q5 · Rent EMI?',
          html: UI.calcScene('₹80L Flat', [
            ['Rented Out', 'EMI From Rent?'],
            ['Max Loan?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'YES · ₹60L Max',
        kickerColor: 'sage',
        html: UI.calcScene('Q5 Answer', [
          ['Flat Rent', 'Permitted ✓'],
          ['75% LTV', '₹60L Max Loan']
        ], 1, 'YES · ₹60L', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 6.2: Case 2 — Mrs Farida & Rahul 4-Step Numerical (1074.0 – 1262.4s) [N072a..N072j]
  scenes.push({
    chapter: 'Case 2 · Farida',
    kicker: 'Worked Case',
    start: 1074.0,
    end: 1262.4,
    beats: [1080.42, 1098.66, 1115.84, 1133.34, 1167.90, 1194.34, 1220.50, 1238.88, 1254.96],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Case 2',
          html: UI.svgTwoPanel('both', 'Today Style', 'Work Out Sums', 'Yourself', '4 Steps', 'Income · Days', 'LTV · Sale', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Farida',
          html: UI.svgShelf([
            { top: 'Dubai', mid: '0d·NoTax', bot: 'Citizen', col: '#78bce8', bg: '#173347' },
            { top: 'India', mid: '9.5+11.5L', bot: 'Rent+Biz', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'Abroad', mid: '₹45L', bot: 'Salary', col: '#8d99a6', bg: '#18252b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 1105.5 && t < 1115.7)) {
        return {
          kicker: 'Step 1 · Sum?',
          html: UI.calcScene('Farida Status?', [
            ['Indian Income', '9.5L + 11.5L?'],
            ['Status & Tax', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '₹21L · RNOR',
          kickerColor: 'sage',
          html: UI.calcScene('Step 1 Solved', [
            ['Indian Inc.', '₹21L (> ₹15L)'],
            ['s. 6(7) RNOR', 'Dubai ₹45L Free']
          ], 1, '₹21L · RNOR', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 1157.5 && t < 1167.8)) {
        return {
          kicker: 'Step 2 · Rahul',
          html: UI.calcScene('Total Days?', [
            ['This TY', '45 + 50 + 40'],
            ['4 Prior Yrs', '95+110+85+105']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '135d · 395d',
          kickerColor: 'sage',
          html: UI.calcScene('Step 2 Solved', [
            ['135d & 395d', '₹17.5L (> ₹15L)'],
            ['s. 6(5) <182d', 'Resident · RNOR']
          ], 1, 'RNOR ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 6 || (inHold && t >= 1210.2 && t < 1220.4)) {
        return {
          kicker: 'Step 3 · Flat',
          html: UI.calcScene('Loan / Cash?', [
            ['Bengaluru Flat', '₹68L (80% LTV)'],
            ['Stamp + Reg', '₹4.76L Excl.']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: '₹54.4L / ₹18.36L',
          kickerColor: 'sage',
          html: UI.calcScene('Step 3 Solved', [
            ['Loan / Margin', '₹54.4L / ₹13.6L'],
            ['+ ₹4.76L Stamp', '₹18.36L Cash']
          ], 1, '₹18.36L', 'sage'),
          strip: ''
        };
      }
      if (s === 8 || (inHold && t >= 1249.8 && t < 1254.9)) {
        return {
          kicker: 'Step 4',
          html: UI.calcScene('NRE Flat Sale', [
            ['Flat', 'NRE Paid'],
            ['Lock-In?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('Step 4 Solved', [
          ['Repat', 'FX Paid'],
          ['2 Homes', 'No Lock✓']
        ], 1, 'YES ✓', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 6.3: Opening Verdict & Past-Exam Round of 4 (1262.4 – 1378.4s) [N073..N073i]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Verdict & 4 Qs',
    start: 1262.4,
    end: 1378.4,
    beats: [1272.24, 1276.13, 1288.48, 1294.24, 1304.82, 1311.92, 1333.64, 1342.69, 1366.72],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Verdict',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'FEMA', 'Resident✓', 'Convert NRE', 'IT2025', 'Not Auto', 'Days', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '4 Qs',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Exam', '4 Qs', 'Recall', 'Topics', 'FEMA/RNOR', 'Loans', '#e8b05c', '#78bce8'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 2 || (inHold && t >= 1285.2 && t < 1288.4)) {
        return {
          kicker: 'Q1 · Student?',
          html: UI.calcScene('FEMA Day 1?', [
            ['Priya · Toronto', '1-Yr Diploma'],
            ['Departure Day', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'NR',
          kickerColor: 'sage',
          html: UI.calcScene('Q1 Answer', [
            ['Student', 'Abroad'],
            ['FEMA', 'NR Day1✓']
          ], 1, 'NR Day 1', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 1301.5 && t < 1304.7)) {
        return {
          kicker: 'Q2 · Chennai?',
          html: UI.calcScene('FEMA Resident?', [
            ['Dubai → Chennai', 'Permanent Job'],
            ['From When?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Day 1',
          kickerColor: 'sage',
          html: UI.calcScene('Q2 Answer', [
            ['Job Return', 'Intent'],
            ['FEMA', 'Res Day1✓']
          ], 1, 'Day 1 ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 6 || (inHold && t >= 1328.3 && t < 1333.5)) {
        return {
          kicker: 'Q3 · Rohan?',
          html: UI.calcScene('ROR / RNOR?', [
            ['195d This TY', '9/10 Yrs NR'],
            ['780d / 7 Yrs', 'Status?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'RNOR',
          kickerColor: 'sage',
          html: UI.calcScene('Q3 Answer', [
            ['9/10 NR✓', 'OR Rule'],
            ['780d', 'RNOR✓']
          ], 1, 'RNOR ✓', 'sage'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 8 || (inHold && t >= 1361.5 && t < 1366.6)) {
        return {
          kicker: 'Q4?',
          html: UI.svgShelf([
            { top: '1', mid: 'FCNR', bot: 'NoCap?', col: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'Abroad', bot: 'NRO?', col: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'Home', bot: 'ToNRE?', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Only 1',
        kickerColor: 'sage',
        html: UI.svgShelf([
          { top: '1', mid: 'TRUE✓', bot: 'NoCap', col: '#62c79b', bg: '#173a2c' },
          { top: '2', mid: 'FALSE✗', bot: 'NoNRO', col: '#e67a68', bg: '#3f201b' },
          { top: '3', mid: 'FALSE✗', bot: 'NoNRE', col: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 6.4: 3-Node Recall Map & Homework (1378.4 – 1439.5s) [N077..N080]
  scenes.push({
    chapter: 'Close',
    kicker: 'Recall Map',
    start: 1378.4,
    end: 1439.5,
    beats: [1387.06, 1405.54, 1424.08, 1430.20, 1437.30],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1387.0)) return { kicker: '1 · Residency?', html: UI.svgThreeNodes(0), strip: '' };
      if (s === 1 || (inHold && t >= 1401.2 && t < 1405.4)) return { kicker: '2 · NRI Loans?', html: UI.svgThreeNodes(1), strip: '' };
      if (s === 2 || (inHold && t >= 1419.8 && t < 1424.0)) return { kicker: '3 · Property?', html: UI.svgThreeNodes(2), strip: '' };
      if (s === 3) return { kicker: 'Full Map', kickerColor: 'sage', html: UI.svgThreeNodes(3), strip: 'RULE', stripHi: 'sage' };
      return {
        kicker: 'Homework',
        kickerColor: 'amber',
        html: UI.calcScene('Max Loan?', [
          ['Flat Cost', '₹28 Lakh'],
          ['90% LTV Slab', 'Loan · Margin?']
        ], 1, '?', 'amber'),
        strip: 'NEXT'
      };
    }
  });
})();
