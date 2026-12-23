/* A19 Chapter 4: Reporting, Late Fees (LSF), Parking & Equity Conversion (529.2 – 780.0s) */
(function () {
  const UI = window.A19_UI;
  const scenes = window.A19_SCENES;

  // Scene 4.1: Recall & Form ECB-1 -> LRN Flow (529.2 – 575.9s) [N035, HOLD 539.93, N036, N037, N038]
  scenes.push({
    chapter: 'Reporting & LSF',
    kicker: 'Warm-up',
    start: 529.2,
    end: 575.9,
    beats: [543.09, 547.0, 553.92, 563.42],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t >= 539.8 && t < 543.0)) {
        return {
          kicker: 'Recall',
          html: UI.calcScene('Cap?', [
            ['Mfg ECB', '1–3 Years'],
            ['Outstanding Cap', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Verified',
          kickerColor: 'sage',
          html: UI.calcScene('Mfg Cap', [
            ['1–3y Mfg ECB', '$150 Million'],
            ['Basis', 'Outstanding ✓']
          ], 1, '$150M ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'LRN',
          html: UI.svgThreeParty([
            { top: 'Borrower', mid: 'ECB-1', bot: 'Files', color: '#78bce8', bg: '#173347' },
            { top: 'AD Bank', mid: 'Forwards', bot: 'Desk', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'RBI', mid: 'LRN', bot: 'Issues', color: '#62c79b', bg: '#173a2c' }
          ], 2),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'LRN Rule',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'No LRN', 'No Draw ✗', 'Barred', 'Unused', 'Cancel', 'AD Bank', '#e67a68', '#78bce8'),
          strip: 'RULE',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Post-LRN',
        html: UI.svgTwoPanel('both', 'Changes', 'Rev ECB-1', '7 Days', 'Switch AD', 'NOC', 'Consent', '#e8b05c', '#78bce8'),
        strip: ''
      };
    }
  });

  // Scene 4.2: Event-Based Form ECB-2 & Untraceable Borrowers (575.9 – 612.4s) [N039, N040, N041]
  scenes.push({
    chapter: 'Reporting & LSF',
    kicker: 'Form ECB-2',
    start: 575.9,
    end: 612.4,
    beats: [587.06, 597.50],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'ECB-2',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Old ✗', 'Monthly', 'Gone', 'New ✓', 'Event', 'Flow Only', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 1) {
        return {
          kicker: '7d Window',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Event', mid: 'Flow', bot: 'Draw', color: '#78bce8', bg: '#173347' },
            { top: 'Borrower', mid: '7d', bot: 'Month-End', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'AD', mid: '7d', bot: 'RBI', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: '',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Untraceable',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', 'Trigger', '4 Quarters', 'Missed', 'Report', 'RBI+ED', 'Action', '#e67a68', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 4.3: Late Submission Fee (LSF) & Worked Sum (612.4 – 676.8s) [N042, N043, N044, N045, N045a, N046]
  scenes.push({
    chapter: 'Reporting & LSF',
    kicker: 'LSF Formula',
    start: 612.4,
    end: 676.8,
    beats: [622.36, 632.12, 642.14, 649.70, 666.56],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: '1 Apr 2026',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Form ECB-1', '₹7,500 Flat', 'Delayed', 'Revised ECB-1', '₹7,500 Flat', 'Delayed', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Form ECB-2 LSF',
          kickerColor: 'amber',
          html: UI.calcScene('Each Return', [
            ['Fixed', '₹7,500'],
            ['Variable', '0.025% × A × n']
          ], 1, '₹7.5k + Var', 'amber'),
          strip: 'FORMULA',
          stripHi: 'amber'
        };
      }
      if (s === 2) {
        return {
          kicker: 'LSF Rules',
          html: UI.svgShelf([
            { top: 'Cap', mid: '100% A', bot: 'Max', col: '#78bce8', bg: '#173347' },
            { top: 'Round', mid: 'UP', bot: '₹100', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'Pay', mid: '30 Days', bot: 'NEFT', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'LSF Example',
          html: UI.calcScene('Inputs', [
            ['Amount A', '₹16 Crore'],
            ['Delay n', '6m = 0.50 yr']
          ], 1, 'n = 0.50', 'sky'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Variable Part',
          html: UI.calcScene('Variable', [
            ['0.025% = ×0.00025', '₹2,500 / cr / yr'],
            ['16cr × 0.00025 × 0.5', '₹20,000']
          ], 1, '₹20,000', 'sky'),
          strip: ''
        };
      }
      return {
        kicker: 'Total LSF',
        kickerColor: 'sage',
        html: UI.calcScene('Total LSF', [
          ['Variable + Fixed', '₹20,000 + ₹7,500'],
          ['Multiple of 100', '₹27,500 ✓']
        ], 1, '₹27,500 ✓', 'sage'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 4.4: Parking, Hedging Removal & Equity Conversion (676.8 – 748.3s) [N047, N047a, N048, N049, N050]
  scenes.push({
    chapter: 'Ops & Equity',
    kicker: 'Parking',
    start: 676.8,
    end: 748.3,
    beats: [687.89, 709.45, 722.77, 738.43],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Parking',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'INR', 'AD FD', 'Month-End', 'FCY', 'Abroad', '1 Year', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Exam',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Drawn', mid: 'June', bot: 'Use Dec', color: '#78bce8', bg: '#173347' },
            { top: 'Park', mid: 'Unencumbered', bot: 'FD/Debt', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Cap', mid: '1 Year', bot: 'Max', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Hedge',
          html: UI.svgTwoPanel('left', '70% ✗', 'REMOVED', 'Gone', 'Security ✓', 'Assets', 'NOC', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Equity',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'ECB→Eq', 'NDI Rules', 'OK', 'MAMP', 'EXEMPT ✓', 'Free', '#78bce8', '#62c79b'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'FX Rate',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Agmt Date', 'Prevailing', 'Rate', 'Or Rate', 'Lower', 'Liability', '#e8b05c', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 4.5: Paperwork Check (748.3 – 780.0s) [N051, HOLD 759.57, N052]
  scenes.push({
    chapter: 'Ops & Equity',
    kicker: 'Check',
    start: 748.3,
    end: 780.0,
    beats: [764.95, 773.0],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t >= 759.4 && t < 764.8)) {
        return {
          kicker: 'Check',
          html: UI.svgTwoPanel('neutral', '1·ECB-2?', 'Days?', 'Month-End', '2·Equity?', 'MAMP?', 'Blocks?'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Answers',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', '1·7 Days', 'Calendar ✓', 'Event', '2·NO ✓', 'Exempt', 'NDI', '#62c79b', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Draw', 'LRN First ✓', 'ECB-1', 'ECB-2', '7 Days ✓', 'Event', '#e8b05c', '#62c79b'),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });
})();
