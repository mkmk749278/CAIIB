/* A15b Chapter 4: EXIM Bank (627.2 – 942.8s) */
(function () {
  const UI = window.A15b_UI;
  const scenes = window.A15b_SCENES;

  // Scene 4.1: Recovery Recall + EXIM Bank Origin & Governance (627.2 – 714.4s) [N056 HOLD 632.44, N057..N059e]
  scenes.push({
    chapter: 'EXIM',
    kicker: 'Recall',
    start: 627.2,
    end: 714.4,
    beats: [635.76, 646.54, 657.7, 664.0, 669.32, 687.92, 693.31, 707.69],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Recoveries?',
          html: UI.svgTwoPanel('left', 'After Claim', 'Money Back', 'How Split?', 'Rule', '?', 'Call'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'EXIM',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Recovery', 'Net Split', 'Ratio', 'Lender', 'EXIM', 'Exports', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        const org = [
          { top: 'Act', mid: '1981', bot: 'Statute', color: '#78bce8', bg: '#173347' },
          { top: 'In Force', mid: 'Jan82', bot: 'Mar82', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'HQ', mid: 'Mumbai', bot: 'GoI', color: '#62c79b', bg: '#173a2c' }
        ];
        return { kicker: '1981', kickerColor: 'sky', html: UI.svgThreeParty(org, 3), strip: '' };
      }
      if (s === 3) {
        return {
          kicker: 'Status',
          html: UI.svgTwoPanel('right', 'Not a Bank', 'Not Company', 'No', 'EXIM', 'Statutory', 'Corporation', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Regulator',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Regulated By', 'RBI', 'AIFI', 'Peers', 'NABARD', 'SIDBI', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Split',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'ECGC', 'Commerce', 'IRDAI', 'EXIM', 'Finance', 'RBI', '#78bce8', '#62c79b'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 6) {
        return {
          kicker: 'Jul24',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('left', 'ECGC', 'Commerce', 'IRDAI', 'EXIM', 'Finance', 'RBI', '#e8b05c', '#78bce8'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 7) {
        return {
          kicker: 'Year Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'ECGC', '1957', 'Insures', 'EXIM', '1981/82', 'Lends', '#62c79b', '#e8b05c'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: '1957 = ECGC',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', '1957', 'ECGC', 'Insurance', 'Never', 'EXIM', '1981', '#62c79b', '#e67a68'),
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // Scene 4.2: Export+Import, LOC/IDEAS, Buyer's vs Supplier's Credit, NEIA (714.4 – 823.8s) [N060 HOLD 718.77, N061..N066]
  scenes.push({
    chapter: 'EXIM',
    kicker: 'Scope?',
    start: 714.4,
    end: 823.8,
    beats: [722.05, 731.85, 741.77, 751.69, 760.81, 770.07, 778.59, 786.5, 800.31, 810.49],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Exports Only?',
          html: UI.svgTwoPanel('left', 'EXIM', 'Exports Only?', 'Look at Name', 'Answer', '?', 'Call'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Both Ways',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Exports', 'Finances', 'Principal Body', 'Imports', 'Also Covered', '1981', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 2) {
        const loc = [
          { top: 'EXIM', mid: 'LOC', bot: 'Lends', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'Foreign', mid: 'Govt', bot: 'Borrower', color: '#78bce8', bg: '#173347' },
          { top: 'India', mid: 'Goods', bot: 'Exported', color: '#62c79b', bg: '#173a2c' }
        ];
        return { kicker: 'LOC', kickerColor: 'amber', html: UI.svgThreeParty(loc, 3), strip: '' };
      }
      if (s === 3) {
        return {
          kicker: 'IDEAS · 75%',
          kickerColor: 'sage',
          html: UI.calcScene('IDEAS LOC', [
            ['Scheme', 'GoI IDEAS'],
            ['From India', '≥ 75% Value']
          ], 1, '≥ 75%', 'sage'),
          strip: ''
        };
      }
      if (s === 4) {
        const bc = [
          { top: 'EXIM', mid: 'Lends', bot: 'Cash', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'Overseas', mid: 'Buyer', bot: 'Borrower', color: '#78bce8', bg: '#173347' },
          { top: 'Exporter', mid: 'Cash', bot: 'India', color: '#62c79b', bg: '#173a2c' }
        ];
        return { kicker: "Buyer's Credit", kickerColor: 'sky', html: UI.svgThreeParty(bc, 3), strip: '' };
      }
      if (s === 5) {
        return {
          kicker: 'Opposite Way',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Import BC', 'Importer', 'Abroad', 'Export BC', 'Buyer', 'EXIM', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 6) {
        return {
          kicker: 'Swap Trap',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', "Buyer's Cr.", 'Who?', 'Whom?', "Supplier's Cr.", 'Who?', 'Whom?', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: "Buyer's Cr.",
          kickerColor: 'sky',
          html: UI.svgTwoPanel('left', "Buyer's Cr.", 'EXIM→Buyer', 'Cash', "Supplier's Cr.", 'Next...', 'Compare', '#78bce8', '#8d99a6'),
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: "Supplier's Cr.",
          kickerColor: 'amber',
          html: UI.svgTwoPanel('right', "Buyer's Cr.", 'Bank', 'Cash', "Supplier's Cr.", 'Exporter', 'Credit', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 9) {
        return {
          kicker: 'Who Extends?',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', "Buyer's Cr.", 'Bank', 'Buyer', "Supplier's Cr.", 'Supplier', 'Buyer', '#78bce8', '#62c79b'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      const neia = [
        { top: 'EXIM', mid: "Buyer's Cr.", bot: 'Projects', color: '#e8b05c', bg: '#3b2d17' },
        { top: 'Foreign', mid: 'Government', bot: 'Borrower', color: '#78bce8', bg: '#173347' },
        { top: 'Backstop', mid: 'NEIA', bot: 'ECGC', color: '#62c79b', bg: '#173a2c' }
      ];
      return { kicker: 'NEIA Backed', kickerColor: 'sage', html: UI.svgThreeParty(neia, 3), strip: '' };
    }
  });

  // Scene 4.3: Domestic Schemes, EDF vs EMF, Exclusions & Limits (823.8 – 909.3s) [N067..N070a]
  scenes.push({
    chapter: 'EXIM',
    kicker: 'India',
    start: 823.8,
    end: 909.3,
    beats: [832.37, 838.81, 852.55, 863.33, 871.45, 882.05, 892.33, 900.21],
    render: (t, s, inHold) => {
      if (s === 0) {
        const home = [
          { top: 'Export', mid: 'PC/PS', bot: 'Exporters', col: '#78bce8', bg: '#173347' },
          { top: 'Units', mid: 'Term', bot: 'India', col: '#e8b05c', bg: '#3b2d17' },
          { top: 'Overseas', mid: 'JVs', bot: 'Abroad', col: '#62c79b', bg: '#173a2c' }
        ];
        return { kicker: 'Domestic', html: UI.svgCoverShelf(home, 3), strip: '' };
      }
      if (s === 1) {
        return {
          kicker: 'Small Firms',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Programme', 'Ubharte', 'Sitaare', 'Support', 'Money +', 'Handholding', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Jul24',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Rupee Loans', 'EVDLP', 'Vendors', 'Institution', 'EXIM', 'Remember', '#e8b05c', '#62c79b'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        const act = [
          { top: 'Banks', mid: 'Refinance', bot: 'Guarantees', col: '#78bce8', bg: '#173347' },
          { top: 'Trade', mid: 'LCs', bot: 'Research', col: '#e8b05c', bg: '#3b2d17' },
          { top: 'Exporters', mid: 'Advisory', bot: 'Marketing', col: '#62c79b', bg: '#173a2c' }
        ];
        return { kicker: 'More Powers', html: UI.svgCoverShelf(act, 3), strip: '' };
      }
      if (s === 4) {
        return {
          kicker: 'EDF',
          html: UI.svgTwoPanel('left', 'EDF', 'Export Dev.', 'Fund (Act)', 'Rule', 'GoI Prior', 'Approval', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'EMF',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'EDF', 'Special', 'GoI', 'EMF', 'WB', 'EXIM', '#78bce8', '#62c79b'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 6 || inHold) {
        return {
          kicker: 'Can\'t Give?',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Option 1', 'Guarantees?', 'Check', 'Option 2', 'Insurance?', 'Check', '#78bce8', '#e67a68'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'ECGC',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Guarantees', 'Gives✓', 'Act', 'Insurance', 'ECGC', 'No', '#62c79b', '#e67a68'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Act Limits',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('both', 'Deposits', '≥12m', 'No-SB/CA', 'Bonds', 'No-Loan', 'Barred', '#e8b05c', '#e67a68'),
        strip: 'LIMIT',
        stripHi: 'coral'
      };
    }
  });

  // Scene 4.4: EXIM Bank Tested (909.3 – 942.8s) [N071 HOLD 913.65, N071a HOLD 926.87, N072]
  scenes.push({
    chapter: 'EXIM',
    kicker: 'Check',
    start: 909.3,
    end: 942.8,
    beats: [917.17, 922.0, 931.19],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 917)) {
        return {
          kicker: 'Q1 · Act Year?',
          html: UI.calcScene('EXIM Act', [
            ['Statute', 'EXIM Bank Act'],
            ['Year', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '1981',
          kickerColor: 'sage',
          html: UI.calcScene('EXIM Act', [
            ['Act Year', '1981'],
            ['In Force', 'Jan82']
          ], 1, '1981', 'sage'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 922)) {
        return {
          kicker: 'Q2 · LOC',
          html: UI.svgTwoPanel('left', 'Line of Credit', 'EXIM', 'Whom?', 'Borrower', '?', 'Call'),
          strip: ''
        };
      }
      return {
        kicker: 'Foreign Side',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Borrower', 'Foreign', 'Govt/Bank', 'Split', 'ECGC', 'EXIM', '#62c79b', '#e8b05c'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });
})();
