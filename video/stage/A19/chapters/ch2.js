/* A19 Chapter 2: ECB 2026 Overhaul — Borrowers, Lenders & Limit Sums (98.3 – 347.0s) */
(function () {
  const UI = window.A19_UI;
  const scenes = window.A19_SCENES;

  // Scene 2.1: Feb 2026 Overhaul & Booth 1 Eligible Borrowers (98.3 – 160.2s) [N009, N010, HOLD 121.52, N011, N011a, N012]
  scenes.push({
    chapter: 'ECB 2026',
    kicker: 'Overhaul',
    start: 98.3,
    end: 160.2,
    beats: [109.18, 118.0, 124.77, 135.68, 149.36],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: '16 Feb 2026',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Effective', '16 Feb 2026', 'Schedule I', 'Consolidated', 'ECB Rules', 'New Framework', '#e8b05c', '#78bce8'),
          strip: 'RULE',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Old LRNs',
          html: UI.svgTwoPanel('both', 'Pre-Feb 2026', 'Old Rules', 'Existing LRN', 'Exception', 'Reporting', 'New Rules', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 121.3 && t < 124.7)) {
        return {
          kicker: 'Booth 1',
          html: UI.calcScene('Eligible?', [
            ['Booth 1', 'Borrowers'],
            ['Who Qualifies?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Eligible',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Non-Individual', 'Central/State Act', 'Act Permits', 'Deccan', 'Qualifies ✓', 'Eligible', '#78bce8', '#62c79b'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Old List',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Old', 'FDI·Port·Startup', 'Gone', '2026', 'Wider', 'Open', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Special Cases',
        html: UI.svgTwoPanel('both', 'Insolvency', 'Plan Permits', 'Allowed ✓', 'Pending FEMA', 'Disclose ECB-1', 'Not Barred', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 2.2: Booth 2 Recognised Lenders (160.2 – 185.5s) [N013, N014]
  scenes.push({
    chapter: 'ECB 2026',
    kicker: 'Booth 2 · Lenders',
    start: 160.2,
    end: 185.5,
    beats: [172.20, 178.0],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Old Rule',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Old Notes', 'FATF / IOSCO', 'Country Rule', 'Status', 'Wait...', 'Check 2026', '#e67a68', '#78bce8'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Gone!',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'FATF / IOSCO', 'REMOVED ✗', 'Not Needed', '2026 Rule', '3 Lenders', 'Open Scope', '#e67a68', '#62c79b'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      return {
        kicker: '3 Lenders',
        kickerColor: 'sage',
        html: UI.svgShelf([
          { top: '1', mid: 'Any PROI', bot: 'Non-Resident', col: '#78bce8', bg: '#173347' },
          { top: '2', mid: 'Overseas', bot: 'RBI Branches', col: '#e8b05c', bg: '#3b2d17' },
          { top: '3', mid: 'IFSC', bot: 'Institutions', col: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });

  // Scene 2.3: Booth 3 Borrowing Limit & Old Traps (185.5 – 259.0s) [N015, N016, N016a, N017, N017a]
  scenes.push({
    chapter: 'ECB 2026',
    kicker: 'Booth 3 · Limit',
    start: 185.5,
    end: 259.0,
    beats: [196.66, 207.90, 227.12, 237.18],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Higher Of',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Limb A', '$1 Billion', 'Outstanding', 'Limb B', '300% Net Worth', 'Total Debt', '#78bce8', '#e8b05c'),
          strip: 'HIGHER OF',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Total Debt',
          html: UI.svgTwoPanel('both', '300% Base', 'Ext + Domestic', 'Standalone', 'Fin-Sector', 'Exempt ✓', 'Regulated', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Bank Limit',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Bank Overseas', '100% Tier 1', 'Or $10M', 'Tier 2', 'Distractor ✗', 'Ignore It', '#62c79b', '#e67a68'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Old Caps Gone',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Removed ✗', '$750M / FY', '7:1 Ratio', '2026 Cap', '$1B or 300%', 'Higher Limb', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Exam Alert',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Old Papers', 'Jul 24 · Jun 26', '$750M · 7:1', 'Today', 'Apply 2026', '$1B / 300%', '#e67a68', '#62c79b'),
        strip: 'ASKED IN EXAM',
        stripHi: 'amber'
      };
    }
  });

  // Scene 2.4: Worked Limit Sum 1 (259.0 – 307.7s) [N018, HOLD 273.52, N019, N020]
  scenes.push({
    chapter: 'ECB 2026',
    kicker: 'Limit Sum 1',
    start: 259.0,
    end: 307.7,
    beats: [265.0, 283.84, 291.5, 297.88],
    render: (t, s, inHold) => {
      if (s < 2 || (inHold && t >= 273.3 && t < 283.7)) {
        return {
          kicker: 'Work It Out',
          html: UI.calcScene('Max ECB?', [
            ['Net Worth', '$450M'],
            ['Domestic Loans', '$250M']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '300% Cap',
          html: UI.calcScene('Total Debt', [
            ['450 × 3', '$1,350M'],
            ['Less Domestic', '− $250M']
          ], 0, '$1,350M', 'sky'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Limb B',
          html: UI.calcScene('Limb B', [
            ['1350 − 250', '$1,100M'],
            ['Limb A', '$1,000M']
          ], 0, '$1,100M', 'sky'),
          strip: ''
        };
      }
      return {
        kicker: 'Higher Limb',
        kickerColor: 'sage',
        html: UI.calcScene('Max ECB', [
          ['Limb A vs B', '$1,000M vs $1,100M'],
          ['Take Higher', '$1,100M ✓']
        ], 1, '$1,100M ✓', 'sage'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 2.5: Your Turn Limit Sum 2 (307.7 – 347.0s) [N021, HOLD 318.83, N022, N023]
  scenes.push({
    chapter: 'ECB 2026',
    kicker: 'Your Turn',
    start: 307.7,
    end: 347.0,
    beats: [313.0, 329.02, 334.5, 339.64],
    render: (t, s, inHold) => {
      if (s < 2 || (inHold && t >= 318.6 && t < 328.9)) {
        return {
          kicker: 'Your Turn',
          html: UI.calcScene('Max ECB?', [
            ['Net Worth', '$250M'],
            ['Domestic Loans', '$150M']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Limb B',
          html: UI.calcScene('Limb B', [
            ['250 × 3', '$750M'],
            ['750 − 150', '$600M']
          ], 1, '$600M', 'sky'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Higher Limb',
          kickerColor: 'sage',
          html: UI.calcScene('Max ECB', [
            ['$600M vs $1,000M', 'Take Higher'],
            ['Answer', '$1 Billion ✓']
          ], 1, '$1B ✓', 'sage'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Watch Trap',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', 'Wrong ✗', '$600M', 'Lower Limb', 'Correct ✓', '$1 Billion', 'Higher Limb', '#e67a68', '#62c79b'),
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });
})();
