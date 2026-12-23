/* A21 Chapter 1: Warm-up, Homework & Opening Story (0.0 – 96.0s) */
(function () {
  const UI = window.A21_UI;
  const scenes = window.A21_SCENES;

  // 1.1 Opening Hook (0.0 – 17.5s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Bengaluru',
    start: 0.0,
    end: 17.5,
    beats: [4.2, 7.6, 12.9],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Bengaluru',
          html: UI.svgCounterFlow(0, 'USD', 'Singapore', {
            lTop: 'Ramesh', lMid: 'Bengaluru', lBot: 'Traveller',
            mTop: 'Needs', mBot: 'USD',
            rMid: 'Singapore', rBot: 'Conference'
          }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '3 Counters',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Airport', bot: 'Money-Changer' },
            { top: '2', mid: 'Bank', bot: 'AD Branch' },
            { top: '3', mid: 'Travel', bot: 'Agent' }
          ], 1),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '3 Counters',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Airport', bot: 'Money-Changer', color: '#78bce8', bg: '#183044' },
            { top: '2', mid: 'Bank', bot: 'AD Branch', color: '#62c79b', bg: '#173a2c' },
            { top: '3', mid: 'Travel', bot: 'Agent?', color: '#e8b05c', bg: '#2c2415' }
          ], 2),
          strip: ''
        };
      }
      return {
        kicker: 'Referees',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Leave', 'Counter', 'Desk', 'Meet', 'Referees', 'RBI/FEMA', '#78bce8', '#62c79b'),
        strip: ''
      };
    }
  });

  // 1.2 Homework Check — GIFT City RDRR (17.5 – 35.5s) [N001a, HOLD 25.54..30.60, N002a]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 17.5,
    end: 35.5,
    beats: [21.3, 30.90, 33.4],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Homework',
          html: UI.calcScene('RDRR?', [
            ['Indiv Dep', '$6.2M'],
            ['Rate', '3% Daily']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('Reserve', [
          ['$6.2M × 3%', '$186,000'],
          ['Status', '3% Daily ✓']
        ], s === 2 ? 0 : 1, '$186,000 ✓', 'sage'),
        strip: '$186,000'
      };
    }
  });

  // 1.3 Recall 1 — GIFT City IBU (35.5 – 51.8s) [N002b, HOLD 40.70..43.78, N003]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Recall',
    start: 35.5,
    end: 51.8,
    beats: [38.2, 44.08, 47.6],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('GIFT City', 'IBU', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Regulator?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'IFSCA ✓',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Regulator', 'IFSCA ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Not RBI', 'Unified', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'IFSCA'
        };
      }
      return {
        kicker: 'FEMA Status',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Regulator', 'IFSCA ✓', { hi: 'sage', valColor: 'sage' }) +
          UI.card('Under FEMA', 'Non-Resident', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 1.4 Recall 2 — FDI Share Allotment & Promise (51.8 – 72.1s) [N004, HOLD 58.41..61.41, N005, N007]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Recall',
    start: 51.8,
    end: 72.1,
    beats: [55.2, 61.71, 64.5, 68.02],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'FDI Recall',
          html: `<div class="grid-2">` +
            UI.card('FDI Shares', 'Allotment', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Time Limit?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '60 Days',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Allot Within', '60 Days ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('From', 'Receipt', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '+15 Days',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Allotment', '60 Days ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Refund Window', '+15 Days', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Goal',
        kickerColor: 'sky',
        html: UI.svgFourDrawers(4, ['RBI', 'FEMA', 'AD Rules', 'FEDAI'], ['Law', 'Penalties', '2026', 'Global']),
        strip: ''
      };
    }
  });

  // 1.5 Mr Ramesh's 3 Counters (72.1 – 96.0s) [N008–N010, HOLD 91.70..95.82]
  scenes.push({
    chapter: 'Opening Case',
    kicker: 'Ramesh',
    start: 72.1,
    end: 96.0,
    beats: [78.88, 82.0, 85.94, 89.2],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Bengaluru',
          html: UI.svgCounterFlow(1, 'USD', 'Singapore', {
            lTop: 'Ramesh', lMid: 'Bengaluru', lBot: 'Trip',
            mTop: 'Buying', mBot: 'USD',
            rMid: 'Singapore', rBot: 'Conference'
          }),
          strip: ''
        };
      }
      if (s === 1 || s === 2) {
        return {
          kicker: '3 Offers',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Airport', bot: 'Money-Changer', color: '#78bce8', bg: '#183044' },
            { top: '2', mid: 'Bank', bot: 'Branch', color: '#62c79b', bg: '#173a2c' },
            { top: '3', mid: 'Travel', bot: 'Agent', color: '#e8b05c', bg: '#2c2415' }
          ], s === 1 ? 1 : 2),
          strip: ''
        };
      }
      return {
        kicker: 'Legal?',
        kickerColor: 'amber',
        html: UI.svgThreeParty([
          { top: 'Airport', mid: 'FFMC?', bot: 'Allowed?', color: '#e8b05c', bg: '#2c2415' },
          { top: 'Bank', mid: 'Branch?', bot: 'Legal?', color: '#e8b05c', bg: '#2c2415' },
          { top: 'Agent', mid: 'Travel?', bot: 'Legal?', color: '#e67a68', bg: '#3f201b' }
        ], -1),
        strip: ''
      };
    }
  });
})();
