/* A18 Chapter 4: NRI Loans — Deposits & Housing (520.3 – 773.0s) */
(function () {
  const UI = window.A18_UI;
  const scenes = window.A18_SCENES;

  // Scene 4.1: Deposit Loans & 5 Hard Rules (520.3 – 602.4s) [N040..N046, HOLD 528.36]
  scenes.push({
    chapter: 'NRI Loans',
    kicker: 'Deposit Loans',
    start: 520.3,
    end: 602.4,
    beats: [531.57, 543.15, 549.49, 558.41, 567.05, 583.31, 592.45],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 531.5)) {
        return {
          kicker: 'Recall',
          html: UI.calcScene('7 Prior Yrs?', [
            ['RNOR', '7 Prior Yrs'],
            ['Cap?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'No Cap',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', '≤729d✓', 'NRE/FCNR', 'India Loan', 'Cap', 'None', 'Fund+NF', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Dec2023',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'FCNR(B)', 'ODs Too', 'Margin', 'Exam', 'Dec2023', 'Tested', '#78bce8', '#e8b05c'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Bars',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Bar1', 'No NRE-SB', 'Lien✗', 'Bar2', 'No Other', 'Bank TD✗', '#e67a68', '#e67a68'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Rule 1',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Rule1', 'Domestic', 'Proceeds', 'Repat', 'NEVER✗', 'In India', '#e67a68', '#8d99a6'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Rule 2',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Barred', 'Relend', 'Realty/Farm', 'Feb2026', 'TDR/Chit', 'Nidhi/Farm', '#e67a68', '#e8b05c'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 6) {
        return {
          kicker: 'Rule 3',
          html: UI.svgTwoPanel('left', 'Rule3', '3rd-Party', 'India', 'FX Gain', 'NONE✗', 'Direct/Ind', '#e8b05c', '#e67a68'),
          strip: ''
        };
      }
      return {
        kicker: 'Rules4-5',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Repay', 'Deposit', 'Remit/NRO', 'Break', 'Barred✗', 'Loan On', '#62c79b', '#e67a68'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 4.2: Overseas Loans, Pricing & Resident -> NRI (602.4 – 640.9s) [N047..N049, HOLD 637.90]
  scenes.push({
    chapter: 'NRI Loans',
    kicker: 'Abroad & Pricing',
    start: 602.4,
    end: 640.9,
    beats: [612.13, 627.91],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Abroad',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Abroad', 'NRE/FCNR', 'Allowed✓', 'BARRED', 'No NRO✗', 'Never', '#62c79b', '#e67a68'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Pricing',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Own Dep', 'Exempt✓', 'No MCLR', '3rd-Party', 'Follows', 'MCLR/EBLR', '#62c79b', '#e8b05c'),
          strip: 'RULE',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Status',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Res→NRI', 'Continue', 'Maturity', 'Repay', 'Remit', 'NRE/O/FCNR', '#78bce8', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 4.3: Housing Loans, LTV Slabs & Worked Sums (640.9 – 728.3s) [N050..N056, HOLD 685.84]
  scenes.push({
    chapter: 'Housing Loans',
    kicker: 'Resident Parity',
    start: 640.9,
    end: 728.3,
    beats: [651.01, 663.95, 675.80, 681.5, 694.03, 704.43, 718.11],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Housing',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Myth', 'No Loan', 'WRONG✗', 'Rule', 'Parity', 'Same LTV', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'LTV',
          kickerColor: 'amber',
          html: UI.svgShelf([
            { top: '≤₹30L', mid: '90%', bot: '10% Mgn', col: '#62c79b', bg: '#173a2c' },
            { top: '30–75L', mid: '80%', bot: '20% Mgn', col: '#78bce8', bg: '#173347' },
            { top: '>₹75L', mid: '75%', bot: 'Excl Stamp', col: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: 'RULE',
          stripHi: 'amber'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Worked Sum',
          html: UI.calcScene('75% Slab', [
            ['Pune Flat', '₹80L (+5.6L excl.)'],
            ['80L × 0.75', 'Computing...']
          ], 1, '₹60L?', 'sky'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '₹60L Max Loan',
          kickerColor: 'sage',
          html: UI.calcScene('Result', [
            ['Max Loan', '₹60L (Margin ₹20L)'],
            ['With Stamp', '₹64.2L Barred ✗']
          ], 1, '₹60 Lakh', 'sage'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 4 || (inHold && t >= 685.8 && t < 694.0)) {
        return {
          kicker: 'Your Turn',
          kickerColor: 'amber',
          html: UI.calcScene('Loan & Margin?', [
            ['Flat Cost', '₹60 Lakh'],
            ['80% LTV', 'Loan · Margin?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '₹48L / ₹12L',
          kickerColor: 'sage',
          html: UI.calcScene('Solved', [
            ['Loan (80%)', '₹48L · Margin ₹12L'],
            ['Disbursal', 'Never to NRE/FCNR']
          ], 1, '₹48L / ₹12L', 'sage'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 6) {
        return {
          kicker: 'EMIs',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Security', 'Mortgage', 'Flat', 'EMIs', 'Remit/NRE', 'Rent/Rel', '#78bce8', '#62c79b'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Staff',
        html: UI.svgTwoPanel('both', 'Staff', 'To NRO', 'Employer', 'Repay', 'Remit', 'NRE/O/FCNR', '#e8b05c', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 4.4: Loans Tested & Anchor (728.3 – 773.0s) [N057..N060, HOLDs 734.81, 745.44, 757.54]
  scenes.push({
    chapter: 'NRI Loans',
    kicker: 'Loans Drill',
    start: 728.3,
    end: 773.0,
    beats: [738.07, 741.5, 748.63, 751.5, 760.85, 764.5],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 738.0)) {
        return {
          kicker: 'Q1 · Early Break?',
          html: UI.calcScene('Allowed?', [
            ['Pledged FCNR(B)', 'Loan Active'],
            ['Break Early?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'NO · Barred',
          kickerColor: 'sage',
          html: UI.calcScene('Q1 Answer', [
            ['Pledged Deposit', 'Loan Active'],
            ['Early Exit', 'Barred ✓']
          ], 1, 'NO', 'sage'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 745.4 && t < 748.6)) {
        return {
          kicker: 'Q2 · Rent EMI?',
          html: UI.calcScene('Allowed?', [
            ['Housing Loan', 'Rent From Flat'],
            ['Pay EMIs?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'YES · Permitted',
          kickerColor: 'sage',
          html: UI.calcScene('Q2 Answer', [
            ['Flat Rent', 'Acquired Property'],
            ['EMI Source', 'Permitted ✓']
          ], 1, 'YES', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 757.5 && t < 760.8)) {
        return {
          kicker: 'Q3 · London NRO?',
          html: UI.calcScene('Allowed?', [
            ['London Branch', 'Lends Pounds'],
            ['Against NRO?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Never',
          kickerColor: 'coral',
          html: UI.calcScene('Q3 Answer', [
            ['Abroad', 'NRE/FCNR'],
            ['On NRO', 'NEVER✗']
          ], 1, 'NEVER', 'coral'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'amber',
        html: UI.svgShelf([
          { top: 'Deposit', mid: 'India', bot: 'NoBreak', col: '#78bce8', bg: '#173347' },
          { top: 'Abroad', mid: 'NoNRO✗', bot: 'NRE/FCNR', col: '#e67a68', bg: '#3f201b' },
          { top: 'Home', mid: 'ResLTV', bot: 'RentOK', col: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });
})();
