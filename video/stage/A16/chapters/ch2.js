/* A16 Chapter 2: Current or Capital & The Three Schedules (88.34 – 249.28s) */
(function () {
  const UI = window.A16_UI;
  const scenes = window.A16_SCENES;

  // Scene 2.1: FEMA Gate — Current vs Capital (88.34 – 126.34s) [N010–N013]
  scenes.push({
    chapter: '1 · Current or Capital',
    kicker: 'FEMA Gate',
    start: 88.34,
    end: 126.34,
    beats: [95.40, 106.64, 111.94, 118.30],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Two Lanes', html: UI.svgFemaGate('both', 'Current', 's. 2(j)', 'Capital', 's. 2(e)'), strip: '' };
      if (s === 1) return { kicker: 'Capital', kickerColor: 'amber', html: UI.svgFemaGate('right', 'Everything Else', 's. 2(j)', 'Assets / Liab', 'Outside India'), strip: '' };
      if (s === 2) return { kicker: 'Examples', kickerColor: 'amber', html: UI.svgFemaGate('right', 'Everything Else', 's. 2(j)', 'Shares · Bank A/c', 'Owns Abroad'), strip: '' };
      if (s === 3) return { kicker: 'Current', kickerColor: 'sage', html: UI.svgFemaGate('left', 'Fees · Gifts', 'Travel · Medical', 'Shares · Bank A/c', 'Owns Abroad'), strip: '' };
      return {
        kicker: 'Quick Test',
        kickerColor: 'sky',
        html: UI.svgTwoPanel('both', 'Abroad?', 'YES→Capital', 'Asset', 'Abroad?', 'NO→Current', 'Fees·Gift', '#e8b05c', '#62c79b'),
        strip: '',
        stripHi: 'sky'
      };
    }
  });

  // Scene 2.2: Sort Four Items (126.34 – 149.96s) [N014, HOLD 136.65..142.65, N015]
  scenes.push({
    chapter: '1 · Current or Capital',
    kicker: 'Sort Four',
    start: 126.34,
    end: 149.96,
    beats: [131.5, 143.08, 146.2],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Your Turn',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('1 · Fees · 3 · Gift', 'Lane?', { hi: 'sky', valColor: 'amber' }) +
            UI.card('2 · Shares · 4 · US A/c', 'Lane?', { hi: 'sky', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Sorted ✓',
        kickerColor: 'sage',
        html: UI.svgFemaGate('both', 'Fees · Gift', '2 Current ✓', 'Shares · US A/c', '2 Capital ✓'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // Scene 2.3: Who Rules Each Lane & 3 Schedules (149.96 – 177.06s) [N016–N018, HOLD 167.43..170.43]
  scenes.push({
    chapter: '1 · Current or Capital',
    kicker: 'Rules',
    start: 149.96,
    end: 177.06,
    beats: [159.24, 170.76],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Who Rules',
          html: UI.svgTwoPanel('both', 'Current s.5', 'Free*', 'Unless Barred', 'Capital s.6', 'Permitted', 'Govt / RBI', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (inHold || s === 1) {
        return {
          kicker: '3 Schedules',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Sched I', mid: '?', bot: 'List 1', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Sched II', mid: '?', bot: 'List 2', color: '#78bce8', bg: '#173347' },
            { top: 'Sched III', mid: '?', bot: 'List 3', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: '',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Trap Alert',
        kickerColor: 'coral',
        html: UI.svgThreeParty([
          { top: 'I', mid: 'BANNED', bot: 'Prohibited', color: '#e67a68', bg: '#3f201b' },
          { top: 'II', mid: 'Ministry', bot: 'Approval', color: '#78bce8', bg: '#173347' },
          { top: 'III', mid: 'Indiv.', bot: 'LRS', color: '#62c79b', bg: '#173a2c' }
        ], 0),
        strip: '',
        stripHi: 'coral'
      };
    }
  });

  // Scene 2.4: Schedules I, II, III & Nepal/Bhutan (177.06 – 221.68s) [N019–N020e]
  scenes.push({
    chapter: '1 · Current or Capital',
    kicker: 'Schedule I',
    start: 177.06,
    end: 221.68,
    beats: [182.74, 194.90, 204.20, 210.54, 215.16],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Banned List',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Schedule I', 'Lottery · Racing', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Also Banned', 'Call-back', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'Prohibited Outflows',
          stripHi: 'coral'
        };
      }
      if (s === 1) {
        return {
          kicker: 'More Banned',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Pools · Mags', 'Sweepstakes', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Accounts', 'NRSR Interest', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'Dividend Balancing · Commissions',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Exam Trap',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Schedule I', 'BANNED', 'Prohibited', 'Schedule III', 'LRS List', 'Individuals', '#e67a68', '#62c79b'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Schedule II',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: 'I', mid: 'Banned', bot: 'Prohibited', color: '#e67a68', bg: '#3f201b' },
            { top: 'II', mid: 'Ministry', bot: '>$100k', color: '#78bce8', bg: '#173347' },
            { top: 'III', mid: 'Indiv.', bot: 'Limit', color: '#62c79b', bg: '#173a2c' }
          ], 1),
          strip: '',
          stripHi: 'sky'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Schedule III',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'I', mid: 'Banned', bot: 'Prohibited', color: '#e67a68', bg: '#3f201b' },
            { top: 'II', mid: 'Ministry', bot: 'Approval', color: '#78bce8', bg: '#173347' },
            { top: 'III', mid: 'Indiv.', bot: 'LRS', color: '#62c79b', bg: '#173a2c' }
          ], 2),
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Rule 3',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('Nepal · Bhutan', 'No Forex ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
          UI.card('Travel Rule', 'Zero FX', { hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: '',
        stripHi: 'coral'
      };
    }
  });

  // Scene 2.5: Chapter 1 Quick Checks (221.68 – 249.28s) [N020b–N020d, HOLDs 227.61 & 238.17]
  scenes.push({
    chapter: '1 · Current or Capital',
    kicker: 'Check',
    start: 221.68,
    end: 249.28,
    beats: [230.94, 234.0, 241.48, 244.5],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 231.0)) {
        return {
          kicker: 'Check 1',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Dubai Flat', 'Buy Abroad', { hi: 'sky' }) +
            UI.card('Lane?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Dubai Flat', 'Asset Abroad', { hi: 'sky' }) +
            UI.card('Lane', 'Capital ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 235.0)) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Lottery', 'Tickets Abroad', { hi: 'coral' }) +
            UI.card('Schedule?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Check 2 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Lottery', 'Prohibited', { hi: 'coral' }) +
            UI.card('Schedule', 'Schedule I ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Takeaway',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: 'I', mid: 'Bans', bot: 'Prohibited', color: '#e67a68', bg: '#3f201b' },
          { top: 'II', mid: 'Ministry', bot: 'Approval', color: '#78bce8', bg: '#173347' },
          { top: 'III', mid: 'Individuals', bot: 'LRS', color: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: '',
        stripHi: 'sage'
      };
    }
  });
})();
