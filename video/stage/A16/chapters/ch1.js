/* A16 Chapter 1: Warm-up & Mrs Lakshmi's ₹10 Lakh (0.0 – 88.34s) */
(function () {
  const UI = window.A16_UI;
  const scenes = window.A16_SCENES;

  // Scene 1.1: Opening Hook (0.0 – 16.86s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Forex Counter',
    start: 0.0,
    end: 16.86,
    beats: [4.5, 8.2, 11.6],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Coimbatore', html: UI.svgForexCounter(0, '₹10L', 'USA'), strip: '31 Dec 2026' };
      if (s === 1) return { kicker: 'Counter', html: UI.svgForexCounter(1, '₹10L', 'USA'), strip: 'FEMA · LRS' };
      if (s === 2) return { kicker: 'Purpose', html: UI.svgForexCounter(2, '₹10L', 'USA'), strip: '' };
      return { kicker: 'Tonight', kickerColor: 'amber', html: UI.svgForexCounter(3, '₹10L', 'USA'), strip: 'Outward FX', stripHi: 'amber' };
    }
  });

  // Scene 1.2: Last Class Homework — ECGC Recovery (16.86 – 38.00s) [N002, HOLD 27.42..32.42, N003]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 16.86,
    end: 38.00,
    beats: [22.0, 32.80, 35.0],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Homework',
          html: UI.calcScene('ECGC Share?', [
            ['Policy', '90% of $40k'],
            ['Recovered', '$10,000']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Homework ✓',
        kickerColor: 'sage',
        html: UI.calcScene('To ECGC', [
          ['Ratio', '90 : 10'],
          ['$10k × 90%', '$9,000']
        ], 1, '$9,000', 'sage'),
        strip: 'Shared in Loss Ratio',
        stripHi: 'sage'
      };
    }
  });

  // Scene 1.3: Two Classes Back — C2 Provision (38.00 – 55.10s) [N004, HOLD 46.98..49.98, N005]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Recall',
    start: 38.00,
    end: 55.10,
    beats: [43.0, 50.17],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Country Risk',
          html: `<div class="row-2">` +
            UI.card('Grade', 'C2 (>1%)', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Provision?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Recall ✓',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Grade', 'C2 (>1%)', { hi: 'coral', valColor: 'coral' }) +
          UI.card('Provision', '100%', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'Today: A Family',
        stripHi: 'sage'
      };
    }
  });

  // Scene 1.4: Mrs Lakshmi's ₹10 Lakh Split (55.10 – 79.62s) [N006–N008, HOLD 75.34..79.34]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Case',
    start: 55.10,
    end: 79.62,
    beats: [61.80, 69.84],
    render: (t, s, inHold) => {
      if (s === 0) {
        return { kicker: 'Coimbatore', html: UI.svgForexCounter(1, '₹10L', 'Son · USA'), strip: '' };
      }
      if (s === 1) {
        return {
          kicker: 'Split',
          html: `<div class="row-3">` +
            UI.card('Fees', '₹6L', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Rent', '₹3L', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Friend Gift', '₹1L', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Total: ₹10 Lakh',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Your Call',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'A', 'All ₹10L', 'With Gift', 'B', 'No Gift', 'Friend', '#62c79b', '#e67a68'),
        strip: 'Keep Answer',
        stripHi: 'amber'
      };
    }
  });

  // Scene 1.5: Exam Weight (79.62 – 88.34s) [N009]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Exam Weight',
    start: 79.62,
    end: 88.34,
    beats: [83.5],
    render: (t, s) => ({
      kicker: 'Exam',
      kickerColor: 'amber',
      html: `<div class="row-2">` +
        UI.card('LRS Asked', '7 of 7', { big: true, hi: 'amber', valColor: 'amber' }) +
        UI.card('Hot Areas', 'Limit · Gift · TCS', { hi: s >= 1 ? 'sage' : 'sky' }) +
        `</div>`,
      strip: 'ASKED EVERY EXAM',
      stripHi: 'amber'
    })
  });
})();
