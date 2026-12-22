/* A15 Chapter 4: Country-Risk Numericals & Bank Case (472.7 – 728.0s) */
(function () {
  const UI = window.A15_UI;
  const scenes = window.A15_SCENES;

  // Scene 4.1: Sum 1 — Country Y (B2) (472.7 – 523.1s) [N042–N045, HOLDS 482.79+8s, 502.33+12s]
  scenes.push({
    chapter: 'Numericals',
    kicker: 'Sum 1',
    start: 472.7,
    end: 523.1,
    beats: [478.0, 491.0, 496.76, 514.48, 519.0],
    render: (t, s, inHold) => {
      if (s < 2) {
        return {
          kicker: 'Trigger',
          html: UI.calcScene('Needed?', [
            ['Assets', '₹2,00,000 cr'],
            ['Y (B2)', '₹3,000 cr']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Cleared',
          kickerColor: 'sage',
          html: UI.calcScene('Trigger', [
            ['3k ÷ 2L', '1.5%'],
            ['≥ 1%', 'Yes ✓']
          ], 1, '1.5% ✓', 'sage'),
          strip: ''
        };
      }
      if (inHold || s === 3) {
        return {
          kicker: 'Split',
          kickerColor: 'amber',
          html: UI.calcScene('Total?', [
            ['LT · 20%', '₹2,000 cr'],
            ['ST · 5%', '₹1,000 cr']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Working',
          html: UI.calcScene('Working', [
            ['LT', '₹400 cr'],
            ['ST', '₹50 cr']
          ], 1, '₹450 cr', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Answer',
        kickerColor: 'sage',
        html: UI.calcScene('Total', [
          ['LT', '₹400 cr'],
          ['ST', '₹50 cr']
        ], 1, '₹450 cr', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 4.2: Sum 2 — Country X (C1) Trap (523.1 – 555.3s) [N046–N047a, HOLD 532.86+8s]
  scenes.push({
    chapter: 'Numericals',
    kicker: 'Sum 2',
    start: 523.1,
    end: 555.3,
    beats: [528.0, 540.86, 546.0, 550.7],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Turn',
          kickerColor: 'amber',
          html: UI.calcScene('Prov?', [
            ['Assets', '₹2,00,000 cr'],
            ['X (C1)', '₹1,500 cr']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2 || s === 3) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: UI.calcScene('Result', [
            ['1.5k ÷ 2L', '0.75%'],
            ['< 1%', 'Nil']
          ], 1, 'Nil', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Watched',
        kickerColor: 'sky',
        html: UI.svgTwoPanel('both', 'Watch', 'Tracked', 'Always', 'Provision', 'Nil', '< 1%', '#78bce8', '#62c79b'),
        strip: ''
      };
    }
  });

  // Scene 4.3: Full Bank Case — Setup & Step 1 (555.3 – 629.0s) [N047b–N047f, HOLD 605.32+8s]
  scenes.push({
    chapter: 'Bank Case',
    kicker: 'Case',
    start: 555.3,
    end: 629.0,
    beats: [561.28, 574.8, 591.76, 613.5, 621.0],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Case',
          html: `<div class="row-1">` +
            UI.card('Bank Case', 'Strip Distractors', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Data',
          html: `<div class="row-2">` +
            UI.card('Assets', '₹2.5L cr', { hi: 'sky', valColor: 'sky' }) +
            UI.card('M (C1)', '₹4,600 cr', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Breakup',
          html: UI.svgThreeParty([
            { top: 'LCs', mid: '₹1,000 cr', bot: 'Non-fund', color: '#e67a68', bg: '#3f201b' },
            { top: 'NFE', mid: '₹3,600 cr', bot: 'Funded', color: '#62c79b', bg: '#173a2c' },
            { top: 'ST', mid: '₹1,200 cr', bot: '< 180d', color: '#e8b05c', bg: '#3b2d17' }
          ], 3, 'fwd'),
          strip: ''
        };
      }
      if (inHold || s === 3) {
        return {
          kicker: 'Step 1',
          kickerColor: 'amber',
          html: UI.calcScene('Trigger?', [
            ['India', '₹8,000 cr'],
            ['M Test', 'NFE %?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Step 1',
        kickerColor: 'sage',
        html: UI.calcScene('Trigger', [
          ['NFE', '₹3,600 cr'],
          ['÷ 2.5L', '1.44% ✓']
        ], 1, '1.44% ✓', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 4.4: Bank Case — Step 2 Provision (629.0 – 674.8s) [N047g–N047h, HOLD 642.71+12s]
  scenes.push({
    chapter: 'Bank Case',
    kicker: 'Step 2',
    start: 629.0,
    end: 674.8,
    beats: [654.98, 663.5, 670.5],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Step 2',
          kickerColor: 'amber',
          html: UI.calcScene('C1 · 25%', [
            ['NFE', '₹3,600 cr'],
            ['ST', '₹1,200 cr']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Long-Term',
          html: UI.calcScene('LT', [
            ['2,400 × 25%', '₹600 cr'],
            ['ST', 'Next']
          ], 0, '₹600 cr', 'sky'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Short-Term',
          html: UI.calcScene('ST', [
            ['LT', '₹600 cr'],
            ['ST (6.25%)', '₹75 cr']
          ], 1, '₹75 cr', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('Total', [
          ['LT', '₹600 cr'],
          ['ST', '₹75 cr']
        ], 1, '₹675 cr', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 4.5: Bank Case — Step 3 India & Quick Test (674.8 – 728.0s) [N047i–N049, HOLDS 685.66, 701.56, 715.06]
  scenes.push({
    chapter: 'Bank Case',
    kicker: 'Step 3',
    start: 674.8,
    end: 728.0,
    beats: [689.96, 696.06, 704.82, 708.0, 719.34],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'India',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('India (3.2%)', 'Provision?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Home',
          kickerColor: 'sage',
          html: `<div class="row-1">` +
            UI.card('India', 'Nil (₹0)', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Home Country',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Test 1',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('ECGC List', 'How Many?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: `<div class="row-1">` +
            UI.card('ECGC', '7 Grades', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (inHold || s === 4) {
        return {
          kicker: 'Test 2',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Blocked FX', 'Which Risk?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Both',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Answer', 'Both ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('Rule', 'Go By Letter', { hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: ''
      };
    }
  });
})();
