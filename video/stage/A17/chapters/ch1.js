/* A17 Chapter 1: Warm-up & Who Can Open (0.0 – 232.0s) */
(function () {
  const UI = window.A17_UI;
  const scenes = window.A17_SCENES;

  // 1.1 Opening Hook — Meera in Dubai & Kochi (0.0 – 15.05s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Meera',
    start: 0.0,
    end: 15.05,
    beats: [4.3, 8.2, 11.6],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Meera', html: UI.svgCounterFlow(0, 'Salary', 'Kochi', { lTop: 'Dubai', lMid: 'Meera', lBot: 'Nurse', mTop: 'Sends', mBot: 'Kochi', rMid: 'Salary', rBot: 'Abroad' }), strip: '' };
      if (s === 1) return { kicker: 'Inflows', html: UI.svgCounterFlow(1, 'Rent', 'NRE?', { lTop: 'Dubai', lMid: 'Salary', lBot: 'FX', mTop: 'Kochi', mBot: 'Rent', rMid: 'NRE?', rBot: 'Both?' }), strip: '' };
      if (s === 2) return { kicker: 'Counter', html: UI.svgCounterFlow(2, 'Branch', 'NRE?', { lTop: 'Meera', lMid: 'Both', lBot: 'Inflows', mTop: 'Kochi', mBot: 'Rule', rMid: 'NRE?', rBot: 'Allowed?' }), strip: '' };
      return { kicker: 'Today', kickerColor: 'amber', html: UI.svgFourDrawers(4, ['NRE', 'NRO', 'FCNR(B)', 'SNRR'], ['1', '2', '3', '4']), strip: 'Four Drawers', stripHi: 'amber' };
    }
  });

  // 1.2 Homework Check — LRS Jar Left (15.05 – 30.8s) [N002, HOLD 23.15..28.15, N003a]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 15.05,
    end: 30.8,
    beats: [18.5, 20.2, 28.46],
    render: (t, s, inHold) => {
      if (inHold || s < 3) {
        return {
          kicker: 'Homework',
          html: UI.calcScene('Left?', [
            ['Fees + ODI', '$60k + $40k'],
            ['Loan', '+ $50k']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved ✓',
        kickerColor: 'sage',
        html: UI.calcScene('Left', [
          ['Used', '$150,000'],
          ['$250k − $150k', '$100,000']
        ], 1, '$100,000', 'sage'),
        strip: '$100,000',
        stripHi: 'sage'
      };
    }
  });

  // 1.3 Recall — Travel Forex Cash Cap (30.8 – 42.0s) [N003b, HOLD 35.07..38.07, N004a]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Recall',
    start: 30.8,
    end: 42.0,
    beats: [38.28],
    render: (t, s, inHold) => {
      if (inHold || s < 1) {
        return {
          kicker: 'Forex',
          html: `<div class="grid-2">` +
            UI.card('Travel', 'Cash Cap', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Max?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Recall ✓',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Travel', 'Cash Cap', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Limit', '< ₹50,000', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'Per Journey',
        stripHi: 'sage'
      };
    }
  });

  // 1.4 Today's Stakes & Meera Counter Setup (42.0 – 82.2s) [N004b, N005, N006, N007, HOLD 68.02..71.02, N008, HOLD 79.21..82.21]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Exam',
    start: 42.0,
    end: 82.2,
    beats: [48.48, 55.32, 61.44, 71.42],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Stakes',
          kickerColor: 'amber',
          html: `<div class="hero-panel hi-amber">` +
            `<div class="chalk">NRI Accounts</div>` +
            `<div class="c-val">Recent Papers</div>` +
            `<div class="c-sub">Dec 2026</div>` +
            `</div>`,
          strip: 'ASKED IN EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Goal',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(4, ['NRE', 'NRO', 'FCNR(B)', 'SNRR'], ['1', '2', '3', '4']),
          strip: 'One Cabinet'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Kochi',
          html: UI.svgCounterFlow(1, 'Rent', 'Counter', { lTop: 'Dubai', lMid: 'Salary', lBot: 'FX', mTop: 'Kochi', mBot: 'Flat', rMid: 'Drawer?', rBot: 'Which?' }),
          strip: ''
        };
      }
      if (s === 3 || (inHold && t < 71.2)) {
        return {
          kicker: 'Meera',
          html: `<div class="grid-2">` +
            UI.card('Salary', 'Dubai', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Rent', 'NRE?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Call',
        kickerColor: 'amber',
        html: `<div class="grid-2">` +
          UI.card('A', 'NRE?', { big: true, hi: 'active' }) +
          UI.card('B', 'NRO?', { big: true, hi: 'active' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 1.5 Who Can Open — FEMA s.2(v), 182d Trap, Students, s.2(w) (82.2 – 130.8s) [N009-N013, HOLD 117.65..120.65]
  scenes.push({
    chapter: 'Who Can Open',
    kicker: 'Sec 2(v)',
    start: 82.2,
    end: 130.8,
    beats: [90.32, 95.8, 100.48, 109.08, 114.2, 120.84, 125.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Sec 2(v)',
          html: `<div class="grid-2">` +
            UI.card('Resident', '> 182 Days', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Period', 'Last FY', { big: true, hi: 'active' }) +
            `</div>`,
          strip: 'FEMA 2(v)'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Wrong', 'Wait 182d', { hi: 'coral', strike: true }) +
            UI.card('Rule', 'Immediate', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Day 1 NRI',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Job', bot: 'Abroad', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'Business', bot: 'Abroad', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'Uncertain', bot: 'Stay', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Students',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Students', 'Abroad', { hi: 'sky', valColor: 'sky' }) +
            UI.card('RBI', 'NRI ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Uncertain Period',
          stripHi: 'sky'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Sec 2(w)',
          html: `<div class="grid-2">` +
            UI.card('Outside', 'PROI', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('FEMA', 'Sec 2(w)', { big: true, hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5 || inHold) {
        return {
          kicker: 'Check',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Meera', 'Dubai', { hi: 'sky', valColor: 'sky' }) +
            UI.card('NRI Day 1?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Day 1 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Meera', 'Yes ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('NRI', 'Citizen', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Indian Passport',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'NRI',
        kickerColor: 'sage',
        html: `<div class="hero-panel hi-sage">` +
          `<div class="chalk sage">NRI</div>` +
          `<div class="c-val">Non-Resident + Passport</div>` +
          `</div>`,
        strip: 'Indian Citizen',
        stripHi: 'sage'
      };
    }
  });

  // 1.6 PIO, OCI & OCB (130.8 – 189.0s) [N014-N019]
  scenes.push({
    chapter: 'Who Can Open',
    kicker: 'PIO · OCI · OCB',
    start: 130.8,
    end: 189.0,
    beats: [141.8, 152.36, 161.18, 170.68, 179.98],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'PIO',
          html: `<div class="grid-2">` +
            UI.card('Foreign', 'Lineage', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Excluded', 'Pak · Bang', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'Or Spouse'
        };
      }
      if (s === 1) {
        return {
          kicker: 'OCI',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Sec 7A', 'Inside PIO', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Spouse', '2 Yrs', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Registered Marriage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Date',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('9 Jan 2015', 'PIO Ended', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('All PIO', 'Deemed OCI', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '9 Jan 2015',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('OCI', 'Citizen', { hi: 'coral', strike: true }) +
            UI.card('Status', 'Foreign', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 4) {
        return {
          kicker: 'OCB',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('60%+ NRI', 'OCB', { big: true, hi: 'active' }) +
            UI.card('16 Sep 2003', 'Closed', { big: true, hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'Derecognised',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'OCB',
        kickerColor: 'coral',
        html: `<div class="grid-2">` +
          UI.card('Fresh A/c', 'Barred ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
          UI.card('Erstwhile', 'FDI + RBI', { hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: 'No Fresh OCB',
        stripHi: 'coral'
      };
    }
  });

  // 1.7 Chapter 1 Quick Checks (189.0 – 232.0s) [N020-N023, HOLDS 196.7, 205.6, 217.1]
  scenes.push({
    chapter: 'Who Can Open',
    kicker: 'Check',
    start: 189.0,
    end: 232.0,
    beats: [200.04, 202.3, 208.74, 211.0, 220.28, 224.2],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 200.0)) {
        return {
          kicker: '1 / 3',
          html: `<div class="grid-2">` +
            UI.card('Meera', 'Dubai Job', { hi: 'sky', valColor: 'sky' }) +
            UI.card('When NRI?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '1 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Meera', 'Dubai Job', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Answer', 'Departure ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Immediate',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 208.7)) {
        return {
          kicker: '2 / 3',
          html: `<div class="grid-2">` +
            UI.card('OCI', 'Citizen?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Answer?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '2 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('OCI', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Status', 'Foreign', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Foreign National',
          stripHi: 'sage'
        };
      }
      if (s === 4 || inHold) {
        return {
          kicker: '3 / 3',
          html: `<div class="grid-2">` +
            UI.card('New OCB', 'NRO?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '3 ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('New OCB', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Closed', '2003', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '2003',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: 'NRI', mid: 'Passport', bot: 'Indian', color: '#62c79b', bg: '#173a2c' },
          { top: 'OCI', mid: 'Foreign', bot: 'National', color: '#78bce8', bg: '#173347' },
          { top: 'OCB', mid: 'Closed', bot: '2003', color: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: ''
      };
    }
  });
})();
