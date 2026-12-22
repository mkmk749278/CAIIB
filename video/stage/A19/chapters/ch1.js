/* A19 Chapter 1: Warm-up & Deccan Precision's Bridge (0.0 – 98.3s) */
(function () {
  const UI = window.A19_UI;
  const scenes = window.A19_SCENES;

  // Scene 1.1: Opening Story — Deccan Precision (Hyderabad) -> $20M Plant -> Questions (0.0 – 19.5s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Deccan Precision',
    start: 0.0,
    end: 19.5,
    beats: [3.6, 8.48, 14.98],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Hyderabad', html: UI.svgBridgeStory(0, 'Branch Desk', 'New Loan', 'Abroad'), strip: '' };
      if (s === 1) return { kicker: '$20M Plant', html: UI.svgBridgeStory(1, 'Branch Desk', 'Old Cap?', 'SBLC?'), strip: '' };
      if (s === 2) return { kicker: 'Two Asks', kickerColor: 'coral', html: UI.svgBridgeStory(2, 'Old $750M?', 'SBLC?', 'Allowed?'), strip: '' };
      return { kicker: 'The Bridge', kickerColor: 'amber', html: UI.svgBridgeStory(3, 'Tonight', 'ECB 2026', 'DRs & Bonds'), strip: '' };
    }
  });

  // Scene 1.2: Homework & Recall (19.5 – 65.9s) [N002, HOLD 27.08, N003, HOLD 42.60, N004, N005]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 19.5,
    end: 65.9,
    beats: [24.0, 32.44, 38.5, 45.84, 50.5, 56.3],
    render: (t, s, inHold) => {
      if (s < 2 || (inHold && t < 32.2)) {
        return {
          kicker: 'Homework',
          html: UI.calcScene('Loan · Margin?', [
            ['Flat Cost', '₹28 Lakh'],
            ['LTV Slab', '90%']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.calcScene('Result', [
            ['Loan (90%)', '₹25.20 Lakh'],
            ['Margin (10%)', '₹2.80 Lakh']
          ], 1, '₹25.20L ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 3 || (inHold && t >= 42.4 && t < 45.7)) {
        return {
          kicker: 'Recall',
          html: UI.calcScene('FX Risk?', [
            ['Account', 'FCNR(B)'],
            ['Who Bears?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'FCNR(B)',
          kickerColor: 'sage',
          html: UI.calcScene('Verified', [
            ['FX Risk', 'Bank Bears'],
            ['Repayment', 'Foreign']
          ], 1, 'Bank ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Exam',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Frequency', '4/7 Cycles', 'High', 'Shift', 'Feb 2026', 'Overhaul', '#78bce8', '#e8b05c'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Two Lanes',
        kickerColor: 'sky',
        html: UI.svgTwoPanel('both', 'Lane 1', 'ECB 2026', '6 Booths', 'Lane 2', 'DRs & Bonds', 'ADR·GDR·IDR·Masala', '#78bce8', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 1.3: Deccan Precision File & Two Questions (65.9 – 98.3s) [N006, N007, HOLD 86.13, N008]
  scenes.push({
    chapter: 'Opening',
    kicker: 'Case File',
    start: 65.9,
    end: 98.3,
    beats: [75.84, 89.46, 94.0],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Deccan File',
          html: UI.svgBridgeStory(1, 'New Plant', '$20M', 'Auto Parts'),
          strip: ''
        };
      }
      if (s === 1 || (inHold && t >= 86.0 && t < 89.3)) {
        return {
          kicker: 'Your Call',
          html: UI.svgTwoPanel('neutral', 'Question 1', '$750M Cap?', 'Still Active?', 'Question 2', 'Bank SBLC?', 'Allowed?'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Outdated',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Old', 'Pre-2026', 'Stale', 'Today', '2026 Law', '6 Booths', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: '6 Booths',
        kickerColor: 'amber',
        html: UI.svgThreeParty([
          { top: 'Foreign', mid: 'Lenders', bot: 'Abroad', color: '#78bce8', bg: '#173347' },
          { top: 'Bridge', mid: '6 Booths', bot: '2026 Rules', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'Indian', mid: 'Borrower', bot: 'Deccan', color: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });
})();
