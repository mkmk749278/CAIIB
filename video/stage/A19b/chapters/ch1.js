/* A19b Chapter 1: Warm-up & Opening Case (0.0 – 118.26s) */
(function () {
  const UI = window.A19b_UI;
  const scenes = window.A19b_SCENES;

  // Scene 1.1: Opening Story — Singapore VC -> Pune Startup (0.0 – 22.1s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Opening',
    start: 0.0,
    end: 22.1,
    beats: [6.56, 10.7, 17.0],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Singapore VC', html: UI.svgMeridianFlow(0, 'Stake', '8% + Notes', 'Unlisted'), strip: '' };
      if (s === 1) return { kicker: 'Pune Startup', html: UI.svgMeridianFlow(1, 'Unlisted', '8% Equity', 'FDI / FPI?'), strip: '' };
      if (s === 2) return { kicker: 'FDI or FPI?', kickerColor: 'coral', html: UI.svgMeridianFlow(2, 'Question', 'FDI vs FPI', '8% Stake'), strip: '' };
      return { kicker: 'Equity Lane', kickerColor: 'amber', html: UI.svgMeridianFlow(3, 'Today', 'Equity Lane', 'NDI Rules'), strip: '' };
    }
  });

  // Scene 1.2: Homework & Recall — ECB-2 LSF + MAM + s.6(2A) (22.1 – 83.2s) [N001a..N005]
  // Holds: 33.30 (5s), 57.77 (3s), 72.78 (3s)
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 22.1,
    end: 83.2,
    beats: [38.64, 52.0, 60.98, 67.04, 75.92],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 38.5)) {
        return {
          kicker: 'ECB-2 LSF?',
          html: UI.calcScene('LSF?', [
            ['Amount', '₹32 cr'],
            ['Delay', '9 Months']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.calcScene('Total LSF', [
            ['0.025% × 3/4', '₹60,000'],
            ['+ Flat Fee', '₹7,500']
          ], 1, '₹67,500', 'sage'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 57.5 && t < 60.9)) {
        return {
          kicker: 'ECB 2026',
          html: UI.calcScene('MAM?', [
            ['Recall', 'ECB 2026'],
            ['Min Maturity', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'ECB 2026',
          kickerColor: 'sage',
          html: UI.calcScene('Standard', [
            ['Min Maturity', '3 Years'],
            ['Ceiling', '$1B / 300%']
          ], 1, '3 Years', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 72.5 && t < 75.9)) {
        return {
          kicker: 'FEMA s.6(2A)',
          html: UI.svgTwoPanel('both', 'FEMA s.6(2A)', 'Non-Debt', 'Who Rules?', 'Debt', 'RBI', 'Regulates', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      return {
        kicker: 'Split Role',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'Central Govt', 'NDI Rules', 'Notifies', 'RBI', 'Administers', '& Debt', '#e8b05c', '#62c79b'),
        strip: 'FEMA s.6(2A)',
        stripHi: 'sage'
      };
    }
  });

  // Scene 1.3: Meridian Case & 4 Toll Booths (83.2 – 118.26s) [N006..N010]
  // Hold: 108.93 (4s)
  scenes.push({
    chapter: 'Opening',
    kicker: 'Case File',
    start: 83.2,
    end: 118.26,
    beats: [91.28, 97.54, 103.32, 113.16],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Pune Case',
          html: UI.svgMeridianFlow(1, 'Unlisted', 'Startup', 'Pune'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Two Tranches',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Equity', '₹5 cr', '8% Stake', 'Notes', '₹30 lakh', 'Convertible', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 2 || s === 3 || (inHold && t >= 108.5)) {
        return {
          kicker: 'Your Call?',
          kickerColor: 'coral',
          html: UI.svgTwoPanel(s === 2 ? 'left' : 'right', 'Side A', 'FPI?', '8% < 10%', 'Side B', 'FDI?', 'Unlisted', '#e67a68', '#62c79b'),
          strip: 'OPENING PUZZLE',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Equity Lane',
        kickerColor: 'amber',
        html: UI.svgFourNodes([
          { n: '1 · Who', v: 'Investor', col: '#78bce8', bg: '#173347' },
          { n: '2 · What', v: 'Entity', col: '#e8b05c', bg: '#3b2d17' },
          { n: '3 · How', v: 'Instrument', col: '#62c79b', bg: '#173a2c' },
          { n: '4 · Where', v: 'Sectors', col: '#e67a68', bg: '#3f201b' }
        ], 4),
        strip: 'EQUITY LANE',
        stripHi: 'amber'
      };
    }
  });
})();
