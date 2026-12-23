/* A19 Chapter 3: MAMP, Cost, Currency, End-Uses & Guarantee Bar (347.0 – 529.2s) */
(function () {
  const UI = window.A19_UI;
  const scenes = window.A19_SCENES;

  // Scene 3.1: Booth 4 MAMP (347.0 – 391.4s) [N024, N025, HOLD 369.40, N025a]
  scenes.push({
    chapter: 'MAMP & Cost',
    kicker: 'Booth 4 · MAMP',
    start: 347.0,
    end: 391.4,
    beats: [358.46, 372.52, 383.0],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Standard MAMP',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Standard', '3 Years', 'All ECBs', 'Call / Put', 'Not Earlier', 'Locked 3y', '#e8b05c', '#78bce8'),
          strip: 'RULE',
          stripHi: 'amber'
        };
      }
      if (s === 1 || (inHold && t >= 369.2 && t < 372.5)) {
        return {
          kicker: 'Manufacturing',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Old Cap ✗', '$50M / Year', 'Replaced', '2026 Carve-Out', '1–3 Years', 'Up to $150M', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Old Tiers',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Old ✗', '5/7/10y', 'Gone', '2026', '3y Flat', 'Mfg 1–3y', '#e67a68', '#62c79b'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'MAMP',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Standard', '3 Years', 'All', 'Mfg', '1–3 Years', '$150M', '#78bce8', '#62c79b'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 3.2: Booth 5 Cost of Borrowing (391.4 – 425.2s) [N026, N027, N028]
  scenes.push({
    chapter: 'MAMP & Cost',
    kicker: 'Booth 5 · Cost',
    start: 391.4,
    end: 425.2,
    beats: [403.36, 414.74],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Cost',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Old ✗', 'Fixed AIC', 'Gone', '3y+', 'Market', 'No Cap', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Cost',
          html: UI.svgTwoPanel('both', 'Related', "Arm's Length", 'Market', 'Excluded', 'Fees', 'Taxes', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Mfg <3y',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'FCY', 'BM+300 bps', 'TC Cap', 'INR', 'BM+250 bps', 'TC Cap', '#78bce8', '#e8b05c'),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });

  // Scene 3.3: Currency, End-Uses & Guarantee Bar (425.2 – 482.1s) [N029, N030, N031, HOLD 460.55, N032]
  scenes.push({
    chapter: 'End-Uses & Bar',
    kicker: 'Currency',
    start: 425.2,
    end: 482.1,
    beats: [436.28, 450.56, 458.0, 463.78, 476.0],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Currency',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'FCY→INR', 'OK ✓', 'Allowed', 'INR→FCY', 'OK ✓', '2026', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Barred',
          kickerColor: 'coral',
          html: UI.svgShelf([
            { top: '✗', mid: 'Chit·Nidhi', bot: 'Realty', col: '#e67a68', bg: '#3f201b' },
            { top: '✗', mid: 'TDR·Agri', bot: 'Shares', col: '#e67a68', bg: '#3f201b' },
            { top: '✗', mid: 'NPA', bot: 'On-Lend', col: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: 'BARRED',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Allowed',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Work Cap', 'OK ✓', '3y MAMP', 'Gen Corp', 'OK ✓', '3y MAMP', '#62c79b', '#62c79b'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 3 || (inHold && t >= 460.4 && t < 463.7)) {
        return {
          kicker: 'Guarantee?',
          html: UI.calcScene('Allowed?', [
            ['Bank SBLC', 'For ECB'],
            ['RBI Rule', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Barred',
          kickerColor: 'coral',
          html: UI.svgShelf([
            { top: '✗', mid: 'Banks', bot: 'No Gtee', col: '#e67a68', bg: '#3f201b' },
            { top: '✗', mid: 'AIFIs', bot: 'No SBLC', col: '#e67a68', bg: '#3f201b' },
            { top: '✗', mid: 'NBFCs', bot: 'No LoU', col: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: 'BARRED',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'SBLC',
        kickerColor: 'coral',
        html: UI.svgBridgeStory(2, 'SBLC', 'FAILS ✗', 'Barred'),
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // Scene 3.4: Booth Check & SBLC vs Trade LC (482.1 – 529.2s) [N033, HOLD 493.04, N034, N034a]
  scenes.push({
    chapter: 'End-Uses & Bar',
    kicker: 'Booth Check',
    start: 482.1,
    end: 529.2,
    beats: [498.40, 506.0, 515.28],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t >= 492.8 && t < 498.2)) {
        return {
          kicker: 'Check',
          html: UI.svgTwoPanel('neutral', '1·NBFC?', '>300%?', 'Allowed?', '2·Bank?', 'ECB Gtee?', 'Allowed?'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Answers',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', '1·YES ✓', 'Exempt', 'Fin-Sector', '2·NO ✗', 'Barred', 'RBI', '#62c79b', '#e67a68'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Anchor',
          kickerColor: 'amber',
          html: UI.svgShelf([
            { top: 'Limit', mid: '$1B/300%', bot: 'Higher', col: '#78bce8', bg: '#173347' },
            { top: 'MAMP', mid: '3 Years', bot: 'Flat', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'Gtee', mid: 'Barred ✗', bot: 'RBI', col: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: '',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'LC Trap',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', 'SBLC', 'Barred ✗', 'ECB', 'Check', 'LC Role', 'Dec 2025', '#e67a68', '#e8b05c'),
        strip: 'EXAM',
        stripHi: 'amber'
      };
    }
  });
})();
