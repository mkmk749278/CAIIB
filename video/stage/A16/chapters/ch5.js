/* A16 Chapter 5: TCS — Tax Collected at the Counter (664.33 – 918.99s) */
(function () {
  const UI = window.A16_UI;
  const scenes = window.A16_SCENES;

  // Scene 5.1: TCS Basics & Rate Chart (664.33 – 743.03s) [N046–N051a, HOLDs 670.23 & 739.72]
  scenes.push({
    chapter: '4 · TCS Rules',
    kicker: 'Tax Meter',
    start: 664.33,
    end: 743.03,
    beats: [673.49, 682.65, 690.85, 698.03, 706.61, 712.49, 731.39],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 674.0)) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: UI.svgLrsJar(0.7, 'Back?', 'Money Brought Back', 'Refills Jar?', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Tax Law',
          kickerColor: 'sky',
          html: UI.svgTaxMeter(0.0, '₹10L Free', 'IT Act', 's. 394', 'Apr 2026', '#78bce8'),
          strip: '',
          stripHi: 'sky'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Not a Loss',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Myth ✗', 'Fee Lost', 'Extra Cost', 'Reality ✓', 'Tax Credit', 'Advance Tax', '#e67a68', '#62c79b'),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Two Laws',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'FEMA', '$250k', 'Per FY', 'Tax', '₹10L', 'TCS Line', '#78bce8', '#e8b05c'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Running Total',
          kickerColor: 'sky',
          html: UI.svgTaxMeter(0.55, 'Add Up', 'From Apr 1', 'All LRS', '>₹10L', '#e8b05c'),
          strip: '',
          stripHi: 'sky'
        };
      }
      if (s === 5) {
        return {
          kicker: 'Study / Health',
          kickerColor: 'sage',
          html: UI.svgTaxMeter(0.65, '>₹10L', 'Edu/Med', '2%', 'Own', '#62c79b'),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 6) {
        return {
          kicker: 'TCS Chart',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Edu/Med', mid: '2%', bot: '>₹10L', color: '#62c79b', bg: '#173a2c' },
            { top: 'Other', mid: '20%', bot: '>₹10L', color: '#e67a68', bg: '#3f201b' },
            { top: 'Loan', mid: 'Nil', bot: 'Bank', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: '',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'LRS Only',
        kickerColor: 'sky',
        html: UI.svgTwoPanel('left', 'Indiv.', 'LRS TCS ✓', 'Applies', 'Cos.', 'No LRS ✗', 'Imports', '#62c79b', '#e67a68'),
        strip: '',
        stripHi: 'sky'
      };
    }
  });

  // Scene 5.2: Tour Packages, No PAN, Dated Traps, FX Quote (743.03 – 832.59s) [N052–N054]
  scenes.push({
    chapter: '4 · TCS Rules',
    kicker: 'Special Rules',
    start: 743.03,
    end: 832.59,
    beats: [750.13, 765.73, 773.77, 797.61, 813.91, 827.51],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Tour Package',
          kickerColor: 'amber',
          html: UI.svgTaxMeter(0.35, 'From ₹1', 'Tour', '2% Flat', 'Operator', '#e8b05c'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'No PAN Rate',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Rule', '2× or 5%', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Cap 20%', '2%→5% · 20%', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Higher of 2× or 5% (Cap 20%)',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'No Double Tax',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Operator', 'Collected ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Bank', 'No Repeat ✓', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Never Collected Twice',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Dated Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'FY25-26', '5% Edu', '>₹10L', 'Pre-Apr25', '₹7L', 'Loan 0.5%', '#e8b05c', '#e67a68'),
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 4) {
        return {
          kicker: 'From Apr 2026',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'FY25-26', '5%/20%', 'Tour', 'Apr 2026 ✓', '2% Flat', 'Edu 2%', '#e8b05c', '#62c79b'),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 5) {
        return {
          kicker: 'FX Trap',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Outflow', 'Sell Rate', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Step 1', 'USD × Sell → ₹', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Convert First, Then Compare ₹10L',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Exam Rule',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Year Named?', 'Use That Year', { hi: 'amber', valColor: 'amber' }) +
          UI.card('Not Named?', 'Today (FY26-27)', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // Scene 5.3: Three Live TCS Sums (832.59 – 890.71s) [N055–N061, HOLDs 839.73, 856.44, 873.96]
  scenes.push({
    chapter: '4 · TCS Rules',
    kicker: 'TCS Sums',
    start: 832.59,
    end: 890.71,
    beats: [844.09, 849.39, 862.75, 868.29, 880.31, 884.35],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 844.0)) {
        return {
          kicker: 'Sum 1',
          kickerColor: 'amber',
          html: UI.svgTaxMeter(0.50, '₹10L', 'Lakshmi', 'TCS?', '6+3+1L', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Sum 1 ✓',
          kickerColor: 'sage',
          html: UI.svgTaxMeter(0.50, '≤₹10L', 'TCS', 'Nil ✓', 'Zero', '#62c79b'),
          strip: '₹10L Does Not Exceed ₹10L',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 863.0)) {
        return {
          kicker: 'Sum 2',
          kickerColor: 'amber',
          html: UI.calcScene('TCS?', [
            ['Fees (Own)', '₹15,00,000'],
            ['Free Line', '−₹10,00,000']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Sum 2 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('TCS (2%)', [
            ['Excess', '₹5,00,000'],
            ['× 2% (Fees)', '₹10,000']
          ], 1, '₹10,000', 'sage'),
          strip: 'Only ₹5L Above Line',
          stripHi: 'sage'
        };
      }
      if (s === 4 || (inHold && t >= 873.0)) {
        return {
          kicker: 'Sum 3',
          kickerColor: 'amber',
          html: UI.calcScene('TCS?', [
            ['Gift (Own)', '₹15,00,000'],
            ['Free Line', '−₹10,00,000']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Sum 3 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('TCS (20%)', [
            ['Excess', '₹5,00,000'],
            ['× 20% (Gift)', '₹1,00,000']
          ], 1, '₹1,00,000', 'sage'),
          strip: 'Gift Rate = 20%',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Watch Out',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('right', 'Slip ✗', '₹3L', '20%×15L', 'Right ✓', '₹1L', 'First 10L Free', '#e67a68', '#62c79b'),
        strip: '',
        stripHi: 'coral'
      };
    }
  });

  // Scene 5.4: Chapter 4 Quick Checks (890.71 – 918.99s) [N062–N063, HOLDs 896.91 & 907.19]
  scenes.push({
    chapter: '4 · TCS Rules',
    kicker: 'Check',
    start: 890.71,
    end: 918.99,
    beats: [899.91, 902.5, 910.45, 914.5],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 900.0)) {
        return {
          kicker: 'Check 1',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Fees', 'Bank Edu Loan', { hi: 'sky' }) +
            UI.card('TCS?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Fees', 'Bank Edu Loan', { hi: 'sky' }) +
            UI.card('TCS', 'Nil ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 906.0)) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('₹10L Line', '= LRS Limit?', { hi: 'coral' }) +
            UI.card('Same?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Two Laws ✓',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Tax', '₹10L', 'Credit', 'FEMA', '$250k', 'LRS', '#62c79b', '#78bce8'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });
})();
