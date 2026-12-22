/* A15b Chapter 5: Pune Case Study (942.8 – 1110.6s) */
(function () {
  const UI = window.A15b_UI;
  const scenes = window.A15b_SCENES;

  // Scene 5.1: Case Setup + Q1 NEIA Buyer's Credit (942.8 – 994.1s) [N072a, N072b HOLD 970.09, N072c]
  scenes.push({
    chapter: 'Pune Case Study',
    kicker: 'Case Setup',
    start: 942.8,
    end: 994.1,
    beats: [954.87, 980.29, 988.0],
    render: (t, s, inHold) => {
      const setup = [
        { top: 'Pune', mid: 'Exporter', bot: 'Bank', color: '#78bce8', bg: '#173347' },
        { top: 'Contract', mid: '₹40Cr', bot: 'Machinery', color: '#e8b05c', bg: '#3b2d17' },
        { top: 'Buyer', mid: 'Foreign', bot: 'Utility', color: '#62c79b', bg: '#173a2c' }
      ];
      if (s === 0) return { kicker: '₹40 Cr Deal', html: UI.svgThreeParty(setup, 3), strip: '' };
      if (s === 1 || inHold) {
        return {
          kicker: 'Q1·NEIA',
          html: UI.calcScene('Loan & Who?', [
            ['Contract', '₹40 Cr × 85%'],
            ['Borrower', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '₹34Cr',
          kickerColor: 'sage',
          html: UI.calcScene('NEIA Loan', [
            ['40 × 85 ÷ 100', '₹34Cr'],
            ['Borrower', 'Utility']
          ], 1, '₹34 Cr', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Cash',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Borrower', 'Utility', '₹34Cr', 'Pune', 'Cash', 'Cash', '#78bce8', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 5.2: Q2 IDEAS 75% Sourcing (994.1 – 1017.5s) [N072d HOLD 1004.17, N072e]
  scenes.push({
    chapter: 'Pune Case Study',
    kicker: 'Q2·IDEAS',
    start: 994.1,
    end: 1017.5,
    beats: [1010.61],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'IDEAS Min?',
          html: UI.calcScene('India Value', [
            ['Contract', '₹40Cr'],
            ['IDEAS Floor', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: '₹30 Crore',
        kickerColor: 'sage',
        html: UI.calcScene('≥ 75% India', [
          ['40 × 75 ÷ 100', '₹30 Crore'],
          ['Minimum', 'From India']
        ], 1, '₹30 Cr', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 5.3: Q3 October PC Premium (1017.5 – 1060.6s) [N072f HOLD 1035.31, N072g]
  scenes.push({
    chapter: 'Pune Case Study',
    kicker: 'Q3·Prem',
    start: 1017.5,
    end: 1060.6,
    beats: [1026.0, 1047.75, 1055.0],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Limit vs Peak',
          html: UI.svgTwoPanel('both', 'PC Limit', '₹18 Crore', 'Sanctioned', 'Oct Peak', '₹15 Crore', 'Highest Day', '#8d99a6', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1 || inHold) {
        return {
          kicker: '12p / ₹100',
          html: UI.calcScene('Oct Premium?', [
            ['Limit / Peak', '₹18 Cr / ₹15 Cr'],
            ['Rate', '12p / ₹100']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '₹1.8L',
          kickerColor: 'sage',
          html: UI.calcScene('Premium', [
            ['15 Cr ÷ 100', '15,00,000'],
            ['× ₹0.12', '₹1,80,000']
          ], 1, '₹1.8L', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Peak',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('right', '₹18Cr', 'Ignore', 'Ignore', '₹15Cr', '₹1.8L', 'Peak', '#e67a68', '#62c79b'),
        strip: 'PEAK',
        stripHi: 'amber'
      };
    }
  });

  // Scene 5.4: Q4 Default Claim + Q5 Net Recovery Split (1060.6 – 1110.6s) [N072h HOLD 1067.78, N072i, N072j HOLD 1087.11, N072k]
  scenes.push({
    chapter: 'Pune Case Study',
    kicker: 'Q4·Claim',
    start: 1060.6,
    end: 1110.6,
    beats: [1074.11, 1079.29, 1097.63, 1104.0],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1074)) {
        return {
          kicker: 'PC Default',
          html: UI.calcScene('ECGC Pays?', [
            ['PC Loss', '₹12 Crore'],
            ['Ind-PC', '2/3 Share']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '₹8 Cr / ₹4 Cr',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'ECGC (2/3)', '₹8 Crore', 'Paid', 'Bank', '₹4 Crore', 'Bears 1/3', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 1079)) {
        return {
          kicker: 'Q5·Recov',
          html: UI.calcScene('To ECGC?', [
            ['Recovered', '₹3.0 Crore'],
            ['Expenses', '₹0.3 Crore']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Net',
          kickerColor: 'sky',
          html: UI.calcScene('Net Recovery', [
            ['3.0 − 0.3', '₹2.7 Crore'],
            ['× 2 ÷ 3', '₹1.8Cr']
          ], 1, '₹1.8 Cr', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Split',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'ECGC (2/3)', '₹1.8Cr', '2/3', 'Bank', '₹0.9Cr', '1/3', '#62c79b', '#e8b05c'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });
})();
