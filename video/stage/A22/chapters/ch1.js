/* A22 Chapter 1: Warm-up, Homework & Opening Story */
(function () {
  const UI = window.A22_UI;
  const scenes = window.A22_SCENES;

  // 1.1 Opening Hook: Tiruppur Exporter Digital LC vs Old Rails [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Tiruppur',
    start: 0.0,
    end: 22.03,
    beats: [4.64, 10.46, 14.62],
    render: (t, s, inHold) => {
      if (inHold) {
        return {
          kicker: 'Rails?',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'A', 'Ledger', 'Settles?', 'B', 'Old Rails', 'Used?', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 0) {
        return {
          kicker: 'Tiruppur',
          html: UI.svgCounterFlow(0, 'LC', 'Exporter', {
            lTop: 'Bank', lMid: 'Digital', lBot: 'LC',
            mTop: 'Export', mBot: 'Trade',
            rMid: 'Meena', rBot: 'Tiruppur'
          }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Shift',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('right', 'Before', 'Courier', 'Paper', 'Now', 'Ledger', 'Digital', '#8d99a6', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Money',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'A', 'Ledger', 'Moves?', 'B', 'Old Rails', 'Moves?', '#78bce8', '#e8b05c'),
        strip: ''
      };
    }
  });

  // 1.2 Homework Check: FEMA ₹25L + 6 Days = ₹75.30L & FEDAI SRO [N001a..N003]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 22.03,
    end: 62.37,
    beats: [35.18, 44.68, 53.94],
    render: (t, s, inHold) => {
      if (t < 35.18) {
        return {
          kicker: 'FEMA',
          kickerColor: 'amber',
          html: UI.calcScene('Max?', [
            ['Breach', '₹25L'],
            ['Extra', '6 Days']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'FEMA',
          kickerColor: 'sage',
          html: UI.calcScene('Penalty', [
            ['3 × ₹25L', '₹75.00L'],
            ['6 × ₹5k', '+ ₹0.30L']
          ], 1, '₹75.30L', 'sage'),
          strip: ''
        };
      }
      if (inHold || s === 2) {
        return {
          kicker: 'FEDAI',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'A', 'Licenses', 'ADs?', 'B', 'SRO', 'Rules?', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Referees',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'RBI', 'Licenses', 'FEMA', 'FEDAI', 'SRO', 'Rules', '#78bce8', '#62c79b'),
        strip: 'RBI Licenses · FEDAI Rules',
        stripHi: 'sage'
      };
    }
  });

  // 1.3 SWIFT Check & Exam Signal [N004..N006]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'SWIFT',
    start: 62.37,
    end: 92.39,
    beats: [72.46, 81.48],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'SWIFT',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'A', 'Messages', 'Only?', 'B', 'Money', 'Moves?', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Rule',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('left', 'SWIFT', 'Messages', 'Only', 'Rails', 'Nostro', 'Settle', '#62c79b', '#78bce8'),
          strip: 'SWIFT = Messages',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Exam',
        kickerColor: 'amber',
        html: UI.svgFourDrawers(4, ['Jun 23', 'Jul 24', 'Dec 25', 'Jun 26'], ['Asked', '3–4×', 'Asked', '2×']),
        strip: ''
      };
    }
  });

  // 1.4 Opening Story: Meena's Courier vs Shared Ledger [N008..N010]
  scenes.push({
    chapter: 'Opening',
    kicker: 'Meena',
    start: 92.39,
    end: 117.79,
    beats: [100.92, 106.02],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Last Year',
          html: UI.svgCounterFlow(0, 'Courier', 'Slow', {
            lTop: 'Meena', lMid: 'Tiruppur', lBot: 'Export',
            mTop: 'Paper', mBot: 'Mail',
            rMid: 'Bank', rBot: 'Days'
          }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'This Year',
          kickerColor: 'sage',
          html: UI.svgCounterFlow(2, 'Ledger', 'Instant', {
            lTop: 'Meena', lMid: 'Tiruppur', lBot: 'Export',
            mTop: 'Shared', mBot: 'Digital',
            rMid: 'Bank', rBot: 'Live'
          }),
          strip: ''
        };
      }
      return {
        kicker: 'Question',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'A', 'Replaces', 'SWIFT?', 'B', 'Buzzword', 'Only?', '#78bce8', '#e8b05c'),
        strip: ''
      };
    }
  });
})();
