/* A15b Chapter 2: ECGC's Covers for Banks (77.6 – 340.8s) */
(function () {
  const UI = window.A15b_UI;
  const scenes = window.A15b_SCENES;

  // Scene 2.1: Whose Borrower? ECIB & Two Risks (77.6 – 119.5s) [N010 HOLD 82.32, N011, N012, N013 HOLD 108.28, N013a]
  scenes.push({
    chapter: 'ECIB Covers',
    kicker: 'Borrower?',
    start: 77.6,
    end: 119.5,
    beats: [85.88, 93.0, 97.94, 105.4, 111.86],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 90)) {
        return { kicker: 'Bank Loan', html: UI.svgBankDesk(0, 'Borrower?', '?', 'Bank Side'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Exporter', kickerColor: 'sage', html: UI.svgBankDesk(1, 'Borrower', 'Exporter', 'Herself'), strip: '' };
      }
      if (s === 2) {
        return { kicker: 'ECIB', kickerColor: 'amber', html: UI.svgBankDesk(3, 'ECGC', 'ECIB', 'For Banks'), strip: '' };
      }
      if (s === 3) {
        return {
          kicker: 'Two Risks',
          html: UI.svgTwoPanel('both', 'Risk 1', 'Default', 'Protracted', 'Risk 2', 'Insolvency', 'Bankrupt', '#e8b05c', '#e67a68'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 105)) {
        return {
          kicker: 'Buyer Fails?',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Buyer Fails', 'ECIB Pays?', 'Yes/No?', 'Check', '?', 'Risk'),
          strip: ''
        };
      }
      return {
        kicker: 'Core Split',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Her Policy', 'Buyer Risk', 'Exporter', 'ECIB', 'Her Risk', 'Bank', '#78bce8', '#62c79b'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 2.2: Policy vs Cover, PC/PS, WT vs Individual (119.5 – 156.8s) [N014 HOLD 125.70, N015, N016, N017]
  scenes.push({
    chapter: 'ECIB Covers',
    kicker: 'Word Check',
    start: 119.5,
    end: 156.8,
    beats: [129.1, 134.0, 139.14, 147.98],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 130)) {
        return {
          kicker: 'ECGC Sells',
          html: UI.svgTwoPanel('left', 'Exporter', 'Policy', 'Last Class', 'Bank', '?', 'What Word'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Cover',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Exporter', 'Policy', 'Buyer Risk', 'Bank', 'Cover', 'ECIB'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Loan Stage',
          html: UI.svgTwoPanel('both', 'Pre-Ship', 'PC Cover', 'Packing', 'Post-Ship', 'PS Cover', 'Bills', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Two Ways',
          html: UI.svgTwoPanel('both', 'All Accounts', 'Whole', 'Turnover', 'Pick One', 'Individual', 'Account', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      return {
        kicker: '50+ Accounts',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('left', 'Whole', '50+ Accts', 'Higher Cover', 'Premium', 'Lower', 'All Covered', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 2.3: Cover Percentages (156.8 – 231.0s) [N018 HOLD 161.34, N019, N019a, N020, N021, N022, N022a, N022b]
  scenes.push({
    chapter: 'ECIB Covers',
    kicker: 'Cover %',
    start: 156.8,
    end: 231.0,
    beats: [165.68, 168.84, 182.6, 190.08, 197.04, 207.24, 221.58],
    render: (t, s, inHold) => {
      const shelf = [
        { top: 'Ind-PC', mid: '66⅔%', bot: 'Two-Thirds', col: '#78bce8', bg: '#173347' },
        { top: 'PS', mid: '75%·60%', bot: 'WT?', col: '#e8b05c', bg: '#3b2d17' },
        { top: 'WT-Small', mid: '90%', bot: 'Eligible', col: '#62c79b', bg: '#173a2c' }
      ];
      if (s === 0 || (inHold && t < 166)) {
        return {
          kicker: 'Ind. PC?',
          html: UI.calcScene('Ind-PC', [
            ['Cover', 'Individual PC'],
            ['ECGC Share', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) return { kicker: 'Two-Thirds', kickerColor: 'sky', html: UI.svgCoverShelf(shelf, 0), strip: '' };
      if (s === 2) return { kicker: 'PS', kickerColor: 'amber', html: UI.svgCoverShelf(shelf, 1), strip: 'TRAP', stripHi: 'coral' };
      if (s === 3) {
        return {
          kicker: 'WT Bands',
          html: UI.svgTwoPanel('both', 'WT-PC Band', '50–75%', 'Claims Record', 'WT-PS Band', '50–95%', 'Claims Record', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 4) return { kicker: 'Small Exp.', kickerColor: 'sage', html: UI.svgCoverShelf(shelf, 2), strip: '' };
      if (s === 5) return { kicker: 'Match Cover', html: UI.svgCoverShelf(shelf, 3), strip: '' };
      if (s === 6) {
        return {
          kicker: 'Exam Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Mix-Up', '66⅔/75/90', 'Wrong', 'Old', 'EPG→Surety', 'Today', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Two Checks',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Check 1', 'PC/PS', 'Stage', 'Check 2', 'Ind/WT', 'Scope', '#78bce8', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 2.4: Premium Calculation (231.0 – 269.5s) [N023, N024 HOLD 247.06, N025, N025a]
  scenes.push({
    chapter: 'ECIB Covers',
    kicker: 'Premium',
    start: 231.0,
    end: 269.5,
    beats: [239.98, 255.06, 260.0, 263.86],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: '12p / ₹100',
          html: UI.calcScene('Ind. PC Rate', [
            ['Rate', '12p / ₹100 / mo'],
            ['Base', 'Peak Balance']
          ], 0, '12 paise', 'amber'),
          strip: ''
        };
      }
      if (s === 1 || inHold) {
        return {
          kicker: 'Quick Sum',
          html: UI.calcScene('Premium?', [
            ['Peak PC', '₹50,00,000'],
            ['12p / ₹100', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Convert',
          html: UI.calcScene('Paise → ₹', [
            ['12 paise', '₹0.12'],
            ['50L ÷ 100', '50,000']
          ], 1, '₹0.12', 'sky'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Answer',
          kickerColor: 'sage',
          html: UI.calcScene('Premium', [
            ['50,000 × 0.12', '₹6,000'],
            ['Per Month', 'Peak Balance']
          ], 1, '₹6,000', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: '₹6L Trap',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', 'Typed 12', '₹6,00,000', 'Wrong', 'Typed 0.12', '₹6,000', 'Paise → ₹', '#e67a68', '#62c79b'),
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // Scene 2.5: Three More Covers & Old vs New Names (269.5 – 308.6s) [N026, N027, N028, N029]
  scenes.push({
    chapter: 'ECIB Covers',
    kicker: 'More Covers',
    start: 269.5,
    end: 308.6,
    beats: [279.44, 286.96, 296.66],
    render: (t, s) => {
      const more = [
        { top: 'Guarantees', mid: 'Surety', bot: '≤75%', col: '#78bce8', bg: '#173347' },
        { top: 'Incentives', mid: 'EF', bot: '≤75%', col: '#e8b05c', bg: '#3b2d17' },
        { top: 'Foreign', mid: 'Buyer-Cr', bot: 'Borrower', col: '#62c79b', bg: '#173a2c' }
      ];
      if (s === 0) return { kicker: 'Surety Cover', kickerColor: 'sky', html: UI.svgCoverShelf(more, 0), strip: '' };
      if (s === 1) return { kicker: 'EF', kickerColor: 'amber', html: UI.svgCoverShelf(more, 1), strip: '' };
      if (s === 2) return { kicker: 'Buyer Credit', kickerColor: 'sage', html: UI.svgCoverShelf(more, 2), strip: '' };
      return {
        kicker: 'New Names',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('right', 'Old', 'EPG / EFG', 'Avoid', 'Today', 'Surety/EF', 'Use', '#e67a68', '#62c79b'),
        strip: 'TODAY',
        stripHi: 'amber'
      };
    }
  });

  // Scene 2.6: Chapter 1 Quick Test (308.6 – 340.8s) [N030 HOLD 314.10, N030a HOLD 327.00, N031]
  scenes.push({
    chapter: 'ECIB Covers',
    kicker: 'Check',
    start: 308.6,
    end: 340.8,
    beats: [317.54, 320.5, 331.32],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 318)) {
        return {
          kicker: 'Q1 · ECIB',
          html: UI.svgTwoPanel('left', 'ECIB Cover', 'Protects Bank', 'Against...', 'Whose Default?', '?', 'Call'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Exporter',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'ECIB Cover', 'Bank Side', 'Default', 'Borrower', 'Exporter', 'Confirmed'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 325)) {
        return {
          kicker: 'Q2 · Ind. PS',
          html: UI.svgTwoPanel('both', 'Exporter A', '75%', 'Why?', 'Exporter B', '60%', 'Why?', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'WT Policy',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', '75%', 'WT', 'Policy', '60%', 'None', 'Policy', '#62c79b', '#e8b05c'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });
})();
