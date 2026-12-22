/* A19c Chapter 2: Tray 1 — Pledge of Shares (91.6 – 282.5s) */
(function () {
  const UI = window.A19c_UI;
  const scenes = window.A19c_SCENES;

  // 2.1 Myth Broken & Rule 9(8) (91.6 – 108.1s) [N010–N011]
  scenes.push({
    chapter: 'Tray 1 · Pledges',
    kicker: 'Myth',
    start: 91.6,
    end: 108.1,
    beats: [98.86, 103.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Myth',
          kickerColor: 'coral',
          html: `<div class="grid-1">` + UI.card('Belief', 'RBI Prior Approval Always?', { hi: 'coral', valColor: 'coral' }) + `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Wrong',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Myth', 'RBI Needed', { strike: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Rule 9(8)', '4 Routes', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'AD Verifies',
          stripHi: 'sage'
        };
      }
      return {
        kicker: '4 Routes',
        kickerColor: 'sage',
        html: UI.svgFourDrawers(4, ['1 · ECB', '2 · Bank', '3 · Abroad', '4 · NBFC'], ['Promoter', 'Indian', 'Overseas', 'RBI']),
        strip: ''
      };
    }
  });

  // 2.2 Route 1 — ECB Promoter Pledge (108.1 – 123.6s) [N012–N013]
  scenes.push({
    chapter: 'Tray 1 · Pledges',
    kicker: 'Route 1',
    start: 108.1,
    end: 123.6,
    beats: [115.42, 119.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Route 1',
          html: UI.svgFourDrawers(0, ['1 · ECB', '2 · Bank', '3 · Abroad', '4 · NBFC'], ['Promoter', 'Indian', 'Overseas', 'RBI']),
          strip: ''
        };
      }
      return {
        kicker: '3 Rules',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: '1', mid: 'Co-terminus', bot: 'ECB', color: '#62c79b', bg: '#173a2c' },
          { top: '2', mid: 'Auditor', bot: 'End-Use', color: '#e8b05c', bg: '#3b2d17' },
          { top: '3', mid: 'AD NOC', bot: 'Prior', color: '#78bce8', bg: '#173347' }
        ], s === 1 ? 0 : 3),
        strip: ''
      };
    }
  });

  // 2.3 Route 2 — Indian Bank & s.19(2) (123.6 – 164.9s) [N014–N018]
  scenes.push({
    chapter: 'Tray 1 · Pledges',
    kicker: 'Route 2',
    start: 123.6,
    end: 164.9,
    beats: [129.98, 137.20, 145.32, 152.08, 157.78],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'NR Routes',
          html: UI.svgFourDrawers([1, 2, 3], ['1 · ECB', '2 · Bank', '3 · Abroad', '4 · NBFC'], ['Resident', 'NR', 'NR', 'NR']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Route 2',
          kickerColor: 'amber',
          html: UI.svgCounterFlow(1, 'Bank', 'Investee', { lTop: 'NR', lMid: 'Pledge', lBot: 'Shares', mTop: 'Indian', mBot: 'Credit', rMid: 'Indian', rBot: 'Co.' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Checks',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Auditor', bot: 'Use', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'SEBI', bot: 'Rules', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 's. 19(2)', bot: '30% Cap', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3 || s === 4) {
        return {
          kicker: 's. 19(2)',
          kickerColor: 'amber',
          html: UI.svgTwoPanel(s === 3 ? 'left' : 'both', 'Co. Cap', '30%', 'Paid-Up', 'Bank Cap', '30%', 'Cap+Res', '#78bce8', '#e8b05c'),
          strip: s === 3 ? '30% Cap' : 'Whichever Less',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.svgCounterFlow(3, 'Route 2', 'AD Clears', { lTop: 'Meridian', lMid: 'Pledge', lBot: 'Shares', mTop: 'Indian', mBot: 'Bank', rMid: 'AD', rBot: 'OK ✓' }),
        strip: ''
      };
    }
  });

  // 2.4 Route 3 — Overseas Bank (164.9 – 181.5s) [N019–N020]
  scenes.push({
    chapter: 'Tray 1 · Pledges',
    kicker: 'Route 3',
    start: 164.9,
    end: 181.5,
    beats: [173.18],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Route 3',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(2, ['1 · ECB', '2 · Bank', '3 · Abroad', '4 · NBFC'], ['Promoter', 'Indian', 'Group', 'RBI']),
          strip: ''
        };
      }
      return {
        kicker: 'Fence',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('both', 'Allowed', 'Abroad', 'CA Cert', 'Banned', 'India', 'Zero', '#62c79b', '#e67a68'),
        strip: 'Abroad Only',
        stripHi: 'coral'
      };
    }
  });

  // 2.5 Route 4 — NBFC & 30-Day Breach Cure (181.5 – 217.4s) [N021–N024, HOLD 204.74..208.26]
  scenes.push({
    chapter: 'Tray 1 · Pledges',
    kicker: 'Route 4',
    start: 181.5,
    end: 217.4,
    beats: [189.06, 196.80, 208.26, 212.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Route 4',
          html: UI.svgFourDrawers(3, ['1 · ECB', '2 · Bank', '3 · Abroad', '4 · NBFC'], ['Promoter', 'Indian', 'Abroad', 'RBI']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'NBFC Checks',
          html: UI.svgThreeParty([
            { top: 'Before', mid: 'Board', bot: 'Res.', color: '#62c79b', bg: '#173a2c' },
            { top: 'After', mid: 'Auditor', bot: 'Cert', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Norms', mid: 'SEBI', bot: 'Rules', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (inHold || s === 2) {
        return {
          kicker: 'Cure?',
          html: `<div class="grid-2">` +
            UI.card('NBFC', 'Breach', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Days?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '30 Days',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Cure', '30 Days', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('From', 'Invocation', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Sell & Cure',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'All 4',
        html: UI.svgThreeParty([
          { top: 'Shares', mid: 'Free', bot: 'Clean', color: '#62c79b', bg: '#173a2c' },
          { top: 'Lenders', mid: 'NOC', bot: 'Prior', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'Gate', mid: 'AD', bot: 'Check', color: '#78bce8', bg: '#173347' }
        ], 3),
        strip: ''
      };
    }
  });

  // 2.6 Invocation Trap (217.4 – 239.1s) [N025–N027, HOLD 224.62..228.08]
  scenes.push({
    chapter: 'Tray 1 · Pledges',
    kicker: 'Trap',
    start: 217.4,
    end: 239.1,
    beats: [228.08, 235.72],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Which Date?',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'A', 'Creation', 'Pledged', 'B', 'Invocation', 'Later', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Creation',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('left', 'Rule ✓', 'Creation', 'Locks', 'Not ✗', 'Invocation', 'Date', '#62c79b', '#e67a68'),
          strip: 'Creation Date',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Others',
        kickerColor: 'amber',
        html: `<div class="grid-1">` + UI.card('Other Pledges', 'Prior RBI Approval', { big: true, hi: 'amber', valColor: 'amber' }) + `</div>`,
        strip: ''
      };
    }
  });

  // 2.7 Pledge Tray Tested (239.1 – 282.5s) [N028–N031, HOLDs 247.36, 259.36, 269.95]
  scenes.push({
    chapter: 'Tray 1 · Pledges',
    kicker: 'Check',
    start: 239.1,
    end: 282.5,
    beats: [250.70, 255.2, 262.76, 265.2, 273.29, 276.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Check 1',
          html: `<div class="grid-2">` +
            UI.card('Overseas', 'India Sub?', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Answer', 'NO ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Rule', 'Abroad Only', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Check 2',
          html: `<div class="grid-2">` +
            UI.card('NBFC', 'Breach Cure', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Days?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Check 2',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Cure', '30 Days ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Next', 'Caps?', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Check 3',
          html: UI.svgTwoPanel('both', 'A', 'Creation', 'Date', 'B', 'Invocation', 'Date', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Check 3',
          kickerColor: 'sage',
          html: `<div class="grid-1">` + UI.card('Caps Lock', 'Creation Date ✓', { big: true, hi: 'sage', valColor: 'sage' }) + `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Recap',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'AD Desk', '4 Routes', 'No RBI', 'Invocation', 'Creation', 'Rules', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });
})();
