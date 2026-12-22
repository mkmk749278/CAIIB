/* A18 Chapter 2: Door 1 — FEMA Residency (97.6 – 242.6s) */
(function () {
  const UI = window.A18_UI;
  const scenes = window.A18_SCENES;

  // Scene 2.1: FEMA s. 2(v) Base Rule & Intention Override (97.6 – 144.9s) [N009, N010, N011, N011a, N011b]
  scenes.push({
    chapter: 'Door 1 · FEMA',
    kicker: 'Base Rule',
    start: 97.6,
    end: 144.9,
    beats: [107.33, 117.63, 128.79, 137.37],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'FEMA s. 2(v)',
          html: UI.svgTwoPanel('left', 'Base Rule', '> 182 Days', 'Preceding FY', 'Direction', 'Looks Back', 'Prior Year', '#78bce8', '#8d99a6'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Intention Wins',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('right', 'Days Only?', 'WRONG ✗', 'Not Enough', 'Override', 'Intention', 'Flips Day 1', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Going Abroad',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('left', 's. 2(v)(i)(A)', 'Leave India', 'Job / Business', 'Verdict', 'Non-Resident', 'Day 1 ✓', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Students Abroad',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Uncertain Period', 'Students', 'Study Abroad', 'FEMA Status', 'Non-Resident', 'Day 1 ✓', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Dec2026',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Son US', 'Working', 'NR Day1', 'Daughter', 'Study', 'NR Day1', '#e8b05c', '#62c79b'),
        strip: 'EXAM',
        stripHi: 'amber'
      };
    }
  });

  // Scene 2.2: Returning to India, Vikram Check & Tourist Trap (144.9 – 197.4s) [N012, N013, HOLD 162.01, N014, N015, HOLD 182.89, N016]
  scenes.push({
    chapter: 'Door 1 · FEMA',
    kicker: 'Returning',
    start: 144.9,
    end: 197.4,
    beats: [156.01, 165.25, 173.99, 186.25],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 's. 2(v)(i)(B)',
          html: UI.svgTwoPanel('right', 'Return India', 'Job / Permanent', 'Uncertain Stay', 'FEMA Status', 'Resident', 'Day 1 ✓', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1 || (inHold && t < 165.2)) {
        return {
          kicker: 'Check',
          kickerColor: 'amber',
          html: UI.svgVikramReturn(2, '1 Nov', 'Resident?', 'FEMA?'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Day 1',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', '1 Nov', 'Resident✓', 'Now', 'NRE', 'Convert', 'Res/RFC', '#62c79b', '#e8b05c'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 3 || (inHold && t >= 182.8 && t < 186.2)) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', '200d', 'Tourist', 'No Intent', 'FEMA', 'Res?', 'Or NR?', '#e67a68', '#e8b05c'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'NR',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', '200d', 'Still NR✓', 'No Intent', 'Onus', 'Person', 'Proves', '#62c79b', '#78bce8'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 2.3: Door 1 Tested & Anchor (197.4 – 242.6s) [N017, HOLD 205.72, N018, HOLD 216.63, N019, HOLD 230.18, N020]
  scenes.push({
    chapter: 'Door 1 · FEMA',
    kicker: 'Door 1 Drill',
    start: 197.4,
    end: 242.6,
    beats: [208.99, 212.0, 219.89, 224.0, 233.33, 236.5],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 208.9)) {
        return {
          kicker: 'Q1 · Year?',
          html: UI.calcScene('Which Year?', [
            ['FEMA Base', '> 182 Days'],
            ['Check', 'Current or Prior?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Preceding FY',
          kickerColor: 'sage',
          html: UI.calcScene('Q1 Answer', [
            ['FEMA Base', '> 182 Days'],
            ['Year', 'Preceding FY ✓']
          ], 1, 'Prior FY', 'sage'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 216.6 && t < 219.8)) {
        return {
          kicker: 'Q2 · Tourist?',
          html: UI.calcScene('Resident?', [
            ['Foreign Nat.', '200d Tourist'],
            ['FEMA Status', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'No · NR',
          kickerColor: 'sage',
          html: UI.calcScene('Q2 Answer', [
            ['Tourist 200d', 'No Intent'],
            ['Status', 'Non-Resident ✓']
          ], 1, 'NO', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 230.1 && t < 233.3)) {
        return {
          kicker: 'Q3 · NRO?',
          html: UI.calcScene('When?', [
            ['Vikram 1 Nov', 'Permanent Return'],
            ['NRO Redesignate', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Immediately',
          kickerColor: 'sage',
          html: UI.calcScene('Q3 Answer', [
            ['1 Nov Return', 'Resident Day 1'],
            ['NRO', 'Immediately ✓']
          ], 1, 'Day 1', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'FEMA', '>182d', 'Prior FY', 'Intent', 'Move', 'Day 1', '#78bce8', '#e8b05c'),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });
})();
