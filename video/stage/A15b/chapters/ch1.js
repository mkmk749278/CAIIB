/* A15b Chapter 1: Warm-up & The Bank's Side (0.0 – 77.6s) */
(function () {
  const UI = window.A15b_UI;
  const scenes = window.A15b_SCENES;

  // Scene 1.1: Opening Hook (0.0 – 11.4s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Bank Desk',
    start: 0.0,
    end: 11.4,
    beats: [3.6, 7.2],
    render: (t, s) => {
      if (s === 0) return { kicker: '₹50 Lakh PC', html: UI.svgBankDesk(0, 'Lender', 'Who?', 'Bank Risk'), strip: '' };
      if (s === 1) return { kicker: 'Tiruppur', html: UI.svgBankDesk(1, 'Lender', 'Who?', 'Bank Risk'), strip: '' };
      return { kicker: 'Bank Side', kickerColor: 'amber', html: UI.svgBankDesk(2, 'Protects', 'Lender?', 'Today'), strip: '' };
    }
  });

  // Scene 1.2: Last Class Homework (11.4 – 29.4s) [N002, HOLD 19.38, N003]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 11.4,
    end: 29.4,
    beats: [15.9, 25.26, 27.6],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'SSP Loss',
          html: UI.calcScene('ECGC Pays?', [
            ['Loss', '$50,000'],
            ['SSP Cover', '?']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '80% Paid',
          kickerColor: 'sage',
          html: UI.calcScene('Paid', [
            ['Loss', '$50,000'],
            ['80% SSP', '$40,000']
          ], 1, '$40,000', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Her Share',
        kickerColor: 'amber',
        html: UI.calcScene('She Bears', [
          ['ECGC 80%', '$40,000'],
          ['Exporter 20%', '$10,000']
        ], 1, '$10,000', 'amber'),
        strip: ''
      };
    }
  });

  // Scene 1.3: Factoring Recall (29.4 – 42.1s) [N004, HOLD 35.62, N005]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Recall',
    start: 29.4,
    end: 42.1,
    beats: [32.0, 39.12],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'With Recourse',
          html: UI.svgTwoPanel('left', 'Factoring', 'With Recourse', 'Buyer Fails', 'Risk?', '?', 'Who Keeps'),
          strip: ''
        };
      }
      return {
        kicker: 'Seller Risk',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'With Recourse', 'Factor', 'Comes Back', 'Risk Stays', 'Seller', 'Confirmed'),
        strip: ''
      };
    }
  });

  // Scene 1.4: Tiruppur Bank Question & Exam Weight (42.1 – 77.6s) [N006, N007, N008 HOLD 62.16, N009]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Bank Risk',
    start: 42.1,
    end: 77.6,
    beats: [48.66, 57.98, 66.76, 71.0],
    render: (t, s, inHold) => {
      if (s === 0) return { kicker: 'Tiruppur', html: UI.svgBankDesk(0, 'Packing', '₹50 Lakh', 'Shirts'), strip: '' };
      if (s === 1) return { kicker: 'Default?', kickerColor: 'coral', html: UI.svgBankDesk(2, 'She Fails', 'Who Pays?', 'Bank Loan'), strip: '' };
      if (inHold || s === 2) {
        return {
          kicker: 'Call',
          html: UI.svgTwoPanel('both', 'Option A', 'Her Policy?', 'Exporter', 'Option B', 'Alone?', 'Bank Risk'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Exam',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('left', 'ECGC', '4/7', 'Exams', 'EXIM', '4–5 Qs', 'Jun26', '#e8b05c', '#62c79b'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'High Yield',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'ECGC', '4/7', 'Exams', 'EXIM', 'Jun/Dec', '2026', '#e8b05c', '#62c79b'),
        strip: 'EXAM',
        stripHi: 'amber'
      };
    }
  });
})();
