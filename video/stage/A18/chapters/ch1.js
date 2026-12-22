/* A18 Chapter 1: Warm-up & Vikram's Two Doors (0.0 – 97.6s) */
(function () {
  const UI = window.A18_UI;
  const scenes = window.A18_SCENES;

  // Scene 1.1: Opening Story — Vikram London -> Pune -> NRE Deposit (0.0 – 19.2s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Vikram',
    start: 0.0,
    end: 19.2,
    beats: [4.28, 9.44, 13.52],
    render: (t, s) => {
      if (s === 0) return { kicker: 'London 6y', html: UI.svgVikramReturn(0, 'NRE Deposit', 'Wait?', 'March?'), strip: '' };
      if (s === 1) return { kicker: 'Pune 1 Nov', html: UI.svgVikramReturn(1, 'NRE Deposit', 'Wait?', 'March?'), strip: '' };
      if (s === 2) return { kicker: 'NRE Till Mar?', kickerColor: 'coral', html: UI.svgVikramReturn(2, 'NRE Deposit', 'Till March?', 'Allowed?'), strip: '' };
      return { kicker: '2 Doors', kickerColor: 'amber', html: UI.svgVikramReturn(3, 'Today', 'FEMA + IT', 'NRI Loans'), strip: '' };
    }
  });

  // Scene 1.2: Homework — FCNR(B) $25,000 + LRS Limit (19.2 – 58.3s) [N002, HOLD 27.08, N003, HOLD 44.02, N004]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 19.2,
    end: 58.3,
    beats: [23.5, 33.27, 39.8, 47.22, 52.0],
    render: (t, s, inHold) => {
      if (s < 2 || (inHold && t < 33.2)) {
        return {
          kicker: 'FCNR(B)',
          html: UI.calcScene('Interest?', [
            ['FCNR(B)', '$25,000 · 4%'],
            ['Tenor', '365 Days']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.calcScene('Maturity', [
            ['Interest', '$1,024.45'],
            ['Maturity', '$26,024.45']
          ], 1, '$26,024.45', 'sage'),
          strip: ''
        };
      }
      if (s === 3 || (inHold && t >= 43.8 && t < 47.2)) {
        return {
          kicker: 'LRS Limit?',
          html: UI.calcScene('Per FY?', [
            ['Recall', 'LRS Limit'],
            ['Annual Cap', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'LRS Cap',
          kickerColor: 'sage',
          html: UI.calcScene('LRS Limit', [
            ['Per FY', '$250,000'],
            ['Status', 'Verified ✓']
          ], 1, '$250,000', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Exam',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', '2023–26', 'NRI', 'Tested', 'Focus', '2 Doors', 'Loans', '#e8b05c', '#62c79b'),
        strip: 'EXAM',
        stripHi: 'amber'
      };
    }
  });

  // Scene 1.3: Goal & Vikram's Branch File (58.3 – 97.6s) [N005, N006, N007, HOLD 83.45, N008, HOLD 94.72]
  scenes.push({
    chapter: 'Opening',
    kicker: 'Goal',
    start: 58.3,
    end: 97.6,
    beats: [67.25, 75.61, 86.71],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Goal',
          html: UI.svgThreeParty([
            { top: 'Door1', mid: 'FEMA', bot: 'Intent', color: '#78bce8', bg: '#173347' },
            { top: 'Door2', mid: 'IT2025', bot: 'Days', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Branch', mid: 'Loans', bot: 'Flats', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Vikram File',
          html: UI.svgVikramReturn(1, 'NRE File', '1 Nov 2026', 'Permanent'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t < 86.7)) {
        return {
          kicker: 'Ask',
          kickerColor: 'amber',
          html: UI.svgVikramReturn(2, 'NRE', 'Till Mar?', 'Status?'),
          strip: ''
        };
      }
      return {
        kicker: 'Verdict?',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'FEMA', 'Resident?', '1 Nov', 'IT2025', 'Same?', 'Or Not?', '#78bce8', '#e8b05c'),
        strip: ''
      };
    }
  });
})();
