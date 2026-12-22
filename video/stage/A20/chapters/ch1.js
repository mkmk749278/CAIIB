/* A20 Chapter 1: Warm-up & Opening (0.0 – 98.5s) */
(function () {
  const UI = window.A20_UI;
  const scenes = window.A20_SCENES;

  // 1.1 Opening Hook (0.0 – 17.5s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Mumbai',
    start: 0.0,
    end: 17.5,
    beats: [4.5, 8.8, 13.0],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Loan', html: UI.svgCounterFlow(0, 'Mumbai', '$40M', { lTop: 'Deccan', lMid: 'Bank', lBot: 'India', mTop: 'Desk', mBot: 'Loan', rMid: 'Overseas', rBot: 'Sub' }), strip: '' };
      if (s === 1) return { kicker: 'Gujarat', html: UI.svgCounterFlow(1, 'Gujarat', '$40M', { lTop: 'Deccan', lMid: 'Bank', lBot: 'India', mTop: 'GIFT', mBot: 'City', rMid: 'Overseas', rBot: 'Sub' }), strip: '' };
      if (s === 2) return { kicker: 'Onshore', html: UI.svgTwoPanel('right', 'Abroad', 'SG / Dubai', 'Branch', 'India', 'Gujarat', 'IFSC Zone', '#78bce8', '#62c79b'), strip: '' };
      return { kicker: 'Today', kickerColor: 'amber', html: UI.svgTwoPanel('both', 'Zone', 'IFSC', 'Indian Soil', 'Rules', 'Dec 2026', 'Updated', '#e8b05c', '#62c79b'), strip: '' };
    }
  });

  // 1.2 Homework Check (17.5 – 38.0s) [N002, HOLD 25.51..30.51, N003]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 17.5,
    end: 38.0,
    beats: [21.0, 30.86, 34.2],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Homework',
          html: UI.calcScene('LSF?', [
            ['FC-GPR', '₹8 cr'],
            ['Delay', '9 Months']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Parts',
          kickerColor: 'sky',
          html: UI.calcScene('Formula', [
            ['Variable', '₹15,000'],
            ['Fixed', '+ ₹7,500']
          ], 0, '₹15,000', 'sky'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('Total LSF', [
          ['15k + 7.5k', '₹22,500'],
          ['Status', 'Exact ✓']
        ], 1, '₹22,500 ✓', 'sage'),
        strip: '₹22,500'
      };
    }
  });

  // 1.3 Recall — 2026 ECB Standard MAM (38.0 – 53.8s) [N004, HOLD 45.52..48.52, N005]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Recall',
    start: 38.0,
    end: 53.8,
    beats: [42.0, 48.84],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('ECB 2026', 'Standard', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Min Maturity?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: '3 Years ✓',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Standard', '3 Years ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Mfg Option', '1–3 Yrs', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: '3 Years'
      };
    }
  });

  // 1.4 Exam Focus & Agenda (53.8 – 73.6s) [N006, N007]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Exam Focus',
    start: 53.8,
    end: 73.6,
    beats: [60.5, 68.1],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'High Yield',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Licence', mid: 'Who?', bot: 'IFSCA', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Capital', mid: 'Min?', bot: '$20M', color: '#62c79b', bg: '#173a2c' },
            { top: 'Limits', mid: 'Bans?', bot: 'No Cash', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Since 2023',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Frequency', 'Every Cycle', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Top Traps', '3 Core', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: '4 Pillars',
        kickerColor: 'sage',
        html: UI.svgFourDrawers(4, ['IFSC', 'IFSCA', 'IBUs', 'FPIs'], ['GIFT City', 'Regulator', 'Rules', 'Updates']),
        strip: ''
      };
    }
  });

  // 1.5 Opening Case: Deccan Commercial Bank (73.6 – 98.5s) [N008–N010, HOLD 94.18..98.18]
  scenes.push({
    chapter: 'Opening',
    kicker: 'Deccan Bank',
    start: 73.6,
    end: 98.5,
    beats: [81.08, 86.52],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Boardroom',
          html: UI.svgCounterFlow(1, 'Deccan', '$40M', { lTop: 'Mumbai', lMid: 'Bank', lBot: 'Case', mTop: 'Loan', mBot: 'USD', rMid: 'Overseas', rBot: 'Sub' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Gujarat',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('right', 'Skip', 'SG / Dubai', 'Offshore', 'Choose', 'Gujarat', 'GIFT City', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: '2 Questions',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Q1', 'Regulator?', 'Licenses?', 'Q2', 'FEMA?', 'Resident?', '#e8b05c', '#78bce8'),
        strip: ''
      };
    }
  });
})();
