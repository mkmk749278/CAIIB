/* A19c Chapter 1: Warm-up & Opening (0.0 – 91.6s) */
(function () {
  const UI = window.A19c_UI;
  const scenes = window.A19c_SCENES;

  // 1.1 Opening Hook (0.0 – 14.1s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Pune',
    start: 0.0,
    end: 14.1,
    beats: [4.3, 8.4, 11.1],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Inflow', html: UI.svgCounterFlow(0, 'Desk', 'Clear', { lTop: 'Foreign', lMid: 'Funds', lBot: 'Equity', mTop: 'Pune', mBot: 'AD', rMid: 'Paper', rBot: 'Trail' }), strip: '' };
      if (s === 1) return { kicker: 'Pledge', html: UI.svgCounterFlow(1, 'Desk', 'Bank', { lTop: 'Investor', lMid: 'Shares', lBot: 'Pledge', mTop: 'Pune', mBot: 'AD', rMid: 'Indian', rBot: 'Loan' }), strip: '' };
      if (s === 2) return { kicker: 'Question', html: UI.svgCounterFlow(2, 'Desk', 'Who?', { lTop: 'Shares', lMid: 'Pledge', lBot: 'Loan', mTop: 'Pune', mBot: 'AD', rMid: 'RBI?', rBot: 'AD?' }), strip: '' };
      return { kicker: 'Today', kickerColor: 'amber', html: UI.svgThreeParty([
        { top: '1', mid: 'Pledges', bot: '4 Routes', color: '#62c79b', bg: '#173a2c' },
        { top: '2', mid: 'FIRMS', bot: 'LSF', color: '#e8b05c', bg: '#3b2d17' },
        { top: '3', mid: 'Docs', bot: 'Refunds', color: '#78bce8', bg: '#173347' }
      ], 3), strip: '' };
    }
  });

  // 1.2 Homework Check (14.1 – 37.8s) [N002, HOLD 23.71..29.32, N003]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 14.1,
    end: 37.8,
    beats: [17.0, 20.0, 29.32, 33.0],
    render: (t, s, inHold) => {
      if (inHold || s < 3) {
        return {
          kicker: 'Homework',
          html: UI.calcScene('Type?', [
            ['Base', '50L + 10L'],
            ['FPI', '5.5L']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Diluted',
          kickerColor: 'sky',
          html: UI.calcScene('Total', [
            ['50L + 10L', '60L'],
            ['5.5 ÷ 60', '9.17%']
          ], 0, '60L', 'sky'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('Result', [
          ['Ratio', '9.17%'],
          ['< 10%', 'FPI ✓']
        ], 1, 'FPI ✓', 'sage'),
        strip: 'FPI'
      };
    }
  });

  // 1.3 Recall — Form ECB-2 (37.8 – 56.0s) [N004, HOLD 46.60..51.26, N005a]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Recall',
    start: 37.8,
    end: 56.0,
    beats: [42.0, 51.26],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('ECB', 'Flows', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Return?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Return', 'ECB-2', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Due', '7 Days', { big: true, hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: 'Month-End',
        stripHi: 'sage'
      };
    }
  });

  // 1.4 Pune Desk Case & 3 Trays (56.0 – 91.6s) [N005b–N009, HOLD 78.86..83.44]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Pune',
    start: 56.0,
    end: 91.6,
    beats: [61.5, 65.54, 71.32, 83.44, 87.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Case',
          html: UI.svgCounterFlow(1, '₹5cr', 'Pending', { lTop: 'Meridian', lMid: '₹30L CN', lBot: 'Landed', mTop: 'Pune', mBot: 'AD', rMid: 'Shares', rBot: 'Unallotted' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Pledge',
          html: UI.svgCounterFlow(2, 'Bank', 'Loan', { lTop: 'Meridian', lMid: 'Shares', lBot: 'Pledge', mTop: 'Indian', mBot: 'Lender', rMid: 'Sahyadri', rBot: 'WC' }),
          strip: ''
        };
      }
      if (inHold || s === 2) {
        return {
          kicker: 'View?',
          html: UI.svgTwoPanel('neutral', 'A', 'RBI', 'Approval', 'B', 'AD Bank', 'Clears', '#78bce8', '#78bce8'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Trays',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Pledges', bot: 'Rule 9(8)', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'FIRMS', bot: 'LSF', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'Docs', bot: 'Refunds', color: '#78bce8', bg: '#173347' }
          ], 0),
          strip: ''
        };
      }
      return {
        kicker: 'Roadmap',
        kickerColor: 'amber',
        html: UI.svgThreeParty([
          { top: '1', mid: 'Pledges', bot: '4 Routes', color: '#62c79b', bg: '#173a2c' },
          { top: '2', mid: 'Reporting', bot: 'LSF', color: '#e8b05c', bg: '#3b2d17' },
          { top: '3', mid: 'Inflows', bot: 'Refunds', color: '#78bce8', bg: '#173347' }
        ], 3),
        strip: ''
      };
    }
  });
})();
