/* A18 Chapter 5: NRI Property, Repatriation & Investments (773.0 – 920.9s) */
(function () {
  const UI = window.A18_UI;
  const scenes = window.A18_SCENES;

  // Scene 5.1: Buying, Gift & Inheritance (773.0 – 805.8s) [N060a..N060c, HOLD 777.339]
  scenes.push({
    chapter: 'Property',
    kicker: 'Buying Rules',
    start: 773.0,
    end: 805.8,
    beats: [780.60, 789.0, 798.08],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 780.5)) {
        return {
          kicker: 'Farmhouse?',
          html: UI.calcScene('Allowed?', [
            ['NRI Buyer', 'Farmhouse'],
            ['Can Buy?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Buy',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Allowed', 'Home/Shop', 'NRI/OCI', 'BARRED', 'Agri/Plant', 'Farmhouse', '#62c79b', '#e67a68'),
          strip: 'RULE',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Pay',
          html: UI.svgTwoPanel('both', 'Valid', 'Remit', 'NRE/O/FCNR', 'BARRED', 'No TC', 'No Cash', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      return {
        kicker: 'Transfer',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Gift', 'Same List', 'Relative', 'Inherit', 'ANY✓', 'Even Farm', '#e8b05c', '#62c79b'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 5.2: Sale Repatriation & 11-Country Rule (805.8 – 855.9s) [N060d..N060g, HOLD 812.769]
  scenes.push({
    chapter: 'Property',
    kicker: 'Sale Proceeds',
    start: 805.8,
    end: 855.9,
    beats: [816.04, 825.0, 832.74, 843.68],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 816.0)) {
        return {
          kicker: 'Sale?',
          html: UI.calcScene('Go Abroad?', [
            ['Flat', 'NRE Paid'],
            ['Abroad?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Forex',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'FX Paid', 'NRE/FCNR', '+ EMIs', 'Repat', 'YES✓', 'FX Paid', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '2 Homes',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Cap', '2 Homes', 'FX Route', 'Limit', 'FX Paid', 'Rule✓', '#e8b05c', '#62c79b'),
          strip: 'RULE',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'NRO',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'NRO', '$1M/FY', 'Route', 'Lock-In?', 'NONE✗', 'No 10-Yr', '#78bce8', '#e67a68'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: '11 Nations',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', '11 Nations', 'Pak/Ban/CN', 'RBI Nod', 'Exempt', 'Lease≤5y', 'OCIs✓', '#e67a68', '#62c79b'),
        strip: 'RULE',
        stripHi: 'coral'
      };
    }
  });

  // Scene 5.3: Other Investments & Property Drill (855.9 – 920.9s) [N060h..N060m, HOLDs 889.609, 904.159]
  scenes.push({
    chapter: 'Investments',
    kicker: 'Allowed & Barred',
    start: 855.9,
    end: 920.9,
    beats: [867.00, 876.94, 884.34, 892.90, 896.5, 907.40, 912.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Debt & G-Secs',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Allowed', 'G-Secs · T-Bills', 'Debt MF · Debent.', 'Repatriation', 'Allowed ✓', 'Full Basis', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Firms',
          html: UI.svgTwoPanel('both', 'Firms', 'Non-Repat', 'Prop.', 'Barred', 'Farm/Plant', 'Print/Realty', '#e8b05c', '#e67a68'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Don\'ts',
          kickerColor: 'coral',
          html: UI.svgShelf([
            { top: '1', mid: 'No PPF', bot: 'Barred✗', col: '#e67a68', bg: '#3f201b' },
            { top: '2', mid: 'No Farm', bot: 'Barred✗', col: '#e67a68', bg: '#3f201b' },
            { top: '3', mid: 'No TDR', bot: 'Barred✗', col: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 3 || (inHold && t < 892.8)) {
        return {
          kicker: 'Q1 · Inherit?',
          html: UI.calcScene('Allowed?', [
            ['OCI', 'Coffee Plantation'],
            ['By Inheritance?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'YES · Anything',
          kickerColor: 'sage',
          html: UI.calcScene('Q1 Answer', [
            ['Inheritance', 'No Barred List'],
            ['Plantation', 'Allowed ✓']
          ], 1, 'YES', 'sage'),
          strip: ''
        };
      }
      if (s === 5 || (inHold && t >= 904.1 && t < 907.3)) {
        return {
          kicker: 'Q2 · 3 Flats?',
          html: UI.calcScene('How Many?', [
            ['Vikram Sells', '3 NRE Flats'],
            ['Forex Route?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: '2 Forex + NRO',
          kickerColor: 'sage',
          html: UI.calcScene('Q2 Answer', [
            ['Forex Route', '2 Flats Max ✓'],
            ['3rd Flat', 'NRO ($1M/FY)']
          ], 1, '2 Homes', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'amber',
        html: UI.svgShelf([
          { top: 'Buy', mid: 'NoFarm', bot: 'Inherit✓', col: '#78bce8', bg: '#173347' },
          { top: 'Repat', mid: '2Homes', bot: '3rdNRO', col: '#62c79b', bg: '#173a2c' },
          { top: 'Lock', mid: 'NONE✗', bot: 'Zero', col: '#e8b05c', bg: '#3b2d17' }
        ], 3),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });
})();
