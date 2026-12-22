/* A16b Chapter 1: Warm-up & Karthik's Two Plans (0.0 – 78.92s) */
(function () {
  const UI = window.A16b_UI;
  const scenes = window.A16b_SCENES;

  // 1.1 Opening Hook (0.0 – 15.68s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Coimbatore → USA',
    start: 0.0,
    end: 15.68,
    beats: [4.0, 7.94, 11.16],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Karthik', html: UI.svgForexCounter(0, '2 Plans', 'USA', { rMid: 'ODI · Loan', rBot: 'Tonight?' }), strip: '' };
      if (s === 1) return { kicker: 'Plan 1', html: UI.svgForexCounter(1, '20%', 'Start-up', { rMid: 'Unlisted', rBot: 'ODI?' }), strip: '' };
      if (s === 2) return { kicker: 'Plan 2', html: UI.svgForexCounter(2, '₹5L', 'Loan', { rMid: 'NRI Son', rBot: 'US Rent?' }), strip: '' };
      return { kicker: 'Tonight', kickerColor: 'amber', html: UI.svgForexCounter(3, 'ODI', 'Travel', { rMid: '4 Parts', rBot: 'Tonight' }), strip: '' };
    }
  });

  // 1.2 Last Class Homework — TCS on Gift (15.68 – 37.18s) [N002, HOLD 23.54..28.54, N003]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 15.68,
    end: 37.18,
    beats: [19.86, 28.76, 33.2],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Homework',
          html: UI.calcScene('TCS on Gift?', [
            ['May Fees', '₹6L'],
            ['Aug Gift', '₹8L']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Homework ✓',
        kickerColor: 'sage',
        html: UI.calcScene('TCS Due', [
          ['Above ₹10L', '₹4L'],
          ['× 20%', '₹80k']
        ], 1, '₹80,000', 'sage'),
        strip: '20% TCS',
        stripHi: 'sage'
      };
    }
  });

  // 1.3 Two Classes Back — EXIM Bank Deposits (37.18 – 51.76s) [N004, HOLD 43.06..46.06, N005]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Recall',
    start: 37.18,
    end: 51.76,
    beats: [40.5, 46.06],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'EXIM Bank',
          html: `<div class="row-2">` +
            UI.card('Institution', 'EXIM Bank', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Min Deposit?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Recall ✓',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Institution', 'EXIM Bank', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Min Deposit', '12 Months', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'Now: Two Plans',
        stripHi: 'sage'
      };
    }
  });

  // 1.4 Karthik's Two Plans (51.76 – 78.92s) [N006, N007, HOLD 68.67..71.67, N008]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Two Plans',
    start: 51.76,
    end: 78.92,
    beats: [59.32, 64.5, 71.97],
    render: (t, s, inHold) => {
      if (s === 0) {
        return { kicker: 'Plan 1', html: UI.svgForexCounter(1, '20%', 'Start-up', { rMid: 'Unlisted', rBot: 'ODI?' }), strip: '' };
      }
      if (s === 1 || inHold) {
        return {
          kicker: inHold ? 'Your Call' : 'Plan 2',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', '1', '20%', 'Start-up', '2', '₹5L', 'US Rent', '#62c79b', '#e8b05c'),
          strip: '',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Keep Answer',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', '1', 'ODI', 'Start-up', '2', 'Loan', 'Travel', '#62c79b', '#e8b05c'),
        strip: '',
        stripHi: 'amber'
      };
    }
  });
})();
