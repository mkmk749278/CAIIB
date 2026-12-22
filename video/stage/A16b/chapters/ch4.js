/* A16b Chapter 4: Reporting, Companies & Apps (484.32 – 660.54s) */
(function () {
  const UI = window.A16b_UI;
  const scenes = window.A16b_SCENES;

  // 4.1 Recall + Daily CIMS Reporting (484.32 – 561.22s) [N045-N048, HOLDs 490.81 & 501.15]
  scenes.push({
    chapter: 'Reporting',
    kicker: 'Recall',
    start: 484.32,
    end: 561.22,
    beats: [494.06, 496.5, 505.40, 514.62, 526.0, 537.98, 552.94],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 495)) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('NRI Loan', 'Min Period?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Answer', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || s === 2 || inHold) {
        return {
          kicker: 'Puzzle',
          kickerColor: 'amber',
          html: UI.svgThreeParty('Bank A', 'RBI', 'Bank B', 'FX', '?'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Daily Reporting',
          kickerColor: 'sage',
          html: UI.svgThreeParty('Bank A', 'CIMS', 'Bank B', 'Daily', 'Nil'),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 4 || s === 5) {
        return {
          kicker: 'CIMS Platform',
          kickerColor: 'sky',
          html: `<div class="row-2">` +
            UI.card('System', 'RBI CIMS', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('From', '1 Jan 2026', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Daily Return Code',
          stripHi: 'sky'
        };
      }
      if (s === 6) {
        return {
          kicker: 'Updated',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Monthly', 'Ended 2024', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Today', 'Daily CIMS', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Why Daily?',
        kickerColor: 'amber',
        html: UI.svgLrsJar(0.8, '1 PAN', 'Across All Banks', '1 Shared Jar'),
        strip: '',
        stripHi: 'amber'
      };
    }
  });

  // 4.2 Outside LRS: Employer, Companies, Apps & Cat-II (561.22 – 628.94s) [N050-N055a, HOLD 568.51]
  scenes.push({
    chapter: 'Outside LRS',
    kicker: 'Boston Trip',
    start: 561.22,
    end: 628.94,
    beats: [571.76, 578.84, 588.68, 596.68, 603.52, 611.44, 618.98],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: inHold ? '' : 'Boston',
          kickerColor: 'amber',
          html: inHold ? (`<div class="row-2">` + UI.card('Boston', 'Employer Pays', { hi: 'sky' }) + UI.card('Whose Jar?', '?', { big: true, hi: 'amber', valColor: 'amber' }) + `</div>`) : UI.svgForexCounter(1, 'Boston', 'Firm', { lTop: 'Work', lMid: 'Employee', lBot: 'Resident', mBot: 'Bank', rMid: 'Employer', rBot: 'Pays' }),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Nobody’s Jar ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Business Trip', 'Employer Paid', { hi: 'sky' }) +
            UI.card('LRS Limit', 'Outside · No Cap', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Non-Individuals',
          html: `<div class="row-2">` +
            UI.card('Companies / Trusts', 'No LRS', { hi: 'coral', valColor: 'coral' }) +
            UI.card('LRS-Type Uses', '$250k Cap', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Separate Rules'
        };
      }
      if (s === 3 || s === 4) {
        return {
          kicker: 'Donations Cap',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('3-Yr FX Earnings', '1%', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Or Cap', '$5 Million', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Lower',
          stripHi: 'amber'
        };
      }
      if (s === 5) {
        return {
          kicker: 'FX Apps',
          kickerColor: 'sky',
          html: `<div class="row-2">` +
            UI.card('May 2026', 'Bank + App', { hi: 'sky', valColor: 'sky' }) +
            UI.card('RBI OK', 'Not Needed', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Bank Liability',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Responsible', 'Bank Stays Liable', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Money Flow', 'Never via App', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Cat-II',
        html: `<div class="row-2">` +
          UI.card('Cat-II', 'Smaller Licence', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Scope', 'Non-Trade', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 4.3 Reporting Tested (628.94 – 660.54s) [N056, HOLD 634.51, N057, HOLD 648.29, N058]
  scenes.push({
    chapter: 'Reporting',
    kicker: 'Check',
    start: 628.94,
    end: 660.54,
    beats: [637.73, 641.5, 652.52],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 638)) {
        return {
          kicker: 'Check 1',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('LRS Report', 'When Filed?', { hi: 'sky' }) +
            UI.card('Timing', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Timing', 'Next Work Day', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Zero Deals', 'Nil Report', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Daily on CIMS ✓',
          stripHi: 'sage'
        };
      }
      if (s === 2 || inHold) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: UI.calcScene('Bank B Can Send?', [
            ['Bank A', '$200k'],
            ['Jar', '$250k']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Check 2 ✓',
        kickerColor: 'sage',
        html: UI.calcScene('Bank B Left', [
          ['Jar', '$250k'],
          ['Bank A', '−$200k']
        ], 1, '$50,000', 'sage'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });
})();
