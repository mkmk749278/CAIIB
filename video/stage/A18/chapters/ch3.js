/* A18 Chapter 3: Door 2 — Income-tax Act, 2025 (242.6 – 520.3s) */
(function () {
  const UI = window.A18_UI;
  const scenes = window.A18_SCENES;

  // Scene 3.1: Warm-up, Tax Year s. 3(1) & Basic Tests s. 6(2) (242.6 – 309.7s) [N021..N024b, HOLD 251.78]
  scenes.push({
    chapter: 'Door 2 · IT 2025',
    kicker: 'Warm-up',
    start: 242.6,
    end: 309.7,
    beats: [255.07, 267.57, 279.37, 288.73, 299.03],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 255.0)) {
        return {
          kicker: 'Onus?',
          html: UI.calcScene('Who Proves?', [
            ['FEMA', 'Onus'],
            ['Who?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Tax Year',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Individual ✓', 'IT Act 2025', 'From 1 Apr 2026', 's. 3(1)', 'Tax Year', 'Replaces PY', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Physical Days',
          html: UI.svgTwoPanel('right', 'No Intention', 'IT Ignores', 'Intent', 's. 6(2)', 'Current Year', 'Physical Days', '#8d99a6', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Basic Tests',
          html: UI.svgTwoPanel('both', 'Test A', '≥ 182 Days', 'Current TY', 'Test B', '60d + 365d', 'In 4 Prior TYs', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'OR Rule',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'A OR B', 'Either✓', 'Resident', 'Trap', 'Not Both', 'A+B ✗', '#62c79b', '#e67a68'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Compare',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'FEMA', '>182d', 'Prior FY', 'IT2025', '≥182d', 'This TY', '#78bce8', '#e8b05c'),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });

  // Scene 3.2: Exceptions s. 6(3)–6(5) & Deemed Resident s. 6(7)–6(8) (309.7 – 391.4s) [N025..N029, HOLD 388.25]
  scenes.push({
    chapter: 'Door 2 · IT 2025',
    kicker: 'Exceptions',
    start: 309.7,
    end: 391.4,
    beats: [320.23, 331.31, 340.53, 351.29, 364.07, 376.46],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 's. 6(3)',
          html: UI.svgTwoPanel('left', 'Drops 60d', 'Citizen Leaving', 'Job / Ship Crew', 'Only Test', '182 Days', 's. 6(3)', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 's. 6(4) & 6(5)',
          html: UI.svgTwoPanel('left', 's. 6(4)', 'Citizen / PIO', 'Visiting India', 'Wait', 's. 6(5)', 'High-Income Twist', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '120-Day Rule',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('right', 'Non-Foreign', '> ₹15 Lakh', 'Visitor Income', 's. 6(5)', '120d + 365d', 'Replaces 60d', '#e8b05c', '#62c79b'),
          strip: 'RULE',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Deemed',
          kickerColor: 'amber',
          html: UI.svgShelf([
            { top: 's.6(7)', mid: 'Citizen', bot: 'Indian', col: '#78bce8', bg: '#173347' },
            { top: 'Income', mid: '>₹15L', bot: 'Indian', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'Abroad', mid: 'NoTax', bot: 'Exempt', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 4) {
        return {
          kicker: 's. 6(8) Carve-Out',
          html: UI.svgTwoPanel('both', 's. 6(8)', 'Normal Resident', 'Not Deemed', 'Jun 2025', 'Asked Often', 'Check First', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Split',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Add', 'Rent+Biz', 'vs ₹15L', 'Skip', 'Foreign', 'Salary', '#62c79b', '#e67a68'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Zero Days',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('right', 'Old 1961 ✗', 'Never Cite', 'Repealed', 'IT Act 2025 ✓', '6(2)·6(5)', '6(7)·6(13)', '#e67a68', '#62c79b'),
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // Scene 3.3: RNOR s. 6(13), Tax Scope s. 5 & Vikram's Day Count (391.4 – 473.1s) [N030..N035]
  scenes.push({
    chapter: 'Door 2 · IT 2025',
    kicker: 'RNOR s. 6(13)',
    start: 391.4,
    end: 473.1,
    beats: [403.43, 415.69, 433.57, 442.69, 451.17, 461.67],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'RNOR Ways 1–2',
          html: UI.svgTwoPanel('both', 'Way 1', 'NR 9 / 10 Yrs', 'Prior Years', 'Way 2', '≤ 729 Days', 'In 7 Prior Yrs', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'RNOR Ways 3–4',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Way 3 · s. 6(5)', '120–181 Days', '> ₹15L Visitor', 'Way 4 · s. 6(7)', 'Deemed Res.', 'Auto RNOR ✓', '#e8b05c', '#62c79b'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'MYTH', '>182d Out', 'False', 'Exam', 'Dec24', 'Jun25', '#e67a68', '#e8b05c'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Tax Scope s. 5',
          html: UI.svgTwoPanel('both', 'ROR', 'Global Income', 'Taxed Fully', 'NR', 'Indian Only', 'Foreign Free', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Scope',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'RNOR', 'Indian', '+CtrlBiz', 'Foreign', 'Free✓', 'Untaxed', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Vikram Days',
          html: UI.calcScene('Total Days', [
            ['Nov–Jan', '30 + 31 + 31'],
            ['Feb–Mar', '28 + 31']
          ], 1, '151 Days', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Two Verdicts!',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Door 1 · FEMA', 'Resident ✓', '1 Nov Intent', 'Door 2 · IT 2025', 'Non-Resident', '151d & 120d', '#78bce8', '#62c79b'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 3.4: Door 2 Tested & Anchor (473.1 – 520.3s) [N036..N039, HOLDs 480.36, 490.33, 502.40]
  scenes.push({
    chapter: 'Door 2 · IT 2025',
    kicker: 'Door 2 Drill',
    start: 473.1,
    end: 520.3,
    beats: [483.67, 486.0, 493.55, 496.5, 505.61, 512.0],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 483.6)) {
        return {
          kicker: 'Q1 · Section?',
          html: UI.calcScene('IT Act 2025', [
            ['Topic', 'Deemed Resident'],
            ['New Section', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 's. 6(7)',
          kickerColor: 'sage',
          html: UI.calcScene('Q1 Answer', [
            ['Deemed Resident', 'IT Act 2025'],
            ['Section', 's. 6(7) ✓']
          ], 1, 's. 6(7)', 'sage'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 490.3 && t < 493.5)) {
        return {
          kicker: 'Q2 · Limit?',
          html: UI.calcScene('Threshold?', [
            ['Deemed Resident', 'Indian Income'],
            ['Trigger', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '> ₹15 Lakh',
          kickerColor: 'sage',
          html: UI.calcScene('Q2 Answer', [
            ['Indian Income', 'Trigger'],
            ['Above', '> ₹15 Lakh ✓']
          ], 1, '> ₹15L', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 502.4 && t < 505.6)) {
        return {
          kicker: 'Q3 · Global?',
          html: UI.calcScene('ROR Tax?', [
            ['Deemed Resident', 'Global Income?'],
            ['Taxed as ROR?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Auto RNOR',
          kickerColor: 'sage',
          html: UI.calcScene('Q3 Answer', [
            ['Deemed Resident', 'Auto RNOR'],
            ['Section', 's. 6(13)(c) ✓']
          ], 1, 'NO · RNOR', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'IT2025', 'Days', 'This TY', 'RNOR', '6(7)+6(5)', 's.6(13)', '#78bce8', '#e8b05c'),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });
})();
