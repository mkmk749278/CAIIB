/* A21 Chapter 2: RBI, Exchange Control History & FEMA Structure (96.0 – 327.5s) */
(function () {
  const UI = window.A21_UI;
  const scenes = window.A21_SCENES;

  // 2.1 Exchange Control Timeline (96.0 – 139.6s) [N012–N018, HOLD 107.62..110.60]
  scenes.push({
    chapter: 'RBI & FEMA',
    kicker: 'Referee 1',
    start: 96.0,
    end: 139.6,
    beats: [98.0, 101.82, 110.90, 119.26, 125.0, 131.94],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Referee 1',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('left', 'Authority', 'RBI', 'Bank', 'Law', 'FEMA', '1999', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'FEMA 1999',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Authority', 'RBI', 'Bank', 'Law', 'FEMA', '1999', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (inHold || s === 2) {
        return {
          kicker: 'Myth Check',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Myth', 'After 1947?', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Actual Start?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '1939 ✓',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(0, ['1939 ✓', '1947', '1973', '1999'], ['3 Sep', 'FERA', 'Criminal', 'FEMA']),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'FERA 1947',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(1, ['1939', '1947 ✓', '1973', '1999'], ['War Rules', 'FERA', 'Criminal', 'FEMA']),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'FERA 1973',
          kickerColor: 'coral',
          html: UI.svgFourDrawers(2, ['1939', '1947', '1973 ✓', '1999'], ['War Rules', 'FERA', 'From 1974', 'FEMA']),
          strip: ''
        };
      }
      return {
        kicker: 'FEMA 1999',
        kickerColor: 'sage',
        html: UI.svgFourDrawers(3, ['1939', '1947', '1973', '1999 ✓'], ['War Rules', 'FERA', 'Criminal', 'From 2000']),
        strip: ''
      };
    }
  });

  // 2.2 FERA vs FEMA & RBI Roles (139.6 – 177.2s) [N019–N021b, HOLD 146.66..149.86]
  scenes.push({
    chapter: 'RBI & FEMA',
    kicker: 'Quick Check',
    start: 139.6,
    end: 177.2,
    beats: [143.0, 150.16, 156.54, 164.80, 170.92],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'FERA →',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'FERA 1973', 'Conserve', 'Criminal', 'FEMA 1999', '?', 'Civil?', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Civil',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'FERA 1973', 'Conserve', 'Criminal', 'FEMA 1999', 'Facilitate ✓', 'Civil', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '31 Jan',
          kickerColor: 'sky',
          html: UI.svgCounterFlow(2, 'Renamed', 'FED', {
            lTop: 'Old', lMid: 'ECD', lBot: 'Control',
            mTop: '2004', mBot: 'Shift',
            rMid: 'FED', rBot: 'Forex'
          }),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'RBI Tools',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Rulebooks', bot: 'Regulations', color: '#78bce8', bg: '#183044' },
            { top: '2', mid: 'Master', bot: 'Directions', color: '#62c79b', bg: '#173a2c' },
            { top: '3', mid: 'Circulars', bot: 'Banks', color: '#e8b05c', bg: '#2c2415' }
          ], 2),
          strip: ''
        };
      }
      return {
        kicker: 'RBI Roles',
        kickerColor: 'sage',
        html: `<div class="grid-2">` +
          UI.card('Reserves', 'Manages FX', { hi: 'sage', valColor: 'sage' }) +
          UI.card('Rupee', 'Curbs Swings', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 2.3 FEMA Scope & Residency (177.2 – 196.9s) [N022–N024]
  scenes.push({
    chapter: 'FEMA Structure',
    kicker: 'Scope',
    start: 177.2,
    end: 196.9,
    beats: [183.10, 190.60],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'FEMA Scope',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Territory', 'All of India', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Abroad', 'Resident-Owned', { hi: 'sage', valColor: 'sage', sub: 'Branches & Offices' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Residency',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('FEMA Test', '> 182 Days', { big: true, hi: 'sage', valColor: 'sage', sub: 'Preceding FY' }) +
            UI.card('Plus', 'Intention', { hi: 'sky', valColor: 'sky', sub: 'Stay / Purpose' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Trap Alert',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('both', 'FEMA 1999', 'Preceding FY', '> 182d + Intent', 'IT Act 2025', 'Eff. 1 Apr 26', 'Separate Test', '#62c79b', '#e67a68'),
        strip: ''
      };
    }
  });

  // 2.4 Sections 3–12 & AP Duties (196.9 – 275.7s) [N026–N029a]
  scenes.push({
    chapter: 'FEMA Structure',
    kicker: 'Sections 3–8',
    start: 196.9,
    end: 275.7,
    beats: [203.08, 212.96, 221.28, 229.8, 237.5, 245.34, 253.0, 260.12, 268.86],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'ss. 3–8',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(4, ['Dealing', 'Holding', 'Cur. + Cap.', 'Exports'], ['s. 3', 's. 4', 'ss. 5–6', 'ss. 7–8']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Section 6',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'RBI', 'Debt', 'Capital', 'Govt', 'Non-Debt', 'Equity', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'ss. 10–12',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: 's. 10', mid: 'License', bot: 'AP', color: '#78bce8', bg: '#183044' },
            { top: 's. 11', mid: 'Direct', bot: 'Rules', color: '#62c79b', bg: '#173a2c' },
            { top: 's. 12', mid: 'Inspect', bot: 'Audit', color: '#e8b05c', bg: '#2c2415' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Duty 1',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('s. 10(4)', 'Follow RBI', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Hard Limit', 'Stay Inside', { hi: 'coral', valColor: 'coral', sub: 'Authorisation' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Duty 2',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('s. 10(5)', 'Declaration', { hi: 'sage', valColor: 'sage', sub: 'Before Deal' }) +
            UI.card('Purpose', 'No FEMA Breach', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'If Refused',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Action 1', 'Refuse', 'In Writing', 'Action 2', 'Report', 'To RBI (Suspect)', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 6 || s === 7) {
        return {
          kicker: 'Dec 2023',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Step 1 First', 'Bank Licence', { hi: 'amber', valColor: 'amber', sub: 's. 10(4) Boundary' }) +
            UI.card('Step 2 Next', 'Declaration', { hi: s === 7 ? 'coral' : 'sky', valColor: s === 7 ? 'coral' : 'sky', sub: 'Cannot Override' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: 's. 11(3)',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Fixed Fine', '₹10,000', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Continuing', '+ ₹2,000 / day', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Returns Fine',
        kickerColor: 'coral',
        html: `<div class="grid-2">` +
          UI.card('Missed Return', 'Daily LRS', { hi: 'amber', valColor: 'amber', sub: 'or ECB-2 Form' }) +
          UI.card('Same Penalty', '₹10k + ₹2k/d', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 2.5 Penalties, ED & Rules vs Regulations (275.7 – 327.5s) [N030–N035, HOLD 312.43..316.45]
  scenes.push({
    chapter: 'FEMA Penalties',
    kicker: 'ss. 13–15',
    start: 275.7,
    end: 327.5,
    beats: [284.22, 293.12, 302.22, 307.60, 316.75, 320.8],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Enforcement',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'ss. 13–15', 'Penalties', 'Compound', 'ss. 36–37A', 'ED Powers', 'Seize', '#78bce8', '#e67a68'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 's. 13(1)',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Quantifiable', '3× Sum', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Not Quantifiable', '₹2 Lakh', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Extra Penalties',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Continuing', '+ ₹5,000 / day', { hi: 'amber', valColor: 'amber' }) +
            UI.card('s. 13(1A) Assets', 'Up to 5 Yrs', { hi: 'coral', valColor: 'coral', sub: 'Prison (Undisclosed)' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 's. 14',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Unpaid Period', '90 Days', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Consequence', 'Civil Prison', { hi: 'coral', valColor: 'coral', sub: 'Section 14' }) +
            `</div>`,
          strip: ''
        };
      }
      if (inHold || s === 4) {
        return {
          kicker: inHold ? 'Your Call' : 'Quick Check',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'FEMA Rules', 'Who?', 'Section ?', 'Regulations', 'Who?', 'Section ?', '#e8b05c', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 's. 46',
        kickerColor: 'sage',
        html: UI.svgTwoPanel(s === 5 ? 'left' : 'both', 's. 46', 'Govt', 'Rules ✓', 's. 47', 'RBI', 'Regs ✓', '#62c79b', '#78bce8'),
        strip: ''
      };
    }
  });
})();
